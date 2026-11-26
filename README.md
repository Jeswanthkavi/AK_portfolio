# Jeswanthkavi A — Personal Portfolio Website

An editorial, high-performance personal portfolio website engineered for **Jeswanthkavi A** (Generative AI Engineer & Backend Developer), designed with a **bespoke Swiss-grid layout, Emerald & Tangerine color palette, and clean typography**.

---

## 🌟 Visual Design & Aesthetic Direction

- **Anti-AI Editorial Aesthetic**: Hand-crafted, bespoke look with intentional 1px borders (`#E2E8F0`), clean whitespace, sharp typography, and subtle tactile hover feedback. No generic AI dark-mode glows or floating blobs.
- **Color System**:
  - **Emerald Primary (`#047857` / `#065F46` / `#10B981`)**: Brand accents, structural elements, and highlights.
  - **Off-White Canvas (`#FFFFFF` / `#F8FAFC`)**: Clean, distraction-free reading surface with subtle architectural dot grid.
  - **Tangerine Accents (`#F97316` / `#EA580C`)**: High-contrast CTAs and hover highlights.
  - **Slate Typography (`#0F172A` / `#334155`)**: Crisp, readable, editorial body copy.
- **Enhanced Portrait**: High-resolution upright profile portrait framed with an official **B.E. CSE (AI & ML)** credential badge.
- **Hero & Recruiter Conversion**:
  - Live role typist (`Generative AI Engineer`, `RAG & LLM Systems Architect`, `FastAPI & Backend Specialist`).
  - Key metrics grid (`Sub-sec Vector Search`, `768-D pgvector`, `8.08 CGPA`, `Techathon 2.0 Finalist`).
  - Interactive **AK-RAG Vector Simulator** testing 768-D cosine distance queries.
  - One-click copy buttons for email (`jeswanthkavia17@gmail.com`) and phone (`+91 6369976701`) with toast notifications.
  - In-browser interactive PDF resume previewer modal and one-click direct download.

---

## 📁 Project Structure

```text
portfolio/
├── index.html                            # Semantic HTML5 architecture & recruiter sections
├── vercel.json                           # Vercel caching headers & edge routing config
├── package.json                          # Project scripts (dev / start)
├── README.md                             # Documentation & deployment guide
├── assets/
│   ├── css/
│   │   └── style.css                     # Editorial Swiss-grid CSS design system
│   ├── js/
│   │   └── main.js                       # Typing effect, project filtering, modal, clipboard
│   ├── images/
│   │   ├── jeswanthkavi.jpg              # High-res upright profile photo
│   │   └── jeswanthkavi_avatar.jpg       # Cropped avatar
│   └── docs/
│       └── Jeswanthkavi_A_Resume.pdf     # Direct recruiter downloadable PDF resume
```

---

## 💼 Featured Projects & Experience Included

1. **Personal Document RAG Engine (AK-RAG)**:
   - 768-dimensional dense vector embeddings on pgvector, Supabase RLS zero-trust multi-tenancy, sub-second grounded responses.
   - Live Demo: [rag-app-db2l.onrender.com](https://rag-app-db2l.onrender.com/)
   - Code: [GitHub Repo](https://github.com/Jeswanthkavi/Rag_app_repo)

2. **Samaya Makeovers / Be Natural Beauty Salon (Freelance Client Project)**:
   - Luxury salon & bridal artistry web app with multi-language support (Tamil, English, Hindi), service catalog, and direct WhatsApp appointment booking.
   - Live Demo: [samayaparlour.vercel.app](https://samayaparlour.vercel.app)
   - Code: [GitHub Repo](https://github.com/Jeswanthkavi/parlour_website)

3. **AI Email Summarizer & Telegram Digest Agent**:
   - Automated workflow to classify, extract, and summarize unread emails with action items delivered via Telegram bots.
   - Code: [GitHub Repo](https://github.com/Jeswanthkavi/Email_summarizer)

4. **Real-Time Interactive Chat Application**:
   - High-throughput WebSocket messaging hub with private 1-on-1 rooms, group chats, typing indicators, and moderation suite.
   - Code: [GitHub Repo](https://github.com/Jeswanthkavi/websocket_chatter_box)

5. **Infosys Springboard (Python Developer Intern)**:
   - ChatterBox real-time communication platform using FastAPI, WebSockets, JWT auth, RBAC, SQLAlchemy, and SQLite.
   - Code: [GitHub Repo](https://github.com/Jeswanthkavi/websocket_chatter_box)

6. **Tamilzorous Technologies (Python Developer Intern)**:
   - Financial time-series forecasting using LSTM & Transformers.
   - Live Demo: [Reliance Industries Price Forecaster](https://stock-price-prediction-murex-five.vercel.app/)

---

## 🚀 How to Deploy to Vercel

### Option 1: GitHub Integration (Recommended)
1. Commit & push your code:
   ```bash
   git add .
   git commit -m "feat: Update portfolio design to Swiss-grid Emerald & Tangerine theme"
   git push -u origin main
   ```
2. On [vercel.com](https://vercel.com), click **Add New Project** → Import your repository → Click **Deploy**.

### Option 2: Vercel CLI
```bash
npx vercel
npx vercel --prod
```

### Option 3: Browser Drag & Drop
Drag the `portfolio` folder directly into [vercel.com/new](https://vercel.com/new).
