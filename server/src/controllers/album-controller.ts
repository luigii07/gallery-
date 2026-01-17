import { albumIdSchema, createAlbumSchema, managePhotoToAlbumSchema } from "@/schemas/album-schema";
import { albumService } from "@/services/album-service";
import { Request, Response } from "express";

class AlbumController {
  async create(req: Request, res: Response) {
    const { title } = createAlbumSchema.parse(req.body);

    const album = await albumService.create({
      title
    });

    return res.status(201).json(album);
  }

  async index(req: Request, res: Response) {
    const albums = await albumService.findAll();
    
    return res.status(200).json(albums);
  }

  async show(req: Request, res: Response) {
    const { albumId } = albumIdSchema.parse(req.params);

    const album = await albumService.findByIdWithPhotos({
      id: albumId, 
    });

    return res.status(200).json(album);
  }

  async delete(req: Request, res: Response) {
    const { albumId } = albumIdSchema.parse(req.params);

    await albumService.delete({
      id: albumId
    });

    return res.status(200).json({ message: "Álbum excluído com sucesso!" });
  }

  async addPhotoOnAlbum(req: Request, res: Response) {
    const { albumId } = albumIdSchema.parse(req.params);
    const { photoIds } = managePhotoToAlbumSchema.parse(req.body);

    await albumService.addPhotoToAlbum({
      albumId,
      photoIds
    });

    return res.status(201).json({ message: "Álbum atualizado com sucesso!" });
  }

  async removePhotoOnAlbum(req: Request, res: Response) {
    const { albumId } = albumIdSchema.parse(req.params);
    const { photoIds } = managePhotoToAlbumSchema.parse(req.body);

    await albumService.removePhotoToAlbum({
      albumId,
      photoIds
    });

    return res.status(200).json({ message: "Álbum atualizado com sucesso!" });
  }
}

export const albumController = new AlbumController();