"use client";

export type ChartType = "line" | "bar" | "pie";

export function ChartTypeSelector({ value, onChange }: { value: ChartType; onChange: (type: ChartType) => void }) {
  return (
    <div className="chart-switcher" aria-label="Chart type">
      {(["line", "bar", "pie"] as const).map((type) => (
        <button key={type} type="button" className={value === type ? "chart-button active" : "chart-button"} onClick={() => onChange(type)} aria-pressed={value === type}>
          {type[0].toUpperCase() + type.slice(1)}
        </button>
      ))}
    </div>
  );
}