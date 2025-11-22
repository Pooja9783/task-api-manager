const express = require('express');
const tasksData = require("./task.json")

const app = express();
const tasks = tasksData.tasks || tasksData


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Implement GET /tasks: Retrieve all tasks.
app.get("/tasks", (req, res) => {
    res.status(200).json(tasks);
});

// Implement GET /tasks/:id: Retrieve a specific task by its ID.
app.get("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
});


// Implement POST /tasks: Create a new task with the required fields (title, description, completed).

app.post("/tasks/", (req, res) => {

    const { title, description, completed } = req.body;

    if (!title || !description || completed === undefined) {
        return res.status(400).json({ message: "Invalid data" });
    }

    const task = {
        id: tasks.length + 1,
        title: req.body.title,
        description: req.body.description,
        completed: req.body.completed
    }
    tasks.push(task)

    res.status(201).json(task)
})

// Implement PUT /tasks/:id: Update an existing task by its ID.
app.put("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { title, description, completed } = req.body;

    // VALIDATION for test: completed must be boolean
    if (!title || !description || typeof completed !== "boolean") {
        return res.status(400).json({ message: "Invalid data" });
    }

    // FIX: tasks.tasks, NOT tasks
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    // Update
    task.title = title;
    task.description = description;
    task.completed = completed;

    return res.status(200).json(task);
});



// Implement DELETE /tasks/:id: Delete a task by its ID.

app.delete("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);

    // Find task index
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    // Remove the task
    const deletedTask = tasks.splice(index, 1)[0];

    res.status(200).json(deletedTask);
});









module.exports = app;