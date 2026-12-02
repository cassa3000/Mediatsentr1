/* СКРИПТ 1. Живые дата и время */
function updateClock() {
  const now = new Date();
  const date = now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const time = now.toLocaleTimeString('ru-RU');
  document.querySelectorAll('.js-clock').forEach(el => el.textContent = `${time} · ${date}`);
}
updateClock();
setInterval(updateClock, 1000);

/* СКРИПТ 2. Счётчик посетителей (демо, localStorage) */
function updateVisitors() {
  const KEY = 'apt_media_visits';
  const base = 1247;
  let visits = Number(localStorage.getItem(KEY) || 0) + 1;
  localStorage.setItem(KEY, visits);
  document.querySelectorAll('.js-visitors')
    .forEach(el => el.textContent = (base + visits).toLocaleString('ru-RU'));
}
updateVisitors();

/* СКРИПТ 3. Мобильное меню */
const burger = document.querySelector('.burger');
const navList = document.querySelector('nav ul');
if (burger && navList) {
  burger.addEventListener('click', () => navList.classList.toggle('open'));
}

/* СКРИПТ 4. Раскрытие статей */
document.querySelectorAll('.article-header').forEach(header => {
  header.addEventListener('click', () => {
    const article = header.parentElement;
    const isOpen = article.classList.contains('open');
    
    // Закрыть все статьи
    document.querySelectorAll('.article-item').forEach(item => {
      item.classList.remove('open');
    });
    
    // Открыть текущую (если была закрыта)
    if (!isOpen) {
      article.classList.add('open');
    }
  });
});

/* СКРИПТ 5. Раскрытие карточек команды */
function toggleTeam(header) {
  const item = header.closest('.team-item');
  const isOpen = item.classList.contains('open');
  
  // Закрыть все карточки
  document.querySelectorAll('.team-item').forEach(card => {
    card.classList.remove('open');
  });
  
  // Открыть текущую (если была закрыта)
  if (!isOpen) {
    item.classList.add('open');
  }
}

/* СКРИПТ 6. Лайтбокс для галереи */
function openLightbox(imgSrc, imgAlt) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  
  lightboxImg.src = imgSrc;
  lightboxImg.alt = imgAlt;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden'; // Блокируем прокрутку страницы
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = ''; // Возвращаем прокрутку
}

// Закрытие по клику на фон (с проверкой существования элемента)
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  lightbox.addEventListener('click', function(e) {
    if (e.target === this) {
      closeLightbox();
    }
  });
}

// Закрытие по клавише Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeLightbox();
  }
});

// Добавляем обработчик клика на все фото в галерее
document.querySelectorAll('.gallery figure img').forEach(img => {
  img.style.cursor = 'pointer';
  img.addEventListener('click', function() {
    openLightbox(this.src, this.alt);
  });
});