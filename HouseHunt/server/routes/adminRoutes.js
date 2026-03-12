const express = require("express");
const router = express.Router();
const { getAllUsers, getAllProperties, getAllBookings, approveOwner, deleteUser, getDashboardStats } = require("../controllers/adminController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

router.get("/stats", protect, adminOnly, getDashboardStats);
router.get("/users", protect, adminOnly, getAllUsers);
router.get("/properties", protect, adminOnly, getAllProperties);
router.get("/bookings", protect, adminOnly, getAllBookings);
router.put("/approve-owner/:id", protect, adminOnly, approveOwner);
router.delete("/delete-user/:id", protect, adminOnly, deleteUser);

module.exports = router;
