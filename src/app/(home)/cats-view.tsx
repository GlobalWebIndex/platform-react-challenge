"use client";
import React, { useEffect, useState, useCallback } from "react";
import { Masonry } from "@/components/masonry";
import { useCats } from "../../contexts/cats-context";
import { Flex, Switch, Text, Box } from "@radix-ui/themes";
import styles from "./cats-view.module.css";
import { Button } from "@/components/button/button";
import { LoadingScreen } from "@/components/loading-screen/loading-screen";

export const CatsView: React.FC = () => {
  const { cats, fetchCats, loading } = useCats();
  const [onlyWithBreeds, setOnlyWithBreeds] = useState(false);

  useEffect(() => {
    if (cats.length === 0) {
      fetchCats({ hasBreeds: onlyWithBreeds });
    }
  }, [cats.length, fetchCats, onlyWithBreeds]);

  const handleClickFetchCats = useCallback(() => {
    fetchCats({ hasBreeds: onlyWithBreeds });
  }, [fetchCats, onlyWithBreeds]);

  return (
    <Flex direction="column" width="100%" maxWidth={"1200px"} align="center">
      {loading && <LoadingScreen />}
      <Masonry items={cats} />
      <Box className={styles.stickyArea}>
        <Flex direction="column">
          <Button
            color="indigo"
            size="4"
            onClick={handleClickFetchCats}
            loading={loading}
          >
            Load More Cats
          </Button>
          <Text as="label" size="2">
            <Flex gap="2">
              <Switch
                checked={onlyWithBreeds}
                size="1"
                onCheckedChange={setOnlyWithBreeds}
              />
              Only with breeds info
            </Flex>
          </Text>
        </Flex>
      </Box>
    </Flex>
  );
};
