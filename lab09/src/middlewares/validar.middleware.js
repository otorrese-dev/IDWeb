export function validarIdParam(paramName = 'id') {
    return (req, res, next) => {
        const valor = Number(req.params[paramName]);
        if (!Number.isInteger(valor) || valor <= 0) {
            return res.status(400).json({
                ok: false,
                mensaje: `El parámetro '${paramName}' debe ser un número entero positivo.`,
            });
        }
        next();
    };
}