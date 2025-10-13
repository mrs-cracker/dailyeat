// Кастомный курсор
document.addEventListener('DOMContentLoaded', function() {
    const cursor = document.querySelector('.cursor');
    
    // Создаем курсор если его нет
    if (!cursor) {
        const newCursor = document.createElement('div');
        newCursor.className = 'cursor';
        document.body.appendChild(newCursor);
    }
    
    const cursorElement = document.querySelector('.cursor');
    
    // Отслеживание движения мыши
    document.addEventListener('mousemove', (e) => {
        cursorElement.style.left = e.clientX + 'px';
        cursorElement.style.top = e.clientY + 'px';
    });
    
    // Эффекты при наведении на интерактивные элементы
    const interactiveElements = document.querySelectorAll('a, button, .btn, .nav-link, .contact-link, .skill-tag, .project-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorElement.classList.add('hover');
        });
        
        element.addEventListener('mouseleave', () => {
            cursorElement.classList.remove('hover');
        });
    });
    
    // Плавная прокрутка для навигационных ссылок
    const navLinks = document.querySelectorAll('.nav-link, .btn[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 70; // Учитываем высоту навбара
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Анимация появления элементов при прокрутке
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами для анимации
    const animatedElements = document.querySelectorAll('.project-card, .about-text, .contact-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Эффект печатания для заголовка
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const titleLines = heroTitle.querySelectorAll('.title-line');
        let currentLine = 0;
        
        function typeWriter(element, text, speed = 100) {
            let i = 0;
            element.textContent = '';
            
            function type() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                } else {
                    currentLine++;
                    if (currentLine < titleLines.length) {
                        setTimeout(() => {
                            typeWriter(titleLines[currentLine], titleLines[currentLine].textContent);
                        }, 500);
                    }
                }
            }
            
            type();
        }
        
        // Сохраняем оригинальный текст
        const originalTexts = Array.from(titleLines).map(line => line.textContent);
        
        // Запускаем эффект печатания
        setTimeout(() => {
            typeWriter(titleLines[0], originalTexts[0]);
        }, 1000);
    }
    
    // Параллакс эффект для hero секции
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Активная ссылка в навигации
    const sections = document.querySelectorAll('section[id]');
    const navLinksArray = Array.from(document.querySelectorAll('.nav-link'));
    
    function updateActiveNavLink() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinksArray.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Добавляем стили для активной ссылки
    const style = document.createElement('style');
    style.textContent = `
        .nav-link.active {
            color: #000;
            font-weight: 500;
        }
        .nav-link.active::after {
            width: 100%;
        }
    `;
    document.head.appendChild(style);
    
    // Эффект наведения для карточек проектов
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Анимация счетчиков для навыков (если нужно)
    const skillTags = document.querySelectorAll('.skill-tag');
    
    skillTags.forEach((tag, index) => {
        tag.addEventListener('mouseenter', () => {
            tag.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        tag.addEventListener('mouseleave', () => {
            tag.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Плавное появление элементов при загрузке
    const fadeElements = document.querySelectorAll('.hero-content, .section-title');
    
    fadeElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200 + 500);
    });
    
    // Предотвращение скролла при наведении на курсор (опционально)
    document.addEventListener('mousemove', (e) => {
        const isOverInteractive = e.target.closest('a, button, .btn, .nav-link, .contact-link, .skill-tag, .project-card');
        if (isOverInteractive) {
            document.body.style.cursor = 'none';
        }
    });
});

// Дополнительные утилиты
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Оптимизированный обработчик скролла
const optimizedScrollHandler = debounce(() => {
    // Логика, которая должна выполняться при скролле
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);