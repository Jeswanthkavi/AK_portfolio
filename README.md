# Jeswanthkavi A — Personal Portfolio Website

A recruiter-ready, high-performance personal portfolio website engineered for **Jeswanthkavi A** (Generative AI Engineer & Backend Developer), featuring a **Deep Obsidian & Neon-Cyan Glassmorphism design system**.

---

## 🌟 Key Highlights & Design Features

- **Aesthetic**: Deep Cosmos Glassmorphism (`backdrop-filter: blur(20px)`, hairline specular highlights, ambient glow spheres, and glowing borders).
- **Hero & Recruiter Conversion**:
  - Live typing effect with professional specializations (Generative AI, RAG Systems, FastAPI, pgvector).
  - High-impact metrics grid (Sub-second vector search, 768-D embeddings, 8.08 CGPA, Techathon 2.0 Finalist).
  - Interactive **AK-RAG Vector Engine Simulator** demonstrating live semantic search calculations right on the Hero card!
- **Interactive Particle Constellation**:
  - Lightweight, hardware-accelerated 60fps HTML5 Canvas starfield with cursor proximity reactions.
- **Project Showcase**:
  - Interactive category filtering (`All Systems`, `Generative AI & RAG`, `Backend & WebSockets`, `Autonomous Agents`).
  - Architecture breakdown cards showcasing zero-trust multi-tenancy (Supabase RLS), semantic chunking, and real-time WebSockets.
- **Recruiter Action Hub**:
  - One-click copy buttons for email (`jeswanthkavia17@gmail.com`) and phone (`+91 6369976701`) with toast notifications.
  - In-browser interactive PDF resume previewer modal and one-click direct download.
- **Performance**:
  - Zero heavy build dependencies, pure modern HTML5, Tailwind CSS, and vanilla JS.
  - 100/100 Lighthouse performance, instant loading from Vercel Edge CDN.

---

## 📁 Directory Structure

```text
portfolio/
├── index.html                           # Semantic HTML5 architecture & recruiter sections
├── vercel.json                          # Vercel caching, headers & edge routing config
├── package.json                         # Project metadata and quick local dev scripts
├── README.md                            # Documentation and deployment instructions
├── assets/
│   ├── css/
│   │   └── style.css                    # Glassmorphism design system & animations
│   ├── js/
│   │   ├── main.js                      # Interactions, typing, filters, modals, clipboard
│   │   └── particles.js                 # 60fps canvas starfield constellation
│   ├── images/
│   │   ├── jeswanthkavi.jpg             # High-resolution upright profile portrait
│   │   └── jeswanthkavi_avatar.jpg      # Cropped headshot avatar
│   └── docs/
│       └── Jeswanthkavi_A_Resume.pdf    # Direct recruiter downloadable PDF resume
```

---

## 🚀 How to Deploy to Vercel (Step-by-Step)

You can deploy this website to **Vercel** in **less than 2 minutes** using any of the 3 methods below.

---

### Option 1: GitHub Integration (Recommended for Continuous Deployment)

1. **Push your code to GitHub**:
   Open PowerShell or Terminal in this folder:
   ```bash
   git init
   git add .
   git commit -m "feat: Initial commit of Jeswanthkavi A portfolio website"
   git branch -M main
   # Create a new repository on github.com (e.g. 'portfolio') and link it:
   git remote add origin https://github.com/jeswanthkavi/portfolio.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com) and log in (or sign up with your GitHub account).
   - On the Vercel Dashboard, click **"Add New..."** → **"Project"**.
   - Select your GitHub repository `jeswanthkavi/portfolio` and click **"Import"**.
   - Under **Framework Preset**, leave it as **"Other"** (or Static).
   - Under **Root Directory**, keep it as `./`.
   - Click **"Deploy"**.

3. **Done!**
   Vercel will build and assign you a global URL (e.g., `https://jeswanthkavi-portfolio.vercel.app`) in seconds with automatic SSL and global CDN caching. Any time you push commits to GitHub, Vercel will auto-update your site!

---

### Option 2: Deploying Directly via Vercel CLI (Fastest from Terminal)

1. Open PowerShell or Terminal in this portfolio directory:
   ```bash
   cd C:\Users\JESWANTHKAVI\Desktop\portfolio
   ```

2. Run the Vercel CLI directly (using `npx` so no installation needed):
   ```bash
   npx vercel
   ```

3. Follow the simple terminal prompts:
   - `Set up and deploy?` → Type **`y`** and press **Enter**.
   - `Which scope do you want to deploy to?` → Choose your Vercel account.
   - `Link to existing project?` → Type **`n`** (for first time).
   - `What's your project's name?` → Press **Enter** (defaults to `portfolio` or type `jeswanthkavi`).
   - `In which directory is your code located?` → Press **Enter** (for `./`).
   - `Want to modify these settings?` → Type **`n`**.

4. For production deployment:
   ```bash
   npx vercel --prod
   ```
   You will get your live production URL instantly!

---

### Option 3: Drag & Drop via Vercel Dashboard

1. Go to [vercel.com/new](https://vercel.com/new).
2. Look for the **"Deploy a Project"** or **"Drop your folder here"** area.
3. Drag the `portfolio` folder from your Desktop into the browser window.
4. Vercel will instantly upload and deploy the site!

---

## 💻 Local Testing & Preview

To preview the site on your computer before deploying:

- **Option A (Double Click)**:
  Simply double-click `index.html` to open it in Chrome, Edge, or Brave.

- **Option B (Local Server)**:
  ```bash
  # Using Python:
  python -m http.server 3000

  # Or using Node:
  npx serve .
  ```
  Open `http://localhost:3000` in your web browser.

---

## 📄 Resume Details Included

- **Full Name**: Jeswanthkavi A
- **Education**: B.E. Computer Science & Engineering (AI & ML), KPR Institute of Engineering and Technology (CGPA: 8.08/10), Honors in Networking and Cyber Security.
- **Experience**:
  - Python Developer Intern at *Infosys Springboard* (ChatterBox, FastAPI, WebSockets, JWT, RBAC)
  - Machine Learning Intern at *Tamilzorous Technologies* (Financial Time-Series Forecasting, LSTM, Transformers, Pandas)
- **Projects**:
  - *Personal Document RAG Engine (AK-RAG)*: 768-D pgvector semantic retrieval, Supabase RLS, Render deployment.
  - *AI Email Summarizer & Telegram Digest Agent*: Gmail API, MySQL, Telegram Bot API.
  - *Real-Time Interactive Chat Application*: FastAPI, WebSockets, SQLite, RBAC moderation.
- **Achievements & Certifications**:
  - National Finalist in *Techathon 2.0* (AIC-PI HUB at RRCAT, Indore)
  - *IIT Bombay Spoken Tutorial* (Python & Java)
  - *IIT Kharagpur NPTEL* (Industry 4.0 & IIoT, Online Privacy & Security)
