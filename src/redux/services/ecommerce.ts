import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export type Product = {
  uuid: string;
  name: string;
  description: string;
  priceOut: number;
  discount: number;
  stockQuantity: number;
  availability: boolean;
  thumbnail: string | null;
  category: {
    name: string;
  } | null;
};

export type ProductPage = {
  content: Product[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
};

export const ecommerceApi = createApi({
  reducerPath: "ecommerceApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_ISHOP_BASE_URL,
  }),
  endpoints: (builder) => ({
    getAllProducts: builder.query<ProductPage, { page: number; size: number }>({
      query: ({ page, size }) => ({
        url: "/products",
        params: { page, size },
      }),
    }),
    getSingleProductById: builder.query<Product, string>({
      query: (uuid) => ({
        url: `/products/${uuid}`,
      }),
    }),
  }),
});

export const { useGetAllProductsQuery, useGetSingleProductByIdQuery } =
  ecommerceApi;
