import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
var name;


function numeroDeLetras(nombre,apellido) {
  
  var name = nombre+apellido;
  return name.length;
}


app.get("/", (req, res) => {

  res.render("index.ejs",{
    title: "<h1>introduce el nombre</h1>",
  });

});

app.post("/submit", (req, res) => {

  var title = `<h1 class="animate__animated animate__bounce">Tu nombre tiene 
  ${numeroDeLetras(req.body["fName"],req.body["lName"])} letras.</h1>`
  res.render("index.ejs",{
    titleName: title,
})
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
