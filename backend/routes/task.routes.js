import express from "express";
import Task from "../models/Task.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// create task
router.post("/", protect, async (req, res) => {
    const task = await Task.create({
        ...req.body,
        user: req.user.id,
    });
    res.status(201).json(task);
});

// get tasks
router.get("/", protect, async (req, res) => {
    const tasks = await Task.find({ user: req.user.id });
    res.json(tasks);
});

// update
router.put("/:id", protect, async (req, res) => {
    const task = await Task.findOneAndUpdate(
        { _id: req.params.id, user: req.user.id },
        req.body,
        { new: true },
    );

    res.json(task);
});

// delete
router.delete("/:id", protect, async (req, res) => {
    await Task.findOneAndDelete({
        _id: req.params.id,
        user: req.user.id,
    });

    res.json({ message: "deleted" });
});

export default router;
