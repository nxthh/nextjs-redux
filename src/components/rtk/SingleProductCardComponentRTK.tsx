'use client';

import Image from 'next/image';
import { useGetSingleProductByIdQuery } from '@/redux/services/ecommerce';

export default function SingleProductCardComponentRTK({ id }: { id: string }) {
  const { data, isLoading, isError } = useGetSingleProductByIdQuery(id);

  if (isLoading) {
    return <p className='p-6 text-center text-zinc-500'>Loading product...</p>;
  }

  if (isError || !data) {
    return (
      <p role='alert' className='p-6 text-center text-red-600'>
        Unable to load this product. Please try again.
      </p>
    );
  }

  return (
    <article className='mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-2'>
      <div className='flex min-h-80 items-center justify-center rounded-xl bg-zinc-50 p-6'>
        {data.thumbnail ? (
          <Image
            src={data.thumbnail}
            alt={data.name}
            width={448}
            height={448}
            unoptimized
            className='max-h-[28rem] w-full object-contain'
          />
        ) : (
          <span className='text-sm text-zinc-400'>No image available</span>
        )}
      </div>
      <div>
        <p className='text-sm font-semibold uppercase tracking-wide text-[#00a807]'>
          {data.category?.name ?? 'Uncategorized'}
        </p>
        <h1 className='mt-2 text-3xl font-bold text-[#191919]'>{data.name}</h1>
        <p className='mt-4 text-zinc-600'>{data.description}</p>
        <p className='mt-6 text-2xl font-bold text-[#191919]'>
          ${data.priceOut.toFixed(2)}
        </p>
        {data.discount > 0 && (
          <p className='mt-1 text-sm text-zinc-500'>
            {data.discount}% discount
          </p>
        )}
        <p className='mt-4 text-sm text-zinc-600'>
          {data.availability
            ? `${data.stockQuantity} in stock`
            : 'Currently unavailable'}
        </p>
      </div>
    </article>
  );
}
