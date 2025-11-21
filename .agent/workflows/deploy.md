---
description: How to deploy the application to Vercel
---

# Deploying to Vercel

Vercel is the easiest way to deploy Vite + React applications.

## Option 1: Using the Vercel CLI (Recommended for quick deployment)

1.  **Install Vercel CLI** (if you haven't already):
    ```bash
    npm install -g vercel
    ```

2.  **Login to Vercel**:
    ```bash
    vercel login
    ```

3.  **Deploy**:
    Run the following command in your project root:
    ```bash
    vercel
    ```
    - Follow the prompts (mostly just press Enter to accept defaults).
    - It will give you a "Preview" URL.

4.  **Deploy to Production**:
    Once you are happy with the preview, run:
    ```bash
    vercel --prod
    ```

## Option 2: Using Git Integration (Recommended for long-term)

1.  Push your code to a Git repository (GitHub, GitLab, or Bitbucket).
2.  Go to [Vercel.com](https://vercel.com) and log in.
3.  Click **"Add New..."** -> **"Project"**.
4.  Import your Git repository.
5.  Vercel will automatically detect that it's a Vite project.
6.  Click **"Deploy"**.

Your site will be live and will automatically update whenever you push changes to your repository.
