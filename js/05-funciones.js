// * funcion tradicional
function saludar() {
  const pantalla = document.getElementById("pantalla");
  pantalla.innerHTML += "<p>Hola mundo 🎡</p>";
}

// Funcion con parametros
function saludarPersona(nombre){
const pantalla = document.getElementById("pantalla");
  pantalla.innerHTML += "<p>Hola " + nombre + "</p>";
}

// invocar o llmar a la funcion
const nombre = prompt('Ingresa tu nombre')
saludar()
saludarPersona(nombre)

while(confirm('queres saludar a una perspna')){
    const nombre = prompt('ingresa tu nombre')
    saludarPersona(nombre)
}

//  funciones que retorne un valor

function aplicacionDescuento(precio, descuento){
    const precioFinal = precio - ((precio*descuento)/100)

    return precioFinal
    // nunca se debe agregar una linea debajo del return
}

console.log(aplicacionDescuento(1000,15))
