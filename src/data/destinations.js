const destinations = [
  {
    id: 1,
    name: "Bali",
    country: "Indonesia",
    category: "Beach",
    price: 24999,
    rating: 4.9,
    reviews: 2450,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
    description: "Discover tropical beaches, ancient temples, lush green landscapes and unforgettable island experiences.",
    attractions: ["Uluwatu Temple", "Tanah Lot", "Ubud Monkey Forest", "Nusa Penida"]
  },
  {
    id: 2,
    name: "Paris",
    country: "France",
    category: "City",
    price: 45999,
    rating: 4.8,
    reviews: 3200,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900",
    description: "Experience romantic streets, beautiful architecture, world-famous museums and French culture.",
    attractions: ["Eiffel Tower", "Louvre Museum", "Arc de Triomphe", "Notre-Dame"]
  },
  {
    id: 3,
    name: "Maldives",
    country: "Maldives",
    category: "Beach",
    price: 55999,
    rating: 5.0,
    reviews: 1850,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900",
    description: "Relax in luxury overwater villas surrounded by crystal-clear waters and beautiful coral reefs.",
    attractions: ["Maafushi Island", "Banana Reef", "Male City", "Vaadhoo Island"]
  },
  {
    id: 4,
    name: "Swiss Alps",
    country: "Switzerland",
    category: "Mountain",
    price: 62999,
    rating: 4.9,
    reviews: 1650,
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900",
    description: "Explore magnificent mountains, snowy landscapes, scenic train journeys and alpine villages.",
    attractions: ["Matterhorn", "Jungfraujoch", "Interlaken", "Lake Geneva"]
  },
  {
    id: 5,
    name: "Dubai",
    country: "UAE",
    category: "City",
    price: 32999,
    rating: 4.7,
    reviews: 2900,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900",
    description: "Discover luxury shopping, impressive skyscrapers, desert adventures and exciting nightlife.",
    attractions: ["Burj Khalifa", "Dubai Mall", "Palm Jumeirah", "Desert Safari"]
  },
  {
    id: 6,
    name: "Tokyo",
    country: "Japan",
    category: "Culture",
    price: 49999,
    rating: 4.8,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900",
    description: "Experience modern technology, traditional temples, delicious cuisine and Japanese culture.",
    attractions: ["Tokyo Tower", "Shibuya Crossing", "Senso-ji Temple", "Mount Fuji"]
  },
  {
    id: 7,
    name: "Santorini",
    country: "Greece",
    category: "Beach",
    price: 57999,
    rating: 4.9,
    reviews: 1750,
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=900",
    description: "Enjoy stunning sunsets, whitewashed buildings, blue-domed churches and beautiful sea views.",
    attractions: ["Oia Village", "Red Beach", "Fira", "Amoudi Bay"]
  },
  {
    id: 8,
    name: "Manali",
    country: "India",
    category: "Mountain",
    price: 14999,
    rating: 4.7,
    reviews: 2650,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900",
    description: "Explore Himalayan landscapes, snow-covered mountains, adventure sports and peaceful valleys.",
    attractions: ["Solang Valley", "Rohtang Pass", "Hadimba Temple", "Old Manali"]
  },
  {
    id: 9,
    name: "London",
    country: "United Kingdom",
    category: "City",
    price: 52999,
    rating: 4.8,
    reviews: 2300,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=900",
    description: "Explore historic landmarks, royal palaces, museums and vibrant British city life.",
    attractions: ["Big Ben", "Tower Bridge", "London Eye", "Buckingham Palace"]
  },
  {
    id: 10,
    name: "Singapore",
    country: "Singapore",
    category: "City",
    price: 38999,
    rating: 4.8,
    reviews: 1950,
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900",
    description: "Discover futuristic gardens, amazing food, shopping destinations and waterfront attractions.",
    attractions: ["Marina Bay Sands", "Gardens by the Bay", "Sentosa", "Merlion Park"]
  },
  {
    id: 11,
    name: "Phuket",
    country: "Thailand",
    category: "Beach",
    price: 27999,
    rating: 4.7,
    reviews: 1550,
    image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=900",
    description: "Enjoy tropical island beaches, exciting boat trips, local markets and coastal adventures.",
    attractions: ["Patong Beach", "Phi Phi Islands", "Big Buddha", "Phang Nga Bay"]
  },
  {
    id: 12,
    name: "New York",
    country: "USA",
    category: "City",
    price: 69999,
    rating: 4.9,
    reviews: 3100,
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=900",
    description: "Experience iconic skyscrapers, Broadway shows, famous parks and world-class attractions.",
    attractions: ["Times Square", "Central Park", "Statue of Liberty", "Empire State Building"]
  }
];

export default destinations;
