import { CONFIG } from '../../config/config.js';
import { Storage } from '../utils/storage.js';

export const Api = {
    async request(endpoint, options = {}) {
        const token = Storage.getToken();
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...options.headers
        };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const url = `${CONFIG.API_URL}${endpoint}`;
        console.log(`[API] ${options.method || 'GET'} ${url}`);
        if (options.body) console.log('[API Body]', JSON.parse(options.body));

        try {
            const response = await fetch(url, { ...options, headers });
            let data;
            const ct = response.headers.get('content-type');
            if (ct && ct.includes('application/json')) {
                data = await response.json();
            } else {
                data = await response.text();
            }

            if (!response.ok) {
                const msg = (data && data.mensaje) ? data.mensaje
                    : (data && data.message) ? data.message
                    : `Error ${response.status}`;
                console.error('[API Error]', msg, data);
                throw new Error(msg);
            }
            return data;
        } catch (error) {
            console.error('[Fetch Error]', error);
            throw error;
        }
    }
};
