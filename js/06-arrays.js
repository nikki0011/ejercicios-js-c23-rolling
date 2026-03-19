// * como declarar un array vacio
function mostrasPeliculas() {
  pantalla.innerHTML +=
    "<h2>Lista de peliculas - elementsos: " + peliculas.length + "</h2>";
  let listaPeliculas = `<ul>`;
  for (let i = 0; i < peliculas.length; i++) {
    listaPeliculas += `<li>${i} - ${peliculas[i]}</li>`;
  }

  listaPeliculas += `</ul>`;
  pantalla.innerHTML += listaPeliculas;
}

// * declarar un array con datos
const peliculas = [
  "star war:episodio 1",
  "star war:episodio2",
  "f1",
  "El caballero de la noche",
  1,
  2026,
  true,
];

// * cuantos elementos tiene un array
const pantalla = document.getElementById("pantalla");
pantalla.innerHTML =
  "<p>El array de peliculas tiene " + peliculas.length + " elementos </p>";
pantalla.innerHTML += peliculas;

peliculas.unshift("jurassic park");
mostrasPeliculas();

// * filtrar peliculas de star war
console.log(peliculas[1].includes("star"));
console.log(peliculas[1].includes("star war"));

// const sagaStarWar = peliculas.filter((pelicula) =>
//   pelicula.includes("star war"));

// console.log(sagaStarWar);

const peliculasBuscada =  peliculas.find((peli) => peli === "jurassic park")
const peliculasBuscada2 =  peliculas.find((peli) => peli === "interestelar")

console.log(peliculasBuscada)
console.log(peliculasBuscada2)

const indicePeliBuscada = peliculas.findIndex((peli) => peli === "jurassic park")
const indicePeliBuscada2 = peliculas.findIndex((peli) => peli === "interestelar")
console.log(indicePeliBuscada)
console.log(indicePeliBuscada2)