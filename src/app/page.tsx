import { db } from "@/db";
import { products } from "@/db/schema";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const allProducts = await db.select().from(products);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            🏪 Nike Store
          </h1>
          <nav className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              {allProducts.length} products
            </span>
          </nav>
        </div>
      </header>

      {/* Products Grid */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">All Products</h2>
          <p className="mt-2 text-gray-500">
            Browse our collection of Nike products
          </p>
        </div>

        {allProducts.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-gray-300 p-12 text-center">
            <p className="text-lg text-gray-500">
              No products found. Run the seed script to add sample data.
            </p>
            <code className="mt-2 inline-block rounded bg-gray-100 px-3 py-1 text-sm">
              npx tsx src/db/seed.ts
            </code>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
