# Pet Patrol 🐾

A simple, interactive pet-care web application created for an elementary STEM Fair project.

**Problem:** Busy families can forget everyday pet-care responsibilities.

**Solution:** Pet Patrol provides one place to see a pet's daily care checklist and record feeding, fresh water, activity, and upcoming health reminders.

## STEM Fair MVP

- Sample dog and cat profiles
- Daily care checklist
- Mark care tasks complete
- Simple activity log
- Upcoming health reminders
- Editable demo data stored in the visitor's browser
- Reset demo data to its original state

This is an educational demonstration, not a veterinary or medical advice tool. It does not diagnose pets or replace responsible supervision.

## Technology

- React
- TypeScript
- Vite
- CSS
- Browser local storage for the demo

There is no backend, database, account system, or paid service in this initial version.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Hosting

The app is intended to be served from the existing professional website under:

`/pet-patrol/`

Vite is configured with that base path. The Astro site and Pet Patrol remain separate projects; the web server/reverse proxy will route this path to the Pet Patrol build.

## Project structure

See [docs/PROJECT-SCOPE.md](docs/PROJECT-SCOPE.md) for the focused STEM Fair scope.
