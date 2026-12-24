import { test } from 'node:test';
import assert from 'node:assert/strict';
import { monthlyOverview } from '../../portal/modules/monthlyOverview.js';

test('monthly movements use accounting dates, cents and gross amounts including transfers', () => {
    const data = monthlyOverview([
        { date: '2026-04-04', amount: '-1.10', category: 8 },
        { date: '2026-04-02', amount: '2.30' },
        { date: '2026-04-04', amount: '-0.20', category: null }
    ], [{ id: '8', name: 'Transfers' }]);
    assert.deepEqual([data.credit, data.debit, data.net], [2.3, 1.3, 1]);
    assert.equal(data.slices[0].name, 'Transfers');
    assert.equal(data.slices[1].id, 0);
    assert.ok(data.points.startsWith('0,94 200,6 400,'));
});

test('the first four debit categories and the remainder reconcile', () => {
    const data = monthlyOverview([1, 2, 3, 4, 5, 6].map(category => ({
        category, amount: -category, date: '2026-04-12'
    })), []);
    assert.deepEqual(data.slices.map(s => s.value), [600, 500, 400, 300, 300]);
    assert.equal(data.debit, 21);
    assert.equal(monthlyOverview([], []).ring, 'none');
});
