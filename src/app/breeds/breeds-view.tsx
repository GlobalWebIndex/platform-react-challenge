"use client";
import { Avatar, Box, Card, Flex, Text, Grid } from "@radix-ui/themes";
import { Breed } from "@/utils/mappers";
import Link from "next/link";

interface BreedViewProps {
  breeds: Breed[];
}
export const BreedsView = ({ breeds }: BreedViewProps) => {
  return (
    <>
      <Grid columns={{ initial: "1", xs: "2", sm: "4" }} gap="3" width="auto">
        {breeds.map((breed: Breed) => {
          return (
            <Link key={breed.id} href={`/breeds/${breed.id}`}>
              <Card>
                <Flex gap="3" align="center">
                  <Avatar size="6" src={breed.refImage} fallback="🐈" />
                  <Box>
                    <Text as="div" size="2" weight="bold">
                      {breed.name}
                    </Text>
                  </Box>
                </Flex>
              </Card>
            </Link>
          );
        })}
      </Grid>
    </>
  );
};
