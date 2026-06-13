let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

renderTasks();
loadGoal();

document.getElementById(
    "todayDate"
).innerText =
new Date().toDateString();

function addTask(){

    const input =
    document.getElementById("taskInput");

    const priority =
    document.getElementById("priority").value;

    const dueDate =
    document.getElementById("dueDate").value;

    if(input.value.trim()===""){
        return;
    }

    tasks.push({
        text: input.value,
        priority: priority,
        dueDate: dueDate,
        completed:false
    });

    tasks.sort((a,b)=>{

        const order = {
            "🔴 High":1,
            "🟡 Medium":2,
            "🟢 Low":3
        };

        return order[a.priority] -
               order[b.priority];

    });

    input.value="";

    saveTasks();
    renderTasks();
}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    renderTasks();
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function renderTasks(){

    const list =
    document.getElementById("taskList");

    list.innerHTML="";

    let completedCount=0;

    tasks.forEach((task,index)=>{

        const today =
        new Date()
        .toISOString()
        .split("T")[0];

        let warning = "";

        if(
            task.dueDate &&
            task.dueDate < today &&
            !task.completed
        ){
            warning = " ⚠️ OVERDUE";
        }

        if(task.completed){
            completedCount++;
        }

        const li =
        document.createElement("li");

        li.innerHTML=`
        <span class="${task.completed ? 'completed':''}">
        ${task.priority}
        | 📅 ${task.dueDate}
        | ${task.text}
        ${warning}
        </span>

        <div>
            <button onclick="toggleTask(${index})">
            ✓
            </button>

            <button onclick="deleteTask(${index})">
            🗑
            </button>
        </div>
        `;

        list.appendChild(li);

    });

    document.getElementById("progress").innerText =
    `Completed: ${completedCount}/${tasks.length}`;
}

function toggleDarkMode(){

    document.body.classList.toggle("dark");
}

function saveGoal(){

    const goal =
    document.getElementById("goalInput").value;

    localStorage.setItem(
        "goal",
        goal
    );

    loadGoal();
}

function loadGoal(){

    document.getElementById(
        "goalDisplay"
    ).innerText =
    localStorage.getItem("goal")
    || "";
}

document
.getElementById("taskInput")
.addEventListener(
"keypress",
function(event){

    if(event.key === "Enter"){
        addTask();
    }

});