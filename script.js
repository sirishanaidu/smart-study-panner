document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('add-task');
    const taskDeadline =document.getElementById("taskDeadline");
    const taskList = document.getElementById('task-list');
    const progressDiv= document.getElementById('progress');
    const notificationDiv =document.getElementById('notification');

    // Load tasks from localStorage when the page loads
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => addTaskToDOM(task));
    updateProgress();
    checkNotifications();

    // Add task when clicking the button
    addTaskBtn.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        const deadline = taskDeadline.value;  // get deadline

        if (taskText !== "" && deadline !== "") {
            const task = { text: taskText, deadline: deadline, completed: false };
            tasks.push(task);
            saveTasks();
            addTaskToDOM(task);
            taskInput.value = "";
            taskDeadline.value = "";
            updateProgress();
            checkNotifications();
        } else {
            alert("Please enter a task and select a deadline!");
        }
    });

    // Function to add task element to DOM
    function addTaskToDOM(task) {
        const li = document.createElement('li');

        const taskSpan = document.createElement('span');
        taskSpan.textContent = `${task.text} (Deadline: ${task.deadline})`;
        if (task.completed) {
            taskSpan.classList.add('completed');
        }
        const today = new Date().toISOString().split("T")[0];
        if (task.deadline === today && !task.completed) {
            taskSpan.style.color = "orange"; // overdue task
        } else if(task.deadline < today && !task.completed){
            taskSpan.style.color="red";
        }

        const doneBtn = document.createElement('button');
        doneBtn.textContent = 'Done';
        doneBtn.classList.add('done');
        doneBtn.addEventListener('click', () => {
            task.completed = !task.completed;
            taskSpan.classList.toggle('completed');
            saveTasks();
            updateProgress();
            checkNotifications();
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete');
        deleteBtn.addEventListener('click', () => {
            tasks = tasks.filter(t => t.text !== task.text);
            taskList.removeChild(li);
            saveTasks();
            updateProgress();
            checkNotifications();
        });

        li.appendChild(taskSpan);
        li.appendChild(doneBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    }

    // Save tasks array to localStorage
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    function updateProgress(){
        const total =tasks.length;
        const completed=tasks.filter(task =>task.completed).length;
        progressDiv.textContent = `Progress: ${completed} out of ${total} tasks completed!`;
    }
    function checkNotifications() {
    const today = new Date().toISOString().split("T")[0];
    const tomorrow = new Date();
    tomorrow.setDate(new Date().getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split("T")[0];

    let todayTasks = tasks.filter(task => task.deadline === today && !task.completed);
    let tomorrowTasks = tasks.filter(task => task.deadline === tomorrowStr && !task.completed);

    if (todayTasks.length > 0) {
        notificationDiv.textContent = "🔔 Reminder! You have " + todayTasks.length + " task(s) due today.";
        notificationDiv.style.backgroundColor = "#ffcccc"; // light red
        notificationDiv.style.display = "block";
    } else if (tomorrowTasks.length > 0) {
        notificationDiv.textContent = "⏳ Heads up! You have " + tomorrowTasks.length + " task(s) due tomorrow.";
        notificationDiv.style.backgroundColor = "#fff3cd"; // light yellow
        notificationDiv.style.display = "block";
    } else {
        notificationDiv.style.display = "none"; // hide if no notifications
    }
}
    
});
