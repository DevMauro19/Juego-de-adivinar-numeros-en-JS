let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteado = []; 
let numeroMaximo = 10;

// Función para asignar texto a un elemento HTML
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

// Verificar intento
function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento('p', `🎉 Felicidades, adivinaste el número secreto en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroUsuario < numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es mayor, intenta de nuevo!');
        } else {
            asignarTextoElemento('p', 'El número secreto es menor, intenta de nuevo!');
        }
        intentos++;
        limpiarCaja();
    }
}

// Limpiar caja
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

// Generar número aleatorio sin repetir
function generarNumeroAleatorio() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    if (listaNumerosSorteado.length === numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
    } else {
        if (listaNumerosSorteado.includes(numeroGenerado)) {
            return generarNumeroAleatorio();
        } else {
            listaNumerosSorteado.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

// Reiniciar juego
function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', true);
}

// Condiciones iniciales
function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto!');
    asignarTextoElemento('p', 'Adivina el número secreto entre 1 y 10');
    numeroSecreto = generarNumeroAleatorio();
    intentos = 1;
}

condicionesIniciales();
