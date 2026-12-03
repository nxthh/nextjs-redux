import { columns, Product } from './columns';
import { DataTable } from './data-table';

async function getData(): Promise<Product[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_ISHOP_BASE_URL}/products?page=0&size=1000`,
    { cache: 'no-store' },
  );
  const json = await res.json();
  return json.content;
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className='container mx-auto py-10'>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
