const Job = require("../models/Job");

const createJob = async (req, res) => {
    try {
        const {
            title,
            company,
            description,
            location,
            salary,
            jobType,
            skills
        } = req.body;

        if (!title?.trim() || !company?.trim() ||
            !description?.trim() || !location?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title, company, description and location are required"
            });
        }

        const job = await Job.create({
            title: title.trim(),
            company: company.trim(),
            description: description.trim(),
            location: location.trim(),
            salary,
            jobType,
            skills: Array.isArray(skills) ? skills : [],
            recruiter: req.user.userId
        });

        return res.status(201).json({
            success: true,
            message: "Job created successfully",
            job
        });
    } catch (error) {
        console.error("Create job error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

const getAllJobs = async (req, res) => {
    try {
        const { search, location, jobType } = req.query;
        const filter = { status: "Active" };

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { company: { $regex: search, $options: "i" } },
                { skills: { $regex: search, $options: "i" } }
            ];
        }

        if (location) {
            filter.location = { $regex: location, $options: "i" };
        }

        if (jobType) {
            filter.jobType = jobType;
        }

        const jobs = await Job.find(filter)
            .populate("recruiter", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });
    } catch (error) {
        console.error("Get jobs error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

const getMyJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ recruiter: req.user.userId })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });
    } catch (error) {
        console.error("Get my jobs error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        if (job.recruiter.toString() !== req.user.userId) {
            return res.status(403).json({
                success: false,
                message: "You can update only your own jobs"
            });
        }

        const allowedFields = [
            "title", "company", "description", "location",
            "salary", "jobType", "skills", "status"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                job[field] = req.body[field];
            }
        });

        await job.save();

        return res.status(200).json({
            success: true,
            message: "Job updated successfully",
            job
        });
    } catch (error) {
        console.error("Update job error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        if (job.recruiter.toString() !== req.user.userId) {
            return res.status(403).json({
                success: false,
                message: "You can delete only your own jobs"
            });
        }

        await job.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Job deleted successfully"
        });
    } catch (error) {
        console.error("Delete job error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};
const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        res.status(200).json({
            success: true,
            job
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};
module.exports = {
    createJob,
    getAllJobs,
    getMyJobs,
    updateJob,
    deleteJob,
    getJobById
};
// 6b27d9cfa8de1249f18dba7b