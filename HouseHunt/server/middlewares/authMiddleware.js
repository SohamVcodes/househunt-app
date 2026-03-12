const jwt = require("jsonwebtoken");
const User = require("../models/UserSchema");

const protect = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }
    if (!token) {
      return res.status(401).json({ success: false, message: "Not authorized, no token" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Not authorized, token failed" });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ success: false, message: "Admin access required" });
  }
};

const ownerOnly = (req, res, next) => {
  if (req.user && req.user.role === "owner") {
    if (!req.user.isApproved) {
      return res.status(403).json({ success: false, message: "Your account is pending admin approval" });
    }
    next();
  } else {
    res.status(403).json({ success: false, message: "Owner access required" });
  }
};

const renterOnly = (req, res, next) => {
  if (req.user && req.user.role === "renter") {
    next();
  } else {
    res.status(403).json({ success: false, message: "Renter access required" });
  }
};

module.exports = { protect, adminOnly, ownerOnly, renterOnly };
