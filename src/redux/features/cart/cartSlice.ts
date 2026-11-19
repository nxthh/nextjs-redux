// action: addToCart, removeFromCart
// state (items[], totalAmount, totalQuantity)
// reducer (cartSlice)

import { CartInfer } from '@/lib/cart/cart-type';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type CartItem ={
    totalAmount: number;
    totalQuantity: number;
    items : CartInfer[]
}

// initializeState
const initialState = {
    totalAmount: 0,
    totalQuantity: 0,
    items: []
}

export const cartSlice = createSlice(
    {
        name: 'cart',
        initialState,
        reducers: {
            // contain action
            addToCart:(state, action: PayloadAction<CartInfer>) => {
                    // logic to process the addToCard Action
                    // newItem, existingItem
                    const newItem = action.payload;
                    const existItem = state,items.find(
                        (item: CartInfer) => item.id === newItem.id
                    )
            },

            removeFromCart: () => {

            }
        }
    }
)