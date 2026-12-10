import { Router } from 'express';
import {
    listar,
    obtenerPorId,
    crear,
    actualizar,
    eliminar,
} from '../controllers/estudiantes.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';
import { validarIdParam } from '../middlewares/validar.middleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', listar);
router.get('/:id', validarIdParam('id'), obtenerPorId);
router.post('/', crear);
router.put('/:id', validarIdParam('id'), actualizar);
router.delete('/:id', validarIdParam('id'), eliminar);

export default router;