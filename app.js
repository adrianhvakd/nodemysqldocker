const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const app = express();

const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const pool = mysql.createPool({
  host: process.env.MYSQLHOST || 'db',
  port: process.env.MYSQLPORT || 3306,
  user: process.env.MYSQLUSER || 'usuario',
  password: process.env.MYSQLPASSWORD || 'contrasena',
  database: process.env.MYSQLDATABASE || 'upds2025',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const promisePool = pool.promise();

app.get('/', async (req, res) => {
  try {
    const [rows] = await promisePool.query(
      'SELECT id_usuario, nombre, usuario, contraseña FROM usuarios'
    );
    res.render('index', { usuarios: rows });
  } catch (err) {
    console.error('Error al consultar la base de datos:', err);
    res.send('Error al consultar la base de datos');
  }
});

app.get('/test-db', async (req, res) => {
  try {
    const [rows] = await promisePool.query('SELECT 1 + 1 AS result');
    res.json({
      success: true,
      message: 'Conexión a MySQL exitosa',
      config: {
        host: process.env.MYSQLHOST || 'db',
        port: process.env.MYSQLPORT || 3306,
        database: process.env.MYSQLDATABASE || 'upds2025'
      },
      result: rows
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
      config: {
        host: process.env.MYSQLHOST || 'db',
        port: process.env.MYSQLPORT || 3306,
        database: process.env.MYSQLDATABASE || 'upds2025'
      }
    });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`App escuchando en puerto ${port}`);
  console.log(`Conectando a MySQL en: ${process.env.MYSQLHOST || 'db'}`);
});