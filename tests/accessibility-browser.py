"""Focused keyboard, language and mobile reflow checks, not WCAG certification."""
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit, parse_qs
from playwright.sync_api import sync_playwright, expect
from preview_build_id_qa import expected_preview_build_id, assert_feedback_build_id
from formative_tab_resume_qa import selected_pinyin_resume, finalized_typing_resume, stopped_draft_remount
from assessment_retry_qa import radio_order, retry_with_known_order
from listening_speech_failure_qa import listening_speech_failure_contract

ROOT = Path(__file__).resolve().parents[1]
PREVIEW_BUILD_ID = expected_preview_build_id(ROOT)
CAT = json.loads((ROOT/'content/foundation.json').read_text(encoding='utf-8'))
TITLE_SUFFIX = ' · PHAN VĂN THẮNG (Preview)'
ROUTES = ('Hôm nay', 'Lộ trình', 'Ôn tập', 'Kiểm tra', 'Cá nhân')


def screen(page, title):
    expect(page.get_by_role('heading', level=1, name=title, exact=True)).to_be_visible()
    expect(page.get_by_role('heading', level=1)).to_have_count(1)
    expect(page).to_have_title(title + TITLE_SUFFIX)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Horizontal overflow: ' + title
    assert page.evaluate("""() => [...document.querySelectorAll('nav a, main button, main .primary')]
        .filter(el => el.getClientRects().length)
        .every(el => el.getBoundingClientRect().height >= 44)"""), 'Touch target under 44 CSS px: ' + title


def feedback(page, kind, lesson, item):
    name = 'Báo lỗi từ vựng / bài học' if kind == 'word' else 'Báo lỗi câu hỏi / bài học'
    label = 'Mục từ cần báo lỗi' if kind == 'word' else 'Câu hỏi cần báo lỗi'
    details = page.locator('details.content-feedback').filter(has=page.locator('summary', has_text=name))
    summary = details.locator('summary')
    summary.focus()
    page.keyboard.press('Enter')
    expect(details).to_have_attribute('open', '')
    select = details.get_by_label(label)
    select.select_option(item)
    link = details.get_by_role('link', name='Mở biểu mẫu GitHub (tab mới)')
    expect(link).to_be_visible()
    expect(link).to_have_attribute('target', '_blank')
    expect(link).to_have_attribute('rel', 'noopener noreferrer')
    expect(link).to_have_attribute('referrerpolicy', 'no-referrer')
    assert link.bounding_box()['height'] >= 44
    url = urlsplit(link.get_attribute('href'))
    assert (url.scheme, url.netloc, url.path, url.fragment) == ('https', 'github.com', '/phavathag/phanvanthang/issues/new', '')
    fields = parse_qs(url.query)
    assert set(fields) == {'title', 'body'}
    assert fields['title'] == ['[Giáo trình] ' + lesson + ' / ' + item]
    body = fields['body'][0]
    assert_feedback_build_id(body, PREVIEW_BUILD_ID)
    assert 'Bài: ' + lesson + '\n' in body
    assert 'ID: ' + item + '\n' in body
    assert 'Loại: ' + ('Từ vựng' if kind == 'word' else 'Câu hỏi') + '\n' in body
    assert 'Không đính kèm dữ liệu học, bản sao lưu hoặc thông tin cá nhân.' in body
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    return link.get_attribute('href')


def speech_panel(page):
    return page.get_by_role('region', name='Nghe từ vựng')


def speech_contract(page):
    panel = speech_panel(page)
    select = panel.get_by_label('Từ để nghe')
    select.select_option('f06-nver')
    hanzi = page.locator('[data-word-id="f06-nver"] .hanzi').inner_text()
    play = panel.get_by_role('button', name='Nghe mẫu', exact=True)
    slow = panel.get_by_role('button', name='Nghe chậm', exact=True)
    stop = panel.get_by_role('button', name='Dừng nghe', exact=True)
    status = panel.get_by_role('status')
    expect(stop).to_be_disabled()
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == 0, 'Unexpected automatic speech'
    # API absent, then empty voices; never fall back to the system default.
    page.evaluate('() => { window.SpeechSynthesisUtterance = undefined; }')
    play.click()
    expect(status).to_contain_text('Trình duyệt chưa hỗ trợ')
    # Do not return the assigned class: Playwright evaluates a function-valued
    # expression as a callable, whereas a class constructor requires new.
    page.evaluate('() => { window.SpeechSynthesisUtterance = window.__pvtSpeechQA.Constructor; }')
    assert page.evaluate('() => window.SpeechSynthesisUtterance === window.__pvtSpeechQA.Constructor')
    play.click()
    expect(status).to_contain_text('Chưa có giọng Quan thoại cục bộ')
    page.evaluate("""() => { window.__pvtSpeechQA.voices=[
        {lang:'zh-CN',localService:false,name:'remote'},
        {lang:'yue-HK',localService:true,name:'Cantonese'},
        {lang:'zh',localService:true,name:'ambiguous'},
        {lang:'zh-CN',name:'unverified'}
    ]; }""")
    play.click()
    expect(status).to_contain_text('Không dùng giọng từ xa')
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == 0
    # Voices may load after the first click. Recheck on each request.
    page.evaluate("window.__pvtSpeechQA.voices.push({lang:'zh-CN',localService:true,name:'local Mandarin'})")
    play.focus()
    page.keyboard.press('Enter')
    expect(status).to_contain_text('Đã yêu cầu phát giọng cục bộ')
    expect(stop).to_be_enabled()
    assert page.evaluate('window.__pvtSpeechQA.calls') == [
        {'text':hanzi,'lang':'zh-CN','voice':'local Mandarin','local':True,'rate':1}
    ]
    page.evaluate('() => { window.__pvtSpeechQA.old = window.__pvtSpeechQA.last; }')
    slow.click()
    page.evaluate('() => { window.__pvtSpeechQA.old.onend(); window.__pvtSpeechQA.old.onerror(); }')
    expect(stop).to_be_enabled()
    expect(status).to_contain_text('Đã yêu cầu phát giọng cục bộ')
    assert page.evaluate('window.__pvtSpeechQA.calls[1]') == {
        'text':hanzi,'lang':'zh-CN','voice':'local Mandarin','local':True,'rate':0.75}
    assert page.evaluate('window.__pvtSpeechQA.cancels') == 1
    expect(status).to_contain_text('Đã yêu cầu phát giọng cục bộ')
    stop.press('Enter')
    expect(stop).to_be_disabled()
    expect(status).to_contain_text('Đã dừng')
    expect(status).to_have_attribute('tabindex','-1')
    expect(status).to_be_focused()
    page.keyboard.press('Enter')
    expect(status).to_be_focused()
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == 2
    assert page.evaluate('window.__pvtSpeechQA.cancels') == 2
    # Completion and an engine error are terminal; no remote fallback.
    play.click()
    stop.focus()
    page.evaluate('window.__pvtSpeechQA.last.onend()')
    expect(status).to_contain_text('Đã kết thúc')
    expect(stop).to_be_disabled()
    expect(status).to_be_focused()
    play.click()
    play.focus()
    page.evaluate('window.__pvtSpeechQA.last.onerror()')
    expect(status).to_contain_text('Không chuyển sang giọng từ xa')
    expect(stop).to_be_disabled()
    expect(play).to_be_focused()
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == 4
    # Failed native cancellation must block replay and leave stop available.
    play.click()
    page.evaluate('() => { window.__pvtSpeechQA.failCancel = true; }')
    stop.press('Enter')
    expect(stop).to_be_enabled()
    expect(stop).to_be_focused()
    expect(status).to_contain_text('Không dừng được')
    slow.click()
    expect(status).to_contain_text('Không phát được')
    expect(stop).to_be_enabled()
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == 5
    page.evaluate('() => { window.__pvtSpeechQA.failCancel = false; }')
    stop.click()
    expect(stop).to_be_disabled()
    expect(status).to_contain_text('Đã dừng')
    # Hiding the document cancels vocabulary audio, not just route changes.
    play.click()
    expect(stop).to_be_enabled()
    play.focus()
    before_calls = page.evaluate('window.__pvtSpeechQA.calls.length')
    before_cancels = page.evaluate('window.__pvtSpeechQA.cancels')
    try:
        page.evaluate("""() => {
            window.__pvtSpeechQA.hiddenWord=window.__pvtSpeechQA.last;
            Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'});
            document.dispatchEvent(new Event('visibilitychange'));
        }""")
        expect(stop).to_be_disabled()
        expect(play).to_be_focused()
        expect(status).to_have_text('')
        play.evaluate('(el) => el.click()')
        page.evaluate('() => { const u=window.__pvtSpeechQA.hiddenWord;u.onend();u.onerror(); }')
        assert page.evaluate('window.__pvtSpeechQA.calls.length') == before_calls
        assert page.evaluate('window.__pvtSpeechQA.cancels') == before_cancels + 1
    finally:
        page.evaluate("""() => {
            delete document.visibilityState;
            document.dispatchEvent(new Event('visibilitychange'));
            delete window.__pvtSpeechQA.hiddenWord;
        }""")
    expect(stop).to_be_disabled()
    expect(status).to_have_text('')
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == before_calls
    assert page.evaluate('window.__pvtSpeechQA.cancels') == before_cancels + 1
    print('PASS hidden vocabulary speech cancel, no hidden play, no auto-resume, no focus steal; synthetic visibility', flush=True)
    # Leave a request active so route change exercises cleanup.
    play.click()
    return page.evaluate('window.__pvtSpeechQA.cancels')


def formative_contract(page):
    panel = page.get_by_role('region', name='Luyện tập không ghi điểm')
    group = page.get_by_role('group', name='Chức năng phiên học')
    summary = page.get_by_test_id('study-summary')
    revision = page.locator('p').filter(has_text='Revision phiên ')
    before_summary, before_revision = summary.inner_text(), revision.inner_text()
    lesson = CAT['lessons'][0]
    start = panel.get_by_role('button', name='Bắt đầu luyện tập', exact=True)
    start.focus()
    page.keyboard.press('Enter')
    expect(panel.locator('h4')).to_be_focused()
    submit = panel.get_by_role('button', name='Kiểm tra đáp án', exact=True)
    expect(submit).to_be_disabled()
    # Matching is one formative activity; it uses the same catalog and grader.
    expect(panel.locator('h4')).to_have_text('Ghép chữ Hán với nghĩa')
    rows = panel.locator('.formative-match-row')
    expect(rows).to_have_count(3)
    selects = panel.get_by_role('combobox')
    expect(selects).to_have_count(3)
    meanings = [next(w['meaning'] for w in lesson['words'] if w['hanzi'] == row.locator('span').inner_text()) for row in rows.all()]
    first = selects.nth(0)
    clear_matching = panel.get_by_role('button', name='Xóa lựa chọn ghép nghĩa', exact=True)
    expect(clear_matching).to_be_disabled()
    first.focus()
    expect(first).to_be_focused()
    first.select_option(label=meanings[0])
    # A selected meaning must be disabled on every other row.
    chosen = first.input_value()
    option = selects.nth(1).locator(f'option[value="{chosen}"]')
    assert option.evaluate('(el) => el.disabled')
    expect(submit).to_be_disabled()
    first.select_option(value='-1')
    assert not option.evaluate('(el) => el.disabled')
    expect(clear_matching).to_be_disabled()
    first.select_option(value='0')
    expect(clear_matching).to_be_enabled()
    selects.nth(1).focus()
    clear_matching.evaluate('(el) => el.click()')
    expect(selects.nth(1)).to_be_focused()
    expect(clear_matching).to_be_disabled()
    expect(submit).to_be_disabled()
    for select in selects.all():
        expect(select).to_have_value('-1')
    for i, meaning in enumerate(meanings):
        selects.nth(i).select_option(label=meaning)
        assert selects.nth(i).bounding_box()['height'] >= 44
    screen(page, 'Phiên học thử')
    expect(submit).to_be_enabled()
    expect(clear_matching).to_be_enabled()
    assert clear_matching.bounding_box()['height'] >= 44
    row_order = [row.locator('span').inner_text() for row in rows.all()]
    option_order = selects.first.locator('option').all_text_contents()
    clear_matching.focus()
    page.keyboard.press('Enter')
    expect(first).to_be_focused()
    expect(clear_matching).to_be_disabled()
    expect(submit).to_be_disabled()
    for select in selects.all():
        expect(select).to_have_value('-1')
        assert select.locator('option:disabled').count() == 0
    panel.locator('form').evaluate('(el) => el.requestSubmit()')
    expect(panel.get_by_role('status')).to_have_count(0)
    group.get_by_role('button', name='Kế hoạch', exact=True).click()
    expect(panel).to_have_count(0)
    group.get_by_role('button', name='Học bài', exact=True).click()
    expect(panel).to_be_visible()
    expect(rows).to_have_count(3)
    assert [row.locator('span').inner_text() for row in rows.all()] == row_order
    assert selects.first.locator('option').all_text_contents() == option_order
    for select in selects.all():
        expect(select).to_have_value('-1')
    expect(clear_matching).to_be_disabled()
    expect(submit).to_be_disabled()
    expect(summary).to_have_text(before_summary)
    expect(revision).to_have_text(before_revision)
    for i, meaning in enumerate(meanings):
        selects.nth(i).select_option(label=meaning)
    expect(submit).to_be_enabled()
    submit.focus()
    page.keyboard.press('Enter')
    expect(clear_matching).to_have_count(0)
    expect(panel.get_by_role('status')).to_contain_text('Đúng.')
    expect(panel.get_by_role('status')).to_be_focused()
    for i, meaning in enumerate(meanings):
        expect(selects.nth(i)).to_be_disabled()
        expect(panel.get_by_role('status')).to_contain_text(meaning)
    expect(submit).to_be_disabled()
    panel.get_by_role('button', name='Câu tiếp theo', exact=True).click()
    expect(panel.locator('h4')).to_be_focused()
    expect(selects).to_have_count(0)
    hanzi = panel.get_by_test_id('formative-prompt').inner_text()
    correct = next(w['pinyin'] for w in lesson['words'] if w['hanzi'] == hanzi)
    radio = panel.get_by_role('radio', name=correct, exact=True)
    clear_pinyin = panel.get_by_role('button', name='Bỏ chọn Pinyin', exact=True)
    expect(clear_pinyin).to_be_disabled()
    radio.focus()
    page.keyboard.press('Space')
    expect(radio).to_be_checked()
    # Programmatic clear must not move focus away from an unrelated enabled control.
    skip_pinyin = panel.get_by_role('button', name='Bỏ qua câu luyện tập', exact=True)
    skip_pinyin.focus()
    clear_pinyin.evaluate('(el) => el.click()')
    expect(skip_pinyin).to_be_focused()
    expect(clear_pinyin).to_be_disabled()
    expect(submit).to_be_disabled()
    expect(panel.locator('input[type="radio"]:checked')).to_have_count(0)
    radio.check()
    selected_pinyin_resume(page, panel, radio, submit)
    submit.focus()
    page.keyboard.press('Enter')
    feedback = panel.get_by_role('status')
    expect(feedback).to_contain_text('Đúng.')
    expect(feedback).to_contain_text(correct)
    expect(feedback).to_be_focused()
    expect(radio).to_be_disabled()
    expect(clear_pinyin).to_have_count(0)
    expect(submit).to_be_disabled()
    panel.get_by_role('button', name='Câu tiếp theo', exact=True).click()
    expect(panel.locator('h4')).to_be_focused()
    textbox = panel.get_by_role('textbox', name='Chữ Hán của bạn')
    clear_typed = panel.get_by_role('button', name='Xóa chữ đã nhập', exact=True)
    expect(textbox).to_have_attribute('maxlength', '200')
    expect(clear_typed).to_be_disabled()
    textbox.fill('   ')
    expect(submit).to_be_disabled()
    expect(clear_typed).to_be_enabled()
    assert clear_typed.bounding_box()['height'] >= 44
    skip_typed = panel.get_by_role('button', name='Bỏ qua câu luyện tập', exact=True)
    skip_typed.focus()
    clear_typed.evaluate('(el) => el.click()')
    expect(skip_typed).to_be_focused()
    expect(textbox).to_have_value('')
    expect(clear_typed).to_be_disabled()
    textbox.fill('   ')
    clear_typed.focus()
    page.keyboard.press('Enter')
    expect(textbox).to_be_focused()
    expect(textbox).to_have_value('')
    expect(clear_typed).to_be_disabled()
    print('PASS formative matching, Pinyin and typed clear preserve unrelated focus', flush=True)
    # Synthetic composition events exercise the React guard, not a native OS IME.
    textbox.fill('cuo')
    expect(submit).to_be_enabled()
    expect(clear_typed).to_be_enabled()
    textbox.dispatch_event('compositionstart', {'data': ''})
    expect(submit).to_be_disabled()
    expect(clear_typed).to_be_disabled()
    expect(textbox).to_have_value('cuo')
    textbox.press('Enter')
    textbox.evaluate('(el) => el.form.requestSubmit()')
    expect(feedback).to_have_count(0)
    expect(textbox).to_be_enabled()
    textbox.fill('错')
    textbox.dispatch_event('compositionend', {'data': '错'})
    expect(textbox).to_have_value('错')
    expect(submit).to_be_enabled()
    expect(clear_typed).to_be_enabled()
    finalized_typing_resume(page, panel, textbox, submit)
    # Even if compositionend precedes the Enter-generated submit, only
    # intentional activation of the answer button may grade typing.
    textbox.press('Enter')
    textbox.evaluate('(el) => el.form.requestSubmit()')
    expect(feedback).to_have_count(0)
    submit.focus()
    page.keyboard.press('Enter')
    expect(feedback).to_contain_text('Chưa đúng.')
    expect(feedback).to_be_focused()
    expect(textbox).to_be_disabled()
    expect(clear_typed).to_have_count(0)
    panel.get_by_role('button', name='Câu tiếp theo', exact=True).click()
    result = panel.get_by_test_id('formative-summary')
    expect(result).to_have_text('Hoàn thành lượt luyện: 2/3')
    expect(result).to_be_focused()
    screen(page, 'Phiên học thử')
    panel.get_by_role('button', name='Luyện lại', exact=True).click()
    expect(feedback).to_have_count(0)
    expect(selects).to_have_count(3)
    for select in selects.all():
        expect(select).to_have_value('-1')
    expect(submit).to_be_disabled()
    # A complete but wrong permutation must grade incorrectly, without persisting it.
    meanings = [next(w['meaning'] for w in lesson['words'] if w['hanzi'] == row.locator('span').inner_text()) for row in rows.all()]
    for i in range(len(meanings)):
        selects.nth(i).select_option(label=meanings[(i + 1) % len(meanings)])
    submit.click()
    expect(feedback).to_contain_text('Chưa đúng.')
    expect(feedback).to_be_focused()
    panel.get_by_role('button', name='Kết thúc luyện tập', exact=True).click()
    expect(start).to_be_focused()
    start.click()
    selects.first.select_option(value='0')
    group.get_by_role('button', name='Kế hoạch', exact=True).click()
    expect(panel).to_have_count(0)
    learn = group.get_by_role('button', name='Học bài', exact=True)
    learn.focus()
    page.keyboard.press('Enter')
    expect(learn).to_be_focused()
    expect(selects.first).to_have_value('0')
    expect(submit).to_be_disabled()
    panel.get_by_role('button', name='Kết thúc luyện tập', exact=True).click()
    expect(start).to_be_focused()
    stopped_draft_remount(page, panel)
    expect(summary).to_have_text(before_summary)
    expect(revision).to_have_text(before_revision)
    print('PASS formative matching correct/wrong, clear/remount/reselect, unique options, Pinyin/finalized IME tab resume, stop-remount reset, keyboard/focus and unchanged revision', flush=True)


def listening_contract(page):
    panel = page.get_by_role('region', name='Luyện nghe không ghi điểm')
    group = page.get_by_role('group', name='Chức năng phiên học')
    summary = page.get_by_test_id('study-summary')
    revision = page.locator('p').filter(has_text='Revision phiên ')
    before, before_revision = summary.inner_text(), revision.inner_text()
    calls = page.evaluate('window.__pvtSpeechQA.calls.length')
    start = panel.get_by_role('button', name='Bắt đầu luyện nghe', exact=True)
    retry = panel.get_by_role('button', name='Luyện nghe lại', exact=True)
    play = panel.get_by_role('button', name='Nghe câu hỏi', exact=True)
    slow = panel.get_by_role('button', name='Nghe câu hỏi chậm', exact=True)
    stop = panel.get_by_role('button', name='Dừng câu nghe', exact=True)
    check = panel.get_by_role('button', name='Kiểm tra câu nghe', exact=True)
    clear = panel.get_by_role('button', name='Bỏ chọn nghĩa', exact=True)
    skip = panel.get_by_role('button', name='Bỏ qua câu nghe', exact=True)
    reveal = panel.get_by_role('button', name='Xem đáp án câu nghe', exact=True)
    reference = panel.get_by_test_id('listening-skip-reference')
    radios = panel.get_by_role('radio')
    playback = panel.get_by_test_id('listening-playback')
    result = panel.get_by_test_id('listening-result')
    lesson = CAT['lessons'][0]
    start.focus()
    page.keyboard.press('Enter')
    expect(panel.locator('h4')).to_be_focused()
    expect(panel.locator('[lang="zh-Hans"], [lang="zh-Latn-pinyin"]')).to_have_count(0)
    expect(reference).to_have_count(0)
    expect(reveal).to_have_count(0)
    expect(clear).to_be_disabled()
    expect(check).to_be_disabled()
    expect(radios.first).to_be_disabled()
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == calls
    page.evaluate("() => { window.__pvtSpeechQA.voices=[{lang:'zh-CN',localService:false,name:'remote'}]; }")
    play.click()
    expect(playback).to_contain_text('Không dùng giọng từ xa')
    expect(check).to_be_disabled()
    panel.locator('form').evaluate('(el) => el.requestSubmit()')
    expect(result).to_have_count(0)
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == calls
    skip.click()
    expect(result).to_contain_text('Không tính sai')
    expect(result).to_be_focused()
    expect(clear).to_have_count(0)
    expect(panel.locator('[lang="zh-Hans"]')).to_have_count(0)
    expect(reference).to_have_count(0)
    expect(reveal).to_be_enabled()
    assert reveal.bounding_box()['height'] >= 44
    cancels_before_reveal = page.evaluate('window.__pvtSpeechQA.cancels')
    reveal.focus()
    page.keyboard.press('Enter')
    expect(result).to_be_focused()
    expect(result).to_contain_text('Không tính sai, không chấm điểm.')
    hanzi = reference.locator('span[lang="zh-Hans"]').inner_text()
    word = next(w for w in lesson['words'] if w['hanzi'] == hanzi)
    expect(reference.locator('span[lang="vi"]')).to_have_text(word['meaning'])
    expect(reference.locator('span[lang="zh-Latn-pinyin"]')).to_have_text(word['pinyin'])
    expect(reveal).to_have_count(0)
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == calls
    assert page.evaluate('window.__pvtSpeechQA.cancels') == cancels_before_reveal
    expect(summary).to_have_text(before)
    expect(revision).to_have_text(before_revision)
    group.get_by_role('button', name='Kế hoạch', exact=True).click()
    expect(panel).to_have_count(0)
    group.get_by_role('button', name='Học bài', exact=True).click()
    expect(start).to_be_visible()
    expect(reference).to_have_count(0)
    start.click()
    expect(reveal).to_have_count(0)
    expect(reference).to_have_count(0)
    page.evaluate("() => { window.__pvtSpeechQA.voices=[{lang:'cmn-Hans-CN',localService:true,name:'local Mandarin'}]; }")
    listening_speech_failure_contract(page, panel, summary, revision)
    play.click()
    expect(stop).to_be_enabled()
    expect(radios.first).to_be_disabled()
    expect(check).to_be_disabled()
    audio = page.evaluate('window.__pvtSpeechQA.calls.at(-1)')
    word = next(w for w in lesson['words'] if w['hanzi'] == audio['text'])
    assert audio['local'] is True and audio['rate'] == 1
    # A vocabulary playback preempts listening; stale events cannot unlock.
    page.evaluate('() => { window.__pvtSpeechQA.old = window.__pvtSpeechQA.last; }')
    vocabulary = speech_panel(page)
    vocabulary.get_by_role('button', name='Nghe mẫu', exact=True).click()
    page.evaluate('() => { window.__pvtSpeechQA.old.onend(); window.__pvtSpeechQA.old.onerror(); }')
    expect(playback).to_contain_text('Đã dừng')
    expect(radios.first).to_be_disabled()
    expect(check).to_be_disabled()
    slow.click()
    expect(vocabulary.get_by_role('button', name='Dừng nghe', exact=True)).to_be_disabled()
    assert page.evaluate('window.__pvtSpeechQA.calls.at(-1)') == {**audio, 'rate': 0.75}
    stop.focus()
    page.evaluate('window.__pvtSpeechQA.last.onend()')
    expect(playback).to_contain_text('Đã kết thúc')
    expect(playback).to_have_attribute('tabindex','-1')
    expect(playback).to_be_focused()
    expect(stop).to_be_disabled()
    calls_after_end = page.evaluate('window.__pvtSpeechQA.calls.length')
    page.keyboard.press('Enter')
    expect(playback).to_be_focused()
    expect(result).to_have_count(0)
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == calls_after_end
    expect(radios.first).to_be_enabled()
    expect(clear).to_be_disabled()
    expect(check).to_be_disabled()
    radio = panel.get_by_role('radio', name=word['meaning'], exact=True)
    radio.focus()
    page.keyboard.press('Space')
    expect(check).to_be_enabled()
    expect(clear).to_be_enabled()
    choices_before = [(r.input_value(), r.get_attribute('name')) for r in radios.all()]
    playback_before = playback.inner_text()
    calls_before_clear = page.evaluate('window.__pvtSpeechQA.calls.length')
    cancels_before_clear = page.evaluate('window.__pvtSpeechQA.cancels')
    assert clear.bounding_box()['height'] >= 44
    clear.focus()
    page.keyboard.press('Enter')
    expect(radios.first).to_be_focused()
    expect(clear).to_be_disabled()
    expect(check).to_be_disabled()
    expect(radios.first).to_be_enabled()
    expect(panel.locator('input[type="radio"]:checked')).to_have_count(0)
    expect(playback).to_have_text(playback_before)
    assert [(r.input_value(), r.get_attribute('name')) for r in radios.all()] == choices_before
    panel.locator('form').evaluate('(el) => el.requestSubmit()')
    expect(result).to_have_count(0)
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == calls_before_clear
    assert page.evaluate('window.__pvtSpeechQA.cancels') == cancels_before_clear
    expect(summary).to_have_text(before)
    expect(revision).to_have_text(before_revision)
    # A programmatic activation while another control has focus must not steal it.
    radio.check()
    expect(clear).to_be_enabled()
    play.focus()
    clear.evaluate('(el) => el.click()')
    expect(play).to_be_focused()
    expect(clear).to_be_disabled()
    expect(check).to_be_disabled()
    expect(panel.locator('input[type="radio"]:checked')).to_have_count(0)
    expect(playback).to_have_text(playback_before)
    assert [(r.input_value(), r.get_attribute('name')) for r in radios.all()] == choices_before
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == calls_before_clear
    assert page.evaluate('window.__pvtSpeechQA.cancels') == cancels_before_clear
    expect(summary).to_have_text(before)
    expect(revision).to_have_text(before_revision)
    print('PASS listening choice clear preserves unrelated focus without replay or writes', flush=True)
    radio.check()
    expect(check).to_be_enabled()
    play.click()
    expect(clear).to_be_disabled()
    expect(check).to_be_disabled()
    expect(radio).not_to_be_checked()
    page.evaluate('window.__pvtSpeechQA.last.onend()')
    radio.check()
    check.focus()
    page.keyboard.press('Enter')
    expect(result).to_contain_text('Đúng.')
    expect(result).to_contain_text(word['hanzi'])
    expect(result).to_contain_text(word['pinyin'])
    expect(result).to_be_focused()
    expect(clear).to_have_count(0)
    expect(reveal).to_have_count(0)
    expect(reference).to_have_count(0)
    retry.click()
    play.click()
    audio_text = page.evaluate('window.__pvtSpeechQA.calls.at(-1).text')
    word = next(w for w in lesson['words'] if w['hanzi'] == audio_text)
    page.evaluate('window.__pvtSpeechQA.last.onend()')
    expect(playback).to_contain_text('Đã kết thúc')
    correct = panel.get_by_role('radio', name=word['meaning'], exact=True)
    expect(correct).to_have_count(1)
    expect(correct).to_be_enabled()
    correct_value = correct.input_value()
    # Compare radio values, not label.inner_text(): native engines may render
    # whitespace differently. Prove the selected option differs before grading.
    choices = [(r, r.input_value()) for r in radios.all()]
    assert len(choices) >= 2 and len({v for _, v in choices}) == len(choices)
    wrong, wrong_value = next((r, v) for r, v in choices if v != correct_value)
    wrong.check()
    expect(wrong).to_be_checked()
    expect(correct).not_to_be_checked()
    assert wrong.input_value() == wrong_value != correct_value
    expect(check).to_be_enabled()
    check.click()
    expect(result).to_contain_text('Chưa đúng.')
    expect(result).to_contain_text(word['meaning'])
    expect(result).to_contain_text(word['hanzi'])
    expect(reveal).to_have_count(0)
    expect(reference).to_have_count(0)
    retry.click()
    play.click()
    cancels = page.evaluate('window.__pvtSpeechQA.cancels')
    calls_before_stop = page.evaluate('window.__pvtSpeechQA.calls.length')
    stop.press('Enter')
    expect(stop).to_be_disabled()
    expect(playback).to_be_focused()
    expect(playback).to_contain_text('Đã dừng')
    page.keyboard.press('Enter')
    expect(playback).to_be_focused()
    expect(result).to_have_count(0)
    expect(check).to_be_disabled()
    expect(radios.first).to_be_disabled()
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == calls_before_stop
    assert page.evaluate('window.__pvtSpeechQA.cancels') == cancels + 1
    print('PASS speech terminal focus, repeated Enter inert, listening grade gate and no automatic replay', flush=True)
    play.click()
    audio_text = page.evaluate('window.__pvtSpeechQA.calls.at(-1).text')
    word = next(w for w in lesson['words'] if w['hanzi'] == audio_text)
    page.evaluate('() => { window.__pvtSpeechQA.old = window.__pvtSpeechQA.last; }')
    cancels = page.evaluate('window.__pvtSpeechQA.cancels')
    calls_before_reveal = page.evaluate('window.__pvtSpeechQA.calls.length')
    skip.click()
    expect(result).to_contain_text('Không tính sai')
    expect(reference).to_have_count(0)
    assert page.evaluate('window.__pvtSpeechQA.cancels') == cancels + 1
    reveal.click()
    expect(result).to_be_focused()
    expect(reference.locator('span[lang="zh-Hans"]')).to_have_text(word['hanzi'])
    expect(reference.locator('span[lang="zh-Latn-pinyin"]')).to_have_text(word['pinyin'])
    expect(reference.locator('span[lang="vi"]')).to_have_text(word['meaning'])
    page.evaluate('() => { window.__pvtSpeechQA.old.onend(); window.__pvtSpeechQA.old.onerror(); }')
    expect(result).to_contain_text('Không tính sai, không chấm điểm.')
    expect(reference.locator('span[lang="zh-Hans"]')).to_have_text(word['hanzi'])
    expect(reveal).to_have_count(0)
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == calls_before_reveal
    assert page.evaluate('window.__pvtSpeechQA.cancels') == cancels + 1
    retry.click()
    expect(reference).to_have_count(0)
    expect(reveal).to_have_count(0)
    play.click()
    cancels = page.evaluate('window.__pvtSpeechQA.cancels')
    group.get_by_role('button', name='Kế hoạch', exact=True).click()
    expect(panel).to_have_count(0)
    assert page.evaluate('window.__pvtSpeechQA.cancels') == cancels + 1
    group.get_by_role('button', name='Học bài', exact=True).click()
    expect(start).to_be_visible()
    expect(summary).to_have_text(before)
    expect(revision).to_have_text(before_revision)
    screen(page, 'Phiên học thử')
    print('PASS listening local-only, gated completion, stale/preempt, replay, correct/wrong, clear/reselect, skip/reference, reset, no speech on clear/reveal and unchanged revision; actual audio NOT RUN', flush=True)


def lesson_jump_contract(page):
    root = page.get_by_test_id('study-lesson')
    menu = root.get_by_role('group', name='Đi nhanh trong bài học')
    summary, revision = page.get_by_test_id('study-summary'), page.locator('p').filter(has_text='Revision phiên ')
    before, rev, url = summary.inner_text(), revision.inner_text(), page.url
    audio_calls = page.evaluate('window.__pvtSpeechQA.calls.length')
    top = root.get_by_role('heading', level=2, name=CAT['lessons'][0]['title'], exact=True)
    targets = (
        ('Đến từ vựng', 'Từ vựng và nghe mẫu', 'Về đầu bài từ phần từ vựng'),
        ('Đến luyện tập', 'Luyện tập không ghi điểm', 'Về đầu bài từ phần luyện tập'),
        ('Đến luyện nghe', 'Luyện nghe không ghi điểm', 'Về đầu bài từ phần luyện nghe'),
        ('Đến kiểm tra cuối bài', 'Kiểm tra cuối bài', 'Về đầu bài từ phần kiểm tra'),
    )
    def visible_focus(heading):
        expect(heading).to_be_focused()
        box = heading.bounding_box()
        assert box and box['y'] >= -1 and box['y'] + box['height'] <= 720, box
        assert heading.get_attribute('tabindex') == '-1'
        assert page.url == url
    for button, name, back in targets:
        control = menu.get_by_role('button', name=button, exact=True)
        control.focus()
        page.keyboard.press('Enter')
        visible_focus(root.get_by_role('heading', level=3, name=name, exact=True))
        root.get_by_role('button', name=back, exact=True).click()
        visible_focus(top)
    # Jumping between sections must not remount the current formative, listening
    # or assessment draft. No automatic speech or persisted study change.
    menu.get_by_role('button', name='Đến luyện tập', exact=True).click()
    practice = root.get_by_role('region', name='Luyện tập không ghi điểm')
    practice.get_by_role('button', name='Bắt đầu luyện tập', exact=True).click()
    select = practice.get_by_role('combobox').first
    select.select_option(value='0')
    root.get_by_role('button', name='Về đầu bài từ phần luyện tập', exact=True).click()
    menu.get_by_role('button', name='Đến luyện nghe', exact=True).click()
    listening = root.get_by_role('region', name='Luyện nghe không ghi điểm')
    listening.get_by_role('button', name='Bắt đầu luyện nghe', exact=True).click()
    root.get_by_role('button', name='Về đầu bài từ phần luyện nghe', exact=True).click()
    menu.get_by_role('button', name='Đến kiểm tra cuối bài', exact=True).click()
    radio = root.locator('input[type=radio][name^="study-"]').first
    radio.check()
    expect(root.get_by_test_id('assessment-progress')).to_contain_text('Đã trả lời 1/')
    root.get_by_role('button', name='Về đầu bài từ phần kiểm tra', exact=True).click()
    menu.get_by_role('button', name='Đến luyện tập', exact=True).click()
    expect(select).to_have_value('0')
    menu.get_by_role('button', name='Đến luyện nghe', exact=True).click()
    expect(listening.get_by_test_id('listening-playback')).to_contain_text('Chọn Nghe câu hỏi')
    menu.get_by_role('button', name='Đến kiểm tra cuối bài', exact=True).click()
    expect(radio).to_be_checked()
    expect(root.get_by_test_id('assessment-progress')).to_contain_text('Đã trả lời 1/')
    expect(summary).to_have_text(before)
    expect(revision).to_have_text(rev)
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == audio_calls
    assert page.url == url
    screen(page, 'Phiên học thử')
    # Internal tab navigation resets listening, but retains practice and assessment.
    group = page.get_by_role('group', name='Chức năng phiên học')
    group.get_by_role('button', name='Kế hoạch', exact=True).click()
    expect(root).to_have_count(0)
    group.get_by_role('button', name='Học bài', exact=True).click()
    expect(select).to_have_value('0')
    expect(practice.get_by_role('button', name='Kiểm tra đáp án', exact=True)).to_be_disabled()
    expect(listening.get_by_role('button', name='Bắt đầu luyện nghe', exact=True)).to_be_visible()
    expect(root.get_by_test_id('assessment-progress')).to_contain_text('Đã trả lời 1/')
    expect(radio).to_be_checked()
    expect(revision).to_have_text(rev)
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == audio_calls
    # An actual route exit discards both drafts.
    page.get_by_role('link', name='Về Hôm nay (giữ phiên trong bộ nhớ)', exact=True).click()
    expect(page.get_by_role('heading', level=1, name='Hôm nay', exact=True)).to_be_visible()
    expect(page.locator('#main')).to_be_focused()
    page.get_by_role('link', name='Tiếp tục phiên học', exact=True).click()
    expect(page.get_by_role('heading', level=1, name='Phiên học thử', exact=True)).to_be_visible()
    expect(page.locator('#main')).to_be_focused()
    group.get_by_role('button', name='Học bài', exact=True).click()
    expect(root.get_by_test_id('assessment-progress')).to_contain_text('Đã trả lời 0/')
    expect(practice.get_by_role('button', name='Bắt đầu luyện tập', exact=True)).to_be_visible()
    expect(root.locator('input[type=radio]:checked')).to_have_count(0)
    expect(revision).to_have_text(rev)
    expect(summary).to_have_text(before)
    assert page.url == url
    assert page.evaluate('window.__pvtSpeechQA.calls.length') == audio_calls
    print('PASS 320px lesson jumps, assessment and formative tab retention, route reset, no audio/revision changes', flush=True)


def run(browser, engine, base):
    context = browser.new_context(viewport={'width': 320, 'height': 720})
    context.add_init_script("""for (const key of ['indexedDB', 'localStorage', 'sessionStorage']) {
        Object.defineProperty(window,key,{get(){throw Error(key+' forbidden')}});
    }""")
    # Explicit synthetic speech service. No real audio/voice quality claim.
    context.add_init_script("""(() => {
        class Utterance {
            constructor(text){this.text=text;this.voice=null;this.lang='';this.rate=1}
        }
        const qa={voices:[],calls:[],cancels:0,last:null,failCancel:false,speakMode:'normal',Constructor:Utterance};
        window.__pvtSpeechQA=qa;
        Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,writable:true,value:Utterance});
        Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
            getVoices:()=>qa.voices.slice(),
            speak(u){qa.last=u;qa.calls.push({text:u.text,lang:u.lang,voice:u.voice?.name,
                local:u.voice?.localService,rate:u.rate});
                if(qa.speakMode==='sync-end'||qa.speakMode==='end-throw')u.onend();
                if(qa.speakMode==='end-throw')throw Error('synthetic speak failure');
            },
            cancel(){qa.cancels++;if(qa.failCancel)throw Error('synthetic cancel failure');qa.last?.onerror?.()}
        }});
    })()""")
    try:
        page = context.new_page()
        errors = []
        requests = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda req: requests.append(req.url))
        page.goto(base)
        screen(page, 'Hôm nay')
        expect(page.locator('html')).to_have_attribute('lang', 'vi')
        expect(page.get_by_role('main', name='Nội dung chính')).to_have_count(1)
        main = page.get_by_role('main', name='Nội dung chính')
        skip = page.get_by_role('button', name='Bỏ qua điều hướng, tới nội dung chính')
        original_url = page.url
        page.keyboard.press('Tab')
        expect(skip).to_be_focused()
        box = skip.bounding_box()
        assert box and box['y'] >= 0 and box['y'] + box['height'] <= 720, 'Focused skip control clipped'
        page.keyboard.press('Enter')
        expect(main).to_be_focused()
        assert page.url == original_url, 'Skip control changed HashRouter route'
        nav = page.get_by_role('navigation', name='Điều hướng chính')
        for label in (*ROUTES[1:], ROUTES[0]):
            link = nav.get_by_role('link', name=label, exact=True)
            link.focus()
            page.keyboard.press('Enter')
            screen(page, label)
            expect(main).to_be_focused()
            expect(link).to_have_attribute('aria-current', 'page')
        page.go_back()
        screen(page, 'Cá nhân')
        expect(main).to_be_focused()
        page.go_forward()
        screen(page, 'Hôm nay')
        expect(main).to_be_focused()
        page.goto(base+'#/lesson/foundation-06')
        screen(page, 'Gia đình và bạn học')
        expect(page.locator('.hanzi[lang="zh-Hans"]')).to_have_count(6)
        expect(page.locator('.pinyin[lang="zh-Latn-pinyin"]')).to_have_count(6)
        # Text enlargement simulation; not native browser zoom or screen-reader QA.
        page.evaluate("document.documentElement.style.fontSize='200%'")
        screen(page, 'Gia đình và bạn học')
        feedback(page, 'word', 'foundation-06', 'f06-nver')
        before_cancel = speech_contract(page)
        screen(page, 'Gia đình và bạn học')
        page.evaluate("document.documentElement.style.fontSize=''")
        page.get_by_role('link', name='Làm bài thử').click()
        screen(page, 'Gia đình và bạn học – bài thử')
        assert page.evaluate('window.__pvtSpeechQA.cancels') == before_cancel + 1, 'Route did not cancel speech'
        expect(main).to_be_focused()
        for question in page.locator('fieldset').all():
            expect(question.locator('legend')).not_to_be_empty()
        issue = feedback(page, 'question', 'foundation-06', 'f06-q1')
        # Shared assessment UI: count selections, jump without answering, then grade.
        lesson = next(l for l in CAT['lessons'] if l['id'] == 'foundation-06')
        questions = lesson['questions']
        fields = page.locator('fieldset')
        progress = page.get_by_test_id('assessment-progress')
        jump = page.get_by_role('button', name='Tới câu chưa trả lời', exact=True)
        submit = page.get_by_role('button', name='Chấm bài', exact=True)
        top_nav = page.get_by_test_id('assessment-start-navigation')
        top_jump = top_nav.get_by_role('button',name='Tới câu chưa trả lời từ đầu',exact=True)
        last_jump = top_nav.get_by_role('button',name='Tới câu cuối',exact=True)
        expect(top_nav).to_contain_text(f'Còn {len(questions)}/{len(questions)} câu chưa trả lời.')
        top_jump.press('Enter')
        expect(fields.first.get_by_role('radio').first).to_be_focused()
        expect(page.locator('input[type=radio]:checked')).to_have_count(0)
        expect(progress).to_have_text(f'Đã trả lời 0/{len(questions)} câu.')
        expect(submit).to_be_disabled()
        def option_snapshot():
            return fields.locator('input[type=radio]').evaluate_all('(nodes) => nodes.map(n => [n.value,n.parentElement.innerText])')
        initial_order = option_snapshot()
        clear = fields.first.get_by_role('button',name='Bỏ chọn câu 1',exact=True)
        expect(clear).to_be_disabled()
        for i,q in enumerate(questions):
            rows = fields.nth(i).locator('input[type=radio]').evaluate_all('(nodes) => nodes.map(n => [Number(n.value),n.parentElement.innerText.trim()])')
            assert sorted(rows) == [list(pair) for pair in enumerate(q['options'])], 'Displayed labels do not match canonical values'
        page.get_by_role('radio').first.check()
        expect(page.locator('details.content-feedback a')).to_have_attribute('href', issue)
        expect(progress).to_have_text(f'Đã trả lời 1/{len(questions)} câu.')
        jump.focus()
        page.keyboard.press('Enter')
        expect(fields.nth(1).get_by_role('radio').first).to_be_focused()
        expect(page.locator('input[type=radio]:checked')).to_have_count(1)
        expect(progress).to_have_text(f'Đã trả lời 1/{len(questions)} câu.')
        expect(submit).to_be_disabled()
        for i,q in enumerate(questions):
            choice = (q['answer']+1)%len(q['options']) if i==0 else q['answer']
            fields.nth(i).locator(f'input[type=radio][value="{choice}"]').check()
        assert option_snapshot()==initial_order, 'Choice order changed within attempt'
        expect(progress).to_have_text(f'Đã trả lời {len(questions)}/{len(questions)} câu.')
        expect(jump).to_be_disabled()
        expect(top_jump).to_be_disabled()
        expect(top_nav).to_contain_text(f'Còn 0/{len(questions)} câu chưa trả lời.')
        last_jump.press('Enter')
        expect(fields.last.locator('input[type=radio]:checked')).to_be_focused()
        expect(page.locator('input[type=radio]:checked')).to_have_count(len(questions))
        expect(page.get_by_text('Đáp án đúng:',exact=True)).to_have_count(0)
        expect(submit).to_be_enabled()
        expect(clear).to_be_enabled()
        other_radio = fields.nth(1).locator('input[type=radio]:checked')
        other_radio.focus()
        clear.evaluate('(el) => el.click()')
        expect(other_radio).to_be_focused()
        expect(fields.first.locator('input[type=radio]:checked')).to_have_count(0)
        expect(page.locator('input[type=radio]:checked')).to_have_count(len(questions)-1)
        expect(progress).to_have_text(f'Đã trả lời {len(questions)-1}/{len(questions)} câu.')
        assert option_snapshot()==initial_order
        fields.first.locator(f'input[type=radio][value="{(questions[0]["answer"]+1)%len(questions[0]["options"])}"]').check()
        expect(clear).to_be_enabled()
        print('PASS assessment clear preserves focus in another question', flush=True)
        clear.focus()
        page.keyboard.press('Enter')
        expect(fields.first.get_by_role('radio').first).to_be_focused()
        expect(clear).to_be_disabled()
        expect(fields.first.locator('input[type=radio]:checked')).to_have_count(0)
        expect(progress).to_have_text(f'Đã trả lời {len(questions)-1}/{len(questions)} câu.')
        expect(submit).to_be_disabled()
        expect(jump).to_be_enabled()
        expect(page.locator('input[type=radio]:checked')).to_have_count(len(questions)-1)
        expect(page.get_by_text('Đáp án đúng:', exact=True)).to_have_count(0)
        assert option_snapshot()==initial_order
        jump.click()
        expect(fields.first.get_by_role('radio').first).to_be_focused()
        choice = (questions[0]['answer']+1)%len(questions[0]['options'])
        fields.first.locator(f'input[type=radio][value="{choice}"]').check()
        expect(submit).to_be_enabled()
        expect(jump).to_be_disabled()
        submit.focus()
        page.keyboard.press('Enter')
        result_heading = page.get_by_role('heading',name=f'Kết quả: {len(questions)-1}/{len(questions)}',exact=True)
        expect(result_heading).to_be_visible()
        expect(result_heading).to_have_attribute('tabindex','-1')
        expect(result_heading).to_be_focused()
        assert option_snapshot()==initial_order, 'Grading changed displayed order'
        expect(fields.first.get_by_text('Đáp án đúng: '+questions[0]['options'][questions[0]['answer']],exact=True)).to_be_visible()
        expect(page.get_by_text('Đáp án đúng:',exact=True)).to_have_count(1)
        expect(fields.first.get_by_role('radio').first).to_be_disabled()
        expect(progress).to_have_count(0)
        expect(jump).to_have_count(0)
        expect(top_nav).to_have_count(0)
        expect(clear).to_have_count(0)
        expect(page.locator('details.content-feedback a')).to_have_attribute('href', issue)
        reset = page.get_by_role('button',name='Làm lại',exact=True)
        retry_order = retry_with_known_order(page, fields, reset, lesson['id'])
        expect(clear).to_be_disabled()
        expect(fields.first.get_by_role('radio').first).to_be_focused()
        expect(progress).to_have_text(f'Đã trả lời 0/{len(questions)} câu.')
        expect(top_jump).to_be_enabled()
        expect(top_nav).to_contain_text(f'Còn {len(questions)}/{len(questions)} câu chưa trả lời.')
        expect(page.locator('input[type=radio]:checked')).to_have_count(0)
        expect(page.get_by_text('Đáp án đúng:',exact=True)).to_have_count(0)
        expect(submit).to_be_disabled()
        jump.click()
        expect(fields.first.get_by_role('radio').first).to_be_focused()
        screen(page, 'Gia đình và bạn học – bài thử')
        # Select the first displayed (not canonical-position-zero) choice by keyboard.
        first_value = retry_order[0]
        page.keyboard.press('Space')
        expect(fields.first.locator(f'input[type=radio][value="{first_value}"]')).to_be_checked()
        expect(progress).to_have_text(f'Đã trả lời 1/{len(questions)} câu.')
        for i,q in enumerate(questions[1:], start=1):
            choice = q['answer']
            fields.nth(i).locator(f'input[type=radio][value="{choice}"]').check()
        assert radio_order(fields) == retry_order, 'Retry order changed after selecting'
        submit.focus()
        page.keyboard.press('Enter')
        expected_score = len(questions) - int(first_value != questions[0]['answer'])
        expect(page.get_by_role('heading',name=f'Kết quả: {expected_score}/{len(questions)}',exact=True)).to_be_focused()
        assert radio_order(fields) == retry_order, 'Retry order changed after grading'
        print('PASS',engine,'read-only assessment count, keyboard jump, result focus, known retry seed and keyboard canonical grade',flush=True)
        page.goto(base+'#/study')
        screen(page, 'Phiên học thử')
        start = page.get_by_role('button', name='Bắt đầu phiên trống')
        start.focus()
        page.keyboard.press('Enter')
        screen(page, 'Phiên học thử')
        group = page.get_by_role('group', name='Chức năng phiên học')
        active = group.get_by_role('button', name='Kế hoạch')
        expect(active).to_have_attribute('aria-pressed', 'true')
        active.focus()
        page.keyboard.press('Tab')
        page.keyboard.press('Shift+Tab')
        expect(active).to_be_focused()
        assert active.evaluate("(el) => getComputedStyle(el).outlineStyle === 'solid'"), 'Selected state obscures focus'
        settings = group.get_by_role('button', name='Cài đặt')
        settings.focus()
        page.keyboard.press('Enter')
        expect(settings).to_have_attribute('aria-pressed', 'true')
        expect(active).to_have_attribute('aria-pressed', 'false')
        expect(page.get_by_label('Phút mỗi buổi')).to_be_visible()
        screen(page, 'Phiên học thử')
        group.get_by_role('button', name='Học bài').click()
        feedback(page, 'word', 'foundation-01', 'f01-nihao')
        feedback(page, 'question', 'foundation-01', 'q1')
        lesson_jump_contract(page)
        formative_contract(page)
        listening_contract(page)
        before = page.get_by_test_id('study-summary').inner_text()
        speech = speech_panel(page)
        speech.get_by_label('Từ để nghe').select_option('f01-nihao')
        # Reinitialize voices even if the browser performed a full navigation.
        page.evaluate("() => { window.__pvtSpeechQA.voices=[{lang:'cmn-Hans-CN',localService:true,name:'local Mandarin'}]; }")
        speech.get_by_role('button', name='Nghe mẫu', exact=True).click()
        expect(speech.get_by_role('status')).to_contain_text('Đã yêu cầu phát')
        assert page.evaluate('window.__pvtSpeechQA.calls.at(-1)') == {
            'text':'你好','lang':'cmn-Hans-CN','voice':'local Mandarin','local':True,'rate':1}
        expect(page.get_by_test_id('study-summary')).to_have_text(before)
        cancels = page.evaluate('window.__pvtSpeechQA.cancels')
        group.get_by_role('button', name='Kế hoạch', exact=True).click()
        expect(speech).to_have_count(0)
        assert page.evaluate('window.__pvtSpeechQA.cancels') == cancels + 1
        expect(page.get_by_test_id('study-summary')).to_have_text(before)
        screen(page, 'Phiên học thử')
        print('PASS', engine, 'mocked local Mandarin speech only, normal/slow, no default fallback, stop/route cleanup, study summary unchanged; actual audio NOT RUN', flush=True)
        print('PASS', engine, 'content feedback catalog IDs only; no external request or automatic submission', flush=True)
        assert not errors, errors
        assert all(url.startswith(base) for url in requests), requests
        print('PASS', engine, '320px reflow, keyboard skip and navigation, focus, history, titles, language and pressed-state checks', flush=True)
    finally:
        context.close()


if __name__ == '__main__':
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=ROOT))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/architecture-preview/dist/'
    try:
        with sync_playwright() as p:
            for engine in ('chromium', 'webkit'):
                browser = getattr(p, engine).launch()
                try:
                    run(browser, engine, base)
                finally:
                    browser.close()
    finally:
        server.shutdown()
        server.server_close()
