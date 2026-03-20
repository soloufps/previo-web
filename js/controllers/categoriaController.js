import { CategoriaService } from '../services/categoriaService.js';
import { AuthService } from '../services/authService.js';
import { Router } from '../app/router.js';
import { Alerts } from '../components/alerts.js';
import { Loader } from '../components/loader.js';

export const CategoriaController = {
    init: async () => {
        if (!AuthService.isAuthenticated()) return Router.navigate('login.html');
        const form = document.getElementById('categoria-form');
        if (form) form.addEventListener('submit', CategoriaController.handleCreate);
        await CategoriaController.loadList();
    },

    loadList: async () => {
        const list = document.getElementById('categoria-list');
        try {
            Loader.show();
            const cats = await CategoriaService.getAll();
            list.innerHTML = '';
            if (!cats.length) {
                list.innerHTML = '<tr><td colspan="3" class="empty-state">No hay categorías.</td></tr>';
                return;
            }
            cats.forEach(c => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${c.nombre}</td>
                    <td><span class="badge badge-${c.tipo === 'INGRESO' ? 'success' : 'danger'}">${c.tipo}</span></td>
                    <td><button class="btn-danger-sm" data-id="${c.id}">Eliminar</button></td>
                `;
                tr.querySelector('button').addEventListener('click', () => CategoriaController.handleDelete(c.id));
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
        const nombre = document.getElementById('cat-nombre').value.trim();
        const tipo = document.getElementById('cat-tipo').value;

        if (!nombre || !tipo) return Alerts.show('Completa todos los campos.', 'error');
        if (!['INGRESO', 'GASTO'].includes(tipo)) return Alerts.show('Tipo debe ser INGRESO o GASTO.', 'error');

        try {
            Loader.show();
            await CategoriaService.create(nombre, tipo);
            Alerts.show('Categoría creada.', 'success');
            event.target.reset();
            await CategoriaController.loadList();
        } catch (err) {
            Alerts.show(err.message, 'error');
        } finally {
            Loader.hide();
        }
    },

    handleDelete: async (id) => {
        if (!confirm('¿Eliminar esta categoría?')) return;
        try {
            Loader.show();
            await CategoriaService.remove(id);
            Alerts.show('Categoría eliminada.', 'success');
            await CategoriaController.loadList();
        } catch (err) {
            Alerts.show(err.message, 'error');
        } finally {
            Loader.hide();
        }
    }
};
