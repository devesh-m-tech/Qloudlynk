import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  email:       { type: String, required: true },
  phone:       String,
  coverLetter: String,
  jobId:       String,
  jobTitle:    String,
  department:  String,
  resumePath:  String,
  status:      { type: String, default: 'applied' }, // applied | reviewing | rejected | hired
}, { timestamps: true });

export default mongoose.model('Application', applicationSchema);