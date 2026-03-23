const frutas = ['🥭','🍓','🍎']
const verduras = ['🥔','🥕',]

const copiaFrutas = frutas;

// operador SPREAD ...
copiaFrutas.push('🍉')
const copiaRealFrutas = [...frutas]
copiaRealFrutas.push('🦪🍐')

console.log(frutas)
console.log(copiaFrutas)
console.log(copiaRealFrutas)

// let itemStarWars = sagaStarWar.map((peli) => `<li>${peli}</li>`).join(' ')

// pantalla.innerHTML += `<ul>${itemStarWars}</ul>`


// metodo --- reduce

const carrito = [100,250,1000]
const totalCarrito= carrito.reduce((acum,precioActual)=> acum + precioActual, 0 )