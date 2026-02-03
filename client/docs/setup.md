# PSTO_KALINGA_PRISM - Setup Guide

This guide explains how to clone, install, and run the PSTO_KALINGA_PRISM project locally.

---

## 1️⃣ Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/Codesloth15/PSTO_KALINGA_PRISM.git
```

This will create a folder named `PSTO_KALINGA_PRISM`.

---

## 2️⃣ Navigate to the Project Directory

```bash
cd PSTO_KALINGA_PRISM
```

---

## 3️⃣ Install Dependencies

Make sure you have Node.js installed. Then run:

```bash
npm install
```

This will install all required packages listed in `package.json`.

---

## 4️⃣ Set Up Environment Variables

The project requires environment variables for Firebase and API configuration.

### Create `.env` file

In the root directory of the project, create a `.env` file:

```bash
touch .env
```

### Add Configuration

Copy and paste the following into your `.env` file:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_DATABASE_URL=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
VITE_MAPTILER_API_KEY=
VITE_API_URL=BACKEND URL
```

### Environment Variables Explained

- **VITE_FIREBASE_*** - Firebase configuration for authentication and database
- **VITE_MAPTILER_API_KEY** - MapTiler API key for map services
- **VITE_API_URL** - Backend API endpoint

> ⚠️ **Security Note**: Never commit your `.env` file to version control. Make sure `.env` is listed in your `.gitignore` file.

---

## 5️⃣ Run the Project

Check `package.json` under the `scripts` section. Common commands are:

```bash
# Run the project
npm start

# Or run in development mode (auto-reload)
npm run dev
```

---

## 6️⃣ Open in Browser

If the project is a web app, open your browser and go to:

```
example: http://localhost:5173
```

The port may differ depending on your configuration. Check the terminal output when running the project.

---

## 📋 Prerequisites

- **Node.js** (v14 or higher recommended)
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)

---

## 🔧 Troubleshooting

- **Port already in use**: If you get an error about the port being in use, either stop the process using that port or change the port in your configuration.
- **Missing dependencies**: Make sure you've run `npm install` successfully.
- **Node version issues**: Check if the project requires a specific Node.js version in the documentation or `package.json`.
- **Environment variables not loading**: Make sure your `.env` file is in the root directory and restart your development server.

---

## 🔄 Git & GitHub Commands

### Basic Git Commands

```bash
# Check current status
git status

# Add all changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push origin main
```

### Branch Management

```bash
# Create a new branch
git checkout -b feature-branch-name

# Switch to an existing branch
git checkout branch-name

# List all branches
git branch

# Merge a branch into main
git checkout main
git merge feature-branch-name

# Delete a branch
git branch -d branch-name
```

### Pulling Updates

```bash
# Pull latest changes from remote
git pull origin main

# Fetch all branches
git fetch --all
```

### Viewing History

```bash
# View commit history
git log

# View compact history
git log --oneline

# View changes in a specific file
git log -- filename
```

### Undoing Changes

```bash
# Discard changes in a file
git checkout -- filename

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Revert a specific commit
git revert commit-hash
```

### Remote Repository

```bash
# View remote repositories
git remote -v

# Add a remote repository
git remote add origin https://github.com/username/repo.git

# Change remote URL
git remote set-url origin https://github.com/username/new-repo.git
```

---

## Resources

- [GitHub Repository](https://github.com/Codesloth15/PSTO_KALINGA_PRISM)

---
