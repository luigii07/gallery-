import { SearchIcon } from "../assets/assets";
import InputText from "../components/input-text";

export default function PhotosSearch() {
  return (
    <InputText
      icon={SearchIcon}
      className="flex-1"
      placeholder="Buscar fotos"
    />
  );
}