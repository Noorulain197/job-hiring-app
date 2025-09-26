import dbConnect from "../../../lib/mongodb"
import Application from "../../../models/Application"

export async function GET(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const jobId = searchParams.get("jobId")

    const query = jobId ? { jobId } : {}
    const applications = await Application.find(query)
      .populate("jobId")
      .populate("coursesTaken")
      .sort({ createdAt: -1 })

    return Response.json(applications)
  } catch (error) {
    return Response.json({ error: "Failed to fetch applications" }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await dbConnect()
    const body = await request.json()
    const application = await Application.create(body)
    return Response.json(application, { status: 201 })
  } catch (error) {
    return Response.json({ error: "Failed to create application" }, { status: 500 })
  }
}
