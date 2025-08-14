
document.getElementById("addTask").addEventListener("click", function () {
    const task = document.getElementById("task").value;
    const dueTime = document.getElementById("dueTime").value;

    if (task && dueTime) {
        const taskId = Date.now().toString(); 

        chrome.storage.sync.get({ tasks: [] }, function (result) {
            const tasks = result.tasks;
            tasks.push({ id: taskId, task, dueTime });
            chrome.storage.sync.set({ tasks }, function () {
                console.log("Task saved:", task);
            });
        });

        addTaskToUI(taskId, task, dueTime);
    } else {
        alert("Please enter a task and due time.");
    }
});


function addTaskToUI(taskId, task, dueTime) {
    const tasksDiv = document.getElementById("tasks");
    const taskDiv = document.createElement("div");
    taskDiv.className = "task-item";
    taskDiv.innerHTML = `
        <div>
            <strong>${task}</strong> <br/>
            <span>Due: ${new Date(dueTime).toLocaleString()}</span>
        </div>
        <button class="remove-task" data-id="${taskId}">Remove</button>
    `;
    tasksDiv.appendChild(taskDiv);

    taskDiv.querySelector(".remove-task").addEventListener("click", function () {
        removeTask(taskId, taskDiv);
    });
}


function removeTask(taskId, taskDiv) {
    chrome.storage.sync.get({ tasks: [] }, function (result) {
        const tasks = result.tasks.filter(t => t.id !== taskId);
        chrome.storage.sync.set({ tasks }, function () {
            console.log("Task removed:", taskId);
        });
    });

    taskDiv.remove();
}

chrome.storage.sync.get({ tasks: [] }, function (result) {
    const tasks = result.tasks;
    tasks.forEach(function (taskObj) {
        addTaskToUI(taskObj.id, taskObj.task, taskObj.dueTime);
    });
});