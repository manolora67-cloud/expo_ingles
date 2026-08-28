// Click a mind-map box to zoom it in for easier reading; click it again
// (or click a different box) to shrink it back. Only one box is zoomed
// at a time. Works on both the desktop cross layout and the mobile
// stacked layout, since it's a pure CSS transform (no layout math).
(function () {
  function init() {
    var nodes = document.querySelectorAll('.mindmap .node');
    nodes.forEach(function (node) {
      node.addEventListener('click', function () {
        var wasZoomed = node.classList.contains('zoomed');
        nodes.forEach(function (n) { n.classList.remove('zoomed'); });
        if (!wasZoomed) node.classList.add('zoomed');
      });
    });
  }
  document.addEventListener('DOMContentLoaded', init);
})();
