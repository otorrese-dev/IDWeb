import {
    listarMatriculas,
    obtenerMatriculaPorId,
    listarCursosPorEstudiante,
    listarEstudiantesPorCurso,
    crearMatricula,
    actualizarEstadoMatricula,
    eliminarMatricula,
} from '../repositories/matriculas.repository.js';

const ESTADOS_VALIDOS = ['activo', 'retirado', 'completado'];

function crearError(statusCode, message) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

export async function obtenerMatriculas() {
    return await listarMatriculas();
}

export async function obtenerCursosDeEstudiante(estudianteId) {
    return await listarCursosPorEstudiante(estudianteId);
}

export async function obtenerEstudiantesDeCurso(cursoId) {
    return await listarEstudiantesPorCurso(cursoId);
}

export async function registrarMatricula({ estudiante_id, curso_id, estado = 'activo' }) {
    const estId = Number(estudiante_id);
    const curId = Number(curso_id);

    if (!Number.isInteger(estId) || estId <= 0 || !Number.isInteger(curId) || curId <= 0) {
        throw crearError(400, 'Debe seleccionar un estudiante y un curso válidos.');
    }

    const estadoLimpio = estado.trim().toLowerCase();
    if (!ESTADOS_VALIDOS.includes(estadoLimpio)) {
        throw crearError(400, 'Estado de matrícula inválido. Valores permitidos: activo, retirado, completado.');
    }

    const creada = await crearMatricula({
        estudianteId: estId,
        cursoId: curId,
        estado: estadoLimpio,
    });

    return await obtenerMatriculaPorId(creada.id);
}

export async function cambiarEstadoMatricula(id, estado) {
    if (!estado?.trim()) {
        throw crearError(400, 'El estado es obligatorio.');
    }

    const estadoLimpio = estado.trim().toLowerCase();
    if (!ESTADOS_VALIDOS.includes(estadoLimpio)) {
        throw crearError(400, 'Estado inválido. Valores permitidos: activo, retirado, completado.');
    }

    const actualizada = await actualizarEstadoMatricula(id, estadoLimpio);
    if (!actualizada) {
        throw crearError(404, 'Matrícula no encontrada.');
    }
    return actualizada;
}

export async function borrarMatricula(id) {
    const eliminada = await eliminarMatricula(id);
    if (!eliminada) {
        throw crearError(404, 'Matrícula no encontrada para eliminar.');
    }
    return eliminada;
}