const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");
const { createTaskSchema, updateTaskSchema } = require("../validators/task.validators");

exports.createTask = asyncHandler(async (req, res) => {
  const data = createTaskSchema.parse(req.body);
  const task = await Task.create({ ...data, userId: req.user.sub });
  res.status(201).json(task);
});

exports.listTasks = asyncHandler(async (req, res) => {
  const { q, status } = req.query;

  const filter = { userId: req.user.sub };
  if (status) filter.status = status;
  if (q) filter.title = { $regex: q, $options: "i" };

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.json(tasks);
});

exports.getTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, userId: req.user.sub });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
});

exports.updateTask = asyncHandler(async (req, res) => {
  const data = updateTaskSchema.parse(req.body);
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.sub },
    { $set: data },
    { new: true }
  );
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
});

exports.deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.sub });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.status(204).send();
});
