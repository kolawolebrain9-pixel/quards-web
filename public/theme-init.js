/**
 * Early theme bootstrap script (loaded synchronously in index.html <head>).
 * Reads the saved theme from localStorage and sets `data-theme` on <html>
 * before the first paint so users never see a flash of the wrong color scheme.
 * Falls back to 'dark' if nothing is saved or if storage access is blocked.
 */
(function () {
  try {
    var saved = localStorage.getItem('quards-theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.dataset.theme = theme;
  } catch (_) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
