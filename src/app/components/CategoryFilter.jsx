"use client";

export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <label className="block text-sm font-medium">
      Category
      <select
        className="mt-1 w-full border rounded-md p-2"
        value={value}
        onChange={e => onChange(e.target.value)}
      >
        {categories.map(c => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </label>
  );
}
