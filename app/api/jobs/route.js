import dbConnect from "../../../lib/mongodb"
import Job from "../../../models/Job"

export async function GET() {
  try {
    await dbConnect()
    const jobs = await Job.find({}).populate("recommendedCourses").sort({ createdAt: -1 })
    return Response.json(jobs)
  } catch (error) {
    return Response.json({ error: "Failed to fetch jobs" }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await dbConnect()
    const body = await request.json()
    const job = await Job.create(body)
    return Response.json(job, { status: 201 })
  } catch (error) {
    return Response.json({ error: "Failed to create job" }, { status: 500 })
  }
}
