const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const {
  addProperty, getOwnerProperties, updateProperty,
  deleteProperty, getOwnerBookings, updateBookingStatus,
} = require("../controllers/ownerController");
const { protect, ownerOnly } = require("../middlewares/authMiddleware");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/\s/g, "_")}`),
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const types = /jpeg|jpg|png|webp/;
    const isValid = types.test(path.extname(file.originalname).toLowerCase());
    cb(null, isValid);
  },
  limits: { fileSize: 5 * 1024 * 1024 },
});

router.post("/add-property", protect, ownerOnly, upload.array("images", 5), addProperty);
router.get("/properties", protect, ownerOnly, getOwnerProperties);
router.put("/update-property/:id", protect, ownerOnly, upload.array("images", 5), updateProperty);
router.delete("/delete-property/:id", protect, ownerOnly, deleteProperty);
router.get("/bookings", protect, ownerOnly, getOwnerBookings);
router.put("/update-booking-status/:id", protect, ownerOnly, updateBookingStatus);

module.exports = router;
