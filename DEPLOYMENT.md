# Deployment Guide

## GitHub Pages Deployment

This project is built with Vite, which makes it easy to deploy to GitHub Pages.

### Prerequisites

1.  A GitHub account.
2.  Git installed on your machine.
3.  The project pushed to a GitHub repository.

### Steps

1.  **Update `vite.config.js`**
    Set the `base` property to your repository name.
    ```javascript
    import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react'

    // https://vitejs.dev/config/
    export default defineConfig({
      plugins: [react()],
      base: '/my-portfolio/', // REPLACE THIS WITH YOUR REPO NAME
    })
    ```

2.  **Push to GitHub**
    Running these commands in your terminal:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    git push -u origin main
    ```

3.  **Install `gh-pages` package**
    ```bash
    npm install gh-pages --save-dev
    ```

4.  **Update `package.json`**
    Add `homepage` and `deploy` scripts.
    ```json
    {
      "name": "my-portfolio",
      "homepage": "https://YOUR_USERNAME.github.io/YOUR_REPO_NAME",
      "scripts": {
        // ... existing scripts
        "predeploy": "npm run build",
        "deploy": "gh-pages -d dist"
      }
    }
    ```

5.  **Deploy**
    Run the deploy script:
    ```bash
    npm run deploy
    ```

6.  **Verify**
    Go to your GitHub repository -> Settings -> Pages. Ensure the source is set to `gh-pages` branch.
    Your site will be live at the link provided!

## Alternative: Vercel (Recommended for ease of use)

1.  Go to [Vercel](https://vercel.com).
2.  Sign up with GitHub.
3.  Click "Add New Project".
4.  Import your "my-portfolio" repository.
5.  Click "Deploy". Vercel handles the build settings automatically.
