import mongoose from "mongoose"

const ApplicationSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  coursesTaken: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
    },
  ],
  cvLink: {
    type: String,
    required: true,
    trim: true,
  },
  coverNote: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["new", "reviewed", "hired", "rejected"],
    default: "new",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.models.Application || mongoose.model("Application", ApplicationSchema)
