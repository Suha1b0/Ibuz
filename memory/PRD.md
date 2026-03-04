# Ibuz Software Company Website - Product Requirements Document

## Project Overview
**Project Name:** Ibuz Software Company Website
**Start Date:** March 4, 2026
**Status:** MVP Complete (Frontend with Mock Data)

## Original Problem Statement
Build an attractive and responsive website for Ibuz, a small startup software company offering:
- Website Development
- App Development  
- IT Software Consultation

**Requirements:**
- Responsive design (desktop and mobile)
- Professional and friendly tone
- Deep blue with cyan accents matching company logo
- Modern, conversion-optimized landing page

## User Personas
1. **Potential Clients** - Business owners looking for software development services
2. **Job Seekers** - Developers/designers interested in joining the team
3. **Partners** - Companies looking for collaboration opportunities

## Core Requirements (Static)

### Design Requirements
- Color Scheme: Deep blue (#0f172a, #1e293b) with cyan accents (#06b6d4, #0891b2)
- Typography: Inter font family for modern, clean look
- Mobile-first responsive design
- Smooth scrolling and animations
- Professional imagery from Unsplash

### Website Sections
1. **Header** - Fixed navigation with logo and menu
2. **Hero** - Eye-catching banner with CTA buttons
3. **Services** - Three main services with feature cards
4. **Portfolio** - Featured projects showcase (4 projects)
5. **About** - Company information with stats
6. **Team** - Team member profiles (4 members)
7. **Testimonials** - Client reviews (3 testimonials)
8. **Contact** - Contact form and information
9. **Footer** - Links, social media, copyright

## What's Been Implemented ✅

### Phase 1: Frontend with Mock Data (March 4, 2026)
- ✅ Complete responsive website structure
- ✅ All 9 sections implemented with Shadcn UI components
- ✅ Mock data structure in `/app/frontend/src/mock/data.js`
- ✅ Company logo integration
- ✅ Professional images from Unsplash (12 images total)
- ✅ Mobile responsive design (tested at 375px width)
- ✅ Smooth scroll navigation
- ✅ Interactive elements (buttons, forms, hover effects)
- ✅ Contact form with client-side validation
- ✅ Toast notifications for form submission
- ✅ Fixed header with scroll behavior
- ✅ Scroll-to-top button

### Technical Stack
**Frontend:**
- React 19
- Tailwind CSS
- Shadcn UI components
- Lucide React icons
- React Router DOM

**Components Created:**
- `/app/frontend/src/components/Header.jsx`
- `/app/frontend/src/components/Hero.jsx`
- `/app/frontend/src/components/Services.jsx`
- `/app/frontend/src/components/Portfolio.jsx`
- `/app/frontend/src/components/About.jsx`
- `/app/frontend/src/components/Team.jsx`
- `/app/frontend/src/components/Testimonials.jsx`
- `/app/frontend/src/components/Contact.jsx`
- `/app/frontend/src/components/Footer.jsx`

## Prioritized Backlog

### P0 - Backend Development (Next Phase)
- [ ] MongoDB models for:
  - Contact form submissions
  - Newsletter subscriptions
  - Project inquiries
- [ ] API endpoints:
  - POST `/api/contact` - Handle contact form submissions
  - GET `/api/portfolio` - Fetch portfolio items
  - GET `/api/testimonials` - Fetch testimonials
  - GET `/api/team` - Fetch team members
- [ ] Email notification system for contact form
- [ ] Admin panel for content management

### P1 - Enhanced Features
- [ ] Blog section for company updates
- [ ] Case study detail pages
- [ ] Client login portal
- [ ] Newsletter subscription
- [ ] Live chat integration
- [ ] SEO optimization
- [ ] Analytics integration (Google Analytics)

### P2 - Nice to Have
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Advanced animations
- [ ] Video testimonials
- [ ] Interactive portfolio filters
- [ ] Career/Jobs section

## Next Tasks
1. ✅ Create frontend MVP with mock data
2. 📋 Get user approval on design and functionality
3. 🎯 Backend API development and database integration
4. 🧪 End-to-end testing
5. 🚀 Production deployment

## API Contracts (To Be Implemented)

### Contact Form Submission
```
POST /api/contact
Body: {
  name: string,
  email: string,
  phone: string (optional),
  subject: string,
  message: string
}
Response: { success: boolean, message: string }
```

### Portfolio Items
```
GET /api/portfolio
Response: { projects: Array<Project> }
```

### Testimonials
```
GET /api/testimonials
Response: { testimonials: Array<Testimonial> }
```

### Team Members
```
GET /api/team
Response: { team: Array<TeamMember> }
```

## Notes
- All data currently served from mock file
- Form submissions log to console (frontend only)
- Backend integration will replace mock data imports
- Images hosted on Unsplash (consider CDN for production)
