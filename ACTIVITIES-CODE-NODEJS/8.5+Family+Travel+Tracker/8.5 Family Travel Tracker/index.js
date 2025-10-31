import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "MiBD",
  password: "Jose123",
  port: 5432,
});
db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let currentUserId =1;

let Allusers = await db.query("SELECT * FROM users");
let users = Allusers.rows;

async function checkVisisted() {
  const result = await db.query("SELECT country_code FROM visited_countries");
  let countries = [];
  result.rows.forEach((country) => {
    countries.push(country.country_code);
  });
  return countries;
}

async function checkVisistedForUsers(user) {
  const result = await db.query(
    "SELECT country_code FROM visited_countries right JOIN users ON users.id = user_id where user_id = $1;",
    [user]
  );
  let countries = [];
  result.rows.forEach((country) => {
    countries.push(country.country_code);
  });
  return countries;
}

async function checkColorUsers(user) {
  const result = await db.query(
    "SELECT color FROM users  where id = $1;",
    [user]
  );
  let color = result.rows[0].color;
  console.log(color);
  return color;
}

app.get("/", async (req, res) => {
  const countries = await checkVisistedForUsers(currentUserId);
  var col = await checkColorUsers(currentUserId); console.log("color : "+col);
  res.render("index.ejs", {
    countries: countries,
    total: countries.length,
    users: users,
    color: col,
  });
  
});




app.post("/user", async (req, res) => {
  if (req.body["add"] === "new") {

    res.render("new.ejs")

  } else {
    var user = req.body["user"];
    currentUserId =  req.body["user"];
    var col = await checkColorUsers(user); console.log("color : "+col);
    const countries = await checkVisistedForUsers(user);
    res.render("index.ejs", {
      countries: countries,
      total: countries.length,
      users: users,
      color: col,
    });
  }
});

app.post("/add", async (req, res) => {
  const input = req.body["country"];
  

  try {
    const result = await db.query(
      "SELECT country_code FROM countries WHERE LOWER(country_name) LIKE '%' || $1 || '%';",
      [input.toLowerCase()]
    );

    const data = result.rows[0];
    const countryCode = data.country_code;
    try {
      
      await db.query(
        "INSERT INTO visited_countries (country_code,user_id) VALUES ($1,$2)",
        [countryCode,currentUserId]
      );
      
      res.redirect("/");
    } catch (err) {
      console.log(err);
    }
  } catch (err) {
    console.log(err);
  }
});

app.post("/new", async (req, res) => {
  //Hint: The RETURNING keyword can return the data that was inserted.
  //https://www.postgresql.org/docs/current/dml-returning.html
  const name = req.body.name;
  const color = req.body.color;

  const result = await db.query(
    "INSERT INTO users (name, color) VALUES($1, $2) RETURNING *;",
    [name, color]
  );

  const id = result.rows[0].id;
  currentUserId = id;

  res.redirect("/");
});
  


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
