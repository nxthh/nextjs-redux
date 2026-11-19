"use client";

import { mockCartItems } from "@/lib/cart/cart-type";
import { addToCart } from "@/redux/features/cart/cartSlice";
import { useAppDispatch } from "@/redux/hooks";

export default function ProductCardComponent() {
  const dispatch = useAppDispatch();

  return (
    <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {mockCartItems.map((item) => {
        const { title, image, category, price } = item;
        return (
          <article
            key={item.id}
            className="group w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="h-56 overflow-hidden bg-zinc-100">
              <img
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                src={image}
                alt={title}
              />
            </div>
            <div className="flex flex-col gap-1 px-5 pt-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#00b206]">
                {category}
              </p>
              <h2 className="min-h-14 text-base font-semibold leading-7 text-[#191919]">
                {title}
              </h2>
              <span className="text-lg font-bold text-[#191919]">
                ${price.toFixed(2)}
              </span>
            </div>
            <div className="mt-5 p-5 pt-0">
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-full bg-[#eff9f0] px-5 py-3 font-semibold text-[#00a807] transition hover:bg-[#00b206] hover:text-white"
                onClick={() => dispatch(addToCart(item))}
              >
                <span>Add to Cart</span>
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </button>
            </div>
          </article>
        );
      })}
    </section>
  );
}
