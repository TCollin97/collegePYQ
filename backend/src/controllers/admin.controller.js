import Semester from '../models/Semester.model.js';
import Subject from '../models/Subject.model.js';

// @desc    Create a new semester
// @route   POST /api/admin/semesters
// @access  Private/Admin
export const createSemester = async (req, res) => {
  try {
    const { name, number, description, isActive } = req.body;

    // Check if semester with same number already exists
    const existingSemester = await Semester.findOne({ number });
    if (existingSemester) {
      return res.status(400).json({ 
        message: `Semester ${number} already exists` 
      });
    }

    const semester = await Semester.create({
      name,
      number,
      description,
      isActive: isActive !== undefined ? isActive : true,
    });

    res.status(201).json({
      success: true,
      data: semester,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: 'Semester with this name or number already exists' 
      });
    }
    res.status(500).json({ 
      message: error.message || 'Error creating semester' 
    });
  }
};

// @desc    Get all semesters
// @route   GET /api/admin/semesters
// @access  Private/Admin
export const getAllSemesters = async (req, res) => {
  try {
    const semesters = await Semester.find().sort({ number: 1 });
    
    res.status(200).json({
      success: true,
      count: semesters.length,
      data: semesters,
    });
  } catch (error) {
    res.status(500).json({ 
      message: error.message || 'Error fetching semesters' 
    });
  }
};

// @desc    Create a new subject under a semester
// @route   POST /api/admin/subjects
// @access  Private/Admin
export const createSubject = async (req, res) => {
  try {
    const { name, code, semester, department, credits, description, isActive } = req.body;

    // Validate that semester exists
    const semesterExists = await Semester.findById(semester);
    if (!semesterExists) {
      return res.status(404).json({ 
        message: 'Semester not found' 
      });
    }

    // Check if subject with same code exists in the same semester
    const existingSubject = await Subject.findOne({ code, semester });
    if (existingSubject) {
      return res.status(400).json({ 
        message: `Subject with code ${code} already exists in this semester` 
      });
    }

    const subject = await Subject.create({
      name,
      code,
      semester,
      department,
      credits,
      description,
      isActive: isActive !== undefined ? isActive : true,
    });

    // Populate semester details
    await subject.populate('semester', 'name number');

    res.status(201).json({
      success: true,
      data: subject,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: 'Subject with this code already exists in this semester' 
      });
    }
    res.status(500).json({ 
      message: error.message || 'Error creating subject' 
    });
  }
};

// @desc    Get all subjects by semester
// @route   GET /api/admin/subjects/semester/:semesterId
// @access  Private/Admin
export const getSubjectsBySemester = async (req, res) => {
  try {
    const { semesterId } = req.params;

    // Validate that semester exists
    const semesterExists = await Semester.findById(semesterId);
    if (!semesterExists) {
      return res.status(404).json({ 
        message: 'Semester not found' 
      });
    }

    const subjects = await Subject.find({ semester: semesterId })
      .populate('semester', 'name number')
      .sort({ code: 1 });

    res.status(200).json({
      success: true,
      count: subjects.length,
      semester: {
        id: semesterExists._id,
        name: semesterExists.name,
        number: semesterExists.number,
      },
      data: subjects,
    });
  } catch (error) {
    res.status(500).json({ 
      message: error.message || 'Error fetching subjects' 
    });
  }
};

// @desc    Get all subjects
// @route   GET /api/admin/subjects
// @access  Private/Admin
export const getAllSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find()
      .populate('semester', 'name number')
      .sort({ semester: 1, code: 1 });

    res.status(200).json({
      success: true,
      count: subjects.length,
      data: subjects,
    });
  } catch (error) {
    res.status(500).json({ 
      message: error.message || 'Error fetching subjects' 
    });
  }
};



