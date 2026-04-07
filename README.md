# Deepak Dey — Portfolio

A modern, Swiss International Typographic Style portfolio for Deepak Dey, a Java Backend Developer from Pune, India.

## Design Philosophy

- **Aesthetic**: Swiss International Typographic Style meets modern industrial minimalism
- **Typography**: DM Serif Display, IBM Plex Mono, Syne, Lora
- **Color Palette**: Off-white (#F5F2ED), Ink black (#0D0D0D), Warm red (#E63946), Warm gray (#B0A99F)
- **Motion**: GSAP ScrollTrigger + Framer Motion
- **Layout**: Strict 12-column Swiss grid with editorial-style section numbering

## Tech Stack

- React 18
- Vite
- Framer Motion (animations)
- GSAP + ScrollTrigger (scroll-based animations)
- CSS Modules (no Tailwind)
- React Router DOM

## Features

- Custom magnetic cursor with dot + ring
- Grain texture overlay
- Scroll-triggered animations
- Asymmetric Swiss grid layouts
- Editorial-style section numbering
- Horizontal marquee tech stack
- Vertical timeline for learning journey
- 3D flip card animations
- GitHub stats integration

## Getting Started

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

## Customization

### Update Personal Information

1. **Hero Section** (`src/components/Hero.jsx`):
   - Update name, title, location
   - Update GitHub, resume links

2. **About Section** (`src/components/About.jsx`):
   - Replace "DD" initials with your own
   - Update bio text and stats

3. **Projects** (`src/components/Work.jsx`):
   - Update project data array with your projects
   - Add GitHub links

4. **GitHub Stats** (`src/components/GitHubStats.jsx`):
   - Replace `githubUsername` with your GitHub username

5. **Contact** (`src/components/Contact.jsx`):
   - Update email, LinkedIn, GitHub, Instagram links

### Add Your Photo

Replace the placeholder in `src/components/About.jsx`:

```jsx
<div className={styles.photoContainer}>
  <img src="/path-to-your-photo.jpg" alt="Deepak Dey" />
</div>
```

The CSS will automatically apply duotone filters.

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx              # Landing section
│   ├── About.jsx             # About section with photo
│   ├── Work.jsx              # Projects showcase
│   ├── Skills.jsx            # Tech stack marquee
│   ├── Journey.jsx           # Learning timeline
│   ├── Content.jsx           # Instagram content
│   ├── GitHubStats.jsx       # GitHub activity
│   ├── Contact.jsx           # Contact information
│   ├── Footer.jsx            # Footer
│   ├── Cursor.jsx            # Custom cursor
│   └── GrainOverlay.jsx      # Texture overlay
├── styles/
│   ├── tokens.css            # Design tokens
│   └── globals.css           # Global styles
└── App.jsx                   # Main app component
```

## Sections Overview

1. **Hero** - Full viewport typographic landing with staggered animations
2. **About** - Two-column layout with photo placeholder and bio
3. **Work** - Full-width project list with hover previews
4. **Skills** - Infinite marquee + Swiss grid spec table
5. **Journey** - Vertical timeline with drawing line animation
6. **Content** - Instagram-style content cards (dark section)
7. **GitHub Stats** - Live GitHub activity cards
8. **Contact** - Minimal contact list with animated links
9. **Footer** - Single bar with credits

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Custom cursor disabled on touch devices

## Performance Notes

- All animations use GPU-accelerated properties (transform, opacity)
- GSAP ScrollTrigger optimized for smooth scrolling
- CSS Modules for scoped styling
- Lazy loading ready for images

## License

MIT

---

Built with obsession, not templates.
