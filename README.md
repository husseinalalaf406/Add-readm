<div align="center">

# 🎬 NetMovies — AI-Powered Movie & TV Discovery Platform

**A bilingual (English / Arabic RTL), responsive movie and TV discovery web application featuring a WebGL shader hero showcase, server-side AI recommendation assistant, real-time TMDB search, and persistent watchlist management.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-25eb81?style=for-the-badge&logo=netlify&logoColor=0a0a0f)](https://graceful-pony-07cf2f.netlify.app/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![React Router](https://img.shields.io/badge/React_Router_v7-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Material UI](https://img.shields.io/badge/MUI_v7-007FFF?style=for-the-badge&logo=mui&logoColor=white)](https://mui.com/)
[![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![i18next](https://img.shields.io/badge/i18next-EN_%7C_AR_(RTL)-26A69A?style=for-the-badge&logo=i18next&logoColor=white)](https://www.i18next.com/)
[![OGL WebGL](https://img.shields.io/badge/OGL-WebGL_Shaders-111111?style=for-the-badge&logo=webgl&logoColor=white)](https://github.com/oframe/ogl)
[![Google GenAI](https://img.shields.io/badge/Google_GenAI_SDK-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![TMDB API](https://img.shields.io/badge/TMDB_API-01B4E4?style=for-the-badge&logo=themoviedatabase&logoColor=white)](https://www.themoviedb.org/)

</div>

---

## 🔗 Live Demo

- **Deployed Website:** **[https://graceful-pony-07cf2f.netlify.app/](https://graceful-pony-07cf2f.netlify.app/)**
  *(Note: Detected from the project's existing deployment configuration. Update this URL manually if you publish to a new domain.)*

---

## 📖 Project Overview & Objectives

**NetMovies** (packaged as `Movie Tracker`) is a full-featured entertainment discovery SPA built with **React 19** and backed by a **server-side API proxy** (`src/setupProxy.js`). Rather than exposing third-party API credentials in the browser, all requests to **The Movie Database (TMDB)** and **AI recommendation models** route through dedicated backend endpoints.

### Core Engineering Objectives
1. **Rich Content Discovery:** Provide seamless browsing across Trending, Now Playing, Upcoming, Top Rated, Popular TV Shows, and curated genre feeds (Action, Comedy, Kids & Family, and Personalized Interests).
2. **Secure AI Integration:** Embed an interactive mood-based AI Movie Assistant directly in the hero showcase while keeping API keys strictly server-side.
3. **Global Accessibility (EN / AR):** Deliver first-class internationalization with automatic `LTR` / `RTL` layout switching, localized TMDB queries, and language-aware fallback fetching.
4. **Resilient User Experience:** Guarantee graceful degradation with skeleton loaders, offline detection, typed error views (`404`, `offline`, `network`, `api`), and server-side mock fallbacks when external API keys are absent.

---

## ✨ Key Features & Functionalities

### 🤖 AI Movie Assistant & WebGL Hero Showcase (`src/Hero.js`)
- **Live Featured Presentation:** Automatically pulls the #1 weekly trending title from TMDB with backdrop art, rating, release year, and localized genres.
- **Custom GLSL WebGL Backdrop:** Uses **OGL** (`Renderer`, `Program`, `Mesh`, `Triangle`) to render a procedural fragment shader with hue shifting, scanlines, noise, and coordinate warping.
- **Mood-Based AI Recommendations:** Conversational assistant supporting quick-prompt chips, auto-expanding textarea, `Ctrl+Enter` / `Cmd+Enter` submission, typing indicators, and automatic Arabic/English detection via `POST /api/ai/recommend`.

### 🔍 Real-Time Search & Discovery (`src/navbar.js`, `src/search.js`, `src/Card.js`)
- **Multi-Viewport Search Bar:** Dedicated search inputs for desktop, tablet, and mobile viewports that navigate and stream live results from TMDB (`/search`).
- **Search History & Suggestions:** Persists up to 5 recent searches in `localStorage` with single-item delete, clear-all controls, and localized trending search chips.
- **Interactive Horizontal Carousels:** Custom scroll containers on the Home page featuring smooth scrolling, live progress bars, directional RTL/LTR arrow controls, and a dynamic **"Based on your interests"** row unlocked once a user selects or explores a genre.

### 🎞️ Deep-Dive Movie Details & Trailer Playback (`src/detels.js`, `src/MovieCard.js`)
- **Autoplaying Hero Preview:** Plays muted YouTube `Clip` or `Teaser` previews (strictly excluding full trailers from the ambient hero) via the YouTube IFrame `postMessage` API—complete with play/pause, mute/unmute, seamless looping, and a 5-second fallback button if browser autoplay is blocked.
- **Quick-Watch Modal:** Any `MovieCard` supports opening an embedded YouTube trailer modal directly from hover overlays.
- **Comprehensive Metadata:** Displays an expandable storyline, a 10-card **Movie Facts** grid (runtime, release date, original language, production countries, companies, genres, budget, revenue, popularity, vote count via `Intl.NumberFormat`), top 10 **Cast** profiles, paginated **Reviews** (3 per page with expandable text), and **Similar Movies**.

### ❤️ Persistent Watchlist, Preferences & Theme (`src/context/GlobalContext.js`, `src/FavoritesPage.js`, `src/interests.js`)
- **Global Favorites State:** Managed via React Context (`GlobalProvider`) and synced to `localStorage` (`movie-watchlist`), accessible across cards, details pages, and the `/favorites` view.
- **Genre Personalization (`/Interests`):** Interactive genre selector (`Action`, `Comedy`, `Drama`, `Sci-Fi`, `Romance`, `Mystery`) saved to `preferred_genre` in `localStorage` to tailor the Home feed and Interests page.
- **Light & Dark Mode:** Instant theme switching persisted in `localStorage` (`site-theme`) and applied via CSS custom properties (`body.dark-mode`).

---

## 🛠️ Technology Stack

| Category | Technologies & Libraries |
| :--- | :--- |
| **Frontend Core** | React `19.1.1`, React DOM `19.1.1`, React Router DOM `7.8.2`, Create React App (`react-scripts 5.0.1`) |
| **UI & Styling** | Bootstrap `5.3.8`, React-Bootstrap `2.10.10`, Material UI (`@mui/material` & `@mui/icons-material` `7.3.1`), Emotion `11.14`, `react-loading-skeleton`, Custom CSS (`src/App.css`) |
| **3D / Shaders** | `ogl` (`1.0.11`) — custom GLSL vertex & fragment shaders |
| **Internationalization** | `i18next` (`26.3.6`), `react-i18next` (`17.0.9`) — English (`en`) & Arabic (`ar` RTL) |
| **AI & Data Proxy** | `@google/genai` (`2.24.0`), Node.js `https` & Express proxy middleware (`src/setupProxy.js`), TMDB REST API v3 |
| **Animation & Metrics** | `gsap` (`3.13.0`), Browser `IntersectionObserver` API, `web-vitals` (`2.1.4`) |
| **Testing** | `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event` |

---

## 🏗️ Software Architecture & Project Structure

The application follows a modular SPA architecture with clear separation between routing, global state, API URL construction, server-side proxy middleware, and presentation components.

```text
├── public/
│   ├── index.html               # HTML shell with Bootstrap 5 CDN & OpenGraph metadata
│   ├── manifest.json            # Web app manifest
│   └── ...                      # Icons and robots.txt
├── screenshots/                 # Application UI screenshots
├── src/
│   ├── api/
│   │   └── tmdb.js              # Proxy URL builder utility (getTmdbUrl)
│   ├── context/
│   │   └── GlobalContext.js     # React Context for watchlist & light/dark theme persistence
│   ├── App.js                   # Route definitions, offline listener, scroll-reveal observer, live search
│   ├── App.css                  # Theme tokens, RTL overrides, responsive breakpoints, component styles
│   ├── index.js                 # App bootstrap with BrowserRouter & i18n initialization
│   ├── i18n.js                  # EN & AR translation dictionaries
│   ├── setupProxy.js            # Server-side proxy for TMDB & AI endpoints + mock fallback layer
│   ├── navbar.js                # Sticky responsive navbar, dropdowns, theme/lang toggles, recent search
│   ├── Hero.js                  # Featured trending banner, OGL WebGL shader canvas & AI Assistant UI
│   ├── Home.js                  # Landing page orchestrating Hero & Home sections
│   ├── Card.js                  # Horizontal scroll carousels with progress tracking & RTL controls
│   ├── show.js                  # Reusable category grid layout with localized headers & skeletons
│   ├── MovieCard.js             # Poster card with favorite toggle & instant trailer modal
│   ├── detels.js                # Movie details page (preview player, facts, cast, reviews, similar)
│   ├── FavoritesPage.js         # Saved watchlist grid & empty-state view
│   ├── interests.js             # Genre preference selector & curated showcase
│   ├── search.js                # Search results page & empty-state category shortcuts
│   ├── trending.js              # Weekly trending movies page
│   ├── Now-playing.js           # In-theaters movies page
│   ├── upcoming.js              # Upcoming releases page
│   ├── top-rated.js             # Top rated movies page
│   ├── TV.js                    # Popular/trending TV shows page
│   ├── action.js                # Action genre page (TMDB genre 28)
│   ├── comady.js                # Comedy genre page (TMDB genre 35)
│   ├── kids.js                  # Kids & Family page (TMDB genres 16, 10751)
│   ├── Footer.js                # Multi-column footer with newsletter form & legal/contact modals
│   ├── ErrorDisplay.js          # Unified error screen for 404, offline, network & API states
│   └── IconBadge.js             # Standardized circular/rounded icon badge component
├── .env.example                 # Environment variable template
├── metadata.json                # App metadata & capabilities
└── package.json                 # Dependencies & npm scripts
```

### Proxy & Data Flow
1. **TMDB Requests:** Frontend views request `/.netlify/functions/tmdb?path=...` (also exposed at `/api/tmdb`), which `src/setupProxy.js` intercepts server-side, attaches `TMDB_API_KEY`, and forwards to `https://api.themoviedb.org/3`. If no key is configured or upstream fails, `setupProxy.js` serves a built-in bilingual mock catalog of movies and TV shows so the app remains fully navigable.
2. **AI Requests:** `Hero.js` sends `POST /api/ai/recommend` with `{ prompt, language }`. `setupProxy.js` routes the request to `@google/genai` (or OpenRouter if an `sk-or-` key is detected) with contextual fallback recommendations if keys are missing or models are temporarily unavailable.

---

## 🌐 APIs & External Services Used

- **The Movie Database (TMDB) API v3:** Movies, TV shows, genre discovery, search, credits/cast, videos, reviews, and similar titles, plus TMDB image CDN (`image.tmdb.org/t/p/`).
- **Google Gemini API (`@google/genai`):** Server-side natural-language movie and TV recommendation engine (with OpenRouter API compatibility in `setupProxy.js`).
- **YouTube IFrame Embed & Player API:** Embedded trailers and interactive `postMessage`-controlled hero video previews.

---

## 📸 Screenshots

> *Note: The screenshots below are included in the repository's `screenshots/` directory and showcase core application views.*

| Movie Details (Light Mode) | Embedded Trailer Player |
| :---: | :---: |
| ![Movie Details Light Mode](./screenshots/screenshot3.png) | ![Embedded Trailer Player](./screenshots/screenshot4.png) |

| Favorites Action State | Watchlist / Favorites Grid |
| :---: | :---: |
| ![Favorites Action State](./screenshots/screenshot5.png) | ![Favorites Grid](./screenshots/screenshot6.png) |

| Discover Navigation Dropdown | Movie Details (Dark Mode) |
| :---: | :---: |
| ![Discover Navigation Dropdown](./screenshots/screenshot7.png) | ![Movie Details Dark Mode](./screenshots/screenshot10.png) |

---

## 📱 Responsive Design & User Experience

- **Multi-Breakpoint Layout:** Tailored navigation and layouts across desktop, tablet, and mobile (`<= 768px` and `>= 769px` breakpoints in `src/App.css`), including viewport-specific search inputs (`desktop-search-form`, `tablet-search-form`, `mobile-navbar-search-form`) and a collapsible mobile drawer with backdrop overlay.
- **Full RTL Support:** Switching to Arabic updates `document.documentElement.dir = "rtl"` and adapts typography, carousel scroll directions, pagination arrow orientation, and radial hero gradients.
- **Perceived Performance:** Custom pulsing skeleton loaders across carousels, grids, hero banners, cast lists, trailers, and reviews, paired with lazy-loaded poster/cast images (`loading="lazy"`) and `IntersectionObserver` scroll-reveal animations.

---

## 🧩 Technical Challenges & Implemented Solutions

1. **Securing API Keys in a Client-Side SPA**
   - *Challenge:* Standard Create React App builds expose `REACT_APP_*` variables in the browser bundle.
   - *Solution:* Implemented server-side proxy endpoints in `src/setupProxy.js` (`/api/tmdb`, `/.netlify/functions/tmdb`, `/api/ai/recommend`) so `TMDB_API_KEY` and `GEMINI_API_KEY` remain strictly on the server, alongside graceful mock fallbacks for zero-config local previews.
2. **Incomplete Localization Metadata from External APIs**
   - *Challenge:* TMDB frequently returns empty `overview`, `title`, or `videos` arrays when queried with `language=ar`.
   - *Solution:* Built a cascading fallback pipeline in `src/Hero.js`, `src/detels.js`, and `src/MovieCard.js` that detects missing Arabic fields and automatically merges English (`en-US`) or global (`language`-agnostic) responses without leaving blank UI sections.
3. **Strict Control Over Autoplaying YouTube Hero Previews**
   - *Challenge:* Browser autoplay policies block unmuted embeds, and iframes often ignore initial mute parameters before the player listener initializes.
   - *Solution:* Engineered a `postMessage` synchronization handler in `src/detels.js` with `isMutedRef` tracking, staggered mute enforcement, seamless end-of-video looping, and a 5-second timeout that swaps to a manual Play button if autoplay is blocked.
4. **Directional Carousel Math in RTL & LTR**
   - *Challenge:* Browser `scrollLeft` behavior differs between LTR and RTL modes, breaking naive scroll-progress and disabled-button calculations.
   - *Solution:* Normalized `Math.abs(el.scrollLeft)` in `src/Card.js` and inverted left/right button disabled states and `aria-label` values based on active `i18n.language`.

---

## ⚙️ Installation & Local Setup

### Prerequisites
- **Node.js** (v18+ or v22 recommended) and **npm**

### Steps
1. **Clone the repository**
   ```bash
   git clone https://github.com/husseinalalaf406/movie-app-react.git
   cd movie-app-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (optional — see below; the app also includes built-in mock fallbacks for local testing without keys)
   ```bash
   cp .env.example .env
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will run on `http://localhost:3000`.

### Available Scripts
- `npm run dev` / `npm start` — Starts the development server on port `3000` (`0.0.0.0`) with proxy middleware enabled.
- `npm run build` — Creates a production build in `build/` and copies it to `dist/`.
- `npm run lint` — Runs ESLint across `src/`.
- `npm test` — Launches the React Testing Library test runner.

---

## 🔐 Environment Variable Configuration

Create a `.env` file in the project root (never commit `.env` to version control). Only the variable names from `.env.example` are required:

```env
TMDB_API_KEY=your_tmdb_v3_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

- `TMDB_API_KEY`: Used server-side by `src/setupProxy.js` to query TMDB v3 endpoints. (Also supports `REACT_APP_TMDB_API_KEY` if set in your environment.)
- `GEMINI_API_KEY`: Used server-side by `src/setupProxy.js` with `@google/genai` (or OpenRouter if an `sk-or-` key is provided).
- **Zero-Key Fallback:** If either key is omitted locally, `src/setupProxy.js` automatically serves built-in bilingual mock movie/TV data and contextual recommendations so reviewers can test all UI flows immediately.

---

## 💡 Skills Demonstrated

- **Modern React Engineering:** Hooks (`useState`, `useEffect`, `useRef`, `useCallback`), React Router v7 dynamic routing, Context API state management, and `localStorage` persistence.
- **API Integration & Security:** Server-side API proxying, multi-step fallback fetching, query normalization, and graceful error/offline state handling.
- **Frontend Architecture & UI Craft:** Responsive CSS architecture, Light/Dark theming, custom WebGL GLSL shader integration (`ogl`), skeleton loading states, and `IntersectionObserver` animations.
- **Internationalization (i18n):** Full English/Arabic localization with dynamic `LTR`/`RTL` layout mirroring and locale-aware number/date formatting.
- **AI Product Integration:** Building an interactive conversational recommendation experience powered by `@google/genai` with clean prompt UX and resilient fallbacks.

---

## 🚀 Future Improvements

- **Production Backend Deployment:** Extract `src/setupProxy.js` into standalone serverless functions or an Express server so `/api/tmdb` and `/api/ai/recommend` run seamlessly in production builds as well as development.
- **Expanded Automated Test Coverage:** Replace the default CRA smoke test in `src/App.test.js` with unit and integration tests covering `GlobalContext`, `MovieCard`, search flows, and RTL rendering.
- **Dedicated TV Show Details Route:** Add a `/tv/:id` details view (currently `src/TV.js` notes `/tv/${show.id}` for future expansion, while `MovieCard` routes to `/movie/:id`).
- **Pagination & Infinite Scroll:** Add multi-page browsing on category and search result pages beyond page 1.

---

## 👤 Author & Contact

- **GitHub:** [@husseinalalaf406](https://github.com/husseinalalaf406)
- **Repository:** [husseinalalaf406/movie-app-react](https://github.com/husseinalalaf406/movie-app-react)
- **Email:** [husseinalalaf406@gmail.com](mailto:husseinalalaf406@gmail.com)