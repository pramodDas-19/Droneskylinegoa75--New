# Design & Portfolio Upgrade Plan — DroneSkylineGoa75

> Goal: Turn the portfolio and overall visual experience into a high-converting showcase that builds immediate trust with wedding couples, luxury resorts, real estate developers, and commercial brands in Goa.

---

## 1. Portfolio Upgrade (Primary Focus)

### A. Showreel Hero & Quick Proof Strip (`app/portfolio/PortfolioClient.tsx`)
- **Auto-playing muted 4K Showreel Hero** (or toggleable *Watch Full Showreel* modal) at the top of `/portfolio` so visitors immediately see aerial motion within 2 seconds.
- **Proof Bar** below the hero: `200+ Goa Shoots` · `DGCA Certified` · `4K 60FPS / 10-Bit D-Log` · `24–48h Turnaround`.

### B. Smarter Filtering & Layout (`PortfolioClient.tsx` & `FeaturedWorks.tsx`)
- **Dual Filter Controls**:
  1. Category pills: `All` · `Weddings` · `Resorts` · `Real Estate` · `Commercial` · `Social Reels` (with live item counts, e.g., `Weddings (3)`).
  2. Media type toggle: `All Media` · `Videos & Reels` · `48MP Stills`.
- **Aspect-Aware Bento / Masonry Grid**:
  - Give `aspect: "portrait"` items (9:16 Social Reels) a tall vertical card (`aspect-[9/16]` or spanning 2 rows on desktop) and `aspect: "landscape"` items a clean `16:10` / `16:9` card so vertical reels look native instead of cropped.
- **Hover Video Preview**:
  - On desktop hover for `type: "video"` cards, silently auto-play a muted preview loop of the clip so the gallery feels alive before even clicking.

### C. Upgraded Lightbox Modal (`components/ui/LightboxModal.tsx`)
- **Prev / Next Navigation**: Left/right arrows + keyboard `ArrowLeft` / `ArrowRight` support so visitors can browse the entire portfolio without closing the modal.
- **Shoot Metadata & Conversion CTA**:
  - Show shoot details (Location, Camera/Drone used, Resolution/FPS, Client Type).
  - Add a **"Book a Similar Shoot"** button (opens `BookingModal` pre-filled with that category, or opens WhatsApp with the project title pre-filled).

### D. Real Client Case Studies & Richer Portfolio Data (`data/portfolio.ts`)
- Expand `PortfolioItem` with optional `droneUsed`, `clientResult` (e.g., *"Increased direct resort inquiries by 40%"*), and `serviceSlug` (linking directly to `/services/[slug]`).
- Replace any duplicate/placeholder thumbnails in `data/portfolio.ts` with real client shoots as new media is added, and include dedicated case-study badges for top projects.

---

## 2. Sitewide Design & Conversion Upgrade

### A. Visual Polish & Typography Hierarchy
- **Consistent Card System**: Standardize border radius (`rounded-3xl`), subtle glass/border contrast, and hover elevation across Service cards, Portfolio cards, Location cards, and Blog cards.
- **Cleaner Hero Readability**: Ensure hero badges, H1 headlines, and dual CTAs have strong contrast over video/photo backgrounds on both mobile (`375px`) and desktop (`1440px`).

### B. Homepage Conversion Flow (`app/page.tsx` & `components/home/*`)
- **Hero Section (`HeroSection.tsx`)**: Tighten above-the-fold spacing so the primary CTA (*Book a Drone Shoot* + *Watch Showreel* / *WhatsApp Quote*) is 100% visible without scrolling on standard laptop and mobile screens.
- **Featured Works (`FeaturedWorks.tsx`)**: Upgrade to match the new aspect-aware cards + hover video preview + direct link to filtered `/portfolio?category=...`.
- **Interactive Shoot Estimator (`ShootEstimator.tsx`)**: Surface or link the estimator clearly from `/services` and `/contact` so serious buyers can estimate package scope before messaging on WhatsApp.

### C. Performance & Core Web Vitals
- Keep `preload="metadata"` on portfolio videos and lazy-load offscreen video previews so LCP stays fast.
- Ensure all `next/image` components have accurate `sizes` props and zero layout shift (`CLS = 0`).

---

## 3. Recommended Execution Order
1. **Step 1 — Portfolio Data & Lightbox Upgrade**: Extend `data/portfolio.ts` schema, add Prev/Next + keyboard navigation + *"Book Similar Shoot"* CTA in `LightboxModal.tsx`.
2. **Step 2 — Portfolio Grid & Hover Video Previews**: Upgrade `PortfolioClient.tsx` and `FeaturedWorks.tsx` with count badges, media-type filter, aspect-aware cards, and muted hover previews.
3. **Step 3 — Design Polish & Conversion Flow**: Refine `HeroSection.tsx` above-the-fold framing, card consistency, and mobile tap targets across `/`, `/services`, and `/contact`.
4. **Step 4 — Verification**: Run `npm run build` and visually verify desktop + mobile views in the browser.
