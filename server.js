const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "desarrollo_personal"
});

db.connect((err) => {
    if (err) {
        console.log("Error de conexión");
    } else {
        console.log("Conectado a la base de datos");
    }
});

app.post("/insertar", (req, res) => {
    const { nombre, meta, fecha } = req.body;

    const sql = "INSERT INTO metas (nombre, meta, fecha) VALUES (?, ?, ?)";

    db.query(sql, [nombre, meta, fecha], (err, result) => {
        if (err) {
            res.status(500).json({ error: "Error al insertar" });
        } else {
            res.json({ mensaje: "Insertado correctamente" });
        }
    });
});

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});
