import type { FetchNewsOptions } from '@/types/news-service';

import { NewsEndpointResponse } from '@/types/news';
import { API } from '../API/fetcher';

export abstract class NewsService {
  static async fetchNews(options?: FetchNewsOptions) {
    const searchParams = new URLSearchParams();

    searchParams.append('limit', String(options?.limit ?? 15));
    if (options?.offset) searchParams.append('offset', String(options.offset));

    const promise = API.fetch<NewsEndpointResponse>({
      endpoint: `/v4/articles?${searchParams.toString()}`,
      method: 'GET',
    });

    return promise;
  }
}
