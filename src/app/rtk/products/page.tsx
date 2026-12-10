import { createRouteMetadata } from "@/app/metadata";
import ProductCartListComponentRTK from '@/components/rtk/ProductCardListComponentRTK';

export const metadata = createRouteMetadata({
  title: "Product Catalog",
  description: "Browse the product catalog and explore available products.",
  path: "/rtk/products",
});

export default function ProductPage() {
  return (
    <div>
      <ProductCartListComponentRTK />
    </div>
  );
}
