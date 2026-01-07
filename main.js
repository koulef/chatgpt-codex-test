/* 編集ポイント
  - 現在の年表示: footerの#year
  - 簡易スクロールオフセット & IntersectionObserverによる表示アニメーション
*/

// 年表示
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

// 内部リンクのスクロールをヘッダー高さ分だけオフセットして滑らかにスクロール
(function () {
  function offsetScrollTo(target) {
    const header = document.querySelector('.site-header');
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const rect = target.getBoundingClientRect();
    const offsetTop = window.scrollY + rect.top - headerHeight - 12; // 余白
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('a[href^="#"]');
    if (!el) return;
    const href = el.getAttribute('href');
    if (href === '#' || href === '') return;
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      offsetScrollTo(target);
    }
  });
})();

// IntersectionObserverで要素が画面に入ったら.in-viewを付与（簡易アニメ）
(function () {
  if (!('IntersectionObserver' in window)) {
    // フォールバックで即時表示
    document.querySelectorAll('.card').forEach(el => el.classList.add('in-view'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -8% 0px',
    threshold: 0.08
  });

  document.querySelectorAll('.card').forEach(el => io.observe(el));
})();
