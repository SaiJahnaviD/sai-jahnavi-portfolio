# Sai Jahnavi Damacharla — Portfolio

A responsive React + Vite portfolio with a premium, US-market-oriented visual style.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a new GitHub repository (for example: `sai-jahnavi-portfolio`).
2. Upload/push all files in this folder to the repository's `main` branch.
3. Run:

```bash
npm install
npm run deploy
```

4. In GitHub, open **Settings → Pages** and select the `gh-pages` branch (root) as the publishing source if it is not selected automatically.

The Vite config uses `base: './'`, so the built assets use relative paths and work for a GitHub Pages project repository.

## Before publishing — verify these details with the client

- Confirm the current Samni Systems title and employment dates.
- Confirm the LinkedIn and GitHub URLs and whether the GitHub account should be public.
- Add credential verification URLs if available.
- Confirm permission to publicly describe RKDP/Samni Systems work and link to the customer website.
- Review project descriptions and all metrics before publication.
- The resume's source material lists the AWS Machine Learning Engineer — Associate certification and Google Cloud Associate Cloud Engineer certification; credential links have not yet been supplied.
- No resume download button is included because a final, client-approved public resume file was not provided.

## Editing content

All portfolio text, projects, experience, skills and certifications are in `src/main.jsx`.
Visual styling is in `src/styles.css`.
