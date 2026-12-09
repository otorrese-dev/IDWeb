import { Router } from 'express';
import authRoutes from './auth.routes.js';
import administradoresRoutes from './administradores.routes.js';
import estudiantesRoutes from './estudiantes.routes.js';
import cursosRoutes from './cursos.routes.js';
import matriculasRoutes from './matriculas.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/administradores', administradoresRoutes);
router.use('/estudiantes', estudiantesRoutes);
router.use('/cursos', cursosRoutes);
router.use('/matriculas', matriculasRoutes);

export default router;