// theme-manager.js - Управление темой на ВСЕХ страницах

// Загружаем тему при загрузке любой страницы
function loadTheme() {
    const savedTheme = localStorage.getItem('siteTheme');
    const userSettings = JSON.parse(localStorage.getItem('userSettings'));
    
    let theme = 'light'; // По умолчанию светлая
    
    // Проверяем настройки пользователя
    if (userSettings && userSettings.theme) {
        if (userSettings.theme === 'auto') {
            // Автоматическое определение темы системы
            const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            theme = isDark ? 'dark' : 'light';
        } else {
            theme = userSettings.theme;
        }
    } else if (savedTheme) {
        // Для обратной совместимости
        theme = savedTheme;
    }
    
    // Применяем тему
    document.documentElement.setAttribute('data-theme', theme);
    
    // Обновляем переключатель если он есть на странице
    updateThemeButton(theme);
    updateThemeRadio(theme);
    
    return theme;
}

// Обновляем текст кнопки переключения темы
function updateThemeButton(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.textContent = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
    }
}

// Обновляем радио-кнопки в настройках
function updateThemeRadio(theme) {
    const themeRadio = document.querySelector(`input[name="theme"][value="${theme}"]`);
    if (themeRadio) {
        themeRadio.checked = true;
    }
}

// Переключение темы (используется на всех страницах)
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Применяем новую тему
    document.documentElement.setAttribute('data-theme', newTheme);
    
    // Сохраняем для всех страниц
    localStorage.setItem('siteTheme', newTheme);
    
    // Обновляем настройки пользователя если есть
    const userSettings = JSON.parse(localStorage.getItem('userSettings')) || {};
    userSettings.theme = newTheme;
    localStorage.setItem('userSettings', JSON.stringify(userSettings));
    
    // Обновляем UI
    updateThemeButton(newTheme);
    updateThemeRadio(newTheme);
}

// Инициализация темы на любой странице
function initTheme() {
    // Загружаем тему
    loadTheme();
    
    // Настраиваем переключатель если он есть
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function(e) {
            e.preventDefault();
            toggleTheme();
        });
    }
    
    // Слушаем изменения системной темы (для режима "авто")
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        const userSettings = JSON.parse(localStorage.getItem('userSettings'));
        if (userSettings && userSettings.theme === 'auto') {
            loadTheme();
        }
    });
}

// Экспортируем функции для использования в других скриптах
window.ThemeManager = {
    loadTheme,
    toggleTheme,
    initTheme,
    updateThemeButton
};

// Автоматически инициализируем тему при загрузке
document.addEventListener('DOMContentLoaded', initTheme);