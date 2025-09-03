"use server";
import { CatsProvider } from "../../contexts/cats-context";
import { CatsView } from "./cats-view";
import { Flex } from "@radix-ui/themes";


export default async function Home() {


  return (
    <Flex align="center" justify="center">
      <CatsProvider>
        <CatsView />
      </CatsProvider>
    </Flex>
  );
}
