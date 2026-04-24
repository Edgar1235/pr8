// Завдання 1: Вгадай число
let win = false;
while (!win) {
    let guess = prompt("Завдання 1: Вгадайте число від 1 до 10");
    if (Math.random() > 0.7) {
        alert("Ви вгадали!");
        win = true;
    } else {
        alert(guess < 5 ? "Загадане число більше" : "Загадане число менше");
    }
}

// Завдання 2: Шаблонні рядки
const showUser = (name, age) => console.log(`Користувач: ${name}, Вік: ${age}`);
showUser("Олексій", 19);

// Завдання 3: Множення цифр
let number = 5674;
const multiply = (n) => console.log("Добуток цифр:", String(n).split('').reduce((a, b) => a * b, 1));
multiply(number);

// Завдання 4: Сума масиву
const arr = [1, 2, 3, 4, 5, 6];
let sum = 0;
for(let i=0; i<arr.length; i++) sum += arr[i];
console.log("Сума масиву:", sum);

// Завдання 5: Arrow function
const getLength = (a) => a.length;
console.log("Довжина:", getLength(arr));

// Завдання 6: Кольори
function changeRandomColors() {
    const rc = () => '#' + Math.floor(Math.random()*16777215).toString(16);
    document.getElementById('target-p').style.color = rc();
    document.body.style.backgroundColor = rc();
}

// Завдання 7: Лічильник (інверсія)
let count = 0;
function handleCounter(v) {
    count += v;
    document.getElementById('counter').innerText = count;
}

// Завдання 8: Креативне приховування
function toggleVisibility() {
    const t = document.getElementById('text');
    if (t.style.opacity === "0") {
        t.style.opacity = "1";
        t.style.transform = "scale(1) rotate(0)";
    } else {
        t.innerText = "Новий текст";
        t.style.opacity = "0";
        t.style.transform = "scale(0) rotate(720deg)";
    }
}