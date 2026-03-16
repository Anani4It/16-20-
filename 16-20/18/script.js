
 // Функция валидации имени
 function validateName(name) {
    const namePattern = /^[а-яА-ЯёЁa-zA-Z]+$/; // Регулярное выражение для проверки на буквы
    return namePattern.test(name);
 }

// Добавляем обработчики событий для всех форм
document.querySelectorAll("form").forEach(form => {
    form.addEventListener("submit", handleFormSubmission);
});

 // Валидация для формы 1: Основная информация
 document.getElementById('form1').addEventListener('submit', function(event) {
    const name = this.elements[0].value; // 'Имя'
    if (!validateName(name)) {
        alert("Имя может содержать только буквы!");
        event.preventDefault();
    }
});

// Пример валидации с использованием регулярных выражений
const phonePattern = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
document.getElementById('form2').addEventListener('submit', function(event) {
    const phone = this.elements[1].value; // 'Телефон'
    if (!phonePattern.test(phone)) {
        alert("Неверный формат телефона! Используйте: +XXX-XX-XXX-XXXX");
        event.preventDefault();
    }
});
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

document.getElementById('form2').addEventListener('submit', function(event) {
    const email = this.elements[0].value; // 'Email'
    if (!emailPattern.test(email)) {
        alert("Неверный формат Email!");
        event.preventDefault();
    }
});
