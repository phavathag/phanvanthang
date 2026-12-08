"""Synthetic native speech failure regression for the real listening UI."""
from playwright.sync_api import expect


def listening_speech_failure_contract(page, panel, summary, revision):
    """Exercise failed replay, retained ownership, explicit stop and recovery."""
    play = panel.get_by_role('button', name='Nghe câu hỏi', exact=True)
    slow = panel.get_by_role('button', name='Nghe câu hỏi chậm', exact=True)
    stop = panel.get_by_role('button', name='Dừng câu nghe', exact=True)
    skip = panel.get_by_role('button', name='Bỏ qua câu nghe', exact=True)
    check = panel.get_by_role('button', name='Kiểm tra câu nghe', exact=True)
    clear = panel.get_by_role('button', name='Bỏ chọn nghĩa', exact=True)
    radios = panel.get_by_role('radio')
    playback = panel.get_by_test_id('listening-playback')
    result = panel.get_by_test_id('listening-result')
    before, before_revision = summary.inner_text(), revision.inner_text()
    options = [r.input_value() for r in radios.all()]
    assert len(options) >= 2 and len(set(options)) == len(options)
    calls = page.evaluate('window.__pvtSpeechQA.calls.length')
    cancels = page.evaluate('window.__pvtSpeechQA.cancels')

    def mode(value, fail_cancel=False):
        page.evaluate("""([mode, failCancel]) => {
            Object.assign(window.__pvtSpeechQA, {speakMode:mode, failCancel});
        }""", [value, fail_cancel])

    def blocked(active):
        for radio in radios.all():
            expect(radio).to_be_disabled()
            expect(radio).not_to_be_checked()
        expect(check).to_be_disabled()
        expect(clear).to_be_disabled()
        if active:
            expect(stop).to_be_enabled()
        else:
            expect(stop).to_be_disabled()
        panel.locator('form').evaluate('(el) => el.requestSubmit()')
        expect(result).to_have_count(0)
        expect(panel.locator('[lang="zh-Hans"], [lang="zh-Latn-pinyin"]')).to_have_count(0)
        expect(summary).to_have_text(before)
        expect(revision).to_have_text(before_revision)
        assert [r.input_value() for r in radios.all()] == options

    def counts(expected_calls, expected_cancels):
        assert page.evaluate('window.__pvtSpeechQA.calls.length') == calls + expected_calls
        assert page.evaluate('window.__pvtSpeechQA.cancels') == cancels + expected_cancels

    try:
        # Successful synchronous end is a valid completion; select a draft.
        mode('sync-end')
        play.click()
        expect(playback).to_contain_text('Đã kết thúc')
        expect(radios.first).to_be_enabled()
        expect(stop).to_be_disabled()
        radios.first.check()
        expect(check).to_be_enabled()
        counts(1, 0)
        audio = page.evaluate('window.__pvtSpeechQA.calls.at(-1)')
        assert audio['local'] is True and audio['rate'] == 1

        # Replay invalidates the old draft even if native end occurs before throw.
        mode('end-throw')
        slow.click()
        expect(playback).to_contain_text('Không phát được giọng cục bộ')
        blocked(False)
        counts(2, 1)
        assert page.evaluate('window.__pvtSpeechQA.calls.at(-1)') == {**audio, 'rate': 0.75}
        page.evaluate('() => { const u=window.__pvtSpeechQA.last;u.onend();u.onerror(); }')
        blocked(False)
        expect(playback).to_contain_text('Không phát được giọng cục bộ')

        # A failed cancellation retains ownership, preventing both grade and skip.
        mode('end-throw', True)
        play.click()
        expect(playback).to_contain_text('Không phát được giọng cục bộ')
        blocked(True)
        counts(3, 2)
        skip.click()
        expect(playback).to_contain_text('Không dừng được giọng đọc')
        blocked(True)
        counts(3, 3)
        page.evaluate('() => { window.__pvtSpeechQA.failedUtterance=window.__pvtSpeechQA.last; }')
        mode('sync-end')
        stop.click()
        expect(playback).to_contain_text('Đã dừng')
        blocked(False)
        counts(3, 4)

        # Recovery must be explicit. Late callbacks from the failed request
        # cannot overwrite the new completion or re-select an old answer.
        slow.click()
        expect(playback).to_contain_text('Đã kết thúc')
        expect(stop).to_be_disabled()
        page.evaluate('() => { const u=window.__pvtSpeechQA.failedUtterance;u.onend();u.onerror(); }')
        expect(playback).to_contain_text('Đã kết thúc')
        for radio in radios.all():
            expect(radio).to_be_enabled()
            expect(radio).not_to_be_checked()
        expect(check).to_be_disabled()
        expect(clear).to_be_disabled()
        expect(result).to_have_count(0)
        counts(4, 4)
        assert page.evaluate('window.__pvtSpeechQA.calls.at(-1)') == {**audio, 'rate': 0.75}
        assert [r.input_value() for r in radios.all()] == options
        expect(summary).to_have_text(before)
        expect(revision).to_have_text(before_revision)

        # Simulate a hidden document without requiring a physical tab switch.
        # A completed but ungraded draft is locked again, and a hidden click
        # cannot start speech. Returning visible never resumes automatically.
        def visibility(hidden):
            page.evaluate("""hidden => {
                if(hidden) Object.defineProperty(document,'visibilityState',{
                    configurable:true,value:'hidden'});
                else delete document.visibilityState;
                document.dispatchEvent(new Event('visibilitychange'));
            }""", hidden)

        radios.first.check()
        expect(check).to_be_enabled()
        mode('normal')
        visibility(True)
        blocked(False)
        play.evaluate('(el) => el.click()')
        counts(4, 4)
        visibility(False)
        blocked(False)
        counts(4, 4)

        # Hide during a live request. The canceled utterance cannot unlock it.
        play.click()
        expect(stop).to_be_enabled()
        page.evaluate('() => { window.__pvtSpeechQA.hiddenUtterance=window.__pvtSpeechQA.last; }')
        counts(5, 4)
        visibility(True)
        blocked(False)
        counts(5, 5)
        page.evaluate('() => { const u=window.__pvtSpeechQA.hiddenUtterance;u.onend();u.onerror(); }')
        visibility(False)
        blocked(False)
        counts(5, 5)

        # Failed native cancellation retains ownership until an explicit
        # successful stop. A visibility change cannot grant a completion.
        play.click()
        expect(stop).to_be_enabled()
        mode('normal', True)
        visibility(True)
        expect(playback).to_contain_text('Không dừng được giọng đọc')
        blocked(True)
        counts(6, 6)
        visibility(False)
        blocked(True)
        mode('normal')
        stop.click()
        blocked(False)
        counts(6, 7)
        print('PASS hidden listening locks ungraded draft, refuses hidden play, ignores stale completion, no auto-resume or writes; synthetic visibility', flush=True)
    finally:
        page.evaluate("""() => {
            delete document.visibilityState;
            document.dispatchEvent(new Event('visibilitychange'));
            delete window.__pvtSpeechQA.hiddenUtterance;
        }""")
        mode('normal')
        page.evaluate('() => { delete window.__pvtSpeechQA.failedUtterance; }')
    print('PASS listening synchronous speech failure, blocked grade/skip, explicit recovery, same task/revision; synthetic audio only', flush=True)
