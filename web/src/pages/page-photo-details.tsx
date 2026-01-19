import { useParams } from "react-router";
import Container from "../components/container";
import Text from "../components/text";
import Skeleton from "../components/skeleton";
import PhotoNavigator from "../contexts/photos/components/photo-navigator";
import ImagePreview from "../components/image-preview";
import Button from "../components/button";
import AlbumsListSelectable from "../contexts/albums/components/album-list-selectable";
import type { Photo } from "../contexts/photos/models/photo";
import { useAlbums } from "../contexts/albums/hooks/use-albums";
import { usePhoto } from "../contexts/photos/hooks/use-photo";
import { toast } from "sonner";
import { Dialog, DialogBody, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from "../components/dialog";

export default function PagePhotoDetails() {
  const { id } = useParams();
  const { photo, isLoadingPhoto, deletePhoto, isDeletingPhoto } = usePhoto(id);
  const { albums, isLoadingAlbums } = useAlbums();

  if (!isLoadingPhoto && !photo) {
    return (
      <Text as="div" variant="heading-medium" className="text-center">
        Foto não encontrada
      </Text>
    );
  };

  function handleDeletePhoto() {
    if (id) {
      toast.promise(
        deletePhoto(id),
        {
          loading: "Excluíndo foto...",
          success: "Foto excluída com sucesso!",
          error: "Erro ao excluir foto!",
        }
      )
    }
  }

  return (
    <Container>
      <header className="flex justify-between items-center gap-8 mb-6">
        {!isLoadingPhoto ? (
          <Text variant="heading-large">
            {photo?.title}
          </Text>
        ) : (
          <Skeleton className="w-64 h-8" />
        )}

        <PhotoNavigator
          loading={isLoadingPhoto}
          previousPhotoId={photo?.previousPhotoId}
          nextPhotoId={photo?.nextPhotoId}
        />
      </header>

      <div className="grid grid-cols-[21rem_1fr] gap-24">
        <div className="space-y-3">
          {!isLoadingPhoto ? (
            <ImagePreview
              src={`${import.meta.env.VITE_IMAGES_URL}/${photo?.imageURL}`}
              imageClassName="h-84"
            />
          ) : (
            <Skeleton className="h-84" />
          )}

          {!isLoadingPhoto ? (
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="destructive"
                >
                  Excluir
                </Button>
              </DialogTrigger>

              <DialogContent>
                <DialogHeader>
                  Deseja mesmo excluir essa foto?
                </DialogHeader>

                <DialogBody>
                  <Text variant="paragraph-medium" className="text-accent-paragraph">
                    Se você remover essa foto, não será possível desfazer essa ação.
                  </Text>
                </DialogBody>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="secondary">Cancelar</Button>
                  </DialogClose>

                  <Button
                    onClick={handleDeletePhoto}
                    disabled={isDeletingPhoto}
                  >
                    Excluir
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          ) : (
            <Skeleton className="w-18 h-10" size="sm" />
          )}
        </div>

        <div className="max-w-96 py-3">
          <Text as="h3" variant="heading-medium" className="mb-6">
            Álbuns
          </Text>

          <AlbumsListSelectable
            key={photo?.id}
            photo={photo as Photo}
            albums={albums}
            loading={isLoadingAlbums}
          />
        </div>
      </div>
    </Container>
  );
}