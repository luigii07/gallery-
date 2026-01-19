import { diskStorage } from "@/providers/disk-storage";
import { createPhotoSchema, findAllPhotosSchema, PhotoIdSchema } from "@/schemas/photo-schema";
import { photoService } from "@/services/photo-service";
import { Request, Response } from "express";

class PhotoController {
  async create(req: Request, res: Response) {
    const { title, imageURL, albumsIds } = createPhotoSchema.parse(req.body);

    const photo = await photoService.create({
      title,
      imageURL,
      albumsIds
    });

    return res.status(201).json(photo);
  }

  async index(req: Request, res: Response) {
    const { query, albumId } = findAllPhotosSchema.parse(req.query);

    const photos = await photoService.findAll({
      query: query,
      albumId: albumId,
    });

    return res.status(200).json(photos);
  }

  async show(req: Request, res: Response) {
    const { id } = PhotoIdSchema.parse(req.params);

    const photo = await photoService.findByIdWithNeighbors({
      id
    });

    return res.status(200).json(photo);
  }

  async delete(req: Request, res: Response) {
    const { id } = PhotoIdSchema.parse(req.params);

    await photoService.deleteById({
      id
    });

    return res.status(200).json({ message: "Foto removida com sucesso!" });
  }
}

export const photoController = new PhotoController();