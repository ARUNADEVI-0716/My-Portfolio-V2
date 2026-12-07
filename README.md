# My-Portfolio-V2

Arunadevi M’s portfolio presents technical case studies, internship experience, interactive 3D skills, research, achievements, and professional links. It uses React, Vite, Tailwind CSS, GSAP, and React Three Fiber.

## Run locally

```sh
npm ci
npm run dev
```

To enable the contact form, copy `.env.example` to `.env.local` and configure your own `VITE_WEB3FORMS_ACCESS_KEY`. Keep local environment files out of Git.

## Validate a change

```sh
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`. The hero, legacy skill cards and contact panel retain their original 3D assets. Expanded skills share a viewport-scissored canvas. Lower-page scenes load as they approach the viewport.

The original skill cards use a local copy of the [Potsdamer Platz HDRI](https://polyhaven.com/a/potsdamer_platz) by Greg Zaal (CC0). Poly Haven's [CC0 asset license](https://polyhaven.com/license) permits redistribution. The bundled file is the [1K map from the pinned Drei assets revision](https://github.com/pmndrs/drei-assets/blob/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/potsdamer_platz_1k.hdr) used by the city preset.
