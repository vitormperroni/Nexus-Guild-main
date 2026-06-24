const menuMobile = document.querySelector('.menu-mobile');
const menu = document.querySelector('.menu');

menuMobile.addEventListener('click', () => {
    menu.classList.toggle('active');
});

const dropdowns = document.querySelectorAll('.dropdown');
dropdowns.forEach(dropdown => {
    dropdown.addEventListener('click', (event) => {
        if(window.innerWidth <= 768){
            event.stopPropagation();
            const submenu = dropdown.querySelector('.submenu');
            submenu.classList.toggle('active');
        }
    });
});