import type { Metadata } from "next";

type RouteMetadataOptions = {
  title: string;
  description: string;
  path: string;
};

export function createRouteMetadata({
  title,
  description,
  path,
}: RouteMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Redux Store",
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
