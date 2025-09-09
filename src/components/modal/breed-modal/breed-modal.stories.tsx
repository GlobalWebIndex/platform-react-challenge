import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BreedModal } from "./breed-modal";
import { FavoritesProvider } from "@/contexts/faves-context";

const meta = {
  title: "Components/BreedModal",
  component: BreedModal,
} satisfies Meta<typeof BreedModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
  decorators: [
    (Story) => (
      <FavoritesProvider>
        <Story />
      </FavoritesProvider>
    ),
  ],
  args: {
    open: true,
    breed: {
      id: "asho",
      name: "American Shorthair",
      description:
        "The American Shorthair is known for its longevity, robust health, good looks, sweet personality, and amiability with children, dogs, and other pets.",
      country: {
        name: "United States",
        code: "US",
      },
      metrics: {
        energy: 3,
        adaptability: 5,
        childFriendly: 4,
        dogFriendly: 5,
      },
      links: {
        wikipedia: "https://en.wikipedia.org/wiki/American_Shorthair",
        vetstreet: "http://www.vetstreet.com/cats/american-shorthair",
      },
      refImage: "",
    },
    cats: [
      {
        id: "SCHe-SekW",
        src: "https://cdn2.thecatapi.com/images/SCHe-SekW.jpg",
        width: 1024,
        height: 768,
        alt: "cat",
        isFavorite: false,
      },
      {
        id: "8NdgktL3E",
        src: "https://cdn2.thecatapi.com/images/8NdgktL3E.jpg",
        width: 2716,
        height: 1810,
        alt: "cat",
        isFavorite: false,
      },
      {
        id: "MuEGe1-Sz",
        src: "https://cdn2.thecatapi.com/images/MuEGe1-Sz.jpg",
        width: 3000,
        height: 2002,
        alt: "cat",
        isFavorite: false,
      },
      {
        id: "JFPROfGtQ",
        src: "https://cdn2.thecatapi.com/images/JFPROfGtQ.jpg",
        width: 1600,
        height: 1200,
        alt: "cat",
        isFavorite: false,
      },
    ],
  },
};
