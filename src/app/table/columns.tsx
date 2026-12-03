'use client';

import { createColumnHelper } from '@tanstack/react-table';
import { ArrowUpDown, MoreHorizontal } from 'lucide-react';
import { type DataTableFeatures } from './data-table-features';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Only the fields the table needs from the iShop API.
export type Product = {
  uuid: string;
  name: string;
  thumbnail: string | null;
  category: { uuid: string; name: string } | null;
  priceOut: number;
  stockQuantity: number;
};

const columnHelper = createColumnHelper<DataTableFeatures, Product>();

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export const columns = columnHelper.columns([
  columnHelper.display({
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label='Select all'
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label='Select row'
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor('thumbnail', {
    id: 'thumbnail',
    header: 'Thumbnail',
    enableSorting: false,
    cell: ({ row }) => {
      const src = row.original.thumbnail;
      return src ? (
        // Plain <img>: thumbnails come from many hosts, so next/image
        // would need a remotePatterns entry for each of them.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={row.original.name}
          loading='lazy'
          referrerPolicy='no-referrer'
          className='h-12 w-12 rounded-md border object-contain'
        />
      ) : (
        <div className='bg-muted text-muted-foreground flex h-12 w-12 items-center justify-center rounded-md border text-xs'>
          N/A
        </div>
      );
    },
  }),

  columnHelper.accessor('name', {
    id: 'name',
    header: ({ column }) => (
      <Button
        variant='ghost'
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
      >
        Name
        <ArrowUpDown className='ml-2 h-4 w-4' />
      </Button>
    ),
    cell: ({ row }) => (
      <div className='max-w-[280px] truncate font-medium'>
        {row.original.name}
      </div>
    ),
  }),

  columnHelper.accessor((row) => row.category?.name ?? '—', {
    id: 'category',
    header: 'Category',
  }),

  columnHelper.accessor('priceOut', {
    id: 'price',
    header: ({ column }) => (
      <div className='text-right'>
        <Button
          variant='ghost'
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Price
          <ArrowUpDown className='ml-2 h-4 w-4' />
        </Button>
      </div>
    ),
    cell: ({ row }) => (
      <div className='text-right font-medium'>
        {currency.format(row.original.priceOut)}
      </div>
    ),
  }),

  columnHelper.accessor('stockQuantity', {
    id: 'stock',
    header: ({ column }) => (
      <div className='text-right'>
        <Button
          variant='ghost'
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Stock
          <ArrowUpDown className='ml-2 h-4 w-4' />
        </Button>
      </div>
    ),
    cell: ({ row }) => {
      const stock = row.original.stockQuantity;
      return (
        <div
          className={`text-right ${stock === 0 ? 'text-destructive font-medium' : ''}`}
        >
          {stock === 0 ? 'Out of stock' : stock}
        </div>
      );
    },
  }),

  columnHelper.display({
    id: 'actions',
    cell: ({ row }) => {
      const product = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant='ghost' className='h-8 w-8 p-0' />}
          >
            <span className='sr-only'>Open menu</span>
            <MoreHorizontal className='h-4 w-4' />
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(product.uuid)}
            >
              Copy product ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View product</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableHiding: false,
  }),
]);
