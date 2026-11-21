# CivicResolve — AI-Assisted Civic Issue Reporting & Municipal Dispatch

> **Empowering Citizens. Accelerating Municipal Resolution.**  
> A lightweight, modern web platform bridging the gap between active citizens and public city administration.

---

## 🏛️ Problem Statement

In many municipal jurisdictions, civic complaints (hazardous potholes, overflowing garbage dumps, main pipeline leaks, broken streetlights, and clogged drainage) suffer from:
1. **Friction-heavy reporting forms** with confusing government bureaucracy and no clear department guidance.
2. **Delayed triage** because municipal back-offices lack automated urgency classification and duplicate detection.
3. **Citizen distrust** due to black-box processes with no visible progress tracking.

**CivicResolve** solves this by providing:
- **Instant Citizen Reporting**: Fast, 2-step reporting with automatic browser-side photo compression.
- **Intelligent AI Triage**: Immediate automated categorization, priority assessment, department routing, and duplicate alert heuristics.
- **Transparent 4-Step Lifecycles**: A live progression timeline (`Submitted` → `Under Review` → `In Progress` → `Resolved`) shared across citizen and administrative views.
- **Interactive Community Map**: Geographic visualization of complaints across city wards to promote civic transparency.

---

## 🛠️ Technology Stack

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Framework** | React 19 | Component-driven architecture using modern functional components and hooks |
| **Bundler** | Vite 8 | Ultra-fast local HMR and production rollups in under 200ms |
| **Language** | JavaScript (ESM) | Clean, beginner-friendly, and well-commented |
| **Routing** | react-router-dom v7 | Client-side navigation (`/`, `/dashboard`, `/report`, `/analysis`, `/admin`, `/map`) |
| **Styling** | Plain CSS Variables | Modular design system without heavy CSS frameworks |
| **State** | React Context + LocalStorage | Single shared data layer with automatic browser persistence |
| **Bundle Size** | **< 350 KB** | Ultra-lightweight payload guaranteeing total submission is **under 10 MB** |

---

## 🎨 Design System & Palette

Defined entirely via native CSS custom properties in [`src/styles/variables.css`](src/styles/variables.css):

- **Primary Navy (`#0B1F3A`)**: Headers, primary text, dark buttons, and brand structure.
- **Accent Teal (`#0F9D8F`)**: Interactive links, success badges, and focus indicators.
- **Clean Backgrounds (`#FFFFFF`, `#F5F7FA`)**: Calm, readable surface tones.
- **Muted Priority Tokens**:
  - High Priority: `#DC2626` (Soft Red) with `#FEE2E2` background
  - Medium Priority: `#D97706` (Muted Amber) with `#FEF3C7` background
  - Low Priority: `#2563EB` (Muted Blue) with `#EFF6FF` background
- **Typography**: Google Fonts [`Inter`](https://fonts.google.com/specimen/Inter) for body text and [`Plus Jakarta Sans`](https://fonts.google.com/specimen/Plus+Jakarta+Sans) for headings.
- **Card Geometry**: 12px rounded borders (`--radius-lg: 12px`), subtle box-shadows, and generous padding.

---

## 📁 Project Architecture

```text
civicresolve/
├── index.html              # Single-page HTML shell with Google Fonts & brand favicon
├── package.json            # Project manifest & lightweight dependencies
├── vite.config.js          # Vite build configuration
├── src/
│   ├── main.jsx            # Application mount & global CSS imports
│   ├── App.jsx             # Router definition wrapped in ComplaintsProvider
│   ├── components/         # Reusable UI building blocks
│   │   ├── Navbar.jsx          # Sticky header with active routes & mobile menu
│   │   ├── Footer.jsx          # Modern SaaS footer
│   │   ├── Logo.jsx            # Scalable SVG brand emblem
│   │   ├── StatCard.jsx        # Metric display card
│   │   ├── StatusBadge.jsx     # Status indicator pill with dot
│   │   ├── PriorityBadge.jsx   # Muted priority badge
│   │   ├── CategoryTag.jsx     # Category icon tag
│   │   ├── StatusTimeline.jsx  # 4-step lifecycle progression bar
│   │   ├── FilterBar.jsx       # Live search & status toggle pills
│   │   ├── ComplaintCard.jsx   # Citizen complaint summary card
│   │   ├── ComplaintTable.jsx  # Admin dispatch table with working dropdowns
│   │   ├── FormField.jsx       # Accessible form inputs, textareas & selects
│   │   ├── ImageUpload.jsx     # Client canvas compressor & preview
│   │   ├── MapMarker.jsx       # Category-colored map pin with tooltips
│   │   ├── PageHeader.jsx      # View banner with title and actions
│   │   └── EmptyState.jsx      # Zero-result feedback card
│   ├── pages/              # Primary view pages
│   │   ├── LandingPage.jsx     # Hero, live calculated stats, 4-step workflow
│   │   ├── CitizenDashboard.jsx# Summary cards, search, status filter, cards list
│   │   ├── ReportIssuePage.jsx # Reporting form with client image compression
│   │   ├── AIAnalysisPage.jsx  # Rule-based triage, confidence, duplicate alert
│   │   ├── AdminDashboard.jsx  # Admin table, status updates, multi-filters
│   │   └── CommunityMapPage.jsx# Vector city ward grid with category pins
│   ├── context/
│   │   └── ComplaintsContext.jsx # Single shared state for all dashboards
│   ├── hooks/
│   │   └── useLocalStorage.js    # State hook synced with localStorage
│   ├── services/
│   │   ├── demoAnalyser.js       # Offline keyword triage & duplicate heuristics
│   │   └── aiService.js          # AI gateway (ready for Google Gemini 2.5)
│   ├── data/
│   │   └── sampleComplaints.js   # 10 realistic Indian urban seed complaints
│   ├── utils/
│   │   ├── formatters.js         # Human-readable date & time helpers
│   │   └── mapCoordinates.js     # Deterministic percentage coordinates
│   └── styles/
│       ├── variables.css         # CSS design tokens
│       └── global.css            # Base typography & accessibility styles
```

---

## 🚀 Setup & Installation Instructions

Follow these simple steps to run CivicResolve on your local computer:

### Prerequisites
- Node.js (version 20.18+ or higher)
- npm (Node Package Manager)

### Step 1: Open Terminal in Project Directory
```bash
cd civicresolve
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start the Vite Development Server
```bash
npm run dev
```
Open your browser and navigate to:  
👉 **`http://localhost:5173`**

### Step 4: Run the Production Build Test
```bash
npm run build
```
This bundles the optimized application into the `dist/` directory in under 200 milliseconds.

---

## 🤖 AI Triage & Google Gemini 2.5 Integration

### Current Implementation: Honest Demo Analyzer
CivicResolve adheres strictly to **hackathon transparency rules**. The AI triage displayed on the AI Analysis page is powered by [`src/services/demoAnalyser.js`](src/services/demoAnalyser.js). It evaluates diagnostic keywords, assigns confidence scores, flags potential duplicates, and carries an explicit disclosure:
> *"Demo analysis – rule-based, not a live Gemini response."*

### Future Production Implementation
To switch to the live Google Gemini API, open [`src/services/aiService.js`](src/services/aiService.js):
1. Obtain an API key from [Google AI Studio](https://aistudio.google.com).
2. Create a `.env` file with `VITE_GEMINI_API_KEY=your_key_here`.
3. Uncomment the provided `fetch` block targeting `gemini-2.5-flash`.
Because of our gateway pattern, the rest of the application requires **zero code changes**!

---

## ⏱️ Hackathon Presentation 3-Minute Demo Script

| Time | Screen / Page | What to Say & Demonstrate |
| :---: | :--- | :--- |
| **0:00 – 0:30** | **Landing Page** (`/`) | *"Hello judges! Meet CivicResolve, an AI-assisted civic reporting platform designed to eliminate bureaucracy in municipal governance. Notice our clean, modern SaaS design in Navy and Teal. Our live statistics are calculated in real time directly from stored complaints, showing total issues and resolution rates."* |
| **0:30 – 1:15** | **Citizen Dashboard** (`/dashboard`) | *"As a citizen, I can view all municipal issues filed across the city. Each complaint displays a 4-step timeline: Submitted, Under Review, In Progress, and Resolved. I can filter by status or search instantly by keyword or ID (e.g. typing 'Indiranagar' or 'CR-1001'). Expanding any card reveals the AI department triage and audit log."* |
| **1:15 – 2:00** | **Report & AI Triage** (`/report` ➔ `/analysis`) | *"Let's report a new problem. I type 'Severe drinking water pipeline leak at Ring Road', attach a photo proof, and click 'Analyse with AI'. Notice how our client-side canvas compresses the photo instantly to under 40KB. On the AI review page, our rule-based engine classifies it as Water Supply, assigns High Priority due to hazard keywords, computes a 94% Confidence score, and warns if duplicate reports exist in the area. We click 'Confirm & Submit'."* |
| **2:00 – 2:30** | **Admin Portal** (`/admin`) | *"Now let's switch to the Municipal Administrator View. Crucially, this uses the exact same shared state as the citizen view. In the dispatch table, we find our new complaint. I change its status dropdown from 'Submitted' to 'In Progress'. The system immediately records a timestamped history entry and saves to localStorage."* |
| **2:30 – 3:00** | **Community Map** (`/map`) | *"Finally, our Community Map plots all active complaints across city ward sectors using deterministic vector coordinates with 0 heavy GIS dependencies. Any newly reported issue plots instantly! Notice our entire project is under 350 KB, well within the 10 MB hackathon package limit. Thank you!"* |

---

## 📦 Lightweight Package & < 10 MB Submission Audit

- **Source Code Payload**: ~216 KB
- **Compiled Assets (dist/)**: ~335 KB
- **Image Optimization**: Dynamic canvas resizing keeps photos between 30 KB – 60 KB.
- **Submission ZIP Package**: Cleanly excludes `node_modules` and cache files, generating an archive of **less than 1 MB** (well below the 10 MB hackathon ceiling).

---

## 📄 License
MIT License. Built for civic good during the hackathon.
