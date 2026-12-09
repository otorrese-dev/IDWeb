import { api } from './api.js';
import { prepararSeccionMatriculas } from './matriculas.js';

let modalEstudiante = null;
let mostrarAlertaGlobal = null;

export async function cargarEstudiantes() {
    const tbody = document.getElementById('tabla-estudiantes');
    if (!tbody) return;

    try {
        const data = await api.get('/estudiantes');
        tbody.innerHTML = '';

        data.estudiantes.forEach((est) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${est.id}</td>
                <td>${est.nombre}</td>
                <td>${est.email}</td>
                <td>${est.carrera}</td>
                <td class="text-end">
                    <button type="button" class="btn btn-outline-dark btn-sm btn-ver-estudiante" data-id="${est.id}">
                        VER
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        tbody.querySelectorAll('.btn-ver-estudiante').forEach((btn) => {
            btn.addEventListener('click', () => abrirModalEditarEstudiante(btn.dataset.id));
        });
    } catch (error) {
        if (mostrarAlertaGlobal) mostrarAlertaGlobal(error.message, 'danger');
    }
}

export function inicializarEstudiantes(mostrarAlerta) {
    mostrarAlertaGlobal = mostrarAlerta;

    const modalEl = document.getElementById('modalEstudiante');
    const formEstudiante = document.getElementById('form-estudiante');
    const btnNuevo = document.getElementById('btn-nuevo-estudiante');
    const btnEliminar = document.getElementById('btn-eliminar-estudiante');

    modalEstudiante = new bootstrap.Modal(modalEl);

    btnNuevo.addEventListener('click', () => {
        document.getElementById('modalEstudianteTitulo').textContent = 'Registrar Nuevo Estudiante';
        formEstudiante.reset();
        document.getElementById('est-id').value = '';
        btnEliminar.classList.add('d-none');
        prepararSeccionMatriculas(null);
        modalEstudiante.show();
    });

    formEstudiante.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('est-id').value;
        const payload = {
            nombre: document.getElementById('est-nombre').value,
            email: document.getElementById('est-email').value,
            carrera: document.getElementById('est-carrera').value,
        };

        try {
            const res = id
                ? await api.put(`/estudiantes/${id}`, payload)
                : await api.post('/estudiantes', payload);

            modalEstudiante.hide();
            mostrarAlertaGlobal(res.mensaje, 'success');
            await cargarEstudiantes();
        } catch (error) {
            mostrarAlertaGlobal(error.message, 'danger');
        }
    });

    btnEliminar.addEventListener('click', async () => {
        const id = document.getElementById('est-id').value;
        if (!id) return;

        if (!confirm('¿Eliminar este estudiante y sus matrículas asociadas?')) return;

        try {
            const res = await api.delete(`/estudiantes/${id}`);
            modalEstudiante.hide();
            mostrarAlertaGlobal(res.mensaje, 'success');
            await cargarEstudiantes();
        } catch (error) {
            mostrarAlertaGlobal(error.message, 'danger');
        }
    });
}

async function abrirModalEditarEstudiante(id) {
    try {
        const data = await api.get(`/estudiantes/${id}`);
        const est = data.estudiante;

        document.getElementById('modalEstudianteTitulo').textContent = `Modificar Estudiante #${est.id}`;
        document.getElementById('est-id').value = est.id;
        document.getElementById('est-nombre').value = est.nombre;
        document.getElementById('est-email').value = est.email;
        document.getElementById('est-carrera').value = est.carrera;

        document.getElementById('btn-eliminar-estudiante').classList.remove('d-none');
        prepararSeccionMatriculas(est.id);
        modalEstudiante.show();
    } catch (error) {
        mostrarAlertaGlobal(error.message, 'danger');
    }
}