"""Synthetic browser-only reset regression. No runtime hooks or stored seeds."""
from playwright.sync_api import expect

# Golden DOM canonical-value orders for the exact Dev.20.20 algorithm/catalog.
# Each vector is the six questions in order, three radio values per question.
GOLDEN = {
    "foundation-01": [
        [
            0,
            2,
            1,
            0,
            1,
            2,
            1,
            0,
            2,
            0,
            1,
            2,
            0,
            2,
            1,
            2,
            0,
            1
        ],
        [
            2,
            1,
            0,
            2,
            1,
            0,
            2,
            1,
            0,
            1,
            0,
            2,
            1,
            0,
            2,
            2,
            1,
            0
        ]
    ],
    "foundation-06": [
        [
            2,
            1,
            0,
            1,
            0,
            2,
            1,
            0,
            2,
            0,
            2,
            1,
            1,
            0,
            2,
            0,
            1,
            2
        ],
        [
            2,
            1,
            0,
            1,
            2,
            0,
            1,
            2,
            0,
            0,
            1,
            2,
            0,
            2,
            1,
            0,
            1,
            2
        ]
    ]
}

def radio_order(fields):
    return fields.locator('input[type=radio]').evaluate_all(
        '(nodes) => nodes.map(n => Number(n.value))')

def retry_with_known_order(page, fields, reset, lesson_id):
    before = radio_order(fields)
    assert len(before) == 18
    assert all(sorted(before[i:i+3]) == [0,1,2] for i in range(0,18,3))
    first, second = GOLDEN[lesson_id]
    # Choose a golden order different from the actual order, so the selected
    # seed cannot equal the currently committed seed (including seed 0).
    seed = 1 if before == first else 0
    expected = second if seed else first
    assert before != expected
    # Playwright treats a bare function expression as a function to invoke.
    # Preserve the callable inside an object rather than saving its return value.
    assert page.evaluate('typeof Math.random') == 'function', 'Random source already corrupted'
    original = page.evaluate_handle('() => ({ random: Math.random })')
    try:
        page.evaluate('(seed) => { Math.random = () => seed / 4294967296 }', seed)
        reset.focus()
        page.keyboard.press('Enter')
        expect(fields.first.get_by_role('radio').first).to_be_focused()
        assert radio_order(fields) == expected, 'Explicit retry did not apply the expected new seed/order'
    finally:
        try:
            restored = page.evaluate("""(original) => {
                Math.random = original.random;
                return typeof Math.random === 'function' && Math.random === original.random;
            }""", original)
            assert restored, 'Retry QA failed to restore the exact random function'
        finally:
            original.dispose()
    expect(fields.locator('input[type=radio]:checked')).to_have_count(0)
    return expected
