const db = require("../config/db");

exports.getAcciones = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM accion");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createAccion = async (req, res) => {
  const { NOMBRE_ABREVIADO, NOMBRE_ACCION, CODIGO_A_E } = req.body;

  try {
    await db.query(
      "INSERT INTO accion (NOMBRE_ABREVIADO, NOMBRE_ACCION, CODIGO_A_E) VALUES (?, ?, ?)",
      [NOMBRE_ABREVIADO, NOMBRE_ACCION, CODIGO_A_E]
    );
    res.json({ message: "Acción creada" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};