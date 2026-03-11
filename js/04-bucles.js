// todo bucles
// * while, do-while, for

const pantalla = document.getElementById("pantalla");

// let contador = 1;

// while( contador <= 50){
// pantalla.innerHTML += "<p>Fila" + contador + "</p>"
// contador++
// }

// do {
//   pantalla.innerHTML += "<p>Fila" + contador + "</p>";
//   contador++;
// } while (contador <= 50);

for (let contador = 1; contador <= 50; contador++) {
   pantalla.innerHTML += "<p>Fila" + contador + "</p>"
  
}
