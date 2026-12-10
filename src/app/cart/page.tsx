import { createRouteMetadata } from "@/app/metadata";
import ProductCardComponent from '@/components/cart/ProductCartComponent'
import ProductCartListComponent from '@/components/cart/ProductCartListComponent'

export const metadata = createRouteMetadata({
  title: "Shop Products",
  description: "Browse popular products and add items to your shopping cart.",
  path: "/cart",
});

export default function CartPage() {
  return (
    <main className='min-h-screen bg-[#f7f8f7]'>
      <div className='mx-auto max-w-[1600px] px-4 py-8 lg:px-8'>
        <header className='mb-8'>
          <p className='mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#00b206]'>Shop</p>
          <h1 className='text-3xl font-bold text-[#191919] sm:text-4xl'>Popular products</h1>
        </header>
        <div className='lg:pr-[390px]'>
          <ProductCardComponent />
        </div>
      </div>
      <ProductCartListComponent />
    </main>
  )
}
