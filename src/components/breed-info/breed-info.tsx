import { Breed } from "@/utils/mappers";
import { Flex, Tooltip, Grid, Progress, Text } from "@radix-ui/themes";
import { useMemo, Fragment } from "react";
import styles from "./breed-info.module.css";

const METRICS = {
  energy: "Energy",
  adaptability: "Adaptability",
  childFriendly: "👶 Child-friendly",
  dogFriendly: "🐶 Dog friendly",
};

export const BreedInfo = ({
  breed,
  orientation = "vertical",
}: {
  breed: Breed;
  orientation?: "horizontal" | "vertical";
}) => {
  const flagEmoji = useMemo(() => {
    return getFlagEmoji(breed.country.code);
  }, [breed.country.code]);

  return (
    <>
      <Flex direction={orientation == "vertical" ? "column" : "row"} gap="3">
        <Flex direction="column">
          <Text size={"4"} weight={"bold"}>
            {breed.name}
            <Tooltip content={breed.country.name}>
              <span style={{ marginLeft: 8 }}>{flagEmoji}</span>
            </Tooltip>
          </Text>
          <Text as="p">{breed.description}</Text>
        </Flex>
        <Flex direction="column" minWidth="40%">
          <Grid
            columns="2"
            align="center"
            gap="3"
            p="3"
            className={styles.metrics}
          >
            {Object.entries(breed.metrics).map(([name, value]) => {
              return (
                <Fragment key={name}>
                  <Text size="2">{METRICS[name as keyof typeof METRICS]}</Text>
                  <Progress size="1" value={value * 10} />
                </Fragment>
              );
            })}
          </Grid>
        </Flex>
      </Flex>
      <Flex gap="4">
        {breed.links.wikipedia && (
          <a
            className={styles.link}
            href={breed.links.wikipedia}
            target="_blank"
            rel="noopener"
          >
            Wikipedia →
          </a>
        )}
        {breed.links.vetstreet && (
          <a
            className={styles.link}
            href={breed.links.vetstreet}
            target="_blank"
            rel="noopener"
          >
            Vetstreet →
          </a>
        )}
      </Flex>
    </>
  );
};

const getFlagEmoji = (countryCode: string) => {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};
