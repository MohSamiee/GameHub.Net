import { useQuery } from "@tanstack/react-query";
import APIClient from "../services/api-client";
import type { Trailer } from "../entities/trailer";

const useTrailers = (gameId: number) => {
  const apiClient = new APIClient<Trailer>(`/games/${gameId}/movies`);
  return useQuery({
    queryKey: ["tailers", gameId],
    queryFn: apiClient.getAll,
  });
};
export default useTrailers;
