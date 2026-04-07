# Setup Guide

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   - Navigate to `http://localhost:5173`

## Customization Checklist

### 1. Personal Information

- [ ] Update name in `src/components/Hero.jsx` (line 62-70)
- [ ] Update location in `src/components/Hero.jsx` (line 95)
- [ ] Update initials in `src/components/About.jsx` (line 103)
- [ ] Update bio paragraphs in `src/components/About.jsx` (line 110-122)
- [ ] Update stats in `src/components/About.jsx` (line 127-141)

### 2. Projects

- [ ] Update projects array in `src/components/Work.jsx` (line 17-43)
- [ ] Add project descriptions
- [ ] Add GitHub repository links
- [ ] Update tech stacks

### 3. Tech Stack

- [ ] Update marquee tech in `src/components/Skills.jsx` (line 38-48)
- [ ] Update stack table in `src/components/Skills.jsx` (line 51-56)

### 4. Journey Timeline

- [ ] Update milestones in `src/components/Journey.jsx` (line 17-48)
- [ ] Customize phase descriptions

### 5. Content/Instagram

- [ ] Update Instagram handle in `src/components/Content.jsx` (line 17-31)
- [ ] Update post topics
- [ ] Update Instagram link (line 145)

### 6. GitHub Stats

- [ ] Replace `githubUsername` in `src/components/GitHubStats.jsx` (line 17)
- [ ] Verify GitHub username is correct

### 7. Contact Information

- [ ] Update email in `src/components/Contact.jsx` (line 17)
- [ ] Update LinkedIn URL (line 22)
- [ ] Update GitHub URL (line 27)
- [ ] Update Instagram handle and URL (line 32)

### 8. Optional: Add Photo

Replace the placeholder in `src/components/About.jsx`:

```jsx
// Replace lines 100-105 with:
<div className={styles.photoContainer}>
  <img src="/your-photo.jpg" alt="Your Name" />
</div>
```

Place your photo in the `public` folder.

### 9. Meta Tags

- [ ] Update meta description in `index.html`
- [ ] Add favicon (replace `public/favicon.svg`)

### 10. Resume

- [ ] Add your resume PDF to `public/resume.pdf`
- [ ] Or update the link in `src/components/Hero.jsx` (line 101)

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Deploy

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Push the 'dist' folder to gh-pages branch
```

## Troubleshooting

### Fonts not loading
- Check internet connection (fonts load from Google Fonts)
- Verify `src/styles/globals.css` has the correct @import

### Animations not working
- Ensure GSAP and Framer Motion are installed
- Check browser console for errors

### Custom cursor not showing
- Custom cursor is disabled on touch devices
- Check if `cursor: none` is being overridden

### GitHub stats not showing
- Verify GitHub username is correct
- Check if GitHub API is accessible
- Stats may take a moment to load

## Performance Tips

1. **Optimize images**: Use WebP format for photos
2. **Lazy load**: Add `loading="lazy"` to images
3. **Code splitting**: Already handled by Vite
4. **Compress assets**: Use `vite-plugin-compression`

## Browser Testing

Test in:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Support

For issues or questions, check:
- Vite docs: https://vitejs.dev
- Framer Motion: https://www.framer.com/motion
- GSAP: https://greensock.com/gsap

---

Good luck with your portfolio! 🚀
