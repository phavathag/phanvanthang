"""Synthetic browser checks for the RAM review round's lifetime boundary."""
from playwright.sync_api import expect


def review_round_boundary_contract(page, base, export_state, saved, expect_modes, hear_review):
    card = page.get_by_role('region', name='Thẻ ôn', exact=True)
    show = card.get_by_role('button', name='Hiện đáp án', exact=True)
    answer = card.get_by_role('group', name='Đáp án thẻ ôn', exact=True)
    speech = card.get_by_role('region', name='Nghe từ vựng')
    stale = card.get_by_test_id('review-round-conflict')
    progress = card.get_by_test_id('review-progress')
    stop = card.get_by_role('button', name='Kết thúc lượt ôn', exact=True)
    next_card = card.get_by_role('button', name='Thẻ tiếp theo', exact=True)
    free = page.get_by_role('button', name='Luyện tự do', exact=True)
    review = page.get_by_role('button', name='Ôn FSRS', exact=True)
    settings = page.get_by_role('button', name='Cài đặt', exact=True)
    plan = page.get_by_role('button', name='Kế hoạch', exact=True)
    qa = 'window.__pvtReviewSpeechQA'

    def assert_no_write():
        assert export_state() == saved, 'Review boundary changed exported progress'

    def invalidate_round():
        settings.click()
        expect(card).to_have_count(0)
        toggle = page.get_by_label('Hiện Pinyin trong bài học', exact=True)
        original = toggle.is_checked()
        toggle.set_checked(not original)
        toggle.set_checked(original)
        review.click()
        expect(stale).to_be_visible()
        expect_modes(True)
        expect(speech).to_have_count(0)
        assert_no_write()

    # Unrevealed stale card: do not reveal an answer or expose speech.
    expect_modes(False)
    free.click()
    first = card.locator('.hanzi').inner_text()
    invalidate_round()
    expect(show).to_be_disabled()
    show.evaluate('(el)=>el.click()')
    expect(answer).to_have_count(0)
    expect(card.locator('.hanzi')).to_have_text(first)
    expect(progress).to_have_text('Đã hoàn tất 0/6 thẻ.')
    assert_no_write()
    stop.click()
    expect_modes(False)

    # Revealed stale free card: retain the count but prevent advancing.
    free.click()
    show.click()
    next_card.click()
    show.click()
    second = card.locator('.hanzi').inner_text()
    expect(progress).to_have_text('Đã hoàn tất 1/6 thẻ.')
    hear_review()
    cancels = page.evaluate(qa + '.cancels')
    calls = page.evaluate(qa + '.calls.length')
    invalidate_round()
    expect(answer).to_be_visible()
    expect(next_card).to_be_disabled()
    next_card.evaluate('(el)=>el.click()')
    expect(card.locator('.hanzi')).to_have_text(second)
    expect(progress).to_have_text('Đã hoàn tất 1/6 thẻ.')
    assert page.evaluate(qa + '.cancels') == cancels + 1
    assert page.evaluate(qa + '.calls.length') == calls
    assert_no_write()
    stop.click()
    expect_modes(False)

    # A true route exit is not internal tab navigation. Only committed RAM
    # progress survives; the transient round must not silently resume.
    free.click()
    show.click()
    next_card.click()
    show.click()
    expect(progress).to_have_text('Đã hoàn tất 1/6 thẻ.')
    hear_review()
    cancels = page.evaluate(qa + '.cancels')
    calls = page.evaluate(qa + '.calls.length')
    page.get_by_role('link', name='Về Hôm nay (giữ phiên trong bộ nhớ)', exact=True).click()
    expect(page).to_have_url(base + '#/')
    expect(page.get_by_role('heading', level=1, name='Hôm nay', exact=True)).to_be_visible()
    expect(page.locator('#main')).to_be_focused()
    expect(card).to_have_count(0)
    assert page.evaluate(qa + '.cancels') == cancels + 1
    page.get_by_role('link', name='Tiếp tục phiên học', exact=True).click()
    expect(page).to_have_url(base + '#/study')
    expect(page.get_by_role('heading', level=1, name='Phiên học thử', exact=True)).to_be_visible()
    expect(page.locator('#main')).to_be_focused()
    review.click()
    expect_modes(False)
    expect(card).to_have_count(0)
    assert_no_write()
    free.click()
    expect(progress).to_have_text('Đã hoàn tất 0/6 thẻ.')
    expect(card.locator('.hanzi')).to_have_text(first)
    expect(show).to_be_focused()
    expect(answer).to_have_count(0)
    expect(speech).to_have_count(0)
    assert page.evaluate(qa + '.calls.length') == calls
    assert_no_write()
    stop.click()
    plan.click()
    expect(card).to_have_count(0)
    assert_no_write()
    print('PASS free stale reveal/advance guards, route round reset, speech cleanup/no autoplay and JSON parity', flush=True)
