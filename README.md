# Study Planner Web App

A modern, clean, and responsive web application to help you manage your study tasks.

## 🚀 How to Run Locally

Since this is a simple HTML/CSS/JS application, you don't need a complex build server.

### Option 1: Open Directly
1.  Navigate to the project folder: `C:\Users\ADITYA GIRI\.gemini\antigravity\scratch\study-planner`
2.  Double-click `index.html` to open it in your default web browser.

### Option 2: Use a Local Server (Recommended)
If you have VS Code installed with the "Live Server" extension:
1.  Open the folder in VS Code.
2.  Right-click `index.html`.
3.  Select "Open with Live Server".

## 📤 How to Upload to GitHub

Follow these steps to put your code on GitHub.

### Prerequisites
1.  You must have [Git](https://git-scm.com/downloads) installed.
2.  You must have a [GitHub account](https://github.com/).

### Step 1: Create a Repository on GitHub
1.  Log in to GitHub.
2.  Click the **+** icon in the top right and select **New repository**.
3.  Name it `study-planner`.
4.  Make sure it is **Public** (or Private if you prefer).
5.  **Do not** initialize with README, .gitignore, or License (we have local files).
6.  Click **Create repository**.

### Step 2: Initialize Git Locally
Open your terminal (Command Prompt or PowerShell) and run these commands:

```sh
# Navigate to the project folder
cd "C:\Users\ADITYA GIRI\.gemini\antigravity\scratch\study-planner"

# Initialize git
git init

# Add all files to staging
git add .

# Commit files
git commit -m "Initial commit of Study Planner app"
```

### Step 3: Link and Push
Replace `YOUR_USERNAME` with your actual GitHub username in the command below. You can find this URL on the repository page you just created.

```sh
# Link your local repo to GitHub
git remote add origin https://github.com/YOUR_USERNAME/study-planner.git

# Rename branch to main
git branch -M main

# Push your code
git push -u origin main
```

If it asks for authentication, follow the browser prompts to sign in.

## 🚀 How to Deploy on Vercel

The easiest way to deploy is to connect your GitHub repository to Vercel.

1.  **Sign Up / Log In**: Go to [vercel.com](https://vercel.com) and sign up with your **GitHub account**.
2.  **New Project**: On your Vercel dashboard, click **"Add New..."** -> **"Project"**.
3.  **Import Git Repository**: You should see your `study-planner` repository in the list. Click **"Import"**.
4.  **Configure**:
    -   **Framework Preset**: Select "Other" (since this is vanilla HTML/JS).
    -   **Root Directory**: Leave it as `./`.
5.  **Deploy**: Click **"Deploy"**.

Vercel will build your site and give you a live URL (e.g., `https://study-planner-yourname.vercel.app`) in seconds!

## ✨ Features
- **Add Tasks**: Subject, Description, and Date.
- **Track Progress**: Visual progress bar.
- **Dark Mode**: Toggle between light and dark themes.
- **Persistence**: Data is saved automatically in your browser.
