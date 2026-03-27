# Laxmi Khatri - Full Stack Developer Portfolio

A modern, responsive portfolio website built with Next.js 15, React 19, and Tailwind CSS v4. Showcases full stack development expertise with interactive animations, dark/light theme support, and a Konami code easter egg.

## ✨ Features

- **Modern Tech Stack**: Next.js 15, React 19, TypeScript, Tailwind CSS v4
- **Animations**: Smooth animations using Framer Motion (motion/react)
- **Dark/Light Mode**: Theme toggle with localStorage persistence
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Contact Form**: Integrated Web3Forms for email submissions
- **Components**:
  - Hero section with animated tech stack orbits
  - About section highlighting key achievements
  - Skills section with categorized technologies
  - Projects showcase with metrics
  - Experience timeline
  - Services offered
  - Testimonials section
  - Contact form
  - Footer with social links
  - Tech marquee with scrolling badges
  - Loading screen
  - Navbar with smooth scroll navigation
- **Easter Egg**: Konami code (↑ ↑ ↓ ↓ ← → ← → B A) triggers a fun surprise

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repo-url>
cd laxmi-khatri
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.local.example .env.local
```

4. Get your Web3Forms API key from [https://web3forms.com](https://web3forms.com) and add it to `.env.local`:
```
NEXT_PUBLIC_WEB3FORMS_API_KEY=your_api_key_here
```

5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## 📦 Build & Deployment

Build for production:
```bash
npm run build
npm start
```

The portfolio is optimized for deployment on Vercel or any Node.js hosting platform.

## 🎨 Customization

### Update Portfolio Content
Edit `data/constants.ts` to customize:
- Navigation links
- About/highlight sections
- Experience timeline
- Projects portfolio
- Skills categories
- Services offered
- Statistics
- Testimonials

### Theme Customization
- Theme colors defined in `app/globals.css`
- Tailwind config in `tailwind.config.ts`
- Custom CSS utilities for glass morphism effects

### Fonts
- **Sans**: Inter (via Google Fonts)
- **Display**: Space Grotesk (via Google Fonts)

## 📂 Project Structure

```
laxmi-khatri/
├── app/
│   ├── layout.tsx       # Root layout with metadata & fonts
│   ├── page.tsx         # Main portfolio page
│   └── globals.css      # Global styles & Tailwind utilities
├── components/          # React components
│   ├── About.tsx
│   ├── Contact.tsx      # Contact form with Web3Forms
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx         # Hero section with rotating tech stacks
│   ├── LoadingScreen.tsx
│   ├── Navbar.tsx       # Navigation with theme toggle
│   ├── Projects.tsx
│   ├── Services.tsx
│   ├── Skills.tsx
│   ├── Stats.tsx        # Key statistics
│   ├── TechMarquee.tsx  # Scrolling tech badges
│   └── Testimonials.tsx
├── data/
│   └── constants.ts     # All portfolio content
├── public/              # Static assets
├── tailwind.config.ts   # Tailwind CSS configuration
├── postcss.config.mjs   # PostCSS configuration
├── next.config.ts       # Next.js configuration
└── tsconfig.json        # TypeScript configuration
```

## 🔧 Technologies

**Frontend:**
- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion (animations)
- Lucide React (icons)

**Backend:**
- Next.js Server Components (when needed)
- Web3Forms API (contact form)

**Styling:**
- Tailwind CSS v4 with @tailwindcss/postcss
- Custom CSS utilities
- Dark/Light theme support

**Tools:**
- TypeScript
- ESLint
- PostCSS

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

**Laxmi Khatri** - Full Stack Developer

- Portfolio: [laxmikhatri.com](https://laxmikhatri.com)
- GitHub: [@yourgithub](https://github.com)
- LinkedIn: [@yourgithub](https://linkedin.com/in)

---

**Last Updated**: March 27, 2026


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
