const express = require("express");
const path = require("path");
const app = express();

const SECRET_PATH = "/" + Math.random().toString(36).slice(2, 12);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let messages = [];

app.get(SECRET_PATH, (req, res) => {
  res.send(`
    <h1>💬 Secret Board</h1>
    <form method="POST" action="${SECRET_PATH}">
      <textarea name="msg" rows="4" cols="40" placeholder="Écris ton message..."></textarea><br><br>
      <button>Envoyer</button>
    </form>
    <h2>Messages :</h2>
    <ul>
      ${messages.map(m => `<li>${m}</li>`).join("")}
    </ul>
  `);
});

app.post(SECRET_PATH, (req, res) => {
  messages.push(req.body.msg.slice(0, 400));
  res.redirect(SECRET_PATH);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("🚀 Serveur lancé");
  console.log("🔑 URL secrète :", SECRET_PATH);
});
