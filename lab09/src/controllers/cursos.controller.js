import { asyncHandler } from '../utils/asyncHandler.js';
import {
    obtenerCursos,
    buscarCursoPorId,
    registrarCurso,
    editarCurso,
    borrarCurso,
} from '../services/cursos.service.js';

export const listar = asyncHandler(async (req, res) => {
    const cursos = await obtenerCursos();
    res.json({
        ok: true,
        cursos,
    });
});

export const obtenerPorId = asyncHandler(async (req, res) => {
    const curso = await buscarCursoPorId(Number(req.params.id));
    res.json({
        ok: true,
        curso,
    });
});

export const crear = asyncHandler(async (req, res) => {
    const curso = await registrarCurso(req.body);
    res.status(201).json({
        ok: true,
        mensaje: 'Curso creado correctamente.',
        curso,
    });
});

export const actualizar = asyncHandler(async (req, res) => {
    const curso = await editarCurso(Number(req.params.id), req.body);
    res.json({
        ok: true,
        mensaje: 'Curso actualizado correctamente.',
        curso,
    });
});

export const eliminar = asyncHandler(async (req, res) => {
    const curso = await borrarCurso(Number(req.params.id));
    res.json({
        ok: true,
        mensaje: 'Curso eliminado correctamente.',
        curso,
    });
});