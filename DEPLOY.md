# Deploy to Firebase Hosting

Your portfolio is ready to deploy! Firebase Hosting is already configured for project: **fitwithme-a064f**

## Quick Deploy

1. **Install dependencies** (including Firebase CLI):
   ```bash
   npm install
   ```

2. **Login to Firebase** (if not already logged in):
   ```bash
   npx firebase login
   ```
   This will open your browser to authenticate with your Google account.

3. **Build and Deploy**:
   ```bash
   npm run deploy
   ```
   
   Or deploy manually:
   ```bash
   # Build the static site
   npm run build
   
   # Deploy to Firebase
   npx firebase deploy --only hosting
   ```

## Your Site URL

After deployment, your portfolio will be live at:
- `https://fitwithme-a064f.web.app`
- `https://fitwithme-a064f.firebaseapp.com`

## Firebase Configuration

Your Firebase project is configured with:
- **Project ID**: `fitwithme-a064f`
- **Public Directory**: `out` (Next.js static export)
- **Hosting**: Configured in `firebase.json`

The Firebase config you provided is for Firebase SDK features (if needed in the future). For hosting, only the project ID is required, which is already set in `.firebaserc`.

## Troubleshooting

- **Build fails**: Make sure all dependencies are installed (`npm install`)
- **Deploy fails**: Check that you're logged in (`firebase login`)
- **404 errors**: Ensure `trailingSlash: true` in `next.config.js` (already configured)
