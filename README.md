# MSoft Sales Dashboard

A responsive yearly sales dashboard built with **Next.js App Router**, **TypeScript**, **Recharts**, and an **Atomic Design** component structure.

## Features
- Switch between 2022, 2023, and 2024.
- KPI cards for revenue, orders, net profit, and average order value.
- Monthly sales trend chart.
- Category revenue breakdown.
- Monthly sales table with profit margin.
- Export the selected year's monthly data to CSV.
- Responsive layout for desktop, tablet, and mobile.

## Atomic component structure

```
app/
  layout.tsx
  page.tsx
  globals.css
components/
  atoms/
    metric-card.tsx
    section-heading.tsx
  molecules/
    year-selector.tsx
  organisms/
    sales-chart.tsx
    category-breakdown.tsx
data/
  sales.ts
```

- **Atoms:** reusable metric card and section heading.
- **Molecules:** year selector composed from buttons.
- **Organisms:** chart and category breakdown composed from smaller UI parts.
- **Page/template layer:** dashboard composition in the Next.js App Router page.

## Data and attribution

The dashboard uses **illustrative mock sales figures** for 2022–2024 so all three requested years can be explored immediately. These values are generated for this demo and are not actual company results or a direct import from Kaggle.

The data model is inspired by the fields commonly used in the Kaggle Sample Superstore sales dataset (order date, category, sales, quantity/orders, and profit):
- [Kaggle – Superstore Dataset Final](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final)
- [Kaggle – Sales Forecasting](https://www.kaggle.com/datasets/rohitsahoo/sales-forecasting)

To use real Kaggle data, download a dataset you have permission to use, aggregate its transactions by year/month/category, and replace the sample records in `data/sales.ts`. The commonly shared Sample Superstore dataset covers historical years rather than the 2022–2024 period, so it is referenced for schema inspiration only.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```
