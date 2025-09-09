"use client";
import { Breed, Cat } from "@/utils/mappers";
import {
  Button,
  ChevronDownIcon,
  Dialog,
  Flex,
  Separator,
  Spinner,
  Text,
} from "@radix-ui/themes";
import { Collapsible } from "radix-ui";

import { useCallback, useState } from "react";
import { ChevronRightIcon } from "@radix-ui/react-icons";
import { BreedInfo } from "@/components/breed-info";
import { Masonry } from "@/components/masonry";
import { useRouter } from "next/navigation";

export const BreedModal = ({
  breed,
  open,
  cats,
}: {
  breed: Breed;
  cats: Cat[];
  open: boolean;
  onOpenChange?: (open: boolean) => void;
}) => {
  const [breedOpen, setBreedOpen] = useState(false);
  const router = useRouter();

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (open) return;
      router.back();
    },
    [router],
  );

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Content maxWidth="800px" aria-describedby={undefined}>
        <Dialog.Title>{breed.name}</Dialog.Title>
        <Flex direction="column" my="2">
          <Collapsible.Root
            className="CollapsibleRoot"
            open={breedOpen}
            onOpenChange={setBreedOpen}
          >
            <Collapsible.Trigger asChild>
              <Button variant="ghost">
                {open ? <ChevronDownIcon /> : <ChevronRightIcon />}
                <Text size="2" color="gray" align={"center"}>
                  Breed Info
                </Text>
              </Button>
            </Collapsible.Trigger>

            <Collapsible.Content>
              <BreedInfo
                breed={breed}
                key={breed.id}
                orientation="horizontal"
              />
            </Collapsible.Content>
          </Collapsible.Root>
        </Flex>
        <Separator size="4" my="2" />
        {cats ? (
          <Masonry items={cats} />
        ) : (
          <Flex align="center" justify="center" height="200px">
            <Spinner />
          </Flex>
        )}
      </Dialog.Content>
    </Dialog.Root>
  );
};
