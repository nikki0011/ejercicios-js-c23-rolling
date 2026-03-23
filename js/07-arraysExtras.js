const frutas = ['🥭','🍓','🍎']

const copiaFrutas = frutas;

// operador SPREAD ...
copiaFrutas.push('🍉')
const copiaRealFrutas = [...frutas]
copiaRealFrutas.push('🦪🍐')

console.log(frutas)
console.log(copiaFrutas)
console.log(copiaRealFrutas)