/* 全ページ共通のヘッダー
   使い方：<body> の直後に
   <script src="(サイトの一番上までの道)assets/site-header.js"
           data-page="works"            ← 今いる場所（works / exhibitions / proposals / painter / profile / games / contact / top）
           data-links="Statement>#statement|Gallery>#gallery"  ← 真ん中に出す項目（無ければサイトの主な項目）
           data-scope="painter"         ← メニューをペインター関連だけに絞るとき
           data-hero></script>          ← 一番上では背景を透かすとき
   古いヘッダーには data-old-nav を付けると隠れます。 */
(function () {
  var s = document.currentScript;
  if (!s || document.getElementById('site-head')) return;
  var root = new URL('..', s.src).href;
  var d = s.dataset;
  var page = d.page || '';
  var painterOnly = d.scope === 'painter';

  var SITE = [
    ['works', 'Works', '作品', 'works/works.html'],
    ['exhibitions', 'Exhibitions', '展示記録', 'exhibition/ex.html'],
    ['proposals', 'Proposals', '企画提案', 'pp/proposals.html'],
    ['painter', 'Painter', '画家として', 'index-painter.html'],
    ['profile', 'Profile', 'プロフィール', 'index-profile.html']
  ];
  var EXTRA = [['games', 'Games', 'ゲーム', 'game/g.html']];
  var LABEL = { works: 'Works', exhibitions: 'Exhibitions', proposals: 'Proposals', painter: 'Painter', profile: 'Profile', games: 'Games', contact: 'Contact' };
  var HOME = {}; SITE.concat(EXTRA).forEach(function (x) { HOME[x[0]] = x[3]; });

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function abs(h) { return /^(#|https?:|mailto:|\/)/.test(h) ? h : root + h; }
  /* 目次の英語の項目に添える日本語（ページで変えたいときは data-links に「英語~日本語>#行き先」と書く） */
  var JA = {
    'Statement': 'ステートメント', 'Timeline': '年譜', 'Works': '作品', 'Concept': 'コンセプト', 'Gallery': 'ギャラリー',
    'Visit': '来場案内', 'Thread': '糸', 'Story': '物語', 'Room': '部屋', 'Making': '制作', 'Field Notes': '踏査記録',
    'Profile': 'プロフィール', 'News': 'お知らせ', 'Career': '経歴', 'Walk': '歩く', 'Vertical': '垂直', 'Threshold': '境界',
    'Specimens': '標本', 'Site Plan': '配置図', 'Site': '敷地', 'Route': '行程', 'Red & Blue': '赤と青', 'Proposal': '提案',
    'Prologue': '序章', 'Process': '工程', 'Plates': '図版', 'Plants': '植物', 'Plan': '計画', 'Overview': '概要',
    'October': '十月', 'Nagano 1F': '長野 1階', 'Nagano 3F': '長野 3階', 'Ginza': '銀座', 'Mirror': '鏡', 'Mimicry': '擬態',
    'Material': '素材', 'Lobby': 'ロビー', 'Landscapes': '風景', 'Insects': '昆虫', 'Animals': '動物', 'Horizon': '地平',
    'Gallery 1F': 'ギャラリー 1階', 'Film': '映像', 'Fieldnotes': '調査記録', 'Days': '日ごとの記録', 'Archives': '資料',
    'Stage': '舞台', 'Programme': '演目', '500×600': '大きさ', 'Work': '作品', 'Record': '記録'
  };
  function isJa(t) { return /[\u3000-\u9fff]/.test(t); }

  var own = (d.links || '').split('|').filter(Boolean).map(function (p) {
    var i = p.lastIndexOf('>'), t = p.slice(0, i).trim(), j = t.indexOf('~');
    var ja = j > -1 ? t.slice(j + 1).trim() : (JA[t] || '');
    if (j > -1) t = t.slice(0, j).trim();
    return { t: t, h: p.slice(i + 1).trim(), ja: isJa(t) ? '' : ja };
  });
  var center = own.length ? own : SITE.map(function (x) { return { t: x[1], h: root + x[3], ja: x[2], cur: x[0] === page }; });

  var css = [
    '[data-old-nav]{display:none!important}',
    'html{scroll-padding-top:88px}',
    '#site-head{--sh-fg:#ece6da;--sh-mute:#a39b8f;--sh-line:rgba(236,230,218,.12);--sh-ease:cubic-bezier(.22,.61,.36,1);position:fixed;top:0;left:0;right:0;z-index:1000;height:72px;box-sizing:border-box;display:flex;align-items:center;gap:28px;padding:0 clamp(18px,4vw,56px);margin:0;font:400 12px/1 "Cormorant Garamond","Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif;color:var(--sh-fg);background:rgba(17,16,15,.9);-webkit-backdrop-filter:blur(14px) saturate(1.1);backdrop-filter:blur(14px) saturate(1.1);border-bottom:1px solid var(--sh-line);transition:background-color .5s var(--sh-ease),border-color .5s ease,transform .45s var(--sh-ease);text-align:left;letter-spacing:0}',
    '#site-head *{box-sizing:border-box;margin:0;padding:0;font:inherit;color:inherit;text-decoration:none;list-style:none;background:none;border:0;text-shadow:none;text-transform:none}',
    '#site-head a,#site-head a:hover,#site-head button,#site-menu a,#site-menu a:hover,#site-menu button{opacity:1}',
    '#site-head.is-clear{background:linear-gradient(rgba(10,9,8,.68),rgba(10,9,8,.5) 72%,rgba(10,9,8,0)) no-repeat padding-box;border-bottom-color:transparent;-webkit-backdrop-filter:none;backdrop-filter:none}',
    '#site-head.is-clear .sh-brand,#site-head.is-clear .sh-links a,#site-head.is-clear .sh-here{color:#f4efe6;text-shadow:0 0 1px rgba(0,0,0,.8),0 1px 8px rgba(0,0,0,.6)}',
    '#site-head .sh-id{display:flex;align-items:center;gap:16px;min-width:0;flex:0 0 auto}',
    '#site-head .sh-brand{font-size:15px;letter-spacing:.34em;text-transform:uppercase;white-space:nowrap;transition:opacity .3s}',
    '#site-head .sh-brand:hover{opacity:.7}',
    '#site-head .sh-here{display:flex;align-items:center;gap:16px;font-size:11px;letter-spacing:.26em;text-transform:uppercase;color:var(--sh-mute);white-space:nowrap;transition:color .3s}',
    '#site-head .sh-here::before{content:"";width:1px;height:14px;background:rgba(236,230,218,.28)}',
    '#site-head a.sh-here:hover{color:var(--sh-fg)}',
    '#site-head .sh-links{flex:1 1 auto;min-width:0;display:flex;justify-content:center;align-items:center;gap:clamp(18px,2.4vw,40px);overflow:visible}',
    '#site-head .sh-links a{position:relative;display:block;padding:8px 0;font-size:11.5px;letter-spacing:.24em;text-transform:uppercase;color:var(--sh-mute);white-space:nowrap;transition:color .3s}',
    '#site-head .sh-links a.ja{font-size:12px;letter-spacing:.14em}',
    /* 日本語は英語の上に出す（下だとカーソルの手や矢印に隠れる） */
    '#site-head .sh-links a .sh-ja{position:absolute;left:50%;bottom:100%;margin-bottom:-4px;font-family:"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif;font-size:10px;line-height:1;letter-spacing:.14em;text-transform:none;color:var(--sh-mute);white-space:nowrap;opacity:0;transform:translate(-50%,3px);transition:opacity .35s ease,transform .45s var(--sh-ease);pointer-events:none}',
    '#site-head.is-clear .sh-links .sh-ja{color:#f4efe6;text-shadow:0 0 2px rgba(0,0,0,.95),0 0 8px rgba(0,0,0,.8)}',
    '#site-head .sh-links a:hover .sh-ja,#site-head .sh-links a:focus-visible .sh-ja,#site-head .sh-links a[aria-current] .sh-ja{opacity:1;transform:translate(-50%,0)}',
    '#site-head .sh-links a:not(:has(.sh-ja))::after{content:"";position:absolute;left:50%;bottom:0;width:14px;height:1px;background:var(--sh-fg);transform:translateX(-50%) scaleX(0);transition:transform .4s var(--sh-ease)}',
    '#site-head .sh-links a:hover,#site-head .sh-links a[aria-current]{color:var(--sh-fg)}',
    '#site-head .sh-links a:hover::after,#site-head .sh-links a[aria-current]::after{transform:translateX(-50%) scaleX(1)}',
    '#site-head .sh-links a:focus-visible{outline:none}#site-head .sh-links a:focus-visible .sh-ja{color:var(--sh-fg)}',
    '#site-head .sh-end{display:flex;align-items:center;gap:22px;flex:0 0 auto;margin-left:auto}',
    '#site-head .sh-contact{display:block;padding:10px 18px;font-size:11px;letter-spacing:.28em;text-transform:uppercase;border:1px solid rgba(236,230,218,.34);border-radius:1px;white-space:nowrap;transition:background-color .35s,color .35s,border-color .35s}',
    '#site-head .sh-contact:hover,#site-head .sh-contact[aria-current]{background:var(--sh-fg);color:#141312;border-color:var(--sh-fg)}',
    '#site-head .sh-menu{display:flex;align-items:center;gap:10px;padding:8px 0;font-size:11px;letter-spacing:.26em;text-transform:uppercase;cursor:pointer;color:var(--sh-fg)}',
    '#site-head .sh-menu i{display:block;width:20px;height:7px;border-top:1px solid currentColor;border-bottom:1px solid currentColor}',
    '#site-head .sh-menu:focus-visible,#site-head a:focus-visible,#site-menu a:focus-visible,#site-menu button:focus-visible{outline:1px solid var(--sh-fg,#ece6da);outline-offset:4px}',
    '#site-head.is-compact .sh-links{visibility:hidden}',
    '@media (max-width:900px){#site-head{height:60px;gap:16px}#site-head .sh-links{display:none}#site-head .sh-contact{display:none}#site-head .sh-brand{font-size:13px;letter-spacing:.28em}html{scroll-padding-top:72px}}',
    '@media (max-width:420px){#site-head .sh-here{display:none}}',
    '#site-menu{position:fixed;inset:0;z-index:1001;display:flex;flex-direction:column;padding:0 clamp(18px,4vw,56px) 40px;background:#100f0e;color:#ece6da;font:400 14px/1.5 "Cormorant Garamond","Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif;overflow-y:auto;opacity:0;visibility:hidden;transition:opacity .4s ease,visibility .4s;text-align:left;letter-spacing:0}',
    '#site-menu *{box-sizing:border-box;margin:0;padding:0;font:inherit;color:inherit;text-decoration:none;list-style:none;background:none;border:0;text-transform:none}',
    '#site-menu.is-open{opacity:1;visibility:visible}',
    '#site-menu .sm-top{display:flex;align-items:center;justify-content:space-between;height:72px;flex:0 0 auto}',
    '#site-menu .sm-brand{font-size:15px;letter-spacing:.34em;text-transform:uppercase}',
    '#site-menu .sm-close{display:flex;align-items:center;gap:10px;font-size:11px;letter-spacing:.26em;text-transform:uppercase;cursor:pointer;padding:8px 0}',
    '#site-menu .sm-close i{position:relative;width:16px;height:16px}',
    '#site-menu .sm-close i::before,#site-menu .sm-close i::after{content:"";position:absolute;left:0;top:50%;width:16px;height:1px;background:currentColor;transform:rotate(45deg)}',
    '#site-menu .sm-close i::after{transform:rotate(-45deg)}',
    '#site-menu .sm-body{display:grid;padding-inline:clamp(0px,4vw,64px)!important;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:48px clamp(32px,6vw,96px);margin:auto 0;padding:40px 0;max-width:1100px;width:100%;align-self:center}',
    '#site-menu h2{font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:#8d867b;padding-bottom:14px;margin-bottom:8px;border-bottom:1px solid rgba(236,230,218,.12)}',
    '#site-menu li a{display:flex;align-items:baseline;gap:16px;padding:12px 0;font-size:clamp(20px,2.4vw,26px);letter-spacing:.12em;border-bottom:1px solid rgba(236,230,218,.06);transition:color .3s,padding-left .4s cubic-bezier(.22,.61,.36,1)}',
    '#site-menu li a small{font-size:12px;letter-spacing:.16em;color:#8d867b}',
    '#site-menu li a:hover{padding-left:8px;color:#fff}',
    '#site-menu li a[aria-current]::after{content:"現在地";margin-left:auto;font-size:10px;letter-spacing:.2em;color:#8d867b}',
    '#site-menu .sm-foot{display:flex;flex-wrap:wrap;gap:12px 32px;align-items:center;font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:#a39b8f;padding-top:24px;border-top:1px solid rgba(236,230,218,.08)}',
    '#site-menu .sm-foot a{border:1px solid rgba(236,230,218,.34);padding:12px 22px;color:#ece6da}',
    '#site-menu .sm-foot a:hover{background:#ece6da;color:#141312}',
    'html.site-menu-open,html.site-menu-open body{overflow:hidden}',
    '@media (max-width:900px){#site-menu .sm-top{height:60px}#site-menu .sm-brand{font-size:13px;letter-spacing:.28em}}',
    '@media (prefers-reduced-motion:reduce){#site-head,#site-head *,#site-menu,#site-menu *{transition:none!important}}'
  ].join('\n');

  if (!document.getElementById('site-head-font')) {
    var f = document.createElement('link');
    f.id = 'site-head-font';
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&display=swap';
    document.head.appendChild(f);
  }
  var st = document.createElement('style');
  st.id = 'site-head-style';
  st.textContent = css;
  document.head.appendChild(st);

  var here = LABEL[page] && page !== 'top'
    ? (HOME[page] ? '<a class="sh-here" href="' + root + HOME[page] + '">' + LABEL[page] + '</a>' : '<span class="sh-here">' + LABEL[page] + '</span>')
    : '';

  var html = '<div id="site-head" role="banner"' + ('hero' in d ? ' class="is-clear"' : '') + '>' +
    '<div class="sh-id"><a class="sh-brand" href="' + root + '" aria-label="Tsuda Shoichi トップページへ">Tsuda Shoichi</a>' + here + '</div>' +
    '<div class="sh-links" role="navigation" aria-label="' + (own.length ? 'このページの目次' : 'サイトの主なページ') + '">' +
    center.map(function (l) {
      return '<a href="' + esc(abs(l.h)) + '"' + (isJa(l.t) ? ' class="ja"' : '') + (l.cur ? ' aria-current="page"' : '') + '>' + esc(l.t) +
        (l.ja ? '<span class="sh-ja" lang="ja">' + esc(l.ja) + '</span>' : '') + '</a>';
    }).join('') + '</div>' +
    '<div class="sh-end"><a class="sh-contact" href="' + root + 'contact.html"' + (page === 'contact' ? ' aria-current="page"' : '') + '>Contact</a>' +
    '<button class="sh-menu" type="button" aria-expanded="false" aria-controls="site-menu"><i aria-hidden="true"></i><span>Menu</span></button></div>' +
    '</div>';
  s.insertAdjacentHTML('afterend', html);

  /* メニュー（全画面） */
  function li(href, en, ja, cur) {
    return '<li><a href="' + esc(href) + '"' + (cur ? ' aria-current="page"' : '') + '>' + esc(en) + (ja ? '<small>' + esc(ja) + '</small>' : '') + '</a></li>';
  }
  var cols = '';
  if (own.length) cols += '<div><h2>' + (painterOnly ? 'Painter' : 'このページ') + '</h2><ul>' + own.map(function (l) { return li(abs(l.h), l.t, l.ja); }).join('') + '</ul></div>';
  if (painterOnly) {
    cols += '<div><h2>Tsuda Shoichi</h2><ul>' + li(root, 'Top', 'トップページ') + li(root + 'contact.html', 'Contact', 'お問い合わせ') + '</ul></div>';
  } else {
    cols += '<div><h2>サイト</h2><ul>' + li(root, 'Top', 'トップページ', page === 'top') +
      SITE.concat(EXTRA).map(function (x) { return li(root + x[3], x[1], x[2], x[0] === page); }).join('') + '</ul></div>';
  }
  var menu = document.createElement('div');
  menu.id = 'site-menu';
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-modal', 'true');
  menu.setAttribute('aria-label', 'メニュー');
  menu.innerHTML = '<div class="sm-top"><a class="sm-brand" href="' + root + '">Tsuda Shoichi</a><button class="sm-close" type="button"><span>Close</span><i aria-hidden="true"></i></button></div>' +
    '<div class="sm-body">' + cols + '</div>' +
    (painterOnly ? '' : '<div class="sm-foot"><span>ご依頼・ご相談</span><a href="' + root + 'contact.html">Contact</a></div>');

  var head = document.getElementById('site-head');
  var btn = head.querySelector('.sh-menu');
  var last = null;
  function setOpen(o) {
    if (o && !menu.parentNode) document.body.appendChild(menu);
    menu.classList.toggle('is-open', o);
    document.documentElement.classList.toggle('site-menu-open', o);
    btn.setAttribute('aria-expanded', o ? 'true' : 'false');
    if (o) { last = document.activeElement; setTimeout(function () { menu.querySelector('.sm-close').focus(); }, 30); }
    else if (last && last.focus) last.focus();
  }
  btn.addEventListener('click', function () { setOpen(true); });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('.sm-close') || e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) setOpen(false); });

  /* 一番上で透かす */
  if ('hero' in d) {
    var onScroll = function () { head.classList.toggle('is-clear', window.scrollY < 40); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 項目が入りきらないときは、真ん中を隠してメニューに任せる */
  var links = head.querySelector('.sh-links');
  function fit() {
    head.classList.remove('is-compact');
    if (!links.offsetParent) return;
    var need = 0, kids = links.children, gap = parseFloat(getComputedStyle(links).columnGap) || 0;
    for (var k = 0; k < kids.length; k++) need += kids[k].offsetWidth + (k ? gap : 0);
    if (need > links.clientWidth + 1) head.classList.add('is-compact');
  }
  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener('load', fit);
  fit();

  /* ページ内の目次：今読んでいる章の日本語を出す（見出しがヘッダーの少し下まで来た、いちばん後ろの章） */
  if (own.length) {
    var spy = [];
    var now = null, tick = false;
    var look = function () {
      tick = false;
      var best = null, bt = -Infinity;
      spy.forEach(function (x) { var y = x.el.getBoundingClientRect().top; if (y <= 160 && y > bt) { bt = y; best = x.a; } });
      if (best === now) return;
      if (now) now.removeAttribute('aria-current');
      if (best) best.setAttribute('aria-current', 'location');
      now = best;
    };
    var ask = function () { if (!tick) { tick = true; requestAnimationFrame(look); } };
    var start = function () {
      links.querySelectorAll('a[href^="#"]').forEach(function (a) {
        var el = document.getElementById(a.getAttribute('href').slice(1)); if (el) spy.push({ a: a, el: el });
      });
      window.addEventListener('scroll', ask, { passive: true });
      window.addEventListener('resize', ask);
      look();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  }
})();
