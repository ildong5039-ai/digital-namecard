// 다크/라이트 모드 토글 (선택값은 localStorage에 저장)
(function () {
  var root = document.documentElement;
  var button = document.getElementById('themeToggle');

  button.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
})();
