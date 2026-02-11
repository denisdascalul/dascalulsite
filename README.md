# Dascălul Select Construct S.R.L. - Website

Website modern, responsive, construit cu Next.js (App Router), TypeScript și Tailwind CSS.

## Cerințe

- Node.js 18.18+ sau 20+
- npm, pnpm sau yarn

## Instalare

```bash
npm install
```

## Rulare locală

```bash
npm run dev
```

Accesează: `http://localhost:3000`

## Build producție

```bash
npm run build
npm run start
```

## Verificare TypeScript

```bash
npm run typecheck
```

## Deploy pe Vercel

1. Urcă proiectul într-un repository Git (GitHub/GitLab/Bitbucket).
2. Intră în Vercel și alege **New Project**.
3. Importă repository-ul.
4. Framework detectat: **Next.js**.
5. Click **Deploy**.

## Editare rapidă texte/date firmă

Toate datele companiei și majoritatea textelor sunt centralizate în:

- `src/config/site.config.ts`

## Editare rapidă imagini

Imaginile placeholder sunt în:

- `public/images/hero.svg`
- `public/images/og-image.svg`
- `public/images/portfolio-1.svg`
- `public/images/portfolio-2.svg`
- `public/images/portfolio-3.svg`
- `public/images/portfolio-4.svg`
- `public/images/portfolio-5.svg`
- `public/images/portfolio-6.svg`

Înlocuiește fișierele păstrând aceleași nume sau schimbă căile în `src/config/site.config.ts`.
