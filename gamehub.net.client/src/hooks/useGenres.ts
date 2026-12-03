import { useQuery } from "@tanstack/react-query";
import genres from "../data/genres.ts";
import type { FetchResponse } from "../services/api-client.ts";
import apiClient from "../services/api-client.ts";
export interface Genre {
  id: number;
  name: string;
  image_background: string;
}

//const useGenres = () => useData<Genre>("/genres");
const useGenres = () =>
  useQuery({
    queryKey: ["genres"],
    queryFn: () =>
      apiClient.get<FetchResponse<Genre>>("/genres").then(
        (res) => res.data,
        // console.log(res.data);
      ),
    staleTime: 24 * 60 * 60 * 1000, // 24 Hours
    initialData: { count: genres.length, results: genres },
  });

export default useGenres;
