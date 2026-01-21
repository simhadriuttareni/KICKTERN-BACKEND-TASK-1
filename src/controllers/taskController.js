const pool = require("../config/db");

// CREATE TASK
exports.createTask = async (req, res) => {
  const { title, description } = req.body;

  try {
    await pool.query(
      "INSERT INTO tasks (title, description, user_id) VALUES ($1, $2, $3)",
      [title, description, req.user.id]
    );

    res.status(201).json({ message: "Task created" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET TASKS
exports.getTasks = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM tasks WHERE user_id = $1",
      [req.user.id]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE TASK
exports.updateTask = async (req, res) => {
  const { title, description } = req.body;

  try {
    await pool.query(
      "UPDATE tasks SET title=$1, description=$2 WHERE id=$3 AND user_id=$4",
      [title, description, req.params.id, req.user.id]
    );
    res.json({ message: "Task updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE TASK
exports.deleteTask = async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM tasks WHERE id=$1 AND user_id=$2",
      [req.params.id, req.user.id]
    );
    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
