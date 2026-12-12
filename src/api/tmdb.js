/**
 * Utility for constructing and calling the TMDB proxy.
 * Routes all TMDB requests through /api/tmdb?path=...
 * completely isolating the TMDB API key on the backend.
 */

export const TMDB_ENDPOINT = "/api/tmdb";
export const NETLIFY_TMDB_ENDPOINT = TMDB_ENDPOINT; // Backward-compatible alias

/**
 * Builds the URL pointing to the server-side TMDB proxy.
 * 
 * Example inputs:
 *   getTmdbUrl("/movie/popular")
 *   -> "/api/tmdb?path=/movie/popular"
 *
 *   getTmdbUrl("/discover/movie?with_genres=28&page=1")
 *   -> "/api/tmdb?with_genres=28&page=1&path=/discover/movie"
 */
export function getTmdbUrl(pathOrEndpoint, params = {}) {
  if (!pathOrEndpoint) return "";

  // If already prefixed with /api/tmdb, return as is
  if (pathOrEndpoint.startsWith(TMDB_ENDPOINT)) {
    return pathOrEndpoint;
  }

  // Strip any old function prefixes
  let cleanPath = pathOrEndpoint
    .replace(/^\/\.netlify\/functions\/tmdb/, "")
    .replace(/^\/api\/tmdb/, "");

  // Split pathname and any inline query params
  const [pathname, queryString] = cleanPath.split("?");
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;

  const searchParams = new URLSearchParams(queryString || "");
  searchParams.set("path", normalizedPath);

  // Append any extra params passed in params object
  if (params && typeof params === "object") {
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== "") {
        searchParams.set(key, val);
      }
    });
  }

  return `${TMDB_ENDPOINT}?${searchParams.toString()}`;
}

export default getTmdbUrl;
