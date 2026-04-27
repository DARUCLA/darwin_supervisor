const db = require("../config/db");

// 🔹 LISTAR
exports.getAccionesEspecificas = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT ae.*, a.NOMBRE_ACCION
      FROM accion_especifica ae
      LEFT JOIN accion a ON ae.ID_ACCION = a.ID_ACCION
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔹 CREAR
exports.createAccionEspecifica = async (req, res) => {
  const { ID_ACCION, NOMBRE_ACCION_ESPECIFICA } = req.body;

  try {
    await db.query(
      `INSERT INTO accion_especifica (ID_ACCION, NOMBRE_ACCION_ESPECIFICA)
       VALUES (?, ?)`,
      [ID_ACCION, NOMBRE_ACCION_ESPECIFICA]
    );

    res.json({ message: "Acción específica creada" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};