import express from 'express';
import {
  uploadQuestionPaper,
  getApprovedQuestionPapers,
  getQuestionPaperById,
  downloadQuestionPaper,
  getPendingQuestionPapers,
  approveQuestionPaper,
  rejectQuestionPaper,
} from '../controllers/questionPaper.controller.js';
import { authenticate } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Student routes - require authentication
router.post(
  '/upload',
  authenticate,
  authorize('student'),
  upload.single('file'),
  uploadQuestionPaper
);

// Allow both students and admins to view approved papers
router.get(
  '/',
  authenticate,
  getApprovedQuestionPapers
);

// Admin routes - require authentication and admin role
// Note: Specific routes must come before parameterized routes
router.get(
  '/pending',
  authenticate,
  authorize('admin'),
  getPendingQuestionPapers
);

router.get(
  '/:id/download',
  authenticate,
  authorize('student'),
  downloadQuestionPaper
);

router.put(
  '/:id/approve',
  authenticate,
  authorize('admin'),
  approveQuestionPaper
);

router.delete(
  '/:id/reject',
  authenticate,
  authorize('admin'),
  rejectQuestionPaper
);

router.get(
  '/:id',
  authenticate,
  getQuestionPaperById
);

export default router;

