import { diskStorage } from "@/providers/disk-storage";
import { uploadSchema } from "@/schemas/upload-schema";
import { Request, Response } from "express";
import { ZodError } from "zod";

class UploadController {
  async create(req: Request, res: Response) {
    try {
      const file = uploadSchema.parse(req.file);

      const filename = await diskStorage.saveFile(file.filename);

      return res.status(201).json({ filename });
    } catch (error) {
      if (error instanceof ZodError) {
        if (req.file) {
          await diskStorage.deleteFile(req.file?.filename, "tmp");
        }
      }

      throw error;
    }
  }
}

export const uploadController = new UploadController();