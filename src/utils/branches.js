const DEFAULT_BRANCHES = [
    {
        id: 1,
        buildingNumber: '9',
        streetName: 'ش عبد الرحمن بن عوف',
        area: 'زهراء المعادى',
        landmark: 'المرحلة الاولى',
        phone: '01019848750',
        phone2: '',
    },
    {
        id: 2,
        buildingNumber: '20',
        streetName: 'شارع فاطمة رشدى',
        area: 'الهرم',
        landmark: '',
        phone: '',
        phone2: '',
    },
];

const LEGACY_BRANCH_IDS = {
    becho: '1',
    haram: '2',
    بيتشو: '1',
    الهرم: '2',
};

export const getDefaultBranches = () => DEFAULT_BRANCHES.map((branch) => ({ ...branch }));

export const formatBranchAddress = (branch) => {
    if (!branch) return '';

    // If it's old branch data with just .address
    if (branch.address && !branch.buildingNumber && !branch.streetName) {
        return branch.address;
    }

    const segments = [
        branch.buildingNumber && `${branch.buildingNumber}`,
        branch.streetName,
        branch.area,
        branch.landmark
    ].filter(Boolean);

    return segments.join(', ');
};

export const getBranches = () => {
    if (typeof window === 'undefined') {
        return getDefaultBranches();
    }

    try {
        const saved = window.localStorage.getItem('store-branches');
        const branches = saved ? JSON.parse(saved) : getDefaultBranches();

        if (!Array.isArray(branches) || branches.length === 0) {
            return getDefaultBranches();
        }

        return branches.map((branch, index) => ({
            id: branch?.id ?? index + 1,
            buildingNumber: branch?.buildingNumber ?? '',
            streetName: branch?.streetName ?? '',
            area: branch?.area ?? '',
            landmark: branch?.landmark ?? '',
            phone: branch?.phone ?? '',
            phone2: branch?.phone2 ?? '',
            // Keep address for legacy support if needed
            address: branch?.address ?? formatBranchAddress(branch),
            name: branch?.name ?? '',
        }));
    } catch {
        return getDefaultBranches();
    }
};

export const normalizeBranchId = (branchId) => {
    if (branchId === undefined || branchId === null || branchId === '') {
        return null;
    }

    return LEGACY_BRANCH_IDS[branchId] || String(branchId);
};

export const getDefaultBranchId = () => {
    const [firstBranch] = getBranches();
    return firstBranch ? String(firstBranch.id) : null;
};

export const getBranchById = (branchId) => {
    const normalizedBranchId = normalizeBranchId(branchId);

    if (!normalizedBranchId) {
        return null;
    }

    return getBranches().find((branch) => String(branch.id) === normalizedBranchId) || null;
};

export const getBranchLabel = (branch, t, index = 0) => {
    if (!branch) {
        return t('select_branch');
    }

    if (branch.name?.trim()) {
        return branch.name.trim();
    }

    const address = branch.address || formatBranchAddress(branch);
    const normalizedAddress = address.toLowerCase();

    if (branch.id === 1 || String(branch.id) === '1' || normalizedAddress.includes('بيتشو') || normalizedAddress.includes('becho') || normalizedAddress.includes('زهراء')) {
        return t('branch_becho');
    }

    if (branch.id === 2 || String(branch.id) === '2' || normalizedAddress.includes('الهرم') || normalizedAddress.includes('haram')) {
        return t('branch_haram');
    }

    if (address) {
        return address;
    }

    return `${t('branch')} ${index + 1}`;
};

export const getBranchShortLabel = (branch, t, index = 0) => {
    const fullLabel = getBranchLabel(branch, t, index);

    if (fullLabel === t('branch_becho')) {
        return 'بيتشو';
    }

    if (fullLabel === t('branch_haram')) {
        return 'الهرم';
    }

    return fullLabel
        .replace(/^فرع\s+/u, '')
        .replace(/^Branch\s+/u, '');
};
