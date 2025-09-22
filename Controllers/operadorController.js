const Operador = require("../Models/operador");

// 📌 GET - Listar todos
exports.getAll = async (req, res) => {
  try {
    const operadores = await Operador.find();
    res.json(operadores);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 GET - Buscar por ID
exports.getById = async (req, res) => {
  try {
    const operador = await Operador.findById(req.params.id);
    if (!operador) return res.status(404).json({ message: "Operador no encontrado" });
    res.json(operador);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 POST - Crear nuevo
exports.create = async (req, res) => {
  try {
    const nuevo = new Operador(req.body);
    const saved = await nuevo.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// 📌 PUT - Actualizar por ID
exports.update = async (req, res) => {
  try {
    const updated = await Operador.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Operador no encontrado" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// 📌 DELETE - Eliminar por ID
exports.remove = async (req, res) => {
  try {
    const deleted = await Operador.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Operador no encontrado" });
    res.json({ message: "Operador eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};