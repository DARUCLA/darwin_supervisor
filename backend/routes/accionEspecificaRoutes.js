const express = require("express");
const router = express.Router();
const controller = require("../controllers/accionEspecificaController");

router.get("/", controller.getAccionesEspecificas);
router.post("/", controller.createAccionEspecifica);

module.exports = router;