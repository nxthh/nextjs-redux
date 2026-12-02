"use client";

import { useState } from "react";
import {
  addToCart,
  decreaseFromCart,
  removeFromCart,
} from "@/redux/features/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useGetAllProductsQuery } from '@/redux/services/ecommerce';

export default function ProductCartListComponentRTK() {
//   const cart = useAppSelector((state) => state.cart);
//   const dispatch = useAppDispatch();
//   const [isOpen, setIsOpen] = useState(true);

    const {data, isLoading, isError} = useGetAllProductsQuery();


return(
    <>
    </>
);
}
