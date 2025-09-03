import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root', // Ganti dengan user MySQL Anda
  password: 'Test1234', // Ganti dengan password MySQL Anda
  database: 'windows', // Ganti dengan nama database Anda
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;