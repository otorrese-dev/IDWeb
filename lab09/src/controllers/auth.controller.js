import { asyncHandler } from '../utils/asyncHandler.js';
import { loginAdmin, obtenerPerfilAdmin } from '../services/auth.service.js';

export const login = asyncHandler(async (req, res) => {
    const admin = await loginAdmin(req.body);
    req.session.admin = admin;

    res.json({
        ok: true,
        mensaje: 'Inicio de sesión exitoso.',
        admin,
    });
});

export const logout = (req, res, next) => {
    req.session.destroy((err) => {
        if (err) {
            return next(err);
        }
        res.clearCookie('lab09.sid');
        return res.json({
            ok: true,
            mensaje: 'Sesión cerrada correctamente.',
        });
    });
};

export const verificarSesion = asyncHandler(async (req, res) => {
    const admin = await obtenerPerfilAdmin(req.session.admin.id);
    res.json({
        ok: true,
        admin,
    });
});