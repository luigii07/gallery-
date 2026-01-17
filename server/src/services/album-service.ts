import { prisma } from "@/lib/prisma";
import { Prisma } from "../../generated/prisma/browser";
import { AppError } from "@/utils/app-error";
import { AddPhotoToAlbumSchema } from "@/schemas/album-schema";

class AlbumService {
  async create({ title }: Prisma.AlbumCreateInput) {
    const existingAlbum = await this.findByTitle({ title });

    if (existingAlbum?.title.toLowerCase() === title.toLowerCase()) {
      throw new AppError("Já existe um álbum cadastrado com esse título!");
    }

    const album = await prisma.album.create({
      data: { title }
    });

    return album;
  }

  async findByTitle({ title }: Pick<Prisma.AlbumModel, "title">) {
    const album = prisma.album.findFirst({
      where: {
        title: {
          equals: title,
          mode: "insensitive"
        }
      }
    });

    return album;
  }

  async findByIdWithPhotos({ id }: Pick<Prisma.AlbumModel, "id">) {
    const album = await prisma.album.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        createdAt: true,
        photosOnAlbum: {
          select: {
            photo: {
              select: {
                id: true,
                title: true,
                imageURL: true,
                createdAt: true,
              },
            },
          },
        },
      },
    });

    if (!album) {
      throw new AppError("Foto não encontrada!");
    }

    const { photosOnAlbum, ...albumFormated } = {
      ...album,
      photos: album.photosOnAlbum.map((photoItem) => photoItem.photo)
    }

    return albumFormated;
  }

  async findById({ id }: Pick<Prisma.AlbumModel, "id">) {
    const album = prisma.album.findUnique({
      where: { id }
    });

    return album;
  }

  async delete({ id }: Pick<Prisma.AlbumModel, "id">) {
    const album = await this.findById({ id });
    
    if (!album) {
      throw new AppError("Álbum não encontrado!");
    }

    await prisma.album.delete({
      where: { id }
    });
  }

  async findAll() {
    const albums = await prisma.album.findMany();

    return albums;
  }

  async addPhotoToAlbum({ albumId, photoIds }: AddPhotoToAlbumSchema) {
    const existingAlbum = await prisma.album.findUnique({
      where: { id: albumId }
    });

    if (!existingAlbum) {
      throw new AppError("Álbum não encontrado!");
    }

    const photos = await prisma.photo.findMany({
      where: {
        id: {
          in: photoIds
        }
      }
    });

    if (photos.length !== photoIds.length) {
      throw new AppError("Uma ou mais fotos não existem!");
    }

    await prisma.photosOnAlbums.createMany({
      data: photoIds.map((photoId) => ({
        photoId,
        albumId,
      })),
      skipDuplicates: true,
    });
  }

  async removePhotoToAlbum({ albumId, photoIds }: AddPhotoToAlbumSchema) {
    const existingAlbum = await prisma.album.findUnique({
      where: { id: albumId }
    });

    if (!existingAlbum) {
      throw new AppError("Álbum não encontrado!");
    }

    const photos = await prisma.photo.findMany({
      where: {
        id: {
          in: photoIds
        }
      }
    });

    if (photos.length !== photoIds.length) {
      throw new AppError("Uma ou mais fotos não existem!");
    }

    await prisma.photosOnAlbums.deleteMany({
      where: {
        albumId,
        photoId: {
          in: photoIds
        }
      }
    });
  }
}

export const albumService = new AlbumService();