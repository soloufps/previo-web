import { BeneficiarioService } from '../services/beneficiarioService.js';
import { AuthService } from '../services/authService.js';
import { Router } from '../app/router.js';
import { Alerts } from '../components/alerts.js';
import { Loader } from '../components/loader.js';

export const BeneficiarioController = {
    init: async () => {
        if (!AuthService.isAuthenticated()) return Router.navigate('login.html');
        const form = document.getElementById('beneficiario-form');
        if (form) form.addEventListener('submit', BeneficiarioController.handleCreate);
        await BeneficiarioController.loadList();
    },

    loadList: async () => {
        const list = document.getElementById('beneficiario-list');
        try {
            Loader.show();
            const bens = await BeneficiarioService.getAll();
            list.innerHTML = '';
            if (!bens.length) {
                list.innerHTML = '<tr><td colspan="2" class="empty-state">No hay beneficiarios.</td></tr>';
                return;
            }
            bens.forEach(b => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${b.nombre}</td>
                    <td><button class="btn-danger-sm" data-id="${b.id}">Eliminar</button></td>
                `;
                tr.querySelector('button').addEventListener('click', () => BeneficiarioController.handleDelete(b.id));
                list.appendChild(tr);
            });
        } catch (err) {
            Alerts.show(err.message, 'error');
        } finally {
            Loader.hide();
        }
    },

    handleCreate: async (event) => {
        event.preventDefault();
        const nombre = document.getElementById('ben-nombre').value.trim();
        if (!nombre) return Alerts.show('El nombre es obligatorio.', 'error');

        try {
            Loader.show();
            await BeneficiarioService.create(nombre);
            Alerts.show('Beneficiario creado.', 'success');
            event.target.reset();
            await BeneficiarioController.loadList();
        } catch (err) {
            Alerts.show(err.message, 'error');
        } finally {
            Loader.hide();
        }
    },

    handleDelete: async (id) => {
        if (!confirm('¿Eliminar este beneficiario?')) return;
        try {
            Loader.show();
            await BeneficiarioService.remove(id);
            Alerts.show('Beneficiario eliminado.', 'success');
            await BeneficiarioController.loadList();
        } catch (err) {
            Alerts.show(err.message, 'error');
        } finally {
            Loader.hide();
        }
    }
};
