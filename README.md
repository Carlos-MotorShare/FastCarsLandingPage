# MotorShare priority-access landing page

A one-page React/Vite landing page configured for deployment on Vercel. The KIT signup posts directly to form `10261124` and uses the supplied first-name and email fields.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Create a new Git repository from this folder and push it to GitHub, GitLab, or Bitbucket.
2. Import the repository into Vercel.
3. Vercel will detect Vite automatically. The included settings use `npm run build` and publish `dist`.
4. Deploy. No environment variables are required.

## Replace the image URLs

Open `src/siteConfig.js` and replace the four values inside `images` with the final hosted URLs. Local copies are already included under `public/assets`, so you can also deploy the repository as-is and let Vercel host them for you.

The MotorShare logo currently uses the existing FileKit-hosted asset from the supplied campaign reference.
