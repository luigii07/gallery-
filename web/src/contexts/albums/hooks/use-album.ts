import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AlbumNewFormSchema } from "../schemas";
import { api } from "../../../helpers/api";
import type { Album } from "../models/album";
import { usePhotos } from "../../photos/hooks/use-photos";

export function useAlbum() {
  const queryClient = useQueryClient();
  const { filters } = usePhotos();

  const { mutateAsync: createAlbum, isPending: isCreatingAlbum } = useMutation({
    mutationFn: async (payload: AlbumNewFormSchema) => {
      try {
        const { data: album } = await api.post<Album>("/albums", {
          title: payload.title
        });

        if (payload.photoIds && payload.photoIds.length > 0) {
          await api.post(`/albums/${album.id}/photos`, {
            photoIds: payload.photoIds,
          });
        }

        return album;
      } catch (error) {
        console.log(error);
        throw error;
      }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["photos", filters.query, filters.albumId] });

      queryClient.setQueryData<Album[]>(
        ["albums"],
        (oldData) => {
          return oldData ? [...oldData, data] : [data];
        }
      );
    },
  });

  return {
    createAlbum,
    isCreatingAlbum,
  }
}