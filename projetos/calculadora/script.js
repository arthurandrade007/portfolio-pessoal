var display = document.getElementById("display");

let valor = "";

function pressed(numero) {
    valor = valor + numero;
    display.innerHTML = valor;
}

function clearAll() {
    valor = "";
    display.innerHTML = "";
}

function backspace() {
    valor = valor.slice(0, -1);
    display.innerHTML = valor;
}

function calculate() {
    valor = eval (valor);
    display.innerHTML = valor;
}

document.addEventListener("keydown", function(event) {
    let tecla = event.key;

    if ("0123456789*+-/.".includes(tecla))
    {pressed(tecla)}

    if (tecla == "Enter"){
        calculate()
    }

    if (tecla == "Backspace") {
        backspace()
    } 

    if (tecla === "c" || tecla === 'C') {
        clearAll();
        event.preventDefault();
    }
});