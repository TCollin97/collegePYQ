import QuestionPaper from '../models/QuestionPaper.js';

export const createQuestionPaper = async (data) => {
  return await QuestionPaper.create(data);
};

export const getQuestionPapers = async (filters = {}) => {
  return await QuestionPaper.find(filters).populate('uploadedBy', 'name email');
};

export const getQuestionPaperById = async (id) => {
  return await QuestionPaper.findById(id).populate('uploadedBy', 'name email');
};

export const updateQuestionPaper = async (id, data) => {
  return await QuestionPaper.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const deleteQuestionPaper = async (id) => {
  return await QuestionPaper.findByIdAndDelete(id);
};

export const incrementDownloads = async (id) => {
  return await QuestionPaper.findByIdAndUpdate(
    id,
    { $inc: { downloads: 1 } },
    { new: true }
  );
};



