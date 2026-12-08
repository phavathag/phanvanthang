"""Real DEV.17 React study workspace on both engines; storage forbidden."""
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from time import monotonic, sleep
from playwright.sync_api import sync_playwright, expect, Error as PlaywrightError, TimeoutError as PlaywrightTimeoutError
from assessment_retry_qa import radio_order, retry_with_known_order
from review_round_boundary_qa import review_round_boundary_contract
from formative_route_boundary_qa import formative_route_boundary_contract
from formative_tab_resume_qa import prepare_notebook_retry_draft, expect_cleared_formative_draft

ROOT = Path(__file__).resolve().parents[1]
CAT = json.loads((ROOT/'content/foundation.json').read_text(encoding='utf-8'))
FIRST = CAT['lessons'][0]
SECOND = CAT['lessons'][1]
server = ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=ROOT))
Thread(target=server.serve_forever,daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}/architecture-preview/dist/'
try:
    with sync_playwright() as p:
        for engine in ('chromium','webkit'):
            browser=getattr(p,engine).launch()
            context=browser.new_context(viewport={'width':375,'height':812},accept_downloads=True)
            context.add_init_script("""for(const name of ['indexedDB','localStorage','sessionStorage']){
                Object.defineProperty(window,name,{get(){throw Error(name+' forbidden')}});
            }""")
            # Synthetic local speech. No real audio, no microphone, no remote voice.
            context.add_init_script("""(() => {
                const qa={voices:[{lang:'zh-CN',localService:false,name:'remote'},
                    {lang:'cmn-Hans-CN',localService:true,name:'local Mandarin'}],
                    calls:[],cancels:0,last:null};
                window.__pvtReviewSpeechQA=qa;
                class Utterance {constructor(text){this.text=text;this.voice=null;this.lang='';this.rate=1}}
                Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,writable:true,value:Utterance});
                Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
                    getVoices:()=>qa.voices.slice(),
                    speak(u){qa.last=u;qa.calls.push({text:u.text,lang:u.lang,voice:u.voice?.name,
                        local:u.voice?.localService,rate:u.rate})},
                    cancel(){qa.cancels++;qa.last?.onerror?.()}
                }});
            })()""")
            context.add_init_script(path=ROOT/'tests/study-download-probe.js')
            page=context.new_page()
            errors=[]
            requests=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.on('request',lambda r:requests.append(r.url))
            page.goto(base+'#/study')
            page.get_by_role('button',name='Bắt đầu phiên trống').click()
            expect(page.get_by_text('15 phút · 0 thẻ ôn · 6 từ mới',exact=True)).to_be_visible()
            # Empty review is a result, not a fabricated card or review event.
            page.get_by_role('button',name='Ôn FSRS',exact=True).click()
            modes=page.get_by_role('group',name='Bắt đầu lượt ôn',exact=True)
            readiness=page.get_by_test_id('review-readiness')
            due_estimate=page.get_by_test_id('review-due-estimate')
            next_due=page.get_by_test_id('review-next-due')
            estimate_at=page.get_by_test_id('review-estimate-at')
            rating_summary=page.get_by_test_id('review-rating-summary')
            unfinished=page.get_by_test_id('review-unfinished')
            def unfinished_text(n):
                return f'Còn {n} thẻ chưa hoàn tất trong lượt đã kết thúc. Lượt mới sẽ được xác định lại khi bắt đầu.'
            estimate_status=page.get_by_test_id('review-readiness-status')
            refresh_estimate=page.get_by_role('button',name='Cập nhật ước tính',exact=True)
            expect(estimate_status).to_have_attribute('role','status')
            expect(estimate_status).to_have_attribute('aria-atomic','true')
            expect(estimate_at).to_contain_text('Tính lúc:')
            expect(refresh_estimate).to_be_enabled()
            assert refresh_estimate.bounding_box()['height']>=44
            expect(due_estimate).to_have_text('Có 0 thẻ đến hạn; dự kiến 0 thẻ trong lượt mới.')
            expect(next_due).to_have_text('Chưa có thẻ ôn đủ điều kiện.')
            def expect_modes(blocked):
                buttons=modes.get_by_role('button')
                expect(buttons).to_have_count(2)
                for button in buttons.all():
                    if blocked: expect(button).to_be_disabled()
                    else: expect(button).to_be_enabled()
                expect(page.get_by_test_id('review-mode-help')).to_contain_text('Hãy hoàn tất hoặc kết thúc' if blocked else 'Chọn chế độ')
            expect_modes(False)
            for mode in ('Ôn đến hạn','Luyện tự do'):
                start_review=page.get_by_role('button',name=mode,exact=True)
                start_review.focus()
                page.keyboard.press('Enter')
                empty=page.get_by_role('region',name='Thẻ ôn').get_by_text('Không có thẻ phù hợp.',exact=True)
                expect(empty).to_be_focused()
                expect(page.get_by_role('button',name='Hiện đáp án',exact=True)).to_have_count(0)
                expect(page.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/0 thẻ.')
                expect(page.get_by_role('progressbar',name='Tiến độ lượt ôn')).to_have_count(0)
                expect(rating_summary).to_have_count(0)
                expect(unfinished).to_have_count(0)
                expect_modes(False)
            expect(page.get_by_test_id('study-summary')).to_contain_text('0 lượt ôn FSRS')
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            revision=page.locator('p').filter(has_text='Revision phiên ').inner_text()
            route=page.url
            page.get_by_role('button',name='Học bài được đề xuất').press('Enter')
            lesson_heading=page.get_by_test_id('study-lesson').get_by_role('heading',name=FIRST['title'],exact=True)
            expect(lesson_heading).to_be_focused()
            expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(revision)
            assert page.url==route
            expect(page.get_by_role('button',name=SECOND['title']+' · Đang khóa',exact=True)).to_be_disabled()
            path_region=page.get_by_role('region',name='Lộ trình phiên học',exact=True)
            def path_row(lesson):
                return path_region.locator('[data-lesson-id="'+lesson['id']+'"]')
            def expect_path(lesson,status,seen,scheduled,current=False):
                row=path_row(lesson)
                button=row.get_by_role('button')
                summary=row.get_by_test_id('study-path-progress')
                size=len(lesson['words'])
                prefix='Đang xem · ' if current else ''
                expect(summary).to_have_text(f'{prefix}{status} · Đã gặp {seen}/{size} mẫu từ · Có thẻ ôn {scheduled}/{size}.')
                history=row.get_by_test_id('study-path-assessment')
                expect(button).to_have_attribute('aria-describedby',summary.get_attribute('id')+' '+history.get_attribute('id'))
                if current:
                    expect(button).to_have_attribute('aria-current','true')
                else:
                    expect(button).not_to_have_attribute('aria-current','true')
                expect(path_region.locator('button[aria-current="true"]')).to_have_count(1)
            def expect_history(lesson,scores,current=False):
                size=len(lesson['questions'])
                count=len(scores)
                summary=(f'Đã ghi {count} lần kiểm tra · Kết quả ghi gần nhất: {scores[-1]}/{size} câu.'
                         if scores else 'Chưa có lần kiểm tra đã ghi.')
                expect(path_row(lesson).get_by_test_id('study-path-assessment')).to_have_text(summary)
                if current:
                    region=page.get_by_role('region',name='Lịch sử kiểm tra đã ghi',exact=True)
                    expect(region.get_by_test_id('assessment-history-summary')).to_have_text(summary)
                    if scores:
                        expected=[f'Lần {count-i}: {score}/{size} câu · Đã ghi {size-score} câu sai' for i,score in enumerate(reversed(scores[-3:]))]
                        expect(region.get_by_test_id('assessment-history-recent').locator('li')).to_have_text(expected)
                    else:
                        expect(region.get_by_test_id('assessment-history-recent')).to_have_count(0)
            expect_path(FIRST,'Chưa bắt đầu',0,0,True)
            expect_path(SECOND,'Đang khóa',0,0)
            expect_history(FIRST,[],True)
            expect_history(SECOND,[])
            # Explicit navigation to the first incomplete enrollment, without selecting or writing.
            page.set_viewport_size({'width':320,'height':812})
            vocab_jump=page.get_by_role('button',name='Đến mẫu từ chưa đánh dấu',exact=True)
            vocab_status=page.get_by_test_id('study-vocab-enrollment')
            vocab_buttons=page.get_by_test_id('study-lesson').locator('button[data-word-enrollment]')
            vocab_words=page.get_by_test_id('study-lesson').locator('article.study-word')
            revision_text=page.locator('p').filter(has_text='Revision phiên ')
            expect(vocab_status).to_have_attribute('role','status')
            expect(vocab_status).to_have_attribute('aria-atomic','true')
            expect(vocab_jump).to_have_attribute('aria-describedby',vocab_status.get_attribute('id'))
            expect(vocab_buttons).to_have_count(len(FIRST['words']))
            expect(vocab_status).to_have_text(f"Đã đánh dấu 0/{len(FIRST['words'])} mẫu từ.")
            # Check the vocabulary completion condition before grading, without touching the assessment draft.
            requirement=page.get_by_test_id('assessment-vocabulary-requirement')
            missing_jump=page.get_by_role('button',name='Đến mẫu từ chưa gặp',exact=True)
            def expect_requirement(lesson,seen):
                size=len(lesson['words'])
                suffix=(f'Còn thiếu {size-seen} mẫu từ. Bạn vẫn có thể làm kiểm tra.' if seen<size
                        else 'Đã đủ điều kiện từ vựng; điều kiện điểm được xét riêng.')
                expect(requirement).to_have_text(f'Điều kiện từ vựng: Đã gặp {seen}/{size} mẫu từ. '+suffix)
                expect(missing_jump).to_have_count(1 if seen<size else 0)
            expect_requirement(FIRST,0)
            expect(requirement).to_have_attribute('role','status')
            expect(requirement).to_have_attribute('aria-atomic','true')
            expect(missing_jump).to_have_attribute('aria-describedby',requirement.get_attribute('id'))
            assert missing_jump.bounding_box()['height']>=44
            first_question=page.get_by_test_id('study-lesson').locator('fieldset').first
            first_radio=first_question.locator('input[type=radio]').first
            first_radio.check()
            expect(page.get_by_test_id('assessment-progress')).to_have_text(f"Đã trả lời 1/{len(FIRST['questions'])} câu.")
            before_requirement_jump=revision_text.inner_text()
            missing_jump.press('Enter')
            expect(vocab_buttons.first).to_be_focused()
            expect(first_radio).to_be_checked()
            expect(revision_text).to_have_text(before_requirement_jump)
            expect_requirement(FIRST,0)
            assert page.url==route
            first_question.get_by_role('button',name='Bỏ chọn câu 1',exact=True).click()
            expect(first_radio).not_to_be_checked()
            expect(page.get_by_test_id('assessment-progress')).to_have_text(f"Đã trả lời 0/{len(FIRST['questions'])} câu.")
            for count,_ in enumerate(FIRST['words'],1):
                before_jump=revision_text.inner_text()
                expect(vocab_jump).to_be_enabled()
                assert vocab_jump.bounding_box()['height']>=44
                target=vocab_buttons.nth(count-1)
                expect(target).to_have_attribute('aria-describedby',vocab_words.nth(count-1).locator('strong.hanzi').get_attribute('id'))
                vocab_jump.press('Enter')
                expect(target).to_be_focused()
                if count==2:
                    missing_jump.press('Enter')
                    expect(target).to_be_focused()
                    expect(revision_text).to_have_text(before_jump)
                    assert page.url==route
                expect(target).to_be_enabled()
                expect(target).to_have_text('Đánh dấu đã học')
                expect(revision_text).to_have_text(before_jump)
                expect(vocab_status).to_have_text(f"Đã đánh dấu {count-1}/{len(FIRST['words'])} mẫu từ.")
                assert page.url==route
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Vocabulary jump mobile overflow'
                target.press('Enter')
                expect(target).to_be_disabled()
                word_focus=vocab_words.nth(count-1).locator('strong[data-enrollment-focus]')
                expect(word_focus).to_be_focused()
                expect(word_focus).to_have_attribute('tabindex','-1')
                expect(vocab_status).to_have_text(f"Đã đánh dấu {count}/{len(FIRST['words'])} mẫu từ.")
                after_enroll=revision_text.inner_text()
                page.keyboard.press('Enter')
                expect(word_focus).to_be_focused()
                expect(revision_text).to_have_text(after_enroll)
                expect(vocab_status).to_have_text(f"Đã đánh dấu {count}/{len(FIRST['words'])} mẫu từ.")
                assert page.url==route
                expect_requirement(FIRST,count)
                expect_path(FIRST,'Đã gặp đủ từ, chưa hoàn thành' if count==len(FIRST['words']) else 'Đang học',count,count,True)
                expect_path(SECOND,'Đang khóa',0,0)
            expect(vocab_jump).to_be_disabled()
            expect(vocab_words.last.locator('strong[data-enrollment-focus]')).to_be_focused()
            print('PASS',engine,'enrollment focus returns to same word; repeated Enter does not enroll another word or change revision',flush=True)
            page.set_viewport_size({'width':375,'height':812})
            expect(page.get_by_test_id('study-summary')).to_contain_text('Đã gặp 6 mẫu từ')
            revision=page.locator('p').filter(has_text='Revision phiên ').inner_text()
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            page.get_by_role('button',name='Tiếp tục bài để kiểm tra',exact=True).press('Enter')
            expect(lesson_heading).to_be_focused()
            expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(revision)
            assert page.url==route
            def answer(correct, double=False):
                for i,q in enumerate(FIRST['questions']):
                    choice=q['answer'] if correct else (q['answer']+1)%len(q['options'])
                    page.locator('fieldset').nth(i).locator(f'input[type=radio][value="{choice}"]').check()
                grade_button=page.get_by_role('button',name='Ghi kết quả bài thử',exact=True)
                if double:
                    grade_button.evaluate('(el)=>{el.click();el.click()}')
                else:
                    grade_button.focus()
                    page.keyboard.press('Enter')
            download_qa={'nativeEvents':0,'lastEventAt':None,'lastCompletedAt':None,'ordinal':0}
            def record_native_download(_download):
                download_qa['nativeEvents']+=1
                download_qa['lastEventAt']=monotonic()
            page.on('download',record_native_download)
            def export_state():
                # Chromium Blink LocalFrame throttles bursts above ten downloads
                # in one second. Pace only the test driver, before a new user
                # action, never retry a failed download or change app timing.
                # https://chromium.googlesource.com/chromium/src/+/a1c9218b7404043e334327f5469a6dd290a37585/third_party/blink/renderer/core/frame/local_frame.cc
                last=download_qa['lastCompletedAt']
                if engine=='chromium' and last is not None:
                    remaining=last+0.200-monotonic()
                    if remaining>0:
                        sleep(remaining)
                started=monotonic()
                download_qa['ordinal']+=1
                native_before=download_qa['nativeEvents']
                before=page.evaluate('window.__pvtStudyDownloadQA()')
                errors_before=len(errors)
                phase='button-click'
                try:
                    with page.expect_download() as pending:
                        page.get_by_role('button',name='Tải JSON phiên học').click()
                        phase='download-event'
                except PlaywrightTimeoutError as exc:
                    delta=None
                    lifecycle=None
                    if not page.is_closed():
                        try:
                            after=page.evaluate('window.__pvtStudyDownloadQA()')
                            delta={key:after[key]-value for key,value in before.items()}
                            lifecycle=page.evaluate('window.__pvtStudyDownloadLifecycleQA()')
                        except PlaywrightError:
                            pass
                    # No retry or in-memory fallback: require a real browser download.
                    # Diagnostics contain only counters and test metadata, not JSON or blob URLs.
                    diagnostic={'engine':engine,'phase':phase,'pageClosed':page.is_closed(),
                                'delta':delta,'pageErrors':len(errors)-errors_before,
                                'ordinal':download_qa['ordinal'],'viewportWidth':(page.viewport_size or {}).get('width'),
                                'elapsedMs':round((monotonic()-started)*1000),
                                'previousCompletedGapMs':None if last is None else round((started-last)*1000),
                                'nativeEventsDelta':download_qa['nativeEvents']-native_before,
                                'lifecycle':lifecycle}
                    raise AssertionError('Study backup download timeout: '+json.dumps(diagnostic,sort_keys=True)) from exc
                download=pending.value
                assert download.suggested_filename=='pvt-study-v3.json'
                data=json.loads(Path(download.path()).read_text(encoding='utf-8'))
                after=page.evaluate('window.__pvtStudyDownloadQA()')
                delta={key:after[key]-value for key,value in before.items()}
                for key in ('buttonClicks','trustedButtonClicks','jsonCreateCalls','jsonCreates',
                            'backupAnchorCalls','backupAnchorReturns'):
                    assert delta[key]==1, f'Expected one {key}: {delta}'
                for key in ('jsonCreateErrors','backupAnchorErrors'):
                    assert delta[key]==0, f'Unexpected {key}: {delta}'
                expect(page.get_by_test_id('study-backup-status')).to_contain_text('Đã gửi yêu cầu tải JSON.')
                expect(page.get_by_test_id('study-backup-status')).to_contain_text('không xác nhận đã lưu tiến độ')
                lifecycle=page.evaluate('window.__pvtStudyDownloadLifecycleQA()')
                row=next((r for r in lifecycle['records'] if r['id']==before['jsonCreates']+1),None)
                assert row is not None and row['anchorConnected'] is True and row['anchorReturnedAtMs'] is not None
                assert row['anchorFailedAtMs'] is None
                assert download_qa['nativeEvents']==native_before+1, 'Expected exactly one native download event'
                download_qa['lastCompletedAt']=monotonic()
                return data
            # Navigation and selection are UI-only until explicit submission.
            progress=page.get_by_test_id('assessment-progress')
            jump=page.get_by_role('button',name='Tới câu chưa trả lời',exact=True)
            submit=page.get_by_role('button',name='Ghi kết quả bài thử',exact=True)
            fields=page.locator('fieldset')
            total=len(FIRST['questions'])
            top_nav=page.get_by_test_id('assessment-start-navigation')
            top_jump=top_nav.get_by_role('button',name='Tới câu chưa trả lời từ đầu',exact=True)
            last_jump=top_nav.get_by_role('button',name='Tới câu cuối',exact=True)
            before_answers=export_state()
            backup_status=page.get_by_test_id('study-backup-status')
            backup_button=page.get_by_role('button',name='Tải JSON phiên học',exact=True)
            expect(backup_status).to_have_attribute('role','status')
            expect(backup_status).to_have_attribute('aria-atomic','true')
            expect(backup_button).to_have_attribute('aria-describedby','study-backup-status')
            for failure in ('url','click'):
                errors_before=len(errors)
                revision_before=page.get_by_test_id('global-save-state').inner_text()
                page.evaluate("""failure=>{
                    const create=URL.createObjectURL,click=HTMLAnchorElement.prototype.click;
                    window.__pvtRestoreBackupFailureQA=()=>{
                        URL.createObjectURL=create;HTMLAnchorElement.prototype.click=click;
                        delete window.__pvtRestoreBackupFailureQA;
                    };
                    if(failure==='url')URL.createObjectURL=()=>{throw Error('synthetic backup failure')};
                    else HTMLAnchorElement.prototype.click=function(...args){
                        if(this.download==='pvt-study-v3.json')throw Error('synthetic backup failure');
                        return Reflect.apply(click,this,args);
                    };
                }""",failure)
                try:
                    backup_button.focus()
                    page.keyboard.press('Enter')
                    expect(backup_status).to_contain_text('Chưa gửi được yêu cầu tải JSON.')
                    expect(backup_status).not_to_contain_text('synthetic backup failure')
                    expect(backup_button).to_be_focused()
                    expect(page.locator('a[download="pvt-study-v3.json"]')).to_have_count(0)
                    expect(page.get_by_test_id('global-save-state')).to_have_text(revision_before)
                    assert len(errors)==errors_before
                finally:
                    page.evaluate('window.__pvtRestoreBackupFailureQA()')
                assert export_state()==before_answers,'Backup failure or explicit recovery changed learner data'
            print('PASS',engine,'backup request failure feedback, anchor cleanup, explicit real-file recovery and parity',flush=True)
            def option_snapshot():
                return fields.locator('input[type=radio]').evaluate_all('(nodes) => nodes.map(n => [n.value,n.parentElement.innerText])')
            initial_order=option_snapshot()
            expect(progress).to_have_text(f'Đã trả lời 0/{total} câu.')
            expect(submit).to_be_disabled()
            for i in (0,2):
                q=FIRST['questions'][i]
                choice=(q['answer']+1)%len(q['options'])
                fields.nth(i).locator(f'input[type=radio][value="{choice}"]').check()
            expect(progress).to_have_text(f'Đã trả lời 2/{total} câu.')
            expect(top_nav).to_contain_text(f'Còn {total-2}/{total} câu chưa trả lời.')
            assert top_nav.evaluate('(el)=>!!(el.compareDocumentPosition(document.querySelector("fieldset")) & Node.DOCUMENT_POSITION_FOLLOWING)')
            assert top_jump.bounding_box()['height']>=44 and last_jump.bounding_box()['height']>=44
            top_jump.press('Enter')
            expect(fields.nth(1).get_by_role('radio').first).to_be_focused()
            last_jump.press('Enter')
            expect(fields.last.get_by_role('radio').first).to_be_focused()
            expect(page.locator('input[type=radio]:checked')).to_have_count(2)
            expect(submit).to_be_disabled()
            assert export_state()==before_answers, 'Top assessment navigation changed learner data'
            print('PASS',engine,'assessment top navigation, focus and backup parity',flush=True)
            picked=fields.locator('input[type=radio]:checked').evaluate_all('(nodes)=>nodes.map(n=>[n.name,n.value])')
            page.get_by_role('button',name=FIRST['title'],exact=True).press('Enter')
            expect(lesson_heading).to_be_focused()
            expect(progress).to_have_text(f'Đã trả lời 2/{total} câu.')
            assert fields.locator('input[type=radio]:checked').evaluate_all('(nodes)=>nodes.map(n=>[n.name,n.value])')==picked
            assert option_snapshot()==initial_order
            assert page.url==route
            jump.focus()
            page.keyboard.press('Enter')
            expect(fields.nth(1).get_by_role('radio').first).to_be_focused()
            expect(page.locator('input[type=radio]:checked')).to_have_count(2)
            expect(submit).to_be_disabled()
            expect(page.get_by_text('Đáp án đúng:',exact=True)).to_have_count(0)
            expect_history(FIRST,[],True)
            assert export_state()==before_answers, 'Assessment navigation or choices changed backup before submission'
            assert option_snapshot()==initial_order, 'Choice order changed during selection or export'
            # Clearing a choice changes only this RAM draft, not the attempt or backup.
            clear=fields.first.get_by_role('button',name='Bỏ chọn câu 1',exact=True)
            expect(clear).to_be_enabled()
            clear.focus()
            page.keyboard.press('Enter')
            expect(fields.first.get_by_role('radio').first).to_be_focused()
            expect(clear).to_be_disabled()
            expect(fields.first.locator('input[type=radio]:checked')).to_have_count(0)
            expect(fields.nth(2).locator('input[type=radio]:checked')).to_have_count(1)
            expect(progress).to_have_text(f'Đã trả lời 1/{total} câu.')
            expect(submit).to_be_disabled()
            expect(page.get_by_text('Đáp án đúng:',exact=True)).to_have_count(0)
            assert option_snapshot()==initial_order and export_state()==before_answers
            # The cleared assessment draft survives internal StudyHub tab changes.
            selected=page.locator('input[type=radio]:checked').evaluate_all('(nodes)=>nodes.map(n=>[n.name,n.value])')
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(page.get_by_test_id('study-lesson')).to_have_count(0)
            learn=page.get_by_role('button',name='Học bài',exact=True)
            learn.press('Enter')
            expect(learn).to_be_focused()
            expect(progress).to_have_text(f'Đã trả lời 1/{total} câu.')
            expect(clear).to_be_disabled()
            expect(fields.first.locator('input[type=radio]:checked')).to_have_count(0)
            assert page.locator('input[type=radio]:checked').evaluate_all('(nodes)=>nodes.map(n=>[n.name,n.value])')==selected
            assert option_snapshot()==initial_order and export_state()==before_answers
            expect(submit).to_be_disabled()
            jump.click()
            expect(fields.first.get_by_role('radio').first).to_be_focused()
            answer(False,double=True)
            expect(clear).to_have_count(0)
            assert option_snapshot()==initial_order, 'Grading changed display order'
            expect(progress).to_have_count(0)
            expect(jump).to_have_count(0)
            expect(page.get_by_text('Đáp án đúng:',exact=True)).to_have_count(total)
            for i,q in enumerate(FIRST['questions']):
                expect(fields.nth(i).get_by_text('Đáp án đúng: '+q['options'][q['answer']],exact=True)).to_be_visible()
            expect(fields.first.get_by_role('radio').first).to_be_disabled()
            result_status=page.get_by_text('Kết quả phiên: 0/6 · Lần này chưa đạt ngưỡng kiểm tra. Trạng thái bài đã ghi: Chưa hoàn thành bài.',exact=True)
            expect(result_status).to_be_visible()
            expect(result_status).to_have_attribute('tabindex','-1')
            expect(result_status).to_be_focused()
            next_lesson_button=page.get_by_role('button',name='Học bài kế tiếp',exact=True)
            expect(next_lesson_button).to_have_count(0)
            expect(backup_status).to_have_text('')
            expect_path(FIRST,'Đã gặp đủ từ, chưa hoàn thành',len(FIRST['words']),len(FIRST['words']),True)
            expect_path(SECOND,'Đang khóa',0,0)
            expect_history(FIRST,[0],True)
            expect_history(SECOND,[])
            first_grade=export_state()
            assert len(first_grade['state']['attempts'])==len(before_answers['state']['attempts'])+1, 'Double activation recorded duplicate attempts'
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(result_status).to_have_count(0)
            learn.press('Enter')
            expect(learn).to_be_focused()
            expect(result_status).to_be_visible()
            expect(submit).to_have_count(0)
            expect(fields.first.get_by_role('radio').first).to_be_disabled()
            assert option_snapshot()==initial_order and export_state()==first_grade
            retry_panel=prepare_notebook_retry_draft(page)
            assert export_state()==first_grade, 'Preparing formative draft changed recorded attempt'
            page.set_viewport_size({'width':320,'height':812})
            page.get_by_role('button',name='Lỗi sai',exact=True).click()
            expect(retry_panel).to_have_count(0)
            expect(page.get_by_text('6 câu cần luyện lại từ lần kiểm tra gần nhất có dữ liệu chi tiết.',exact=True)).to_be_visible()
            notebook=page.get_by_role('region',name='Sổ tay lỗi sai')
            expect(notebook.get_by_test_id('notebook-coverage-row')).to_have_count(1)
            expect(notebook.get_by_test_id('notebook-coverage-row').locator('p')).to_have_text(f"Lần 1/1: đã ghi {len(FIRST['questions'])} câu sai.")
            cards=notebook.locator('article[data-question-id]')
            expect(cards).to_have_count(len(FIRST['questions']))
            before=export_state()
            before_summary=page.get_by_test_id('study-summary').inner_text()
            scope=notebook.get_by_label('Lọc câu lỗi theo bài')
            scope_status=notebook.get_by_test_id('notebook-filter-status')
            expect(scope).to_have_value('')
            expect(scope.locator('option')).to_have_text(['Tất cả bài',FIRST['title']])
            expect(scope_status).to_contain_text(f"Đang hiển thị {len(FIRST['questions'])}/{len(FIRST['questions'])} câu lỗi sai.")
            cards.first.get_by_role('radio').first.check()
            expect(cards.first.get_by_test_id('mistake-recall-feedback')).to_have_count(0)
            cards.first.get_by_role('button',name='Hiện đáp án và giải thích',exact=True).click()
            scope.select_option(FIRST['id'])
            expect(scope).to_have_value(FIRST['id'])
            expect(cards).to_have_count(len(FIRST['questions']))
            expect(cards.first.get_by_role('button',name='Hiện đáp án và giải thích',exact=True)).to_have_attribute('aria-expanded','false')
            expect(notebook.locator('input[type=radio]:checked')).to_have_count(0)
            expect(cards.first.get_by_test_id('mistake-recall-feedback')).to_have_count(0)
            expect(scope_status).to_contain_text(f"Lần 1/1: đã ghi {len(FIRST['questions'])} câu sai.")
            expect(scope_status).to_have_attribute('role','status')
            scope.select_option('')
            expect(scope).to_have_value('')
            expect(scope_status).not_to_contain_text('Lần 1/1')
            assert export_state()==before, 'Notebook filter changed progress'
            # Each card hides the marked answer and explanation until explicitly opened.
            for i,q in enumerate(FIRST['questions']):
                mistake=cards.nth(i)
                expect(mistake).to_have_attribute('data-question-id',q['id'])
                expect(mistake.get_by_text(q['prompt'],exact=True)).to_be_visible()
                group=mistake.get_by_role('group',name=q['prompt'],exact=True)
                expect(group).to_be_visible()
                expect(group).to_have_accessible_description('Chọn đáp án để tự kiểm tra (không bắt buộc)')
                expect(group.locator('ol li')).to_have_text(q['options'])
                clear_button=group.get_by_role('button',name='Bỏ chọn đáp án',exact=True)
                expect(clear_button).to_be_disabled()
                expect(clear_button).to_have_accessible_description(q['prompt'])
                clear_box=clear_button.bounding_box()
                assert clear_box and clear_box['height']>=44, 'Notebook clear target below 44px'
                labels=group.locator('label.option')
                expect(labels).to_have_count(len(q['options']))
                for index,option in enumerate(q['options']):
                    radio=group.get_by_role('radio',name=option,exact=True)
                    expect(radio).to_have_attribute('value',str(index))
                    box=labels.nth(index).bounding_box()
                    assert box and box['height']>=44, 'Notebook option touch target below 44px'
                reveal_button=mistake.get_by_role('button',name='Hiện đáp án và giải thích')
                expect(reveal_button).to_have_accessible_description(q['prompt'])
                expect(mistake.get_by_role('button',name='Luyện lại bài')).to_have_accessible_description(q['prompt'])
                expect(reveal_button).to_have_attribute('aria-expanded','false')
                live=mistake.get_by_test_id('mistake-recall-status')
                expect(live).to_have_attribute('role','status')
                expect(live).to_have_attribute('aria-atomic','true')
                expect(live).to_have_text('')
                expect(mistake.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_have_count(0)
                expect(mistake.get_by_text(q['explanation'],exact=True)).to_have_count(0)
            first=cards.first
            q=FIRST['questions'][0]
            reveal=first.get_by_role('button',name='Hiện đáp án và giải thích',exact=True)
            radios=first.get_by_role('radio')
            expect(radios).to_have_count(len(q['options']))
            wrong=(q['answer']+1)%len(q['options'])
            live=first.get_by_test_id('mistake-recall-status')
            clear=first.get_by_role('button',name='Bỏ chọn đáp án',exact=True)
            second=cards.nth(1)
            second_radio=second.get_by_role('radio').first
            second_clear=second.get_by_role('button',name='Bỏ chọn đáp án',exact=True)
            expect(clear).to_be_disabled()
            radios.nth(wrong).check()
            second_radio.check()
            expect(clear).to_be_enabled()
            expect(second_clear).to_be_enabled()
            # Clearing the first question programmatically cannot steal focus
            # or erase the selected answer in a different question.
            second_radio.focus()
            clear.evaluate('(el) => el.click()')
            expect(second_radio).to_be_focused()
            expect(second_radio).to_be_checked()
            expect(second_clear).to_be_enabled()
            expect(clear).to_be_disabled()
            expect(first.locator('input[type=radio]:checked')).to_have_count(0)
            expect(live).to_have_text('')
            expect(reveal).to_have_attribute('aria-expanded','false')
            expect(first.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_have_count(0)
            assert export_state()==before, 'Unfocused notebook clear changed progress'
            radios.nth(wrong).check()
            expect(clear).to_be_enabled()
            clear.focus()
            clear.press('Enter')
            expect(radios.first).to_be_focused()
            expect(clear).to_be_disabled()
            expect(first.locator('input[type=radio]:checked')).to_have_count(0)
            expect(second_radio).to_be_checked()
            expect(second_clear).to_be_enabled()
            expect(live).to_have_text('')
            expect(reveal).to_have_attribute('aria-expanded','false')
            expect(first.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_have_count(0)
            reveal.click()
            expect(live).to_have_text('')
            expect(first.get_by_test_id('mistake-recall-feedback')).to_have_count(0)
            expect(first.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_be_visible()
            expect(clear).to_be_disabled()
            expect(second_radio).to_be_checked()
            first.get_by_role('button',name='Ẩn đáp án và giải thích',exact=True).click()
            second_clear.focus()
            second_clear.press('Enter')
            expect(second_radio).to_be_focused()
            expect(second_clear).to_be_disabled()
            expect(notebook.locator('input[type=radio]:checked')).to_have_count(0)
            assert export_state()==before, 'Clearing notebook choice changed progress'
            radios.nth(wrong).focus()
            expect(radios.nth(wrong)).to_be_focused()
            radios.nth(wrong).press('Space')
            expect(radios.nth(wrong)).to_be_checked()
            expect(clear).to_be_enabled()
            expect(cards.nth(1).locator('input[type=radio]:checked')).to_have_count(0)
            expect(live).to_have_text('')
            expect(first.get_by_test_id('mistake-recall-feedback')).to_have_count(0)
            expect(first.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_have_count(0)
            reveal.focus()
            page.keyboard.press('Enter')
            hide=first.get_by_role('button',name='Ẩn đáp án và giải thích',exact=True)
            expect(hide).to_have_attribute('aria-expanded','true')
            expect(hide).to_be_focused()
            expect(first.get_by_test_id('mistake-recall-feedback')).to_have_text('Bạn chọn chưa đúng. Hãy xem giải thích và thử lại.')
            expect(live).to_have_text('Bạn chọn chưa đúng. Hãy xem giải thích và thử lại.')
            expect(cards.nth(1).get_by_test_id('mistake-recall-status')).to_have_text('')
            expect(radios.nth(wrong)).to_be_disabled()
            expect(radios.nth(wrong)).to_be_checked()
            expect(clear).to_be_disabled()
            expect(first.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_be_visible()
            expect(first.get_by_text(q['explanation'],exact=True)).to_be_visible()
            expect(cards.nth(1).get_by_role('button',name='Hiện đáp án và giải thích')).to_have_attribute('aria-expanded','false')
            hide.click()
            expect(reveal).to_have_attribute('aria-expanded','false')
            expect(first.get_by_test_id('mistake-recall-feedback')).to_have_count(0)
            expect(first.locator('input[type=radio]:checked')).to_have_count(0)
            expect(clear).to_be_disabled()
            expect(radios.nth(q['answer'])).to_be_enabled()
            expect(first.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_have_count(0)
            expect(live).to_have_text('')
            first.locator('label.option').nth(q['answer']).click()
            expect(radios.nth(q['answer'])).to_be_checked()
            expect(live).to_have_text('')
            expect(first.get_by_test_id('mistake-recall-feedback')).to_have_count(0)
            reveal.click()
            expect(first.get_by_test_id('mistake-recall-feedback')).to_have_text('Bạn chọn đúng trong lượt tự luyện.')
            expect(live).to_have_text('Bạn chọn đúng trong lượt tự luyện.')
            hide.click()
            reveal.click()
            expect(first.get_by_test_id('mistake-recall-feedback')).to_have_count(0)
            expect(live).to_have_text('')
            expect(first.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_be_visible()
            hide.click()
            radios.nth(wrong).check()
            reveal.click()
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            page.get_by_role('button',name='Lỗi sai',exact=True).click()
            expect(reveal).to_have_attribute('aria-expanded','false')
            expect(first.locator('input[type=radio]:checked')).to_have_count(0)
            expect(first.get_by_test_id('mistake-recall-feedback')).to_have_count(0)
            expect(first.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_have_count(0)
            expect(page.get_by_test_id('study-summary')).to_have_text(before_summary)
            assert export_state()==before, 'Mistake recall changed progress'
            print('PASS',engine,'notebook optional self-check: no early feedback, correct/wrong/skip, reset on hide/filter/tab and backup parity',flush=True)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Mistake notebook mobile overflow'
            print('PASS',engine,'notebook named question groups, contextual controls, 44px option labels, keyboard and polite feedback, mobile reflow',flush=True)
            print('PASS',engine,'notebook clear choice, optional reveal, keyboard focus, isolated cards and backup parity',flush=True)
            print('PASS',engine,'notebook unfocused clear preserves another question focus and choice',flush=True)
            single=notebook.get_by_role('button',name='Ôn từng câu',exact=True)
            all_cards=notebook.get_by_role('button',name='Hiện tất cả câu',exact=True)
            position=notebook.get_by_test_id('notebook-focus-position')
            previous=notebook.get_by_role('button',name='Câu trước',exact=True)
            following=notebook.get_by_role('button',name='Câu tiếp',exact=True)
            count=len(FIRST['questions'])
            expect(all_cards).to_have_attribute('aria-pressed','true')
            expect(single).to_have_attribute('aria-pressed','false')
            first.get_by_role('radio').first.check()
            reveal.click()
            single.press('Enter')
            expect(single).to_have_attribute('aria-pressed','true')
            expect(cards).to_have_count(1)
            expect(cards.first).to_have_attribute('data-question-id',FIRST['questions'][0]['id'])
            expect(cards.first.locator('input[type=radio]:checked')).to_have_count(0)
            expect(cards.first.get_by_role('button',name='Hiện đáp án và giải thích',exact=True)).to_have_attribute('aria-expanded','false')
            expect(position).to_have_text(f'Câu 1/{count} trong phạm vi lọc')
            expect(scope_status).to_contain_text(f'Phạm vi lọc: {count}/{count} câu lỗi sai.')
            expect(previous).to_be_disabled()
            expect(following).to_be_enabled()
            cards.first.get_by_role('radio').first.check()
            cards.first.get_by_role('button',name='Hiện đáp án và giải thích',exact=True).click()
            following.press('Enter')
            expect(position).to_be_focused()
            expect(position).to_have_text(f'Câu 2/{count} trong phạm vi lọc')
            expect(cards).to_have_count(1)
            expect(cards.first).to_have_attribute('data-question-id',FIRST['questions'][1]['id'])
            expect(cards.first.locator('input[type=radio]:checked')).to_have_count(0)
            previous.press('Enter')
            expect(position).to_be_focused()
            expect(cards.first).to_have_attribute('data-question-id',FIRST['questions'][0]['id'])
            expect(cards.first.locator('input[type=radio]:checked')).to_have_count(0)
            expect(cards.first.get_by_role('button',name='Hiện đáp án và giải thích',exact=True)).to_have_attribute('aria-expanded','false')
            # A persistent focused filter must not lose focus to an unfocused move.
            scope.focus()
            following.evaluate('(el) => el.click()')
            expect(scope).to_be_focused()
            expect(position).to_have_text(f'Câu 2/{count} trong phạm vi lọc')
            expect(cards.first).to_have_attribute('data-question-id',FIRST['questions'][1]['id'])
            # If the focused control belongs to the outgoing card, recover focus.
            cards.first.get_by_role('radio').first.focus()
            previous.evaluate('(el) => el.click()')
            expect(position).to_be_focused()
            expect(position).to_have_text(f'Câu 1/{count} trong phạm vi lọc')
            expect(cards.first).to_have_attribute('data-question-id',FIRST['questions'][0]['id'])
            expect(cards.first.locator('input[type=radio]:checked')).to_have_count(0)
            assert export_state()==before, 'Notebook move focus recovery changed progress'
            print('PASS',engine,'notebook move preserves persistent focus and recovers removed card focus',flush=True)
            for idx in range(1,count):
                following.press('Enter')
                expect(position).to_be_focused()
                expect(position).to_have_text(f'Câu {idx+1}/{count} trong phạm vi lọc')
                expect(cards.first).to_have_attribute('data-question-id',FIRST['questions'][idx]['id'])
            expect(following).to_be_disabled()
            expect(previous).to_be_enabled()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Notebook single mode overflow'
            all_cards.click()
            expect(all_cards).to_have_attribute('aria-pressed','true')
            expect(cards).to_have_count(count)
            expect(position).to_have_count(0)
            expect(scope_status).to_contain_text(f'Đang hiển thị {count}/{count} câu lỗi sai.')
            expect(notebook.locator('input[type=radio]:checked')).to_have_count(0)
            single.click()
            following.click()
            scope.select_option(FIRST['id'])
            expect(all_cards).to_have_attribute('aria-pressed','true')
            expect(cards).to_have_count(count)
            expect(position).to_have_count(0)
            single.click()
            expect(position).to_have_text(f'Câu 1/{count} trong phạm vi lọc')
            following.click()
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            page.get_by_role('button',name='Lỗi sai',exact=True).click()
            expect(all_cards).to_have_attribute('aria-pressed','true')
            expect(cards).to_have_count(count)
            expect(position).to_have_count(0)
            scope.select_option('')
            expect(cards).to_have_count(count)
            assert export_state()==before, 'Notebook one-question navigation changed progress'
            expect(page.get_by_test_id('study-summary')).to_have_text(before_summary)
            print('PASS',engine,'notebook optional one-question mode, ordered navigation, focus, reset on mode/scope/tab, 320px and backup parity',flush=True)
            page.set_viewport_size({'width':375,'height':812})
            page.get_by_role('button',name='Luyện lại bài').first.press('Enter')
            expect(lesson_heading).to_be_focused()
            expect_cleared_formative_draft(retry_panel)
            expect(progress).to_have_text(f'Đã trả lời 0/{total} câu.')
            expect(page.locator('input[type=radio]:checked')).to_have_count(0)
            expect(submit).to_be_disabled()
            expect_history(FIRST,[0],True)
            assert export_state()==first_grade
            print('PASS',engine,'explicit same-lesson notebook retry clears formative and assessment drafts without writing',flush=True)
            answer(True)
            result_status=page.get_by_text('Kết quả phiên: 6/6 · Lần này đạt ngưỡng kiểm tra. Trạng thái bài đã ghi: Đã hoàn thành bài.',exact=True)
            expect(result_status).to_be_visible()
            expect(result_status).to_have_attribute('tabindex','-1')
            expect(result_status).to_be_focused()
            expect(next_lesson_button).to_be_enabled()
            next_lesson_region=page.get_by_test_id('next-lesson-after-completion')
            expect(next_lesson_region.locator('p')).to_contain_text(SECOND['title'])
            expect(next_lesson_button).to_have_attribute('aria-describedby',next_lesson_region.locator('p').get_attribute('id'))
            expect(page.get_by_text('Đáp án đúng:',exact=True)).to_have_count(0)
            expect(page.get_by_role('button',name=SECOND['title'],exact=True)).to_be_enabled()
            expect_path(FIRST,'Hoàn thành',len(FIRST['words']),len(FIRST['words']),True)
            expect_path(SECOND,'Chưa bắt đầu',0,0)
            expect_history(FIRST,[0,6],True)
            expect_history(SECOND,[])
            after_grade=export_state()
            reset=page.get_by_role('button',name='Làm lại bài trong phiên',exact=True)
            retry_order = retry_with_known_order(page, fields, reset, FIRST['id'])
            expect(next_lesson_button).to_have_count(0)
            expect(fields.first.get_by_role('radio').first).to_be_focused()
            expect(progress).to_have_text(f'Đã trả lời 0/{total} câu.')
            expect(page.locator('input[type=radio]:checked')).to_have_count(0)
            expect(submit).to_be_disabled()
            expect_history(FIRST,[0,6],True)
            assert export_state()==after_grade, 'Resetting answers changed recorded attempt'
            fields.first.get_by_role('radio').first.focus()
            first_value = retry_order[0]
            page.keyboard.press('Space')
            expect(fields.first.locator(f'input[type=radio][value="{first_value}"]')).to_be_checked()
            expect(progress).to_have_text(f'Đã trả lời 1/{total} câu.')
            assert radio_order(fields) == retry_order
            assert export_state()==after_grade, 'Retry selection wrote progress before submission'
            # An actual lesson change starts a new draft, even when returning to the old lesson.
            page.get_by_role('button',name=SECOND['title'],exact=True).press('Enter')
            expect(page.get_by_test_id('study-lesson').get_by_role('heading',name=SECOND['title'],exact=True)).to_be_focused()
            expect_path(FIRST,'Hoàn thành',len(FIRST['words']),len(FIRST['words']))
            expect_path(SECOND,'Chưa bắt đầu',0,0,True)
            expect_history(FIRST,[0,6])
            expect_history(SECOND,[],True)
            expect(progress).to_contain_text('Đã trả lời 0/')
            expect(page.locator('input[type=radio]:checked')).to_have_count(0)
            expect(vocab_jump).to_be_enabled()
            expect(vocab_status).to_have_text(f"Đã đánh dấu 0/{len(SECOND['words'])} mẫu từ.")
            expect_requirement(SECOND,0)
            before_jump=revision_text.inner_text()
            vocab_jump.press('Enter')
            expect(vocab_buttons.first).to_be_focused()
            missing_jump.press('Enter')
            expect(vocab_buttons.first).to_be_focused()
            expect(revision_text).to_have_text(before_jump)
            assert page.url==route
            page.get_by_role('button',name=FIRST['title']+' · Hoàn thành',exact=True).press('Enter')
            expect(lesson_heading).to_be_focused()
            expect(vocab_jump).to_be_disabled()
            expect(progress).to_have_text(f'Đã trả lời 0/{total} câu.')
            expect(page.locator('input[type=radio]:checked')).to_have_count(0)
            assert export_state()==after_grade
            expect_requirement(FIRST,len(FIRST['words']))
            print('PASS',engine,'assessment vocabulary requirement, missing-word shortcut, draft preservation, lesson isolation, revision and backup parity',flush=True)
            print('PASS',engine,'vocabulary next enrollment, keyboard, 320px, lesson isolation, revision and backup parity',flush=True)
            print('PASS',engine,'assessment draft and result across tabs, one write, explicit retry and lesson boundary, keyboard choice and backup parity',flush=True)
            print('PASS',engine,'explicit lesson entry focus, generic tab focus, same-lesson draft and backup parity',flush=True)
            expect_path(FIRST,'Hoàn thành',len(FIRST['words']),len(FIRST['words']),True)
            expect_path(SECOND,'Chưa bắt đầu',0,0)
            print('PASS',engine,'per-lesson progress, actual completion, selected lesson and backup parity',flush=True)
            expect_history(FIRST,[0,6],True)
            expect_history(SECOND,[])
            assert export_state()==after_grade
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Assessment history mobile overflow'
            print('PASS',engine,'recorded assessment history, draft isolation, retry and backup parity',flush=True)
            page.get_by_role('button',name='Lỗi sai',exact=True).click()
            expect(page.get_by_text('0 câu cần luyện lại từ lần kiểm tra gần nhất có dữ liệu chi tiết.',exact=True)).to_be_visible()
            expect(notebook.locator('article[data-question-id]')).to_have_count(0)
            expect(notebook.get_by_test_id('notebook-coverage-row')).to_have_count(1)
            expect(notebook.get_by_test_id('notebook-coverage-row').locator('p')).to_have_text('Lần 2/2: đã ghi 0 câu sai.')
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(page.get_by_text('15 phút · 6 thẻ ôn · 6 từ mới',exact=True)).to_be_visible()
            page.get_by_role('button',name='Ôn trước',exact=True).click()
            expect(due_estimate).to_have_text('Có 6 thẻ đến hạn; dự kiến 6 thẻ trong lượt mới.')
            expect(next_due).to_have_count(0)
            # Session captures Date.now at start. Inject a reversible clock offset
            # only for this round; no change to learner state or scheduler.
            page.evaluate("""() => {
                const native=Date.now,clock={offset:0,restore(){Date.now=native}};
                window.__pvtReviewPredictionClock=clock;
                Date.now=()=>native()+clock.offset;
            }""")
            page.get_by_role('button',name='Ôn đến hạn',exact=True).click()
            card=page.get_by_role('region',name='Thẻ ôn')
            show=card.get_by_role('button',name='Hiện đáp án',exact=True)
            answer_group=card.get_by_role('group',name='Đáp án thẻ ôn',exact=True)
            expect(show).to_be_visible()
            expect(show).to_be_focused()
            expect(readiness).to_have_count(0)
            expect(refresh_estimate).to_have_count(0)
            expect(answer_group).to_have_count(0)
            expect(card.get_by_role('button',name='Quên')).to_have_count(0)
            # Speech must not expose hints before explicit reveal in either mode.
            speech=card.get_by_role('region',name='Nghe từ vựng')
            page.set_viewport_size({'width':320,'height':812})
            expect(speech).to_have_count(0)
            assert page.evaluate('window.__pvtReviewSpeechQA.calls.length')==0
            def hear_review(rate=1):
                expect(speech).to_be_visible()
                select=speech.get_by_label('Từ để nghe')
                expect(select.locator('option')).to_have_count(1)
                selected=select.input_value()
                word=next(w for w in FIRST['words'] if w['id']==selected)
                expect(card.locator('.hanzi')).to_have_text(word['hanzi'])
                button=speech.get_by_role('button',name='Nghe mẫu' if rate==1 else 'Nghe chậm',exact=True)
                button.focus()
                page.keyboard.press('Enter')
                expect(speech.get_by_role('status')).to_contain_text('Đã yêu cầu phát')
                expect(button).to_be_focused()
                assert page.evaluate('window.__pvtReviewSpeechQA.calls.at(-1)')=={
                    'text':word['hanzi'],'lang':'cmn-Hans-CN','voice':'local Mandarin','local':True,'rate':rate}
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Review speech mobile overflow'
                assert all(b.bounding_box()['height']>=44 for b in speech.get_by_role('button').all())
            progress_bar=card.get_by_role('progressbar',name='Tiến độ lượt ôn')
            stop_review=card.get_by_role('button',name='Kết thúc lượt ôn',exact=True)
            expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/6 thẻ.')
            expect(progress_bar).to_have_attribute('max','6')
            before_stop=export_state()
            expect_modes(True)
            current_before=card.locator('.hanzi').inner_text()
            revision_before=page.locator('p').filter(has_text='Revision phiên ').inner_text()
            summary_before=page.get_by_test_id('study-summary').inner_text()
            retry_prediction=card.get_by_role('button',name='Thử lại dự báo lịch ôn',exact=True)
            prediction_ratings=card.get_by_role('group',name='Đánh giá mức nhớ').get_by_role('button')
            try:
                page.evaluate('window.__pvtReviewPredictionClock.offset=-86400000')
                show.click()
                expect(answer_group).to_be_focused()
                expect(retry_prediction).to_be_enabled()
                expect(page.get_by_role('alert')).to_contain_text('Không thể dự báo lịch ôn')
                expect(prediction_ratings).to_have_count(4)
                for button in prediction_ratings.all():
                    expect(button).to_be_disabled()
                    button.evaluate('(el)=>el.click()')
                retry_prediction.click()
                expect(retry_prediction).to_be_enabled()
                expect(page.get_by_role('alert')).to_contain_text('Chưa ghi đánh giá')
                for button in prediction_ratings.all():
                    expect(button).to_be_disabled()
                expect(card.locator('.hanzi')).to_have_text(current_before)
                expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/6 thẻ.')
                expect(page.get_by_test_id('study-summary')).to_have_text(summary_before)
                expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(revision_before)
                page.evaluate('window.__pvtReviewPredictionClock.offset=0')
                retry_prediction.focus()
                page.keyboard.press('Enter')
                expect(retry_prediction).to_have_count(0)
                expect(answer_group).to_be_focused()
                expect(page.get_by_role('alert')).to_have_count(0)
                for button in prediction_ratings.all():
                    expect(button).to_be_enabled()
                expect(card.locator('.hanzi')).to_have_text(current_before)
                expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/6 thẻ.')
                expect(page.get_by_test_id('study-summary')).to_have_text(summary_before)
                expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(revision_before)
                # Fail the write after a successful prediction, not during preview.
                expect(prediction_ratings.locator('small')).to_have_count(4)
                page.evaluate('window.__pvtReviewPredictionClock.offset=-86400000')
                prediction_ratings.nth(2).focus()
                page.keyboard.press('Enter')
                expect(page.get_by_role('alert')).to_contain_text('Chưa ghi được đánh giá')
                expect(answer_group).to_be_focused()
                expect(retry_prediction).to_be_enabled()
                expect(prediction_ratings.locator('small')).to_have_count(0)
                for button in prediction_ratings.all():
                    expect(button).to_be_disabled()
                    button.evaluate('(el)=>el.click()')
                expect(card.locator('.hanzi')).to_have_text(current_before)
                expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/6 thẻ.')
                expect(page.get_by_test_id('study-summary')).to_have_text(summary_before)
                expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(revision_before)
                retry_prediction.click()
                expect(page.get_by_role('alert')).to_contain_text('Không thể dự báo lịch ôn')
                expect(prediction_ratings.locator('small')).to_have_count(0)
                for button in prediction_ratings.all():
                    expect(button).to_be_disabled()
                page.evaluate('window.__pvtReviewPredictionClock.offset=0')
                retry_prediction.focus()
                page.keyboard.press('Enter')
                expect(retry_prediction).to_have_count(0)
                expect(answer_group).to_be_focused()
                expect(page.get_by_role('alert')).to_have_count(0)
                expect(prediction_ratings.locator('small')).to_have_count(4)
                for button in prediction_ratings.all():
                    expect(button).to_be_enabled()
                expect(card.locator('.hanzi')).to_have_text(current_before)
                expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/6 thẻ.')
                expect(page.get_by_test_id('study-summary')).to_have_text(summary_before)
                expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(revision_before)
            finally:
                page.evaluate("""() => {
                    const clock=window.__pvtReviewPredictionClock;
                    clock.offset=0;clock.restore();delete window.__pvtReviewPredictionClock;
                }""")
            assert export_state()==before_stop, 'Prediction failure/retry changed learner state'
            print('PASS',engine,'review prediction clock rollback, blocked ratings, same-card retry, focus and backup parity',flush=True)
            print('PASS',engine,'review rating failure invalidates predictions, blocks repeat and recovers same card with backup parity',flush=True)
            expect_modes(True)
            current=card.locator('.hanzi').inner_text()
            # Native disabled buttons must not restart or switch the active round.
            for button in modes.get_by_role('button').all():
                button.evaluate('(el)=>el.click()')
            expect(card.locator('.hanzi')).to_have_text(current)
            expect(answer_group).to_be_visible()
            expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/6 thẻ.')
            assert export_state()==before_stop, 'Blocked mode switch changed review state'
            # Switching between StudyHub functions preserves the revealed due card.
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(card).to_have_count(0)
            page.get_by_role('button',name='Ôn FSRS',exact=True).click()
            expect(card.locator('.hanzi')).to_have_text(current)
            expect(answer_group).to_be_visible()
            expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/6 thẻ.')
            expect(card.get_by_test_id('review-round-conflict')).to_have_count(0)
            expect_modes(True)
            assert export_state()==before_stop, 'Tab round resume changed state'
            stop_review.focus()
            page.keyboard.press('Enter')
            expect(card.get_by_text('Đã kết thúc lượt ôn.',exact=True)).to_be_focused()
            expect(due_estimate).to_have_text('Có 6 thẻ đến hạn; dự kiến 6 thẻ trong lượt mới.')
            expect(card.get_by_test_id('review-outcome')).to_contain_text('Đã ghi 0 lượt đánh giá vào phiên thử')
            expect(rating_summary).to_have_count(0)
            expect(unfinished).to_have_text(unfinished_text(6))
            expect(answer_group).to_have_count(0)
            assert export_state()==before_stop, 'Stopping an unrated due card changed progress'
            expect_modes(False)
            page.get_by_role('button',name='Ôn đến hạn',exact=True).click()
            show.click()
            # Even if settings are reverted, a changed RAM revision invalidates the old round.
            page.get_by_role('button',name='Cài đặt',exact=True).click()
            page.get_by_label('Phút mỗi buổi').select_option('20')
            page.get_by_label('Phút mỗi buổi').select_option('15')
            page.get_by_role('button',name='Ôn FSRS',exact=True).click()
            expect(card.get_by_test_id('review-round-conflict')).to_be_visible()
            expect(answer_group).to_be_visible()
            expect_modes(True)
            blocked_ratings=card.get_by_role('group',name='Đánh giá mức nhớ').get_by_role('button')
            expect(blocked_ratings).to_have_count(4)
            for button in blocked_ratings.all():
                expect(button).to_be_disabled()
                button.evaluate('(el)=>el.click()')
            expect(speech).to_have_count(0)
            assert export_state()==before_stop, 'Stale round changed FSRS state'
            stop_review.click()
            expect_modes(False)
            page.get_by_role('button',name='Ôn đến hạn',exact=True).click()
            for n,label in enumerate(['Quên','Khó','Tốt','Dễ','Tốt','Dễ']):
                expect(rating_summary).to_have_count(0)
                expect(unfinished).to_have_count(0)
                expect(card.get_by_test_id('review-progress')).to_have_text(f'Đã hoàn tất {n}/6 thẻ.')
                expect(progress_bar).to_have_attribute('value',str(n))
                expect(speech).to_have_count(0)
                expect(show).to_be_focused()
                expect(answer_group).to_have_count(0)
                page.keyboard.press('Enter')
                expect(answer_group).to_be_focused()
                expect(answer_group).to_have_attribute('tabindex','-1')
                if n==0:
                    audio_before=export_state()
                    audio_summary=page.get_by_test_id('study-summary').inner_text()
                    hear_review()
                    hear_review(0.75)
                    expect(page.get_by_test_id('study-summary')).to_have_text(audio_summary)
                    assert export_state()==audio_before, 'Due-card speech changed progress before rating'
                    cancels=page.evaluate('window.__pvtReviewSpeechQA.cancels')
                ratings=card.get_by_role('group',name='Đánh giá mức nhớ')
                expect(ratings.get_by_role('button')).to_have_count(4)
                assert ratings.evaluate("(el) => getComputedStyle(el).gridTemplateColumns.split(' ').length") == 2
                assert all(b.bounding_box()['height']>=44 for b in ratings.get_by_role('button').all())
                rating_button=ratings.get_by_role('button',name=label,exact=False)
                rating_button.focus()
                page.keyboard.press('Enter')
                expect(speech).to_have_count(0)
                if n<5:
                    expect(show).to_be_focused()
                    expect(answer_group).to_have_count(0)
                if n==0:
                    assert page.evaluate('window.__pvtReviewSpeechQA.cancels')==cancels+1, 'Rating did not cancel speech'
            expect(card.get_by_text('Đã hoàn thành phiên ôn.',exact=True)).to_be_focused()
            expect_modes(False)
            expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 6/6 thẻ.')
            expect(progress_bar).to_have_attribute('value','6')
            expect(unfinished).to_have_count(0)
            expect(card.get_by_test_id('review-outcome')).to_contain_text('Đã ghi 6 lượt đánh giá vào phiên thử')
            expect(page.get_by_test_id('study-summary')).to_contain_text('6 lượt ôn FSRS')
            saved=export_state()
            state=saved['state']
            assert state['schema']==3 and len(state['reviewLog'])==6
            assert [x['rating'] for x in state['reviewLog']]==[1,2,3,4,3,4]
            assert len(state['attempts'])==2 and state['completed']==[FIRST['id']]
            assert all(c['engine']=='fsrs-6' and c['version']=='5.4.2' for c in state['cards'].values())
            # A completed round reports committed results, not preview dates.
            expect(rating_summary.get_by_role('heading',name='Tự đánh giá trong lượt ôn này',exact=True)).to_be_visible()
            expect(rating_summary.get_by_role('list',name='Số lượt theo mức tự đánh giá').get_by_role('listitem')).to_have_text(['Quên: 1 lượt','Khó: 1 lượt','Tốt: 2 lượt','Dễ: 2 lượt'])
            recorded_min=min(event['nextDue'] for event in state['reviewLog'])
            recorded_text=page.evaluate("(at)=>new Date(at).toLocaleString('vi-VN')",recorded_min)
            expect(rating_summary.get_by_test_id('review-rating-earliest')).to_have_text(f'Mốc ôn sớm nhất được ghi khi đánh giá trong lượt này: {recorded_text}.')
            expect(rating_summary).to_contain_text('không phải điểm trình độ')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Review rating summary overflow'
            rating_revision=page.locator('p').filter(has_text='Revision phiên ').inner_text()
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(rating_summary).to_have_count(0)
            page.get_by_role('button',name='Ôn FSRS',exact=True).click()
            expect(rating_summary.get_by_role('listitem')).to_have_text(['Quên: 1 lượt','Khó: 1 lượt','Tốt: 2 lượt','Dễ: 2 lượt'])
            expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(rating_revision)
            assert export_state()==saved, 'Reading rating summary changed progress'
            # Read-only readiness uses the render-time clock, not an active
            # round's captured queue. Pin the boundary without rating any card.
            earliest=min(c['due'] for c in state['cards'].values())
            at_boundary=sum(c['due']==earliest for c in state['cards'].values())
            review_revision=page.locator('p').filter(has_text='Revision phiên ').inner_text()
            page.evaluate("""(at)=>{
                const original=Date.now;
                window.__pvtReadinessClock={original,at};
                Date.now=()=>window.__pvtReadinessClock.at;
            }""",earliest-1)
            try:
                page.get_by_role('button',name='Kế hoạch',exact=True).click()
                plan_status=page.get_by_test_id('study-plan-status')
                plan_estimate=page.get_by_test_id('study-plan-estimate')
                plan_at=page.get_by_test_id('study-plan-at')
                refresh_plan=page.get_by_role('button',name='Cập nhật kế hoạch',exact=True)
                before_text=page.evaluate("(at)=>new Date(at).toLocaleString('vi-VN')",earliest-1)
                formatted=page.evaluate("(at)=>new Date(at).toLocaleString('vi-VN')",earliest)
                expect(plan_status).to_have_attribute('role','status')
                expect(plan_status).to_have_attribute('aria-atomic','true')
                expect(plan_estimate).to_contain_text('· 0 thẻ ôn ·')
                expect(plan_at).to_have_text(f'Tính lúc: {before_text}.')
                expect(page.get_by_role('button',name='Ôn trước',exact=True)).to_have_count(0)
                assert refresh_plan.bounding_box()['height']>=44
                route_before=page.url
                page.evaluate("(at)=>window.__pvtReadinessClock.at=at",earliest)
                expect(plan_estimate).to_contain_text('· 0 thẻ ôn ·')
                refresh_plan.focus()
                refresh_plan.press('Enter')
                expect(refresh_plan).to_be_focused()
                expect(plan_estimate).to_contain_text(f'· {at_boundary} thẻ ôn ·')
                expect(plan_at).to_have_text(f'Tính lúc: {formatted}.')
                expect(page.get_by_role('button',name='Ôn trước',exact=True)).to_be_visible()
                expect(page.get_by_role('button',name='Kế hoạch',exact=True)).to_have_attribute('aria-pressed','true')
                expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(review_revision)
                assert page.url==route_before
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Plan refresh mobile overflow'
                page.evaluate("(at)=>window.__pvtReadinessClock.at=at",earliest-1)
                refresh_plan.click()
                expect(plan_estimate).to_contain_text('· 0 thẻ ôn ·')
                expect(plan_at).to_have_text(f'Tính lúc: {before_text}.')
                expect(page.get_by_role('button',name='Ôn trước',exact=True)).to_have_count(0)
                page.get_by_role('button',name='Ôn FSRS',exact=True).click()
                expect(refresh_plan).to_have_count(0)
                expect(due_estimate).to_have_text('Có 0 thẻ đến hạn; dự kiến 0 thẻ trong lượt mới.')
                formatted=page.evaluate("(at)=>new Date(at).toLocaleString('vi-VN')",earliest)
                expect(next_due).to_have_text(f'Lịch ôn tiếp theo: {formatted}.')
                before_text=page.evaluate("(at)=>new Date(at).toLocaleString('vi-VN')",earliest-1)
                expect(estimate_at).to_have_text(f'Tính lúc: {before_text}.')
                page.evaluate("(at)=>window.__pvtReadinessClock.at=at",earliest)
                # No timer, no tab switch: update only on the explicit action.
                expect(due_estimate).to_have_text('Có 0 thẻ đến hạn; dự kiến 0 thẻ trong lượt mới.')
                refresh_estimate.focus()
                refresh_estimate.press('Enter')
                expect(refresh_estimate).to_be_focused()
                expect(due_estimate).to_have_text(f'Có {at_boundary} thẻ đến hạn; dự kiến {at_boundary} thẻ trong lượt mới.')
                expect(estimate_at).to_have_text(f'Tính lúc: {formatted}.')
                expect(next_due).to_have_count(0)
                # Roll back to a point with no due card, then start a read-only
                # free round. Crossing the boundary during that round must not
                # change its captured queue; stopping refreshes the estimate.
                page.evaluate("(at)=>window.__pvtReadinessClock.at=at",earliest-1)
                refresh_estimate.click()
                expect(due_estimate).to_have_text('Có 0 thẻ đến hạn; dự kiến 0 thẻ trong lượt mới.')
                expect(estimate_at).to_have_text(f'Tính lúc: {before_text}.')
                page.get_by_role('button',name='Luyện tự do',exact=True).click()
                expect(readiness).to_have_count(0)
                expect(refresh_estimate).to_have_count(0)
                expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/6 thẻ.')
                page.get_by_role('button',name='Kế hoạch',exact=True).click()
                expect(plan_estimate).to_contain_text('· 0 thẻ ôn ·')
                page.evaluate("(at)=>window.__pvtReadinessClock.at=at",earliest)
                refresh_plan.press('Enter')
                expect(plan_estimate).to_contain_text(f'· {at_boundary} thẻ ôn ·')
                expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(review_revision)
                page.get_by_role('button',name='Ôn FSRS',exact=True).click()
                expect(readiness).to_have_count(0)
                expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/6 thẻ.')
                stop_review.click()
                expect(card.get_by_text('Đã kết thúc lượt ôn.',exact=True)).to_be_focused()
                expect(due_estimate).to_have_text(f'Có {at_boundary} thẻ đến hạn; dự kiến {at_boundary} thẻ trong lượt mới.')
                expect(estimate_at).to_have_text(f'Tính lúc: {formatted}.')
                expect(refresh_estimate).to_be_enabled()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Review readiness overflow'
            finally:
                page.evaluate("""()=>{
                    Date.now=window.__pvtReadinessClock.original;
                    delete window.__pvtReadinessClock;
                }""")
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            page.get_by_role('button',name='Ôn FSRS',exact=True).click()
            expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(review_revision)
            assert export_state()==saved, 'Review readiness changed learner state'
            print('PASS',engine,'review readiness empty/due/future boundary, active-round isolation, 320px and backup parity',flush=True)
            print('PASS',engine,'review readiness explicit keyboard refresh, timestamp, clock boundary/rollback, stop remount and backup parity',flush=True)
            print('PASS',engine,'plan explicit keyboard refresh, timestamp, due boundary/rollback, active free-round isolation, focus, route and JSON parity',flush=True)
            # Actual bundled runtime must validate the exported state.
            assert page.evaluate("""({saved,catalog})=>{
                const api=globalThis.PVTReviewRuntime;
                const copy=api.readV3Backup(saved,api.readCatalog(catalog));
                return JSON.stringify(copy)===JSON.stringify(saved.state);
            }""",{'saved':saved,'catalog':CAT})
            page.get_by_role('button',name='Luyện tự do',exact=True).click()
            expect(speech).to_have_count(0)
            expect(show).to_be_focused()
            page.keyboard.press('Enter')
            expect(answer_group).to_be_focused()
            # Reject remote-only voices; still allow the user to learn and advance.
            page.evaluate("() => { window.__pvtReviewSpeechQA.voices=[{lang:'zh-CN',localService:false,name:'remote'}]; }")
            calls=page.evaluate('window.__pvtReviewSpeechQA.calls.length')
            speech.get_by_role('button',name='Nghe mẫu',exact=True).click()
            expect(speech.get_by_role('status')).to_contain_text('Không dùng giọng từ xa')
            assert page.evaluate('window.__pvtReviewSpeechQA.calls.length')==calls
            page.evaluate("() => { window.__pvtReviewSpeechQA.voices.push({lang:'cmn-Hans-CN',localService:true,name:'local Mandarin'}); }")
            hear_review()
            first_review_word=speech.get_by_label('Từ để nghe').input_value()
            cancels=page.evaluate('window.__pvtReviewSpeechQA.cancels')
            free_next=card.get_by_role('button',name='Thẻ tiếp theo',exact=True)
            free_next.focus()
            page.keyboard.press('Enter')
            expect(show).to_be_focused()
            expect(speech).to_have_count(0)
            assert page.evaluate('window.__pvtReviewSpeechQA.cancels')==cancels+1, 'Free advance did not cancel speech'
            page.keyboard.press('Enter')
            expect(answer_group).to_be_focused()
            assert speech.get_by_label('Từ để nghe').input_value()!=first_review_word
            hear_review()
            cancels=page.evaluate('window.__pvtReviewSpeechQA.cancels')
            expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 1/6 thẻ.')
            expect_modes(True)
            for button in modes.get_by_role('button').all():
                button.evaluate('(el)=>el.click()')
            expect(answer_group).to_be_visible()
            expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 1/6 thẻ.')
            assert export_state()==saved, 'Blocked free-mode switch changed progress'
            remembered=card.locator('.hanzi').inner_text()
            audio_calls=page.evaluate('window.__pvtReviewSpeechQA.calls.length')
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(card).to_have_count(0)
            expect(speech).to_have_count(0)
            assert page.evaluate('window.__pvtReviewSpeechQA.cancels')==cancels+1
            page.get_by_role('button',name='Ôn FSRS',exact=True).click()
            expect(card.locator('.hanzi')).to_have_text(remembered)
            expect(answer_group).to_be_visible()
            expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 1/6 thẻ.')
            expect(card.get_by_test_id('review-round-conflict')).to_have_count(0)
            expect_modes(True)
            assert page.evaluate('window.__pvtReviewSpeechQA.calls.length')==audio_calls, 'Resuming round auto-played speech'
            assert export_state()==saved
            hear_review()
            cancels=page.evaluate('window.__pvtReviewSpeechQA.cancels')
            stop_review.click()
            expect_modes(False)
            expect(card.get_by_text('Đã kết thúc lượt ôn.',exact=True)).to_be_focused()
            expect(card.get_by_test_id('review-outcome')).to_have_text('Đã hoàn tất 1 thẻ luyện tự do. Không thay đổi lịch ôn.')
            expect(unfinished).to_have_text(unfinished_text(5))
            expect(rating_summary).to_have_count(0)
            expect(speech).to_have_count(0)
            assert page.evaluate('window.__pvtReviewSpeechQA.cancels')==cancels+1, 'Stopping review did not cancel speech'
            assert export_state()==saved, 'Stopping free review changed progress'
            print('PASS',engine,'review rating summary committed counts, recorded due, no mastery claim, free/empty isolation, 320px and backup parity',flush=True)
            review_round_boundary_contract(page, base, export_state, saved, expect_modes, hear_review)
            print('PASS',engine,'review progress/empty/complete, stop without rating, free-stop audio cleanup, restart and mobile rating grid',flush=True)
            assert export_state()==saved, 'Free practice or speech changed progress'
            # Foundation 02 is the only current lesson with a practice sentence.
            # Use the existing unlocked synthetic lesson, not a fabricated catalog.
            page.get_by_role('button',name='Học bài',exact=True).click()
            page.get_by_role('button',name=SECOND['title'],exact=True).click()
            formative=page.get_by_role('region',name='Luyện tập không ghi điểm')
            start=formative.get_by_role('button',name='Bắt đầu luyện tập',exact=True)
            retry=formative.get_by_role('button',name='Luyện lại',exact=True)
            check=formative.get_by_role('button',name='Kiểm tra đáp án',exact=True)
            advance=formative.get_by_role('button',name='Câu tiếp theo',exact=True)
            result=formative.get_by_test_id('formative-summary')
            outcome=formative.get_by_role('status')
            draft=formative.get_by_test_id('formative-order-draft')
            sentence=SECOND['practiceSentences'][0]
            words=sentence['tokens']
            buttons=formative.locator('.formative-order-tokens button')
            order_before=export_state()
            order_summary=page.get_by_test_id('study-summary').inner_text()
            def begin_typing(begin):
                begin.click()
                rows=formative.locator('.formative-match-row')
                expect(rows).to_have_count(3)
                for row in rows.all():
                    hanzi=row.locator('span').inner_text()
                    meaning=next(w['meaning'] for w in SECOND['words'] if w['hanzi']==hanzi)
                    row.get_by_role('combobox').select_option(label=meaning)
                check.click()
                expect(outcome).to_contain_text('Đúng.')
                advance.click()
                prompt=formative.get_by_test_id('formative-prompt').inner_text()
                correct=next(w['pinyin'] for w in SECOND['words'] if w['hanzi']==prompt)
                formative.get_by_role('radio',name=correct,exact=True).check()
                check.click()
                expect(outcome).to_contain_text('Đúng.')
                advance.click()
                expect(formative.locator('h4')).to_be_focused()
                expect(formative.get_by_role('textbox',name='Chữ Hán của bạn')).to_have_value('')
            def begin_order(begin):
                begin_typing(begin)
                prompt=formative.get_by_test_id('formative-prompt').inner_text()
                correct=next(w['hanzi'] for w in SECOND['words'] if w['meaning']==prompt)
                formative.get_by_role('textbox',name='Chữ Hán của bạn').fill(correct)
                check.click()
                expect(outcome).to_contain_text('Đúng.')
                advance.click()
                expect(formative.locator('h4')).to_be_focused()
                expect(formative.get_by_test_id('formative-prompt')).to_have_text(sentence['meaning'])
                expect(buttons).to_have_count(len(words))
                expect(draft).to_contain_text(f'Đã chọn 0/{len(words)}')
                expect(check).to_be_disabled()
                assert sorted(buttons.all_inner_texts())==sorted(words)
                assert buttons.all_inner_texts()!=words
            begin_order(start)
            undo_order=formative.get_by_role('button',name='Bỏ từ cuối',exact=True)
            clear_order=formative.get_by_role('button',name='Xóa thứ tự',exact=True)
            empty_order=buttons.all_inner_texts()
            for control in (undo_order,clear_order):
                expect(control).to_have_attribute('aria-disabled','true')
                control.focus()
                page.keyboard.press('Enter')
                expect(control).to_be_focused()
                expect(draft).to_contain_text(f'Đã chọn 0/{len(words)}')
                expect(check).to_be_disabled()
                expect(outcome).to_have_count(0)
            assert buttons.all_inner_texts()==empty_order
            first=formative.get_by_role('button',name=words[0],exact=True)
            first.focus()
            page.keyboard.press('Enter')
            expect(first).to_have_attribute('aria-disabled','true')
            expect(first).to_be_focused()
            page.keyboard.press('Enter')
            expect(draft).to_contain_text(f'Đã chọn 1/{len(words)}')
            expect(check).to_be_disabled()
            token_order=buttons.all_inner_texts()
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(formative).to_have_count(0)
            learn=page.get_by_role('button',name='Học bài',exact=True)
            learn.focus()
            page.keyboard.press('Enter')
            expect(learn).to_be_focused()
            expect(draft).to_contain_text(f'Đã chọn 1/{len(words)}')
            expect(first).to_have_attribute('aria-disabled','true')
            assert buttons.all_inner_texts()==token_order
            expect(check).to_be_disabled()
            formative.get_by_role('button',name='Bỏ từ cuối').click()
            expect(first).to_have_attribute('aria-disabled','false')
            expect(draft).to_contain_text(f'Đã chọn 0/{len(words)}')
            first.click()
            formative.get_by_role('button',name=words[1],exact=True).click()
            clear_order.focus()
            page.keyboard.press('Enter')
            expect(clear_order).to_be_focused()
            expect(draft).to_contain_text(f'Đã chọn 0/{len(words)}')
            expect(clear_order).to_have_attribute('aria-disabled','true')
            expect(undo_order).to_have_attribute('aria-disabled','true')
            check.evaluate('(el) => el.form.requestSubmit()')
            expect(outcome).to_have_count(0)
            expect(check).to_be_disabled()
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(formative).to_have_count(0)
            learn.focus()
            page.keyboard.press('Enter')
            expect(learn).to_be_focused()
            expect(draft).to_contain_text(f'Đã chọn 0/{len(words)}')
            expect(check).to_be_disabled()
            expect(outcome).to_have_count(0)
            assert buttons.all_inner_texts()==token_order
            for button in buttons.all():
                expect(button).to_have_attribute('aria-disabled','false')
            assert export_state()==order_before
            for word in reversed(words):
                formative.get_by_role('button',name=word,exact=True).click()
            expect(check).to_be_enabled()
            assert all(b.bounding_box()['height']>=44 for b in buttons.all())
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Ordering mobile overflow'
            check.focus()
            page.keyboard.press('Enter')
            expect(outcome).to_contain_text('Chưa khớp mẫu.')
            expect(outcome).to_contain_text(''.join(words))
            expect(outcome).to_contain_text(sentence['explanation'])
            expect(outcome).to_be_focused()
            for button in buttons.all():
                expect(button).to_be_disabled()
            expect(check).to_be_disabled()
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(formative).to_have_count(0)
            learn.focus()
            page.keyboard.press('Enter')
            expect(learn).to_be_focused()
            expect(outcome).to_contain_text('Chưa khớp mẫu.')
            expect(check).to_be_disabled()
            advance.click()
            expect(result).to_have_text('Hoàn thành lượt luyện: 3/4')
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(formative).to_have_count(0)
            learn.focus()
            page.keyboard.press('Enter')
            expect(learn).to_be_focused()
            expect(result).to_have_text('Hoàn thành lượt luyện: 3/4')
            begin_order(retry)
            for word in words:
                formative.get_by_role('button',name=word,exact=True).click()
            check.click()
            expect(outcome).to_contain_text('Khớp mẫu.')
            expect(outcome).to_be_focused()
            advance.click()
            expect(result).to_have_text('Hoàn thành lượt luyện: 4/4')

            # Skip is an explicit, non-graded resolution; advancing is separate.
            retry.click()
            skip=formative.get_by_role('button',name='Bỏ qua câu luyện tập',exact=True)
            reveal=formative.get_by_role('button',name='Xem đáp án mẫu',exact=True)
            reference=formative.get_by_test_id('formative-skip-reference')
            hanzi_rows=formative.locator('.formative-match-row span').all_inner_texts()
            expected_pairs=[h+' = '+next(w['meaning'] for w in SECOND['words'] if w['hanzi']==h) for h in hanzi_rows]
            expect(reveal).to_have_count(0)
            expect(reference).to_have_count(0)
            formative.get_by_role('combobox').first.select_option(value='0')
            expect(check).to_be_disabled()
            expect(skip).to_be_enabled()
            assert skip.bounding_box()['height']>=44
            skip.focus()
            page.keyboard.press('Enter')
            expect(outcome).to_have_text('Đã bỏ qua. Không tính là câu sai.')
            expect(outcome).to_be_focused()
            expect(skip).to_have_count(0)
            expect(reference).to_have_count(0)
            expect(reveal).to_be_enabled()
            expect(check).to_be_disabled()
            for select in formative.get_by_role('combobox').all():
                expect(select).to_have_value('-1')
                expect(select).to_be_disabled()
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(formative).to_have_count(0)
            learn.focus()
            page.keyboard.press('Enter')
            expect(learn).to_be_focused()
            expect(outcome).to_have_text('Đã bỏ qua. Không tính là câu sai.')
            expect(skip).to_have_count(0)
            expect(reference).to_have_count(0)
            expect(reveal).to_be_enabled()
            assert reveal.bounding_box()['height']>=44
            reveal.focus()
            page.keyboard.press('Enter')
            expect(reference.locator('li')).to_have_text(expected_pairs)
            expect(outcome).to_be_focused()
            expect(reveal).to_have_count(0)
            expect(check).to_be_disabled()
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(formative).to_have_count(0)
            learn.focus()
            page.keyboard.press('Enter')
            expect(learn).to_be_focused()
            expect(reference.locator('li')).to_have_text(expected_pairs)
            expect(reveal).to_have_count(0)
            advance.click()
            expect(reference).to_have_count(0)
            expect(reveal).to_have_count(0)
            expect(formative.locator('h4')).to_be_focused()
            prompt=formative.get_by_test_id('formative-prompt').inner_text()
            correct=next(w['pinyin'] for w in SECOND['words'] if w['hanzi']==prompt)
            clear_pinyin=formative.get_by_role('button',name='Bỏ chọn Pinyin',exact=True)
            expect(clear_pinyin).to_be_disabled()
            formative.get_by_role('radio',name=correct,exact=True).check()
            expect(clear_pinyin).to_be_enabled()
            expect(check).to_be_enabled()
            clear_pinyin.focus()
            page.keyboard.press('Enter')
            expect(clear_pinyin).to_be_disabled()
            expect(formative.get_by_role('radio').first).to_be_focused()
            expect(formative.locator('input[type=radio]:checked')).to_have_count(0)
            expect(check).to_be_disabled()
            expect(outcome).to_have_count(0)
            expect(skip).to_be_enabled()
            assert export_state()==order_before==saved, 'Clear Pinyin changed persisted projection'
            formative.get_by_role('radio',name=correct,exact=True).check()
            check.click()
            expect(clear_pinyin).to_have_count(0)
            expect(outcome).to_contain_text('Đúng.')
            expect(skip).to_have_count(0)
            expect(reference).to_have_count(0)
            expect(reveal).to_have_count(0)
            advance.click()
            typing_prompt=formative.get_by_test_id('formative-prompt').inner_text()
            expected_hanzi=next(w['hanzi'] for w in SECOND['words'] if w['meaning']==typing_prompt)
            textbox=formative.get_by_role('textbox',name='Chữ Hán của bạn')
            textbox.dispatch_event('compositionstart',{'data':''})
            expect(skip).to_be_disabled()
            expect(check).to_be_disabled()
            textbox.fill('未')
            textbox.dispatch_event('compositionend',{'data':'未'})
            expect(skip).to_be_enabled()
            skip.click()
            expect(outcome).to_have_text('Đã bỏ qua. Không tính là câu sai.')
            expect(textbox).to_have_value('')
            expect(textbox).to_be_disabled()
            expect(reference).to_have_count(0)
            reveal.click()
            expect(reference.locator('span[lang="zh-Hans"]')).to_have_text(expected_hanzi)
            expect(outcome).to_be_focused()
            expect(textbox).to_have_value('')
            advance.click()
            expect(reference).to_have_count(0)
            expect(draft).to_contain_text(f'Đã chọn 0/{len(words)}')
            skip.click()
            expect(outcome).to_have_text('Đã bỏ qua. Không tính là câu sai.')
            expect(reference).to_have_count(0)
            reveal.click()
            expect(reference.locator('span[lang="zh-Hans"]')).to_have_text(''.join(words))
            expect(reference).to_contain_text(sentence['explanation'])
            expect(outcome).to_be_focused()
            advance.click()
            expect(result).to_have_text('Hoàn thành lượt luyện: 1/1 câu đã trả lời đúng · Bỏ qua 3/4 câu')
            expect(result).to_be_focused()
            assert export_state()==order_before==saved, 'Skip changed persisted projection'
            retry.click()
            for i in range(4):
                expect(reference).to_have_count(0)
                expect(reveal).to_have_count(0)
                if i==1:
                    pinyin_prompt=formative.get_by_test_id('formative-prompt').inner_text()
                    expected_pinyin=next(w['pinyin'] for w in SECOND['words'] if w['hanzi']==pinyin_prompt)
                    expect(clear_pinyin).to_be_disabled()
                    formative.get_by_role('radio').first.check()
                    expect(clear_pinyin).to_be_enabled()
                    clear_pinyin.click()
                    expect(clear_pinyin).to_be_disabled()
                    expect(check).to_be_disabled()
                skip.click()
                expect(clear_pinyin).to_have_count(0)
                expect(outcome).to_have_text('Đã bỏ qua. Không tính là câu sai.')
                expect(reference).to_have_count(0)
                if i==1:
                    reveal.click()
                    expect(reference.locator('span[lang="zh-Latn-pinyin"]')).to_have_text(expected_pinyin)
                    expect(outcome).to_be_focused()
                advance.click()
            expect(result).to_have_text('Hoàn thành lượt luyện: Không trả lời câu nào · Bỏ qua 4/4 câu')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Skip summary mobile overflow'
            assert export_state()==order_before==saved, 'All skipped round changed progress'
            print('PASS',engine,'formative skip/reference reveal, no grading, IME, hidden/revealed tab resume, mixed/all-skipped summary, focus and backup parity',flush=True)
            formative.get_by_role('button',name='Kết thúc luyện tập',exact=True).click()
            expect(start).to_be_focused()
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(formative).to_have_count(0)
            expect(page.get_by_test_id('study-summary')).to_have_text(order_summary)
            assert export_state()==order_before==saved, 'Formative ordering changed progress'
            print('PASS',engine,'formative ordering correct/wrong, unique tokens, undo/clear, keyboard/focus, 320px and backup parity',flush=True)
            page.get_by_role('button',name='Học bài',exact=True).click()
            formative_route_boundary_contract(page,base,SECOND,export_state,saved,begin_typing)
            start.click()
            formative.get_by_role('combobox').first.select_option(value='0')
            page.get_by_role('button',name=FIRST['title']+' · Hoàn thành',exact=True).click()
            expect(start).to_be_visible()
            page.get_by_role('button',name=SECOND['title'],exact=True).click()
            expect(start).to_be_visible()
            assert export_state()==saved, 'Changing lessons preserved or persisted the wrong draft'
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(formative).to_have_count(0)
            page.set_viewport_size({'width':375,'height':812})
            print('PASS',engine,'review focus on empty/start/reveal/rating/advance/completion, local speech only after reveal, current catalog word, keyboard, normal/slow, cancellation, backup parity, remote refusal and 320px reflow; actual audio NOT RUN',flush=True)
            page.get_by_role('link',name='Về Hôm nay (giữ phiên trong bộ nhớ)').click()
            page.get_by_role('link',name='Tiếp tục phiên học',exact=True).click()
            expect(page.get_by_test_id('study-summary')).to_contain_text('6 lượt ôn FSRS')
            page.once('dialog',lambda d:d.accept())
            page.get_by_role('button',name='Kết thúc phiên học').click()
            expect(page.get_by_role('button',name='Bắt đầu phiên trống')).to_be_visible()
            page.get_by_role('link',name='Chọn bản sao lưu').click()
            page.get_by_label('Chọn tệp JSON').set_input_files({'name':'synthetic-v3.json','mimeType':'application/json','buffer':json.dumps(saved).encode()})
            expect(page.get_by_text('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.',exact=True)).to_be_visible()
            page.get_by_role('link',name='Mở phiên học thử',exact=True).click()
            page.get_by_role('button',name='Học thử từ bản sao').click()
            page.get_by_role('button',name='Cài đặt',exact=True).click()
            page.get_by_label('Phút mỗi buổi').select_option('30')
            changed=export_state()
            assert changed['state']['minutes']==30 and changed['state']['reviewLog']==state['reviewLog']
            page.get_by_role('navigation').get_by_role('link',name='Hôm nay',exact=True).click()
            expect(page.get_by_text('Đã gặp 6 mẫu từ · 1 bài hoàn thành · 15 phút/buổi.',exact=True)).to_be_visible()
            page.get_by_role('link',name='Tiếp tục phiên học',exact=True).click()
            page.once('dialog',lambda d:d.accept())
            page.get_by_role('button',name='Kết thúc phiên học').click()
            # Exercise older pages in a separately restored synthetic copy.
            paged=json.loads(json.dumps(saved))
            size=len(FIRST['questions'])
            paged['state']['attempts'].extend(
                {'lessonId':FIRST['id'],'time':0,'score':score,'total':size}
                for score in (1,2,3,4,5))
            paged['state']['attempts'].append(
                {'lessonId':SECOND['id'],'time':0,'score':len(SECOND['questions']),'total':len(SECOND['questions'])})
            page.get_by_role('link',name='Chọn bản sao lưu').click()
            page.get_by_label('Chọn tệp JSON').set_input_files({'name':'synthetic-history-pages.json','mimeType':'application/json','buffer':json.dumps(paged).encode()})
            expect(page.get_by_text('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.',exact=True)).to_be_visible()
            page.get_by_role('link',name='Mở phiên học thử',exact=True).click()
            page.get_by_role('button',name='Học thử từ bản sao').click()
            page.get_by_role('button',name='Học bài',exact=True).click()
            region=page.get_by_role('region',name='Lịch sử kiểm tra đã ghi',exact=True)
            history_status=region.get_by_test_id('assessment-history-page')
            newer=region.get_by_role('button',name='Xem bản ghi mới hơn',exact=True)
            older=region.get_by_role('button',name='Xem bản ghi cũ hơn',exact=True)
            items=region.get_by_test_id('assessment-history-recent').locator('li')
            legacy_suffix=' · Bản ghi không có chi tiết lỗi sai'
            def history_page(number,labels,count=7,latest=5):
                expect(history_status).to_have_text(f'Trang {number}/3')
                expect(history_status).to_have_attribute('role','status')
                expect(region.get_by_test_id('assessment-history-summary')).to_have_text(
                    f'Đã ghi {count} lần kiểm tra · Kết quả ghi gần nhất: {latest}/{size} câu.')
                expect(items).to_have_text(labels)
            page.set_viewport_size({'width':320,'height':812})
            original=export_state()
            assert original['state']==paged['state']
            revision_before=page.locator('p').filter(has_text='Revision phiên ').inner_text()
            route_before=page.url
            page.get_by_role('button',name='Lỗi sai',exact=True).click()
            coverage=notebook.get_by_test_id('notebook-coverage-row')
            expect(coverage).to_have_count(2)
            expect(coverage.nth(0)).to_have_attribute('data-lesson-id',FIRST['id'])
            expect(coverage.nth(0).locator('p')).to_have_text('Lần 2/7: đã ghi 0 câu sai. Có 5 bản ghi mới hơn không có chi tiết lỗi sai.')
            expect(coverage.nth(1)).to_have_attribute('data-lesson-id',SECOND['id'])
            expect(coverage.nth(1).locator('p')).to_have_text('Có 1 bản ghi nhưng chưa có chi tiết lỗi sai.')
            expect(notebook.locator('article[data-question-id]')).to_have_count(0)
            expect(scope.locator('option')).to_have_text(['Tất cả bài',FIRST['title'],SECOND['title']])
            scope.select_option(FIRST['id'])
            expect(scope_status).to_contain_text('Đang hiển thị 0/0 câu lỗi sai.')
            expect(scope_status).to_contain_text('Lần 2/7: đã ghi 0 câu sai.')
            scope.select_option(SECOND['id'])
            expect(scope_status).to_contain_text('Có 1 bản ghi nhưng chưa có chi tiết lỗi sai.')
            expect(scope_status).not_to_contain_text('đã ghi 0 câu sai')
            expect(notebook.get_by_role('button',name='Ôn từng câu',exact=True)).to_have_count(0)
            expect(notebook.get_by_test_id('notebook-focus-position')).to_have_count(0)
            expect(notebook.locator('article[data-question-id]')).to_have_count(0)
            expect(coverage).to_have_count(2)
            scope.select_option('')
            expect(scope_status).not_to_contain_text('chưa có chi tiết')
            assert export_state()==original and page.url==route_before
            expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(revision_before)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Notebook coverage mobile overflow'
            page.get_by_role('button',name='Học bài',exact=True).click()
            print('PASS',engine,'notebook scope: all/lesson selection, hidden answers, legacy unknown, recorded zero, later missing detail and backup parity',flush=True)
            recent=[f'Lần {n}: {score}/{size} câu'+legacy_suffix for n,score in ((7,5),(6,4),(5,3))]
            middle=[f'Lần {n}: {score}/{size} câu'+legacy_suffix for n,score in ((4,2),(3,1))]+[f'Lần 2: {size}/{size} câu · Đã ghi 0 câu sai']
            oldest=[f'Lần 1: 0/{size} câu · Đã ghi {size} câu sai']
            history_page(1,recent)
            expect(newer).to_be_disabled()
            expect(older).to_be_enabled()
            older.press('Enter')
            history_page(2,middle)
            expect(newer).to_be_enabled()
            expect(older).to_be_enabled()
            expect(older).to_be_focused()
            older.press('Enter')
            history_page(3,oldest)
            expect(older).to_be_disabled()
            expect(newer).to_be_enabled()
            expect(history_status).to_have_attribute('tabindex','-1')
            expect(history_status).to_be_focused()
            page.keyboard.press('Enter')
            history_page(3,oldest)
            expect(history_status).to_be_focused()
            page.keyboard.press('Tab')
            expect(newer).to_be_focused()
            assert newer.bounding_box()['height']>=44
            assert page.url==route_before and export_state()==original
            expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(revision_before)
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            page.get_by_role('button',name='Học bài',exact=True).click()
            history_page(3,oldest)
            newer.press('Enter')
            history_page(2,middle)
            expect(newer).to_be_focused()
            newer.press('Enter')
            history_page(1,recent)
            expect(newer).to_be_disabled()
            expect(history_status).to_be_focused()
            page.keyboard.press('Enter')
            history_page(1,recent)
            page.keyboard.press('Tab')
            expect(older).to_be_focused()
            assert older.bounding_box()['height']>=44
            assert page.url==route_before and export_state()==original
            expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(revision_before)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'History paging focus mobile overflow'
            print('PASS',engine,'history boundary focus, stable middle controls, keyboard and backup parity',flush=True)
            page.get_by_role('button',name=SECOND['title'],exact=True).click()
            expect(region.get_by_test_id('assessment-history-summary')).to_have_text(
                f"Đã ghi 1 lần kiểm tra · Kết quả ghi gần nhất: {len(SECOND['questions'])}/{len(SECOND['questions'])} câu.")
            expect(history_status).to_have_count(0)
            expect(older).to_have_count(0)
            page.get_by_role('button',name=FIRST['title']+' · Hoàn thành',exact=True).click()
            history_page(1,recent)
            older.click()
            older.click()
            history_page(3,oldest)
            assert export_state()==original
            # A new actual submission resets to the newest page, exactly one new attempt.
            answer(True)
            history_page(1,[f'Lần 8: {size}/{size} câu · Đã ghi 0 câu sai']+recent[:2],8,size)
            after_page_grade=export_state()
            assert after_page_grade['state']['attempts'][:-1]==original['state']['attempts']
            assert len(after_page_grade['state']['attempts'])==len(original['state']['attempts'])+1
            assert after_page_grade['state']['attempts'][-1]['score']==size
            assert after_page_grade['state']['cards']==original['state']['cards']
            assert after_page_grade['state']['reviewLog']==original['state']['reviewLog']
            assert after_page_grade['state']['completed']==original['state']['completed']
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'History paging mobile overflow'
            # Navigate from a displayed result only; the original sequential unlock guard remains authoritative.
            expect(next_lesson_button).to_be_enabled()
            assert next_lesson_button.bounding_box()['height']>=44
            next_revision=page.locator('p').filter(has_text='Revision phiên ').inner_text()
            next_lesson_button.press('Enter')
            expect(page.get_by_test_id('study-lesson').get_by_role('heading',name=SECOND['title'],exact=True)).to_be_focused()
            expect(next_lesson_button).to_have_count(0)
            expect(progress).to_contain_text('Đã trả lời 0/')
            expect(page.locator('input[type=radio]:checked')).to_have_count(0)
            expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(next_revision)
            assert page.url==route_before
            page.get_by_role('button',name=FIRST['title']+' · Hoàn thành',exact=True).press('Enter')
            expect(page.get_by_test_id('study-lesson').get_by_role('heading',name=FIRST['title'],exact=True)).to_be_focused()
            expect(next_lesson_button).to_have_count(0)
            history_page(1,[f'Lần 8: {size}/{size} câu · Đã ghi 0 câu sai']+recent[:2],8,size)
            expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(next_revision)
            assert page.url==route_before and export_state()==after_page_grade
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Next lesson mobile overflow'
            print('PASS',engine,'next lesson after recorded completion, keyboard focus, draft boundary, revision and backup parity',flush=True)
            # A genuine failed retake cannot revoke earlier completion or obscure this attempt's grade.
            answer(False)
            status=page.get_by_test_id('study-assessment-result')
            expect(status).to_have_text(f'Kết quả phiên: 0/{size} · Lần này chưa đạt ngưỡng kiểm tra. Trạng thái bài đã ghi: Đã hoàn thành bài.')
            expect(status).to_be_focused()
            expect(status).to_have_attribute('role','status')
            expect(status).to_have_attribute('aria-atomic','true')
            expect(next_lesson_button).to_be_enabled()
            after_failed_retake=export_state()
            assert after_failed_retake['state']['attempts'][:-1]==after_page_grade['state']['attempts']
            assert len(after_failed_retake['state']['attempts'])==len(after_page_grade['state']['attempts'])+1
            assert after_failed_retake['state']['attempts'][-1]['score']==0
            assert set(after_failed_retake['state']['attempts'][-1]['mistakes'])=={q['id'] for q in FIRST['questions']}
            assert {k:v for k,v in after_failed_retake['state'].items() if k!='attempts'}=={k:v for k,v in after_page_grade['state'].items() if k!='attempts'}
            expect(page.get_by_role('button',name=FIRST['title']+' · Hoàn thành',exact=True)).to_be_enabled()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Assessment result mobile overflow'
            print('PASS',engine,'failed retake grade distinct from recorded completion; unlock and prior state preserved',flush=True)
            page.once('dialog',lambda d:d.accept())
            page.get_by_role('button',name='Kết thúc phiên học').click()
            print('PASS',engine,'paged assessment history, legacy detail, tab and lesson boundaries, newest after submission, backup parity',flush=True)
            # Isolated copy of the earlier synthetic six-card state. Pin the
            # clock to the last recorded due date so all six cards are due.
            page.get_by_role('link',name='Chọn bản sao lưu').click()
            page.get_by_label('Chọn tệp JSON').set_input_files({'name':'synthetic-partial-round.json','mimeType':'application/json','buffer':json.dumps(saved).encode()})
            expect(page.get_by_text('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.',exact=True)).to_be_visible()
            page.get_by_role('link',name='Mở phiên học thử',exact=True).click()
            page.get_by_role('button',name='Học thử từ bản sao').click()
            before_partial=export_state()
            assert before_partial['state']==saved['state']
            original_cards=before_partial['state']['cards']
            assert len(original_cards)==6
            pinned=max(c['due'] for c in original_cards.values())
            page.evaluate("""(at)=>{
                window.__pvtPartialRoundClock=Date.now;
                Date.now=()=>at;
            }""",pinned)
            try:
                page.get_by_role('button',name='Ôn FSRS',exact=True).click()
                expect(due_estimate).to_have_text('Có 6 thẻ đến hạn; dự kiến 6 thẻ trong lượt mới.')
                page.get_by_role('button',name='Ôn đến hạn',exact=True).click()
                expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/6 thẻ.')
                expect(unfinished).to_have_count(0)
                show.click()
                expect(answer_group).to_be_focused()
                card.get_by_role('group',name='Đánh giá mức nhớ').get_by_role('button',name='Tốt',exact=False).click()
                expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 1/6 thẻ.')
                expect(show).to_be_focused()
                after_partial=export_state()
                after_state=after_partial['state']
                prior_state=before_partial['state']
                event=after_state['reviewLog'][-1]
                rated_id=event['wordId']
                assert event['rating']==3 and event['nextDue']>pinned
                assert after_state['reviewLog'][:-1]==prior_state['reviewLog']
                assert set(after_state['cards'])==set(original_cards)
                assert after_state['cards'][rated_id]['due']==event['nextDue']
                assert {k for k in original_cards if original_cards[k]!=after_state['cards'][k]}=={rated_id}
                assert {k:v for k,v in after_state.items() if k not in ('cards','reviewLog')}=={k:v for k,v in prior_state.items() if k not in ('cards','reviewLog')}
                # Revealing the second card does not record it. The captured
                # round still has five unfinished cards after an explicit stop.
                show.click()
                expect(answer_group).to_be_focused()
                expect(rating_summary).to_have_count(0)
                expect(unfinished).to_have_count(0)
                stop_revision=page.locator('p').filter(has_text='Revision phiên ').inner_text()
                stop_review.press('Enter')
                expect(card.get_by_text('Đã kết thúc lượt ôn.',exact=True)).to_be_focused()
                expect(unfinished).to_have_text(unfinished_text(5))
                expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 1/6 thẻ.')
                expect(rating_summary.get_by_role('listitem')).to_have_text(['Quên: 0 lượt','Khó: 0 lượt','Tốt: 1 lượt','Dễ: 0 lượt'])
                recorded=page.evaluate("(at)=>new Date(at).toLocaleString('vi-VN')",event['nextDue'])
                expect(rating_summary.get_by_test_id('review-rating-earliest')).to_have_text(f'Mốc ôn sớm nhất được ghi khi đánh giá trong lượt này: {recorded}.')
                expect(due_estimate).to_have_text('Có 5 thẻ đến hạn; dự kiến 5 thẻ trong lượt mới.')
                expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(stop_revision)
                assert export_state()==after_partial, 'Stopping after one rating changed the committed state'
                # The old summary must not leak into a new round; the new
                # queue is rebuilt from the committed snapshot at the same clock.
                page.get_by_role('button',name='Ôn đến hạn',exact=True).click()
                expect(card.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/5 thẻ.')
                expect(rating_summary).to_have_count(0)
                expect(unfinished).to_have_count(0)
                expect(answer_group).to_have_count(0)
                assert export_state()==after_partial, 'Starting another round changed learner state'
                stop_review.click()
                expect(unfinished).to_have_text(unfinished_text(5))
                expect(rating_summary).to_have_count(0)
                assert export_state()==after_partial
                expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(stop_revision)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Partial review round mobile overflow'
            finally:
                page.evaluate("""()=>{
                    Date.now=window.__pvtPartialRoundClock;
                    delete window.__pvtPartialRoundClock;
                }""")
            page.once('dialog',lambda d:d.accept())
            page.get_by_role('button',name='Kết thúc phiên học').click()
            print('PASS',engine,'review partial rated stop, committed single-card delta, unfinished count, fresh due queue, focus and JSON parity',flush=True)
            assert not errors,errors
            assert all(u.startswith(base) or u.startswith('blob:'+base.split('/architecture-preview/')[0]) for u in requests),requests
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Mobile overflow'
            print('PASS',engine,'planner, enrollment, unlock, assessment, mistake recall with explicit reveal and backup parity, four FSRS ratings, free review, export/import, copy isolation and storage forbidden',flush=True)
            context.close();browser.close()
finally:
    server.shutdown();server.server_close()
