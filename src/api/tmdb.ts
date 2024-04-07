import configuration from "../configuration";

async function get<TBody>(relativeUri: string): Promise<TBody> {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${configuration.token}`,
    },
  };

  const response = await fetch(
    `${configuration.apiUrl}/3${relativeUri}`,
    options
  );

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

interface PageResponse<TResult> {
  page: number;
  results: TResult[];
}

interface Configuration {
  images: { base_url: string };
}

export const client = {
  async getConfiguration() {
    return get<Configuration>("/configuration");
  },

  async getNowPlaying(): Promise<MovieDetails[]> {
    const response = await get<PageResponse<MovieDetails>>(
      "/movie/now_playing?language=en-US&page=1"
    );

    return response.results;
  },
};
