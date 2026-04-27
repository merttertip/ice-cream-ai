import reducer, {
  addToBasket,
  clearBasket,
  decreaseItem,
  removeItem,
} from "./basketSlice";

const product = {
  id: 1,
  name: "Vanilya",
  price: 100,
  image: "vanilya.jpg",
  serveType: "Kap",
};

describe("basketSlice", () => {
  test("adds a product to the basket", () => {
    const state = reducer(undefined, addToBasket(product));

    expect(state.items).toEqual([
      {
        ...product,
        basketKey: "1-Kap",
        amount: 1,
      },
    ]);
  });

  test("keeps the same product with different serve types as separate items", () => {
    let state = reducer(undefined, addToBasket(product));
    state = reducer(
      state,
      addToBasket({
        ...product,
        serveType: "Külah",
      }),
    );

    expect(state.items).toHaveLength(2);
    expect(state.items.map((item) => item.basketKey)).toEqual([
      "1-Kap",
      "1-Külah",
    ]);
  });

  test("increases quantity when the same product and serve type is added again", () => {
    let state = reducer(undefined, addToBasket(product));
    state = reducer(state, addToBasket(product));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].amount).toBe(2);
  });

  test("decreases quantity for an existing item", () => {
    let state = reducer(undefined, addToBasket(product));
    state = reducer(state, addToBasket(product));
    state = reducer(state, decreaseItem("1-Kap"));

    expect(state.items[0].amount).toBe(1);
  });

  test("removes an item from the basket", () => {
    let state = reducer(undefined, addToBasket(product));
    state = reducer(state, removeItem("1-Kap"));

    expect(state.items).toEqual([]);
  });

  test("clears the basket", () => {
    let state = reducer(undefined, addToBasket(product));
    state = reducer(
      state,
      addToBasket({
        ...product,
        id: 2,
        name: "Çikolata",
        serveType: "Külah",
      }),
    );

    state = reducer(state, clearBasket());

    expect(state.items).toEqual([]);
  });
});
