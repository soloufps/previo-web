import { DashboardService } from '../services/dashboardService.js';
import { AuthService } from '../services/authService.js';
import { Router } from '../app/router.js';
import { Alerts } from '../components/alerts.js';
import { Loader } from '../components/loader.js';
import { Helpers } from '../utils/helpers.js';
import { Storage } from '../utils/storage.js';

export const DashboardController = {
    init: async () => {
        if (!AuthService.isAuthenticated()) return Router.navigate('login.html');
        const user = AuthService.getCurrentUser();
        const nameEl = document.getElementById('user-name');
        if (nameEl && user) nameEl.textContent = user.nombre;

        try {
            Loader.show();
            const [summary, gastosCat] = await Promise.all([
                DashboardService.getSummary(),
                DashboardService.getGastosPorCategoria()
            ]);
            DashboardController.renderSummary(summary);
            DashboardController.renderChart(gastosCat);
        } catch (err) {
            Alerts.show('Error cargando dashboard: ' + err.message, 'error');
        } finally {
            Loader.hide();
        }
    },

    renderSummary: (summary) => {
        const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        set('stat-saldo', Helpers.formatCurrency(summary?.saldoActual ?? summary?.balance ?? 0));
        set('stat-ingresos', Helpers.formatCurrency(summary?.totalIngresos ?? 0));
        set('stat-gastos', Helpers.formatCurrency(summary?.totalGastos ?? 0));
        set('stat-transacciones', summary?.totalTransacciones ?? 0);
    },

    renderChart: (gastosCat) => {
        const canvas = document.getElementById('chart-gastos');
        if (!canvas || !gastosCat?.length) return;

        const ctx = canvas.getContext('2d');
        const labels = gastosCat.map(g => g.categoria || g.nombre || 'N/A');
        const values = gastosCat.map(g => g.total ?? g.monto ?? 0);
        const colors = ['#6366f1','#10b981','#f59e0b','#ef4444','#3b82f6','#ec4899','#8b5cf6'];

        const total = values.reduce((a, b) => a + b, 0);
        let startAngle = -Math.PI / 2;
        const cx = canvas.width / 2, cy = canvas.height / 2, r = Math.min(cx, cy) - 20;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        values.forEach((val, i) => {
            const slice = (val / total) * 2 * Math.PI;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, r, startAngle, startAngle + slice);
            ctx.closePath();
            ctx.fillStyle = colors[i % colors.length];
            ctx.fill();
            startAngle += slice;
        });

        // Legend
        const legend = document.getElementById('chart-legend');
        if (legend) {
            legend.innerHTML = labels.map((l, i) => `
                <div class="legend-item">
                    <span class="legend-dot" style="background:${colors[i % colors.length]}"></span>
                    <span>${l}: ${Helpers.formatCurrency(values[i])}</span>
                </div>
            `).join('');
        }
    }
};
