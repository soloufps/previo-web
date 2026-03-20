import { AuthController } from '../controllers/authController.js';
import { WorkspaceController } from '../controllers/workspaceController.js';
import { CategoriaController } from '../controllers/categoriaController.js';
import { BeneficiarioController } from '../controllers/beneficiarioController.js';
import { TransactionController } from '../controllers/transactionController.js';
import { DashboardController } from '../controllers/dashboardController.js';
import { AuthService } from '../services/authService.js';
import { Router } from '../app/router.js';

console.log('%cFinanzas App v3', 'color:#6366f1;font-weight:bold;font-size:16px');

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    // Set current date on dashboard
    const dateEl = document.getElementById('current-date');
    if (dateEl) dateEl.textContent = new Date().toLocaleDateString('es-CO', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

    // Logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            AuthService.logout();
            Router.navigate('login.html');
        });
    }

    // Route
    if (path.includes('login.html') || path.endsWith('/')) {
        AuthController.init();
    } else if (path.includes('register.html')) {
        AuthController.init();
    } else if (path.includes('workspace.html')) {
        WorkspaceController.init();
    } else if (path.includes('categorias.html')) {
        CategoriaController.init();
    } else if (path.includes('beneficiarios.html')) {
        BeneficiarioController.init();
    } else if (path.includes('movimientos.html')) {
        TransactionController.init();
    } else if (path.includes('dashboard.html')) {
        DashboardController.init();
    } else {
        // Default: login
        AuthController.init();
    }
});
