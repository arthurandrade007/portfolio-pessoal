/*Valor do Bot exibido pelo console log e resultado pelo alert*/
var input = document.getElementById("taskInput");
var btn = document.getElementById("addTaskBtn");
var lista = document.getElementById("taskList");

btn.addEventListener("click", function (onclick) {
var oculto = Math.floor(Math.random()*2);
 console.log(oculto)

if (oculto > input.value) {
    alert("Derrota")
}

if (oculto == input.value) {
    alert("Empate!")
}

else {
    alert("Vitória!")
}

})