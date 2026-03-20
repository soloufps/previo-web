import { TransactionService } from '../services/transactionService.js';
import { CategoriaService } from '../services/categoriaService.js';
import { BeneficiarioService } from '../services/beneficiarioService.js';
import { AuthService } from '../services/authService.js';
import { Router } from '../app/router.js';
import { Alerts } from '../components/alerts.js';
import { Loader } from '../components/loader.js';
import { Helpers } from '../utils/helpers.js';

export const TransactionController = {
    init: async () => {
        if (!AuthService.isAuthenticated()) return Router.navigate('login.html');
        const form = document.getElementById('transaction-form');
        if (form) form.addEventListener('submit', TransactionController.handleCreate);
        await Promise.all([
            TransactionController.loadDropdowns(),
            TransactionController.loadList()
        ]);
    },

    loadDropdowns: async () => {
        const catSel = document.getElementById('tx-categoria');
        const benSel = document.getElementById('tx-beneficiario');
        try {
            const [cats, bens] = await Promise.all([
                CategoriaService.getAll(),
                BeneficiarioService.getAll()
            ]);
            if (catSel) {
                catSel.innerHTML = '<option value="">-- Categoría --</option>';
                cats.forEach(c => catSel.insertAdjacentHTML('beforeend', `<option value="${c.id}">${c.nombre} (${c.tipo})</option>`));
            }
            if (benSel) {
                benSel.innerHTML = '<option value="">-- Beneficiario --</option>';
                bens.forEach(b => benSel.insertAdjacentHTML('beforeend', `<option value="${b.id}">${b.nombre}</option>`));
            }
        } catch (err) {
            Alerts.show('Error cargando dropdowns: ' + err.message, 'error');
        }
    },

    loadList: async () => {
        const list = document.getElementById('transaction-list');
        try {
            Loader.show();
            const txs = await TransactionService.getAll();
            list.innerHTML = '';
            if (!txs.length) {
                list.innerHTML = '<tr><td colspan="6" class="empty-state">No hay transacciones.</td></tr>';
                return;
            }
            txs.forEach(t => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${Helpers.formatDate(t.fecha)}</td>
                    <td>${t.descripcion || '-'}</td>
                    <td>${t.categoria?.nombre || '-'}</td>
                    <td>${t.beneficiario?.nombre || '-'}</td>
                    <td class="${t.tipo === 'INGRESO' ? 'text-success' : 'text-danger'}">
                        ${t.tipo === 'INGRESO' ? '+' : '-'}${Helpers.formatCurrency(t.monto)}
                    </td>
                    <td><button class="btn-danger-sm" data-id="${t.id}">Eliminar</button></td>
                `;
                tr.querySelector('button').addEventListener('click', () => TransactionController.handleDelete(t.id));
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
        const monto = parseFloat(document.getElementById('tx-monto').value);
        const tipo = document.getElementById('tx-tipo').value;
        const categoriaId = parseInt(document.getElementById('tx-categoria').value);
        const beneficiarioId = document.getElementById('tx-beneficiario').value;
        const descripcion = document.getElementById('tx-descripcion').value.trim();
        const fecha = document.getElementById('tx-fecha').value;

        if (!monto || !tipo || !categoriaId || !fecha) return Alerts.show('Completa los campos obligatorios.', 'error');
        if (monto <= 0) return Alerts.show('El monto debe ser mayor a cero.', 'error');

        const data = { monto, tipo, categoriaId, descripcion, fecha };
        if (beneficiarioId) data.beneficiarioId = parseInt(beneficiarioId);

        try {
            Loader.show();
            await TransactionService.create(data);
            Alerts.show('Transacción registrada.', 'success');
            event.target.reset();
            await TransactionController.loadList();
        } catch (err) {
            Alerts.show(err.message, 'error');
        } finally {
            Loader.hide();
        }
    },

    handleDelete: async (id) => {
        if (!confirm('¿Eliminar esta transacción?')) return;
        try {
            Loader.show();
            await TransactionService.remove(id);
            Alerts.show('Transacción eliminada.', 'success');
            await TransactionController.loadList();
        } catch (err) {
            Alerts.show(err.message, 'error');
        } finally {
            Loader.hide();
        }
    }
};
