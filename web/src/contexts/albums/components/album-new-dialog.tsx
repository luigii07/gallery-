import type React from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  DialogClose
} from "../../../components/dialog";
import Button from "../../../components/button";
import InputText from "../../../components/input-text";
import Text from "../../../components/text";
import SelectCheckboxIllustration from "../../../assets/images/select-checkbox.svg?react";
import PhotoImageSelectable from "../../photos/components/photo-image-selectable";
import Skeleton from "../../../components/skeleton";
import { usePhotos } from "../../../data";

interface AlbumNewDialogProps {
  trigger: React.ReactNode;
}

export default function AlbumNewDialog({ trigger }: AlbumNewDialogProps) {
  const { photos, isLoadingPhotos } = usePhotos();

  function handleTogglePhoto(select: boolean, photoId: string) {
    console.log({ select, photoId });
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent>
        <form>
          <DialogHeader>
            Criar álbum
          </DialogHeader>

          <DialogBody className="space-y-7">
            <InputText
              placeholder="Adicione um título"
            />

            <div className="flex flex-col gap-3">
              <Text variant="label-small">
                Fotos cadastradas
              </Text>

              {(!isLoadingPhotos && photos.length > 0) && (
                <div className="flex flex-wrap gap-2">
                  {photos.map((photo) => (
                    <PhotoImageSelectable
                      key={photo.id}
                      src={`/images/${photo.imageURL}`}
                      onSelectImage={(select) => handleTogglePhoto(select, photo.id)}
                      imageClassName="h-21 w-21"
                    />
                  ))}
                </div>
              )}

              {isLoadingPhotos && (
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <Skeleton
                      key={`loading-photo-${index}`}
                      className="h-21 w-21"
                    />
                  ))}
                </div>
              )}

              {(!isLoadingPhotos && photos.length === 0) && (
                <div className="flex flex-col items-center gap-3">
                  <SelectCheckboxIllustration />
                  <Text variant="paragraph-medium" className="text-center">
                    Nenhuma foto disponível para seleção
                  </Text>
                </div>
              )}
            </div>
          </DialogBody>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="secondary">Cancelar</Button>
            </DialogClose>
            <Button type="submit">Criar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}