import Button from "../../../components/button";
import Skeleton from "../../../components/skeleton";
import Text from "../../../components/text";
import { usePhotos } from "../../photos/hooks/use-photos";
import { useAlbums } from "../hooks/use-albums";

export default function AlbumsFilter() {
  const { albums, isLoadingAlbums } = useAlbums();
  const { filters } = usePhotos();

  return (
    <div className="flex items-center gap-3">
      <Text variant="heading-small">
        Álbuns
      </Text>

      <div className="flex items-center gap-3">
        {(!isLoadingAlbums && albums) ? (
          <>
            <Button
              size="sm"
              variant={filters.albumId === null ? "primary" : "ghost"}
              onClick={() => filters.setAlbumId(null)}
            >
              Todos
            </Button>

            {albums.map((album) => (
              <Button
                key={album.id}
                size="sm"
                variant={filters.albumId === album.id ? "primary" : "ghost"}
                onClick={() => filters.setAlbumId(album.id)}
              >
                {album.title}
              </Button>
            ))}
          </>
        ) : (
          Array.from({ length: 5 }).map((_, index) => (
            <Skeleton
              key={`loading-albums-${index}`}
              className="w-23 h-7"
              size="sm"
            />
          ))
        )}
      </div>
    </div>
  );
}