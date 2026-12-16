const API_URL = "http://localhost:3000/api/todos";

const input = document.querySelector("#input-tugas");
const btnTambah = document.querySelector("#btn-tambah");
const pesanError = document.querySelector("#pesan-error");
const daftar = document.querySelector("#daftar");
const taskCounter = document.querySelector("#task-counter");

function perbaruiCounter() {
  const semuaItem = daftar.querySelectorAll("li");
  const itemSelesai = daftar.querySelectorAll("li.selesai");
  taskCounter.textContent = `${itemSelesai.length} / ${semuaItem.length} Selesai`;
}

function buatElemenTugas(teks, selesai = false) {
  const item = document.createElement("li");
  item.className = "todo-item";
  if (selesai) {
    item.classList.add("selesai");
  }

  const todoLeft = document.createElement("div");
  todoLeft.className = "todo-left";

  const checkbox = document.createElement("i");
  checkbox.className = selesai
    ? "fa-solid fa-circle-check checkbox"
    : "fa-regular fa-circle checkbox";

  const spanTeks = document.createElement("span");
  spanTeks.textContent = teks;

  todoLeft.appendChild(checkbox);
  todoLeft.appendChild(spanTeks);

  const btnHapus = document.createElement("button");
  btnHapus.className = "delete-btn";
  btnHapus.innerHTML = '<i class="fa-solid fa-trash-can"></i>';

  btnHapus.addEventListener("click", (e) => {
    e.stopPropagation();
    item.remove();
    perbaruiCounter();
  });

  item.addEventListener("click", () => {
    item.classList.toggle("selesai");
    const isSelesai = item.classList.contains("selesai");
    checkbox.className = isSelesai
      ? "fa-solid fa-circle-check checkbox"
      : "fa-regular fa-circle checkbox";
    perbaruiCounter();
  });

  item.appendChild(todoLeft);
  item.appendChild(btnHapus);
  daftar.appendChild(item);
}

// Ambil data awal dari GET /api/todos
async function muatTodosDariServer() {
  try {
    const response = await fetch(API_URL);
    const result = await response.json();

    daftar.innerHTML = "";
    if (result.success && Array.isArray(result.data)) {
      result.data.forEach((todo) => {
        buatElemenTugas(todo.text, todo.completed);
      });
    }
    perbaruiCounter();
  } catch (error) {
    pesanError.textContent = "Gagal memuat data dari server (pastikan server.js aktif).";
  }
}

// Kirim data baru ke POST /api/todos
async function tambahTodoKeServer() {
  const teks = input.value.trim();

  if (teks === "") {
    pesanError.textContent = "Tugas tidak boleh kosong!";
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: teks })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      pesanError.textContent = result.message || "Gagal menambah tugas.";
      return;
    }

    pesanError.textContent = "";
    buatElemenTugas(result.data.text, result.data.completed);
    perbaruiCounter();
    input.value = "";
  } catch (error) {
    pesanError.textContent = "Server tidak merespons.";
  }
}

btnTambah.addEventListener("click", tambahTodoKeServer);

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    tambahTodoKeServer();
  }
});

muatTodosDariServer();