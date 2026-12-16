<div align="center">
  <img src="./docs/assets/hero.svg" alt="GIFT CFO Intelligence Hub" width="100%" />
</div>

<br />

<div align="center">

[![Live Demo](https://img.shields.io/badge/Live%20Demo-gift--cfo--intelligence--hub.surge.sh-f59e0b?style=for-the-badge)](https://gift-cfo-intelligence-hub.surge.sh)
[![GitHub Stars](https://img.shields.io/github/stars/MRMANASRAKHOLIA/gift-cfo-intelligence-hub?style=flat&color=f59e0b)](https://github.com/MRMANASRAKHOLIA/gift-cfo-intelligence-hub/stargazers)
[![Last Commit](https://img.shields.io/github/last-commit/MRMANASRAKHOLIA/gift-cfo-intelligence-hub?color=38bdf8)](https://github.com/MRMANASRAKHOLIA/gift-cfo-intelligence-hub/commits/main)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)

**Live App:** [https://gift-cfo-intelligence-hub.surge.sh](https://gift-cfo-intelligence-hub.surge.sh)

</div>

# GIFT CFO Intelligence Hub

A single operating system for a consulting venture targeting **GIFT City / IFSC** and **NRI-driven** financial-services opportunities — research, product validation, content and sales in one place.    

## ✨ Features

| Module | What it does |
| --- | --- | 
| 📊 **Dashboard** | Pipeline health, task list, key metrics at a glance |
| 🔍 **Company Research** | Structured research notes on GIFT City, IFSC, IFSCA, FinTech, banking & capital markets with sources and review statuses |
| 🏁 **Competitor Research** | Competitor profiles, positioning and monitoring |
| 🌍 **Global NRI Research** | Prospect intelligence across UAE, Saudi, Qatar, Singapore, UK, US and more | 
| 💡 **Product Ideas** | Idea → research → validation → prioritized backlog |
| 🧪 **MVP Lab** | MVP status, feature checklists and iteration tracking |
| ✍️ **Content Studio** | Content pillars, pipelines (Idea → Published → Analytics) and formats |
| 📈 **Leads CRM** | Lead pipeline from Research → Qualified → Meeting → Proposal → Converted |
| 📰 **Weekly Reports** | Auto-generated weekly summaries |
| 🎤 **Final Presentation** | Exportable presentation deck |
| 🤖 **AI Copilot** | In-app assistant |
| 🔐 **Roles & Auth** | Admin / Researcher / Editor / Viewer roles with protected routes |

## 🛠 Tech Stack
 
- **React 19** + **Vite 8** (Oxlint)
- **React Router v7** for routing
- **Dexie (IndexedDB)** for local persistence with seeded demo data
- **Chart.js / react-chartjs-2** for analytics
- **Lucide React** icons
- **jsPDF + html2canvas** for PDF/export
- **Fuse.js** for fuzzy search

## 🚀 Getting Started
 
```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run lint     # run oxlint
npm run preview  # preview production build
``` 

Open the printed local URL and sign in with the demo credentials shown on the login screen (any password works).

<details>
<summary><b>📁 Project Structure</b></summary>

```
src/
├── components/
│   ├── common/       # Reusable UI (cards, tables, modals, badges)
│   └── layout/       # Sidebar & Topbar shell
├── contexts/         # AuthContext (roles/login), AppContext (state + toasts)
├── db/               # Dexie schema, hooks & demo seed data
├── pages/            # One file per module (Dashboard, LeadsCRM, ...)
├── utils/            # Constants/enums + helpers
├── App.jsx           # Routes & protected layout
└── index.css         # Design system & component styles
```

</details>

## 👥 Roles                                        

- **Admin** — full access
- **Researcher** — research & product modules
- **Editor** — content studio 
- **Viewer** — read-only 

## 📄 License 
 
Private project — all rights reserved.

---

## Star History

<div align="center">
  <a href="https://star-history.com/#MRMANASRAKHOLIA/gift-cfo-intelligence-hub&Date">
    <img src="https://api.star-history.com/svg?repos=MRMANASRAKHOLIA/gift-cfo-intelligence-hub&type=Date" alt="Star History Chart" width="100%" />
  </a>
</div>
 
