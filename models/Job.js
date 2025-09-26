import mongoose from "mongoose"

const JobSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
  },
  roleTitle: {
    type: String,
    required: true,
    trim: true,
  },
  location: {
    type: String,
    required: true,
    trim: true,
  },
  jobType: {
    type: String,
    enum: ["full-time", "part-time", "contract"],
    required: true,
  },
  salaryRange: {
    type: String,
    required: true,
  },
  requiredSkills: [
    {
      type: String,
      trim: true,
    },
  ],
  description: {
    type: String,
    required: true,
  },
  recommendedCourses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.models.Job || mongoose.model("Job", JobSchema)
