let addButton = document.getElementById("addbtn");
let taskInput = document.getElementById("taskInput");
let ol = document.getElementById("task-list");

addButton.onclick = function(){
    let value = taskInput.value;

    if (!value.trim()) return;

    let li = document.createElement("li");

    let textSpan = document.createElement("span");
    textSpan.textContent = value;
   

    let btnGroup = document.createElement("div");
    btnGroup.className = "btn-group";

    let delButton = document.createElement("button");
    delButton.textContent = "Delete";
    delButton.className = "delButton";

    let completeButton = document.createElement("button");
    completeButton.textContent = "Complete";
    completeButton.className = "completeButton";
    
    completeButton.onclick = function () {
        textSpan.style.textDecoration = "line-through";
    };

    delButton.onclick = () => li.remove();

    btnGroup.appendChild(completeButton);
    btnGroup.appendChild(delButton);

    li.appendChild(textSpan);
    li.appendChild(btnGroup);

    ol.appendChild(li);
    taskInput.value = '';
};