import Divider from "../../../components/divider";
import InputCheckbox from "../../../components/input-checkbox";
import Skeleton from "../../../components/skeleton";
import Text from "../../../components/text";
import type { Photo } from "../../photos/models/photo";
import type { Album } from "../models/album";

interface AlbumsListSelectableProps {
  photo: Photo;
  albums: Album[];
  loading?: boolean;
}

export default function AlbumsListSelectable({ photo, albums, loading }: AlbumsListSelectableProps) {
  function isChecked(albumId: string) {
    return photo?.albums?.some((album) => album?.id === albumId);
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

            <InputCheckbox defaultChecked={isChecked(album?.id)} />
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