import { query } from '../config/db.js';

export async function buscarAdminPorEmail(email) {
    const sql = `
        SELECT id, nombre, email, password_hash, creado_en, creado_por
        FROM administradores
        WHERE email = $1
    `;
    const { rows } = await query(sql, [email]);
    return rows[0] || null;
}

export async function obtenerAdminPorId(id) {
    const sql = `
        SELECT id, nombre, email, creado_en, creado_por
        FROM administradores
        WHERE id = $1
    `;
    const { rows } = await query(sql, [id]);
    return rows[0] || null;
}

export async function listarAdministradores() {
    const sql = `
        SELECT
            a.id,
            a.nombre,
            a.email,
            a.creado_en,
            a.creado_por,
            c.nombre AS creado_por_nombre
        FROM administradores a
        LEFT JOIN administradores c ON c.id = a.creado_por
        ORDER BY a.id ASC
    `;
    const { rows } = await query(sql);
    return rows;
}

export async function crearAdministrador({ nombre, email, passwordHash, creadoPor = null }) {
    const sql = `
        INSERT INTO administradores (nombre, email, password_hash, creado_por)
        VALUES ($1, $2, $3, $4)
        RETURNING id, nombre, email, creado_en, creado_por
    `;
    const { rows } = await query(sql, [nombre, email, passwordHash, creadoPor]);
    return rows[0];
}