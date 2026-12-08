"""Standard-library tests for source-pinned browser version assertions."""
import tempfile
import unittest
from pathlib import Path
from preview_build_id_qa import parse_preview_build_id, expected_preview_build_id, assert_feedback_build_id


class PreviewBuildIdTests(unittest.TestCase):
    def test_reads_single_source_declaration(self):
        self.assertEqual(parse_preview_build_id("// source\nexport const PREVIEW_BUILD_ID='dev.20.48';\n"), 'dev.20.48')
        self.assertEqual(parse_preview_build_id('export const PREVIEW_BUILD_ID = "dev.21.1";'), 'dev.21.1')

    def test_rejects_missing_ambiguous_or_invalid_declaration(self):
        valid = "export const PREVIEW_BUILD_ID='dev.20.48';"
        for source in ('', valid + '\n' + valid, valid.replace('dev.20.48', 'dev.20.48-update-qa'),
                       valid.replace('dev.20.48', 'bad'), '// ' + valid):
            with self.subTest(source=source), self.assertRaises(ValueError):
                parse_preview_build_id(source)

    def test_reads_checked_out_source(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            source = root / 'architecture-preview/src/content-feedback.ts'
            source.parent.mkdir(parents=True)
            source.write_text("export const PREVIEW_BUILD_ID='dev.20.49';\n", encoding='utf-8')
            self.assertEqual(expected_preview_build_id(root), 'dev.20.49')
            source.unlink()
            with self.assertRaises(FileNotFoundError):
                expected_preview_build_id(root)

    def test_feedback_requires_exactly_one_matching_line(self):
        expected = 'dev.20.48'
        prefix = 'Phiên bản preview: '
        assert_feedback_build_id(prefix + expected + '\nBài: fixture\n', expected)
        for body in (prefix + 'dev.20.47', prefix + expected + '-update-qa',
                     prefix + expected + '0', 'other: ' + prefix + expected, '',
                     prefix + expected + '\n' + prefix + expected,
                     prefix + expected + '\n' + prefix + 'dev.20.47'):
            with self.subTest(body=body), self.assertRaises(AssertionError):
                assert_feedback_build_id(body, expected)


if __name__ == '__main__':
    unittest.main()
