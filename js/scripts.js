// ===== DATA (loaded from JSON files) =====
let GALLERY = [];
let CENTERS = [];
let NEWS = [];
let COACHES = [];
let TOURNAMENTS = [];
let PARTNERS = [];
const SHOP_DATA = {
    new: [
        { id: 1, brand: 'Head', name: 'Beatt Pro', price: '12 900 ₽', image: 'img/rackets/head-beatt.svg', badge: 'Хит' },
        { id: 2, brand: 'Wilson', name: 'Bela Pro', price: '15 500 ₽', image: 'img/rackets/wilson-bela.svg', badge: 'Новинка' },
        { id: 3, brand: 'Adidas', name: 'Adipower BT', price: '11 200 ₽', image: 'img/rackets/adidas-adipower.svg', badge: '' },
        { id: 4, brand: 'Nox', name: 'ML10 Pro', price: '18 900 ₽', image: 'img/rackets/nox-ml10.svg', badge: 'Топ' },
        { id: 5, brand: 'Bullpadel', name: 'Vertex 2026', price: '14 500 ₽', image: 'img/rackets/bullpadel-vertex.svg', badge: '' },
        { id: 6, brand: 'Siux', name: 'Electra ST', price: '9 900 ₽', image: 'img/rackets/siux-electra.svg', badge: 'Акция' },
    ],
    used: [
        { id: 101, brand: 'Head', name: 'Beatt Pro (б/у)', price: '6 900 ₽', image: 'img/rackets/head-beatt.svg', badge: 'Хорошее состояние' },
        { id: 102, brand: 'Wilson', name: 'Bela Pro (б/у)', price: '8 500 ₽', image: 'img/rackets/wilson-bela.svg', badge: 'Отличное состояние' },
        { id: 103, brand: 'Adidas', name: 'Adipower BT (б/у)', price: '5 200 ₽', image: 'img/rackets/adidas-adipower.svg', badge: '' },
    ]
};

const CENTERS_DATA = [
    { id: 1, name: 'Рузик-Арена', address: 'г. Самара, ул. Спортивная, 30', courts: '2 корта', hours: '8:00–22:00', phone: '+7 (846) 111-11-11', image: 'img/centers/center-1.svg', desc: 'Крытый центр с профессиональными песчаными кортами. Работает круглый год — тренировки и турниры в любую погоду. Есть раздевалки, душевые, кафе и зона отдыха.', features: ['Крытые корты', 'Душевые', 'Кафе', 'Парковка'] },
    { id: 2, name: 'Волга-Арена', address: 'г. Самара, наб. Волги, 15', courts: '2 корта', hours: '9:00–21:00', phone: '+7 (846) 222-22-22', image: 'img/centers/center-2.svg', desc: 'Открытые корты прямо на берегу Волги. Идеальное место для летних турниров и любительских игр с видом на реку. Работает прокат инвентаря.', features: ['Вид на Волгу', 'Прокат', 'Раздевалки', 'Кафе'] },
    { id: 3, name: '7 кортов', address: 'г. Самара, ул. Теннисная, 7', courts: '7 кортов', hours: '8:00–23:00', phone: '+7 (846) 333-33-33', image: 'img/centers/center-3.svg', desc: 'Крупнейший центр пляжного тенниса в регионе. 7 профессиональных кортов, трибуны для зрителей, тренерский штаб. Регулярно проводятся турниры всероссийского уровня.', features: ['7 кортов', 'Трибуны', 'Тренеры', 'Кафе', 'Парковка'] },
    { id: 4, name: 'Белый пляжный', address: 'г. Самара, пляж "Белый", 1', courts: '2 корта', hours: '9:00–22:00', phone: '+7 (846) 444-44-44', image: 'img/centers/center-4.svg', desc: 'Уютный центр на Белом пляже. Мягкий песок, шезлонги, зона отдыха. Отлично подходит для любительских игр и семейного отдыха. Работает школа для детей.', features: ['Пляж', 'Детская школа', 'Шезлонги', 'Кафе'] },
    { id: 5, name: 'Велопарк (Рождественно)', address: 'с. Рождественно, ул. Парковая, 1', courts: '2 корта', hours: '9:00–21:00', phone: '+7 (846) 555-55-55', image: 'img/centers/center-5.svg', desc: 'Центр пляжного тенниса на территории Велопарка в Рождественно. Красивый вид на Волгу, сосновый лес. Идеально для совмещения спорта и активного отдыха на природе.', features: ['Вид на Волгу', 'Парковка', 'Лес', 'Прокат'] },
    { id: 6, name: 'Пляжный центр (Тольятти)', address: 'г. Тольятти, ул. Волжская, 50', courts: '2 корта', hours: '9:00–22:00', phone: '+7 (848) 666-66-66', image: 'img/centers/center-6.svg', desc: 'Современный центр пляжного тенниса в Тольятти. Профессиональные корты, раздевалки, душевые. Проводятся турниры и мастер-классы.', features: ['Проф. корты', 'Душевые', 'Парковка', 'Кафе'] },
    { id: 7, name: 'Тольятти пляжка', address: 'г. Тольятти, пляжная зона Портпоселок', courts: '2 корта', hours: '9:00–21:00', phone: '+7 (848) 777-77-77', image: 'img/centers/center-7.svg', desc: 'Открытые корты в пляжной зоне Тольятти. Игры с видом на Волгу, песчаные корты высокого качества. Работает прокат инвентаря.', features: ['Вид на Волгу', 'Прокат', 'Парковка', 'Пляж'] },
];

const COACHES_DATA = [
    { id: 1, name: 'Александр Петров', title: 'Тренер высшей категории', image: 'img/coaches/coach-1.svg', photo: '#0077b6', specs: ['Взрослые', 'Индивидуальные', 'Турнирная подготовка'], desc: 'Опытный тренер с 10-летним стажем. Готовит игроков к турнирам любого уровня.' },
    { id: 2, name: 'Мария Иванова', title: 'Мастер спорта по пляжному теннису', image: 'img/coaches/coach-2.svg', photo: '#ec4899', specs: ['Взрослые', 'Дети', 'Групповые'], desc: 'Мастер спорта, призёр всероссийских турниров. Находит подход к каждому ученику.' },
    { id: 3, name: 'Дмитрий Соколов', title: 'Чемпион города 2024', image: 'img/coaches/coach-3.svg', photo: '#f59e0b', specs: ['Индивидуальные', 'Групповые', 'Соревнования'], desc: 'Действующий чемпион Самары. Специализируется на тактической подготовке.' },
    { id: 4, name: 'Анна Кузнецова', title: 'Детский тренер', image: 'img/coaches/coach-4.svg', photo: '#8b5cf6', specs: ['Дети 6+', 'Подростки', 'Начальный уровень'], desc: 'Сертифицированный детский тренер. Занятия в игровой форме, прививает любовь к спорту.' },
    { id: 5, name: 'Сергей Волков', title: 'Тренер по ОФП для тенниса', image: 'img/coaches/coach-5.svg', photo: '#10b981', specs: ['ОФП', 'Функциональный тренинг', 'Восстановление'], desc: 'Специалист по физической подготовке. Помогает улучшить выносливость и силу удара.' },
    { id: 6, name: 'Екатерина Морозова', title: 'Инструктор любительской лиги', image: 'img/coaches/coach-6.svg', photo: '#f43f5e', specs: ['Любители', 'Групповые', 'Вечерние'], desc: 'Ведёт группы выходного дня и вечерние тренировки для любителей.' },
];

const TOURNAMENTS_DATA = [
    { id: 1, name: 'Summer Open 2026', status: 'upcoming', date: '15–17 июня 2026', desc: 'Открытый турнир по пляжному теннису. Мужские, женские и смешанные пары. Призовой фонд 200 000 ₽.', players: '64 пары', level: 'Любой уровень' },
    { id: 2, name: 'Beach Tennis Cup', status: 'active', date: '25–27 мая 2026', desc: 'Ежегодный кубок центра. Участвуют сильнейшие пары города. Регистрация открыта.', players: '32 пары', level: 'Продвинутый' },
    { id: 3, name: 'Любительская лига', status: 'upcoming', date: 'Каждое воскресенье', desc: 'Регулярные любительские турниры для игроков начального и среднего уровня.', players: 'До 16 пар', level: 'Любительский' },
    { id: 4, name: 'Детский турнир "Песочница"', status: 'upcoming', date: '8 июня 2026', desc: 'Турнир для детей 6–14 лет. Разделение на возрастные группы. Все участники получат подарки.', players: 'До 24 участников', level: 'Детский' },
];

// ===== Load JSON data =====
async function loadData() {
    if (loadFromLocalStorage()) {
        renderAll();
        return;
    }
    const [newsData, galleryData, partnersData] = await Promise.all([
        fetch('data/news.json').then(r => r.json()).catch(() => []),
        fetch('data/gallery.json').then(r => r.json()).catch(() => []),
        fetch('data/partners.json').then(r => r.json()).catch(() => []),
    ]);
    NEWS = newsData;
    GALLERY = galleryData;
    PARTNERS = partnersData;
    CENTERS = CENTERS_DATA;
    COACHES = COACHES_DATA;
    TOURNAMENTS = TOURNAMENTS_DATA;
    renderAll();
}

function saveAllToLocalStorage() {
    localStorage.setItem('pt_site_news', JSON.stringify(NEWS));
    localStorage.setItem('pt_site_gallery', JSON.stringify(GALLERY));
    localStorage.setItem('pt_site_centers', JSON.stringify(CENTERS));
    localStorage.setItem('pt_site_coaches', JSON.stringify(COACHES));
    localStorage.setItem('pt_site_partners', JSON.stringify(PARTNERS));
    localStorage.setItem('pt_site_shop', JSON.stringify(SHOP_DATA));
}

function loadFromLocalStorage() {
    const news = localStorage.getItem('pt_site_news');
    if (!news) return false;
    try {
        NEWS = JSON.parse(localStorage.getItem('pt_site_news')) || NEWS;
        GALLERY = JSON.parse(localStorage.getItem('pt_site_gallery')) || GALLERY;
        CENTERS = JSON.parse(localStorage.getItem('pt_site_centers')) || CENTERS;
        COACHES = JSON.parse(localStorage.getItem('pt_site_coaches')) || COACHES;
        PARTNERS = JSON.parse(localStorage.getItem('pt_site_partners')) || PARTNERS;
        const shop = JSON.parse(localStorage.getItem('pt_site_shop'));
        if (shop) { SHOP_DATA.new = shop.new; SHOP_DATA.used = shop.used; }
        return true;
    } catch { return false; }
}

// ===== DOM refs =====
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ===== Toast =====
function showToast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3500);
}

// ===== Modal =====
function openModal(html) {
    const m = $('#modal');
    $('#modalBody').innerHTML = html;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    $('#modal').classList.remove('open');
    document.body.style.overflow = '';
}

$('#modalClose').addEventListener('click', closeModal);
$('#modal').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeModal(); });

// ===== Counter animation =====
function animateCounters() {
    $$('.hero__stat-num').forEach(el => {
        const target = +el.dataset.count;
        const duration = 2000;
        const start = performance.now();
        const update = (now) => {
            const t = Math.min((now - start) / duration, 1);
            el.textContent = Math.floor(t * target);
            if (t < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
    });
}

// ===== Gallery =====
function renderGallery() {
    const container = $('#galleryContainer');
    if (!container) return;
    container.innerHTML = GALLERY.map(g => `
        <div class="gallery__item" onclick="openGallery(${g.id})">
            <div class="gallery__icon">${g.image.startsWith('img/') || g.image.startsWith('data:') || g.image.startsWith('http') ? `<img src="${g.image}" alt="${g.title}" style="width:80px;height:80px;object-fit:cover;border-radius:8px">` : `<span style="font-size:56px">${g.image}</span>`}</div>
            <div class="gallery__info">
                <div class="gallery__title">${g.title}</div>
                <div class="gallery__desc">${g.desc}</div>
            </div>
        </div>
    `).join('');
}

function openGallery(id) {
    const item = GALLERY.find(x => x.id === id);
    if (!item) return;
    openModal(`
        ${item.image.startsWith('img/') || item.image.startsWith('data:') || item.image.startsWith('http') ? `<img src="${item.image}" alt="${item.title}" style="width:100%;max-height:400px;object-fit:cover;border-radius:12px;margin-bottom:16px">` : `<div style="font-size:80px;text-align:center;margin-bottom:16px">${item.image}</div>`}
        <h3 style="text-align:center">${item.title}</h3>
        <p style="text-align:center;color:var(--text-light);margin:8px 0 16px">${item.desc}</p>
        <button class="btn btn--primary" onclick="closeModal()" style="width:100%">Закрыть</button>
    `);
}

// ===== Centers =====
function renderCenters() {
    const container = $('#centersContainer');
    if (!container) return;
    container.innerHTML = CENTERS.map(c => `
        <div class="center__card">
            <div class="center__header" style="background:linear-gradient(135deg,var(--ocean),var(--ocean-dark))">
                <h3 class="center__name">${c.name}</h3>
            </div>
            <div class="center__body">
                ${c.image ? `<div class="center__img"><img src="${c.image}" alt="${c.name}"></div>` : ''}
                <div class="center__detail"><span>📍</span> ${c.address}</div>
                <div class="center__detail"><span>🎾</span> ${c.courts}</div>
                <div class="center__detail"><span>🕐</span> ${c.hours}</div>
                <div class="center__detail"><span>📞</span> <a href="tel:${c.phone}">${c.phone}</a></div>
                <div class="center__features">${c.features.map(f => `<span class="center__feature">${f}</span>`).join('')}</div>
                <button class="btn btn--primary" onclick="openCenterDetail(${c.id})">Подробнее о центре</button>
            </div>
        </div>
    `).join('');
}

function openCenterDetail(id) {
    const c = CENTERS.find(x => x.id === id);
    if (!c) return;
    openModal(`
        ${c.image ? `<img src="${c.image}" alt="${c.name}" style="width:100%;max-height:250px;object-fit:cover;border-radius:12px;margin-bottom:16px">` : ''}
        <h3 style="margin-bottom:8px">${c.name}</h3>
        <p style="color:var(--text-light);line-height:1.7;margin-bottom:16px">${c.desc}</p>
        <div style="display:grid;gap:8px;margin-bottom:16px">
            <div style="display:flex;align-items:center;gap:10px;font-size:15px"><span>📍</span> ${c.address}</div>
            <div style="display:flex;align-items:center;gap:10px;font-size:15px"><span>🎾</span> ${c.courts}</div>
            <div style="display:flex;align-items:center;gap:10px;font-size:15px"><span>🕐</span> ${c.hours}</div>
            <div style="display:flex;align-items:center;gap:10px;font-size:15px"><span>📞</span> <a href="tel:${c.phone}" style="color:var(--ocean);text-decoration:none">${c.phone}</a></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px">${c.features.map(f => `<span class="center__feature">${f}</span>`).join('')}</div>
        <button class="btn btn--primary" onclick="closeModal()" style="width:100%">Закрыть</button>
    `);
}

// ===== News =====
function renderNews() {
    const container = $('#newsContainer');
    if (!container) return;
    container.innerHTML = NEWS.map(n => `
        <article class="news__card">
            <div class="news__image">${renderImage(n.image)}</div>
            <div class="news__body">
                <div class="news__meta">
                    <span class="news__tag">${n.tag}</span>
                    <span class="news__date">${n.date}</span>
                </div>
                <h3 class="news__title">${n.title}</h3>
                <p class="news__excerpt">${n.excerpt}</p>
                <a href="#" class="news__link" onclick="openNews(${n.id}); return false">Читать далее →</a>
            </div>
        </article>
    `).join('');
}

function renderImage(src) {
    if (src.startsWith('data:') || src.startsWith('http') || src.startsWith('img/'))
        return `<img src="${src}" alt="" style="width:100%;height:100%;object-fit:cover">`;
    return `<span style="font-size:48px">${src}</span>`;
}

function openNews(id) {
    const item = NEWS.find(x => x.id === id);
    if (!item) return;
    openModal(`
        <h3>${item.title}</h3>
        <p style="color:var(--text-light);font-size:14px;margin-bottom:16px">${item.date} · ${item.tag}</p>
        ${item.image.startsWith('data:') || item.image.startsWith('http') || item.image.startsWith('img/') ? `<img src="${item.image}" alt="" style="width:100%;max-height:300px;object-fit:cover;border-radius:10px;margin-bottom:16px">` : ''}
        <p style="line-height:1.7;margin-bottom:16px">${item.excerpt}</p>
        <button class="btn btn--primary" onclick="closeModal()" style="width:100%">Закрыть</button>
    `);
}

// ===== Tournaments =====
function renderTournaments() {
    const container = $('#tournamentsContainer');
    if (!container) return;
    container.innerHTML = TOURNAMENTS.map(t => `
        <div class="tournament">
            <div class="tournament__header tournament__header--${t.status}">
                ${t.status === 'upcoming' ? 'Скоро' : t.status === 'active' ? 'Идёт регистрация' : 'Завершён'}
            </div>
            <div class="tournament__body">
                <div class="tournament__date">${t.date}</div>
                <div class="tournament__name">${t.name}</div>
                <div class="tournament__desc">${t.desc}</div>
                <div class="tournament__meta">
                    <span>👥 ${t.players}</span>
                    <span>📊 ${t.level}</span>
                </div>
                <button class="tournament__register" onclick="tournamentMore(${t.id})">Узнать больше</button>
            </div>
        </div>
    `).join('');
}

function tournamentMore(id) {
    const t = TOURNAMENTS.find(x => x.id === id);
    if (!t) return;
    openModal(`
        <h3>${t.name}</h3>
        <p style="color:var(--text-light);font-size:14px;margin-bottom:12px">${t.date}</p>
        <p style="line-height:1.7;margin-bottom:16px">${t.desc}</p>
        <div style="display:flex;gap:16px;margin-bottom:16px;font-size:15px">
            <span>👥 ${t.players}</span>
            <span>📊 ${t.level}</span>
        </div>
        <p style="color:var(--text-light);font-size:14px;margin-bottom:16px">Подробности уточняйте по телефону: <a href="tel:+78461234567" style="color:var(--ocean);text-decoration:none">+7 (846) 123-45-67</a></p>
        <button class="btn btn--primary" onclick="closeModal()" style="width:100%">Закрыть</button>
    `);
}

// ===== Coaches =====
function renderCoaches() {
    const container = $('#coachesContainer');
    if (!container) return;
    container.innerHTML = COACHES.map(c => `
        <div class="coach">
            <div class="coach__photo" style="background:${c.image ? 'transparent' : c.photo}">
                ${c.image ? `<img src="${c.image}" alt="${c.name}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">` : c.name.charAt(0)}
            </div>
            <div class="coach__name">${c.name}</div>
            <div class="coach__title">${c.title}</div>
            <div class="coach__desc">${c.desc}</div>
            <div class="coach__specs">${c.specs.map(s => `<span class="coach__spec">${s}</span>`).join('')}</div>
        </div>
    `).join('');
}

// ===== Shop =====
function renderShop(tab = 'sale') {
    const container = $('#shopContainer');
    if (!container) return;
    const items = SHOP_DATA[tab];
    container.innerHTML = items.map(item => `
        <div class="shop__item">
            <div class="shop__item-image">${item.image.startsWith('img/') || item.image.startsWith('http') || item.image.startsWith('data:') ? `<img src="${item.image}" alt="${item.name}" style="max-width:100%;max-height:100%;object-fit:contain">` : `<span style="font-size:48px">${item.image}</span>`}</div>
            ${item.badge ? `<span style="display:inline-block;background:#f59e0b;color:#fff;font-size:11px;font-weight:700;padding:2px 10px;border-radius:20px;margin-bottom:8px">${item.badge}</span>` : ''}
            <div class="shop__item-brand">${item.brand}</div>
            <div class="shop__item-name">${item.name}</div>
            <div class="shop__item-price">${item.price}</div>
        </div>
    `).join('');
}

// ===== Tab switching =====
document.addEventListener('DOMContentLoaded', () => {
    $$('.shop__tab').forEach(tab => {
        tab.addEventListener('click', () => {
            $$('.shop__tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderShop(tab.dataset.tab);
        });
    });
});

// ===== Training form =====
document.addEventListener('DOMContentLoaded', () => {
    const form = $('#trainingForm');
    if (!form) return;
    const coachSelect = $$('select', form)[0];
    if (coachSelect) {
        coachSelect.innerHTML = '<option value="">Выберите тренера</option>' +
            COACHES_DATA.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    }
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const values = [...fd.values()].filter(v => v).length;
        if (values < 5) return showToast('Заполните все поля');
        showToast('Запись на тренировку отправлена! Мы перезвоним вам для подтверждения.');
        e.target.reset();
    });
});

// ===== Contact form =====
document.addEventListener('DOMContentLoaded', () => {
    const form = $('#contactForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Сообщение отправлено! Мы ответим в ближайшее время.');
        e.target.reset();
    });
});

// ===== Mobile burger =====
document.addEventListener('DOMContentLoaded', () => {
    $('#burger')?.addEventListener('click', () => $('#nav')?.classList.toggle('open'));
    $$('.nav a').forEach(a => {
        a.addEventListener('click', () => $('#nav')?.classList.remove('open'));
    });
});

// ===== Header scroll =====
window.addEventListener('scroll', () => {
    const header = $('.header');
    if (!header) return;
    const now = window.scrollY;
    if (now > 72) {
        header.style.transform = now > lastScroll ? 'translateY(-100%)' : 'translateY(0)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    lastScroll = now;
}, { passive: true });
let lastScroll = 0;

// ===== Admin Panel =====
function openAdmin() {
    const items = NEWS;
    openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;flex-wrap:wrap;gap:8px">
            <h3 style="margin:0">Управление новостями</h3>
            <div style="display:flex;gap:8px">
                <button onclick="adminAddForm()" class="btn btn--primary" style="font-size:13px;padding:8px 16px">+ Добавить</button>
                <button onclick="exportJSON()" style="font-size:13px;padding:8px 16px;border:2px solid var(--ocean);border-radius:10px;background:var(--white);color:var(--ocean);font-weight:600;cursor:pointer;font-family:inherit">📤 JSON</button>
            </div>
        </div>
        <p style="font-size:13px;color:var(--text-light);margin-bottom:16px">После изменений нажмите «📤 JSON» — скачается файл. Замените им <code style="background:#f3f4f6;padding:2px 6px;border-radius:4px">data/news.json</code> в репозитории GitHub.</p>
        ${items.length ? `<div style="display:grid;gap:12px;max-height:60vh;overflow-y:auto">
            ${items.map(n => `
                <div style="display:flex;gap:12px;align-items:center;padding:12px;border:1px solid #e5e7eb;border-radius:10px">
                    <div style="width:48px;height:48px;border-radius:8px;overflow:hidden;background:var(--sand-light);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:20px">
                        ${n.image.startsWith('data:') || n.image.startsWith('img/') || n.image.startsWith('http') ? `<img src="${n.image}" style="width:100%;height:100%;object-fit:cover">` : n.image}
                    </div>
                    <div style="flex:1;min-width:0">
                        <div style="font-weight:600;font-size:14px">${escHtml(n.title)}</div>
                        <div style="font-size:12px;color:var(--text-light)">${n.date} · ${n.tag}</div>
                    </div>
                    <button onclick="adminAddForm(${n.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px" title="Редактировать">✏️</button>
                    <button onclick="adminDelete(${n.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px" title="Удалить">🗑️</button>
                </div>
            `).join('')}
        </div>` : '<p style="color:var(--text-light);text-align:center;padding:24px">Новостей пока нет. Нажмите «+ Добавить»</p>'}
        <button onclick="closeModal()" style="margin-top:16px;width:100%;padding:10px;border:2px solid #e5e7eb;border-radius:10px;background:var(--white);font-weight:600;cursor:pointer;font-family:inherit">Закрыть</button>
    `);
}

function exportJSON() {
    const blob = new Blob([JSON.stringify(NEWS, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'news.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('Файл news.json скачан. Замените им data/news.json на GitHub');
}

function escHtml(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function adminAddForm(editId) {
    const item = editId ? NEWS.find(x => x.id === editId) : null;
    const isEdit = !!item;
    openModal(`
        <h3 style="margin-bottom:16px">${isEdit ? 'Редактировать' : 'Добавить'} новость</h3>
        <form onsubmit="adminSave(event, ${editId || ''})">
            <div style="display:grid;gap:12px;margin-bottom:16px">
                <input id="af_title" value="${isEdit ? escHtml(item.title) : ''}" placeholder="Заголовок" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="af_date" value="${isEdit ? escHtml(item.date) : ''}" placeholder="Дата (напр. 12 мая 2026)" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <select id="af_tag" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                    <option value="События" ${isEdit && item.tag === 'События' ? 'selected' : ''}>События</option>
                    <option value="Акции" ${isEdit && item.tag === 'Акции' ? 'selected' : ''}>Акции</option>
                    <option value="Статьи" ${isEdit && item.tag === 'Статьи' ? 'selected' : ''}>Статьи</option>
                </select>
                <textarea id="af_excerpt" placeholder="Краткое описание" rows="3" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit;resize:vertical">${isEdit ? escHtml(item.excerpt) : ''}</textarea>
                <div>
                    <label style="display:block;font-size:13px;font-weight:600;color:var(--text-light);margin-bottom:6px">Фото</label>
                    <p style="font-size:12px;color:var(--text-light);margin-bottom:6px">Загрузите файл или укажите путь в папке <code>img/news/</code>, например: <code>img/news/tournament.jpg</code></p>
                    <input id="af_file" type="file" accept="image/*" onchange="adminPreviewFile(event)" style="font-size:14px">
                    <input id="af_path" placeholder="Или путь к файлу (img/news/photo.jpg)" value="${isEdit && (item.image.startsWith('img/') || item.image.startsWith('http')) ? escHtml(item.image) : ''}" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:14px;font-family:inherit;width:100%">
                    <input id="af_emoji" placeholder="Или эмодзи (🏟️ 🎯)" value="${isEdit && !item.image.startsWith('data:') && !item.image.startsWith('img/') && !item.image.startsWith('http') ? item.image : ''}" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit;width:100%">
                    <input id="af_image_data" type="hidden" value="${isEdit && item.image.startsWith('data:') ? item.image : ''}">
                    <div id="af_preview" style="margin-top:8px;width:80px;height:80px;border-radius:8px;overflow:hidden;background:var(--sand-light);display:${isEdit && (item.image.startsWith('data:') || item.image.startsWith('img/') || item.image.startsWith('http')) ? 'flex' : 'none'};align-items:center;justify-content:center;font-size:32px">
                        ${isEdit && (item.image.startsWith('data:') || item.image.startsWith('img/') || item.image.startsWith('http')) ? `<img src="${item.image}" style="width:100%;height:100%;object-fit:cover">` : ''}
                    </div>
                </div>
            </div>
            <button type="submit" class="btn btn--primary" style="width:100%">${isEdit ? 'Сохранить' : 'Добавить'}</button>
        </form>
        <button onclick="openAdmin()" style="margin-top:8px;width:100%;padding:10px;border:none;border-radius:10px;background:none;font-weight:600;cursor:pointer;font-family:inherit;color:var(--text-light)">← Назад</button>
    `);
}

function adminPreviewFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        $('#af_image_data').value = ev.target.result;
        const preview = $('#af_preview');
        preview.style.display = 'flex';
        preview.innerHTML = `<img src="${ev.target.result}" style="width:100%;height:100%;object-fit:cover">`;
        $('#af_emoji').value = '';
        $('#af_path').value = '';
    };
    reader.readAsDataURL(file);
}

function adminSave(e, editId) {
    e.preventDefault();
    const title = $('#af_title').value.trim();
    const date = $('#af_date').value.trim();
    const tag = $('#af_tag').value;
    const excerpt = $('#af_excerpt').value.trim();
    const fileData = $('#af_image_data').value;
    const path = $('#af_path').value.trim();
    const emoji = $('#af_emoji').value.trim();
    const image = fileData || path || emoji || '📰';

    if (editId) {
        const idx = NEWS.findIndex(x => x.id === editId);
        if (idx !== -1) NEWS[idx] = { ...NEWS[idx], title, date, tag, excerpt, image };
    } else {
        const maxId = NEWS.reduce((m, x) => Math.max(m, x.id), 0);
        NEWS.push({ id: maxId + 1, title, date, tag, excerpt, image });
    }
    renderNews();
    openAdmin();
    saveAllToLocalStorage();
    showToast('Новость сохранена');
}

function adminDelete(id) {
    if (!confirm('Удалить новость?')) return;
    NEWS = NEWS.filter(x => x.id !== id);
    renderNews();
    openAdmin();
    saveAllToLocalStorage();
    showToast('Новость удалена');
}

// ===== Admin for Gallery =====
function openGalleryAdmin() {
    openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;flex-wrap:wrap;gap:8px">
            <h3 style="margin:0">Управление галереей</h3>
            <div style="display:flex;gap:8px">
                <button onclick="galleryAddForm()" class="btn btn--primary" style="font-size:13px;padding:8px 16px">+ Добавить</button>
                <button onclick="exportGalleryJSON()" style="font-size:13px;padding:8px 16px;border:2px solid var(--ocean);border-radius:10px;background:var(--white);color:var(--ocean);font-weight:600;cursor:pointer;font-family:inherit">📤 JSON</button>
            </div>
        </div>
        <p style="font-size:13px;color:var(--text-light);margin-bottom:16px">Фото кладите в <code>img/gallery/</code> на GitHub, в поле указывайте путь: <code>img/gallery/photo.jpg</code></p>
        ${GALLERY.length ? `<div style="display:grid;gap:12px;max-height:60vh;overflow-y:auto">
            ${GALLERY.map(g => `
                <div style="display:flex;gap:12px;align-items:center;padding:12px;border:1px solid #e5e7eb;border-radius:10px">
                    <div style="width:48px;height:48px;border-radius:8px;overflow:hidden;background:var(--sand-light);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:20px">
                        ${g.image.startsWith('img/') || g.image.startsWith('data:') || g.image.startsWith('http') ? `<img src="${g.image}" style="width:100%;height:100%;object-fit:cover">` : g.image}
                    </div>
                    <div style="flex:1;min-width:0">
                        <div style="font-weight:600;font-size:14px">${escHtml(g.title)}</div>
                        <div style="font-size:12px;color:var(--text-light)">${g.desc}</div>
                    </div>
                    <button onclick="galleryAddForm(${g.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px">✏️</button>
                    <button onclick="galleryDelete(${g.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px">🗑️</button>
                </div>
            `).join('')}
        </div>` : '<p style="color:var(--text-light);text-align:center;padding:24px">Фотографий пока нет</p>'}
        <button onclick="closeModal()" style="margin-top:16px;width:100%;padding:10px;border:2px solid #e5e7eb;border-radius:10px;background:var(--white);font-weight:600;cursor:pointer;font-family:inherit">Закрыть</button>
    `);
}

function galleryAddForm(editId) {
    const item = editId ? GALLERY.find(x => x.id === editId) : null;
    const isEdit = !!item;
    openModal(`
        <h3 style="margin-bottom:16px">${isEdit ? 'Редактировать' : 'Добавить'} фото</h3>
        <form onsubmit="gallerySave(event, ${editId || ''})">
            <div style="display:grid;gap:12px;margin-bottom:16px">
                <input id="gf_title" value="${isEdit ? escHtml(item.title) : ''}" placeholder="Название" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="gf_desc" value="${isEdit ? escHtml(item.desc) : ''}" placeholder="Описание" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <div>
                    <label style="display:block;font-size:13px;font-weight:600;color:var(--text-light);margin-bottom:6px">Фото</label>
                    <p style="font-size:12px;color:var(--text-light);margin-bottom:6px">Загрузите или укажите путь: <code>img/gallery/photo.jpg</code></p>
                    <input id="gf_file" type="file" accept="image/*" onchange="galleryPreviewFile(event)" style="font-size:14px">
                    <input id="gf_path" placeholder="Путь к файлу (img/gallery/...)" value="${isEdit && (item.image.startsWith('img/') || item.image.startsWith('http')) ? escHtml(item.image) : ''}" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:14px;font-family:inherit;width:100%">
                    <input id="gf_emoji" placeholder="Или эмодзи (🏆 🌅)" value="${isEdit && !item.image.startsWith('img/') && !item.image.startsWith('data:') && !item.image.startsWith('http') ? item.image : ''}" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit;width:100%">
                    <input id="gf_image_data" type="hidden" value="${isEdit && item.image.startsWith('data:') ? item.image : ''}">
                    <div id="gf_preview" style="margin-top:8px;width:80px;height:80px;border-radius:8px;overflow:hidden;background:var(--sand-light);display:${isEdit && (item.image.startsWith('img/') || item.image.startsWith('data:') || item.image.startsWith('http')) ? 'flex' : 'none'};align-items:center;justify-content:center;font-size:32px">
                        ${isEdit && (item.image.startsWith('img/') || item.image.startsWith('data:') || item.image.startsWith('http')) ? `<img src="${item.image}" style="width:100%;height:100%;object-fit:cover">` : ''}
                    </div>
                </div>
            </div>
            <button type="submit" class="btn btn--primary" style="width:100%">${isEdit ? 'Сохранить' : 'Добавить'}</button>
        </form>
        <button onclick="openGalleryAdmin()" style="margin-top:8px;width:100%;padding:10px;border:none;border-radius:10px;background:none;font-weight:600;cursor:pointer;font-family:inherit;color:var(--text-light)">← Назад</button>
    `);
}

function galleryPreviewFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        $('#gf_image_data').value = ev.target.result;
        const preview = $('#gf_preview');
        preview.style.display = 'flex';
        preview.innerHTML = `<img src="${ev.target.result}" style="width:100%;height:100%;object-fit:cover">`;
        $('#gf_emoji').value = '';
        $('#gf_path').value = '';
    };
    reader.readAsDataURL(file);
}

function gallerySave(e, editId) {
    e.preventDefault();
    const title = $('#gf_title').value.trim();
    const desc = $('#gf_desc').value.trim();
    const fileData = $('#gf_image_data').value;
    const path = $('#gf_path').value.trim();
    const emoji = $('#gf_emoji').value.trim();
    const image = fileData || path || emoji || '📷';

    if (editId) {
        const idx = GALLERY.findIndex(x => x.id === editId);
        if (idx !== -1) GALLERY[idx] = { ...GALLERY[idx], title, desc, image };
    } else {
        const maxId = GALLERY.reduce((m, x) => Math.max(m, x.id), 0);
        GALLERY.push({ id: maxId + 1, title, desc, image });
    }
    renderGallery();
    openGalleryAdmin();
    saveAllToLocalStorage();
    showToast('Сохранено');
}

function galleryDelete(id) {
    if (!confirm('Удалить?')) return;
    GALLERY = GALLERY.filter(x => x.id !== id);
    renderGallery();
    openGalleryAdmin();
    saveAllToLocalStorage();
    showToast('Удалено');
}

function exportGalleryJSON() {
    const data = GALLERY.map(g => ({ id: g.id, title: g.title, desc: g.desc, image: g.image.startsWith('data:') ? '🏆' : g.image }));
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'gallery.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('Файл gallery.json скачан');
}

// ===== Admin for Coaches =====
function openCoachAdmin() {
    openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;flex-wrap:wrap;gap:8px">
            <h3 style="margin:0">Управление тренерами</h3>
            <button onclick="exportCoachesJSON()" style="font-size:13px;padding:8px 16px;border:2px solid var(--ocean);border-radius:10px;background:var(--white);color:var(--ocean);font-weight:600;cursor:pointer;font-family:inherit">📤 JSON</button>
        </div>
        <p style="font-size:13px;color:var(--text-light);margin-bottom:16px">Фото кладите в <code>img/coaches/</code> на GitHub, в поле указывайте путь: <code>img/coaches/photo.jpg</code></p>
        <div style="display:grid;gap:12px;max-height:60vh;overflow-y:auto">
            ${COACHES.map(c => `
                <div style="display:flex;gap:12px;align-items:center;padding:12px;border:1px solid #e5e7eb;border-radius:10px">
                    <div style="width:48px;height:48px;border-radius:50%;overflow:hidden;background:${c.photo};flex-shrink:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:18px">
                        ${c.image ? `<img src="${c.image}" style="width:100%;height:100%;object-fit:cover">` : c.name.charAt(0)}
                    </div>
                    <div style="flex:1;min-width:0">
                        <div style="font-weight:600;font-size:14px">${c.name}</div>
                        <div style="font-size:12px;color:var(--text-light)">${c.title}</div>
                    </div>
                    <button onclick="coachEditForm(${c.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px" title="Редактировать">✏️</button>
                    <button onclick="coachDelete(${c.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px" title="Удалить">🗑️</button>
                </div>
            `).join('')}
        </div>
        <button onclick="closeModal()" style="margin-top:16px;width:100%;padding:10px;border:2px solid #e5e7eb;border-radius:10px;background:var(--white);font-weight:600;cursor:pointer;font-family:inherit">Закрыть</button>
    `);
}

function coachDelete(id) {
    if (!confirm('Удалить тренера?')) return;
    const idx = COACHES.findIndex(x => x.id === id);
    if (idx === -1) return;
    COACHES.splice(idx, 1);
    renderCoaches();
    openCoachAdmin();
    saveAllToLocalStorage();
    showToast('Тренер удалён');
}

function coachEditForm(id) {
    const c = COACHES.find(x => x.id === id);
    if (!c) return;
    openModal(`
        <h3 style="margin-bottom:16px">Редактировать тренера</h3>
        <form onsubmit="coachSave(event, ${id})">
            <div style="display:grid;gap:12px;margin-bottom:16px">
                <input id="cf_name" value="${escHtml(c.name)}" placeholder="Имя" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="cf_title" value="${escHtml(c.title)}" placeholder="Должность" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <textarea id="cf_desc" placeholder="Описание" rows="3" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit;resize:vertical">${escHtml(c.desc || '')}</textarea>
                <input id="cf_specs" value="${c.specs.join(', ')}" placeholder="Специализации (через запятую)" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <div>
                    <label style="display:block;font-size:13px;font-weight:600;color:var(--text-light);margin-bottom:6px">Фото</label>
                    <input id="cf_file" type="file" accept="image/*" onchange="adminPreviewCb(event)" style="font-size:14px">
                    <input id="cf_path" placeholder="Путь к файлу (img/coaches/...)" value="${c.image || ''}" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:14px;font-family:inherit;width:100%">
                    <input id="cf_color" placeholder="Цвет фона (если без фото, напр. #0077b6)" value="${c.photo}" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:14px;font-family:inherit;width:100%">
                    <input id="cf_image_data" type="hidden" value="">
                    <div id="cf_preview" style="margin-top:8px;width:80px;height:80px;border-radius:50%;overflow:hidden;background:var(--sand-light);display:${c.image ? 'flex' : 'none'};align-items:center;justify-content:center">
                        ${c.image ? `<img src="${c.image}" style="width:100%;height:100%;object-fit:cover">` : ''}
                    </div>
                </div>
            </div>
            <button type="submit" class="btn btn--primary" style="width:100%">Сохранить</button>
        </form>
        <button onclick="openCoachAdmin()" style="margin-top:8px;width:100%;padding:10px;border:none;border-radius:10px;background:none;font-weight:600;cursor:pointer;font-family:inherit;color:var(--text-light)">← Назад</button>
    `);
    setTimeout(() => { const p = $('#cf_preview'); if (c.image) { p.style.display = 'flex'; p.innerHTML = `<img src="${c.image}" style="width:100%;height:100%;object-fit:cover">`; } }, 0);
}

function adminPreviewCb(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        $('#cf_image_data').value = ev.target.result;
        const preview = $('#cf_preview');
        preview.style.display = 'flex';
        preview.innerHTML = `<img src="${ev.target.result}" style="width:100%;height:100%;object-fit:cover">`;
        $('#cf_path').value = '';
    };
    reader.readAsDataURL(file);
}

function coachSave(e, id) {
    e.preventDefault();
    const c = COACHES.find(x => x.id === id);
    if (!c) return;
    c.name = $('#cf_name').value.trim();
    c.title = $('#cf_title').value.trim();
    c.desc = $('#cf_desc').value.trim();
    c.specs = $('#cf_specs').value.split(',').map(s => s.trim()).filter(Boolean);
    const fileData = $('#cf_image_data').value;
    const path = $('#cf_path').value.trim();
    const color = $('#cf_color').value.trim();
    if (fileData) c.image = fileData;
    else if (path) c.image = path;
    else c.image = '';
    if (color) c.photo = color;
    renderCoaches();
    openCoachAdmin();
    saveAllToLocalStorage();
    showToast('Тренер сохранён');
}

function exportCoachesJSON() {
    const data = COACHES.map(c => ({
        id: c.id, name: c.name, title: c.title, desc: c.desc, specs: c.specs, photo: c.photo,
        image: c.image && c.image.startsWith('data:') ? '' : (c.image || ''),
    }));
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'coaches-data.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('JSON скачан. Перенесите данные в COACHES_DATA в scripts.js');
}

// ===== Admin for Rackets =====
function openRacketAdmin() {
    const tabs = { new: 'Новые', used: 'Не новые' };
    let html = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;flex-wrap:wrap;gap:8px">
            <h3 style="margin:0">Управление ракетками</h3>
            <div style="display:flex;gap:8px">
                <button onclick="racketAddForm()" class="btn btn--primary" style="font-size:13px;padding:8px 16px">+ Добавить</button>
                <button onclick="exportRacketsJSON()" style="font-size:13px;padding:8px 16px;border:2px solid var(--ocean);border-radius:10px;background:var(--white);color:var(--ocean);font-weight:600;cursor:pointer;font-family:inherit">📤 JSON</button>
            </div>
        </div>
        <p style="font-size:13px;color:var(--text-light);margin-bottom:16px">Фото кладите в <code>img/rackets/</code>, в поле путь: <code>img/rackets/model.jpg</code></p>`;
    for (const [key, label] of Object.entries(tabs)) {
        html += `<h4 style="margin:12px 0 8px;font-size:15px">${label}</h4>`;
        html += SHOP_DATA[key].map(item => `
            <div style="display:flex;gap:12px;align-items:center;padding:12px;border:1px solid #e5e7eb;border-radius:10px;margin-bottom:8px">
                <div style="width:48px;height:48px;border-radius:8px;overflow:hidden;background:var(--sand-light);flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:20px">
                    ${item.image.startsWith('img/') ? `<img src="${item.image}" style="width:100%;height:100%;object-fit:contain">` : '🏓'}
                </div>
                <div style="flex:1;min-width:0">
                    <div style="font-weight:600;font-size:14px">${item.brand} ${item.name}</div>
                    <div style="font-size:12px;color:var(--text-light)">${item.price}${item.badge ? ' · '+item.badge : ''}</div>
                </div>
                <button onclick="racketEditForm(${item.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px" title="Редактировать">✏️</button>
                <button onclick="racketDelete(${item.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px" title="Удалить">🗑️</button>
            </div>
        `).join('');
    }
    html += `<button onclick="closeModal()" style="margin-top:16px;width:100%;padding:10px;border:2px solid #e5e7eb;border-radius:10px;background:var(--white);font-weight:600;cursor:pointer;font-family:inherit">Закрыть</button>`;
    openModal(html);
}

function racketAddForm() {
    openModal(`
        <h3 style="margin-bottom:16px">Добавить ракетку</h3>
        <form onsubmit="racketSave(event)">
            <div style="display:grid;gap:12px;margin-bottom:16px">
                <select id="rf_tab" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                    <option value="new">Новые</option>
                    <option value="used">Не новые</option>
                </select>
                <input id="rf_brand" placeholder="Бренд" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="rf_name" placeholder="Название" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="rf_price" placeholder="Цена" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="rf_badge" placeholder="Бейдж (Хит, Новинка, Акция…)" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <div>
                    <label style="display:block;font-size:13px;font-weight:600;color:var(--text-light);margin-bottom:6px">Фото</label>
                    <input id="rf_file" type="file" accept="image/*" onchange="adminPreviewRf(event)" style="font-size:14px">
                    <input id="rf_path" placeholder="Путь (img/rackets/...svg или ...jpg)" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:14px;font-family:inherit;width:100%">
                    <input id="rf_image_data" type="hidden" value="">
                    <div id="rf_preview" style="margin-top:8px;width:80px;height:80px;border-radius:8px;overflow:hidden;background:var(--sand-light);display:none;align-items:center;justify-content:center"></div>
                </div>
            </div>
            <button type="submit" class="btn btn--primary" style="width:100%">Добавить</button>
        </form>
        <button onclick="openRacketAdmin()" style="margin-top:8px;width:100%;padding:10px;border:none;border-radius:10px;background:none;font-weight:600;cursor:pointer;font-family:inherit;color:var(--text-light)">← Назад</button>
    `);
}

function racketEditForm(id) {
    const tab = SHOP_DATA.new.find(x => x.id === id) ? 'new' : 'used';
    const item = SHOP_DATA[tab].find(x => x.id === id);
    if (!item) return;
    openModal(`
        <h3 style="margin-bottom:16px">Редактировать ракетку</h3>
        <form onsubmit="racketSave(event, ${id})">
            <div style="display:grid;gap:12px;margin-bottom:16px">
                <input id="rf_brand" value="${escHtml(item.brand)}" placeholder="Бренд" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="rf_name" value="${escHtml(item.name)}" placeholder="Название" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="rf_price" value="${item.price}" placeholder="Цена" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="rf_badge" value="${item.badge || ''}" placeholder="Бейдж (Хит, Новинка, Акция…)" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <div>
                    <label style="display:block;font-size:13px;font-weight:600;color:var(--text-light);margin-bottom:6px">Фото</label>
                    <input id="rf_file" type="file" accept="image/*" onchange="adminPreviewRf(event)" style="font-size:14px">
                    <input id="rf_path" placeholder="Путь (img/rackets/...svg или ...jpg)" value="${item.image.startsWith('img/') ? escHtml(item.image) : ''}" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:14px;font-family:inherit;width:100%">
                    <input id="rf_image_data" type="hidden" value="${item.image.startsWith('data:') ? item.image : ''}">
                    <div id="rf_preview" style="margin-top:8px;width:80px;height:80px;border-radius:8px;overflow:hidden;background:var(--sand-light);display:${item.image.startsWith('img/') || item.image.startsWith('data:') ? 'flex' : 'none'};align-items:center;justify-content:center">
                        ${item.image.startsWith('img/') || item.image.startsWith('data:') ? `<img src="${item.image}" style="width:100%;height:100%;object-fit:contain">` : ''}
                    </div>
                </div>
            </div>
            <button type="submit" class="btn btn--primary" style="width:100%">Сохранить</button>
        </form>
        <button onclick="openRacketAdmin()" style="margin-top:8px;width:100%;padding:10px;border:none;border-radius:10px;background:none;font-weight:600;cursor:pointer;font-family:inherit;color:var(--text-light)">← Назад</button>
    `);
}

function adminPreviewRf(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        $('#rf_image_data').value = ev.target.result;
        const preview = $('#rf_preview');
        preview.style.display = 'flex';
        preview.innerHTML = `<img src="${ev.target.result}" style="width:100%;height:100%;object-fit:contain">`;
        $('#rf_path').value = '';
    };
    reader.readAsDataURL(file);
}

function racketDelete(id) {
    if (!confirm('Удалить ракетку?')) return;
    let found = false;
    for (const key of ['new', 'used']) {
        const idx = SHOP_DATA[key].findIndex(x => x.id === id);
        if (idx !== -1) {
            SHOP_DATA[key].splice(idx, 1);
            found = true;
            break;
        }
    }
    if (!found) return;
    renderShop('new');
    openRacketAdmin();
    saveAllToLocalStorage();
    showToast('Ракетка удалена');
}

function racketSave(e, id) {
    e.preventDefault();
    const fileData = $('#rf_image_data').value;
    const path = $('#rf_path').value.trim();
    const image = fileData || path || '🏓';
    if (id) {
        const tab = SHOP_DATA.new.find(x => x.id === id) ? 'new' : 'used';
        const item = SHOP_DATA[tab].find(x => x.id === id);
        if (!item) return;
        item.brand = $('#rf_brand').value.trim();
        item.name = $('#rf_name').value.trim();
        item.price = $('#rf_price').value.trim();
        item.badge = $('#rf_badge').value.trim();
        if (fileData) item.image = fileData;
        else if (path) item.image = path;
    } else {
        const tab = $('#rf_tab').value;
        const maxId = SHOP_DATA[tab].reduce((m, x) => Math.max(m, x.id), 0);
        SHOP_DATA[tab].push({
            id: maxId + 1,
            brand: $('#rf_brand').value.trim(),
            name: $('#rf_name').value.trim(),
            price: $('#rf_price').value.trim(),
            badge: $('#rf_badge').value.trim() || undefined,
            image
        });
    }
    renderShop('new');
    openRacketAdmin();
    saveAllToLocalStorage();
    showToast('Ракетка сохранена');
}

function exportRacketsJSON() {
    const clean = (items) => items.map(i => ({ ...i, image: i.image.startsWith('data:') ? '🏓' : i.image }));
    const data = { new: clean(SHOP_DATA.new), used: clean(SHOP_DATA.used) };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'rackets-data.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('JSON скачан');
}

// ===== Admin for Centers =====
function openCenterAdmin() {
    openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;flex-wrap:wrap;gap:8px">
            <h3 style="margin:0">Центры пляжного тенниса</h3>
            <button onclick="exportCentersJSON()" style="font-size:13px;padding:8px 16px;border:2px solid var(--ocean);border-radius:10px;background:var(--white);color:var(--ocean);font-weight:600;cursor:pointer;font-family:inherit">📤 JSON</button>
        </div>
        <p style="font-size:13px;color:var(--text-light);margin-bottom:16px">Фото кладите в <code>img/centers/</code>, в поле путь: <code>img/centers/photo.jpg</code></p>
        <div style="display:grid;gap:12px;max-height:60vh;overflow-y:auto">
            ${CENTERS.map(c => `
                <div style="display:flex;gap:12px;align-items:center;padding:12px;border:1px solid #e5e7eb;border-radius:10px">
                    <div style="width:48px;height:48px;border-radius:8px;overflow:hidden;background:var(--sand-light);flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:20px">
                        ${c.image ? `<img src="${c.image}" style="width:100%;height:100%;object-fit:cover">` : '📍'}
                    </div>
                    <div style="flex:1;min-width:0">
                        <div style="font-weight:600;font-size:14px">${c.name}</div>
                        <div style="font-size:12px;color:var(--text-light)">${c.address} · ${c.courts}</div>
                    </div>
                    <button onclick="centerEditForm(${c.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px" title="Редактировать">✏️</button>
                    <button onclick="centerDelete(${c.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px" title="Удалить">🗑️</button>
                </div>
            `).join('')}
        </div>
        <button onclick="closeModal()" style="margin-top:16px;width:100%;padding:10px;border:2px solid #e5e7eb;border-radius:10px;background:var(--white);font-weight:600;cursor:pointer;font-family:inherit">Закрыть</button>
    `);
}

function centerEditForm(id) {
    const c = CENTERS.find(x => x.id === id);
    if (!c) return;
    openModal(`
        <h3 style="margin-bottom:16px">Редактировать центр</h3>
        <form onsubmit="centerSave(event, ${id})">
            <div style="display:grid;gap:12px;margin-bottom:16px;max-height:60vh;overflow-y:auto">
                <input id="cen_name" value="${escHtml(c.name)}" placeholder="Название" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="cen_address" value="${escHtml(c.address)}" placeholder="Адрес" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="cen_courts" value="${c.courts}" placeholder="Корты (напр. 2 корта)" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="cen_hours" value="${c.hours}" placeholder="Часы работы" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="cen_phone" value="${c.phone}" placeholder="Телефон" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <textarea id="cen_desc" placeholder="Описание центра" rows="3" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit;resize:vertical">${escHtml(c.desc)}</textarea>
                <input id="cen_features" value="${c.features.join(', ')}" placeholder="Удобства (через запятую)" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <div>
                    <label style="display:block;font-size:13px;font-weight:600;color:var(--text-light);margin-bottom:6px">Фото</label>
                    <input id="cen_file" type="file" accept="image/*" onchange="centerPreviewFile(event)" style="font-size:14px">
                    <input id="cen_path" placeholder="Путь к файлу (img/centers/...)" value="${c.image || ''}" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:14px;font-family:inherit;width:100%">
                    <input id="cen_image_data" type="hidden" value="">
                    <div id="cen_preview" style="margin-top:8px;width:80px;height:80px;border-radius:8px;overflow:hidden;background:var(--sand-light);display:${c.image ? 'flex' : 'none'};align-items:center;justify-content:center">
                        ${c.image ? `<img src="${c.image}" style="width:100%;height:100%;object-fit:cover">` : ''}
                    </div>
                </div>
            </div>
            <button type="submit" class="btn btn--primary" style="width:100%">Сохранить</button>
        </form>
        <button onclick="openCenterAdmin()" style="margin-top:8px;width:100%;padding:10px;border:none;border-radius:10px;background:none;font-weight:600;cursor:pointer;font-family:inherit;color:var(--text-light)">← Назад</button>
    `);
}

function centerPreviewFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        $('#cen_image_data').value = ev.target.result;
        const preview = $('#cen_preview');
        preview.style.display = 'flex';
        preview.innerHTML = `<img src="${ev.target.result}" style="width:100%;height:100%;object-fit:cover">`;
        $('#cen_path').value = '';
    };
    reader.readAsDataURL(file);
}

function centerSave(e, id) {
    e.preventDefault();
    const c = CENTERS.find(x => x.id === id);
    if (!c) return;
    c.name = $('#cen_name').value.trim();
    c.address = $('#cen_address').value.trim();
    c.courts = $('#cen_courts').value.trim();
    c.hours = $('#cen_hours').value.trim();
    c.phone = $('#cen_phone').value.trim();
    c.desc = $('#cen_desc').value.trim();
    c.features = $('#cen_features').value.split(',').map(s => s.trim()).filter(Boolean);
    const fileData = $('#cen_image_data').value;
    const path = $('#cen_path').value.trim();
    if (fileData) c.image = fileData;
    else if (path) c.image = path;
    renderCenters();
    openCenterAdmin();
    saveAllToLocalStorage();
    showToast('Центр сохранён');
}

function exportCentersJSON() {
    const data = CENTERS.map(c => ({ ...c, image: c.image && c.image.startsWith('data:') ? 'img/centers/' + c.name.toLowerCase().replace(/\s+/g,'-') + '.svg' : (c.image || '') }));
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'centers-data.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('JSON скачан');
}

function centerDelete(id) {
    if (!confirm('Удалить центр?')) return;
    CENTERS = CENTERS.filter(x => x.id !== id);
    renderCenters();
    openCenterAdmin();
    saveAllToLocalStorage();
    showToast('Центр удалён');
}

// ===== Partners =====
function renderPartners() {
    const container = $('#partnersContainer');
    if (!container) return;
    container.innerHTML = PARTNERS.map(p => `
        <div class="partner__card">
            <div class="partner__logo">${p.logo.startsWith('img/') ? `<img src="${p.logo}" alt="${p.name}">` : `<span class="partner__emoji">${p.logo}</span>`}</div>
            <h3 class="partner__name">${p.name}</h3>
            <p class="partner__desc">${p.desc}</p>
            ${p.url ? `<a href="${p.url}" class="partner__link" target="_blank" rel="noopener">Перейти на сайт →</a>` : ''}
        </div>
    `).join('');
}

// ===== Admin for Partners =====
function openPartnerAdmin() {
    openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;flex-wrap:wrap;gap:8px">
            <h3 style="margin:0">Партнёры</h3>
            <div style="display:flex;gap:8px">
                <button onclick="partnerAddForm()" class="btn btn--primary" style="font-size:13px;padding:8px 16px">+ Добавить</button>
                <button onclick="exportPartnersJSON()" style="font-size:13px;padding:8px 16px;border:2px solid var(--ocean);border-radius:10px;background:var(--white);color:var(--ocean);font-weight:600;cursor:pointer;font-family:inherit">📤 JSON</button>
            </div>
        </div>
        <p style="font-size:13px;color:var(--text-light);margin-bottom:16px">Логотипы кладите в <code>img/partners/</code></p>
        <div style="display:grid;gap:12px;max-height:60vh;overflow-y:auto">
            ${PARTNERS.map(p => `
                <div style="display:flex;gap:12px;align-items:center;padding:12px;border:1px solid #e5e7eb;border-radius:10px">
                    <div style="width:48px;height:48px;border-radius:8px;overflow:hidden;background:var(--sand-light);flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:24px">
                        ${p.logo.startsWith('img/') ? `<img src="${p.logo}" style="width:100%;height:100%;object-fit:contain">` : p.logo}
                    </div>
                    <div style="flex:1;min-width:0">
                        <div style="font-weight:600;font-size:14px">${escHtml(p.name)}</div>
                        <div style="font-size:12px;color:var(--text-light)">${p.desc}</div>
                    </div>
                    <button onclick="partnerEditForm(${p.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px" title="Редактировать">✏️</button>
                    <button onclick="partnerDelete(${p.id})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:4px" title="Удалить">🗑️</button>
                </div>
            `).join('')}
        </div>
        <button onclick="closeModal()" style="margin-top:16px;width:100%;padding:10px;border:2px solid #e5e7eb;border-radius:10px;background:var(--white);font-weight:600;cursor:pointer;font-family:inherit">Закрыть</button>
    `);
}

function partnerEditForm(id) {
    const p = PARTNERS.find(x => x.id === id);
    if (!p) return;
    openModal(`
        <h3 style="margin-bottom:16px">Редактировать партнёра</h3>
        <form onsubmit="partnerSave(event, ${id})">
            <div style="display:grid;gap:12px;margin-bottom:16px">
                <input id="pf_name" value="${escHtml(p.name)}" placeholder="Название" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="pf_url" value="${p.url || ''}" placeholder="Сайт (https://...)" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <textarea id="pf_desc" placeholder="Описание" rows="3" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit;resize:vertical">${escHtml(p.desc)}</textarea>
                <div>
                    <label style="display:block;font-size:13px;font-weight:600;color:var(--text-light);margin-bottom:6px">Логотип</label>
                    <input id="pf_file" type="file" accept="image/*" onchange="partnerPreviewFile(event)" style="font-size:14px">
                    <input id="pf_path" placeholder="Путь (img/partners/...) или эмодзи" value="${p.logo.startsWith('img/') ? p.logo : ''}" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:14px;font-family:inherit;width:100%">
                    <input id="pf_emoji" placeholder="Или эмодзи (🤝 🏟️)" value="${!p.logo.startsWith('img/') ? p.logo : ''}" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit;width:100%">
                    <input id="pf_image_data" type="hidden" value="">
                    <div id="pf_preview" style="margin-top:8px;width:80px;height:80px;border-radius:8px;overflow:hidden;background:var(--sand-light);display:${p.logo.startsWith('img/') ? 'flex' : 'none'};align-items:center;justify-content:center">
                        ${p.logo.startsWith('img/') ? `<img src="${p.logo}" style="width:100%;height:100%;object-fit:contain">` : ''}
                    </div>
                </div>
            </div>
            <button type="submit" class="btn btn--primary" style="width:100%">Сохранить</button>
        </form>
        <button onclick="openPartnerAdmin()" style="margin-top:8px;width:100%;padding:10px;border:none;border-radius:10px;background:none;font-weight:600;cursor:pointer;font-family:inherit;color:var(--text-light)">← Назад</button>
    `);
}

function partnerAddForm() {
    openModal(`
        <h3 style="margin-bottom:16px">Добавить партнёра</h3>
        <form onsubmit="partnerSave(event)">
            <div style="display:grid;gap:12px;margin-bottom:16px">
                <input id="pf_name" placeholder="Название" required style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <input id="pf_url" placeholder="Сайт (https://...)" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit">
                <textarea id="pf_desc" placeholder="Описание" rows="3" style="padding:12px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit;resize:vertical"></textarea>
                <div>
                    <label style="display:block;font-size:13px;font-weight:600;color:var(--text-light);margin-bottom:6px">Логотип</label>
                    <input id="pf_file" type="file" accept="image/*" onchange="partnerPreviewFile(event)" style="font-size:14px">
                    <input id="pf_path" placeholder="Путь (img/partners/...)" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:14px;font-family:inherit;width:100%">
                    <input id="pf_emoji" placeholder="Или эмодзи (🤝 🏟️)" style="margin-top:8px;padding:10px 16px;border:2px solid #e5e7eb;border-radius:10px;font-size:15px;font-family:inherit;width:100%">
                    <input id="pf_image_data" type="hidden" value="">
                    <div id="pf_preview" style="margin-top:8px;width:80px;height:80px;border-radius:8px;overflow:hidden;background:var(--sand-light);display:none;align-items:center;justify-content:center"></div>
                </div>
            </div>
            <button type="submit" class="btn btn--primary" style="width:100%">Добавить</button>
        </form>
        <button onclick="openPartnerAdmin()" style="margin-top:8px;width:100%;padding:10px;border:none;border-radius:10px;background:none;font-weight:600;cursor:pointer;font-family:inherit;color:var(--text-light)">← Назад</button>
    `);
}

function partnerPreviewFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        $('#pf_image_data').value = ev.target.result;
        const preview = $('#pf_preview');
        preview.style.display = 'flex';
        preview.innerHTML = `<img src="${ev.target.result}" style="width:100%;height:100%;object-fit:contain">`;
        $('#pf_emoji').value = '';
        $('#pf_path').value = '';
    };
    reader.readAsDataURL(file);
}

function partnerSave(e, id) {
    e.preventDefault();
    const name = $('#pf_name').value.trim();
    const url = $('#pf_url').value.trim();
    const desc = $('#pf_desc').value.trim();
    const fileData = $('#pf_image_data').value;
    const path = $('#pf_path').value.trim();
    const emoji = $('#pf_emoji').value.trim();
    const logo = fileData || path || emoji || '🤝';

    if (id) {
        const p = PARTNERS.find(x => x.id === id);
        if (!p) return;
        p.name = name;
        p.url = url;
        p.desc = desc;
        if (fileData) p.logo = fileData;
        else if (path) p.logo = path;
        else if (emoji) p.logo = emoji;
    } else {
        const maxId = PARTNERS.reduce((m, x) => Math.max(m, x.id), 0);
        PARTNERS.push({ id: maxId + 1, name, url, desc, logo });
    }
    renderPartners();
    openPartnerAdmin();
    saveAllToLocalStorage();
    showToast('Партнёр сохранён');
}

function exportPartnersJSON() {
    const data = PARTNERS.map(p => ({ ...p, logo: p.logo.startsWith('data:') ? '🤝' : p.logo }));
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'partners.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('partners.json скачан');
}

function partnerDelete(id) {
    if (!confirm('Удалить партнёра?')) return;
    PARTNERS = PARTNERS.filter(x => x.id !== id);
    renderPartners();
    openPartnerAdmin();
    saveAllToLocalStorage();
    showToast('Партнёр удалён');
}

// ===== Privacy Policy =====
function openPrivacy() {
    openModal(`
        <h3 style="margin-bottom:16px">Политика конфиденциальности</h3>
        <div style="text-align:left;line-height:1.7;font-size:14px;max-height:60vh;overflow-y:auto;padding-right:8px">
            <p><strong>1. Общие положения</strong></p>
            <p>Настоящая политика обработки персональных данных составлена в соответствии с требованиями Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных» и определяет порядок обработки персональных данных и меры по обеспечению безопасности персональных данных.</p>

            <p style="margin-top:16px"><strong>2. Какие данные собираются</strong></p>
            <p>На сайте могут быть собраны следующие персональные данные: имя, номер телефона, адрес электронной почты. Эти данные предоставляются пользователем добровольно при заполнении форм на сайте (в том числе в административной панели).</p>

            <p style="margin-top:16px"><strong>3. Цели обработки данных</strong></p>
            <p>Персональные данные обрабатываются с целью: информирования о деятельности федерации, записи на тренировки и турниры, оформления заказов, обратной связи с пользователями.</p>

            <p style="margin-top:16px"><strong>4. Правовые основания</strong></p>
            <p>Обработка персональных данных осуществляется на основе согласия пользователя, предоставляемого при заполнении форм на сайте.</p>

            <p style="margin-top:16px"><strong>5. Хранение и защита данных</strong></p>
            <p>Персональные данные хранятся на территории Российской Федерации. Принимаются необходимые организационные и технические меры для защиты данных от несанкционированного доступа.</p>

            <p style="margin-top:16px"><strong>6. Сроки обработки</strong></p>
            <p>Персональные данные обрабатываются до момента достижения целей обработки либо до отзыва согласия пользователем.</p>

            <p style="margin-top:16px"><strong>7. Права пользователя</strong></p>
            <p>Пользователь имеет право на получение информации о своих персональных данных, их уточнение, блокирование или уничтожение, а также на отзыв согласия на обработку.</p>

            <p style="margin-top:16px"><strong>8. Контакты</strong></p>
            <p>По вопросам, связанным с обработкой персональных данных, можно обращаться по телефону: <a href="tel:+78461234567" style="color:var(--ocean)">+7 (846) 123-45-67</a> или email: <a href="mailto:info@beachtennis63.ru" style="color:var(--ocean)">info@beachtennis63.ru</a>.</p>
        </div>
        <button class="btn btn--primary" onclick="closeModal()" style="width:100%;margin-top:16px">Закрыть</button>
    `);
}

// ===== Render all =====
function renderAll() {
    renderPartners();
    renderGallery();
    renderCenters();
    renderNews();
    renderTournaments();
    renderCoaches();
    renderShop('new');
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
    loadData();

    const statsEl = $('.hero__stats');
    if (statsEl) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) { animateCounters(); observer.disconnect(); }
            });
        }, { threshold: 0.5 });
        observer.observe(statsEl);
    }
});
