# Photography Portfolio - Aman Guliani

## Project Overview
A modern, elegant photography portfolio website built with React, TypeScript, and Tailwind CSS. Features smooth animations, custom cursor interactions, and a spotlight overlay effect for an immersive user experience.

## Architecture
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom CSS layers
- **Animations**: Framer Motion
- **Routing**: Wouter (Replit-compatible routing)
- **State Management**: TanStack React Query
- **UI Components**: Radix UI + shadcn/ui

## Key Features
- Custom cursor with hover effects
- Spotlight overlay on mouse movement
- Horizontal scrolling gallery section
- Smooth scroll-triggered animations
- Dark theme optimized design
- Responsive layout for all screen sizes

## Recent Changes (Migration from Lovable to Replit)
- **2025-01-02**: Migrated routing from react-router-dom to wouter for Replit compatibility
- **2025-01-02**: Added proper queryClient setup with error handling and retry logic
- **2025-01-02**: Fixed NotFound component to use wouter hooks
- **2025-01-02**: Added client/server separation with Express backend
- **2025-01-02**: Installed missing sonner dependency for toast notifications
- **2025-01-02**: Enhanced AMAN GULIANI text with premium holographic effects, particle systems, and aurora animations
- **2025-01-02**: Implemented ultra-premium letter hover effects with gradient text, multi-layered glows, and 3D rotations
- **2025-01-02**: Added dynamic spotlight that only appears after cursor movement for better UX
- **2025-01-02**: Improved custom cursor with ultra-responsive movement and spotlight effect
- **2025-01-02**: Added individual letter interactions with advanced particle and shimmer effects
- **2025-01-02**: Fixed gallery section spacing and positioning for better visual hierarchy
- **2025-01-03**: Enhanced letter hover glow effects with premium white neon styling and smooth animations
- **2025-01-03**: Optimized glow animation timing and easing for smoother transitions without initial hover disturbance
- **2025-01-03**: Refined glow intensity and range for better text visibility while maintaining premium aesthetic
- **2025-01-03**: Added individual gallery category pages (Landscapes, Architecture, Portraits, Street, Abstract) with navigation
- **2025-01-03**: Made gallery items clickable to navigate to their respective portfolio pages
- **2025-01-03**: Added dynamic random color changes for "AMAN GULIANI" letters on hover with multiple color combinations
- **2025-01-03**: Removed photo upload functionality from gallery pages (portfolio mode - display only)
- **2025-01-03**: Implemented backend API routes for photo management with in-memory storage
- **2025-01-03**: Added second Landscapes section to the right of Abstract in gallery
- **2025-01-03**: Updated hover colors to bright neon colors with instant appearance (0.1s transition)
- **2025-01-03**: Created About Me section with profile photo and description of being 2nd year mechanical student at NSUT Delhi
- **2025-01-03**: Updated email to theamanguliani@gmail.com and added Instagram/Twitter links to footer
- **2025-01-03**: Fixed letter hover effects - only hovered letter changes color, rest stays normal, no borders
- **2025-01-03**: Improved About Me section symmetry and removed emojis and story elements
- **2025-01-03**: Made footer interactive with animated background, gradient hover effects, and social media glows
- **2025-01-03**: Added 100px margin to Architecture and reduced extra space for second Landscapes section
- **2025-01-03**: Enhanced letter glow effects with brighter colors and stronger glow intensity
- **2025-01-03**: Fixed Architecture margin - moved from right to left (220px total)
- **2025-01-03**: Expanded About Me content with more detailed description and removed skill buttons
- **2025-01-03**: Added premium interactive effects to "AMAN GULIANI" - 3D perspective, spring animations, random rotations, and glow backdrops
- **2025-01-03**: Fixed gallery spacing - reduced Architecture margin to 100px left, removed extra padding from rightmost landscape
- **2025-01-03**: Improved About Me content alignment to match image width and made text more engaging and interesting
- **2025-01-03**: Completely redesigned "AMAN GULIANI" hover effects with particle explosions, shimmer waves, pulsing glow rings, and electric arc effects
- **2025-01-03**: Enhanced gallery spacing - Architecture now has 150px left margin, reduced right padding on rightmost landscape
- **2025-01-03**: Reduced About Me content to align with photo bottom for better visual balance

## Component Structure
```
client/src/components/
├── CustomCursor.tsx     # Mouse tracking with hover effects
├── Header.tsx           # Navigation header with blur effect
├── IntroSection.tsx     # Hero section with name and title
├── GallerySection.tsx   # Horizontal scrolling photo categories
├── SpotlightOverlay.tsx # Mouse-following spotlight effect
├── FooterSection.tsx    # Contact information and links
└── ui/                  # shadcn/ui components
```

## User Preferences
- Prefers modern, minimal design with smooth animations
- Dark theme as primary color scheme
- Professional photography showcase focus
- Emphasis on user interaction and visual effects
- Uses Syne font for main title text
- Prefers compact spotlight effects that fade on scroll
- Likes individual letter interactions with blur and pop effects

## Development Notes
- Custom CSS in `client/src/index.css` defines the complete design system
- All colors use HSL format for consistency
- Custom cursor disabled on mobile for better UX
- Gallery items have individual glow colors for visual hierarchy
- Server setup follows Replit's fullstack JavaScript guidelines

## Environment
- Node.js with Express backend
- Vite development server with HMR
- In-memory storage (expandable to database if needed)
- Port 5000 for both frontend and backend serving

## Next Steps
- Test all interactive features (custom cursor, spotlight, gallery scroll)
- Verify responsive design on different screen sizes  
- Ensure smooth animation performance
- Add actual photography content when available