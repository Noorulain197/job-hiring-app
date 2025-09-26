# SkillBridge - Job-Hiring + Courses Platform

A comprehensive platform that connects job seekers with opportunities through skill development, built with Next.js, React, Tailwind CSS, Shadcn UI, and MongoDB.

## Features

### 🎓 Course Management
- Browse comprehensive course catalog
- Search and filter by level, tags, and topics
- Detailed course information with curriculum
- Mark courses as completed
- Skill-based course recommendations

### 💼 Job Board
- Browse job opportunities from various companies
- Advanced search and filtering capabilities
- Job details with required skills and salary information
- Recommended courses based on job requirements
- Direct application process

### 📝 Job Posting (Employers)
- Post job openings with detailed requirements
- Select recommended courses for candidates
- Manage job postings and applications
- Track application status and candidate progress

### 📊 Employer Dashboard
- View posted jobs and application statistics
- Manage candidate applications
- Update application status (new/reviewed/hired/rejected)
- Access candidate information and completed courses

### 🔗 Skill-Job Matching
- Intelligent course recommendations based on job requirements
- Skills-based job matching for candidates
- Career path guidance through course completion

## Technology Stack

- **Frontend**: Next.js 14 (App Router), React 19, JavaScript
- **Styling**: Tailwind CSS v4, Shadcn UI Components
- **Database**: MongoDB with Mongoose ODM
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Notifications**: Sonner toast notifications

## Project Structure

\`\`\`
├── app/
│   ├── api/                    # API routes
│   │   ├── courses/           # Course CRUD operations
│   │   ├── jobs/              # Job CRUD operations
│   │   ├── applications/      # Application management
│   │   └── dashboard/         # Employer dashboard data
│   ├── courses/               # Course listing and details
│   ├── jobs/                  # Job board and job details
│   ├── post-job/              # Job posting form
│   ├── apply/                 # Job application form
│   ├── dashboard/             # Employer dashboard
│   ├── globals.css            # Global styles and theme
│   ├── layout.js              # Root layout with navigation
│   └── page.js                # Home page
├── components/
│   ├── ui/                    # Shadcn UI components
│   ├── navigation.js          # Main navigation component
│   ├── course-list.js         # Reusable course listing
│   └── job-card.js            # Reusable job card component
├── lib/
│   └── mongodb.js             # Database connection utility
├── models/
│   ├── Course.js              # Course data model
│   ├── Job.js                 # Job data model
│   └── Application.js         # Application data model
└── scripts/
    └── seed-data.js           # Database seeding script
\`\`\`

## Database Models

### Course
- Title, description, duration, level (Beginner/Intermediate/Advanced)
- Tags for skill categorization
- Curriculum with modules and durations

### Job
- Company information and job details
- Required skills and salary range
- Recommended courses based on skills
- Job type (full-time/part-time/contract)

### Application
- Candidate information and contact details
- Completed courses and CV link
- Cover note and application status
- Status tracking (new/reviewed/hired/rejected)

## Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB Atlas account or local MongoDB installation

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd skillbridge-app
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   \`\`\`env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skillbridge?retryWrites=true&w=majority
   \`\`\`

4. **Seed the database**
   \`\`\`bash
   node scripts/seed-data.js
   \`\`\`

5. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Deployment

### Vercel Deployment

1. **Push to GitHub**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Deploy to Vercel**
   - Connect your GitHub repository to Vercel
   - Add your `MONGODB_URI` environment variable in Vercel dashboard
   - Deploy automatically on push

3. **MongoDB Atlas Setup**
   - Create a MongoDB Atlas cluster
   - Whitelist Vercel's IP addresses (0.0.0.0/0 for simplicity)
   - Create a database user with read/write permissions
   - Use the connection string in your environment variables

### Environment Variables

Required environment variables for production:

\`\`\`env
MONGODB_URI=your_mongodb_connection_string
\`\`\`

## API Endpoints

### Courses
- `GET /api/courses` - Fetch all courses
- `POST /api/courses` - Create new course

### Jobs  
- `GET /api/jobs` - Fetch all jobs with populated recommended courses
- `POST /api/jobs` - Create new job posting

### Applications
- `GET /api/applications` - Fetch applications (optionally filtered by jobId)
- `POST /api/applications` - Submit new application
- `PATCH /api/applications/[id]` - Update application status

### Dashboard
- `GET /api/dashboard?email=employer@email.com` - Fetch employer's jobs and applications

## Key Features Implementation

### Skill-Based Matching
The platform intelligently matches courses to jobs based on required skills:
- Jobs include `requiredSkills` array
- Courses have `tags` for skill categorization  
- Recommended courses are populated based on matching tags
- Candidates can showcase completed courses in applications

### Application Management
Employers can track the complete application lifecycle:
- **New**: Fresh applications requiring review
- **Reviewed**: Applications that have been assessed
- **Hired**: Successful candidates
- **Rejected**: Declined applications

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Dark theme with professional color scheme
- Accessible components with proper ARIA labels
- Optimized for all screen sizes

## Sample Data

The application comes with pre-seeded sample data:
- 5 sample courses covering various skill levels
- 5 sample job postings from different companies
- 3 sample applications with different statuses
- Intelligent course-job matching based on skills

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation for common solutions
- Review the API endpoints for integration guidance
"# job-hiring-app" 
