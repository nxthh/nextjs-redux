import { columns, type Product } from './columns';
import { DataTable } from './data-table';

const PAGE_SIZE = 12;

// Spring-style page envelope returned by the API.
type ProductPage = {
  content: Product[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number; // zero-based
};

async function getData(pageIndex: number): Promise<ProductPage> {
  const baseUrl = process.env.NEXT_PUBLIC_ISHOP_BASE_URL;
  if (!baseUrl) throw new Error('NEXT_PUBLIC_ISHOP_BASE_URL is not set');

  const res = await fetch(
    `${baseUrl}/products?page=${pageIndex}&size=${PAGE_SIZE}`,
    { cache: 'no-store' },
  );
  if (!res.ok) {
    throw new Error(`Failed to fetch products (${res.status})`);
  }
  return res.json();
}

export default async function ProductsTablePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const requested = Number.parseInt(page ?? '1', 10);
  const pageIndex = Number.isFinite(requested) && requested > 0 ? requested - 1 : 0;

  const result = await getData(pageIndex);

  return (
    <div className='container mx-auto py-10'>
      <DataTable
        columns={columns}
        data={result.content}
        rowIdKey='uuid'
        pageIndex={result.number}
        pageSize={result.size}
        pageCount={result.totalPages}
        totalElements={result.totalElements}
      />
    </div>
  );
}