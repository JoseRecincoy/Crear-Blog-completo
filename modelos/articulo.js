const { Schema, model } = require("mongoose");

const ArticuloSchema = new Schema({
    titulo: {
        type: String,
        required: [true, "El título es obligatorio"],
        trim: true
    },
    contenido: {
        type: String,
        required: [true, "El contenido es obligatorio"]
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    imgUrl: {
        type: String,
        default: "default.png"
    }
});

// Exportamos el modelo
module.exports = model("Articulo", ArticuloSchema, "articulos");
