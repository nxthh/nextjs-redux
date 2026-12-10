import SingleProductCardComponentRTK from "@/components/rtk/SingleProductCardComponentRTK";
import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  brand?: string;
  tags?: string[];
  thumbnail: string;
  images: string[];
};

async function getProduct(id: string): Promise<Product | null> {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  if (!res.ok) return null;
  return res.json();
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { id } = await params;

  const product = await getProduct(id);

  if (!product) {
    return {
      title: "Product not found",
      robots: { index: false, follow: false },
    };
  }

  const previousImages = (await parent).openGraph?.images || [];

  const productPath = `/rtk/products/${product.id}`;

  return {
    metadataBase: new URL("https://nextjs-redux-beta.vercel.app"),
    title: product.title,
    description: product.description,
    keywords: [
      product.category,
      ...(product.tags ?? []),
      product.brand ?? "",
    ].filter(Boolean),
    alternates: {
      canonical: productPath,
    },
    openGraph: {
      title: product.title,
      description: product.description,
      url: productPath,
      type: "website",
      images: [
        { url: product.thumbnail, alt: product.title },
        ...product.images.map((url) => ({ url, alt: product.title })),
        ...previousImages,
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description: product.description,
      images: [product.thumbnail],
    },
  };
}

export default async function SingleProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await getProduct(id);
  if (!product) notFound();

  return <SingleProductCardComponentRTK id={id} />;
}
