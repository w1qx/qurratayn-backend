import { Router } from 'express';
import {
    getAllContent,
    getSection,
    updateSection,
    updateAllContent
} from '../controllers/contentController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getAllContent);
router.get('/:section', getSection);

// Protected routes (require auth)
router.put('/:section', authMiddleware, updateSection);
router.put('/', authMiddleware, updateAllContent);

export default router;
