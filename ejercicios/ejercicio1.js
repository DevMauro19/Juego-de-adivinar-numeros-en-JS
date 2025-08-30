function Saludar(){
    console.log("Hola Mundo");
}

function Saludar(nombre){
    console.log("Hola " + nombre);
}
function Doble(numero){
    return numero*2;
}
function promedio(num1,num2,num3){
    return (num1+num2+num3)/3;
}

function mayor(num1,num2){
if(num1>num2){
    return num1;
}else{
    return num2;
    }
}

function cuadrado(num){
    return num*num;
}

//ejemplo tyemplate string
const nombre = "Juan";
const edad = 30;
const mensaje = `Hola, soy ${nombre} y tengo ${edad} años.`;
console.log(mensaje);

// Salida: Hola, soy Juan y tengo 30 años.

function factorial(n){
    if(n===0 || n===1){
        return 1;
    }else{
        return n*factorial(n-1);
    }
}

console.log(factorial(5)); // Salida: 120