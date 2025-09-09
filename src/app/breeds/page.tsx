"use server";
import { fetchBreedsList } from "@/utils/fetchers";
import { BreedsView } from "./breeds-view";
import { Flex, Text } from "@radix-ui/themes";

export default async function Breeds() {
  const { data: breeds, error: breedsError } = await fetchBreedsList();

  if (breedsError) {
    return <ErrorInfoView />;
  }
  return <BreedsView breeds={breeds} />;
}

const ErrorInfoView = () => {
  return (
    <Flex align="center" justify="center">
      <Text color="tomato" size="3">
        Something went wrong. Please check later
      </Text>
    </Flex>
  );
};
