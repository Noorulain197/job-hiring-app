"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import {
  BarChart3,
  Briefcase,
  Users,
  Mail,
  Phone,
  ExternalLink,
  Calendar,
  MapPin,
  DollarSign,
  BookOpen,
} from "lucide-react"

export default function DashboardPage() {
  const [email, setEmail] = useState("")
  const [dashboardData, setDashboardData] = useState({ jobs: [], applications: [] })
  const [loading, setLoading] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState("all")
  const { toast } = useToast()

  const fetchDashboardData = async () => {
    if (!email) return

    setLoading(true)
    try {
      const response = await fetch(`/api/dashboard?email=${encodeURIComponent(email)}`)
      const data = await response.json()
      setDashboardData(data)
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
      toast({
        title: "Error",
        description: "Failed to load dashboard data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const updateApplicationStatus = async (applicationId, newStatus) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        toast({
          title: "Status Updated",
          description: "Application status has been updated successfully.",
        })
        fetchDashboardData()
      } else {
        throw new Error("Failed to update status")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update application status",
        variant: "destructive",
      })
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "reviewed":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "hired":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getJobTypeColor = (jobType) => {
    switch (jobType) {
      case "full-time":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "part-time":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "contract":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const formatJobType = (jobType) => {
    return jobType
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  const filteredApplications = dashboardData.applications.filter((app) =>
    selectedStatus === "all" ? true : app.status === selectedStatus,
  )

  const stats = {
    totalJobs: dashboardData.jobs.length,
    totalApplications: dashboardData.applications.length,
    newApplications: dashboardData.applications.filter((app) => app.status === "new").length,
    hiredCandidates: dashboardData.applications.filter((app) => app.status === "hired").length,
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Employer Dashboard</h1>
          <p className="text-xl text-muted-foreground text-pretty">Manage your job postings and applications</p>
        </div>

        {!email ? (
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>Access Dashboard</CardTitle>
              <CardDescription>Enter your email to view your posted jobs and applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      fetchDashboardData()
                    }
                  }}
                />
                <Button onClick={fetchDashboardData} disabled={!email || loading} className="w-full">
                  {loading ? "Loading..." : "Access Dashboard"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Jobs</p>
                      <p className="text-2xl font-bold">{stats.totalJobs}</p>
                    </div>
                    <Briefcase className="h-8 w-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Applications</p>
                      <p className="text-2xl font-bold">{stats.totalApplications}</p>
                    </div>
                    <Users className="h-8 w-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">New Applications</p>
                      <p className="text-2xl font-bold">{stats.newApplications}</p>
                    </div>
                    <Mail className="h-8 w-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Hired</p>
                      <p className="text-2xl font-bold">{stats.hiredCandidates}</p>
                    </div>
                    <BarChart3 className="h-8 w-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="jobs" className="space-y-6">
              <TabsList>
                <TabsTrigger value="jobs">My Jobs ({stats.totalJobs})</TabsTrigger>
                <TabsTrigger value="applications">Applications ({stats.totalApplications})</TabsTrigger>
              </TabsList>

              <TabsContent value="jobs" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {dashboardData.jobs.map((job) => (
                    <Card key={job._id}>
                      <CardHeader>
                        <CardTitle className="text-balance">{job.roleTitle}</CardTitle>
                        <CardDescription>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {job.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />
                              {job.salaryRange}
                            </div>
                            <Badge className={getJobTypeColor(job.jobType)}>{formatJobType(job.jobType)}</Badge>
                          </div>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4 text-pretty">
                          {job.description.length > 150 ? `${job.description.substring(0, 150)}...` : job.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {job.requiredSkills.slice(0, 3).map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {job.requiredSkills.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{job.requiredSkills.length - 3} more
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-sm text-muted-foreground">
                            Applications: {dashboardData.applications.filter((app) => app.jobId._id === job._id).length}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Posted: {new Date(job.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {dashboardData.jobs.length === 0 && (
                  <div className="text-center py-12">
                    <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No jobs posted yet</h3>
                    <p className="text-muted-foreground mb-4">Start by posting your first job opening</p>
                    <Button onClick={() => (window.location.href = "/post-job")}>Post a Job</Button>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="applications" className="space-y-6">
                <div className="flex items-center gap-4">
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Applications</SelectItem>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="reviewed">Reviewed</SelectItem>
                      <SelectItem value="hired">Hired</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  {filteredApplications.map((application) => (
                    <Card key={application._id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{application.name}</CardTitle>
                            <CardDescription className="text-balance">
                              Applied for: {application.jobId.roleTitle}
                            </CardDescription>
                          </div>
                          <Badge className={getStatusColor(application.status)}>
                            {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-4 w-4" />
                            <a href={`mailto:${application.email}`} className="text-primary hover:underline">
                              {application.email}
                            </a>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-4 w-4" />
                            <a href={`tel:${application.phone}`} className="text-primary hover:underline">
                              {application.phone}
                            </a>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="h-4 w-4" />
                            Applied: {new Date(application.createdAt).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <ExternalLink className="h-4 w-4" />
                            <a
                              href={application.cvLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline"
                            >
                              View CV/Resume
                            </a>
                          </div>
                        </div>

                        {application.coursesTaken && application.coursesTaken.length > 0 && (
                          <div className="mb-4">
                            <div className="flex items-center gap-2 mb-2">
                              <BookOpen className="h-4 w-4" />
                              <span className="text-sm font-medium">Completed Courses</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {application.coursesTaken.map((course) => (
                                <Badge key={course._id} variant="outline" className="text-xs">
                                  {course.title}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="mb-4 bg-transparent">
                              View Cover Note
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Cover Note from {application.name}</DialogTitle>
                              <DialogDescription>Application for {application.jobId.roleTitle}</DialogDescription>
                            </DialogHeader>
                            <div className="mt-4">
                              <p className="text-pretty leading-relaxed">{application.coverNote}</p>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <div className="flex gap-2">
                          <Select
                            value={application.status}
                            onValueChange={(value) => updateApplicationStatus(application._id, value)}
                          >
                            <SelectTrigger className="w-40">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="new">New</SelectItem>
                              <SelectItem value="reviewed">Reviewed</SelectItem>
                              <SelectItem value="hired">Hired</SelectItem>
                              <SelectItem value="rejected">Rejected</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredApplications.length === 0 && (
                  <div className="text-center py-12">
                    <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No applications found</h3>
                    <p className="text-muted-foreground">
                      {selectedStatus === "all"
                        ? "No applications have been received yet"
                        : `No applications with status "${selectedStatus}"`}
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  )
}
