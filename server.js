const express = require("express");
const todoRouter = require("./routes/todo.routes");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/todo", todoRouter);

pool.query(`
CREATE TABLE IF NOT EXISTS todo (
  id SERIAL PRIMARY KEY,
  task VARCHAR(255) NOT NULL
)
`)
.then(() => console.log("Table created"))
.catch(err => console.log(err));

app.listen(PORT, () => {
  console.log(`Server is running on Port ${PORT}.`);
});
