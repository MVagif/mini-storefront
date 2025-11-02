"use client";
import { useEffect, useMemo, useState } from "react";
import ProductList from "./ProductList";
import CategoryFilter from "./CategoryFilter";
import PriceFilter from "./PriceFilter";
import CartSummary from "./CartSummary";
import StatusMessage from "./StatusMessage";

export default function Catalog() {
  const [allProducts, setAllProducts] = useState([]);
  const [stockMap, setStockMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [category, setCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [cart, setCart] = useState({});

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/products", { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to load products");
        const data = await res.json();
        setAllProducts(data);
        setStockMap(Object.fromEntries(data.map(p => [p.id, p.stock])));
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!allProducts.length) return;
    const iv = setInterval(() => {
      setStockMap(prev => {
        const next = { ...prev };
        allProducts.slice(0, 3).forEach(p => {
          const change = [-1, 0, 1][Math.floor(Math.random() * 3)];
          next[p.id] = Math.max(0, Math.min(p.stock, (next[p.id] || 0) + change));
        });
        return next;
      });
    }, 5000);
    return () => clearInterval(iv);
  }, [allProducts]);

  const filtered = useMemo(() => {
    return allProducts
      .map(p => ({ ...p, stock: stockMap[p.id] }))
      .filter(p => (category === "all" || p.category === category) && p.price <= maxPrice);
  }, [allProducts, category, maxPrice, stockMap]);

  const addToCart = id => {
    setCart(prev => {
      const qty = prev[id] || 0;
      if (qty >= stockMap[id]) return prev;
      return { ...prev, [id]: qty + 1 };
    });
  };

  const decrementItem = id => {
    setCart(prev => {
      const qty = prev[id];
      if (qty <= 1) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: qty - 1 };
    });
  };

  const resetCart = () => setCart({});

  const totals = useMemo(() => {
    let count = 0, total = 0;
    for (const id in cart) {
      const p = allProducts.find(x => x.id === id);
      count += cart[id];
      total += cart[id] * p.price;
    }
    return { count, total };
  }, [cart, allProducts]);

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <div className="grid gap-6 md:grid-cols-4">
        <aside className="space-y-4 md:col-span-1">
          <div className="border p-4 rounded-lg">
            <h2 className="font-semibold mb-2">Filters</h2>
            <CategoryFilter
              categories={["all", ...new Set(allProducts.map(p => p.category))]}
              value={category}
              onChange={setCategory}
            />
            <div className="mt-4">
              <PriceFilter value={maxPrice} onChange={setMaxPrice} />
            </div>
          </div>

          <div className="border p-4 rounded-lg">
            <CartSummary
              cart={cart}
              products={allProducts}
              totals={totals}
              onDecrement={decrementItem}
              onReset={resetCart}
            />
          </div>
        </aside>

        <div className="md:col-span-3">
          <StatusMessage loading={loading} error={error} empty={!loading && !error && filtered.length === 0} />
          {!loading && !error && filtered.length > 0 && (
            <ProductList products={filtered} stockMap={stockMap} onAdd={addToCart} />
          )}
        </div>
      </div>
    </section>
  );
}
