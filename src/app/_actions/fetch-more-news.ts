'use server';

import { NewsService } from '@/common/services/news';
import { News } from '@/types/news';
import { FetchNewsOptions } from '@/types/news-service';

export async function fetchMoreNews(options?: FetchNewsOptions) {
  const fetchNewsResponse = await NewsService.fetchNews(options);

  return fetchNewsResponse;
}
