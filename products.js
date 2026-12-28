// Variant ids are Fourthwall variant ids. They are sent to the Fourthwall checkout.
const PRODUCTS = [
  {
    id: "par_taco_a",
    pair: "par_taco_b",
    name: "Jeg elsker taco (A)",
    pairName: "Jeg elsker taco",
    lang: "nb",
    pairBlurb: "Norwegian for 'I love tacos'. A shirt about dinner. We can't see what else it would be.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/screw_b-0.webp",
    images: ["images/fw/screw_b-0.webp", "images/fw/screw_b-m1.webp", "images/fw/screw_b-m2.webp"],
    description: "The other half of the pair. Stand next to the mate wearing shirt A.",
    variants: {
      White: { S: "a9139873-9ff7-4dbc-bfa9-679bf8310208", M: "20aa2b17-822e-453a-b060-99a4e51f9785", L: "b4e0e11a-7630-4270-9f7e-17690fa0bcc1", XL: "47486083-6310-4dba-910d-9ad6cfde5adb", "2XL": "fe1bd932-4dca-4dc6-99af-d395dbe8309e", "3XL": "426276c9-1cab-4239-83bd-0302e9f0d57c" }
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/nailed_b-0.webp",
    images: ["images/fw/nailed_b-0.webp", "images/fw/nailed_b-m1.webp", "images/fw/nailed_b-m2.webp"],
    variants: {
      White: { S: "c58bb0ff-f314-45c4-90d9-26d8953b3d83", M: "1a54d894-00ce-4221-8713-6d88f1e3bc2f", L: "7ba2e0f9-0044-4b65-a6d6-f150a59fec29", XL: "04aa9fda-f9a6-4cba-aa1a-196dd0b8be43", "2XL": "5c64859e-0e43-4e46-8c0f-6cd99647d6b5", "3XL": "219e6018-eaf4-4ae8-9190-e963acc3d7e5" }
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
    price: 23.57, // not changed with the others: the rate is read from this shirt, see api/prices.js
    priceBySize: { "2XL": 25.57, "3XL": 27.57 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/better_b-0.webp",
    images: ["images/fw/better_b-0.webp", "images/fw/better_b-m1.webp", "images/fw/better_b-m2.webp"],
    variants: {
      White: { S: "11646fdd-d7ae-4838-ad5b-37cf4ea439c6", M: "70be6e61-531c-4cf3-a59f-0c244311f8db", L: "224cb8fb-e4df-4521-8fe3-e4c700a0010a", XL: "7766ef95-4667-41d0-b7f4-b7f9d897c0d3", "2XL": "dd9bf02e-4ed8-4e7e-ac0a-8ed208c4176d", "3XL": "757ba973-4f99-472b-a7e2-63f6382eb98a" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  // The second shirt is printed on the back, with an arrow pointing down. backPrint says so on the shirt page.
  {
    id: "par_cake_a",
    pair: "par_cake_b",
    name: "I Love Cake",
    pairName: "I love cake",
    pairBlurb: "One of you loves cake. The other one has to turn around.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/cake_a-0.webp",
    images: ["images/fw/cake_a-0.webp", "images/fw/cake_a-m1.webp", "images/fw/cake_a-m2.webp"],
    variants: {
      White: { S: "6d7e9877-ec7d-4865-aadd-043914c04e97", M: "b5ec09b4-b258-4ff3-8062-1707466914a1", L: "2debe696-a114-4254-8f62-eb751942bea2", XL: "f4d5cadb-6ace-4aef-bc70-ff5ecb162a19", "2XL": "79c82b49-c778-4cd8-a692-7f32d30f090d", "3XL": "9876d3ef-4e06-4781-9c5a-0041a0b35cf9" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_cake_b",
    pair: "par_cake_a",
    name: "Freshly Baked",
    backPrint: true,
    description: "The other half of the pair. Walk in front of the person wearing shirt A.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/cake_b-0.webp",
    images: ["images/fw/cake_b-0.webp", "images/fw/cake_b-m1.webp", "images/fw/cake_b-m2.webp"],
    variants: {
      White: { S: "7f83d9c2-9fff-42e5-8c0a-8163df9a0af6", M: "bdae3056-c462-4fed-928a-94d4be7e542a", L: "59aeb645-6f7d-45de-93b3-5289dac4d96f", XL: "2f856539-e363-403d-a980-b81b66312a71", "2XL": "a7dcc83b-5f18-4702-99ba-4ae46c0cbaac", "3XL": "30f3e269-8164-4a67-81aa-a96967bb761f" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  // Three shirts want dessert and one is dessert: they all share par_dessert_b.
  {
    id: "par_legday_a",
    pair: "par_legday_b",
    name: "I Never Skip Leg Day",
    pairName: "I never skip leg day",
    pairBlurb: "One of you takes training seriously. The other one has to turn around.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/legday_a-0.webp",
    images: ["images/fw/legday_a-0.webp", "images/fw/legday_a-m1.webp", "images/fw/legday_a-m2.webp"],
    variants: {
      White: { S: "275cc288-84d5-4dc9-956e-df3dd8864d6a", M: "beca4b06-b3dc-45c7-b28b-1738dbcf5df8", L: "3e209790-7d17-4cb1-98a8-a15db61398d1", XL: "e9f3663d-f53e-4dd1-84b1-602ebcafdb2d", "2XL": "84e2e1e5-ace3-441a-bb59-9fe515a3d473", "3XL": "5fcd2dec-a958-4b75-818e-b954c5dcd9be" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_legday_b",
    pair: "par_legday_a",
    name: "Leg Day",
    backPrint: true,
    description: "The other half of the pair. Walk in front of the person wearing shirt A.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/legday_b-0.webp",
    images: ["images/fw/legday_b-0.webp", "images/fw/legday_b-m1.webp", "images/fw/legday_b-m2.webp"],
    variants: {
      White: { S: "c8a1185a-8b74-4b6e-b62f-c3d88a4ed4c8", M: "c04ba603-d9f1-4be9-a136-e6a2a86c9af1", L: "130ee732-1530-4b09-88c5-f0be5d1e9df9", XL: "f0e13343-af47-4c8f-9255-21546cebca92", "2XL": "6ebcf57a-d49d-4e53-ad53-a6841e9a1e85", "3XL": "95ec97de-5203-49a3-9a9b-21d8a83b4ad0" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_favorite_a",
    pair: "par_favorite_b",
    name: "I Can't Pick a Favorite",
    pairName: "I can't pick a favorite",
    pairBlurb: "One of you has been looking for a while. The other one has both.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/favorite_a-0.webp",
    images: ["images/fw/favorite_a-0.webp", "images/fw/favorite_a-m1.webp", "images/fw/favorite_a-m2.webp"],
    variants: {
      White: { S: "be017143-cedb-4387-990a-75555f6ba879", M: "fef5c7ad-683f-4abf-bd59-3c6e7c8294ec", L: "81b7a8a5-3094-4325-9f9e-3e21dc9316ff", XL: "54f99453-1469-4498-9f34-1e91021ee58b", "2XL": "4b96a368-37fc-4530-b43b-5016442d10fd", "3XL": "f6e6ca73-ccbc-4e6d-8892-9a2e869e252f" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_favorite_b",
    pair: "par_favorite_a",
    name: "Left Right",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/favorite_b-0.webp",
    images: ["images/fw/favorite_b-0.webp", "images/fw/favorite_b-m1.webp", "images/fw/favorite_b-m2.webp"],
    variants: {
      White: { S: "ed2a0df0-a436-4748-b937-ba3c63fc9c01", M: "2a78832e-c012-4804-b28a-81dddd2f278e", L: "67870e0b-6a17-414d-806f-1545ef609133", XL: "b6aee982-5d56-4fee-b3d6-3715e9ed0414", "2XL": "5ee979f8-86f4-4e32-8a07-4904c656ed83", "3XL": "7a55fc41-5039-4bdd-9ea0-f13559a0c6b3" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_snow_a",
    pair: "par_snow_b",
    name: "I Plow Snow",
    pairName: "I plow snow",
    pairBlurb: "One of you clears the driveway. The other one happens to be called Snow.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/snow_a-0.webp",
    images: ["images/fw/snow_a-0.webp", "images/fw/snow_a-m1.webp", "images/fw/snow_a-m2.webp"],
    variants: {
      White: { S: "73c316ec-ba81-41cd-94b2-ec951118000d", M: "9214799d-d44f-4559-bc38-d76ed1aed85a", L: "15d47113-6104-45b7-8a15-5f93f7116a67", XL: "4f6ae212-b888-4a41-94a9-996566f872de", "2XL": "e4588822-165a-4331-b39f-350e917eb7bf", "3XL": "1d3d355b-7177-4768-8550-df03ac5abcc1" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_snow_b",
    pair: "par_snow_a",
    name: "I'm Snow",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/snow_b-0.webp",
    images: ["images/fw/snow_b-0.webp", "images/fw/snow_b-m1.webp", "images/fw/snow_b-m2.webp"],
    variants: {
      White: { S: "9efbded4-b8de-41af-a57e-f0e2ad775a3e", M: "939db39c-dbe9-48f9-ac50-d261cb372fac", L: "bb233868-f6e8-4c8a-bab9-ebf83d55d74a", XL: "a6eb87d0-496a-4eda-b58e-28922fcb2e6a", "2XL": "4e9dad17-3636-41f9-8a1c-4123bff74ac8", "3XL": "803a8582-b763-4700-a4cb-616ee6828b40" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_dessert_a",
    pair: "par_dessert_b",
    name: "I Only Eat Dessert",
    pairName: "I only eat dessert",
    pairBlurb: "One of you is a picky eater. The other one is the only thing on the menu.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/dessert_a-0.webp",
    images: ["images/fw/dessert_a-0.webp", "images/fw/dessert_a-m1.webp", "images/fw/dessert_a-m2.webp"],
    variants: {
      White: { S: "a02668f2-9236-46e5-8f65-75b33147ee35", M: "2e41b0cc-2ec1-49a2-99ae-adf04509eb5b", L: "85781499-9c36-4c9d-b204-b2736abcda50", XL: "cf827113-0674-4500-9458-84bb78978a13", "2XL": "2408265b-e7ca-4b5a-87ee-9557aa4406c1", "3XL": "66c87f3f-de95-4adf-a5ef-1f2a12577882" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_dessertmust_a",
    pair: "par_dessert_b",
    name: "I Must Eat Dessert",
    pairName: "I must eat dessert",
    pairBlurb: "One of you has a sweet tooth and no patience. The other one is dessert.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/dessertmust_a-0.webp",
    images: ["images/fw/dessertmust_a-0.webp", "images/fw/dessertmust_a-m1.webp", "images/fw/dessertmust_a-m2.webp"],
    variants: {
      White: { S: "2baa1651-0037-4515-a44e-cee7d3af357a", M: "e80d9f30-7984-46e5-9bac-49571ddadf86", L: "278fa773-9e0a-4028-acb2-8724dfe30f8c", XL: "2a02334d-31a4-4fb9-87bc-2419b0795c2e", "2XL": "76d03632-43a2-4eb6-a8e3-d0bff0d8e61b", "3XL": "2b4da582-7e17-4578-9270-6c4c49897f2c" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_dessertroom_a",
    pair: "par_dessert_b",
    name: "I Saved Room for Dessert",
    pairName: "I saved room for dessert",
    pairBlurb: "One of you said no to seconds. The other one knows why.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/dessertroom_a-0.webp",
    images: ["images/fw/dessertroom_a-0.webp", "images/fw/dessertroom_a-m1.webp", "images/fw/dessertroom_a-m2.webp"],
    variants: {
      White: { S: "89d7305f-e3c4-4a07-9aa7-a3b7149c3b5e", M: "6d318f72-5ed2-44e2-8be3-7c83ee43c14c", L: "eb8c726d-e7fe-4b39-87ef-f8d9db168c11", XL: "ab4049c3-a5a1-4d68-8a28-2e9351bf65a3", "2XL": "f7bd79c4-601e-4883-aa15-acf1887cb5e4", "3XL": "5ad2f6e5-d0c2-4c85-a30d-94dc3d079b25" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_dessert_b",
    pair: "par_dessert_a",
    name: "I'm Dessert",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/dessert_b-0.webp",
    images: ["images/fw/dessert_b-0.webp", "images/fw/dessert_b-m1.webp", "images/fw/dessert_b-m2.webp"],
    variants: {
      White: { S: "84e5be6a-ebbc-4478-97dc-9852cc275580", M: "f1f0db8a-9e05-4402-805d-228510aca746", L: "f7ade23c-0555-473b-9ac2-5d7532dc0233", XL: "90138bf0-3550-489a-9096-08736dfeccc0", "2XL": "68e4a2aa-d36c-4261-9bda-a2e7a3a6d60e", "3XL": "5d132df6-bd0a-4d94-b9e7-b8f6846e9044" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_dishes_a",
    pair: "par_dishes_b",
    name: "I Need to Do the Dishes",
    pairName: "I need to do the dishes",
    pairBlurb: "One of you is being really helpful tonight. The other one happens to be the dishes.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/dishes_a-0.webp",
    images: ["images/fw/dishes_a-0.webp", "images/fw/dishes_a-m1.webp", "images/fw/dishes_a-m2.webp"],
    variants: {
      White: { S: "989ebe6b-bf1b-43cd-bebc-5328405c5546", M: "da4d00f9-c7a0-4c00-900c-d4aae1dd85ea", L: "8d951758-e3f8-405d-890b-7b6d9aff9f47", XL: "3049c715-301b-4fba-9b98-d7180cad8dcd", "2XL": "52922265-aa3a-432d-84e1-66dc594a32b1", "3XL": "d96b439a-0aff-4bb2-bd95-70648902f08d" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_dishes_b",
    pair: "par_dishes_a",
    name: "I'm the Dishes",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/dishes_b-0.webp",
    images: ["images/fw/dishes_b-0.webp", "images/fw/dishes_b-m1.webp", "images/fw/dishes_b-m2.webp"],
    variants: {
      White: { S: "dbf448ee-de77-4618-a924-cf601d671982", M: "43657da5-c711-42aa-a938-f4887fe89ed1", L: "5b324ded-267b-4f4f-b82a-a38781444f48", XL: "19fc7de2-3440-4967-9887-17ce278a1b50", "2XL": "49b57301-3ec8-4619-af6b-23eb16515da4", "3XL": "d99e1b99-ef95-4e54-8063-a8d93e738e10" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_goals_a",
    pair: "par_goals_b",
    name: "I Smash Goals",
    pairName: "I smash goals",
    pairBlurb: "One of you is having a great season. The other one happens to be called Goals.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/goals_a-0.webp",
    images: ["images/fw/goals_a-0.webp", "images/fw/goals_a-m1.webp", "images/fw/goals_a-m2.webp"],
    variants: {
      White: { S: "e6eba1b6-6aa3-4354-866d-809f9b1b916a", M: "5182a8a1-b208-458e-a708-c170e024b8c1", L: "852ba277-d3f0-4d21-aabe-061576a80f93", XL: "2a4cd656-8d4f-4256-9502-383c53c312b4", "2XL": "f522b334-120a-4c55-b170-d9cfc9ba5495", "3XL": "1549d965-d0e2-4d6c-94c4-a01b8163618d" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_goals_b",
    pair: "par_goals_a",
    name: "I'm Goals",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/shotgun_b-0.webp",
    images: ["images/fw/shotgun_b-0.webp", "images/fw/shotgun_b-m1.webp", "images/fw/shotgun_b-m2.webp"],
    variants: {
      White: { S: "acea204d-6fcd-4358-a510-c991a6b68af2", M: "0ec9c777-e7ae-4321-9b35-4d7001ec8f18", L: "e3bf04b7-92ee-4be1-bd13-2f93730e6502", XL: "b541e0e9-fd76-4989-a8b3-f90ef1e8f89f", "2XL": "e90999db-c9dd-4d58-bdd1-c5ab8ebbedf7", "3XL": "29731073-4b65-4ea4-b8b2-d3a5e8f332af" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_sol_a",
    pair: "par_sol_b",
    name: "Jeg slikker sol",
    pairName: "Jeg slikker sol",
    lang: "nb",
    pairBlurb: "Den ene liker seg best i solveggen. Den andre heter tilfeldigvis Sol.",
    description: "Said with full confidence. One half of a matching pair, and it only lands next to shirt B.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/sol_a-0.webp",
    images: ["images/fw/sol_a-0.webp", "images/fw/sol_a-m1.webp", "images/fw/sol_a-m2.webp"],
    variants: {
      White: { S: "3bde137f-7e0f-4c35-92b9-fa1c3aaba4dc", M: "2e7fe79a-fb5a-4aab-a62c-3af3e9cba457", L: "3cf18fe1-8b93-4ff4-9d84-b73435ba32e7", XL: "fad18a75-e427-48d8-a153-989a0bc79d86", "2XL": "21d66001-a926-420f-b1ee-d00305498af7", "3XL": "ffd15416-bd99-42d2-b5a8-e8861f9d2f1a" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_sol_b",
    pair: "par_sol_a",
    name: "Jeg er Sol",
    lang: "nb",
    description: "The other half of the pair. Stand next to the person wearing shirt A.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/sol_b-0.webp",
    images: ["images/fw/sol_b-0.webp", "images/fw/sol_b-m1.webp", "images/fw/sol_b-m2.webp"],
    variants: {
      White: { S: "c621a85e-f0fe-48a8-bf41-86bf2a8bf882", M: "0ddd517d-736d-4f1b-bf63-2f942a8fca36", L: "0c0ad4ef-4f70-4093-905a-5e1174a24388", XL: "c5a98c98-0b10-44a1-8715-d63526c57d53", "2XL": "e851bd41-6509-4168-89ee-6f3f7aa4279a", "3XL": "0a22fe92-82ce-4dbd-a6e0-c653395fc1dd" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_vors",
    lang: "nb",
    name: "Best på vors",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/vors-0.webp",
    images: ["images/fw/vors-0.webp", "images/fw/vors-m1.webp", "images/fw/vors-m2.webp"],
    description: "Norwegian for 'best at the pre-party'. For everyone who peaks before eleven.",
    variants: {
      White: { S: "a29b5603-c585-4bff-8fd8-7b8c6001bc3a", M: "7b5b28cf-1d66-4a1e-9668-f85ef5a19671", L: "1f87f6e7-8459-43f4-96c1-25dd275b2fa0", XL: "c165e449-c82a-4d6a-8a6b-8e20bfe46b5c", "2XL": "55b483f3-f7c8-45f6-83b6-64f54e5bdc4e", "3XL": "c49862e8-7bd8-4a64-addb-4b72b812285d" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_bedok_a",
    lang: "nb",
    name: "Jeg strøk i Bedøk",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/bedok_a-0.webp",
    images: ["images/fw/bedok_a-0.webp", "images/fw/bedok_a-m1.webp", "images/fw/bedok_a-m2.webp"],
    description: "Norwegian for 'I failed business economics'. For everyone who walked out of that exam and knew.",
    variants: {
      White: { S: "a8ed77df-e8bf-4d1f-97a4-7d2a231d6bc2", M: "49a20240-ef12-48d4-8359-4ae6fea5acef", L: "157094e0-36ea-4f5b-9e92-bfc9500350f1", XL: "e19e97c0-2171-4d1f-a0d2-dc61a3c2adaf", "2XL": "27777740-a0a1-426a-82d5-df49f3f5d0cb", "3XL": "3b5cd97f-ad78-4b13-8c11-71dd0201fe73" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_bedok_b",
    lang: "nb",
    name: "Jeg fikk A i Bedøk",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
    image: "images/fw/bedok_b-0.webp",
    images: ["images/fw/bedok_b-0.webp", "images/fw/bedok_b-m1.webp", "images/fw/bedok_b-m2.webp"],
    description: "Norwegian for 'I got an A in business economics (stop whining)'. For the one who thought the exam was fine.",
    variants: {
      White: { S: "79e6369d-f3b2-4dcc-81d2-fb642d957f5e", M: "35621398-e4ef-4e70-afab-305117cf072d", L: "6e091e11-38cb-4a32-a559-e72bf410c30b", XL: "a19b3cd3-e69d-4049-bf74-403ed200ad4b", "2XL": "514128b0-ced3-437c-be35-1343859f2391", "3XL": "12747dd3-5ee7-4e21-83fa-22b5b60f07d6" }
    },
    defaultColor: "White", availableColors: ["White"]
  },
  {
    id: "par_jealous",
    name: "I'm Not Jealous",
    description: "A calm and reasonable shirt. The small print says otherwise.",
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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
    price: 23.45,
    priceBySize: { "2XL": 25.45, "3XL": 27.45 },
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

// The order the pairs are shown in. The first one opens the front page. Pairs left out come last.
// From 24 December the three pairs in the garden party picture come first: it took off on TikTok,
// where links cannot be clicked, so people write the address by hand and land on the front page.
// From 26 December the dessert pair is first: the dessert picture gave the first visits from TikTok.
const PAIR_ORDER = ['dessert', 'cake', 'legday', 'favorite', 'tap', 'screw', 'blow', 'snow', 'dishes', 'taco', 'sol', 'goals', 'nailed', 'eat', 'summer', 'dessertmust', 'dessertroom'];

// Two single shirts that open the front page for a while, in place of a pair.
// Only for visitors in the given country, and only until the given date.
const FEATURED = {
  ask: "bedok",   // shown first only for links with ?p=bedok. Remove this line to show them to every Norwegian visitor.
  ids: ["par_bedok_a", "par_bedok_b"],
  country: "NO",
  until: "2027-01-15",
  title: "Bedøk 2026",
  blurb: "Sensuren er ute. Velg skjorte etter karakter.",
  buttons: ["Jeg strøk", "Jeg fikk A"]
};
