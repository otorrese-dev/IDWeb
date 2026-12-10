import { query } from '../config/db.js';

export async function listarMatriculas() {
    const sql = `
        SELECT
            m.id,
            m.estudiante_id,
            e.nombre AS estudiante_nombre,
            e.email AS estudiante_email,
            m.curso_id,
            c.codigo AS curso_codigo,
            c.nombre AS curso_nombre,
            m.fecha_matricula,
            m.estado
        FROM matriculas m
        INNER JOIN estudiantes e ON e.id = m.estudiante_id
        INNER JOIN cursos c ON c.id = m.curso_id
        ORDER BY m.id ASC
    `;
    const { rows } = await query(sql);
    return rows;
}

export async function obtenerMatriculaPorId(id) {
    const sql = `
        SELECT
            m.id,
            m.estudiante_id,
            e.nombre AS estudiante_nombre,
            m.curso_id,
            c.codigo AS curso_codigo,
            c.nombre AS curso_nombre,
            m.fecha_matricula,
            m.estado
        FROM matriculas m
        INNER JOIN estudiantes e ON e.id = m.estudiante_id
        INNER JOIN cursos c ON c.id = m.curso_id
        WHERE m.id = $1
    `;
    const { rows } = await query(sql, [id]);
    return rows[0] || null;
}

export async function listarCursosPorEstudiante(estudianteId) {
    const sql = `
        SELECT
            m.id AS matricula_id,
            c.id AS curso_id,
            c.codigo,
            c.nombre AS curso_nombre,
            c.creditos,
            m.estado,
            m.fecha_matricula
        FROM matriculas m
        INNER JOIN cursos c ON c.id = m.curso_id
        WHERE m.estudiante_id = $1
        ORDER BY c.codigo ASC
    `;
    const { rows } = await query(sql, [estudianteId]);
    return rows;
}

export async function listarEstudiantesPorCurso(cursoId) {
    const sql = `
        SELECT
            m.id AS matricula_id,
            e.id AS estudiante_id,
            e.nombre AS estudiante_nombre,
            e.email,
            e.carrera,
            m.estado,
            m.fecha_matricula
        FROM matriculas m
        INNER JOIN estudiantes e ON e.id = m.estudiante_id
        WHERE m.curso_id = $1
        ORDER BY e.nombre ASC
    `;
    const { rows } = await query(sql, [cursoId]);
    return rows;
}

export async function crearMatricula({ estudianteId, cursoId, estado = 'activo' }) {
    const sql = `
        INSERT INTO matriculas (estudiante_id, curso_id, estado)
        VALUES ($1, $2, $3)
        RETURNING id, estudiante_id, curso_id, fecha_matricula, estado
    `;
    const { rows } = await query(sql, [estudianteId, cursoId, estado]);
    return rows[0];
}

export async function actualizarEstadoMatricula(id, estado) {
    const sql = `
        UPDATE matriculas
        SET estado = $1
        WHERE id = $2
        RETURNING id, estudiante_id, curso_id, fecha_matricula, estado
    `;
    const { rows } = await query(sql, [estado, id]);
    return rows[0] || null;
}

export async function eliminarMatricula(id) {
    const sql = `
        DELETE FROM matriculas
        WHERE id = $1
        RETURNING id, estudiante_id, curso_id, estado
    `;
    const { rows } = await query(sql, [id]);
    return rows[0] || null;
}