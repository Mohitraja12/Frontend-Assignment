# Lumière Grand Emporium — Assignment

Lightweight Next.js storefront demo used for the assignment.

**Contents**
- **Description:** small e-commerce-style Next.js app using DummyJSON sample data.
- **Tech:** Next.js (app router), TypeScript, CSS Modules.

**Quick Links**
- Repo root: [README.md](README.md)
- Theme tokens: [app/theme/tokens.ts](app/theme/tokens.ts)
- Global CSS variables: [app/theme/globals.css](app/theme/globals.css)
- Next config: [next.config.ts](next.config.ts)
- API helpers: [lib/api.ts](lib/api.ts)

**Prerequisites**
- Node.js 18+ (recommended).
- npm (or yarn/pnpm) available in PATH.

Getting started

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
npm run start
```

Helpful scripts (package.json)
- `dev` - Next.js dev server
- `build` - production build
- `start` - start production server

Data source
- The app uses DummyJSON for product and category data via `lib/api.ts` (BASE_URL = `https://dummyjson.com`).
- Images load from `cdn.dummyjson.com` which is allowed in `next.config.ts` via `images.remotePatterns`.

Theming
- Design tokens live in [app/theme/tokens.ts](app/theme/tokens.ts) and mirror CSS variables in [app/theme/globals.css](app/theme/globals.css).
- To change the look, edit those two files only.

Styling
- Components use CSS Modules (e.g. `ComponentName.module.css`). If you add a component keep styles scoped with `.module.css` and import as `import styles from './Component.module.css'`.

Notes & troubleshooting
- If you see Next Image errors about external hosts, ensure `next.config.ts` contains a `remotePatterns` entry for that host.
- If remote API shapes change, check `lib/api.ts` (fetchProducts / fetchCategories / fetchProduct) for response handling.

Contributing
- Keep changes focused and small.
- Run the dev server and check visual changes locally before opening PRs.

License
- This repository is provided for the assignment. Add a license file if required.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
