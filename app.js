// Load tasks from local storage
function loadTasks() {
    const tasks = localStorage.getItem("tasks");
    if (tasks) {
        return JSON.parse(tasks);
    }
    return [];
}

// Save tasks to local storage
function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update task counter
function updateCounter(){
    const tasks = loadTasks();
    const remainingTasks = tasks.filter(task=> !task.completed).length;
    const counterElement = document.getElementById("task-counter");

    if(remainingTasks === 0 ){
        counterElement.textContent = "All tasks completed!";
    }else if(remainingTasks === 1){
        counterElement.textContent = "1 task remaining";
    }else{
        counterElement.textContent = `${remainingTasks} tasks remaining`;
    }
}


const inputText = document.getElementById("input-text");
const addTask = document.getElementById("add-task");
const todoList = document.getElementById("todo-list");

inputText.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask.click();
    }
})

//Create task element with all buttons
function createTaskElement(task, index) {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center my-2";
    li.innerHTML = `
        <span class="${task.completed ? 'completed' : ''}">${task.text}</span>
        <div>
        <button class="btn btn-success btn-sm ms-2 done-btn"><i class="fa-solid fa-check"></i></button>
        <button class="btn btn-warning btn-sm ms-2 edit-btn"><i class="fa-regular fa-pen-to-square"></i></button>
        <button class="btn btn-danger btn-sm ms-2 delete-btn"><i class="fa-solid fa-trash-can"></i></button>
        </div>
    `;

    //Delete Button Event Listener
    const deleteBtn = li.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
        const tasks = loadTasks();
        tasks.splice(index, 1);
        saveTasks(tasks);
        todoList.removeChild(li);
        updateCounter();
    })

    //Done Button Event Listener
    const doneBtn = li.querySelector(".done-btn");
    doneBtn.addEventListener("click", () => {
        li.querySelector("span").classList.toggle("completed");
        const tasks = loadTasks();
        tasks[index].completed = !tasks[index].completed;
        saveTasks(tasks);
        updateCounter();
    })

    //Edit Button Event Listener
    const editBtn = li.querySelector(".edit-btn");
    editBtn.addEventListener("click", () => {
        const taskSpan = li.querySelector("span")
        const currentText = taskSpan.textContent;

        const input = document.createElement("input");
        input.value = currentText;
        input.className = 'form-control';
        taskSpan.replaceWith(input);
        input.focus();

        input.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                const updatedText = input.value.trim();
                if (updatedText !== "") {
                    taskSpan.textContent = updatedText;
                    input.replaceWith(taskSpan);
                    const tasks = loadTasks();
                    tasks[index].text = updatedText;
                    saveTasks(tasks);
                    updateCounter();
                }
            }
        })
    })

    return li;
}

//Add Button Evnet Listener
addTask.addEventListener("click", () => {
    const taskText = inputText.value.trim();
    if (taskText !== "") {
        //Get current tasks from local storage
        const tasks = loadTasks();
        //Create task object
        const taskObj = {
            text: taskText,
            completed: false
        };
        //Add to array
        tasks.push(taskObj);
        //Save back to local storage
        saveTasks(tasks);

        const li = createTaskElement(taskObj, tasks.length - 1);
        todoList.appendChild(li);
        inputText.value = "";
        updateCounter();

    }
})

//load tasks on page load
window.addEventListener("load", () => {
    const tasks = loadTasks();
    tasks.forEach((task, index) => {
        const li = createTaskElement(task, index);
        todoList.appendChild(li);
    });
    updateCounter();
})


// Filter Buttons Event Listeners
const filterBtn = document.querySelectorAll(".filter-btn");
console.log("Filter buttons found:", filterBtn.length);

filterBtn.forEach(btn => {
    btn.addEventListener('click', function () {
        console.log("Filter clicked:", this.getAttribute('data-filter'));

        //Remove active class from all buttons
        filterBtn.forEach(b => b.classList.remove('active'));
        //Add active class to clicked button
        this.classList.add('active');

        //Get filter Type
        const filter = this.getAttribute('data-filter');

        //Get all tasks
        const taskItems = document.querySelectorAll('#todo-list li');
        console.log("Tasks found:", taskItems.length);

        taskItems.forEach(item => {
            const span = item.querySelector('span');
            const isCompleted = span.classList.contains('completed');
            console.log("Task completed status:", isCompleted);

            if (filter === 'all') {
                item.classList.remove('hidden');
            } else if (filter === 'completed') {
                if (isCompleted) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            } else if (filter === 'incomplete') {
                if (isCompleted) {
                    item.classList.add('hidden');
                } else {
                    item.classList.remove('hidden');
                }
            }
        })

    })
})



