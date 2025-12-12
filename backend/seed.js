// backend/seed.js (Sample data seeder)
const mongoose = require('mongoose');
const Resource = require('./models/Resource');
require('dotenv').config();

const sampleResources = [
  {
    name: "Computer Lab A",
    type: "lab",
    capacity: 30,
    available: true,
    description: "Equipped with 30 high-performance computers for programming classes",
    images: ["https://images.unsplash.com/photo-1517694712202-14dd9538aa97"],
    amenities: ["Projector", "Whiteboard", "Air Conditioning", "High-speed Internet"]
  },
  {
    name: "Conference Room 101",
    type: "room",
    capacity: 50,
    available: true,
    description: "Large conference room for meetings and presentations",
    images: ["https://images.unsplash.com/photo-1497366216548-37526070297c"],
    amenities: ["Projector", "Video Conferencing", "Whiteboard", "Coffee Machine"]
  },
  {
    name: "Basketball Court",
    type: "sports",
    capacity: 20,
    available: true,
    description: "Full-size indoor basketball court",
    images: ["https://images.unsplash.com/photo-1546519638-68e109498ffc"],
    amenities: ["Lockers", "Shower Facilities", "Scoreboard"]
  },
  {
    name: "Study Room 205",
    type: "room",
    capacity: 8,
    available: true,
    description: "Quiet study room perfect for group work",
    images: ["https://images.unsplash.com/photo-1497366811353-6870744d04b2"],
    amenities: ["Whiteboard", "Study Tables", "Power Outlets"]
  },
  {
    name: "Chemistry Lab B",
    type: "lab",
    capacity: 25,
    available: true,
    description: "Modern chemistry laboratory with safety equipment",
    images: ["https://images.unsplash.com/photo-1532094349884-543bc11b234d"],
    amenities: ["Safety Equipment", "Fume Hood", "Lab Equipment", "Storage"]
  },
  {
    name: "Tennis Court",
    type: "sports",
    capacity: 4,
    available: true,
    description: "Professional tennis court with lighting",
    images: ["https://images.unsplash.com/photo-1554068865-24cecd4e34b8"],
    amenities: ["Lighting", "Seating", "Equipment Storage"]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
    
    await Resource.deleteMany({});
    console.log('Cleared existing resources');
    
    await Resource.insertMany(sampleResources);
    console.log('Sample resources added');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();