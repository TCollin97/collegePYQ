import mongoose from 'mongoose';

const questionPaperSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a title'],
      trim: true,
    },
    semester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Semester',
      required: [true, 'Please add a semester'],
    },
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      required: [true, 'Please add a subject'],
    },
    year: {
      type: Number,
      required: [true, 'Please add a year'],
      min: 1,
      max: 4,
    },
    fileUrl: {
      type: String,
      required: [true, 'Please add file URL'],
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    approved: {
      type: Boolean,
      default: false,
    },
    downloadCount: {
      type: Number,
      default: 0,
    },
    // Optional fields for better organization
    examType: {
      type: String,
      enum: ['midterm', 'final', 'quiz', 'assignment'],
      default: 'final',
    },
    academicYear: {
      type: String,
    },
    tags: [{
      type: String,
      trim: true,
    }],
  },
  {
    timestamps: true,
  }
);

// Index for faster searches
questionPaperSchema.index({ semester: 1, subject: 1, year: 1 });
questionPaperSchema.index({ approved: 1 });
questionPaperSchema.index({ uploadedBy: 1 });

const QuestionPaper = mongoose.model('QuestionPaper', questionPaperSchema);

export default QuestionPaper;

