// theme.js - с плавающей кнопкой на всех страницах

// Функции темы
function loadTheme() {
    const savedTheme = localStorage.getItem('siteTheme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('siteTheme', newTheme);
    updateThemeButton(newTheme);
}

function updateThemeButton(theme) {
    const toggle = document.getElementById('themeToggle');
    if (toggle) {
        toggle.innerHTML = theme === 'dark' ? '☀️' : '🌙';
        toggle.title = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
        toggle.style.background = theme === 'dark' 
            ? 'rgba(0, 0, 0, 0.3)' 
            : 'rgba(255, 255, 255, 0.2)';
    }
}

// Создаем плавающую кнопку
function createFloatingToggle() {
    // Проверяем, не создана ли уже кнопка
    if (document.getElementById('themeToggle')) return;
    
    const toggle = document.createElement('button');
    toggle.id = 'themeToggle';
    toggle.className = 'floating-theme-toggle';
    toggle.title = 'Сменить тему';
    
    // Стили
    toggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.2);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.3);
        color: white;
        font-size: 24px;
        cursor: pointer;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(toggle);
    toggle.addEventListener('click', toggleTheme);
    
    // Эффекты
    toggle.addEventListener('mouseenter', () => {
        toggle.style.transform = 'scale(1.1)';
    });
    
    toggle.addEventListener('mouseleave', () => {
        toggle.style.transform = 'scale(1)';
    });
}

// Инициализация
function initTheme() {
    loadTheme();
    createFloatingToggle();
}

// Запуск
document.addEventListener('DOMContentLoaded', initTheme);