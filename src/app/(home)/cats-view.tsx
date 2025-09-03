"use client";
import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Masonry } from "@/components/masonry/masonry";
import { useCats } from "../../contexts/cats-context";
import { Flex, Switch, Text, Box } from "@radix-ui/themes";
import styles from "./cats-view.module.css";
import { Button } from "@/components/button/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CatModal } from "@/components/modal/cat-modal";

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

  const searchParams = useSearchParams();
  const catId = searchParams.get("cat");

  const catData = useMemo(() => {
    if (!catId) return;
    return cats.find((cat) => catId === cat.id);
  }, [catId, cats]);
  const pathname = usePathname();

  const router = useRouter();
  const handleDialogClose = useCallback((open: boolean) => {
    if (open) return;
    router.push(pathname);
  }, [pathname, router]);

  return (
    <>
      <Masonry items={cats} />
      {catData && (
        <CatModal
          cat={catData}
          open={!!catData}
          onOpenChange={handleDialogClose}
        />
      )}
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
    </>
  );
};
