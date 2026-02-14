document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const taskForm = document.getElementById('task-form');
    const todaysTasksContainer = document.getElementById('todays-tasks');
    const upcomingTasksContainer = document.getElementById('upcoming-tasks');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const themeToggle = document.getElementById('theme-toggle');

    // State
    let tasks = JSON.parse(localStorage.getItem('studyTasks')) || [];
    let darkMode = localStorage.getItem('theme') === 'dark';

    // Initialization
    function init() {
        if (darkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
        renderTasks();
        updateProgress();
    }

    // Theme Toggle
    themeToggle.addEventListener('click', () => {
        darkMode = !darkMode;
        document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
        localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    });

    // Add Task
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const subject = document.getElementById('subject').value.trim();
        const description = document.getElementById('description').value.trim();
        const deadline = document.getElementById('deadline').value;

        if (!subject || !description || !deadline) return;

        const newTask = {
            id: Date.now(),
            subject,
            description,
            deadline,
            completed: false,
            createdAt: new Date().toISOString()
        };

        tasks.push(newTask);
        saveTasks();
        renderTasks();
        updateProgress();
        taskForm.reset();
        
        // Set default date to today again after reset if needed, or leave empty
    });

    // Save to LocalStorage
    function saveTasks() {
        localStorage.setItem('studyTasks', JSON.stringify(tasks));
    }

    // Render Tasks
    function renderTasks() {
        todaysTasksContainer.innerHTML = '';
        upcomingTasksContainer.innerHTML = '';

        const today = new Date().toISOString().split('T')[0];
        
        // specific logic to separate tasks
        // For simplicity, we compare date strings
        
        const todaysTasks = tasks.filter(task => task.deadline === today);
        const upcomingTasks = tasks.filter(task => task.deadline !== today);

        // Sort upcoming tasks by date
        upcomingTasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

        renderTaskList(todaysTasks, todaysTasksContainer, "No tasks for today.");
        renderTaskList(upcomingTasks, upcomingTasksContainer, "No upcoming tasks.");
    }

    function renderTaskList(taskList, container, emptyMsg) {
        if (taskList.length === 0) {
            container.innerHTML = `<div class="empty-state">${emptyMsg}</div>`;
            return;
        }

        taskList.forEach(task => {
            const card = document.createElement('div');
            card.className = `task-card ${task.completed ? 'completed' : ''}`;
            
            // Format Date
            const dateObj = new Date(task.deadline);
            const dateStr = dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

            card.innerHTML = `
                <div class="task-header">
                    <span class="task-subject">${task.subject}</span>
                    <span class="task-date">${dateStr}</span>
                </div>
                <div class="task-desc">${task.description}</div>
                <div class="task-actions">
                    <button class="btn-action btn-complete" onclick="toggleTask(${task.id})">
                        ${task.completed ? 'Completed' : 'Mark Complete'}
                    </button>
                    <button class="btn-action btn-delete" onclick="deleteTask(${task.id})">
                        Delete
                    </button>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // Global functions for inline onclick handlers (attached to window)
    window.toggleTask = function(id) {
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
            updateProgress();
        }
    };

    window.deleteTask = function(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            tasks = tasks.filter(t => t.id !== id);
            saveTasks();
            renderTasks();
            updateProgress();
        }
    };

    // Update Progress
    function updateProgress() {
        if (tasks.length === 0) {
            progressBar.style.width = '0%';
            progressText.innerText = '0%';
            return;
        }

        const completedCount = tasks.filter(t => t.completed).length;
        const percentage = Math.round((completedCount / tasks.length) * 100);

        progressBar.style.width = `${percentage}%`;
        progressText.innerText = `${percentage}%`;
    }

    // Run init
    init();
});
