const express = require("express");
const {
    createJob,
    getAllJobs,
    getMyJobs,
    updateJob,
    deleteJob,
    getJobById
} = require("../controllers/jobController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

// Public route: students and visitors can browse active jobs.
router.get("/", getAllJobs);

// Recruiter-only routes.
router.post("/", protect, authorize("recruiter"), createJob);
router.get("/my-jobs", protect, authorize("recruiter"), getMyJobs);
router.put("/:id", protect, authorize("recruiter"), updateJob);
router.delete("/:id", protect, authorize("recruiter"), deleteJob);
router.get("/:id", getJobById);

module.exports = router;