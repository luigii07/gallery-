import { Link } from "react-router";
import Badge from "../../../components/badge";
import ImagePreview from "../../../components/image-preview";
import Text from "../../../components/text";
import type { Photo } from "../models/photo";
import { buttonTextVariants, buttonVariants } from "../../../components/button";
import Skeleton from "../../../components/skeleton";

interface PhotoWidgetProps {
  photo: Photo;
  loading?: boolean;
}

export default function PhotoWidget({ photo, loading }: PhotoWidgetProps) {
  return (
    <div className="flex flex-col gap-4">
      {!loading ? (
        <ImagePreview
          src={`${import.meta.env.VITE_IMAGES_URL}/${photo.imageURL}`}
          imageClassName="w-43.5 h-43.5 rounded-lg"
        />
      ) : (
        <Skeleton className="w-43.5 h-43.5" size="lg" />
      )}

      <div className="flex flex-col gap-2">
        {!loading ? (
          <Text variant="label-medium">
            {photo.title}
          </Text>
        ) : (
          <Skeleton className="w-full h-6" size="sm" />
        )}

        <div className="flex gap-1 min-h-5.5">
          {(!loading && photo) ? (
            <>
              {photo.albums.slice(0, 2).map((album) => (
                <Badge key={album.id} size="xs" className="truncate">
                  {album.title}
                </Badge>
              ))}

              {photo.albums.length > 2 && (
                <Badge size="xs">+{photo.albums.length - 2}</Badge>
              )}
            </>
          ) : (
            Array.from({ length: 2 }).map((_, index) => (
              <Skeleton
                key={`album-loading-${index}`}
                className="w-full h-full"
                size="sm"
              />
            ))
          )}
        </div>
      </div>

      {!loading ? (
        <Link
          className={buttonVariants({
            variant: "secondary",
            className: "px-2 py-2",
          })}
          to={`/photos/${photo.id}`}
        >
          <Text
            className={buttonTextVariants({ variant: "secondary", size: "sm" })}
          >
            Detalhes da imagem
          </Text>
        </Link>
      ) : (
        <Skeleton className="w-full h-10" />
      )}
    </div>
  );
}