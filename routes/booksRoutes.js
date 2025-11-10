const express = require("express");
const router = express.Router();
const controller = require("../controllers/booksController");

// Rute CRUD Lengkap
router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.patch("/:id", controller.patch); // ✅ PATCH route baru
router.delete("/:id", controller.delete);

module.exports = router;
