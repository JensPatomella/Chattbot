let mysql = require("mysql");
let fs = require("fs");
let dbConfig = {
  host: "localhost",
  user: "root",
  password: "",
  database: "webbserverprogrammering",
};

const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));
app.listen(3000);
console.log("Webbservern körs på port 3000.");

function renderHTML(chatHTML) {
  let html = fs.readFileSync(__dirname + '/index.html', 'utf8');
  return html.replace('{{chat}}', chatHTML);
}

app.get("/", function (req, res) {
  res.send(renderHTML(''));
});

app.post("/send", function (req, res) {
  const message = req.body.message;
  con = mysql.createConnection(dbConfig);
  con.connect(function (err) {
    if (err) throw err;
    con.query("SELECT bot_response FROM chatbot WHERE user_message = ?", [message], function (err, result) {
      if (err) throw err;
      let chatHTML = '';
      if (result.length > 0) {
        const botResponse = result[0].bot_response;
        chatHTML = `<div class="message user"><strong>User:</strong> ${message}</div><div class="message bot"><strong>Bot:</strong> ${botResponse}</div>`;
        con.query("INSERT INTO chatbot (user_message, bot_response) VALUES (?, ?)", [message, botResponse], function (err) {
          if (err) throw err;
          res.send(renderHTML(chatHTML));
          con.end();
        });
      } else {
        chatHTML = `<div class="message user"><strong>User:</strong> ${message}</div>`;
        con.query("INSERT INTO chatbot (user_message) VALUES (?)", [message], function (err) {
          if (err) throw err;
          res.send(renderHTML(chatHTML));
          con.end();
        });
      }
    });
  });
});
