export function errorHandler(err, req, res, next) {
    // Error HTTP controlado desde servicios o controladores
    if (err.statusCode) {
        return res.status(err.statusCode).json({
            ok: false,
            mensaje: err.message,
        });
    }

    // Errores de integridad de PostgreSQL
    if (err.code === '23505') {
        return res.status(409).json({
            ok: false,
            mensaje: 'Ya existe un registro con esos datos únicos (correo, código o matrícula duplicada).',
        });
    }

    if (err.code === '23503') {
        return res.status(400).json({
            ok: false,
            mensaje: 'Operación inválida: referencia inexistente o registro vinculado a matrículas activas.',
        });
    }

    if (err.code === '23514' || err.code === '22P02') {
        return res.status(400).json({
            ok: false,
            mensaje: 'Datos inválidos o fuera de los valores permitidos.',
        });
    }

    console.error('Error no controlado:', err);
    return res.status(500).json({
        ok: false,
        mensaje: 'Error interno del servidor.',
    });
}