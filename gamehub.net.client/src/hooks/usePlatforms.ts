import { useQuery } from "@tanstack/react-query";
import platforms from "../data/platforms.ts";
import ApiClient from "../services/api-client.ts";
import type { Platform } from "../entities/Platform.ts";

const apiInstance = new ApiClient<Platform>("/platforms/lists/parents");

// const usePlatforms = () => useData<Platform>("/platforms/lists/parents");
const usePlatforms = () =>
  useQuery({
    queryKey: ["platforms"],
    queryFn: apiInstance.getAll,
    staleTime: 24 * 60 * 60 * 1000, // 24 Hours
    initialData: platforms,
  });

export default usePlatforms;
