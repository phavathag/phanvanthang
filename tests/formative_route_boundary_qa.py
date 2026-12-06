"""Synthetic composition interruption at the real StudyHub route boundary."""
from playwright.sync_api import expect


def formative_route_boundary_contract(page, base, lesson, export_state, saved, begin_typing):
    panel = page.get_by_role('region', name='Luyện tập không ghi điểm')
    start = panel.get_by_role('button', name='Bắt đầu luyện tập', exact=True)
    check = panel.get_by_role('button', name='Kiểm tra đáp án', exact=True)
    textbox = panel.get_by_role('textbox', name='Chữ Hán của bạn')
    outcome = panel.get_by_role('status')
    summary = page.get_by_test_id('study-summary')
    revision = page.locator('p').filter(has_text='Revision phiên ')
    before, rev = summary.inner_text(), revision.inner_text()
    calls = page.evaluate('window.__pvtReviewSpeechQA.calls.length')

    begin_typing(start)
    expect(textbox).to_have_value('')
    prompt = panel.get_by_test_id('formative-prompt').inner_text()
    confirmed = next(w['hanzi'] for w in lesson['words'] if w['meaning'] == prompt)
    textbox.fill(confirmed)
    expect(check).to_be_enabled()
    plan = page.get_by_role('button', name='Kế hoạch', exact=True)
    learn = page.get_by_role('button', name='Học bài', exact=True)
    def switch_tabs():
        plan.click()
        expect(panel).to_have_count(0)
        learn.focus()
        page.keyboard.press('Enter')
        expect(learn).to_be_focused()
        expect(panel.get_by_test_id('formative-prompt')).to_have_text(prompt)
    switch_tabs()
    expect(textbox).to_have_value(confirmed)
    expect(check).to_be_enabled()
    textbox.dispatch_event('compositionstart', {'data': ''})
    textbox.fill('cuo')
    expect(check).to_be_disabled()
    switch_tabs()
    expect(textbox).to_have_value(confirmed)
    expect(check).to_be_enabled()
    expect(outcome).to_have_count(0)
    assert export_state() == saved, 'Internal draft/IME change modified backup'

    textbox.fill('cuo')
    expect(check).to_be_enabled()
    textbox.dispatch_event('compositionstart', {'data': ''})
    expect(check).to_be_disabled()
    textbox.press('Enter')
    textbox.evaluate('(el) => el.form.requestSubmit()')
    expect(outcome).to_have_count(0)
    expect(revision).to_have_text(rev)

    # Real route exit, not an internal function switch. The unfinished IME
    # and round must not survive, even if the learner returns to this lesson.
    page.get_by_role('link', name='Về Hôm nay (giữ phiên trong bộ nhớ)', exact=True).click()
    expect(page).to_have_url(base + '#/')
    expect(page.get_by_role('heading', level=1, name='Hôm nay', exact=True)).to_be_visible()
    expect(page.locator('#main')).to_be_focused()
    expect(panel).to_have_count(0)
    page.get_by_role('link', name='Tiếp tục phiên học', exact=True).click()
    expect(page).to_have_url(base + '#/study')
    expect(page.locator('#main')).to_be_focused()
    page.get_by_role('button', name='Học bài', exact=True).click()
    page.get_by_role('button', name=lesson['title'], exact=True).click()
    expect(start).to_be_visible()
    expect(outcome).to_have_count(0)
    expect(textbox).to_have_count(0)
    expect(summary).to_have_text(before)
    expect(revision).to_have_text(rev)
    assert export_state() == saved, 'Interrupted formative round changed backup'

    # Start a genuinely new round. The old composition state must not block
    # explicit grading, and Enter in the typing field still must not grade.
    begin_typing(start)
    expect(textbox).to_have_value('')
    expect(check).to_be_disabled()
    prompt = panel.get_by_test_id('formative-prompt').inner_text()
    correct = next(w['hanzi'] for w in lesson['words'] if w['meaning'] == prompt)
    textbox.fill(correct)
    expect(check).to_be_enabled()
    textbox.press('Enter')
    textbox.evaluate('(el) => el.form.requestSubmit()')
    expect(outcome).to_have_count(0)
    check.focus()
    page.keyboard.press('Enter')
    expect(outcome).to_contain_text('Đúng.')
    expect(outcome).to_be_focused()
    panel.get_by_role('button', name='Kết thúc luyện tập', exact=True).click()
    expect(start).to_be_focused()
    expect(revision).to_have_text(rev)
    expect(summary).to_have_text(before)
    assert page.evaluate('window.__pvtReviewSpeechQA.calls.length') == calls, 'Unexpected speech on route return'
    assert export_state() == saved, 'Fresh formative round changed backup'
    print('PASS formative tab resume, discard open synthetic IME, route reset, fresh explicit submit, focus and JSON parity; native IME NOT RUN', flush=True)
