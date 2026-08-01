const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const remaining = document.getElementById("remaining");
const searchInput = document.getElementById("searchInput");
const clearCompleted = document.getElementById("clearCompleted");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let filter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateCounter() {
    const pending = tasks.filter(task => !task.completed).length;
    remaining.innerText = `${pending} Tasks Left`;
}

function renderTasks() {

    taskList.innerHTML = "";

    let filtered = tasks.filter(task => {

        const matchesSearch = task.text
            .toLowerCase()
            .includes(searchInput.value.toLowerCase());

        if(filter==="completed")
            return task.completed && matchesSearch;

        if(filter==="pending")
            return !task.completed && matchesSearch;

        return matchesSearch;

    });

    filtered.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `

        <div class="task">
            <input type="checkbox" ${task.completed ? "checked" : ""}>

            <span class="${task.completed ? "completed":""}">
                ${task.text}
            </span>

        </div>

        <div class="actions">

            <button class="edit">Edit</button>

            <button class="delete">Delete</button>

        </div>

        `;

        const checkbox = li.querySelector("input");

        checkbox.addEventListener("change",()=>{

            task.completed = checkbox.checked;

            saveTasks();

            renderTasks();

        });

        li.querySelector(".delete").addEventListener("click",()=>{

            tasks = tasks.filter(t=>t.id!==task.id);

            saveTasks();

            renderTasks();

        });

        li.querySelector(".edit").addEventListener("click",()=>{

            const newTask = prompt("Edit Task",task.text);

            if(newTask!==null && newTask.trim()!==""){

                task.text = newTask.trim();

                saveTasks();

                renderTasks();

            }

        });

        taskList.appendChild(li);

    });

    updateCounter();

}

addBtn.addEventListener("click",()=>{

    const text = taskInput.value.trim();

    if(text==="") return;

    tasks.push({

        id:Date.now(),

        text,

        completed:false

    });

    taskInput.value="";

    saveTasks();

    renderTasks();

});

taskInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter")
        addBtn.click();

});

searchInput.addEventListener("input",renderTasks);

document.querySelectorAll(".filter").forEach(btn=>{

    btn.addEventListener("click",()=>{

        document.querySelectorAll(".filter")
        .forEach(b=>b.classList.remove("active"));

        btn.classList.add("active");

        filter = btn.dataset.filter;

        renderTasks();

    });

});

clearCompleted.addEventListener("click",()=>{

    tasks = tasks.filter(task=>!task.completed);

    saveTasks();

    renderTasks();

});

renderTasks();