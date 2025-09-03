'use client'
import { Masonry as MasonryComponent } from "masonic";
import Image from "next/image";
import styles from "./masonry.module.css";
import { RenderComponentProps } from '../../../node_modules/masonic/src/use-masonry';
import Link from "next/link"
interface MasonryItem {
  id: string;
  src: string;
  alt: string;
  height: number;
  width: number

}
export interface MasonryProps<Item extends MasonryItem> {
  items: Item[];
  onModalOpen?: (item: MasonryItem) => void;
}

export function Masonry<Item extends MasonryItem>({items}: MasonryProps<Item>) {
  return (
    <div className={styles.container}>
      <div className={styles.masonry}>
        <MasonryComponent<Item>
          items={items}
          columnGutter={8}
          render={(props) => <Card {...props}/>}
          maxColumnCount={5}
        />
      </div>
    </div>
  );
};

interface CardProps extends  RenderComponentProps<MasonryItem> {
  onModalOpen?: (id: string) => void;
}
const Card = ({
  data,
  width,
}: CardProps) => {
    const { id, src, alt, height: imgHeight, width: imgWidth } = data
     const aspectRatio = imgHeight / imgWidth;
  const height = width / aspectRatio;


  return (
   <Link href={{query: {cat: id}}} shallow className={styles.card} >
      <Image
        className={styles.image}
        alt={alt}
        src={src}
        width={width}
        height={height}
        />
        </Link>
  );
};

