import mongoose from 'mongoose';

const semesterSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a semester name'],
      trim: true,
      unique: true,
    },
    number: {
      type: Number,
      required: [true, 'Please add a semester number'],
      min: 1,
      max: 8,
      unique: true,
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
semesterSchema.index({ number: 1 });

const Semester = mongoose.model('Semester', semesterSchema);

export default Semester;

