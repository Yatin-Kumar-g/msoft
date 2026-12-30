"use client";

export function YearSelector({ year, onChange }: { year: number; onChange: (year: number) => void }) {
  return (
    <div className="year-selector" aria-label="Select sales year">
      {[2024, 2023, 2022].map((item) => (
        <button key={item} onClick={() => onChange(item)} className={year === item ? "year-button active" : "year-button"} aria-pressed={year === item}>
          {item}
        </button>
      ))}
    </div>
  );
}