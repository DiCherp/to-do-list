

tasksList.addEventListener("click", (event) =>{
    const li = event.target.closest("li");
    const btn = event.target.closest("button");
    if (!li || !btn) return;
    if (btn.classList.contains("deleteBtn")) {
        deleteTask(li, Number(li.dataset.id));
    }

    if (btn.classList.contains("redactBtn")){
        const input = li.querySelectorAll("input")[1];
        input.readOnly = false;
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
        input.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                input.blur();
            }
        });
        input.addEventListener("blur",()=> {
            input.readOnly = true;
            const newText = input.value;
            tasks.forEach((elem)=>{
                if (elem.id == Number(li.dataset.id)) elem.text = newText.toLowerCase();
            })
            renderTasks(tasks);
        });


    }
    
})

function deleteTask(taskElement, newTaskId){
    console.log("del")
    const prev = taskElement.previousElementSibling;
    const cont = taskElement.nextElementSibling;
    if (prev && prev.classList.contains("taskBorder")) prev.remove();
    if (!prev && cont && cont.classList.contains("taskBorder")) cont.remove();

    tasks = tasks.filter(task => {
        return task.id != newTaskId;
    })
    renderTasks(tasks);
}



searchBar.addEventListener("input", () =>{
    const value = searchBar.value.trim().toLowerCase();

    if (value == '') {
        renderTasks(tasks);
        return;
    }
    
    const filtered = tasks.filter(task => {
        return task.text.startsWith(value);
    })

    renderTasks(filtered);
    
})
