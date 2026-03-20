import { Api } from './api.js';
import { Storage } from '../utils/storage.js';

export const AuthService = {
    login: async (email, password) => {
        const response = await Api.request('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
        if (response?.status === 0 && response?.data) {
            Storage.setToken(response.data.token);
            Storage.setUser({ nombre: response.data.nombre, email: response.data.email, workspaces: response.data.workspaces });
            return response.data;
        }
        throw new Error(response?.mensaje || 'Credenciales incorrectas');
    },

    registro: async (nombre, email, password) => {
        const body = { nombre, email, password };
        console.log('Sending Registration Body:', JSON.stringify(body, null, 2));
        const response = await Api.request('/api/auth/registro', {
            method: 'POST',
            body: JSON.stringify(body)
        });
        if (response?.status === 0 && response?.data) {
            Storage.setToken(response.data.token);
            Storage.setUser({ nombre: response.data.nombre, email: response.data.email, workspaces: response.data.workspaces });
            return response.data;
        }
        throw new Error(response?.mensaje || 'Error al registrar');
    },

    logout: () => Storage.clearSession(),
    getCurrentUser: () => Storage.getUser(),
    isAuthenticated: () => !!Storage.getToken()
};
