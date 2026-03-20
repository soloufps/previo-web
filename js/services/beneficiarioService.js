import { Api } from './api.js';

export const BeneficiarioService = {
    getAll: async () => {
        const response = await Api.request('/api/beneficiarios');
        if (response?.status === 0) return response.data ?? [];
        throw new Error(response?.mensaje || 'Error al obtener beneficiarios');
    },

    create: async (nombre) => {
        const response = await Api.request('/api/beneficiarios', {
            method: 'POST',
            body: JSON.stringify({ nombre })
        });
        if (response?.status === 0) return response.data;
        throw new Error(response?.mensaje || 'Error al crear beneficiario');
    },

    remove: async (id) => {
        return await Api.request(`/api/beneficiarios/${id}`, { method: 'DELETE' });
    }
};
