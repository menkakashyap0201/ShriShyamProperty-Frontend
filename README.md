# Shri Shyam Property — shrishyamproperty.com

Next.js 14 (App Router) + TypeScript + Tailwind CSS.
Theme: white / light-grey base, navy-blue primary (`#0B3B73`), dark navy footer, Poppins font.

## Run

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Pages

| Route        | Sections                                                                 |
| ------------ | ------------------------------------------------------------------------ |
| `/`          | Hero · About (+stats) · Site plan · Plots (All/Industrial/Residential/Commercial) · Testimonials slider · CTA · FAQ |
| `/portfolio` | Grey banner + breadcrumb · grid/list toggle · search · All/Industrial/Residential/Commercial · pagination · detail sheet |
| `/contact`   | Same banner · info cards · validated form · map · FAQ                    |

## Animations

`components/Reveal.tsx` animates on scroll from any direction:

```tsx
<Reveal dir="left">...</Reveal>   // left → right
<Reveal dir="right">...</Reveal>  // right → left
<Reveal dir="up">...</Reveal>     // bottom → top
<Reveal dir="down">...</Reveal>   // top → bottom
<Reveal dir="zoom">...</Reveal>   // zoom + blur-in
```

Add `delay={120}` to stagger. Hero entrance classes: `hero-left`, `hero-right`,
`hero-top`, `hero-bottom` (in `app/globals.css`). Reduced-motion is respected.

## Customise

- Colours / gradients / shadows: `tailwind.config.ts`
- Plots, land summary, roads, testimonials, FAQ, stats: `lib/data.ts` (numbers come from the Refinery Enclave layout PDF)
- Layout plan image: `public/site-plan.jpg`; offline land graphics: `public/land/*.svg`
- Brand, email, address: `lib/site.ts`. **Contact is email-only** (`shrishyampropertyhr@gmail.com`). To add a phone number later just fill `phone` + `phoneTel` in `lib/site.ts` — header, footer, contact page, mobile bar and the WhatsApp button (commented in `app/contact/page.tsx`) come back automatically.
- Contact + newsletter forms send to the email above through `lib/sendEmail.ts` (FormSubmit.co, no backend).
  **One-time step:** after deploying, submit the contact form once and click the "Activate form" link FormSubmit mails to shrishyampropertyhr@gmail.com. If sending ever fails, the visitor's own mail app opens with the message pre-filled.
- Images load from Unsplash / randomuser.me (allowed in `next.config.mjs`). If an image
  fails to load, `components/SafeImage.tsx` shows a soft navy placeholder. Swap with your own photos anytime.

## Mobile / all-device support

- Fully responsive: 320 px phones → tablets → laptops → 4K (breakpoints `xs 400`, `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `3xl 1800`).
- Notch / home-indicator safe areas, `100dvh` modals, 16 px inputs (no iOS zoom), 44 px touch targets, hover only on mouse devices.
- Sticky bottom bar on phones (`components/MobileActionBar.tsx`), swipeable testimonials, pannable plan zoom, scroll-progress line in header.
