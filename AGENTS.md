# vs2026

Minimal login page built with Vite + Vue 3 + TypeScript.

## Cursor Cloud specific instructions

- Stack: Vite + Vue 3 (`<script setup>`) + TypeScript. The login UI lives in `src/components/LoginPage.vue`.
- Dependencies are installed automatically by the startup update script (`npm install`); no manual install needed in a fresh session.
- Commands (see `package.json` scripts):
  - Dev server: `npm run dev` (serves on `http://localhost:5173`, bound to `0.0.0.0`).
  - Lint: `npm run lint`; Type-check: `npm run type-check`; Build: `npm run build` (runs `vue-tsc` then `vite build`).
- The Google / email "sign in" handlers are UI-only placeholders that surface a status message; there is no backend or real OAuth wired up yet.
