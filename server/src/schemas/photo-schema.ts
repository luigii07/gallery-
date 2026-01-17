import z from "zod";

export const createPhotoSchema = z.object({
  title: z
    .string()
    .min(1, { message: "O título do álbum é obrigatório" }),
  imageURL: z
    .string()
    .min(5, { message: "A URL da imagem é obrigatória" }),
  albumsIds: z
    .array(z.uuid({ message: "ID inválido" })).optional(),
});

export type CreatePhotoSchema = z.infer<typeof createPhotoSchema>;

export const findAllPhotosSchema = z.object({
  query: z
    .string()
    .optional(),
  albumId: z
    .uuid()
    .optional(),
});

export type FindAllPhotosSchema = z.infer<typeof findAllPhotosSchema>;

export const PhotoIdSchema = z.object({
  id: z
    .uuid({ message: "ID inválido" }),
});