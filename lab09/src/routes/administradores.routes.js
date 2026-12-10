import { Router } from 'express';
import { listar, crear } from '../controllers/administradores.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', listar);
router.post('/', crear);

export default router;