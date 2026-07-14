import { NewsList } from './_components/news-list';
import { Suspense } from 'react';
import { NewsListLoading } from './_components/news-list-loading';
import { NewsService } from '@/common/services/news';

export default function Home() {
  const newsPromise = NewsService.fetchNews();

  return (
    <Suspense fallback={<NewsListLoading />}>
      <NewsList newsPromise={newsPromise} />
    </Suspense>
  );
}
