/*Este código es un servidor básico utilizando Express.js para servir archivos estáticos desde la carpeta "public". El servidor escucha en el puerto 44501 y muestra un mensaje en la consola cuando se inicia correctamente.*/
const express = require("express");
const path = require("path");

const app = express();
const PORT = 44501;

app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});