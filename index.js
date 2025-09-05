const { conexion } = require("./basededatos/conexion");
const express = require("express");
const cors = require("cors");

console.log(" App de Node arrancada");

// Conectar a la base de datos
conexion();

// Crear servidor Node
const app = express();
const puerto = 3900;

// ...existing code...
const path = require("path");
app.use("/api/imagen", express.static(path.join(__dirname, "imagenes/articulos")));
// ...existing code...

// Configurar CORS
app.use(cors());

// Convertir body a objeto js
app.use(express.json());

// Cargar rutas
const rutas_articulo = require("./rutas/articulo");
app.use("/api", rutas_articulo);

// Rutas de prueba
app.get("/probando", (req, res) => {
    console.log("Se ha ejecutado el endpoint /probando");

    return res.status(200).json([
        {
            curso: "Master en React",
            autor: "Carlos Arias",
            url: "www.stscloud.com.gt"
        },
        {
            curso: "Master en React",
            autor: "Carlos Arias",
            url: "www.stscloud.com.gt"
        }
    ]);
});

app.get("/", (req, res) => {
    console.log("Se ha ejecutado el endpoint /");

    return res.status(200).send(`
        <h1>Bienvenido a mi API REST con Node.js </h1>
    `);
});

// Crear servidor y escuchar peticiones
app.listen(puerto, () => {
    console.log(" Servidor corriendo en el puerto: " + puerto);
});
