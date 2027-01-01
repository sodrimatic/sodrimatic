# 💍 Sodrimatic — Interactive Wedding Web Application

<div align="center">

[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-v12-FF4088?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)
[![Google Apps Script](https://img.shields.io/badge/Google_Apps_Script-Backend-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://developers.google.com/apps-script)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg?style=for-the-badge)](https://opensource.org/licenses/Apache-2.0)

<br />

*An interactive, mobile-first wedding invitation and celebration web application powered by React, Vite, Tailwind CSS v4, Motion, and a serverless Google Apps Script backend.*

[**Live Demo**](https://sodrimatic.github.io/sodrimatic/) · [**Report Issue**](https://github.com/sodrimatic/sodrimatic/issues) · [**Backend Setup**](#-google-apps-script-backend-setup)

</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
  - [Interactive Guest Journey](#interactive-guest-journey)
  - [Celebration Lounge](#celebration-lounge)
  - [RSVP & Security](#rsvp--security)
- [Design System & Typography](#-design-system--typography)
- [Tech Stack & Architecture](#-tech-stack--architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Development & Build](#development--build)
- [Google Apps Script Backend Setup](#-google-apps-script-backend-setup)
- [Deployment](#-deployment)
- [License](#-license)

---

## 🌟 Overview

**Sodrimatic** is a single-page interactive wedding web application built with **mobile-first ergonomics** and custom botanical & vintage parchment styling. It combines an animated wax-sealed envelope opener, narrative sections, a live countdown and embedded map, a real-time multi-user Tug of War game, a guestbook, a moderated Polaroid photo wall, and an RSVP form backed by Google Sheets and Google Drive.

---

## ✨ Key Features

### Interactive Guest Journey

- 💌 **Wax-Sealed Envelope Intro (`EnvelopeOpeningIntro`)**
  - Interactive 3D parchment envelope unfold with centered wax seal and emerging letter reveal.
  - Preloaded 2x-Retina WebP textures with atomic `img.decode()` readiness gating for instant, artifact-free rendering on mobile and desktop.
  - Replayable at any time from the top navigation bar or skippable via the **Skip Intro** button.

- 🏙️ **Gateway Hero (`GatewayHero`) & Navigation (`Navbar`)**
  - Responsive desktop/mobile hero artwork topped by a custom monogram logo and botanical floral divider.
  - Sticky top bar + mobile floating bottom navigation dock with header-offset smooth scrolling (`scroll-mt-14`) and top hairline scroll progress bar.

- 💬 **Chat Reveal & Personal Note (`ChatReveal`)**
  - Staggered DM-style conversation feed triggered on viewport entry alongside circular profile avatars.
  - Split torn-parchment note layout on desktop and stacked parchment layout on mobile.

- 🪵 **Event Details, Countdown & Map (`ScratchCard`)**
  - Hanging dark-oak wooden plank framed by botanical vine ropes displaying the event date and live **Days / Hours / Minutes / Seconds** countdown cards.
  - Configurable venue copy (`src/locales/content.js`), responsive embedded Google Map (`aspect-[4/3]` on mobile, aligned to board height on desktop), and external directions link.

- 👨‍👩‍👧‍👦 **Couple & Family Lineage Showcase (`MeetCouple`)**
  - Side-by-side arched window portraits on desktop and storybook alternating layout on mobile with wooden signs and parchment family lineage cards.

### Celebration Lounge

Organized as a 3-tab hub (`CelebrationHub`) with **Blessings**, **Memory Wall** (default), and **Tug of War**:

- 🌸 **Shower of Blessings (`BlessingsSection`)**
  - Instant one-tap quick blessings plus validated custom blessing submissions synced to a Google Sheet.
  - Optimistic UI updates with Stale-While-Revalidate (SWR) caching.

- 📷 **Polaroid Memory Wall & Photo Uploads (`MemoryWall`)**
  - Hanging Polaroid gallery with wooden clothespins, lightbox preview modal, and shuffle controls.
  - Multi-photo upload (up to **10 photos per batch**, **15 MB max** per file) uploaded to an incoming Drive folder and served from an approved Drive folder.
  - **Hardened Upload Security**: Client-side HTML5 Canvas re-encoding to clean `image/jpeg` pixel data (stripping metadata, EXIF polyglots, and embedded scripts), strict raster format whitelist (SVGs disallowed), and filename sanitization.

- ⚔️ **Live Tug of War (`TugOfWar`)**
  - Interactive two-team cheer arena with an animated center ring indicator and milestone confetti.
  - **Concurrent-Safe Multi-User Sync**:
    - Backend (`Code.gs`) uses `LockService.getScriptLock()` + sub-second `PropertiesService` counters with a 20-second throttled Google Sheet backup, preventing simultaneous players from overwriting each other.
    - Client (`api.js` & `TugOfWar.jsx`) tracks pending and in-flight deltas sequentially and uses **activity-adaptive polling** (`2s` during active 12-second rally windows, `15s` when idle, paused completely when hidden or scrolled out of view).

### RSVP & Security

- 📋 **Minimalist RSVP Form (`RSVPSection`)**
  - **Full Name** text input (`maxLength={80}`) + **Guest Count** stepper (`0–10`, defaulting to `0`).
  - Records `[Timestamp, Full Name, Guest Count]` into a dedicated RSVP Google Sheet.

- 🛡️ **Centralized Input Validation (`src/services/security.js`)**
  - Protects all user inputs (RSVP names, custom blessings, photo uploads, and API payloads) against XSS/script injection, HTML tags, directory traversal filenames, and malicious/corrupted image files.

- 🖋️ **Footer (`Footer`)**
  - Responsive two-column footer with a dynamic current-year copyright stamp.

---

## 🎨 Design System & Typography

### Color Palette

| Token | Hex | Role |
| :--- | :---: | :--- |
| **Soft Ivory** | `#F7F8E8` | Canvas & primary background |
| **Fresh Leaf** | `#D7E4B8` | Surface & header accents |
| **Botanical Green** | `#B7C987` | Secondary surface accents |
| **Natural Green** | `#7DA457` | Dividers, foliage, icons |
| **Forest Green** | `#3E4F2A` | Primary typography & high contrast |
| **Lotus Pink** | `#F3A1C3` | Soft highlights & glows |
| **Magenta Pink** | `#D86C9A` | Secondary accents & hover states |
| **Rich Pink** | `#C43A6B` | Active tabs, primary CTAs & badges |
| **Warm Gold** | `#D4B458` | Borders, foil accents & progress bar |
| **Marigold Yellow** | `#FDE08A` | Festive accents & mobile contrasts |
| **Sand Beige** | `#E6DCC7` | Cards & torn parchment tones |

### Typography

- **Playfair Display**: Primary editorial serif used for headings, section titles, and countdown numerals.
- **Lora**: Secondary editorial serif used for subtitles and italic highlights.
- **Josefin Sans**: Clean geometric sans-serif for navigation, UI controls, labels, and body copy.

---

## 🛠️ Tech Stack & Architecture

### Frontend
- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Tooling**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Motion & Effects**: [Motion](https://motion.dev/) (v12), [Canvas Confetti](https://github.com/catdad/canvas-confetti), [Lucide React](https://lucide.dev/)

### Backend (Serverless & Zero-Cost)
- **Runtime**: [Google Apps Script](https://developers.google.com/apps-script) (`Code.gs`)
- **Storage**: Google Sheets (`wishes`, `RSVPresponse`), Google Drive (`UploadedPhotos`, `ApprovedPhotos`), and `PropertiesService` (live cheer counters with `LockService`)
- **Data Layer (`src/services/api.js`)**:
  - Synchronous `localStorage` + in-memory cache rehydration
  - Stale-While-Revalidate (SWR) background refreshes with request deduplication
  - Serialized & debounced cheer batching with in-flight delta preservation

---

## 📁 Project Structure

```text
sodrimatic/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Pages automated deployment workflow
├── public/
│   ├── images/                     # Illustrations, skylines, portraits, wooden signs & parchment cards
│   └── new/                        # Optimized WebP envelope textures & monogram crest
├── src/
│   ├── components/
│   │   ├── BlessingsSection.jsx    # Guestbook wishes list & validated blessing input
│   │   ├── CelebrationHub.jsx      # Tabbed Celebration Lounge container
│   │   ├── ChatReveal.jsx          # Animated DM exchange & note section
│   │   ├── EnvelopeOpeningIntro.jsx# Scene 0 wax-sealed envelope intro
│   │   ├── Footer.jsx              # Two-column footer with dynamic year copyright
│   │   ├── GameTitleBoard.jsx      # Wooden heading element for lounge games
│   │   ├── GatewayHero.jsx         # Responsive hero section
│   │   ├── MeetCouple.jsx          # Couple portraits & family lineage cards
│   │   ├── MemoryWall.jsx          # Polaroid gallery & canvas-sanitized photo uploader
│   │   ├── Navbar.jsx              # Sticky header + mobile floating bottom dock
│   │   ├── RSVPSection.jsx         # Full Name + Guest Count (0–10) RSVP form
│   │   ├── ScratchCard.jsx         # Event details, map embed & wooden date/countdown board
│   │   └── TugOfWar.jsx            # Multi-user synchronized cheer battle arena
│   ├── context/
│   │   └── LanguageContext.jsx     # App-wide content context
│   ├── locales/
│   │   └── content.js              # Central copy dictionary across all sections
│   ├── services/
│   │   ├── api.js                  # SWR API client for Google Apps Script
│   │   └── security.js             # Input validation, XSS sanitization & image safety helpers
│   ├── theme/
│   │   └── themeConfig.js          # Design tokens, palette & font rules
│   ├── App.tsx                     # Master layout & scroll progress bar
│   ├── index.css                   # Global styles & Tailwind v4 @theme definitions
│   └── main.tsx                    # Application entrypoint
├── Code.gs                         # Google Apps Script serverless backend
├── index.html                      # HTML entrypoint, WebP preloads & Google Fonts
├── metadata.json                   # Project metadata
├── package.json                    # Dependencies and npm scripts
├── tailwind.config.js              # Tailwind font/color config extensions
├── tsconfig.json                   # TypeScript configuration
└── vite.config.ts                  # Vite config, /sodrimatic/ production base path & plugins
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (`18.0.0` or higher)
- [npm](https://www.npmjs.com/) or [bun](https://bun.sh/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sodrimatic/sodrimatic.git
   cd sodrimatic
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Environment Variables

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

```env
# Optional Gemini AI API Key
GEMINI_API_KEY="MY_GEMINI_API_KEY"

# App Hosting URL
APP_URL="MY_APP_URL"

# Google Apps Script Web App Endpoint for Sheets & Drive sync
VITE_APPS_SCRIPT_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
```

> **Note**: Without `VITE_APPS_SCRIPT_URL`, the site runs locally using `localStorage` and bundled fallback data. All copy, names, and event details can be customized in `src/locales/content.js`.

### Development & Build

- **Start development server** (`http://localhost:3000`):
  ```bash
  npm run dev
  ```

- **Type-check (`tsc --noEmit`)**:
  ```bash
  npm run lint
  ```

- **Build for production**:
  ```bash
  npm run build
  ```

- **Preview production build locally**:
  ```bash
  npm run preview
  ```

---

## ☁️ Google Apps Script Backend Setup

### 1. Prepare Google Drive Resources

1. Create a folder in Google Drive (e.g. `wedding_website`).
2. Inside it, create/link:
   - **Wishes Sheet**: stores `Wishes` (`Timestamp`, `Wish`) and `TugOfWar` (`Team`, `Cheers`, `Last Updated`).
   - **RSVP Sheet**: stores RSVP rows (`Timestamp`, `Full Name`, `Guest Count`).
   - **`UploadedPhotos`** (Drive folder): receives uploaded guest photos.
   - **`ApprovedPhotos`** (Drive folder): photos moved here appear live on the Memory Wall.

### 2. Deploy `Code.gs`

1. Open [Google Apps Script](https://script.google.com/) and paste the contents of [`Code.gs`](./Code.gs).
2. Set the spreadsheet and folder IDs/URLs at the top of `Code.gs`:
   ```javascript
   const WISHES_SPREADSHEET_ID = "YOUR_WISHES_SPREADSHEET_ID_OR_URL";
   const RSVP_SPREADSHEET_ID = "YOUR_RSVP_SPREADSHEET_ID_OR_URL";
   const UPLOADED_PHOTOS_FOLDER_ID = "YOUR_UPLOADED_PHOTOS_FOLDER_ID_OR_URL";
   const APPROVED_PHOTOS_FOLDER_ID = "YOUR_APPROVED_PHOTOS_FOLDER_ID_OR_URL";
   ```
3. Run `testWishesConnection`, `testRsvpConnection`, and `testPhotoFoldersConnection` in the Apps Script editor to authorize permissions and verify connectivity.
4. Click **Deploy** ➔ **New deployment** (or **Manage deployments** ➔ **Edit** ➔ **New version** when updating):
   - **Type**: Web app
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. Set the generated Web App URL as `VITE_APPS_SCRIPT_URL` in `.env` (and in your GitHub repository Secrets for CI builds).

---

## 🚢 Deployment

### Manual Deploy to GitHub Pages

Configured with Vite production base `/sodrimatic/` and `gh-pages`:

```bash
npm run deploy
```

### Automated Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml), which builds with `VITE_APPS_SCRIPT_URL` from repository secrets and publishes `dist/` to the `gh-pages` branch.

---

## 📄 License

Licensed under the [Apache-2.0 License](https://opensource.org/licenses/Apache-2.0).
