import { createRouteMetadata } from "@/app/metadata";
import { columns, type Product } from './columns';
import { DataTable } from './data-table';

export const metadata = createRouteMetadata({
  title: "Product Table",
  description: "Browse product details, categories, prices, and stock levels.",
  path: "/table",
});

async function getData(): Promise<Product[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_DUMMY_BASE_URL}/products?limit=1000`,
    { cache: 'no-store' },
  );
  const json = await res.json();
  return json.products.map((product: {
    id: number;
    title: string;
    thumbnail: string;
    category: string;
    price: number;
    stock: number;
  }) => ({
    uuid: String(product.id),
    name: product.title,
    thumbnail: product.thumbnail,
    category: { name: product.category },
    priceOut: product.price,
    stockQuantity: product.stock,
  }));
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className='container mx-auto py-10'>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
