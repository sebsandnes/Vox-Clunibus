// Variant ids are Fourthwall variant ids. They are sent to the Fourthwall checkout.
const PRODUCTS = [
  {
    id: "par_taco_a",
    pair: "par_taco_b",
    name: "Jeg elsker taco (A)",
    pairName: "Jeg elsker taco",
    lang: "nb",
    pairBlurb: "Norwegian for I love tacos.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    emoji: "🌮",
    image: "images/fw/taco_a-0.webp",
    images: ["images/fw/taco_a-0.webp", "images/fw/taco_a-m1.webp", "images/fw/taco_a-m2.webp", "images/fw/taco_a-1.webp"],
    description: "Norwegian for 'I love tacos'. One half of a matching pair. Works alone, works a lot better next to shirt B.",
    variants: {
      White: { S: "16f15074-0305-41d5-ad29-65a5996ea6a1", M: "480343fc-d183-43ad-9b28-99da3c2df647", L: "c7d23df2-36a2-4d2f-aa14-5e2a517ed65f", XL: "b85e160f-0f24-4474-93b3-c5e59afdbe34", "2XL": "717807b8-b887-4afa-a788-f1beb854915d", "3XL": "5513799a-c157-4945-8b22-42318ec4617f" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_taco_b",
    pair: "par_taco_a",
    name: "Jeg elsker taco (B)",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    emoji: "🌮",
    image: "images/fw/taco_b-0.webp",
    images: ["images/fw/taco_b-0.webp", "images/fw/taco_b-1.webp"],
    description: "Two tacos. That is the whole shirt. The other half of the pair with shirt A.",
    variants: {
      White: { S: "238caec6-03d2-438a-8f50-ba9541091e76", M: "aab9c21e-04b9-41d1-ae86-6cd4d2a1e3e9", L: "c936cedf-0382-416a-b382-ff3effa21a22", XL: "5b3a05f3-80d2-45d4-a76e-37eeaaa5dbb2", "2XL": "1bfad24d-754d-4d41-801b-4841a23420f4", "3XL": "34f97611-29e5-4fa2-ac8e-19e89e8657b8" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_summer_a",
    pair: "par_summer_b",
    name: "I Wish Summer Lasted Longer",
    pairName: "I wish summer lasted longer",
    pairBlurb: "One of you says it. The other one is wearing the answer.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    emoji: "☀️",
    image: "images/fw/summer_a-0.webp",
    images: ["images/fw/summer_a-0.webp", "images/fw/summer_a-m1.webp", "images/fw/summer_a-m2.webp", "images/fw/summer_a-1.webp"],
    description: "A perfectly innocent wish. One half of a matching pair, and it only gets funny next to shirt B.",
    variants: {
      White: { S: "ab962217-da0d-4ffa-ae93-6555bad4267d", M: "4fb86734-273b-4fa9-b028-06e26069bcb2", L: "45f9b29c-d05e-4944-8c98-4c7bb47151f2", XL: "bbd9ad22-1fd6-4eb6-b00f-88ebba1495e3", "2XL": "e4617215-cf28-43ae-8854-fda694f2d699", "3XL": "10a45418-f18a-47a0-80a1-6da3f90a94f6" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_summer_b",
    pair: "par_summer_a",
    name: "I'm Summer",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    emoji: "☀️",
    image: "images/fw/summer_b-0.webp",
    images: ["images/fw/summer_b-0.webp", "images/fw/summer_b-m1.webp", "images/fw/summer_b-m2.webp", "images/fw/summer_b-1.webp"],
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    variants: {
      White: { S: "8f8ea391-5d63-4413-8fac-360c6e6b8687", M: "dc3f4923-5e20-4e2b-a059-e10c01be0b34", L: "923bab04-cb66-4cab-a73e-5d18ad27863b", XL: "e7ef41a1-807d-452f-b12c-a154d2c86413", "2XL": "62069c67-d52e-454f-9bc5-27a50647cf65", "3XL": "87f22c9d-27fa-4fd0-8cbe-141109914edc" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_tap_a",
    pair: "par_tap_b",
    name: "I'd Tap That",
    pairName: "I'd tap that",
    pairBlurb: "One of you says it. The other one is wearing the answer.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    emoji: "👕",
    image: "images/fw/tap_a-0.webp",
    images: ["images/fw/tap_a-0.webp", "images/fw/tap_a-m1.webp", "images/fw/tap_a-m2.webp", "images/fw/tap_a-1.webp"],
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    variants: {
      White: { S: "c678e128-e232-45c5-89a5-58b980abe3f9", M: "178b8ec2-bcfc-4b66-9734-d05294cc264d", L: "a079e66f-1296-4d97-86a7-196c7f4b1e2c", XL: "9499e7bb-56a7-4802-81df-4f3062eea83c", "2XL": "2f117e3d-a4b9-405b-af4e-25fa9241fcf8", "3XL": "ec85824d-ace2-428b-a287-308cf97b11e2" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_tap_b",
    pair: "par_tap_a",
    name: "I'm That",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    emoji: "👕",
    image: "images/fw/tap_b-0.webp",
    images: ["images/fw/tap_b-0.webp", "images/fw/tap_b-m1.webp", "images/fw/tap_b-m2.webp", "images/fw/tap_b-1.webp"],
    description: "The other half of the pair. Stand next to the mate wearing shirt A.",
    variants: {
      White: { S: "547fa60b-5e57-4a07-b416-01e09334b70f", M: "9467c903-99ab-409e-b6f8-081e008e1000", L: "4d5ff6be-199b-4860-841c-6a8fc044915b", XL: "aaeff11f-611f-4865-9dee-007f08477981", "2XL": "56eb736d-7bcf-4c53-8e37-1448af36a835", "3XL": "854082e4-9e09-4221-aa97-0db092d431c2" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_eat_a",
    pair: "par_eat_b",
    name: "I Love Eating Out",
    pairName: "I love eating out",
    pairBlurb: "One of you says it. The other one is wearing the answer.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    emoji: "👕",
    image: "images/fw/eat_a-0.webp",
    images: ["images/fw/eat_a-0.webp", "images/fw/eat_a-m1.webp", "images/fw/eat_a-m2.webp", "images/fw/eat_a-1.webp"],
    description: "A man who enjoys a good restaurant. One half of a matching pair with shirt B.",
    variants: {
      White: { S: "e78e77db-9c27-47a8-9d31-5962b361656d", M: "f1ed0365-d52d-4d4b-bd96-b76f637cbeda", L: "13d97136-db1a-482e-9bc8-516d82b2bb43", XL: "d955c6cf-9f85-467a-aa36-41fbde5643d0", "2XL": "9f11ade6-0ef8-4f6b-8fb9-8d442febd777", "3XL": "4d946bb7-fbf5-41a9-b380-26bcbaeeaffa" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_eat_b",
    pair: "par_eat_a",
    name: "I'm Out",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    emoji: "👕",
    image: "images/fw/eat_b-0.webp",
    images: ["images/fw/eat_b-0.webp", "images/fw/eat_b-m1.webp", "images/fw/eat_b-m2.webp", "images/fw/eat_b-1.webp"],
    description: "The other half of the pair. Stand next to the mate wearing shirt A.",
    variants: {
      White: { S: "aea2ac0a-0722-4824-983a-bbac68ea4c64", M: "4becbab6-5881-476e-95be-91f68046a753", L: "d9ecddf2-2fba-485c-966b-494f7d6f511f", XL: "02b0564e-6616-4b96-bd63-860d60b7e1c3", "2XL": "3291d444-fb77-43ba-a321-493aa9ce22bd", "3XL": "2c88fa51-e658-4728-aac1-c95ceb347a3e" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_blow_a",
    pair: "par_blow_b",
    name: "I Blow Money",
    pairName: "I blow money",
    pairBlurb: "One of you says it. The other one is wearing the answer.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    emoji: "👕",
    image: "images/fw/blow_a-0.webp",
    images: ["images/fw/blow_a-0.webp", "images/fw/blow_a-m1.webp", "images/fw/blow_a-m2.webp", "images/fw/blow_a-1.webp"],
    description: "Bad with a budget. One half of a matching pair, and it only gets funny next to shirt B.",
    variants: {
      White: { S: "49284a54-4fcb-4ef5-9e97-e479dfa9e1cf", M: "c3898cd5-9da8-4167-b064-29c67c1e9ace", L: "a91c0c28-8ae5-4273-a25b-48d2666c1b90", XL: "1380290b-e7e2-4985-b93c-44e71bda1013", "2XL": "d525e0ec-5c67-49a9-b8c9-ca2384961a68", "3XL": "11c0b6e1-eb89-492d-8d7e-6ee96d970d6a" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_blow_b",
    pair: "par_blow_a",
    name: "I'm Money",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    emoji: "👕",
    image: "images/fw/blow_b-0.webp",
    images: ["images/fw/blow_b-0.webp", "images/fw/blow_b-m1.webp", "images/fw/blow_b-m2.webp", "images/fw/blow_b-1.webp"],
    description: "The other half of the pair. Stand next to the mate wearing shirt A.",
    variants: {
      White: { S: "aac51944-1674-461f-a91a-e136744792dc", M: "39d8062e-bbd4-46c4-8685-ecf142905df2", L: "58089d26-a85c-400e-af23-526c47a1bb75", XL: "f156b917-e398-4856-9669-36805c9bd1ca", "2XL": "ec091885-fc94-4cb3-bce5-5ace7bc1a28c", "3XL": "3fa509c2-2fe1-47b9-a331-4e4c39eb3077" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_screw_a",
    pair: "par_screw_b",
    name: "I Screw Around",
    pairName: "I screw around",
    pairBlurb: "One of you says it. The other one is wearing the answer.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    emoji: "👕",
    image: "images/fw/screw_a-0.webp",
    images: ["images/fw/screw_a-0.webp", "images/fw/screw_a-m1.webp", "images/fw/screw_a-m2.webp", "images/fw/screw_a-1.webp"],
    description: "Not a serious person. One half of a matching pair with shirt B.",
    variants: {
      White: { S: "793e4998-f29a-477b-956c-142c86adb198", M: "34a4e7c4-cce2-4e03-8d99-7c4bee7cecd9", L: "d7aee289-6195-4dac-9e02-e136bcec3fca", XL: "6f5a5540-e98d-4998-8f3e-2aef596a3814", "2XL": "bb8461e9-5f2e-487e-aa92-32e467673f2d", "3XL": "f2761fe8-194b-42b4-bc93-1a3002a43e12" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_screw_b",
    pair: "par_screw_a",
    name: "I'm Around",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    emoji: "👕",
    image: "images/fw/screw_b-0.webp",
    images: ["images/fw/screw_b-0.webp", "images/fw/screw_b-m1.webp", "images/fw/screw_b-m2.webp", "images/fw/screw_b-1.webp"],
    description: "The other half of the pair. Stand next to the mate wearing shirt A.",
    variants: {
      White: { S: "a9139873-9ff7-4dbc-bfa9-679bf8310208", M: "20aa2b17-822e-453a-b060-99a4e51f9785", L: "b4e0e11a-7630-4270-9f7e-17690fa0bcc1", XL: "47486083-6310-4dba-910d-9ad6cfde5adb", "2XL": "fe1bd932-4dca-4dc6-99af-d395dbe8309e", "3XL": "426276c9-1cab-4239-83bd-0302e9f0d57c" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_bedok_a",
    name: "Jeg strøk i Bedøk",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    emoji: "👕",
    image: "images/fw/bedok_a-0.webp",
    images: ["images/fw/bedok_a-0.webp", "images/fw/bedok_a-m1.webp", "images/fw/bedok_a-m2.webp", "images/fw/bedok_a-1.webp"],
    description: "Norwegian for 'I failed business economics'. For everyone who walked out of that exam and knew.",
    variants: {
      White: { S: "0e12832a-e783-4f7b-b68e-79d6a29370f7", M: "9aae8936-7c36-43b3-954f-a29519774481", L: "eadf8885-b0d1-436c-af75-c59f16116e23", XL: "1f30379b-5b64-4679-be21-529b83eafb35", "2XL": "9dcd2abe-c1d3-4d15-9859-a3655907bdfa", "3XL": "6524de92-330f-4555-a0fa-3c8a47645ab7" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_bedok_b",
    name: "Jeg fikk A i Bedøk",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    emoji: "👕",
    image: "images/fw/bedok_b-0.webp",
    images: ["images/fw/bedok_b-0.webp", "images/fw/bedok_b-m1.webp", "images/fw/bedok_b-m2.webp", "images/fw/bedok_b-1.webp"],
    description: "Norwegian for 'I got an A in business economics (stop whining)'. For the one who thought the exam was fine.",
    variants: {
      White: { S: "183f797f-a4ad-4bfd-a90a-b9c084d83642", M: "e7739933-18c2-41a6-bcae-a4c3eeed83ea", L: "a9e1d30f-01e9-4e63-a8b8-3ed1f89d2826", XL: "4d96fc7a-3dbb-4839-8a4b-2f483d01a798", "2XL": "32477964-fe76-4fa1-9609-5425c29ac661", "3XL": "ad240669-d58b-4227-8b5c-94fdea5fb72b" }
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

// Two single shirts that open the front page for a while, in place of a pair.
// Only for visitors in the given country, and only until the given date.
const FEATURED = {
  ids: ["par_bedok_a", "par_bedok_b"],
  country: "NO",
  until: "2027-01-15",
  title: "Bedøk 2026",
  blurb: "Sensuren kommer 22. desember. Velg skjorte etter karakter.",
  buttons: ["Jeg strøk", "Jeg fikk A"]
};
