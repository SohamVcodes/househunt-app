require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB Connected");
};

const seedDB = async () => {
  await connectDB();

  const User = require("./models/UserSchema");
  const Property = require("./models/PropertySchema");

  // Clear existing
  await User.deleteMany({});
  await Property.deleteMany({});
  console.log("Cleared existing data");

  // Create users
  const admin = await User.create({
    name: "Admin User",
    email: "admin@househunt.com",
    password: "admin123",
    phone: "+91 98765 00000",
    role: "admin",
    isApproved: true,
  });

  const owner = await User.create({
    name: "John Owner",
    email: "owner@househunt.com",
    password: "owner123",
    phone: "+91 98765 11111",
    role: "owner",
    isApproved: true,
  });

  const renter = await User.create({
    name: "Jane Renter",
    email: "renter@househunt.com",
    password: "renter123",
    phone: "+91 98765 22222",
    role: "renter",
    isApproved: true,
  });

  console.log("Users created:", { admin: admin.email, owner: owner.email, renter: renter.email });

  // Create sample properties
  const properties = [
    {
      ownerId: owner._id, ownerName: owner.name,
      title: "Modern 2BHK Apartment in Bandra",
      description: "Beautiful fully furnished apartment with sea view. Located in the heart of Bandra West, close to restaurants and shopping. Recently renovated with modern interiors.",
      location: "Bandra West, Mumbai",
      rentAmount: 45000,
      propertyType: "apartment",
      amenities: ["WiFi", "AC", "Parking", "Gym", "Security"],
      bedrooms: 2, bathrooms: 2, area: "950 sq ft",
      images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600"],
    },
    {
      ownerId: owner._id, ownerName: owner.name,
      title: "Spacious Villa in Jubilee Hills",
      description: "Luxurious independent villa with private garden and pool. Perfect for families looking for a serene living experience in a premium locality.",
      location: "Jubilee Hills, Hyderabad",
      rentAmount: 85000,
      propertyType: "villa",
      amenities: ["WiFi", "AC", "Parking", "Pool", "Security", "Power Backup"],
      bedrooms: 4, bathrooms: 3, area: "3200 sq ft",
      images: ["https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600"],
    },
    {
      ownerId: owner._id, ownerName: owner.name,
      title: "Studio Apartment near Koramangala",
      description: "Compact and cozy studio apartment ideal for young professionals. Walking distance from tech parks and metro station.",
      location: "Koramangala, Bangalore",
      rentAmount: 18000,
      propertyType: "studio",
      amenities: ["WiFi", "AC", "Security"],
      bedrooms: 1, bathrooms: 1, area: "450 sq ft",
      images: ["https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=600"],
    },
    {
      ownerId: owner._id, ownerName: owner.name,
      title: "3BHK House in Adyar",
      description: "Independent house with terrace garden. Quiet residential neighborhood with good connectivity to city center.",
      location: "Adyar, Chennai",
      rentAmount: 32000,
      propertyType: "house",
      amenities: ["Parking", "Power Backup", "Security"],
      bedrooms: 3, bathrooms: 2, area: "1800 sq ft",
      images: ["https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600"],
    },
  ];

  await Property.insertMany(properties);
  console.log(`${properties.length} properties created`);
  console.log("\n✅ Seed complete!");
  console.log("\nDemo Accounts:");
  console.log("  Admin:  admin@househunt.com / admin123");
  console.log("  Owner:  owner@househunt.com / owner123");
  console.log("  Renter: renter@househunt.com / renter123");

  process.exit(0);
};

seedDB().catch(err => { console.error(err); process.exit(1); });
