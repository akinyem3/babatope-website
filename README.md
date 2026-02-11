# Babatope E. Akinyemi — Website Starter (Next.js + Tailwind)

This folder contains the files we drafted in-chat (pages, components, content, and data).
It is intended to be dropped into a fresh `create-next-app` project.

## 1) Create a Next.js + Tailwind project
```bash
npx create-next-app@latest babatope-site --ts --tailwind --eslint --app
cd babatope-site
```

## 2) Install MDX deps
```bash
npm i @next/mdx @mdx-js/loader gray-matter reading-time
```

## 3) Copy these files into your project
- Copy everything from this starter into the root of your `babatope-site` project.
- If prompted to overwrite, choose **Yes**.

## 4) Add your CV PDF
Place your CV at:
`public/cv/Babatope_E_Akinyemi_CV.pdf`

## 5) Run locally
```bash
npm run dev
```

Then open http://localhost:3000

## Notes
- Contact form uses Formspree placeholder: replace `yourFormId` in `/app/contact/page.tsx`
- Publications live in `/data/publications.json`
