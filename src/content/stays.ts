/**
 * Accommodation featured on the current Syaha website.
 * Anakob details are taken from the Syaha site and the official anakob.com page
 * that it links to. Rates on anakob.com date from 2023 and are deliberately not shown.
 */
export const anakob = {
  name: 'Anakob',
  descriptor: 'Aswan’s first floating boutique hotel',
  location: 'Elephantine Island, Aswan',
  intro:
    'Anakob is the newest, and the first, boutique floating hotel in Aswan. It reflects Nubian art and culture with a trendy, modern and comfortable setup, and it was designed and positioned with the Nile view in mind: every bedroom looks out on the river, and the shared spaces have panoramic views in every direction.',
  design: [
    {
      title: 'A skylight for the southern sun',
      text: 'The skylight is fitted with a heat-reflective transparent film, positioned to let you enjoy the great sun of Upper Egypt without the soaring heat.',
    },
    {
      title: 'A sundeck shaped like a sail',
      text: 'The sundeck shade is made from a single piece of tensile fabric, with corners set at different levels to echo the sail of a traditional felucca.',
    },
    {
      title: 'Rooms made for the climate',
      text: 'Each room is designed with the warm climate in mind. Air conditioning, shutters and insulated walls keep it comfortable, even at the height of summer.',
    },
    {
      title: 'The Nile, from everywhere',
      text: 'A Nile view is a must in every room, and the common areas are made for breakfast, coffee or an afternoon read, looking out over a landscape that has been there for centuries.',
    },
  ],
  sharedAmenities: [
    'Wireless internet',
    'Sundeck',
    'Balcony & terrace',
    'Equipped kitchen',
    'Coffee machine',
    'Smart TV',
    'Laundry',
    'Yoga mat',
  ],
  privateAmenities: [
    'Nile view',
    'Air conditioning',
    'Electric shutters',
    'Nubian artwork',
    'Handmade kilim',
    'Wood floors',
    'Private toilet',
    'USB charger',
  ],
  nearby: [
    { place: 'Kitchener’s Island', distance: '0.5 km' },
    { place: 'Tombs of the Nobles', distance: '1.1 km' },
    { place: 'Nubian Museum', distance: '1.5 km' },
    { place: 'Philae Temple', distance: '10 km' },
    { place: 'Aswan Airport', distance: '16.1 km' },
  ],
}

export const mango = {
  name: 'Mango Guesthouse',
  descriptor: 'A Nubian home on Elephantine Island',
  location: 'Elephantine Island, Aswan',
  intro:
    'Mango Guesthouse sits among the gardens of Elephantine Island, in the middle of the Nile at Aswan. It is a place for local hospitality and traditional Nubian food, with a rooftop terrace that looks out over the Nile, and for experiencing the slower rhythm of island life.',
  /**
   * Google listing. `rating` and `reviews` are the last known values (checked 28 Oct 2026),
   * used when GOOGLE_PLACES_API_KEY is not set; with the key the page fetches them daily.
   */
  google: {
    rating: '4.7',
    reviews: 397,
    url: 'https://maps.app.goo.gl/b4ojVu6eLscUAodG7',
    query: 'Mango Guesthouse Elephantine Island Aswan',
  },
  coords: { lat: 24.0897141, lng: 32.8891678 },
}
