'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useGetAllProductsQuery } from '@/redux/services/ecommerce';

export default function ProductCartListComponentRTK() {
  const { data, isLoading, isError } = useGetAllProductsQuery({
    page: 0,
    size: 32,
  });

  if (isLoading) {
    return <p className='p-6 text-center text-zinc-500'>Loading products...</p>;
  }

  if (isError || !data) {
    return (
      <p role='alert' className='p-6 text-center text-red-600'>
        Unable to load products. Please try again.
      </p>
    );
  }

  if (data.content.length === 0) {
    return <p className='p-6 text-center text-zinc-500'>No products found.</p>;
  }

  return (
    <section className='mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'>
      <h1 className='mb-6 text-2xl font-bold text-[#191919]'>Products</h1>
      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        {data.content.map((product) => (
          <article
            key={product.uuid}
            className='overflow-hidden rounded-xl border border-zinc-200 bg-white'
          >
            <Link href={`/rtk/products/${product.uuid}`} className='block'>
              <div className='flex h-56 items-center justify-center bg-zinc-50 p-5'>
                {product.thumbnail ? (
                  <Image
                    src={product.thumbnail}
                    alt={product.name}
                    width={448}
                    height={224}
                    unoptimized
                    className='h-full w-full object-contain'
                  />
                ) : (
                  <span className='text-sm text-zinc-400'>
                    No image available
                  </span>
                )}
              </div>
              <div className='p-4'>
                <p className='mb-2 text-xs font-semibold uppercase tracking-wide text-[#00a807]'>
                  {product.category?.name ?? 'Uncategorized'}
                </p>
                <h2 className='line-clamp-1 text-base font-semibold text-[#191919]'>
                  {product.name}
                </h2>
                <p className='mt-2 line-clamp-2 min-h-10 text-sm text-zinc-500'>
                  {product.description}
                </p>
                <div className='mt-4 flex items-center justify-between'>
                  <span className='text-lg font-bold text-[#191919]'>
                    ${product.priceOut.toFixed(2)}
                  </span>
                  <span className='text-sm text-zinc-500'>
                    {product.availability ? 'In stock' : 'Unavailable'}
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
