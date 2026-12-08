"""Read the expected preview version from source, not from the rendered app."""
import re


def parse_preview_build_id(source):
    declarations = re.findall(r'^\s*export\s+const\s+PREVIEW_BUILD_ID\b[^\n]*', source, re.MULTILINE)
    if len(declarations) != 1:
        raise ValueError('Expected exactly one PREVIEW_BUILD_ID declaration')
    match = re.fullmatch(r"\s*export\s+const\s+PREVIEW_BUILD_ID\s*=\s*(['\"])(dev\.[0-9]+\.[0-9]+)\1\s*;\s*", declarations[0])
    if not match:
        raise ValueError('Invalid PREVIEW_BUILD_ID declaration')
    return match.group(2)


def expected_preview_build_id(root):
    source = (root / 'architecture-preview/src/content-feedback.ts').read_text(encoding='utf-8')
    return parse_preview_build_id(source)


def assert_feedback_build_id(body, expected):
    lines = [line for line in body.splitlines() if line.startswith('Phiên bản preview:')]
    if lines != [f'Phiên bản preview: {expected}']:
        raise AssertionError(f'Unexpected feedback version: {lines!r}; expected {expected!r}')
