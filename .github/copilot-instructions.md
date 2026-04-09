<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.virtualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project: Chicken Bread Balls - Premium Landing Page

### Status: ✅ COMPLETE - Ready for Development

The project has been successfully scaffolded and is ready for further development, customization, and deployment.

### Tech Stack
- **Framework:** Vite + React 19
- **Styling:** TailwindCSS v4 with custom CSS variables
- **Images:** Currently using Unsplash placeholders (ready for AI-generated or custom food photography)
- **Branding:** Chicken Bread Balls (CBB)

### Key Features Implemented
✅ Responsive navigation with mobile menu  
✅ Hero section with CTA buttons  
✅ Features section highlighting product pillars (Crunch, Filling, Dips)  
✅ Interactive menu with portion size selection (Trial/Main/Share)  
✅ Target audience & testimonials section  
✅ Premium footer with links  
✅ Glassmorphism effects and smooth animations  
✅ Dark mode premium aesthetic  
✅ TailwindCSS utility classes for all styling  

### Project Structure
```
src/
├── components/
│   ├── Navigation.jsx      - Header with mobile-responsive menu
│   ├── Hero.jsx            - Main hero section
│   ├── Features.jsx        - Product features showcase
│   ├── Menu.jsx            - Interactive pricing tiers
│   ├── TargetAudience.jsx  - Social proof & testimonials
│   └── Footer.jsx          - Footer navigation
├── App.jsx                 - Main component
├── index.css               - Global styles & TailwindCSS config
└── main.jsx                - React entry point
```

### Available Commands
- `npm run dev` - Start dev server (localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Dev Server Status
**Dev Server Running:** ✅ http://localhost:5173/

### Design System
- **Primary Colors:** Orange (#FF6B35), Red (#E63946)
- **Dark Theme:** Background (#0f0f0f), Cards (#1a1a1a)
- **Typography:** Outfit (headings), Inter (body)
- **Effects:** Glassmorphism, smooth transitions, floating animations

### Next Steps for Customization
1. **Replace Placeholder Images:** Update image URLs in component files with actual food photography or AI-generated images
2. **Connect Backend:** Link to API for orders and location data  
3. **Add Authentication:** Implement login/signup if needed
4. **Enhance Menu:** Add more products beyond the MVP
5. **Analytics:** Add tracking for user engagement
6. **PWA Features:** Add offline support and installability

### Guidelines for Future Development
- Use TailwindCSS utilities for all styling (no new CSS files unless necessary)
- Keep component structure clean and maintainable
- Use React hooks for state management
- Maintain responsive mobile-first design
- Push animations/transitions through CSS classes
