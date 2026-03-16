function countRabbits(){
    for(let i=1; i<=3; i++){
        alert("Кролик номер"+ i);
    }
}
elem.onclick = function(){
    alert('Спасибо');
}
function handler1(){
    alert('Спасибо!');    
};
function handler2(){
    alert('Спасибо ещё раз!');
}
elem1.onclick =() => alert("Привет");
elem1.addEventListener("click", handler1);
elem1.addEventListener("click", handler2);

//события мыши
function handler(){
    alert('Спасибо!');
}

const box = document.getElementById('mouseBox');
const message = document.getElementById('mouseMessage');

box.addEventListener('mouseenter', () => {
    message.textContent = 'Ты наведешь на меня!';
});

box.addEventListener('mouseleave', () => {
    message.textContent = '';
});
//события клавиатуры
const input = document.getElementById('keyInput');
    const message1 = document.getElementById('keyMessage');

    input.addEventListener('keyup', (event) => {
        message.textContent = `Вы нажали клавишу: ${event.key}`;
    });
//Drag&DROP события
const draggableBox = document.getElementById('draggableBox');
const dropZone = document.getElementById('dropZone');

draggableBox.addEventListener('dragstart', (event) => {
    event.dataTransfer.setData('text/plain', null);
});

dropZone.addEventListener('dragover', (event) => {
    event.preventDefault();
});

dropZone.addEventListener('drop', (event) => {
    dropZone.appendChild(draggableBox);
    alert('Вы перетащили элемент в зону!');
});
//события указателя
const pointerBox = document.getElementById('pointerBox');
const message2 = document.getElementById('pointerMessage');

pointerBox.addEventListener('pointerdown', () => message2.textContent = 'Указатель зажат!');
pointerBox.addEventListener('pointerup', () => message2.textContent = 'Указатель отпущен.');
//события полосы прокрутки
const scrollableDiv = document.getElementById('scrollableDiv');
const message3 = document.getElementById('scrollMessage');

scrollableDiv.addEventListener('scroll', () => {
    const scrollTop = scrollableDiv.scrollTop;
    message3.textContent = `Прокрутка: ${scrollTop}px`;
});
//событие сенсорных экранов
const touchBox = document.getElementById('touchBox');
const message4 = document.getElementById('touchMessage');

touchBox.addEventListener('touchstart', () => {
    message.textContent = 'Сенсорный экран активен!';
});

touchBox.addEventListener('touchend', () => {
    message4.textContent = 'Сенсорный экран неактивен.';
});
//таймер
let countdown;
const timer = document.getElementById('timer');
const startButton = document.getElementById('startButton');
const message5 = document.getElementById('timerMessage');

startButton.addEventListener('click', () => {
    clearInterval(countdown);
    let timeLeft = 10;
    timer.textContent = timeLeft;
    message.textContent = '';
    
    countdown = setInterval(() => {
        timeLeft -= 1;
        timer.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(countdown);
            message.textContent = 'Время вышло!';
        }
    }, 1000);
});
   
