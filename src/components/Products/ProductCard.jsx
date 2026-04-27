import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToBasket } from "../../store/basketSlice";
import { formatPrice } from "../../utils/formatters";

const servingOptions = ["Külah", "Kap"];

const badgeStyles = {
  primary: "bg-primary-container text-on-primary-container",
  secondary: "bg-secondary-container text-on-secondary-container",
};

const getNumericPrice = (price) => {
  if (typeof price === "number") {
    return price;
  }

  const normalizedPrice = Number.parseFloat(String(price).replace(",", "."));
  return Number.isNaN(normalizedPrice) ? 0 : normalizedPrice;
};

const ProductCard = ({
  id,
  name,
  description,
  price,
  image,
  badge,
  selectedServing = "Külah",
}) => {
  const dispatch = useDispatch();
  const [serveType, setServeType] = useState(selectedServing);
  const numericPrice = getNumericPrice(price);

  const handleAddToBasket = () => {
    dispatch(
      addToBasket({
        id: id ?? name,
        name,
        price: numericPrice,
        image,
        serveType,
      }),
    );
  };

  return (
    <article className="group flex flex-col rounded-xl bg-surface-container-lowest p-5 shadow-[0_10px_30px_rgba(56,58,21,0.03)] transition-all hover:shadow-[0_20px_40px_rgba(56,58,21,0.08)]">
      <div className="relative mb-6 aspect-square overflow-hidden rounded-lg">
        <img
          src={image}
          alt={`${name} dondurma`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {badge ? (
          <div
            className={`absolute top-3 ${
              badge.position === "left" ? "left-3" : "right-3"
            }`}
          >
            <span
              className={`rounded-full px-3 py-1 font-headline text-[10px] font-bold uppercase tracking-widest ${
                badgeStyles[badge.tone]
              }`}
            >
              {badge.label}
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col">
        <h3 className="mb-2 font-headline text-xl font-bold text-tertiary">
          {name}
        </h3>
        <p className="line-clamp-2 mb-4 text-sm leading-relaxed text-on-surface-variant">
          {description}
        </p>

        <div className="mb-6 flex items-center justify-between gap-3">
          <span className="font-headline text-2xl font-extrabold text-primary">
            {typeof price === "number" ? formatPrice(price) : price}
          </span>
          <div className="flex gap-1 rounded-full bg-surface-container p-1">
            {servingOptions.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={serveType === option}
                onClick={() => setServeType(option)}
                className={`rounded-full px-3 py-1 font-headline text-[10px] font-bold transition-colors ${
                  serveType === option
                    ? "bg-tertiary-container text-on-tertiary-container"
                    : "text-on-surface-variant hover:bg-surface-container-highest"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddToBasket}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-surface-container-highest py-3 font-headline font-bold text-on-secondary-container transition-all hover:bg-primary hover:text-on-primary active:scale-95"
        >
          <span className="material-symbols-outlined text-lg">
            add_shopping_cart
          </span>
          Sepete Ekle
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
