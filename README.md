# Kishore Fitness

Portfolio site for Kishore, a personal trainer. Next.js 16 (App Router), Tailwind CSS 4, GSAP and Lenis.

```bash
npm install
npm run dev
```

## The idea

KISHORE has seven letters and a training week has seven days. Every letter is a bar whose height is that
day's training load, so the name changes shape with the plan.

- `src/lib/letterforms.ts` draws the letters as functions of height, with constant stroke weight
- `src/lib/week.ts` holds the sessions and the 2 to 6 day plans
- `src/components/name-bars.tsx` renders and animates them

## Before launch

1. In `src/lib/site.ts`, set the real email, WhatsApp number and Instagram link (marked `TODO`).
2. Have Kishore confirm the session lengths, plans, formats, FAQ answers and the free first call.
3. Replace the stock photographs in `public/images` with photographs of Kishore. Keep the file names and
   convert them to high-contrast black and white so they match. All current pictures are from Unsplash.
