import type Genre from "./Genre";
import type Platform from "./Platform";
import type Publisher from "./publiser";
import type { GameStore } from "./Store";

export default interface Game {
  id: number;
  name: string;
  background_image: string;
  parent_platforms: { platform: Platform }[];
  metacritic: number;
  rating_top: number;
  slug: string;
  description_raw: string;
  genres: Genre[];
  publishers: Publisher[];
  ratings: {
    id: number;
    title: string;
    count: number;
  }[];
  totalRatingCount?: number;
  stores: GameStore[];
}
