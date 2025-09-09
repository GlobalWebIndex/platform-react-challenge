import { BreedModal } from "@/components/modal";
import { fetchCatImages, getBreedInfo } from "@/utils/fetchers";
import { Breed as CatApiBreed } from "@thatapicompany/thecatapi";
import { connection } from "next/server";

export default async function BreedModalServer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const breedId = (await params).id as CatApiBreed;

  const { data: breed, error } = await getBreedInfo(breedId);
  const { data: cats, error: catFetchError } = await fetchCatImages({
    breed: breedId,
    limit: 6,
  });
  if (!breed || !cats || error || catFetchError) {
    console.error("Failed to fetch cat image:", error);
    return null;
  }
  return <BreedModal breed={breed} cats={cats} open />;
}
