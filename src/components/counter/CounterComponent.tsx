'use client';

import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { decrement, increment } from '@/redux/features/counter/counterSlice';
import CounterResult from './CounterResult';

export function Counter() {
  // The `state` arg is correctly typed as `RootState` already
  // omit rendering logic
}

export default function CounterComponent() {
  const dispatch = useAppDispatch();

  return (
    <section className='mx-auto container flex'> 
      <button
        className=' bg-blue-700 text-white p-3 border rounded-2xl'
        onClick={() => dispatch(increment())}
      >
        Increment
      </button>

      <button
        className=' bg-red-700 text-white p-3 border rounded-2xl'
        onClick={() => dispatch(decrement())}
      >
        Decrement
      </button>

      <CounterResult />
    </section>
  );
}
