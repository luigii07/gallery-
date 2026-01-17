import Icon from "../components/icon";
import Text from "../components/text";
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ImageIcon,
  PlusIcon,
  SearchIcon,
  SpinnerIcon,
  UploadFileIcon,
  XIcon
} from "../assets/assets";
import Button from "../components/button";
import Alert from "../components/alert";
import Badge from "../components/badge";
import ButtonIcon from "../components/button-icon";
import Divider from "../components/divider";
import InputCheckbox from "../components/input-checkbox";
import InputSingleFile from "../components/input-single-file";
import { useForm, useWatch } from "react-hook-form";
import ImagePreview from "../components/image-preview";
import { Dialog, DialogBody, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from "../components/dialog";
import InputText from "../components/input-text";

export default function PageComponents() {
  const form = useForm();
  const file = useWatch({ control: form.control, name: "file" });
  const fileSrc = file?.[0] ? URL.createObjectURL(file[0]) : undefined;

  return (
    <div className="max-w-4xl mx-auto py-5 space-y-8">
      <Text as="h1" variant="heading-large">Components</Text>

      <div className="flex gap-1">
        <Icon svg={CheckIcon} />
        <Icon svg={ChevronLeftIcon} />
        <Icon svg={ChevronRightIcon} />
        <Icon svg={ImageIcon} />
        <Icon svg={PlusIcon} />
        <Icon svg={SearchIcon} />
        <Icon svg={SpinnerIcon} animate />
        <Icon svg={UploadFileIcon} />
        <Icon svg={XIcon} />
      </div>

      <div className="flex gap-4">
        <InputCheckbox />
        <InputCheckbox disabled />
      </div>

      <div className="flex items-end gap-4">
        <Button>Button</Button>
        <Button icon={PlusIcon} handling>Button</Button>
        <Button variant="secondary">Button</Button>
        <Button variant="destructive">Button</Button>
        <Button variant="ghost">Button</Button>
      </div>

      <div className="flex gap-4">
        <ButtonIcon icon={ChevronRightIcon} />
        <ButtonIcon icon={ChevronRightIcon} handling />
        <ButtonIcon icon={ChevronRightIcon} variant="secondary" />
        <ButtonIcon icon={ChevronRightIcon} variant="ghost" />
      </div>

      <div className="flex items-end gap-1">
        <Badge>Badge</Badge>
        <Badge loading>Badge</Badge>
        <Badge size="xs">Badge</Badge>
        <Badge size="xs" loading>Badge</Badge>
      </div>

      <Divider orientation="horizontal" />

      <div className="flex flex-col gap-4">
        <InputText
          icon={SearchIcon}
          placeholder="Input text"
        />

        <InputText
          icon={SearchIcon}
          placeholder="Input text"
          error="Campo obrigatório"
        />
      </div>

      <div>
        <Alert>
          Tamanho máximo: 50MB. <br />
          Você pode selecionar arquivos em PNG, JPG, JPEG, WEBP ou SVG
        </Alert>
      </div>

      <div>
        <InputSingleFile
          form={form}
          {...form.register("file")}
          allowedExtensions={["png", "jpeg", "jpg"]}
          replaceBy={<ImagePreview src={fileSrc} className="mb-4" />}
          maxFileSizeInMB={50}
        />
      </div>

      <div className="flex gap-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Modal</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              Dialog Header
            </DialogHeader>
            <DialogBody className="space-y-5">
              <InputText
                icon={SearchIcon}
                placeholder="Input text"
              />

              <InputSingleFile
                form={form}
                {...form.register("file")}
                allowedExtensions={["png", "jpeg", "jpg"]}
                replaceBy={<ImagePreview src={fileSrc} className="h-56" />}
                maxFileSizeInMB={50}
              />
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Cancel</Button>
              </DialogClose>
              <Button>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}