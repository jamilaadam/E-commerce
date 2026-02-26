const express = require("express");
const router = express.Router();

const upload = require("../Middleware/Upload");
const {
  create,
  read,
  remove,
  getSingle,
  update
} = require("../Controller/ProductController");

// CREATE
router.post("/", upload.single("image"), create);

// READ ALL
router.get("/", read);

// READ SINGLE
router.get("/:id", getSingle);

// UPDATE
router.put("/:id", upload.single("image"), update);

// DELETE
router.delete("/:id", remove);

module.exports = router;
