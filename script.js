// ================================
// STATE
// ================================

let tasks = [];

let currentFilter = "all";


// ================================
// DOM ELEMENTS
// ================================

const taskInput =
    document.getElementById("taskInput");

const addTaskBtn =
    document.getElementById("addTaskBtn");

const searchInput =
    document.getElementById("searchInput");

const taskList =
    document.getElementById("taskList");

const emptyMessage =
    document.getElementById("emptyMessage");

const taskCount =
    document.getElementById("taskCount");

const clearCompleted =
    document.getElementById("clearCompleted");


// ================================
// LOAD TASKS
// ================================

function loadTasks() {

    const savedTasks =
        localStorage.getItem("tasks");

    if (savedTasks) {

        tasks = JSON.parse(savedTasks);

    }

}


// ================================
// SAVE TASKS
// ================================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// ================================
// ADD TASK
// ================================

function addTask() {

    const text =
        taskInput.value.trim();


    if (text === "") {

        alert("Please enter a task.");

        return;
    }


    const task = {

        id: Date.now(),

        text: text,

        completed: false

    };


    tasks.push(task);


    saveTasks();


    taskInput.value = "";


    renderTasks();


    taskInput.focus();

}


// ================================
// DELETE TASK
// ================================

function deleteTask(id) {

    tasks =
        tasks.filter(
            task => task.id !== id
        );


    saveTasks();

    renderTasks();

}


// ================================
// EDIT TASK
// ================================

function editTask(id) {

    const task =
        tasks.find(
            task => task.id === id
        );


    if (!task) {
        return;
    }


    const newText =
        prompt(
            "Edit task:",
            task.text
        );


    if (
        newText !== null &&
        newText.trim() !== ""
    ) {

        task.text =
            newText.trim();


        saveTasks();

        renderTasks();

    }

}


// ================================
// TOGGLE TASK
// ================================

function toggleTask(id) {

    const task =
        tasks.find(
            task => task.id === id
        );


    if (!task) {
        return;
    }


    task.completed =
        !task.completed;


    saveTasks();

    renderTasks();

}


// ================================
// FILTER TASKS
// ================================

function getFilteredTasks() {

    let filteredTasks =
        [...tasks];


    // Filter

    if (
        currentFilter ===
        "active"
    ) {

        filteredTasks =
            filteredTasks.filter(
                task =>
                    !task.completed
            );

    }


    if (
        currentFilter ===
        "completed"
    ) {

        filteredTasks =
            filteredTasks.filter(
                task =>
                    task.completed
            );

    }


    // Search

    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    if (searchText !== "") {

        filteredTasks =
            filteredTasks.filter(
                task =>
                    task.text
                        .toLowerCase()
                        .includes(searchText)
            );

    }


    return filteredTasks;

}


// ================================
// RENDER TASKS
// ================================

function renderTasks() {

    taskList.innerHTML = "";


    const filteredTasks =
        getFilteredTasks();


    // Empty state

    if (
        filteredTasks.length === 0
    ) {

        emptyMessage.style.display =
            "block";

    } else {

        emptyMessage.style.display =
            "none";

    }


    // Create task elements

    filteredTasks.forEach(
        task => {

            const taskElement =
                document.createElement("div");


            taskElement.className =
                "task";


            if (task.completed) {

                taskElement.classList.add(
                    "completed"
                );

            }


            // Checkbox

            const checkbox =
                document.createElement("input");


            checkbox.type =
                "checkbox";

            checkbox.className =
                "task-checkbox";

            checkbox.checked =
                task.completed;


            checkbox.dataset.id =
                task.id;


            // Task title

            const title =
                document.createElement("span");


            title.className =
                "task-title";

            title.textContent =
                task.text;


            // Actions

            const actions =
                document.createElement("div");


            actions.className =
                "task-actions";


            // Edit button

            const editButton =
                document.createElement("button");


            editButton.className =
                "edit-btn";

            editButton.textContent =
                "Edit";

            editButton.dataset.id =
                task.id;


            // Delete button

            const deleteButton =
                document.createElement("button");


            deleteButton.className =
                "delete-btn";

            deleteButton.textContent =
                "Delete";

            deleteButton.dataset.id =
                task.id;


            // Add buttons

            actions.appendChild(
                editButton
            );

            actions.appendChild(
                deleteButton
            );


            // Add everything

            taskElement.appendChild(
                checkbox
            );

            taskElement.appendChild(
                title
            );

            taskElement.appendChild(
                actions
            );


            taskList.appendChild(
                taskElement
            );

        }
    );


    updateTaskCount();

}


// ================================
// TASK COUNT
// ================================

function updateTaskCount() {

    const activeTasks =
        tasks.filter(
            task =>
                !task.completed
        ).length;


    if (activeTasks === 1) {

        taskCount.textContent =
            "1 task remaining";

    } else {

        taskCount.textContent =
            `${activeTasks} tasks remaining`;

    }

}


// ================================
// EVENT DELEGATION
// ================================

taskList.addEventListener(
    "click",
    function(event) {

        const id =
            Number(
                event.target.dataset.id
            );


        if (
            event.target.classList.contains(
                "delete-btn"
            )
        ) {

            deleteTask(id);

        }


        if (
            event.target.classList.contains(
                "edit-btn"
            )
        ) {

            editTask(id);

        }

    }
);


taskList.addEventListener(
    "change",
    function(event) {

        if (
            event.target.classList.contains(
                "task-checkbox"
            )
        ) {

            const id =
                Number(
                    event.target.dataset.id
                );


            toggleTask(id);

        }

    }
);


// ================================
// ADD BUTTON
// ================================

addTaskBtn.addEventListener(
    "click",
    addTask
);


// ================================
// ENTER KEY
// ================================

taskInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            addTask();

        }

    }
);


// ================================
// SEARCH
// ================================

searchInput.addEventListener(
    "input",
    renderTasks
);


// ================================
// FILTER BUTTONS
// ================================

const filterButtons =
    document.querySelectorAll(
        ".filter"
    );


filterButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            function() {

                currentFilter =
                    button.dataset.filter;


                filterButtons.forEach(
                    btn =>
                        btn.classList.remove(
                            "active"
                        )
                );


                button.classList.add(
                    "active"
                );


                renderTasks();

            }
        );

    }
);


// ================================
// CLEAR COMPLETED
// ================================

clearCompleted.addEventListener(
    "click",
    function() {

        tasks =
            tasks.filter(
                task =>
                    !task.completed
            );


        saveTasks();

        renderTasks();

    }
);


// ================================
// INITIALIZE APP
// ================================

loadTasks();

renderTasks();