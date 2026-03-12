const Property = require("../models/PropertySchema");
const Booking = require("../models/BookingSchema");

// Add property
const addProperty = async (req, res) => {
  try {
    const { title, description, location, rentAmount, propertyType, amenities, bedrooms, bathrooms, area } = req.body;
    const images = req.files ? req.files.map((f) => `/uploads/${f.filename}`) : [];
    const amenitiesArr = amenities ? (Array.isArray(amenities) ? amenities : amenities.split(",").map(a => a.trim())) : [];
    const property = await Property.create({
      ownerId: req.user._id,
      ownerName: req.user.name,
      title, description, location,
      rentAmount: Number(rentAmount),
      propertyType, amenities: amenitiesArr,
      images, bedrooms: Number(bedrooms) || 1,
      bathrooms: Number(bathrooms) || 1,
      area: area || "",
    });
    res.status(201).json({ success: true, message: "Property added successfully", property });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get owner properties
const getOwnerProperties = async (req, res) => {
  try {
    const properties = await Property.find({ ownerId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, properties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update property
const updateProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const property = await Property.findOne({ _id: id, ownerId: req.user._id });
    if (!property) return res.status(404).json({ success: false, message: "Property not found" });
    const updates = { ...req.body };
    if (req.files && req.files.length > 0) {
      updates.images = req.files.map((f) => `/uploads/${f.filename}`);
    }
    if (updates.amenities && typeof updates.amenities === "string") {
      updates.amenities = updates.amenities.split(",").map(a => a.trim());
    }
    const updated = await Property.findByIdAndUpdate(id, updates, { new: true });
    res.json({ success: true, message: "Property updated successfully", property: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete property
const deleteProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const property = await Property.findOne({ _id: id, ownerId: req.user._id });
    if (!property) return res.status(404).json({ success: false, message: "Property not found" });
    await Property.findByIdAndDelete(id);
    await Booking.deleteMany({ propertyId: id });
    res.json({ success: true, message: "Property deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get owner bookings
const getOwnerBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ ownerId: req.user._id }).populate("propertyId").sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update booking status
const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { bookingStatus } = req.body;
    const booking = await Booking.findOne({ _id: id, ownerId: req.user._id });
    if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });
    booking.bookingStatus = bookingStatus;
    await booking.save();
    if (bookingStatus === "approved") {
      await Property.findByIdAndUpdate(booking.propertyId, { status: "booked" });
    } else if (bookingStatus === "rejected") {
      await Property.findByIdAndUpdate(booking.propertyId, { status: "available" });
    }
    res.json({ success: true, message: `Booking ${bookingStatus} successfully`, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { addProperty, getOwnerProperties, updateProperty, deleteProperty, getOwnerBookings, updateBookingStatus };
