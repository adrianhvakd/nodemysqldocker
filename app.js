const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const pool = mysql.createPool({
  host: 'db',
  user: 'usuario',
  password: 'contrasena',
  database: 'upds2025',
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

app.listen(port, () => {
  console.log(`App escuchando en http://localhost:${port}`);
});
