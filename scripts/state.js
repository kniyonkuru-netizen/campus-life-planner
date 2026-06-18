// scripts/state.js
let state = {
    transactions: [],
    settings: {
        baseCurrency: 'USD',
        otherCurrencies: {
            EUR: 0.85,
            GBP: 0.73
        }
    },
    capTarget: 500,
    currentPage: 'dashboard',
    sortBy: 'date-desc',
    searchPattern: null,
    editingId: null
};

// Getter functions
export function getState() {
    return state;
}

export function getTransactions() {
    return state.transactions;
}

export function getSettings() {
    return state.settings;
}

export function getCapTarget() {
    return state.capTarget;
}

export function getCurrentPage() {
    return state.currentPage;
}

export function getSortBy() {
    return state.sortBy;
}

export function getSearchPattern() {
    return state.searchPattern;
}

export function getEditingId() {
    return state.editingId;
}

// Setter functions
export function setTransactions(transactions) {
    state.transactions = transactions;
}

export function setSettings(settings) {
    state.settings = settings;
}

export function setCapTarget(target) {
    state.capTarget = target;
}

export function setCurrentPage(page) {
    state.currentPage = page;
}

export function setSortBy(sort) {
    state.sortBy = sort;
}

export function setSearchPattern(pattern) {
    state.searchPattern = pattern;
}

export function setEditingId(id) {
    state.editingId = id;
}

// Add/update/delete transactions
export function addTransaction(transaction) {
    state.transactions.push(transaction);
}

export function updateTransaction(id, updated) {
    const index = state.transactions.findIndex(t => t.id === id);
    if (index !== -1) {
        state.transactions[index] = { ...state.transactions[index], ...updated, updatedAt: new Date().toISOString() };
        return true;
    }
    return false;
}

export function deleteTransaction(id) {
    state.transactions = state.transactions.filter(t => t.id !== id);
}

// Generate unique ID
export function generateId() {
    const count = state.transactions.length + 1;
    return `txn_${String(count).padStart(4, '0')}`;
}