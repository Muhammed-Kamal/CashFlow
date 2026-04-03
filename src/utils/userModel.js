import { getDefaultBranchId, normalizeBranchId } from './branches.js';

export const normalizeStoredUser = (user) => {
    if (!user) {
        return null;
    }

    const normalizedBranchId = normalizeBranchId(user.branchId || user.branch) || getDefaultBranchId();

    return {
        ...user,
        username: user.username || user.phone || '',
        branchId: normalizedBranchId,
    };
};

export const normalizeStoredUsers = (users = []) => {
    return users
        .map((user) => normalizeStoredUser(user))
        .filter(Boolean);
};
