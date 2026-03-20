export const Navbar = {
    render: () => {
        return `
            <nav class="glass">
                <div class="container">
                    <div class="logo">FinanzasApp</div>
                    <ul class="nav-links">
                        <li><a href="dashboard.html">Dashboard</a></li>
                        <li><a href="movimientos.html">Movimientos</a></li>
                        <li><a href="categorias.html">Categorías</a></li>
                        <li><a href="beneficiarios.html">Beneficiarios</a></li>
                    </ul>
                </div>
            </nav>
        `;
    }
};
