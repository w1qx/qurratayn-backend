import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { authMiddleware } from '../middleware/auth';
import {
    getAllSections,
    getSection,
    createSection,
    updateSection,
    deleteSection,
    createItem,
    updateItem,
    deleteItem,
    uploadPdf,
} from '../controllers/governanceController';

const router = Router();

// Ensure upload directory exists
const uploadDir = path.join(__dirname, '../../uploads/governance');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer for PDF uploads
const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadDir);
    },
    filename: (_req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    },
});

const upload = multer({
    storage,
    fileFilter: (_req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed'));
        }
    },
    limits: { fileSize: 20 * 1024 * 1024 }, // 20MB max
});

// Public routes
router.get('/', getAllSections);
router.get('/:sectionId', getSection);

// Protected routes (require auth)
router.post('/sections', authMiddleware, createSection);
router.put('/sections/:id', authMiddleware, updateSection);
router.delete('/sections/:id', authMiddleware, deleteSection);

router.post('/sections/:sectionId/items', authMiddleware, createItem);
router.put('/sections/:sectionId/items/:itemId', authMiddleware, updateItem);
router.delete('/sections/:sectionId/items/:itemId', authMiddleware, deleteItem);

router.post('/upload', authMiddleware, upload.single('pdf'), uploadPdf);

export default router;
