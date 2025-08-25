const express = require("express");
const morgan = require("morgan");
require("dotenv").config();

const app = express();

app.use(express.static("public"));
app.use(morgan("dev"));
// routes
// app.get("/", (request, response) => {
//   response.json({ data: "Hello World!" });
// });

const isAuthenticated = (req, res, next) => {
  if (req.query.secret === "123") next();
  res.status(403).json({ error: "please provide the secret" });
};

app.get("/dashboard", isAuthenticated, (req, res) => {
  res.json({ data: "user sensitive data" });
});

app.get("/home", (request, response, next) => {
  response.sendFile(__dirname + "/views/home-page.html");
});

// cat route:
app.get("/cat", (request, response, next) => {
  response.sendFile(__dirname + "/views/cat-page.html");
});

app.get("/cat", (request, response, next) => {
  response.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Cat</title>
          <link rel="stylesheet" href="/stylesheets/style.css" />
        </head>
        <body>
          <h1>Cat</h1>
          <p>This is my second route</p>
          <img src="/images/cat.jpg" />
        </body>
      </html>
    `);
});

// run the app :
app.listen(process.env.SERVER_PORT, (error) => {
  if (error) {
    console.error(error);
    return;
  }
  console.log("App is running on port:" + process.env.SERVER_PORT);
});
