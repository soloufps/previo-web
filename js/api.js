const API_URL = 'https://finanzas-api.ubunifusoft.digital';

/**
 * Centralized fetch wrapper required by rubric.
 * Automatically injects Authorization header and handles standard HTTP errors (400, 401, 500).
 */
window.fetchAPI = async function(endpoint, options = {}) {
    const token = localStorage.getItem('finanzas_token');
    const headers = {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...(options.headers || {})
    };

    try {
        const response = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
        let data = {};
        
        try {
            // Some endpoints like 204 No Content might not have JSON
            if (response.status !== 204) data = await response.json();
        } catch(e) {}

        // Global Error Handling (400, 401, 500)
        if (!response.ok || data.status === 400 || data.status === 401 || data.status === 500) {
            const errorMsg = data.mensaje || `Error HTTP ${response.status}`;
            
            if (response.status === 401 || data.status === 401) {
                // Unauthorized -> clear and go to login
                localStorage.clear();
                window.location.href = 'login.html';
            }

            throw new Error(errorMsg);
        }

        // Return the full JSON response from Spring Boot (which usually has { status, mensaje, data })
        return data; 

    } catch (error) {
        console.error(`[API Wrapper] Error en ${endpoint}:`, error);
        throw error;
    }
};
