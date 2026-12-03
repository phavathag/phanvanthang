#!/usr/bin/env python3
"""Serve a verified CI PWA ZIP in memory on an isolated IPv4 loopback origin."""
import argparse
import importlib.util
import re
import sys
import zipfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from types import MappingProxyType
from urllib.parse import urlsplit

SPEC = importlib.util.spec_from_file_location('pwa_release', Path(__file__).with_name('pwa-release.py'))
release = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(release)

TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
         '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml',
         '.json': 'application/json', '.webmanifest': 'application/manifest+json',
         '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp',
         '.woff2': 'font/woff2'}


def load_verified(archive, commit, revision, digest):
    """Verify and serve the SAME bounded byte sequence; never extract or reread it."""
    release.valid_commit(commit)
    release.check(isinstance(revision, str) and re.fullmatch(r'[0-9a-f]{64}', revision),
                  'Expected manifest revision required')
    release.check(isinstance(digest, str) and re.fullmatch(r'(?:sha256:)?[0-9a-f]{64}', digest),
                  'Expected archive digest required')
    files, manifest = release.zip_files(archive, digest)
    actual = release.metadata(files, commit)
    release.check(manifest == release.canonical(actual), 'Manifest/inventory/hash mismatch')
    release.check(actual['revision'] == revision, 'Manifest revision mismatch')
    # The manifest and dependency locks are evidence, not web content.
    assets = {'/' + name: data for name, data in files.items() if name.startswith('dist-pwa/')}
    return MappingProxyType(assets), actual


def load_verified_pair(archive, compare, commit, revision, digest, compare_digest):
    """Keep the primary's verified bytes; verify the companion before binding."""
    release.check(isinstance(compare_digest, str) and
                  re.fullmatch(r'(?:sha256:)?[0-9a-f]{64}', compare_digest),
                  'Expected comparison archive digest required')
    release.check(not archive.samefile(compare), 'Provide two distinct ZIP files')
    assets, meta = load_verified(archive, commit, revision, digest)
    other = release.verify(compare, commit, archive_sha256=compare_digest,
                           expected_revision=revision)
    release.check(meta == other, 'CI release inventories differ')
    return assets, meta


def select_asset(assets, target, host, expected_host):
    if host != expected_host or not target.startswith('/') or target.startswith('//'):
        return 400, None, None
    # Do not normalize or decode paths. Only exact names in the sealed inventory.
    if any(ord(c) < 32 for c in target) or '\\' in target or '#' in target:
        return 400, None, None
    try:
        path = urlsplit(target).path
    except ValueError:
        return 400, None, None
    if path == '/dist-pwa/':
        path += 'index.html'
    if path not in assets:
        return 404, None, None
    return 200, TYPES.get(Path(path).suffix.lower(), 'application/octet-stream'), assets[path]


def make_handler(assets):
    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            self.serve_asset(True)

        def do_HEAD(self):
            self.serve_asset(False)

        def serve_asset(self, body):
            expected = '127.0.0.1:' + str(self.server.server_port)
            hosts = self.headers.get_all('Host', [])
            # BaseHTTPRequestHandler normalizes leading // before assigning self.path.
            # Validate the original request target using the same tokenization as its parser.
            raw_target = self.requestline.split()[1]
            status, mime, data = select_asset(assets, raw_target, hosts[0] if len(hosts) == 1 else None, expected)
            if status != 200:
                data = b'Not available. Use the printed loopback URL.\n'
                mime = 'text/plain; charset=utf-8'
            self.send_response(status)
            self.send_header('Content-Type', mime)
            self.send_header('Content-Length', str(len(data)))
            self.send_header('Cache-Control', 'no-store')
            self.send_header('X-Content-Type-Options', 'nosniff')
            self.end_headers()
            if body:
                self.wfile.write(data)

        def log_message(self, *_args):
            # Do not log paths, query parameters or client information.
            pass

    return Handler


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path)
    parser.add_argument('--commit', required=True)
    parser.add_argument('--revision', required=True)
    parser.add_argument('--archive-sha256', required=True)
    parser.add_argument('--compare', type=Path, help='Second CI ZIP; verify both before serving')
    parser.add_argument('--compare-sha256', help='Expected SHA-256 of second CI ZIP')
    args = parser.parse_args(argv)
    try:
        release.check((args.compare is None) == (args.compare_sha256 is None),
                      'Provide --compare and --compare-sha256 together')
        if args.compare is not None:
            assets, meta = load_verified_pair(args.archive, args.compare, args.commit,
                                              args.revision, args.archive_sha256,
                                              args.compare_sha256)
            print('PASS both CI ZIP digests, exact source commit and identical sealed inventory',
                  flush=True)
        else:
            assets, meta = load_verified(args.archive, args.commit, args.revision, args.archive_sha256)
            print('Single ZIP only; independent pair verification not performed.', flush=True)
        print('PASS verified PWA ZIP', meta['commit'], meta['revision'], len(assets), 'web files', flush=True)
        # Fresh OS-selected port; no LAN mode, no repository directory exposure.
        with ThreadingHTTPServer(('127.0.0.1', 0), make_handler(assets)) as server:
            print(f'Open http://127.0.0.1:{server.server_port}/dist-pwa/ in a fresh browser profile.', flush=True)
            print('Synthetic data only. Stop with Ctrl+C; no automatic deletion of browser data.', flush=True)
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                pass
    except (OSError, ValueError, TypeError, UnicodeError, zipfile.BadZipFile, RuntimeError):
        print('FAIL: artifact verification or loopback server setup failed; no release approval.', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
