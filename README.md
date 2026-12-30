# MSoft Sales Dashboard

A responsive sales analytics dashboard built with **Next.js 15 App Router, TypeScript, Tailwind CSS 4, and Recharts**. It demonstrates Atomic Design by separating reusable UI atoms, molecules, organisms, and a dashboard page.

## Features

- Explore annual sales for 2022, 2023, and 2024.
- KPI cards for sales revenue, orders, profit, and average order value.
- Monthly sales visualisation with **line, bar, and pie** chart modes.
- Sales category breakdown.
- Custom minimum-sales threshold filter for monthly results.
- API route at `/api/sales?year=2024`; the dashboard fetches data from this route.
- Export the selected year's filtered monthly sales to CSV.
- Responsive desktop and mobile layout.

## Project structure

```
app/
  api/sales/route.ts       # Sales API endpoint
  dashboard/page.tsx       # Dashboard route
  layout.tsx
  page.tsx                 # Redirects to /dashboard
  globals.css
components/
  atoms/                   # Metric card, section heading
  molecules/               # Year selector, chart type selector
  organisms/               # Line, bar, pie chart, category breakdown
  templates/               # Dashboard composition and state
data/
  sales.ts                 # Clearly labelled illustrative data
```

### Atomic Design

- **Atoms:** metric cards, headings and small reusable controls.
- **Molecules:** year selector and chart-type selector.
- **Organisms:** separate line, bar and pie charts, plus category breakdown.
- **Template:** combines the dashboard sections and handles data, filters and interactions.
- **Page:** the Next.js `/dashboard` route renders the dashboard template.

## Data source and attribution

The included figures are **mock/illustrative data**, not verified company sales and not a direct Kaggle download. The data shape (monthly sales, categories and profit) is inspired by public Kaggle Superstore-style datasets:

- [Kaggle – Superstore Dataset Final](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final)
- [Kaggle – Sales Forecasting](https://www.kaggle.com/datasets/rohitsahoo/sales-forecasting)

These datasets are historical and do not provide a verified 2022–2024 series for this demo. The dashboard therefore uses mock figures for all three requested years. Replace `data/sales.ts` with licensed/downloaded data to use actual results.

## API integration

The client fetches `/api/sales?year=2024`. The current API route reads the local mock dataset, so it demonstrates the API integration pattern without requiring an external API key. To connect a real provider, replace the route handler's data source with the provider fetch and keep the response shape compatible with `YearSales`.

## Setup

**Requirements:** Node.js 20.9 or later and npm.

```bash
git clone https://github.com/Yatin-Kumar-g/msoft.git
cd msoft
npm install
npm run dev
```

Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

## Production

```bash
npm run build
npm start
```

## Useful scripts

- `npm run dev` – start development server.
- `npm run build` – create production build.
- `npm run start` – serve production build.
- `npm run lint` – run ESLint.

## Notes

This is a frontend learning/demo project. It has no authentication, database, or external live sales provider configured. The API endpoint is an internal Next.js route backed by the mock dataset.
