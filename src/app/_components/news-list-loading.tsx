import { Skeleton } from '@/components/ui/skeleton';

export function NewsListLoading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
      {Array.from({ length: 15 }).map((_, index) => (
        <Skeleton
          key={index}
          className="h-[459.25px]"
        />
      ))}
    </div>
  );
}
