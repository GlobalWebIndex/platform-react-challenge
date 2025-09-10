"use client";
import { Masonry as MasonryComponent } from "masonic";
import styles from "./masonry.module.css";
import Link from "next/link";
import { IconButton } from "@radix-ui/themes";
import { HeartFilledIcon, HeartIcon } from "@radix-ui/react-icons";
import { useFavorites } from "@/contexts/faves-context";
import { useCallback } from "react";
interface MasonryItem {
  id: string;
  src: string;
  alt: string;
  height: number;
  width: number;
  isFavorite?: boolean;
  favId?: number;
}
export interface MasonryProps<Item extends MasonryItem> {
  items: Item[];
}

export function Masonry<Item extends MasonryItem>({
  items,
}: MasonryProps<Item>) {
  return (
      <div className={styles.masonry}>
        <MasonryComponent<Item>
          // fixes masonic library issue: https://github.com/jaredLunde/masonic/issues/12
          key={items.length}
          items={items}
          columnGutter={8}
          render={(props) => <Card {...props} />}
          maxColumnCount={5}
        />
      </div>
  );
}

type RenderComponentProps<T> = {
  data: T;
  width: number;
};

const Card = ({ data, width }: RenderComponentProps<MasonryItem>) => {
  const { id, src, alt, height: imgHeight, width: imgWidth, favId } = data;
  const aspectRatio = imgHeight / imgWidth;
  const height = width / aspectRatio;
  return (
    <>
      <Link href={`/cat/${id}`} className={styles.card}>
        {/* Next/image doesn't work nicely with masonic library, currently it produces issues at prerendering stage */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.image}
          alt={alt}
          src={src}
          width={width}
          height={height}
        />
      </Link>
      {favId &&
       <FavoritesButton isFavorite={!!favId} id={id} favId={favId} />
      }
    </>
  );
};

interface FavoritesButtonProps {
  isFavorite: boolean;
  id: string;
  favId: number;
}
const FavoritesButton = ({isFavorite, id, favId}: FavoritesButtonProps) => {

  const { addFavorite, removeFavorite } = useFavorites();

  const handleClick = useCallback(() => {
    if (isFavorite) {
      removeFavorite(favId);
    } else {
      addFavorite(id);
    }
  }, [isFavorite, removeFavorite, favId, addFavorite, id]);

  return (
    <IconButton
      size="3"
      onClick={handleClick}
      title={isFavorite ? "Remove from favorites" : "Add to favorites"}
      className={styles.faveButton}
      color="tomato"
      variant={isFavorite ? "solid" : "surface"}
    >
      {isFavorite ? <HeartFilledIcon /> : <HeartIcon />}
    </IconButton>
  );
}
