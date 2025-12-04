# Alex Thompson - Designer Portfolio

![Portfolio Preview](https://imgix.cosmicjs.com/8e83c1c0-d125-11f0-b20e-1d251587b0cd-photo-1460925895917-afdab827c52f-1764861968218.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, responsive designer portfolio showcasing creative projects with a beautiful interface. Built with Next.js 16, TypeScript, and Cosmic CMS for seamless content management.

## ✨ Features

- 🎨 **Dynamic Project Showcase** - Grid layout with category filtering (Web Design, Branding, UI/UX, Print)
- 👤 **About Page** - Markdown-rendered bio with profile photo and skills display
- 📧 **Working Contact Form** - Functional email form with Resend integration
- 🎭 **Smooth Animations** - Framer Motion powered transitions
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ⚡ **Server-Side Rendering** - Optimized performance with Next.js 16 App Router
- 🖼️ **Image Optimization** - imgix integration for fast-loading, responsive images
- 🔍 **SEO Ready** - Proper meta tags and semantic HTML structure

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6931a7c23584465d0a2f735e&clone_repository=6931a8e53584465d0a2f737e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a portfolio for a designer with projects, about page, and contact form"

### Code Generation Prompt

> Based on the content model I created for "Create a portfolio for a designer with projects, about page, and contact form", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless CMS for content management
- **Framer Motion** - Animation library
- **React Markdown** - Markdown rendering for bio content
- **Resend** - Email API for contact form

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun installed
- A Cosmic account with bucket access
- Resend API key (for contact form functionality)

### Installation

1. Clone this repository
2. Install dependencies:

```bash
bun install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory with the following variables:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
RESEND_API_KEY=your-resend-api-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📚 Cosmic SDK Examples

### Fetching Projects

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all projects
const { objects: projects } = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Get single project by slug
const { object: project } = await cosmic.objects
  .findOne({ type: 'projects', slug: 'project-slug' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching About Page

```typescript
// Get about page content
const { objects } = await cosmic.objects
  .find({ type: 'about' })
  .props(['id', 'title', 'metadata'])
  .depth(1)

const aboutData = objects[0]
```

### Fetching Contact Form Settings

```typescript
// Get contact form configuration
const { objects } = await cosmic.objects
  .find({ type: 'contact-form' })
  .props(['id', 'metadata'])
  .depth(1)

const contactSettings = objects[0]
```

## 🌐 Cosmic CMS Integration

This portfolio is powered by Cosmic CMS, which provides:

- **Projects Content Type** - Store and manage portfolio projects with images, descriptions, categories, and URLs
- **About Content Type** - Singleton for designer bio, profile photo, and skills
- **Contact Form Settings** - Configure form title, success message, and email recipient

All content can be updated in real-time through the Cosmic dashboard at [https://www.cosmicjs.com/docs](https://www.cosmicjs.com/docs).

### Content Structure

**Projects:**
- Title, Description, Hero Image
- Category (Web Design, Branding, UI/UX, Print Design)
- Optional Project URL

**About:**
- Markdown Bio
- Profile Photo
- Skills Array (JSON)

**Contact Form:**
- Form Title
- Success Message
- Email Recipient

## 🚀 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Connect your repository
2. Add environment variables in Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
   - `RESEND_API_KEY`
3. Deploy!

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

1. Connect your repository
2. Add environment variables in Netlify dashboard
3. Deploy!

## 📧 Contact Form Setup

The contact form requires a Resend API key. To set this up:

1. Sign up for a free account at [Resend](https://resend.com)
2. Generate an API key from your dashboard
3. Add the API key to your environment variables as `RESEND_API_KEY`
4. Configure the email recipient in your Cosmic CMS contact form settings

## 📝 License

MIT License - feel free to use this portfolio template for your own projects!

<!-- README_END -->