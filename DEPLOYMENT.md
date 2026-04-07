# Deployment Guide

## Pre-Deployment Checklist

- [ ] Update all personal information (see SETUP.md)
- [ ] Replace GitHub username in GitHubStats component
- [ ] Add your resume PDF to `public/resume.pdf`
- [ ] Test all links (email, LinkedIn, GitHub, Instagram)
- [ ] Add your photo (optional)
- [ ] Test on multiple browsers
- [ ] Test on mobile devices
- [ ] Run production build locally: `npm run build && npm run preview`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Deployment Options

### 1. Vercel (Recommended - Easiest)

**Why Vercel?**
- Zero configuration
- Automatic HTTPS
- Global CDN
- Free for personal projects

**Steps:**

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts:
   - Link to existing project or create new
   - Confirm settings
   - Deploy!

**Or use Vercel Dashboard:**
1. Go to https://vercel.com
2. Import your GitHub repository
3. Vercel auto-detects Vite
4. Click "Deploy"

### 2. Netlify

**Steps:**

1. Build the project:
```bash
npm run build
```

2. **Option A - Drag & Drop:**
   - Go to https://app.netlify.com/drop
   - Drag the `dist` folder
   - Done!

3. **Option B - CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

4. **Option C - Git Integration:**
   - Connect your GitHub repo
   - Build command: `npm run build`
   - Publish directory: `dist`

### 3. GitHub Pages

**Steps:**

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/repo-name"
}
```

3. Update `vite.config.js`:
```js
export default defineConfig({
  base: '/repo-name/',
  plugins: [react()],
})
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages in repo settings:
   - Settings → Pages
   - Source: gh-pages branch

### 4. Custom Domain

**For Vercel:**
1. Go to project settings
2. Domains → Add domain
3. Follow DNS configuration

**For Netlify:**
1. Site settings → Domain management
2. Add custom domain
3. Configure DNS

## Environment Variables

If you add any API keys or secrets:

1. Create `.env` file (already in .gitignore):
```
VITE_API_KEY=your_key_here
```

2. Access in code:
```js
const apiKey = import.meta.env.VITE_API_KEY;
```

3. Add to deployment platform:
   - **Vercel**: Settings → Environment Variables
   - **Netlify**: Site settings → Environment variables

## Performance Optimization

### Already Implemented:
- ✅ Lazy loading for below-fold sections
- ✅ CSS Modules for scoped styles
- ✅ Vite's automatic code splitting
- ✅ Optimized animations (GPU-accelerated)

### Additional Optimizations:

1. **Image Optimization:**
```bash
npm install vite-plugin-imagemin -D
```

Add to `vite.config.js`:
```js
import viteImagemin from 'vite-plugin-imagemin';

export default defineConfig({
  plugins: [
    react(),
    viteImagemin({
      gifsicle: { optimizationLevel: 7 },
      optipng: { optimizationLevel: 7 },
      mozjpeg: { quality: 80 },
      webp: { quality: 80 }
    })
  ]
})
```

2. **Compression:**
```bash
npm install vite-plugin-compression -D
```

3. **PWA (Optional):**
```bash
npm install vite-plugin-pwa -D
```

## Analytics (Optional)

### Google Analytics

Add to `index.html` before `</head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Plausible (Privacy-friendly)

Add to `index.html`:
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

## Monitoring

### Vercel Analytics
- Automatically enabled on Vercel
- View in dashboard

### Lighthouse CI
```bash
npm install -g @lhci/cli
lhci autorun --upload.target=temporary-public-storage
```

## Troubleshooting

### Build Fails
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `rm -rf dist .vite`
- Check Node version: `node -v` (should be 18+)

### Fonts Not Loading
- Ensure Google Fonts URL is correct
- Check Content Security Policy if using custom domain

### GitHub Stats Not Showing
- Verify username is correct
- Check if GitHub API is accessible
- Try different stats service if needed

### Custom Cursor Not Working
- Normal on touch devices (intentional)
- Check browser console for errors

## Post-Deployment

1. **Test Everything:**
   - All navigation links
   - Contact form/links
   - GitHub stats loading
   - Mobile responsiveness
   - Different browsers

2. **SEO:**
   - Submit sitemap to Google Search Console
   - Add meta tags (already in index.html)
   - Add Open Graph tags for social sharing

3. **Share:**
   - LinkedIn
   - Twitter
   - GitHub README
   - Dev.to / Hashnode

## Continuous Deployment

### Vercel/Netlify with Git:
- Push to main branch → Auto deploy
- Pull requests → Preview deployments
- Rollback available in dashboard

## Support

- Vite: https://vitejs.dev
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com

---

Good luck with your deployment! 🚀
