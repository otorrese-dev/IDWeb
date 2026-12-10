import { Router } from 'express';
import {
    listar,
    listarPorEstudiante,
    listarPorCurso,
    crear,
    actualizarEstado,
    eliminar,
} from '../controllers/matriculas.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';
import { validarIdParam } from '../middlewares/validar.middleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', listar);
router.get('/estudiante/:estudianteId', validarIdParam('estudianteId'), listarPorEstudiante);
router.get('/curso/:cursoId', validarIdParam('cursoId'), listarPorCurso);
router.post('/', crear);
router.patch('/:id/estado', validarIdParam('id'), actualizarEstado);
router.delete('/:id', validarIdParam('id'), eliminar);

export default router;