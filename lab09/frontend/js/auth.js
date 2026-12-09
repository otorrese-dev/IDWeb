import { api } from './api.js';

// Lógica exclusiva de index.html (Login)
const formLogin = document.getElementById('form-login');
if (formLogin) {
    formLogin.addEventListener('submit', async (e) => {
        e.preventDefault();
        const alerta = document.getElementById('alerta-login');
        alerta.classList.add('d-none');

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            await api.post('/auth/login', { email, password });
            window.location.href = '/dashboard.html';
        } catch (error) {
            alerta.textContent = error.message;
            alerta.classList.remove('d-none');
        }
    });
}

// Funciones exportadas para dashboard.js
export async function verificarSesion() {
    const data = await api.get('/auth/sesion');
    const spanAdmin = document.getElementById('admin-actual');
    if (spanAdmin && data.admin) {
        spanAdmin.textContent = `${data.admin.nombre} (${data.admin.email})`;
    }
    return data.admin;
}

export async function cerrarSesion() {
    await api.post('/auth/logout');
    window.location.href = '/index.html';
}

export async function cargarAdministradores(mostrarAlerta) {
    const tbody = document.getElementById('tabla-admins');
    if (!tbody) return;

    try {
        const data = await api.get('/administradores');
        tbody.innerHTML = '';

        data.administradores.forEach((admin) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${admin.id}</td>
                <td>${admin.nombre}</td>
                <td>${admin.email}</td>
                <td>${admin.creado_por_nombre || 'Sistema (Inicial)'}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        mostrarAlerta(error.message, 'danger');
    }
}

export function inicializarAdministradores(mostrarAlerta) {
    const btnNuevoAdmin = document.getElementById('btn-nuevo-admin');
    const modalEl = document.getElementById('modalAdmin');
    const formAdmin = document.getElementById('form-admin');
    if (!btnNuevoAdmin || !modalEl || !formAdmin) return;

    const modalAdmin = new bootstrap.Modal(modalEl);

    btnNuevoAdmin.addEventListener('click', () => {
        formAdmin.reset();
        modalAdmin.show();
    });

    formAdmin.addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
            nombre: document.getElementById('adm-nombre').value,
            email: document.getElementById('adm-email').value,
            password: document.getElementById('adm-password').value,
        };

        try {
            const res = await api.post('/administradores', payload);
            modalAdmin.hide();
            mostrarAlerta(res.mensaje, 'success');
            await cargarAdministradores(mostrarAlerta);
        } catch (error) {
            mostrarAlerta(error.message, 'danger');
        }
    });
}