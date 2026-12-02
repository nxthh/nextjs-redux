import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const ecommerceApi = createApi({
    reducerPath: 'ecommerceApi',
    baseQuery: fetchBaseQuery({baseUrl: process.env.NEXT_PUBLIC_DUMMY_BASE_URL}),
    endpoints: (builder) => ({
        // get, post, put delete
        // get all products
        getAllProducts: builder.query<unknown, >(
            {
                query: () => '/products'
            }
        )
    })
})

export const {
useGetAllProductsQuery
} = ecommerceApi