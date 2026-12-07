# Enagandula Shivashankar - Portfolio Website

A modern, production-ready personal portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. Designed for an Azure Data Engineer showcasing projects, skills, and experience.

## 🚀 Features

- **Modern Design**: Inspired by Linear, Vercel, and Stripe with a professional dark/light theme
- **Responsive**: Mobile-first design that works beautifully on all devices
- **Performance**: Static site generation (SSG) for optimal loading speeds
- **Accessibility**: Semantic HTML, proper ARIA labels, keyboard navigation
- **SEO Optimized**: Meta tags, Open Graph, sitemap, robots.txt
- **Animations**: Smooth Framer Motion animations throughout
- **Theme Toggle**: Dark/light mode with system preference detection
- **Contact Form**: Functional contact form (Formspree-ready)
- **Resume Download**: Direct PDF download functionality

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter & JetBrains Mono (via next/font)
- **Deployment**: GitHub Pages (free)

## 📁 Project Structure

```
shiva_portfolio/
├── public/
│   ├── Enagandula_Shivashankar_Resume.pdf
│   ├── robots.txt
│   └── og-image.png
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Education.tsx
│   │   │   ├── Resume.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Badge.tsx
│   │       ├── Section.tsx
│   │       ├── Navbar.tsx
│   │       ├── ThemeProvider.tsx
│   │       └── ThemeToggle.tsx
│   ├── data/
│   │   └── portfolio.ts
│   └── lib/
│       └── utils.ts
├── .github/
│   └── workflows/
│       └── deploy.yml
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── next-sitemap.config.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/shivashankarenagandula/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## 📦 Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
npm run sitemap   # Generate sitemap
```

## 🌐 Deployment

### GitHub Pages (Recommended - Free)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/shivashankarenagandula/portfolio.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: "GitHub Actions"
   - The workflow will automatically deploy on push to main

3. **Custom Domain** (Optional):
   - Add `CNAME` file to `public/` with your domain
   - Configure DNS records

### Alternative Free Hosting Options

#### Vercel Hobby (Free)
```bash
npm i -g vercel
vercel
```
- Connects directly to GitHub
- Automatic deployments on push
- Custom domains included

#### Cloudflare Pages (Free)
1. Connect GitHub repository in Cloudflare Dashboard
2. Build command: `npm run build`
3. Output directory: `out`
4. Automatic deployments on push

### Build Configuration for Static Export

The project is configured for static export in `next.config.ts`:

```typescript
const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};
```

This generates a fully static site in the `out/` directory.

## 📄 Resume

The resume PDF is served from `/public/Enagandula_Shivashankar_Resume.pdf` and can be:
- Downloaded directly via the "Download Resume" button
- Viewed in-browser via the "View in Browser" button

To update your resume:
1. Replace `public/Enagandula_Shivashankar_Resume.pdf` with your new PDF
2. Keep the same filename or update `resumeFilename` in `src/data/portfolio.ts`

## ✏️ Customization

### Personal Information
Edit `src/data/portfolio.ts` to update:
- Personal details (name, title, contact info)
- Professional experience
- Projects
- Skills
- Education & certifications
- Activities

### Styling
- Colors: `tailwind.config.ts` (primary, dark color scales)
- Fonts: `src/app/layout.tsx` (Inter, JetBrains Mono)
- Global styles: `src/app/globals.css`

### Sections
Each section is a separate component in `src/components/sections/` for easy modification.

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `next.config.ts` | Next.js configuration (static export) |
| `tailwind.config.ts` | Tailwind theme customization |
| `tsconfig.json` | TypeScript configuration |
| `next-sitemap.config.js` | Sitemap generation config |
| `.github/workflows/deploy.yml` | GitHub Actions deployment |

## 📊 SEO Features

- Dynamic metadata per page
- Open Graph tags for social sharing
- Twitter Card support
- Semantic HTML structure
- Automatic sitemap generation
- Robots.txt configuration
- Structured data ready

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML5 elements
- Proper heading hierarchy
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Reduced motion support
- Color contrast ratios

## 🎨 Design System

### Colors
- **Primary**: Blue scale (50-950) for CTAs and accents
- **Dark**: Slate scale (50-950) for dark mode surfaces
- **Semantic**: Green (success), Red (error), Yellow (warning), Purple (learning)

### Typography
- **Headings**: Inter (variable font)
- **Body**: Inter (variable font)
- **Code**: JetBrains Mono

### Spacing
- Base unit: 4px (Tailwind default)
- Section padding: `py-16 md:py-24 lg:py-32`
- Container: `max-w-7xl mx-auto px-4 md:px-6 lg:px-8`

### Animations
- Fade in: 0.5s ease-out
- Slide up: 0.5s ease-out
- Stagger: 0.1s delay per item
- Hover transitions: 200ms

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Connect

- **GitHub**: [@shivashankarenagandula](https://github.com/shivashankarenagandula)
- **LinkedIn**: [Enagandula Shivashankar](https://linkedin.com/in/shivashankarenagandula)
- **YouTube**: [ShivaDataBuzz](https://youtube.com/@ShivaDataBuzz)
- **Email**: enagandulashivashankar@gmail.com

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS