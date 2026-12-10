(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  root.classList.add('js');
  var $ = function (id) { return doc.getElementById(id); };
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  /* ---------- theme ---------- */
  var themeLabel = $('themeLabel');
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    themeLabel.textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
    try { localStorage.setItem('rb-theme', t); } catch (e) {}
  }
  applyTheme(root.getAttribute('data-theme') || 'dark');
  $('themeBtn').addEventListener('click', function () {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  /* ---------- generic button group ---------- */
  function group(container, labels, active, onPick, build) {
    container.innerHTML = '';
    labels.forEach(function (label, i) {
      var b = el('button', '', '');
      b.type = 'button';
      if (build) build(b, label, i); else b.textContent = label;
      b.setAttribute('aria-pressed', i === active ? 'true' : 'false');
      b.addEventListener('click', function () { onPick(i); });
      container.appendChild(b);
    });
  }
  function tags(container, items) {
    container.innerHTML = '';
    items.forEach(function (t) { container.appendChild(el('span', '', t)); });
  }

  /* ---------- the two skill tracks ---------- */
  var TECH = [
    { name: 'Web development', blurb: 'Responsive websites and CMS-based builds.', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress / CMS'] },
    { name: 'Mobile apps', blurb: 'Cross-platform mobile apps.', items: ['Flutter'] },
    { name: 'Creative tools', blurb: 'Image and video editing for web and social content.', items: ['Photoshop', 'Canva', 'CapCut'] },
    { name: 'AI tools', blurb: 'Tools I am exploring for content, research and automation.', items: ['ChatGPT', 'Claude', 'Gemini', 'Canva AI', 'CapCut AI'] },
    { name: 'Automation', blurb: 'Connecting tools so routine marketing steps run themselves.', items: ['Zapier', 'Make', 'CRM workflows', 'Email automation'] }
  ];
  var MKT = [
    { name: 'Social media', blurb: 'Building an audience and keeping it engaged across platforms.', items: ['Facebook marketing', 'Instagram marketing', 'TikTok marketing', 'YouTube marketing', 'LinkedIn marketing', 'Social media strategy', 'Audience engagement', 'Community management', 'Organic reach and growth'] },
    { name: 'SEO', blurb: 'Helping the right people find a site through search.', items: ['On-page SEO', 'Off-page SEO', 'Technical SEO fundamentals', 'Keyword research', 'Content optimization', 'Google Search Console', 'Google Analytics', 'Local SEO'] },
    { name: 'Paid ads', blurb: 'Planning, targeting and measuring paid campaigns.', items: ['Meta Ads', 'Facebook and Instagram advertising', 'Google Ads', 'YouTube Ads', 'Campaign planning', 'Audience targeting', 'Conversion tracking', 'Advertising performance analysis'] },
    { name: 'Content', blurb: 'Creating content that tells a brand story.', items: ['Content strategy', 'Short-form video marketing', 'Reels and YouTube Shorts', 'Video editing', 'Copywriting', 'Storytelling', 'Content calendars', 'Brand development', 'Canva and CapCut'] },
    { name: 'Email and automation', blurb: 'Turning interest into leads and relationships.', items: ['Email marketing', 'Email campaign planning', 'Lead generation', 'Customer relationship management (CRM)', 'Marketing automation', 'Customer journey optimization'] },
    { name: 'Analytics', blurb: 'Measuring what works and deciding what to change.', items: ['Google Analytics 4', 'Google Search Console', 'Social media analytics', 'Conversion rate optimization', 'Audience insights', 'Campaign reporting', 'ROI and performance measurement'] }
  ];
  function track(data, tabsId, blurbId, itemsId) {
    function draw(i) {
      group($(tabsId), data.map(function (d) { return d.name; }), i, draw);
      $(blurbId).textContent = data[i].blurb;
      tags($(itemsId), data[i].items);
    }
    draw(0);
  }
  track(TECH, 'techTabs', 'techBlurb', 'techItems');
  track(MKT, 'mktTabs', 'mktBlurb', 'mktItems');

  /* ---------- AI workflow ---------- */
  var STEPS = [
    { name: 'Research', ai: 'Cluster keywords, summarize audience comments and competitor content.', human: 'Check the sources and choose the real problem the audience has.', tools: ['ChatGPT', 'Gemini', 'Claude'] },
    { name: 'Plan', ai: 'Draft content pillars, post ideas and a calendar.', human: 'Set the goals and brand voice, and cut weak ideas.', tools: ['Claude', 'ChatGPT'] },
    { name: 'Create', ai: 'Write first drafts and sketch image and video concepts.', human: 'Edit for accuracy and tone, and add real examples.', tools: ['Canva AI', 'CapCut AI', 'Claude'] },
    { name: 'Publish', ai: 'Schedule posts, repurpose one piece for each platform, route new leads.', human: 'Approve everything before it goes live.', tools: ['Zapier', 'Make'] },
    { name: 'Measure', ai: 'Summarize analytics and flag trends worth a look.', human: 'Decide what to change next and report honestly.', tools: ['Google Analytics 4', 'Looker Studio', 'Search Console'] }
  ];
  function drawSteps(i) {
    group($('steps'), STEPS.map(function (s) { return s.name; }), i, drawSteps, function (b, label, k) {
      b.appendChild(el('span', '', '0' + (k + 1)));
      b.appendChild(doc.createTextNode(label));
    });
    $('stepAi').textContent = STEPS[i].ai;
    $('stepHuman').textContent = STEPS[i].human;
    tags($('stepTools'), STEPS[i].tools);
  }
  drawSteps(0);

  /* ---------- project filter ---------- */
  var cards = doc.querySelectorAll('#projGrid .proj');
  var FILTERS = ['All', 'AI and Technology', 'Digital Marketing'];
  function drawFilters(i) {
    group($('projFilters'), FILTERS, i, drawFilters);
    cards.forEach(function (c) {
      var g = c.getAttribute('data-group');
      c.hidden = (i === 1 && g !== 'tech') || (i === 2 && g !== 'mkt');
    });
  }
  drawFilters(0);

  /* ---------- sample analytics dashboard (NOT real data) ---------- */
  var fmtInt = function (v) { return v.toLocaleString('en-US'); };
  var METRICS = [
    { tab: 'Social media reach', name: 'Social media reach', data: [1200, 1350, 1280, 1600, 1900, 1750, 2100, 2400, 2300, 2650, 2900, 3200], fmt: fmtInt },
    { tab: 'Follower growth', name: 'Follower growth', data: [310, 330, 355, 372, 410, 445, 470, 520, 548, 590, 630, 680], fmt: fmtInt },
    { tab: 'Website traffic', name: 'Website traffic (sessions)', data: [180, 195, 210, 205, 260, 300, 285, 340, 380, 360, 420, 455], fmt: fmtInt },
    { tab: 'Conversion rate', name: 'Conversion rate', data: [1.2, 1.4, 1.3, 1.6, 1.5, 1.8, 1.9, 1.7, 2.1, 2.2, 2.0, 2.4], fmt: function (v) { return v.toFixed(1) + '%'; } }
  ];
  var state = { m: 0, hover: null, view: 0 };

  [['Reach', '3,200', 'Latest week'], ['Engagement rate', '4.1%', 'Latest week'], ['Followers', '680', 'Total'], ['Conversion rate', '2.4%', 'Latest week']].forEach(function (k) {
    var d = el('div', 'kpi lift');
    d.appendChild(el('div', 'muted small', k[0] + ' · sample'));
    d.appendChild(el('div', 'v', k[1]));
    d.appendChild(el('div', 'muted small', k[2]));
    $('kpis').appendChild(d);
  });

  function niceMax(raw) { var mag = Math.pow(10, Math.floor(Math.log10(raw))); return Math.ceil(raw / mag * 2) / 2 * mag; }
  function yOf(v, yMax) { return 232 - v / yMax * 224; }

  function drawChart() {
    var M = METRICS[state.m], d = M.data, n = d.length, yMax = niceMax(Math.max.apply(null, d));
    var hi = state.hover === null ? n - 1 : state.hover;
    $('metricLabel').textContent = M.name + ', last 12 weeks (sample)';
    $('hoverWeek').textContent = hi + 1;
    $('hoverVal').textContent = M.fmt(d[hi]);
    $('yTop').textContent = M.fmt(yMax);
    $('yMid').textContent = M.fmt(yMax / 2);
    $('line').setAttribute('points', d.map(function (v, i) { return (i * 600 / (n - 1)).toFixed(1) + ',' + yOf(v, yMax).toFixed(1); }).join(' '));
    var left = (hi / (n - 1) * 100).toFixed(2) + '%';
    $('cross').style.left = left;
    $('dotm').style.left = left;
    $('dotm').style.top = yOf(d[hi], yMax).toFixed(1) + 'px';
    $('tableHead').textContent = M.name + ' (sample)';
    var body = $('tableBody'); body.innerHTML = '';
    d.forEach(function (v, i) {
      var tr = el('tr'); tr.appendChild(el('td', '', 'Week ' + (i + 1))); tr.appendChild(el('td', 'r', M.fmt(v))); body.appendChild(tr);
    });
  }
  function drawDash() {
    group($('metricTabs'), METRICS.map(function (m) { return m.tab; }), state.m, function (i) { state.m = i; state.hover = null; drawDash(); });
    group($('viewTabs'), ['Chart', 'Table'], state.view, function (i) { state.view = i; drawDash(); });
    $('chartView').hidden = state.view !== 0;
    $('tableView').hidden = state.view !== 1;
    drawChart();
  }
  drawDash();

  var plot = $('plot');
  function pickFromX(clientX) {
    var r = plot.getBoundingClientRect(), n = METRICS[state.m].data.length;
    var i = Math.round((clientX - r.left) / r.width * (n - 1));
    state.hover = Math.max(0, Math.min(n - 1, i));
    drawChart();
  }
  plot.addEventListener('pointermove', function (e) { pickFromX(e.clientX); });
  plot.addEventListener('pointerdown', function (e) { pickFromX(e.clientX); });
  plot.addEventListener('keydown', function (e) {
    var n = METRICS[state.m].data.length, cur = state.hover === null ? n - 1 : state.hover;
    if (e.key === 'ArrowLeft') { state.hover = Math.max(0, cur - 1); drawChart(); e.preventDefault(); }
    if (e.key === 'ArrowRight') { state.hover = Math.min(n - 1, cur + 1); drawChart(); e.preventDefault(); }
  });

  function bars(id, rows, max) {
    var c = $(id);
    rows.forEach(function (r) {
      var row = el('div', 'brow');
      row.appendChild(el('span', 'n', r[0]));
      var t = el('div', 'track-bar'), f = el('div', 'fill'); f.style.width = (r[1] / max * 100).toFixed(1) + '%';
      t.appendChild(f); row.appendChild(t);
      row.appendChild(el('span', 'v', r[1] + '%'));
      c.appendChild(row);
    });
  }
  bars('platforms', [['Facebook', 3.2], ['Instagram', 4.8], ['TikTok', 6.1], ['YouTube', 2.9], ['LinkedIn', 1.8]], 6.1);
  bars('ages', [['18–24', 28], ['25–34', 41], ['35–44', 19], ['45–54', 8], ['55+', 4]], 41);


  /* ---------- contact form (works with Formspree or Web3Forms) ---------- */
  var form = $('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      var endpoint = form.getAttribute('data-endpoint') || '';
      if (endpoint.indexOf('http') !== 0) return; /* no endpoint set: fall back to the email app */
      e.preventDefault();
      var status = $('formStatus'), btn = form.querySelector('button[type="submit"]');
      status.textContent = 'Sending...'; btn.disabled = true;
      fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('bad response');
          form.reset();
          status.textContent = 'Thanks! Your message was sent. I will reply soon.';
        })
        .catch(function () {
          status.textContent = 'Sorry, that did not send. Please email ramesh.banjade55@gmail.com directly.';
        })
        .then(function () { btn.disabled = false; });
    });
  }

  /* ---------- scroll reveal ---------- */
  var targets = doc.querySelectorAll('.reveal, .bars');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('in'); });
  }
})();
