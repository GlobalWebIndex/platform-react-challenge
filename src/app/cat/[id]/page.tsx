import { CatModal } from "@/components/modal";
import { getCatImage } from "@/utils/fetchers";

export default async function CatModalServer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const catId = (await params).id;

  const { data: cat, error } = await getCatImage(catId);
  
  if (!cat || error) {
    console.error("Failed to fetch cat image:", error);
    return null;
  }
  return <CatModal cat={cat} open />;
}
