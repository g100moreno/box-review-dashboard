# Trendsend Box Review Dashboard

An interactive box review experience inspired by [Trendsend by Evereve](https://www.trendsend.com) — where customers review their styled clothing box, decide what to keep or return, and check out.

## Live Demo

🔗 [View Live](https://box-review-dashboard.vercel.app/)

## What It Does

Simulates the experience a Trendsend customer has when their styled box arrives. They review each item their stylist picked, decide to keep or return it, and see a live order summary with pricing.

## Built With

- React
- Vite
- Deployed on Vercel

## Features

- 6 styled items with product details, images, and pricing
- Keep / Return toggle on each item with visual feedback
- Expandable stylist notes explaining why each piece was chosen
- Live order summary sidebar that updates in real time
- 10% multi-item discount that activates at 4+ kept items
- $20 styling fee applied as credit toward purchases
- Discount nudge showing how many more items to unlock savings
- Confetti animation when discount is triggered
- Progress bar tracking review completion
- Checkout button that activates when all items are reviewed
- Responsive layout

## Run Locally
```bash
git clone https://github.com/g100moreno/box-review-dashboard.git
cd box-review-dashboard
npm install
npm run dev
```

## What I'd Improve With More Time

- Add item exchange flow (swap sizes or colors)
- Integrate stylist chat / messaging
- Add outfit grouping to show how pieces go together
- Persist decisions across sessions
- Add return shipping label generation