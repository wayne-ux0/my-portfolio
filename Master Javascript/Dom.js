const input = document.getElementById('input');
const addtbutton = document.getElementById('addbutton');
const todolist = document.getElementById('todolist');
let todo = [];

console.log(todo.length);

for (let i = 0; i < todo.length; i++) {
    const todolist_item = document.createElement("li");
    todolist_item.textContent = todo[i];
    todolist.appendChild(todolist_item);
}
button.onclick = function(){
    todo.push(input.value);
    const todolist_item = document.createElement("li");
    todolist.textContent = iinput.value
}
