"use client";

export default function StatusMessage({ loading, error, empty }) {
  if (loading) return <div className="p-4 bg-white border rounded">Loading products…</div>;
  if (error) return <div className="p-4 bg-red-100 border rounded text-red-700">Error: {error}</div>;
  if (empty) return <div className="p-4 bg-yellow-100 border rounded text-yellow-800">No products match your filters</div>;
  return null;
}
