// Variant ids are Fourthwall variant ids. They are sent to the Fourthwall checkout.
const PRODUCTS = [
  {
    id: "par_taco_a",
    pair: "par_taco_b",
    name: "Jeg elsker taco (A)",
    pairName: "Jeg elsker taco",
    pairBlurb: "Norwegian for I love tacos.",
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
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
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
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
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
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
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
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
    id: "par_tap_a",
    pair: "par_tap_b",
    name: "I'd Tap That",
    pairName: "I'd tap that",
    pairBlurb: "One of you says it. The other one is wearing the answer.",
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
    emoji: "👕",
    image: "images/fw/tap_a-0.webp",
    images: ["images/fw/tap_a-0.webp", "images/fw/tap_a-1.webp"],
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    variants: {
      White: { S: "7251ad63-682a-4b9d-afb9-db9b431d5ce6", M: "51d9e787-5973-4e36-9c61-ebda39dfb918", L: "cf917b4d-bf2e-47ff-a6c6-af814fa7db44", XL: "c8d39a1c-aa70-4ef9-9461-9cd02c03461e", "2XL": "458a41c3-b90f-439d-85b2-201e89beb7c9", "3XL": "db5dea67-6d61-4854-ab27-f6de7b3562fc" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_tap_b",
    pair: "par_tap_a",
    name: "I'm That",
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
    emoji: "👕",
    image: "images/fw/tap_b-0.webp",
    images: ["images/fw/tap_b-0.webp", "images/fw/tap_b-1.webp"],
    description: "The other half of the pair. Stand next to the mate wearing shirt A.",
    variants: {
      White: { S: "2d346ea8-537a-4796-b9ff-53eb093525c6", M: "b4c926a8-9ded-4a97-8f56-4e3fe8f0d4e9", L: "eb04afa1-20a3-40e9-b628-dc4afa1f2e13", XL: "c7ae1d35-4592-41d5-af0b-e3b31f7ba0f8", "2XL": "fad22557-b57a-4f5d-9b9a-e5b473e317b6", "3XL": "cdc3d468-eba4-44a7-baad-bfcb36c96943" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_eat_a",
    pair: "par_eat_b",
    name: "I Love Eating Out",
    pairName: "I love eating out",
    pairBlurb: "One of you says it. The other one is wearing the answer.",
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
    emoji: "👕",
    image: "images/fw/eat_a-0.webp",
    images: ["images/fw/eat_a-0.webp", "images/fw/eat_a-1.webp"],
    description: "A man who enjoys a good restaurant. One half of a matching pair with shirt B.",
    variants: {
      White: { S: "ac576e14-73b7-482c-afc7-d255abaa05e7", M: "46320bf1-d97d-445a-8d3c-b49bb2bcff78", L: "463568ea-da17-4c88-bfba-a6ab3e3bd340", XL: "75404e28-2314-4d79-a65c-e99fcbc982f6", "2XL": "784e2c10-bfcd-48df-8fa9-6b54589326a6", "3XL": "05c8a705-7149-49c5-9ff2-f88f54b22b58" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_eat_b",
    pair: "par_eat_a",
    name: "I'm Out",
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
    emoji: "👕",
    image: "images/fw/eat_b-0.webp",
    images: ["images/fw/eat_b-0.webp", "images/fw/eat_b-1.webp"],
    description: "The other half of the pair. Stand next to the mate wearing shirt A.",
    variants: {
      White: { S: "7a791756-ce14-4fdb-82ef-6db8165c2876", M: "517289fb-c068-4d00-87dd-bba961f82f69", L: "7e539e23-b793-40d8-9fb4-63e0ef5c4e7e", XL: "6b11d034-5717-4c46-b655-01d1510fa72b", "2XL": "47d48a25-c3f9-472d-bb19-0ff9818378c3", "3XL": "e270efe9-d94d-41b3-9dee-3deb00b754fc" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_blow_a",
    pair: "par_blow_b",
    name: "I Blow Money",
    pairName: "I blow money",
    pairBlurb: "One of you says it. The other one is wearing the answer.",
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
    emoji: "👕",
    image: "images/fw/blow_a-0.webp",
    images: ["images/fw/blow_a-0.webp", "images/fw/blow_a-1.webp"],
    description: "Bad with a budget. One half of a matching pair, and it only gets funny next to shirt B.",
    variants: {
      White: { S: "98260603-1e92-4999-8ef9-533ac723c8f3", M: "ad4bdb60-022e-4f1d-84ce-6dbd1fd18b87", L: "7b152037-2865-4c80-b454-28c4db7fd99d", XL: "8468721a-875d-4dda-825e-40afe485c079", "2XL": "9c5ff8f4-8469-49e4-9d73-a6d52b8aa0b6", "3XL": "959e2b33-7a58-432f-9fab-2416fc56afbf" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_blow_b",
    pair: "par_blow_a",
    name: "I'm Money",
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
    emoji: "👕",
    image: "images/fw/blow_b-0.webp",
    images: ["images/fw/blow_b-0.webp", "images/fw/blow_b-1.webp"],
    description: "The other half of the pair. Stand next to the mate wearing shirt A.",
    variants: {
      White: { S: "0896da74-8cae-4167-a6a5-f0ecdbfa2607", M: "514eef95-04bc-4bd5-8dff-8f59e19a260c", L: "0df1b214-1b92-4f29-bbe0-f62d5c8569be", XL: "273c3e4a-6090-4a50-a0e6-242447eeac50", "2XL": "d23da50f-16b4-4bee-b5c1-5893cd952bf6", "3XL": "5a594dd6-adac-4097-8592-2a56f0ff645c" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_screw_a",
    pair: "par_screw_b",
    name: "I Screw Around",
    pairName: "I screw around",
    pairBlurb: "One of you says it. The other one is wearing the answer.",
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
    emoji: "👕",
    image: "images/fw/screw_a-0.webp",
    images: ["images/fw/screw_a-0.webp", "images/fw/screw_a-1.webp"],
    description: "Not a serious person. One half of a matching pair with shirt B.",
    variants: {
      White: { S: "796effd7-f0da-405c-bd97-20ad4112777c", M: "1b44c721-52bd-4d57-be03-525fb92cc397", L: "ff74243b-9116-4f55-a150-a213ab4e7aeb", XL: "e625a4df-3d79-4d92-bf21-ccef9f6f456d", "2XL": "26f14f2d-b902-4049-bb65-19e0020a5096", "3XL": "29c6a2f3-4a28-42b5-82cd-1bb97342ef70" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_screw_b",
    pair: "par_screw_a",
    name: "I'm Around",
    price: 23.99,
    priceBySize: { "2XL": 25.99, "3XL": 27.99 },
    emoji: "👕",
    image: "images/fw/screw_b-0.webp",
    images: ["images/fw/screw_b-0.webp", "images/fw/screw_b-1.webp"],
    description: "The other half of the pair. Stand next to the mate wearing shirt A.",
    variants: {
      White: { S: "dae70224-625c-4a38-8583-68211d800e1b", M: "70acd3b8-b590-46cf-820f-453877a2ae3e", L: "eddc95ae-5eeb-43a4-be8e-248b0d49ff2b", XL: "b50b4b6e-66a6-4b9e-937d-55081077e179", "2XL": "8cc19533-3ccb-4bfe-9fba-6d74697b899f", "3XL": "e8f77da2-3b2a-4708-94d8-04805a201435" }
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
