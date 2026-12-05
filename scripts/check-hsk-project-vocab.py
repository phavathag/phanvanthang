#!/usr/bin/env python3
"""Read-only coordinate crosswalk for the pinned Project PDF and JSON only."""
import argparse
import collections
import hashlib
import json
import re
import shutil
import subprocess
import sys
import unicodedata
import xml.etree.ElementTree as ET
from pathlib import Path

PDF_SHA = 'd8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad'
REF_SHA = '87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1'
NS = {'x': 'http://www.w3.org/1999/xhtml'}
POS = dict(zip('名 动 形 副 代 数 量 数量 介 连 助 叹 前缀 后缀'.split(),
               'danh từ|động từ|tính từ|phó từ|đại từ|số từ|lượng từ|số lượng từ|giới từ|liên từ|trợ từ|thán từ|tiền tố|hậu tố'.split('|')))


def require(condition):
    if not condition:
        raise ValueError('invalid or ambiguous source structure')


def nfc(s):
    return unicodedata.normalize('NFC', s).strip()


def normalized_pos(s):
    inner = False
    result = []
    for token in s.split('、') if s else []:
        if token.startswith('（'):
            require(not inner)
            inner = True
        key = token.strip('（）')
        require(key in POS)
        result.append('(' + POS[key] + ')' if inner else POS[key])
        if token.endswith('）'):
            require(inner)
            inner = False
    require(not inner)
    return sorted(result)


def extract_rows(xml):
    pages = ET.fromstring(xml).findall('.//x:page', NS)
    require(len(pages) == 13)
    rows = []
    for p, page in enumerate(pages, 80):
        words = [(float(w.attrib['xMin']), float(w.attrib['yMin']),
                  float(w.attrib['xMax']), float(w.attrib['yMax']), w.text or '')
                 for w in page.findall('x:word', NS)]
        words = [w for w in words if 8 <= w[3] - w[1] <= 18]
        anchors = sorted([w for w in words if 75 <= w[0] <= 90 and w[2] <= 105
                          and re.fullmatch(r'[0-9]{1,3}', w[4]) and 90 <= w[1] <= 760], key=lambda w: w[1])
        require(len(anchors) == 40)
        for j, a in enumerate(anchors, 1):
            num = int(a[4])
            require(num == (p - 80) * 40 + j)
            if num > 500:
                continue
            def col(lo, hi, sep=''):
                return sep.join(w[4] for w in sorted([w for w in words if lo <= w[0] < hi
                                                     and abs(w[1] - a[1]) <= 3.6], key=lambda w: w[0]))
            level, hanzi, pinyin, pos = col(130, 200), col(220, 312), col(312, 435, ' '), col(435, 570)
            require(re.fullmatch(r'[12](?:（(?:[2-6]|7-9)）)*', level))
            require(level[0] == ('1' if num <= 300 else '2'))
            require(re.fullmatch(r'[\u3400-\u9fff]+[0-9]*', hanzi) and pinyin)
            normalized_pos(pos)
            rows.append((num, level, hanzi, pinyin, pos))
    require(len(rows) == 500)
    return rows


def compare(rows, reference):
    out = {}
    for lv, lo, hi in [('1', 1, 300), ('2', 301, 500)]:
        ref = [w for w in reference if w['level'] == lv]
        require(sorted(w['id'] for w in ref) == list(range(lo, hi + 1)))
        candidates = collections.defaultdict(list)
        for w in ref:
            candidates[nfc(w['hanzi'])].append(w)
        used = set()
        result = dict(matched=0, numberDifferences=[], pinyinDifferences=[], posBlank=[], posDifferences=[], secondaryLevels=[], numberedSenses=[])
        for num, level, hanzi, pinyin, pos in rows:
            if level[0] != lv:
                continue
            cs = candidates[re.sub(r'[0-9]+$', '', nfc(hanzi))]
            if len(cs) > 1:
                cs = [w for w in cs if nfc(w['pinyin']) == nfc(pinyin) and sorted(w['pos']) == normalized_pos(pos)]
            require(len(cs) == 1)
            w = cs[0]
            require(w['id'] not in used)
            used.add(w['id'])
            if w['id'] != num:
                result['numberDifferences'].append([w['id'], num])
            if nfc(w['pinyin']) != nfc(pinyin):
                result['pinyinDifferences'].append(num)
            if not pos:
                result['posBlank'].append(num)
            elif sorted(w['pos']) != normalized_pos(pos):
                result['posDifferences'].append(num)
            if len(level) > 1:
                result['secondaryLevels'].append(num)
            if re.search(r'[0-9]$', hanzi):
                result['numberedSenses'].append(num)
        require(used == set(range(lo, hi + 1)))
        result['matched'] = len(used)
        result['numberDifferences'].sort()
        out[lv] = result
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pdf', type=Path)
    parser.add_argument('reference', type=Path)
    args = parser.parse_args()
    try:
        pdf = args.pdf.read_bytes()
        ref = args.reference.read_bytes()
        require(hashlib.sha256(pdf).hexdigest() == PDF_SHA)
        require(hashlib.sha256(ref).hexdigest() == REF_SHA)
        exe = shutil.which('pdftotext')
        require(exe is not None)
        # Feed the already-hashed bytes, never reopen the original file.
        process = subprocess.run([exe, '-f', '80', '-l', '92', '-bbox', '-', '-'],
                                 input=pdf, capture_output=True, timeout=60, check=True)
        report = compare(extract_rows(process.stdout), json.loads(ref)['words'])
        print(json.dumps({'status': 'COORDINATE_SOURCE_CHECK_NOT_APPROVAL', 'levels': report}, ensure_ascii=True, indent=2))
        return 0
    except (OSError, ValueError, KeyError, TypeError, ET.ParseError, subprocess.SubprocessError):
        print('BLOCKED: input pin, extractor or crosswalk failed; NOT IMPORTED / NOT APPROVED', file=sys.stderr)
        return 2


if __name__ == '__main__':
    sys.exit(main())
