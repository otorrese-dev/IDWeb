import { api } from './api.js';

let estudianteActualId = null;
let mostrarAlertaGlobal = null;

export function inicializarMatriculas(mostrarAlerta) {
    mostrarAlertaGlobal = mostrarAlerta;

    const btnToggle = document.getElementById('btn-toggle-matriculas');
    const contenedorDetalle = document.getElementById('contenedor-matriculas-detalle');
    const btnMatricular = document.getElementById('btn-matricular-curso');

    btnToggle.addEventListener('click', async () => {
        const estaOculto = contenedorDetalle.classList.contains('d-none');
        if (estaOculto) {
            contenedorDetalle.classList.remove('d-none');
            btnToggle.textContent = 'Ocultar Cursos';
            if (estudianteActualId) {
                await cargarMatriculasDeEstudiante(estudianteActualId);
            }
        } else {
            contenedorDetalle.classList.add('d-none');
            btnToggle.textContent = 'VER Cursos';
        }
    });

    btnMatricular.addEventListener('click', async () => {
        if (!estudianteActualId) return;
        const selectCurso = document.getElementById('select-curso-matricular');
        const cursoId = selectCurso.value;

        if (!cursoId) {
            mostrarAlertaGlobal('Seleccione un curso válido para matricular.', 'warning');
            return;
        }

        try {
            const res = await api.post('/matriculas', {
                estudiante_id: estudianteActualId,
                curso_id: Number(cursoId),
            });
            mostrarAlertaGlobal(res.mensaje, 'success');
            await cargarMatriculasDeEstudiante(estudianteActualId);
        } catch (error) {
            mostrarAlertaGlobal(error.message, 'danger');
        }
    });
}

export function prepararSeccionMatriculas(estudianteId) {
    estudianteActualId = estudianteId;
    const seccion = document.getElementById('seccion-matriculas-estudiante');
    const contenedorDetalle = document.getElementById('contenedor-matriculas-detalle');
    const btnToggle = document.getElementById('btn-toggle-matriculas');

    // Si es un estudiante nuevo (sin ID aún), ocultamos la sección de matrículas
    if (!estudianteId) {
        seccion.classList.add('d-none');
        return;
    }

    seccion.classList.remove('d-none');
    contenedorDetalle.classList.add('d-none');
    btnToggle.textContent = 'VER Cursos';
}

async function cargarMatriculasDeEstudiante(estudianteId) {
    const tbody = document.getElementById('tabla-matriculas-estudiante');
    const selectCurso = document.getElementById('select-curso-matricular');

    try {
        const [dataMatriculas, dataCursos] = await Promise.all([
            api.get(`/matriculas/estudiante/${estudianteId}`),
            api.get('/cursos'),
        ]);

        tbody.innerHTML = '';
        const cursosInscritosIds = new Set();

        if (dataMatriculas.cursos.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center text-muted">Sin cursos matriculados</td>
                </tr>
            `;
        } else {
            dataMatriculas.cursos.forEach((m) => {
                cursosInscritosIds.add(m.curso_id);
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${m.curso_id}</td>
                    <td>${m.codigo} - ${m.curso_nombre}</td>
                    <td><span class="badge bg-secondary">${m.estado}</span></td>
                    <td class="text-end">
                        <button type="button" class="btn btn-outline-danger btn-sm btn-quitar-matricula" data-id="${m.matricula_id}">
                            Quitar
                        </button>
                    </td>
                `;
                tbody.appendChild(tr);
            });

            tbody.querySelectorAll('.btn-quitar-matricula').forEach((btn) => {
                btn.addEventListener('click', async () => {
                    const matriculaId = btn.dataset.id;
                    try {
                        const res = await api.delete(`/matriculas/${matriculaId}`);
                        mostrarAlertaGlobal(res.mensaje, 'success');
                        await cargarMatriculasDeEstudiante(estudianteId);
                    } catch (error) {
                        mostrarAlertaGlobal(error.message, 'danger');
                    }
                });
            });
        }

        // Llenar el select solo con cursos en los que aún no está matriculado
        selectCurso.innerHTML = '<option value="">-- Seleccione un curso --</option>';
        dataCursos.cursos.forEach((c) => {
            if (!cursosInscritosIds.has(c.id)) {
                const option = document.createElement('option');
                option.value = c.id;
                option.textContent = `${c.codigo} - ${c.nombre} (${c.creditos} cred.)`;
                selectCurso.appendChild(option);
            }
        });
    } catch (error) {
        mostrarAlertaGlobal(error.message, 'danger');
    }
}