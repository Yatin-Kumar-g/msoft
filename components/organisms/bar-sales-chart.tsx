"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { SalesMonth } from "@/data/sales";

const money = (value: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

export function BarSalesChart({ data }: { data: SalesMonth[] }) {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e9edf3" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#8490a3", fontSize: 12 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: "#8490a3", fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} width={55} />
          <Tooltip formatter={(value) => money(Number(value))} />
          <Bar dataKey="sales" name="Sales" fill="#635bff" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}