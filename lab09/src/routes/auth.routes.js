import { Router } from 'express';
import { login, logout, verificarSesion } from '../controllers/auth.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/login', login);
router.post('/logout', logout);
router.get('/sesion', requireAuth, verificarSesion);

export default router;