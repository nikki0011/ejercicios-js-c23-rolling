// usuario
// Propiedad => nombre, apellido, password, email, dni, tel, curso
// metodos => cambiarPassword(nuevoPassword), actualizarEmail(nuevoEmail), inscribirCurso(curso), mostrarDatos()

// celular
// propiedad => procesador,memoria,precio, estado
// metodos => actualizarPrecio(nuevoPrecio), publicado(false)

// notacion literal

const pelicula = {
  // propiedad
  titulo: "super mario galaxy",
  duracion: "02.30",
  genero: "Aventura",
  actores: ["actor 1", "actor 2", "actor 3"],
  añoEstreno: 2026,

  // metodos
  reproducir: function () {
    const texto=`<p class='lead'>Comenzo la reporucción de la película ${this.titulo}</p>`},
  stop: () => 
    console.log("Se acabo la peli")
};

console.log(pelicula);

const pantalla = document.getElementById('pantalla')
pantalla.innerHTML = `<p>${pelicula}</p>`

// mostrar las propiedad de un objeto
pantalla.innerHTML += `<p>Objeto pelicula</p>`
pantalla.innerHTML += `<p>Titulo: ${pelicula.titulo}</p>`
pantalla.innerHTML += `<p>Duración: ${pelicula.duracion}</p>`
pantalla.innerHTML += `<p>Año: ${pelicula['añoEstreno']}</p>`

// mostrar todas las propiedaes del objeto
let propiedadesPelicula='<h2>Propiedades del Objeto Pelicula: </h2>'
for(const propiedad in pelicula){
  if(typeof pelicula[propiedad] !== 'function'){
const valor = pelicula[propiedad]
 propiedadesPelicula += `<p>${propiedad}: ${valor}</p>`
  }
  
}

pantalla.innerHTML += propiedadesPelicula

// agregar propiedades al objeto

pelicula.estado = true

// modificar propiedades del objeto
pelicula.estado=false
pantalla.innerHTML+=`Estado fuera del bucle: ${pelicula.estado}`

// eliminar una propiedad del objeto
delete pelicula.estado
console.log(pelicula.estado)

//  usando los metodos
pelicula.reproducir()
pelicula.stop()
