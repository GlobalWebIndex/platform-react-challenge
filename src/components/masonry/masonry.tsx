'use client'
import { Masonry as MasonryComponent } from "masonic";
import Image from "next/image";
import styles from "./masonry.module.css";
import { RenderComponentProps } from '../../../node_modules/masonic/src/use-masonry';
import { useCallback } from "react";
import { Dialog } from "@radix-ui/themes";
import Link from "next/link"
interface MasonryItem {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface MasonryProps {
  items: MasonryItem[];
}

export const Masonry = ({ items, onItemClick }: MasonryProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.masonry}>
        <MasonryComponent<MasonryItem>
          items={items}
          columnGutter={8}
          render={(props) => <Card {...props} onClick={onItemClick}/>}
          maxColumnCount={5}
        />
      </div>
    </div>
  );
};

interface CardProps extends  RenderComponentProps<MasonryItem> {
  onClick?: (item: MasonryItem) => void;
}
const Card = ({
  data,
  width,
  onClick
}: CardProps) => {
    const { id, src, alt, height: imgHeight, width: imgWidth } = data
  const aspectRatio = imgHeight / imgWidth;
  const height = width / aspectRatio;

// const handleClick = useCallback(() => {
//     onClick(data)
// }, [])

  return (
    <Dialog.Root>
    <Link className={styles.card} key={id} href={{query: {cat: id}}} shallow>
<Dialog.Trigger asChild>

      <Image
        className={styles.image}
        alt={alt}
        src={src}
        width={width}
        height={height}
        />
        </Dialog.Trigger>
    </Link>
        <Dialog.Content maxWidth="450px">
		<Dialog.Title>Edit profile</Dialog.Title>
        </Dialog.Content>
        </Dialog.Root>
  );
};
