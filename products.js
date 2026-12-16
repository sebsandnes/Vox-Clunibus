// Variant ids are Fourthwall variant ids. They are sent to the Fourthwall checkout.
const PRODUCTS = [
  {
    id: "par_taco_a",
    pair: "par_taco_b",
    name: "Jeg elsker taco (A)",
    pairName: "Jeg elsker taco",
    pairBlurb: "Norwegian for I love tacos.",
    price: 19.99,
    priceBySize: { "2XL": 21.99, "3XL": 23.99 },
    emoji: "🌮",
    image: "images/mockups/par_taco_a-00-main.jpg",
    images: [
      "images/mockups/par_taco_a-00-main.jpg",
      "images/mockups/par_taco_a-01-front.jpg",
      "images/mockups/par_taco_a-02-back.jpg"
    ],
    description: "Norwegian for 'I love tacos'. One half of a matching pair. Works alone, works a lot better next to shirt B.",
    variants: {
      White: { S: "8d6ecfae-9bed-45b9-99a1-897b5efdd84f", M: "d0b749b8-6bdf-457e-9f85-1aaacc33d0f0", L: "0a0aa93f-161e-42ba-b676-b47098836c24", XL: "f9b048b6-a430-437d-88a0-2edc499a43f2", "2XL": "dcaa03df-130a-4ad5-96fe-777c23eaae38", "3XL": "03983070-294f-4cd6-8f88-d56ddc0c7fb5" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_taco_b",
    pair: "par_taco_a",
    name: "Jeg elsker taco (B)",
    price: 19.99,
    priceBySize: { "2XL": 21.99, "3XL": 23.99 },
    emoji: "🌮",
    image: "images/mockups/par_taco_b-00-main.jpg",
    images: [
      "images/mockups/par_taco_b-00-main.jpg",
      "images/mockups/par_taco_b-01-front.jpg",
      "images/mockups/par_taco_b-02-back.jpg"
    ],
    description: "Two tacos. That is the whole shirt. The other half of the pair with shirt A.",
    variants: {
      White: { S: "2bc5efeb-8a8e-4444-a11c-c5e79373f004", M: "686a0d56-dbe3-45c7-8374-cfdcca84cfa9", L: "3921e34d-417c-4728-be83-4f3458a62549", XL: "96de1ef7-ac00-4504-91d6-2195759fc2c0", "2XL": "074ae306-5e4a-4cb9-a8b6-e5775a25b0eb", "3XL": "c1480eb4-69d4-41fd-a66c-61673e2dbeec" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_summer_a",
    pair: "par_summer_b",
    name: "I Wish Summer Lasted Longer",
    pairName: "I wish summer lasted longer",
    pairBlurb: "One of you says it. The other one is wearing the answer.",
    price: 19.99,
    priceBySize: { "2XL": 21.99, "3XL": 23.99 },
    emoji: "☀️",
    image: "images/mockups/par_summer_a-00-main.jpg",
    images: [
      "images/mockups/par_summer_a-00-main.jpg",
      "images/mockups/par_summer_a-01-front.jpg",
      "images/mockups/par_summer_a-02-back.jpg"
    ],
    description: "A perfectly innocent wish. One half of a matching pair, and it only gets funny next to shirt B.",
    variants: {
      White: { S: "0a4fdc65-9a6f-4e92-b64b-59abfc48b6e6", M: "e5a7efbb-d141-4dce-9ea3-a676e78db873", L: "cfc6bdeb-fffc-4ee0-b99b-3a4c33a802a6", XL: "c8483bd0-016f-46d5-ad5d-671d5a1e3da7", "2XL": "180a5da9-442e-4d5b-843f-b33fcb16f54d", "3XL": "09af22a8-5c28-464c-aa27-e368f6cca910" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_summer_b",
    pair: "par_summer_a",
    name: "I'm Summer",
    price: 19.99,
    priceBySize: { "2XL": 21.99, "3XL": 23.99 },
    emoji: "☀️",
    image: "images/mockups/par_summer_b-00-main.jpg",
    images: [
      "images/mockups/par_summer_b-00-main.jpg",
      "images/mockups/par_summer_b-01-front.jpg",
      "images/mockups/par_summer_b-02-back.jpg"
    ],
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    variants: {
      White: { S: "893d8453-6b56-478b-b030-d13557400985", M: "724f2044-02e8-4ced-9a66-478f1a9bd253", L: "164dd071-497d-40f0-9dc3-a83e507bf9c5", XL: "568b2c27-9da1-44a7-8b31-bba24fccdbff", "2XL": "a2ca16d5-68b4-4535-b20a-e9ec59628bb7", "3XL": "9a4c238c-535f-4864-9eff-6f497b07b06d" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "prod_001",
    hidden: true,
    name: "It's Not a Chair, It's a Throne",
    price: 27.99,
    emoji: "🪑",
    image: "images/p/black-front-69ffad82eb276.webp",
    images: [
      "images/p/black-front-6a008e6220ec0.webp",
      "images/p/black-left-front-6a008e622110c.webp",
      "images/p/black-front-and-back-6a008e6221352.webp",
      "images/p/black-back-6a008e6220a44.webp"
    ],
    description: "You sit differently when you know the truth. This isn't furniture — it's a statement of power. Wear it. Own it. Never explain it.",
    variants: {
      Black: {
        S: "69ff0e5577d792", M: "69ff0e5577d831", L: "69ff0e5577d8c1",
        XL: "69ff0e5577d9b4", "2XL": "69ff0e5577da46", "3XL": "69ff0e5577dac3"
      }
    },
    defaultColor: "Black", availableColors: ["Black"]
  },
  {
    id: "prod_002",
    hidden: true,
    name: "Born to Rot, Forced to Work",
    price: 27.99,
    emoji: "💀",
    image: "images/p/black-front-69ffae86211c1.webp",
    images: [
      "images/p/black-front-6a008eff6f6f3.webp",
      "images/p/black-left-front-6a008eff6f924.webp",
      "images/p/black-front-and-back-6a008eff6fb2d.webp",
      "images/p/black-back-6a008eff6f2e1.webp"
    ],
    description: "You didn't choose this life. This life chose you, handed you an alarm clock, and said 'good luck'. At least your shirt gets it.",
    variants: {
      Black: {
        S: "69ff0c10993dd4", M: "69ff0c10993e33", L: "69ff0c10993e99",
        XL: "69ff0c10993ee7", "2XL": "69ff0c10993f78", "3XL": "69ff0c10993fb4"
      }
    },
    defaultColor: "Black", availableColors: ["Black"]
  },
  {
    id: "prod_004",
    hidden: true,
    name: "I Support LGBTQ",
    price: 27.99,
    emoji: "🌈",
    image: "images/p/black-front-69ffacd6ece9e.webp",
    images: [
      "images/p/black-front-6a008edea0bbc.webp",
      "images/p/black-left-front-6a008edea10e9.webp",
      "images/p/black-front-and-back-6a008edea169f.webp",
      "images/p/black-back-6a008edea0447.webp"
    ],
    description: "Lips. Giant-Ass. Boobs. Toes. Quickie. You thought it was something else, didn't you? Wear it and watch people do a double take.",
    variants: {
      Black: {
        S: "69ff0c91846035", M: "69ff0c91846098", L: "69ff0c918460f9",
        XL: "69ff0c91846143", "2XL": "69ff0c91846197", "3XL": "69ff0c918461d6"
      }
    },
    defaultColor: "Black", availableColors: ["Black"]
  },
  {
    id: "prod_005",
    hidden: true,
    name: "I Support ADHD",
    price: 27.99,
    emoji: "🧠",
    image: "images/p/black-front-69ffada906fa2.webp",
    images: [
      "images/p/black-front-6a008e105cedc.webp",
      "images/p/black-left-front-6a008e105d4a9.webp",
      "images/p/black-front-and-back-6a008e105da3e.webp",
      "images/p/black-back-6a008e105c65f.webp"
    ],
    description: "Alcohol. Drugs. Horrible Sleep. Doomscrolling. Wait — you thought this was about something else? Either way, same energy.",
    variants: {
      Black: {
        S: "69ff0fe399fc64", M: "69ff0fe399fcc9", L: "69ff0fe399fd12",
        XL: "69ff0fe399fda8", "2XL": "69ff0fe399fde6", "3XL": "69ff0fe399fe31"
      }
    },
    defaultColor: "Black", availableColors: ["Black"]
  },
  {
    id: "prod_007",
    hidden: true,
    name: "Always on Some Bullshit",
    price: 27.99,
    emoji: "💩",
    image: "images/p/black-front-6a018ed977728.webp",
    images: [
      "images/p/black-front-6a018ed977728.webp",
      "images/p/black-front-6a018eadd8235.webp",
      "images/p/black-left-front-6a018eadd856b.webp",
      "images/p/black-front-and-back-6a018eadd878c.webp"
    ],
    description: "Not a phase. Not a bad week. A lifestyle. Professionally, chronically, spiritually — always on some bullshit.",
    variants: {
      Black: {
        S: "6a018dfe853c74", M: "6a018dfe853cd1", L: "6a018dfe853d27",
        XL: "6a018dfe853d77", "2XL": "6a018dfe853db2", "3XL": "6a018dfe853e02"
      }
    },
    defaultColor: "Black", availableColors: ["Black"]
  },
  {
    id: "prod_006",
    hidden: true,
    name: "AI Took My Job",
    price: 27.99,
    emoji: "🤖",
    image: "images/p/black-front-69ffadeab8075.webp",
    images: [
      "images/p/black-front-6a008cafc60e4.webp",
      "images/p/black-left-front-6a008cafc6698.webp",
      "images/p/black-front-and-back-6a008cafc6c54.webp",
      "images/p/black-back-6a008cafc59aa.webp"
    ],
    description: "It happened fast. One day you had a career, the next day a chatbot does it better and charges less. Wear your grief with dignity.",
    soldOutSizes: ["3XL"],
    variants: {
      Black: {
        S: "69ff10766f3868", M: "69ff10766f38d5", L: "69ff10766f3922",
        XL: "69ff10766f3968", "2XL": "69ff10766f39b7"
      }
    },
    defaultColor: "Black", availableColors: ["Black"]
  }
];

// Lets the server (api/checkout.js, api/webhook.js) read the same list.
if (typeof module !== 'undefined' && module.exports) { module.exports = PRODUCTS; }
