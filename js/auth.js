document.addEventListener('DOMContentLoaded', () => {
    // --- 1. ЛОГИКА РЕГИСТРАЦИИ ---
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            let users = JSON.parse(localStorage.getItem('lenscraft_users') || '[]');

            if (users.find(u => u.email === email)) {
                alert('Этот Email уже занят!');
                return;
            }

            const newUser = { id: Date.now(), username, email, password };
            users.push(newUser);
            
            localStorage.setItem('lenscraft_users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(newUser));

            alert('Регистрация успешна!');
            window.location.replace('index.html'); // Используем replace для надежного перехода
        });
    }

    // --- 2. ЛОГИКА ВХОДА ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value;
            const pass = document.getElementById('loginPassword').value;

            const users = JSON.parse(localStorage.getItem('lenscraft_users') || '[]');
            const user = users.find(u => u.email === email && u.password === pass);

            if (user) {
                localStorage.setItem('currentUser', JSON.stringify(user));
                alert(`Добро пожаловать, ${user.username}!`);
                window.location.replace('index.html'); 
            } else {
                alert('Неверный email или пароль');
            }
        });
    }
});