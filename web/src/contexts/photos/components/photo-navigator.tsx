import { twMerge } from "tailwind-merge";
import { ChevronLeftIcon, ChevronRightIcon } from "../../../assets/assets";
import Button from "../../../components/button";
import ButtonIcon from "../../../components/button-icon";
import type React from "react";
import { useNavigate } from "react-router";
import Skeleton from "../../../components/skeleton";

interface PhotoNavigatorProps extends React.ComponentProps<"div"> {
  previousPhotoId?: string;
  nextPhotoId?: string;
  loading?: boolean;
}

export default function PhotoNavigator({ className, loading, nextPhotoId, previousPhotoId, ...props }: PhotoNavigatorProps) {
  const navigate = useNavigate();

  return (
    <div className={twMerge("flex gap-2", className)} {...props}>
      {!loading ? (
        <>
          <ButtonIcon
            variant="secondary"
            icon={ChevronLeftIcon}
            onClick={() => navigate(`/photos/${previousPhotoId}`)}
            disabled={!previousPhotoId}
            />

          <Button
            icon={ChevronRightIcon}
            variant="secondary"
            onClick={() => navigate(`/photos/${nextPhotoId}`)}
            disabled={!nextPhotoId}
          >
            Próxima imagem
          </Button>
        </>
      ) : (
        <>
          <Skeleton className="w-10 h-10" />
          <Skeleton className="w-44 h-10" />
        </>
      )}
    </div>
  );
}