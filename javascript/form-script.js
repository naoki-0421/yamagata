const cancel = document.getElementById('cancel');
const cancelflg = document.getElementById('cancel-box') 


// フォームアコーディオン
cancel.addEventListener('click',() => {
    cancelflg.classList.toggle('open');
})

