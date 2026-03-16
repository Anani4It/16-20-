 function submitForm() {
                // Валидация полей
                var usernameInput = document.getElementById("username");
                var passwordInput = document.getElementById("password");

                var usernameError = document.getElementById("usernameError");
                var passwordError = document.getElementById("passwordError");

                var isValid = true;

                // Проверка логина
                if (!usernameInput.checkValidity()) {
                    usernameError.textContent = "Только латинские буквы и цифры";
                    isValid = false;
                } else {
                    usernameError.textContent = "";
                }

                // Проверка пароля
                if (!passwordInput.checkValidity()) {
                    passwordError.textContent = "Минимум 6 символов";
                    isValid = false;
                } else {
                    passwordError.textContent = "";
                }

                // Если все поля валидны, продолжаем
                if (isValid) {
                    // Получаем значения полей формы
                    var username = usernameInput.value;
                    var password = passwordInput.value;
                    var remember = document.getElementById("remember").checked;

                    // Создаем объект с данными
                    var userData = {
                        username: username,
                        password: password,
                        remember: remember
                    };

                    // Преобразуем объект в JSON-строку
                    var jsonUserData = JSON.stringify(userData);

                    // Записываем JSON-строку в localStorage
                    localStorage.setItem("userData", jsonUserData);

                    // Выводим JSON-строку на текущей странице
                    var outputDiv = document.getElementById("output2");
                    outputDiv.textContent = "Данные сохранены в JSON-формате:\n" + jsonUserData;
                }
            }

            // При загрузке страницы, проверяем localStorage и выводим сохраненные значения
            // window.onload = function() {
            //     var storedUserData = localStorage.getItem("userData");

            //     if (storedUserData) {
            //         // Выводим сохраненные значения
            //         var outputDiv = document.getElementById("output");
            //         outputDiv.textContent = "Сохраненные данные:\n" + storedUserData;
            //     }
            // };