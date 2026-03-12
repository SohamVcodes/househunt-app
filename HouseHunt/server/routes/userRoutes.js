const express = require("express");
const router = express.Router();
const { register, login, getProperties, bookProperty, getUserBookings } = require("../controllers/userController");
const { protect, renterOnly } = require("../middlewares/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.get("/properties", getProperties);
router.post("/book-property", protect, renterOnly, bookProperty);
router.get("/my-bookings", protect, renterOnly, getUserBookings);

module.exports = router;
