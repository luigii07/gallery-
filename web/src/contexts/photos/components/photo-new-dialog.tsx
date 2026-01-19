import { useForm } from "react-hook-form";
import Alert from "../../../components/alert";
import Button from "../../../components/button";
import { Dialog, DialogBody, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from "../../../components/dialog";
import InputSingleFile from "../../../components/input-single-file";
import InputText from "../../../components/input-text";
import ImagePreview from "../../../components/image-preview";
import Text from "../../../components/text";
import Skeleton from "../../../components/skeleton";
import { useAlbums } from "../../albums/hooks/use-albums";
import { photoNewFormSchema, type PhotoNewFormSchema } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePhoto } from "../hooks/use-photo";
import { toast } from "sonner";
import React from "react";

interface PhotoNewDialogProps {
  trigger: React.ReactNode;
}

export default function PhotoNewDialog({ trigger }: PhotoNewDialogProps) {
  const { albums, isLoadingAlbums } = useAlbums();
  const { createPhoto } = usePhoto();

  const [isOpenModal, setIsOpenModal] = React.useState(false);

  const form = useForm<PhotoNewFormSchema>({
    resolver: zodResolver(photoNewFormSchema)
  });

  const formFile = form.watch("file");
  const fileSrc = formFile?.[0] ? URL.createObjectURL(formFile?.[0]) : undefined;
  const albumsIds = form.watch("albumsIds") || [];

  function onSelectAlbum(albumId: string) {
    const albumsIds = form.getValues("albumsIds") || [];
    const albumsSet = new Set(albumsIds);

    if (albumsSet.has(albumId)) {
      albumsSet.delete(albumId);
    } else {
      albumsSet.add(albumId);
    }

    form.setValue("albumsIds", Array.from(albumsSet));
  }

  async function onSubmit(payload: PhotoNewFormSchema) {
    toast.promise(
      createPhoto(payload),
      {
        loading: "Fazendo upload da imagem...",
        success: "Foto cadastrada com sucesso!",
        error: "Erro ao cadastrar foto!"
      }
    );

    setIsOpenModal(false);
    form.reset();
  }

  return (
    <Dialog open={isOpenModal} onOpenChange={setIsOpenModal}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <DialogHeader>
            Criar álbum
          </DialogHeader>

          <DialogBody className="space-y-5">
            <InputText
              placeholder="Adicione um título"
              {...form.register("title")}
              error={form.formState.errors.title?.message}
            />

            <Alert>
              Tamanho máximo: 50MB. <br />
              Você pode selecionar arquivos em PNG, JPG ou JPEG
            </Alert>

            <InputSingleFile
              form={form}
              allowedExtensions={["png", "jpg", "jpeg"]}
              maxFileSizeInMB={50}
              replaceBy={<ImagePreview src={fileSrc} imageClassName="h-56" />}
              error={form.formState.errors.file?.message}
              {...form.register("file")}
            />

            <div className="flex flex-col gap-3">
              <Text variant="label-small">
                Selecionar álbum
              </Text>

              <div className="flex items-center gap-3">
                {(!isLoadingAlbums && albums && albums.length > 0) && (
                  albums.map((album) => (
                    <Button
                      key={album.id}
                      size="sm"
                      variant={albumsIds.includes(album.id) ? "primary" : "ghost"}
                      className="truncate"
                      onClick={() => onSelectAlbum(album.id)}
                    >
                      {album.title}
                    </Button>
                  ))
                )}

                {isLoadingAlbums && (
                  Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton
                      key={`loading-albums-${index}`}
                      className="w-20 h-7"
                      size="sm"
                    />
                  ))
                )}
              </div>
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