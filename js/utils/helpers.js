export const Helpers = {
    formatCurrency: (amount) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(amount ?? 0),
    formatDate: (dateString) => {
        if (!dateString) return '-';
        const d = new Date(dateString);
        return isNaN(d) ? dateString : d.toLocaleDateString('es-CO');
    }
};
