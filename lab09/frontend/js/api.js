const API_BASE = '/api';

async function request(endpoint, options = {}) {
    const config = {
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {}),
        },
        ...options,
    };

    if (config.body && typeof config.body !== 'string') {
        config.body = JSON.stringify(config.body);
    }

    const response = await fetch(`${API_BASE}${endpoint}`, config);

    let data = null;
    try {
        data = await response.json();
    } catch {
        data = { ok: false, mensaje: 'Respuesta inválida del servidor.' };
    }

    if (!response.ok) {
        if (response.status === 401 && !endpoint.startsWith('/auth/login')) {
            window.location.href = '/index.html';
        }
        const error = new Error(data?.mensaje || `Error HTTP ${response.status}`);
        error.status = response.status;
        error.data = data;
        throw error;
    }

    return data;
}

export const api = {
    get: (endpoint) => request(endpoint, { method: 'GET' }),
    post: (endpoint, body) => request(endpoint, { method: 'POST', body }),
    put: (endpoint, body) => request(endpoint, { method: 'PUT', body }),
    patch: (endpoint, body) => request(endpoint, { method: 'PATCH', body }),
    delete: (endpoint) => request(endpoint, { method: 'DELETE' }),
};