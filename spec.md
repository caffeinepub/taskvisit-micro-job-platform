# Specification

## Summary
**Goal:** Build a responsive, modern marketing website modeled after ads20.com’s public-facing pages, with core routing, a themed design, and a working contact form backed by persistent storage.

**Planned changes:**
- Create a multi-section homepage with sticky/top navigation, hero (primary/secondary CTAs), reusable section components (features/benefits, how it works, stats/social proof, testimonials, FAQ), and a footer with standard link groups.
- Implement client-side routing for core public pages: Home, About/Company, FAQ, and Contact, including active route styling.
- Add a Contact form (name, email, message) with client-side validation and clear English success/error states.
- Backend (single Motoko actor): add APIs to create and list contact submissions, storing entries with timestamps in stable state.
- Define and apply a coherent visual theme (typography, spacing, buttons/cards) inspired by modern ad-tech landing pages, avoiding a blue+purple primary palette.
- Add generated static brand/marketing imagery as local assets under `frontend/public/assets/generated` and render them in the hero and at least one additional section.

**User-visible outcome:** Visitors can browse a polished, responsive marketing site with multiple landing-page sections and routed pages, and can submit the contact form to reliably save messages and see confirmation or errors.
