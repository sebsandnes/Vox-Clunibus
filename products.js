// Variant ids are Fourthwall variant ids. They are sent to the Fourthwall checkout.
const PRODUCTS = [
  {
    id: "par_taco_a",
    pair: "par_taco_b",
    name: "Jeg elsker taco (A)",
    pairName: "Jeg elsker taco",
    lang: "nb",
    pairBlurb: "Norwegian for 'I love tacos'. A shirt about dinner. We can't see what else it would be.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/taco_a-0.webp",
    images: ["images/fw/taco_a-0.webp", "images/fw/taco_a-m1.webp", "images/fw/taco_a-m2.webp"],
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
    image: "images/fw/taco_b-0.webp",
    images: ["images/fw/taco_b-0.webp"],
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
    pairBlurb: "One of you misses the warm months. The other one happens to be called Summer.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/summer_a-0.webp",
    images: ["images/fw/summer_a-0.webp", "images/fw/summer_a-m1.webp", "images/fw/summer_a-m2.webp"],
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
    image: "images/fw/summer_b-0.webp",
    images: ["images/fw/summer_b-0.webp", "images/fw/summer_b-m1.webp", "images/fw/summer_b-m2.webp"],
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
    pairBlurb: "A shirt for people who appreciate good plumbing. And one for the tap.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/tap_a-0.webp",
    images: ["images/fw/tap_a-0.webp", "images/fw/tap_a-m1.webp", "images/fw/tap_a-m2.webp"],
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
    image: "images/fw/tap_b-0.webp",
    images: ["images/fw/tap_b-0.webp", "images/fw/tap_b-m1.webp", "images/fw/tap_b-m2.webp"],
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
    pairBlurb: "One of you loves restaurants. The other one is Out. Dinner sorted.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/eat_a-0.webp",
    images: ["images/fw/eat_a-0.webp", "images/fw/eat_a-m1.webp", "images/fw/eat_a-m2.webp"],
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
    image: "images/fw/eat_b-0.webp",
    images: ["images/fw/eat_b-0.webp", "images/fw/eat_b-m1.webp", "images/fw/eat_b-m2.webp"],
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
    pairBlurb: "A shirt about bad spending habits, and one for Money. Your accountant will understand.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/blow_a-0.webp",
    images: ["images/fw/blow_a-0.webp", "images/fw/blow_a-m1.webp", "images/fw/blow_a-m2.webp"],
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
    image: "images/fw/blow_b-0.webp",
    images: ["images/fw/blow_b-0.webp", "images/fw/blow_b-m1.webp", "images/fw/blow_b-m2.webp"],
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
    pairBlurb: "For the one who never finishes a DIY job, and the one who is always nearby.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/screw_a-0.webp",
    images: ["images/fw/screw_a-0.webp", "images/fw/screw_a-m1.webp", "images/fw/screw_a-m2.webp"],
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
    image: "images/fw/screw_b-0.webp",
    images: ["images/fw/screw_b-0.webp", "images/fw/screw_b-m1.webp", "images/fw/screw_b-m2.webp"],
    description: "The other half of the pair. Stand next to the mate wearing shirt A.",
    variants: {
      White: { S: "a9139873-9ff7-4dbc-bfa9-679bf8310208", M: "20aa2b17-822e-453a-b060-99a4e51f9785", L: "b4e0e11a-7630-4270-9f7e-17690fa0bcc1", XL: "47486083-6310-4dba-910d-9ad6cfde5adb", "2XL": "fe1bd932-4dca-4dc6-99af-d395dbe8309e", "3XL": "426276c9-1cab-4239-83bd-0302e9f0d57c" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_work_a", hidden: true,
    pair: "par_work_b",
    name: "I'm Hard at Work",
    pairName: "I'm hard at work",
    pairBlurb: "One of you is busy at the office. The other one happens to be called Work.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/work_a-0.webp",
    images: ["images/fw/work_a-0.webp", "images/fw/work_a-m1.webp", "images/fw/work_a-m2.webp"],
    variants: {
      White: { S: "48f958e7-b813-4aa5-9c8e-e080535eb7ec", M: "34c7d81a-8363-4cbe-9781-acc35fa93661", L: "596884a6-48a8-4118-b288-9b2430510572", XL: "6d943763-b7d3-4e12-81b2-700f2517d22b", "2XL": "90cce5ec-93c3-4080-a046-afadd4107079", "3XL": "842b3809-ed57-41d3-bb91-ae3857c5cb65" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_work_b", hidden: true,
    pair: "par_work_a",
    name: "I'm Work",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/work_b-0.webp",
    images: ["images/fw/work_b-0.webp", "images/fw/work_b-m1.webp", "images/fw/work_b-m2.webp"],
    variants: {
      White: { S: "65b672a6-7ae2-4845-9025-ef4c901573ad", M: "c0f99a86-91c4-4bb7-9f1d-411a746a7c54", L: "429edf18-202a-4d9c-a5a2-25b183b2d94f", XL: "818fa3f8-3fb5-44ab-ad72-e0ce02e9b9f3", "2XL": "d4d9f31e-93f9-4633-957e-e2ae6f0a1168", "3XL": "feb62443-4fd5-4a0e-9b42-d15112c38620" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_pressure_a", hidden: true,
    pair: "par_pressure_b",
    name: "I'm Under Pressure",
    pairName: "I'm under pressure",
    pairBlurb: "One of you has a lot on at the moment. The other one happens to be called Pressure.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/pressure_a-0.webp",
    images: ["images/fw/pressure_a-0.webp", "images/fw/pressure_a-m1.webp", "images/fw/pressure_a-m2.webp"],
    variants: {
      White: { S: "4ca894e7-25f0-4f79-85ea-8726a004ae2b", M: "1fe2f073-40a3-4966-95cf-aa25261db281", L: "f51504e6-d6cd-4322-89a7-21a46bce6ce0", XL: "9a9e36c7-c33b-4846-b83a-ff38d6d91c01", "2XL": "7d9ff6e1-4d8c-47fc-9420-5a8c05a854f0", "3XL": "4c483bb7-959e-4103-b730-596fe10d5adf" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_pressure_b", hidden: true,
    pair: "par_pressure_a",
    name: "I'm Pressure",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/pressure_b-0.webp",
    images: ["images/fw/pressure_b-0.webp", "images/fw/pressure_b-m1.webp", "images/fw/pressure_b-m2.webp"],
    variants: {
      White: { S: "78e44511-38b4-4050-933e-edbcab60b7e7", M: "24cdd97a-2e6e-48f3-a95d-0f78e4a563d7", L: "97a6c40b-e65e-48bd-a6bf-85b3b0ccdcb0", XL: "fc6b9681-3445-4b54-bd54-faf61b09519a", "2XL": "97c35be1-a7be-432a-b831-f9772b918b14", "3XL": "66a4d94d-e8b4-42c3-b1d1-c8fdc19bc212" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_nailed_a",
    pair: "par_nailed_b",
    name: "I Nailed It",
    pairName: "I nailed it",
    pairBlurb: "One of you did a great job. The other one happens to be It.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/nailed_a-0.webp",
    images: ["images/fw/nailed_a-0.webp", "images/fw/nailed_a-m1.webp", "images/fw/nailed_a-m2.webp"],
    variants: {
      White: { S: "197f832e-706d-4dfa-b395-d69f70e0fc2f", M: "daa6edc2-b3f1-4928-8dbe-d090a0dc12c9", L: "91d07a1a-5a84-4122-bd79-7c39232ead45", XL: "540a3387-0c9e-49fd-ade9-82adb798e729", "2XL": "720eacd4-fe95-4165-9d7f-b056ae45b079", "3XL": "65c9302f-f537-4dde-8058-8f067d52911e" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_nailed_b",
    pair: "par_nailed_a",
    name: "I'm It",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/nailed_b-0.webp",
    images: ["images/fw/nailed_b-0.webp", "images/fw/nailed_b-m1.webp", "images/fw/nailed_b-m2.webp"],
    variants: {
      White: { S: "c58bb0ff-f314-45c4-90d9-26d8953b3d83", M: "1a54d894-00ce-4221-8713-6d88f1e3bc2f", L: "7ba2e0f9-0044-4b65-a6d6-f150a59fec29", XL: "04aa9fda-f9a6-4cba-aa1a-196dd0b8be43", "2XL": "5c64859e-0e43-4e46-8c0f-6cd99647d6b5", "3XL": "219e6018-eaf4-4ae8-9190-e963acc3d7e5" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_baggage_a", hidden: true,
    pair: "par_baggage_b",
    name: "I Come With Baggage",
    pairName: "I come with baggage",
    pairBlurb: "One of you never travels light. The other one happens to be called Baggage.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/baggage_a-0.webp",
    images: ["images/fw/baggage_a-0.webp", "images/fw/baggage_a-m1.webp", "images/fw/baggage_a-m2.webp"],
    variants: {
      White: { S: "6104eb4b-950e-414a-9d5e-e252621e8b3a", M: "b903dc4a-6405-40ad-8a81-77c6de8e4918", L: "194b1750-70dc-4f3b-9667-0cc3cbea9aa2", XL: "1c428fef-3325-4e59-aadf-3b7f1e68f0b6", "2XL": "065a7072-02cc-4aae-9203-4f053ceb9b1c", "3XL": "f35077ee-6a11-4d59-89dc-3e2ddd2ce699" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_baggage_b", hidden: true,
    pair: "par_baggage_a",
    name: "I'm Baggage",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/baggage_b-0.webp",
    images: ["images/fw/baggage_b-0.webp", "images/fw/baggage_b-m1.webp", "images/fw/baggage_b-m2.webp"],
    variants: {
      White: { S: "d579786f-3f84-4dd2-91fd-97d594398219", M: "6411f7cb-88fd-49f6-838a-ffd5718b8283", L: "0d365878-07ff-4d6c-9908-92aa03993531", XL: "554649d8-e917-4bb9-b238-939f4645caae", "2XL": "63a1af7d-28de-40df-9887-a148b3f6e014", "3XL": "a75333df-52a7-4dcb-bfd7-034b9cb7826f" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_charm_a", hidden: true,
    pair: "par_charm_b",
    name: "I Turn On the Charm",
    pairName: "I turn on the charm",
    pairBlurb: "One of you is good with people. The other one happens to be called the Charm.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/charm_a-0.webp",
    images: ["images/fw/charm_a-0.webp", "images/fw/charm_a-m1.webp", "images/fw/charm_a-m2.webp"],
    variants: {
      White: { S: "5aafbd2a-60a5-47f8-9fa3-d3ff5ecde15f", M: "3dbecf26-7dff-4194-aec0-7963bf8471f8", L: "08df9c6f-42e5-4ea1-9dce-99fa5db3678a", XL: "15e5241d-2534-4cd6-8393-bca07d1462fc", "2XL": "725a5f14-ec86-4e42-b324-e15d90408093", "3XL": "33b426c7-1dd6-4584-a752-11c219ab1fa3" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_charm_b", hidden: true,
    pair: "par_charm_a",
    name: "I'm the Charm",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/charm_b-0.webp",
    images: ["images/fw/charm_b-0.webp", "images/fw/charm_b-m1.webp", "images/fw/charm_b-m2.webp"],
    variants: {
      White: { S: "14169555-c56c-41f2-85b5-3365d9694079", M: "945b547f-cd88-4273-8dd5-20823370a4bc", L: "6bb59b8c-e576-4788-abe3-001f62dcbf9b", XL: "942051ff-4889-4842-9a5b-3578a8efbe5f", "2XL": "6eab641c-f2f5-4f1f-8352-3966ddb79a3b", "3XL": "ea727a56-34b7-4d00-ae7a-fd1d6e1ea304" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_handful_a", hidden: true,
    pair: "par_handful_b",
    name: "I Have My Hands Full",
    pairName: "I have my hands full",
    pairBlurb: "One of you is very busy. The other one is the reason.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/handful_a-0.webp",
    images: ["images/fw/handful_a-0.webp", "images/fw/handful_a-m1.webp", "images/fw/handful_a-m2.webp"],
    variants: {
      White: { S: "b805a555-2e81-48fb-a032-e07170a039fb", M: "4c7a36b8-8f13-49ba-895a-c5bb61ef5a44", L: "40cafef6-37fc-4315-a399-bf57d2c59e2f", XL: "ef32e2be-7ade-4212-b609-7471f1eb3423", "2XL": "438b1179-db75-448a-a043-ea5e01a4b186", "3XL": "f34f243f-64d3-4ccf-af35-e1677827917b" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_handful_b", hidden: true,
    pair: "par_handful_a",
    name: "I'm a Handful",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/handful_b-0.webp",
    images: ["images/fw/handful_b-0.webp", "images/fw/handful_b-m1.webp", "images/fw/handful_b-m2.webp"],
    variants: {
      White: { S: "21060eba-ae6f-43bb-a9b3-1dbd5bc65a8c", M: "73fe93e8-e018-476f-b145-ca030dc7c87a", L: "5942ee0a-54f1-4c89-9392-07e3fbbd2e92", XL: "54285ad9-171b-4271-8bd7-884569710ca3", "2XL": "8993a896-da76-4dbe-bcc3-b4842afb87a9", "3XL": "c503dbfb-cb42-4cf5-8acd-a9d618dda2be" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_close_a", hidden: true,
    pair: "par_close_b",
    name: "I'm Almost There",
    pairName: "I'm almost there",
    pairBlurb: "A shirt for the one who is always ready on time. And one for the one who is not.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/close_a-0.webp",
    images: ["images/fw/close_a-0.webp", "images/fw/close_a-m1.webp", "images/fw/close_a-m2.webp"],
    variants: {
      White: { S: "3a7a5c1f-7c58-45f0-8ec7-a1ef22f063cd", M: "6eaca2e2-cd91-4e1a-871d-8bc5c5347bdb", L: "3cfa18d1-da41-46a5-93ed-d1c041802d63", XL: "b61ac38a-75ca-4b90-976d-701539f01673", "2XL": "f9d44a9f-6b95-40d5-8da3-4e953618de27", "3XL": "91c61e35-56b6-4c7a-a002-cf6f8aa77d0b" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_close_b", hidden: true,
    pair: "par_close_a",
    name: "I'm Not Even Close",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/close_b-0.webp",
    images: ["images/fw/close_b-0.webp", "images/fw/close_b-m1.webp", "images/fw/close_b-m2.webp"],
    variants: {
      White: { S: "623ec7dc-03c0-42ef-bf9c-aa7fca570bff", M: "94d9a3d9-6a34-4489-b11d-af4a5a3f9f6c", L: "3615289c-48b2-4573-8689-d19ac0bc4a45", XL: "91d48283-1820-4baa-8519-a06fa7055bd1", "2XL": "1f394a41-3208-4154-b240-11e7cca08208", "3XL": "4beeebc2-9122-4db3-bb1c-6b40bf35f085" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_stari_a", hidden: true,
    pair: "par_stari_b",
    name: "Jeg står i det",
    pairName: "Jeg står i det",
    lang: "nb",
    pairBlurb: "Den ene holder ut. Den andre heter tilfeldigvis Det.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/stari_a-0.webp",
    images: ["images/fw/stari_a-0.webp", "images/fw/stari_a-m1.webp", "images/fw/stari_a-m2.webp"],
    variants: {
      White: { S: "c721d193-c816-4e32-b06c-3362a7f3bc02", M: "38f88cf2-777d-4fd7-b648-af94d0d0cdcb", L: "a644fa93-6c7d-4d12-bd28-6407628c151d", XL: "39ff636d-6b6a-4fe3-95c7-1af93c2b354e", "2XL": "66101638-3eef-4162-8a1c-11039db52411", "3XL": "b03a2fdc-2809-41d8-8ce0-19c950b20f51" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_stari_b", hidden: true,
    pair: "par_stari_a",
    name: "Jeg er Det",
    lang: "nb",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/stari_b-0.webp",
    images: ["images/fw/stari_b-0.webp", "images/fw/stari_b-m1.webp", "images/fw/stari_b-m2.webp"],
    variants: {
      White: { S: "fec75f76-68e0-42b2-8db2-e681fbeaddec", M: "b5217075-8c15-41ec-bc91-3db0138f4d7d", L: "5889dd3c-fadf-4f73-913c-91dc065017d7", XL: "6c9ed9c5-65d9-4e90-a1db-c06d47616691", "2XL": "b3aa4b97-6466-4203-a158-8d21a185670c", "3XL": "1633b82c-854d-4718-9f1d-39b7eaf5971d" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_snart_a", hidden: true,
    pair: "par_snart_b",
    name: "Jeg kommer snart",
    pairName: "Jeg kommer snart",
    lang: "nb",
    pairBlurb: "En skjorte til den som er på vei. Og én til den som ikke har gått hjemmefra ennå.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/snart_a-0.webp",
    images: ["images/fw/snart_a-0.webp", "images/fw/snart_a-m1.webp", "images/fw/snart_a-m2.webp"],
    variants: {
      White: { S: "2b3db423-69ea-488a-beca-3d2f86634df5", M: "0062f91f-daf1-4c3e-8d81-a1012f13d268", L: "231bc581-e833-4133-a120-31112d05406a", XL: "7d367340-94d0-449b-b36b-0ccbb5a55767", "2XL": "bd29ed14-260f-422f-8b2a-f769c8eba86b", "3XL": "588e1b96-3aa7-4b14-8ae7-19aa79347818" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_snart_b", hidden: true,
    pair: "par_snart_a",
    name: "Jeg er ikke i nærheten",
    lang: "nb",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/snart_b-0.webp",
    images: ["images/fw/snart_b-0.webp", "images/fw/snart_b-m1.webp", "images/fw/snart_b-m2.webp"],
    variants: {
      White: { S: "9ec69260-3f32-440e-8277-0acc52b69e53", M: "565c39a7-2b62-4758-b192-052421291660", L: "cfb9a9b6-196d-4df9-9009-b149517583fd", XL: "8bc41ad6-8530-40a8-99ba-e0c42ad93ae1", "2XL": "be634536-33dd-43fa-a8a7-362766721a5a", "3XL": "1c9533f4-cc3d-48bb-81ca-d75a1e99b721" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_scoret_a", hidden: true,
    pair: "par_scoret_b",
    name: "Jeg scoret",
    pairName: "Jeg scoret",
    lang: "nb",
    pairBlurb: "Den ene hadde en god kamp. Den andre er målet.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/scoret_a-0.webp",
    images: ["images/fw/scoret_a-0.webp", "images/fw/scoret_a-m1.webp", "images/fw/scoret_a-m2.webp"],
    variants: {
      White: { S: "d8279b8d-7227-4407-a4aa-ceff89cd3544", M: "edaed9d9-b42a-45d0-88c7-001ef88dcc2c", L: "3ac5a0df-640d-47f9-954d-c66bd2d60464", XL: "954d4c2f-2b57-4ec8-a9f9-000865e9930c", "2XL": "ac134c40-69b9-4cf1-8899-68ed4d11561d", "3XL": "cf62364f-f1f4-46e9-8b7c-e772d4fa3e91" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_scoret_b", hidden: true,
    pair: "par_scoret_a",
    name: "Jeg er Målet",
    lang: "nb",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/scoret_b-0.webp",
    images: ["images/fw/scoret_b-0.webp", "images/fw/scoret_b-m1.webp", "images/fw/scoret_b-m2.webp"],
    variants: {
      White: { S: "30db6346-0436-4abd-979d-921ac9a99bfb", M: "6d6d2c17-f5d2-493c-a8df-9a16deb6de8b", L: "269cc38e-0cde-40dd-bb7b-3ac2196f30da", XL: "66a0fb2f-2ac3-40fe-99fb-76cdb30e8fb3", "2XL": "a5bdafa4-ab3c-4041-88f9-21ed958a46ff", "3XL": "80f69645-01ef-40c4-8699-179557d67cdb" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_better_a", hidden: true,
    pair: "par_better_b",
    name: "I've Had Better",
    pairName: "I've had better",
    pairBlurb: "One of you has high standards. The other one happens to be called Better.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/better_a-0.webp",
    images: ["images/fw/better_a-0.webp", "images/fw/better_a-m1.webp", "images/fw/better_a-m2.webp"],
    variants: {
      White: { S: "5725de80-d358-4bd5-8f7f-8db88304da55", M: "ff1abff7-bb13-4f35-a07f-eb63740737cd", L: "260c69cd-2918-47d2-a9f5-28c574edd9e3", XL: "53d57896-c47c-447e-8e88-400c3e58dc52", "2XL": "21d1857a-5448-4f36-a932-a1a51b62c6e1", "3XL": "38b06552-02c6-4757-8e0a-2c60e043206d" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_better_b", hidden: true,
    pair: "par_better_a",
    name: "I'm Better",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/better_b-0.webp",
    images: ["images/fw/better_b-0.webp", "images/fw/better_b-m1.webp", "images/fw/better_b-m2.webp"],
    variants: {
      White: { S: "11646fdd-d7ae-4838-ad5b-37cf4ea439c6", M: "70be6e61-531c-4cf3-a59f-0c244311f8db", L: "224cb8fb-e4df-4521-8fe3-e4c700a0010a", XL: "7766ef95-4667-41d0-b7f4-b7f9d897c0d3", "2XL": "dd9bf02e-4ed8-4e7e-ac0a-8ed208c4176d", "3XL": "757ba973-4f99-472b-a7e2-63f6382eb98a" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_goals_a", hidden: true,
    pair: "par_goals_b",
    name: "I Smash Goals",
    pairName: "I smash goals",
    pairBlurb: "One of you is having a great season. The other one happens to be called Goals.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/goals_a-0.webp",
    images: ["images/fw/goals_a-0.webp", "images/fw/goals_a-m1.webp", "images/fw/goals_a-m2.webp"],
    variants: {
      White: { S: "e6eba1b6-6aa3-4354-866d-809f9b1b916a", M: "5182a8a1-b208-458e-a708-c170e024b8c1", L: "852ba277-d3f0-4d21-aabe-061576a80f93", XL: "2a4cd656-8d4f-4256-9502-383c53c312b4", "2XL": "f522b334-120a-4c55-b170-d9cfc9ba5495", "3XL": "1549d965-d0e2-4d6c-94c4-a01b8163618d" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_goals_b", hidden: true,
    pair: "par_goals_a",
    name: "I'm Goals",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/goals_b-0.webp",
    images: ["images/fw/goals_b-0.webp", "images/fw/goals_b-m1.webp", "images/fw/goals_b-m2.webp"],
    variants: {
      White: { S: "0e965517-a231-41b7-b789-90d065f91575", M: "10acc936-721d-43f7-90a3-e43bfdfd56ea", L: "d8da342b-a748-4907-a2d1-0389251219e4", XL: "f73756e7-3ac5-474d-9306-06cac88dbff6", "2XL": "955668a7-d6db-4393-918b-81dd708553a6", "3XL": "6b6181c6-0f62-4bc0-aea7-01b28b4ab9f9" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_bubbles_a", hidden: true,
    pair: "par_bubbles_b",
    name: "I Blow Bubbles",
    pairName: "I blow bubbles",
    pairBlurb: "One of you has a simple hobby. The other one happens to be called Bubbles.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/bubbles_a-0.webp",
    images: ["images/fw/bubbles_a-0.webp", "images/fw/bubbles_a-m1.webp", "images/fw/bubbles_a-m2.webp"],
    variants: {
      White: { S: "c80e8868-62a3-409a-b0fb-994221e81bc6", M: "add28ae3-a19b-41b9-a615-aa32c0d9a81b", L: "6793f853-a935-4c5a-b428-4a7cb60f2150", XL: "956573ec-e646-4dce-8da0-b6c9a88ad654", "2XL": "6254af99-3afc-4599-9718-a42c55fbb5e4", "3XL": "fda61ae1-9dba-424d-a1c9-a420345624cb" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_bubbles_b", hidden: true,
    pair: "par_bubbles_a",
    name: "I'm Bubbles",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/bubbles_b-0.webp",
    images: ["images/fw/bubbles_b-0.webp", "images/fw/bubbles_b-m1.webp", "images/fw/bubbles_b-m2.webp"],
    variants: {
      White: { S: "5c219e59-2e75-440c-9c4b-5a259a099e56", M: "6601f1d1-f757-4b58-b2d1-16f699d76a0e", L: "9d6d3b4f-d2e2-4ec8-98df-3ecf4c7bf8fd", XL: "cbe313fa-f5b4-4a31-925b-f934d34f8796", "2XL": "24e404c0-56d2-48f6-9032-6c994829d79f", "3XL": "cb4fd19e-bb25-48c5-803b-8095f4e2a80c" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_shotgun_a", hidden: true,
    pair: "par_shotgun_b",
    name: "I Ride Shotgun",
    pairName: "I ride shotgun",
    pairBlurb: "One of you always calls the front seat. The other one happens to be called Shotgun.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/shotgun_a-0.webp",
    images: ["images/fw/shotgun_a-0.webp", "images/fw/shotgun_a-m1.webp", "images/fw/shotgun_a-m2.webp"],
    variants: {
      White: { S: "77074b80-4742-4bae-b4c5-0a435803b415", M: "ff21f6a4-1230-4ae7-98af-3159bbdc2da3", L: "dc46d553-fe87-4dfc-9d38-5939a20a5981", XL: "7a4ef0e8-7bb2-4f20-81c7-622acc6bad69", "2XL": "1cbe4b57-7bbb-42d5-9ae6-8d91920f9e9d", "3XL": "b806ee54-1e85-40da-acc1-3ac11a1ea5bb" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_shotgun_b", hidden: true,
    pair: "par_shotgun_a",
    name: "I'm Shotgun",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/shotgun_b-0.webp",
    images: ["images/fw/shotgun_b-0.webp", "images/fw/shotgun_b-m1.webp", "images/fw/shotgun_b-m2.webp"],
    variants: {
      White: { S: "acea204d-6fcd-4358-a510-c991a6b68af2", M: "0ec9c777-e7ae-4321-9b35-4d7001ec8f18", L: "e3bf04b7-92ee-4be1-bd13-2f93730e6502", XL: "b541e0e9-fd76-4989-a8b3-f90ef1e8f89f", "2XL": "e90999db-c9dd-4d58-bdd1-c5ab8ebbedf7", "3XL": "29731073-4b65-4ea4-b8b2-d3a5e8f332af" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_sol_a", hidden: true,
    pair: "par_sol_b",
    name: "Jeg slikker sol",
    pairName: "Jeg slikker sol",
    lang: "nb",
    pairBlurb: "Den ene liker seg best i solveggen. Den andre heter tilfeldigvis Sol.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/sol_a-0.webp",
    images: ["images/fw/sol_a-0.webp", "images/fw/sol_a-m1.webp", "images/fw/sol_a-m2.webp"],
    variants: {
      White: { S: "3bde137f-7e0f-4c35-92b9-fa1c3aaba4dc", M: "2e7fe79a-fb5a-4aab-a62c-3af3e9cba457", L: "3cf18fe1-8b93-4ff4-9d84-b73435ba32e7", XL: "fad18a75-e427-48d8-a153-989a0bc79d86", "2XL": "21d66001-a926-420f-b1ee-d00305498af7", "3XL": "ffd15416-bd99-42d2-b5a8-e8861f9d2f1a" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_sol_b", hidden: true,
    pair: "par_sol_a",
    name: "Jeg er Sol",
    lang: "nb",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 25.00,
    priceBySize: { "2XL": 27.00, "3XL": 29.00 },
    image: "images/fw/sol_b-0.webp",
    images: ["images/fw/sol_b-0.webp", "images/fw/sol_b-m1.webp", "images/fw/sol_b-m2.webp"],
    variants: {
      White: { S: "c621a85e-f0fe-48a8-bf41-86bf2a8bf882", M: "0ddd517d-736d-4f1b-bf63-2f942a8fca36", L: "0c0ad4ef-4f70-4093-905a-5e1174a24388", XL: "c5a98c98-0b10-44a1-8715-d63526c57d53", "2XL": "e851bd41-6509-4168-89ee-6f3f7aa4279a", "3XL": "0a22fe92-82ce-4dbd-a6e0-c653395fc1dd" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_bedok_a",
    lang: "nb",
    name: "Jeg strøk i Bedøk",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/bedok_a-0.webp",
    images: ["images/fw/bedok_a-0.webp", "images/fw/bedok_a-m1.webp", "images/fw/bedok_a-m2.webp"],
    description: "Norwegian for 'I failed business economics'. For everyone who walked out of that exam and knew.",
    variants: {
      White: { S: "0e12832a-e783-4f7b-b68e-79d6a29370f7", M: "9aae8936-7c36-43b3-954f-a29519774481", L: "eadf8885-b0d1-436c-af75-c59f16116e23", XL: "1f30379b-5b64-4679-be21-529b83eafb35", "2XL": "9dcd2abe-c1d3-4d15-9859-a3655907bdfa", "3XL": "6524de92-330f-4555-a0fa-3c8a47645ab7" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_bedok_b",
    lang: "nb",
    name: "Jeg fikk A i Bedøk",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/bedok_b-0.webp",
    images: ["images/fw/bedok_b-0.webp", "images/fw/bedok_b-m1.webp", "images/fw/bedok_b-m2.webp"],
    description: "Norwegian for 'I got an A in business economics (stop whining)'. For the one who thought the exam was fine.",
    variants: {
      White: { S: "183f797f-a4ad-4bfd-a90a-b9c084d83642", M: "e7739933-18c2-41a6-bcae-a4c3eeed83ea", L: "a9e1d30f-01e9-4e63-a8b8-3ed1f89d2826", XL: "4d96fc7a-3dbb-4839-8a4b-2f483d01a798", "2XL": "32477964-fe76-4fa1-9609-5425c29ac661", "3XL": "ad240669-d58b-4227-8b5c-94fdea5fb72b" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_jealous",
    name: "I'm Not Jealous",
    description: "A calm and reasonable shirt. The small print says otherwise.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/jealous-0.webp",
    images: ["images/fw/jealous-0.webp", "images/fw/jealous-m1.webp", "images/fw/jealous-m2.webp"],
    variants: {
      White: { S: "ec3f12b7-d848-4a78-b222-0dd97c4711f5", M: "96ccc033-cc44-452b-a1e1-4bd17774eeae", L: "c73d1696-58e9-414a-a483-050da190a875", XL: "b1b6a043-d094-4a09-aba8-d841a7095517", "2XL": "cf2be9b6-50da-44eb-9648-62e416ca834c", "3XL": "f9202396-5e7d-42dd-9785-07c9c9d32058" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_sixfoot",
    name: "I'm 6'0 on the Apps",
    description: "For everyone who is a little taller online.",
    price: 24.99,
    priceBySize: { "2XL": 26.99, "3XL": 28.99 },
    image: "images/fw/sixfoot-0.webp",
    images: ["images/fw/sixfoot-0.webp", "images/fw/sixfoot-m1.webp", "images/fw/sixfoot-m2.webp"],
    variants: {
      White: { S: "01fb64cc-2fbd-4a49-9c5f-54bf17022479", M: "f1d41396-4b1b-4b2a-aac7-26bbdc125e3d", L: "6e110d81-d085-4e34-afca-8062f09044b4", XL: "5a3c5b10-2da1-4517-b081-bd431b1b9ed5", "2XL": "e58ac369-71b6-47b7-8c71-a405c95ab1ba", "3XL": "21286417-6ddc-45f2-801e-469df59af5b3" }
    },
    defaultColor: "White", availableColors: ["White"]
  }
];

// Lets the server (api/og.js) and the checks read the same list.
if (typeof module !== 'undefined' && module.exports) { module.exports = PRODUCTS; }

// Two single shirts that open the front page for a while, in place of a pair.
// Only for visitors in the given country, and only until the given date.
const FEATURED = {
  ask: "bedok",   // shown first only for links with ?p=bedok. Remove this line to show them to every Norwegian visitor.
  ids: ["par_bedok_a", "par_bedok_b"],
  country: "NO",
  until: "2027-01-15",
  title: "Bedøk 2026",
  blurb: "Sensuren kommer 22. desember. Velg skjorte etter karakter.",
  buttons: ["Jeg strøk", "Jeg fikk A"]
};
