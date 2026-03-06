# Customization Guide

This guide will help you customize the portfolio with your own information.

## 🎯 Quick Start Checklist

- [ ] Update personal information in Hero section
- [ ] Add your skills and experience in About section
- [ ] Update education details
- [ ] Add your projects
- [ ] Update contact information
- [ ] Add your resume PDF
- [ ] Add profile image (optional)
- [ ] Update social media links
- [ ] Customize colors and theme (optional)

---

## 1️⃣ Hero Section

**File:** `components/sections/Hero.tsx`

### What to Change:

```tsx
// Current:
<h1>Kasinaboina Venkata Eswar</h1>
<h2>Full Stack Developer | AI Enthusiast</h2>
<p>I build scalable web applications...</p>

// Change to YOUR information:
<h1>Your Full Name</h1>
<h2>Your Title | Your Specialty</h2>
<p>Your value proposition...</p>
```

### Adding Your Profile Image:

1. Add your image to `/public/images/profile.jpg`

2. Replace the placeholder in Hero.tsx (around line 85-100):

```tsx
// Remove the placeholder div and add:
<Image
  src="/images/profile.jpg"
  alt="Your Name"
  fill
  className="object-cover"
/>
```

3. Import Image at the top of the file:
```tsx
import Image from 'next/image';
```

---

## 2️⃣ About Section

**File:** `components/sections/About.tsx`

### Update Personal Summary:

Around line 62-73, update the text:

```tsx
<p>
  I'm currently a 2nd-year student at The Apollo University...
</p>
// Change to your story
```

### Update Skills:

Around line 10-40, modify the `skills` array:

```tsx
const skills = [
  {
    category: 'Your Skill Category',
    icon: HiCode, // Choose appropriate icon
    technologies: ['Tech1', 'Tech2', 'Tech3'],
  },
  // Add more skill categories
];
```

### Update Stats:

Around line 103-118, modify your stats:

```tsx
{ label: 'Years of Experience', value: '3+' },
{ label: 'Projects Completed', value: '20+' },
// etc.
```

---

## 3️⃣ Education Section

**File:** `components/sections/Education.tsx`

### Update Education Details:

Around line 6-21, modify the `education` array:

```tsx
const education = [
  {
    degree: 'Your Degree Name',
    institution: 'Your University',
    location: 'City, State/Country',
    year: 'Start Year - End Year',
    description: 'Brief description of your program...',
    highlights: [
      'Achievement 1',
      'Achievement 2',
      'Achievement 3',
    ],
  },
  // Add more education entries if needed
];
```

---

## 4️⃣ Projects Section

**File:** `components/sections/Projects.tsx`

### Add Your Projects:

Around line 6-60, replace with YOUR projects:

```tsx
const projects = [
  {
    title: 'Your Project Name',
    description: 'Brief description of what this project does and the problem it solves.',
    technologies: ['React', 'Node.js', 'MongoDB'], // Your tech stack
    github: 'https://github.com/yourusername/project-repo',
    demo: 'https://your-project-live-url.com',
    image: '/images/project1.jpg', // Optional: Add project screenshot
  },
  // Add more projects (minimum 3, maximum 6 recommended)
];
```

### Adding Project Images:

1. Take screenshots of your projects
2. Save them as `project1.jpg`, `project2.jpg`, etc. in `/public/images/`
3. Update the `image` field in each project object

---

## 5️⃣ Contact Section

**File:** `components/sections/Contact.tsx`

### Update Contact Information:

Around line 30-48, modify your contact details:

```tsx
const contactInfo = [
  {
    icon: HiMail,
    label: 'Email',
    value: 'your.email@example.com',
    href: 'mailto:your.email@example.com',
  },
  {
    icon: HiPhone,
    label: 'Phone',
    value: '+1 234 567 8900',
    href: 'tel:+12345678900',
  },
  {
    icon: HiLocationMarker,
    label: 'Location',
    value: 'Your City, Your State/Country',
    href: '#',
  },
];
```

### Contact Form Backend (Optional):

The form currently shows a success message. To actually send emails:

**Option 1: Use Formspree**
```tsx
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**Option 2: Use EmailJS**
1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Follow their React integration guide
3. Update the `handleSubmit` function

**Option 3: Use your own API**
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const response = await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
  // Handle response
};
```

---

## 6️⃣ Footer Section

**File:** `components/sections/Footer.tsx`

### Update Social Media Links:

Around line 7-30, update your social profiles:

```tsx
const socialLinks = [
  {
    name: 'LinkedIn',
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/your-profile/',
    color: 'hover:text-blue-600 dark:hover:text-blue-400',
  },
  {
    name: 'GitHub',
    icon: FaGithub,
    href: 'https://github.com/yourusername',
    color: 'hover:text-slate-900 dark:hover:text-white',
  },
  // Add or remove social links as needed
];
```

### Update Footer Message:

Around line 75, customize the message:

```tsx
<p>Built with ❤️ by Your Name</p>
```

---

## 7️⃣ Add Your Resume

1. Export your resume as a PDF file
2. Name it exactly: `resume.pdf`
3. Place it in the `/public` folder
4. The download button in the navbar will automatically work!

---

## 8️⃣ Update Page Metadata (SEO)

**File:** `app/layout.tsx`

Update around line 12-19:

```tsx
export const metadata: Metadata = {
  title: "Your Name - Your Title",
  description: "Portfolio of Your Name - Brief description of what you do",
  keywords: ["Your Skills", "Your Specialties", "etc."],
  authors: [{ name: "Your Full Name" }],
  openGraph: {
    title: "Your Name - Your Title",
    description: "Your portfolio description",
    type: "website",
  },
};
```

---

## 🎨 Customizing Theme Colors

**File:** `app/globals.css`

### Change Background Colors:

```css
:root {
  --background: #F8FAFC; /* Light mode bg */
  --foreground: #0F172A; /* Light mode text */
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0F172A; /* Dark mode bg */
    --foreground: #F8FAFC; /* Dark mode text */
  }
}
```

### Changing Accent Colors:

Throughout the components, you'll see classes like:
- `text-blue-600` → Change to `text-purple-600`, `text-green-600`, etc.
- `bg-blue-600` → Change to match
- `from-blue-600 to-indigo-600` → Update gradient colors

Common color options:
- Blue: `blue-600`
- Purple: `purple-600`
- Green: `green-600`
- Pink: `pink-600`
- Teal: `teal-600`

---

## 🔍 Testing Your Changes

After making changes:

1. **Save the file**
2. **Check the browser** - Next.js will auto-reload
3. **Check for errors** in the terminal
4. **Test on mobile** - Use browser dev tools (F12 → Toggle device toolbar)
5. **Test dark mode** - Click the theme toggle button

---

## 🚀 Common Customizations

### Adding a New Section

1. Create a new file in `components/sections/NewSection.tsx`
2. Build your component
3. Import it in `app/page.tsx`
4. Add it to the page and navbar

### Adding More Projects

Just add more objects to the `projects` array in `Projects.tsx`

### Changing Fonts

In `app/layout.tsx`, import different Google Fonts:

```tsx
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"],
});
```

### Removing Sections

1. Comment out or remove the import in `app/page.tsx`
2. Remove the section component from the page
3. Remove the link from `Navbar.tsx`

---

## 📱 Testing Responsiveness

Test on these sizes:
- Mobile: 375px, 414px
- Tablet: 768px, 1024px
- Desktop: 1280px, 1920px

Use Chrome DevTools:
1. Press F12
2. Click device toggle icon (Ctrl+Shift+M)
3. Select different devices

---

## ✅ Pre-Deployment Checklist

Before deploying, make sure you've:

- [ ] Updated all personal information
- [ ] Added your projects with working links
- [ ] Added your resume PDF
- [ ] Updated social media links
- [ ] Tested all links
- [ ] Checked mobile responsiveness
- [ ] Tested dark mode
- [ ] Updated page title and meta tags
- [ ] Removed placeholder text
- [ ] Tested contact form
- [ ] Fixed any console errors
- [ ] Optimized images

---

## 🆘 Need Help?

- Check the main [README.md](README.md) for setup instructions
- Review [DEPLOYMENT.md](DEPLOYMENT.md) for deployment help
- Check Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Check Tailwind CSS docs: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- Check Framer Motion docs: [framer.com/motion](https://www.framer.com/motion/)

---

**Happy customizing! 🎉**
