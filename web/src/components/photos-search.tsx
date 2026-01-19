import React from "react";
import { SearchIcon } from "../assets/assets";
import InputText from "../components/input-text";
import { debounce } from "../helpers/utils";
import { usePhotos } from "../contexts/photos/hooks/use-photos";

export default function PhotosSearch() {
  const { filters } = usePhotos();
  const [search, setSearch] = React.useState("");

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSetValue = React.useCallback(
    debounce((value: string) => filters.setQuery(value), 500),
    [filters.query]
  );

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;

    setSearch(value);
    debouncedSetValue(value);
  }

  return (
    <InputText
      icon={SearchIcon}
      value={search}
      onChange={handleInputChange}
      className="flex-1"
      placeholder="Buscar fotos"
    />
  );
}