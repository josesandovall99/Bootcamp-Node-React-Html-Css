import express from "express";

const app = express();
const port = 3000;

const d = new Date();
let day = d.getDay();
var estado;
console.log(day);

function estadoDeSemana() {
  if(day === 6 || day === 7){
    return "fin de semana";
  }else{
    return "entre semana";
  }
}

app.get("/",(req, res) => {
  res.render("index.ejs", { dia: estadoDeSemana() });
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
