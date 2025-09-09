import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CatModal } from "./cat-modal";
import { FavoritesProvider } from "@/contexts/faves-context";

const meta = {
  title: "Components/CatModal",
  component: CatModal,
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
} satisfies Meta<typeof CatModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithoutBreed: Story = {
  args: {
    cat: {
      id: "d38",
      src: "https://cdn2.thecatapi.com/images/d38.jpg",
      alt: "Cat",
      width: 3264,
      height: 1840,
      breeds: [],
      isFavorite: true,
    },
    open: true,
  },
};
export const WithBreed: Story = {
  args: {
    open: true,
    cat: {
      id: "MuEGe1-Sz",
      src: "https://cdn2.thecatapi.com/images/MuEGe1-Sz.jpg",
      alt: "Cat",
      width: 3000,
      height: 2002,
      breeds: [
        {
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
      ],
      isFavorite: false,
    },
  },
};
