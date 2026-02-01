const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// ADD TASK
router.post("/", async (req, res) => {
  const newTask = new Task({
    text: req.body.text,
  });

  const savedTask = await newTask.save();
  res.json(savedTask);
});

// GET ALL TASKS
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// DELETE TASK
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

module.exports = router;
