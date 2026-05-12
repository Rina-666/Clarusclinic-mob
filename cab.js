/**
 * cabinet.js - JavaScript для страницы личного кабинета
 */

let visionChart;
let childVisionChart;
let isSubmitting = false; // Флаг для предотвращения двойной отправки
let lastNotificationMessage = '';
let lastNotificationTime = 0;

document.addEventListener('DOMContentLoaded', function() {
    initModeSwitch();
    initCharts();
    loadExaminations();
    loadChildAchievements();
    initFormHandler();
    initPhoneMask(); // ВАЖНО: вызываем маску телефона
    initReminders();
});

/**
 * Переключение между взрослым и детским режимом
 */
function initModeSwitch() {
    const modeBtns = document.querySelectorAll('.mode-btn');
    const adultMode = document.getElementById('adultMode');
    const childMode = document.getElementById('childMode');
    
    modeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const mode = this.getAttribute('data-mode');
            
            modeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            if (mode === 'adult') {
                adultMode.classList.add('active');
                childMode.classList.remove('active');
                if (visionChart) visionChart.update();
            } else {
                adultMode.classList.remove('active');
                childMode.classList.add('active');
                if (childVisionChart) childVisionChart.update();
            }
        });
    });
}

/**
 * Инициализация графиков
 */
function initCharts() {
    const months = ['Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь', 'Январь', 'Февраль'];
    const rightEyeData = [0.7, 0.75, 0.8, 0.85, 0.9, 1.0];
    const leftEyeData = [0.65, 0.7, 0.75, 0.8, 0.85, 0.9];
    
    const ctx = document.getElementById('visionChart').getContext('2d');
    visionChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Правый глаз (OD)',
                    data: rightEyeData,
                    borderColor: '#c9a86c',
                    backgroundColor: 'rgba(201, 168, 108, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Левый глаз (OS)',
                    data: leftEyeData,
                    borderColor: '#0a2e4b',
                    backgroundColor: 'rgba(10, 46, 75, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.raw}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    min: 0.5,
                    max: 1.2,
                    title: { display: true, text: 'Острота зрения' }
                }
            }
        }
    });
    
    const childCtx = document.getElementById('childVisionChart').getContext('2d');
    childVisionChart = new Chart(childCtx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Правый глазик 👁️',
                    data: rightEyeData,
                    borderColor: '#f093fb',
                    backgroundColor: 'rgba(240, 147, 251, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 3
                },
                {
                    label: 'Левый глазик 👁️',
                    data: leftEyeData,
                    borderColor: '#4facfe',
                    backgroundColor: 'rgba(79, 172, 254, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { font: { size: 14 } }
                }
            },
            scales: {
                y: {
                    min: 0.5,
                    max: 1.2,
                    title: { display: true, text: 'Как хорошо вижу 👀' }
                }
            }
        }
    });
}

/**
 * Загрузка списка обследований
 */
function loadExaminations() {
    const examinations = [
        {
            date: '15.03.2026',
            type: 'Комплексная диагностика',
            results: 'OD: 1.0, OS: 0.9, ВГД: 16 мм рт.ст.',
            doctor: 'Иванова М.А.',
            conclusion: 'Зрение в норме. Рекомендовано наблюдение'
        },
        {
            date: '15.12.2025',
            type: 'Контрольное обследование',
            results: 'OD: 0.9, OS: 0.85, ВГД: 15 мм рт.ст.',
            doctor: 'Петров С.В.',
            conclusion: 'Положительная динамика'
        },
        {
            date: '15.09.2025',
            type: 'Первичная консультация',
            results: 'OD: 0.75, OS: 0.7, ВГД: 14 мм рт.ст.',
            doctor: 'Сидорова Е.Н.',
            conclusion: 'Назначена терапия для улучшения зрения'
        }
    ];
    
    const tableBody = document.getElementById('examinationsList');
    if (tableBody) {
        examinations.forEach(exam => {
            const row = document.createElement('div');
            row.className = 'table-row';
            row.innerHTML = `
                <div>${exam.date}</div>
                <div>${exam.type}</div>
                <div>${exam.results}</div>
                <div>${exam.doctor}</div>
                <div>${exam.conclusion}</div>
            `;
            tableBody.appendChild(row);
        });
    }
}

/**
 * Загрузка детских достижений
 */
function loadChildAchievements() {
    const achievements = [
        { icon: '🏆', title: 'Супер-зрение', date: '15 марта 2026', description: 'Острота зрения 1.0!' },
        { icon: '⭐', title: 'Зарядка для глаз', date: '10 марта 2026', description: 'Выполнил все упражнения' },
        { icon: '🎨', title: 'Раскрасил Глазика', date: '5 марта 2026', description: 'Креативный подход' },
        { icon: '📚', title: 'Правило 20-20-20', date: '28 февраля 2026', description: 'Соблюдал целую неделю' },
        { icon: '🥕', title: 'Полезное питание', date: '20 февраля 2026', description: 'Ел морковку и чернику' }
    ];
    
    const achievementsContainer = document.getElementById('childAchievements');
    if (achievementsContainer) {
        achievements.forEach(achievement => {
            const card = document.createElement('div');
            card.className = 'achievement-card';
            card.innerHTML = `
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-info">
                    <h4>${achievement.title}</h4>
                    <p>${achievement.date}</p>
                    <small>${achievement.description}</small>
                </div>
            `;
            achievementsContainer.appendChild(card);
        });
    }
}

/**
 * Модуль обработки формы обратной связи (ИСПРАВЛЕННЫЙ)
 */
function initFormHandler() {
    const form = document.getElementById('callbackForm');
    
    if (!form) {
        console.error('Форма не найдена');
        return;
    }
    
    // Удаляем предыдущие обработчики, если они есть
    const newForm = form.cloneNode(true);
    form.parentNode.replaceChild(newForm, form);
    
    newForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        e.stopPropagation(); // Останавливаем всплытие
        
        // Защита от двойной отправки
        if (isSubmitting) {
            console.log('Отправка уже выполняется, игнорируем...');
            return;
        }
        
        // Получаем элементы формы
        const nameInput = this.querySelector('input[type="text"]');
        const phoneInput = document.getElementById('phoneInput');
        const textarea = this.querySelector('textarea');
        const checkbox = this.querySelector('input[type="checkbox"]');
        const submitButton = this.querySelector('button[type="submit"]');
        
        const name = nameInput ? nameInput.value.trim() : '';
        const phone = phoneInput ? phoneInput.value.trim() : '';
        const agreement = checkbox ? checkbox.checked : false;
        
        // Валидация
        if (!name) {
            showNotification('Пожалуйста, введите ваше имя', 'error');
            return;
        }
        
        if (!phone) {
            showNotification('Пожалуйста, введите номер телефона', 'error');
            return;
        }
        
        if (!validatePhone(phone)) {
            showNotification('Пожалуйста, введите корректный номер телефона в формате +375 (XX) XXX-XX-XX', 'error');
            return;
        }
        
        if (!agreement) {
            showNotification('Пожалуйста, согласитесь на обработку персональных данных', 'error');
            return;
        }
        
        if (!submitButton) {
            console.error('Кнопка отправки не найдена');
            return;
        }
        
        // Блокируем отправку
        isSubmitting = true;
        const originalText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Отправка...';
        
        try {
            // Имитация отправки на сервер
            await fakeApiRequest();
            
            // Показываем успешное уведомление (только один раз)
            showNotification('Спасибо! Мы свяжемся с вами в ближайшее время.', 'success');
            
            // Очищаем форму
            if (nameInput) nameInput.value = '';
            if (phoneInput) phoneInput.value = '';
            if (textarea) textarea.value = '';
            if (checkbox) checkbox.checked = false;
            
        } catch (error) {
            console.error('Ошибка отправки формы:', error);
            showNotification('Произошла ошибка. Пожалуйста, попробуйте позже.', 'error');
        } finally {
            // Возвращаем кнопку в исходное состояние
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalText;
            }
            // Снимаем блокировку через 1 секунду
            setTimeout(() => {
                isSubmitting = false;
            }, 1000);
        }
    });
}

/**
 * Валидация белорусского номера телефона
 */
function validatePhone(phone) {
    if (!phone) return false;
    
    // Удаляем все нецифровые символы
    const digitsOnly = phone.replace(/\D/g, '');
    
    // Проверяем, что номер начинается с 375 и имеет правильную длину
    return digitsOnly.startsWith('375') && digitsOnly.length >= 11 && digitsOnly.length <= 14;
}

/**
 * Модуль маски для белорусского номера телефона (ИСПРАВЛЕННЫЙ)
 */
function initPhoneMask() {
    const phoneInput = document.getElementById('phoneInput');
    
    if (!phoneInput) {
        console.error('Поле телефона не найдено');
        return;
    }
    
    // Функция форматирования номера
    function formatPhoneNumber(value) {
        let numbers = value.replace(/\D/g, '');
        
        if (numbers.length === 0) return '';
        
        // Если номер начинается с 8, заменяем на 375
        if (numbers.startsWith('8')) {
            numbers = '375' + numbers.slice(1);
        }
        
        // Если номер начинается с 80, заменяем на 375
        if (numbers.startsWith('80')) {
            numbers = '375' + numbers.slice(2);
        }
        
        // Ограничиваем длину
        if (numbers.length > 14) {
            numbers = numbers.slice(0, 14);
        }
        
        let formatted = '';
        
        if (numbers.length > 0) {
            // Добавляем +375
            if (numbers.length <= 3) {
                formatted = '+' + numbers;
            } else {
                formatted = '+' + numbers.slice(0, 3);
                const remaining = numbers.slice(3);
                
                // Код оператора (2 цифры)
                if (remaining.length > 0) {
                    formatted += ' (' + remaining.slice(0, 2);
                    
                    if (remaining.length >= 2) {
                        formatted += ')';
                        
                        // Основная часть номера
                        const numberPart = remaining.slice(2);
                        
                        if (numberPart.length > 0) {
                            formatted += ' ' + numberPart.slice(0, 3);
                            
                            if (numberPart.length > 3) {
                                formatted += '-' + numberPart.slice(3, 5);
                                
                                if (numberPart.length > 5) {
                                    formatted += '-' + numberPart.slice(5, 7);
                                }
                            }
                        }
                    } else {
                        formatted += ')';
                    }
                }
            }
        }
        
        return formatted;
    }
    
    // Обработчик ввода
    phoneInput.addEventListener('input', function(e) {
        const cursorPosition = this.selectionStart;
        const oldLength = this.value.length;
        
        let formatted = formatPhoneNumber(this.value);
        
        if (formatted !== this.value) {
            this.value = formatted;
            
            // Восстанавливаем позицию курсора
            const newLength = this.value.length;
            const diff = newLength - oldLength;
            const newPosition = cursorPosition + diff;
            this.setSelectionRange(newPosition, newPosition);
        }
    });
    
    // Обработка вставки
    phoneInput.addEventListener('paste', function(e) {
        e.preventDefault();
        const pastedText = (e.clipboardData || window.clipboardData).getData('text');
        const numbers = pastedText.replace(/\D/g, '');
        
        if (numbers) {
            this.value = formatPhoneNumber(numbers);
        }
    });
    
    // Валидация при потере фокуса
    phoneInput.addEventListener('blur', function() {
        if (this.value && !validatePhone(this.value)) {
            showNotification('Пожалуйста, введите номер в формате +375 (XX) XXX-XX-XX', 'info');
        }
    });
    
    // Устанавливаем начальное значение, если есть
    if (phoneInput.value) {
        phoneInput.value = formatPhoneNumber(phoneInput.value);
    }
}

/**
 * Функция для скачивания раскраски
 */
function downloadColoring() {
    const svgContent = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
        <circle cx="200" cy="200" r="150" fill="white" stroke="black" stroke-width="3"/>
        <circle cx="150" cy="170" r="15" fill="white" stroke="black" stroke-width="2"/>
        <circle cx="250" cy="170" r="15" fill="white" stroke="black" stroke-width="2"/>
        <circle cx="150" cy="170" r="5" fill="black"/>
        <circle cx="250" cy="170" r="5" fill="black"/>
        <path d="M170 230 Q200 260 230 230" fill="none" stroke="black" stroke-width="3"/>
        <circle cx="200" cy="270" r="20" fill="white" stroke="black" stroke-width="2"/>
        <path d="M120 120 L150 100 M280 120 L250 100" stroke="black" stroke-width="3" fill="none"/>
        <text x="200" y="350" text-anchor="middle" font-size="20" fill="black">Раскрась меня ярко!</text>
    </svg>`;
    
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'coloring_glazik.svg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Раскраска скачана! Распечатай и раскрась веселыми цветами :)', 'success');
}

/**
 * Имитация API запроса
 */
function fakeApiRequest() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true });
        }, 1000);
    });
}

/**
 * Показ уведомлений (ИСПРАВЛЕННЫЙ - предотвращает дублирование)
 */
function showNotification(message, type = 'info') {
    // Предотвращаем показ одинаковых уведомлений в течение 3 секунд
    const now = Date.now();
    if (message === lastNotificationMessage && now - lastNotificationTime < 3000) {
        console.log('Дублирующее уведомление пропущено:', message);
        return;
    }
    
    lastNotificationMessage = message;
    lastNotificationTime = now;
    
    let notificationContainer = document.querySelector('.notification-container');
    
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.className = 'notification-container';
        document.body.appendChild(notificationContainer);
    }
    
    // Создаем уведомление
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Добавляем иконку
    let iconChar = '';
    switch(type) {
        case 'success': iconChar = '✓'; break;
        case 'error': iconChar = '✗'; break;
        case 'info': iconChar = 'ℹ'; break;
        default: iconChar = '•';
    }
    
    notification.innerHTML = `
        <span class="notification-icon">${iconChar}</span>
        <span class="notification-message">${escapeHtml(message)}</span>
        <span class="notification-close">×</span>
    `;
    
    // Добавляем стили для внутренних элементов
    const style = notification.style;
    style.cssText = `
        position: relative;
        padding: 12px 35px 12px 15px;
        margin-bottom: 10px;
        border-radius: 8px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#0a2e4b'};
        color: white;
        font-family: 'Montserrat', sans-serif;
        font-size: 14px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.15);
        transform: translateX(400px);
        animation: slideIn 0.3s forwards;
        pointer-events: auto;
    `;
    
    // Настраиваем кнопку закрытия
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        cursor: pointer;
        font-size: 18px;
        opacity: 0.7;
        transition: opacity 0.2s;
    `;
    
    closeBtn.onmouseover = () => closeBtn.style.opacity = '1';
    closeBtn.onmouseout = () => closeBtn.style.opacity = '0.7';
    closeBtn.onclick = () => {
        notification.style.animation = 'slideOut 0.3s forwards';
        setTimeout(() => notification.remove(), 300);
    };
    
    notificationContainer.appendChild(notification);
    
    // Автоматическое удаление через 5 секунд
    setTimeout(() => {
        if (notification && notification.parentElement) {
            notification.style.animation = 'slideOut 0.3s forwards';
            setTimeout(() => {
                if (notification && notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

/**
 * Экранирование HTML для безопасности
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Добавляем анимацию для уведомлений в CSS (только если их нет)
if (!document.querySelector('#notification-styles')) {
    const styleElement = document.createElement('style');
    styleElement.id = 'notification-styles';
    styleElement.textContent = `
        .notification-container {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            gap: 10px;
            pointer-events: none;
        }
        
        .notification {
            pointer-events: auto;
        }
        
        .notification-icon {
            margin-right: 10px;
            font-weight: bold;
        }
        
        .notification-message {
            flex: 1;
        }
        
        .notification-close {
            cursor: pointer;
        }
        
        @keyframes slideIn {
            from { 
                transform: translateX(400px);
                opacity: 0;
            }
            to { 
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from { 
                transform: translateX(0);
                opacity: 1;
            }
            to { 
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        button[type="submit"]:disabled {
            opacity: 0.7;
            cursor: not-allowed;
            transform: scale(0.98);
        }
    `;
    document.head.appendChild(styleElement);
}

/**
 * Модуль напоминаний об отдыхе
 */
class EyeRestReminder {
    constructor(isChildMode = false) {
        this.isChildMode = isChildMode;
        this.timer = null;
        this.isEnabled = false;
        this.interval = 20;
        this.breakDuration = 20;
        this.notificationPermission = false;
        
        this.init();
    }
    
    init() {
        if ('Notification' in window) {
            if (Notification.permission === 'granted') {
                this.notificationPermission = true;
            } else if (Notification.permission !== 'denied') {
                Notification.requestPermission().then(permission => {
                    this.notificationPermission = permission === 'granted';
                });
            }
        }
        
        this.loadSettings();
    }
    
    loadSettings() {
        const prefix = this.isChildMode ? 'child_' : '';
        const savedEnabled = localStorage.getItem(`${prefix}reminder_enabled`);
        const savedInterval = localStorage.getItem(`${prefix}reminder_interval`);
        const savedBreak = localStorage.getItem(`${prefix}reminder_break`);
        
        if (savedEnabled === 'true') {
            this.isEnabled = true;
            this.interval = parseInt(savedInterval) || 20;
            this.breakDuration = parseInt(savedBreak) || 20;
            this.startTimer();
        } else {
            this.isEnabled = false;
            this.updateStatusDisplay(false);
        }
    }
    
    saveSettings() {
        const prefix = this.isChildMode ? 'child_' : '';
        localStorage.setItem(`${prefix}reminder_enabled`, this.isEnabled);
        localStorage.setItem(`${prefix}reminder_interval`, this.interval);
        localStorage.setItem(`${prefix}reminder_break`, this.breakDuration);
    }
    
    startTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        if (this.isEnabled) {
            this.timer = setInterval(() => {
                this.sendReminder();
            }, this.interval * 60 * 1000);
            this.updateStatusDisplay(true);
        }
    }
    
    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        this.updateStatusDisplay(false);
    }
    
    sendReminder() {
        const message = this.isChildMode 
            ? this.getChildMessage()
            : this.getAdultMessage();
        
        if (this.notificationPermission) {
            const notification = new Notification(message.title, {
                body: message.body,
                icon: '/favicon.ico',
                badge: '/favicon.ico',
                tag: 'eye-rest-reminder',
                requireInteraction: true
            });
            
            notification.onclick = () => {
                window.focus();
                this.showBreakInstructions();
                notification.close();
            };
        }
        
        this.showInPageNotification(message);
        
        if (this.isChildMode) {
            this.playSound();
        }
        
        // Update status to show next reminder time after sending one
        if (this.isEnabled) {
            this.updateStatusDisplay(true);
        }
    }
    
    getAdultMessage() {
        return {
            title: '👁️ Время отдохнуть!',
            body: `Сделайте перерыв на ${this.breakDuration} секунд. Посмотрите вдаль, поморгайте, сделайте упражнения для глаз.`
        };
    }
    
    getChildMessage() {
        const messages = [
            {
                title: '🎮 Время для отдыха!',
                body: `Поиграй с Глазиком: закрой глазки на ${this.breakDuration} секунд и посчитай до ${this.breakDuration}!`
            },
            {
                title: '✨ Волшебный перерыв!',
                body: `Посмотри в окно, найди там что-то интересное и поделись с родителями!`
            },
            {
                title: '🧸 Отдых для глазок!',
                body: `Сделай зарядку: покрути глазками вверх-вниз, влево-вправо ${Math.floor(this.breakDuration / 5)} раз!`
            }
        ];
        return messages[Math.floor(Math.random() * messages.length)];
    }
    
    showInPageNotification(message) {
        const notificationDiv = document.createElement('div');
        notificationDiv.className = this.isChildMode ? 'child-inline-notification' : 'inline-notification';
        
        notificationDiv.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">
                    <i class="fa-regular fa-eye"></i>
                </div>
                <div class="notification-text">
                    <h4>${escapeHtml(message.title)}</h4>
                    <p>${escapeHtml(message.body)}</p>
                </div>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fa-solid fa-times"></i>
                </button>
            </div>
            <div class="notification-progress">
                <div class="progress-bar" style="animation: progressBar ${this.breakDuration}s linear;"></div>
            </div>
        `;
        
        notificationDiv.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: ${this.isChildMode ? '#ffecd2' : 'white'};
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 10000;
            max-width: 350px;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notificationDiv);
        
        setTimeout(() => {
            if (notificationDiv && notificationDiv.parentElement) {
                notificationDiv.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notificationDiv.remove(), 300);
            }
        }, this.breakDuration * 1000);
    }
    
    showBreakInstructions() {
        const instructions = this.isChildMode
            ? this.getChildExercises()
            : this.getAdultExercises();
        
        const modal = document.createElement('div');
        modal.className = 'break-instructions-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>👁️ ${this.isChildMode ? 'Волшебная зарядка для глазок' : 'Упражнения для отдыха глаз'}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    ${instructions.map((inst, i) => `
                        <div class="exercise-item">
                            <div class="exercise-number">${i + 1}</div>
                            <div class="exercise-text">${escapeHtml(inst)}</div>
                        </div>
                    `).join('')}
                </div>
                <div class="modal-footer">
                    <button class="btn-close-modal">Понятно!</button>
                </div>
            </div>
        `;
        
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10001;
            animation: fadeIn 0.3s ease;
        `;
        
        document.body.appendChild(modal);
        
        const closeModal = () => {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => modal.remove(), 300);
        };
        
        modal.querySelectorAll('.modal-close, .btn-close-modal').forEach(btn => {
            btn.addEventListener('click', closeModal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
    
    getAdultExercises() {
        return [
            'Посмотрите вдаль на 20 секунд',
            'Поморгайте 10-15 раз',
            'Сделайте круговые движения глазами',
            'Сфокусируйтесь на ближнем объекте, затем на дальнем',
            'Закройте глаза и расслабьтесь'
        ];
    }
    
    getChildExercises() {
        return [
            'Посмотри в окошко и найди 3 зеленых предмета',
            'Поморгай быстро-быстро 10 раз, как бабочка крыльями',
            'Покрути глазками по кругу 5 раз в одну сторону, 5 раз в другую',
            'Закрой глазки крепко-крепко, потом открой широко (3 раза)',
            'Нарисуй носом круг в воздухе'
        ];
    }
    
    playSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 880;
            gainNode.gain.value = 0.3;
            
            oscillator.start();
            gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 0.5);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch(e) {
            console.log('Звук не поддерживается');
        }
    }
    
    updateStatusDisplay(isRunning) {
        const prefix = this.isChildMode ? 'child_' : '';
        const statusDiv = document.getElementById(`${prefix}reminderStatus`);
        const toggle = document.getElementById(`${prefix}reminderToggle`);
        
        if (!statusDiv) {
            return;
        }
        
        if (isRunning) {
            const nextReminder = new Date(Date.now() + this.interval * 60 * 1000);
            const timeStr = nextReminder.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            if (this.isChildMode) {
                statusDiv.innerHTML = `
                    <i class="fa-regular fa-star" style="color: #ffd700; font-size: 18px;"></i>
                    <span style="flex: 1;">✨ Напоминания проснулись! Следующее напоминание в ${escapeHtml(timeStr)} ✨</span>
                `;
                statusDiv.style.background = 'linear-gradient(135deg, rgba(255, 107, 107, 0.2), rgba(255, 180, 71, 0.2))';
                statusDiv.style.border = '1px solid rgba(255, 107, 107, 0.3)';
                statusDiv.style.borderRadius = '15px';
                statusDiv.style.padding = '12px 15px';
                statusDiv.style.display = 'flex';
                statusDiv.style.alignItems = 'center';
                statusDiv.style.gap = '10px';
            } else {
                statusDiv.innerHTML = `
                    <i class="fa-regular fa-bell"></i>
                    <span> Напоминания включены. Следующее: ${escapeHtml(timeStr)}</span>
                `;
                statusDiv.style.background = '';
                statusDiv.style.border = '';
                statusDiv.style.borderRadius = '';
                statusDiv.style.padding = '';
                statusDiv.style.display = '';
                statusDiv.style.alignItems = '';
                statusDiv.style.gap = '';
            }
        } else {
            if (this.isChildMode) {
                statusDiv.innerHTML = `
                    <i class="fa-regular fa-moon" style="color: #999; font-size: 18px;"></i>
                    <span style="flex: 1;">😴 Напоминания спят... Включи, чтобы Глазик помогал тебе!</span>
                `;
                statusDiv.style.background = 'rgba(0, 0, 0, 0.05)';
                statusDiv.style.border = '1px solid rgba(0, 0, 0, 0.1)';
                statusDiv.style.borderRadius = '15px';
                statusDiv.style.padding = '12px 15px';
                statusDiv.style.display = 'flex';
                statusDiv.style.alignItems = 'center';
                statusDiv.style.gap = '10px';
            } else {
                statusDiv.innerHTML = `
                    <i class="fa-regular fa-clock"></i>
                    <span> Напоминания выключены</span>
                `;
                statusDiv.style.background = '';
                statusDiv.style.border = '';
                statusDiv.style.borderRadius = '';
                statusDiv.style.padding = '';
                statusDiv.style.display = '';
                statusDiv.style.alignItems = '';
                statusDiv.style.gap = '';
            }
        }
        
        if (toggle) {
            if (toggle.checked !== isRunning) {
                toggle.checked = isRunning;
            }
        }
    }
    
    setEnabled(enabled) {
        this.isEnabled = enabled;
        
        if (enabled) {
            this.startTimer();
            this.showSuccessMessage();
        } else {
            this.stopTimer();
        }
        this.saveSettings();
        this.updateStatusDisplay(enabled);
    }
    
    showSuccessMessage() {
        if (this.isChildMode) {
            const successDiv = document.createElement('div');
            successDiv.className = 'child-success-message';
            successDiv.innerHTML = `
                <div class="success-content">
                    <i class="fa-regular fa-star" style="font-size: 24px; animation: spin 0.5s ease;"></i>
                    <div>
                        <strong>✨ Волшебство включено! ✨</strong><br>
                        <small>Глазик будет напоминать тебе отдыхать каждые ${this.interval} минут</small>
                    </div>
                </div>
            `;
            successDiv.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 15px 25px;
                border-radius: 20px;
                z-index: 10002;
                animation: slideInRight 0.3s ease;
                box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                font-family: 'Montserrat', sans-serif;
                max-width: 350px;
            `;
            document.body.appendChild(successDiv);
            setTimeout(() => {
                successDiv.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => successDiv.remove(), 300);
            }, 4000);
        } else {
            showNotification(`Напоминания включены. Интервал: ${this.interval} минут`, 'success');
        }
    }
    
    setInterval(minutes) {
        this.interval = minutes;
        if (this.isEnabled) {
            this.startTimer();
        }
        this.saveSettings();
    }
    
    setBreakDuration(seconds) {
        this.breakDuration = seconds;
        this.saveSettings();
    }
}

// Инициализация напоминаний
let adultReminder, childReminder;

function initReminders() {
    // Взрослая версия
    adultReminder = new EyeRestReminder(false);
    
    const adultToggle = document.getElementById('reminderToggle');
    const adultInterval = document.getElementById('reminderInterval');
    const adultBreak = document.getElementById('breakDuration');
    const adultSettings = document.getElementById('reminderSettings');
    const adultTestBtn = document.getElementById('testReminderBtn');
    
    if (adultToggle) {
        adultToggle.addEventListener('change', (e) => {
            adultReminder.setEnabled(e.target.checked);
            if (adultSettings) {
                adultSettings.style.display = e.target.checked ? 'block' : 'none';
            }
        });
    }
    
    if (adultInterval) {
        adultInterval.addEventListener('change', (e) => {
            adultReminder.setInterval(parseInt(e.target.value));
        });
    }
    
    if (adultBreak) {
        adultBreak.addEventListener('change', (e) => {
            adultReminder.setBreakDuration(parseInt(e.target.value));
        });
    }
    
    if (adultTestBtn) {
        adultTestBtn.addEventListener('click', () => {
            adultReminder.sendReminder();
        });
    }
    
    // Детская версия
    childReminder = new EyeRestReminder(true);
    
    const childToggle = document.getElementById('childReminderToggle');
    const childInterval = document.getElementById('childReminderInterval');
    const childBreak = document.getElementById('childBreakDuration');
    const childSettings = document.getElementById('childReminderSettings');
    const childTestBtn = document.getElementById('childTestReminderBtn');
    
    if (childToggle) {
        // Load saved state and sync
        const savedEnabled = localStorage.getItem('child_reminder_enabled');
        const isEnabled = savedEnabled === 'true';
        
        // Set the reminder state without triggering the change event
        childReminder.isEnabled = isEnabled;
        if (isEnabled) {
            childReminder.startTimer();
        } else {
            childReminder.stopTimer();
        }
        
        // Update UI
        childToggle.checked = isEnabled;
        childReminder.updateStatusDisplay(isEnabled);
        
        if (childSettings) {
            childSettings.style.display = isEnabled ? 'block' : 'none';
        }
        
        // Add change event listener
        childToggle.addEventListener('change', (e) => {
            const isChecked = e.target.checked;
            childReminder.setEnabled(isChecked);
            if (childSettings) {
                childSettings.style.display = isChecked ? 'block' : 'none';
            }
        });
    }
    
    if (childInterval) {
        const savedInterval = localStorage.getItem('child_reminder_interval');
        if (savedInterval) {
            childReminder.interval = parseInt(savedInterval);
            childInterval.value = childReminder.interval;
        }
        
        childInterval.addEventListener('change', (e) => {
            const newInterval = parseInt(e.target.value);
            childReminder.setInterval(newInterval);
            if (childReminder.isEnabled) {
                childReminder.updateStatusDisplay(true);
            }
        });
    }
    
    if (childBreak) {
        const savedBreak = localStorage.getItem('child_reminder_break');
        if (savedBreak) {
            childReminder.breakDuration = parseInt(savedBreak);
            childBreak.value = childReminder.breakDuration;
        }
        
        childBreak.addEventListener('change', (e) => {
            childReminder.setBreakDuration(parseInt(e.target.value));
        });
    }
    
    if (childTestBtn) {
        childTestBtn.addEventListener('click', () => {
            childReminder.sendReminder();
        });
    }
}

// Добавляем стили для уведомлений и модальных окон
if (!document.querySelector('#reminder-styles')) {
    const reminderStyles = document.createElement('style');
    reminderStyles.id = 'reminder-styles';
    reminderStyles.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        
        @keyframes progressBar {
            from { width: 100%; }
            to { width: 0%; }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.02); opacity: 0.9; }
        }
        
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        @keyframes bounceIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
        }
        
        .inline-notification, .child-inline-notification {
            pointer-events: auto;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 20px;
        }
        
        .notification-icon {
            font-size: 32px;
            color: #c9a86c;
        }
        
        .notification-text h4 {
            margin: 0 0 5px 0;
            font-size: 16px;
        }
        
        .notification-text p {
            margin: 0;
            font-size: 14px;
        }
        
        .notification-close {
            background: none;
            border: none;
            cursor: pointer;
            font-size: 18px;
            color: #999;
            padding: 5px;
        }
        
        .notification-progress {
            height: 3px;
            background: #eee;
            overflow: hidden;
        }
        
        .progress-bar {
            height: 100%;
            background: #c9a86c;
            width: 100%;
        }
        
        .break-instructions-modal .modal-content {
            background: white;
            border-radius: 20px;
            max-width: 500px;
            width: 90%;
            overflow: hidden;
            animation: bounceIn 0.3s ease;
        }
        
        .break-instructions-modal .modal-header {
            padding: 20px;
            background: #0a2e4b;
            color: white;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .break-instructions-modal .modal-header h3 {
            margin: 0;
        }
        
        .break-instructions-modal .modal-close {
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
        }
        
        .break-instructions-modal .modal-body {
            padding: 20px;
        }
        
        .exercise-item {
            display: flex;
            gap: 15px;
            margin-bottom: 15px;
            align-items: center;
        }
        
        .exercise-number {
            width: 30px;
            height: 30px;
            background: #c9a86c;
            color: #0a2e4b;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }
        
        .exercise-text {
            flex: 1;
            color: #333;
        }
        
        .break-instructions-modal .modal-footer {
            padding: 20px;
            text-align: center;
            border-top: 1px solid #eee;
        }
        
        .btn-close-modal {
            background: #c9a86c;
            color: #0a2e4b;
            border: none;
            padding: 10px 30px;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        
        .btn-close-modal:hover {
            background: #b89454;
            transform: translateY(-2px);
        }
    `;
    document.head.appendChild(reminderStyles);
}