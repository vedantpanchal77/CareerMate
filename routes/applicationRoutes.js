const express = require("express");

const {
    applyForJob,
    getMyApplications

} = require("../controllers/applicationController");

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

// Student applies for a job
router.post("/:jobId", protect, authorize("student"), applyForJob);
// Student views their applications
router.get("/my-applications", protect, authorize("student"), getMyApplications);

module.exports = router;