const todoForm = document.getElementById('todo-form');
const taskList = document.getElementById('task-list');

// 1. Завантаження завдань з пам'яті при старті
let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
renderTasks();

// 2. Обробка відправки форми
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('task-name').value;
    const category = document.getElementById('task-category').value;

    const newTask = {
        id: Date.now(),
        name: name,
        category: category
    };

    tasks.push(newTask);
    saveAndRender();
    todoForm.reset(); // Очистити форму
});

// 3. Функція видалення
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
}

// 4. Збереження в LocalStorage та оновлення екрану
function saveAndRender() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    renderTasks();
}

// 5. Вивід карток на екран
function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach(task => {
        // Створюємо елемент li (замість div, як вказано в уточненні)
        const li = document.createElement('li');
        li.className = 'task-card';
        
        li.innerHTML = `
            <div class="task-info">
                <h3>${task.name}</h3>
                <span>Категорія: ${task.category}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Видалити</button>
        `;
        
        taskList.appendChild(li);
    });
}