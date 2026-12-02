
import SingleProductCardComponentRTK from '@/components/rtk/SingleProductCardComponentRTK';

export default async function SingleProductPage({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;

  return (
    
      <SingleProductCardComponentRTK id={id} />
   
  );
}
