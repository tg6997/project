const express = require("express");
const router = express.Router();
const controller = require("../controllers/classController");

router.get("/", controller.getAllClasses);
router.post("/", controller.createClass);
router.put("/:id", controller.updateClass);
router.delete("/:id", controller.deleteClass);

module.exports = router;
