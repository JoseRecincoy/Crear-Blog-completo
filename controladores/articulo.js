const fs = require("fs");
const Articulo = require("../modelos/articulo");
const { validarArticulo } = require("../helpers/validar");

// Acción de prueba
const prueba = (req, res) => {
    return res.status(200).json({
        mensaje: "Soy una acción de prueba del controlador de artículos"
    });
};

// Otra acción de prueba
const curso = (req, res) => {
    return res.status(200).send(`<h1>Hola mundo desde Desarrollo WEB en UMG</h1>`);
};

// Crear artículo
const crear = async (req, res) => {
    try {
        let parametros = req.body;

        // Validar datos
        validarArticulo(parametros);

        // Crear objeto a guardar
        const articulo = new Articulo(parametros);

        // Guardar en la BD
        const articuloGuardado = await articulo.save();

        return res.status(200).json({
            status: "success",
            articulo: articuloGuardado,
            mensaje: "Artículo creado con éxito"
        });

    } catch (error) {
        // Capturamos el error de validación
        return res.status(400).json({
            status: "error",
            mensaje: "Faltan datos por enviar o son inválidos",
            detalles: error.message // Muestra el mensaje de error de la función de validación
        });
    }
};

// Listar artículos
const listar = async (req, res) => {
    try {
        const ultimos = req.params.ultimos || 0;

        const consulta = await Articulo.find({})
            .sort({ fecha: -1 })
            .limit(ultimos);

        if (!consulta || consulta.length === 0) {
            return res.status(404).json({
                status: "error",
                mensaje: "No se han encontrado artículos"
            });
        }

        return res.status(200).json({
            status: "success",
            contador: consulta.length,
            articulos: consulta
        });

    } catch (error) {
        return res.status(500).json({
            status: "error",
            mensaje: "Error al listar artículos"
        });
    }
};

// Obtener un artículo
const uno = async (req, res) => {
    try {
        let id = req.params.id;
        const articulo = await Articulo.findById(id);

        if (!articulo) {
            return res.status(404).json({
                status: "error",
                mensaje: "No se ha encontrado el artículo"
            });
        }

        return res.status(200).json({
            status: "success",
            articulo
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            mensaje: "Error al obtener el artículo"
        });
    }
};

// Borrar artículo
const borrar = async (req, res) => {
    try {
        const articulo_id = req.params.id;
        const articuloBorrado = await Articulo.findByIdAndDelete(articulo_id);

        if (!articuloBorrado) {
            return res.status(404).json({
                status: "error",
                mensaje: "Artículo no encontrado"
            });
        }

        return res.status(200).json({
            status: "success",
            articulo: articuloBorrado,
            mensaje: "Artículo borrado correctamente"
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            mensaje: "Error al borrar el artículo"
        });
    }
};

// Editar artículo
const editar = async (req, res) => {
    try {
        const articuloId = req.params.id;
        const parametros = req.body;

        // Validar datos
        validarArticulo(parametros);

        const articuloActualizado = await Articulo.findByIdAndUpdate(
            articuloId,
            parametros,
            { new: true }
        );

        if (!articuloActualizado) {
            return res.status(404).json({
                status: "error",
                mensaje: "Artículo no encontrado"
            });
        }

        return res.status(200).json({
            status: "success",
            articulo: articuloActualizado
        });

    } catch (error) {
        // Capturamos el error de validación y otros errores
        return res.status(400).json({
            status: "error",
            mensaje: "Error al actualizar el artículo",
            detalles: error.message
        });
    }
};

// Subir archivo (imagen)
const subir = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                status: "error",
                mensaje: "No se ha subido ningún archivo"
            });
        }

        let archivo = req.file.originalname;
        let archivo_split = archivo.split(".");
        let archivo_extension = archivo_split.pop().toLowerCase();

        if (!["png", "jpg", "jpeg", "gif"].includes(archivo_extension)) {
            fs.unlinkSync(req.file.path); // borrar archivo inválido
            return res.status(400).json({
                status: "error",
                mensaje: "Extensión de archivo no válida"
            });
        }

        // Actualizar el artículo con el nombre del archivo de imagen
        const articuloId = req.params.id;
        const articuloActualizado = await Articulo.findByIdAndUpdate(
            articuloId,
            { imgUrl: req.file.filename },
            { new: true }
        );

        if (!articuloActualizado) {
            // Si el artículo no existe, eliminar la imagen subida
            fs.unlinkSync(req.file.path);
            return res.status(404).json({
                status: "error",
                mensaje: "Artículo no encontrado"
            });
        }

        return res.status(200).json({
            status: "success",
            articulo: articuloActualizado,
            mensaje: "Imagen subida y asociada correctamente"
        });

    } catch (error) {
        return res.status(500).json({
            status: "error",
            mensaje: "Error al subir archivo"
        });
    }
};

module.exports = {
    prueba,
    curso,
    crear,
    listar,
    uno,
    borrar,
    editar,
    subir
};