import { tv } from "tailwind-variants";
import ImagePreview from "../../../components/image-preview";
import InputCheckbox from "../../../components/input-checkbox";
import React from "react";

export const photoImageSelectableVariants = tv({
  base: "relative cursor-pointer rounded-lg",
  variants: {
    select: {
      true: "outline-2 outline-accent-brand"
    }
  }
});

interface PhotoImageSelectableProps extends React.ComponentProps<typeof ImagePreview> {
  selected?: boolean;
  onSelectImage: (select: boolean) => void;
}

export default function PhotoImageSelectable({ selected, onSelectImage, className, ...props }: PhotoImageSelectableProps) {
  const [isSelected, setIsSelected] = React.useState(selected);
  
  function handleSelect() {
    const newValue = !isSelected;

    onSelectImage?.(newValue);
    setIsSelected(newValue);
  }

  return (
    <label className={photoImageSelectableVariants({ select: isSelected, className })}>
      <InputCheckbox
        size="sm"
        className="absolute top-1 left-1"
        onChange={handleSelect}
      />

      <ImagePreview {...props} />
    </label>
  );
}