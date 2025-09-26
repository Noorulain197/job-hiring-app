"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, BookOpen, Briefcase, Users, TrendingUp } from "lucide-react"
import Link from "next/link"
import CourseList from "@/components/course-list"
import JobCard from "@/components/job-card"

export default function HomePage() {
  const [featuredJobs, setFeaturedJobs] = useState([])
  const [featuredCourses, setFeaturedCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeaturedContent()
  }, [])

  const fetchFeaturedContent = async () => {
    try {
      const [jobsResponse, coursesResponse] = await Promise.all([fetch("/api/jobs"), fetch("/api/courses")])

      const jobs = await jobsResponse.json()
      const courses = await coursesResponse.json()

      setFeaturedJobs(jobs.slice(0, 3))
      setFeaturedCourses(courses.slice(0, 3))
      setLoading(false)
    } catch (error) {
      console.error("Error fetching featured content:", error)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">SkillBridge</h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
              Connect talent with opportunity through skill development
            </p>
            <p className="text-lg text-muted-foreground mb-12 text-pretty leading-relaxed">
              The platform where job seekers enhance their skills and employers find qualified candidates. Bridge the
              gap between learning and earning with our integrated approach to career development.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link href="/courses">
                <Button size="lg" className="w-full sm:w-auto">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Browse Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/jobs">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  <Briefcase className="mr-2 h-5 w-5" />
                  Find Jobs
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/post-job">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  <Users className="mr-2 h-5 w-5" />
                  Post Job
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground mb-2">500+</div>
                <div className="text-muted-foreground">Active Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground mb-2">50+</div>
                <div className="text-muted-foreground">Skill Courses</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground mb-2">1000+</div>
                <div className="text-muted-foreground">Success Stories</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">How SkillBridge Works</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              A simple three-step process to advance your career
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-balance">Learn Skills</CardTitle>
                <CardDescription className="text-pretty">
                  Choose from our comprehensive course catalog to develop in-demand skills
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-balance">Find Opportunities</CardTitle>
                <CardDescription className="text-pretty">
                  Discover jobs that match your newly acquired skills and career goals
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-balance">Advance Career</CardTitle>
                <CardDescription className="text-pretty">
                  Land your dream job and continue growing with ongoing skill development
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Featured Opportunities
              </h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Discover top job openings from leading companies
              </p>
            </div>
            <Link href="/jobs">
              <Button variant="outline" className="bg-transparent">
                View All Jobs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-4 bg-muted rounded w-full mb-2"></div>
                    <div className="h-4 bg-muted rounded w-2/3"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {featuredJobs.map((job) => (
                <JobCard key={job._id} job={job} showRecommendedCourses={false} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Popular Courses</h2>
              <p className="text-xl text-muted-foreground text-pretty">Build skills that employers are looking for</p>
            </div>
            <Link href="/courses">
              <Button variant="outline" className="bg-transparent">
                View All Courses
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-4 bg-muted rounded w-full mb-2"></div>
                    <div className="h-4 bg-muted rounded w-2/3"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <CourseList limit={3} showFilters={false} />
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready to Bridge Your Skills Gap?</h2>
              <p className="text-xl mb-8 text-pretty opacity-90">
                Join thousands of professionals who have advanced their careers through SkillBridge
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/courses">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    Start Learning Today
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  >
                    Employer Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
