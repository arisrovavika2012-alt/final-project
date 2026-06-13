const taskInput =
document.getElementById("taskInput");

const category =
document.getElementById("category");

const priority =
document.getElementById("priority");

const taskDate =
document.getElementById("taskDate");

const taskList =
document.getElementById("taskList");

let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

function updateStatistics(){

const completed =
tasks.filter(
task => task.done
).length;

document.getElementById(
"totalTasks"
).innerHTML =
tasks.length;

document.getElementById(
"completedTasks"
).innerHTML =
completed;

document.getElementById(
"activeTasks"
).innerHTML =
tasks.length - completed;

}

function renderTasks(){

taskList.innerHTML = "";

tasks.forEach((task,index)=>{

const div =
document.createElement("div");

div.className =
task.done
?
"task completed"
:
"task";

div.innerHTML =

`
<h3>${task.name}</h3>

<p>
Категория:
${task.category}
</p>

<p>
Приоритет:
${task.priority}
</p>

<p>
Дата:
${task.date}
</p>
`;

const doneButton =
document.createElement("button");

doneButton.innerHTML =
task.done
?
"Отменить"
:
"Готово";

doneButton.addEventListener(
"click",
()=>{

tasks[index].done =
!tasks[index].done;

saveTasks();

renderTasks();

}
);

const editButton =
document.createElement("button");

editButton.innerHTML =
"Редактировать";

editButton.addEventListener(
"click",
()=>{

const newTask =
prompt(
"Измените задачу",
task.name
);

if(newTask){

tasks[index].name =
newTask;

saveTasks();

renderTasks();

}

}
);

const deleteButton =
document.createElement("button");

deleteButton.innerHTML =
"Удалить";

deleteButton.addEventListener(
"click",
()=>{

tasks.splice(index,1);

saveTasks();

renderTasks();

}
);

div.appendChild(doneButton);

div.appendChild(editButton);

div.appendChild(deleteButton);

taskList.appendChild(div);

});

updateStatistics();

}

document
.getElementById("addTaskBtn")
.addEventListener(
"click",
()=>{

if(taskInput.value === ""){

alert(
"Введите название задачи!"
);

return;

}

const task = {

name:
taskInput.value,

category:
category.value,

priority:
priority.value,

date:
taskDate.value,

done:false

};

tasks.push(task);

saveTasks();

renderTasks();

taskInput.value = "";

}
);

renderTasks();