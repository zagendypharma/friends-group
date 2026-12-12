// تجريبي (Experimental): إظهار الزر العائم «اطلب دلوقتي» بعد التمرير قليلًا.
// لحذفه: احذف هذا الملف ووسم <script> في index.html وعنصر .float-order وقسمه في style.css.
(function () {
  var btn = document.getElementById("floatOrder");
  if (!btn) return;
  function onScroll() {
    if (window.scrollY > 320) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
