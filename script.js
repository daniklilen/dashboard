document.addEventListener('DOMContentLoaded', function() {
    
    // ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ =====
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;
    
    if (localStorage.getItem('darkTheme') === 'enabled') {
        body.classList.add('dark-theme');
        themeToggle.textContent = '☀️ Светлая тема';
    }
    
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-theme');
        
        if (body.classList.contains('dark-theme')) {
            themeToggle.textContent = '☀️ Светлая тема';
            localStorage.setItem('darkTheme', 'enabled');
        } else {
            themeToggle.textContent = '🌙 Тёмная тема';
            localStorage.setItem('darkTheme', 'disabled');
        }
    });
    
    // ===== АНИМАЦИЯ СЧЁТЧИКОВ =====
    function animateCounter(element, target, isRating = false) {
        let current = 0;
        const increment = target / 30;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
                if (isRating) {
                    element.textContent = current.toFixed(1) + '★';
                }
            }
            if (!isRating) {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, 40);
    }
    
    // Запускаем счётчики
    setTimeout(() => {
        const statCards = document.querySelectorAll('.stat-card');
        const targets = [1234, 5678, 15, 4.8];
        const prefixes = ['Посетители: ', 'Продажи: $', 'Задачи: ', 'Рейтинг: '];
        
        statCards.forEach((card, index) => {
            const originalText = card.textContent;
            const prefix = prefixes[index];
            
            if (index === 3) {
                // Для рейтинга
                card.textContent = prefix;
                const counterSpan = document.createElement('span');
                counterSpan.className = 'counter';
                card.appendChild(counterSpan);
                animateCounter(counterSpan, targets[index], true);
            } else {
                // Для остальных
                card.textContent = prefix;
                const counterSpan = document.createElement('span');
                counterSpan.className = 'counter';
                card.appendChild(counterSpan);
                animateCounter(counterSpan, targets[index]);
            }
        });
    }, 500);
    
});