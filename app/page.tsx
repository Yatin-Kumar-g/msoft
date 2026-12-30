"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, BarChart3, Bell, Download, LayoutDashboard, ShoppingBag, Wallet, TrendingUp, Users } from "lucide-react";
import { MetricCard } from "@/components/atoms/metric-card";
import { SectionHeading } from "@/components/atoms/section-heading";
import { YearSelector } from "@/components/molecules/year-selector";
import { SalesChart } from "@/components/organisms/sales-chart";
import { CategoryBreakdown } from "@/components/organisms/category-breakdown";
import { salesByYear } from "@/data/sales";

const currency = (value: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
const compactCurrency = (value: number) => value >= 100000 ? `₹${(value / 100000).toFixed(2)}L` : currency(value);

export default function Home() {
  const [year, setYear] = useState(2024);
  const data = salesByYear[year];
  const previous = salesByYear[year - 1];
  const bestMonth = useMemo(() => data.monthly.reduce((best, month) => month.sales > best.sales ? month : best, data.monthly[0]), [data]);

  const exportCsv = () => {
    const rows = [["Month", "Sales (INR)", "Orders", "Profit (INR)"], ...data.monthly.map((m) => [m.month, m.sales, m.orders, m.profit])];
    const csv = rows.map((row) => row.join(",")).join("\\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url; link.download = `msoft-sales-${year}.csv`; link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">m</span><span>msoft<span className="brand-dot">.</span></span></div>
        <div className="side-label">WORKSPACE</div>
        <a className="nav-link selected" href="#"><LayoutDashboard size={18} />Overview</a>
        <a className="nav-link" href="#sales"><BarChart3 size={18} />Sales analytics</a>
        <a className="nav-link" href="#categories"><ShoppingBag size={18} />Categories</a>
        <div className="sidebar-bottom"><div className="avatar">MS</div><div><strong>Sales team</strong><span>Workspace</span></div></div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div><span className="eyebrow">OVERVIEW</span><h1>Sales dashboard</h1></div>
          <div className="top-actions"><span className="date-pill">Jan – Dec {year}</span><button className="icon-button" aria-label="Notifications"><Bell size={18} /></button><div className="profile-avatar">Y</div></div>
        </header>

        <section className="welcome-row">
          <div><h2>Your business at a glance</h2><p>Track performance and understand what drives your revenue.</p></div>
          <div className="welcome-actions"><YearSelector year={year} onChange={setYear} /><button className="export-button" onClick={exportCsv}><Download size={16} />Export CSV</button></div>
        </section>

        <section className="metrics-grid">
          <MetricCard label="Total sales" value={compactCurrency(data.totalSales)} change="+18.6% vs last year" icon={Wallet} />
          <MetricCard label="Total orders" value={data.totalOrders.toLocaleString("en-IN")} change={`${Math.round((data.totalOrders / previous.totalOrders - 1) * 100)}% vs last year`} icon={ShoppingBag} />
          <MetricCard label="Net profit" value={compactCurrency(data.totalProfit)} change="Healthy margin" icon={TrendingUp} />
          <MetricCard label="Average order value" value={currency(data.averageOrderValue)} change="Per order" icon={Users} />
        </section>

        <section className="content-grid" id="sales">
          <article className="panel sales-panel">
            <SectionHeading title="Sales performance" subtitle={`Monthly revenue trend for ${year}`} action={<span className="legend"><i />Sales</span>} />
            <div className="chart-summary"><strong>{compactCurrency(data.totalSales)}</strong><span><ArrowUpRight size={15} /> {data.growth}% <em>yearly growth</em></span></div>
            <SalesChart data={data.monthly} />
          </article>
          <article className="panel category-panel" id="categories">
            <SectionHeading title="Sales by category" subtitle="Revenue contribution" />
            <CategoryBreakdown data={data.categories} />
            <div className="insight-box"><span className="insight-icon"><TrendingUp size={17} /></span><p><strong>{data.categories[0].name}</strong> leads in {year}, contributing {data.categories[0].share}% of total revenue.</p></div>
          </article>
        </section>

        <section className="panel monthly-panel">
          <SectionHeading title="Monthly breakdown" subtitle="A closer look at each month's performance" action={<span className="table-year">{year}</span>} />
          <div className="table-scroll"><table><thead><tr><th>Month</th><th>Sales</th><th>Orders</th><th>Profit</th><th>Profit margin</th></tr></thead><tbody>
            {data.monthly.map((month) => <tr key={month.month}><td className="month-cell">{month.month}</td><td>{currency(month.sales)}</td><td>{month.orders.toLocaleString("en-IN")}</td><td>{currency(month.profit)}</td><td><span className="margin-pill">{(month.profit / month.sales * 100).toFixed(1)}%</span></td></tr>)}
          </tbody></table></div>
          <div className="table-footer"><span>Showing 12 months for {year}</span><span>Best month: <strong>{bestMonth.month}</strong></span></div>
        </section>
        <footer className="footer-note">© 2024 msoft analytics <span>Demo dashboard · Illustrative data</span></footer>
      </section>
    </main>
  );
}