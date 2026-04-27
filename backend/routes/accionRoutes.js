const express = require("express");
const router = express.Router();
const controller = require("../controllers/accionController");

router.get("/", controller.getAcciones);
router.post("/", controller.createAccion);

module.exports = router;