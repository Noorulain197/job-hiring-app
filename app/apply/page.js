"use client"

import { useState, useEffect, Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { User, FileText, BookOpen } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

function ApplyForm() {
  const [job, setJob] = useState(null)
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    coursesTaken: [],
    cvLink: "",
    coverNote: "",
  })
  const { toast } = useToast()
  const router = useRouter()
  const searchParams = useSearchParams()
  const jobId = searchParams.get("jobId")

  useEffect(() => {
    if (jobId) {
      fetchJobDetails()
    }
    fetchCourses()
  }, [jobId])

  const fetchJobDetails = async () => {
    try {
      const response = await fetch("/api/jobs")
      const jobs = await response.json()
      const selectedJob = jobs.find((j) => j._id === jobId)
      setJob(selectedJob)
    } catch (error) {
      console.error("Error fetching job details:", error)
    }
  }

  const fetchCourses = async () => {
    try {
      const response = await fetch("/api/courses")
      const data = await response.json()
      setCourses(data)
    } catch (error) {
      console.error("Error fetching courses:", error)
    }
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleCourseSelection = (courseId, checked) => {
    setFormData((prev) => ({
      ...prev,
      coursesTaken: checked ? [...prev.coursesTaken, courseId] : prev.coursesTaken.filter((id) => id !== courseId),
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const applicationData = {
        ...formData,
        jobId: jobId,
      }

      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(applicationData),
      })

      if (response.ok) {
        toast({
          title: "Application Submitted!",
          description: "Your application has been sent to the employer. Good luck!",
        })
        router.push("/jobs")
      } else {
        throw new Error("Failed to submit application")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit application. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = () => {
    return formData.name && formData.email && formData.phone && formData.cvLink && formData.coverNote
  }

  if (!jobId) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">No Job Selected</h1>
            <p className="text-muted-foreground mb-4">Please select a job to apply for.</p>
            <Button onClick={() => router.push("/jobs")}>Browse Jobs</Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Apply for Position</h1>
            {job && (
              <div className="bg-muted p-4 rounded-lg">
                <h2 className="text-xl font-semibold text-balance">{job.roleTitle}</h2>
                <p className="text-muted-foreground">
                  {job.companyName} • {job.location}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </CardTitle>
                <CardDescription>Tell us about yourself</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cvLink">CV/Resume Link *</Label>
                    <Input
                      id="cvLink"
                      type="url"
                      value={formData.cvLink}
                      onChange={(e) => handleInputChange("cvLink", e.target.value)}
                      placeholder="https://drive.google.com/file/d/your-cv-link"
                      required
                    />
                    <p className="text-sm text-muted-foreground">
                      Please provide a link to your CV/Resume (Google Drive, Dropbox, etc.)
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Courses Completed
                </CardTitle>
                <CardDescription>Select any relevant courses you've completed</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-64 overflow-y-auto">
                  {courses.map((course) => (
                    <div key={course._id} className="flex items-start space-x-2 p-3 border rounded-lg">
                      <Checkbox
                        id={course._id}
                        checked={formData.coursesTaken.includes(course._id)}
                        onCheckedChange={(checked) => handleCourseSelection(course._id, checked)}
                      />
                      <div className="flex-1">
                        <Label htmlFor={course._id} className="text-sm font-medium cursor-pointer text-balance">
                          {course.title}
                        </Label>
                        <p className="text-xs text-muted-foreground mt-1 text-pretty">{course.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="text-xs">
                            {course.level}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{course.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Cover Note
                </CardTitle>
                <CardDescription>Why are you interested in this position?</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="coverNote">Cover Note *</Label>
                  <Textarea
                    id="coverNote"
                    value={formData.coverNote}
                    onChange={(e) => handleInputChange("coverNote", e.target.value)}
                    placeholder="Tell us why you're interested in this role and what makes you a great fit..."
                    rows={6}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button onClick={handleSubmit} disabled={!isFormValid() || loading} className="flex-1">
                {loading ? "Submitting..." : "Submit Application"}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.push("/jobs")} className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ApplyPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ApplyForm />
    </Suspense>
  )
}
