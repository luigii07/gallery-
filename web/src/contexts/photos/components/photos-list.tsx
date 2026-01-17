import Skeleton from "../../../components/skeleton";
import Text from "../../../components/text";
import type { Photo } from "../models/photo";
import PhotoWidget from "./photo-widget";

interface PhotosListProps {
  photos: Photo[];
  loading?: boolean;
}

export default function PhotosList({ photos, loading }: PhotosListProps) {
  return (
    <div className="space-y-6">
      <Text
        as="div"
        variant="label-medium"
        className="text-accent-span flex justify-end items-center"
      >
        Total: {!loading ? photos.length : <Skeleton className="size-4.5 ml-1" size="sm" />}
      </Text>

      {(!loading && photos && photos.length > 0) && (
        <div className="grid grid-cols-5 gap-9">
          {photos.map((photo) => (
            <PhotoWidget
              key={photo.id}
              photo={photo}
              loading={loading}
            />
          ))}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-5 gap-9">
          {photos.map((photo) => (
            <PhotoWidget
              key={photo.id}
              photo={{} as Photo}
              loading={loading}
            />
          ))}
        </div>
      )}

      {!loading && photos.length === 0 && (
        <div className="flex justify-center items-center h-full mt-10">
          <Text variant="heading-small">Nenhuma foto encontrada</Text>
        </div>
      )}
    </div>
  );
}