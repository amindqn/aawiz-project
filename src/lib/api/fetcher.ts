type FetchOptions = RequestInit & {
  next?: {
    revalidate?: number;
    tags?: string[];
  };
};

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
};

type ProductResponse = {
  products: Product[];
};

async function fetchJson<T>(url: string, options?: FetchOptions): Promise<T> {
  const response = await fetch(url, {
    cache: "force-cache",
    ...options,
    next: options?.next ?? { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function fetchProducts(): Promise<Product[]> {
  const data = await fetchJson<ProductResponse>("https://dummyjson.com/products?limit=12", {
    next: { revalidate: 60 },
  });

  return data.products ?? [];
}

