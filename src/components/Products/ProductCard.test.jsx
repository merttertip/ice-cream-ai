import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useDispatch } from "react-redux";
import { addToBasket } from "../../store/basketSlice";
import ProductCard from "./ProductCard";

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
}));

const renderProductCard = (props = {}) =>
  render(
    <ProductCard
      id={7}
      name="Antep Fıstıklı"
      description="Yoğun aromalı fıstıklı dondurma"
      price={189.9}
      image="pistachio.jpg"
      selectedServing="Külah"
      {...props}
    />,
  );

describe("ProductCard", () => {
  const dispatch = jest.fn();

  beforeEach(() => {
    useDispatch.mockReturnValue(dispatch);
  });

  test("updates the selected serve type when a type button is clicked", async () => {
    const user = userEvent.setup();
    renderProductCard();

    const coneButton = screen.getByRole("button", { name: "Külah" });
    const cupButton = screen.getByRole("button", { name: "Kap" });

    expect(coneButton).toHaveAttribute("aria-pressed", "true");
    expect(cupButton).toHaveAttribute("aria-pressed", "false");

    await user.click(cupButton);

    expect(coneButton).toHaveAttribute("aria-pressed", "false");
    expect(cupButton).toHaveAttribute("aria-pressed", "true");
  });

  test("dispatches addToBasket with the selected serve type when add to cart is clicked", async () => {
    const user = userEvent.setup();
    renderProductCard();

    await user.click(screen.getByRole("button", { name: "Kap" }));
    await user.click(screen.getByRole("button", { name: /Sepete Ekle/i }));

    expect(dispatch).toHaveBeenCalledWith(
      addToBasket({
        id: 7,
        name: "Antep Fıstıklı",
        price: 189.9,
        image: "pistachio.jpg",
        serveType: "Kap",
      }),
    );
  });
});
