import { createSlice } from "@reduxjs/toolkit";

const createBasketKey = (id, serveType) => `${id}-${serveType}`;

const initialState = {
  items: [],
};

const basketSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    addToBasket: (state, action) => {
      const { id, name, price, image, serveType } = action.payload;
      const basketKey = createBasketKey(id, serveType);
      const existingItem = state.items.find((item) => item.basketKey === basketKey);

      if (existingItem) {
        existingItem.amount += 1;
        return;
      }

      state.items.push({
        basketKey,
        id,
        name,
        price,
        image,
        serveType,
        amount: 1,
      });
    },
    increaseItem: (state, action) => {
      const item = state.items.find((basketItem) => basketItem.basketKey === action.payload);

      if (item) {
        item.amount += 1;
      }
    },
    decreaseItem: (state, action) => {
      const item = state.items.find((basketItem) => basketItem.basketKey === action.payload);

      if (!item) {
        return;
      }

      if (item.amount === 1) {
        state.items = state.items.filter(
          (basketItem) => basketItem.basketKey !== action.payload,
        );
        return;
      }

      item.amount -= 1;
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(
        (basketItem) => basketItem.basketKey !== action.payload,
      );
    },
    clearBasket: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToBasket,
  increaseItem,
  decreaseItem,
  removeItem,
  clearBasket,
} = basketSlice.actions;

export const selectBasketItems = (state) => state.basket.items;
export const selectBasketTotalAmount = (state) =>
  state.basket.items.reduce((total, item) => total + item.amount, 0);
export const selectBasketTotalPrice = (state) =>
  state.basket.items.reduce((total, item) => total + item.price * item.amount, 0);

export default basketSlice.reducer;
