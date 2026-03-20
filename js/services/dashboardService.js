import { Api } from './api.js';

const now = new Date();

export const DashboardService = {
    getSummary: async (anio = now.getFullYear(), mes = now.getMonth() + 1) => {
        const response = await Api.request(`/api/dashboard/resumen-mensual?anio=${anio}&mes=${mes}`);
        if (response?.status === 0) return response.data;
        throw new Error(response?.mensaje || 'Error al obtener resumen');
    },

    getFlujoCaja: async () => {
        const response = await Api.request('/api/dashboard/flujo-caja');
        if (response?.status === 0) return response.data ?? [];
        throw new Error(response?.mensaje || 'Error al obtener flujo de caja');
    },

    getGastosPorCategoria: async () => {
        const response = await Api.request('/api/reportes/gastos-por-categoria');
        if (response?.status === 0) return response.data ?? [];
        throw new Error(response?.mensaje || 'Error al obtener gastos por categoría');
    }
};
