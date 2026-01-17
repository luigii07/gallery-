import z, { uuid } from "zod";

export const createAlbumSchema = z.object({
  title: z
    .string()
    .min(1, { message: "O título do álbum é obrigatório" })
});

export const albumIdSchema = z.object({
  albumId: z
    .uuid(),
});

export const managePhotoToAlbumSchema = z.object({
  photoIds: z
    .array(uuid()),
});

export type AddPhotoToAlbumSchema = z.infer<typeof managePhotoToAlbumSchema> & z.infer<typeof albumIdSchema>;