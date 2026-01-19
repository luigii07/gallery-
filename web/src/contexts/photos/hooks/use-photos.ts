import { useQuery } from "@tanstack/react-query";
import type { Photo } from "../models/photo";
import { fetcher } from "../../../helpers/api";
import { createSerializer, parseAsString, useQueryState } from "nuqs";

const toSearchParams = createSerializer({
  albumId: parseAsString,
  query: parseAsString,
});

export function usePhotos() {
  const [albumId, setAlbumId] = useQueryState("albumId");
  const [query, setQuery] = useQueryState("query");

  const { data: photos, isLoading: isLoadingPhotos } = useQuery<Photo[]>({
    queryKey: ["photos", albumId, query],
    queryFn: () => fetcher(`/photos/${toSearchParams({ albumId, query })}`),
  });

  return {
    photos: photos || [],
    isLoadingPhotos,
    filters: {
      albumId,
      setAlbumId,
      query,
      setQuery,
    }
  }
}