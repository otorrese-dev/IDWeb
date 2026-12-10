import { asyncHandler } from '../utils/asyncHandler.js';
import {
    obtenerMatriculas,
    obtenerCursosDeEstudiante,
    obtenerEstudiantesDeCurso,
    registrarMatricula,
    cambiarEstadoMatricula,
    borrarMatricula,
} from '../services/matriculas.service.js';

export const listar = asyncHandler(async (req, res) => {
    const matriculas = await obtenerMatriculas();
    res.json({
        ok: true,
        matriculas,
    });
});

export const listarPorEstudiante = asyncHandler(async (req, res) => {
    const cursos = await obtenerCursosDeEstudiante(Number(req.params.estudianteId));
    res.json({
        ok: true,
        cursos,
    });
});

export const listarPorCurso = asyncHandler(async (req, res) => {
    const estudiantes = await obtenerEstudiantesDeCurso(Number(req.params.cursoId));
    res.json({
        ok: true,
        estudiantes,
    });
});

export const crear = asyncHandler(async (req, res) => {
    const matricula = await registrarMatricula(req.body);
    res.status(201).json({
        ok: true,
        mensaje: 'Matrícula registrada correctamente.',
        matricula,
    });
});

export const actualizarEstado = asyncHandler(async (req, res) => {
    const matricula = await cambiarEstadoMatricula(Number(req.params.id), req.body.estado);
    res.json({
        ok: true,
        mensaje: 'Estado de matrícula actualizado.',
        matricula,
    });
});

export const eliminar = asyncHandler(async (req, res) => {
    const matricula = await borrarMatricula(Number(req.params.id));
    res.json({
        ok: true,
        mensaje: 'Matrícula eliminada correctamente.',
        matricula,
    });
});