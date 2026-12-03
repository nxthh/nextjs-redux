'use client';

import { useState } from 'react';
import {
  addToCart,
  decreaseFromCart,
  removeFromCart,
} from '@/redux/features/cart/cartSlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';

export default function ProductCartListComponent() {
  const cart = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return (
      <button
        type='button'
        onClick={() => setIsOpen(true)}
        className='fixed right-5 bottom-5 z-30 flex items-center gap-3 rounded-full bg-[#00b206] px-5 py-3 font-semibold text-white shadow-lg'
        aria-label='Open shopping cart'
      >
        Cart
        <span className='flex h-7 min-w-7 items-center justify-center rounded-full bg-white px-2 text-sm text-[#00a807]'>
          {cart.totalQuantity}
        </span>
      </button>
    );
  }

  return (
    <>
      <button
        type='button'
        className='fixed inset-0 z-40 bg-black/20 lg:hidden'
        onClick={() => setIsOpen(false)}
        aria-label='Close shopping cart'
      />
      <aside className='fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-[390px] flex-col bg-white p-6 shadow-[-12px_0_40px_rgba(0,0,0,0.08)]'>
        <div className='flex items-center justify-between border-b border-zinc-100 pb-5'>
          <h2 className='text-xl font-semibold text-[#191919]'>
            Shopping Cart{' '}
            <span className='text-zinc-400'>({cart.items.length})</span>
          </h2>
          <button
            type='button'
            onClick={() => setIsOpen(false)}
            className='flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 transition hover:bg-zinc-100'
            aria-label='Close shopping cart'
          >
            <svg
              aria-hidden='true'
              className='h-5 w-5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.8'
            >
              <path d='M6 6l12 12M18 6L6 18' strokeLinecap='round' />
            </svg>
          </button>
        </div>

        <div className='flex-1 overflow-y-auto py-5'>
          {cart.items.length === 0 ? (
            <div className='flex h-full flex-col items-center justify-center text-center'>
              <div className='mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#eff9f0] text-[#00b206]'>
                <svg
                  aria-hidden='true'
                  className='h-8 w-8'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.5'
                >
                  <path
                    d='M3 3h2l2.4 11.2a2 2 0 002 1.6h7.9a2 2 0 001.9-1.4L21 7H6'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <circle cx='10' cy='20' r='1' />
                  <circle cx='18' cy='20' r='1' />
                </svg>
              </div>
              <p className='font-semibold text-[#191919]'>Your cart is empty</p>
              <p className='mt-1 text-sm text-zinc-500'>
                Add a product to get started.
              </p>
            </div>
          ) : (
            <div className='space-y-4'>
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  className='flex gap-3 rounded-xl border border-zinc-100 p-3'
                >
                  <img
                    className='h-20 w-20 rounded-lg object-cover'
                    src={item.image}
                    alt={item.title}
                  />
                  <div className='min-w-0 flex-1'>
                    <div className='flex items-start justify-between gap-2'>
                      <h3 className='truncate text-sm font-semibold text-[#191919]'>
                        {item.title}
                      </h3>
                      <button
                        type='button'
                        onClick={() =>
                          dispatch(removeFromCart(item.id as number))
                        }
                        className='text-zinc-400 hover:text-red-500'
                        aria-label={`Remove ${item.title}`}
                      >
                        <svg
                          aria-hidden='true'
                          className='h-4 w-4'
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='1.8'
                        >
                          <path
                            d='M6 6l12 12M18 6L6 18'
                            strokeLinecap='round'
                          />
                        </svg>
                      </button>
                    </div>
                    <p className='mt-1 text-sm font-bold text-[#00a807]'>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <div className='mt-2 flex items-center rounded-full border border-zinc-200 w-fit'>
                      <button
                        type='button'
                        onClick={() =>
                          dispatch(decreaseFromCart(item.id as number))
                        }
                        className='h-8 w-8 text-lg text-zinc-600'
                        aria-label={`Decrease ${item.title}`}
                      >
                        −
                      </button>
                      <span className='w-7 text-center text-sm font-semibold'>
                        {item.quantity}
                      </span>
                      <button
                        type='button'
                        onClick={() => dispatch(addToCart(item))}
                        className='h-8 w-8 text-lg text-zinc-600'
                        aria-label={`Increase ${item.title}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className='border-t border-zinc-100 pt-5'>
          <div className='mb-5 flex items-center justify-between'>
            <span className='text-sm text-zinc-500'>
              {cart.totalQuantity}{' '}
              {cart.totalQuantity === 1 ? 'Product' : 'Products'}
            </span>
            <span className='text-xl font-bold text-[#191919]'>
              ${cart.totalAmount.toFixed(2)}
            </span>
          </div>
          <button
            type='button'
            disabled={cart.items.length === 0}
            className='w-full rounded-full bg-[#00b206] px-10 py-4 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40'
          >
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}
