#!/usr/bin/env python3
"""Exercise the real CLI against the pinned neutral packet and synthetic feedback."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
CHECKER = ROOT / 'scripts' / 'check-hsk1-guided-grammar-receipt.py'
MARKER = 'SYNTHETIC-FIXTURE-NOT-REVIEW'


def run(*args):
    return subprocess.run([sys.executable, '-I', '-B', '-S', str(CHECKER), *map(str, args)],
                          capture_output=True, check=False)


def successful(*args):
    result = run(*args)
    assert result.returncode == 0 and not result.stderr
    return result.stdout


def blocked(*args):
    result = run(*args)
    assert result.returncode == 2 and not result.stdout
    assert result.stderr == b'BLOCKED: invalid private packet or receipt\n'


def main(packet):
    with tempfile.TemporaryDirectory() as directory:
        root = Path(directory)
        raw = root / 'raw.txt'
        receipt = root / 'receipt.json'
        template_file = root / 'template.json'
        altered = root / 'altered.txt'
        template_bytes = successful('--template', packet)
        assert hashlib.sha256(template_bytes).hexdigest() == 'fb33915f73ff4c224a616f91ba67c84c719d8f0da3106783c867fba0a4c9d8f3'
        template_file.write_bytes(template_bytes)
        raw.write_bytes(MARKER.encode())
        altered.write_bytes(raw.read_bytes() + b'!')
        data = json.loads(template_bytes)
        data.update(status='RESPONSE_UNVERIFIED_NOT_APPROVED',
                    rawResponseSha256=hashlib.sha256(raw.read_bytes()).hexdigest(),
                    reviewerType='unknown', priorExposure='unknown', provenanceNoteVi=MARKER)
        for row in data['responses']:
            row.update(preferredPositions=[], uncertaintyVi=MARKER)
            for opt in row['options']:
                opt.update(grammar='unresolved', naturalness='unresolved', intent='unresolved', reasonVi=MARKER)
        first = data['responses'][0]
        first['options'][0].update(grammar='acceptable', intent='acceptable', naturalness='context-dependent',
                                   pinyin=MARKER)
        first['options'][1].update(grammar='context-dependent', intent='acceptable', naturalness='acceptable',
                                   contextVi=MARKER)
        first.update(preferredPositions=[1, 2], sourcesConsulted=[MARKER])
        receipt.write_text(json.dumps(data), encoding='utf-8')
        original = {p: p.read_bytes() for p in (packet, raw, receipt, template_file, altered)}
        base = successful('--check', packet, raw, receipt)
        detail = successful('--check', packet, raw, receipt, '--details')
        assert detail == successful('--check', packet, raw, receipt, '--details')
        report = json.loads(detail)
        diagnostics = report.pop('itemDiagnostics')
        assert report == json.loads(base) and report['approved'] is False
        assert [item['itemId'] for item in diagnostics] == [f'Q{i:02d}' for i in range(1, 11)]
        assert sum(len(item['options']) for item in diagnostics) == 30
        assert diagnostics[0]['declaredPlausiblePositions'] == [1, 2]
        assert diagnostics[0]['declaredPreferredPositions'] == [1, 2]
        assert diagnostics[0]['hasDeclaredSources'] is True
        options = diagnostics[0]['options']
        assert options[0]['missingContextForContextDependent'] is True
        assert options[0]['missingPreferredLanguageFields'] == ['translationVi', 'speechNotesVi']
        assert options[1]['missingContextForContextDependent'] is False
        assert options[2]['unresolvedDimensions'] == ['grammar', 'naturalness', 'intent']
        for secret in (MARKER, data['packetSha256'], data['rawResponseSha256']):
            assert secret.encode() not in detail
        negatives = [
            ('--template', packet, '--details'),
            ('--check', packet, raw, receipt, '--details', '--details'),
            ('--details', '--check', packet, raw, receipt),
            ('--check', packet, altered, receipt, '--details'),
            ('--check', packet, raw, template_file, '--details'),
            ('--check', packet, raw, raw, '--details'),
            ('--check', altered, raw, receipt, '--details'),
        ]
        for args in negatives:
            blocked(*args)
        assert all(p.read_bytes() == value for p, value in original.items())
        print('PASS: guided receipt CLI detail/default parity, 10 items/30 positions, deterministic output, privacy, 7 blocked controls')


if __name__ == '__main__':
    assert len(sys.argv) == 2
    main(Path(sys.argv[1]).resolve())
