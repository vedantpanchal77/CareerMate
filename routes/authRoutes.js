const express = require("express");

const {
    registerUser,
    loginUser,
    getMe,
    logoutUser,
    updateProfile


} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");


const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/me", protect, getMe);
router.post("/logout", logoutUser);
router.put("/update-profile", protect, updateProfile);

module.exports = router;