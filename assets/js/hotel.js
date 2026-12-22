/*
  Jim Heritage Hotels: everything the owner may want to change lives in this file.
  - Phone / WhatsApp number: HOTEL.whatsapp (international format, no +) and HOTEL.phoneDisplay
  - Rooms and prices: ROOMS (price is a number in naira, no commas)
  - Gallery: GALLERY (photos go in assets/img/)
  Only use the hotel's own photos here.
*/
window.HOTEL = {
  name: "Jim Heritage Hotels",
  tagline: "Redefining heritage hospitality",
  whatsapp: "2348022288389",
  phoneDisplay: "0802 228 8389",
  phoneTel: "+2348022288389",
  address: "Ajara Agelasho, Badagry, Lagos",
  mapQuery: "Ajara Agelasho, Badagry, Lagos, Nigeria"
};

window.ROOMS = [
  {
    id: "standard",
    name: "Standard Room",
    bed: "Small bed",
    price: 15000,
    unit: "night",
    features: ["Air-conditioned", "Ceiling fan", "Tiled floor"],
    photos: [
      { src: "assets/img/room-blue.webp", alt: "Standard room with blue curtains and an orange bedspread" },
      { src: "assets/img/room-patterned.webp", alt: "Room with patterned curtains, air conditioner and ceiling fan" },
      { src: "assets/img/room-green-light.webp", alt: "Room with green mood lighting" }
    ]
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    bed: "Big bed",
    price: 18000,
    unit: "night",
    features: ["Air-conditioned", "Bigger bed", "Bedside table"],
    photos: [
      { src: "assets/img/room-purple.webp", alt: "Deluxe room with purple curtains and a big bed" },
      { src: "assets/img/room-red-light.webp", alt: "Room with red mood lighting" }
    ]
  }
];

window.GALLERY = [
  { src: "assets/img/building-front.webp", alt: "Front of Jim Heritage Hotels" },
  { src: "assets/img/building-block.webp", alt: "The two-storey hotel block" },
  { src: "assets/img/pool-tables.webp", alt: "Pool tables" },
  { src: "assets/img/bar.webp", alt: "The bar" },
  { src: "assets/img/dining.webp", alt: "Dining area" },
  { src: "assets/img/courtyard.webp", alt: "Courtyard and stairs" },
  { src: "assets/img/corridor.webp", alt: "Room corridor" },
  { src: "assets/img/walkway.webp", alt: "Upstairs walkway" },
  { src: "assets/img/building-side.webp", alt: "Side of the building" },
  { src: "assets/img/bathroom.webp", alt: "Tiled bathroom" }
];
