import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type Game from "../entities/Game";

const apiInstance = new ApiClient<Game>("/games");

const useGame = (slug: string) =>
  useQuery({
    queryKey: ["games", slug],
    queryFn: () => apiInstance.get(slug),
    select: (game) => ({
      ...game,
      totalRatingCount: game.ratings.reduce(
        (total, rating) => total + rating.count,
        0,
      ),
    }),
  });
export default useGame;
