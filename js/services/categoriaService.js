import { Api } from './api.js';

export const CategoriaService = {
    getAll: async () => {
        const response = await Api.request('/api/categorias');
        if (response?.status === 0) return response.data ?? [];
        throw new Error(response?.mensaje || 'Error al obtener categorías');
    },

    create: async (nombre, tipo) => {
        const response = await Api.request('/api/categorias', {
            method: 'POST',
            body: JSON.stringify({ nombre, tipo })
        });
        if (response?.status === 0) return response.data;
        throw new Error(response?.mensaje || 'Error al crear categoría');
    },

    remove: async (id) => {
        const response = await Api.request(`/api/categorias/${id}`, { method: 'DELETE' });
        return response;
    }
};
