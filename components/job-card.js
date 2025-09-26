"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, DollarSign, Building, BookOpen } from "lucide-react"
import Link from "next/link"

export default function JobCard({ job, showRecommendedCourses = true }) {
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

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-lg mb-2 text-balance">{job.roleTitle}</CardTitle>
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
          <Link href={`/apply?jobId=${job._id}`}>
            <Button>Apply</Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4 text-pretty leading-relaxed">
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

        {showRecommendedCourses && job.recommendedCourses && job.recommendedCourses.length > 0 && (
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
  )
}
