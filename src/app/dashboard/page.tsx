import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { fetchProducts } from "@/lib/api/fetcher";

export const metadata = {
  title: "Dashboard | Aawiz Demo",
  description: "Products fetched from a public API using Next.js caching.",
};

export const revalidate = 60;

export default async function DashboardPage() {
  const products = await fetchProducts();

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">
          Product feed
        </p>
        <h1 className="font-display text-3xl sm:text-4xl">Dashboard</h1>
        <p className="max-w-2xl text-slate-600 dark:text-slate-300">
          Data from dummyjson.com/products, cached with Next.js{" "}
          <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">revalidate</code>{" "}
          hints for predictable performance.
        </p>
      </div>

      {products.length === 0 ? (
        <Card className="text-sm text-slate-700 dark:text-slate-200">
          Nothing to show yet. The data source returned an empty list.
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} className="flex h-full flex-col gap-4">
              <div className="flex flex-col items-center gap-4">
                <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-slate-100 shadow-inner dark:bg-slate-800">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 84px, 100px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold leading-tight">{product.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
                  ${product.price.toFixed(2)}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {product.category}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
