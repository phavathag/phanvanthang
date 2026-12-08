"""Deferred synthetic File reads in the real preview UI; no storage or upload."""
import json
from playwright.sync_api import expect


def backup_preview_cancel_contract(page, field, v2, v3):
    cancel = page.get_by_role('button', name='H\u1ee7y ki\u1ec3m tra t\u1ec7p', exact=True)
    clear = page.get_by_role('button', name='X\u00f3a b\u1ea3n xem', exact=True)
    pending_text = page.get_by_text('\u0110ang ki\u1ec3m tra t\u1ec7p...', exact=True)
    cancelled = page.get_by_text('\u0110\u00e3 h\u1ee7y ki\u1ec3m tra t\u1ec7p. B\u1ea3n xem tr\u01b0\u1edbc (n\u1ebfu c\u00f3) \u0111\u01b0\u1ee3c gi\u1eef nguy\u00ean.', exact=True)
    success = page.get_by_text('B\u1ea3n sao h\u1ee3p l\u1ec7. Ch\u1ec9 xem trong b\u1ed9 nh\u1edb.', exact=True)
    prior = page.get_by_text('\u0110\u00e3 g\u1eb7p 1 m\u1eabu t\u1eeb \u00b7 1 l\u01b0\u1ee3t \u00f4n FSRS.', exact=True)
    replacement = page.get_by_text('\u0110\u00e3 g\u1eb7p 1 m\u1eabu t\u1eeb \u00b7 0 l\u01b0\u1ee3t \u00f4n FSRS.', exact=True)
    alert = page.get_by_role('alert')
    page.evaluate("""() => {
        const proto=File.prototype, native=proto.arrayBuffer;
        const descriptor=Object.getOwnPropertyDescriptor(proto,'arrayBuffer');
        const pending=new Map();
        const qa={pending,async release(name,fail){
            const held=pending.get(name);if(!held)throw Error('No held file');
            pending.delete(name);
            if(fail)held.reject(Error('synthetic late file error'));
            else try{held.resolve(await native.call(held.file))}catch(e){held.reject(e)}
            // Allow the settled promise and its UI update to run, without a timed retry.
            await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
        },restore(){
            if(descriptor)Object.defineProperty(proto,'arrayBuffer',descriptor);
            else delete proto.arrayBuffer;
            for(const held of pending.values())held.reject(Error('synthetic cleanup'));
            pending.clear();
        }};
        window.__pvtBackupCancelQA=qa;
        Object.defineProperty(proto,'arrayBuffer',{configurable:true,writable:true,
            value:function(){
                if(!this.name.startsWith('hold-preview-'))return native.call(this);
                return new Promise((resolve,reject)=>pending.set(this.name,{file:this,resolve,reject}));
            }});
    }""")

    def select(name, payload):
        field.set_input_files({'name':name, 'mimeType':'application/json',
                               'buffer':json.dumps(payload).encode('utf-8')})

    def hold(name, payload):
        select(name,payload)
        page.wait_for_function('name=>window.__pvtBackupCancelQA.pending.has(name)',arg=name)
        expect(pending_text).to_be_visible()
        expect(field).to_be_disabled()
        expect(cancel).to_be_enabled()

    def release(name, fail=False):
        page.evaluate('([name,fail])=>window.__pvtBackupCancelQA.release(name,fail)',[name,fail])

    def cancel_read():
        cancel.focus()
        page.keyboard.press('Enter')
        expect(cancelled).to_be_visible()
        expect(cancel).to_have_count(0)
        expect(pending_text).to_have_count(0)
        expect(field).to_be_enabled()
        expect(field).to_be_focused()
        expect(alert).to_have_count(0)

    try:
        expect(prior).to_be_visible()
        hold('hold-preview-success.json',v2)
        cancel_read()
        release('hold-preview-success.json')
        expect(cancelled).to_be_visible()
        expect(prior).to_be_visible()
        expect(replacement).to_have_count(0)
        expect(alert).to_have_count(0)

        # An unfocused programmatic dismissal must preserve the navigation focus.
        navigation=page.get_by_role('navigation').get_by_role('link',name='Cá nhân',exact=True)
        hold('hold-preview-unfocused.json',v2)
        navigation.focus()
        cancel.evaluate('el=>el.click()')
        expect(cancelled).to_be_visible()
        expect(field).to_be_enabled()
        expect(cancel).to_have_count(0)
        expect(navigation).to_be_focused()
        release('hold-preview-unfocused.json')
        expect(prior).to_be_visible()
        expect(navigation).to_be_focused()

        hold('hold-preview-error.json',v3)
        cancel_read()
        hold('hold-preview-new.json',v2)
        release('hold-preview-error.json',True)
        expect(pending_text).to_be_visible()
        expect(field).to_be_disabled()
        expect(cancel).to_be_enabled()
        expect(prior).to_be_visible()
        expect(alert).to_have_count(0)
        release('hold-preview-new.json')
        expect(success).to_be_visible()
        expect(replacement).to_be_visible()
        expect(prior).to_have_count(0)
        expect(cancel).to_have_count(0)
        expect(field).to_be_enabled()

        # Clear remains a distinct action and cannot be undone by a late result.
        hold('hold-preview-clear.json',v3)
        clear.focus()
        page.keyboard.press('Enter')
        expect(field).to_be_focused()
        release('hold-preview-clear.json')
        expect(field).to_be_focused()
        expect(prior).to_have_count(0)
        expect(replacement).to_have_count(0)
        expect(success).to_have_count(0)
        expect(pending_text).to_have_count(0)
        expect(cancel).to_have_count(0)
        expect(alert).to_have_count(0)
        expect(field).to_be_enabled()
        select('synthetic-v3.json',v3)
        expect(success).to_be_visible()
        expect(prior).to_be_visible()
        expect(alert).to_have_count(0)

        # Dismissal while idle is also scoped to the focused clear button.
        clear.focus()
        page.keyboard.press('Enter')
        expect(clear).to_have_count(0)
        expect(field).to_be_focused()
        expect(prior).to_have_count(0)
        select('synthetic-v3-again.json',v3)
        expect(prior).to_be_visible()
        navigation.focus()
        clear.evaluate('el=>el.click()')
        expect(clear).to_have_count(0)
        expect(prior).to_have_count(0)
        expect(navigation).to_be_focused()
        select('synthetic-v3-final.json',v3)
        expect(prior).to_be_visible()
        expect(alert).to_have_count(0)
    finally:
        page.evaluate('() => {window.__pvtBackupCancelQA.restore();delete window.__pvtBackupCancelQA;}')
    print('PASS backup preview cancel retains prior state, ignores late success/error, clear stays empty and valid recovery; focused dismissal and unrelated focus isolation',flush=True)
