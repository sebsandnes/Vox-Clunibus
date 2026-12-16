const PRODUCTS = [
  {
    id: "par_taco_a",
    pair: "par_taco_b",
    name: "Jeg elsker taco (A)",
    pairName: "Jeg elsker taco",
    pairBlurb: "Norwegian for I love tacos. One shirt says it. The other one is the tacos.",
    price: 27.99,
    pairPrice: 54.99,
    emoji: "🌮",
    image: "images/mockups/par_taco_a-00-main.jpg",
    images: [
      "images/mockups/par_taco_a-00-main.jpg",
      "images/mockups/par_taco_a-01-front.jpg",
      "images/mockups/par_taco_a-02-back.jpg"
    ],
    description: "Norwegian for 'I love tacos'. One half of a matching pair. Works alone, works a lot better next to shirt B.",
    printful: { blank: 12, color: "White", design: "designs/taco_a.png" },
    variants: {
      White: { S: "par_taco_a_S", M: "par_taco_a_M", L: "par_taco_a_L", XL: "par_taco_a_XL", "2XL": "par_taco_a_2XL", "3XL": "par_taco_a_3XL" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_taco_b",
    pair: "par_taco_a",
    name: "Jeg elsker taco (B)",
    price: 27.99,
    emoji: "🌮",
    image: "images/mockups/par_taco_b-00-main.jpg",
    images: [
      "images/mockups/par_taco_b-00-main.jpg",
      "images/mockups/par_taco_b-01-front.jpg",
      "images/mockups/par_taco_b-02-back.jpg"
    ],
    description: "Two tacos. That is the whole shirt. The other half of the pair with shirt A.",
    printful: { blank: 12, color: "White", design: "designs/taco_b_v2.png" },
    variants: {
      White: { S: "par_taco_b_S", M: "par_taco_b_M", L: "par_taco_b_L", XL: "par_taco_b_XL", "2XL": "par_taco_b_2XL", "3XL": "par_taco_b_3XL" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_summer_a",
    pair: "par_summer_b",
    name: "I Wish Summer Lasted Longer",
    pairName: "I wish summer lasted longer",
    pairBlurb: "One of you says it. The other one is wearing the answer.",
    price: 27.99,
    pairPrice: 54.99,
    emoji: "☀️",
    image: "images/mockups/par_summer_a-00-main.jpg",
    images: [
      "images/mockups/par_summer_a-00-main.jpg",
      "images/mockups/par_summer_a-01-front.jpg",
      "images/mockups/par_summer_a-02-back.jpg"
    ],
    description: "A perfectly innocent wish. One half of a matching pair, and it only gets funny next to shirt B.",
    printful: { blank: 12, color: "White", design: "designs/summer_a.png" },
    variants: {
      White: { S: "par_summer_a_S", M: "par_summer_a_M", L: "par_summer_a_L", XL: "par_summer_a_XL", "2XL": "par_summer_a_2XL", "3XL": "par_summer_a_3XL" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_summer_b",
    pair: "par_summer_a",
    name: "I'm Summer",
    price: 27.99,
    emoji: "☀️",
    image: "images/mockups/par_summer_b-00-main.jpg",
    images: [
      "images/mockups/par_summer_b-00-main.jpg",
      "images/mockups/par_summer_b-01-front.jpg",
      "images/mockups/par_summer_b-02-back.jpg"
    ],
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    printful: { blank: 12, color: "White", design: "designs/summer_b.png" },
    variants: {
      White: { S: "par_summer_b_S", M: "par_summer_b_M", L: "par_summer_b_L", XL: "par_summer_b_XL", "2XL": "par_summer_b_2XL", "3XL": "par_summer_b_3XL" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "prod_001",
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
