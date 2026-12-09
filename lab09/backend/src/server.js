import dotenv from 'dotenv';
import app from './app.js';
import { verificarConexion } from './config/db.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

async function iniciarServidor() {
    try {
        await verificarConexion();
        app.listen(PORT, () => {
            console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('No se pudo conectar a PostgreSQL al iniciar:', error.message);
        process.exit(1);
    }
}

iniciarServidor();