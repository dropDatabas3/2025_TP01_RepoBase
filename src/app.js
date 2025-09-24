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
    // FIX: Corregir condición - solo debe fallar cuando b es exactamente 0
    if (b === 0) {
        throw new Error("No se puede dividir por cero");
    }
    return a / b;
}

// Función para demostrar la calculadora
function demoCalculadora() {
    console.log("\n=== Demo Calculadora Básica ===");
    
    const num1 = 10;
    const num2 = 5;
    
    console.log(`Números de prueba: ${num1} y ${num2}`);
    console.log(`Suma: ${num1} + ${num2} = ${sumar(num1, num2)}`);
    console.log(`Resta: ${num1} - ${num2} = ${restar(num1, num2)}`);
    console.log(`Multiplicación: ${num1} × ${num2} = ${multiplicar(num1, num2)}`);
    console.log(`División: ${num1} ÷ ${num2} = ${dividir(num1, num2)}`);
    
    // Probar división por cero
    try {
        console.log(`División por cero: ${dividir(num1, 0)}`);
    } catch (error) {
        console.log(`Error: ${error.message}`);
    }
}

// Ejecutar saludo inicial
saludar();

// Operaciones avanzadas (work in progress)
function potencia(base, exponente) {
    return Math.pow(base, exponente);
}

function raizCuadrada(numero) {
    if (numero < 0) {
        throw new Error("No se puede calcular raíz cuadrada de número negativo");
    }
    return Math.sqrt(numero);
}

// Ejecutar demo de calculadora
demoCalculadora();
