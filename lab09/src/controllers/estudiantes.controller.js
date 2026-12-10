import { asyncHandler } from '../utils/asyncHandler.js';
import {
    obtenerEstudiantes,
    buscarEstudiantePorId,
    registrarEstudiante,
    editarEstudiante,
    borrarEstudiante,
} from '../services/estudiantes.service.js';

export const listar = asyncHandler(async (req, res) => {
    const estudiantes = await obtenerEstudiantes();
    res.json({
        ok: true,
        estudiantes,
    });
});

export const obtenerPorId = asyncHandler(async (req, res) => {
    const estudiante = await buscarEstudiantePorId(Number(req.params.id));
    res.json({
        ok: true,
        estudiante,
    });
});

export const crear = asyncHandler(async (req, res) => {
    const estudiante = await registrarEstudiante(req.body);
    res.status(201).json({
        ok: true,
        mensaje: 'Estudiante registrado correctamente.',
        estudiante,
    });
});

export const actualizar = asyncHandler(async (req, res) => {
    const estudiante = await editarEstudiante(Number(req.params.id), req.body);
    res.json({
        ok: true,
        mensaje: 'Estudiante actualizado correctamente.',
        estudiante,
    });
});

export const eliminar = asyncHandler(async (req, res) => {
    const estudiante = await borrarEstudiante(Number(req.params.id));
    res.json({
        ok: true,
        mensaje: 'Estudiante eliminado correctamente.',
        estudiante,
    });
});