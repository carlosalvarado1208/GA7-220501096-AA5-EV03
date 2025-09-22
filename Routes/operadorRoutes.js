const express = require("express");
const router = express.Router();
const operadorController = require("../Controllers/operadorController");

router.get("/", operadorController.getAll);
router.get("/:id", operadorController.getById);
router.post("/", operadorController.create);
router.put("/:id", operadorController.update);
router.delete("/:id", operadorController.remove);

module.exports = router;