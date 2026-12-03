"""Exercise the in-memory serving boundary without starting a browser."""
import hashlib
import importlib.util
import io
import tempfile
import unittest
import zipfile
from contextlib import redirect_stdout, redirect_stderr
from unittest import mock
from pathlib import Path
from types import SimpleNamespace

SPEC = importlib.util.spec_from_file_location('serve_verified', Path(__file__).resolve().parents[1] / 'scripts/serve-verified-pwa.py')
module = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(module)
release = module.release
SHA = 'a' * 64
HOST = '127.0.0.1:49152'


class ServeTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.archive = Path(temp.name) / 'fixture.zip'
        self.files = {name: ('fixture:' + name).encode() for name in release.REQUIRED}
        self.files['dist-pwa/assets/main.js'] = b'export const fixture = true;'
        self.meta = release.metadata(self.files, SHA)
        self.pack()

    def pack(self):
        with zipfile.ZipFile(self.archive, 'w', compression=zipfile.ZIP_DEFLATED) as out:
            for name, data in self.files.items():
                out.writestr(name, data)
            out.writestr(release.MANIFEST, release.canonical(self.meta))
        self.digest = hashlib.sha256(self.archive.read_bytes()).hexdigest()

    def load(self, commit=SHA, revision=None, digest=None):
        return module.load_verified(self.archive, commit, revision or self.meta['revision'], digest or self.digest)

    def test_verified_only_web_assets_and_no_extraction(self):
        original = self.archive.read_bytes()
        assets, meta = self.load()
        self.assertEqual(meta, self.meta)
        self.assertEqual(dict(assets), {'/' + k: v for k, v in self.files.items() if k.startswith('dist-pwa/')})
        with self.assertRaises(TypeError):
            assets['/other'] = b'bad'
        self.assertEqual(self.archive.read_bytes(), original)
        self.assertEqual(list(self.archive.parent.iterdir()), [self.archive])

    def test_wrong_identity_and_tampered_bytes_fail(self):
        for kwargs in ({'commit': 'b' * 64}, {'revision': 'b' * 64}, {'digest': '0' * 64}):
            with self.subTest(kwargs=kwargs), self.assertRaises(ValueError):
                self.load(**kwargs)
        self.files['dist-pwa/index.html'] = b'tampered'
        self.pack()
        with self.assertRaisesRegex(ValueError, 'Manifest/inventory/hash mismatch'):
            self.load()

    def test_exact_paths_and_query_cache_busting(self):
        assets, _ = self.load()
        for path, mime in (('/dist-pwa/', 'text/html; charset=utf-8'),
                           ('/dist-pwa/assets/main.js?v=2', 'text/javascript; charset=utf-8'),
                           ('/dist-pwa/manifest.webmanifest', 'application/manifest+json'),
                           ('/dist-pwa/pvt-architecture-sw.js?update=1', 'text/javascript; charset=utf-8')):
            status, actual, data = module.select_asset(assets, path, HOST, HOST)
            self.assertEqual((status, actual), (200, mime))
            self.assertTrue(data)
        for path in ('/', '/pwa/package-lock.json', '/pwa-release.json', '/dist-pwa/../pwa/package-lock.json',
                     '/dist-pwa/%2e%2e/pwa/package-lock.json', '/dist-pwa/assets/', '/dist-pwa/unknown'):
            self.assertEqual(module.select_asset(assets, path, HOST, HOST)[0], 404)

    def test_invalid_request_target_and_host(self):
        assets, _ = self.load()
        for path in ('//other/dist-pwa/', 'http://other/dist-pwa/', '/dist-pwa/\\index.html', '/dist-pwa/#/profile', '/dist-pwa/\x01'):
            self.assertEqual(module.select_asset(assets, path, HOST, HOST)[0], 400)
        for host in (None, 'localhost:49152', 'other.example', '127.0.0.1:9999'):
            self.assertEqual(module.select_asset(assets, '/dist-pwa/', host, HOST)[0], 400)

    def companion(self, files=None):
        other = self.archive.with_name('companion.zip')
        files = self.files if files is None else files
        with zipfile.ZipFile(other, 'w', compression=zipfile.ZIP_STORED) as out:
            for name in sorted(files, reverse=True):
                out.writestr(name, files[name])
            out.writestr(release.MANIFEST, release.canonical(release.metadata(files, SHA)))
        return other, hashlib.sha256(other.read_bytes()).hexdigest()

    def cli_args(self):
        return [str(self.archive), '--commit', SHA, '--revision', self.meta['revision'],
                '--archive-sha256', self.digest]

    def launch_cli(self, extra=()):
        stdout, stderr = io.StringIO(), io.StringIO()
        # Mock only the socket server. ZIP hashing, sealed metadata checks and
        # argument parsing run for real; no port or browser is needed.
        with mock.patch.object(module, 'ThreadingHTTPServer') as server, \
                mock.patch.object(module, 'make_handler', wraps=module.make_handler) as handler, \
                redirect_stdout(stdout), redirect_stderr(stderr):
            server.return_value.__enter__.return_value.server_port = 49152
            result = module.main(self.cli_args() + list(extra))
        return result, stdout.getvalue(), stderr.getvalue(), server, handler

    def test_pair_cli_verifies_both_then_binds_loopback(self):
        other, digest = self.companion()
        self.assertNotEqual(self.digest, digest)
        originals = [p.read_bytes() for p in (self.archive, other)]
        code, stdout, stderr, server, handler = self.launch_cli(
            ['--compare', str(other), '--compare-sha256', 'sha256:' + digest])
        self.assertEqual((code, stderr), (0, ''))
        self.assertIn('PASS both CI ZIP digests', stdout)
        self.assertIn('Open http://127.0.0.1:49152/dist-pwa/', stdout)
        self.assertLess(stdout.index('PASS both CI ZIP digests'), stdout.index('Open http:'))
        server.assert_called_once()
        self.assertEqual(server.call_args[0][0], ('127.0.0.1', 0))
        server.return_value.__enter__.return_value.serve_forever.assert_called_once()
        self.assertEqual(dict(handler.call_args[0][0]),
                         {'/' + k: v for k, v in self.files.items() if k.startswith('dist-pwa/')})
        self.assertEqual([p.read_bytes() for p in (self.archive, other)], originals)
        self.assertEqual(set(self.archive.parent.iterdir()), {self.archive, other})

    def test_pair_cli_refuses_bad_companion_before_bind(self):
        other, digest = self.companion()
        changed = dict(self.files)
        changed['dist-pwa/index.html'] = b'other sealed build'
        different, different_digest = self.companion(changed)
        # Restore a valid companion after capturing the distinct sealed build.
        distinct = other.with_name('different.zip')
        different.rename(distinct)
        other, digest = self.companion()
        broken = other.with_name('broken.zip')
        broken.write_bytes(b'not a ZIP')
        cases = [
            (other, '0' * 64),
            (other, 'invalid'),
            (distinct, different_digest),
            (broken, hashlib.sha256(broken.read_bytes()).hexdigest()),
            (self.archive, self.digest),
            (other.with_name('missing.zip'), digest),
        ]
        for path, expected in cases:
            with self.subTest(path=path.name, digest=expected):
                code, stdout, stderr, server, handler = self.launch_cli(
                    ['--compare', str(path), '--compare-sha256', expected])
                self.assertEqual(code, 1)
                self.assertIn('FAIL:', stderr)
                self.assertNotIn('PASS both CI ZIP digests', stdout)
                self.assertNotIn('Open http:', stdout)
                server.assert_not_called()
                handler.assert_not_called()

    def test_pair_cli_requires_both_comparison_arguments(self):
        other, digest = self.companion()
        for extra in (['--compare', str(other)], ['--compare-sha256', digest]):
            with self.subTest(extra=extra):
                code, stdout, stderr, server, handler = self.launch_cli(extra)
                self.assertEqual(code, 1)
                self.assertIn('FAIL:', stderr)
                self.assertEqual(stdout, '')
                server.assert_not_called()
                handler.assert_not_called()

    def test_single_zip_cli_remains_explicitly_single(self):
        code, stdout, stderr, server, handler = self.launch_cli()
        self.assertEqual((code, stderr), (0, ''))
        self.assertIn('Single ZIP only; independent pair verification not performed.', stdout)
        self.assertNotIn('PASS both CI ZIP digests', stdout)
        self.assertIn('PASS verified PWA ZIP', stdout)
        server.assert_called_once()
        handler.assert_called_once()

    def request(self, method, target='/dist-pwa/', hosts=(HOST,)):
        # Invoke the real BaseHTTPRequestHandler parser/writer over in-memory streams.
        assets, _ = self.load()
        cls = module.make_handler(assets)
        handler = cls.__new__(cls)
        headers = ''.join('Host: ' + h + '\r\n' for h in hosts)
        handler.rfile = io.BytesIO((method + ' ' + target + ' HTTP/1.0\r\n' + headers + '\r\n').encode())
        handler.wfile = io.BytesIO()
        handler.server = SimpleNamespace(server_port=49152)
        handler.client_address = ('127.0.0.1', 1)
        handler.close_connection = True
        handler.handle_one_request()
        return handler.wfile.getvalue()

    def test_http_rejects_normalized_leading_slash_targets(self):
        # CPython's HTTP parser reduces multiple leading slashes in self.path.
        # Exercise the real parser, not only the select_asset helper.
        for method in ('GET', 'HEAD'):
            for target in ('//dist-pwa/', '///dist-pwa/', '//dist-pwa/assets/main.js?v=2'):
                with self.subTest(method=method, target=target):
                    head, body = self.request(method, target).split(b'\r\n\r\n', 1)
                    self.assertIn(b'400 Bad Request', head)
                    if method == 'HEAD':
                        self.assertEqual(body, b'')
                    else:
                        self.assertEqual(body, b'Not available. Use the printed loopback URL.\n')
        head, body = self.request('GET', '/dist-pwa/assets/main.js?v=2').split(b'\r\n\r\n', 1)
        self.assertIn(b'200 OK', head)
        self.assertEqual(body, self.files['dist-pwa/assets/main.js'])
        head, body = self.request('HEAD', '/dist-pwa/').split(b'\r\n\r\n', 1)
        self.assertIn(b'200 OK', head)
        self.assertEqual(body, b'')

    def test_http_get_head_and_read_only(self):
        head, body = self.request('GET').split(b'\r\n\r\n', 1)
        self.assertIn(b'200 OK', head)
        self.assertIn(b'Cache-Control: no-store', head)
        self.assertIn(b'X-Content-Type-Options: nosniff', head)
        self.assertEqual(body, self.files['dist-pwa/index.html'])
        head, body = self.request('HEAD').split(b'\r\n\r\n', 1)
        self.assertIn(b'200 OK', head)
        self.assertIn(('Content-Length: ' + str(len(self.files['dist-pwa/index.html']))).encode(), head)
        self.assertEqual(body, b'')
        self.assertIn(b'501 Unsupported method', self.request('POST'))
        self.assertIn(b'400 Bad Request', self.request('GET', hosts=(HOST, HOST)))
        self.assertIn(b'400 Bad Request', self.request('GET', hosts=()))
        self.assertIn(b'404 Not Found', self.request('GET', '/pwa-release.json'))


if __name__ == '__main__':
    unittest.main()
