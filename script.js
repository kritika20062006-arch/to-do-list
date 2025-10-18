var items = JSON.parse(localStorage.getItem("tasks")) || [];
var taskListContainer = document.getElementById("list");

function renderTasks400() {
    taskListContainer.innerHTML = ""; // Clear current tasks
    items.forEach((task, index) => {
        const taskItem400 = document.createElement("li");
        taskItem400.classList.add("task-item");

        const taskDetails = document.createElement("div");
        taskDetails.classList.add("task-details");
        taskDetails.innerHTML = `<strong>${task.title}</strong>`;

        const taskActions = document.createElement("div");
        taskActions.classList.add("task-actions");

        const completeBtn400 = document.createElement("button");
        completeBtn400.classList.add("btn", "btn-success", "complete-btn");
        completeBtn400.textContent = task.completed ? "Completed" : "Complete";

        const deleteBtn400 = document.createElement("button");
        deleteBtn400.classList.add("btn", "btn-danger", "delete-btn");
        deleteBtn400.textContent = "Remove";

        // Apply styles if the task is completed
        if (task.completed) {
            taskItem400.style.backgroundColor = "grey";
            taskDetails.style.color = "white";
            completeBtn400.disabled = true;
        }

        taskActions.appendChild(completeBtn400);
        taskActions.appendChild(deleteBtn400);

        taskItem400.appendChild(taskDetails);
        taskItem400.appendChild(taskActions);
        taskListContainer.appendChild(taskItem400);

        // Add event listeners
        completeBtn400.addEventListener("click", () => completeTask400(index));
        deleteBtn400.addEventListener("click", () => deleteTask400(index));
    });
}

function addItem400() {
    const text = document.getElementById("text").value.trim();

    if (text) {
        items.push({ title: text, completed: false });
        localStorage.setItem("tasks", JSON.stringify(items));
        renderTasks400();

        document.getElementById("div3").style.color = "blue";
        $("#div3").append(`${text} is added to the list`);
        setTimeout(() => $("#div3").empty(), 1000);
    } else {
        alert("Please enter a task!");
    }

    document.getElementById("text").value = "";
}

function completeTask400(index) {
    items[index].completed = true;
    localStorage.setItem("tasks", JSON.stringify(items));
    renderTasks400();

    const taskName = items[index].title;
    document.getElementById("div3").style.color = "green";
    $("#div3").append(`${taskName} is marked as completed`);
    setTimeout(() => $("#div3").empty(), 1000);
}

function deleteTask400(index) {
    const taskName = items[index].title;
    items.splice(index, 1); // Remove the task
    localStorage.setItem("tasks", JSON.stringify(items));
    renderTasks400();

    document.getElementById("div3").style.color = "red";
    $("#div3").append(`${taskName} is deleted from the list`);
    setTimeout(() => $("#div3").empty(), 1000);
}

function clearItems400() {
    // Clear the list from the DOM
    document.getElementById("list").innerHTML = "";

    // Clear the items from localStorage
    localStorage.removeItem("tasks");
    
    // Optionally, show a notification or message to the user
    document.getElementById("div3").style.color = "red";
    $("#div3").append("All items have been cleared from the list!");
    setTimeout(function() {
        $("#div3").empty();
    }, 1000); 
}


// Render tasks on page load
renderTasks400();
