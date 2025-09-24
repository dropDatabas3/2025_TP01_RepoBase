// Versión inicial
function saludar() {
    console.log("Hola mundo");
}

// Calculadora básica - Funciones matemáticas
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        throw new Error("No se puede dividir por cero");
    }
    return a / b;
}

// Ejecutar saludo inicial
saludar();
