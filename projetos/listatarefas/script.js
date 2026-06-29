var input = document.getElementById("taskInput");
var btn = document.getElementById("addTaskBtn");
var lista = document.getElementById("taskList");

btn.addEventListener("click", function () {

    var li = document.createElement("li");
    var btnRemove = document.createElement("button");
    btnRemove.innerHTML = "&times;";
    
    btnRemove.onclick = function () {
        li.remove();
    };
    li.innerHTML = input.value;
    li.appendChild(btnRemove);
    lista.appendChild(li);
    input.value = "";
});