import test from 'node:test';
import assert from 'node:assert/strict';

import { normalizeStoredUser, normalizeStoredUsers } from '../src/utils/userModel.js';

test('normalizeStoredUser migrates legacy username and branch fields', () => {
    const user = normalizeStoredUser({
        id: 'u1',
        phone: 'cashier-a',
        branch: 'becho',
    });

    assert.equal(user.username, 'cashier-a');
    assert.equal(user.branchId, '1');
});

test('normalizeStoredUsers keeps collection shape intact', () => {
    const users = normalizeStoredUsers([
        { id: 'u1', username: 'admin', branchId: 2 },
        null,
    ]);

    assert.equal(users.length, 1);
    assert.equal(users[0].branchId, '2');
});
