/**
 * Главный JavaScript файл для сайта Clarus Clinic
 * Содержит всю интерактивность и логику
 */

// Ждем полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== Инициализация всех модулей ==========
    initBurgerMenu();
    initFaqAccordion();
    initPreloader();
    initFormHandler();
    initHeaderScroll();
    initSmoothScroll();
    initPhoneMask(); // Добавляем новую функцию для маски телефона
    
});

/**
 * Модуль маски для белорусского номера телефона
 */
function initPhoneMask() {
    const phoneInput = document.getElementById('phoneInput');
    
    if (!phoneInput) return;
    
    phoneInput.addEventListener('input', function(e) {
        let value = this.value.replace(/\D/g, ''); // Удаляем все нецифровые символы
        
        // Ограничиваем длину номера (11 цифр: 375 + 9 цифр)
        if (value.length > 11) {
            value = value.slice(0, 11);
        }
        
        let formattedValue = '';
        
        if (value.length > 0) {
            // Начинаем с +375
            if (value.length <= 3) {
                formattedValue = '+375';
            } else {
                formattedValue = '+375';
                const remaining = value.slice(3);
                
                // Форматируем код оператора/города (2 цифры)
                if (remaining.length > 0) {
                    formattedValue += ' (' + remaining.slice(0, 2);
                    
                    // Форматируем первую группу (3 цифры)
                    if (remaining.length > 2) {
                        formattedValue += ') ' + remaining.slice(2, 5);
                        
                        // Форматируем вторую группу (2 цифры)
                        if (remaining.length > 5) {
                            formattedValue += '-' + remaining.slice(5, 7);
                            
                            // Форматируем третью группу (2 цифры)
                            if (remaining.length > 7) {
                                formattedValue += '-' + remaining.slice(7, 9);
                            }
                        }
                    } else {
                        formattedValue += ')';
                    }
                }
            }
        }
        
        this.value = formattedValue;
    });
    
    // Обработка вставки из буфера обмена
    phoneInput.addEventListener('paste', function(e) {
        e.preventDefault();
        const pastedText = (e.clipboardData || window.clipboardData).getData('text');
        const numbers = pastedText.replace(/\D/g, '');
        
        if (numbers.length > 0) {
            let cleanNumber = numbers;
            // Удаляем код страны если он есть
            if (cleanNumber.startsWith('375')) {
                cleanNumber = cleanNumber;
            } else if (cleanNumber.startsWith('375')) {
                cleanNumber = cleanNumber;
            } else if (cleanNumber.startsWith('80')) {
                cleanNumber = '375' + cleanNumber.slice(2);
            } else if (cleanNumber.startsWith('8')) {
                cleanNumber = '375' + cleanNumber.slice(1);
            } else if (cleanNumber.length === 9) {
                cleanNumber = '375' + cleanNumber;
            }
            
            // Ограничиваем длину
            if (cleanNumber.length > 11) {
                cleanNumber = cleanNumber.slice(0, 11);
            }
            
            // Форматируем номер
            let formattedValue = '+375';
            const remaining = cleanNumber.slice(3);
            
            if (remaining.length > 0) {
                formattedValue += ' (' + remaining.slice(0, 2);
                
                if (remaining.length > 2) {
                    formattedValue += ') ' + remaining.slice(2, 5);
                    
                    if (remaining.length > 5) {
                        formattedValue += '-' + remaining.slice(5, 7);
                        
                        if (remaining.length > 7) {
                            formattedValue += '-' + remaining.slice(7, 9);
                        }
                    }
                } else {
                    formattedValue += ')';
                }
            }
            
            phoneInput.value = formattedValue;
        }
    });
}

/**
 * Модуль бургер-меню
 */
function initBurgerMenu() {
    const burger = document.getElementById('burgerMenu');
    const nav = document.getElementById('nav');
    
    if (!burger || !nav) return;
    
    burger.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });
    
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            nav.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
    
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !burger.contains(e.target) && nav.classList.contains('active')) {
            burger.classList.remove('active');
            nav.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    });
}

/**
 * Модуль FAQ аккордеон
 */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (!faqItems.length) return;
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherAnswer) otherAnswer.style.maxHeight = null;
                }
            });
            
            item.classList.toggle('active');
            const answer = item.querySelector('.faq-answer');
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = null;
            }
        });
    });
}

/**
 * Модуль прелоадера
 */
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    if (!preloader) return;
    
    const hasVisited = sessionStorage.getItem('hasVisited');
    
    if (!hasVisited) {
        sessionStorage.setItem('hasVisited', 'true');
        
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    } else {
        preloader.style.display = 'none';
    }
}

/**
/**
 * Модуль обработки формы обратной связи
 */
function initFormHandler() {
    const form = document.getElementById('callbackForm');
    
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value.trim();
        const phone = document.getElementById('phoneInput').value.trim();
        const service = this.querySelector('select').value;
        const agreement = this.querySelector('input[type="checkbox"]').checked;
        
        if (!name || !phone || !service || !agreement) {
            showNotification('Пожалуйста, заполните все обязательные поля', 'error');
            return;
        }
        
        if (!validatePhone(phone)) {
            showNotification('Пожалуйста, введите корректный номер телефона в формате +375 (XX) XXX-XX-XX или +375 (XX) XXX-XX-XXX', 'error');
            return;
        }
        
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.disabled = true;
        submitButton.textContent = 'Отправка...';
        
        try {
            await fakeApiRequest();
            showNotification('Спасибо! Мы свяжемся с вами в ближайшее время.', 'success');
            this.reset();
            // Очищаем поле телефона после отправки
            const phoneInput = document.getElementById('phoneInput');
            if (phoneInput) phoneInput.value = '';
        } catch (error) {
            showNotification('Произошла ошибка. Пожалуйста, попробуйте позже.', 'error');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}

/**
 * Валидация белорусского номера телефона
 * Поддерживает форматы:
 * +375 (XX) XXX-XX-XX (стандартный формат - 6 цифр после кода)
 * +375 (XX) XXX-XX-XXX (расширенный формат - 7 цифр после кода)
 * +375 (XX) XXX-XXX-XX (альтернативный формат - 7 цифр после кода)
 * +375 (XX) XXX-XXX-XXX (максимальный формат - 8 цифр после кода)
 */
function validatePhone(phone) {
    // Проверяем базовый формат
    const phoneRegex = /^\+375 \(\d{2}\) [\d-]+$/;
    
    if (!phoneRegex.test(phone)) {
        return false;
    }
    
    // Удаляем все нецифровые символы для подсчета
    const digitsOnly = phone.replace(/\D/g, '');
    
    // Проверяем, что номер начинается с 375
    if (!digitsOnly.startsWith('375')) {
        return false;
    }
    
    // Получаем количество цифр после кода страны
    const numberWithoutCode = digitsOnly.slice(3);
    
    // Проверяем, что после кода страны и кода оператора осталось от 6 до 9 цифр
    // Минимум: 2 (код оператора) + 6 цифр = 8
    // Максимум: 2 (код оператора) + 9 цифр = 11
    return numberWithoutCode.length >= 8 && numberWithoutCode.length <= 11;
}

/**
 * Модуль маски для белорусского номера телефона
 * Поддерживает форматы:
 * +375 (XX) XXX-XX-XX (стандартный - 6 цифр после кода)
 * +375 (XX) XXX-XX-XXX (расширенный - 7 цифр после кода)
 * +375 (XX) XXX-XXX-XX (альтернативный формат)
 */
function initPhoneMask() {
    const phoneInput = document.getElementById('phoneInput');
    
    if (!phoneInput) return;
    
    phoneInput.addEventListener('input', function(e) {
        let value = this.value.replace(/\D/g, ''); // Удаляем все нецифровые символы
        
        // Увеличиваем максимальную длину до 14 цифр (375 + 2 код + 9 цифр номера)
        // Это позволит ввести номер с 9 цифрами после кода
        if (value.length > 14) {
            value = value.slice(0, 14);
        }
        
        let formattedValue = '';
        
        if (value.length > 0) {
            // Начинаем с +375
            if (value.length <= 3) {
                formattedValue = '+375';
            } else {
                formattedValue = '+375';
                const remaining = value.slice(3);
                
                // Код оператора всегда 2 цифры
                if (remaining.length > 0) {
                    const operatorCode = remaining.slice(0, 2);
                    formattedValue += ' (' + operatorCode + ')';
                    
                    // Основная часть номера (остальные цифры)
                    const numberPart = remaining.slice(2);
                    
                    if (numberPart.length > 0) {
                        // Первые 3 цифры
                        formattedValue += ' ' + numberPart.slice(0, 3);
                        
                        if (numberPart.length > 3) {
                            // Следующие 2 цифры
                            formattedValue += '-' + numberPart.slice(3, 5);
                            
                            if (numberPart.length > 5) {
                                // Оставшиеся цифры (может быть 2, 3 или 4 цифры)
                                const lastDigits = numberPart.slice(5);
                                formattedValue += '-' + lastDigits;
                            }
                        }
                    }
                }
            }
        }
        
        this.value = formattedValue;
    });
    
    // Обработка вставки из буфера обмена
    phoneInput.addEventListener('paste', function(e) {
        e.preventDefault();
        const pastedText = (e.clipboardData || window.clipboardData).getData('text');
        const numbers = pastedText.replace(/\D/g, '');
        
        if (numbers.length > 0) {
            let cleanNumber = numbers;
            
            // Обрабатываем различные форматы вставки
            if (cleanNumber.startsWith('375')) {
                cleanNumber = cleanNumber;
            } else if (cleanNumber.startsWith('80')) {
                cleanNumber = '375' + cleanNumber.slice(2);
            } else if (cleanNumber.startsWith('8')) {
                cleanNumber = '375' + cleanNumber.slice(1);
            } else if (cleanNumber.length === 9) {
                cleanNumber = '375' + cleanNumber;
            } else if (cleanNumber.length === 10) {
                cleanNumber = '375' + cleanNumber;
            } else if (cleanNumber.length === 11) {
                cleanNumber = '375' + cleanNumber;
            }
            
            // Увеличиваем максимальную длину до 14 цифр
            if (cleanNumber.length > 14) {
                cleanNumber = cleanNumber.slice(0, 14);
            }
            
            // Форматируем номер
            let formattedValue = '+375';
            const remaining = cleanNumber.slice(3);
            
            if (remaining.length > 0) {
                // Код оператора 2 цифры
                const operatorCode = remaining.slice(0, 2);
                formattedValue += ' (' + operatorCode + ')';
                
                const numberPart = remaining.slice(2);
                
                if (numberPart.length > 0) {
                    formattedValue += ' ' + numberPart.slice(0, 3);
                    
                    if (numberPart.length > 3) {
                        formattedValue += '-' + numberPart.slice(3, 5);
                        
                        if (numberPart.length > 5) {
                            formattedValue += '-' + numberPart.slice(5);
                        }
                    }
                }
            }
            
            phoneInput.value = formattedValue;
        }
    });
    
    // Обработка потери фокуса для валидации
    phoneInput.addEventListener('blur', function() {
        let value = this.value;
        if (value && !validatePhone(value)) {
            showNotification('Пожалуйста, введите номер в формате +375 (XX) XXX-XX-XX или +375 (XX) XXX-XX-XXX', 'info');
        }
    });
}

/**
 * Имитация API запроса
 */
function fakeApiRequest() {
    return new Promise((resolve) => {
        setTimeout(resolve, 1000);
    });
}

/**
 * Показ уведомлений
 */
function showNotification(message, type = 'info') {
    let notificationContainer = document.querySelector('.notification-container');
    
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.className = 'notification-container';
        document.body.appendChild(notificationContainer);
        
        // Добавляем стили для уведомлений, если их нет
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification-container {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    z-index: 9999;
                }
                .notification {
                    background: white;
                    color: #333;
                    padding: 15px 25px;
                    margin-bottom: 10px;
                    border-radius: 5px;
                    box-shadow: 0 5px 20px rgba(0,0,0,0.15);
                    transform: translateX(400px);
                    animation: slideIn 0.3s forwards;
                    font-family: 'Montserrat', sans-serif;
                    font-size: 14px;
                    max-width: 350px;
                }
                .notification.success {
                    background: #4CAF50;
                    color: white;
                }
                .notification.error {
                    background: #f44336;
                    color: white;
                }
                .notification.info {
                    background: #0a2e4b;
                    color: white;
                }
                @keyframes slideIn {
                    to {
                        transform: translateX(0);
                    }
                }
                @keyframes slideOut {
                    to {
                        transform: translateX(400px);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notificationContainer.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s forwards';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}
/**
 * Модуль изменения шапки при скролле
 */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    
    if (!header) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
}

/**
 * Модуль плавной прокрутки к якорям
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            
            if (target) {
                const headerOffset = 90;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Экспорт функций для возможного использования в других модулях
window.clarusClinic = {
    showNotification,
    validatePhone,
    initBurgerMenu,
    initFaqAccordion,
    initPhoneMask
};