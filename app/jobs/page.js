"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Search, MapPin, DollarSign, Clock, Building, BookOpen, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function JobsPage() {
  const [jobs, setJobs] = useState([])
  const [filteredJobs, setFilteredJobs] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("all")
  const [jobTypeFilter, setJobTypeFilter] = useState("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchJobs()
  }, [])

  useEffect(() => {
    filterJobs()
  }, [jobs, searchTerm, locationFilter, jobTypeFilter])

  const fetchJobs = async () => {
    try {
      const response = await fetch("/api/jobs")
      const data = await response.json()
      setJobs(data)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching jobs:", error)
      setLoading(false)
    }
  }

  const filterJobs = () => {
    let filtered = jobs

    if (searchTerm) {
      filtered = filtered.filter(
        (job) =>
          job.roleTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.requiredSkills.some((skill) => skill.toLowerCase().includes(searchTerm.toLowerCase())) ||
          job.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (locationFilter !== "all") {
      filtered = filtered.filter((job) => job.location.includes(locationFilter))
    }

    if (jobTypeFilter !== "all") {
      filtered = filtered.filter((job) => job.jobType === jobTypeFilter)
    }

    setFilteredJobs(filtered)
  }

  const getAllLocations = () => {
    const locations = new Set()
    jobs.forEach((job) => {
      const city = job.location.split(",")[0].trim()
      locations.add(city)
    })
    return Array.from(locations)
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

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-muted-foreground">Loading jobs...</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Find Your Next Opportunity</h1>
          <p className="text-xl text-muted-foreground text-pretty">
            Discover jobs that match your skills and advance your career
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search jobs, companies, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {getAllLocations().map((location) => (
                  <SelectItem key={location} value={location}>
                    {location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="full-time">Full Time</SelectItem>
                <SelectItem value="part-time">Part Time</SelectItem>
                <SelectItem value="contract">Contract</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-6">
          {filteredJobs.map((job) => (
            <Card key={job._id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2 text-balance">{job.roleTitle}</CardTitle>
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <Building className="h-4 w-4" />
                      <span className="font-medium">{job.companyName}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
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
                  </div>
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline">View Details</Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-balance">{job.roleTitle}</DialogTitle>
                          <DialogDescription>
                            <div className="flex items-center gap-2 mt-2">
                              <Building className="h-4 w-4" />
                              <span className="font-medium">{job.companyName}</span>
                            </div>
                          </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-6">
                          <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-1 text-sm">
                              <MapPin className="h-4 w-4" />
                              {job.location}
                            </div>
                            <div className="flex items-center gap-1 text-sm">
                              <DollarSign className="h-4 w-4" />
                              {job.salaryRange}
                            </div>
                            <Badge className={getJobTypeColor(job.jobType)}>{formatJobType(job.jobType)}</Badge>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Job Description</h4>
                            <p className="text-muted-foreground text-pretty leading-relaxed">{job.description}</p>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-3">Required Skills</h4>
                            <div className="flex flex-wrap gap-2">
                              {job.requiredSkills.map((skill) => (
                                <Badge key={skill} variant="secondary">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          {job.recommendedCourses && job.recommendedCourses.length > 0 && (
                            <div>
                              <h4 className="font-semibold mb-3 flex items-center gap-2">
                                <BookOpen className="h-4 w-4" />
                                Recommended Courses
                              </h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {job.recommendedCourses.map((course) => (
                                  <Card key={course._id} className="border-dashed">
                                    <CardContent className="p-4">
                                      <h5 className="font-medium mb-1 text-balance">{course.title}</h5>
                                      <p className="text-sm text-muted-foreground mb-2 text-pretty">
                                        {course.description}
                                      </p>
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                          <Clock className="h-3 w-3" />
                                          {course.duration}
                                        </div>
                                        <Link href="/courses">
                                          <Button size="sm" variant="outline" className="text-xs bg-transparent">
                                            View Course
                                            <ExternalLink className="h-3 w-3 ml-1" />
                                          </Button>
                                        </Link>
                                      </div>
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="flex gap-3 pt-4 border-t">
                            <Link href={`/apply?jobId=${job._id}`} className="flex-1">
                              <Button className="w-full">Apply Now</Button>
                            </Link>
                            <Button variant="outline" className="flex-1 bg-transparent">
                              Save Job
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Link href={`/apply?jobId=${job._id}`}>
                      <Button>Apply</Button>
                    </Link>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-pretty leading-relaxed">
                  {job.description.length > 200 ? `${job.description.substring(0, 200)}...` : job.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.requiredSkills.slice(0, 4).map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {job.requiredSkills.length > 4 && (
                    <Badge variant="secondary" className="text-xs">
                      +{job.requiredSkills.length - 4} more
                    </Badge>
                  )}
                </div>

                {job.recommendedCourses && job.recommendedCourses.length > 0 && (
                  <div className="border-t pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Recommended Courses</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.recommendedCourses.slice(0, 2).map((course) => (
                        <Badge key={course._id} variant="outline" className="text-xs">
                          {course.title}
                        </Badge>
                      ))}
                      {job.recommendedCourses.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{job.recommendedCourses.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
