const toggle = document.querySelector('.dropdown-toggle');
const menu = document.querySelector('.dropdown-menu');

toggle.addEventListener('click', (e) => {
    e.preventDefault();
    menu.classList.toggle('open');
});

// Stänger menyn om man klickar utanför
document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
        menu.classList.remove('open');
    }
});