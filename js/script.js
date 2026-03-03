// todo * exercices

// *Realizar una suma de dos números:  Crear un algoritmo que permita al usuario ingresar dos números, realizar la suma de ambos y mostrar el resultado.

// let num,num2,res
// num=Number(prompt('Ingrese un numero'))
// num2=Number(prompt('Ingrese otro numero'))
// res= num+num2
// console.log('La suma de ambos numero es: '+ res)
// alert('La suma de ambos numero es: '+ res)

// *-----------------------------------------

// * mostrar nombre

let naMe, lastName, age;
naMe = prompt("Ingrese su Nombre");
lastName = prompt("Ingrese su apellido");
age = Number(prompt("Ingrese su edad"));
console.log("Name and Lastname: " + naMe + " " + lastName);
console.log("Age: " + age);
alert("Name and Lastname: " + naMe + " " + lastName + "\n" + "Age: " + age);
document.writeln("Name and Lastname: " + naMe + " " + lastName + '<br/>'+"Age: " + age );

// *------------------------------------

// *Pedir la edad y decir si es mayor de edad: Crear un algoritmo que pida la edad del usuario y determine si es mayor de edad (18 años o más).

// let edad;
// edad = Number(prompt("Ingrese su edad"));
// if (edad == 16 || edad == 17) {
//   console.log("No es mayor de edad pero puede votar");
// }
// if (edad > 17) {
//   console.log("Es mayor de edad");
// }
// if (edad < 16) {
//   console.log("Es menor de edad");
// }

// *-------------------------------------

// *Multiplicar un número por 10:  Crear un algoritmo que permita al usuario ingresar un número y luego mostrar el resultado de multiplicarlo por 10.

// let num, multiPorDiez;
// multiPorDiez=(num=Number(prompt('Ingrese numero a multiplicar')))*10
// alert('numero multiplicado por 10: ' + multiPorDiez)

// *-----------------------------

// *Convertir grados Fahrenheit a Celsius: Crear un algoritmo que permita al usuario ingresar una temperatura en grados Fahrenheit y convertirla a grados Celsius. La fórmula para convertir de Fahrenheit a Celsius es: C= (5/9)​*(F−32)

// let gradosF, gradosc;
// gradosF= Number(prompt('Ingrese grados fahrenheit a convertir: '))
// gradosc=Number((gradosF-32)*(5/9).toFixed(2))
// alert(gradosc + '°C')

// *---------------------

// *Calcular el perímetro y área de un rectángulo: Crear un algoritmo que permita al usuario ingresar el largo y el ancho de un rectángulo, y calcular su perímetro y área.

// let largo, ancho, perimetro, area;

// largo= Number(prompt('Ingrese largo del rectangulo para cáculo'))
// ancho= Number(prompt('Ingrese ancho del rectangulo para cáculo'))
// perimetro= (largo+ancho)*2
// area= largo*ancho

// alert('Permímetro: ' + perimetro + '\n' + 'Área: ' + area)

// *--------------------

// * //Calcular el precio con descuento:
//*Crear un algoritmo que permita ingresar el precio de un producto
//*y aplicar un descuento del 15%
//*si el precio es mayor a 1000.
//*Mostrar el precio final.

// let precio, descuento, precioFinal;

// precio= Number(prompt('ingrese monto a pagar'))
// descuento= 0.15
// precioFinal= precio - (precio * descuento)

// if(precio >1000){
//     alert('Monton a pagar con el 15% de descuent0: $' + precioFinal)
// }else{
//     alert('No tiene descuento, total a pagar: $' + precio)
// }

// * --------------------------------

// *par e impar

// let num
// num= Number(prompt('Ingrese un numero'))
// num%2 == 0 ? alert('El numero '+ num + ' es Par') : alert('El numero ' + num + ' es Impar')
