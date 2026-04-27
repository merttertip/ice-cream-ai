import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useDispatch, useSelector } from "react-redux";
import {
  clearBasket,
  decreaseItem,
  increaseItem,
  removeItem,
} from "../../store/basketSlice";
import { BasketDrawer } from "./TopNavBar";

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

const basketState = {
  basket: {
    items: [
      {
        basketKey: "1-Kap",
        id: 1,
        name: "Vanilya Rüyası",
        price: 100,
        image: "vanilla.jpg",
        serveType: "Kap",
        amount: 2,
      },
      {
        basketKey: "2-Külah",
        id: 2,
        name: "Çikolata Cenneti",
        price: 50,
        image: "chocolate.jpg",
        serveType: "Külah",
        amount: 1,
      },
    ],
  },
};

describe("BasketDrawer", () => {
  const dispatch = jest.fn();
  const onClose = jest.fn();

  beforeEach(() => {
    useDispatch.mockReturnValue(dispatch);
    useSelector.mockImplementation((selector) => selector(basketState));
  });

  test("renders basket items, item count, and total price from Redux state", () => {
    render(<BasketDrawer isOpen onClose={onClose} />);

    expect(screen.getByText("Vanilya Rüyası")).toBeInTheDocument();
    expect(screen.getByText("Çikolata Cenneti")).toBeInTheDocument();
    expect(screen.getByText("Kap")).toBeInTheDocument();
    expect(screen.getByText("Külah")).toBeInTheDocument();
    expect(screen.getByText(/3 ürün/i)).toBeInTheDocument();
    expect(screen.getByText(/250/)).toBeInTheDocument();
  });

  test("dispatches quantity and remove actions from drawer controls", async () => {
    const user = userEvent.setup();
    render(<BasketDrawer isOpen onClose={onClose} />);

    await user.click(screen.getByLabelText(/Vanilya Rüyası.*art/i));
    expect(dispatch).toHaveBeenCalledWith(increaseItem("1-Kap"));

    await user.click(screen.getByLabelText(/Vanilya Rüyası.*azalt/i));
    expect(dispatch).toHaveBeenCalledWith(decreaseItem("1-Kap"));

    await user.click(screen.getByLabelText(/Vanilya Rüyası.*sepetten/i));
    expect(dispatch).toHaveBeenCalledWith(removeItem("1-Kap"));
  });

  test("clears basket and closes drawer when purchase is confirmed", async () => {
    const user = userEvent.setup();
    render(<BasketDrawer isOpen onClose={onClose} />);

    await user.click(screen.getByRole("button", { name: /Sepeti Onayla/i }));

    expect(dispatch).toHaveBeenCalledWith(clearBasket());
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
