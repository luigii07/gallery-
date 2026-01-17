import Button from "../../../components/button";
import Skeleton from "../../../components/skeleton";
import Text from "../../../components/text";
import { useAlbums } from "../../../data";

export default function AlbumsFilter() {
  const { albums, isLoadingAlbums } = useAlbums();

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
              variant="ghost"
            >
              Todos
            </Button>
            
            {albums.map((album) => (
              <Button
                key={album.id}
                size="sm"
                variant="ghost"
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