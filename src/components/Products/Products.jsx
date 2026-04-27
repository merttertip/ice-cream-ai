import { useEffect, useMemo, useState } from "react";
import { getProductsEndpoint } from "../../config/api";
import ProductCard from "./ProductCard";

const ProductSkeleton = () => (
  <div className="rounded-xl bg-surface-container-lowest p-5 shadow-[0_10px_30px_rgba(56,58,21,0.03)]">
    <div className="mb-6 aspect-square animate-pulse rounded-lg bg-surface-container-highest" />
    <div className="mb-3 h-6 w-2/3 animate-pulse rounded-full bg-surface-container-highest" />
    <div className="mb-2 h-4 animate-pulse rounded-full bg-surface-container-highest" />
    <div className="mb-6 h-4 w-4/5 animate-pulse rounded-full bg-surface-container-highest" />
    <div className="h-11 animate-pulse rounded-xl bg-surface-container-highest" />
  </div>
);

const Products = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const categoryFilters = useMemo(() => {
    const categories = products.map((product) => product.category).filter(Boolean);
    return ["Tümü", ...new Set(categories)];
  }, [products]);

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch(getProductsEndpoint(), {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Ürünler alınamadı. HTTP ${response.status}`);
        }

        const data = await response.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            "Ürünler yüklenirken bir sorun oluştu. API sunucusunun çalıştığını kontrol edin.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadProducts();

    return () => controller.abort();
  }, []);

  return (
    <section id="products" className="bg-surface-container-low px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="mb-4 font-headline text-4xl font-extrabold text-tertiary">
              Dondurmalarımız
            </h2>
            <p className="max-w-md text-on-surface-variant">
              Her bir kepçede doğanın en saf lezzetlerini hissedin. Koruyucu
              madde içermez, sadece gerçek tatlar.
            </p>
          </div>

          <div className="flex w-full gap-1 overflow-x-auto rounded-full bg-surface-container-highest p-1 sm:w-auto">
            {(isLoading ? ["Tümü", "Klasik", "Meyveli", "Vegan"] : categoryFilters).map(
              (filter, index) => (
                <button
                  key={filter}
                  type="button"
                  className={`whitespace-nowrap rounded-full px-6 py-2 font-headline text-sm capitalize transition-colors ${
                    index === 0
                      ? "bg-primary font-bold text-on-primary"
                      : "font-medium text-on-surface-variant hover:bg-surface-container-low"
                  }`}
                >
                  {filter}
                </button>
              ),
            )}
          </div>
        </div>

        {isLoading ? (
          <div
            role="status"
            aria-label="Ürünler yükleniyor"
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {Array.from({ length: 4 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-xl bg-surface-container-lowest p-8 text-center shadow-[0_10px_30px_rgba(56,58,21,0.03)]">
            <span className="material-symbols-outlined mb-4 text-4xl text-primary">
              error
            </span>
            <h3 className="mb-2 font-headline text-2xl font-extrabold text-tertiary">
              Ürünler gösterilemiyor
            </h3>
            <p className="mx-auto max-w-xl text-on-surface-variant">{error}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-xl bg-surface-container-lowest p-8 text-center text-on-surface-variant shadow-[0_10px_30px_rgba(56,58,21,0.03)]">
            Listelenecek ürün bulunamadı.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                image={product.image}
                selectedServing={Number(product.id) % 2 === 0 ? "Kap" : "K\u00fclah"}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
