# Quick Setup Guide

A step-by-step guide to get the M. Shafique Associates website up and running.

## Prerequisites Checklist

- [ ] Node.js 18.x or higher installed
- [ ] npm, yarn, or pnpm installed
- [ ] PostgreSQL database (Neon DB account recommended)
- [ ] Gmail account (for email functionality)
- [ ] Sanity account (for CMS)

## Step-by-Step Setup

### 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd FYPPROJECT

# Install dependencies
npm install
```

### 2. Database Setup

#### Option A: Neon DB (Recommended)

1. Go to [neon.tech](https://neon.tech)
2. Create a free account
3. Create a new project
4. Copy the connection string (it looks like: `postgresql://user:pass@host/db?sslmode=require`)

#### Option B: Local PostgreSQL

1. Install PostgreSQL locally
2. Create a database
3. Connection string format: `postgresql://user:password@localhost:5432/dbname`

### 3. Email Setup (Gmail)

1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Enable **2-Step Verification**
3. Go to **Security** → **App Passwords**
4. Select **Mail** and **Other (Custom name)**
5. Enter "M. Shafique Associates" as the name
6. Copy the generated 16-character password

### 4. Sanity CMS Setup

1. Go to [sanity.io](https://sanity.io)
2. Create a free account
3. Create a new project
4. Note your **Project ID** from the dashboard
5. Go to **API** → **Tokens**
6. Create a new token with **Editor** permissions
7. Copy the token

### 5. Environment Variables

Create a `.env.local` file in the project root:

```env
# Database (from Step 2)
DATABASE_URL=postgresql://user:password@host/database?sslmode=require

# Email (from Step 3)
EMAIL=your-email@gmail.com
EMAIL_PASS=your-16-char-app-password

# Sanity (from Step 4)
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2023-07-29
SANITY_API_TOKEN=your-api-token
```

### 6. Initialize Database

The database will auto-initialize on first API request. However, you can manually initialize:

```bash
# Using psql (if installed)
psql $DATABASE_URL -f sql-init.sql

# Or use the Neon DB SQL editor
# Copy contents of sql-init.sql and run in the SQL editor
```

### 7. Run Development Server

```bash
npm run dev
```

### 8. Verify Installation

1. Open [http://localhost:3000](http://localhost:3000)
2. Check homepage loads correctly
3. Test contact form at `/contact`
4. Access admin panel at `/admin`
5. Check Sanity Studio at `/studio` (if configured)

## Troubleshooting

### Database Connection Issues

**Error:** `Connection refused` or `Database connection error`

**Solutions:**
- Verify `DATABASE_URL` is correct
- Check database is running (if local)
- Ensure SSL mode is set correctly for Neon DB
- Check firewall settings

### Email Not Sending

**Error:** `Invalid login` or `Authentication failed`

**Solutions:**
- Verify you're using an **App Password**, not your regular Gmail password
- Ensure 2-Step Verification is enabled
- Check `EMAIL` and `EMAIL_PASS` are correct
- Try generating a new app password

### Sanity CMS Not Loading

**Error:** `Project not found` or content not displaying

**Solutions:**
- Verify `NEXT_PUBLIC_SANITY_PROJECT_ID` is correct
- Check dataset name matches (usually "production")
- Ensure API token has correct permissions
- Verify content is published in Sanity Studio

### Build Errors

**Error:** TypeScript errors or build failures

**Solutions:**
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version: `node --version` (should be 18+)
- Clear `.next` folder: `rm -rf .next`
- Rebuild: `npm run build`

### Port Already in Use

**Error:** `Port 3000 is already in use`

**Solutions:**
- Use a different port: `npm run dev -- -p 3001`
- Kill the process using port 3000:
  ```bash
  # macOS/Linux
  lsof -ti:3000 | xargs kill -9
  
  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  ```

## Next Steps

After successful setup:

1. **Configure Sanity Content**
   - Add content in Sanity Studio
   - Create blog posts, projects, team members, etc.

2. **Customize Content**
   - Update company information
   - Add your logo and images
   - Customize colors and styles

3. **Test Features**
   - Submit a test contact form
   - Check admin panel functionality
   - Verify email notifications

4. **Deploy**
   - See [README.md](README.md) for deployment instructions
   - Set environment variables in your hosting platform

## Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run linter

# Database
psql $DATABASE_URL   # Connect to database
psql $DATABASE_URL -f sql-init.sql  # Initialize database

# Sanity
npx sanity dev       # Start Sanity Studio (if configured)
npx sanity deploy    # Deploy Sanity Studio
```

## Getting Help

- Check [README.md](README.md) for detailed documentation
- Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
- Check existing GitHub issues
- Contact the development team

---

**Setup completed successfully?** Great! You're ready to start developing. 🎉


