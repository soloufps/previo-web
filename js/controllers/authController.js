import { AuthService } from '../services/authService.js';
import { Router } from '../app/router.js';
import { Alerts } from '../components/alerts.js';
import { Loader } from '../components/loader.js';
import { Validations } from '../utils/validations.js';

export const AuthController = {
    init: () => {
        const loginForm = document.querySelector('#login-form');
        const registroForm = document.querySelector('#register-form');
        if (loginForm) loginForm.addEventListener('submit', AuthController.handleLogin);
        if (registroForm) registroForm.addEventListener('submit', AuthController.handleRegistro);
    },

    handleLogin: async (event) => {
        event.preventDefault();
        // Read by ID (more reliable than type selector)
        const email    = (document.getElementById('login-email')    || event.target.querySelector('input[type="email"]')).value.trim();
        const password = (document.getElementById('login-password') || event.target.querySelector('input[type="password"]')).value;

        if (!email || !password) return Alerts.show('Todos los campos son obligatorios.', 'error');
        if (!Validations.isEmail(email)) return Alerts.show('Correo no válido.', 'error');

        try {
            Loader.show();
            await AuthService.login(email, password);
            Router.navigate('workspace.html');
        } catch (err) {
            Alerts.show(err.message, 'error');
        } finally {
            Loader.hide();
        }
    },

    handleRegistro: async (event) => {
        event.preventDefault();
        // Read by ID (more reliable than type selector)
        const nombre   = (document.getElementById('reg-nombre')   || event.target.querySelector('input[type="text"]')).value.trim();
        const email    = (document.getElementById('reg-email')    || event.target.querySelector('input[type="email"]')).value.trim();
        const password = (document.getElementById('reg-password') || event.target.querySelector('input[type="password"]')).value;

        if (!nombre || !email || !password) return Alerts.show('Todos los campos son obligatorios.', 'error');
        if (!Validations.isEmail(email)) return Alerts.show('Correo no válido.', 'error');
        if (!Validations.minLength(password, 6)) return Alerts.show('La contraseña debe tener al menos 6 caracteres.', 'error');

        try {
            Loader.show();
            await AuthService.registro(nombre, email, password);
            Alerts.show('¡Cuenta creada! Selecciona tu workspace.', 'success');
            Router.navigate('workspace.html');
        } catch (err) {
            Alerts.show(err.message, 'error');
        } finally {
            Loader.hide();
        }
    }
};
