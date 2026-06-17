# vs2026 — Product Prototype (Figma-ready)

High-fidelity prototype of the **vs2026 auth product** (sign in · sign up · dashboard, via Google or email + password). The frames mirror the implemented Vue app so design and code stay in sync.

## Files

| File | Screen |
| --- | --- |
| `01-sign-in.svg` | Sign in (Google + email/password) |
| `02-sign-up.svg` | Sign up / registration (adds Confirm password) |
| `03-sign-in-error.svg` | Sign in with `Invalid email or password.` error |
| `04-dashboard.svg` | Signed-in success screen (profile + sign out) |
| `prototype-flow.svg` | Flow board: all frames + navigation arrows |

Each frame is a `390 × 844` mobile artboard using the app's real design tokens.

## Design tokens

- Brand gradient: `#6366f1 → #8b5cf6` (buttons, logo, avatar)
- Success gradient: `#22c55e → #16a34a` (signed-in check)
- Text: `#0f172a` (title), `#64748b` (subtitle/muted), `#334155` (labels)
- Inputs: border `#d8dce3`, focus/brand `#8b5cf6`; error border `#fca5a5`
- Error alert: bg `#fef2f2`, border `#fecaca`, text `#b91c1c`
- Card: white, radius `18`, border `#eef0f4`, soft shadow; page bg radial `#eef2ff → #f8fafc`

## Prototype flow

- **Sign in ⇄ Sign up** — footer link toggles between the two forms.
- **Sign in → Dashboard** — valid email/password or Google → signed-in success.
- **Sign up → Dashboard** — Create account (or Google) → signed-in success.
- **Sign in → Invalid credentials** — wrong password shows the red error; retry returns to sign in.
- **Dashboard → Sign in** — Sign out clears the session and returns to sign in.

## Import into Figma

SVGs import into Figma as fully editable vector layers (frames, text, shapes).

1. In Figma, **File → Place image / Import**, or simply **drag the `.svg` files** onto the canvas (import all five together).
2. Each file becomes a frame; select it and use **Right‑click → Frame selection** if you want it as a proper Figma frame.
3. Recreate the click-throughs in **Prototype** mode using the connections described above (e.g. `Sign in` button → `04-dashboard`).

> A Figma MCP integration exists in this workspace but was unavailable (auth/connection error) at generation time, so these importable SVGs are provided instead of a hosted Figma file. PNG previews of every frame are attached to the agent run for quick reference.
