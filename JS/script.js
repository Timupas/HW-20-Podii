const galleryEl = document.querySelector('.gallery')

// const scrollVal = 320;

window.addEventListener('keydown', (event) => {
    if (event.code === 'ArrowRight') {
        galleryEl.scrollBy({left:320, behavior: "smooth"})
    }
    else if (event.code === 'ArrowLeft') {
        galleryEl.scrollBy({left:-320, behavior: "smooth"})
    }
})

//2 Напиши скрипт створення і очищення колекції елементів. Користувач вводить кількість елементів в input і натискає кнопку Створити, після чого рендериться колекція. При натисканні на кнопку Очистити, колекція елементів очищається.
// Створи функцію createBoxes(amount), яка приймає 1 параметр amount — число. Функція створює стільки div, скільки вказано в amount і додає їх в div#boxes.
// Кожен створений div:
// Має випадковий rgb колір фону
// Розміри найпершого div — 30px на 30px
// Кожен наступний div після першого, повинен бути ширше і вище попереднього на 10px
// Створи функцію destroyBoxes(), яка очищає div#boxes.

const inpEl = document.querySelector('input');

const renderBtnEl = document.querySelector('[data-action="render"]');

const destroyBtnEl = document.querySelector('[data-action="destroy"]');

const boxesEl = document.querySelector('#boxes');

function randomRgb() {
        const r = Math.round(Math.random() * (255 - 1) + 1);

        const g = Math.round(Math.random() * (255 - 1) + 1);
    
        const b = Math.round(Math.random() * (255 - 1) + 1);
        return `rgb(${r}, ${g}, ${b})`;
}

function createBoxes(amount) {
    let sizeBox = 30;
    const box = [];
    for (let i = 1; i <= amount; i += 1) {
        const boxEl = document.createElement('div');
        boxEl.style.backgroundColor = randomRgb();
        boxEl.style.width = sizeBox + 'px';
        boxEl.style.height = sizeBox + 'px';
        box.push(boxEl);
        sizeBox += 10;
    }
    boxesEl.append(...box);
}

renderBtnEl.addEventListener('click', () => {
    const value = Number(inpEl.value);
    if (value > 0) {
        createBoxes(value);
    }
})

destroyBtnEl.addEventListener('click', destroyBoxes)

function destroyBoxes() {
    boxesEl.innerHTML = '';
    inpEl.value = '';
}