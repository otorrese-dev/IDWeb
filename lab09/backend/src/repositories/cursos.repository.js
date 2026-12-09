import { query } from '../config/db.js';

export async function listarCursos() {
    const sql = `
        SELECT id, codigo, nombre, creditos, creado_en
        FROM cursos
        ORDER BY id ASC
    `;
    const { rows } = await query(sql);
    return rows;
}

export async function obtenerCursoPorId(id) {
    const sql = `
        SELECT id, codigo, nombre, creditos, creado_en
        FROM cursos
        WHERE id = $1
    `;
    const { rows } = await query(sql, [id]);
    return rows[0] || null;
}

export async function crearCurso({ codigo, nombre, creditos }) {
    const sql = `
        INSERT INTO cursos (codigo, nombre, creditos)
        VALUES ($1, $2, $3)
        RETURNING id, codigo, nombre, creditos, creado_en
    `;
    const { rows } = await query(sql, [codigo, nombre, creditos]);
    return rows[0];
}

export async function actualizarCurso(id, { codigo, nombre, creditos }) {
    const sql = `
        UPDATE cursos
        SET codigo = $1,
            nombre = $2,
            creditos = $3
        WHERE id = $4
        RETURNING id, codigo, nombre, creditos, creado_en
    `;
    const { rows } = await query(sql, [codigo, nombre, creditos, id]);
    return rows[0] || null;
}

export async function eliminarCurso(id) {
    const sql = `
        DELETE FROM cursos
        WHERE id = $1
        RETURNING id, codigo, nombre, creditos
    `;
    const { rows } = await query(sql, [id]);
    return rows[0] || null;
}