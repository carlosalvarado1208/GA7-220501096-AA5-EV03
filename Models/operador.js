const mongoose = require("mongoose");

const operadorSchema = new mongoose.Schema({
  identificacion: { type: Number, required: true, unique: true },
  nombre: { type: String, required: true, trim: true },
  apellidos: { type: String, required: true, trim: true },
  cedula: { type: String, required: true, unique: true },
  fk_OPERADOR_ADMINISTRADOR: { type: Number },
  fechaIngreso: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Operador", operadorSchema, "operador"); // 👈 fuerza el nombre exacto de la colección
