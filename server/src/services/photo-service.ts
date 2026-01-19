import { prisma } from "@/lib/prisma";
import { Prisma } from "../../generated/prisma/browser";
import { AppError } from "@/utils/app-error";
import { CreatePhotoSchema, FindAllPhotosSchema } from "@/schemas/photo-schema";
import { diskStorage } from "@/providers/disk-storage";

class PhotoService {
  async create({ title, imageURL, albumsIds }: CreatePhotoSchema) {
    const existingPhoto = await this.findByTitle({
      title
    });

    if (existingPhoto?.title.toLowerCase() === title.toLowerCase()) {
      throw new AppError("Já existe uma foto cadastrada com esse nome!");
    }

    if (albumsIds && albumsIds.length > 0) {
      const albums = await prisma.album.findMany({
        where: {
          id: {
            in: albumsIds
          }
        }
      });

      if (albumsIds.length !== albums.length) {
        throw new AppError("Um ou mais álbuns informados não existem!");
      }
    }

    const photo = await prisma.photo.create({
      data: {
        title,
        imageURL,
        albums: albumsIds ? {
          createMany: {
            data: albumsIds.map((albumId) => ({ albumId }))
          }
        } : undefined
      },
      select: {
        id: true,
        title: true,
        imageURL: true,
        createdAt: true,
        albums: {
          select: {
            album: {
              select: {
                id: true,
                title: true,
              }
            }
          }
        }
      }
    });

    const formatedPhoto = {
      ...photo,
      albums: photo.albums.map((albumItem) => albumItem.album)
    }

    return formatedPhoto;
  }

  async findAll({ query, albumId }: FindAllPhotosSchema) {
    if (albumId) {
      const existingAlbum = await prisma.album.findUnique({
        where: { id: albumId }
      });

      if (!existingAlbum) {
        throw new AppError("O álbum informado não existe!");
      }
    }

    const photos = await prisma.photo.findMany({
      where: {
        title: {
          contains: query,
          mode: "insensitive"
        },
        albums: !albumId ? undefined : {
          some: {
            albumId: {
              equals: albumId
            }
          }
        },
      },
      select: {
        id: true,
        title: true,
        imageURL: true,
        createdAt: true,
        albums: {
          select: {
            album: {
              select: {
                id: true,
                title: true,
              }
            }
          }
        }
      }
    });

    const formatedPhotos = photos.map((photo) => ({
      ...photo,
      albums: photo.albums.map((albumItem) => albumItem.album)
    }));

    return formatedPhotos;
  }

  async findByIdWithNeighbors({ id }: Pick<Prisma.PhotoModel, "id">) {
    const photo = await prisma.photo.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        imageURL: true,
        createdAt: true,
        albums: {
          select: {
            album: {
              select: {
                id: true,
                title: true,
              }
            }
          }
        }
      }
    });

    const previousPhoto = await prisma.photo.findFirst({
      where: {
        createdAt: {
          lt: photo?.createdAt
        },
      },
      orderBy: {
        createdAt: "desc"
      },
      select: {
        id: true
      },
    });

    const nextPhoto = await prisma.photo.findFirst({
      where: {
        createdAt: {
          gt: photo?.createdAt
        },
      },
      orderBy: {
        createdAt: "asc"
      },
      select: {
        id: true
      },
    });

    if (!photo) {
      throw new AppError("Foto não encontrada!");
    }

    const photoFormated = {
      ...photo,
      albums: photo.albums.map((albumItem) => albumItem.album),
      previousPhotoId: previousPhoto?.id || null,
      nextPhotoId: nextPhoto?.id || null,
    }

    return photoFormated;
  }

  async findByTitle({ title }: Pick<Prisma.PhotoModel, "title">) {
    const photo = await prisma.photo.findFirst({
      where: { title }
    });

    return photo;
  }

  async deleteById({ id }: Pick<Prisma.PhotoModel, "id">) {
    const photo = await this.findById({ id });

    if (!photo) {
      throw new AppError("Foto não encontrada!");
    }
    
    await diskStorage.deleteFile(photo?.imageURL, "upload");

    await prisma.photo.delete({
      where: { id }
    });
  }

  async findById({ id }: Pick<Prisma.PhotoModel, "id">) {
    const photo = await prisma.photo.findUnique({
      where: { id }
    });

    return photo;
  }
}

export const photoService = new PhotoService();