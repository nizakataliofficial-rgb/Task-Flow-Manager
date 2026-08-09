// 1. Selection DOM Elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');

const todoList = document.getElementById('todo-list');
const progressList = document.getElementById('progress-list');
const doneList = document.getElementById('done-list');

const todoCount = document.getElementById('todo-count');
const progressCount = document.getElementById('progress-count');
const doneCount = document.getElementById('done-count');

// 2. Load Tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem('my_tasks')) || [];

document.addEventListener('DOMContentLoaded', renderTask);

// 3. Add Task Handling
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

function addTask() {
    const text = taskInput.value.trim();

    if (text === '') {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now().toString(),
        text: text,
        status: 'todo' // Starts at To Do
    };

    tasks.push(newTask);
    saveAndRender();
    taskInput.value = '';
}

// Full Permanent Delete Function
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('my_tasks', JSON.stringify(tasks));
    renderTask();
}

// 4. Render Engine
function renderTask() {
    todoList.innerHTML = '';
    progressList.innerHTML = '';
    doneList.innerHTML = '';

    let todoSr = 1;
    let progressSr = 1;
    let doneSr = 1;

    tasks.forEach(task => {
        // --- 1. TO DO COLUMN (Isme Remove Button Add Kia Hai) ---
        const todoCard = document.createElement('div');
        todoCard.className = 'task-card';
        
        let todoDropdownHTML = '';
        if (task.status === 'todo') {
            todoDropdownHTML = `
                <select onchange="updateTaskStatus('${task.id}', this.value)" class="action-dropdown">
                    <option value="" disabled selected>Move to...</option>
                    <option value="progress">In Progress</option>
                </select>
            `;
        } else {
            todoDropdownHTML = `<span class="status-label progress-label">⚡ Moved to Progress</span>`;
        }

        todoCard.innerHTML = `
            <div class="card-header">
                <span class="sr-badge">#${todoSr++}</span>
                <span class="task-title">${task.text}</span>
            </div>
            <div class="card-footer">
                <span class="status-label pending-label">📌 To Do</span>
                <div class="footer-actions">
                    ${todoDropdownHTML}
                    <button onclick="deleteTask('${task.id}')" class="remove-btn" title="Permanently Delete Task">🗑️ Remove</button>
                </div>
            </div>
        `;
        todoList.appendChild(todoCard);


        // --- 2. IN PROGRESS COLUMN ---
        if (task.status === 'progress' || task.status === 'done') {
            const progressCard = document.createElement('div');
            progressCard.className = 'task-card';

            let progressDropdownHTML = '';
            if (task.status === 'progress') {
                progressDropdownHTML = `
                    <select onchange="updateTaskStatus('${task.id}', this.value)" class="action-dropdown">
                        <option value="" disabled selected>Mark as...</option>
                        <option value="done">Completed</option>
                    </select>
                `;
            } else {
                progressDropdownHTML = `<span class="completed-label"><span class="tick">✓</span> Done</span>`;
            }

            progressCard.innerHTML = `
                <div class="card-header">
                    <span class="sr-badge">#${progressSr++}</span>
                    <span class="task-title">${task.text}</span>
                </div>
                <div class="card-footer">
                    <span class="status-label progress-label">⚡ In Progress</span>
                    ${progressDropdownHTML}
                </div>
            `;
            progressList.appendChild(progressCard);
        }


        // --- 3. COMPLETED COLUMN ---
        if (task.status === 'done') {
            const doneCard = document.createElement('div');
            doneCard.className = 'task-card completed-card';

            doneCard.innerHTML = `
                <div class="card-header">
                    <span class="sr-badge">#${doneSr++}</span>
                    <span class="task-title">${task.text}</span>
                </div>
                <div class="card-footer">
                    <span class="completed-label"><span class="tick">✓</span> Completed</span>
                </div>
            `;
            doneList.appendChild(doneCard);
        }
    });

    updateCounters();
}

// Status Update Function
function updateTaskStatus(id, newStatus) {
    const task = tasks.find(t => t.id === id);
    if (task && newStatus) {
        task.status = newStatus;
        saveAndRender();
    }
}

function updateCounters() {
    todoCount.innerText = todoList.children.length;
    progressCount.innerText = progressList.children.length;
    doneCount.innerText = doneList.children.length;
}