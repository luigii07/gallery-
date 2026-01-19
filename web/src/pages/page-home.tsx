import AlbumsFilter from "../contexts/albums/components/albums-filter";
import PhotosList from "../contexts/photos/components/photos-list";
import { usePhotos } from "../contexts/photos/hooks/use-photos";

export default function PageHome() {
  const { photos, isLoadingPhotos } = usePhotos();
  
  return (
    <div className="space-y-9">
      <AlbumsFilter />

      <PhotosList
        photos={photos}
        loading={isLoadingPhotos}
      />
    </div>
  );
}