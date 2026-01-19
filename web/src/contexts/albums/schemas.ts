import z, { uuid } from "zod";

export const albumNewFormSchema = z.object({
  title: z
    .string()
    .min(1, { message: "O título é obrigatório" }),
  photoIds: z
    .array(uuid()).optional(),
});

export type AlbumNewFormSchema = z.infer<typeof albumNewFormSchema>;