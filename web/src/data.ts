import type { Album } from "./contexts/albums/models/album";
import type { Photo, PhotoWithNavigation } from "./contexts/photos/models/photo";

const albumsData: Album[] = [
  { id: "101", title: "Natureza" },
  { id: "102", title: "Viagem" },
  { id: "103", title: "Gastronomia" },
  { id: "104", title: "Fotografia" },
  { id: "105", title: "Pets" },
];

const photosData: Photo[] = [
  {
    id: "001",
    title: "Portrait Tower",
    imageURL: "portrait-tower.png",
    albums: [
      albumsData[0],
      albumsData[1],
      albumsData[2],
      albumsData[3],
    ],
  },
  {
    id: "002",
    title: "Square Sky",
    imageURL: "square-sky.png",
    albums: [],
  },
  {
    id: "003",
    title: "Wide Tree",
    imageURL: "wide-tree.png",
    albums: [
      albumsData[0],
      albumsData[3],
      albumsData[2],
    ],
  },
  {
    id: "004",
    title: "Portrait Tree",
    imageURL: "portrait-tree.png",
    albums: [],
  },
  {
    id: "005",
    title: "Wide Car",
    imageURL: "wide-car.png",
    albums: [],
  },
];

export function useAlbums(): { isLoadingAlbums: boolean, albums: Album[] } {
  return {
    isLoadingAlbums: false,
    albums: albumsData,
  }
}

export function usePhotos(): { isLoadingPhotos: boolean, photos: Photo[] } {
  return {
    isLoadingPhotos: false,
    photos: photosData,
  }
}

export function usePhoto(id: string): { isLoadingPhoto: boolean, photo: PhotoWithNavigation } {
  const [photo] = photosData.filter((photo) => photo.id === id);

  const photoWithNavigation = {
    ...photo,
    previousPhotoId: undefined,
    nextPhotoId: undefined,
  }

  return {
    isLoadingPhoto: false,
    photo: photoWithNavigation,
  }
}