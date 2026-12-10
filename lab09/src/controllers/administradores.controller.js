import { asyncHandler } from '../utils/asyncHandler.js';
import {
    registrarAdmin,
    obtenerTodosLosAdmins,
} from '../services/auth.service.js';

export const listar = asyncHandler(async (req, res) => {
    const administradores = await obtenerTodosLosAdmins();
    res.json({
        ok: true,
        administradores,
    });
});

export const crear = asyncHandler(async (req, res) => {
    const creadorId = req.session.admin.id;
    const nuevoAdmin = await registrarAdmin(req.body, creadorId);

    res.status(201).json({
        ok: true,
        mensaje: 'Administrador registrado correctamente.',
        admin: nuevoAdmin,
    });
});