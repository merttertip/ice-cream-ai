import { render, screen, waitFor } from "@testing-library/react";
import Products from "./Products";

jest.mock("./ProductCard", () => {
  return function MockProductCard({ name, price, selectedServing }) {
    return (
      <article data-testid="product-card">
        <h3>{name}</h3>
        <span>{price}</span>
        <span>{selectedServing}</span>
      </article>
    );
  };
});

describe("Products", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    delete global.fetch;
  });

  test("renders a loading state while products are being fetched", () => {
    global.fetch.mockImplementation(() => new Promise(() => {}));

    render(<Products />);

    expect(
      screen.getByRole("status", { name: /Ürünler yükleniyor/i }),
    ).toBeInTheDocument();
  });

  test("renders an error state when the request fails", async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      status: 500,
    });

    render(<Products />);

    expect(
      await screen.findByRole("heading", { name: /Ürünler gösterilemiyor/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/API sunucusunun çalıştığını kontrol edin/i),
    ).toBeInTheDocument();
  });

  test("renders products from a successful API response", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 1,
          name: "Vanilya Rüyası",
          description: "Kremalı vanilya",
          price: 149.9,
          image: "vanilla.jpg",
          category: "klasik",
        },
        {
          id: 2,
          name: "Çikolata Cenneti",
          description: "Belçika çikolatası",
          price: 164.9,
          image: "chocolate.jpg",
          category: "klasik",
        },
      ],
    });

    render(<Products />);

    expect(await screen.findByText("Vanilya Rüyası")).toBeInTheDocument();
    expect(screen.getByText("Çikolata Cenneti")).toBeInTheDocument();
    expect(screen.getAllByTestId("product-card")).toHaveLength(2);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        "http://127.0.0.1:3001/icecreams",
        expect.objectContaining({ signal: expect.any(AbortSignal) }),
      );
    });
  });
});
