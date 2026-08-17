import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "cuidadores_app"
});

db.connect((err) => {
  if (err) throw err;
  console.log("Conectado a MySQL - cuidadores_app");
});
