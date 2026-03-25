const carrito= [{
    producto:'teclado',
    precio:250000
},{
     producto:'mouse',
    precio:180380
},{
     producto:'monitor',
    precio:390400
}];

const total = carrito.reduce((acum, elemento) => acum +  elemento.precio, 0)

console.log(total)