"""Exercise actual assessment records in the disposable checkpoint browser test."""
from playwright.sync_api import expect


def expect_history(page, lesson, scores, number):
    count = len(scores)
    size = len(lesson['questions'])
    history = page.get_by_role('region', name='Lịch sử kiểm tra đã ghi', exact=True)
    expect(history.get_by_test_id('assessment-history-summary')).to_have_text(
        f'Đã ghi {count} lần kiểm tra · Kết quả ghi gần nhất: {scores[-1]}/{size} câu.')
    expect(history.get_by_test_id('assessment-history-page')).to_have_text(
        f'Trang {number}/{(count+2)//3}')
    start = (number-1)*3
    expected = [f'Lần {count-i}: {scores[count-i-1]}/{size} câu · Đã ghi {size-scores[count-i-1]} câu sai'
                for i in range(start, min(start+3, count))]
    expect(history.get_by_test_id('assessment-history-recent').locator('li')).to_have_text(expected)
    return history


def prepare_history(page, lesson):
    page.get_by_role('button', name='Học bài', exact=True).click()
    fields = page.get_by_test_id('study-lesson').locator('fieldset')
    size = len(lesson['questions'])
    scores = [0, size, 0, size]
    for score in scores:
        for i, question in enumerate(lesson['questions']):
            choice = question['answer'] if score else (question['answer']+1)%len(question['options'])
            fields.nth(i).locator(f'input[type=radio][value="{choice}"]').check()
        page.get_by_role('button', name='Ghi kết quả bài thử', exact=True).click()
        threshold = 'Lần này đạt ngưỡng kiểm tra' if score >= lesson['passCount'] else 'Lần này chưa đạt ngưỡng kiểm tra'
        guidance = ' Cần học đủ mẫu từ và đạt ngưỡng trong lần kiểm tra tiếp theo để ghi hoàn thành.' if score >= lesson['passCount'] else ''
        status = page.get_by_test_id('study-assessment-result')
        expect(status).to_have_text(f'Kết quả phiên: {score}/{size} · {threshold}. Trạng thái bài đã ghi: Chưa hoàn thành bài.{guidance}')
        expect(status).to_be_focused()
        expect(page.get_by_role('button', name='Học bài kế tiếp', exact=True)).to_have_count(0)
        page.get_by_role('button', name='Làm lại bài trong phiên', exact=True).click()
    history = expect_history(page, lesson, scores, 1)
    history.get_by_role('button', name='Xem bản ghi cũ hơn', exact=True).click()
    expect_history(page, lesson, scores, 2)
    fields.first.locator('input[type=radio]').first.check()
    expect(page.get_by_test_id('assessment-progress')).to_have_text(f'Đã trả lời 1/{size} câu.')
    return scores


def verify_restored_history(page, lesson, scores):
    page.get_by_role('button', name='Học bài', exact=True).click()
    size = len(lesson['questions'])
    expect(page.get_by_test_id('assessment-progress')).to_have_text(f'Đã trả lời 0/{size} câu.')
    expect(page.get_by_test_id('study-lesson').locator('input[type=radio]:checked')).to_have_count(0)
    expect(page.get_by_role('button', name='Ghi kết quả bài thử', exact=True)).to_be_disabled()
    history = expect_history(page, lesson, scores, 1)
    history.get_by_role('button', name='Xem bản ghi cũ hơn', exact=True).press('Enter')
    expect_history(page, lesson, scores, 2)
    expect(history.get_by_role('button', name='Xem bản ghi cũ hơn', exact=True)).to_be_disabled()
    history.get_by_role('button', name='Xem bản ghi mới hơn', exact=True).press('Enter')
    expect_history(page, lesson, scores, 1)
    expect(page.get_by_test_id('checkpoint-state')).to_have_text('Revision đã lưu: 1 · Phiên đã được lưu')
    expect(page.get_by_role('button', name='Lưu tiến độ trên thiết bị', exact=True)).to_be_disabled()
