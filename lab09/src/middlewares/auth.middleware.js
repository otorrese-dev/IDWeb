export function requireAuth(req, res, next) {
    if (!req.session || !req.session.admin) {
        return res.status(401).json({
            ok: false,
            mensaje: 'No autorizado. Debes iniciar sesión como administrador.',
        });
    }
    next();
}