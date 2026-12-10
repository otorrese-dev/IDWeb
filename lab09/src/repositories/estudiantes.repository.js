import { query } from '../config/db.js';

export async function listarEstudiantes() {
    const sql = `
        SELECT id, nombre, email, carrera, creado_en
        FROM estudiantes
        ORDER BY id ASC
    `;
    const { rows } = await query(sql);
    return rows;
}

export async function obtenerEstudiantePorId(id) {
    const sql = `
        SELECT id, nombre, email, carrera, creado_en
        FROM estudiantes
        WHERE id = $1
    `;
    const { rows } = await query(sql, [id]);
    return rows[0] || null;
}

export async function crearEstudiante({ nombre, email, carrera }) {
    const sql = `
        INSERT INTO estudiantes (nombre, email, carrera)
        VALUES ($1, $2, $3)
        RETURNING id, nombre, email, carrera, creado_en
    `;
    const { rows } = await query(sql, [nombre, email, carrera]);
    return rows[0];
}

export async function actualizarEstudiante(id, { nombre, email, carrera }) {
    const sql = `
        UPDATE estudiantes
        SET nombre = $1,
            email = $2,
            carrera = $3
        WHERE id = $4
        RETURNING id, nombre, email, carrera, creado_en
    `;
    const { rows } = await query(sql, [nombre, email, carrera, id]);
    return rows[0] || null;
}

export async function eliminarEstudiante(id) {
    const sql = `
        DELETE FROM estudiantes
        WHERE id = $1
        RETURNING id, nombre, email, carrera
    `;
    const { rows } = await query(sql, [id]);
    return rows[0] || null;
}