# Franklab AI Team Website

A modern, responsive website showcasing the Franklab AI agent team. Each agent has a unique profile with their role, expertise, and personality.

**Live Site:** [Coming soon after deployment]

---

## 🚀 Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The site will be available at `http://localhost:5173` (or next available port).

---

## 📁 Project Structure

```
Franklab-AIteam/
├── public/
│   └── avatars/          # Agent avatar images
│       ├── atl.svg
│       ├── dev.svg
│       └── ...
├── src/
│   ├── components/       # React components
│   │   ├── AgentCard.tsx    # Individual agent card
│   │   └── AgentGrid.tsx    # Grid layout for agents
│   ├── pages/            # Page components
│   │   ├── Home.tsx         # Landing page
│   │   ├── Team.tsx         # Team overview with search
│   │   └── AgentDetail.tsx  # Individual agent profile
│   ├── data/             # Data files
│   │   └── agents.json      # Agent profiles (EDIT THIS!)
│   ├── types/            # TypeScript types
│   │   └── Agent.ts
│   ├── App.tsx          # Main app with routing
│   └── main.tsx         # Entry point
└── README.md            # This file
```

---

## ✨ How to Add a New Agent

Follow these simple steps to add a new agent to the team:

### Step 1: Add Agent Data

Open `src/data/agents.json` and add a new agent object:

```json
{
  "id": "unique-id",           // lowercase, no spaces (e.g., "sec", "dba")
  "name": "Agent Name",         // Display name (e.g., "Guardian")
  "role": "Job Title",          // Role description (e.g., "Security Specialist")
  "shortBio": "One sentence pitch for the agent card.",
  "longBio": "Longer description (3-6 sentences) shown on detail page.",
  "specialties": [
    "First specialty or skill",
    "Second specialty",
    "Third specialty"
  ],
  "avatar": "/avatars/unique-id.svg",
  "tags": ["tag1", "tag2", "tag3"]
}
```

### Step 2: Add Avatar Image

1. Create or obtain an avatar image (recommended: 400x400px, square)
2. Save it as `public/avatars/[id].svg` or `.png`
3. Make sure filename matches the `id` in your agent data

### Step 3: Test Locally

```bash
npm run dev
```

Navigate to `http://localhost:5173/team` and verify everything works.

### Step 4: Commit Changes

```bash
git add src/data/agents.json public/avatars/[id].*
git commit -m "Add [Agent Name] to team"
git push
```

---

## 📋 Agent Data Reference

### Required Fields

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier (URL-safe) |
| `name` | string | Display name |
| `role` | string | Job title/role |
| `shortBio` | string | 1-2 sentence pitch |
| `longBio` | string | 3-6 sentence description |
| `specialties` | string[] | List of 3-7 skills |
| `avatar` | string | Path to image |
| `tags` | string[] | 2-5 searchable keywords |

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel
3. Deploy (auto-detects Vite)

### Netlify

1. Push to GitHub
2. Import in Netlify
3. Build: `npm run build`
4. Publish: `dist/`

---

## 🛠️ Technologies

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 3
- React Router 6

---

**Built with ❤️ by the Franklab AI Team**
