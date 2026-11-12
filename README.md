# 3D Custom Desk Configurator & E-commerce Platform

An interactive parametric 3D desk configurator built with **Next.js 15**, **React Three Fiber**, **Three.js**, **TypeScript**, and **Tailwind CSS**. Users can customize desk dimensions, materials, frame architecture, lighting, and workspace accessories in real time with deterministic pricing and an integrated checkout flow.

🔗 **Live Demo:** [https://custom-desk-3d.vercel.app](https://custom-desk-3d.vercel.app)

---

## Key Features

- **Parametric 3D Geometry:** Real-time procedural updates for tabletop width (`100–220 cm`), depth (`60–100 cm`), and height (`65–125 cm`) with instant surface area (`m²`) calculation.
- **Materials & Finishes:** 5 tabletop finishes (Natural Oak, Dark Walnut, Light Ash, Matte Graphite Black, Warm Silk White) and 3 metal frame coatings (Matte Black, Gloss White, Brushed Chrome).
- **Frame Architecture:** Classic 4-Leg Square, Scandinavian Round, and Dual-Motor Standing Desk with quick Sitting (`75 cm`) / Standing (`110 cm`) presets.
- **3D Setup Visualizers:**
  - Procedural **Ergonomic Task Chair** with seamless S-curve backrest and smooth **"Slide Under Desk"** animation (`useFrame` + `THREE.MathUtils.damp`).
  - **34" Curved UltraWide Monitor** on a mount arm.
  - **Workstation Setup** with felt desk mat and detailed aluminum laptop.
- **Smart RGB Ambient Backlight & Studio Environments:** Rear-edge LED strip with dynamic point lights and 3 environment presets (*Studio Clean*, *Warm Loft*, *Cyber Night*).
- **Camera Presets & Snapshot Export:** Instant Isometric, Front, and Top camera views plus 1-click PNG snapshot download.
- **Deterministic Pricing & Checkout Flow:** Real-time itemized price breakdown, Zod schema validation, Prisma ORM schema (`User`, `Configuration`, `Order`), and interactive Stripe-style checkout modal.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (Strict)
- **3D Rendering:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **State Management:** Zustand
- **Styling:** Tailwind CSS, Lucide Icons
- **Validation & Database:** Zod, Prisma ORM (PostgreSQL)
- **Payments:** Stripe Checkout & Webhook architecture
