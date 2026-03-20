import { Api } from './api.js';
import { Storage } from '../utils/storage.js';

export const WorkspaceService = {
    getWorkspaces: async () => {
        const response = await Api.request('/api/workspaces');
        if (response?.status === 0) return response.data ?? [];
        throw new Error(response?.mensaje || 'Error al obtener workspaces');
    },

    selectWorkspace: async (id) => {
        const response = await Api.request(`/api/workspaces/${id}/seleccionar`, {
            method: 'POST'
        });
        if (response?.status === 0) {
            Storage.setWorkspaceId(id);
            return response.data;
        }
        throw new Error(response?.mensaje || 'Error al seleccionar workspace');
    }
};
