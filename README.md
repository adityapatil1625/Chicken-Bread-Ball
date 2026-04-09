# Chicken Bread Balls (CBB) - Landing Page

A premium, highly engaging landing page showcasing the Chicken Bread Balls MVP. Built with **Vite + React** and **TailwindCSS** for a fast, responsive, and visually stunning experience.

## 🎯 Project Overview

This is a showcase website for **Chicken Bread Balls (CBB)**, a food startup targeting college students and evening snackers. The landing page features:

- **Hero Section** - Eye-catching hero with CTA buttons
- **Features Section** - Highlights of the three core pillars (Crunch, Filling, Dips)
- **Menu Section** - Interactive menu displaying the MVP product with pricing tiers
- **Target Audience Section** - Social proof and testimonials from satisfied customers
- **Navigation & Footer** - Complete site navigation and footer with links

## 🚀 Getting Started

### Prerequisites
- Node.js 16 or higher
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Server
- Local: `http://localhost:5173/`
- Network: Use `--host` flag to expose on network

## 📁 Project Structure

```
chicken-bread-ball/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx     # Header navigation
│   │   ├── Hero.jsx           # Main hero section
│   │   ├── Features.jsx       # Product features showcase
│   │   ├── Menu.jsx           # Menu and pricing
│   │   ├── TargetAudience.jsx # Social proof & testimonials
│   │   └── Footer.jsx         # Site footer
│   ├── App.jsx                # Main app component
│   ├── index.css              # Global styles & TailwindCSS config
│   └── main.jsx               # Entry point
├── public/                    # Static assets
├── tailwind.config.js         # TailwindCSS configuration
├── postcss.config.js          # PostCSS configuration
├── vite.config.js             # Vite configuration
├── index.html                 # HTML entry point
└── package.json               # Project dependencies

```

## 🎨 Design System

### Color Palette
- **Primary Orange**: #FF6B35 (Spicy, appetizing accent)
- **Accent Red**: #E63946 (Energy and passion)
- **Dark Background**: #0f0f0f (Premium dark theme)
- **Card Background**: #1a1a1a (Subtle contrast)

### Typography
- **Headings**: 'Outfit' (Bold, modern)
- **Body Text**: 'Inter' (Clean, readable)

### Effects
- **Glassmorphism**: Frosted glass effect for cards
- **Animations**: Smooth transitions, floating elements
- **Gradients**: Vibrant orange-to-red gradients

## 🛠️ Technologies Used

- **Vite** - Fast build tool and dev server
- **React 19** - UI library
- **TailwindCSS 4** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Google Fonts** - Outfit and Inter typefaces

## 📝 Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🚀 Vercel Deployment

This project is ready to deploy on Vercel as a static Vite app.

1. Push the repository to GitHub.
2. Import the repo into Vercel.
3. Use these build settings:
	- Framework Preset: `Vite`
	- Build Command: `npm run build`
	- Output Directory: `dist`
4. Deploy. The included `vercel.json` keeps direct navigation working.

## 🎬 Features

✅ Fully Responsive Design  
✅ Mobile-First Approach  
✅ Dark Mode (Premium Aesthetic)  
✅ Smooth Animations & Transitions  
✅ Interactive Menu Selection  
✅ Social Proof Section  
✅ Fast Performance (built with Vite)  
✅ Clean, Modular Component Structure  

## 📦 Image Assets

Currently using **Unsplash** placeholder images for product showcases. To customize:
- Replace image URLs in component files (src/components/*.jsx)
- Add your own food photography or use AI-generated images
- Optimize images for web (use compression tools)

## 🔄 Component Communication

Components are stateful where needed (Menu section tracks selected portion size). Data flows down from App.jsx to child components.

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 📖 Further Development

Potential enhancements:
- Add authentication for orders
- Integrate payment gateway
- Backend API connection
- Admin dashboard
- Email notifications
- Analytics tracking
- Progressive Web App (PWA) capabilities

## 📄 License

This project is proprietary to Chicken Bread Balls. All rights reserved.

## 👥 Team

Built with 🔥 for the college community.
