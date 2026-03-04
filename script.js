//анимация плавного выхода меню и захода и анимация крестика оверфлов при открытом меню
const burgerButton = document.querySelector('.burger');
const menu = document.querySelector('.burger-menu');
const firstLine = document.querySelector('.burger-line-first');
const secondLine = document.querySelector('.burger-line');


burgerButton.addEventListener('click', () => {
    const isChangeButton = menu.classList.toggle("burger-menu-show");
    if (isChangeButton) {
        firstLine.classList.add('close');
        secondLine.classList.add('close');
        burgerButton.style.gap = "0px";
        document.body.style.overflow = 'hidden';

    } else {
        firstLine.classList.remove('close');
        secondLine.classList.remove('close');
        burgerButton.style.gap = "6px";
        document.body.style.overflow = '';
    }
});

//плавный скролл до середины секции about me
const sectionAbout = document.querySelector('.about-me');
const scroll = document.querySelector('.text-scroll').addEventListener('click', () => {
    sectionAbout.scrollIntoView({ behavior: 'smooth', block: "center" });
});

//открытие и закрытие модального окна по крестику и оверлею 
const overlay = document.querySelector('.overlay');
const modalWindow = document.querySelector('.modal-window');
const closignSign = document.querySelector('.close-form');


function closeModal() {
    overlay.style.display = "none";
    modalWindow.style.display = 'none';
    document.body.style.overflow = '';
}
function openModal() {
    overlay.style.display = "block";
    modalWindow.style.display = 'flex';
    document.body.style.overflow = 'hidden';

}
overlay.addEventListener('click', () => {
    closeModal();
});
closignSign.addEventListener('click', () => {
    closeModal();
})

const buttonsSectionsPrice = document.querySelectorAll('.down-sector button').forEach(button => button.addEventListener('click', () => openModal()));
const buttonFaq = document.querySelector('.form button').addEventListener('click', () => openModal());

//аккордион

const itemsAccordions = document.querySelectorAll('.item-wrapper');
document.addEventListener('DOMContentLoaded', () => {
    const index = localStorage.getItem('faq-open');
    if (index) {
        itemsAccordions.item(index).classList.add('actives');
        itemsAccordions.item(index).querySelector('p').classList.add('active');

    }
});


document.querySelectorAll('.flex-h3-div').item(0).closest('.item-wrapper').querySelector('p').classList.add('active');
document.querySelectorAll('.flex-h3-div').item(0).closest('.item-wrapper').classList.toggle('actives');
let prev = 0;
let current = 0;
const itemAccordion = document.querySelectorAll('.flex-h3-div').forEach((answer, i) => answer.addEventListener('click', () => {
    prev = current;
    current = i;

    answer.closest('.item-wrapper').querySelector('p').classList.toggle('active');
    answer.closest('.item-wrapper').classList.toggle('actives');

    localStorage.setItem("faq-open", i);
    if (prev != current) {

        const prevItem = document.querySelectorAll('.item-wrapper').item(prev);
        prevItem.closest('.item-wrapper').querySelector('p').classList.remove('active');
        prevItem.closest('.item-wrapper').classList.remove('actives');

    }

}));

//слайдер
let position = 0;
let scrolledInterval = null;
const leftSideHover = document.querySelector('.left-side-slider');
const rightSideHover = document.querySelector('.right-side-slider');
const trackSlider = document.querySelector('.track-slider');

rightSideHover.addEventListener('mouseenter', () => {
    scrolledInterval = setInterval(() => {
        checkRightborderWindow()
        position += 5;

        trackSlider.style.transform = `translateX(+${position}px)`;
    }, 16)

});

leftSideHover.addEventListener('mouseenter', () => {
    scrolledInterval = setInterval(() => {
        checkLefttborderWindow()
        position -= 5;

        trackSlider.style.transform = `translateX(+${position}px)`;
    }, 16)

});
function checkRightborderWindow() {
    if (trackSlider.getBoundingClientRect().right > window.innerWidth) {
        position -= 20;
    }
}

function checkLefttborderWindow() {
    if (trackSlider.getBoundingClientRect().left < 0) {
        position += 5;
    }
}

rightSideHover.addEventListener('mouseleave', () => {
    clearInterval(scrolledInterval);
});

leftSideHover.addEventListener('mouseleave', () => {
    clearInterval(scrolledInterval);
});

let events = null;

trackSlider.addEventListener('touchstart', (e) => { events = e });

trackSlider.addEventListener('touchmove', (e) => {
    if (events) {
        if (events.touches[0].pageX < e.touches[0].pageX) {
            console.log('right side', trackSlider.getBoundingClientRect());
            checkRightborderWindow()
            position = events.touches[0].pageX  -  e.touches[0].pageX;
            trackSlider.style.transform = `translateX(+${position}px)`;
        }
        if (events.touches[0].pageX > e.touches[0].pageX) {
            console.log('left side', trackSlider.getBoundingClientRect());
            checkLefttborderWindow()
            position = events.touches[0].pageX - e.touches[0].pageX;
            trackSlider.style.transform = `translateX(+${position}px)`;

        }
    }
});

trackSlider.addEventListener('touchend', () => {
    events = null;
});


