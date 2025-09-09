import { Flex, Spinner } from "@radix-ui/themes";
import styles from "./loading-screen.module.css";

export const LoadingScreen = () => {
  return (
    <Flex align="center" justify="center" className={styles.container}>
      <Spinner size="3" />
    </Flex>
  );
};
