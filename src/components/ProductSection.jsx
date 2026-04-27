import { filters, products } from "../data/homeData";
import ProductCard from "./ProductCard";

const ProductSection = () => {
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
            {filters.map((filter, index) => (
              <button
                key={filter}
                type="button"
                className={`whitespace-nowrap rounded-full px-6 py-2 font-headline text-sm transition-colors ${
                  index === 0
                    ? "bg-primary font-bold text-on-primary"
                    : "font-medium text-on-surface-variant hover:bg-surface-container-low"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
