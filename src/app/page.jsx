import Catalog from "./components/Catalog";

export default function Page() {
  return (
    <main className="min-h-screen bg-blue-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold">Mini-Storefront</h1>
        <p className="text-sm text-gray-600">
        </p>
      </div>

      <Catalog />
    </main>
  );
}
