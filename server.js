const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Task = require("./Task");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
console.log("MongoDB connected successfully");

app.listen(5000, () => {
console.log("Server running on port 5000");
});
})
.catch((err) => console.log(err));

app.get("/", (req, res) => {
res.send("Backend is working");
});

app.get("/tasks", async (req, res) => {
const tasks = await Task.find();
res.json(tasks);
});

app.post("/tasks", async (req, res) => {
const task = await Task.create(req.body);
res.status(201).json(task);
});

app.patch("/tasks/:id", async (req, res) => {
const task = await Task.findByIdAndUpdate(
req.params.id,
req.body,
{ new: true, runValidators: true }
);
res.json(task);
});

app.delete("/tasks/:id", async (req, res) => {
await Task.findByIdAndDelete(req.params.id);
res.json({ message: "Task deleted" });
});