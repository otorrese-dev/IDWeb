import bcrypt from 'bcryptjs';
import {
    buscarAdminPorEmail,
    obtenerAdminPorId,
    listarAdministradores,
    crearAdministrador,
} from '../repositories/administradores.repository.js';

function crearError(statusCode, message) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

export async function loginAdmin({ email, password }) {
    if (!email?.trim() || !password?.trim()) {
        throw crearError(400, 'El correo y la contraseña son obligatorios.');
    }

    const admin = await buscarAdminPorEmail(email.trim().toLowerCase());
    if (!admin) {
        throw crearError(401, 'Credenciales inválidas.');
    }

    const passwordValida = await bcrypt.compare(password, admin.password_hash);
    if (!passwordValida) {
        throw crearError(401, 'Credenciales inválidas.');
    }

    return {
        id: admin.id,
        nombre: admin.nombre,
        email: admin.email,
        creado_en: admin.creado_en,
        creado_por: admin.creado_por,
    };
}

export async function registrarAdmin({ nombre, email, password }, creadorId) {
    if (!nombre?.trim() || !email?.trim() || !password?.trim()) {
        throw crearError(400, 'Nombre, correo y contraseña del nuevo administrador son obligatorios.');
    }

    if (password.trim().length < 6) {
        throw crearError(400, 'La contraseña debe tener al menos 6 caracteres.');
    }

    const passwordHash = await bcrypt.hash(password.trim(), 10);

    return await crearAdministrador({
        nombre: nombre.trim(),
        email: email.trim().toLowerCase(),
        passwordHash,
        creadoPor: creadorId || null,
    });
}

export async function obtenerPerfilAdmin(id) {
    const admin = await obtenerAdminPorId(id);
    if (!admin) {
        throw crearError(404, 'Administrador no encontrado.');
    }
    return admin;
}

export async function obtenerTodosLosAdmins() {
    return await listarAdministradores();
}