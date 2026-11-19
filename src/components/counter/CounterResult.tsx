import { useAppSelector } from '@/redux/hooks';
import React from 'react';

export default function CounterResult() {
  const count = useAppSelector((state) => state.counter.value); // catch a value of updating state
  return <h1 className=' text-8xl rounded-2xl'>Counter: {count}</h1>;
}
