import mongoose from 'mongoose';

const careerSchema = new mongoose.Schema({
  careerId:     { type: String, required: true, unique: true },
  title:        { type: String, required: true },
  department:   String,
  location:     String,
  type:         { type: String, default: 'Full-time' },
  salary:       String,
  description:  String,
  requirements: [String],
  tag:          String,
  tagColor:     String,
  status:       { type: String, default: 'active' },
}, { timestamps: true });

export default mongoose.model('Career', careerSchema);