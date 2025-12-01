import { notFound } from 'next/navigation';
import { usedBikes } from '@/data/usedBikes';
import BikeDetail from '@/components/BikeDetail';

export function generateStaticParams() {
  return usedBikes.map((bike) => ({
    id: bike.id,
  }));
}

export default function BikeDetailPage({ params }: { params: { id: string } }) {
  const bike = usedBikes.find((b) => b.id === params.id);

  if (!bike) {
    notFound();
  }

  return <BikeDetail bike={bike} />;
}
