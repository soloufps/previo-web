import { CONFIG } from '../../config/config.js';

export const Storage = {
    set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
    get: (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
    remove: (key) => localStorage.removeItem(key),
    clear: () => localStorage.clear(),

    // Auth helpers
    setToken: (token) => localStorage.setItem(CONFIG.TOKEN_KEY, token),
    getToken: () => localStorage.getItem(CONFIG.TOKEN_KEY),
    setUser: (user) => Storage.set(CONFIG.USER_KEY, user),
    getUser: () => Storage.get(CONFIG.USER_KEY),

    // Workspace helpers
    setWorkspaceId: (id) => localStorage.setItem(CONFIG.WORKSPACE_KEY, id),
    getWorkspaceId: () => localStorage.getItem(CONFIG.WORKSPACE_KEY),

    // Clear session
    clearSession: () => {
        localStorage.removeItem(CONFIG.TOKEN_KEY);
        localStorage.removeItem(CONFIG.USER_KEY);
        localStorage.removeItem(CONFIG.WORKSPACE_KEY);
        localStorage.removeItem(CONFIG.STORAGE_KEY);
    }
};
