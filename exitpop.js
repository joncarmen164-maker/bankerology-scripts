(function() {

  var COOLDOWN_HOURS   = 24;
  var MOBILE_SCROLL_PX = 80;
  var MOBILE_SCROLL_MS = 300;
  var shown      = false;
  var engaged    = false;
  var widgetInit = false;

  function hasSeenRecently() {
    try {
      var ts = localStorage.getItem('bk_exit_seen');
      if (!ts) return false;
      return (Date.now() - parseInt(ts, 10)) / 3600000 < COOLDOWN_HOURS;
    } catch(e) { return false; }
  }

  function markSeen() {
    try { localStorage.setItem('bk_exit_seen', Date.now()); } catch(e) {}
  }

  function closeExitPop() {
    var backdrop = document.getElementById('bk-exit-backdrop');
    if (backdrop) backdrop.classList.remove('bk-open');
    document.body.style.overflow = '';
  }

  function buildModal() {
    if (document.getElementById('bk-exit-backdrop')) return;

    var backdrop = document.createElement('div');
    backdrop.id = 'bk-exit-backdrop';
    backdrop.innerHTML =
      '<div id="bk-exit-modal">' +
        '<div id="bk-exit-header">' +
          '<div>' +
            '<p class="bk-title">Before you go</p>' +
            '<p class="bk-sub">These companies offer great CD Rates!</p>' +
          '</div>' +
          '<button id="bk-exit-close" aria-label="Close">&#x2715;</button>' +
        '</div>' +
        '<div id="bk-exit-body">' +
          '<div id="qsExitWidgetContainer"></div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    document.getElementById('bk-exit-close').addEventListener('click', closeExitPop);
    backdrop.addEventListener('click', function(e) {
      if (e.target === backdrop) closeExitPop();
    });
  }

  function showExitPop() {
    if (shown || engaged || hasSeenRecently()) return;
    shown = true;
    markSeen();
    var backdrop = document.getElementById('bk-exit-backdrop');
    if (!backdrop) return;
    backdrop.classList.add('bk-open');
    document.body.style.overflow = 'hidden';
    if (!widgetInit) initWidget();
  }

  function initWidget() {
    widgetInit = true;
    var trnid = new URLSearchParams(location.search).get('param2') || '';
    var cfg = {
      "src": "692777",
      "var1": "",
      "trn_id": trnid,
      "rp": "3",
      "inventorytype": "valueprops3_cd-incontent",
      "var2": "", "var3": "",
      "zipcode": "",
      "all_products": "1"
    };
    if (typeof sh !== 'undefined') {
      sh.initialize(cfg, "qsExitWidgetContainer");
    } else {
      var s = document.createElement('script');
      s.src = 'https://offers.quinstreet.com/js/sh.js';
      s.onload = function() {
        if (typeof sh !== 'undefined') sh.initialize(cfg, "qsExitWidgetContainer");
      };
      document.head.appendChild(s);
    }
  }

  document.addEventListener('click', function(e) {
    var el = e.target.closest('a');
    if (!el) return;
    var isArticleNav = (
      el.hostname === location.hostname &&
      /\/article\//i.test(el.pathname)
    );
    if (!isArticleNav) engaged = true;
  }, true);

  document.addEventListener('click', function(e) {
    var container = document.getElementById('qsWidgetContainer');
    if (container && container.contains(e.target)) engaged = true;
  }, true);

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeExitPop();
  });

  var isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

  if (!isMobile) {
    document.addEventListener('mouseleave', function(e) {
      if (e.clientY <= 5) showExitPop();
    });
  }

  if (isMobile) {
    var lastScrollY = window.scrollY;
    var lastScrollTime = Date.now();
    window.addEventListener('scroll', function() {
      var now = Date.now();
      var currentY = window.scrollY;
      var delta = lastScrollY - currentY;
      var elapsed = now - lastScrollTime;
      if (delta > MOBILE_SCROLL_PX && elapsed < MOBILE_SCROLL_MS) showExitPop();
      lastScrollY = currentY;
      lastScrollTime = now;
    }, { passive: true });

    history.pushState({ bkExitPop: true }, '');
    window.addEventListener('popstate', function() {
      if (!shown && !engaged && !hasSeenRecently()) {
        showExitPop();
        history.pushState({ bkExitPop: true }, '');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      setTimeout(buildModal, 500);
    });
  } else {
    setTimeout(buildModal, 500);
  }

})();
```

Once you've committed that, visit this URL to confirm it looks like raw JavaScript and nothing else:
```
https://cdn.jsdelivr.net/gh/joncarmen164-maker/bankerology-scripts@main/exitpop.js
