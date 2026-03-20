import { WorkspaceService } from '../services/workspaceService.js';
import { AuthService } from '../services/authService.js';
import { Router } from '../app/router.js';
import { Alerts } from '../components/alerts.js';
import { Loader } from '../components/loader.js';

export const WorkspaceController = {
    init: async () => {
        if (!AuthService.isAuthenticated()) return Router.navigate('login.html');
        await WorkspaceController.renderList();
    },

    renderList: async () => {
        const container = document.getElementById('workspace-list');
        const user = AuthService.getCurrentUser();
        const nameEl = document.getElementById('user-name');
        if (nameEl && user) nameEl.textContent = user.nombre;

        try {
            Loader.show();
            const workspaces = await WorkspaceService.getWorkspaces();
            container.innerHTML = '';

            if (!workspaces.length) {
                container.innerHTML = '<p class="empty-state">No tienes workspaces disponibles.</p>';
                return;
            }

            workspaces.forEach(ws => {
                const card = document.createElement('div');
                card.className = 'card workspace-card';
                card.innerHTML = `
                    <div class="workspace-icon">🏢</div>
                    <h3>${ws.nombre}</h3>
                    <p class="text-muted">ID: ${ws.id}</p>
                    <button class="btn-primary" data-id="${ws.id}">Seleccionar</button>
                `;
                card.querySelector('button').addEventListener('click', () => WorkspaceController.handleSelect(ws.id));
                container.appendChild(card);
            });
        } catch (err) {
            Alerts.show(err.message, 'error');
        } finally {
            Loader.hide();
        }
    },

    handleSelect: async (id) => {
        try {
            Loader.show();
            await WorkspaceService.selectWorkspace(id);
            Alerts.show('Workspace seleccionado.', 'success');
            setTimeout(() => Router.navigate('dashboard.html'), 800);
        } catch (err) {
            Alerts.show(err.message, 'error');
        } finally {
            Loader.hide();
        }
    }
};
