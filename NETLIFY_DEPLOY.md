# Netlify Deployment Guide

## Quick Deploy

### Option 1: Drag and Drop
1. Open [Netlify Drop](https://app.netlify.com/drop)
2. Drag the `dist` folder from your project
3. Your site will be live instantly

### Option 2: Git Deployment (Recommended)
1. Push your code to GitHub/GitLab/Bitbucket
2. Create a new site on Netlify
3. Connect your repository
4. Use these settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `20`

## Configuration Files

### `netlify.toml` (already created)
- Sets build command: `npm run build`
- Publish directory: `dist`
- Handles SPA routing with redirects
- Node version: 20

### `dist/_redirects` (already created)
- Ensures all routes work with React Router
- Status 200 for SPA routing

## Environment Variables (if needed)

None required for production. The site is fully static.

## Build Output

The `dist` folder contains:
- `index.html` - Entry point
- `assets/` - Bundled JS and CSS
- `_redirects` - SPA routing rules
- `favicon.ico` - Site icon
- `robots.txt` - SEO robots file

## Custom Domain

1. Go to Site Settings → Domain Management
2. Add your custom domain
3. Update DNS with Netlify's nameservers

## Continuous Deployment

If using Git:
- Automatic deploys on every push
- Preview deploys for PRs
- Production deploy on main branch
