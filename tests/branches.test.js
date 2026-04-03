import test from 'node:test';
import assert from 'node:assert/strict';

import {
    getBranchLabel,
    normalizeBranchId,
} from '../src/utils/branches.js';

const t = (key) => ({
    branch_becho: 'Becho Branch',
    branch_haram: 'Haram Branch',
    branch: 'Branch',
    select_branch: 'Select Branch',
}[key] || key);

test('normalizeBranchId keeps dynamic ids and maps legacy ids', () => {
    assert.equal(normalizeBranchId('becho'), '1');
    assert.equal(normalizeBranchId('haram'), '2');
    assert.equal(normalizeBranchId(7), '7');
});

test('getBranchLabel uses known labels and falls back safely', () => {
    assert.equal(
        getBranchLabel({ id: 1, address: 'Pitcho Main' }, t, 0),
        'Becho Branch',
    );

    assert.equal(
        getBranchLabel({ id: 3, address: 'Downtown Branch' }, t, 2),
        'Downtown Branch',
    );

    assert.equal(
        getBranchLabel(null, t, 0),
        'Select Branch',
    );
});
