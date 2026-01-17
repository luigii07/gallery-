import { useForm } from "react-hook-form";
import Alert from "../../../components/alert";
import Button from "../../../components/button";
import { Dialog, DialogBody, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from "../../../components/dialog";
import InputSingleFile from "../../../components/input-single-file";
import InputText from "../../../components/input-text";
import ImagePreview from "../../../components/image-preview";
import Text from "../../../components/text";
import Skeleton from "../../../components/skeleton";
import { useAlbums } from "../../../data";

interface PhotoNewDialogProps {
  trigger: React.ReactNode;
}

export default function PhotoNewDialog({ trigger }: PhotoNewDialogProps) {
  const form = useForm();
  const formFile = form.watch("file");
  const fileSrc = formFile?.[0] ? URL.createObjectURL(formFile?.[0]) : undefined;

  const { albums, isLoadingAlbums } = useAlbums();

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent>
        <form>
          <DialogHeader>
            Criar álbum
          </DialogHeader>

          <DialogBody className="space-y-5">
            <InputText
              placeholder="Adicione um título"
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
              {...form.register("file")}
            />

            <div className="flex flex-col gap-3">
              <Text variant="label-small">
                Selecionar álbum
              </Text>

              <div className="flex items-center gap-3">
                {(!isLoadingAlbums && albums.length > 0) ? (
                  albums.map((album) => (
                    <Button
                      key={album.id}
                      size="sm"
                      variant="ghost"
                      className="truncate"
                    >
                      {album.title}
                    </Button>
                  ))
                ) : (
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