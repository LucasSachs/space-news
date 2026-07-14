'use client';

import { isApiError } from '@/common/helpers/API/is-api-error';
import { ApiError, ApiResponse } from '@/types/API';
import { News, NewsEndpointResponse } from '@/types/news';
import { startTransition, use, useActionState, useState } from 'react';
import { NewsListError } from './news-list-error';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { format } from 'date-fns';
import Link from 'next/link';
import { ButtonWithIcon } from '@/components/ui/button-with-icon';
import { ChevronRightIcon, ExternalLinkIcon } from 'lucide-react';
import { fetchMoreNews } from '../_actions/fetch-more-news';
import { NewsListLoading } from './news-list-loading';

interface NewsListProps {
  newsPromise: Promise<ApiResponse<NewsEndpointResponse> | ApiError>;
}

export function NewsList(props: NewsListProps) {
  const response = use(props.newsPromise);
  if (isApiError(response)) return <NewsListError />;

  const [moreNewsURL, setMoreNewsURL] = useState<string | null>(response.data.next);

  const [news, dispatchFindMoreNews, isLoadingMoreNews] = useActionState<News[]>(async (prev) => {
    const url = new URL(moreNewsURL!);

    const limit = Number(url.searchParams.get('limit'));
    const offset = Number(url.searchParams.get('offset'));

    const moreNewsResponse = await fetchMoreNews({
      limit,
      offset,
    });

    //  TODO: Show a toast error
    if (isApiError(moreNewsResponse)) return prev;

    setMoreNewsURL(moreNewsResponse.data.next);

    return [...prev, ...moreNewsResponse.data.results];
  }, response.data.results);

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {news.map((news) => (
          <Card
            key={news.id}
            className="pt-0"
          >
            <Image
              src={news.image_url}
              alt="Image"
              className="aspect-video w-full object-cover"
              height={1}
              width={1}
              loading="eager"
            />

            <CardHeader>
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span className="font-medium">{news.news_site}</span>
                <span>{format(new Date(news.published_at), 'MM/dd/yyyy')}</span>
              </div>

              <CardTitle className="line-clamp-2 min-h-12">{news.title}</CardTitle>
              <CardDescription className="line-clamp-4 min-h-20">{news.summary}</CardDescription>
            </CardHeader>

            <CardFooter className="flex flex-col items-start gap-2">
              <p className="text-xs text-muted-foreground">By {news.authors.map((author) => author.name).join(', ')}</p>

              <Link
                href={news.url}
                target="_blank"
                rel="noopener noreferrer"
                prefetch={false}
                className="w-full"
              >
                <ButtonWithIcon
                  className="w-full"
                  icon={ExternalLinkIcon}
                >
                  <p>See more</p>
                </ButtonWithIcon>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      {isLoadingMoreNews ? (
        <NewsListLoading />
      ) : (
        moreNewsURL && (
          <div className="mx-auto py-2">
            <ButtonWithIcon
              icon={ChevronRightIcon}
              onClick={() => startTransition(dispatchFindMoreNews)}
            >
              <p>Load more</p>
            </ButtonWithIcon>
          </div>
        )
      )}
    </div>
  );
}
