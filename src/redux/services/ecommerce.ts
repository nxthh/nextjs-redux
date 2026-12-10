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

type DummyProduct = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  stock: number;
  availabilityStatus?: string;
  thumbnail: string;
  category: string;
};

type DummyProductPage = {
  products: DummyProduct[];
  total: number;
  skip: number;
  limit: number;
};

const normalizeProduct = (product: DummyProduct): Product => ({
  uuid: String(product.id),
  name: product.title,
  description: product.description,
  priceOut: product.price,
  discount: product.discountPercentage,
  stockQuantity: product.stock,
  availability:
    product.availabilityStatus !== "Out of Stock" && product.stock > 0,
  thumbnail: product.thumbnail,
  category: { name: product.category },
});

export const ecommerceApi = createApi({
  reducerPath: "ecommerceApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_DUMMY_BASE_URL,
  }),
  endpoints: (builder) => ({
    getAllProducts: builder.query<ProductPage, { page: number; size: number }>({
      query: ({ page, size }) => ({
        url: "/products",
        params: { limit: size, skip: page * size },
      }),
      transformResponse: (response: DummyProductPage, _meta, arg) => ({
        content: response.products.map(normalizeProduct),
        totalPages: Math.ceil(response.total / arg.size),
        totalElements: response.total,
        number: arg.page,
        size: arg.size,
      }),
    }),
    getSingleProductById: builder.query<Product, string>({
      query: (uuid) => ({
        url: `/products/${uuid}`,
      }),
      transformResponse: (response: DummyProduct) => normalizeProduct(response),
    }),
  }),
});

export const { useGetAllProductsQuery, useGetSingleProductByIdQuery } =
  ecommerceApi;
