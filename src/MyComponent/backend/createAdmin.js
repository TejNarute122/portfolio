const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");

async function createAdmin() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",      // your MySQL username
    password: "",      // your MySQL password
    database: "portfolioDB"
  });
  const hash = await bcrypt.hash("admin123", 10); // password: admin123
  await connection.execute(
    "INSERT INTO admin (username, password) VALUES (?, ?)",
    ["admin", hash]
  );
  console.log("Admin user created!");
  await connection.end();
}
createAdmin();