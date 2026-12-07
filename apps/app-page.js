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

// 사용 설명서: 주소의 #장 · #소제목으로 오면 그 장을 펼쳐서 보여 줌, 모두 펼치기/접기
(function () {
    function openFor(hash) {
        if (!hash || hash.length < 2) return;
        var el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (!el) return;
        var ch = el.closest('details.ch');
        if (ch) ch.open = true;
        el.scrollIntoView({ block: 'start' });
    }
    document.querySelectorAll('.manual a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function () { setTimeout(function () { openFor(a.getAttribute('href')); }, 0); });
    });
    document.querySelectorAll('.manual [data-all]').forEach(function (b) {
        b.addEventListener('click', function () {
            var on = b.getAttribute('data-all') === 'open';
            document.querySelectorAll('.manual details.ch').forEach(function (d) { d.open = on; });
        });
    });
    window.addEventListener('hashchange', function () { openFor(location.hash); });
    openFor(location.hash);
})();

// 사용 설명서를 따로 뗀 앱(서서니 노트): 예전 주소(소개 페이지#manual, #장 이름)로 들어오면 설명서 페이지로 보냄
// 앱의 「…」 → 도움말 → 사용 설명서가 소개 페이지#manual을 열기 때문 (data-manual은 맨 위 사용 설명서 버튼에 있음)
(function () {
    var m = document.querySelector('[data-manual]');
    if (!m || location.hash.length < 2) return;
    var id = decodeURIComponent(location.hash.slice(1));
    if (id === 'manual') location.replace(m.getAttribute('data-manual'));
    else if (!document.getElementById(id)) location.replace(m.getAttribute('data-manual') + location.hash);
})();
