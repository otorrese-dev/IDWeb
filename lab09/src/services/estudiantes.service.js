import {
    listarEstudiantes,
    obtenerEstudiantePorId,
    crearEstudiante,
    actualizarEstudiante,
    eliminarEstudiante,
} from '../repositories/estudiantes.repository.js';

function crearError(statusCode, message) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

function validarDatosEstudiante({ nombre, email, carrera }) {
    if (!nombre?.trim() || !email?.trim() || !carrera?.trim()) {
        throw crearError(400, 'Nombre, email y carrera del estudiante son obligatorios.');
    }

    return {
        nombre: nombre.trim(),
        email: email.trim().toLowerCase(),
        carrera: carrera.trim(),
    };
}

export async function obtenerEstudiantes() {
    return await listarEstudiantes();
}

export async function buscarEstudiantePorId(id) {
    const estudiante = await obtenerEstudiantePorId(id);
    if (!estudiante) {
        throw crearError(404, 'Estudiante no encontrado.');
    }
    return estudiante;
}

export async function registrarEstudiante(datos) {
    const limpios = validarDatosEstudiante(datos);
    return await crearEstudiante(limpios);
}

export async function editarEstudiante(id, datos) {
    const limpios = validarDatosEstudiante(datos);
    const actualizado = await actualizarEstudiante(id, limpios);
    if (!actualizado) {
        throw crearError(404, 'Estudiante no encontrado para actualizar.');
    }
    return actualizado;
}

export async function borrarEstudiante(id) {
    const eliminado = await eliminarEstudiante(id);
    if (!eliminado) {
        throw crearError(404, 'Estudiante no encontrado para eliminar.');
    }
    return eliminado;
}