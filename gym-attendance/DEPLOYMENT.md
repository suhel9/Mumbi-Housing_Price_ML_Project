# GymTrack - Deployment Guide

## 🚀 Deployment Options

This Next.js application can be deployed to various platforms. Here are the most popular options:

---

## 1. Vercel (Recommended)

Vercel is the company behind Next.js and offers the best integration.

### Steps:

1. **Create a Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub, GitLab, or Bitbucket

2. **Push Code to Git Repository**
   ```bash
   cd gym-attendance
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

3. **Import Project to Vercel**
   - Click "New Project" in Vercel dashboard
   - Import your Git repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"

4. **Done!**
   - Your app will be live at `https://your-project.vercel.app`
   - Automatic deployments on every push

### Vercel CLI Deployment

```bash
npm install -g vercel
cd gym-attendance
vercel
```

---

## 2. Netlify

### Steps:

1. **Build the Application**
   ```bash
   npm run build
   ```

2. **Create netlify.toml**
   ```toml
   [build]
     command = "npm run build"
     publish = ".next"

   [[plugins]]
     package = "@netlify/plugin-nextjs"
   ```

3. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

4. **Or Deploy via Git**
   - Push code to GitHub/GitLab
   - Connect repository in Netlify dashboard
   - Configure build settings
   - Deploy

---

## 3. AWS Amplify

### Steps:

1. **Push Code to Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push
   ```

2. **AWS Amplify Console**
   - Go to AWS Amplify Console
   - Click "New App" → "Host web app"
   - Connect your Git repository
   - Configure build settings:
     - Build command: `npm run build`
     - Output directory: `.next`
   - Deploy

---

## 4. Docker Deployment

### Create Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Build and Run

```bash
docker build -t gym-attendance .
docker run -p 3000:3000 gym-attendance
```

---

## 5. Traditional Node.js Hosting

For VPS, DigitalOcean, Linode, etc.

### Steps:

1. **Install Node.js on Server**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Upload Code to Server**
   ```bash
   scp -r gym-attendance user@your-server:/var/www/
   ```

3. **Install Dependencies and Build**
   ```bash
   cd /var/www/gym-attendance
   npm install
   npm run build
   ```

4. **Run with PM2 (Process Manager)**
   ```bash
   npm install -g pm2
   pm2 start npm --name "gym-attendance" -- start
   pm2 save
   pm2 startup
   ```

5. **Configure Nginx (Optional)**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

---

## 6. Static Export (Limited Features)

If you want to deploy as static HTML:

### Modify next.config.ts

```typescript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

### Build and Export

```bash
npm run build
```

The static files will be in the `out` directory.

### Deploy to Static Hosts

- **GitHub Pages**: Push `out` folder to `gh-pages` branch
- **Surge**: `surge out`
- **Firebase Hosting**: `firebase deploy`
- **Amazon S3**: Upload `out` folder to S3 bucket

**Note**: Some Next.js features won't work in static export mode.

---

## 🔧 Environment Variables

This application doesn't use environment variables, but if you add backend integration:

### Create .env.local

```env
NEXT_PUBLIC_API_URL=https://api.example.com
DATABASE_URL=postgresql://...
```

### Configure in Hosting Platform

- **Vercel**: Project Settings → Environment Variables
- **Netlify**: Site Settings → Environment Variables
- **AWS Amplify**: App Settings → Environment Variables

---

## 🔒 Security Considerations

### Before Deploying:

1. **Remove Sample Data**
   - Delete or comment out sample data initialization
   - Users should start with empty database

2. **Add Authentication** (if needed)
   - Implement user login
   - Protect routes
   - Use NextAuth.js or similar

3. **HTTPS**
   - Most platforms provide free SSL
   - Ensure HTTPS is enabled

4. **Rate Limiting** (if adding backend)
   - Prevent abuse
   - Use middleware or API gateway

---

## 📊 Performance Optimization

### Before Deploying:

1. **Optimize Images** (if you add any)
   ```typescript
   import Image from 'next/image'
   ```

2. **Enable Compression**
   - Most platforms do this automatically
   - Check response headers

3. **CDN Configuration**
   - Vercel/Netlify include CDN
   - For others, use CloudFlare

4. **Caching Strategy**
   - Static assets cached automatically
   - Configure cache headers if needed

---

## 🧪 Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Run `npm run lint` with no errors
- [ ] Test all features locally
- [ ] Check responsive design on mobile
- [ ] Test in different browsers
- [ ] Remove console.log statements
- [ ] Update README with deployment URL
- [ ] Configure custom domain (optional)
- [ ] Set up monitoring/analytics (optional)
- [ ] Create backup strategy for data

---

## 📈 Post-Deployment

### Monitoring

1. **Vercel Analytics**
   - Automatic with Vercel deployment
   - View in dashboard

2. **Google Analytics**
   - Add tracking code to layout.tsx
   - Monitor user behavior

3. **Error Tracking**
   - Sentry
   - LogRocket
   - Rollbar

### Custom Domain

1. **Purchase Domain**
   - Namecheap, GoDaddy, Google Domains

2. **Configure DNS**
   - Add A record or CNAME
   - Point to hosting platform

3. **Update Platform Settings**
   - Add domain in platform dashboard
   - Wait for DNS propagation (up to 48 hours)

---

## 🔄 Continuous Deployment

### Automatic Deployments

Most platforms support automatic deployment:

1. **Push to Git**
   ```bash
   git add .
   git commit -m "Update feature"
   git push
   ```

2. **Automatic Build**
   - Platform detects push
   - Runs build automatically
   - Deploys if successful

3. **Preview Deployments**
   - Pull requests get preview URLs
   - Test before merging

---

## 💾 Data Backup Strategy

Since this app uses Local Storage:

### Option 1: Export Feature
- Users manually export CSV files
- Store in cloud storage (Google Drive, Dropbox)

### Option 2: Backend Integration
- Add database (PostgreSQL, MongoDB)
- Automatic backups
- Cloud sync across devices

### Option 3: Browser Sync
- Use browser's sync feature
- Data syncs across user's devices
- Limited to same browser

---

## 🆘 Troubleshooting Deployment

### Build Fails

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Module Not Found

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

```bash
# Check TypeScript
npx tsc --noEmit
```

---

## 📚 Additional Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Docker Documentation](https://docs.docker.com)

---

## 🎉 Success!

Once deployed, your GymTrack application will be accessible worldwide!

Share the URL with your gym members and start tracking attendance efficiently.

**Example URLs**:
- Vercel: `https://gym-attendance.vercel.app`
- Netlify: `https://gym-attendance.netlify.app`
- Custom: `https://gym.yourdomain.com`

---

**Need help? Check the documentation or open an issue!**
