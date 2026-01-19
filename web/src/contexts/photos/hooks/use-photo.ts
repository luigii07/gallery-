import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, fetcher } from "../../../helpers/api";
import type { Photo, PhotoWithNavigation, Upload } from "../models/photo";
import type { PhotoNewFormSchema } from "../schemas";
import { usePhotos } from "./use-photos";
import { useNavigate } from "react-router";

export function usePhoto(id?: string) {
  const queryClient = useQueryClient();
  const { filters } = usePhotos();
  const navigate = useNavigate();

  const { data: photo, isLoading: isLoadingPhoto } = useQuery<PhotoWithNavigation>({
    queryKey: ["photo", id],
    queryFn: () => fetcher(`/photos/${id}`),
    enabled: !!id
  });

  const { mutateAsync: createPhoto, isPending: isCreatingPhoto } = useMutation({
    mutationFn: async (payload: PhotoNewFormSchema) => {
      try {
        const { data: file } = await api.post<Upload>("/uploads",
          {
            file: payload.file[0],
          },
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          },
        );

        const { data: photo } = await api.post<Photo>("/photos", {
          title: payload.title,
          imageURL: file.filename,
          albumsIds: payload.albumsIds,
        });

        return photo;
      } catch (error) {
        console.log(error);
        throw error;
      }
    },
    onSuccess: (data: Photo) => {
      queryClient.setQueryData<Photo[]>(
        ["photos", filters.albumId, filters.query],
        (oldData) => {
          return oldData ? [...oldData, data] : [data];
        }
      );
    },
  });

  const { mutateAsync: deletePhoto, isPending: isDeletingPhoto } = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/photos/${id}`);
    },
    onSuccess: () => {
      navigate("/");
      queryClient.invalidateQueries({ queryKey: ["photos" ]});
    },
  });
  
  return {
    photo,
    isLoadingPhoto,
    createPhoto,
    isCreatingPhoto,
    deletePhoto,
    isDeletingPhoto,
  }
}