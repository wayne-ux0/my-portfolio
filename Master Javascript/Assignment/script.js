let tasks = [];
document.getElementById('addTaskButton').addEventListener('click', function() {
    const taskInput = document.getElementById('taskInput');
    const taskDescription = taskInput.value.trim();

    if (taskDescription) {
        const taskItem = document.createElement('li');
        taskItem.textContent = taskDescription;

        const taskIndex = tasks.length;
        tasks.push(taskDescription); 
        taskItem.setAttribute('data-index', taskIndex);

        document.getElementById('taskList').appendChild(taskItem);

 
        taskInput.value = '';


        taskItem.addEventListener('click', function() {
            deleteTask(taskIndex);
        });
    }
});

function deleteTask(index) {

    tasks.splice(index, 1);

    const taskList = document.getElementById('taskList');
    

    while (taskList.firstChild) {
        taskList.removeChild(taskList.firstChild);
    }

    tasks.forEach((task, i) => {
        const taskItem = document.createElement('li');
        taskItem.textContent = task;
        taskItem.setAttribute('data-index', i);
        
   
        taskItem.addEventListener('click', function() {
            deleteTask(i);
        });

        taskList.appendChild(taskItem);
    });
}