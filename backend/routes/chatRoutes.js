const express = require("express");

const router = express.Router();

const {
  saveChat,
  getChats,
  askQuestion,
} = require("../controllers/chatController");

router.post("/", saveChat);
router.get("/", getChats);
router.post("/ask", askQuestion);

module.exports = router;