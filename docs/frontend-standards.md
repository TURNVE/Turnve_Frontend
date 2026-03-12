# Frontend Standards – Turnve

This document defines **how we write frontend code** on this project.
The goal is **clarity, consistency, and safety**, not perfection.

If you follow these rules, your code will be accepted even without tests.

---

## 1. Tech Stack

- React (Vite)
- TypeScript (strict)
- Tailwind CSS v4
- Backend handled separately
- Lightweight testing (smoke + critical paths only)

---

## 2. Folder Structure Rules (MANDATORY)

### Pages
- Location: `src/pages`
- Naming: `PascalCase.page.tsx`
- One page = one folder

Example: pages/Dashboard/Dashboard.page.tsx


Pages should:
- Handle layout and composition
- NOT contain business logic

---

### Components
- Location: `src/components`
- Naming: `PascalCase`
- One component per folder

Example: components/common/Button/Button.tsx

Components should:
- Be presentational
- Receive data via props
- Contain minimal logic

---

### Features (Business Logic)
- Location: `src/features`
- Naming: `kebab-case`
- Logic-only (no JSX unless explicitly UI-related)

Example: features/simulations/simulation.logic.ts


---

### Integrations
- Location: `src/integrations`
- Must use an `adapter` pattern
- No direct API calls inside components

Example: integrations/github/github.adapter.ts


---

## 3. Naming Conventions

| Item | Rule |
|----|----|
| Components | PascalCase |
| Pages | PascalCase.page.tsx |
| Hooks | Must start with `use` |
| Files | No `index.tsx` for components |
| Functions | camelCase |
| Constants | UPPER_SNAKE_CASE |

---

## 4. Logic Rules (STRICT)

❌ No API calls inside components  
❌ No business logic inside pages  
❌ No side effects in render  
❌ No inline async calls in JSX  

✅ Logic lives in `/features`  
✅ API access goes through `/services` or `/integrations`

---

## 5. Styling Rules

- Tailwind CSS only
- No inline styles unless unavoidable
- Shared styles go in `styles/theme.css`

---

## 6. Testing Philosophy

We do NOT require tests for every file.

### Required
- App smoke test must pass
- TypeScript must compile
- ESLint must pass

### Tests required ONLY for:
- Simulation logic
- Integration adapters
- Chat role behavior
- Critical user flows

If unsure, ask before writing tests.

---

## 7. Before You Push Code

- `npm run lint` passes
- `npm run test` passes
- No TypeScript errors
- Folder & naming rules followed
ESLint errors must be fixed.
ESLint warnings are acceptable unless blocking a release.

That’s it.