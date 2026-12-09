const openAsideBtn = document.getElementById('openAsideBtn');
const closeAsideBtn = document.getElementById('closeAsideBtn');
const resetAsideBtn = document.getElementById('resetAsideBtn');
const asideMenu = document.getElementById('asideMenu');
const asideOverlay = document.getElementById('asideOverlay');
const asideSelects = document.querySelectorAll('.aside-input');

openAsideBtn.onclick = () => {
    asideMenu.classList.add('open');
    asideOverlay.classList.add('open');
};

closeAsideBtn.onclick = () => {
    asideMenu.classList.remove('open');
    asideOverlay.classList.remove('open');
};

asideOverlay.onclick = closeAsideBtn.onclick;

resetAsideBtn.onclick = () => {
    asideSelects.forEach(select => {
        select.selectedIndex = 0;
        select.classList.remove('selected');
    });
};

asideSelects.forEach(select => {
    select.addEventListener('change', function() {
        if (this.value !== "") {
            this.classList.add('selected');
        } else {
            this.classList.remove('selected');
        }
    });
});

const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

document.getElementById('nextSlide').onclick = () => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
};

document.getElementById('prevSlide').onclick = () => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
};

const directionsGrid = document.getElementById('directionsGrid');
function checkGridStack() {
    if (window.innerWidth <= 960) {
        directionsGrid.classList.add('stacked');
    } else {
        directionsGrid.classList.remove('stacked');
    }
}
window.addEventListener('resize', checkGridStack);
checkGridStack();

const reviewsData = [
    [
        { text: "«Ездили с друзьями на Ладожские шхеры. Всё продумано до мелочей: от трансфера до вкусного ужина у костра. Идеальный способ отдохнуть от города!»", name: "Алексей", age: "28 лет" },
        { text: "«Впервые встала на сап и очень боялась, но инструктор всё понятно объяснил. Снаряжение новое, маршрут живописный. Спасибо за эмоции!»", name: "Мария", age: "24 года" },
        { text: "«Отличная организация отдыха под ключ. Не нужно ни о чём беспокоиться — просто расслабляешься. Обязательно поеду с вами ещё раз.»", name: "Михаил", age: "32 года" }
    ],
    [
        { text: "«Брали тур по Вуоксе всей семьей с детьми 8 и 11 лет. Рафты широкие и устойчивые, жилеты подобрали идеально по размеру. Дети в полном восторге!»", name: "Екатерина", age: "36 лет" },
        { text: "«Вечерний сап-бординг превзошел все ожидания. Зеркальная вода, золотой закат и классные кадры от гида на память. Идеальный способ сбросить напряжение.»", name: "Дмитрий", age: "26 лет" },
        { text: "«Маршрут с порогами дал мощный заряд адреналина! Инструкторы — профессионалы своего дела: поставили технику гребли и страховали на каждом участке.»", name: "Артём", age: "30 лет" }
    ],
    [
        { text: "«Природа реки Оредеж завораживает: красные песчаные обрывы и чистейший сосновый воздух. Темп сплава комфортный, никто не выбивался из сил.»", name: "Аля", age: "25 лет" },
        { text: "«Приятно удивило качество инвентаря: байдарки новенькие, весла легкие, а палатки и спальники сухие и теплые. Организаторы не экономят на безопасности и комфорте.»", name: "Иван", age: "26 лет" },
        { text: "«Поехала в тур одна и немного волновалась, но в группе сразу сложилась душевная атмосфера. Уютный вечер у костра под гитару запомнятся надолго.»", name: "Полина", age: "22 года" }
    ],
    [
        { text: "«Никогда раньше не сидел в каяке, но научился держать баланс буквально за полчаса. Гид терпеливо подсказывал, как правильно грести без лишней нагрузки на спину.»", name: "Роман", age: "29 лет" },
        { text: "«Поехали вдвоем на Ладогу на выходные. Ночевка в палатке на уединенном острове и утренний кофе с видом на бескрайнюю водную гладь — это восторг.»", name: "Владислав", age: "25 лет" },
        { text: "«Отдельная благодарность за организацию питания: сытный горячий плов на костре и свежесваренный кофе посреди дикой природы.»", name: "Елена", age: "31 год" }
    ],
    [
        { text: "«Устроили корпоративный выезд на байдарках на целый день. Отличная командная перезагрузка: сплотились, надышались сосновым воздухом и устроили мини-гонку!»", name: "Максим", age: "25 лет" },
        { text: "«Ездила ради красивых кадров и ни капли не пожалела! Инструктор показал скрытые ладожские бухты, куда на моторке не зайти. Зеркальная вода, отражение скал и полный покой.»", name: "Дарья", age: "23 года" },
        { text: "«Очень удобный формат без лишних хлопот: встретили на вокзале, довезли на микроавтобусе и сразу выдали сухую чистую экипировку. Никаких забот о тяжелых вещах.»", name: "Артем", age: "22 года" }
    ]
];

const reviewsList = document.getElementById('reviewsList');
const dots = document.querySelectorAll('.dot');

function renderReviews(page) {
    reviewsList.innerHTML = reviewsData[page].map(item => `
        <article class="review-card">
            <p class="review-text">${item.text}</p>
            <div class="review-user">
                <img src="assets/avatar.svg" alt="${item.name}" class="review-avatar">
                <div>
                    <strong>${item.name}</strong>
                    <span>${item.age}</span>
                </div>
            </div>
        </article>
    `).join('');
}

dots.forEach(dot => {
    dot.onclick = () => {
        dots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        renderReviews(Number(dot.dataset.page));
    };
});

renderReviews(0);
