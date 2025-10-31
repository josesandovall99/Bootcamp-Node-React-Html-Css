import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let items = [];

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "MiBD",
  password: "Jose123",
  port: 5432,
});
db.connect();

async function listarItems() {

  const result = await db.query("SELECT * FROM items ORDER BY id");
  let titles = []; console.log("++++++"+result.rows[0].id)
  result.rows.forEach((til) => {
    titles.push(til);
  });
  
  return titles;
}

app.get("/", async(req, res) => {
  var items = await listarItems()
  res.render("index.ejs", {
    listTitle: "Today", 
    listItems: items,
  });
});

app.post("/add", async(req, res) => {
  const item = req.body.newItem;
  await db.query(
    "INSERT INTO items (title) VALUES ($1)",
    [item]
  );
  res.redirect("/");
});

app.post("/edit", async(req, res) => {

  const newItem = req.body.updatedItemTitle; console.log(newItem);
  const newItemid = req.body.updatedItemId; console.log(newItemid);
  await db.query(
    "UPDATE items SET title = ($1) where id = ($2)",
    [newItem, newItemid]
  );
  items = [];
  res.redirect("/");

});

app.post("/delete", async(req, res) => {

  const itemDeleteId = req.body.deleteItemId;
  await db.query(
    "DELETE FROM items where id = ($1)",
    [itemDeleteId]
  );
  items = [];
  res.redirect("/");


});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
