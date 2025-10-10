
'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import type { Camp } from '@/lib/data';

const ArogyaMap = dynamic(() => import('@/components/map/arogya-map'), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-lg" />,
});

export default function MapWrapper({ camps, loading }: { camps: Camp[]; loading: boolean }) {
  return <ArogyaMap camps={camps} loading={loading} />;
}
