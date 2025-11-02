"use client";

export default function ProductCard({ product, stock, onAdd }) {
  const out = stock <= 0;

  return (
    <div className="border p-4 rounded-lg bg-white flex flex-col">
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.category}</p>

      <div className="mt-3 flex justify-between">
        <span className="text-xl font-bold">${product.price}</span>
        <span className={`text-xs ${out ? "text-red-600" : "text-green-600"}`}>
          {out ? "Out of stock" : `${stock} left`}
        </span>
      </div>

      <button
        className="mt-4 border rounded-md py-2 disabled:opacity-50"
        onClick={onAdd}
        disabled={out}
      >
        Add to Cart
      </button>
    </div>
  );
}
