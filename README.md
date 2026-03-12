# AI Simulation Platform – Frontend

Welcome 👋  
This is the frontend for the AI Simulation Platform.

---

## Getting Started

### 1. Clone the repo
```bash
git clone <repo-url>
cd frontend

### 2. install dependencies
```bash
npm install

### 3.start the server
npm run dev


```js
module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
  },
  parser: "@typescript-eslint/parser",
  plugins: ["react", "react-hooks", "import", "boundaries"],
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
  ],
  rules: {
    // Enforce component naming
    "react/function-component-definition": [
      "error",
      { namedComponents: "function-declaration" },
    ],

    // Prevent logic in components
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["../features/*"],
            message: "Do not import business logic directly into components.",
          },
        ],
      },
    ],

    // Enforce hook naming
    "react-hooks/rules-of-hooks": "error",

    // Clean code
    "no-console": ["warn", { allow: ["warn", "error"] }],
  },
  settings: {
    react: { version: "detect" },
  },
};
```
---

# Project Structure (TL;DR)

pages/ → Routes & layouts
components/ → UI only
features/ → Business logic
integrations/ → External tools (GitHub, Figma, etc.)
styles/ → Tailwind + theme
docs/ → Rules & standards

Important Rules
Do NOT put logic in components
Do NOT call APIs directly in UI
Follow naming conventions
If unsure, ask before refactoring

Testing (Simple)
You are NOT required to write tests for everything.
Required:
App must load
TypeScript must pass
ESLint must pass

We only write tests for:
Simulations
Integrations
Critical flows

Turnve/
│
├── public/
│   └── favicon.svg
│
├── src/
│   │
│   ├── app/
│   │   ├── App.tsx
│   │   ├── App.smoke.test.tsx        # ONE global safety-net test
│   │   ├── router.tsx
│   │   └── providers.tsx             # theme, auth, query, etc.
│   │
│   ├── pages/
│   │   ├── Landing/
│   │   │   └── Landing.page.tsx
│   │   │
│   │   ├── Dashboard/
│   │   │   └── Dashboard.page.tsx
│   │   │
│   │   ├── Simulations/
│   │   │   └── Simulations.page.tsx
│   │   │
│   │   ├── SimulationRoom/
│   │   │   └── SimulationRoom.page.tsx
│   │   │
│   │   └── Profile/
│   │       └── Profile.page.tsx
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button/
│   │   │   │   └── Button.tsx
│   │   │   ├── Modal/
│   │   │   │   └── Modal.tsx
│   │   │   └── Loader/
│   │   │       └── Loader.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Navbar/
│   │   │   │   └── Navbar.tsx
│   │   │   └── Sidebar/
│   │   │       └── Sidebar.tsx
│   │   │
│   │   └── integrations/
│   │       ├── IntegrationCard/
│   │       │   └── IntegrationCard.tsx
│   │       └── ArtifactPreview/
│   │           └── ArtifactPreview.tsx
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── auth.logic.ts
│   │   │   └── auth.state.ts
│   │   │
│   │   ├── simulations/
│   │   │   ├── simulation.logic.ts
│   │   │   └── simulation.state.ts
│   │   │
│   │   ├── projects/
│   │   │   ├── project.logic.ts
│   │   │   └── project.state.ts
│   │   │
│   │   └── chat/
│   │       ├── chat.logic.ts          # mentor / client / reviewer logic
│   │       └── chat.roles.ts
│   │
│   ├── integrations/                  # CORE INTEGRATION STACK
│   │   ├── github/
│   │   │   ├── github.types.ts
│   │   │   ├── github.adapter.ts
│   │   │   └── github.mock.ts
│   │   │
│   │   ├── figma/
│   │   │   ├── figma.types.ts
│   │   │   ├── figma.adapter.ts
│   │   │   └── figma.mock.ts
│   │   │
│   │   ├── notion/
│   │   │   ├── notion.types.ts
│   │   │   ├── notion.adapter.ts
│   │   │   └── notion.mock.ts
│   │   │
│   │   ├── google/
│   │   │   ├── google.types.ts
│   │   │   ├── google.adapter.ts
│   │   │   └── google.mock.ts
│   │   │
│   │   └── chat/
│   │       ├── chat.types.ts
│   │       ├── chat.adapter.ts
│   │       └── chat.mock.ts
│   │
│   ├── tracks/                        # ADVANCED (PHASE 2)
│   │   ├── frontend/
│   │   │   └── frontend.track.ts
│   │   ├── product-design/
│   │   │   └── product-design.track.ts
│   │   ├── data/
│   │   │   └── data.track.ts
│   │   └── business/
│   │       └── business.track.ts
│   │
│   ├── services/
│   │   └── apiClient.ts               # backend-agnostic HTTP layer
│   │
│   ├── hooks/
│   │   └── useSimulation.ts
│   │
│   ├── store/
│   │   └── index.ts                   # global state (zustand/redux/etc.)
│   │
│   ├── utils/
│   │   └── formatScore.ts
│   │
│   ├── styles/
│   │   ├── index.css                  # @import "tailwindcss";
│   │   └── theme.css
│   │
│   └── test/
│       ├── setup.ts                   # jest-dom, global mocks
│       ├── mocks/
│       └── factories/
│
├── tests/
│   └── e2e/                           # Playwright (later, optional)
│
├── docs/
│   ├── frontend-standards.md          # naming, structure, rules
│   ├── testing-guidelines.md          # when tests are required
│   └── integrations.md
│
├── index.html
├── tailwind.config.js                 # OPTIONAL (design tokens only)
├── vite.config.ts
├── vitest.config.ts
├── playwright.config.ts               # optional
├── tsconfig.json
├── package.json
└── README.md



project root 
ai-simulation-web/
│
├── public/
│
├── src/
│
├── tests/                   # E2E only (Playwright / Cypress)
│
├── .env.example
├── index.html
├── package.json
├── vite.config.ts           
├── vitest.config.ts
├── playwright.config.ts
└── README.md


src/
├── app/
│   ├── App.tsx
│   ├── App.test.tsx
│   ├── router.tsx
│   └── router.test.tsx
│
├── pages/
│   ├── Landing/
│   │   ├── Landing.page.tsx
│   │   └── Landing.page.test.tsx
│   │
│   ├── Dashboard/
│   │   ├── Dashboard.page.tsx
│   │   └── Dashboard.page.test.tsx
│   │
│   ├── Simulations/
│   │   ├── Simulations.page.tsx
│   │   └── Simulations.page.test.tsx
│   │
│   └── SimulationRoom/
│       ├── SimulationRoom.page.tsx
│       └── SimulationRoom.page.test.tsx
│
├── components/
│   ├── common/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   └── Button.test.tsx
│   │   ├── Modal/
│   │   │   ├── Modal.tsx
│   │   │   └── Modal.test.tsx
│   │   └── Loader/
│   │       ├── Loader.tsx
│   │       └── Loader.test.tsx
│   │
│   ├── layout/
│   │   ├── Navbar/
│   │   │   ├── Navbar.tsx
│   │   │   └── Navbar.test.tsx
│   │   └── Sidebar/
│   │       ├── Sidebar.tsx
│   │       └── Sidebar.test.tsx
│   │
│   └── simulation/
│       ├── SimulationCard/
│       │   ├── SimulationCard.tsx
│       │   └── SimulationCard.test.tsx
│       ├── SimulationProgress/
│       │   ├── SimulationProgress.tsx
│       │   └── SimulationProgress.test.tsx
│       └── SimulationChat/
│           ├── SimulationChat.tsx
│           └── SimulationChat.test.tsx
│
├── features/
│   ├── auth/
│   │   ├── auth.logic.ts
│   │   ├── auth.state.ts
│   │   └── auth.test.ts
│   │
│   ├── projects/
│   │   ├── project.logic.ts
│   │   ├── project.state.ts
│   │   └── project.test.ts
│   │
│   ├── simulations/
│   │   ├── simulation.logic.ts
│   │   ├── simulation.state.ts
│   │   └── simulation.test.ts
│   │
│   └── assessments/
│       ├── assessment.logic.ts
│       └── assessment.test.ts
│
├── hooks/
│   ├── useSimulation.ts
│   └── useSimulation.test.ts
│
├── services/
│   ├── apiClient.ts          # backend-agnostic HTTP layer
│   ├── simulation.mock.ts    # fake AI responses
│   └── apiClient.test.ts
│
├── store/
│   ├── index.ts
│   └── store.test.ts
│
├── utils/
│   ├── formatScore.ts
│   └── formatScore.test.ts
│
├── styles/
│   ├── globals.css
│   └── theme.css
│
└── test/
    ├── setup.ts
    ├── mocks/
    └── factories/

# Turnve_Frontend


src/
├── tracks/
│   ├── frontend/
│   │   ├── integrations/
│   │   │   ├── vercel.adapter.ts
│   │   │   └── lighthouse.adapter.ts
│   │   └── frontend.track.ts
│   │
│   ├── product-design/
│   │   ├── integrations/
│   │   │   ├── figma-advanced.adapter.ts
│   │   │   └── usability-testing.adapter.ts
│   │   └── product-design.track.ts
│   │
│   ├── data/
│   │   ├── integrations/
│   │   │   ├── csv-upload.adapter.ts
│   │   │   └── notebook.adapter.ts
│   │   └── data.track.ts
│   │
│   └── business/
│       ├── integrations/
│       │   ├── analytics.adapter.ts
│       │   └── crm.adapter.ts
│       └── business.track.ts
