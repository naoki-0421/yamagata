const button = document.getElementById('ham-btn');

button.addEventListener('click', () => {
    body.classList.toggle("open");
});
// メニューのリンクをクリックしたら閉じる
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        body.classList.remove('open');
    });
});


