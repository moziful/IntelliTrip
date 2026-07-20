const { MongoClient } = require("mongodb");
const fs = require("fs");
const path = require("path");

try {
  const envPath = path.join(__dirname, "../../../../.env");
  if (fs.existsSync(envPath)) {
    const envFile = fs.readFileSync(envPath, "utf-8");
    envFile.split("\n").forEach((line) => {
      const parts = line.split("=");
      if (parts.length >= 2) {
        const key = parts[0].trim();
        const value = parts.slice(1).join("=").trim().replace(/^['"]|['"]$/g, "");
        if (key) process.env[key] = value;
      }
    });
  }
} catch (e) {
  console.log("Warning parsing .env file:", e.message);
}

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Error: MONGODB_URI is not defined in your .env file!");
  process.exit(1);
}

const mockDestinations = [
  {
    title: "Bali Beach Resort",
    country: "Indonesia",
    city: "Bali",
    shortDescription: "A beautiful tropical paradise with beaches and temples.",
    description: "Experience the ultimate tropical vacation. With soft sandy beaches, crystal clear waters, historic temples, and exquisite local dining.",
    budget: 1500,
    category: "Beach",
    bestSeason: "Summer",
    latitude: -8.4095,
    longitude: 115.1889,
    imageUrls: ["https://images.unsplash.com/photo-1537996194471-e657df975ab4"],
    rating: 4.8,
    createdAt: new Date()
  },
  {
    title: "Swiss Alpine Hiking",
    country: "Switzerland",
    city: "Zermatt",
    shortDescription: "Majestic alpine trails and skiing near the Matterhorn.",
    description: "Explore the Swiss Alps with scenic hiking trails in the summer and pristine ski runs in the winter, set against the iconic Matterhorn.",
    budget: 3500,
    category: "Adventure",
    bestSeason: "Winter",
    latitude: 46.0207,
    longitude: 7.7491,
    imageUrls: ["https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"],
    rating: 4.7,
    createdAt: new Date()
  },
  {
    title: "Kyoto Historic Walk",
    country: "Japan",
    city: "Kyoto",
    shortDescription: "Stunning shrines, bamboo forests, and traditional tea ceremonies.",
    description: "Step back in time in Kyoto, wandering through peaceful bamboo groves, iconic red torii gates, and centuries-old wooden shrines.",
    budget: 2000,
    category: "Cultural",
    bestSeason: "Spring",
    latitude: 35.0116,
    longitude: 135.7681,
    imageUrls: ["https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e"],
    rating: 4.9,
    createdAt: new Date()
  },
  {
    title: "Santorini Cliffside Vista",
    country: "Greece",
    city: "Oia",
    shortDescription: "Whitewashed houses, blue domes, and breathtaking sunset views.",
    description: "Relax on the iconic cliffs of Santorini, enjoying world-famous Aegean sunsets, volcanic sand beaches, and gourmet Mediterranean dining.",
    budget: 2800,
    category: "Beach",
    bestSeason: "Summer",
    latitude: 36.4618,
    longitude: 25.3753,
    imageUrls: ["https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff"],
    rating: 4.9,
    createdAt: new Date()
  },
  {
    title: "Paris Art & Landmarks",
    country: "France",
    city: "Paris",
    shortDescription: "Historic museums, romantic river strolls, and world-class cafes.",
    description: "Explore the city of lights. Visit the historic Louvre museum, view the Eiffel Tower, and enjoy delicious pastries at traditional street-side bistros.",
    budget: 2400,
    category: "Cultural",
    bestSeason: "Spring",
    latitude: 48.8566,
    longitude: 2.3522,
    imageUrls: ["https://images.unsplash.com/photo-1502602898657-3e91760cbb34"],
    rating: 4.8,
    createdAt: new Date()
  },
  {
    title: "Banff Mountain Peak Wilderness",
    country: "Canada",
    city: "Banff",
    shortDescription: "Turquoise glacier lakes, dense forests, and wildlife spotting.",
    description: "Escape to the Canadian Rockies in Banff National Park. Hike around Lake Louise, enjoy hot springs, and view wild elk and grizzly bears.",
    budget: 1800,
    category: "Adventure",
    bestSeason: "Autumn",
    latitude: 51.1784,
    longitude: -115.5708,
    imageUrls: ["https://images.unsplash.com/photo-1506744038136-46273834b3fb"],
    rating: 4.7,
    createdAt: new Date()
  },
  {
    title: "Sahara Desert Safari Camp",
    country: "Morocco",
    city: "Merzouga",
    shortDescription: "Golden sand dunes, camel trekking, and starlit desert camping.",
    description: "Journey deep into the Sahara desert. Ride camels over massive golden sand dunes and sleep under a vast canopy of desert stars in a traditional Berber tent.",
    budget: 1200,
    category: "Adventure",
    bestSeason: "Winter",
    latitude: 31.0981,
    longitude: -4.0028,
    imageUrls: ["https://images.unsplash.com/photo-1539650116574-8efeb43e2750"],
    rating: 4.6,
    createdAt: new Date()
  },
  {
    title: "Amalfi Coastline Drive",
    country: "Italy",
    city: "Positano",
    shortDescription: "Clifftop pastel villages, lemon orchards, and coastal elegance.",
    description: "Drive along the stunning clifftops of the Amalfi Coast, explore colorful Positano houses, and take boat tours on the sparkling Mediterranean sea.",
    budget: 3200,
    category: "Beach",
    bestSeason: "Summer",
    latitude: 40.6281,
    longitude: 14.4850,
    imageUrls: ["https://images.unsplash.com/photo-1533900298318-6b8da08a523e"],
    rating: 4.9,
    createdAt: new Date()
  },
  {
    title: "Sydney Harbour Experience",
    country: "Australia",
    city: "Sydney",
    shortDescription: "Iconic Opera House views, harbor bridge climbs, and sandy surf beaches.",
    description: "Enjoy coastal walks from Bondi to Coogee, tour the majestic Sydney Opera House, and experience a ferry ride across the spectacular harbor.",
    budget: 3000,
    category: "Beach",
    bestSeason: "Summer",
    latitude: -33.8688,
    longitude: 151.2093,
    imageUrls: ["https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9"],
    rating: 4.8,
    createdAt: new Date()
  },
  {
    title: "Reykjavik Northern Lights",
    country: "Iceland",
    city: "Reykjavik",
    shortDescription: "Volcanic landscapes, hot springs, and auroral night skies.",
    description: "Soak in the mineral-rich waters of the Blue Lagoon, visit black sand beaches, and view the colorful aurora borealis lighting up the winter sky.",
    budget: 2700,
    category: "Adventure",
    bestSeason: "Winter",
    latitude: 64.1466,
    longitude: -21.9426,
    imageUrls: ["https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1"],
    rating: 4.7,
    createdAt: new Date()
  },
  {
    title: "Rio Carnival & Beaches",
    country: "Brazil",
    city: "Rio de Janeiro",
    shortDescription: "Copacabana waves, Christ the Redeemer statue, and Samba culture.",
    description: "Ascend Corcovado Mountain to see Christ the Redeemer, experience the energy of samba, and relax on the white sands of Copacabana and Ipanema.",
    budget: 1600,
    category: "Beach",
    bestSeason: "Summer",
    latitude: -22.9068,
    longitude: -43.1729,
    imageUrls: ["https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5"],
    rating: 4.6,
    createdAt: new Date()
  },
  {
    title: "Cairo Pyramids Tour",
    country: "Egypt",
    city: "Cairo",
    shortDescription: "Ancient pyramids, historic museums, and busy bazaar markets.",
    description: "Stand before the ancient Great Pyramid of Giza, explore treasures inside the Grand Egyptian Museum, and shop for spices at Khan el-Khalili bazaar.",
    budget: 1100,
    category: "Cultural",
    bestSeason: "Autumn",
    latitude: 30.0444,
    longitude: 31.2357,
    imageUrls: ["https://images.unsplash.com/photo-1503177119275-0aa32b31d468"],
    rating: 4.8,
    createdAt: new Date()
  },
  {
    title: "Cape Town Coast & Vineyard",
    country: "South Africa",
    city: "Cape Town",
    shortDescription: "Table Mountain cableways, penguin colonies, and local wine tasting.",
    description: "Take a cable car up Table Mountain, view African penguins at Boulders Beach, and enjoy world-class wine tours in Stellenbosch and Franschhoek.",
    budget: 1900,
    category: "Adventure",
    bestSeason: "Autumn",
    latitude: -33.9249,
    longitude: 18.4241,
    imageUrls: ["https://images.unsplash.com/photo-1580618672591-eb180b1a973f"],
    rating: 4.7,
    createdAt: new Date()
  }
];

const mockTrips = [
  { userId: "demo-user-id", destination: "Kyoto, Japan", dates: "Aug 15 - Aug 22, 2026", budget: "$2,000", status: "upcoming", createdAt: new Date() },
  { userId: "demo-user-id", destination: "Swiss Alps", dates: "Jan 10 - Jan 18, 2026", budget: "$3,500", status: "planned", createdAt: new Date() },
  { userId: "demo-user-id", destination: "Santorini Cliffside Vista", dates: "Sep 05 - Sep 12, 2026", budget: "$2,800", status: "upcoming", createdAt: new Date() },
  { userId: "demo-user-id", destination: "Paris Art & Landmarks", dates: "May 01 - May 08, 2026", budget: "$2,400", status: "completed", createdAt: new Date() },
  { userId: "demo-user-id", destination: "Sydney Harbour Experience", dates: "Dec 18 - Dec 24, 2026", budget: "$3,000", status: "upcoming", createdAt: new Date() },
  { userId: "demo-user-id", destination: "Reykjavik Northern Lights", dates: "Feb 05 - Feb 12, 2026", budget: "$2,700", status: "planned", createdAt: new Date() },
  { userId: "demo-user-id", destination: "Cairo Pyramids Tour", dates: "Oct 20 - Oct 27, 2026", budget: "$1,100", status: "completed", createdAt: new Date() },
  { userId: "demo-user-id", destination: "Amalfi Coastline Drive", dates: "Jul 12 - Jul 19, 2026", budget: "$3,200", status: "planned", createdAt: new Date() },
  { userId: "demo-user-id", destination: "Rio Carnival & Beaches", dates: "Mar 01 - Mar 08, 2026", budget: "$1,600", status: "completed", createdAt: new Date() }
];

const mockFavorites = [
  { userId: "demo-user-id", destinationId: "temp-id-1", createdAt: new Date() },
  { userId: "demo-user-id", destinationId: "temp-id-2", createdAt: new Date() },
  { userId: "demo-user-id", destinationId: "temp-id-3", createdAt: new Date() },
  { userId: "demo-user-id", destinationId: "temp-id-4", createdAt: new Date() },
  { userId: "demo-user-id", destinationId: "temp-id-5", createdAt: new Date() },
  { userId: "demo-user-id", destinationId: "temp-id-6", createdAt: new Date() },
  { userId: "demo-user-id", destinationId: "temp-id-7", createdAt: new Date() },
  { userId: "demo-user-id", destinationId: "temp-id-8", createdAt: new Date() }
];

const mockReviews = [
  { destinationId: "temp-id-1", userName: "Sarah Explorer", rating: 5, comment: "This place is breathtaking! I would recommend it to anyone.", flagged: false, createdAt: new Date() },
  { destinationId: "temp-id-2", userName: "Mark Traveler", rating: 2, comment: "Very crowded and overpriced. Not what I expected.", flagged: true, createdAt: new Date() },
  { destinationId: "temp-id-3", userName: "Emma Watson", rating: 5, comment: "Simply beautiful. Had the best local tea ceremony experience here.", flagged: false, createdAt: new Date() },
  { destinationId: "temp-id-4", userName: "Alex Johnson", rating: 5, comment: "Unbelievable views. Sunset here is a bucket list item.", flagged: false, createdAt: new Date() },
  { destinationId: "temp-id-5", userName: "Sophia Davis", rating: 4, comment: "Art galleries are outstanding but the queues are extremely long.", flagged: false, createdAt: new Date() },
  { destinationId: "temp-id-6", userName: "Daniel Miller", rating: 5, comment: "Glacier lakes look unreal. Great hiking trails around.", flagged: false, createdAt: new Date() },
  { destinationId: "temp-id-7", userName: "Charlotte Wilson", rating: 3, comment: "Beautiful sand dunes but the heat is hard to handle.", flagged: false, createdAt: new Date() },
  { destinationId: "temp-id-8", userName: "Lucas Taylor", rating: 5, comment: "Positano is pure magic. Clifftop driving is thrilling.", flagged: false, createdAt: new Date() }
];

async function seed() {
  const client = new MongoClient(uri);

  try {
    console.log("Connecting to MongoDB Atlas...");
    await client.connect();
    
    const db = client.db("IntelliTrip");
    console.log('Targeting database: "IntelliTrip"');

    const collections = ["destinations", "trips", "favorites", "reviews", "user"];
    for (const name of collections) {
      try {
        await db.collection(name).drop();
        console.log(`Dropped collection: ${name}`);
      } catch (err) {
        // Ignore
      }
    }

    console.log("Seeding Destinations...");
    const destResult = await db.collection("destinations").insertMany(mockDestinations);
    const destIds = Object.values(destResult.insertedIds);
    console.log(`Seeded ${destIds.length} destinations.`);

    console.log("Seeding Trips...");
    await db.collection("trips").insertMany(mockTrips);
    console.log("Seeded Trips.");

    // Update references
    for (let i = 0; i < mockFavorites.length; i++) {
      if (destIds[i]) mockFavorites[i].destinationId = destIds[i];
    }
    for (let i = 0; i < mockReviews.length; i++) {
      if (destIds[i]) mockReviews[i].destinationId = destIds[i];
    }

    console.log("Seeding Favorites and Reviews...");
    await db.collection("favorites").insertMany(mockFavorites);
    await db.collection("reviews").insertMany(mockReviews);
    console.log("Seeded Favorites and Reviews.");

    console.log("Seeding default accounts...");
    const mockAccounts = [
      {
        id: "demo-user-id",
        name: "Demo Traveller",
        email: "user@demo.intellitrip.com",
        role: "user",
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "demo-organizer-id",
        name: "Demo Organizer",
        email: "organizer@demo.intellitrip.com",
        role: "organizer",
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "demo-admin-id",
        name: "Demo Admin",
        email: "admin@demo.intellitrip.com",
        role: "admin",
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "demo-user-2",
        name: "Arthur Pendragon",
        email: "arthur@demo.intellitrip.com",
        role: "user",
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "demo-user-3",
        name: "Guinevere Du Lac",
        email: "guinevere@demo.intellitrip.com",
        role: "user",
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "demo-user-4",
        name: "Lancelot Knight",
        email: "lancelot@demo.intellitrip.com",
        role: "user",
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "demo-organizer-2",
        name: "Merlin Mage",
        email: "merlin@demo.intellitrip.com",
        role: "organizer",
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "demo-admin-2",
        name: "Morgana Le Fay",
        email: "morgana@demo.intellitrip.com",
        role: "admin",
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    await db.collection("user").insertMany(mockAccounts);
    console.log("Seeded user accounts.");

    console.log("Database seeded successfully with expanded datasets!");
  } catch (error) {
    console.error("Seeding failed:", error);
  } finally {
    await client.close();
  }
}

seed();
