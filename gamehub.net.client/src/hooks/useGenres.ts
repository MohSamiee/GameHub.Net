import { useQuery } from "@tanstack/react-query";
import genres from "../data/genres.ts";
import ApiClient from "../services/api-client.ts";
export interface Genre {
  id: number;
  name: string;
  image_background: string;
}
const apiInstance = new ApiClient<Genre>("/genres");
//const useGenres = () => useData<Genre>("/genres");
const useGenres = () =>
  useQuery({
    queryKey: ["genres"],
    queryFn: apiInstance.getAll,
    staleTime: 24 * 60 * 60 * 1000, // 24 Hours
    initialData: { count: genres.length, results: genres, next: null },
  });

export default useGenres;
