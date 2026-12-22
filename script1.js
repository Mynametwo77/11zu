document.addEventListener('DOMContentLoaded', function () {
    var revealElements = document.querySelectorAll('.reveal');
  
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            obs.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      });
  
      revealElements.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealElements.forEach(function (el) {
        el.classList.add('show');
      });
    }
  });
  /* ---------- 返回顶部按钮 ---------- */
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', function () {
  // 往下滚超过 400px 就显示，回到顶部就藏起来
  toTop.classList.toggle('show', window.scrollY > 400);
});

toTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});