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
    reproducir:function(){
        console.log('Reproduciendo')

    },
    stop: ()=>
        console.log('Se acabo la peli')
};

console.log(pelicula)
