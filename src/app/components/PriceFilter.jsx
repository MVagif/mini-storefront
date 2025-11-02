"use client";

export default function PriceFilter({ value, onChange }) {
  return (
    <label className="block text-sm font-medium">
      Max Price: ${value}
      <input
        type="range"
        min="0"
        max="2000"
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full mt-2"
      />
    </label>
  );
}
