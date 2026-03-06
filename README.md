# Portfolio Website - Kasinaboina Venkata Eswar

A modern, professional, and fully responsive personal portfolio website built with Next.js and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean and professional UI with glass morphism effects
- **Fully Responsive**: Mobile-first design that works on all devices
- **Dark Mode**: Built-in dark mode with toggle functionality
- **Smooth Animations**: Subtle animations using Framer Motion
- **SEO Friendly**: Optimized metadata and semantic HTML
- **Fast Performance**: Built with Next.js 15 for optimal speed

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Language**: TypeScript
- **Font**: Inter (Google Fonts)

## 📦 Installation

1. Clone the repository or navigate to the project directory:
```bash
cd my_portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Customization

### Update Personal Information

Edit the following files to customize with your information:

1. **Hero Section** (`components/sections/Hero.tsx`):
   - Name, tagline, and description

2. **About Section** (`components/sections/About.tsx`):
   - Skills, technologies, and personal summary

3. **Education Section** (`components/sections/Education.tsx`):
   - Educational background and achievements

4. **Projects Section** (`components/sections/Projects.tsx`):
   - Add your projects with descriptions, tech stack, and links

5. **Contact Section** (`components/sections/Contact.tsx`):
   - Email, phone, and location
   - Update contact form submission logic

6. **Footer** (`components/sections/Footer.tsx`):
   - Social media links

### Add Your Resume

1. Export your resume as a PDF file
2. Name it `resume.pdf`
3. Place it in the `/public` folder

### Add Profile Image

Replace the placeholder in `components/sections/Hero.tsx`:
1. Add your image to `/public/images/profile.jpg`
2. Update the Hero component to use the image with Next.js Image component

### Add Project Images

1. Add project screenshots to `/public/images/`
2. Update the `projects` array in `components/sections/Projects.tsx`

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Go to [vercel.com](https://vercel.com)

3. Click "Import Project"

4. Select your repository

5. Vercel will automatically detect Next.js and deploy

**Or use Vercel CLI:**

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Go to [netlify.com](https://netlify.com)

3. Drag and drop the `.next` folder or connect your GitHub repository

4. Set build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`

**Or use Netlify CLI:**

```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 📁 Project Structure

```
my_portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/
│   │   └── Navbar.tsx      # Navigation bar
│   ├── sections/
│   │   ├── Hero.tsx        # Hero section
│   │   ├── About.tsx       # About section
│   │   ├── Education.tsx   # Education section
│   │   ├── Projects.tsx    # Projects section
│   │   ├── Contact.tsx     # Contact section
│   │   └── Footer.tsx      # Footer
│   └── ThemeProvider.tsx   # Dark mode provider
├── public/
│   ├── images/             # Images and assets
│   └── resume.pdf          # Resume file
└── package.json
```

## 🎯 Sections

1. **Hero**: Introduction with name, role, and CTA buttons
2. **About**: Professional summary and skills showcase
3. **Education**: Educational background with timeline
4. **Projects**: Portfolio of projects with tech stacks
5. **Contact**: Contact form and information
6. **Footer**: Social links and closing message

## 🌈 Theme Colors

- **Primary**: Blue (#2563EB)
- **Secondary**: Indigo (#6366F1)
- **Accent**: Purple (#8B5CF6)
- **Light Mode Background**: Slate (#F8FAFC)
- **Dark Mode Background**: Slate (#0F172A)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🤝 Contact

- **Email**: venkataeswarkasinaboina@gmail.com
- **Phone**: +91 9908027917
- **Location**: Nandyal, Andhra Pradesh

Built with modern web technologies and best practices.
