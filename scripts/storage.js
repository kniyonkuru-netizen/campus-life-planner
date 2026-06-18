// scripts/storage.js
import { getState, setTransactions, setSettings, setCapTarget } from './state.js';

const STORAGE_KEY = 'finance_tracker_data';
const SETTINGS_KEY = 'finance_tracker_settings';

export function saveState() {
    try {
        const state = getState();
        const data = {
            transactions: state.transactions,
            capTarget: state.capTarget
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
    } catch (error) {
        console.error('Error saving state:', error);
        throw new Error('Failed to save data to localStorage');
    }
}

export function loadState() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        const settings = localStorage.getItem(SETTINGS_KEY);
        
        if (data) {
            const parsed = JSON.parse(data);
            setTransactions(parsed.transactions || []);
            if (parsed.capTarget) {
                setCapTarget(parsed.capTarget);
            }
        }
        
        if (settings) {
            const parsedSettings = JSON.parse(settings);
            // Merge with defaults
            const defaultSettings = { baseCurrency: 'USD', otherCurrencies: { EUR: 0.85, GBP: 0.73 } };
            setSettings({ ...defaultSettings, ...parsedSettings });
        }
    } catch (error) {
        console.error('Error loading state:', error);
        throw new Error('Failed to load data from localStorage');
    }
}

export function clearStorage() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SETTINGS_KEY);
}

export function exportJSON() {
    const state = getState();
    return JSON.stringify({
        transactions: state.transactions,
        capTarget: state.capTarget,
        settings: state.settings,
        exportedAt: new Date().toISOString(),
        version: '1.0'
    }, null, 2);
}

export function importJSON(jsonString) {
    try {
        const data = JSON.parse(jsonString);
        
        // Validate structure
        if (!data.transactions || !Array.isArray(data.transactions)) {
            throw new Error('Invalid data: transactions must be an array');
        }
        
        // Validate each transaction
        data.transactions.forEach((t, index) => {
            if (!t.id || !t.description || typeof t.amount !== 'number' || !t.category || !t.date) {
                throw new Error(`Invalid transaction at index ${index}: missing required fields`);
            }
        });
        
        // Apply the data
        setTransactions(data.transactions);
        if (data.capTarget) {
            setCapTarget(data.capTarget);
        }
        if (data.settings) {
            setSettings(data.settings);
        }
        
        saveState();
        return { success: true, count: data.transactions.length };
    } catch (error) {
        console.error('Import error:', error);
        return { success: false, error: error.message };
    }
}