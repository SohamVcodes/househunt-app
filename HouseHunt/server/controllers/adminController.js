const User = require("../models/UserSchema");
const Property = require("../models/PropertySchema");
const Booking = require("../models/BookingSchema");

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } }).select("-password").sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all properties
const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find().populate("ownerId", "name email").sort({ createdAt: -1 });
    res.json({ success: true, properties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all bookings
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("propertyId").populate("userId", "name email").sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Approve or reject owner
const approveOwner = async (req, res) => {
  try {
    const { id } = req.params;
    const { isApproved } = req.body;
    const user = await User.findOne({ _id: id, role: "owner" });
    if (!user) return res.status(404).json({ success: false, message: "Owner not found" });
    user.isApproved = isApproved;
    await user.save();
    res.json({ success: true, message: `Owner ${isApproved ? "approved" : "rejected"} successfully`, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete user
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get dashboard stats
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "renter" });
    const totalOwners = await User.countDocuments({ role: "owner" });
    const pendingOwners = await User.countDocuments({ role: "owner", isApproved: false });
    const totalProperties = await Property.countDocuments();
    const availableProperties = await Property.countDocuments({ status: "available" });
    const totalBookings = await Booking.countDocuments();
    const pendingBookings = await Booking.countDocuments({ bookingStatus: "pending" });
    res.json({
      success: true,
      stats: { totalUsers, totalOwners, pendingOwners, totalProperties, availableProperties, totalBookings, pendingBookings },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllUsers, getAllProperties, getAllBookings, approveOwner, deleteUser, getDashboardStats };
