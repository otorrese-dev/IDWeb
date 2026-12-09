import {
    listarCursos,
    obtenerCursoPorId,
    crearCurso,
    actualizarCurso,
    eliminarCurso,
} from '../repositories/cursos.repository.js';

function crearError(statusCode, message) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

function validarDatosCurso({ codigo, nombre, creditos }) {
    if (!codigo?.trim() || !nombre?.trim() || creditos === undefined || creditos === null || creditos === '') {
        throw crearError(400, 'Código, nombre y créditos del curso son obligatorios.');
    }

    const creditosNum = Number(creditos);
    if (!Number.isInteger(creditosNum) || creditosNum <= 0) {
        throw crearError(400, 'Los créditos deben ser un número entero mayor a 0.');
    }

    return {
        codigo: codigo.trim().toUpperCase(),
        nombre: nombre.trim(),
        creditos: creditosNum,
    };
}

export async function obtenerCursos() {
    return await listarCursos();
}

export async function buscarCursoPorId(id) {
    const curso = await obtenerCursoPorId(id);
    if (!curso) {
        throw crearError(404, 'Curso no encontrado.');
    }
    return curso;
}

export async function registrarCurso(datos) {
    const limpios = validarDatosCurso(datos);
    return await crearCurso(limpios);
}

export async function editarCurso(id, datos) {
    const limpios = validarDatosCurso(datos);
    const actualizado = await actualizarCurso(id, limpios);
    if (!actualizado) {
        throw crearError(404, 'Curso no encontrado para actualizar.');
    }
    return actualizado;
}

export async function borrarCurso(id) {
    const eliminado = await eliminarCurso(id);
    if (!eliminado) {
        throw crearError(404, 'Curso no encontrado para eliminar.');
    }
    return eliminado;
}