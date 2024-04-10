import configuration from "../configuration";

async function get<TBody>(relativeUri: string): Promise<TBody> {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${configuration.token}`,
    },
  };

  const response = await fetch(`${configuration.apiUrl}/3${relativeUri}`, options);

  const json: TBody = await response.json();

  return json;
}

export interface MovieDetails {
  id: number;
  title: string;
  popularity: number;
  overview: string;
  backdrop_path?: string;
}

export interface MoviesFilters {
  keywords?: number[];
}

export interface KeywordItem {
  id: number;
  name: string;
}

interface PageResponse<TResult> {
  page: number;
  results: TResult[];
  total_pages: number;
}

interface PageDetails<TResult> {
  page: number;
  results: TResult[];
  totalPages: number;
}

interface Configuration {
  images: { base_url: string };
}

export const client = {
  async getConfiguration() {
    return get<Configuration>("/configuration");
  },

  async getNowPlaying(page: number = 1): Promise<PageDetails<MovieDetails>> {
    const response = await get<PageResponse<MovieDetails>>(
      `/movie/now_playing?language=en-US&page=${page}`
    );

    return { results: response.results, page: response.page, totalPages: response.total_pages };
  },

  async getMovies(page: number, filters: MoviesFilters) {
    const params = new URLSearchParams({
      page: page.toString(),
    });

    if (filters.keywords?.length) {
      params.append("with_keywords", filters.keywords.join("|"));
    }
    const query = params.toString();
    const response = await get<PageResponse<MovieDetails>>(`/discover/movie?${query}`);
    return { results: response.results, page: response.page, totalPages: response.total_pages };
  },

  async getKeywords(query: string): Promise<KeywordItem[]> {
    const response = await get<PageResponse<KeywordItem>>(`/search/keyword?query=${query}`);
    return response.results;
  },
};
