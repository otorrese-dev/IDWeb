import { api } from './api.js';

let modalCurso = null;
let mostrarAlertaGlobal = null;

export async function cargarCursos() {
    const tbody = document.getElementById('tabla-cursos');
    if (!tbody) return;

    try {
        const data = await api.get('/cursos');
        tbody.innerHTML = '';

        data.cursos.forEach((cur) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${cur.id}</td>
                <td>${cur.codigo}</td>
                <td>${cur.nombre}</td>
                <td>${cur.creditos}</td>
                <td class="text-end">
                    <button type="button" class="btn btn-outline-dark btn-sm btn-ver-curso" data-id="${cur.id}">
                        VER
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        tbody.querySelectorAll('.btn-ver-curso').forEach((btn) => {
            btn.addEventListener('click', () => abrirModalEditarCurso(btn.dataset.id));
        });
    } catch (error) {
        if (mostrarAlertaGlobal) mostrarAlertaGlobal(error.message, 'danger');
    }
}

export function inicializarCursos(mostrarAlerta) {
    mostrarAlertaGlobal = mostrarAlerta;

    const modalEl = document.getElementById('modalCurso');
    const formCurso = document.getElementById('form-curso');
    const btnNuevo = document.getElementById('btn-nuevo-curso');
    const btnEliminar = document.getElementById('btn-eliminar-curso');

    modalCurso = new bootstrap.Modal(modalEl);

    btnNuevo.addEventListener('click', () => {
        document.getElementById('modalCursoTitulo').textContent = 'Registrar Nuevo Curso';
        formCurso.reset();
        document.getElementById('cur-id').value = '';
        btnEliminar.classList.add('d-none');
        modalCurso.show();
    });

    formCurso.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('cur-id').value;
        const payload = {
            codigo: document.getElementById('cur-codigo').value,
            nombre: document.getElementById('cur-nombre').value,
            creditos: Number(document.getElementById('cur-creditos').value),
        };

        try {
            const res = id
                ? await api.put(`/cursos/${id}`, payload)
                : await api.post('/cursos', payload);

            modalCurso.hide();
            mostrarAlertaGlobal(res.mensaje, 'success');
            await cargarCursos();
        } catch (error) {
            mostrarAlertaGlobal(error.message, 'danger');
        }
    });

    btnEliminar.addEventListener('click', async () => {
        const id = document.getElementById('cur-id').value;
        if (!id) return;

        if (!confirm('¿Eliminar este curso? (Fallará si tiene estudiantes matriculados)')) return;

        try {
            const res = await api.delete(`/cursos/${id}`);
            modalCurso.hide();
            mostrarAlertaGlobal(res.mensaje, 'success');
            await cargarCursos();
        } catch (error) {
            modalCurso.hide();
            mostrarAlertaGlobal(error.message, 'danger');
        }
    });
}

async function abrirModalEditarCurso(id) {
    try {
        const data = await api.get(`/cursos/${id}`);
        const cur = data.curso;

        document.getElementById('modalCursoTitulo').textContent = `Modificar Curso #${cur.id}`;
        document.getElementById('cur-id').value = cur.id;
        document.getElementById('cur-codigo').value = cur.codigo;
        document.getElementById('cur-nombre').value = cur.nombre;
        document.getElementById('cur-creditos').value = cur.creditos;

        document.getElementById('btn-eliminar-curso').classList.remove('d-none');
        modalCurso.show();
    } catch (error) {
        mostrarAlertaGlobal(error.message, 'danger');
    }
}