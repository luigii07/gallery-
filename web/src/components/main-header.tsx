import type React from "react";
import { twMerge } from "tailwind-merge";
import Logo from "../assets/images/galeria-plus-full-logo.svg?react";
import { Link } from "react-router";
import PhotosSearch from "./photos-search";
import Button from "./button";
import Divider from "./divider";
import AlbumNewDialog from "../contexts/albums/components/album-new-dialog";
import PhotoNewDialog from "../contexts/photos/components/photo-new-dialog";

export default function MainHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      className={twMerge("flex justify-between items-center gap-10 mt-9", className)}
      {...props}
    >
      <Link to="/">
        <Logo />
      </Link>

      <>
        <PhotosSearch />
        <Divider orientation="vertical" className="h-10" />
      </>

      <div className="flex items-center gap-3">
        <PhotoNewDialog
          trigger={<Button>Nova foto</Button>}
        />

        <AlbumNewDialog
          trigger={<Button variant="secondary">Criar álbum</Button>}
        />
      </div>
    </header>
  );
}