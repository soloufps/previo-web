import { Api } from './api.js';

export const TransactionService = {
    getAll: async () => {
        const response = await Api.request('/api/transactions');
        if (response?.status === 0) return response.data ?? [];
        throw new Error(response?.mensaje || 'Error al obtener transacciones');
    },

    create: async (data) => {
        // data: { monto, tipo, categoriaId, beneficiarioId, descripcion, fecha }
        const response = await Api.request('/api/transactions', {
            method: 'POST',
            body: JSON.stringify(data)
        });
        if (response?.status === 0) return response.data;
        throw new Error(response?.mensaje || 'Error al registrar transacción');
    },

    remove: async (id) => {
        return await Api.request(`/api/transactions/${id}`, { method: 'DELETE' });
    }
};
