import z, { uuid } from "zod";

export const photoNewFormSchema = z.object({
  title: z
    .string()
    .min(1, { message: "O título é obrigatório!" }),
  file: z
    .instanceof(FileList)
    .refine((file) => file.length > 0, { message: "O arquivo de imagem é obrigatório!" }),
  albumsIds: z
    .array(uuid()).optional(),
});

export type PhotoNewFormSchema = z.infer<typeof photoNewFormSchema>;