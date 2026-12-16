const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware wajib di bagian atas
app.use(cors());
app.use(express.json());

// Data sementara di memori server
let todos = [
  { id: 1, text: "Belajar Express.js", completed: false },
  { id: 2, text: "Membuat REST API", completed: false },
  { id: 3, text: "Testing dengan Postman", completed: true }
];

// GET /api/todos -> ambil seluruh array to-do
app.get("/api/todos", (req, res) => {
  res.json({
    success: true,
    message: "Data to-do berhasil diambil",
    data: todos
  });
});

// POST /api/todos -> tambah to-do baru
app.post("/api/todos", (req, res) => {
  const rawText = req.body && typeof req.body.text === "string" ? req.body.text : "";
  const text = rawText.trim();

  if (!text) {
    return res.status(400).json({
      success: false,
      message: "Text to-do tidak boleh kosong"
    });
  }

  const nextId = todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
  const newTodo = {
    id: nextId,
    text,
    completed: false
  };

  todos.push(newTodo);

  res.status(201).json({
    success: true,
    message: "To-do berhasil ditambahkan",
    data: newTodo
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});