const openAsideBtn = document.getElementById('openAsideBtn');
const openFilterBtn = document.getElementById('openFilterBtn');
const closeAsideBtn = document.getElementById('closeAsideBtn');
const resetAsideBtn = document.getElementById('resetAsideBtn');
const asideMenu = document.getElementById('asideMenu');
const asideOverlay = document.getElementById('asideOverlay');
const asideTitle = document.getElementById('asideTitle');
const asideSelects = document.querySelectorAll('.aside-input');

openAsideBtn.onclick = () => {
    asideTitle.textContent = 'Подбор маршрута';
    asideMenu.classList.add('open');
    asideOverlay.classList.add('open');
};

openFilterBtn.onclick = () => {
    asideTitle.textContent = 'Настройка фильтров';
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
