export default interface Store {
  id: number;
  name: string;
  slug: string;
  domain: string;
  games_count: number;
  image_background: string;
}

export interface GameStore {
  id: number;
  store: Store;
}
