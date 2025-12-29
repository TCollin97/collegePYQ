import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a subject name'],
      trim: true,
    },
    code: {
      type: String,
      required: [true, 'Please add a subject code'],
      trim: true,
      uppercase: true,
    },
    semester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Semester',
      required: [true, 'Please add a semester'],
    },
    department: {
      type: String,
      required: [true, 'Please add a department'],
      trim: true,
    },
    credits: {
      type: Number,
      min: 1,
      max: 10,
    },
    description: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster searches
subjectSchema.index({ semester: 1, code: 1 });
subjectSchema.index({ department: 1, semester: 1 });

// Ensure unique subject code per semester
subjectSchema.index({ code: 1, semester: 1 }, { unique: true });

const Subject = mongoose.model('Subject', subjectSchema);

export default Subject;



