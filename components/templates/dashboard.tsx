"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, BarChart3, Bell, Download, LayoutDashboard, ShoppingBag, Wallet, TrendingUp, Users } from "lucide-react";
import { MetricCard } from "@/components/atoms/metric-card";
import { SectionHeading } from "@/components/atoms/section-heading";
import { YearSelector } from "@/components/molecules/year-selector";
import { ChartType, ChartTypeSelector } from "@/components/molecules/chart-type-selector";
import { SalesChart } from "@/components/organisms/sales-chart";
import { BarSalesChart } from "@/components/organisms/bar-sales-chart";
import { PieSalesChart } from "@/components/organisms/pie-sales-chart";
import { CategoryBreakdown } from "@/components/organisms/category-breakdown";
import { YearSales } from "@/data/sales";

const currency = (value: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
const compactCurrency = (value: number) => value >= 100000 ? `₹${(value / 100000).toFixed(2)}L` : currency(value);

export function Dashboard() {
  const [year, setYear] = useState(2024);
  const [activeSection, setActiveSection] = useState<"overview" | "sales" | "categories">("overview");
  const [chartType, setChartType] = useState<ChartType>("line");
  const [threshold, setThreshold] = useState("0");
  const [data, setData] = useState<YearSales | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const syncActiveSection = () => {
      const hash = window.location.hash;
      if (hash === "#sales") setActiveSection("sales");
      else if (hash === "#categories") setActiveSection("categories");
      else setActiveSection("overview");
    };
    syncActiveSection();
    window.addEventListener("hashchange", syncActiveSection);
    return () => window.removeEventListener("hashchange", syncActiveSection);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    async function loadSales() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`/api/sales?year=${year}`, { signal: controller.signal });
        if (!response.ok) throw new Error("Could not load sales data.");
        const result: YearSales = await response.json();
        setData(result);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadSales();
    return () => controller.abort();
  }, [year]);

  const minimumSales = Math.max(0, Number(threshold) || 0);
  const filteredMonths = useMemo(() => data?.monthly.filter((month) => month.sales >= minimumSales) ?? [], [data, minimumSales]);
  const bestMonth = useMemo(() => filteredMonths.reduce((best, month) => !best || month.sales > best.sales ? month : best, filteredMonths[0]), [filteredMonths]);

  const exportCsv = () => {
    if (!data) return;
    const rows = [["Month", "Sales (INR)", "Orders", "Profit (INR)"], ...filteredMonths.map((m) => [m.month, m.sales, m.orders, m.profit])];
    const csv = rows.map((row) => row.join(",")).join("\n");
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
        <a className={`nav-link ${activeSection === "overview" ? "selected" : ""}`} href="#overview" aria-current={activeSection === "overview" ? "page" : undefined} onClick={() => setActiveSection("overview")}><LayoutDashboard size={18} />Overview</a>
        <a className={`nav-link ${activeSection === "sales" ? "selected" : ""}`} href="#sales" aria-current={activeSection === "sales" ? "location" : undefined} onClick={() => setActiveSection("sales")}><BarChart3 size={18} />Sales analytics</a>
        <a className={`nav-link ${activeSection === "categories" ? "selected" : ""}`} href="#categories" aria-current={activeSection === "categories" ? "location" : undefined} onClick={() => setActiveSection("categories")}><ShoppingBag size={18} />Categories</a>
        <div className="sidebar-bottom"><div className="avatar">MS</div><div><strong>Sales team</strong><span>Workspace</span></div></div>
      </aside>

      <section className="main-content" id="overview">
        <header className="topbar">
          <div><span className="eyebrow">OVERVIEW</span><h1>Sales dashboard</h1></div>
          <div className="top-actions"><span className="date-pill">Jan – Dec {year}</span><button className="icon-button" aria-label="Notifications"><Bell size={18} /></button><div className="profile-avatar">Y</div></div>
        </header>

        <section className="welcome-row">
          <div><h2>Your business at a glance</h2><p>Track performance and understand what drives your revenue.</p></div>
          <div className="welcome-actions"><YearSelector year={year} onChange={setYear} /><button className="export-button" onClick={exportCsv} disabled={!data || loading}><Download size={16} />Export CSV</button></div>
        </section>

        {loading && <div className="panel empty-state">Loading sales data…</div>}
        {error && <div className="panel empty-state" role="alert">{error}</div>}
        {data && !loading && <>
          <section className="metrics-grid">
            <MetricCard label="Total sales" value={compactCurrency(data.totalSales)} change={`+${data.growth}% vs previous year`} icon={Wallet} />
            <MetricCard label="Total orders" value={data.totalOrders.toLocaleString("en-IN")} change="Full-year orders" icon={ShoppingBag} />
            <MetricCard label="Net profit" value={compactCurrency(data.totalProfit)} change="Illustrative margin" icon={TrendingUp} />
            <MetricCard label="Average order value" value={currency(data.averageOrderValue)} change="Per order" icon={Users} />
          </section>

          <section className="content-grid" id="sales">
            <article className="panel sales-panel">
              <SectionHeading title="Sales performance" subtitle={`Monthly revenue trend for ${year}`} action={<ChartTypeSelector value={chartType} onChange={setChartType} />} />
              <div className="chart-summary"><strong>{compactCurrency(data.totalSales)}</strong><span><ArrowUpRight size={15} /> {data.growth}% <em>yearly growth</em></span></div>
              {chartType === "line" && <SalesChart data={filteredMonths} />}
              {chartType === "bar" && <BarSalesChart data={filteredMonths} />}
              {chartType === "pie" && <PieSalesChart data={data.categories} />}
            </article>
            <article className="panel category-panel" id="categories">
              <SectionHeading title="Sales by category" subtitle="Revenue contribution" />
              <CategoryBreakdown data={data.categories} />
              <div className="insight-box"><span className="insight-icon"><TrendingUp size={17} /></span><p><strong>{data.categories[0].name}</strong> leads in {year}, contributing {data.categories[0].share}% of total revenue.</p></div>
            </article>
          </section>

          <section className="panel monthly-panel">
            <SectionHeading title="Monthly breakdown" subtitle="A closer look at each month's performance" action={<span className="table-year">{year}</span>} />
            <div className="filter-row">
              <label htmlFor="sales-threshold">Minimum monthly sales (₹)</label>
              <input id="sales-threshold" className="filter-input" type="number" min="0" step="1000" value={threshold} onChange={(event) => setThreshold(event.target.value)} placeholder="e.g. 200000" />
              <span className="filter-hint">Only months at or above this amount are shown.</span>
            </div>
            <div className="table-scroll"><table><thead><tr><th>Month</th><th>Sales</th><th>Orders</th><th>Profit</th><th>Profit margin</th></tr></thead><tbody>
              {filteredMonths.map((month) => <tr key={month.month}><td className="month-cell">{month.month}</td><td>{currency(month.sales)}</td><td>{month.orders.toLocaleString("en-IN")}</td><td>{currency(month.profit)}</td><td><span className="margin-pill">{(month.profit / month.sales * 100).toFixed(1)}%</span></td></tr>)}
            </tbody></table>{filteredMonths.length === 0 && <div className="empty-state">No months meet this sales threshold. Try a lower amount.</div>}</div>
            <div className="table-footer"><span>Showing {filteredMonths.length} of 12 months for {year}</span><span>Best matching month: <strong>{bestMonth?.month ?? "—"}</strong></span></div>
          </section>
        </>}
        <footer className="footer-note">© 2024 msoft analytics <span>Demo dashboard · Illustrative data</span></footer>
      </section>
    </main>
  );
}