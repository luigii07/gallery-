import { toast } from "sonner";
import Divider from "../../../components/divider";
import InputCheckbox from "../../../components/input-checkbox";
import Skeleton from "../../../components/skeleton";
import Text from "../../../components/text";
import type { Photo } from "../../photos/models/photo";
import { usePhotoAlbums } from "../hooks/use-photo-albums";
import type { Album } from "../models/album";

interface AlbumsListSelectableProps {
  photo: Photo;
  albums: Album[];
  loading?: boolean;
}

export default function AlbumsListSelectable({ photo, albums, loading }: AlbumsListSelectableProps) {
  const { addPhotosOnAlbum, removePhotosOnAlbum } = usePhotoAlbums(photo?.id);

  function isChecked(albumId: string) {
    return photo?.albums?.some((album) => album?.id === albumId);
  }

  function handlePhotoOnAlbums(albumId: string, albumTitle: string) {
    if (!isChecked(albumId)) {
      toast.promise(
        addPhotosOnAlbum({ albumId, photoIds: [photo.id] }),
        {
          loading: "Atualizando álbum...",
          success: `Foto adicionada ao álbum ${albumTitle}`,
          error: "Erro ao adicionar ao álbum!",
        }
      );
    } else {
      toast.promise(
        removePhotosOnAlbum({ albumId, photoIds: [photo.id] }),
        {
          loading: "Atualizando álbum...",
          success: `Foto removida do álbum ${albumTitle}`,
          error: "Erro ao remover do álbum!",
        }
      );
    }
  }

  return (
    <ul className="flex flex-col gap-4">
      {(!loading && albums && albums.length > 0) && albums.map((album, index) => (
        <li
          key={album.id}
        >
          <label
            className="flex justify-between items-center gap-1"
          >
            <Text variant="paragraph-large">
              {album?.title}
            </Text>

            <InputCheckbox
              defaultChecked={isChecked(album?.id)}
              onChange={() => handlePhotoOnAlbums(album?.id, album.title)}
            />
          </label>

          {index !== albums.length - 1 && <Divider className="mt-4" />}
        </li>
      ))}

      {loading && Array.from({ length: 5 }).map((_, index) => (
        <li key={`albums-list-${index}`}>
          <Skeleton className="h-10" />
        </li>
      ))}
    </ul>
  );
}