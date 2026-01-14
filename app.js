let mysql = require("mysql");
let dbConfig = {
  host: "localhost",
  user: "root",
  password: "",
  database: "webbserverprogrammering",
};

// Demonstration av hur man läser från databas och skriver till konsol
let con = mysql.createConnection(dbConfig);
con.connect(function (err) {
  if (err) throw err; // felhantering
  console.log("Uppkopplad till databas!");
  // skicka query, https://www.w3schools.com/nodejs/nodejs_mysql_select.asp
  con.query("SELECT * FROM chatbot", function (err, result, fields) {
    if (err) throw err; // felhantering
    console.log(result); // skriv ut innehållet i databasen till kommandotolken
    // hantera enstaka objekt och attribut, t.ex.:
    console.log(result[0]); // skriver ut första raden (objektet) i tabellen
  });
});


const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));
app.listen(3000);
console.log("Webbservern körs på port 3000.");

app.get("/", function (req, res) {
  res.sendFile(__dirname + '/index.html');
});

app.get("/messages", function (req, res) {
  con = mysql.createConnection(dbConfig);
  con.connect(function (err) {
    if (err) throw err;
    con.query("SELECT * FROM chatbot", function (err, result, fields) {
      if (err) throw err;
      res.json(result);
    });
  });
});


