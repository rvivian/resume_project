# SvelteKit + Tailwind Resume Starter (Earthy/Mountain Theme)

This overlay adds a resume-focused layout and theme on top of a fresh SvelteKit app.
Includes routes for Home (resume), Blog, and Adventures.

## 1) Create a new SvelteKit project

```bash
npm create svelte@latest my-site
cd my-site
npm install
```

Select "Skeleton project". TypeScript recommended.

## 2) Install Tailwind & plugins

```bash
npm install -D tailwindcss postcss autoprefixer @tailwindcss/typography @tailwindcss/forms
```

## 3) Apply this overlay

Unzip this into your project root (overwrite when asked).

## 4) Run
```bash
npm run dev -- --open
```

### Notes
- Theme tokens live in `src/app.css` and Tailwind color extensions in `tailwind.config.cjs`.
- Home page is resume-centric (`src/routes/+page.svelte`), with sections for Summary, Experience, Projects, Skills, Education.
- Separate pages exist for Blog (`/blog`) and Adventures (`/adventures`).
- Mountain SVG hero is in `src/lib/components/HeroMountain.svelte`.
