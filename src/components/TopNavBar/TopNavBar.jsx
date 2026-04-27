import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { navLinks } from "../../data/homeData";
import {
  clearBasket,
  decreaseItem,
  increaseItem,
  removeItem,
  selectBasketItems,
  selectBasketTotalAmount,
  selectBasketTotalPrice,
} from "../../store/basketSlice";
import { formatPrice } from "../../utils/formatters";

export const BasketDrawer = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const items = useSelector(selectBasketItems);
  const totalAmount = useSelector(selectBasketTotalAmount);
  const totalPrice = useSelector(selectBasketTotalPrice);

  const handleConfirmBasket = () => {
    if (items.length === 0) {
      return;
    }

    dispatch(clearBasket());
    onClose();
  };

  return (
    <>
      <button
        type="button"
        aria-label="Sepet çekmecesini kapat"
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-inverse-surface/30 backdrop-blur-sm transition-opacity ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-label="Sepet"
        aria-hidden={!isOpen}
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-md flex-col bg-surface px-5 py-6 shadow-[0_20px_60px_rgba(56,58,21,0.18)] transition-transform duration-300 sm:px-6 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-2xl font-extrabold text-tertiary">
              Sepetim
            </h2>
            <p className="text-sm text-on-surface-variant">{totalAmount} ürün</p>
          </div>

          <button
            type="button"
            aria-label="Sepeti kapat"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-full bg-surface-container-highest text-tertiary transition-colors hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-surface-container-low p-8 text-center">
            <span className="material-symbols-outlined mb-4 text-5xl text-primary">
              shopping_basket
            </span>
            <h3 className="mb-2 font-headline text-xl font-extrabold text-tertiary">
              Sepet boş
            </h3>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Servis tipini seçip ürünleri sepete eklediğinde burada
              listelenecek.
            </p>
          </div>
        ) : (
          <div className="min-h-0 flex-1 overflow-y-auto pr-1">
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.basketKey}
                  className="grid grid-cols-[72px_1fr] gap-4 rounded-xl bg-surface-container-low p-3"
                >
                  <img
                    src={item.image}
                    alt={`${item.name} dondurma`}
                    className="size-[72px] rounded-lg object-cover"
                  />

                  <div className="min-w-0">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-headline font-bold text-tertiary">
                          {item.name}
                        </h3>
                        <p className="text-xs font-bold uppercase tracking-widest text-secondary">
                          {item.serveType}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`${item.name} ürününü sepetten çıkar`}
                        onClick={() => dispatch(removeItem(item.basketKey))}
                        className="grid size-8 shrink-0 place-items-center rounded-full text-primary transition-colors hover:bg-primary-container"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          delete
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center rounded-full bg-surface-container-highest p-1">
                        <button
                          type="button"
                          aria-label={`${item.name} miktarını azalt`}
                          onClick={() => dispatch(decreaseItem(item.basketKey))}
                          className="grid size-8 place-items-center rounded-full text-tertiary transition-colors hover:bg-surface"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            remove
                          </span>
                        </button>
                        <span className="min-w-8 text-center font-headline text-sm font-extrabold text-tertiary">
                          {item.amount}
                        </span>
                        <button
                          type="button"
                          aria-label={`${item.name} miktarını artır`}
                          onClick={() => dispatch(increaseItem(item.basketKey))}
                          className="grid size-8 place-items-center rounded-full text-tertiary transition-colors hover:bg-surface"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            add
                          </span>
                        </button>
                      </div>

                      <span className="font-headline text-sm font-extrabold text-primary">
                        {formatPrice(item.price * item.amount)}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 rounded-xl bg-surface-container-highest p-4">
          <div className="mb-2 flex items-center justify-between text-sm text-on-surface-variant">
            <span>Toplam ürün</span>
            <span className="font-headline font-bold text-tertiary">
              {totalAmount}
            </span>
          </div>
          <div className="mb-4 flex items-center justify-between">
            <span className="font-headline font-bold text-tertiary">Toplam</span>
            <span className="font-headline text-2xl font-extrabold text-primary">
              {formatPrice(totalPrice)}
            </span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={handleConfirmBasket}
            className="w-full rounded-xl bg-primary px-6 py-4 font-headline font-bold text-on-primary shadow-[0_10px_30px_rgba(157,72,103,0.2)] transition-all hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-45"
          >
            Sepeti Onayla
          </button>
        </div>
      </aside>
    </>
  );
};

const TopNavBar = () => {
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const totalAmount = useSelector(selectBasketTotalAmount);

  useEffect(() => {
    document.body.style.overflow = isBasketOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isBasketOpen]);

  return (
    <>
      <nav className="fixed top-0 z-50 w-full bg-surface/80 shadow-[0_10px_30px_rgba(56,58,21,0.04)] backdrop-blur-xl transition-all duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6">
          <a
            href="#top"
            className="font-headline text-xl font-black italic text-tertiary sm:text-2xl"
          >
            The Artisanal Scoop
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`font-headline text-sm tracking-tight transition-colors ${
                  link.active
                    ? "border-b-2 border-primary pb-1 font-bold text-primary"
                    : "font-medium text-tertiary hover:text-primary"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              aria-label="Dil seçimi"
              className="grid size-9 place-items-center rounded-full text-primary transition-all hover:bg-surface-container-highest/70 active:scale-95"
            >
              <span className="material-symbols-outlined text-[22px]">
                language
              </span>
            </button>

            <button
              type="button"
              aria-label="Sepeti aç"
              onClick={() => setIsBasketOpen(true)}
              className="relative grid size-9 place-items-center rounded-full text-primary transition-all hover:bg-surface-container-highest/70 active:scale-95"
            >
              <span className="material-symbols-outlined text-[22px]">
                shopping_cart
              </span>
              {totalAmount > 0 ? (
                <span className="absolute right-0 top-0 min-w-5 rounded-full bg-primary px-1.5 py-0.5 text-center font-headline text-[10px] font-bold leading-none text-on-primary">
                  {totalAmount}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              aria-label="Menüyü aç"
              className="grid size-9 place-items-center rounded-full text-tertiary transition-all hover:bg-surface-container-highest/70 md:hidden"
            >
              <span className="material-symbols-outlined text-[24px]">menu</span>
            </button>
          </div>
        </div>
      </nav>

      <BasketDrawer
        isOpen={isBasketOpen}
        onClose={() => setIsBasketOpen(false)}
      />
    </>
  );
};

export default TopNavBar;
