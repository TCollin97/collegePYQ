import express from 'express';
import {
  createSemester,
  getAllSemesters,
  createSubject,
  getSubjectsBySemester,
  getAllSubjects,
} from '../controllers/admin.controller.js';
import { adminUploadQuestionPaper } from '../controllers/questionPaper.controller.js';
import { authenticate } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(authorize('admin'));

// Semester routes
router.post('/semesters', createSemester);
router.get('/semesters', getAllSemesters);

// Subject routes
router.post('/subjects', createSubject);
router.get('/subjects', getAllSubjects);
router.get('/subjects/semester/:semesterId', getSubjectsBySemester);

// Question Paper routes (Admin upload)
router.post(
  '/question-papers',
  upload.single('file'),
  adminUploadQuestionPaper
);

export default router;



