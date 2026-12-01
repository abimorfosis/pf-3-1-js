// Función para sumar dos números
export function addTwoNumbers(numero1, numero2) {
 // Mostrar en consola la suma de los dos parametros recibidos en la funcion
    console.log(numero1 + numero2);
}
/*
// Función para restar dos números
function subtractTwoNumbers(numero1, numero2) {
    console.log(numero1 - numero2);
}

// Función para dividir dos números
function divideTwoNumbers(numero1, numero2) {
    console.log(numero1 / numero2);
}

// Función para sumar tres números
function addThreeNumbers(numero1, numero2, numero3) {
    console.log(numero1 + numero2 + numero3);
}

// Función para encadenar operaciones
function calculateNumbers(numero1, numero2, numero3, operador1, operador2) {

    let resultado;

    // Primera operación
    if (operador1 === "+") {
        resultado = numero1 + numero2;
    } else if (operador1 === "-") {
        resultado = numero1 - numero2;
    } else if (operador1 === "*") {
        resultado = numero1 * numero2;
    } else if (operador1 === "/") {
        resultado = numero1 / numero2;
    }

    // Segunda operación
    if (operador2 === "+") {
        resultado = resultado + numero3;
    } else if (operador2 === "-") {
        resultado = resultado - numero3;
    } else if (operador2 === "*") {
        resultado = resultado * numero3;
    } else if (operador2 === "/") {
        resultado = resultado / numero3;
    }

    console.log(resultado);
}


//Solicitar los números al usuario
  let numero1 = Number(prompt("Ingresa el primer número:"));
  let numero2 = Number(prompt("Ingresa el segundo número:"));
  let numero3 = Number(prompt("Ingresa el tercer número:"));

  // Solicitar los operadores al usuario
let operador1 = prompt("Ingresa la primera operación (+, -, *, /) para la operacion encadenada:");
let operador2 = prompt("Ingresa la segunda operación (+, -, *, /) para la operacion encadenada:");

  console.log("Suma de dos números:");
  addTwoNumbers(numero1, numero2);

  console.log("Resta de dos números:");
  subtractTwoNumbers(numero1, numero2);

  console.log("División de dos números:");
  divideTwoNumbers(numero1, numero2);

  console.log("Suma de tres números:");
  addThreeNumbers(numero1, numero2, numero3);

  console.log("Operaciones encadenadas:");
  calculateNumbers(numero1, numero2, numero3, operador1, operador2);
  */