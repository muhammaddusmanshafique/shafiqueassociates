# M. Shafique Associates - Company Website

A modern, full-featured company website built with Next.js, featuring a content management system, contact form management, and admin panel.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [API Documentation](#api-documentation)
- [Sanity CMS](#sanity-cms)
- [Admin Panel](#admin-panel)
- [Deployment](#deployment)
- [Development](#development)

## 🎯 Overview

This is a professional company website for M. Shafique Associates, featuring:

- **Dynamic Content Management** via Sanity CMS
- **Contact Form System** with PostgreSQL database storage
- **Admin Panel** for managing contact submissions
- **Email Notifications** via Nodemailer
- **Responsive Design** with modern UI/UX
- **SEO Optimization** with Next.js SEO

## ✨ Features

### Public Features
- **Homepage** with hero section, services, projects showcase
- **About Us** page with company information
- **Services** page displaying company services
- **Projects** portfolio with detailed project pages
- **Team** page showcasing team members
- **Blog** section with blog posts and categories
- **Contact Form** with validation and duplicate submission prevention
- **FAQ** section
- **Client Testimonials** and logo carousel
- **WhatsApp Integration** for quick contact

### Admin Features
- **Contact Submission Management** - View, filter, and manage all submissions
- **Status Tracking** - Track submission status (new, read, replied, archived)
- **Email Replies** - Send email replies directly from admin panel
- **Reply History** - View all replies sent for each submission
- **Submission Filtering** - Filter by status (all, new, read, replied, archived)
- **Delete Submissions** - Remove unwanted submissions

## 🛠 Tech Stack

### Frontend
- **Next.js 13.4.3** - React framework with App Router
- **React 18.2.0** - UI library
- **TypeScript 5.2.2** - Type safety
- **Tailwind CSS 3.3.2** - Styling
- **Framer Motion 10.16.2** - Animations
- **React Hot Toast 2.4.1** - Notifications
- **Formik 2.2.9** - Form management
- **Zod 3.21.4** - Schema validation

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **PostgreSQL** (Neon DB) - Database for contact submissions
- **Nodemailer 6.9.2** - Email sending
- **Sanity CMS 3.8.3** - Headless CMS for content

### Additional Libraries
- **Anime.js** - Advanced animations
- **React Scroll** - Smooth scrolling
- **React Share** - Social sharing
- **Lucide React** - Icons
- **React Responsive Carousel** - Image carousels

## 📁 Project Structure

```
FYPPROJECT/
├── public/                 # Static assets (images, logos)
├── sanity/                # Sanity CMS configuration
│   ├── schema.ts          # Sanity schema definitions
│   ├── lib/              # Sanity utilities
│   └── *.ts              # Content type schemas
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── admin/        # Admin panel page
│   │   ├── api/          # API routes
│   │   │   ├── admin/    # Admin API endpoints
│   │   │   └── contact/  # Contact form API
│   │   ├── blogs/        # Blog pages
│   │   ├── projects/     # Project pages
│   │   ├── services/     # Services page
│   │   ├── team/         # Team page
│   │   ├── contact/      # Contact page
│   │   ├── config/       # Configuration files
│   │   └── lib/          # App utilities
│   ├── components/       # React components
│   │   ├── admin/        # Admin panel components
│   │   ├── layout/       # Layout components (header, footer)
│   │   ├── shares/       # Shared page sections
│   │   ├── ui/           # Reusable UI components
│   │   └── views/        # Page view components
│   ├── lib/              # Library utilities
│   │   └── db.ts         # Database connection & initialization
│   ├── styles/           # Global styles
│   └── utils/            # Utility functions
├── sql-init.sql          # Database initialization script
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript configuration
├── next.config.js        # Next.js configuration
└── tailwind.config.js    # Tailwind configuration
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** or **yarn** or **pnpm**
- **PostgreSQL Database** (Neon DB recommended)
- **Gmail Account** (for email functionality)
- **Sanity Account** (for CMS)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FYPPROJECT
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory (see [Environment Variables](#environment-variables))

4. **Initialize the database**
   Run the SQL initialization script or let the app auto-initialize on first run

5. **Run the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔐 Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Database Configuration (PostgreSQL - Neon DB)
DATABASE_URL=postgresql://user:password@host:port/database?sslmode=require

# Email Configuration (Gmail)
EMAIL=your-email@gmail.com
EMAIL_PASS=your-app-specific-password

# Sanity CMS Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=your-sanity-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2023-07-29
SANITY_API_TOKEN=your-sanity-api-token
```

### Getting Gmail App Password

1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Go to App Passwords
4. Generate a new app password for "Mail"
5. Use this password in `EMAIL_PASS`

### Getting Sanity Credentials

1. Create a project at [sanity.io](https://sanity.io)
2. Get your Project ID from the Sanity dashboard
3. Create an API token with read/write permissions

## 🗄 Database Setup

### Option 1: Auto-initialization (Recommended)

The database tables are automatically created on first API request. No manual setup required.

### Option 2: Manual Setup

Run the SQL initialization script:

```bash
# Using psql
psql $DATABASE_URL -f sql-init.sql

# Or using Neon DB dashboard
# Copy and paste the contents of sql-init.sql
```

### Database Schema

#### `contact_submissions` Table
```sql
- id: SERIAL PRIMARY KEY
- name: VARCHAR(255) NOT NULL
- email: VARCHAR(255) NOT NULL
- phone: VARCHAR(50)
- subject: VARCHAR(500) NOT NULL
- message: TEXT NOT NULL
- status: VARCHAR(50) DEFAULT 'new'
- submitted_at: TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- read_at: TIMESTAMP
- created_at: TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- updated_at: TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

#### `contact_replies` Table
```sql
- id: SERIAL PRIMARY KEY
- submission_id: INTEGER REFERENCES contact_submissions(id) ON DELETE CASCADE
- message: TEXT NOT NULL
- sent_at: TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- sent_by: VARCHAR(255) DEFAULT 'Admin'
```

## 📡 API Documentation

### Contact Form API

#### `POST /api/contact`

Submit a contact form.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Inquiry",
  "message": "Hello, I have a question..."
}
```

**Response:**
```json
{
  "success": true,
  "id": 123,
  "message": "Contact form submitted successfully"
}
```

**Error Response (409 - Duplicate Submission):**
```json
{
  "message": "You have an existing unread inquiry...",
  "code": "DUPLICATE_SUBMISSION",
  "existingSubmissionId": 123
}
```

### Admin API

#### `GET /api/admin/submissions?status={status}`

Get all contact submissions, optionally filtered by status.

**Query Parameters:**
- `status` (optional): `all`, `new`, `read`, `replied`, `archived`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "123",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "subject": "Inquiry",
      "message": "Hello...",
      "status": "new",
      "submittedAt": "2024-01-01T00:00:00Z",
      "readAt": null,
      "replies": []
    }
  ]
}
```

#### `POST /api/admin/reply`

Send an email reply to a submission.

**Request Body:**
```json
{
  "id": 123,
  "replyMessage": "Thank you for your inquiry...",
  "recipientEmail": "john@example.com",
  "recipientName": "John Doe",
  "subject": "Re: Inquiry"
}
```

**Response:**
```json
{
  "success": true
}
```

#### `DELETE /api/admin/delete`

Delete a contact submission.

**Request Body:**
```json
{
  "id": 123
}
```

**Response:**
```json
{
  "success": true,
  "message": "Submission deleted successfully"
}
```

#### `PATCH /api/admin/update-status`

Update submission status.

**Request Body:**
```json
{
  "id": 123,
  "status": "read"
}
```

**Response:**
```json
{
  "success": true
}
```

## 🎨 Sanity CMS

This project uses Sanity CMS for content management. Content types include:

- **About Us** - Company information
- **Services** - Service offerings
- **Projects** - Project portfolio
- **Team Members** - Team information
- **Blogs** - Blog posts and articles
- **Blog Types** - Blog categories
- **Blog Writers** - Author information
- **Clients** - Client testimonials
- **FAQ** - Frequently asked questions
- **Experience Banner** - Experience statistics
- **Contact Submissions** - Contact form submissions (read-only in Sanity)

### Accessing Sanity Studio

1. Navigate to `/studio` in your browser
2. Or run: `npx sanity dev` (if configured)

### Content Management

All content is managed through Sanity Studio. Changes are reflected immediately on the website.

## 👨‍💼 Admin Panel

### Access

Navigate to: [http://localhost:3000/admin](http://localhost:3000/admin)

### Features

1. **View All Submissions**
   - See all contact form submissions in a card-based layout
   - View submission details including name, email, phone, subject, message, and timestamp

2. **Filter Submissions**
   - Filter by status:
     - **All** - Show all submissions
     - **New** - Unread submissions
     - **Read** - Read but not replied
     - **Replied** - Submissions with replies
     - **Archived** - Archived submissions

3. **Manage Submissions**
   - **Mark as Read** - Update status to "read"
   - **Send Reply** - Open reply modal to send email
   - **Archive** - Archive submissions
   - **Delete** - Permanently delete submissions

4. **Reply to Submissions**
   - Click "Reply" button on any submission
   - Enter reply message
   - Reply is sent via email and saved to database
   - Submission status automatically updates to "replied"

5. **View Reply History**
   - See all replies sent for each submission
   - View reply timestamp and sender

### Status Flow

```
new → read → replied → archived
```

## 🚢 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Add environment variables
   - Deploy

3. **Configure Environment Variables**
   - Add all variables from `.env.local` to Vercel dashboard
   - Ensure `DATABASE_URL` is set correctly

### Other Platforms

The project can be deployed to any platform supporting Next.js:
- **Netlify**
- **AWS Amplify**
- **Railway**
- **DigitalOcean App Platform**

### Build Command

```bash
npm run build
```

### Start Command

```bash
npm start
```

## 💻 Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

### Code Style

- TypeScript strict mode enabled
- ESLint configured with Next.js rules
- Path aliases: `@/*` for `src/*`

### Adding New Features

1. **New Page**: Add to `src/app/[page-name]/page.tsx`
2. **New Component**: Add to `src/components/`
3. **New API Route**: Add to `src/app/api/[route]/route.ts`
4. **New Sanity Schema**: Add to `sanity/` and register in `sanity/schema.ts`

## 🔒 Security Considerations

- Environment variables are never committed to version control
- Database credentials stored securely
- Email passwords use app-specific passwords
- API routes validate input data
- SQL injection prevention via parameterized queries
- Duplicate submission prevention

## 📝 License

See [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For issues and questions:
- Check existing issues
- Create a new issue with detailed description
- Contact the development team

## 🎯 Future Enhancements

Potential improvements:
- User authentication for admin panel
- Email templates customization
- Advanced analytics
- Multi-language support
- Dark mode
- Advanced search functionality
- Export submissions to CSV/PDF

---

**Built with ❤️ using Next.js and TypeScript**
"# project" 
"# project" 
# shafiqueassociates
