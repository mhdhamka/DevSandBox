<div align="center">

# ⚡ DevSandBox Engine

**An interactive, terminal-inspired developer portfolio platform featuring live spec analytics, AI-assisted project discovery, and architecture deep-dives.**

[Live Demo](https://localhost:3000) · [Report Bug](https://github.com) · [Request Feature](https://github.com)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.x-61dafb?logo=react)
![Theme](https://img.shields.io/badge/UI-Cyberpunk%20%2F%20Dark-c95bf5)

</div>

---

## 🎯 Overview

**DevSandBox Engine** breaks away from static, cookie-cutter portfolios. Built with a high-contrast cyberpunk dark aesthetic, it functions as an interactive developer workspace. Visitors can filter projects using natural language **AI Copilot presets**, inspect source code snippets, and review system architecture pipelines in real time.

---

## 📸 Interactive Inspector Preview

<div align="center">

![DevSandBox AI Analysis & Inspector](./src/assets/images/sandbox.png)

*AI-driven code analysis and interactive architecture inspector pane*

</div>

---

## ✨ Key Features

* **🎛️ Dynamic Theme & Accent Engine:** On-the-fly accent color swatches allowing users to customize UI glow states across the platform.
* **🤖 Copilot Smart Filter:** Query and preset filters (*Full-Stack Web App, GIS Mapping, MySQL Relational Schema, C++ OOP*) to instantly surface targeted engineering projects.
* **🔍 Project Modal Inspector:**
  * **Source Snippets:** Live code snippets directly embedded in the UI.
  * **AI Analysis:** Automated breakdown of core logic and database optimization strategies.
  * **Architecture Pipeline:** Step-by-step visual map of backend/frontend data flow.
* **⚡ Live Engine Telemetry:** Real-time metrics displaying system uptime, API response latency, and domain focus.
* **🛸 Cyberpunk Preloader:** Animated loader with glowing ring visualizer for smooth state transitions.

---

## 🛠️ Tech Stack

* **Frontend:** React.js, JavaScript (ES6+), Bootstrap 5, Tailwind CSS, Custom CSS3 Keyframes & Glow Utilities
* **Animations:** Framer Motion
* **Icons & Assets:** React Icons / Lucide Icons, SVG Tech Badges
* **State Management & Dynamic UI:** React State / Custom Theme Manager (`ThemeCustomizer.js`)

---

## 📁 Project Structure

```text
DevSandBox/
├── Images/                     # Screenshots and showcase media
├── public/                     # Static HTML & index assets
├── src/
│   ├── assets/                 # Graphics, images, tech icons & resume PDF
│   │   ├── images/
│   │   ├── projects/
│   │   ├── resume/
│   │   └── tech-icons/
│   ├── components/             # UI Components
│   │   ├── About/              # About Section & Engine Stats
│   │   ├── common/             # Navbar, Footer, Particle & Preloader
│   │   ├── Home/               # Hero & Home sections
│   │   ├── Projects/           # Main Project Showcase
│   │   ├── Resume/             # Resume Viewer
│   │   └── sandbox/            # Interactive Playground, Terminal & Modals
│   ├── context/                # Context API (Theme Management)
│   ├── data/                   # Dynamic project data JSON/JS
│   └── styles/                 # Custom CSS stylesheets
├── .env                        # Environment variables
├── package.json
└── README.md
```
---
⭐ If you found this project interesting, consider giving it a star!

Crafted with ⚡ by mhdhamka

</div>
