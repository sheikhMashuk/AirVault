import { Router } from 'express';
import healthRoutes from './health.routes.ts';

/** Every API route. app.ts mounts this router under /api. */
const router = Router();

router.use('/health', healthRoutes);

export default router;
