import dbConnect from "../lib/mongodb.js"
import Course from "../models/Course.js"
import Job from "../models/Job.js"
import Application from "../models/Application.js"

const sampleCourses = [
  {
    title: "React Fundamentals",
    description: "Learn the basics of React including components, state, and props",
    duration: "6 weeks",
    level: "Beginner",
    tags: ["React", "JavaScript", "Frontend"],
    curriculum: [
      { title: "Introduction to React", duration: "1 week" },
      { title: "Components and JSX", duration: "1 week" },
      { title: "State and Props", duration: "2 weeks" },
      { title: "Event Handling", duration: "1 week" },
      { title: "Final Project", duration: "1 week" },
    ],
  },
  {
    title: "Node.js Backend Development",
    description: "Build scalable backend applications with Node.js and Express",
    duration: "8 weeks",
    level: "Intermediate",
    tags: ["Node.js", "Express", "Backend", "API"],
    curriculum: [
      { title: "Node.js Basics", duration: "2 weeks" },
      { title: "Express Framework", duration: "2 weeks" },
      { title: "Database Integration", duration: "2 weeks" },
      { title: "Authentication", duration: "1 week" },
      { title: "Deployment", duration: "1 week" },
    ],
  },
  {
    title: "Python Data Science",
    description: "Master data analysis and machine learning with Python",
    duration: "12 weeks",
    level: "Advanced",
    tags: ["Python", "Data Science", "Machine Learning"],
    curriculum: [
      { title: "Python Basics", duration: "2 weeks" },
      { title: "NumPy and Pandas", duration: "3 weeks" },
      { title: "Data Visualization", duration: "2 weeks" },
      { title: "Machine Learning", duration: "4 weeks" },
      { title: "Final Project", duration: "1 week" },
    ],
  },
  {
    title: "UI/UX Design Principles",
    description: "Learn design thinking and create beautiful user interfaces",
    duration: "4 weeks",
    level: "Beginner",
    tags: ["Design", "UI", "UX", "Figma"],
    curriculum: [
      { title: "Design Fundamentals", duration: "1 week" },
      { title: "User Research", duration: "1 week" },
      { title: "Prototyping", duration: "1 week" },
      { title: "Design Systems", duration: "1 week" },
    ],
  },
  {
    title: "DevOps and Cloud Computing",
    description: "Deploy and manage applications in the cloud",
    duration: "10 weeks",
    level: "Advanced",
    tags: ["DevOps", "AWS", "Docker", "Kubernetes"],
    curriculum: [
      { title: "Cloud Fundamentals", duration: "2 weeks" },
      { title: "Docker Containers", duration: "2 weeks" },
      { title: "Kubernetes", duration: "3 weeks" },
      { title: "CI/CD Pipelines", duration: "2 weeks" },
      { title: "Monitoring", duration: "1 week" },
    ],
  },
]

const sampleJobs = [
  {
    companyName: "TechCorp",
    email: "hr@techcorp.com",
    roleTitle: "Frontend Developer",
    location: "San Francisco, CA",
    jobType: "full-time",
    salaryRange: "$80,000 - $120,000",
    requiredSkills: ["React", "JavaScript", "CSS"],
    description:
      "We're looking for a passionate frontend developer to join our team and build amazing user experiences.",
    recommendedCourses: [],
  },
  {
    companyName: "DataFlow Inc",
    email: "careers@dataflow.com",
    roleTitle: "Data Scientist",
    location: "New York, NY",
    jobType: "full-time",
    salaryRange: "$100,000 - $150,000",
    requiredSkills: ["Python", "Machine Learning", "SQL"],
    description: "Join our data science team to extract insights from large datasets and drive business decisions.",
    recommendedCourses: [],
  },
  {
    companyName: "StartupXYZ",
    email: "jobs@startupxyz.com",
    roleTitle: "Full Stack Developer",
    location: "Austin, TX",
    jobType: "contract",
    salaryRange: "$70 - $90/hour",
    requiredSkills: ["React", "Node.js", "MongoDB"],
    description: "Help us build the next generation of our platform with modern web technologies.",
    recommendedCourses: [],
  },
  {
    companyName: "DesignStudio",
    email: "hello@designstudio.com",
    roleTitle: "UX Designer",
    location: "Los Angeles, CA",
    jobType: "part-time",
    salaryRange: "$50,000 - $70,000",
    requiredSkills: ["Design", "Figma", "User Research"],
    description: "Create beautiful and intuitive user experiences for our clients' digital products.",
    recommendedCourses: [],
  },
  {
    companyName: "CloudTech",
    email: "recruiting@cloudtech.com",
    roleTitle: "DevOps Engineer",
    location: "Seattle, WA",
    jobType: "full-time",
    salaryRange: "$110,000 - $160,000",
    requiredSkills: ["AWS", "Docker", "Kubernetes"],
    description: "Manage our cloud infrastructure and help scale our applications to millions of users.",
    recommendedCourses: [],
  },
]

async function seedDatabase() {
  try {
    await dbConnect()

    // Clear existing data
    await Course.deleteMany({})
    await Job.deleteMany({})
    await Application.deleteMany({})

    // Insert courses
    const courses = await Course.insertMany(sampleCourses)
    console.log("Courses seeded:", courses.length)

    // Update jobs with recommended courses
    const updatedJobs = sampleJobs.map((job, index) => {
      const relatedCourses = courses.filter((course) => course.tags.some((tag) => job.requiredSkills.includes(tag)))
      return {
        ...job,
        recommendedCourses: relatedCourses.slice(0, 2).map((course) => course._id),
      }
    })

    // Insert jobs
    const jobs = await Job.insertMany(updatedJobs)
    console.log("Jobs seeded:", jobs.length)

    // Insert sample applications
    const sampleApplications = [
      {
        jobId: jobs[0]._id,
        name: "John Doe",
        email: "john@example.com",
        phone: "+1-555-0123",
        coursesTaken: [courses[0]._id],
        cvLink: "https://example.com/cv/john-doe.pdf",
        coverNote: "I'm excited about this frontend position and have completed relevant React training.",
        status: "new",
      },
      {
        jobId: jobs[1]._id,
        name: "Jane Smith",
        email: "jane@example.com",
        phone: "+1-555-0124",
        coursesTaken: [courses[2]._id],
        cvLink: "https://example.com/cv/jane-smith.pdf",
        coverNote: "My background in data science makes me a perfect fit for this role.",
        status: "reviewed",
      },
      {
        jobId: jobs[0]._id,
        name: "Mike Johnson",
        email: "mike@example.com",
        phone: "+1-555-0125",
        coursesTaken: [courses[0]._id, courses[3]._id],
        cvLink: "https://example.com/cv/mike-johnson.pdf",
        coverNote: "I have both development and design skills that would benefit your team.",
        status: "new",
      },
    ]

    const applications = await Application.insertMany(sampleApplications)
    console.log("Applications seeded:", applications.length)

    console.log("Database seeded successfully!")
  } catch (error) {
    console.error("Error seeding database:", error)
  }
}

seedDatabase()
