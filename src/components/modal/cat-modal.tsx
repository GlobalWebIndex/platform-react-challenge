import { Breed, Cat } from "@/utils/mappers";
import {
  Avatar,
  Box,
  Button,
  Dialog,
  Flex,
  Grid,
  Progress,
  Separator,
  Text,
  Tooltip,
} from "@radix-ui/themes";
import { useMemo } from "react";
import { HeartIcon, HeartFilledIcon } from "@radix-ui/react-icons";
import styles from "./cat-modal.module.css"
export const CatModal = ({
  cat,
  open,
  onOpenChange,
}: {
  cat: Cat;
  open: boolean;
  onOpenChange?: (open: boolean) => void;
}) => {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Content maxWidth="500px" aria-describedby={undefined}>
        <Flex gap="3">
          <Box>
            <Avatar radius="medium" size="9" src={cat.src} fallback="🐈" />
          </Box>
          <Box>
            <Dialog.Title>{"Cat Id " + cat.id}</Dialog.Title>
            {cat.isFavorite ? (
              <Button color="tomato" variant="soft">
                <HeartIcon />
                Remove from favorites
              </Button>
            ) : (
              <Button variant="outline" color="tomato">
                <HeartFilledIcon />
                Add to favorites
              </Button>
            )}
          </Box>
        </Flex>
        <Box mt="2">
          <Text size="2" color="gray" align={"center"}>
            Breed Info
          </Text>

          <Separator size="4" mb="2" />

          {!cat.breeds || cat.breeds.length === 0 ? (
            <Text>No breed info for this cat</Text>
          ) : (
            cat.breeds.map((b) => <BreedInfo breed={b} key={b.id} />)
          )}
        </Box>
      </Dialog.Content>
    </Dialog.Root>
  );
};

const METRICS = {
  energy: "Energy",
  adaptability: "Adaptability",
  childFriendly: "👶 Child-friendly",
  dogFriendly: "🐶 Dog friendly",
};
const BreedInfo = ({ breed }: { breed: Breed }) => {
  const flagEmoji = useMemo(() => {
    return getFlagEmoji(breed.country.code);
  }, [breed.country.code]);

  return (
    <Flex direction="column" gap="3">
      <Text size={"4"} weight={"bold"}>
        {breed.name}
        <Tooltip content={breed.country.name}>
          <span style={{ marginLeft: 8 }}>{flagEmoji}</span>
        </Tooltip>
      </Text>
      <Text as="p">{breed.description}</Text>
      <Grid columns="2" align="center" gap="3" p="3" radius="2" className={styles.metrics}>
        {Object.entries(breed.metrics).map(([name, value]) => {
          return (
            <>
              <Text size="2">{METRICS[name as keyof typeof METRICS]}</Text>
              <Progress size="1" value={value * 10} />
            </>
          );
        })}
      </Grid>
      <Flex gap="4">
        {breed.links.wikipedia && (
          <a className={styles.link} href={breed.links.wikipedia} target="_blank" rel="noopener">
            Wikipedia →
          </a>
        )}
        {breed.links.vetstreet && (
          <a className={styles.link} href={breed.links.vetstreet} target="_blank" rel="noopener">
            Vetstreet →
          </a>
        )}
      </Flex>
    </Flex>
  );
};

const getFlagEmoji = (countryCode: string) => {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};
