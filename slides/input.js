document.addEventListener('keydown', (e) => {
    const slide2 = document.getElementById('slide-2');
    if (!slide2.classList.contains('active')) return;
    const keyEl = document.querySelector(`.key[data-code="${e.code}"]`);
    if(keyEl) keyEl.classList.add('active');
});

document.addEventListener('keyup', (e) => {
    const slide2 = document.getElementById('slide-2');
    if (!slide2.classList.contains('active')) return;
    const keyEl = document.querySelector(`.key[data-code="${e.code}"]`);
    if(keyEl) keyEl.classList.remove('active');
});

const mLeft = document.getElementById('m-left');
const mRight = document.getElementById('m-right');
const mWheel = document.getElementById('m-wheel');

document.addEventListener('mousedown', (e) => {
    const slide2 = document.getElementById('slide-2');
    if (!slide2.classList.contains('active')) return;
    if(e.button === 0) mLeft.classList.add('active');
    if(e.button === 2) mRight.classList.add('active');
});

document.addEventListener('mouseup', () => {
    const slide2 = document.getElementById('slide-2');
    if (!slide2.classList.contains('active')) return;
    mLeft.classList.remove('active');
    mRight.classList.remove('active');
});

document.addEventListener('wheel', () => {
    const slide2 = document.getElementById('slide-2');
    if (!slide2.classList.contains('active')) return;
    mWheel.classList.add('active');
    setTimeout(() => mWheel.classList.remove('active'), 200);
});

document.addEventListener('contextmenu', e => e.preventDefault());
