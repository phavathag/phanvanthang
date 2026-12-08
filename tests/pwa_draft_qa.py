"""Synthetic unfinished study drafts at PWA update and outage boundaries."""
from playwright.sync_api import expect
from formative_tab_resume_qa import expect_cleared_formative_draft


RADIOS = 'input[type=radio][name^="study-"]'


def lesson_panel(page):
    return page.get_by_test_id('study-lesson')


def practice_panel(page):
    return lesson_panel(page).get_by_role('region', name='Luy\u1ec7n t\u1eadp kh\u00f4ng ghi \u0111i\u1ec3m')


def open_lesson(page):
    page.get_by_role('button', name='H\u1ecdc b\u00e0i', exact=True).click()
    expect(lesson_panel(page)).to_be_visible()


def snapshot(page):
    lesson, practice = lesson_panel(page), practice_panel(page)
    return {
        'match': practice.get_by_role('combobox').evaluate_all(
            '(nodes) => nodes.map(n => [n.value, Array.from(n.options, o => [o.value, o.text, o.disabled])])'),
        'assessment': lesson.locator(RADIOS).evaluate_all(
            '(nodes) => nodes.map(n => [n.name, n.value, n.checked, n.parentElement.innerText])'),
        'summary': page.get_by_test_id('study-summary').inner_text(),
        'revision': page.locator('p').filter(has_text='Revision phi\u00ean ').inner_text(),
    }


def assert_unsubmitted_drafts(page, expected):
    lesson, practice = lesson_panel(page), practice_panel(page)
    expect(practice.get_by_role('combobox')).to_have_count(3)
    expect(practice.get_by_role('button', name='Ki\u1ec3m tra \u0111\u00e1p \u00e1n', exact=True)).to_be_disabled()
    expect(practice.get_by_role('status')).to_have_count(0)
    expect(lesson.locator(RADIOS + ':checked')).to_have_count(1)
    expect(lesson.get_by_test_id('assessment-progress')).to_contain_text('\u0110\u00e3 tr\u1ea3 l\u1eddi 1/')
    expect(lesson.get_by_role('button', name='Ghi k\u1ebft qu\u1ea3 b\u00e0i th\u1eed', exact=True)).to_be_disabled()
    assert snapshot(page) == expected, 'Draft, choices, revision or study summary changed'


def start_unsubmitted_drafts(page):
    open_lesson(page)
    practice = practice_panel(page)
    expect_cleared_formative_draft(practice)
    lesson = lesson_panel(page)
    expect(lesson.locator(RADIOS + ':checked')).to_have_count(0)
    practice.get_by_role('button', name='B\u1eaft \u0111\u1ea7u luy\u1ec7n t\u1eadp', exact=True).click()
    practice.get_by_role('combobox').first.select_option(value='0')
    lesson.locator(RADIOS).first.check()
    expected = snapshot(page)
    assert [row[0] for row in expected['match']] == ['0', '-1', '-1']
    assert_unsubmitted_drafts(page, expected)
    return expected


def park_drafts(page):
    page.get_by_role('button', name='K\u1ebf ho\u1ea1ch', exact=True).click()
    expect(lesson_panel(page)).to_have_count(0)


def resume_drafts(page, expected):
    learn = page.get_by_role('button', name='H\u1ecdc b\u00e0i', exact=True)
    learn.focus()
    page.keyboard.press('Enter')
    expect(learn).to_be_focused()
    assert_unsubmitted_drafts(page, expected)


def assert_restored_without_drafts(page):
    open_lesson(page)
    expect_cleared_formative_draft(practice_panel(page))
    lesson = lesson_panel(page)
    expect(lesson.locator(RADIOS + ':checked')).to_have_count(0)
    expect(lesson.get_by_test_id('assessment-progress')).to_contain_text('\u0110\u00e3 tr\u1ea3 l\u1eddi 0/')
    expect(lesson.get_by_role('button', name='Ghi k\u1ebft qu\u1ea3 b\u00e0i th\u1eed', exact=True)).to_be_disabled()
