const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "../data/books.json");

// Fungsi baca data JSON dengan perlindungan error
const readData = () => {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify([], null, 2));
      return [];
    }

    const content = fs.readFileSync(filePath, "utf-8");
    if (!content.trim()) return [];
    return JSON.parse(content);
  } catch (err) {
    console.error("❌ Gagal membaca data JSON:", err.message);
    return [];
  }
};

// Fungsi tulis data JSON dengan formatting rapi
const writeData = (data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("❌ Gagal menulis data JSON:", err.message);
  }
};

// ===================== CRUD CONTROLLER =====================

// GET semua data
exports.getAll = (req, res) => {
  const data = readData();
  res.status(200).json({
    status: "success",
    message: "Berhasil mengambil semua data buku",
    total: data.length,
    data,
  });
};

// GET by ID
exports.getById = (req, res) => {
  const data = readData();
  const book = data.find((b) => b.id === parseInt(req.params.id));

  if (!book) {
    return res.status(404).json({
      status: "fail",
      message: "Data dengan ID tersebut tidak ditemukan",
    });
  }

  res.status(200).json({
    status: "success",
    message: "Berhasil mengambil data buku berdasarkan ID",
    data: book,
  });
};

// POST (tambah data baru)
exports.create = (req, res) => {
  const body = req.body || {};
  const { title, author, year } = body;

  if (!title || !author || !year) {
    return res.status(400).json({
      status: "fail",
      message: "Field title, author, dan year wajib diisi",
    });
  }

  const data = readData();
  const newBook = {
    id: data.length ? data[data.length - 1].id + 1 : 1,
    title,
    author,
    year,
  };

  data.push(newBook);
  writeData(data);

  res.status(201).json({
    status: "success",
    message: "Data buku berhasil ditambahkan",
    data: newBook,
  });
};

// PUT (update seluruh data)
exports.update = (req, res) => {
  const { id } = req.params;
  const body = req.body || {};
  const { title, author, year } = body;
  const data = readData();

  const index = data.findIndex((b) => b.id === parseInt(id));
  if (index === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Data dengan ID tersebut tidak ditemukan",
    });
  }

  if (!title || !author || !year) {
    return res.status(400).json({
      status: "fail",
      message: "Semua field wajib diisi (title, author, year)",
    });
  }

  data[index] = { id: parseInt(id), title, author, year };
  writeData(data);

  res.status(200).json({
    status: "success",
    message: "Data buku berhasil diperbarui",
    data: data[index],
  });
};

// PATCH (update sebagian data)
exports.patch = (req, res) => {
  const { id } = req.params;
  const updates = req.body || {};
  const data = readData();

  const index = data.findIndex((b) => b.id === parseInt(id));
  if (index === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Data dengan ID tersebut tidak ditemukan",
    });
  }

  // Ambil data lama dan gabungkan dengan field baru
  const oldBook = data[index];
  const updatedBook = { ...oldBook, ...updates };

  data[index] = updatedBook;
  writeData(data);

  res.status(200).json({
    status: "success",
    message: "Data buku berhasil diperbarui sebagian (PATCH)",
    data: updatedBook,
  });
};

// DELETE (hapus data)
exports.delete = (req, res) => {
  const { id } = req.params;
  const data = readData();

  const index = data.findIndex((b) => b.id === parseInt(id));
  if (index === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Data tidak ditemukan atau sudah dihapus",
    });
  }

  const deleted = data[index];
  data.splice(index, 1);
  writeData(data);

  res.status(200).json({
    status: "success",
    message: `Data buku '${deleted.title}' berhasil dihapus`,
  });
};
