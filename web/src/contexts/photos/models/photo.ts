import type { Album } from "../../albums/models/album";

export interface Photo {
  id: string;
  title: string;
  imageURL: string;
  albums: Album[];
}

export interface PhotoWithNavigation extends Photo {
  previousPhotoId: string | undefined;
  nextPhotoId: string | undefined;
}

export interface Upload {
  filename: string;
}