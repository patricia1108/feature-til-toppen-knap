const toTop = document.getElementById('toTop');
const toTopBtn = document.getElementById('toTopBtn');

const toggleButtonVisibility = () => {
    const show = window.scrollY > 250;
    toTop.classList.toggle('visible', show);
};

const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.addEventListener('scroll', toggleButtonVisibility);
toTopBtn.addEventListener('click', scrollToTop);

toggleButtonVisibility();
