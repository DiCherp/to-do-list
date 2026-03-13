const modal = $.modal();
const searchBar = document.getElementById("searchInput");
let closeds = true;
const tasksList = document.getElementById("todo-list");
let tasks = [
    {id:1 , text: "eat" , completed: false},
    {id:2 , text: "sleep" , completed: false},
    {id:3 , text: "code" , completed: false},
    {id:4 , text: "repeat" , completed: false}
];

tasks.forEach((task) => {
    createTask(task);
})

function cancelClicked(){

}



addNote.onclick = () => {
    
    const form = modal.open();
    
    form.addEventListener('submit', addTask);
    const cancel = document.querySelector('#cancel')
    cancel.onclick = () => {
        modal.close();
        newNoteName.value = '';
    }
} 

function addTask(event){
    event.preventDefault();
    const tasktext = document.getElementById("newNoteName");

    const newTask = {
        id: Date.now(),
        text: tasktext.value,
        completed: false,
    }
    
    tasks.push(newTask);
    
    renderTasks(tasks);
    
    console.log(tasks)
    tasktext.value = '';
    modal.close();
}

function renderTasks(tasks){
    tasksList.innerHTML = '';
    tasks.forEach((task) => {
        createTask(task);
    })
}

function createTask(newTask){

    const taskElement = document.createElement("li");
    taskElement.classList.add("noteLi")
    taskElement.dataset.id = newTask.id;
    const taskBorder = document.createElement("div");
    taskBorder.classList.add("taskBorder");

    const taskBlockWithCheckBox = document.createElement("label");
    taskBlockWithCheckBox.classList.add("checkNote");
    const taskCheckBox = document.createElement("input");
    taskCheckBox.type = "checkbox";
    taskBlockWithCheckBox.append(taskCheckBox);
    taskBlockWithCheckBox.append(document.createElement("span"));

    const taskTools = document.createElement("div");
    taskTools.classList.add("noteTools");
    const redactButton = document.createElement("button");
    const deleteButton = document.createElement("button");
    redactButton.classList.add("taskTool");
    redactButton.classList.add("redactBtn");
    deleteButton.classList.add("taskTool");
    deleteButton.classList.add("deleteBtn");
    redactButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="white" class="bi bi-pen" viewBox="0 0 16 16">
                        <path d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001m-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708z"/>
                        </svg>`;
    deleteButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" class="bi bi-trash" viewBox="0 0 16 16">
                        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                        <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
                        </svg>`;
    taskTools.append(redactButton);
    taskTools.append(deleteButton);
    
    if (tasksList.children.length > 0){
        tasksList.append(taskBorder);
    }

    

    const taskTextElement = document.createElement("input");
    taskTextElement.type = "text";
    taskTextElement.value = newTask.text.toUpperCase();
    taskTextElement.classList.add("inputs");
    taskTextElement.classList.add("taskEdit");
    taskTextElement.readOnly = true;


    taskCheckBox.checked = newTask.completed;
    if (newTask.completed) {
        taskTextElement.classList.add("complete");
    }

    taskElement.append(taskBlockWithCheckBox);
    taskElement.append(taskTextElement);
    taskElement.append(taskTools);
    tasksList.append(taskElement);

    taskCheckBox.addEventListener("change", () => {
        const task = tasks.find(t => t.id === newTask.id);
        task.completed = !task.completed;
        taskTextElement.classList.toggle("complete", task.completed);
    });

    
    return taskElement;
}