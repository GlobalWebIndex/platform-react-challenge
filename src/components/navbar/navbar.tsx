import Link from "next/link";
import { Flex, Text } from "@radix-ui/themes";
import styles from "./navbar.module.css";

export interface NavItem {
  title: string;
  href: string;
}

export interface NavbarProps {
  items: NavItem[];
}

export const Navbar = ({ items }: NavbarProps) => (
  <nav className={styles.navbar} aria-label="Main navigation">
    <Flex align="center" gap="4" px="5" py="3">
      <Link href="/" passHref className={styles.homeItem}>
        <Flex align="center" gap="2">
          <img src="/cat-logo.svg" alt="Cat Gallery" className={styles.logo} />
          <Text as="span" weight="bold" size="4" className={styles.title}>
            Cat Gallery
          </Text>
        </Flex>
      </Link>
      {items.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          passHref
          className={styles.navItem}
        >
          <Text
            as="span"
            size="3"
            style={{ marginRight: 24, cursor: "pointer" }}
          >
            {item.title}
          </Text>
        </Link>
      ))}
    </Flex>
  </nav>
);
