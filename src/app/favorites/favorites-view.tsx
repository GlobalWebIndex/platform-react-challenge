"use client";
import React from "react";
import { Masonry } from "@/components/masonry/masonry";
import { useFavorites } from "@/contexts/faves-context";
import { LoadingScreen } from "@/components/loading-screen/loading-screen";
import Link from "next/link";
import { Link as RadixLink, Flex, Text } from "@radix-ui/themes";

export const FavoritesView: React.FC = () => {
  const { favorites, loading } = useFavorites();

  return (
    <Flex direction="column" align="center">
      {loading && <LoadingScreen />}
      {favorites.length > 0 ? (
        <Masonry items={favorites} />
      ) : (
        <Text align="center">
          No favorite cats here yet!
          <br />
          Explore{" "}
          <RadixLink asChild>
            <Link href="/">some cats</Link>
          </RadixLink>{" "}
          to add to your favorites list.
        </Text>
      )}
    </Flex>
  );
};
