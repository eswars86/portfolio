# Deployment Guide

This guide will help you deploy your portfolio website to various platforms.

## Prerequisites

- Your project code ready
- Git installed
- Node.js and npm installed
- A GitHub account (recommended)

---

## 🚀 Deploy to Vercel (Recommended)

Vercel is the easiest platform for deploying Next.js applications.

### Method 1: Using Vercel Website

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up or log in with your GitHub account
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"
   - Your site will be live in minutes!

### Method 2: Using Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```
   Follow the prompts and your site will be deployed!

### Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

---

## 🔷 Deploy to Netlify

### Method 1: Drag and Drop

1. **Build your project**
   ```bash
   npm run build
   ```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop your `.next` folder
   - Wait for deployment to complete

### Method 2: Git Integration

1. **Push to GitHub** (same as Vercel method)

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Set build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy"

### Method 3: Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login**
   ```bash
   netlify login
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

---

## 📊 Deploy to GitHub Pages

**Note:** GitHub Pages requires some additional configuration for Next.js.

1. **Install gh-pages**
   ```bash
   npm install gh-pages --save-dev
   ```

2. **Update package.json**
   Add these scripts:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d out"
   }
   ```

3. **Update next.config.ts**
   ```typescript
   const nextConfig = {
     output: 'export',
     images: {
       unoptimized: true,
     },
   };
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

---

## 🔵 Deploy to Railway

1. **Go to [railway.app](https://railway.app)**
2. Sign in with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your repository
6. Railway will auto-detect and deploy

---

## 🟢 Deploy to Render

1. **Go to [render.com](https://render.com)**
2. Sign up/log in
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Set:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
6. Click "Create Web Service"

---

## Environment Variables

If you add any environment variables (API keys, etc.), remember to:

1. **Local Development**
   - Create `.env.local` file
   - Add your variables
   - Never commit this file!

2. **Production**
   - Add environment variables in your platform's dashboard:
     - Vercel: Project Settings → Environment Variables
     - Netlify: Site Settings → Environment Variables
     - Others: Check their documentation

---

## Post-Deployment Checklist

- [ ] Test all sections (Home, About, Education, Projects, Contact)
- [ ] Verify all links work (social media, project links)
- [ ] Test dark mode toggle
- [ ] Check mobile responsiveness
- [ ] Test contact form
- [ ] Verify resume download link
- [ ] Check page load speed
- [ ] Test on different browsers
- [ ] Update meta tags and SEO information
- [ ] Add Google Analytics (optional)

---

## Updating Your Site

### Vercel/Netlify (Git Integration)

Just push to your repository:
```bash
git add .
git commit -m "Update content"
git push
```

Your site will automatically redeploy!

### Manual Deployment

Run the deploy command again:
```bash
vercel --prod
# or
netlify deploy --prod
```

---

## Custom Domain Setup

### General Steps

1. **Buy a domain** (from GoDaddy, Namecheap, Google Domains, etc.)

2. **Configure DNS**
   - Add A record pointing to your platform's IP
   - Or add CNAME record pointing to your site URL

3. **Update platform settings**
   - Add your custom domain in platform settings
   - Wait for SSL certificate to provision

### Vercel
- Easiest DNS setup
- Automatic SSL
- Follow in-dashboard instructions

### Netlify
- Similar to Vercel
- Automatic SSL
- DNS can be managed by Netlify

---

## Troubleshooting

### Build Fails
- Check Node.js version compatibility
- Verify all dependencies are installed
- Check for TypeScript errors
- Review build logs

### Page Not Found after Deployment
- Check output configuration
- Verify routing setup
- Check platform-specific configurations

### Images Not Loading
- Ensure images are in `/public` folder
- Check image paths are correct
- For GitHub Pages, set `images.unoptimized: true`

### Slow Load Times
- Optimize images
- Enable caching
- Check bundle size
- Use Next.js Image component

---

## Getting Help

- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Vercel Support**: [vercel.com/support](https://vercel.com/support)
- **Netlify Docs**: [docs.netlify.com](https://docs.netlify.com)
- **GitHub Discussions**: Create an issue in your repo

---

## Production Optimization Tips

1. **Optimize Images**
   - Use WebP format
   - Compress images
   - Use Next.js Image component

2. **Add Analytics**
   - Google Analytics
   - Vercel Analytics
   - Plausible

3. **Performance**
   - Enable caching
   - Use CDN
   - Minimize JavaScript

4. **SEO**
   - Add sitemap.xml
   - Create robots.txt
   - Optimize meta tags
   - Add structured data

5. **Security**
   - Add security headers
   - Use HTTPS (automatic on Vercel/Netlify)
   - Keep dependencies updated

---

**Ready to deploy? Start with Vercel - it's the fastest way to get your portfolio online!**
