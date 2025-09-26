import dbConnect from "../../../lib/mongodb"
import Job from "../../../models/Job"
import Application from "../../../models/Application"

export async function GET(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const email = searchParams.get("email")

    if (!email) {
      return Response.json({ error: "Email parameter required" }, { status: 400 })
    }

    // Get jobs posted by this employer
    const jobs = await Job.find({ email }).sort({ createdAt: -1 })
    const jobIds = jobs.map((job) => job._id)

    // Get applications for these jobs
    const applications = await Application.find({ jobId: { $in: jobIds } })
      .populate("jobId")
      .populate("coursesTaken")
      .sort({ createdAt: -1 })

    return Response.json({ jobs, applications })
  } catch (error) {
    return Response.json({ error: "Failed to fetch dashboard data" }, { status: 500 })
  }
}
