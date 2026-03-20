export const Alerts = {
    /**
     * Displays a temporary alert message.
     * @param {string} message 
     * @param {'info'|'success'|'error'|'warning'} type 
     */
    show: (message, type = 'info') => {
        const container = document.getElementById('alert-container') || Alerts.createContainer();
        const alert = document.createElement('div');
        
        alert.className = `alert alert-${type} fade-in`;
        alert.style.cssText = `
            padding: 1rem 1.5rem;
            margin-bottom: 0.5rem;
            border-radius: 0.5rem;
            background: ${Alerts.getBgColor(type)};
            color: white;
            border: 1px solid rgba(255,255,255,0.1);
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            max-width: 400px;
            pointer-events: auto;
        `;
        alert.textContent = message;

        container.appendChild(alert);

        setTimeout(() => {
            alert.style.opacity = '0';
            alert.style.transform = 'translateY(-10px)';
            alert.style.transition = 'all 0.3s ease';
            setTimeout(() => alert.remove(), 300);
        }, 3000);
    },

    createContainer: () => {
        const container = document.createElement('div');
        container.id = 'alert-container';
        container.style.cssText = `
            position: fixed;
            top: 1rem;
            right: 1rem;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            pointer-events: none;
        `;
        document.body.appendChild(container);
        return container;
    },

    getBgColor: (type) => {
        switch(type) {
            case 'success': return 'rgba(34, 197, 94, 0.9)';
            case 'error': return 'rgba(239, 68, 68, 0.9)';
            case 'warning': return 'rgba(245, 158, 11, 0.9)';
            default: return 'rgba(99, 102, 241, 0.9)';
        }
    }
};
