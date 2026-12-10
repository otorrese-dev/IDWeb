import express from 'express';
import cors from 'cors';
import session from 'express-session';
import connectPgSimple from 'connect-pg-simple';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool } from './config/db.js';
import { errorHandler } from './middlewares/error.middleware.js';
import apiRoutes from './routes/index.routes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const isProd = process.env.NODE_ENV === 'production';
const PgSession = connectPgSimple(session);

if (isProd) {
    app.set('trust proxy', 1);
}

app.use(
    cors({
        origin: process.env.CORS_ORIGIN || true,
        credentials: true,
    })
);

app.use(express.json());

// Express 5 deja req.body como undefined si la petición no trae cuerpo
app.use((req, res, next) => {
    req.body ??= {};
    next();
});

app.use(
    session({
        store: new PgSession({
            pool,
            tableName: 'user_sessions',
            createTableIfMissing: false,
        }),
        name: 'lab09.sid',
        secret: process.env.SESSION_SECRET || 'clave_desarrollo_lab09',
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: isProd,
            sameSite: 'lax',
            maxAge: 1000 * 60 * 60 * 4,
        },
    })
);

app.use(express.static(path.join(__dirname, '../public')));

app.get('/api/health', (req, res) => {
    res.json({
        ok: true,
        mensaje: 'Servidor operativo',
    });
});

app.use('/api', apiRoutes);

app.use('/api', (req, res) => {
    res.status(404).json({
        ok: false,
        mensaje: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
    });
});

app.use(errorHandler);

export default app;