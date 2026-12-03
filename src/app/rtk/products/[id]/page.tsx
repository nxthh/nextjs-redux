import SingleProductCardComponentRTK from "@/components/rtk/SingleProductCardComponentRTK";

export default async function SingleProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <SingleProductCardComponentRTK id={id} />;
}
