const express = require("express");
const cors = require("cors");

const app = express();

// 🔹 Middlewares
app.use(cors());
app.use(express.json());

// 🔹 Ruta base
app.get("/", (req, res) => {
  res.send("🚀 API funcionando correctamente");
});

// 🔹 Importar rutas
const accionRoutes = require("./routes/accionRoutes");
const accionEspecificaRoutes = require("./routes/accionEspecificaRoutes");
const authRoutes = require("./routes/authRoutes");

// 🔹 Usar rutas
app.use("/api/acciones", accionRoutes);
app.use("/api/acciones-especificas", accionEspecificaRoutes);
app.use("/api/auth", authRoutes);

// 🔹 Middleware de manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Error interno del servidor",
  });
});

// 🔹 Puerto
const PORT = 3000;

// 🔹 Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});