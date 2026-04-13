// script.js

// ========== ТЕМНАЯ/СВЕТЛАЯ ТЕМА ==========
const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '🌙';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = '☀️';
    }
});

// ========== БУРГЕР-МЕНЮ ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Закрываем меню при клике на ссылку
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ========== ЦИТАТА ДНЯ ==========
const quotes = [
    { text: "Чтение — это путешествие в неизведанные миры, где каждый поворот страницы открывает новые горизонты.", author: "Из архива клуба" },
    { text: "Книги — это корабли мысли, странствующие по волнам времени и бережно несущие свой драгоценный груз от поколения к поколению.", author: "Фрэнсис Бэкон" },
    { text: "Тот, кто читает книги, никогда не будет скучать в одиночестве.", author: "Умберто Эко" },
    { text: "Хорошая книга — это подарок, который можно открывать снова и снова.", author: "Стивен Кинг" },
    { text: "Литература — это язык, выражающий всё, что кто-то думает, чувствует или знает.", author: "Перси Биши Шелли" },
    { text: "Читая автора, который пишет хорошо, привыкаешь и сам хорошо говорить.", author: "Вольтер" }
];

function updateQuote() {
    const quoteElement = document.getElementById('daily-quote');
    const authorElement = document.getElementById('quote-author');
    
    if (quoteElement) {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        const quote = quotes[randomIndex];
        quoteElement.textContent = `«${quote.text}»`;
        if (authorElement) authorElement.textContent = `— ${quote.author}`;
    }
}

updateQuote();

// ========== ОБРАТНЫЙ ОТСЧЁТ ДО СОБЫТИЯ ==========
function updateCountdown() {
    const targetDate = new Date(2026, 3, 15, 19, 0, 0); // 15 апреля 2026, 19:00
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (daysEl && hoursEl && minutesEl && secondsEl) {
        const now = new Date();
        const diff = targetDate - now;
        
        if (diff > 0) {
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            
            daysEl.textContent = days;
            hoursEl.textContent = hours;
            minutesEl.textContent = minutes;
            secondsEl.textContent = seconds;
        } else {
            daysEl.textContent = '0';
            hoursEl.textContent = '0';
            minutesEl.textContent = '0';
            secondsEl.textContent = '0';
        }
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ========== ФИЛЬТРАЦИЯ ГАЛЕРЕИ ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Убираем активный класс у всех кнопок
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ========== МОДАЛЬНОЕ ОКНО ДЛЯ ГАЛЕРЕИ ==========
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.querySelector('.modal-close');

if (modal && modalImg) {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('.gallery-overlay h4')?.textContent || '';
            const date = item.querySelector('.gallery-overlay p')?.textContent || '';
            
            modal.style.display = 'block';
            modalImg.src = img.src;
            modalCaption.textContent = `${title} — ${date}`;
        });
    });
    
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// ========== ФОРМА ВСТУПЛЕНИЯ ==========
const joinForm = document.getElementById('joinForm');
if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const favoriteBook = document.getElementById('favorite-book')?.value;
        
        if (name && email && favoriteBook) {
            alert(`Спасибо, ${name}! Ваша заявка отправлена. Мы свяжемся с вами по email: ${email}`);
            joinForm.reset();
        } else {
            alert('Пожалуйста, заполните все обязательные поля');
        }
    });
}

// ========== АНИМАЦИЯ ПРИ ПРОКРУТКЕ ==========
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

document.querySelectorAll('.feature-card, .book-card, .review-card, .event-item, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========== ЛАЙКИ ДЛЯ РЕЦЕНЗИЙ ==========
document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const currentText = btn.textContent;
        const match = currentText.match(/❤️\s*(\d+)/);
        if (match) {
            let count = parseInt(match[1]);
            count++;
            btn.textContent = `❤️ ${count}`;
        } else {
            btn.textContent = '❤️ 1';
        }
    });
});

// ========== КОММЕНТАРИИ (демо) ==========
document.querySelectorAll('.comment-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Функция комментариев будет добавлена в следующей версии сайта');
    });
});

console.log('Сайт литературного клуба "Слово" загружен!');
// ========== ГОСТЕВОЙ РЕЖИМ ==========
let isGuest = localStorage.getItem('isGuest') === 'true';
let guestName = localStorage.getItem('guestName') || '';

function updateGuestUI() {
    const guestLoginBtn = document.getElementById('guestLoginBtn');
    const guestLogoutBtn = document.getElementById('guestLogoutBtn');
    const guestBadge = document.getElementById('guestBadge');
    
    if (isGuest) {
        if (guestLoginBtn) guestLoginBtn.style.display = 'none';
        if (guestLogoutBtn) guestLogoutBtn.style.display = 'inline-block';
        if (guestBadge) guestBadge.style.display = 'flex';
    } else {
        if (guestLoginBtn) guestLoginBtn.style.display = 'inline-block';
        if (guestLogoutBtn) guestLogoutBtn.style.display = 'none';
        if (guestBadge) guestBadge.style.display = 'none';
    }
}

// Вход как гость
const guestLoginBtn = document.getElementById('guestLoginBtn');
if (guestLoginBtn) {
    guestLoginBtn.addEventListener('click', () => {
        const name = prompt('Введите ваше имя или псевдоним (как вас будут видеть другие):', 'Книголюб');
        if (name && name.trim()) {
            isGuest = true;
            guestName = name.trim();
            localStorage.setItem('isGuest', 'true');
            localStorage.setItem('guestName', guestName);
            updateGuestUI();
            alert(`Добро пожаловать, ${guestName}! Теперь вы можете оценивать произведения и оставлять комментарии.`);
            location.reload(); // Обновляем страницу для применения
        }
    });
}

// Выход из гостевого режима
const guestLogoutBtn = document.getElementById('guestLogoutBtn');
if (guestLogoutBtn) {
    guestLogoutBtn.addEventListener('click', () => {
        isGuest = false;
        guestName = '';
        localStorage.removeItem('isGuest');
        localStorage.removeItem('guestName');
        updateGuestUI();
        alert('Вы вышли из гостевого режима.');
        location.reload();
    });
}

// Показываем имя гостя в бейдже
if (guestBadge) {
    guestBadge.innerHTML = `<span>👤 ${guestName || 'Гость'}</span>`;
}

updateGuestUI();

// ========== ПРОБА ПЕРА: ХРАНЕНИЕ ПРОИЗВЕДЕНИЙ ==========
// Загружаем произведения из localStorage
let works = JSON.parse(localStorage.getItem('works')) || [];

// Примеры произведений для демонстрации
const demoWorks = [
    {
        id: Date.now() + 1,
        title: "Осенний лист",
        genre: "Стихотворение",
        author: "Анна Литературная",
        content: "Кружит лист над мостовой,\nШепчет что-то мне с тобой.\nОсень, ты моя печаль,\nУлетаешь в синюю даль.\n\nА я останусь здесь, писать\nСтихи, чтоб душу согревать.",
        comment: "Написано под впечатлением от прогулки по осеннему парку.",
        likes: 12,
        comments: 3,
        date: new Date(2026, 2, 20).toISOString()
    },
    {
        id: Date.now() + 2,
        title: "Чай с печеньем",
        genre: "Миниатюра",
        author: "Михаил Домашний",
        content: "Садишься в кресло, укутываешься в плед. Чайник только что вскипел, пар поднимается к потолку. Печенье хрустит, книга лежит на коленях. За окном темнеет. И в этот момент понимаешь: счастье — оно вот здесь, в мелочах.",
        comment: "Зарисовка из жизни книжного червя :)",
        likes: 28,
        comments: 5,
        date: new Date(2026, 2, 15).toISOString()
    },
    {
        id: Date.now() + 3,
        title: "Одиночество в сети",
        genre: "Рассказ",
        author: "Елена Виртуальная",
        content: "Она листала ленту, ставила лайки, писала комментарии. Сотни друзей, тысячи подписчиков. Но когда выключала телефон, оставалась одна в пустой комнате. Однажды она решила прочитать книгу. Настоящую, бумажную. И мир заиграл новыми красками.",
        comment: "Мой первый рассказ, не судите строго!",
        likes: 45,
        comments: 14,
        date: new Date(2026, 2, 10).toISOString()
    }
];

// Если нет произведений, загружаем демо
if (works.length === 0) {
    works = demoWorks;
    localStorage.setItem('works', JSON.stringify(works));
}

// Сохранение произведений
function saveWorks() {
    localStorage.setItem('works', JSON.stringify(works));
}

// Отображение произведений
function displayWorks(filter = 'all') {
    const worksList = document.getElementById('worksList');
    if (!worksList) return;
    
    let filteredWorks = works;
    if (filter !== 'all') {
        filteredWorks = works.filter(work => work.genre === filter);
    }
    
    // Сортируем по дате (новые сверху)
    filteredWorks.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (filteredWorks.length === 0) {
        worksList.innerHTML = '<div class="empty-state">📭 Пока нет произведений в этом жанре. Будьте первым!</div>';
        return;
    }
    
    worksList.innerHTML = filteredWorks.map(work => `
        <div class="work-item" data-id="${work.id}" data-genre="${work.genre}">
            <div class="work-header">
                <h3 class="work-title">${escapeHtml(work.title)}</h3>
                <span class="work-genre">${escapeHtml(work.genre)}</span>
            </div>
            <div class="work-meta">
                <span>✍️ ${escapeHtml(work.author)}</span>
                <span>📅 ${formatDate(work.date)}</span>
            </div>
            <div class="work-content">
                ${escapeHtml(work.content).replace(/\n/g, '<br>')}
            </div>
            ${work.comment ? `<div class="work-comment">💭 «${escapeHtml(work.comment)}»</div>` : ''}
            <div class="work-footer">
                <button class="work-like-btn" data-id="${work.id}">
                    ❤️ <span class="like-count">${work.likes || 0}</span>
                </button>
                <button class="work-comment-btn" data-id="${work.id}">
                    💬 <span class="comment-count">${work.comments || 0}</span>
                </button>
            </div>
        </div>
    `).join('');
    
    // Добавляем обработчики для кнопок лайков
    document.querySelectorAll('.work-like-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!isGuest) {
                alert('Войдите как гость, чтобы ставить оценки произведениям!');
                return;
            }
            const workId = parseInt(btn.dataset.id);
            const work = works.find(w => w.id === workId);
            if (work) {
                work.likes = (work.likes || 0) + 1;
                saveWorks();
                displayWorks(currentGenreFilter);
            }
        });
    });
    
    // Добавляем обработчики для кнопок комментариев
    document.querySelectorAll('.work-comment-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!isGuest) {
                alert('Войдите как гость, чтобы оставлять комментарии!');
                return;
            }
            const comment = prompt('Напишите свой комментарий к этому произведению:');
            if (comment && comment.trim()) {
                alert('Спасибо за комментарий! (В полной версии сайта он будет сохранён)');
                const workId = parseInt(btn.dataset.id);
                const work = works.find(w => w.id === workId);
                if (work) {
                    work.comments = (work.comments || 0) + 1;
                    saveWorks();
                    displayWorks(currentGenreFilter);
                }
            }
        });
    });
}

// Фильтрация по жанру
let currentGenreFilter = 'all';

const filterGenreBtns = document.querySelectorAll('.filter-genre-btn');
if (filterGenreBtns.length > 0) {
    filterGenreBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterGenreBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentGenreFilter = btn.dataset.filter;
            displayWorks(currentGenreFilter);
        });
    });
}

// Вспомогательные функции
function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, '0')}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getFullYear()}`;
}

// Отправка нового произведения
const workForm = document.getElementById('workForm');
if (workForm) {
    workForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('workTitle')?.value.trim();
        const genre = document.getElementById('workGenre')?.value;
        const author = document.getElementById('workAuthor')?.value.trim();
        const content = document.getElementById('workContent')?.value.trim();
        const comment = document.getElementById('workComment')?.value.trim();
        
        if (!title || !genre || !author || !content) {
            alert('Пожалуйста, заполните все обязательные поля!');
            return;
        }
        
        const newWork = {
            id: Date.now(),
            title: title,
            genre: genre,
            author: author,
            content: content,
            comment: comment || '',
            likes: 0,
            comments: 0,
            date: new Date().toISOString()
        };
        
        works.unshift(newWork);
        saveWorks();
        displayWorks(currentGenreFilter);
        
        workForm.reset();
        alert(`Спасибо, ${author}! Ваше произведение «${title}» опубликовано!`);
        
        // Прокручиваем к ленте
        document.querySelector('.works-feed')?.scrollIntoView({ behavior: 'smooth' });
    });
}

// Загружаем произведения при загрузке страницы
if (document.getElementById('worksList')) {
    displayWorks('all');
}