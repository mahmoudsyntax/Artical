// script.js

// Import express and start the web app

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Artical = require("./models/artical");
const { name } = require("ejs");

// connect with databise
mongoose
  .connect(
    "mongodb+srv://m7moudmagdyy:219332219332@cluster0.4huewtn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("connected succes");
  })
  .catch(() => {
    console.log("error with conecting");
  });

// Allow server to read JSON data in POST/PUT requests

app.use(express.json());

// Handle GET request on /hello and respond with "hello"
// To connect to the server, the client needs: method type, port, path, and server address
// [port] : 3000
// [path] : /hello
// [server address] : http://localhost
// [method type] : {get , post , put , delete , putch}

app.get("/hello", (req, res) => {
  res.send("hello");
});

// Send numbers 0 to 9 to the client (not the server)

app.get("/number", (req, res) => {
  let num = "";
  for (let i = 0; i < 10; i++) {
    num += i + " - ";
  }
  // res.send(`The Number are: ${num}`);
  // res.send("<h1>hello World</h1>")
  // res.sendFile(__dirname + "/views/numbers.html");
  res.render("numbers.ejs", {
    name: "badr",
    nums: num,
  });
});

// client = postman
// parameters -> {Query Params , path Params , body Params}

// Get two numbers from URL and send their sum to the client
// path Params:

app.get("/findSumation/:number1/:number2", (req, res) => {
  // in postman : localhost:3000/findSumation/1/2
  let num1 = req.params.number1; // 1
  let num2 = req.params.number2; // 2
  let total = +num1 + +num2;
  console.log(req.params.number1); // Show In Terminal
  res.send(`Sum Of Num: ${total}`);
});

// body Params:

app.get("/sayhello", (req, res) => {
  console.log(req.body);
  res.send(`hello ${req.body.name} and My Age Is: ${req.body.age}`);

  // res.json({
  //   name: req.body.name,
  //   age: req.body.age,
  // });
});

// Query Params:
// in postman : localhost:3000/quar?[age=50]

app.get("/quar", (req, res) => {
  console.log(`My Age Is: ${req.query.age}`);
  res.send(`My Age Is: ${req.query.age}`);
});

// return json not text

app.get("/json", (req, res) => {
  // in postman : localhost:3000/json?age=50
  res.json({
    age: req.query.age,
    language: "Arabic",
  });
});

// Handle POST request on /addCommit and respond with a confirmation message

app.post("/addCommit", (req, res) => {
  res.send("post requst on add commit");
});

// Handle put request
app.put("/test", (req, res) => {
  res.send("hello world");
});

// Handle delete request
app.delete("/del", (req, res) => {
  res.send("deleting");
});

// artical endpoint :
// build
app.post("/artical", async (req, res) => {
  const newArtical = new Artical();
  const artTitle = req.body.articalTitlt;
  const artBody = req.body.articalbody;

  newArtical.title = artTitle;
  newArtical.body = artBody;
  newArtical.numberOfLike = 0;
  await newArtical.save();

  res.json(newArtical);
});

// read :

app.get("/artical", async (req, res) => {
  const articals = await Artical.find();
  res.json(articals);
});

app.get("/artical/:articalId", async (req, res) => {
  const id = req.params.articalId;
  const artical = await Artical.findById(id);
  // in postman : localhost:3000/artical/68941277ad95be7f50ac85ef
  res.json(artical);
});

app.delete("/artical/:articalId", async (req, res) => {
  const id = req.params.articalId;
  const artical = await Artical.findByIdAndDelete(id);
  res.json(artical);
});

app.get("/showartical", async (req, res) => {
  const articals = await Artical.find();
  res.render("articals.ejs", {
    allArticals: articals,
  });
});
// Start the server and listen on port 3000

app.listen(3000, () => {
  console.log("I am Listing In Port 3000");
});

// node script.js [ubdate surver step to step]
// npx nodemon script.js => ubdate surver atomatic
