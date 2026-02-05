let close = document.getElementById('close');
let searchInput = document.getElementById('searchInput');
let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navbar');

document.getElementById('close').onclick = () =>{
    searchInput.classList.toggle('active');
    navbar.classList.remove('active');
}

document.querySelector('#menu-bar').onclick = () => {
    navbar.classList.toggle('active');
    searchInput.classList.remove('active');
    
};

window.addEventListener('scroll', () =>{
    navbar.classList.remove('active');
    searchInput.classList.remove('active');
});