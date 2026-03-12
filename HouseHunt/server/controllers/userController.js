const User = require("../models/UserSchema");
const Property = require("../models/PropertySchema");
const Booking = require("../models/BookingSchema");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// Register
const register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already registered" });
    }
    const allowedRoles = ["renter", "owner"];
    const userRole = allowedRoles.includes(role) ? role : "renter";
    const user = await User.create({
      name, email, password, phone, role: userRole,
      isApproved: userRole === "renter" ? true : false,
    });
    const token = generateToken(user._id);
    res.status(201).json({
      success: true,
      message: userRole === "owner" ? "Registration successful! Awaiting admin approval." : "Registration successful!",
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, isApproved: user.isApproved },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ success: false, message: "Invalid credentials" });
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ success: false, message: "Invalid credentials" });
    if (user.role === "owner" && !user.isApproved) {
      return res.status(403).json({ success: false, message: "Your account is pending admin approval" });
    }
    const token = generateToken(user._id);
    res.json({
      success: true,
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, isApproved: user.isApproved },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all properties (public)
const getProperties = async (req, res) => {
  try {
    const { location, minPrice, maxPrice, propertyType } = req.query;
    const filter = { status: "available" };
    if (location) filter.location = { $regex: location, $options: "i" };
    if (propertyType) filter.propertyType = propertyType;
    if (minPrice || maxPrice) {
      filter.rentAmount = {};
      if (minPrice) filter.rentAmount.$gte = Number(minPrice);
      if (maxPrice) filter.rentAmount.$lte = Number(maxPrice);
    }
    const properties = await Property.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, properties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Book property
const bookProperty = async (req, res) => {
  try {
    const { propertyId, message } = req.body;
    const property = await Property.findById(propertyId);
    if (!property) return res.status(404).json({ success: false, message: "Property not found" });
    if (property.status === "booked") return res.status(400).json({ success: false, message: "Property already booked" });
    const existingBooking = await Booking.findOne({ propertyId, userId: req.user._id, bookingStatus: "pending" });
    if (existingBooking) return res.status(400).json({ success: false, message: "You already have a pending booking for this property" });
    const booking = await Booking.create({
      propertyId,
      propertyTitle: property.title,
      ownerId: property.ownerId,
      userId: req.user._id,
      userName: req.user.name,
      phone: req.user.phone,
      email: req.user.email,
      message: message || "",
    });
    res.status(201).json({ success: true, message: "Booking request sent successfully", booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get user bookings
const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).populate("propertyId").sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { register, login, getProperties, bookProperty, getUserBookings };
