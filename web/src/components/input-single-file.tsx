import { tv, type VariantProps } from "tailwind-variants";
import { ImageIcon, UploadFileIcon } from "../assets/assets";
import Icon from "./icon";
import Text, { textVariants } from "./text";
import React from "react";
import { twMerge } from "tailwind-merge";
import { useWatch } from "react-hook-form";

export const inputSingleFileVariants = tv({
  base: `
    border border-border-primary group-hover:border-border-active
    rounded-lg flex flex-col justifycenter items-center gap-1 transition
  `,
  variants: {
    size: {
      md: "py-6 px-5"
    },
  },
  defaultVariants: {
    size: "md"
  }
});

export const inputSingleFileIconVariants = tv({
  base: `
    fill-accent-span group-hover:fill-placeholder transition
  `,
  variants: {
    size: {
      md: "size-8"
    },
  },
  defaultVariants: {
    size: "md"
  }
});

interface InputSingleFileProps extends Omit<React.ComponentProps<"input">, "size">, VariantProps<typeof inputSingleFileVariants> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: any;
  error?: string;
  allowedExtensions: string[];
  maxFileSizeInMB: number;
  replaceBy: React.ReactNode;
}

export default function InputSingleFile({ size, form, error, allowedExtensions, maxFileSizeInMB, replaceBy, ...props }: InputSingleFileProps) {
  const formFiles = useWatch({ control: form.control });
  const name = props?.name || "";

  const formFile: File = React.useMemo(() => {
    return formFiles[name]?.[0];
  }, [formFiles, name]);

  const { fileSize, fileExtension } = React.useMemo(() => ({
    fileSize: formFile?.size || 0,
    fileExtension: formFile?.name.split(".").pop()?.toLowerCase() || "",
  }), [formFile]);

  function isValidExtension() {
    return allowedExtensions.includes(fileExtension);
  }

  function isValidSize() {
    return fileSize <= 1024 * 1024 * maxFileSizeInMB;
  }

  function isValidFile() {
    return isValidExtension() && isValidSize();
  }
  
  return (
    <>
      {(!formFile || !isValidFile()) && (
        <div className="w-full relative group">
          <input
            type="file"
            className="opacity-0 absolute inset-0 cursor-pointer"
            {...props}
          />
          <div className={inputSingleFileVariants({ size })}>
            <Icon
              svg={UploadFileIcon}
              className={inputSingleFileIconVariants({ size })}
            />
            <Text
              variant="label-medium"
              className="text-placeholder text-center group-hover:text-white transition"
            >
              Arraste o arquivo aqui <br />
              ou clique para selecionar
            </Text>
          </div>

          <div className="flex flex-col gap-1 mt-2">
            {error && (
              <Text variant="label-small" className="text-accent-red">
                {error}
              </Text>
            )}
            {(formFile && !isValidExtension()) && (
              <Text variant="label-small" className="text-accent-red">
                Tipo de arquivo inválido!
              </Text>
            )}
            {(formFile && !isValidSize()) && (
              <Text variant="label-small" className="text-accent-red">
                Tamanho do arquivo ultrapassa o máximo!
              </Text>
            )}
          </div>
        </div>
      )}

      {(formFile && isValidFile()) && (
        <>
          {replaceBy}
          <div className="border border-border-primary rounded-lg p-3 flex gap-3 items-center">
            <Icon
              svg={ImageIcon}
            />

            <div className="flex flex-col">
              <Text
                variant="label-medium"
                className="text-placeholder"
              >
                {formFile.name}
              </Text>
              <div className="flex">
                <button
                  onClick={() => form.setValue("file", undefined)}
                  className={twMerge(textVariants({ variant: "label-small" }), "text-accent-red cursor-pointer hover:underline")}
                >
                  Remover
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}