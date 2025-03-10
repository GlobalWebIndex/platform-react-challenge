import React, { JSX } from "react";
import { Breed } from "../../models/Breed";
import { useGetItems } from "../../hooks/useGetItems";

const CatBreeds = (): JSX.Element => {
  const { items, isLoading, setParams } = useGetItems<Breed[]>("breeds");

  console.log("items: ", items);

  return <div>CatBreeds</div>;
};

export default CatBreeds;
