// action: addToCart, removeFromCart
// state (items[], totalAmount, totalQuantity)
// reducer (cartSlice)
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartInfer } from "./../../../lib/cart/cart-type";

interface ItemInfer extends CartInfer {
  quantity: number;
}

type CartItemType = {
  totalAmount: number;
  totalQuantity: number;
  items: ItemInfer[];
};

// initializeState
const initialState: CartItemType = {
  totalAmount: 0,
  totalQuantity: 0,
  items: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // contain action
    addToCart: (state, action: PayloadAction<CartInfer>) => {
      const newItem = action.payload;
      const existItem = state.items.find(
        (item: CartInfer) => item.id === newItem.id,
      );

      state.totalQuantity++;
      state.totalAmount += newItem.price;

      if (!existItem) {
        // add newItem in items in state
        state.items.push({
          id: newItem.id,
          title: newItem.title,
          image: newItem.image,
          price: newItem.price,
          category: newItem.category,
          description: newItem.description,
          quantity: 1,
        });
      } else {
        existItem.quantity++;
      }
    },
    decreaseFromCart: (state, action: PayloadAction<number>) => {
      const item = state.items.find(
        (cartItem) => cartItem.id === action.payload,
      );
      if (!item) return;

      state.totalQuantity--;
      state.totalAmount -= item.price;
      item.quantity--;

      if (item.quantity === 0) {
        state.items = state.items.filter(
          (cartItem) => cartItem.id !== action.payload,
        );
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      const item = state.items.find(
        (cartItem) => cartItem.id === action.payload,
      );
      if (!item) return;

      state.totalQuantity -= item.quantity;
      state.totalAmount -= item.price * item.quantity;
      state.items = state.items.filter(
        (cartItem) => cartItem.id !== action.payload,
      );
    },
  },
});

export const { addToCart, decreaseFromCart, removeFromCart } =
  cartSlice.actions;

export default cartSlice.reducer;
