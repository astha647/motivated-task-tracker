// Daily Tasks
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');

// Load daily tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task.text;
        if(task.completed) li.classList.add('completed');

        // Toggle complete
        li.addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'X';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            tasks.splice(index,1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    // Progress bar
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    progressBar.style.width = percent + '%';
    progressText.textContent = `Progress: ${percent}%`;
}

// Add new task
addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if(text !== '') {
        tasks.push({ text, completed: false });
        taskInput.value = '';
        saveTasks();
        renderTasks();
    }
});

// Initial render
renderTasks();


// Weekly Tasks
const daysContainer = document.querySelector('.days');
const weekDays = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

// Load weekly tasks from localStorage
let weeklyTasks = JSON.parse(localStorage.getItem('weeklyTasks')) || {
    Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [], Saturday: [], Sunday: []
};

function saveWeekly() {
    localStorage.setItem('weeklyTasks', JSON.stringify(weeklyTasks));
}

function renderWeekly() {
    daysContainer.innerHTML = '';

    weekDays.forEach(day => {
        const div = document.createElement('div');
        div.className = 'day';
        div.innerHTML = `
            <h3>${day}</h3>
            <input type="text" placeholder="Add task">
            <button>Add</button>
            <ul></ul>
            <div class="progress-container-week">
                <div class="progress-bar-week"></div>
            </div>
            <p class="progress-text-week">Progress: 0%</p>
        `;

        const input = div.querySelector('input');
        const button = div.querySelector('button');
        const ul = div.querySelector('ul');
        const progressBarWeek = div.querySelector('.progress-bar-week');
        const progressTextWeek = div.querySelector('.progress-text-week');

        // Render tasks
        weeklyTasks[day].forEach((t,i) => {
            const li = document.createElement('li');
            li.textContent = t.text;
            if(t.completed) li.classList.add('completed');

            li.addEventListener('click', () => {
                weeklyTasks[day][i].completed = !weeklyTasks[day][i].completed;
                saveWeekly();
                renderWeekly();
            });

            const delBtn = document.createElement('button');
            delBtn.textContent = 'X';
            delBtn.className = 'delete-btn';
            delBtn.addEventListener('click', e => {
                e.stopPropagation();
                weeklyTasks[day].splice(i,1);
                saveWeekly();
                renderWeekly();
            });

            li.appendChild(delBtn);
            ul.appendChild(li);
        });

        // Add new weekly task
        button.addEventListener('click', () => {
            const val = input.value.trim();
            if(val !== '') {
                weeklyTasks[day].push({ text: val, completed: false });
                input.value = '';
                saveWeekly();
                renderWeekly();
            }
        });

        // Weekly progress
        const totalWeek = weeklyTasks[day].length;
        const completedWeek = weeklyTasks[day].filter(t => t.completed).length;
        const percentWeek = totalWeek === 0 ? 0 : Math.round((completedWeek / totalWeek) * 100);
        progressBarWeek.style.width = percentWeek + '%';
        progressTextWeek.textContent = `Progress: ${percentWeek}%`;

        daysContainer.appendChild(div);
    });
}

// Initial render weekly tasks
renderWeekly();
