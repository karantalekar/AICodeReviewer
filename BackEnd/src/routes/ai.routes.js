const express = require("express");
const aiController = require("../controllers/ai.controller"); //getreview

const router = express.Router(); //instance

router.post("/get-review", aiController.getReview);

module.exports = router;
