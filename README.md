# Mall of America — Interactive Sales Deck

A cinematic, fully interactive browser-based sales deck for Mall of America — designed to replace fragmented pitch materials with a single immersive experience for retail tenants, sponsors, and event partners.

## Live Demo
Deploy via Vercel:

## Tech Stack
- React 18 + Vite
- Tailwind CSS v3
- Framer Motion
- Lucide React
- Cormorant Garamond + DM Sans (Google Fonts)

## Setup
```bash
npm install
npm run dev       # development
npm run build     # production build
npm run preview   # preview build
```

## Structure
```
src/
├── components/
│   ├── Nav.jsx           # Sticky nav, mobile menu
│   ├── Hero.jsx          # Cinematic video hero + stats bar
│   ├── WhyMOA.jsx        # Property overview + stats grid
│   ├── Retail.jsx        # Retail env, tenants, luxury wing
│   ├── Dining.jsx        # F&B section
│   ├── Entertainment.jsx # Attractions grid
│   ├── Events.jsx        # Event types + past highlights
│   ├── Sponsorship.jsx   # 3 partnership tiers
│   ├── Leasing.jsx       # 4 leasing paths
│   ├── Contact.jsx       # 3-path inquiry form
│   ├── CustomCursor.jsx  # Gold cursor
│   └── Footer.jsx
├── hooks/
│   └── useInView.js      # Scroll animation hook
├── App.jsx               # Loading screen + root
└── index.css             # Design tokens + utilities
```

## Design Decisions
- **Luxury Dark Editorial** aesthetic: black + gold, Cormorant Garamond, cinematic pacing
- **Non-linear navigation**: users jump directly to their section of interest
- **Three CTA paths**: every section drives toward leasing, sponsorship, or event booking
- **Scroll animations**: Intersection Observer triggers Framer Motion per section

## AI Tools Used
- Claude (Anthropic) — architecture, all JSX/CSS, animations, copywriting
- Unsplash + Wikipedia Commons — supplemental imagery

## What I'd Improve With More Time
- Self-hosted MOA video assets for better autoplay reliability
- AI-generated luxury retail renderings (Midjourney)
- Interactive SVG property floor map
- Animated stat counters on scroll
- CRM integration (HubSpot/Salesforce) on contact form
- Deeper venue sub-modules per section
