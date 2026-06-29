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

// 予約、トップボタンのメインビジュアルに重なるの回避
window.addEventListener('scroll', () => {
    const isWide = window.innerWidth >= 1301;

    if (!isWide) {
        document.body.classList.add('display');
        return;
    }

    document.body.classList.toggle(
        'display',
        window.scrollY >= 750
    );
});
// 画像スクロール初期位置
window.addEventListener("load", () => {
    const wrapper = document.querySelector("#map .wrapper");
    const img = document.querySelector("#map .map-image");

    // 画像の中央を表示する
    wrapper.scrollLeft = (img.scrollWidth - wrapper.clientWidth) / 2;
});
// モバイル版メインビジュアルスライドショー
$('.sp-mv').slick({
    arrows: false,
    dots: false,
    fade: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 1000,
    cssEase: 'linear'
});

//モバイル版画像の処理
const spots = document.querySelectorAll('#map [id^="spot"]');
const map = document.querySelector('#map');

// ピンをクリックしたとき
spots.forEach(el => {
    el.addEventListener('click', (e) => {

        const isAlreadyOpen = el.classList.contains('is-open');

        // 一旦全部閉じる
        spots.forEach(item => item.classList.remove('is-open'));

        // トグル動作
        if (!isAlreadyOpen) {
            el.classList.add('is-open');
        }

        e.stopPropagation();
    });
});

// マップの空白クリックで全部閉じる
map.addEventListener('click', () => {
    spots.forEach(item => item.classList.remove('is-open'));
});

