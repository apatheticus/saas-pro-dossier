// SaaS Pro: sets the theme on the demo pages before the first paint (the kits, the component cards,
// the specimen cards and the Reference Sheet). The Brand Book carries the same few lines inline.
//   ?theme=dark or ?theme=light in the address wins, then the last choice made with a theme switch, then light.
// An app does not need this file. Set data-theme="dark" on html, or on a wrapper, yourself.
(function () {
  var read = function () {
    var t = null;
    try { t = new URLSearchParams(location.search).get('theme') || localStorage.getItem('sp-theme'); } catch (e) {}
    return t === 'dark' ? 'dark' : 'light';
  };
  var apply = function (t) { document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light'); };
  apply(read());
  window.SPTheme = {
    get: function () { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; },
    set: function (t) {
      apply(t);
      try { localStorage.setItem('sp-theme', window.SPTheme.get()); } catch (e) {}
      try { window.dispatchEvent(new CustomEvent('sp-theme', { detail: window.SPTheme.get() })); } catch (e) {}
    },
  };
})();
