const express = require("express");
const multer = require("multer");
const router = express.Router();
const ArticuloControlador = require("../controladores/articulo");

// Configuración de multer
const almacenamiento = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, require("path").join(__dirname, "../imagenes/articulos"));
    },
    filename: function (req, file, cb) {
        cb(null, "articulo-" + Date.now() + "-" + file.originalname);
    }
});

const subidas = multer({ storage: almacenamiento });

// Rutas de prueba
router.get("/ruta-de-prueba", ArticuloControlador.prueba);
router.get("/curso", ArticuloControlador.curso);

// Rutas CRUD
router.post("/articulo", ArticuloControlador.crear);             // Crear artículo
router.get("/articulos/:ultimos?", ArticuloControlador.listar); // Listar artículos
router.get("/articulo/:id", ArticuloControlador.uno);           // Obtener un artículo
router.put("/articulo/:id", ArticuloControlador.editar);        // Actualizar artículo
router.delete("/articulo/:id", ArticuloControlador.borrar);     // Borrar artículo

// Subir imagen
router.post(
    "/subir-imagen/:id",
    subidas.single("imagen"), // campo del formulario en Postman
    ArticuloControlador.subir
);

module.exports = router;
