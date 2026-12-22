const Application = require("../models/Application");
const Job = require("../models/Job");

// APPLY FOR JOB
const applyForJob = async (req, res) => {
    try {
        const { coverLetter, resume } = req.body;

        // 1. Check whether job exists
        const job = await Job.findById(req.params.jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        // 2. Check whether job is active
        if (job.status !== "Active") {
            return res.status(400).json({
                success: false,
                message: "This job is no longer accepting applications"
            });
        }

        // 3. Check duplicate application
        const existingApplication = await Application.findOne({
            student: req.user.userId,
            job: job._id
        });

        if (existingApplication) {
            return res.status(409).json({
                success: false,
                message: "You have already applied for this job"
            });
        }

        // 4. Create application
        const application = await Application.create({
            student: req.user.userId,
            job: job._id,
            recruiter: job.recruiter,
            coverLetter,
            resume
        });

        // 5. Send response
        return res.status(201).json({
            success: true,
            message: "Job application submitted successfully",
            application
        });

    } catch (error) {
        console.error("Apply job error:", error);

        // Handle duplicate-key error from unique index
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "You have already applied for this job"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// GET MY APPLICATIONS
const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            student: req.user.userId
        })
            .populate("job")
            .populate("recruiter", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        console.error("Get applications error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};
module.exports = {
    applyForJob,
    getMyApplications

};