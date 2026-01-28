# Deployment Guide

Your project is now a Git repository! Follow these steps to push it to GitHub and deploy it.

## 1. Push to GitHub

1.  Log in to [GitHub](https://github.com).
2.  Click the **+** icon in the top right -> **New repository**.
3.  Name it `code-buddy-hub` and click **Create repository**.
4.  Copy the commands under "**…or push an existing repository from the command line**".
5.  Run them in your terminal here:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/code-buddy-hub.git
    git branch -M main
    git push -u origin main
    ```

## 2. Deploy Frontend (Vercel)

1.  Framework Preset: **Vite**.
2.  **Root Directory**: `frontend`.

## 3. Deploy Backend (Render)

1.  **Root Directory**: `backend`.
