const express = require("express");

const router = express.Router();

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

router.get("/", (req, res) => {
  res.render("index", {
    title: "Mini Messageboard",
    messages: messages
  });
});

router.get("/new", (req, res) => {
  res.render("forms");
});

router.post("/new", (req, res) => {

  const messageText = req.body.messageText;
  const messageUser = req.body.messageUser;

  messages.push({
    text: messageText,
    user: messageUser,
    added: new Date()
  });
  

  res.redirect("/");
});
router.get("/message/:id", (req, res) => {
    

  const id = req.params.id;
  

  res.render("messages", {
    message: messages[id]
  });
});

module.exports = router;