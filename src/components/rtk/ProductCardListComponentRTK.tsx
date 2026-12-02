'use client';

import { useState } from 'react';
import {
  useAddNewProductMutation,
  useGetAllProductsQuery,
} from '@/redux/services/ecommerce';

type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  thumbnail: string;
};

export default function ProductCartListComponentRTK() {
  const { data, isLoading, isError } = useGetAllProductsQuery({
    limit: 6,
    skip: 0,
  });

  const [addNewProductRequest] = useAddNewProductMutation();
  const [createdProducts, setCreatedProducts] = useState<Product[]>([]);
  const handleAddNewProductRTK = async () => {
    const title = 'New iPhone Release';
    const result = await addNewProductRequest({ title });

    if ('data' in result) {
      setCreatedProducts((current) => [
        ...current,
        {
          id: Date.now(),
          title,
          description: 'Newly created product.',
          category: 'New',
          price: 0,
          rating: 0,
          thumbnail: '',
        },
      ]);
    }
  };

  const products = (data as unknown as { products?: Product[] } | undefined)
    ?.products;

  if (isLoading) {
    return <p className='p-6 text-center text-zinc-500'>Loading products...</p>;
  }

  if ((isError && !data) || !products) {
    return (
      <p role='alert' className='p-6 text-center text-red-600'>
        Unable to load products. Please try again.
      </p>
    );
  }

  if (products.length === 0) {
    return <p className='p-6 text-center text-zinc-500'>No products found.</p>;
  }

  return (
    <>
      <section className='mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'>
        <h1 className='mb-6 text-2xl font-bold text-[#191919]'>Products</h1>
        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
          {[...products, ...createdProducts].map((product) => (
            <article
              key={product.id}
              className='overflow-hidden rounded-xl border border-zinc-200 bg-white'
            >
              <div className='flex h-56 items-center justify-center bg-zinc-50 p-5'>
                {product.thumbnail ? (
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className='h-full w-full object-contain'
                  />
                ) : (
                  <span className='text-sm text-zinc-400'>New product</span>
                )}
              </div>
              <div className='p-4'>
                <p className='mb-2 text-xs font-semibold uppercase tracking-wide text-[#00a807]'>
                  {product.category}
                </p>
                <h2 className='line-clamp-1 text-base font-semibold text-[#191919]'>
                  {product.title}
                </h2>
                <p className='mt-2 line-clamp-2 min-h-10 text-sm text-zinc-500'>
                  {product.description}
                </p>
                <div className='mt-4 flex items-center justify-between'>
                  <span className='text-lg font-bold text-[#191919]'>
                    ${product.price.toFixed(2)}
                  </span>
                  <span className='text-sm text-zinc-500'>
                    ★ {product.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <button
          type='button'
          className='border bg-blue-500 text-2xl p-5 hover:bg-blue-700'
          onClick={handleAddNewProductRTK}
        >
          Add New Product
        </button>

        <button type='button' className='border bg-yellow-500 text-2xl p-5'>
          Update Product
        </button>

        <button type='button' className='border bg-red-500 text-2xl p-5'>
          Delete Product
        </button>
      </section>
    </>
  );
}
