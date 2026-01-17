import z from "zod";
import uploadConfig from "@/config/upload";

export const uploadSchema = z.object({
  filename: z
    .string()
    .min(1, { message: "O arquivo é obrigatótio" }),
  mimetype: z
    .string()
    .refine((type) => uploadConfig.ACCEPTED_IMAGE_TYPES.includes(type),
      { message: `Formato de imagem inválido. Formatos válidos: ${uploadConfig.ACCEPTED_IMAGE_TYPES.join(", ")}` }
    ),
  size: z
    .coerce
    .number()
    .positive()
    .refine((size) => size <= uploadConfig.MAX_FILE_SIZE,
      { message: `O tamanho máximo do arquivo é ${uploadConfig.MAX_SIZE}MB` }
    ),
}).loose();