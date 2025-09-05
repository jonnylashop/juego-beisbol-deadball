const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Configura la conexión a MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'ElReyLiquido',
    database: 'beisbol',
    port: 3307
});

// Revisa la conexión
db.connect((err) => {
    if (err) {
        console.error('Error al conectar a MySQL:', err);
    } else {
        console.log('Conexión a MySQL exitosa');
    }
});

// Ruta de registro
app.post('/register', (req, res) => {
    const { usuario, password } = req.body;
    if (!usuario || !password) {
        return res.status(400).json({ mensaje: 'Faltan datos' });
    }
    db.query('SELECT * FROM usuarios WHERE usuario = ?', [usuario], (err, results) => {
        if (err) {
            console.error('Error MySQL SELECT:', err);
            return res.status(500).json({ mensaje: 'Error en la base de datos' });
        }
        if (results.length > 0) {
            return res.status(409).json({ mensaje: 'El usuario ya existe' });
        }
        db.query('INSERT INTO usuarios (usuario, password) VALUES (?, ?)', [usuario, password], (err2) => {
            if (err2) {
                console.error('Error MySQL INSERT:', err2);
                return res.status(500).json({ mensaje: 'Error en la base de datos' });
            }
            res.json({ mensaje: 'Usuario registrado correctamente' });
        });
    });
});

// Ruta de login
app.post('/login', (req, res) => {
    const { usuario, password } = req.body;
    if (!usuario || !password) {
        return res.status(400).json({ mensaje: 'Faltan datos' });
    }
    db.query('SELECT * FROM usuarios WHERE usuario = ? AND password = ?', [usuario, password], (err, results) => {
        if (err) return res.status(500).json({ mensaje: 'Error en la base de datos' });
        if (results.length === 0) {
            return res.status(401).json({ mensaje: 'Usuario o contraseña incorrectos' });
        }
        res.json({ mensaje: 'Login exitoso', usuario: results[0].usuario });
    });
});

// Inicia el servidor
app.listen(3001, () => {
    console.log('Backend escuchando en http://localhost:3001');
});