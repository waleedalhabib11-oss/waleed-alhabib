(function () {
  if (document.querySelector('.avc-demo-bar')) return;
  var bar = document.createElement('div');
  bar.className = 'avc-demo-bar';
  bar.innerHTML =
    '<span>قالب تجريبي — ليس موقع عميل حقيقي</span>' +
    '<a href="../../portfolio.html">عودة إلى أعمال AVC</a>' +
    '<a href="../../request.html">اطلب قالبًا مشابهًا</a>';
  document.body.classList.add('avc-demo-pad');
  document.body.insertBefore(bar, document.body.firstChild);
})();