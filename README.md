# Pasaydan Foundation — Official NGO Web Platform

<div align="center">

  <img src="src/assets/LOGO.png" alt="Pasaydan Foundation Logo" width="120" height="120" />

  <h3>Empowering Lives, Restoring Hope & Transforming Communities</h3>

  <p>
    Official web portal for <strong>Pasaydan Foundation</strong>, a registered charitable NGO dedicated to providing healthcare, food, medicines, and comprehensive support to underprivileged individuals and families in Mumbai and beyond.
  </p>

  <p>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" /></a>
    <a href="https://razorpay.com/"><img src="https://img.shields.io/badge/Razorpay-Payment_Gateway-02042B?style=for-the-badge&logo=razorpay&logoColor=3395FF" alt="Razorpay" /></a>
  </p>

</div>

---

## 📑 Table of Contents

- [About Pasaydan Foundation](#-about-pasaydan-foundation)
- [Key Features](#-key-features)
- [Impact at a Glance](#-impact-at-a-glance)
- [Core Programs & Focus Areas](#-core-programs--focus-areas)
- [Tech Stack](#-tech-stack)
- [Project Architecture & Directory Structure](#-project-architecture--directory-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
  - [Running the Application](#running-the-application)
- [Available Scripts](#-available-scripts)
- [Payment Gateway Setup (Razorpay)](#-payment-gateway-setup-razorpay)
- [Design System & Theme](#-design-system--theme)
- [Contributing](#-contributing)
- [Contact & Socials](#-contact--socials)
- [License & Acknowledgments](#-license--acknowledgments)

---

## 🌿 About Pasaydan Foundation

**Pasaydan Foundation** is a Mumbai-based non-governmental organization (NGO) committed to serving humanity through compassion, direct action, and sustainable community empowerment.

### Core Pillars:

- **Healthcare & Medical Aid:** Free health checkup camps, essential medicines distribution, and diagnostic support.
- **Nutrition & Food Security:** Wholesome meals and nutrition programs for children and vulnerable families.
- **Elderly Care & Dignity:** Healthcare checkups, medicines, and emotional care for senior citizens.
- **Women Empowerment:** Skill-building workshops, health education, and livelihood support.
- **Youth Guidance & Community Development:** Mentorship programs and grassroots community initiatives.

---

## ✨ Key Features

- 🎨 **Modern, High-Performance UI**: Designed with Tailwind CSS v4, elegant typography (`Outfit` & `Playfair Display`), and subtle micro-interactions.
- 💳 **Integrated Razorpay Donation Gateway**:
  - Direct donation modal supporting preset amounts (₹500, ₹1,000, ₹2,500, ₹5,000) or custom donations.
  - Seamless Razorpay Checkout script integration with client-side form validation.
  - Global state management via React Context (`DonateContext`) for one-click modal opening from anywhere.
- 📈 **Animated Impact Counters**: Smooth count-up animations showcasing verified milestones (lives impacted, health camps conducted, hospital beds provided).
- 🪐 **Interactive Programs Section**: Orbital interactive bubble design highlighting focus initiatives with custom floating physics.
- 💬 **Impact Stories & Beneficiary Testimonials**: Interactive story switcher highlighting real-world community transformations.
- ⚡ **Floating Actions**: Quick floating actions for one-tap WhatsApp inquiries and smooth scroll-to-top navigation.
- 📱 **100% Responsive Design**: Pixel-perfect layout across mobile devices, tablets, laptops, and ultra-wide displays.
- 📬 **Newsletter & Community Outreach**: Community subscription component to keep donors and volunteers informed.

---

## 📊 Impact at a Glance

| Metric                       | Achievement | Description                                                           |
| :--------------------------- | :---------: | :-------------------------------------------------------------------- |
| **👥 Lives Supported**       | **35,000+** | Underprivileged individuals assisted through healthcare & food drives |
| **🩺 Health Camps**          |  **200+**   | Diagnostic and specialized medical camps across communities           |
| **🛏️ Hospital Beds**         |   **117**   | Beds arranged and supported for patients requiring emergency care     |
| **❤️ Charitable Healthcare** |  **24/7**   | Continuous emergency medicine and patient support operations          |

---

## 🎯 Core Programs & Focus Areas

1. **Healthcare Support:** Providing essential medicines, doctor consultations, and diagnostic tests to economically disadvantaged individuals.
2. **Women Empowerment:** Equipping women with self-sufficiency skills, reproductive health awareness, and educational tools.
3. **Elderly Care:** Ensuring aged individuals receive compassionate medical attention, nutritious diets, and emotional support.
4. **Community Development:** Fostering community hygiene, water access, awareness drives, and sustainable neighborhood initiatives.
5. **Nutrition Support:** Ensuring that children and growing families have access to wholesome daily nutrition.

---

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool / Bundler:** [Vite 6](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with `@tailwindcss/vite` and `tw-animate-css`
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/) (FontAwesome & Feather)
- **Payment Processing:** [Razorpay Standard Checkout SDK](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/)
- **Typography:** Google Fonts ([Outfit](https://fonts.google.com/specimen/Outfit) & [Playfair Display](https://fonts.google.com/specimen/Playfair+Display))
- **Linting & Code Quality:** ESLint with React Hooks and TypeScript rules

---

## 📂 Project Architecture & Directory Structure

```plaintext
pasaydan-ngo/
├── public/                     # Static public assets (Favicon, logos)
├── src/
│   ├── assets/                 # Image assets, banners, beneficiary photos & icons
│   │   ├── LOGO.png
│   │   ├── HeroBanner.png
│   │   ├── aboutus.png
│   │   ├── ourImpact.png
│   │   └── ...
│   ├── components/             # Modular React UI components
│   │   ├── AboutUs.tsx         # About the NGO section with scroll triggers
│   │   ├── AnimatedButton.tsx  # Reusable animated CTA button
│   │   ├── AnimatedSection.tsx # IntersectionObserver-based animations
│   │   ├── CountUp.tsx         # Dynamic animated statistics counter
│   │   ├── DonateModal.tsx     # Full-featured Razorpay donation dialog
│   │   ├── FloatingActions.tsx # WhatsApp CTA & Scroll-to-top button
│   │   ├── Footer.tsx          # Footer with social links, contact & sitemap
│   │   ├── Hero.tsx            # Hero banner section with CTA
│   │   ├── ImpactStories.tsx   # Testimonials and success stories carousel
│   │   ├── Navbar.tsx          # Responsive navigation bar with mobile drawer
│   │   ├── OurFocus.tsx        # Highlight cards for primary focus pillars
│   │   ├── OurImpact.tsx       # Verified impact statistics section
│   │   ├── Programs.tsx        # Interactive orbital programs showcase
│   │   ├── SectionTitle.tsx    # Standardized section heading component
│   │   ├── Subscribe.tsx       # Newsletter sign-up component
│   │   ├── VisionMission.tsx   # Mission, Vision and Value statement
│   │   └── WhatWeDo.tsx        # Who We Serve breakdown
│   ├── context/
│   │   └── DonateContext.tsx   # Context for modal open/close controls
│   ├── pages/
│   │   └── Home.tsx            # Assembled Home landing page
│   ├── App.tsx                 # Main application root wrapper
│   ├── index.css               # Global stylesheet & Tailwind CSS configuration
│   └── main.tsx                # React DOM entry point
├── .env.example                # Sample environment configuration file
├── eslint.config.js            # ESLint rules and settings
├── index.html                  # HTML entry template
├── package.json                # Project dependencies and script commands
├── tsconfig.json               # TypeScript base configuration
└── vite.config.ts              # Vite configuration with React compiler plugin
```

---

## 🚀 Getting Started

Follow these steps to set up and run the project locally on your machine.

### Prerequisites

Make sure you have the following installed on your machine:

- [Node.js](https://nodejs.org/) (Version **18.x** or higher recommended)
- [npm](https://www.npmjs.com/) (bundled with Node.js) or `yarn` / `pnpm`
- Git

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/pasaydan-ngo.git
   cd pasaydan-ngo
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

### Environment Configuration

1. Copy the sample environment file:

   ```bash
   cp .env.example .env
   ```

2. Open `.env` and add your **Razorpay Key ID**:
   ```env
   VITE_RAZORPAY_KEY_ID=rzp_test_your_key_here
   ```

> **Note:** To test donations without actual money deduction, use the `rzp_test_...` key from the [Razorpay Dashboard](https://dashboard.razorpay.com/#/access/api-keys).

### Running the Application

- **Start the Development Server:**

  ```bash
  npm run dev
  ```

  Open your browser at `http://localhost:5173` (or the port displayed in your terminal).

- **Create a Production Build:**

  ```bash
  npm run build
  ```

- **Preview the Production Build Locally:**
  ```bash
  npm run preview
  ```

---

## 📜 Available Scripts

In the project root, you can run the following commands:

| Command           | Description                                                                        |
| :---------------- | :--------------------------------------------------------------------------------- |
| `npm run dev`     | Launches the local Vite development server with Hot Module Replacement (HMR).      |
| `npm run build`   | Compiles TypeScript and builds minified production assets into `/dist`.            |
| `npm run preview` | Runs a local web server to test and inspect the `/dist` production build.          |
| `npm run lint`    | Analyzes code for syntax issues, typing errors, and style guidelines using ESLint. |

---

## 💳 Payment Gateway Setup (Razorpay)

The donation system uses **Razorpay Standard Checkout**:

1. Log in to [Razorpay Dashboard](https://dashboard.razorpay.com/).
2. Navigate to **Settings** > **API Keys**.
3. Generate a **Test Key ID** for staging/development or a **Live Key ID** for production.
4. Set the key in your `.env` file:
   ```env
   VITE_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxxx
   ```
5. When a user submits the donation modal, Razorpay's checkout opens with prefilled donor name, email, and phone number.

---

## 🎨 Design System & Theme

The project adheres to an earthy, philanthropic color palette:

| Token             | Hex Code  | Purpose                                              |
| :---------------- | :-------: | :--------------------------------------------------- |
| `primary`         | `#1F5D42` | Forest green — Trust, healing, and nature            |
| `primary-hover`   | `#14422E` | Deep green — Hover and active accents                |
| `secondary`       | `#F47A20` | Warm saffron orange — Compassion, energy, and action |
| `secondary-hover` | `#D96614` | Deep orange — Interactive button hovers              |
| `accent`          | `#DDE7DD` | Light mint green — Borders and subtle highlights     |
| `bg-base`         | `#F8F7F4` | Warm off-white — Clean, glare-free background        |
| `text-dark`       | `#2D2D2D` | Charcoal gray — High readability text                |

---

## 🤝 Contributing

Contributions, bug reports, and feature proposals are warmly welcomed!

1. Fork the repository
2. Create your feature branch:
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. Commit your changes:
   ```bash
   git commit -m "Add some AmazingFeature"
   ```
4. Push to the branch:
   ```bash
   git push origin feature/AmazingFeature
   ```
5. Open a **Pull Request**

---

## 📄 License & Acknowledgments

- **Copyright:** &copy; 2026 Pasaydan Foundation. All rights reserved.
- **Crafted with care by:** [DigitalDose](https://digitaldose.in)
