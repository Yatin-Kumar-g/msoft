import { LucideIcon } from "lucide-react";

type MetricCardProps = {
  label: string;
  value: string;
  change?: string;
  icon: LucideIcon;
  positive?: boolean;
};

export function MetricCard({ label, value, change, icon: Icon, positive = true }: MetricCardProps) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span className="metric-label">{label}</span>
        <span className="metric-icon"><Icon size={18} /></span>
      </div>
      <strong className="metric-value">{value}</strong>
      {change && <span className={positive ? "metric-change positive" : "metric-change negative"}>{change}</span>}
    </article>
  );
}