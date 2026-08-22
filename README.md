# DroneSkylineGoa75 – Next.js Aerial Cinematography Web App

> A modern, cinematic web application for **DroneSkylineGoa75** – Goa's premier DGCA-certified drone photography and 4K aerial videography studio. Built with **Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS**.

---

## 🌟 Key Features

- **Cinematic Dark Luxury Aesthetic:** Deep obsidian theme (`#080C14`) with luminous Electric Sky Cyan and Sunset Gold glows.
- **18 Dynamic & Static Routes (SSG):** 6 core pages, 7 dedicated service landing pages, and 5 SEO blog guides.
- **Interactive Shoot Estimator:** Custom package estimator that generates instant pre-filled WhatsApp booking requests.
- **4K Portfolio Lightbox:** High-resolution photo zoom and 4K video reel player modal.
- **SEO & Rich Schemas:** JSON-LD (`LocalBusiness`, `Service`, `Article`, `BreadcrumbList`), dynamic `sitemap.xml`, and `robots.txt`.
- **Mobile-First Conversions:** Floating WhatsApp concierge and sticky bottom action bar for instant call/WhatsApp bookings.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Custom CSS Variables & Glassmorphism
- **Icons:** Lucide React
- **Typography:** Google Fonts (`Plus Jakarta Sans`, `Inter`, `Space Grotesk`)
- **Animation & Transitions:** CSS Keyframes & Tailwind Transitions

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Test
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx                    # Root layout with Navbar, Footer, WhatsApp badge
│   ├── page.tsx                      # Cinematic Homepage
│   ├── about/page.tsx                # About us, DGCA certifications, safety
│   ├── services/
│   │   ├── page.tsx                  # Services catalog
│   │   └── [slug]/page.tsx           # Dynamic service landing pages (7 services)
│   ├── portfolio/page.tsx            # Filterable 4K aerial gallery & lightbox
│   ├── blog/
│   │   ├── page.tsx                  # Blog & Goa guides hub
│   │   └── [slug]/page.tsx           # Dynamic blog articles (5 guides)
│   ├── contact/page.tsx              # Contact info & shoot estimator
│   ├── robots.ts                     # Dynamic robots.txt
│   ├── sitemap.ts                    # Dynamic XML sitemap
│   └── globals.css                   # Theme tokens, glassmorphism utilities
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                # Glassmorphic responsive header with mobile drawer
│   │   ├── Footer.tsx                # Rich footer with links and SEO tags
│   │   ├── FloatingWhatsApp.tsx      # Floating WhatsApp concierge badge
│   │   └── MobileActionBar.tsx       # Bottom quick call / WhatsApp bar
│   ├── home/
│   │   ├── HeroSection.tsx           # 4K Video hero banner with live metrics
│   │   ├── ServiceHighlights.tsx     # Specialized service cards
│   │   ├── FleetShowcase.tsx         # Drone hardware specifications (DJI Mavic 3 Pro, CineWhoop)
│   │   ├── FeaturedWorks.tsx         # Recent aerial captures & lightbox triggers
│   │   ├── TestimonialsSection.tsx   # Verified client reviews
│   │   └── HomeFaq.tsx               # Frequently asked questions accordion
│   └── ui/
│       ├── ShootEstimator.tsx        # Interactive shoot package builder
│       ├── LightboxModal.tsx         # Full-screen photo and video modal
│       ├── FaqAccordion.tsx          # Smooth animated accordion
│       └── SectionHeader.tsx         # Reusable telemetry badge + glowing title
├── data/
│   ├── services.ts                   # 7 Specialized services dataset
│   ├── blogs.ts                      # 5 Blog guides dataset
│   ├── portfolio.ts                  # Media gallery dataset
│   ├── fleet.ts                      # Drone specs dataset
│   └── testimonials.ts               # Client testimonials dataset
├── public/
│   ├── assets/                       # Video loops, photography, brand logos
├── package.json
└── tsconfig.json
```

---

## 👨‍💻 Author & Credits

- **Client:** DroneSkylineGoa75 (`droneskylinegoa75@gmail.com` | `+91 80800 12602`)
- **Developer:** [Pramod Das](https://github.com/pramodDas-19)
- **Agency / Design:** [Neonstack19](https://neonstack19.in/)
