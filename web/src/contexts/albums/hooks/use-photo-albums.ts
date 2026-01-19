import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../helpers/api";
import { usePhotos } from "../../photos/hooks/use-photos";

export function usePhotoAlbums(id: string) {
  const queryClient = useQueryClient();
  const { filters } = usePhotos();

  const { mutateAsync: addPhotosOnAlbum } = useMutation({
    mutationFn: async ({ albumId, photoIds }: { albumId: string, photoIds: string[] }) => {
      await api.post(`/albums/${albumId}/photos`, {
        photoIds
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["photos", filters.query, filters.albumId] });
      queryClient.invalidateQueries({ queryKey: ["photo", id] });
      queryClient.invalidateQueries({ queryKey: ["albums"] });
    },
  });

  const { mutateAsync: removePhotosOnAlbum } = useMutation({
    mutationFn: async ({ albumId, photoIds }: { albumId: string, photoIds: string[] }) => {
      await api.put(`/albums/${albumId}/photos`, {
        photoIds
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["photos", filters.query, filters.albumId] });
      queryClient.invalidateQueries({ queryKey: ["photo", id] });
      queryClient.invalidateQueries({ queryKey: ["albums"] });
    },
  });

  return {
    addPhotosOnAlbum,
    removePhotosOnAlbum,
  }
}