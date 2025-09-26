import dbConnect from "../../../lib/mongodb"
import Course from "../../../models/Course"

export async function GET() {
  try {
    await dbConnect()
    const courses = await Course.find({}).sort({ createdAt: -1 })
    return Response.json(courses)
  } catch (error) {
    return Response.json({ error: "Failed to fetch courses" }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await dbConnect()
    const body = await request.json()
    const course = await Course.create(body)
    return Response.json(course, { status: 201 })
  } catch (error) {
    return Response.json({ error: "Failed to create course" }, { status: 500 })
  }
}
