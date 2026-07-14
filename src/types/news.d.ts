export interface NewsEndpointResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: News[];
}

export interface News {
  id: number;
  title: string;
  authors: NewsAuthor[];
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
  featured: boolean;
}

export interface NewsAuthor {
  name: string;
  socials: NewsAuthorSocials | null;
}

export interface NewsAuthorSocials {
  x: string;
  youtube: string;
  instagram: string;
  linkedin: string;
  mastodon: string;
  bluesky: string;
}
