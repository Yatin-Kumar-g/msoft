"use client";

import { CategorySales } from "@/data/sales";

const colors = ["#635bff", "#22b8a7", "#f5a524"];
const money = (value: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

export function CategoryBreakdown({ data }: { data: CategorySales[] }) {
  return (
    <div className="category-list">
      {data.map((item, index) => (
        <div className="category-item" key={item.name}>
          <div className="category-meta">
            <span className="category-name"><i style={{ background: colors[index] }} />{item.name}</span>
            <strong>{money(item.sales)}</strong>
          </div>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${item.share}%`, background: colors[index] }} /></div>
          <span className="category-share">{item.share.toFixed(1)}% of sales</span>
        </div>
      ))}
    </div>
  );
}