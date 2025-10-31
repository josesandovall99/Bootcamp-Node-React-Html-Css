import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;
var street;
var pet;

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/submit", (req, res, next) => {
  console.log(req.body);
  street = req.body.street;
  pet = req.body.pet;
  res.send(`<h1>your band name is:</h1>
    <p>${street + " " + pet}</p>`);

  next();
});



app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
