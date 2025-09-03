import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Masonry } from "./masonry";

const randomCats = [
    {
        "id": "752",
        "src": "https://cdn2.thecatapi.com/images/752.jpg",
        "alt": "Cat",
        "width": 500,
        "height": 333,
        "breeds": []
    },
    {
        "id": "cge",
        "src": "https://cdn2.thecatapi.com/images/cge.jpg",
        "alt": "Cat",
        "width": 400,
        "height": 288,
        "breeds": []
    },
    {
        "id": "d38",
        "src": "https://cdn2.thecatapi.com/images/d38.jpg",
        "alt": "Cat",
        "width": 3264,
        "height": 1840,
        "breeds": []
    },
    {
        "id": "eck",
        "src": "https://cdn2.thecatapi.com/images/eck.jpg",
        "alt": "Cat",
        "width": 400,
        "height": 266,
        "breeds": []
    },
    {
        "id": "MuEGe1-Sz",
        "src": "https://cdn2.thecatapi.com/images/MuEGe1-Sz.jpg",
        "alt": "Cat",
        "width": 3000,
        "height": 2002,
        "breeds": [
            {
                "id": "asho",
                "name": "American Shorthair",
                "description": "The American Shorthair is known for its longevity, robust health, good looks, sweet personality, and amiability with children, dogs, and other pets.",
                "country": {
                    "name": "United States",
                    "code": "US"
                },
                "metrics": {
                    "energy": 3,
                    "adaptability": 5,
                    "childFriendly": 4,
                    "dogFriendly": 5
                },
                "links": {
                    "wikipedia": "https://en.wikipedia.org/wiki/American_Shorthair",
                    "vetstreet": "http://www.vetstreet.com/cats/american-shorthair"
                }
            }
        ]
    },
    {
        "id": "K3eHRIQXM",
        "src": "https://cdn2.thecatapi.com/images/K3eHRIQXM.jpg",
        "alt": "Cat",
        "width": 1600,
        "height": 1200,
        "breeds": [
            {
                "id": "char",
                "name": "Chartreux",
                "description": "The Chartreux is generally silent but communicative. Short play sessions, mixed with naps and meals are their perfect day. Whilst appreciating any attention you give them, they are not demanding, content instead to follow you around devotedly, sleep on your bed and snuggle with you if you’re not feeling well.",
                "country": {
                    "name": "France",
                    "code": "FR"
                },
                "metrics": {
                    "energy": 2,
                    "adaptability": 5,
                    "childFriendly": 4,
                    "dogFriendly": 5
                },
                "links": {
                    "wikipedia": "https://en.wikipedia.org/wiki/Chartreux",
                    "vetstreet": "http://www.vetstreet.com/cats/chartreux"
                }
            }
        ]
    },
    {
        "id": "Rx_gYvR2e",
        "src": "https://cdn2.thecatapi.com/images/Rx_gYvR2e.jpg",
        "alt": "Cat",
        "width": 970,
        "height": 646,
        "breeds": [
            {
                "id": "hima",
                "name": "Himalayan",
                "description": "Calm and devoted, Himalayans make excellent companions, though they prefer a quieter home. They are playful in a sedate kind of way and enjoy having an assortment of toys. The Himalayan will stretch out next to you, sleep in your bed and even sit on your lap when she is in the mood.",
                "country": {
                    "name": "United States",
                    "code": "US"
                },
                "metrics": {
                    "energy": 1,
                    "adaptability": 5,
                    "childFriendly": 2,
                    "dogFriendly": 2
                },
                "links": {
                    "wikipedia": "https://en.wikipedia.org/wiki/Himalayan_(cat)",
                    "vetstreet": "http://www.vetstreet.com/cats/himalayan"
                }
            }
        ]
    },
]

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: "Components/Masonry",
  component: Masonry,

  args: {
    items: randomCats,
  },
} satisfies Meta<typeof Masonry>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
