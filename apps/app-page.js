// 앱 소개 페이지(apps/*.html) 공통 동작
// 휴대폰·태블릿에서는 Windows 설치 파일을 받아도 쓸 수 없으니 누를 수 없는 "PC 전용" 표시로 바꿈
(function () {
    var isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); // 아이패드
    if (!isMobile) return;
    document.querySelectorAll('.get-dl').forEach(function (a) {
        var label = document.createElement('span');
        label.className = 'get get-dl is-static';
        label.textContent = 'PC 전용';
        a.replaceWith(label);
    });
    document.querySelectorAll('.ver-note').forEach(function (n) { n.remove(); });
})();

// 화면 사진을 누르면 그 자리에서 크게 보기. 아무 곳이나 누르거나 Esc로 닫힘
(function () {
    var box = document.querySelector('.lightbox');
    if (!box || typeof box.showModal !== 'function') return; // 지원 안 하면 그냥 사진 링크로 열림
    var big = box.querySelector('img');
    var opener = null;
    document.querySelectorAll('a.zoom').forEach(function (a) {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            opener = a;
            var thumb = a.querySelector('img');
            big.src = a.href;
            big.alt = thumb.alt;
            document.documentElement.classList.add('no-scroll');
            box.showModal();
        });
    });
    box.addEventListener('click', function () {
        box.close();   // 큰 사진을 포함해 아무 곳이나 누르면 닫힘
    });
    box.addEventListener('close', function () {
        document.documentElement.classList.remove('no-scroll');
        if (opener) opener.focus();
    });
})();
