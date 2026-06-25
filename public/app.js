const API_KEY = "5247a172a0d04c27a4813894f0145549"; /*se encarga de guardar la clave de acceso*/
/*utilizacion de try-cath para manejar errores en la solicitud a la API*/
async function buscarJuego(nombre) { /*se encarga de buscar un juego por su nombre*/
    try {
        const respuesta = await fetch( /*fetch se encarga de hacer una solicitud a la API para obtener los datos del juego*/
            `https://api.gamebrain.co/v1/games?query=${nombre}`,
            {
                headers: {
                    "x-api-key": API_KEY
                }
            }
        );

        const datos = await respuesta.json();

        mostrarJuegos(datos.results);

    } catch (error) {
        console.error(error);
    }
}

function mostrarJuegos(juegos) {

    const contenedor = document.getElementById("resultados");

    contenedor.innerHTML = "";

    juegos.forEach(juego => {

        contenedor.innerHTML += `
            <div class="card">
                <img src="${juego.image}" alt="${juego.name}">
                <h3>${juego.name}</h3>
                <p><strong>Año:</strong> ${juego.year}</p>
                <p><strong>Género:</strong> ${juego.genre}</p>
                <p><strong>Rating:</strong> ${juego.rating.mean.toFixed(2)}</p>
            </div>
        `;

    });

}

document.getElementById("btnBuscar")
.addEventListener("click", () => {

    const nombre =
        document.getElementById("busqueda").value;

    buscarJuego(nombre);

});