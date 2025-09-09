"use client";
import { Cat } from "@/utils/mappers";
import { useRouter } from "next/navigation";

import {
  Avatar,
  Box,
  Button,
  Dialog,
  Flex,
  Separator,
  Text,
} from "@radix-ui/themes";
import { HeartIcon, HeartFilledIcon } from "@radix-ui/react-icons";
import { BreedInfo } from "@/components/breed-info";
import { useCallback } from "react";

import { useFavorites } from "@/contexts/faves-context";
export const CatModal = ({ cat, open }: { cat: Cat; open: boolean }) => {
  const router = useRouter();

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (open) return;
      router.back();
    },
    [router],
  );

  const { favorites, addFavorite, removeFavorite, loading } = useFavorites();

  const favEntry = favorites.find((fav) => fav.id === cat.id);
  const favId = favEntry?.favId;
  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Content
        minWidth="300px"
        maxWidth="500px"
        aria-describedby={undefined}
      >
        <Flex gap="3">
          <Box>
            <Avatar radius="medium" size="9" src={cat.src} fallback="🐈" />
          </Box>
          <Box>
            <Dialog.Title>{"Cat Id " + cat.id}</Dialog.Title>
            {!!favId ? (
              <Button
                color="tomato"
                variant="soft"
                onClick={() => removeFavorite(favId)}
                loading={loading}
              >
                <HeartIcon />
                Remove from favorites
              </Button>
            ) : (
              <Button
                variant="outline"
                color="tomato"
                onClick={() => addFavorite(cat.id)}
                loading={loading}
              >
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
