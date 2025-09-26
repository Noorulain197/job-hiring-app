import dbConnect from "../../../../lib/mongodb"
import Application from "../../../../models/Application"

export async function PATCH(request, { params }) {
  try {
    await dbConnect()
    const { id } = params
    const body = await request.json()

    const application = await Application.findByIdAndUpdate(id, body, { new: true })
      .populate("jobId")
      .populate("coursesTaken")

    if (!application) {
      return Response.json({ error: "Application not found" }, { status: 404 })
    }

    return Response.json(application)
  } catch (error) {
    return Response.json({ error: "Failed to update application" }, { status: 500 })
  }
}
