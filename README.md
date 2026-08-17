# Ritik Shrivastava — Portfolio

Production-ready Angular portfolio for a Senior Full Stack Developer.

## Stack

- Angular 22 + TypeScript
- Angular Signals for interactive UI state
- GSAP + ScrollTrigger for motion
- SCSS responsive design
- Netlify build/deployment configuration

## Local development

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Production build

```bash
npm run build
```

The production output is written to `dist/ritik-portfolio/browser`.

## Netlify

- Build command: `npm run build`
- Publish directory: `dist/ritik-portfolio/browser`
- `netlify.toml` already contains the build settings, security headers, asset caching, and SPA fallback.

## Final deployment note

After Netlify assigns the production URL/custom domain, add that absolute URL as the canonical URL and Open Graph URL/image URL for the final SEO pass.
