import { useQuery } from "@tanstack/react-query";
import { fetcher } from "../../../helpers/api";
import type { Album } from "../models/album";

export function useAlbums() {
  const { data: albums, isLoading: isLoadingAlbums } = useQuery<Album[]>({
    queryKey: ["albums"],
    queryFn: () => fetcher("/albums")
  });

  return {
    albums: albums || [],
    isLoadingAlbums,
  }
}