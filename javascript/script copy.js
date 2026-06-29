const body = document.getElementById('body');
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


//  Q&Aのアコーディオン
for (let i = 1; i <= 6; i++) {
    let question = document.getElementById(`q${i}`);
    question.addEventListener("click", () => {
        question.classList.toggle("open");
    })
}


window.addEventListener('scroll', () => {
    const isWide = window.innerWidth >= 1301;

    if (!isWide) {
        document.body.classList.add('display');
        return;
    }

    document.body.classList.toggle(
        'display',
        window.scrollY >= 1300
    );
});

$('.sp-mv').slick({
    arrows: false,
    dots: false,
    fade: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 1000,
    cssEase: 'linear'
});