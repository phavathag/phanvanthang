"""Regression checks for retained formative drafts and explicit reset boundaries."""
from playwright.sync_api import expect


def switch_formative_tabs(page, panel):
    group = page.get_by_role('group', name='Chức năng phiên học')
    group.get_by_role('button', name='Kế hoạch', exact=True).click()
    expect(panel).to_have_count(0)
    learn = group.get_by_role('button', name='Học bài', exact=True)
    learn.focus()
    page.keyboard.press('Enter')
    expect(learn).to_be_focused()
    expect(panel).to_be_visible()


def selected_pinyin_resume(page, panel, radio, submit):
    prompt = panel.get_by_test_id('formative-prompt').inner_text()
    options = panel.get_by_role('radio').evaluate_all(
        '(nodes) => nodes.map(n => [n.value, n.parentElement.innerText])')
    expect(radio).to_be_checked()
    switch_formative_tabs(page, panel)
    expect(panel.get_by_test_id('formative-prompt')).to_have_text(prompt)
    assert panel.get_by_role('radio').evaluate_all(
        '(nodes) => nodes.map(n => [n.value, n.parentElement.innerText])') == options
    expect(radio).to_be_checked()
    expect(panel.locator('input[type=radio]:checked')).to_have_count(1)
    expect(submit).to_be_enabled()
    expect(panel.get_by_role('status')).to_have_count(0)
    clear = panel.get_by_role('button', name='Bỏ chọn Pinyin', exact=True)
    expect(clear).to_be_enabled()
    clear.focus()
    page.keyboard.press('Enter')
    expect(panel.get_by_role('radio').first).to_be_focused()
    expect(clear).to_be_disabled()
    expect(panel.locator('input[type=radio]:checked')).to_have_count(0)
    expect(submit).to_be_disabled()
    expect(panel.get_by_role('status')).to_have_count(0)
    switch_formative_tabs(page, panel)
    expect(panel.get_by_test_id('formative-prompt')).to_have_text(prompt)
    assert panel.get_by_role('radio').evaluate_all(
        '(nodes) => nodes.map(n => [n.value, n.parentElement.innerText])') == options
    expect(panel.locator('input[type=radio]:checked')).to_have_count(0)
    expect(clear).to_be_disabled()
    expect(submit).to_be_disabled()
    expect(panel.get_by_role('status')).to_have_count(0)
    radio.focus()
    page.keyboard.press('Space')
    expect(radio).to_be_checked()
    expect(submit).to_be_enabled()
    expect(clear).to_be_enabled()


def finalized_typing_resume(page, panel, textbox, submit):
    prompt = panel.get_by_test_id('formative-prompt').inner_text()
    text = textbox.input_value()
    assert text.strip(), 'Fixture must contain finalized text'
    expect(submit).to_be_enabled()
    switch_formative_tabs(page, panel)
    expect(panel.get_by_test_id('formative-prompt')).to_have_text(prompt)
    expect(textbox).to_have_value(text)
    expect(submit).to_be_enabled()
    expect(panel.get_by_role('status')).to_have_count(0)
    clear = panel.get_by_role('button', name='Xóa chữ đã nhập', exact=True)
    expect(clear).to_be_enabled()
    clear.focus()
    page.keyboard.press('Enter')
    expect(textbox).to_be_focused()
    expect(textbox).to_have_value('')
    expect(clear).to_be_disabled()
    expect(submit).to_be_disabled()
    textbox.evaluate('(el) => el.form.requestSubmit()')
    expect(panel.get_by_role('status')).to_have_count(0)
    switch_formative_tabs(page, panel)
    expect(panel.get_by_test_id('formative-prompt')).to_have_text(prompt)
    expect(textbox).to_have_value('')
    expect(clear).to_be_disabled()
    expect(submit).to_be_disabled()
    expect(panel.get_by_role('status')).to_have_count(0)
    textbox.fill(text)
    expect(clear).to_be_enabled()
    expect(submit).to_be_enabled()


def prepare_notebook_retry_draft(page):
    panel = page.get_by_role('region', name='Luyện tập không ghi điểm')
    panel.get_by_role('button', name='Bắt đầu luyện tập', exact=True).click()
    select = panel.get_by_role('combobox').first
    select.select_option(value='0')
    switch_formative_tabs(page, panel)
    expect(select).to_have_value('0')
    expect(panel.get_by_role('button', name='Kiểm tra đáp án', exact=True)).to_be_disabled()
    return panel


def expect_cleared_formative_draft(panel):
    start = panel.get_by_role('button', name='Bắt đầu luyện tập', exact=True)
    expect(start).to_be_visible()
    expect(panel.get_by_role('combobox')).to_have_count(0)
    expect(panel.get_by_role('status')).to_have_count(0)
    expect(panel.get_by_test_id('formative-summary')).to_have_count(0)


def stopped_draft_remount(page, panel):
    switch_formative_tabs(page, panel)
    expect_cleared_formative_draft(panel)
    start = panel.get_by_role('button', name='Bắt đầu luyện tập', exact=True)
    start.click()
    selects = panel.get_by_role('combobox')
    expect(selects).to_have_count(3)
    for select in selects.all():
        expect(select).to_have_value('-1')
    expect(panel.get_by_role('button', name='Kiểm tra đáp án', exact=True)).to_be_disabled()
    panel.get_by_role('button', name='Kết thúc luyện tập', exact=True).click()
    expect(start).to_be_focused()
