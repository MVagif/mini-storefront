"use client";

export default function CartSummary({ cart, products, totals, onDecrement, onReset }) {
  const entries = Object.entries(cart);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Cart</h2>
      <p className="text-sm">Items: {totals.count}</p>
      <p className="text-sm">Total: ${totals.total.toFixed(2)}</p>

      {entries.length > 0 ? (
        <ul className="mt-2 space-y-1 text-sm">
          {entries.map(([id, qty]) => {
            const p = products.find(pr => pr.id === id);
            return (
              <li key={id} className="flex justify-between">
                {p.name} × {qty}
                <button onClick={() => onDecrement(id)} className="border px-2 rounded">
                  −
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-xs mt-2 text-gray-500">Cart is empty.</p>
      )}

      <button className="mt-4 w-full border rounded-md py-2" onClick={onReset}>
        Reset Cart
      </button>
    </div>
  );
}
