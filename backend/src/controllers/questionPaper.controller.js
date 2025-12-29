import QuestionPaper from '../models/QuestionPaper.js';
import Semester from '../models/Semester.model.js';
import Subject from '../models/Subject.model.js';
import cloudinary from '../config/cloudinary.js';

// Helper function to upload file to Cloudinary
const uploadToCloudinary = (buffer, filename) => {
  return new Promise((resolve, reject) => {
    // Convert buffer to base64 data URI for Cloudinary
    const base64Data = buffer.toString('base64');
    const dataUri = `data:application/pdf;base64,${base64Data}`;

    cloudinary.uploader.upload(
      dataUri,
      {
        resource_type: 'raw',
        folder: 'college-pyq',
        public_id: filename.replace(/\.[^/.]+$/, ''), // Remove extension
        format: 'pdf',
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );
  });
};

// @desc    Upload a PYQ (Admin) - with Semester and Subject
// @route   POST /api/admin/question-papers
// @access  Private/Admin
export const adminUploadQuestionPaper = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a PDF file' });
    }

    const { title, semester, subject, year } = req.body;

    if (!title || !semester || !subject || !year) {
      return res.status(400).json({ 
        message: 'Please provide title, semester, subject, and year' 
      });
    }

    // Validate semester and subject exist
    const semesterExists = await Semester.findById(semester);
    if (!semesterExists) {
      return res.status(404).json({ message: 'Semester not found' });
    }

    const subjectExists = await Subject.findById(subject);
    if (!subjectExists) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    // Verify subject belongs to the semester
    if (subjectExists.semester.toString() !== semester) {
      return res.status(400).json({ 
        message: 'Subject does not belong to the selected semester' 
      });
    }

    // Upload file to Cloudinary
    const result = await uploadToCloudinary(
      req.file.buffer,
      `${title}_${Date.now()}.pdf`
    );

    // Create question paper record
    const questionPaper = await QuestionPaper.create({
      title,
      semester,
      subject,
      year: parseInt(year),
      fileUrl: result.secure_url,
      uploadedBy: req.user._id,
      approved: true, // Admin uploads are auto-approved
      downloadCount: 0,
    });

    // Populate all fields
    await questionPaper.populate([
      { path: 'uploadedBy', select: 'name email' },
      { path: 'semester', select: 'name number' },
      { path: 'subject', select: 'name code' },
    ]);

    res.status(201).json({
      success: true,
      message: 'Question paper uploaded successfully',
      data: questionPaper,
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ 
      message: error.message || 'Error uploading question paper' 
    });
  }
};

// @desc    Upload a PYQ (Student) - legacy support (kept for backward compatibility)
// @route   POST /api/question-papers/upload
// @access  Private/Student
export const uploadQuestionPaper = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a PDF file' });
    }

    const { title, subject, year } = req.body;

    if (!title || !subject || !year) {
      return res.status(400).json({ 
        message: 'Please provide title, subject, and year' 
      });
    }

    // For student uploads, we can still accept string subject name for backward compatibility
    // But ideally students should use the admin upload endpoint structure
    // This is kept for legacy support
    return res.status(400).json({ 
      message: 'Please use the admin upload endpoint or contact administrator' 
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ 
      message: error.message || 'Error uploading question paper' 
    });
  }
};

// @desc    Get all approved PYQs (Student) - with filtering
// @route   GET /api/question-papers
// @access  Private/Student
export const getApprovedQuestionPapers = async (req, res) => {
  try {
    const { semester, subject, year } = req.query;
    const filter = { approved: true };

    if (semester) {
      filter.semester = semester;
    }
    if (subject) {
      filter.subject = subject;
    }
    if (year) {
      filter.year = parseInt(year);
    }

    const questionPapers = await QuestionPaper.find(filter)
      .populate('uploadedBy', 'name email')
      .populate('semester', 'name number')
      .populate('subject', 'name code')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: questionPapers.length,
      data: questionPapers,
    });
  } catch (error) {
    res.status(500).json({ 
      message: error.message || 'Error fetching question papers' 
    });
  }
};

// @desc    Get single PYQ by ID
// @route   GET /api/question-papers/:id
// @access  Private
export const getQuestionPaperById = async (req, res) => {
  try {
    const questionPaper = await QuestionPaper.findById(req.params.id)
      .populate('uploadedBy', 'name email')
      .populate('semester', 'name number')
      .populate('subject', 'name code');

    if (!questionPaper) {
      return res.status(404).json({ message: 'Question paper not found' });
    }

    // Students can only view approved papers
    if (req.user.role === 'student' && !questionPaper.approved) {
      return res.status(403).json({ 
        message: 'This question paper is pending approval' 
      });
    }

    res.status(200).json({
      success: true,
      data: questionPaper,
    });
  } catch (error) {
    res.status(500).json({ 
      message: error.message || 'Error fetching question paper' 
    });
  }
};

// @desc    Download PYQ (increment downloadCount)
// @route   GET /api/question-papers/:id/download
// @access  Private/Student
export const downloadQuestionPaper = async (req, res) => {
  try {
    const questionPaper = await QuestionPaper.findById(req.params.id);

    if (!questionPaper) {
      return res.status(404).json({ message: 'Question paper not found' });
    }

    // Students can only download approved papers
    if (req.user.role === 'student' && !questionPaper.approved) {
      return res.status(403).json({ 
        message: 'This question paper is pending approval' 
      });
    }

    // Increment download count
    questionPaper.downloadCount += 1;
    await questionPaper.save();

    res.status(200).json({
      success: true,
      message: 'Download count incremented',
      fileUrl: questionPaper.fileUrl,
      downloadCount: questionPaper.downloadCount,
    });
  } catch (error) {
    res.status(500).json({ 
      message: error.message || 'Error downloading question paper' 
    });
  }
};

// @desc    Get pending uploads (Admin)
// @route   GET /api/question-papers/pending
// @access  Private/Admin
export const getPendingQuestionPapers = async (req, res) => {
  try {
    const questionPapers = await QuestionPaper.find({ approved: false })
      .populate('uploadedBy', 'name email studentId')
      .populate('semester', 'name number')
      .populate('subject', 'name code')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: questionPapers.length,
      data: questionPapers,
    });
  } catch (error) {
    res.status(500).json({ 
      message: error.message || 'Error fetching pending question papers' 
    });
  }
};

// @desc    Approve PYQ (Admin)
// @route   PUT /api/question-papers/:id/approve
// @access  Private/Admin
export const approveQuestionPaper = async (req, res) => {
  try {
    const questionPaper = await QuestionPaper.findById(req.params.id);

    if (!questionPaper) {
      return res.status(404).json({ message: 'Question paper not found' });
    }

    if (questionPaper.approved) {
      return res.status(400).json({ 
        message: 'Question paper is already approved' 
      });
    }

    questionPaper.approved = true;
    await questionPaper.save();

    await questionPaper.populate([
      { path: 'uploadedBy', select: 'name email' },
      { path: 'semester', select: 'name number' },
      { path: 'subject', select: 'name code' },
    ]);

    res.status(200).json({
      success: true,
      message: 'Question paper approved successfully',
      data: questionPaper,
    });
  } catch (error) {
    res.status(500).json({ 
      message: error.message || 'Error approving question paper' 
    });
  }
};

// @desc    Reject PYQ (Admin)
// @route   DELETE /api/question-papers/:id/reject
// @access  Private/Admin
export const rejectQuestionPaper = async (req, res) => {
  try {
    const questionPaper = await QuestionPaper.findById(req.params.id);

    if (!questionPaper) {
      return res.status(404).json({ message: 'Question paper not found' });
    }

    // Delete file from Cloudinary
    try {
      const publicId = questionPaper.fileUrl.split('/').slice(-2).join('/').replace(/\.[^/.]+$/, '');
      await cloudinary.uploader.destroy(`college-pyq/${publicId}`, {
        resource_type: 'raw',
      });
    } catch (cloudinaryError) {
      console.error('Error deleting from Cloudinary:', cloudinaryError);
      // Continue with deletion even if Cloudinary deletion fails
    }

    // Delete from database
    await QuestionPaper.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Question paper rejected and deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ 
      message: error.message || 'Error rejecting question paper' 
    });
  }
};
