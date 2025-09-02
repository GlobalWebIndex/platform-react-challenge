import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Masonry } from "./masonry";

const randomCats = [
  
    {
      id: "ra",
      src: "https://cdn2.thecatapi.com/images/ra.jpg",
      width: 640,
      height: 479,
    },
    {
      id: "7hv",
      src: "https://cdn2.thecatapi.com/images/7hv.jpg",
      width: 500,
      height: 331,
    },
    {
      id: "8st",
      src: "https://cdn2.thecatapi.com/images/8st.gif",
      width: 500,
      height: 281,
    },
    {
      id: "a5p",
      src: "https://cdn2.thecatapi.com/images/a5p.jpg",
      width: 433,
      height: 650,
    },
    {
      id: "amj",
      src: "https://cdn2.thecatapi.com/images/amj.jpg",
      width: 1024,
      height: 683,
    },
    {
      id: "e03",
      src: "https://cdn2.thecatapi.com/images/e03.jpg",
      width: 700,
      height: 499,
    },
    {
      id: "MTkxODQzNA",
      src: "https://cdn2.thecatapi.com/images/MTkxODQzNA.png",
      width: 720,
      height: 960,
    },
    {
      id: "MTk3NTA0OA",
      src: "https://cdn2.thecatapi.com/images/MTk3NTA0OA.jpg",
      width: 462,
      height: 600,
    },
    {
      id: "bYlsJYWKg",
      src: "https://cdn2.thecatapi.com/images/bYlsJYWKg.jpg",
      width: 1080,
      height: 972,
    },
    {
      id: "-LIBXM5Jt",
      src: "https://cdn2.thecatapi.com/images/-LIBXM5Jt.png",
      width: 1920,
      height: 1080,
    },
  
];
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: "Components/Masonry",
  component: Masonry,

  args: {
    items: randomCats
  },
} satisfies Meta<typeof Masonry>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {

};
