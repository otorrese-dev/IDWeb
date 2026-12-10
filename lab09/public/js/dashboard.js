import {
    verificarSesion,
    cerrarSesion,
    cargarAdministradores,
    inicializarAdministradores,
} from './auth.js';
import { cargarEstudiantes, inicializarEstudiantes } from './estudiantes.js';
import { cargarCursos, inicializarCursos } from './cursos.js';
import { inicializarMatriculas } from './matriculas.js';

let timeoutAlerta = null;

function mostrarAlerta(mensaje, tipo = 'info') {
    const alerta = document.getElementById('alerta-global');
    if (!alerta) return;

    alerta.className = `alert alert-${tipo}`;
    alerta.textContent = mensaje;
    alerta.classList.remove('d-none');

    if (timeoutAlerta) clearTimeout(timeoutAlerta);
    timeoutAlerta = setTimeout(() => {
        alerta.classList.add('d-none');
    }, 4500);
}

document.addEventListener('DOMContentLoaded', async () => {
    try {
        await verificarSesion();

        document.getElementById('btn-logout').addEventListener('click', cerrarSesion);

        inicializarEstudiantes(mostrarAlerta);
        inicializarCursos(mostrarAlerta);
        inicializarMatriculas(mostrarAlerta);
        inicializarAdministradores(mostrarAlerta);

        await Promise.all([
            cargarEstudiantes(),
            cargarCursos(),
            cargarAdministradores(mostrarAlerta),
        ]);
    } catch (error) {
        console.error('Error al inicializar el dashboard:', error.message);
    }
});