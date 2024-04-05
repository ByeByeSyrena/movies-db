export async function getNowPlaying() {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNzdjYzg3Y2Y4ZWI3NTE3NGRlZWY3NjM2NTI5NWUyNyIsInN1YiI6IjY1MWJkN2FjNzQ1MDdkMDEzOTVhZmNjOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.9zMsKGw8uNaZXX_LaOYCMmnbhNSf2pFYf0FsNN1NYuE",
    },
  };

  const response = await fetch(
    "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
    options
  );

  const json = response.json();

  return json;
}
