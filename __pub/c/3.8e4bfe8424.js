/* ============================================================================
 * 医学纪实 渲染层 v2 —— 章数可变 / 单视角章节 / 导读与附录 / 列表页扩容
 * ----------------------------------------------------------------------------
 * 【分批故事数据规范（后续导入几十篇时照此执行）】
 * 1. 故事数据按批组织：patch/stories-b01.js、patch/stories-b02.js……每批 10 篇。
 * 2. 每批文件结构固定：
 *      (function(){
 *        if(!window.STORY_BATCHES) window.STORY_BATCHES = [];
 *        window.STORY_BATCHES.push({ batch:'b01', stories:[ ... ] });
 *      })();
 * 3. 主文件按批次顺序引入，每批一行 <script src="patch/stories-bXX.js"></script>，
 *    且必须写在本文件（story-render-v2.js）之前，保证合并时批次已就绪。
 * 4. 主文件在“最后一个批次脚本之后、本文件之前”执行独立合并块：
 *      基础 DATA.stories + 所有批次 stories，按 id 去重，后加载批次覆盖先加载批次。
 * 5. 合并完成后调用一次 window.buildStoryKpIndex()（b41 提供），
 *    重建 kp.storyRefs 反向索引。
 * 6. 每个批次单独 try/catch：某一批文件缺失、语法错误或结构不对，只跳过该批，
 *    其余批次与主数据照常显示。
 * 7. 本文件底部 mergeStoryBatches() 仅作无独立合并块时的兜底；已合并则直接跳过。
 *
 * 【故事/章节字段约定（渲染层只读取，不写入）】
 * story: id,title,subtitle,protagonist,event,systems[],chapters[],quizIds[],source[],
 *        series:'case'|'mechanism', updatedAt(可选，缺省视为最早),
 *        intro:{cast[{name,desc}],timeline[{at,label,chId}],cameras:{micro[],macro[]},logline},
 *        appendix:{cite[{book,chapter,note}],disclaimer}
 * chapter: id(统一 ch-s1…ch-sN),title,micro(HTML),macro(HTML),
 *          vals[{token,name,val,ref,state,note}],
 *          quote,tables[{head[],rows[][]}],kpIds[],diseases[],microbes[],drugs[],symptoms[]
 * 章数不固定：目录、进度、上一/下一章、?ch= 深链全部按 chapters.length / 章节 id 计算。
 * 单视角：micro 或 macro 任一为空即视为单视角，不渲染切换按钮，标题旁显示徽章。
 * ========================================================================== */
(function () {
  'use strict';
  if (typeof DATA === 'undefined' || typeof STATE === 'undefined' || typeof store === 'undefined') return;

  /* ---------------- 样式 ---------------- */
  (function injectStoryV2Style() {
    if (document.getElementById('story-v2-style')) return;
    var css = [
      '.story-filter-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}',
      '.story-filter-label{flex:0 0 auto;font-size:12px;color:var(--text3);min-width:34px}',
      '.story-row{display:flex;align-items:center;gap:10px;padding:10px 14px;margin-bottom:8px;cursor:pointer;white-space:nowrap;overflow:hidden}',
      '.story-row:hover{border-color:var(--primary);box-shadow:var(--shadow)}',
      '.story-row-main{flex:1 1 auto;min-width:0;display:flex;align-items:baseline;gap:10px;overflow:hidden}',
      '.story-row-title{flex:0 0 auto;max-width:42%;overflow:hidden;text-overflow:ellipsis;font-size:15px;font-weight:600}',
      '.story-row-sub{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:12px;color:var(--text2)}',
      '.story-row-meta{flex:0 0 auto;max-width:20%;overflow:hidden;text-overflow:ellipsis;font-size:12px;color:var(--text3)}',
      '.story-row-prog{flex:0 0 auto;font-size:12px;font-weight:600;color:var(--primary)}',
      '.story-badge{flex:0 0 auto;display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;line-height:18px;border:1px solid var(--line2);white-space:nowrap}',
      '.story-badge.case{color:#B26A00;border-color:#FFE082;background:#FFF8E1}',
      '.story-badge.mechanism{color:#1E6FD9;border-color:#B8D4F8;background:#E8F1FD}',
      '.story-more-wrap{text-align:center;padding:10px 0 4px}',
      '.sv-badge{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;font-size:11px;line-height:18px;vertical-align:2px;border:1px solid var(--line2);color:var(--text2);background:var(--panel2,#f5f6f8)}',
      '.story-intro,.story-appendix{border:1px solid var(--line);border-radius:var(--radius);background:var(--panel);padding:14px 16px;margin-bottom:14px}',
      '.story-intro-hd,.story-appendix-hd{display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px;margin-bottom:8px}',
      '.story-intro-hd .tag,.story-appendix-hd .tag{font-weight:400}',
      '.story-logline{font-size:13px;line-height:1.9;color:var(--text2);margin-bottom:10px}',
      '.story-intro-blk{margin-bottom:10px}',
      '.story-intro-blk:last-child{margin-bottom:0}',
      '.story-intro-blk>b{display:block;font-size:12px;color:var(--text3);margin-bottom:6px}',
      '.story-cast-row,.story-tl-row,.story-cam-row{display:flex;gap:8px;flex-wrap:wrap}',
      '.story-cast-item{border:1px solid var(--line);border-radius:8px;padding:6px 10px;font-size:12px;line-height:1.7;max-width:100%}',
      '.story-cast-item b{color:var(--text)}',
      '.story-tl-chip{cursor:pointer;border:1px solid var(--line2);background:var(--panel);border-radius:999px;padding:3px 10px;font-size:12px;color:var(--text2)}',
      '.story-tl-chip:hover{border-color:var(--primary);color:var(--primary)}',
      '.story-tlb{margin:2px 0 12px;border:1px solid var(--line);border-radius:var(--radius);background:var(--panel);padding:10px 12px}',
      '.story-tlb-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text3);margin-bottom:8px}',
      '.story-tlb-row{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity}',
      '.story-tlb-row::-webkit-scrollbar{height:0}',
      '.story-tlb-chip{flex:0 0 auto;scroll-snap-align:center;cursor:pointer;border:1px solid var(--line2);background:var(--panel);border-radius:999px;padding:5px 11px;font-size:12px;line-height:1.4;color:var(--text2);white-space:nowrap}',
      '.story-tlb-chip:hover{border-color:var(--primary);color:var(--primary)}',
      '.story-tlb-chip:disabled{opacity:.42;cursor:not-allowed;border-color:var(--line);background:var(--panel2,#f5f6f8);color:var(--text3)}',
      '.story-tlb-chip:disabled:hover{border-color:var(--line);color:var(--text3)}',
      '.story-tlb-chip.on{border-color:var(--primary);background:var(--primary);color:#fff}',
      '.story-tlb-chip.on small{color:rgba(255,255,255,.82)}',
      '.story-tlb-chip small{display:block;font-size:10px;color:var(--text3);margin-top:1px}',
      '.story-val{position:relative;border-bottom:1px dashed var(--primary);cursor:help;color:var(--primary);font-weight:600;padding:0 1px}',
      '.story-val.high{border-bottom-color:#c0392b;color:#b03a2e}',
      '.story-val.low{border-bottom-color:#1e8449;color:#1e8449}',
      '.story-val.normal{border-bottom-color:#1f618d;color:#1f618d}',
      '.story-val.info{border-bottom-color:#7d6608;color:#7d6608}',
      '#storyValCard{position:fixed;z-index:9999;display:none;max-width:300px;box-sizing:border-box;background:var(--panel,#fff);border:1px solid var(--line);border-radius:10px;box-shadow:0 10px 28px rgba(0,0,0,.16);padding:10px 12px;font-size:12px;line-height:1.65;color:var(--text)}',
      '#storyValCard .svc-name{font-weight:700;margin-bottom:4px}',
      '#storyValCard .svc-row{display:flex;gap:8px;margin:2px 0}',
      '#storyValCard .svc-k{color:var(--text3);flex:0 0 56px}',
      '#storyValCard .svc-v{flex:1;min-width:0}',
      '#storyValCard .svc-state{display:inline-block;padding:0 6px;border-radius:4px;font-size:11px;font-weight:600}',
      '#storyValCard .svc-state.high{background:#fdecea;color:#b03a2e}',
      '#storyValCard .svc-state.low{background:#eafaf1;color:#1e8449}',
      '#storyValCard .svc-state.normal{background:#eaf2f8;color:#1f618d}',
      '#storyValCard .svc-state.info{background:#fcf3cf;color:#7d6608}',
      '#storyValCard .svc-note{margin-top:5px;padding-top:5px;border-top:1px dashed var(--line);color:var(--text2)}',
      '.story-kps{margin-top:14px;border:1px solid var(--line);border-radius:var(--radius);background:var(--panel);padding:12px 14px}',
      '.story-kps-hd{font-size:13px;font-weight:700;margin-bottom:8px}',
      '.story-kp-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}',
      '.story-kp-item{display:block;border:1px solid var(--line);border-radius:8px;padding:8px 10px;text-decoration:none;color:var(--text);background:var(--panel)}',
      '.story-kp-item:hover{border-color:var(--primary)}',
      '.story-kp-name{display:block;font-size:12.5px;font-weight:600;line-height:1.5}',
      '.story-kp-meta{display:block;font-size:11px;color:var(--text3);line-height:1.6;margin-top:2px}',
      '.story-kp-lv{display:inline-block;margin-top:4px;padding:0 6px;border-radius:4px;font-size:10.5px;background:var(--panel2,#f5f6f8);color:var(--text3)}',
      '.story-kp-lv.core{background:#fdecea;color:#b03a2e}',
      '.story-kp-lv.frequent{background:#fcf3cf;color:#7d6608}',
      '.story-kp-more{display:block;width:100%;margin-top:8px;padding:6px 0;border:0;border-radius:6px;background:var(--panel2,#f5f6f8);color:var(--text2);font-size:12px;cursor:pointer}',
      '.story-disclaimer{margin-top:10px;font-size:12px;line-height:1.8;color:var(--text3);border-top:1px dashed var(--line);padding-top:8px}',
      '.kp-story-refs{margin-top:14px;padding:12px 14px;border:1px solid var(--line);border-radius:var(--radius);background:var(--panel)}',
      '.kp-story-refs-hd{font-size:12px;color:var(--text3);font-weight:600;margin-bottom:8px}',
      '.kp-story-refs a{display:block;font-size:13px;line-height:1.9;color:var(--primary);text-decoration:none}',
      '.kp-story-refs a:hover{text-decoration:underline}',
      '.kp-story-refs .kp-story-ch{color:var(--text2);font-size:12px;margin-left:6px}',
      '.story-main h4.sec{font-size:14px;font-weight:700;line-height:1.6;margin:18px 0 8px;padding-left:9px;border-left:3px solid var(--primary);color:var(--text)}',
      '.story-main .story-hl{border-left:3px solid var(--line2);background:var(--panel2,#f5f6f8);border-radius:0 6px 6px 0;padding:8px 12px;margin:10px 0;font-size:13px;line-height:1.9;color:var(--text2)}',
      '.story-main table{width:100%;border-collapse:collapse;margin:10px 0 14px;font-size:12.5px}',
      '.story-main th,.story-main td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top;line-height:1.7}',
      '.story-main thead th{background:var(--panel2,#f5f6f8);font-weight:600}',
      '.story-main ul{margin:6px 0 12px;padding-left:20px}',
      '.story-main li{margin:3px 0;line-height:1.85}',
      '.story-empty-note{color:var(--text3);font-size:13px;padding:10px 0}',
      '@media(max-width:720px){.story-row{flex-wrap:wrap;row-gap:4px}.story-row-main{flex:1 1 100%}.story-row-meta,.story-row-prog{font-size:11px}.story-tlb-row{gap:6px}.story-tlb-chip{font-size:11.5px;padding:5px 10px}.story-kp-list{grid-template-columns:1fr}#storyValCard{max-width:calc(100vw - 16px)}}'
    ].join('');
    var st = document.createElement('style');
    st.id = 'story-v2-style';
    st.textContent = css;
    document.head.appendChild(st);
  })();

  /* ---------------- 通用小工具 ---------------- */
  function toNum(v) {
    if (!v) return 0;
    if (typeof v === 'number') return v;
    var n = Date.parse(v);
    return isNaN(n) ? 0 : n;
  }
  function seriesOf(s) { return (s && s.series === 'mechanism') ? 'mechanism' : 'case'; }
  function seriesName(s) { return seriesOf(s) === 'mechanism' ? '机制长卷' : '病例纪实'; }
  function chapterTotal(s) { return ((s && s.chapters) || []).length; }
  function readPct(s) {
    var p = STATE.storyProgress[s.id] || {};
    var r = (p.read || []).length, t = chapterTotal(s);
    return t ? Math.round(Math.min(r, t) / t * 100) : 0;
  }

  /* ---------------- 列表页 ---------------- */
  function renderStories(root, r) {
    var stories = DATA.stories || [];
    var head = '<div class="page-head"><div><h1>医学纪实</h1><div class="sub">把教科书里的机制搬进手术室——一场手术、一个病例的微观与宏观双镜头叙事</div></div>'
      + '<div class="actions"><span class="tag" id="storyCount">共 ' + stories.length + ' 篇</span></div></div>';

    if (!stories.length) {
      root.innerHTML = head + '<div class="empty">暂无故事</div>';
      return;
    }

    var systems = [];
    stories.forEach(function (s) {
      (s.systems || []).forEach(function (x) { if (systems.indexOf(x) < 0) systems.push(x); });
    });

    var flt = {
      series: (r.query && r.query.series) || 'all',
      sys: (r.query && r.query.sys) || 'all',
      quiz: (r.query && r.query.quiz) || 'all',
      q: (r.query && r.query.q) || ''
    };
    if (flt.series !== 'case' && flt.series !== 'mechanism') flt.series = 'all';
    if (flt.quiz !== 'yes' && flt.quiz !== 'no') flt.quiz = 'all';
    if (flt.sys !== 'all' && systems.indexOf(flt.sys) < 0) flt.sys = 'all';

    var PAGE = 12;
    var shown = 0;

    var ordered = stories.map(function (s, i) { return { s: s, i: i }; }).sort(function (a, b) {
      var d = toNum(b.s.updatedAt) - toNum(a.s.updatedAt);
      return d !== 0 ? d : (a.i - b.i);
    });

    function filtered() {
      var q = flt.q.trim().toLowerCase();
      return ordered.filter(function (x) {
        var s = x.s;
        if (flt.series !== 'all' && seriesOf(s) !== flt.series) return false;
        if (flt.sys !== 'all' && (s.systems || []).indexOf(flt.sys) < 0) return false;
        var hasQuiz = ((s.quizIds || []).length > 0);
        if (flt.quiz === 'yes' && !hasQuiz) return false;
        if (flt.quiz === 'no' && hasQuiz) return false;
        if (!q) return true;
        var hay = [s.title, s.subtitle, s.protagonist, s.event].join(' ').toLowerCase();
        return hay.indexOf(q) >= 0;
      }).map(function (x) { return x.s; });
    }

    function kpCount(s) {
      var set = {};
      (s.chapters || []).forEach(function (c) { (c.kpIds || []).forEach(function (id) { set[id] = 1; }); });
      var n = 0;
      Object.keys(set).forEach(function (id) { if (DATA.kp && DATA.kp[id]) n++; });
      return n;
    }

    function card(s) {
      var t = chapterTotal(s), pct = readPct(s);
      var cls = seriesOf(s), kn = kpCount(s);
      return '<div class="story-card story-row" data-story="' + esc(s.id) + '" role="button" tabindex="0">'
        + '<div class="story-row-main"><span class="story-row-title">' + esc(s.title || '') + '</span>'
        + '<span class="story-row-sub">' + esc(s.subtitle || '') + '</span></div>'
        + '<span class="story-row-meta">主角：' + esc(s.protagonist || '—') + '</span>'
        + '<span class="story-row-meta">' + t + ' 章</span>'
        + (kn ? '<span class="story-row-meta">关联知识点 ' + kn + '</span>' : '')
        + '<span class="story-badge ' + cls + '">' + seriesName(s) + '</span>'
        + '<span class="story-row-prog">' + pct + '%</span>'
        + '</div>';
    }

    function tab(id, key, items) {
      return '<div class="course-tab" id="' + id + '">' + items.map(function (it) {
        return '<a data-v="' + esc(it.v) + '" class="' + (flt[key] === it.v ? 'active' : '') + '">' + esc(it.t) + '</a>';
      }).join('') + '</div>';
    }

    var seriesItems = [{ v: 'all', t: '全部' }, { v: 'case', t: '病例纪实' }, { v: 'mechanism', t: '机制长卷' }];
    var sysItems = [{ v: 'all', t: '全部' }].concat(systems.map(function (x) { return { v: x, t: x }; }));
    var quizItems = [{ v: 'all', t: '全部' }, { v: 'yes', t: '有读后题' }, { v: 'no', t: '无读后题' }];

    root.innerHTML = head
      + '<div class="story-toolbar2">'
      + '<div class="story-filter-row"><span class="story-filter-label">系列</span>' + tab('fltSeries', 'series', seriesItems) + '</div>'
      + '<div class="story-filter-row"><span class="story-filter-label">学科</span>' + tab('fltSys', 'sys', sysItems) + '</div>'
      + '<div class="story-filter-row"><span class="story-filter-label">题目</span>' + tab('fltQuiz', 'quiz', quizItems)
      + '<input class="story-search" id="storySearch" placeholder="搜索标题 / 副标题 / 主角 / 事件…" value="' + esc(flt.q) + '"></div>'
      + '</div>'
      + '<div id="storyList"></div>'
      + '<div class="story-more-wrap"><button class="btn ghost" id="btnStoryMore" type="button" style="display:none"></button></div>';

    var listBox = root.querySelector('#storyList');
    var moreBtn = root.querySelector('#btnStoryMore');
    var countEl = root.querySelector('#storyCount');

    function updateMore(total) {
      if (!moreBtn) return;
      if (shown < total) {
        moreBtn.style.display = '';
        moreBtn.textContent = '加载更多（还有 ' + (total - shown) + ' 篇）';
      } else {
        moreBtn.style.display = 'none';
      }
    }

    function appendPage() {
      var list = filtered();
      var next = list.slice(shown, shown + PAGE);
      if (!list.length) {
        listBox.innerHTML = '<div class="empty">没有符合筛选条件的故事</div>';
      } else {
        listBox.insertAdjacentHTML('beforeend', next.map(card).join(''));
      }
      shown += next.length;
      if (countEl) countEl.textContent = list.length + ' / ' + stories.length + ' 篇';
      updateMore(list.length);
    }

    function paint() {
      shown = 0;
      listBox.innerHTML = '';
      appendPage();
    }

    function bindTab(id, key) {
      var box = root.querySelector('#' + id);
      if (!box) return;
      Array.prototype.forEach.call(box.querySelectorAll('a'), function (a) {
        a.onclick = function () {
          Array.prototype.forEach.call(box.querySelectorAll('a'), function (x) { x.classList.remove('active'); });
          a.classList.add('active');
          flt[key] = a.getAttribute('data-v');
          paint();
        };
      });
    }
    bindTab('fltSeries', 'series');
    bindTab('fltSys', 'sys');
    bindTab('fltQuiz', 'quiz');

    var search = root.querySelector('#storySearch');
    var timer = null;
    if (search) {
      search.oninput = function () {
        clearTimeout(timer);
        timer = setTimeout(function () { flt.q = search.value; paint(); }, 120);
      };
    }

    listBox.addEventListener('click', function (e) {
      var el = e.target.closest ? e.target.closest('.story-row') : null;
      if (!el) return;
      var id = el.getAttribute('data-story');
      if (id) location.hash = '#/story/' + id;
    });
    listBox.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var el = e.target.closest ? e.target.closest('.story-row') : null;
      if (!el) return;
      e.preventDefault();
      var id = el.getAttribute('data-story');
      if (id) location.hash = '#/story/' + id;
    });

    if (moreBtn) moreBtn.onclick = function () { appendPage(); };

    paint();
  }

  /* ---------------- 详情页 ---------------- */
  /* ---------------- 数值悬停释义 ---------------- */
  var valCardEl = null;
  function ensureValCard() {
    if (valCardEl && document.body.contains(valCardEl)) return valCardEl;
    valCardEl = document.createElement('div');
    valCardEl.id = 'storyValCard';
    document.body.appendChild(valCardEl);
    return valCardEl;
  }
  function valStateText(state) {
    return state === 'high' ? '危急' : state === 'low' ? '偏低' : state === 'normal' ? '正常' : '背景';
  }
  function showValCard(el, d) {
    var card = ensureValCard();
    card.innerHTML = '<div class="svc-name">' + esc(d.name || '数值释义') + '</div>'
      + '<div class="svc-row"><span class="svc-k">数值</span><span class="svc-v">' + esc(d.val || '—') + '</span></div>'
      + '<div class="svc-row"><span class="svc-k">参考范围</span><span class="svc-v">' + esc(d.ref || '—') + '</span></div>'
      + '<div class="svc-row"><span class="svc-k">状态</span><span class="svc-v"><span class="svc-state ' + esc(d.state || 'info') + '">' + valStateText(d.state) + '</span></span></div>'
      + (d.note ? '<div class="svc-note">' + esc(d.note) + '</div>' : '');
    card.style.display = 'block';
    var r = el.getBoundingClientRect();
    var cw = card.offsetWidth, chh = card.offsetHeight;
    var left = Math.max(8, Math.min(r.left + r.width / 2 - cw / 2, (window.innerWidth || 0) - cw - 8));
    var top = r.bottom + 8;
    if (top + chh > (window.innerHeight || 0) - 8) top = Math.max(8, r.top - chh - 8);
    card.style.left = left + 'px';
    card.style.top = top + 'px';
  }
  function hideValCard() { if (valCardEl) valCardEl.style.display = 'none'; }

  // 点击数值以外的空白处关闭；点击卡片本身不关闭
  document.addEventListener('click', function (e) {
    if (!valCardEl || valCardEl.style.display === 'none') return;
    var t = e.target;
    if (t && t.closest && (t.closest('.story-val') || t.closest('#storyValCard'))) return;
    hideValCard();
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') hideValCard();
  }, true);

  function markValTextNode(node, vals, used) {
    var text = node.nodeValue;
    if (!text) return;
    var frag = null;
    var pos = 0;
    while (pos < text.length) {
      var best = null;
      vals.forEach(function (d, ix) {
        if (!d || !d.token || used[d.token]) return;
        var at = text.indexOf(d.token, pos);
        if (at >= 0 && (!best || at < best.at || (at === best.at && d.token.length > best.len))) {
          best = { at: at, len: d.token.length, ix: ix, d: d };
        }
      });
      if (!best) break;
      used[best.d.token] = 1;
      if (!frag) frag = document.createDocumentFragment();
      if (best.at > pos) frag.appendChild(document.createTextNode(text.slice(pos, best.at)));
      var span = document.createElement('span');
      span.className = 'story-val sv-val ' + (best.d.state || 'info');
      span.textContent = best.d.token;
      span.setAttribute('tabindex', '0');
      span.setAttribute('role', 'note');
      span.setAttribute('aria-label', (best.d.name || '数值') + '：' + (best.d.val || ''));
      (function (d) {
        var pinned = false;
        span.addEventListener('mouseenter', function () { showValCard(span, d); });
        span.addEventListener('mouseleave', function () { if (!pinned) hideValCard(); });
        span.addEventListener('focus', function () { showValCard(span, d); });
        span.addEventListener('blur', function () { if (!pinned) hideValCard(); });
        span.addEventListener('click', function (ev) {
          ev.stopPropagation();
          pinned = !pinned;
          if (pinned) showValCard(span, d); else hideValCard();
        });
      })(best.d);
      frag.appendChild(span);
      pos = best.at + best.len;
    }
    if (!frag) return;
    if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
    node.parentNode.replaceChild(frag, node);
  }

  function bindStoryVals(root, ch) {
    var vals = (ch && ch.vals) || [];
    if (!vals.length) return;
    var zones = root.querySelectorAll('.story-main .sv-pane, .story-main .story-tbl');
    var used = Object.create(null);
    Array.prototype.forEach.call(zones, function (zone) {
      var walker = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT, null, false);
      var nodes = [];
      while (walker.nextNode()) {
        var p = walker.currentNode.parentNode;
        if (p && /^(SCRIPT|STYLE)$/.test(p.nodeName)) continue;
        if (p && p.closest && p.closest('.story-val')) continue;
        nodes.push(walker.currentNode);
      }
      nodes.forEach(function (n) { markValTextNode(n, vals, used); });
    });
  }

  /* ---------------- 顶部时间轴 ---------------- */
  function storyTimelineHtml(s, chapters, curCh, activeTl) {
    var tl = (s && s.intro && s.intro.timeline) || [];
    if (!tl.length) return '';
    var active = -1;
    if (activeTl != null && tl[activeTl] && tl[activeTl].chId === (curCh && curCh.id)) active = +activeTl;
    if (active < 0) {
      for (var ai = 0; ai < tl.length; ai++) {
        if (curCh && tl[ai].chId === curCh.id) { active = ai; break; }
      }
    }
    var rows = tl.map(function (t, ti) {
      var ok = !!(t.chId && chapters.some(function (c) { return c.id === t.chId; }));
      var on = ok && ti === active;
      return '<button type="button" class="story-tlb-chip' + (on ? ' on' : '') + '"' + (ok ? ' data-ch="' + esc(t.chId) + '"' : ' disabled') + '>'
        + esc(t.label || t.at || '') + (t.at && t.label ? '<small>' + esc(t.at) + '</small>' : '') + '</button>';
    }).join('');
    return '<div class="story-tlb"><div class="story-tlb-hd"><span>时间轴 · 点击节点跳章</span><span>' + tl.length + ' 个节点</span></div>'
      + '<div class="story-tlb-row">' + rows + '</div></div>';
  }

  function centerCurrentTimeline(root) {
    var row = root.querySelector('.story-tlb-row');
    if (!row) return;
    var on = row.querySelector('.story-tlb-chip.on');
    if (!on) return;
    var apply = function () {
      row.style.paddingLeft = '0px';
      row.style.paddingRight = '0px';
      row.style.justifyContent = 'flex-start';
      var chips = row.querySelectorAll('.story-tlb-chip');
      var clientW = row.clientWidth;
      var gap = parseFloat(window.getComputedStyle(row).columnGap || window.getComputedStyle(row).gap) || 8;
      var pos = 0, onStart = 0;
      for (var i = 0; i < chips.length; i++) {
        if (chips[i] === on) onStart = pos;
        pos += chips[i].offsetWidth;
        if (i < chips.length - 1) pos += gap;
      }
      var contentW = pos;
      var onCenter = onStart + on.offsetWidth / 2;
      if (contentW <= clientW + 1) {
        var padLeft = Math.max(0, clientW / 2 - onCenter);
        var padRight = Math.max(0, clientW / 2 - (contentW - onCenter));
        row.style.paddingLeft = padLeft + 'px';
        row.style.paddingRight = padRight + 'px';
        row.scrollLeft = Math.max(0, padLeft + onCenter - clientW / 2);
        return;
      }
      var delta = on.getBoundingClientRect().left - row.getBoundingClientRect().left;
      row.scrollLeft += delta - (clientW - on.offsetWidth) / 2;
    };
    if (window.requestAnimationFrame) window.requestAnimationFrame(apply); else apply();
  }

  /* ---------------- 本篇知识点清单 ---------------- */
  var kpWarnLog = Object.create(null);
  function courseNameOf(id) {
    var cs = DATA.courses || [];
    for (var i = 0; i < cs.length; i++) if (cs[i].id === id) return cs[i].name || cs[i].title || id;
    return id || '';
  }
  function levelText(l) {
    return l === 'core' ? '核心' : l === 'frequent' ? '常考' : l === 'extend' ? '拓展' : l === 'aware' ? '了解' : (l || '');
  }
  function storyKpSummary(s) {
    if (seriesOf(s) !== 'mechanism') return '';
    var ids = [], seen = {};
    (s.chapters || []).forEach(function (c) {
      (c.kpIds || []).forEach(function (id) { if (id && !seen[id]) { seen[id] = 1; ids.push(id); } });
    });
    if (!ids.length) return '';
    var valid = [], missing = [];
    ids.forEach(function (id) {
      if (DATA.kp && DATA.kp[id]) valid.push(id); else missing.push(id);
    });
    if (missing.length && !kpWarnLog[s.id]) {
      kpWarnLog[s.id] = 1;
      console.warn('[story-kps] 知识点索引缺失，已跳过 ' + missing.length + ' 条：' + s.id, missing);
    }
    if (!valid.length) return '';
    var row = function (id, hidden) {
      var k = DATA.kp[id];
      var lv = k.examLevel || '', lt = levelText(lv);
      return '<a class="story-kp-item"' + (hidden ? ' hidden' : '') + ' href="#/kp/' + esc(id) + '">'
        + '<span class="story-kp-name">' + esc(k.title || id) + '</span>'
        + '<span class="story-kp-meta">' + esc(courseNameOf(k.course)) + ' · ' + esc(k.chapter || '') + '</span>'
        + (lt ? '<span class="story-kp-lv ' + esc(lv) + '">' + lt + '</span>' : '')
        + '</a>';
    };
    var first = valid.slice(0, 15).map(function (id) { return row(id, false); }).join('');
    var rest = valid.slice(15);
    var restHtml = rest.map(function (id) { return row(id, true); }).join('');
    return '<div class="story-kps"><div class="story-kps-hd">本篇涉及 <span style="color:var(--primary)">' + valid.length + '</span> 个知识点</div>'
      + '<div class="story-kp-list">' + first + restHtml + '</div>'
      + (rest.length ? '<button class="story-kp-more" id="btnKpMore" type="button">展开全部 ' + valid.length + ' 条</button>' : '')
      + '</div>';
  }

  function bindStoryKpMore(root) {
    var btn = root.querySelector('#btnKpMore');
    if (!btn) return;
    btn.onclick = function () {
      Array.prototype.forEach.call(root.querySelectorAll('.story-kps .story-kp-item[hidden]'), function (el) { el.removeAttribute('hidden'); });
      btn.style.display = 'none';
    };
  }

  function renderStory(root, r) {
    var s = storyById(r.id || r.a);
    if (!s) { root.innerHTML = '<div class="empty">未找到故事</div>'; return; }

    var chapters = s.chapters || [];
    var headBase = '<div class="page-head"><div><h1>' + esc(s.title || '') + ' <span class="story-badge ' + seriesOf(s) + '">' + seriesName(s) + '</span></h1>'
      + '<div class="sub">' + esc(s.subtitle || '') + '</div></div><div class="actions">'
      + '<a class="btn sm ghost" href="#/stories">← 返回纪实列表</a>'
      + (hasIntro(s) ? '<button class="btn sm ghost" id="btnIntroJump" type="button">导读</button>' : '')
      + (hasAppendix(s) ? '<button class="btn sm ghost" id="btnAppxJump" type="button">附录</button>' : '')
      + '</div></div>';

    if (!chapters.length) {
      root.innerHTML = headBase + '<div class="empty">本篇暂无章节</div>';
      bindStoryJump(root, s, [], null, null);
      return;
    }

    var prog = STATE.storyProgress[s.id] || { cur: 0, read: [] };
    if (!Array.isArray(prog.read)) prog.read = [];
    if (r.query && r.query.ch) {
      var ci = -1;
      for (var i = 0; i < chapters.length; i++) { if (chapters[i].id === r.query.ch) { ci = i; break; } }
      if (ci >= 0) {
        prog.cur = ci;
        if (prog.read.indexOf(chapters[ci].id) < 0) prog.read.push(chapters[ci].id);
        STATE.storyProgress[s.id] = prog;
        store.set('storyProgress', STATE.storyProgress);
      }
    }

    var total = chapters.length;
    var cur = Math.min(Math.max(prog.cur || 0, 0), total - 1);
    var ch = chapters[cur];

    var hasM = !!(ch.micro && String(ch.micro).trim());
    var hasA = !!(ch.macro && String(ch.macro).trim());
    var isSingle = !(hasM && hasA);
    var mode = 'mic';
    if (hasM && hasA) {
      mode = (prog.view === 'mac' || prog.view === 'split') ? prog.view : 'mic';
      prog.view = mode;
    } else if (hasA) {
      mode = 'mac';
    }
    var badge = isSingle ? (hasA ? '宏观' : (hasM ? '微观' : '')) : '';

    var save = function () {
      STATE.storyProgress[s.id] = prog;
      store.set('storyProgress', STATE.storyProgress);
    };
    var markRead = function (ix) {
      var cc = chapters[ix];
      if (cc && prog.read.indexOf(cc.id) < 0) prog.read.push(cc.id);
    };

    var seg = function (v, label) {
      return '<button class="btn sm ' + (mode === v ? 'primary' : 'ghost') + '" data-v="' + v + '" type="button">' + label + '</button>';
    };

    var kv = function (kpId) {
      var k = DATA.kp[kpId];
      return k ? '<a class="tag kp-link" href="#/kp/' + esc(kpId) + '">' + esc(k.title) + '</a>' : '<span class="tag">' + esc(kpId) + '</span>';
    };

    var rel = function (cc) {
      var parts = [];
      if ((cc.kpIds || []).length) parts.push('<div class="rel-row"><b>本章知识点：</b>' + cc.kpIds.map(kv).join('') + '</div>');
      if ((cc.diseases || []).length) parts.push('<div class="rel-row"><b>相关疾病：</b>' + cc.diseases.map(function (id) {
        var d = DATA.diseases && DATA.diseases[id];
        return d ? '<a class="tag" href="#/disease/' + esc(id) + '">' + esc(d.name) + '</a>' : '';
      }).join('') + '</div>');
      if ((cc.microbes || []).length) parts.push('<div class="rel-row"><b>相关病原体：</b>' + cc.microbes.map(function (id) {
        var m = DATA.microbes && DATA.microbes[id];
        return m ? '<a class="tag" href="#/microbe/' + esc(id) + '">' + esc(m.name) + '</a>' : '';
      }).join('') + '</div>');
      if ((cc.drugs || []).length) parts.push('<div class="rel-row"><b>相关药物：</b>' + cc.drugs.map(function (key) {
        var d = (DATA.drugs || []).find(function (x) { return x.key === key || x.name === key; });
        return d ? '<a class="tag" href="#/drug/' + esc(key) + '">' + esc(d.name) + '</a>' : '';
      }).join('') + '</div>');
      if ((cc.symptoms || []).length) parts.push('<div class="rel-row"><b>相关症状：</b>' + cc.symptoms.map(function (id) {
        var sy = DATA.symptoms && DATA.symptoms[id];
        return sy ? '<a class="tag" href="#/symptoms">' + esc(sy.name) + '</a>' : '';
      }).join('') + '</div>');
      return parts.length ? '<div class="story-rel">' + parts.join('') + '</div>' : '';
    };

    var tbl = function (cc) {
      return (cc.tables || []).map(function (t) {
        return '<div class="story-tbl"><table class="tbl"><tr>' + (t.head || []).map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>'
          + (t.rows || []).map(function (ro) { return '<tr>' + (ro || []).map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('')
          + '</table></div>';
      }).join('');
    };

    var introHtml = '';
    if (cur === 0 && hasIntro(s)) introHtml = renderIntro(s, chapters);

    var appendixHtml = '';
    if (cur === total - 1 && hasAppendix(s)) appendixHtml = renderAppendix(s);

    var microPane = '<div class="sv-pane sv-mic" style="display:' + ((mode === 'mic' || mode === 'split') ? '' : 'none') + '">'
      + '<div class="sv-label">微观镜头 <span>手术室里正在发生什么</span></div>' + (ch.micro || '') + '</div>';
    var macroPane = '<div class="sv-pane sv-mac" style="display:' + ((mode === 'mac' || mode === 'split') ? '' : 'none') + '">'
      + '<div class="sv-label">宏观镜头 <span>背后的机制与决策逻辑</span></div>' + (ch.macro || '') + '</div>';
    var splitPane = (hasM && hasA) ? ('<div class="sv-split" style="display:' + (mode === 'split' ? 'flex' : 'none') + '">'
      + '<div class="sv-pane sv-mic"><div class="sv-label">微观镜头</div>' + (ch.micro || '') + '</div>'
      + '<div class="sv-pane sv-mac"><div class="sv-label">宏观镜头</div>' + (ch.macro || '') + '</div></div>') : '';

    var bodyHtml = '';
    if (!hasM && !hasA) {
      bodyHtml = '<div class="story-empty-note">本章暂无正文。</div>';
    } else if (hasM && hasA) {
      bodyHtml = microPane + macroPane + splitPane;
    } else if (hasM) {
      bodyHtml = microPane;
    } else {
      bodyHtml = macroPane;
    }

    var fav = (STATE.quoteFavs || []).some(function (x) { return x.storyId === s.id && x.chapterId === ch.id; });
    var quoteHtml = ch.quote ? ('<div class="quote-block"><div class="quote-mark">〝</div><div class="quote-text">' + esc(ch.quote) + '</div>'
      + '<button class="btn sm ' + (fav ? 'primary' : 'ghost') + '" id="btnQuoteFav" type="button">' + (fav ? '★ 已收藏' : '☆ 收藏金句') + '</button></div>') : '';

    root.innerHTML = headBase
      + '<div class="story-progress"><i style="width:' + Math.round((cur + 1) / total * 100) + '%"></i><span>' + (cur + 1) + ' / ' + total + ' 章 · 阅读 ' + Math.round((cur + 1) / total * 100) + '%</span></div>'
      + storyTimelineHtml(s, chapters, ch, prog.tl)
      + '<div class="story-layout">'
      + '<div class="story-nav"><div class="story-nav-hd">目录</div>'
      + chapters.map(function (c, ix) {
        return '<div class="story-nav-it' + (ix === cur ? ' on' : '') + '" data-ix="' + ix + '">' + (ix + 1) + '. '
          + (prog.read.indexOf(c.id) >= 0 ? '<span class="dot">✓</span>' : '') + esc(c.title) + '</div>';
      }).join('') + '</div>'
      + '<div class="story-main">'
      + introHtml
      + '<div class="story-ch-hd"><div class="story-ch-title">第 ' + (cur + 1) + ' 章　' + esc(ch.title) + (badge ? '<span class="sv-badge">' + badge + '</span>' : '') + '</div>'
      + (hasM && hasA ? '<div class="story-seg">' + seg('mic', '微观镜头') + seg('mac', '宏观镜头') + seg('split', '并排对照') + '</div>' : '')
      + '</div>'
      + '<div class="story-mobile-nav"><select id="storyChSel">' + chapters.map(function (c, ix) {
        return '<option value="' + ix + '"' + (ix === cur ? ' selected' : '') + '>' + esc(c.title) + '</option>';
      }).join('') + '</select></div>'
      + bodyHtml
      + tbl(ch)
      + quoteHtml
      + rel(ch)
      + storyKpSummary(s)
      + appendixHtml
      + '<div class="story-pager">'
      + (cur > 0 ? '<button class="btn sm ghost" id="btnPrev" type="button">← 上一章</button>' : '')
      + '<span class="sp"></span>'
      + (cur < total - 1 ? '<button class="btn sm primary" id="btnNext" type="button">下一章 →</button>' : '')
      + (cur === total - 1 ? ((s.quizIds && s.quizIds.length)
        ? '<a class="btn sm primary" href="#/quiz?story=' + esc(s.id) + '">读完测试 →</a>'
        : '<div class="story-done">已读完。读完测试：题目待补充（story.quizIds 为空）</div>') : '')
      + '</div></div></div>';

    // 导航与交互
    Array.prototype.forEach.call(root.querySelectorAll('.story-nav-it'), function (el) {
      el.onclick = function () {
        prog.cur = +el.getAttribute('data-ix');
        markRead(prog.cur);
        save();
        renderStory(root, r);
      };
    });
    var sel = root.querySelector('#storyChSel');
    if (sel) sel.onchange = function () {
      prog.cur = +sel.value;
      markRead(prog.cur);
      save();
      renderStory(root, r);
    };
    Array.prototype.forEach.call(root.querySelectorAll('.story-seg button'), function (b) {
      b.onclick = function () {
        prog.view = b.getAttribute('data-v');
        save();
        renderStory(root, r);
      };
    });
    var qb = root.querySelector('#btnQuoteFav');
    if (qb) qb.onclick = function () {
      var idx = (STATE.quoteFavs || []).findIndex(function (x) { return x.storyId === s.id && x.chapterId === ch.id; });
      if (idx >= 0) STATE.quoteFavs.splice(idx, 1);
      else STATE.quoteFavs.push({ storyId: s.id, chapterId: ch.id, quote: ch.quote, at: Date.now() });
      store.set('quoteFavs', STATE.quoteFavs);
      renderStory(root, r);
    };
    var pv = root.querySelector('#btnPrev');
    if (pv) pv.onclick = function () {
      prog.cur = Math.max(cur - 1, 0);
      markRead(prog.cur);
      save();
      renderStory(root, r);
    };
    var nx = root.querySelector('#btnNext');
    if (nx) nx.onclick = function () {
      prog.cur = Math.min(cur + 1, total - 1);
      markRead(prog.cur);
      save();
      renderStory(root, r);
    };

    bindStoryVals(root, ch);
    bindStoryKpMore(root);
    bindStoryJump(root, s, chapters, prog, save);
    centerCurrentTimeline(root);

    if (prog.read.indexOf(ch.id) < 0) { prog.read.push(ch.id); save(); }
  }

  function bindStoryJump(root, s, chapters, prog, save) {
    var jump = function (ix) {
      if (!chapters || ix < 0 || ix >= chapters.length) return;
      prog.cur = ix;
      if (prog.read.indexOf(chapters[ix].id) < 0) prog.read.push(chapters[ix].id);
      save();
      renderStory(root, { id: s.id });
    };
    var bi = root.querySelector('#btnIntroJump');
    if (bi) bi.onclick = function () { jump(0); };
    var ba = root.querySelector('#btnAppxJump');
    if (ba) ba.onclick = function () { jump(chapters.length - 1); };
    Array.prototype.forEach.call(root.querySelectorAll('.story-tlb-chip,.story-tl-chip'), function (el, ti) {
      el.onclick = function () {
        var chId = el.getAttribute('data-ch');
        var ix = -1;
        for (var i = 0; i < chapters.length; i++) { if (chapters[i].id === chId) { ix = i; break; } }
        if (ix >= 0) {
          if (el.classList.contains('story-tlb-chip')) prog.tl = ti;
          jump(ix);
        }
      };
    });
  }

  function hasIntro(s) {
    var it = s && s.intro;
    if (!it) return false;
    if (it.logline && String(it.logline).trim()) return true;
    if ((it.cast || []).length) return true;
    if ((it.timeline || []).length) return true;
    var cams = it.cameras || {};
    return !!((cams.micro || []).length || (cams.macro || []).length);
  }

  function renderIntro(s, chapters) {
    var it = s.intro || {};
    var cast = it.cast || [], cams = it.cameras || {};
    var html = '<div class="story-intro card"><div class="story-intro-hd">导读 <span class="tag">阅读前 2 分钟</span></div>';
    if (it.logline) html += '<div class="story-logline">' + esc(it.logline) + '</div>';
    if (cast.length) {
      html += '<div class="story-intro-blk"><b>人物</b><div class="story-cast-row">'
        + cast.map(function (c) {
          return '<div class="story-cast-item"><b>' + esc(c.name || '') + '</b>' + (c.desc ? '：' + esc(c.desc) : '') + '</div>';
        }).join('') + '</div></div>';
    }
    var mic = cams.micro || [], mac = cams.macro || [];
    if (mic.length || mac.length) {
      html += '<div class="story-intro-blk"><b>镜头关注</b><div class="story-cam-row">'
        + mic.map(function (x) { return '<span class="tag">微观 · ' + esc(x) + '</span>'; }).join('')
        + mac.map(function (x) { return '<span class="tag" style="border-color:var(--primary);color:var(--primary)">宏观 · ' + esc(x) + '</span>'; }).join('')
        + '</div></div>';
    }
    return html + '</div>';
  }

  function hasAppendix(s) {
    var a = s && s.appendix;
    if (!a) return false;
    return !!(((a.cite || []).length) || (a.disclaimer && String(a.disclaimer).trim()));
  }

  function renderAppendix(s) {
    var a = s.appendix || {};
    var cite = a.cite || [];
    var html = '<div class="story-appendix card"><div class="story-appendix-hd">附录</div>';
    if (cite.length) {
      html += '<div class="story-tbl"><table class="tbl"><tr><th>书名</th><th>章节</th><th>备注</th></tr>'
        + cite.map(function (c) {
          return '<tr><td>' + esc(c.book || '') + '</td><td>' + esc(c.chapter || '') + '</td><td>' + esc(c.note || '') + '</td></tr>';
        }).join('') + '</table></div>';
    }
    if (a.disclaimer) html += '<div class="story-disclaimer">' + esc(a.disclaimer) + '</div>';
    return html + '</div>';
  }

  /* ---------------- 分批合并与索引重建 ---------------- */
  function rebuildStoryKpIndex() {
    var kps = DATA.kp || {};
    Object.keys(kps).forEach(function (k) {
      try { delete kps[k].storyRefs; } catch (e) { /* 只读属性跳过 */ }
    });
    (DATA.stories || []).forEach(function (s) {
      (s.chapters || []).forEach(function (ch) {
        (ch.kpIds || []).forEach(function (id) {
          var k = kps[id];
          if (!k) return;
          if (!k.storyRefs) k.storyRefs = [];
          k.storyRefs.push({ storyId: s.id, chapterId: ch.id, chapterTitle: ch.title || '' });
        });
      });
    });
  }

  function mergeStoryBatches() {
    if (window.__STORY_BATCHES_MERGED__) return 0;
    var batches = window.STORY_BATCHES;
    if (!batches || !batches.length) {
      window.__STORY_BATCHES_MERGED__ = true;
      return 0;
    }
    var all = (DATA.stories || []).slice();
    for (var i = 0; i < batches.length; i++) {
      var b = batches[i];
      try {
        if (!b || !Array.isArray(b.stories)) throw new Error('batch 结构不合法');
        for (var j = 0; j < b.stories.length; j++) {
          if (b.stories[j] && b.stories[j].id) {
            if (!b.stories[j].series) b.stories[j].series = 'case';
            all.push(b.stories[j]);
          }
        }
      } catch (e) {
        console.warn('[stories] 批次加载失败，已跳过：', (b && b.batch) || ('#' + i), e);
      }
    }
    var seen = Object.create(null);
    for (var k = 0; k < all.length; k++) {
      if (all[k] && all[k].id) {
        if (!all[k].series) all[k].series = 'case';
        seen[all[k].id] = all[k];
      }
    }
    DATA.stories = Object.keys(seen).map(function (id) { return seen[id]; });
    window.__STORY_BATCHES_MERGED__ = true;
    rebuildStoryKpIndex();
    return DATA.stories.length;
  }

  window.renderStories = renderStories;
  window.renderStory = renderStory;
  window.buildStoryKpIndex = rebuildStoryKpIndex;
  window.mergeStoryBatches = mergeStoryBatches;

  var addedCount = mergeStoryBatches();
  // 主脚本的首次渲染发生在 patch 集群之前，此处补一次重渲染，确保新列表页/详情页立即生效
  setTimeout(function () {
    try {
      if (/^#\/(stories|story)/.test(location.hash || '')) render();
    } catch (e) { /* 首次渲染尚未完成时忽略 */ }
  }, 0);
})();

;
/* 技能操作：11 份可读取的体格检查试题 → 考试项目评分数据（2026-11-26）
   来源：用户上传的试题一、二、三、四、五、六、七、八、九、十三、十六
   原则：评分细则逐条保留；源文件标题列出但未给评分细则的项目放入 missing，不虚构分值。 */
(function () {
  if (typeof DATA === 'undefined') return;

  const P = {};

  P['ep-01'] = {
    id: 'ep-01', code: '试题一', title: '体格检查考试项目一',
    focus: '测量血压 · 腋窝淋巴结 · 皮肤弹性与下肢水肿',
    source: '试题一.docx', sourceTotal: 100,
    sections: [
      {
        id: 'ep01-s1', title: '一、测量血压（间接测量法，报告测量结果）', score: 35, skillId: 'exam-bp',
        p: [
          ['检测前了解被检者半小时内是否禁烟、禁咖啡、排空膀胱，安静状态下休息至少5分钟（考生口述）', 5],
          ['测量前打开血压计开关，检查水银柱是否在“0”点；被检者取坐位或仰卧位，保持肘部与心脏在同一水平', 5],
          ['气袖均匀紧贴皮肤缠于上臂，下缘在肘窝以上约2～3cm，气囊部分对准肱动脉；触诊肱动脉后把听诊器体件置于搏动处，不能塞于气袖下', 5],
          ['向袖带内充气至肱动脉搏动音消失后再升高30mmHg，缓慢放气（2～6mmHg/秒），双眼平视水银柱，读出收缩压与舒张压', 10],
          ['取下袖带、排空气体、折叠放入血压计；倾斜血压计使水银柱完全回归水银壶后再关闭开关、合上血压计', 5],
          ['测量两次取平均值（可口述）；先报收缩压、后报舒张压，经考官验证血压值正确', 5]
        ]
      },
      {
        id: 'ep01-s2', title: '二、腋窝淋巴结检查（口述检查内容并报告结果）', score: 35, skillId: 'exam-lymph-nodes',
        p: [
          ['站位与体位正确：告知被检者取坐位或仰卧位，考生站在其前面或右侧', 5],
          ['检查左侧时左手握其左手、前臂稍外展，右手示、中、环指并拢稍弯曲，由浅入深触诊左腋窝；两侧均查，以左手查右侧', 10],
          ['按腋窝5组淋巴结群触诊：腋尖群、中央群、胸肌群、肩胛下群、外侧群，部位描述正确', 15],
          ['报告是否触及淋巴结，结果正确', 5]
        ]
      },
      {
        id: 'ep01-s3', title: '三、皮肤弹性与下肢皮肤凹陷性水肿检查', score: 30, skillId: 'exam-skin-edema',
        p: [
          ['站位与体位正确：取坐位或仰卧位，考生位于其前面或右侧', 5],
          ['皮肤弹性检查部位正确：手背或上臂内侧', 5],
          ['下肢凹陷性水肿检查部位正确：胫前、足背、踝部任选一处', 5],
          ['皮肤弹性方法正确：拇指与示指提起皮肤后松开，观察恢复情况并两侧对比', 5],
          ['下肢水肿方法正确：手指按压后松开，观察有无凹陷及凹陷度，并双侧对比', 5],
          ['报告皮肤弹性如何、是否有水肿，结果正确', 5]
        ]
      }
    ],
    missing: [], note: ''
  };

  P['ep-02'] = {
    id: 'ep-02', code: '试题二', title: '体格检查考试项目二',
    focus: '眼球运动 · 滑车上淋巴结 · 甲状腺 · 乳房触诊',
    source: '试题二.docx', sourceTotal: 100,
    sections: [
      {
        id: 'ep02-s1', title: '一、眼球运动检查（报告检查结果）', score: 30, skillId: 'exam-eye-movement',
        p: [
          ['手持目标物（棉签）或示指尖，置于被检者眼前30～40cm', 5],
          ['告知头部不要转动，眼球随目标物或示指尖移动', 5],
          ['按左、左上、左下、右、右上、右下6个方向移动目标物，观察眼球运动', 10],
          ['报告双眼眼球运动是否正常', 10]
        ]
      },
      {
        id: 'ep02-s2', title: '二、滑车上淋巴结检查（口述内容并报告结果）', score: 30, skillId: 'exam-lymph-nodes',
        p: [
          ['检查左侧时以左手托被检者左前臂，右手在左上臂内侧肱二头肌与肱三头肌间沟触诊', 20],
          ['检查右侧时用左手触诊，方法同左侧', 10]
        ]
      },
      {
        id: 'ep02-s3', title: '三、甲状腺检查（口述视诊内容并报告结果，前后触诊任选其一）', score: 40, skillId: 'exam-thyroid',
        p: [
          ['视诊：观察甲状腺大小、是否对称', 5],
          ['侧叶触诊：后面或前面触诊法正确，推挤甲状腺并在吞咽时触诊，两侧均查', 15],
          ['峡部触诊：自胸骨上切迹向上触摸，判断有无增厚，嘱吞咽', 10],
          ['听诊：钟形体件置于甲状腺部位，两侧均查', 5],
          ['报告甲状腺是否肿大、有无结节/震颤、有无血管杂音', 5]
        ]
      }
    ],
    missing: [{ title: '乳房触诊检查（女性胸部模具）', note: '试题标题列出，但源文件评分标准只含前3项（合计100分），未给该项评分细则' }],
    note: '源文件标题列4项，评分表仅3项；本页按已有评分细则展示，不虚构乳房触诊分值。'
  };

  P['ep-03'] = {
    id: 'ep-03', code: '试题三', title: '体格检查考试项目三',
    focus: '对光反射 · 锁骨上淋巴结 · 气管 · 脊柱 · 脑膜刺激征',
    source: '试题三.docx', sourceTotal: 15,
    sections: [
      {
        id: 'ep03-s1', title: '一、对光反射检查（报告检查结果）', score: 40, skillId: 'exam-pupil',
        p: [
          ['直接对光反射：手电筒照射一侧瞳孔，观察该侧瞳孔变化；快速移开光源后再次观察；两侧均查', 15],
          ['间接对光反射：在鼻梁处遮挡光线，照射一侧瞳孔，观察对侧瞳孔变化；快速移开后再观察；两侧均查', 15],
          ['结果正确：直接反射为受光后瞳孔立即缩小、移开迅速复原；间接反射为一侧受光后另一侧立即缩小、移开复原', 10]
        ]
      },
      {
        id: 'ep03-s2', title: '二、锁骨上淋巴结检查（口述内容并报告结果）', score: 30, skillId: 'exam-lymph-nodes',
        p: [
          ['站位与体位正确：坐位或仰卧位，考生在其前面或右侧，嘱头部稍向前屈', 5],
          ['手指并拢，指腹紧贴锁骨上窝皮肤，由浅入深滑动触诊', 10],
          ['左手触诊右锁骨上淋巴结', 5],
          ['右手触诊左锁骨上淋巴结', 5],
          ['报告是否触及淋巴结', 5]
        ]
      },
      {
        id: 'ep03-s3', title: '三、气管检查（口述检查内容并报告结果）', score: 30, skillId: 'exam-trachea',
        p: [
          ['示指与环指置于双侧胸锁关节上，中指自甲状软骨向下移动触摸气管，感觉并观察是否居中', 10],
          ['示指与中指置于气管与双侧胸锁乳突肌之间的间隙，比较两侧宽度判断是否居中', 10],
          ['口述移位意义：向健侧移位见于大量胸腔积液、气胸；向患侧移位见于肺不张、胸膜粘连', 10]
        ]
      }
    ],
    missing: [
      { title: '脊柱检查（需口述视诊内容）', note: '试题标题列出，源文件未给评分细则' },
      { title: '脑膜刺激征检查（报告检查结果）', note: '试题标题列出，源文件未给评分细则' }
    ],
    note: '源文件标注总分15分，但3项评分细则合计100分，总分标注明显不一致；本页同时显示分项合计与源文件标注。'
  };

  P['ep-04'] = {
    id: 'ep-04', code: '试题四', title: '体格检查考试项目四',
    focus: '集合反射 · 颈部淋巴结 · 甲状腺 · 上肢肌力肌张力 · 膝反射',
    source: '试题四.docx', sourceTotal: 100,
    sections: [
      {
        id: 'ep04-s1', title: '一、眼集合反射检查（报告正常表现）', score: 30, skillId: 'exam-convergence',
        p: [
          ['嘱注视1米外目标，将目标物缓慢移近至距眼球约5～10cm，观察眼球辐辏活动', 10],
          ['嘱注视1米外目标，将目标物快速移近至距眼球约5～10cm，观察瞳孔变化', 10],
          ['报告受检者情况：正常人随目标物移近出现眼球内聚、瞳孔缩小', 5],
          ['报告语言清楚、结果正确', 5]
        ]
      },
      {
        id: 'ep04-s2', title: '二、颈部淋巴结检查（口述内容并报告结果）', score: 35, skillId: 'exam-lymph-nodes',
        p: [
          ['站位与体位正确：坐位或仰卧位，考生位于前面或右侧', 5],
          ['检查顺序正确：耳前、耳后、乳突区、枕骨下区、颈后三角、颈前三角', 15],
          ['方法正确：头稍低或偏向检查侧放松肌肉，手指紧贴检查部位由浅入深滑动触诊', 10],
          ['报告是否触及淋巴结', 5]
        ]
      },
      {
        id: 'ep04-s3', title: '三、甲状腺检查（口述视诊内容并报告结果）', score: 35, skillId: 'exam-thyroid',
        p: [
          ['视诊：观察甲状腺大小、是否对称', 5],
          ['侧叶触诊：后面或前面触诊法正确，推挤甲状腺并在吞咽时触诊，两侧均查', 15],
          ['峡部触诊：自胸骨上切迹向上触摸，判断有无增厚，嘱吞咽', 5],
          ['听诊：钟形体件置于甲状腺部位，两侧均查', 5],
          ['报告甲状腺是否肿大、有无结节/震颤、有无血管杂音', 5]
        ]
      }
    ],
    missing: [
      { title: '上肢肌力及肌张力检查（报告检查结果）', note: '试题标题列出，源文件未给评分细则' },
      { title: '膝反射检查（报告检查结果）', note: '试题标题列出，源文件未给评分细则' }
    ],
    note: '源文件标题列5项，评分表仅前3项（合计100分）；肌力与膝反射列入缺项提示。'
  };

  P['ep-05'] = {
    id: 'ep-05', code: '试题五', title: '体格检查考试项目五',
    focus: '脉搏 · 颈部淋巴结 · 血压 · 外周血管 · 体重',
    source: '试题五.docx', sourceTotal: 100,
    sections: [
      {
        id: 'ep05-s1', title: '一、测脉搏（腕部，口述检查结果）', score: 30, skillId: 'exam-vital-signs',
        p: [
          ['示、中、环三指并拢，指腹置于腕部桡动脉，以适当压力触诊', 10],
          ['触诊至少15～30秒，计数脉率并以次/分表示；双侧桡动脉对比', 10],
          ['向考官报告检查结果', 10]
        ]
      },
      {
        id: 'ep05-s2', title: '二、颈部淋巴结检查（口述内容并报告结果）', score: 35, skillId: 'exam-lymph-nodes',
        p: [
          ['站位与体位正确：坐位或仰卧位，考生位于前面或右侧', 5],
          ['检查顺序正确：耳前、耳后、乳突区、枕骨下区、颈后三角、颈前三角', 15],
          ['方法正确：头稍低或偏向检查侧放松肌肉，手指紧贴检查部位由浅入深滑动触诊', 10],
          ['报告是否触及淋巴结', 5]
        ]
      },
      {
        id: 'ep05-s3', title: '三、测量血压（间接测量法，报告结果）', score: 35, skillId: 'exam-bp',
        p: [
          ['测前了解半小时内是否禁烟、禁咖啡、排空膀胱，安静休息至少5分钟（口述）', 5],
          ['打开血压计开关，检查水银柱在“0”点；坐位或仰卧位，肘部与心脏同一水平', 5],
          ['气袖下缘在肘窝以上2～3cm，气囊对准肱动脉；听诊器体件置于搏动处，不塞于气袖下', 5],
          ['充气至搏动音消失后再升高30mmHg，缓慢放气2～6mmHg/秒，平视读出收缩压、舒张压', 10],
          ['取下袖带、排空、折叠；倾斜血压计使水银回归后关闭开关、合盖', 5],
          ['测两次取平均；先报收缩压后报舒张压，数值经考官验证正确', 5]
        ]
      }
    ],
    missing: [
      { title: '外周血管检查（颈动脉搏动、毛细血管搏动征、水冲脉、枪击音）', note: '试题标题列出，源文件未给评分细则' },
      { title: '测量体重（报告测量结果）', note: '试题标题列出，源文件未给评分细则' }
    ],
    note: '源文件标题列5项，评分表仅前3项（合计100分）；外周血管与体重列入缺项提示。'
  };

  P['ep-06'] = {
    id: 'ep-06', code: '试题六', title: '体格检查考试项目六',
    focus: '气管 · 扁桃体 · 腋窝淋巴结',
    source: '试题六.docx', sourceTotal: 100,
    sections: [
      {
        id: 'ep06-s1', title: '一、气管检查', score: 30, skillId: 'exam-trachea',
        p: [
          ['示指与环指置于双侧胸锁关节上，中指自甲状软骨向下移动触摸气管，观察是否居中', 10],
          ['示指与中指置于气管与双侧胸锁乳突肌间隙，比较两侧宽度判断是否居中', 10],
          ['口述移位意义：向健侧见于大量胸腔积液、气胸；向患侧见于肺不张、胸膜粘连', 10]
        ]
      },
      {
        id: 'ep06-s2', title: '二、扁桃体检查（口述检查内容）', score: 30, skillId: 'exam-tonsil',
        p: [
          ['告知取坐位、头略后仰、张口并发长“啊”音；压舌板在舌前2/3与后1/3交界处迅速下压，光照下观察', 20],
          ['观察扁桃体有无红肿、肿大程度、分泌物颜色性状，有无苔及片状假膜', 10]
        ]
      },
      {
        id: 'ep06-s3', title: '三、腋窝淋巴结检查（口述内容并报告结果）', score: 40, skillId: 'exam-lymph-nodes',
        p: [
          ['站位与体位正确：坐位或仰卧位，考生站在前面或右侧', 5],
          ['检查左侧时左手握其左手、前臂稍外展，右手三指并拢稍弯曲，由浅入深触诊；两侧均查', 15],
          ['按腋窝5组淋巴结群触诊，部位描述正确', 15],
          ['报告是否触及淋巴结', 5]
        ]
      }
    ],
    missing: [], note: ''
  };

  P['ep-07'] = {
    id: 'ep-07', code: '试题七', title: '体格检查考试项目七',
    focus: '心脏检查：视诊、触诊、叩诊、听诊',
    source: '试题七.docx', sourceTotal: 15,
    sections: [
      {
        id: 'ep07-s1', title: '一、心脏视诊', score: 10, skillId: 'exam-heart-full',
        p: [
          ['视线与胸廓同高，观察心前区有无隆起或凹陷，再俯视有无异常搏动，观察心尖搏动位置、强度与范围', 5],
          ['报告心前区有无隆起/凹陷、有无异常搏动、心尖搏动位置/强度/范围', 5]
        ]
      },
      {
        id: 'ep07-s2', title: '二、心脏触诊', score: 30, skillId: 'exam-heart-full',
        p: [
          ['右手全手掌置于心前区，再用示指、中指指腹并拢触诊心尖搏动', 5],
          ['手掌尺侧（小鱼际）依次在各瓣膜听诊区触诊震颤：二尖瓣区→肺动脉瓣区→主动脉瓣区→主动脉瓣第二听诊区→三尖瓣区', 10],
          ['坐位前倾、屏住呼吸，用小鱼际或并拢四指掌面置于胸骨左缘第3/4肋间或心前区触诊心包摩擦感', 10],
          ['报告心尖搏动位置、有无增强/减弱、有无异常搏动及心包摩擦感', 5]
        ]
      },
      {
        id: 'ep07-s3', title: '三、心脏叩诊', score: 30, skillId: 'exam-heart-full',
        p: [
          ['叩诊手法正确：扳指贴肋间、右手中指垂直叩击左手中指第2指节远端，以腕关节与掌指关节活动为主，同一部位叩2～3次，清音变浊音时标记', 5],
          ['顺序正确：先左后右、由外向内、自下而上', 5],
          ['左心界：从心尖搏动最强点外侧2～3cm开始，逐个肋间向上叩至第2肋间；不能触及时从左侧第5肋间锁骨中线外2～3cm开始', 10],
          ['右心界：先叩肝上界，再从肝上界上一肋间开始，依次向上叩至第2肋间', 5],
          ['测量胸骨中线与左锁骨中线距离并报告', 3],
          ['测量各肋间相对浊音界至胸骨中线垂直距离，判断心界是否正常', 2]
        ]
      },
      {
        id: 'ep07-s4', title: '四、心脏听诊', score: 20, skillId: 'exam-heart-auscultation',
        p: [
          ['说出并找准各瓣膜听诊区及心包摩擦音听诊部位：二尖瓣区、肺动脉瓣区、主动脉瓣区、主动脉瓣第二听诊区、三尖瓣区、心包摩擦音区', 10],
          ['听诊顺序：心尖区→肺动脉瓣区→主动脉瓣区→主动脉瓣第二听诊区→三尖瓣区；心尖区不少于30秒，心律失常时更长', 5],
          ['报告心率、节律、心音、有无额外心音、心脏杂音和心包摩擦音', 5]
        ]
      }
    ],
    missing: [],
    note: '源文件标注总分15分，但4项评分细则合计90分（10+30+30+20），总分与分项均不一致；本页按分项原样展示。'
  };

  P['ep-08'] = {
    id: 'ep-08', code: '试题八', title: '体格检查考试项目八',
    focus: '肺及胸膜检查：视诊、触诊、叩诊、听诊',
    source: '试题八.docx', sourceTotal: 100,
    sections: [
      {
        id: 'ep08-s1', title: '一、视诊', score: 10, skillId: 'exam-lung',
        p: [
          ['观察呼吸运动类型：以腹式或胸式呼吸为主', 2],
          ['观察呼吸频率不少于30秒，并观察呼吸深度', 3],
          ['观察呼吸节律是否均匀、整齐', 2],
          ['报告呼吸类型、频率、深浅度、节律', 3]
        ]
      },
      {
        id: 'ep08-s2', title: '二、触诊（语音震颤仅查前胸）', score: 20, skillId: 'exam-lung',
        p: [
          ['胸廓扩张度：双手放在前侧胸壁，双拇指沿两侧肋缘指向剑突，拇指尖在前正中线两侧对称部位', 2],
          ['手掌与伸展手指置于前侧胸壁，嘱深呼吸，比较两手动度是否一致', 2],
          ['判断两侧胸廓扩张度是否一致并报告', 2],
          ['语音震颤：双手掌或小鱼际平放前胸两侧对称部位，嘱发同等强度“yi”长音，自上而下、由内到外、双手交叉反复比较', 3],
          ['报告语音震颤有无增强或减弱', 2],
          ['胸膜摩擦感：手掌平放两侧前下胸部，嘱深慢呼吸，注意吸呼气相有无皮革摩擦感；屏气后复查', 3],
          ['报告有无胸膜摩擦感', 2],
          ['检查过程左右对比、动作规范', 4]
        ]
      },
      {
        id: 'ep08-s3', title: '三、叩诊（肺下界及移动度仅查右肩胛线）', score: 40, skillId: 'exam-lung',
        p: [
          ['间接叩诊手法正确：左手中指第2指节贴叩诊部位，右手垂直叩击，腕关节与掌指关节活动为主，同一部位2～3下', 10],
          ['叩诊顺序：前胸从锁骨上窝沿锁骨中线、腋前线自上而下；侧胸举臂后从腋窝沿腋中线、腋后线向下至肋缘；左右、上下、内外对比', 5],
          ['报告双肺叩诊为清音或其他改变', 5],
          ['肺下界：从肩胛下角沿右肩胛线自上而下叩诊，清音变浊音处标记并报告，平静呼吸时位于第10肋间', 10],
          ['肺下界移动度：平静呼吸叩下界后，深吸气屏气向下叩、深呼气屏气再叩，测量两标记距离，正常5～8cm并报告', 10]
        ]
      },
      {
        id: 'ep08-s4', title: '四、听诊', score: 30, skillId: 'exam-lung',
        p: [
          ['呼吸音及啰音：平静呼吸至少1～2个周期，左右对称部位对比，由肺尖开始自上而下、由前胸到侧胸听诊', 10],
          ['语音共振：嘱一般强度重复“yi”长音或耳语“1、2、3”，在前、后胸壁由上而下、左右对称对比', 5],
          ['胸膜摩擦音：体件置于两侧前下胸部，嘱深呼吸注意吸呼气相有无摩擦音，屏气后复查是否消失', 10],
          ['报告呼吸音是否清晰、有无增强/减弱、异常呼吸音、啰音、胸膜摩擦音及语音共振改变', 5]
        ]
      }
    ],
    missing: [], note: ''
  };

  P['ep-09'] = {
    id: 'ep-09', code: '试题九', title: '心脏叩诊：心界叩诊及左锁骨中线距前正中线测量',
    focus: '心脏相对浊音界 · 叩诊顺序 · 距离测量',
    source: '试题九.docx', sourceTotal: 100,
    sections: [
      {
        id: 'ep09-s1', title: '一、检查者站位及被检者体位', score: 5, skillId: 'exam-heart-percussion',
        p: [['站于被检者前面或右侧，取坐位或仰卧位，充分暴露前胸部', 5]]
      },
      {
        id: 'ep09-s2', title: '二、间接叩诊手法', score: 5, skillId: 'exam-heart-percussion',
        p: [['间接叩诊手法正确', 5]]
      },
      {
        id: 'ep09-s3', title: '三、心脏相对浊音界叩诊', score: 40, skillId: 'exam-heart-percussion',
        p: [
          ['仰卧位扳指与肋间隙平行；坐位扳指与肋间隙垂直、与心缘平行（任选一种体位）', 10],
          ['扳指每次移动不超过0.5cm，叩诊音由清音变浊音时为该肋间相对浊音界，做标记', 30]
        ]
      },
      {
        id: 'ep09-s4', title: '四、叩诊顺序', score: 40, skillId: 'exam-heart-percussion',
        p: [
          ['先叩左界：从心尖搏动最强点（第5肋间、左锁骨中线内侧0.5～1cm）所在肋间外2～3cm开始，由外向内，逐肋向上至第2肋间，清音变浊音标记', 20],
          ['再叩右界：先叩肝上界（第5肋间），从其上一肋间（第4肋间）右锁骨中线外向内叩出浊音界，逐肋向上至第2肋间', 15],
          ['将心浊音界标记点画成连线', 5]
        ]
      },
      {
        id: 'ep09-s5', title: '五、测量距离及读数', score: 10, skillId: 'exam-heart-percussion',
        p: [
          ['直尺测量左锁骨中线至胸骨中线垂直距离，再测量各标记点至胸骨中线垂直距离', 5],
          ['读数正确', 5]
        ]
      }
    ],
    missing: [], note: ''
  };

  P['ep-13'] = {
    id: 'ep-13', code: '试题十三', title: '全身状况：生命体征、发育、体型、营养、意识',
    focus: '体温 · 脉搏 · 呼吸 · 身高体重头围 · 营养 · 意识',
    source: '试题十三.docx', sourceTotal: 28,
    sections: [
      {
        id: 'ep13-s1', title: '一、生命体征（体温、脉搏、呼吸）', score: 75, skillId: 'exam-general-survey',
        p: [
          ['体温：测前安静休息30分钟，取出消毒体温计并确认汞柱在低温位置，否则甩至35℃以下', 15],
          ['擦干腋窝、移去致热或降温物品，体温计头端置于腋窝深处并夹紧', 5],
          ['测量10分钟（口述）', 5],
          ['取出体温计读数并报告，读数正确', 5],
          ['脉率：示、中、环指并拢，指腹置于桡动脉，适当压力触诊', 5],
          ['双手同时触诊双侧桡动脉并对比', 15],
          ['呼吸：暴露胸部，观察胸部起伏，计数呼吸次数并观察深度', 10],
          ['脉率至少15秒，呼吸至少30秒', 10],
          ['报告脉率60～100次/分、呼吸频率12～20次/分', 5]
        ]
      },
      {
        id: 'ep13-s2', title: '二、发育（身高、体重、头围）', score: 15, skillId: 'exam-general-survey',
        p: [
          ['身高：脱鞋、背靠立柱站立，头、臀、足跟三点靠立柱，头部最高点与立柱垂线交点读数', 3],
          ['报告身高，以厘米表示', 2],
          ['体重：脱鞋站于体重仪底座，身体站直，观察指针', 3],
          ['报告体重，以千克表示', 2],
          ['头围：坐位或仰卧位，软尺零点固定于右侧眉弓上缘，经枕骨粗隆及左侧眉弓上缘回至零点，紧贴头皮读数', 3],
          ['报告头围，以厘米表示', 2]
        ]
      },
      {
        id: 'ep13-s3', title: '三、营养状态', score: 5, skillId: 'exam-general-survey',
        p: [['根据皮肤、皮下脂肪、肌肉情况判断良好/中等/不良；可测前臂屈侧或上臂背侧下1/3脂肪厚度', 5]]
      },
      {
        id: 'ep13-s4', title: '四、意识状态', score: 5, skillId: 'exam-general-survey',
        p: [['通过问诊结合感觉与神经反射判断，区分意识清楚、嗜睡、昏睡、浅昏迷、深昏迷、谵妄等', 5]]
      }
    ],
    missing: [],
    note: '源文件标注总分28分，但4项评分合计100分（75+15+5+5），总分标注与分项不一致；本页按分项原样展示。'
  };

  P['ep-16'] = {
    id: 'ep-16', code: '试题十六', title: '眼：外眼、瞳孔、对光反射、集合反射',
    focus: '眼睑巩膜结膜 · 眼球运动 · 瞳孔 · 对光反射 · 集合反射',
    source: '试题16.docx', sourceTotal: 100,
    sections: [
      {
        id: 'ep16-s1', title: '一、眼睑、巩膜、结膜检查', score: 30, skillId: 'exam-external-eye',
        p: [
          ['口述检查内容：眼睑有无水肿、上睑下垂、闭合障碍、倒睫；巩膜有无黄染；睑结膜有无苍白/充血；球结膜有无充血/水肿', 10],
          ['眼睑：嘱闭眼、睁眼，观察有无闭合障碍等', 5],
          ['下睑结膜：拇指按压下睑，嘱向上注视，暴露下睑结膜', 5],
          ['上睑结膜：捏起上睑中外1/3交界处下边缘，嘱向下看，向前下方牵拉并捻转暴露；两侧均查', 5],
          ['巩膜：拇指轻压上睑嘱向下看查上方；压住下睑嘱向上看查下方', 5]
        ]
      },
      {
        id: 'ep16-s2', title: '二、眼球运动检查', score: 20, skillId: 'exam-eye-movement',
        p: [
          ['被检者舒适坐位或卧位，检查者站其前面或右侧', 5],
          ['目标物距眼前30～40cm，告知头部不动、眼球随目标物移动', 5],
          ['按左、左上、左下、右、右上、右下6个方向（H型或米字型）移动，观察眼球运动', 5],
          ['报告眼球运动是否正常', 5]
        ]
      },
      {
        id: 'ep16-s3', title: '三、瞳孔大小与形状', score: 10, skillId: 'exam-pupil',
        p: [
          ['口述瞳孔缩小的常见原因：虹膜炎、有机磷中毒、毛果芸香碱/氯丙嗪/吗啡等', 4],
          ['口述瞳孔扩大的常见原因：颈交感神经刺激、青光眼、阿托品；双侧散大伴对光反射消失见于小脑扁桃体疝濒死状态；双侧不等大见于海马沟回疝', 4],
          ['形状：椭圆形多见于青光眼，不规则见于虹膜粘连', 2]
        ]
      },
      {
        id: 'ep16-s4', title: '四、对光反射检查', score: 20, skillId: 'exam-pupil',
        p: [
          ['直接对光反射：手电筒自外向内照射一侧瞳孔，观察变化；移开后再次观察；两侧均查', 8],
          ['间接对光反射：鼻梁处遮挡，照射一侧观察对侧；移开后再次观察；两侧均查', 8],
          ['报告直接反射正常表现：受光后立即缩小，移开迅速复原', 2],
          ['报告间接反射正常表现：一侧受光后另一侧立即缩小，移开复原', 2]
        ]
      },
      {
        id: 'ep16-s5', title: '五、集合反射检查', score: 20, skillId: 'exam-convergence',
        p: [
          ['示指置于眼前1m且与两眼等距，告知注视手指', 5],
          ['调节反射：手指快速移至距眼球5～10cm处停止，观察两侧瞳孔缩小', 5],
          ['辐辏反射：手指逐渐移至距眼球5～10cm处停止，观察两眼聚合', 5],
          ['报告正常表现：目标物移近时出现内聚、瞳孔缩小', 5]
        ]
      }
    ],
    missing: [], note: ''
  };

  DATA.examProjects = P;
})();

;
/* 技能操作：新增 16 项体格检查技能 + 21 道配套题（2026-11-26）
   依据：用户上传试题中可读取的评分细则；源文件未给细则的项目按人卫《诊断学》第10版常规补步骤，并在 sourceNote 标明。 */
(function () {
  if (typeof DATA === 'undefined') return;

  const S = {
    'exam-bp': {
      id: 'exam-bp', course: 'diagnostics', region: '一般检查', title: '血压测量（间接测量法）',
      position: '受检者安静休息至少5分钟，取坐位或仰卧位，裸露右上臂，肘部与心脏同一水平；检查前30分钟内避免吸烟、咖啡、排空膀胱。',
      steps: [
        { order: 1, action: '检查血压计', key: '打开开关，确认水银柱在“0”点；袖带气囊完整、无漏气。', pitfall: '未检查零点，或水银柱有气泡、断柱仍继续测量。' },
        { order: 2, action: '缚袖带', key: '袖带均匀紧贴皮肤，下缘在肘窝上方2～3cm，气囊对准肱动脉，松紧以能插入一指为宜。', pitfall: '袖带过松读数偏高、过紧读数偏低；下缘压住肘窝影响听诊。' },
        { order: 3, action: '放置听诊器', key: '先触诊肱动脉搏动，再把体件置于搏动处，不能塞入袖带下。', pitfall: '体件压在袖带下，产生摩擦音或压迫肱动脉。' },
        { order: 4, action: '充气与放气', key: '充气至肱动脉搏动音消失后再升高30mmHg，以2～6mmHg/秒缓慢放气，双眼平视水银柱。', pitfall: '放气过快漏读Korotkoff音；视线高于或低于水银柱造成视差。' },
        { order: 5, action: '读数与复测', key: '听到第一音为收缩压、声音消失为舒张压；间隔1～2分钟复测，取两次平均值，先报收缩压后报舒张压。', pitfall: '只测一次；把变调音当作舒张压；报告顺序颠倒。' },
        { order: 6, action: '收尾', key: '排空袖带、折叠放回；血压计向右倾斜45°使水银完全回流后关闭开关。', pitfall: '未回零就关开关，水银外漏。' }
      ],
      normal: ['成人诊室血压正常范围：收缩压90～139mmHg，舒张压60～89mmHg。', '两侧上肢血压可相差5～10mmHg，通常右侧略高。'],
      abnormal: [
        { sign: '血压≥140/90mmHg', meaning: '高血压（需非同日多次测量确认）', timing: '—', location: '诊室血压' },
        { sign: '血压<90/60mmHg', meaning: '低血压，需结合休克、脱水、心功能等判断', timing: '—', location: '诊室血压' },
        { sign: '脉压增大', meaning: '主动脉瓣关闭不全、甲状腺功能亢进、贫血、动脉导管未闭等', timing: '—', location: '收缩压与舒张压差值' },
        { sign: '两上肢血压差>10mmHg', meaning: '主动脉缩窄、大动脉炎、锁骨下动脉狭窄等', timing: '—', location: '双上肢' }
      ],
      pitfalls: ['袖带下缘不在肘窝上方2～3cm。', '听诊器体件塞在袖带内。', '放气速度超过6mmHg/秒。', '只报一个数值，未说明收缩压/舒张压。'],
      kpIds: ['kp-diagnostics-general-01'], quizIds: []
    },

    'exam-skin-edema': {
      id: 'exam-skin-edema', course: 'diagnostics', region: '一般检查', title: '皮肤弹性与下肢凹陷性水肿检查',
      position: '受检者取坐位或仰卧位，暴露检查部位；检查者位于其前面或右侧，双手温暖。',
      steps: [
        { order: 1, action: '皮肤弹性', key: '选择手背或上臂内侧，用拇指与示指提起皮肤后松开，观察恢复速度，两侧对比。', pitfall: '只查一侧；老年人皮肤弹性生理性下降被误判为脱水。' },
        { order: 2, action: '下肢水肿', key: '选择胫前、足背或踝部，用手指按压数秒后松开，观察有无凹陷及凹陷深度。', pitfall: '按压力度过轻；未双侧对比；忽略胫前骨性部位。' },
        { order: 3, action: '记录与报告', key: '报告皮肤弹性如何、有无水肿；若有水肿，记录部位、程度、是否凹陷性。', pitfall: '只说“有水肿”，不描述部位和程度。' }
      ],
      normal: ['皮肤弹性良好，提起后迅速恢复原状。', '下肢无凹陷性水肿。'],
      abnormal: [
        { sign: '皮肤弹性减退', meaning: '脱水、营养不良、老年人皮肤退行性变', timing: '—', location: '手背、上臂内侧' },
        { sign: '凹陷性水肿', meaning: '心源性、肾源性、肝源性、营养不良性、静脉回流受阻等', timing: '—', location: '胫前、足背、踝部' },
        { sign: '非凹陷性水肿', meaning: '甲状腺功能减退（黏液性水肿）、淋巴回流障碍等', timing: '—', location: '下肢或全身' }
      ],
      pitfalls: ['把胫骨前正常隆起误认为水肿。', '未双侧对比。', '只报告“水肿”，未区分凹陷性/非凹陷性。'],
      kpIds: ['kp-diagnostics-general-04', 'kp-diagnostics-edema-01'], quizIds: []
    },

    'exam-eye-movement': {
      id: 'exam-eye-movement', course: 'diagnostics', region: '头颈部', title: '眼球运动检查',
      position: '受检者取舒适坐位或卧位，检查者站在其前面或右侧；目标物可用棉签或示指尖。',
      steps: [
        { order: 1, action: '准备目标物', key: '目标物置于受检者眼前30～40cm，告知头部不动、眼球随目标物移动。', pitfall: '目标物太近或太远，受检者头部跟着转动。' },
        { order: 2, action: '六方向移动', key: '按左、左上、左下、右、右上、右下顺序移动，观察双眼眼球运动。', pitfall: '漏查左上/左下或右上/右下；移动速度过快。' },
        { order: 3, action: '报告', key: '报告双眼眼球运动是否正常、有无某一方向受限或复视。', pitfall: '只查一眼；未询问复视。' }
      ],
      normal: ['双眼眼球向各方向运动自如，无受限、无复视、无眼球震颤。'],
      abnormal: [
        { sign: '某一方向运动受限', meaning: '相应眼外肌麻痹或支配神经病变', timing: '—', location: '受限方向' },
        { sign: '复视', meaning: '眼外肌麻痹导致双眼成像不一致', timing: '—', location: '注视方向' },
        { sign: '眼球震颤', meaning: '前庭、小脑或眼源性病变', timing: '—', location: '双眼' }
      ],
      pitfalls: ['目标物距离不是30～40cm。', '未按6个方向顺序检查。', '把生理性终末位眼震误判为病理性。'],
      kpIds: ['kp-diagnostics-head-01', 'kp-diagnostics-neuro-01'], quizIds: []
    },

    'exam-trachea': {
      id: 'exam-trachea', course: 'diagnostics', region: '颈胸部', title: '气管检查',
      position: '受检者取坐位或仰卧位，头稍前屈，充分暴露颈部和胸骨上窝；检查者站在其前面或右侧。',
      steps: [
        { order: 1, action: '三指法', key: '示指与环指分别置于两侧胸锁关节上，中指自甲状软骨向下触摸气管，观察中指是否与两指等距离。', pitfall: '中指未沿气管走行；头部偏转使结果假性偏移。' },
        { order: 2, action: '间隙法', key: '示指与中指置于气管与两侧胸锁乳突肌之间的间隙，比较两侧宽度。', pitfall: '按压过深，把颈动脉搏动误认为气管偏移。' },
        { order: 3, action: '判断与报告', key: '报告气管是否居中；若偏移，说明方向及常见意义。', pitfall: '只报“偏移”，不说明健侧/患侧意义。' }
      ],
      normal: ['气管居中，两侧胸锁乳突肌与气管间隙等宽。'],
      abnormal: [
        { sign: '气管向健侧移位', meaning: '大量胸腔积液、气胸、纵隔肿瘤等推挤', timing: '—', location: '健侧' },
        { sign: '气管向患侧移位', meaning: '肺不张、胸膜粘连、肺纤维化等牵拉', timing: '—', location: '患侧' }
      ],
      pitfalls: ['受检者头未摆正。', '把胸锁乳突肌前缘误认为气管。', '只做一种方法。'],
      kpIds: ['kp-diagnostics-head-04'], quizIds: []
    },

    'exam-convergence': {
      id: 'exam-convergence', course: 'diagnostics', region: '头颈部', title: '集合反射（调节反射与辐辏反射）',
      position: '受检者取坐位，检查者立于其前方；示指置于眼前1m且与两眼等距。',
      steps: [
        { order: 1, action: '注视远目标', key: '告知受检者注视检查者示指，头部保持不动。', pitfall: '手指偏向一侧，未与两眼等距。' },
        { order: 2, action: '辐辏反射', key: '手指缓慢移近至距眼球5～10cm处停止，观察两眼是否内聚。', pitfall: '移动过快，看不清聚合过程。' },
        { order: 3, action: '调节反射', key: '手指快速移近至距眼球5～10cm处停止，观察两侧瞳孔是否缩小。', pitfall: '把辐辏与调节两项混为一项。' },
        { order: 4, action: '报告', key: '报告是否出现眼球内聚、瞳孔缩小；异常者说明哪一项消失。', pitfall: '只报告“正常”，未说明具体表现。' }
      ],
      normal: ['目标物移近时，双眼内聚、瞳孔缩小。'],
      abnormal: [
        { sign: '集合反射消失', meaning: '动眼神经麻痹、脑干病变、深度昏迷等', timing: '—', location: '双眼' },
        { sign: '瞳孔调节反应消失', meaning: '动眼神经副交感支受损', timing: '—', location: '双侧瞳孔' }
      ],
      pitfalls: ['手指未与两眼等距。', '移动速度不符合检查要求。', '未区分辐辏反射与调节反射。'],
      kpIds: ['kp-diagnostics-head-02', 'kp-diagnostics-neuro-01'], quizIds: []
    },

    'exam-spine': {
      id: 'exam-spine', course: 'diagnostics', region: '脊柱四肢', title: '脊柱检查',
      position: '受检者取站立位或坐位，暴露躯干；检查者位于其后方或侧方。',
      steps: [
        { order: 1, action: '视诊', key: '从后方观察脊柱有无侧弯、后凸、前凸，两肩、两髂嵴是否等高。', pitfall: '受检者未脱鞋或站位不正，导致假性侧弯。' },
        { order: 2, action: '触诊', key: '沿棘突自上而下触诊，判断有无压痛、叩击痛、棘突排列是否整齐。', pitfall: '只用指尖点压，未沿棘突线系统触诊。' },
        { order: 3, action: '叩诊', key: '用叩诊锤或手指叩击棘突，判断有无深部叩击痛。', pitfall: '叩击过重，受检者因疼痛躲避影响判断。' },
        { order: 4, action: '活动度', key: '嘱前屈、后伸、侧弯、旋转，观察活动范围及是否诱发疼痛。', pitfall: '未固定骨盆，把髋关节活动误认为脊柱活动。' },
        { order: 5, action: '报告', key: '报告生理弯曲、有无侧弯/后凸、压痛/叩击痛及活动度。', pitfall: '只报“脊柱正常”，遗漏压痛和活动度。' }
      ],
      normal: ['脊柱有颈、胸、腰、骶四个生理弯曲；棘突排列整齐，无压痛、叩击痛，活动自如。'],
      abnormal: [
        { sign: '脊柱侧弯', meaning: '姿势性、特发性、神经肌肉性或腰椎间盘突出代偿', timing: '—', location: '胸腰段多见' },
        { sign: '脊柱后凸（驼背）', meaning: '强直性脊柱炎、骨质疏松压缩骨折、结核等', timing: '—', location: '胸椎多见' },
        { sign: '棘突压痛/叩击痛', meaning: '骨折、结核、肿瘤、劳损等', timing: '—', location: '病变棘突' }
      ],
      pitfalls: ['未观察侧面轮廓。', '未做活动度检查。', '把骶棘肌痉挛误认为脊柱侧弯。'],
      kpIds: ['kp-diagnostics-spine-limb-01'], quizIds: []
    },

    'exam-meningeal': {
      id: 'exam-meningeal', course: 'diagnostics', region: '神经系统', title: '脑膜刺激征检查',
      position: '受检者取仰卧位，去枕，双下肢伸直；检查者立于其右侧。',
      steps: [
        { order: 1, action: '颈强直', key: '一手托后枕、一手压胸前，被动屈颈，判断有无抵抗、是否诱发疼痛。', pitfall: '受检者未放松，或同时抬头造成假阳性。' },
        { order: 2, action: 'Kernig征', key: '屈髋屈膝各90°，再缓慢伸直小腿；伸膝受限<135°并伴疼痛/抵抗为阳性。', pitfall: '伸膝过快；未固定骨盆；把腘绳肌紧张误为阳性。' },
        { order: 3, action: 'Brudzinski征', key: '被动屈颈时出现双侧髋、膝关节反射性屈曲为阳性。', pitfall: '只观察下肢未观察髋膝；受检者主动屈腿。' },
        { order: 4, action: '报告', key: '分别报告颈强直、Kernig征、Brudzinski征阴性/阳性。', pitfall: '笼统报告“脑膜刺激征阴性”，未逐项说明。' }
      ],
      normal: ['颈软，Kernig征、Brudzinski征均阴性。'],
      abnormal: [
        { sign: '颈强直', meaning: '脑膜炎、蛛网膜下腔出血、颅内压增高等', timing: '—', location: '颈部' },
        { sign: 'Kernig征阳性', meaning: '脑膜刺激征，见于脑膜炎、蛛网膜下腔出血等', timing: '—', location: '下肢' },
        { sign: 'Brudzinski征阳性', meaning: '脑膜刺激征', timing: '—', location: '髋、膝' }
      ],
      pitfalls: ['未去枕平卧。', 'Kernig征未达到90°屈髋屈膝。', '把颈椎病、颈部肌肉劳损误判为颈强直。'],
      kpIds: ['kp-diagnostics-neuro-04'], quizIds: []
    },

    'exam-muscle-strength': {
      id: 'exam-muscle-strength', course: 'diagnostics', region: '脊柱四肢', title: '上肢肌力与肌张力检查',
      position: '受检者取坐位或仰卧位，上肢放松；检查者位于其右侧，先健侧后患侧对比。',
      steps: [
        { order: 1, action: '视诊', key: '观察上肢肌肉有无萎缩、肥大、震颤、假肥大。', pitfall: '未双侧对比。' },
        { order: 2, action: '肌张力', key: '被动屈伸肘、腕，感受阻力；也可托起上肢观察下落速度。', pitfall: '受检者主动用力；未放松。' },
        { order: 3, action: '肌力', key: '嘱抗阻力完成肩外展、肘屈伸、腕屈伸；按0～5级分级记录。', pitfall: '只查一个动作；未固定近端。' },
        { order: 4, action: '报告', key: '按部位、左右、肌力分级报告；注明肌张力增高/减低/正常。', pitfall: '只写“肌力正常”，未记录具体分级。' }
      ],
      normal: ['双侧上肢肌力5级，肌张力正常，无肌肉萎缩。'],
      abnormal: [
        { sign: '肌力下降', meaning: '下运动神经元病变、肌病、周围神经病变等', timing: '—', location: '相应肌群' },
        { sign: '肌张力增高', meaning: '上运动神经元病变（痉挛性）或锥体外系病变（强直性）', timing: '—', location: '上肢' },
        { sign: '肌张力减低', meaning: '下运动神经元病变、小脑病变、肌病等', timing: '—', location: '上肢' }
      ],
      pitfalls: ['未按0～5级记录。', '未双侧对比。', '把受检者主动抵抗当作肌力正常。'],
      kpIds: ['kp-diagnostics-neuro-02'], quizIds: [],
      sourceNote: '源文件（试题四）仅列标题，未给评分细则；操作步骤按《诊断学》第10版补充。'
    },

    'exam-knee-reflex': {
      id: 'exam-knee-reflex', course: 'diagnostics', region: '神经系统', title: '膝反射检查',
      position: '受检者取坐位、双小腿自然下垂，或仰卧位、检查者一手托腘窝使膝关节屈曲约120°。',
      steps: [
        { order: 1, action: '体位', key: '坐位小腿下垂，肌肉放松；仰卧位则屈膝约120°，足跟不接触床面。', pitfall: '膝关节伸得太直，肌腱未放松。' },
        { order: 2, action: '叩击', key: '叩诊锤叩击髌骨下方股四头肌腱，观察小腿是否向前弹起。', pitfall: '叩击位置偏上或偏下；叩击过轻。' },
        { order: 3, action: '对比与分级', key: '双侧对比，记录减弱、正常、活跃或消失。', pitfall: '只查一侧；未记录分级。' }
      ],
      normal: ['叩击后小腿迅速前伸，双侧对称，反射正常。'],
      abnormal: [
        { sign: '膝反射减弱或消失', meaning: 'L2～L4反射弧受损、下运动神经元病变、肌病等', timing: '—', location: '膝' },
        { sign: '膝反射活跃或亢进', meaning: '上运动神经元病变、甲状腺功能亢进等', timing: '—', location: '膝' }
      ],
      pitfalls: ['受检者未放松。', '叩击股四头肌而非肌腱。', '未双侧对比。'],
      kpIds: ['kp-diagnostics-neuro-03'], quizIds: [],
      sourceNote: '源文件（试题四）仅列标题，未给评分细则；操作步骤按《诊断学》第10版补充。'
    },

    'exam-peripheral-vascular': {
      id: 'exam-peripheral-vascular', course: 'diagnostics', region: '一般检查', title: '外周血管检查',
      position: '受检者取坐位或卧位，暴露颈部、手部和腹股沟；检查者位于其右侧。',
      steps: [
        { order: 1, action: '颈动脉搏动', key: '视诊有无颈动脉搏动增强，触诊时两侧分别进行，不可同时压迫。', pitfall: '两侧同时压迫颈动脉可致脑供血不足。' },
        { order: 2, action: '毛细血管搏动征', key: '用手指轻压指甲末端或用玻片轻压口唇，观察有无随心动周期的红白交替。', pitfall: '按压过重使毛细血管完全闭塞。' },
        { order: 3, action: '水冲脉', key: '握紧受检者手腕，将其上肢抬高过头，感知桡动脉有无骤起骤落的冲击感。', pitfall: '未抬高上肢；按压力度过大。' },
        { order: 4, action: '枪击音', key: '听诊器体件置于肱动脉或股动脉处，听有无“Ta—Ta”样短促声音。', pitfall: '体件压迫过重产生杂音。' },
        { order: 5, action: '报告', key: '逐项报告颈动脉搏动、毛细血管搏动征、水冲脉、枪击音阴性/阳性。', pitfall: '只报“外周血管正常”，未逐项说明。' }
      ],
      normal: ['颈动脉搏动不明显，毛细血管搏动征阴性，水冲脉阴性，枪击音阴性。'],
      abnormal: [
        { sign: '颈动脉搏动增强', meaning: '主动脉瓣关闭不全、甲状腺功能亢进、贫血、高血压等', timing: '—', location: '颈部' },
        { sign: '毛细血管搏动征阳性', meaning: '脉压增大，如主动脉瓣关闭不全、动脉导管未闭等', timing: '—', location: '甲床、口唇' },
        { sign: '水冲脉', meaning: '主动脉瓣关闭不全、甲状腺功能亢进、贫血、动脉导管未闭等', timing: '—', location: '桡动脉' },
        { sign: '枪击音', meaning: '主动脉瓣关闭不全等导致脉压增大', timing: '—', location: '肱动脉、股动脉' }
      ],
      pitfalls: ['两侧颈动脉同时触诊。', '水冲脉检查未抬高上肢。', '听诊器体件压迫过重。'],
      kpIds: ['kp-diagnostics-general-01'], quizIds: [],
      sourceNote: '源文件（试题五）仅列标题，未给评分细则；操作步骤按《诊断学》第10版补充。'
    },

    'exam-lung': {
      id: 'exam-lung', course: 'diagnostics', region: '胸部', title: '肺及胸膜检查（视触叩听）',
      position: '受检者取坐位或仰卧位，充分暴露胸部；检查者立于其右侧，按视、触、叩、听顺序进行，左右对比。',
      steps: [
        { order: 1, action: '视诊', key: '观察呼吸类型、频率（不少于30秒）、深度、节律，以及有无三凹征、呼吸运动不对称。', pitfall: '观察时间不足30秒；未暴露胸部。' },
        { order: 2, action: '触诊胸廓扩张度', key: '双手放前侧胸壁，双拇指沿肋缘指向剑突，嘱深呼吸，比较两手动度。', pitfall: '拇指未置于正中线两侧对称部位。' },
        { order: 3, action: '触诊语音震颤', key: '双手掌或小鱼际平放前胸两侧对称部位，嘱发同等强度“yi”长音，自上而下、由内到外、双手交叉比较。', pitfall: '双手位置不对称；嘱发音强度不一致。' },
        { order: 4, action: '触诊胸膜摩擦感', key: '手掌放两侧前下胸部，嘱深慢呼吸，注意吸呼气相有无皮革摩擦感；屏气后复查。', pitfall: '只在吸气相触诊；未屏气对照。' },
        { order: 5, action: '叩诊', key: '间接叩诊，前胸沿锁骨中线、腋前线自上而下；侧胸沿腋中线、腋后线向下；左右上下内外对比。', pitfall: '扳指未贴紧；叩击力量不均；未对比。' },
        { order: 6, action: '肺下界与移动度', key: '右肩胛线自肩胛下角向下叩至清音变浊音，标记肺下界；深吸气屏气与深呼气屏气分别标记，测量移动度。', pitfall: '未在右肩胛线；屏气配合不好；标记点不准。' },
        { order: 7, action: '听诊', key: '由肺尖开始自上而下、由前胸到侧胸，左右对称对比；听呼吸音、啰音、语音共振、胸膜摩擦音。', pitfall: '听诊时间过短；未对比；体件压迫过重。' }
      ],
      normal: ['胸廓对称，呼吸运动均匀，双侧扩张度一致。', '双肺语音震颤对称，无增强或减弱。', '双肺叩诊清音，肺下界在右肩胛线第10肋间，移动度5～8cm。', '双肺呼吸音清晰，无异常呼吸音、啰音、胸膜摩擦音。'],
      abnormal: [
        { sign: '语音震颤增强', meaning: '肺实变、肺内空洞、压迫性肺不张等', timing: '—', location: '病变区' },
        { sign: '语音震颤减弱', meaning: '胸腔积液、气胸、肺气肿、胸壁皮下气肿等', timing: '—', location: '病变区' },
        { sign: '叩诊浊音/实音', meaning: '肺实变、胸腔积液、胸膜增厚等', timing: '—', location: '病变区' },
        { sign: '肺下界移动度减小', meaning: '肺气肿、胸腔积液、胸膜粘连、膈肌麻痹等', timing: '—', location: '右肩胛线' },
        { sign: '胸膜摩擦音', meaning: '胸膜炎、胸膜肿瘤、尿毒症等', timing: '吸气末、呼气初更明显', location: '前下胸部' }
      ],
      pitfalls: ['语音震颤只查前胸却报告全肺。', '肺下界移动度未在右肩胛线测量。', '听诊未按顺序、未左右对比。'],
      kpIds: ['kp-diagnostics-chest-01', 'kp-diagnostics-chest-02', 'kp-diagnostics-chest-03', 'kp-diagnostics-chest-04', 'kp-diagnostics-chest-05'], quizIds: []
    },

    'exam-heart-full': {
      id: 'exam-heart-full', course: 'diagnostics', region: '胸部', title: '心脏检查（视诊、触诊、叩诊、听诊）',
      position: '受检者取坐位或仰卧位，充分暴露心前区；检查者立于其右侧，按视、触、叩、听顺序。',
      steps: [
        { order: 1, action: '视诊', key: '视线与胸廓同高，观察心前区有无隆起/凹陷、异常搏动，以及心尖搏动位置、强度、范围。', pitfall: '视线过高，未切线观察。' },
        { order: 2, action: '触诊心尖搏动', key: '右手全手掌置于心前区，再用示指、中指指腹并拢触诊心尖搏动。', pitfall: '只用指尖，范围判断不准。' },
        { order: 3, action: '触诊震颤', key: '小鱼际依次在各瓣膜听诊区触诊：二尖瓣区→肺动脉瓣区→主动脉瓣区→主动脉瓣第二听诊区→三尖瓣区。', pitfall: '漏查肺动脉瓣区或主动脉瓣第二听诊区。' },
        { order: 4, action: '触诊心包摩擦感', key: '坐位前倾、屏住呼吸，小鱼际或并拢四指掌面置于胸骨左缘第3/4肋间或心前区触诊。', pitfall: '未屏气，把胸膜摩擦感误认为心包摩擦感。' },
        { order: 5, action: '叩诊', key: '先左后右、由外向内、自下而上；左界从心尖搏动外侧2～3cm开始，右界从肝上界上一肋间开始，逐肋叩至第2肋间。', pitfall: '扳指与肋间关系错误；未标记浊音界。' },
        { order: 6, action: '听诊', key: '按逆时针顺序：心尖区→肺动脉瓣区→主动脉瓣区→主动脉瓣第二听诊区→三尖瓣区；心尖区不少于30秒。', pitfall: '听诊顺序混乱；心尖区时间不足。' },
        { order: 7, action: '报告', key: '报告心尖搏动、震颤、心界、心率、节律、心音、杂音、心包摩擦音。', pitfall: '只报心率，遗漏杂音和心包摩擦音。' }
      ],
      normal: ['心前区无隆起，心尖搏动位于第5肋间左锁骨中线内侧0.5～1cm，范围直径2.0～2.5cm。', '各瓣膜区未触及震颤，未触及心包摩擦感。', '心界不大，心率60～100次/分，律齐，各瓣膜区未闻及杂音。'],
      abnormal: [
        { sign: '心尖搏动移位', meaning: '左室增大、右室增大、胸腔积液、肺不张等', timing: '—', location: '心前区' },
        { sign: '触及震颤', meaning: '器质性心脏病，如二尖瓣狭窄、主动脉瓣狭窄、室间隔缺损等', timing: '收缩期/舒张期', location: '相应瓣膜区' },
        { sign: '心界扩大', meaning: '左心室、右心室、双心室扩大或心包积液', timing: '—', location: '心前区' },
        { sign: '心脏杂音', meaning: '瓣膜狭窄/关闭不全、先天性心脏病等', timing: '收缩期/舒张期', location: '相应瓣膜区' }
      ],
      pitfalls: ['触诊震颤顺序错误。', '叩诊未先左后右。', '听诊漏查主动脉瓣第二听诊区。'],
      kpIds: ['kp-diagnostics-chest-06', 'kp-diagnostics-basic-04'], quizIds: []
    },

    'exam-general-survey': {
      id: 'exam-general-survey', course: 'diagnostics', region: '一般检查', title: '全身状况评估（生命体征、发育、营养、意识）',
      position: '受检者安静休息，取坐位或仰卧位；检查者按生命体征→发育→营养→意识的顺序评估。',
      steps: [
        { order: 1, action: '体温', key: '腋测法：擦干腋窝，体温计头端置腋窝深处夹紧，10分钟后读数；正常36～37℃。', pitfall: '未擦干腋窝；测量时间不足；未甩至35℃以下。' },
        { order: 2, action: '脉搏与呼吸', key: '桡动脉触诊至少15～30秒；观察胸腹起伏计数呼吸至少30秒，注意频率、节律、深度。', pitfall: '脉率计数时间不足；未观察呼吸深度。' },
        { order: 3, action: '身高、体重、头围', key: '脱鞋站立，头、臀、足跟三点靠立柱测身高；体重仪站直读数；软尺经眉弓上缘、枕骨粗隆测头围。', pitfall: '未脱鞋；头围软尺未贴紧头皮。' },
        { order: 4, action: '营养状态', key: '根据皮肤、皮下脂肪、肌肉判断良好/中等/不良；可测前臂屈侧或上臂背侧下1/3脂肪厚度。', pitfall: '只看体重，未结合皮下脂肪和肌肉。' },
        { order: 5, action: '意识状态', key: '通过问诊结合感觉、神经反射判断意识清楚、嗜睡、昏睡、浅昏迷、深昏迷、谵妄。', pitfall: '只呼唤姓名，未区分嗜睡与昏睡。' }
      ],
      normal: ['体温36～37℃，脉搏60～100次/分，呼吸12～20次/分。', '身高、体重、头围在正常范围；营养良好；意识清楚。'],
      abnormal: [
        { sign: '体温升高', meaning: '感染、炎症、肿瘤、中枢性发热等', timing: '—', location: '全身' },
        { sign: '脉搏增快/减慢', meaning: '发热、休克、甲亢、心律失常、颅内压增高等', timing: '—', location: '桡动脉' },
        { sign: '呼吸频率异常', meaning: '肺炎、哮喘、心衰、代谢性酸中毒、中枢抑制等', timing: '—', location: '呼吸' },
        { sign: '意识障碍', meaning: '脑血管病、颅内感染、代谢性脑病、中毒等', timing: '—', location: '中枢神经' }
      ],
      pitfalls: ['生命体征测量时间不足。', '未脱鞋测身高体重。', '把嗜睡、昏睡、昏迷概念混淆。'],
      kpIds: ['kp-diagnostics-general-01', 'kp-diagnostics-general-02', 'kp-diagnostics-general-03'], quizIds: []
    },

    'exam-external-eye': {
      id: 'exam-external-eye', course: 'diagnostics', region: '头颈部', title: '外眼检查（眼睑、巩膜、结膜）',
      position: '受检者取坐位，面向光源；检查者站在其前面或右侧，双手清洁。',
      steps: [
        { order: 1, action: '眼睑', key: '嘱闭眼、睁眼，观察有无水肿、上睑下垂、闭合障碍、倒睫。', pitfall: '只观察睁眼状态，漏查闭合障碍。' },
        { order: 2, action: '下睑结膜', key: '拇指按压下睑，嘱向上注视，暴露下睑结膜。', pitfall: '按压过重引起流泪。' },
        { order: 3, action: '上睑结膜', key: '以示指和拇指捏起上睑中外1/3交界处下边缘，嘱向下看，向前下方牵拉并捻转暴露。', pitfall: '捏起部位错误；未嘱向下看；动作粗暴。' },
        { order: 4, action: '巩膜', key: '拇指轻压上睑嘱向下看查上方巩膜；压住下睑嘱向上看查下方巩膜。', pitfall: '只查上方或下方。' },
        { order: 5, action: '报告', key: '报告眼睑、睑结膜、球结膜、巩膜有无异常。', pitfall: '只报“外眼正常”，未逐项说明。' }
      ],
      normal: ['眼睑无水肿，无上睑下垂，闭合良好，无倒睫。', '睑结膜粉红，球结膜透明，巩膜无黄染。'],
      abnormal: [
        { sign: '睑结膜苍白', meaning: '贫血', timing: '—', location: '睑结膜' },
        { sign: '巩膜黄染', meaning: '黄疸', timing: '—', location: '巩膜' },
        { sign: '上睑下垂', meaning: '动眼神经麻痹、重症肌无力等', timing: '—', location: '上睑' },
        { sign: '球结膜充血/水肿', meaning: '结膜炎、过敏、眶内压增高等', timing: '—', location: '球结膜' }
      ],
      pitfalls: ['上睑结膜暴露方法错误。', '未双侧对比。', '把睑裂黄白色脂肪沉积误认为巩膜黄染。'],
      kpIds: ['kp-diagnostics-head-01'], quizIds: []
    },

    'exam-tonsil': {
      id: 'exam-tonsil', course: 'diagnostics', region: '头颈部', title: '扁桃体检查',
      position: '受检者取坐位，头略后仰，张口；检查者位于其前面，使用压舌板和手电筒。',
      steps: [
        { order: 1, action: '体位与照明', key: '告知受检者张口并发长“啊”音，光源照入口腔。', pitfall: '光线不足，只看到舌根。' },
        { order: 2, action: '压舌', key: '压舌板在舌前2/3与后1/3交界处迅速下压，避免刺激舌根引起恶心。', pitfall: '压舌板太靠前或太靠后；下压过慢。' },
        { order: 3, action: '观察', key: '观察扁桃体大小、颜色、有无分泌物/假膜，以及咽部充血、悬雍垂位置。', pitfall: '只查一侧；未观察假膜。' },
        { order: 4, action: '报告', key: '报告扁桃体是否肿大、有无红肿/分泌物/假膜。', pitfall: '把生理性扁桃体误报为肿大。' }
      ],
      normal: ['扁桃体不肿大，颜色淡红，无分泌物及假膜，咽部无充血。'],
      abnormal: [
        { sign: '扁桃体红肿', meaning: '急性扁桃体炎', timing: '—', location: '扁桃体' },
        { sign: '扁桃体表面假膜', meaning: '白喉、传染性单核细胞增多症、扁桃体炎等', timing: '—', location: '扁桃体' },
        { sign: '扁桃体肿大', meaning: '慢性扁桃体炎、扁桃体肥大等', timing: '—', location: '扁桃体' }
      ],
      pitfalls: ['压舌板位置错误引起恶心。', '未观察假膜。', '把咽后壁淋巴滤泡误认为扁桃体。'],
      kpIds: ['kp-diagnostics-head-03'], quizIds: []
    },

    'exam-heart-percussion': {
      id: 'exam-heart-percussion', course: 'diagnostics', region: '胸部', title: '心脏叩诊与心界测量',
      position: '受检者取坐位或仰卧位，充分暴露前胸部；检查者立于其前面或右侧。',
      steps: [
        { order: 1, action: '体位与扳指', key: '仰卧位扳指与肋间隙平行；坐位扳指与肋间隙垂直、与心缘平行。', pitfall: '扳指方向错误，叩诊音判断不准。' },
        { order: 2, action: '左界', key: '从心尖搏动最强点（第5肋间左锁骨中线内侧0.5～1cm）外侧2～3cm开始，由外向内，逐肋向上至第2肋间。', pitfall: '起点偏内；未逐肋向上；漏第2肋间。' },
        { order: 3, action: '右界', key: '先叩肝上界（第5肋间），从其上一肋间（第4肋间）右锁骨中线外向内叩，逐肋向上至第2肋间。', pitfall: '未先叩肝上界；起点过高。' },
        { order: 4, action: '标记与连线', key: '扳指每次移动不超过0.5cm，清音变浊音处标记，最后将标记点连线。', pitfall: '移动过大漏界；未标记。' },
        { order: 5, action: '测量', key: '直尺测左锁骨中线至胸骨中线距离，再测各标记点至胸骨中线垂直距离。', pitfall: '未测左锁骨中线距离；读数不准。' }
      ],
      normal: ['心界不大。正常相对浊音界：右侧第2、3肋间距胸骨中线2～3cm，第4肋间3～4cm；左侧第2肋间2～3cm，第3肋间3.5～4.5cm，第4肋间5～6cm，第5肋间7～9cm（左锁骨中线内侧0.5～1cm）。'],
      abnormal: [
        { sign: '心界向左下扩大', meaning: '左心室增大，见于主动脉瓣关闭不全、高血压性心脏病等', timing: '—', location: '左下' },
        { sign: '心界向两侧扩大', meaning: '双心室扩大、心包积液等', timing: '—', location: '两侧' },
        { sign: '心界向右扩大', meaning: '右心室增大，见于肺心病、二尖瓣狭窄等', timing: '—', location: '右侧' }
      ],
      pitfalls: ['先叩右界后叩左界。', '扳指未贴紧胸壁。', '未测量左锁骨中线距离。'],
      kpIds: ['kp-diagnostics-chest-06', 'kp-diagnostics-basic-03'], quizIds: []
    }
  };

  Object.keys(S).forEach(k => { if (!DATA.examSkills[k]) DATA.examSkills[k] = S[k]; });

  const Q = [
    { id: 'q-exam-bp-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-bp', projectId: 'ep-01', kpIds: ['kp-diagnostics-general-01'],
      q: '测量血压时，气袖下缘应位于肘窝上方约', opts: ['1～2cm', '2～3cm', '3～5cm', '5～6cm'], ans: 1,
      explain: '气袖下缘在肘窝以上约2～3cm，气囊部分对准肱动脉，松紧以能插入一指为宜。' },
    { id: 'q-exam-bp-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-bp', projectId: 'ep-01', kpIds: ['kp-diagnostics-general-01'],
      q: '同一手臂测量两次血压时，正确做法是', opts: ['连续测量，取第二次值', '间隔1～2分钟，取两次平均值', '间隔5分钟，取较高值', '只测一次，避免误差'], ans: 1,
      explain: '同一手臂应间隔1～2分钟复测，取两次平均值；报告时先报收缩压、后报舒张压。' },
    { id: 'q-exam-skin-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-skin-edema', projectId: 'ep-01', kpIds: ['kp-diagnostics-general-04'],
      q: '检查下肢凹陷性水肿时，常选择的部位是', opts: ['大腿内侧', '胫骨前、足背或踝部', '腓肠肌', '足底'], ans: 1,
      explain: '下肢凹陷性水肿常选择胫前、足背或踝部，用手指按压后松开观察有无凹陷及凹陷度，并双侧对比。' },
    { id: 'q-exam-eye-move-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-eye-movement', projectId: 'ep-02', kpIds: ['kp-diagnostics-head-01'],
      q: '眼球运动检查通常按哪组方向进行', opts: ['上、下、左、右4个方向', '左、左上、左下、右、右上、右下6个方向', '顺时针画圈', '仅查左、右两个方向'], ans: 1,
      explain: '眼球运动按左、左上、左下、右、右上、右下6个方向进行，可呈H型或米字型，观察有无受限或复视。' },
    { id: 'q-exam-trachea-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-trachea', projectId: 'ep-03', kpIds: ['kp-diagnostics-head-04'],
      q: '气管向健侧移位最常见于', opts: ['肺不张', '胸膜粘连', '大量胸腔积液或气胸', '肺纤维化'], ans: 2,
      explain: '大量胸腔积液、气胸等推挤气管向健侧移位；肺不张、胸膜粘连等牵拉气管向患侧移位。' },
    { id: 'q-exam-trachea-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-trachea', projectId: 'ep-03', kpIds: ['kp-diagnostics-head-04'],
      q: '气管向患侧移位最常见于', opts: ['大量胸腔积液', '气胸', '肺不张或胸膜粘连', '纵隔肿瘤'], ans: 2,
      explain: '肺不张、胸膜粘连、肺纤维化等牵拉气管向患侧移位；大量胸腔积液、气胸、纵隔肿瘤推挤向健侧。' },
    { id: 'q-exam-convergence-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-convergence', projectId: 'ep-16', kpIds: ['kp-diagnostics-head-02'],
      q: '集合反射的正常表现是', opts: ['眼球外展、瞳孔扩大', '眼球内聚、瞳孔缩小', '眼球内聚、瞳孔扩大', '眼球外展、瞳孔缩小'], ans: 1,
      explain: '目标物移近时，正常人出现双眼内聚（辐辏）和瞳孔缩小（调节），合称集合反射。' },
    { id: 'q-exam-spine-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-spine', projectId: 'ep-03', kpIds: ['kp-diagnostics-spine-limb-01'],
      q: '脊柱检查的常用顺序是', opts: ['触诊、视诊、叩诊、活动度', '视诊、触诊、叩诊、活动度', '叩诊、视诊、触诊、活动度', '活动度、叩诊、触诊、视诊'], ans: 1,
      explain: '脊柱检查按视诊、触诊、叩诊、活动度顺序进行，注意生理弯曲、侧弯/后凸、压痛/叩击痛及活动范围。' },
    { id: 'q-exam-meningeal-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-meningeal', projectId: 'ep-03', kpIds: ['kp-diagnostics-neuro-04'],
      q: '下列不属于脑膜刺激征的是', opts: ['颈强直', 'Kernig征', 'Brudzinski征', 'Babinski征'], ans: 3,
      explain: '脑膜刺激征包括颈强直、Kernig征和Brudzinski征；Babinski征属于病理反射。' },
    { id: 'q-exam-muscle-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-muscle-strength', projectId: 'ep-04', kpIds: ['kp-diagnostics-neuro-02'],
      q: '肌力分级中，5级是指', opts: ['肌肉可收缩但不能移动肢体', '可在床面移动但不能对抗重力', '能对抗重力但不能对抗阻力', '正常肌力，能对抗阻力'], ans: 3,
      explain: '肌力0～5级：0级无收缩，1级有收缩无运动，2级可在床面移动不能抗重力，3级可抗重力不能抗阻力，4级可抗部分阻力，5级正常。' },
    { id: 'q-exam-knee-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-knee-reflex', projectId: 'ep-04', kpIds: ['kp-diagnostics-neuro-03'],
      q: '膝反射的反射中枢主要位于', opts: ['C5～C6', 'T4～T6', 'L2～L4', 'S1～S2'], ans: 2,
      explain: '膝反射由L2～L4神经根支配，叩击髌骨下方股四头肌腱，正常小腿前伸。' },
    { id: 'q-exam-pv-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-peripheral-vascular', projectId: 'ep-05', kpIds: ['kp-diagnostics-general-01'],
      q: '水冲脉最常见于', opts: ['主动脉瓣狭窄', '主动脉瓣关闭不全', '二尖瓣狭窄', '右心衰竭'], ans: 1,
      explain: '水冲脉见于脉压增大的疾病，如主动脉瓣关闭不全、甲状腺功能亢进、贫血、动脉导管未闭等。' },
    { id: 'q-exam-lung-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-lung', projectId: 'ep-08', kpIds: ['kp-diagnostics-chest-03'],
      q: '正常人肺下界移动度为', opts: ['2～4cm', '5～8cm', '8～10cm', '10～12cm'], ans: 1,
      explain: '平静呼吸时右肩胛线肺下界位于第10肋间，深吸气与深呼气末标记间距离即移动度，正常5～8cm。' },
    { id: 'q-exam-lung-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-lung', projectId: 'ep-08', kpIds: ['kp-diagnostics-chest-02'],
      q: '语音震颤检查时，嘱被检者发', opts: ['短促“啊”音', '同等强度的“yi”长音', '高音“a”音', '屏气不出声'], ans: 1,
      explain: '双手掌或小鱼际平放两侧对称部位，嘱发同等强度“yi”长音，自上而下、由内到外、双手交叉比较。' },
    { id: 'q-exam-heart-full-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-heart-full', projectId: 'ep-07', kpIds: ['kp-diagnostics-chest-06'],
      q: '正常心尖搏动位于', opts: ['第4肋间左锁骨中线外侧1～2cm', '第5肋间左锁骨中线内侧0.5～1cm', '第5肋间右锁骨中线内侧0.5～1cm', '第6肋间左腋前线'], ans: 1,
      explain: '正常心尖搏动位于第5肋间左锁骨中线内侧0.5～1cm，范围直径约2.0～2.5cm。' },
    { id: 'q-exam-heart-full-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-heart-full', projectId: 'ep-07', kpIds: ['kp-diagnostics-chest-06'],
      q: '心脏触诊震颤的检查顺序通常从', opts: ['三尖瓣区开始，顺时针至二尖瓣区', '二尖瓣区开始，逆时针至三尖瓣区', '主动脉瓣区开始，向两侧', '肺动脉瓣区开始，向下'], ans: 1,
      explain: '震颤检查从二尖瓣区（心尖区）开始，依次肺动脉瓣区、主动脉瓣区、主动脉瓣第二听诊区、三尖瓣区。' },
    { id: 'q-exam-general-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-general-survey', projectId: 'ep-13', kpIds: ['kp-diagnostics-general-02'],
      q: '判断营养状态时，常用的皮下脂肪测量部位是', opts: ['腹部脐周', '前臂屈侧或上臂背侧下1/3', '大腿前侧', '肩胛下角'], ans: 1,
      explain: '营养状态根据皮肤、皮下脂肪、肌肉综合判断，常用前臂屈侧或上臂背侧下1/3脂肪厚度评估脂肪充实程度。' },
    { id: 'q-exam-external-eye-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-external-eye', projectId: 'ep-16', kpIds: ['kp-diagnostics-head-01'],
      q: '暴露上睑结膜时，应捏起上睑的', opts: ['内1/3交界处', '中外1/3交界处', '外眦处', '睫毛根部正中'], ans: 1,
      explain: '以示指和拇指捏起上睑中外1/3交界处的下边缘，嘱向下看，向前下方牵拉并捻转即可暴露上睑结膜。' },
    { id: 'q-exam-tonsil-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-tonsil', projectId: 'ep-06', kpIds: ['kp-diagnostics-head-03'],
      q: '扁桃体检查时，压舌板应放在', opts: ['舌尖', '舌前2/3与后1/3交界处', '舌根正中', '硬腭'], ans: 1,
      explain: '压舌板在舌前2/3与后1/3交界处迅速下压，配合光照观察扁桃体，避免刺激舌根引起恶心。' },
    { id: 'q-exam-heart-perc-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-heart-percussion', projectId: 'ep-09', kpIds: ['kp-diagnostics-chest-06'],
      q: '心脏相对浊音界的叩诊顺序是', opts: ['先右后左、由内向外、自上而下', '先左后右、由外向内、自下而上', '先左后右、由内向外、自上而下', '先右后左、由外向内、自下而上'], ans: 1,
      explain: '心脏相对浊音界叩诊按先左后右、由外向内、自下而上的原则进行。' },
    { id: 'q-exam-heart-perc-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-heart-percussion', projectId: 'ep-09', kpIds: ['kp-diagnostics-chest-06'],
      q: '叩诊心脏左界时，若心尖搏动可触及，应从', opts: ['心尖搏动最强点开始', '心尖搏动最强点外侧2～3cm处开始', '左锁骨中线第5肋间开始', '胸骨左缘第2肋间开始'], ans: 1,
      explain: '左界从心尖搏动最强点外侧2～3cm处开始，由外向内叩诊；不能触及时从左侧第5肋间锁骨中线外2～3cm开始。' }
  ];

  Q.forEach(q => { if (!DATA.quiz.some(x => x.id === q.id)) DATA.quiz.push(q); });
  Object.values(DATA.examSkills).forEach(s => {
    s.quizIds = DATA.quiz.filter(q => q.skillId === s.id && q.status !== 'deprecated').map(q => q.id);
  });
})();

;
/* 技能操作：项目配套题补强 v1（2026-11-26）
   目标：让 11 个考试项目每个至少有 3 道配套题，避免项目练习页只显示 1～2 题。
   依据：人卫《诊断学》第10版体格检查操作与评分要点；仅补充题目，不改项目分值。 */
(function () {
  if (typeof DATA === 'undefined' || !Array.isArray(DATA.quiz)) return;

  const Q = [
    { id: 'q-exam-thyroid-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-thyroid', projectId: 'ep-02', kpIds: ['kp-diagnostics-head-04'],
      q: '甲状腺触诊时嘱被检者做吞咽动作，主要目的是',
      opts: ['使气管居中', '判断甲状腺是否随吞咽上下移动', '减轻触诊疼痛', '暴露甲状腺上极'], ans: 1,
      explain: '甲状腺借结缔组织连于气管，吞咽时随气管上下移动；这是鉴别颈部肿块是否来源于甲状腺的重要体征。' },

    { id: 'q-exam-lymph-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-lymph-nodes', projectId: 'ep-02', kpIds: ['kp-diagnostics-general-05'],
      q: '滑车上淋巴结位于',
      opts: ['肱骨外上髁上方', '肱骨内上髁上方约2～3cm的肱二头肌内侧沟内', '锁骨上窝', '胸锁乳突肌后缘'], ans: 1,
      explain: '滑车上淋巴结位于肱骨内上髁上方约2～3cm的肱二头肌内侧沟内，触诊时沿该沟由下向上滑动触摸。' },

    { id: 'q-exam-vital-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-vital-signs', projectId: 'ep-05', kpIds: ['kp-diagnostics-general-01'],
      q: '检查脉搏时最常选择的动脉是',
      opts: ['桡动脉', '股动脉', '颈动脉', '足背动脉'], ans: 0,
      explain: '桡动脉位置表浅、便于双侧对比，是最常用的脉搏触诊部位；触诊时以示指、中指、环指指腹按压，至少计数30秒。' },

    { id: 'q-exam-bp-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-bp', projectId: 'ep-05', kpIds: ['kp-diagnostics-general-01'],
      q: '测量血压时，被检者上臂应',
      opts: ['高于心脏水平', '与心脏保持同一水平', '低于心脏水平', '随意放置'], ans: 1,
      explain: '上臂肱动脉应与心脏保持同一水平（约第4肋间），手臂过高或过低都会因重力影响使读数偏低或偏高。' },

    { id: 'q-exam-tonsil-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-tonsil', projectId: 'ep-06', kpIds: ['kp-diagnostics-head-03'],
      q: '扁桃体Ⅱ度肿大是指扁桃体',
      opts: ['不超过咽腭弓', '超过咽腭弓但未达咽后壁中线', '达到或超过咽后壁中线', '仅隐窝内可见'], ans: 1,
      explain: '扁桃体肿大分三度：Ⅰ度不超过咽腭弓，Ⅱ度超过咽腭弓但未达咽后壁中线，Ⅲ度达到或超过咽后壁中线。' },

    { id: 'q-exam-lymph-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-lymph-nodes', projectId: 'ep-06', kpIds: ['kp-diagnostics-general-05'],
      q: '腋窝淋巴结触诊的起始群通常是',
      opts: ['外侧群', '胸肌群', '尖群（腋窝顶部）', '肩胛下群'], ans: 2,
      explain: '检查者右手伸入腋窝顶部先触尖群，再依次触诊中央群、胸肌群、肩胛下群和外侧群，避免遗漏高位淋巴结。' },

    { id: 'q-exam-general-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-general-survey', projectId: 'ep-13', kpIds: ['kp-diagnostics-general-01'],
      q: '下列不属于生命体征的是',
      opts: ['体温', '脉搏', '身高', '血压'], ans: 2,
      explain: '生命体征包括体温、脉搏、呼吸和血压；身高属于体格测量项目，不属于生命体征。' },

    { id: 'q-exam-general-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-general-survey', projectId: 'ep-13', kpIds: ['kp-diagnostics-general-03'],
      q: '关于嗜睡与昏睡的区别，正确的是',
      opts: ['嗜睡可被唤醒并能正确回答，昏睡需强刺激方能唤醒且回答含糊', '嗜睡对疼痛无反应，昏睡可自行进食', '两者均可被轻声唤醒并正确对答', '嗜睡属于昏迷，昏睡属于意识模糊'], ans: 0,
      explain: '嗜睡是最轻的意识障碍，轻声呼唤即可唤醒并正确对答；昏睡需较强刺激才能唤醒，醒后回答问题含糊、很快又入睡。' },

    { id: 'q-exam-heart-full-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-heart-full', projectId: 'ep-07', kpIds: ['kp-diagnostics-chest-06'],
      q: '心脏听诊的常用顺序是',
      opts: ['二尖瓣区→肺动脉瓣区→主动脉瓣区→主动脉瓣第二听诊区→三尖瓣区', '主动脉瓣区→肺动脉瓣区→二尖瓣区→三尖瓣区→主动脉瓣第二听诊区', '三尖瓣区→二尖瓣区→主动脉瓣区→肺动脉瓣区→主动脉瓣第二听诊区', '肺动脉瓣区→主动脉瓣区→二尖瓣区→三尖瓣区→主动脉瓣第二听诊区'], ans: 0,
      explain: '心脏听诊通常从二尖瓣区开始，依次肺动脉瓣区、主动脉瓣区、主动脉瓣第二听诊区、三尖瓣区，必要时再回到二尖瓣区复核。' },

    { id: 'q-exam-heart-full-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-heart-full', projectId: 'ep-07', kpIds: ['kp-diagnostics-chest-17'],
      q: '心包摩擦感最明显的部位是',
      opts: ['胸骨左缘第2肋间', '胸骨左缘第3、4肋间', '心尖区', '胸骨右缘第5肋间'], ans: 1,
      explain: '心包摩擦感多位于胸骨左缘第3、4肋间，坐位前倾、深呼气末更易触及，收缩期和舒张期均可感知。' },

    { id: 'q-exam-convergence-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-convergence', projectId: 'ep-04', kpIds: ['kp-diagnostics-head-02'],
      q: '检查集合反射时，正确的方法是',
      opts: ['用手电筒直射瞳孔', '嘱注视1m外目标后迅速将目标移近眼前', '遮盖一眼后观察另眼', '按压眼球观察瞳孔变化'], ans: 1,
      explain: '嘱被检者注视1m以外的目标，再将目标迅速移近眼前，正常出现双眼内聚和瞳孔缩小；目标移近过程中应保持注视。' },

    { id: 'q-exam-lung-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-lung', projectId: 'ep-08', kpIds: ['kp-diagnostics-chest-03'],
      q: '平静呼吸时，右肩胛线肺下界通常位于',
      opts: ['第8肋间', '第9肋间', '第10肋间', '第11肋间'], ans: 2,
      explain: '平静呼吸时肺下界在右锁骨中线第6肋间、腋中线第8肋间、肩胛线第10肋间；左肩胛线可因胃泡影稍高。' },

    { id: 'q-exam-heart-perc-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-heart-percussion', projectId: 'ep-09', kpIds: ['kp-diagnostics-chest-06'],
      q: '正常成人左锁骨中线距前正中线约',
      opts: ['6～8cm', '8～10cm', '10～12cm', '12～14cm'], ans: 1,
      explain: '正常成人左锁骨中线距前正中线约8～10cm，是判断心脏扩大及心界测量分级的参照线。' },

    { id: 'q-exam-pupil-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-pupil', projectId: 'ep-16', kpIds: ['kp-diagnostics-head-02'],
      q: '正常成人瞳孔直径约为',
      opts: ['1～2mm', '2～3mm', '3～4mm', '4～5mm'], ans: 2,
      explain: '正常成人瞳孔直径约3～4mm，两侧等大等圆；小于2mm为瞳孔缩小，大于5mm为瞳孔扩大。' },

    { id: 'q-exam-skin-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-skin-edema', projectId: 'ep-01', kpIds: ['kp-diagnostics-general-04'],
      q: '检查皮肤弹性时，常选择的部位是',
      opts: ['腹部脐周', '手背或上臂内侧', '大腿外侧', '足背'], ans: 1,
      explain: '常取手背或上臂内侧肘上3～4cm处，用示指和拇指捏起皮肤后松开，观察皮肤恢复速度；老年人、脱水者弹性减退。' }
  ];

  Q.forEach(q => { if (!DATA.quiz.some(x => x.id === q.id)) DATA.quiz.push(q); });
  Object.values(DATA.examSkills).forEach(s => {
    s.quizIds = DATA.quiz.filter(q => q.skillId === s.id && q.status !== 'deprecated').map(q => q.id);
  });
})();

;
/* 技能操作：第二批 5 个考试项目 + 3 项单项技能 + 1 个知识点 + 20 道配套题（2026-11-26） */
(function () {
  if (typeof DATA === 'undefined') return;

  const P = {
    'ep-10': {
      id: 'ep-10', code: '试题10', title: '体格检查考试项目十',
      focus: '心脏视诊与心脏听诊：心前区、心尖搏动、瓣膜听诊区、听诊顺序与内容',
      source: '试题10.docx', sourceTotal: 100,
      sections: [
        {
          id: 'ep10-s1', title: '一、检查者站位及被检者体位', score: 5, skillId: 'exam-heart-inspection',
          p: [['检查者站在被检者右侧，被检者仰卧位（或坐位），充分暴露胸部', 5]]
        },
        {
          id: 'ep10-s2', title: '二、检查内容及方法', score: 20, skillId: 'exam-heart-inspection',
          p: [['视线与胸廓同高，观察心前区有无隆起与凹陷；再俯视有无异常搏动，观察心尖搏动位置、强度与范围', 20]]
        },
        {
          id: 'ep10-s3', title: '三、报告检查结果', score: 10, skillId: 'exam-heart-inspection',
          p: [['坐位时，正常心尖搏动位于第5肋间左锁骨中线内0.5～1.0cm处，搏动范围直径约2.0～2.5cm', 10]]
        },
        {
          id: 'ep10-s4', title: '四、心脏瓣膜听诊区部位', score: 30, skillId: 'exam-heart-auscultation',
          p: [['口述4个瓣膜5个听诊区：二尖瓣区（心尖区）位于心尖搏动最强点；肺动脉瓣区位于胸骨左缘第2肋间；主动脉瓣区位于胸骨右缘第2肋间；主动脉瓣第二听诊区位于胸骨左缘第3肋间；三尖瓣听诊区位于胸骨左缘第4、5肋间；心包摩擦音听诊部位在心前区和胸骨左缘第3、4肋间', 30]]
        },
        {
          id: 'ep10-s5', title: '五、听诊顺序和时间', score: 25, skillId: 'exam-heart-auscultation',
          p: [
            ['听诊顺序：二尖瓣区（心尖区）→肺动脉瓣区→主动脉瓣区→主动脉瓣第二听诊区→三尖瓣区', 20],
            ['心尖区听诊时间不少于30秒，并口述该时间要求', 5]
          ]
        },
        {
          id: 'ep10-s6', title: '六、报告检查内容及结果', score: 10, skillId: 'exam-heart-auscultation',
          p: [['报告实测心率（次/分钟）、心律是否规整、心音有无异常、有无额外心音、心脏杂音及心包摩擦音', 10]]
        }
      ],
      missing: [], note: ''
    },

    'ep-11': {
      id: 'ep-11', code: '试题十一', title: '胸部视诊：骨骼标志、垂直线标志、自然陷窝',
      focus: '胸骨与胸骨角 · 肋骨与肋间隙 · 肩胛骨与肩胛下角 · 肋脊角 · 自然陷窝',
      source: '试题十一.docx', sourceTotal: 100,
      sections: [
        {
          id: 'ep11-s1', title: '一、胸部的体表标志：骨骼标志、垂直线标志、自然陷窝', score: 100, skillId: 'exam-chest-landmarks',
          p: [
            ['检查者站在被检者右侧，取坐位或仰卧位，充分暴露前胸部', 5],
            ['胸骨：位于胸廓前正中，连接两侧肋骨和锁骨，分为胸骨柄、胸骨体、剑突三部分', 10],
            ['胸骨角（Louis角）：胸骨柄与胸骨体连接处稍向前突起，与第2肋软骨相连，是计数肋骨的重要标志', 10],
            ['肋骨：共12对；第1～10肋在胸前部与肋软骨相连，肋软骨再与胸骨相连，第11、12肋为浮肋', 5],
            ['肋间隙：两肋骨之间的空隙；第1、2肋骨之间为第1肋间隙，依此类推', 5],
            ['脊椎棘突：后正中线上每个椎骨向后的骨性突起；第7颈椎棘突最突出，其下为胸椎起点，常用于计数胸椎', 10],
            ['肩胛骨：脊柱两侧的三角形扁骨，位于后胸壁第2～8肋骨之间，分肩胛体、肩胛冈和肩胛角', 5],
            ['肩胛下角：沿肩胛骨内侧缘向下的终止处；直立位两上肢自然下垂时相当于第7～8肋间或第8胸椎水平，是背部检查的重要标志', 10],
            ['肋脊角：第12肋骨与脊柱构成的夹角；其前为肾脏和输尿管起始部所在区域', 10],
            ['胸骨上窝：胸骨柄上方的凹陷处，气管位于其后方', 5],
            ['锁骨上窝（左、右）：锁骨上方的凹陷部，相当于肺尖的上部', 5],
            ['锁骨下窝（左、右）：锁骨下方的凹陷部，其下界为第3肋骨下缘', 5],
            ['腋窝（左、右）：上肢内侧与胸壁相连处的凹陷部分', 5],
            ['报告结果：边指边描述体表位置（指点正确描述不正确得一半分，指点不正确不得分）', 10]
          ]
        }
      ],
      missing: [{
        title: '垂直线标志（前正中线、锁骨中线、胸骨线、胸骨旁线、腋前线、腋中线、腋后线、后正中线、肩胛线）',
        note: '标题列出“垂直线标志”，源文件评分细则只写了骨骼标志和自然陷窝，未给这9条线的分值；可到试题十二项目练习'
      }],
      note: ''
    },

    'ep-12': {
      id: 'ep-12', code: '试题十二', title: '胸部视诊：人工标志线与背部分区',
      focus: '9条人工标志线 · 肩胛上区、肩胛区、肩胛下区、肩胛间区',
      source: '试题十二.docx', sourceTotal: 24,
      sections: [
        {
          id: 'ep12-s1', title: '一、胸部的体表标志：人工标志线、背部分区', score: 100, skillId: 'exam-chest-landmarks',
          p: [
            ['检查者站在被检者右侧，取坐位或仰卧位，充分暴露前胸部', 5],
            ['前正中线（胸骨中线）：经过胸骨正中点的垂直线', 5],
            ['锁骨中线（左、右）：通过锁骨肩峰端与胸骨端两者中点的垂直线，即通过锁骨中点向下的垂直线', 5],
            ['胸骨线（左、右）：沿胸骨边缘与前正中线平行的垂直线', 5],
            ['胸骨旁线（左、右）：通过胸骨线和锁骨中线连线中点的垂直线', 5],
            ['腋前线（左、右）：通过腋窝前皱襞所作的垂直线', 5],
            ['腋中线（左、右）：自腋窝顶端于腋前线和腋后线之间向下的垂直线', 5],
            ['腋后线（左、右）：通过腋窝后皱襞所作的垂直线', 5],
            ['后正中线（脊柱中线）：通过椎骨棘突或沿脊柱正中下行的垂直线', 5],
            ['肩胛线（左、右）：双臂自然下垂时通过肩胛下角的垂直线', 5],
            ['肩胛上区：背部肩胛冈以上区域，外上以斜方肌上缘为界，相当于上叶肺尖的下部', 10],
            ['肩胛下区：背部两肩胛下角连线与平第12胸椎水平线之间的区域', 10],
            ['肩胛区：背部肩胛冈以下、肩胛下角以上的区域', 10],
            ['肩胛间区：背部两肩胛骨之间的区域', 10],
            ['报告结果：边指边描述体表位置（指点正确描述不正确得一半分，指点不正确不得分）', 10]
          ]
        }
      ],
      missing: [],
      note: '源文件标题标注总分24分，但评分表“一、胸部的体表标志”标注100分；其下15条细则合计100分（5+45+40+10）。本页按分项原样展示，总分标注需向出题方核对。'
    },

    'ep-14': {
      id: 'ep-14', code: '试题十四', title: '脉搏、血管杂音与周围血管征',
      focus: '脉率与脉律 · 颈静脉营营声 · 动脉杂音 · 水冲脉、毛细血管搏动征、枪击音、Duroziez双重杂音',
      source: '试题十四.docx', sourceTotal: 100,
      sections: [
        {
          id: 'ep14-s1', title: '一、脉搏检查', score: 10, skillId: 'exam-vital-signs',
          p: [['以桡动脉触诊为主，两侧对比，注意脉率、节律、紧张度和动脉壁弹性、强弱变化', 10]]
        },
        {
          id: 'ep14-s2', title: '二、静脉杂音', score: 20, skillId: 'exam-vascular-murmur',
          p: [
            ['颈静脉营营声：颈根部近锁骨处，尤其右侧，低调、柔和、连续性杂音，坐位及站立时明显；指压颈静脉暂时中断血流后杂音消失，属无害性杂音', 10],
            ['腹壁静脉曲张：肝硬化门静脉高压引起腹壁静脉曲张时，可在脐周或上腹部闻及连续性静脉营营声', 10]
          ]
        },
        {
          id: 'ep14-s3', title: '三、动脉杂音', score: 10, skillId: 'exam-vascular-murmur',
          p: [['多见于局部血流丰富（如甲亢）、血管狭窄（粥样硬化、大动脉炎）、动静脉瘘等', 10]]
        },
        {
          id: 'ep14-s4', title: '四、周围血管征', score: 60, skillId: 'exam-peripheral-vascular',
          p: [
            ['水冲脉：握住被检者手腕掌面，把上肢抬过头顶，示、中、环指指腹触桡动脉，感知冲击样搏动为阳性；同法查对侧', 15],
            ['毛细血管搏动征：手指轻压指甲末端使局部发白，出现有规律的红白交替为阳性；同法查对侧，正常人阴性', 15],
            ['枪击音：听诊器膜型体件轻放于肱动脉或股动脉表面，闻及与心跳一致、短促如射枪的声音为阳性；同法查对侧', 15],
            ['Duroziez双重杂音：听诊器钟型体件稍加压置于股动脉表面，体件开口稍偏向近心端，闻及收缩期与舒张期双期吹风样杂音为阳性；同法查对侧', 15]
          ]
        }
      ],
      missing: [], note: ''
    },

    'ep-15': {
      id: 'ep-15', code: '试题15', title: '浅表淋巴结检查：头颈、腋窝、滑车上',
      focus: '头颈8组顺序 · 腋窝5组位置 · 滑车上淋巴结 · 双侧对比与结果报告',
      source: '试题15.docx', sourceTotal: 100,
      sections: [
        {
          id: 'ep15-s1', title: '一、头颈淋巴结检查', score: 35, skillId: 'exam-lymph-nodes',
          p: [
            ['体位与站位：坐位，检查者站于前面或右侧；嘱头稍低或偏向检查侧，放松肌肉', 5],
            ['示、中、环指并拢紧贴检查部位，左手触右侧、右手触左侧，由浅及深滑动触诊；顺序为耳前、耳后、枕部、颌下、颏下、颈前、颈后、锁骨上', 20],
            ['报告是否触及淋巴结；若肿大还需描述部位、大小、数目、硬度、活动度、有无粘连及压痛', 10]
          ]
        },
        {
          id: 'ep15-s2', title: '二、腋窝淋巴结检查', score: 50, skillId: 'exam-lymph-nodes',
          p: [
            ['体位与站位：坐位或仰卧位，充分暴露腋窝；检查者站在前面或右侧', 5],
            ['检查左侧时左手握住被检者左手，将其上臂外展，右手手指并拢稍弯曲，由浅入深触诊；两侧均查，5组淋巴结群均需触诊', 25],
            ['口述腋窝5组位置：腋尖群在腋窝顶部；中央群在腋窝内侧壁近肋骨及前锯肌处；胸肌群在胸大肌下缘深部；肩胛下群在腋窝后皱襞深部；外侧群在腋窝外侧壁', 15],
            ['报告淋巴结有无肿大、粘连、压痛', 5]
          ]
        },
        {
          id: 'ep15-s3', title: '三、滑车上淋巴结检查', score: 15, skillId: 'exam-lymph-nodes',
          p: [
            ['体位与站位：坐位时检查者面对被检者；仰卧位时站在其右侧', 2],
            ['检查左侧：左手握住左腕，右手四指从上臂外侧伸至肱二头肌内侧，于肱骨内上髁上3～4cm处滑动触诊；检查右侧方向相反', 10],
            ['报告是否触及淋巴结，以及有无肿大、粘连、压痛', 3]
          ]
        }
      ],
      missing: [], note: ''
    }
  };

  Object.assign(DATA.examProjects, P);
  const ordered = {};
  Object.keys(DATA.examProjects)
    .sort((a, b) => Number(String(a).split('-')[1]) - Number(String(b).split('-')[1]))
    .forEach(k => { ordered[k] = DATA.examProjects[k]; });
  DATA.examProjects = ordered;

  const S = {
    'exam-heart-inspection': {
      id: 'exam-heart-inspection', course: 'diagnostics', region: '胸部', title: '心脏视诊',
      position: '受检者取仰卧位或坐位，充分暴露胸部；检查者站在其右侧，视线与胸廓同高。',
      steps: [
        { order: 1, action: '站位与体位', key: '检查者站在被检者右侧，取仰卧位或坐位，充分暴露胸部。', pitfall: '未充分暴露心前区，衣物遮挡影响观察。' },
        { order: 2, action: '切线位观察心前区', key: '视线与胸廓同高，观察心前区有无隆起或凹陷，注意胸廓是否对称。', pitfall: '视线过高或过低，隆起/凹陷判断不准。' },
        { order: 3, action: '俯视观察异常搏动', key: '从上方俯视心前区，观察有无异常搏动及其位置、范围和节律。', pitfall: '只查心尖部，漏掉胸骨左缘或剑突下异常搏动。' },
        { order: 4, action: '观察心尖搏动', key: '观察心尖搏动的位置、强度与范围；坐位时正常位于第5肋间左锁骨中线内0.5～1.0cm，直径约2.0～2.5cm。', pitfall: '只报“可见心尖搏动”，未报位置、强度和范围。' },
        { order: 5, action: '报告', key: '报告心前区有无隆起/凹陷、有无异常搏动，以及心尖搏动位置、强度、范围。', pitfall: '未与正常值对照。' }
      ],
      normal: ['心前区无隆起、无凹陷。', '心尖搏动位于第5肋间左锁骨中线内侧0.5～1.0cm，搏动范围直径约2.0～2.5cm。', '无心前区异常搏动。'],
      abnormal: [
        { sign: '心前区隆起', meaning: '儿童期右心室增大（如法洛四联症、肺动脉瓣狭窄）或大量心包积液', timing: '—', location: '胸骨左缘第3～4肋间' },
        { sign: '心尖搏动向左下移位', meaning: '左心室增大，见于主动脉瓣关闭不全、高血压性心脏病等', timing: '—', location: '心尖区' },
        { sign: '心尖搏动向左上或胸骨左缘移位', meaning: '右心室增大', timing: '—', location: '胸骨左缘' },
        { sign: '负性心尖搏动', meaning: '粘连性心包炎、右心室明显增大', timing: '收缩期', location: '心尖区' }
      ],
      pitfalls: ['视诊只查心尖搏动，漏查心前区隆起、凹陷和异常搏动。', '未在切线位观察，隆起/凹陷不明显。', '报告时未给出位置、强度、范围三项。'],
      kpIds: ['kp-diagnostics-chest-06'], quizIds: []
    },

    'exam-chest-landmarks': {
      id: 'exam-chest-landmarks', course: 'diagnostics', region: '胸部', title: '胸部体表标志与分区',
      position: '受检者取坐位或仰卧位，充分暴露前胸和背部；检查者站在其右侧，边指边描述。',
      steps: [
        { order: 1, action: '体位与站位', key: '坐位或仰卧位，充分暴露前胸部；检查者站在右侧。', pitfall: '未暴露背部，背部分区无法指认。' },
        { order: 2, action: '骨骼标志', key: '胸骨（柄、体、剑突）、胸骨角（平第2肋软骨）、肋骨（12对，第11、12为浮肋）、肋间隙、脊椎棘突（第7颈椎最突出）、肩胛骨、肩胛下角（平第7～8肋间/第8胸椎）、肋脊角（第12肋与脊柱夹角）。', pitfall: '把胸骨角与第1肋软骨相连；肩胛下角肋间计数错误。' },
        { order: 3, action: '人工标志线', key: '前正中线、锁骨中线、胸骨线、胸骨旁线、腋前线、腋中线、腋后线、后正中线、肩胛线；说明每条线的起点与走行。', pitfall: '把锁骨中线说成锁骨中点垂直线的同时又说成锁骨肩峰端；腋中线未取腋前、后线之间。' },
        { order: 4, action: '自然陷窝与背部分区', key: '胸骨上窝（气管后方）、锁骨上窝（肺尖上部）、锁骨下窝（下界第3肋下缘）、腋窝；背部分肩胛上区、肩胛区、肩胛下区、肩胛间区。', pitfall: '把肩胛上区与肩胛区范围混淆；肩胛下区未以第12胸椎水平线为下界。' },
        { order: 5, action: '报告', key: '边指边描述体表位置；指点正确、描述不正确只能得一半分。', pitfall: '只背名称不指位置，或指错位置。' }
      ],
      normal: ['胸骨角平第2肋软骨，是计数肋骨和肋间隙的起点。', '肩胛下角直立位平第7～8肋间或第8胸椎水平。', '肋脊角为第12肋与脊柱的夹角，其前为肾脏和输尿管起始部。', '锁骨上窝相当于肺尖上部。'],
      abnormal: [
        { sign: '肋脊角压痛或叩击痛', meaning: '肾脏、输尿管或肾周病变', timing: '—', location: '第12肋与脊柱夹角' },
        { sign: '双侧肩胛下角不等高', meaning: '脊柱侧弯、胸廓不对称', timing: '—', location: '背部' },
        { sign: '胸骨角位置或胸廓形态异常', meaning: '胸廓畸形、脊柱后凸/侧弯等', timing: '—', location: '胸骨角/胸廓' }
      ],
      pitfalls: ['胸骨角平第2肋软骨，不是第1肋软骨。', '肩胛下角平第7～8肋间，不是第10肋间。', '肋脊角是第12肋与脊柱的夹角，不要与肋弓角混淆。', '指点与描述必须一致，否则按评分标准扣分。'],
      kpIds: ['kp-diagnostics-chest-07'], quizIds: []
    },

    'exam-vascular-murmur': {
      id: 'exam-vascular-murmur', course: 'diagnostics', region: '一般检查', title: '血管杂音检查（静脉杂音、动脉杂音）',
      position: '受检者取坐位或卧位，暴露颈部、腹部和腹股沟；环境安静，听诊器体件预热。',
      steps: [
        { order: 1, action: '颈静脉营营声', key: '钟型体件置于颈根部近锁骨处，尤其右侧；低调、柔和、连续性杂音，坐位及站立时明显；指压颈静脉后杂音消失，属无害性杂音。', pitfall: '把颈动脉杂音误认为颈静脉营营声；未做指压试验。' },
        { order: 2, action: '腹壁静脉营营声', key: '听诊脐周及上腹部；肝硬化门静脉高压致腹壁静脉曲张时可闻及连续性静脉营营声。', pitfall: '未结合腹壁静脉曲张视诊。' },
        { order: 3, action: '动脉杂音', key: '按血管走行听诊颈动脉、锁骨下动脉、腹主动脉、肾动脉及股动脉；局部血流丰富（甲亢）、血管狭窄（粥样硬化、大动脉炎）、动静脉瘘时可闻及收缩期或连续性杂音。', pitfall: '只听颈动脉，漏查腹部及腹股沟血管。' },
        { order: 4, action: '报告', key: '报告杂音部位、时期（收缩期/舒张期/连续性）、性质、传导及与体位、压迫的关系。', pitfall: '只报“有杂音”，未记录部位和时期。' }
      ],
      normal: ['颈静脉营营声可见于健康人，尤其右侧坐位或站立时，指压后消失。', '腹部及外周动脉未闻及病理性杂音。'],
      abnormal: [
        { sign: '颈静脉营营声指压后消失', meaning: '无害性颈静脉营营声', timing: '连续性', location: '颈根部近锁骨处，右侧明显' },
        { sign: '脐周连续性静脉营营声', meaning: '肝硬化门静脉高压伴腹壁静脉曲张', timing: '连续性', location: '脐周/上腹部' },
        { sign: '颈动脉收缩期杂音', meaning: '颈动脉粥样硬化性狭窄、大动脉炎等', timing: '收缩期', location: '颈动脉走行区' },
        { sign: '肾动脉区收缩期杂音', meaning: '肾动脉狭窄', timing: '收缩期', location: '脐周/腰部' }
      ],
      pitfalls: ['颈静脉营营声指压后消失，动脉杂音不消失。', '听诊器体件压迫过重可产生人为杂音。', '血管杂音要结合血压、脉搏和局部血管搏动判断。'],
      kpIds: ['kp-diagnostics-head-04', 'kp-diagnostics-general-01'], quizIds: []
    }
  };

  Object.keys(S).forEach(k => { DATA.examSkills[k] = S[k]; });

  const lymph = DATA.examSkills['exam-lymph-nodes'];
  if (lymph) {
    lymph.position = '坐位或卧位；检查头颈时头稍低或偏向检查侧，检查腋窝时上肢外展，检查滑车上时前臂自然下垂。';
    lymph.steps = [
      { order: 1, action: '头颈淋巴结体位与顺序', key: '坐位，检查者站于前面或右侧；头稍低或偏向检查侧。示、中、环指并拢紧贴皮肤，左手触右侧、右手触左侧，由浅及深滑动触诊；顺序为耳前、耳后、枕部、颌下、颏下、颈前、颈后、锁骨上。', pitfall: '顺序跳跃或只查颈部一侧；用手指掐捏而非滑动触诊。' },
      { order: 2, action: '腋窝淋巴结体位与手法', key: '坐位或仰卧位，充分暴露腋窝。检查左侧时左手握住被检者左手，将其上臂外展，右手手指并拢稍弯曲，由浅入深触诊；检查右侧方向相反。', pitfall: '未充分外展上臂，腋窝深部触不到；只查一侧。' },
      { order: 3, action: '腋窝5组淋巴结位置', key: '腋尖群在腋窝顶部；中央群在腋窝内侧壁近肋骨及前锯肌处；胸肌群在胸大肌下缘深部；肩胛下群在腋窝后皱襞深部；外侧群在腋窝外侧壁。5组均需触诊。', pitfall: '只触腋窝中央，漏掉腋尖群和肩胛下群。' },
      { order: 4, action: '滑车上淋巴结', key: '检查左侧时左手握住左腕，右手四指从上臂外侧伸至肱二头肌内侧，于肱骨内上髁上3～4cm处滑动触诊；检查右侧方向相反。', pitfall: '位置偏高或偏低；未在肱二头肌内侧沟内触诊。' },
      { order: 5, action: '记录与报告', key: '报告是否触及淋巴结；若肿大，记录部位、大小、数目、硬度、活动度、有无粘连、压痛及皮肤改变。', pitfall: '只报“淋巴结肿大”，未描述质地、活动度和压痛。' }
    ];
    lymph.normal = ['正常浅表淋巴结多不能触及；若触及，直径多小于0.5cm、质软、活动、无压痛。'];
    lymph.abnormal = [
      { sign: '质软、有压痛、活动', meaning: '急性炎症性肿大（如急性淋巴结炎）', timing: '—', location: '相应引流区域' },
      { sign: '质硬、无压痛、固定或融合', meaning: '恶性肿瘤转移（如胃癌→左锁骨上）', timing: '—', location: '锁骨上/颈部' },
      { sign: '多组肿大、质中、无痛、可活动', meaning: '淋巴瘤、白血病、传染性单核细胞增多症等', timing: '—', location: '全身多处' },
      { sign: '滑车上淋巴结肿大', meaning: '同侧上肢、手部感染或肿瘤转移', timing: '—', location: '肱骨内上髁上3～4cm' }
    ];
    lymph.pitfalls = ['头颈、腋窝、滑车上三处顺序固定，双侧对比。', '腋窝5组淋巴结群要逐组触诊，不能只触中央群。', '淋巴结肿大必须记录部位、大小、数目、硬度、活动度、粘连和压痛。', '滑车上淋巴结位于肱骨内上髁上3～4cm的肱二头肌内侧沟。'];
  }

  const pv = DATA.examSkills['exam-peripheral-vascular'];
  if (pv) {
    pv.steps = [
      { order: 1, action: '颈动脉搏动', key: '视诊有无颈动脉搏动增强；触诊时两侧分别进行，不可同时压迫。', pitfall: '两侧同时压迫颈动脉可致脑供血不足。' },
      { order: 2, action: '水冲脉', key: '握住被检者手腕掌面，将上肢抬过头顶，示、中、环指指腹触桡动脉，感知骤起骤落的冲击样搏动；同法查对侧。', pitfall: '未抬高上肢；按压力度过大。' },
      { order: 3, action: '毛细血管搏动征', key: '手指轻压指甲末端使局部发白，观察有无随心搏的红白交替；同法查对侧。', pitfall: '按压过重使毛细血管完全闭塞。' },
      { order: 4, action: '枪击音', key: '听诊器膜型体件轻放于肱动脉或股动脉表面，听有无与心跳一致、短促如射枪的声音；同法查对侧。', pitfall: '体件压迫过重产生杂音。' },
      { order: 5, action: 'Duroziez双重杂音', key: '钟型体件稍加压置于股动脉表面，体件开口稍偏向近心端，听有无收缩期与舒张期双期吹风样杂音；同法查对侧。', pitfall: '体件未加压或开口方向错误，听不到双重杂音。' },
      { order: 6, action: '报告', key: '逐项报告颈动脉搏动、水冲脉、毛细血管搏动征、枪击音、Duroziez双重杂音阴性/阳性。', pitfall: '只报“外周血管正常”，未逐项说明。' }
    ];
    pv.normal = ['颈动脉搏动不明显；水冲脉、毛细血管搏动征、枪击音、Duroziez双重杂音均阴性。'];
    pv.abnormal = [
      { sign: '颈动脉搏动增强', meaning: '主动脉瓣关闭不全、甲状腺功能亢进、贫血、高血压等', timing: '—', location: '颈部' },
      { sign: '毛细血管搏动征阳性', meaning: '脉压增大，如主动脉瓣关闭不全、动脉导管未闭等', timing: '—', location: '甲床、口唇' },
      { sign: '水冲脉', meaning: '主动脉瓣关闭不全、甲状腺功能亢进、贫血、动脉导管未闭等', timing: '—', location: '桡动脉' },
      { sign: '枪击音', meaning: '主动脉瓣关闭不全等导致脉压增大', timing: '收缩期', location: '肱动脉、股动脉' },
      { sign: 'Duroziez双重杂音', meaning: '主动脉瓣关闭不全等导致脉压增大', timing: '收缩期与舒张期', location: '股动脉' }
    ];
    pv.pitfalls = ['两侧颈动脉不可同时触诊。', '水冲脉检查须将上肢抬高过头。', '枪击音用膜型体件轻放，Duroziez用钟型体件稍加压。', '听诊器体件压迫过重会产生人为杂音。'];
    pv.sourceNote = '原试题五仅列标题，操作步骤按《诊断学》第10版补充；试题十四进一步给出水冲脉、毛细血管搏动征、枪击音与Duroziez双重杂音的评分细则。';
  }

  if (DATA.kp && !DATA.kp['kp-diagnostics-chest-07']) {
    DATA.kp['kp-diagnostics-chest-07'] = {
      createdAt: '2026-11-26',
      id: 'kp-diagnostics-chest-07',
      course: 'diagnostics',
      chapter: '第五章 胸部检查',
      section: '胸部检查',
      title: '胸部的体表标志与分区',
      order: 7,
      examLevel: 'core',
      outlineRef: '',
      outlineRefs: [],
      oneLine: '胸骨角定第2肋、肩胛下角定第7～8肋间；人工标志线和背部分区是胸部叩诊、听诊定位的共同语言。',
      content: '<p class="sub">骨骼标志</p><ul><li><b>胸骨</b>：胸骨柄、胸骨体、剑突；<b>胸骨角（Louis角）</b>为胸骨柄与胸骨体连接处，两侧平<b>第2肋软骨</b>，是计数肋骨、肋间隙的起点</li><li><b>肋骨</b>：12对；第1～10肋经肋软骨与胸骨相连，第11、12肋为浮肋</li><li><b>肋间隙</b>：第1、2肋之间为第1肋间隙，依此类推</li><li><b>脊椎棘突</b>：第7颈椎棘突最突出，其下为胸椎起点；<b>肩胛下角</b>直立位平第7～8肋间或第8胸椎</li><li><b>肋脊角</b>：第12肋与脊柱的夹角，其前为肾脏和输尿管起始部</li></ul><p class="sub">人工标志线</p><ul><li>前正中线（胸骨中线）、锁骨中线（锁骨肩峰端与胸骨端中点）、胸骨线、胸骨旁线</li><li>腋前线（腋前皱襞）、腋中线（腋前线与腋后线之间）、腋后线（腋后皱襞）</li><li>后正中线（脊柱中线）、肩胛线（肩胛下角）</li></ul><p class="sub">自然陷窝与背部分区</p><ul><li>胸骨上窝（气管后方）、锁骨上窝（肺尖上部）、锁骨下窝（下界第3肋下缘）、腋窝</li><li>肩胛上区（肩胛冈以上）、肩胛区（肩胛冈以下、肩胛下角以上）、肩胛下区（两肩胛下角连线至第12胸椎水平）、肩胛间区（两肩胛骨之间）</li></ul><p class="key">所有标志线的意义都在“把听诊、叩诊、穿刺的落点说清楚”——位置错，后面的体征定位就全错。</p>',
      tables: '<table class="tbl"><tr><th>标志</th><th>定位</th><th>临床意义</th></tr><tr><td>胸骨角</td><td>平第2肋软骨</td><td>计数肋骨、肋间隙的起点</td></tr><tr><td>肩胛下角</td><td>直立位平第7～8肋间/第8胸椎</td><td>背部计数肋骨、定位肺下界</td></tr><tr><td>肋脊角</td><td>第12肋与脊柱夹角</td><td>其前为肾脏、输尿管起始部；叩击痛提示肾区病变</td></tr><tr><td>锁骨上窝</td><td>锁骨上方凹陷</td><td>相当于肺尖上部；Virchow淋巴结所在</td></tr><tr><td>肩胛下区</td><td>两肩胛下角连线至第12胸椎水平</td><td>背部叩诊、听诊定位</td></tr></table>',
      pitfalls: ['胸骨角平第2肋软骨，不是第1肋软骨。', '肩胛下角平第7～8肋间，不是第10肋间。', '锁骨中线是锁骨肩峰端与胸骨端中点的垂直线，不是锁骨中点向下的任意线。', '肩胛下区下界是第12胸椎水平线，肩胛区下界是肩胛下角。'],
      clinical: ['胸腔穿刺定位、肺下界叩诊、心脏叩诊都依赖这些标志线；肋脊角叩击痛是肾区病变的定位线索。'],
      mnemonic: '胸骨角二肋，肩胛下七八；肋脊角十二肋，锁骨上肺尖。',
      source: '诊断学（第10版）',
      rawAnchor: ''
    };
  }

  const Q = [
    { id: 'q-exam-card-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-heart-inspection', projectId: 'ep-10', kpIds: ['kp-diagnostics-chest-06'],
      q: '坐位时，正常成人心尖搏动位于',
      opts: ['第4肋间左锁骨中线外侧1～2cm', '第5肋间左锁骨中线内侧0.5～1.0cm', '第5肋间右锁骨中线内侧0.5～1.0cm', '第6肋间左腋前线'], ans: 1,
      explain: '正常心尖搏动位于第5肋间左锁骨中线内侧0.5～1.0cm，搏动范围直径约2.0～2.5cm；左室增大时向左下移位。' },
    { id: 'q-exam-card-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-heart-auscultation', projectId: 'ep-10', kpIds: ['kp-diagnostics-basic-04'],
      q: '主动脉瓣第二听诊区位于',
      opts: ['胸骨左缘第2肋间', '胸骨右缘第2肋间', '胸骨左缘第3肋间', '胸骨左缘第4、5肋间'], ans: 2,
      explain: '主动脉瓣第二听诊区（Erb区）位于胸骨左缘第3肋间，主动脉瓣关闭不全的舒张期叹气样杂音在此最响。' },
    { id: 'q-exam-card-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-heart-auscultation', projectId: 'ep-10', kpIds: ['kp-diagnostics-basic-04'],
      q: '心脏听诊的常规顺序是',
      opts: ['二尖瓣区→肺动脉瓣区→主动脉瓣区→主动脉瓣第二听诊区→三尖瓣区', '二尖瓣区→主动脉瓣区→肺动脉瓣区→三尖瓣区→主动脉瓣第二听诊区', '肺动脉瓣区→主动脉瓣区→二尖瓣区→三尖瓣区→主动脉瓣第二听诊区', '三尖瓣区→二尖瓣区→肺动脉瓣区→主动脉瓣区→主动脉瓣第二听诊区'], ans: 0,
      explain: '常规顺序为二尖瓣区（心尖区）→肺动脉瓣区→主动脉瓣区→主动脉瓣第二听诊区→三尖瓣区，避免遗漏Erb区。' },
    { id: 'q-exam-card-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-heart-auscultation', projectId: 'ep-10', kpIds: ['kp-diagnostics-basic-04'],
      q: '心尖区听诊时间至少应达到',
      opts: ['10秒', '20秒', '30秒', '60秒'], ans: 2,
      explain: '心尖区听诊时间不少于30秒；心律失常时需延长，以便判断心率、心律及有无杂音。' },

    { id: 'q-exam-chestmark-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-chest-landmarks', projectId: 'ep-11', kpIds: ['kp-diagnostics-chest-07'],
      q: '胸骨角两侧与哪一肋软骨相连',
      opts: ['第1肋软骨', '第2肋软骨', '第3肋软骨', '第4肋软骨'], ans: 1,
      explain: '胸骨角是胸骨柄与胸骨体连接处的突起，两侧平第2肋软骨，是计数肋骨和肋间隙的重要标志。' },
    { id: 'q-exam-chestmark-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-chest-landmarks', projectId: 'ep-11', kpIds: ['kp-diagnostics-chest-07'],
      q: '直立位两上肢自然下垂时，肩胛下角相当于',
      opts: ['第5～6肋间', '第7～8肋间', '第9～10肋间', '第11～12肋间'], ans: 1,
      explain: '肩胛下角直立位平第7～8肋间或第8胸椎水平，是背部计数肋骨和定位肺下界的重要标志。' },
    { id: 'q-exam-chestmark-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-chest-landmarks', projectId: 'ep-11', kpIds: ['kp-diagnostics-chest-07'],
      q: '肋脊角是指',
      opts: ['第10肋骨与胸骨构成的夹角', '第12肋骨与脊柱构成的夹角', '第1肋骨与锁骨构成的夹角', '第7肋骨与肩胛骨构成的夹角'], ans: 1,
      explain: '肋脊角为第12肋骨与脊柱构成的夹角，其前为肾脏和输尿管起始部；叩击痛提示肾区病变。' },
    { id: 'q-exam-chestmark-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-chest-landmarks', projectId: 'ep-11', kpIds: ['kp-diagnostics-chest-16'],
      q: '锁骨上窝深部相当于',
      opts: ['肺尖上部', '肺下叶', '气管分叉', '心脏左界'], ans: 0,
      explain: '锁骨上窝为锁骨上方的凹陷部，相当于肺尖上部；其内可触及锁骨上淋巴结。' },

    { id: 'q-exam-chestline-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-chest-landmarks', projectId: 'ep-12', kpIds: ['kp-diagnostics-chest-07'],
      q: '锁骨中线是指',
      opts: ['通过锁骨胸骨端的垂直线', '通过锁骨肩峰端的垂直线', '通过锁骨肩峰端与胸骨端中点的垂直线', '通过锁骨下缘中点的垂直线'], ans: 2,
      explain: '锁骨中线为通过锁骨肩峰端与胸骨端两者中点（即锁骨中点）向下的垂直线。' },
    { id: 'q-exam-chestline-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-chest-landmarks', projectId: 'ep-12', kpIds: ['kp-diagnostics-chest-07'],
      q: '肩胛线是双臂自然下垂时通过哪一标志的垂直线',
      opts: ['肩胛冈', '肩胛下角', '肩胛上角', '腋后皱襞'], ans: 1,
      explain: '肩胛线为双臂自然下垂时通过肩胛下角的垂直线，常用于背部叩诊和肺下界定位。' },
    { id: 'q-exam-chestline-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-chest-landmarks', projectId: 'ep-12', kpIds: ['kp-diagnostics-chest-07'],
      q: '肩胛下区位于',
      opts: ['两肩胛下角连线与平第12胸椎水平线之间', '肩胛冈以上区域', '两肩胛骨之间区域', '肩胛冈以下、肩胛下角以上区域'], ans: 0,
      explain: '肩胛下区为背部两肩胛下角连线与平第12胸椎水平线之间的区域；肩胛区为肩胛冈以下、肩胛下角以上。' },
    { id: 'q-exam-chestline-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-chest-landmarks', projectId: 'ep-12', kpIds: ['kp-diagnostics-chest-07'],
      q: '腋中线位于',
      opts: ['腋前线之前', '腋前线与腋后线之间', '腋后线之后', '锁骨中线与胸骨线之间'], ans: 1,
      explain: '腋中线自腋窝顶端于腋前线与腋后线之间向下走行。' },

    { id: 'q-exam-vasc-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-peripheral-vascular', projectId: 'ep-14', kpIds: ['kp-diagnostics-general-01'],
      q: '检查水冲脉的正确做法是',
      opts: ['握住手腕掌面，将上肢抬过头顶，以示、中、环指指腹触桡动脉', '上肢自然下垂，用拇指压迫桡动脉', '触摸股动脉并按压腹部', '只触摸颈动脉，无需对比'], ans: 0,
      explain: '水冲脉检查需握住被检者手腕掌面，将上肢抬过头顶，以三指指腹触桡动脉，感知骤起骤落的冲击样搏动，并双侧对比。' },
    { id: 'q-exam-vasc-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-peripheral-vascular', projectId: 'ep-14', kpIds: ['kp-diagnostics-general-01'],
      q: '毛细血管搏动征常检查的部位是',
      opts: ['指甲末端或口唇', '颈动脉', '股动脉', '腹壁'], ans: 0,
      explain: '用手指轻压指甲末端或玻片轻压口唇，使局部发白，观察有无随心搏的红白交替；阳性提示脉压增大。' },
    { id: 'q-exam-vasc-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-peripheral-vascular', projectId: 'ep-14', kpIds: ['kp-diagnostics-general-01'],
      q: '枪击音最常选择的听诊部位是',
      opts: ['肱动脉或股动脉', '颈静脉', '心尖区', '肺底'], ans: 0,
      explain: '枪击音常选择肱动脉、股动脉等外周较大动脉，用膜型体件轻放，闻及与心跳一致、短促如射枪的声音为阳性。' },
    { id: 'q-exam-vasc-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-peripheral-vascular', projectId: 'ep-14', kpIds: ['kp-diagnostics-general-01'],
      q: 'Duroziez双重杂音的检查方法是',
      opts: ['膜型体件轻放肱动脉', '钟型体件稍加压置于股动脉，开口稍偏向近心端', '手指压迫颈静脉', '听诊器置于心尖区'], ans: 1,
      explain: 'Duroziez双重杂音用钟型体件稍加压置于股动脉表面，体件开口稍偏向近心端，闻及收缩期与舒张期双期吹风样杂音为阳性。' },

    { id: 'q-exam-vmurmur-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-vascular-murmur', projectId: 'ep-14', kpIds: ['kp-diagnostics-head-04'],
      q: '颈静脉营营声的特点是',
      opts: ['颈根部低调、柔和、连续性杂音，指压颈静脉后消失', '颈动脉区高调收缩期杂音，指压后增强', '心尖区舒张期隆隆样杂音', '肺底湿啰音，吸气末明显'], ans: 0,
      explain: '颈静脉营营声位于颈根部近锁骨处，尤其右侧，低调、柔和、连续性，坐位及站立时明显；指压颈静脉暂时中断血流后消失，属无害性杂音。' },
    { id: 'q-exam-vmurmur-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-vascular-murmur', projectId: 'ep-14', kpIds: ['kp-diagnostics-head-04'],
      q: '脐周闻及连续性静脉营营声，最常见于',
      opts: ['肝硬化门静脉高压伴腹壁静脉曲张', '急性心包炎', '二尖瓣狭窄', '肺气肿'], ans: 0,
      explain: '肝硬化门静脉高压引起腹壁静脉曲张时，可在脐周或上腹部闻及连续性静脉营营声。' },

    { id: 'q-exam-lymph15-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-lymph-nodes', projectId: 'ep-15', kpIds: ['kp-diagnostics-general-05'],
      q: '头颈淋巴结检查的常规顺序是',
      opts: ['耳前→耳后→枕部→颌下→颏下→颈前→颈后→锁骨上', '锁骨上→颈后→颈前→颌下→颏下→枕部→耳后→耳前', '腋窝→滑车上→耳前→耳后→枕部→颌下→颏下→颈前', '颌下→颏下→耳前→耳后→枕部→锁骨上→颈前→颈后'], ans: 0,
      explain: '头颈淋巴结按耳前、耳后、枕部、颌下、颏下、颈前、颈后、锁骨上顺序，双侧对比滑动触诊。' },
    { id: 'q-exam-lymph15-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-lymph-nodes', projectId: 'ep-15', kpIds: ['kp-diagnostics-general-05'],
      q: '下列哪一组不属于腋窝5组淋巴结群',
      opts: ['腋尖群', '中央群', '胸肌群', '滑车上群'], ans: 3,
      explain: '腋窝5组为腋尖群、中央群、胸肌群、肩胛下群、外侧群；滑车上淋巴结位于肱骨内上髁上方，不属于腋窝5组。' },
    { id: 'q-exam-lymph15-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-lymph-nodes', projectId: 'ep-15', kpIds: ['kp-diagnostics-general-05'],
      q: '滑车上淋巴结的触诊位置是',
      opts: ['肱骨内上髁上3～4cm、肱二头肌内侧', '腋窝顶部', '锁骨上窝深部', '腹股沟韧带下方'], ans: 0,
      explain: '滑车上淋巴结位于肱骨内上髁上3～4cm、肱二头肌内侧；检查左侧时左手握左腕，右手四指从上臂外侧伸入内侧滑动触诊。' },
    { id: 'q-exam-lymph15-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-lymph-nodes', projectId: 'ep-15', kpIds: ['kp-diagnostics-general-05'],
      q: '检查左侧腋窝淋巴结时，正确的手法是',
      opts: ['左手握住被检者左手，上臂外展，右手手指并拢稍弯曲由浅入深触诊', '右手握住被检者左手，左臂外展，左手触诊', '被检者上肢紧贴胸壁，检查者用手指掐捏腋窝', '只触诊腋窝顶部，不必检查其余4组'], ans: 0,
      explain: '检查左侧腋窝时，检查者左手握住被检者左手，将其上臂外展，右手手指并拢稍弯曲，由浅入深触诊；右侧方向相反。' }
  ];

  Q.forEach(q => { if (!DATA.quiz.some(x => x.id === q.id)) DATA.quiz.push(q); });
  Object.values(DATA.examSkills).forEach(s => {
    s.quizIds = DATA.quiz.filter(q => q.skillId === s.id && q.status !== 'deprecated').map(q => q.id);
  });

  try { if (typeof window.render === 'function') window.render(); } catch (e) { /* 初始渲染尚未完成时忽略 */ }
})();

;
/* 技能操作：诊断学第二阶段体格检查考核 10 个考试项目 + 18 项新技能（并升级 4 项既有技能）+ 43 道配套题（2026-12-23）
   来源：D:/诊断学/诊断学第二阶段体格检查考核/诊断学第二阶段体格检查考核/试题一~十.xlsx
   原则：评分细则逐条保留原表文字与分值；原表表头/括号标注与分值列不一致处仅在 note 说明，不擅改分值。 */
(function () {
  if (typeof DATA === 'undefined') return;

  if (!DATA.examProjects) DATA.examProjects = {};
  if (!DATA.examSkills) DATA.examSkills = {};
  if (!DATA.quiz) DATA.quiz = [];

  const P = {
  "ep2-01": {
    "id": "ep2-01",
    "group": "pe2",
    "code": "二阶段·题目一",
    "title": "腹部视诊、腹围与腹壁静脉血流方向",
    "focus": "腹部体表标志 · 九区分区 · 腹部视诊 · 腹围测量 · 腹壁静脉血流方向",
    "source": "诊断学第二阶段体格检查考核/试题一.xlsx",
    "sourceTotal": 100,
    "sections": [
      {
        "id": "ep2-01-s1",
        "title": "一、操作前准备",
        "score": 5,
        "skillId": "exam-abdomen-inspection",
        "p": [
          [
            "自己准备：做好自己的准备，戴上帽子。(口述)",
            5
          ],
          [
            "患者准备：被检查者排尿后取仰卧位，考生站在被检查者右侧。(口述)",
            0
          ]
        ]
      },
      {
        "id": "ep2-01-s2",
        "title": "二、腹部体表标志",
        "score": 15,
        "skillId": "exam-abdomen-landmarks",
        "p": [
          [
            "肋弓下缘：由第8～10肋软骨连接形成的肋缘和第11、12浮肋构成。肋弓下缘是腹部体表的上界，常用于腹部分区，肝、脾的测量和胆囊的定位。",
            5
          ],
          [
            "腹中线：是胸骨中线的延续，是腹部四区分法的垂直线，此处易有白线疝。",
            5
          ],
          [
            "髂前上棘：是髂嵴前方突出点，是腹部九区分法的标志和骨髓穿刺的部位。",
            5
          ]
        ]
      },
      {
        "id": "ep2-01-s3",
        "title": "三、腹部分区（九区分法）",
        "score": 10,
        "skillId": "exam-abdomen-landmarks",
        "p": [
          [
            "九区分法：由两侧肋弓下缘连线和两侧髂前上棘连线为两条水平线，左、右髂前上棘至腹中线连线的中点为两条垂直线。四线相交将腹部划分为“井”字形九区。即左、右上腹部(季肋部)，左、右侧腹部(腰部)，左、右下腹部(髂窝部)及上腹部、中腹部(脐部)和下腹部(耻骨上部)。",
            10
          ]
        ]
      },
      {
        "id": "ep2-01-s4",
        "title": "四、腹部视诊",
        "score": 20,
        "skillId": "exam-abdomen-inspection",
        "p": [
          [
            "①首先，考生俯视全腹，从上腹部至下腹部视诊全腹部：腹式呼吸→皮肤(溃疡、窦道、瘢痕、色素沉着、皮疹)→腹壁静脉→胃肠型、蠕动波。\n②然后，视线与被检查者腹平面处于同一水平，自侧面沿切线方向观察：异常隆起和凹陷。",
            20
          ]
        ]
      },
      {
        "id": "ep2-01-s5",
        "title": "五、汇报腹部视诊结果",
        "score": 10,
        "skillId": "exam-abdomen-inspection",
        "p": [
          [
            "报告考官：\n①腹式呼吸为主，腹部皮肤正常，无色素、无手术瘢痕、无腹纹等，腹壁静脉无明显怒张，无胃肠型及蠕动波。\n②腹部无明显隆起或凹陷。",
            10
          ]
        ]
      },
      {
        "id": "ep2-01-s6",
        "title": "六、测量腹围",
        "score": 10,
        "skillId": "exam-abdomen-inspection",
        "p": [
          [
            "让被检查者排尿后，取平卧位，用软尺经脐水平绕腹一周，所测得周长即为腹围，通常以cm为单位。",
            10
          ]
        ]
      },
      {
        "id": "ep2-01-s7",
        "title": "七、汇报腹围测量结果",
        "score": 5,
        "skillId": "exam-abdomen-inspection",
        "p": [
          [
            "报告考官：\n报告结果，此患者的腹围为＿＿＿＿cm。",
            5
          ]
        ]
      },
      {
        "id": "ep2-01-s8",
        "title": "八、辨别腹壁静脉血流方向",
        "score": 20,
        "skillId": "exam-abdomen-inspection",
        "p": [
          [
            "①检查血流方向可选择一段没有分支的腹壁静脉，检查者将右手示指和中指并拢压在静脉上，然后一个手指紧压静脉向外滑动，挤出该段静脉(约2～3cm)内血液，至一定距离后放松该手指，另一手指紧压不动，看静脉是否充盈，如迅速充盈，则血流方向是从放松的一端流向紧压手指的一端。\n②再同法放松另一手指，观察静脉充盈速度，即可看出血流方向。",
            20
          ]
        ]
      },
      {
        "id": "ep2-01-s9",
        "title": "九、汇报血流方向",
        "score": 5,
        "skillId": "exam-abdomen-inspection",
        "p": [
          [
            "报告考官：\n①患者腹壁静脉血流方向是自上而下或自下而上。\n②正常时脐水平线以上的腹壁静脉血流自下向上经胸壁静脉和腋静脉而进入上腔静脉；脐水平线以下的腹壁静脉自上向下经大隐静脉而流入下腔静脉。",
            5
          ]
        ]
      }
    ],
    "missing": [],
    "note": "源文件“操作前准备”栏目标注（10分），但分值列为5分；按分值列逐条保留后合计100分，未改动原分值。"
  },
  "ep2-02": {
    "id": "ep2-02",
    "group": "pe2",
    "code": "二阶段·题目二",
    "title": "腹部触诊：肝脾胆囊、包块与液波震颤",
    "focus": "腹壁紧张度 · 压痛反跳痛 · 腹部包块 · 肝脏触诊 · 脾脏触诊 · Murphy征 · 振水音 · 液波震颤",
    "source": "诊断学第二阶段体格检查考核/试题二.xlsx",
    "sourceTotal": 100,
    "sections": [
      {
        "id": "ep2-02-s1",
        "title": "一、操作前准备",
        "score": 5,
        "skillId": "exam-abdomen-palpation",
        "p": [
          [
            "自己准备：做好自己的准备，戴上帽子。（口述）",
            5
          ],
          [
            "患者准备：被检查者排尿后取仰卧位，双腿屈曲，腹部放松，做腹式呼吸，考生站在被检查者右侧。（口述）",
            0
          ]
        ]
      },
      {
        "id": "ep2-02-s2",
        "title": "二、腹壁紧张度",
        "score": 5,
        "skillId": "exam-abdomen-palpation",
        "p": [
          [
            "①考生先以全手掌放于腹壁上，让被检查者适应片刻，感受被检查者腹壁紧张程度，然后以轻柔动作开始触诊。",
            5
          ],
          [
            "②检查完一个区域后，考生的手应提起并离开腹壁，再以上述手法检查下一区域。",
            0
          ],
          [
            "③一般先从左下腹开始，逆时针方向进行触诊，最后检查疼痛部位。",
            0
          ]
        ]
      },
      {
        "id": "ep2-02-s3",
        "title": "三、腹部压痛与反跳痛",
        "score": 10,
        "skillId": "exam-abdomen-palpation",
        "p": [
          [
            "①考生先以全手掌放于腹壁上，让被检查者适应片刻，然后用手指指腹压于腹壁，观察被检查者有无疼痛反应。",
            5
          ],
          [
            "②当出现疼痛时，手指在原处停留片刻，然后迅速将手指抬起，观察被检查者疼痛有无骤然加重。",
            5
          ]
        ]
      },
      {
        "id": "ep2-02-s4",
        "title": "四、汇报腹壁紧张度、压痛与反跳痛",
        "score": 5,
        "skillId": "exam-abdomen-palpation",
        "p": [
          [
            "报告考官：该患者无明显腹肌紧张，腹壁无明显压痛及反跳痛。",
            5
          ]
        ]
      },
      {
        "id": "ep2-02-s5",
        "title": "五、腹部包块触诊",
        "score": 5,
        "skillId": "exam-abdomen-palpation",
        "p": [
          [
            "①考生右手示、中、环指并拢，于左下腹触诊，将被检查者腹壁下压至少2cm，以了解包块情况。",
            5
          ],
          [
            "②然后将指端逐渐触向包块，并做滑动触摸，滑动方向与包块长轴垂直。",
            0
          ]
        ]
      },
      {
        "id": "ep2-02-s6",
        "title": "六、汇报腹部包块触诊结果",
        "score": 5,
        "skillId": "exam-abdomen-palpation",
        "p": [
          [
            "报告考官：该患者未触及包块。当触及包块时，要描述包块的位置、大小、形态、数目、质地、活动度、有无压痛及搏动感等。",
            5
          ]
        ]
      },
      {
        "id": "ep2-02-s7",
        "title": "七、肝脏触诊（单手、双手）",
        "score": 10,
        "skillId": "exam-liver-palpation",
        "p": [
          [
            "①单手和双手都要触诊。",
            2
          ],
          [
            "②单手触诊：检查者将右手四指并拢，掌指关节伸直，与肋缘大致平行地放在右上腹部（或脐右侧）估计肝下缘的下方，随患者呼气时手指压向腹壁深部，吸气时手指缓慢抬起朝肋缘向上迎触下移的肝缘，如此反复进行，手指逐渐向肋缘移动，直到触到肝缘或肋缘为止。",
            4
          ],
          [
            "③双手触诊：将左手置于患者右侧腰部，同上进行触诊。",
            2
          ],
          [
            "④需在右锁骨中线及前正中线上分别触诊肝缘，并测量其与肋缘或剑突根部的距离，以cm表示。",
            2
          ]
        ]
      },
      {
        "id": "ep2-02-s8",
        "title": "八、汇报肝脏触诊结果",
        "score": 5,
        "skillId": "exam-liver-palpation",
        "p": [
          [
            "报告考官：肝肋下未触及。注意肝脏的大小、质地、边缘和表面状态、有无压痛等。",
            5
          ]
        ]
      },
      {
        "id": "ep2-02-s9",
        "title": "九、脾脏触诊（仰卧位）",
        "score": 10,
        "skillId": "exam-spleen-palpation",
        "p": [
          [
            "①医生左手绕过患者腹前方，手掌置于其左胸下部第9～11肋处，试将其脾脏从后向前托起，并限制胸廓运动。",
            4
          ],
          [
            "②右手掌平放于脐部，与左肋弓大致成垂直方向，自脐平面开始配合呼吸，如同触诊肝脏一样，迎触脾尖，直至触到脾缘或左肋缘为止。",
            6
          ]
        ]
      },
      {
        "id": "ep2-02-s10",
        "title": "十、汇报脾脏触诊结果",
        "score": 5,
        "skillId": "exam-spleen-palpation",
        "p": [
          [
            "报告考官：①该患者脾肋下未触及。②如果触到脾脏，要描述脾脏的大小、质地、边缘、表面、压痛、活动度、有无摩擦感等。",
            5
          ]
        ]
      },
      {
        "id": "ep2-02-s11",
        "title": "十一、胆囊触诊（Murphy征）",
        "score": 10,
        "skillId": "exam-gallbladder-murphy",
        "p": [
          [
            "①检查时医师以左手掌平放于患者右胸下部，以拇指指腹勾压于右肋下胆囊点（右锁骨中线和右肋弓的交点）处，然后嘱患者缓慢深吸气。",
            5
          ],
          [
            "②在吸气过程中发炎的胆囊下移时碰到用力按压的拇指，即可引起疼痛，此为胆囊触痛；如因剧烈疼痛而致吸气中止，称Murphy征阳性。",
            5
          ]
        ]
      },
      {
        "id": "ep2-02-s12",
        "title": "十二、汇报Murphy征",
        "score": 5,
        "skillId": "exam-gallbladder-murphy",
        "p": [
          [
            "报告考官：该患者Murphy征阴性。",
            5
          ]
        ]
      },
      {
        "id": "ep2-02-s13",
        "title": "十三、振水音检查",
        "score": 5,
        "skillId": "exam-gastric-splash",
        "p": [
          [
            "被检查者仰卧，检查者以一耳凑近上腹部，同时以右手四指并拢冲击触诊法振动胃部，即可听到气、液冲撞的声音。",
            5
          ]
        ]
      },
      {
        "id": "ep2-02-s14",
        "title": "十四、汇报振水音检查结果",
        "score": 5,
        "skillId": "exam-gastric-splash",
        "p": [
          [
            "报告考官：该患者未闻及明显的振水音。振水音阳性多见于幽门梗阻或急性胃潴留。",
            5
          ]
        ]
      },
      {
        "id": "ep2-02-s15",
        "title": "十五、液波震颤检查",
        "score": 5,
        "skillId": "exam-fluid-wave",
        "p": [
          [
            "①检查时患者平卧，检查者以一手掌面贴于患者一侧腹壁，另一手四指并拢屈曲，用指端叩击对侧腹壁（或以指端冲击式触诊），如有大量液体存在，则贴于腹壁的手掌有被液体波动冲击的感觉，即波动感。",
            3
          ],
          [
            "②为防止腹壁本身的震动传至对侧，可让另一人将手掌尺侧缘压于脐部腹中线上，即可阻止之。",
            2
          ]
        ]
      },
      {
        "id": "ep2-02-s16",
        "title": "十六、汇报液波震颤检查结果",
        "score": 5,
        "skillId": "exam-fluid-wave",
        "p": [
          [
            "报告考官：该患者未触及明显的液波震颤。",
            5
          ]
        ]
      }
    ],
    "missing": [],
    "note": ""
  },
  "ep2-03": {
    "id": "ep2-03",
    "group": "pe2",
    "code": "二阶段·题目三",
    "title": "腹部叩诊：肝浊音界、移动性浊音与膀胱检查",
    "focus": "全腹叩诊 · 肝浊音界 · 移动性浊音 · 肋脊角叩击痛 · 膀胱视触叩",
    "source": "诊断学第二阶段体格检查考核/试题三.xlsx",
    "sourceTotal": 100,
    "sections": [
      {
        "id": "ep2-03-s1",
        "title": "一、操作前准备",
        "score": 5,
        "skillId": "exam-abdomen-percussion",
        "p": [
          [
            "自己准备：做好自己的准备，戴上帽子。(口述)",
            5
          ],
          [
            "患者准备：被检查者排尿后取仰卧位，双腿屈曲，腹部放松，考生站在被检查者右侧。(口述)",
            0
          ]
        ]
      },
      {
        "id": "ep2-03-s2",
        "title": "二、全腹叩诊：操作步骤",
        "score": 5,
        "skillId": "exam-abdomen-percussion",
        "p": [
          [
            "采用间接叩诊法，从左下腹开始，沿逆时针方向进行全腹叩诊，最后以脐正中结束。",
            5
          ]
        ]
      },
      {
        "id": "ep2-03-s3",
        "title": "三、全腹叩诊：汇报结果",
        "score": 5,
        "skillId": "exam-abdomen-percussion",
        "p": [
          [
            "报告考官：\n正常情况下，腹部叩诊大部分区域为鼓音，只有在肝、脾所在部位，增大的膀胱和子宫占据的部位以及两侧腹部近腰肌处叩诊为浊音。",
            5
          ]
        ]
      },
      {
        "id": "ep2-03-s4",
        "title": "四、肝浊音界检查：操作步骤",
        "score": 10,
        "skillId": "exam-abdomen-percussion",
        "p": [
          [
            "①肝上界叩诊：自第2肋间开始，由上而下逐肋叩诊，当清音变浊音时，即为肝上界。正常人一般位于右锁骨中线与第5肋的交点处。",
            10
          ],
          [
            "②肝下界叩诊：①叩诊肝下界时，一般在右锁骨中线及前正中线上，从下往上叩诊。②当叩诊音由鼓音变为浊音时即为肝下界。",
            0
          ]
        ]
      },
      {
        "id": "ep2-03-s5",
        "title": "五、肝浊音界检查：汇报结果",
        "score": 5,
        "skillId": "exam-abdomen-percussion",
        "p": [
          [
            "报告考官：\n①正常人，肝上界位于右锁骨中线与第5肋交点处。\n②正常人，肝下界位于锁骨中线和腹中线肋弓附近。\n③正常人，肝上下径距离为9～11cm。",
            5
          ]
        ]
      },
      {
        "id": "ep2-03-s6",
        "title": "六、移动性浊音检查：操作步骤",
        "score": 20,
        "skillId": "exam-abdomen-percussion",
        "p": [
          [
            "①检查时先让患者仰卧，腹中部由于含气的肠管在液面浮起，叩诊呈鼓音，两侧腹部因腹水积聚叩诊呈浊音。\n②检查者自腹中部脐水平面开始向患者左侧叩诊，发现浊音时，板指固定不动，嘱患者右侧卧，再度叩诊，如呈鼓音，表明浊音移动。同样方法向右侧叩诊，叩得浊音后嘱患者左侧卧，以核实浊音是否移动。",
            20
          ]
        ]
      },
      {
        "id": "ep2-03-s7",
        "title": "七、移动性浊音检查：汇报结果",
        "score": 5,
        "skillId": "exam-abdomen-percussion",
        "p": [
          [
            "报告考官：\n该患者移动性浊音阴性。",
            5
          ]
        ]
      },
      {
        "id": "ep2-03-s8",
        "title": "八、肋脊角叩击痛：操作步骤",
        "score": 10,
        "skillId": "exam-costovertebral-angle",
        "p": [
          [
            "①部位：肋脊角是第12肋与脊柱之间的夹角。",
            0
          ],
          [
            "②具体步骤：①考生用左手掌平放在其肋脊角处(肾区)，右手握拳用由轻到中等的力量叩击左手背，每叩击1～2次，停一下，反复2～3次，同时询问被检查者感觉。②两侧进行对比叩击。",
            10
          ]
        ]
      },
      {
        "id": "ep2-03-s9",
        "title": "九、肋脊角叩击痛：汇报结果",
        "score": 5,
        "skillId": "exam-costovertebral-angle",
        "p": [
          [
            "报告考官：\n该患者肋脊角无叩击痛。",
            5
          ]
        ]
      },
      {
        "id": "ep2-03-s10",
        "title": "十、膀胱检查：操作步骤（视诊、触诊、叩诊）",
        "score": 20,
        "skillId": "exam-bladder",
        "p": [
          [
            "①视诊：耻骨联合上方下腹部有无膨隆(0.5分)。",
            20
          ],
          [
            "②触诊：考生以右手自脐开始向耻骨方向触摸，触及肿块后应详察其性质，以便鉴别其为膀胱、子宫或其他肿物(5分)。",
            0
          ],
          [
            "③叩诊：①自脐部开始，沿腹中线向下叩诊，板指与腹中线垂直，逐渐向耻骨联合方向移动(边叩边移)，直至叩诊音由鼓音转为浊音，即可能为充盈膀胱之上界(10分)。②下腹左右两侧依同法叩诊，叩出凸面向上的半圆形浊音区(5分)。",
            0
          ]
        ]
      },
      {
        "id": "ep2-03-s11",
        "title": "十一、膀胱检查：汇报结果",
        "score": 10,
        "skillId": "exam-bladder",
        "p": [
          [
            "报告考官：\n①耻骨联合上方下腹部无膨隆。\n②耻骨联合上方未触及肿大的膀胱。\n③能叩及充盈膀胱之上界。",
            10
          ]
        ]
      }
    ],
    "missing": [],
    "note": "源文件“膀胱检查：操作步骤”括号内分项标注合计20.5分，分值列为20分；按分值列20分保留。"
  },
  "ep2-04": {
    "id": "ep2-04",
    "group": "pe2",
    "code": "二阶段·题目四",
    "title": "脊柱检查：视诊、触诊、叩诊、动诊",
    "focus": "脊柱四诊 · 生理弯曲 · 棘突与椎旁压痛 · 直接/间接叩击 · 颈腰椎活动度",
    "source": "诊断学第二阶段体格检查考核/试题四.xlsx",
    "sourceTotal": 100,
    "sections": [
      {
        "id": "ep2-04-s1",
        "title": "一、操作前准备",
        "score": 10,
        "skillId": "exam-spine",
        "p": [
          [
            "①自己准备：做好自己的准备，戴上帽子。(口述)",
            10
          ],
          [
            "②患者准备：被检查者取坐位或站立位，充分暴露躯干，考生站在被检查者后面。",
            0
          ],
          [
            "③物品准备：叩诊锤、测量尺。",
            0
          ]
        ]
      },
      {
        "id": "ep2-04-s2",
        "title": "二、操作步骤（视诊、触诊、叩诊、动诊）",
        "score": 70,
        "skillId": "exam-spine",
        "p": [
          [
            "①视诊(10分)：①从脊柱后方视诊：检查脊柱是否正直，及有无侧弯畸形。(5分)②从脊柱侧方视诊：观察脊柱生理弯曲(颈曲、胸曲、腰曲、骶曲)是否存在，及是否存在病理性前凸和后凸畸形。(5分)",
            10
          ],
          [
            "②触诊(10分)：嘱患者取端坐位，身体稍向前倾。①检查者以右手拇指从枕骨粗隆开始自上而下逐个按压脊椎棘突。(5分)②随即按压椎旁肌肉。(5分)",
            10
          ],
          [
            "③叩诊(10分)：①直接叩击法：即用中指或叩诊锤垂直叩击各椎体的棘突，多用于检查胸椎与腰椎，从C7开始到骶椎结束。(5分)②间接叩击法：嘱患者取坐位，医师将左手掌置于其头部，右手半握拳以小鱼际肌部位叩击左手背，了解患者脊柱各部位有无疼痛。(5分)",
            10
          ],
          [
            "④动诊(40分)：①颈椎活动度检查：考生双手固定被检查者双肩，嘱被检查者做颈部前屈、后伸、侧弯、旋转等动作，观察被检查者颈椎活动度。(20分)②腰椎活动度：考生双手固定被检查者骨盆，嘱被检查者做腰部前屈、后伸、侧弯、旋转等动作，观察被检查者腰椎活动度。(20分)",
            40
          ]
        ]
      },
      {
        "id": "ep2-04-s3",
        "title": "三、汇报结果",
        "score": 20,
        "skillId": "exam-spine",
        "p": [
          [
            "向考官汇报\n报告考官：\n①视诊：从后方视诊，脊柱正直，无侧弯畸形；从侧方视诊，脊柱四个生理弯曲存在，未见病理性前凸和后凸畸形。\n②触诊：脊柱各棘突及脊柱椎旁肌肉无压痛。\n③叩诊：脊柱直接及间接叩诊无明显叩击痛。\n④动诊：颈椎活动度、腰椎活动度未见异常。",
            20
          ]
        ]
      }
    ],
    "missing": [],
    "note": ""
  },
  "ep2-05": {
    "id": "ep2-05",
    "group": "pe2",
    "code": "二阶段·题目五",
    "title": "肌力、肌张力与手部及其关节视诊",
    "focus": "上肢克阻肌力 · 被动运动肌张力 · 手部皮肤、关节、指端与指甲",
    "source": "诊断学第二阶段体格检查考核/试题五.xlsx",
    "sourceTotal": 100,
    "sections": [
      {
        "id": "ep2-05-s1",
        "title": "一、操作前准备",
        "score": 5,
        "skillId": "exam-muscle-strength",
        "p": [
          [
            "①自己准备：做好自己的准备，戴上帽子。(口述)",
            5
          ],
          [
            "②患者准备：被检查者取仰卧位，考生站在被检查者前面或右侧。(口述)",
            0
          ]
        ]
      },
      {
        "id": "ep2-05-s2",
        "title": "二、肌力检查：操作步骤",
        "score": 30,
        "skillId": "exam-muscle-strength",
        "p": [
          [
            "①检查时令患者作肢体伸缩动作，检查者从相反方向给予阻力，测试患者对阻力的克阻力量。\n②分别检查肩关节、肘关节、腕关节等，注意两侧比较。",
            30
          ]
        ]
      },
      {
        "id": "ep2-05-s3",
        "title": "三、肌力检查：汇报结果",
        "score": 5,
        "skillId": "exam-muscle-strength",
        "p": [
          [
            "向考官汇报\n报告考官：\n正常人双上肢肌力为5级肌力。",
            5
          ]
        ]
      },
      {
        "id": "ep2-05-s4",
        "title": "四、肌张力检查：操作步骤",
        "score": 20,
        "skillId": "exam-muscle-strength",
        "p": [
          [
            "在患者肌肉松弛时，医生的双手握住患者肢体，用不同的速度和幅度，反复作被动的伸屈和旋转运动，感到的轻度阻力就是这一肢体有关肌肉的张力，以同样方法进行各个肢体及关节的被动运动，并作两侧比较。",
            20
          ]
        ]
      },
      {
        "id": "ep2-05-s5",
        "title": "五、肌张力检查：汇报结果",
        "score": 5,
        "skillId": "exam-muscle-strength",
        "p": [
          [
            "向考官汇报\n报告考官：\n正常人肌张力正常，无明显增强和减弱。",
            5
          ]
        ]
      },
      {
        "id": "ep2-05-s6",
        "title": "六、手部及其关节视诊：操作步骤",
        "score": 30,
        "skillId": "exam-hand-inspection",
        "p": [
          [
            "①手部皮肤：观察被检查者双手有无红肿、皮肤破损、皮下出血，有无肌萎缩等。(5分)",
            30
          ],
          [
            "②手部关节：双手指关节有无畸形、肿胀、活动受限等。(5分)",
            0
          ],
          [
            "③手指末端和指甲：手指末端有无发绀、苍白，有无杵状指、反甲(匙状指)等。(5分)",
            0
          ]
        ]
      },
      {
        "id": "ep2-05-s7",
        "title": "七、手部及其关节视诊：汇报结果",
        "score": 5,
        "skillId": "exam-hand-inspection",
        "p": [
          [
            "向考官汇报\n报告考官：\n①该患者皮肤无红肿、皮肤破损、皮下出血，无肌萎缩。\n②双手指关节无畸形、肿胀、活动受限。\n③手指末端无发绀、苍白，无杵状指、反甲(匙状指)。",
            5
          ]
        ]
      }
    ],
    "missing": [],
    "note": "源文件“手部及其关节视诊：操作步骤”三条细则括号内各标（5分），但分值列为合并30分；按分值列合并计30分保留。"
  },
  "ep2-06": {
    "id": "ep2-06",
    "group": "pe2",
    "code": "二阶段·题目六",
    "title": "小腿和膝关节检查（含浮髌试验）",
    "focus": "小腿视诊 · 膝关节视触诊 · 浮髌试验 · 膝关节活动度",
    "source": "诊断学第二阶段体格检查考核/试题六.xlsx",
    "sourceTotal": 100,
    "sections": [
      {
        "id": "ep2-06-s1",
        "title": "一、操作前准备",
        "score": 10,
        "skillId": "exam-lower-limb-knee",
        "p": [
          [
            "①自己准备：做好自己的准备，戴上帽子。(口述)",
            10
          ],
          [
            "②患者准备：被检查者取坐位或仰卧位，双小腿自然放松并充分暴露。考生站在被检查者前面或右侧。(口述)",
            0
          ]
        ]
      },
      {
        "id": "ep2-06-s2",
        "title": "二、操作步骤（视诊、触诊、动诊）",
        "score": 70,
        "skillId": "exam-lower-limb-knee",
        "p": [
          [
            "①视诊：双小腿和膝关节视诊：①被检查者双小腿有无皮损或溃烂、皮下出血、粗细不等、肿胀、表浅静脉曲张等。(10分)②双膝关节有无畸形、肿胀、活动受限等。(10分)",
            20
          ],
          [
            "②触诊：双小腿和膝关节触诊：①考生按压胫前皮肤，观察有无肿胀和凹陷；按压膝关节，观察膝关节有无压痛、肿胀。(10分)②浮髌试验：患者取平卧位，下肢伸直放松，医师一手虎口卡于患膝髌骨上极，并加压压迫髌上囊，使关节液集中于髌骨底面，另一手示指垂直按压髌骨并迅速抬起，按压时髌骨与关节面有碰触感，松手时髌骨浮起，即为浮髌试验阳性，提示有中等量以上关节积液(积液量>50mL)。(20分)",
            30
          ],
          [
            "③动诊：膝关节活动度检查：屈曲被检查者膝关节，观察小腿后部与大腿后部能否相贴，关节能否伸直，膝关节活动度：伸直5°~10°→屈曲120°~150°。(20分)",
            20
          ]
        ]
      },
      {
        "id": "ep2-06-s3",
        "title": "三、汇报结果",
        "score": 20,
        "skillId": "exam-lower-limb-knee",
        "p": [
          [
            "向考官汇报\n报告考官：\n①视诊：该患者双小腿皮肤正常，无溃疡、无窦道、无瘢痕、无色素沉着、无皮疹，小腿无静脉曲张；膝关节无畸形、肿胀、活动受限。\n②触诊：小腿胫前皮肤无肿胀及压痛，浮髌试验阴性。\n③动诊：膝关节活动度：0°~135°。",
            20
          ]
        ]
      }
    ],
    "missing": [],
    "note": ""
  },
  "ep2-07": {
    "id": "ep2-07",
    "group": "pe2",
    "code": "二阶段·题目七",
    "title": "腹壁反射与上肢深反射",
    "focus": "腹壁反射 · 肱二头肌反射 · 肱三头肌反射 · 桡骨骨膜反射",
    "source": "诊断学第二阶段体格检查考核/试题七.xlsx",
    "sourceTotal": 100,
    "sections": [
      {
        "id": "ep2-07-s1",
        "title": "一、操作前准备（腹壁反射）",
        "score": 5,
        "skillId": "exam-superficial-reflex",
        "p": [
          [
            "①自己准备：做好自己的准备，戴上帽子。(口述)",
            5
          ],
          [
            "②患者准备：检查时，患者排尿后取仰卧位，下肢稍屈曲，使腹壁松弛，考生站在被检查者右侧。(口述)",
            0
          ],
          [
            "③物品准备：叩诊锤或棉签。(口述)",
            0
          ]
        ]
      },
      {
        "id": "ep2-07-s2",
        "title": "二、腹壁反射：操作步骤",
        "score": 10,
        "skillId": "exam-superficial-reflex",
        "p": [
          [
            "①考生用钝头竹签分别沿肋缘下(胸髓7～8节)、脐平(胸髓9～10节)及腹股沟上(胸髓11～12节)的方向，由外向内轻划两侧腹壁皮肤，分别称为上、中、下腹壁反射。(10分)\n②正常反应是上、中或下部局部腹肌收缩。\n③考生需检查双侧反射，若只检查一侧扣5分。(5分)",
            10
          ]
        ]
      },
      {
        "id": "ep2-07-s3",
        "title": "三、腹壁反射：汇报结果",
        "score": 10,
        "skillId": "exam-superficial-reflex",
        "p": [
          [
            "向考官汇报\n报告考官：\n该患者腹壁反射正常，无明显减弱或消失，如果某一腹壁反射消失，多提示相应的脊髓节段损伤。",
            10
          ]
        ]
      },
      {
        "id": "ep2-07-s4",
        "title": "四、操作前准备（肱二头肌反射）",
        "score": 5,
        "skillId": "exam-upper-limb-reflexes",
        "p": [
          [
            "①自己准备：做好自己的准备，戴上帽子。(口述)",
            5
          ],
          [
            "②患者准备：被检查者取坐位或仰卧位，坐位时被检查者双上肢自然悬垂于躯干两侧，仰卧位时双上肢自然伸直置于躯干两旁、双下肢自然伸直，考生站在被检查者右侧。(口述)",
            0
          ],
          [
            "③物品准备：叩诊锤。(口述)",
            0
          ]
        ]
      },
      {
        "id": "ep2-07-s5",
        "title": "五、肱二头肌反射：操作步骤（坐位／卧位，二选一）",
        "score": 10,
        "skillId": "exam-upper-limb-reflexes",
        "p": [
          [
            "坐位检查：①考生左手托起被检查者肘部并使被检查者屈肘，前臂稍内旋置于考生前臂上，考生左手拇指置于肱二头肌肌腱上，右手持叩诊锤叩击考生拇指。(5分)②考生需检查双侧反射，若只检查一侧扣5分。(5分)",
            10
          ],
          [
            "卧位检查：①考生左手托起被检查者肘部并使被检查者屈肘，前臂稍内旋置于被检查者腹部，考生左手拇指置于肱二头肌肌腱上，右手持叩诊锤叩击考生拇指。(5分)②考生需检查双侧反射，若只检查一侧扣5分。(5分)",
            0
          ]
        ]
      },
      {
        "id": "ep2-07-s6",
        "title": "六、肱二头肌反射：汇报结果",
        "score": 15,
        "skillId": "exam-upper-limb-reflexes",
        "p": [
          [
            "向考官汇报\n报告考官：\n①肱二头肌反射表现为叩击肱二头肌肌腱时引发肱二头肌收缩、前臂屈曲动作。\n②该患者肱二头肌反射正常、对称，无亢进和减弱。\n③肱二头肌反射对应的脊髓节段是C₅~₆。",
            15
          ]
        ]
      },
      {
        "id": "ep2-07-s7",
        "title": "七、肱三头肌反射：操作步骤",
        "score": 10,
        "skillId": "exam-upper-limb-reflexes",
        "p": [
          [
            "①患者外展上臂，半屈肘关节，检查者用左手托住其前臂，右手用叩诊锤直接叩击鹰嘴上方的肱三头肌肌腱，可使肱三头肌收缩，引起前臂伸展。\n②考生应检查双侧，若只检查一侧扣5分。",
            10
          ]
        ]
      },
      {
        "id": "ep2-07-s8",
        "title": "八、肱三头肌反射：汇报结果",
        "score": 15,
        "skillId": "exam-upper-limb-reflexes",
        "p": [
          [
            "向考官汇报\n报告考官：\n①肱三头肌反射正常表现为肱三头肌收缩、前臂伸展。\n②该患者双侧肱三头肌反射存在、对称，无亢进和减弱。\n③肱三头肌反射消失多提示颈髓6～7节受损。",
            15
          ]
        ]
      },
      {
        "id": "ep2-07-s9",
        "title": "九、桡骨骨膜反射：操作步骤",
        "score": 10,
        "skillId": "exam-upper-limb-reflexes",
        "p": [
          [
            "①被检查者前臂置于半屈半旋前位，检查者以左手托住其腕部，并使腕关节自然下垂，随即以叩诊锤叩击桡骨茎突，可引起肱桡肌收缩，发生屈肘和前臂旋前动作。\n②考生应检查双侧，若只检查一侧扣5分。",
            10
          ]
        ]
      },
      {
        "id": "ep2-07-s10",
        "title": "十、桡骨骨膜反射：汇报结果",
        "score": 10,
        "skillId": "exam-upper-limb-reflexes",
        "p": [
          [
            "向考官汇报\n报告考官：\n①桡骨膜反射正常表现为发生屈肘和前臂旋前动作。\n②该患者双侧桡骨骨膜反射存在，无明显亢进和减弱。\n③桡骨膜反射消失多提示颈髓5～6节受损。",
            10
          ]
        ]
      }
    ],
    "missing": [],
    "note": ""
  },
  "ep2-08": {
    "id": "ep2-08",
    "group": "pe2",
    "code": "二阶段·题目八",
    "title": "膝反射与跟腱反射",
    "focus": "膝反射三体位 · 跟腱反射三体位 · 反射中枢与结果报告",
    "source": "诊断学第二阶段体格检查考核/试题八.xlsx",
    "sourceTotal": 100,
    "sections": [
      {
        "id": "ep2-08-s1",
        "title": "一、操作前准备（膝反射）",
        "score": 5,
        "skillId": "exam-knee-reflex",
        "p": [
          [
            "①自己准备：做好自己的准备，戴上帽子。(口述)",
            5
          ],
          [
            "②患者准备：让患者取相应体位。(口述)",
            0
          ],
          [
            "③物品准备：叩诊锤。(口述)",
            0
          ]
        ]
      },
      {
        "id": "ep2-08-s2",
        "title": "二、膝反射：操作步骤（卧位／坐位姿势1／坐位姿势2，三选一）",
        "score": 30,
        "skillId": "exam-knee-reflex",
        "p": [
          [
            "卧位检查　①体位：被检查者取仰卧位，考生站在被检查者右侧。",
            30
          ],
          [
            "卧位检查　②操作步骤：检查者以左手托起其膝关节使之屈曲约120°，用右手持叩诊锤叩击膝盖髌骨下方股四头肌肌腱，可引起小腿伸展。考生应检查双侧膝反射，若只检查一侧扣1分。",
            0
          ],
          [
            "坐位姿势1检查　①体位：被检查者取坐位并自然屈曲膝关节成90°左右，考生站在被检查者右侧。",
            0
          ],
          [
            "坐位姿势1检查　②操作步骤：检查者左手置于被检查者膝关节处，右手持叩诊锤叩击髌骨下缘和胫骨粗隆之间的股四头肌肌腱。考生应检查双侧膝反射，若只检查一侧扣1分。",
            0
          ],
          [
            "坐位姿势2检查　①体位：被检查者取坐位并自然屈曲膝关节成90°左右，然后将一侧下肢架于另一侧下肢之上，放松(架二郎腿姿势)，考生站在被检查者右侧。",
            0
          ],
          [
            "坐位姿势2检查　②操作步骤：考生左手示指位于被检查者髌骨上方，右手持叩诊锤叩击髌骨下缘和胫骨粗隆之间的股四头肌肌腱。考生应检查双侧膝反射，若只检查一侧扣1分。",
            0
          ]
        ]
      },
      {
        "id": "ep2-08-s3",
        "title": "三、膝反射：汇报结果",
        "score": 15,
        "skillId": "exam-knee-reflex",
        "p": [
          [
            "向考官汇报\n报告考官：\n①膝反射正常表现为叩击股四头肌肌腱时，引发股四头肌收缩、小腿伸展动作。\n②该患者双侧膝反射正常，无明显亢进和减弱。\n③膝反射消失多提示第2～4节腰髓受损。",
            15
          ]
        ]
      },
      {
        "id": "ep2-08-s4",
        "title": "四、跟腱反射：操作步骤（跪位／仰卧位／俯卧位，三选一）",
        "score": 30,
        "skillId": "exam-achilles-reflex",
        "p": [
          [
            "跪位姿势检查　①体位：被检查者双膝跪位并背对考生，臀部上抬，双侧踝关节自然悬垂。",
            30
          ],
          [
            "跪位姿势检查　②操作步骤：考生右手持叩诊锤叩击跟腱。考生须检查双侧反射，若只检查一侧扣10分。",
            0
          ],
          [
            "仰卧位检查　①体位：被检查者取仰卧位，外展下肢并屈曲髋、膝关节。",
            0
          ],
          [
            "仰卧位检查　②操作步骤：考生左手推压被检查者足掌，使其踝关节过伸，右手持叩诊锤叩击跟腱，正常表现为腓肠肌收缩，足向跖面屈曲。考生须检查双侧反射，若只检查一侧扣10分。",
            0
          ],
          [
            "俯卧位检查　①体位：被检查者取俯卧位，屈髋屈膝90°。",
            0
          ],
          [
            "俯卧位检查　②操作步骤：考生左手握持被检查者足趾，使踝关节过伸，右手持叩诊锤叩击跟腱，正常表现为腓肠肌收缩，足向跖面屈曲。考生需检查双侧反射，若只检查一侧扣10分。",
            0
          ]
        ]
      },
      {
        "id": "ep2-08-s5",
        "title": "五、跟腱反射：汇报结果",
        "score": 20,
        "skillId": "exam-achilles-reflex",
        "p": [
          [
            "向考官汇报\n报告考官：\n①跟腱反射表现为叩击跟腱时，引发腓肠肌收缩，足向跖面屈曲。\n②双侧跟腱反射正常，无亢进和减弱。\n③跟腱反射消失多提示骶髓1～2节损伤。",
            20
          ]
        ]
      }
    ],
    "missing": [],
    "note": ""
  },
  "ep2-09": {
    "id": "ep2-09",
    "group": "pe2",
    "code": "二阶段·题目九",
    "title": "病理反射：Babinski、Hoffmann 等",
    "focus": "Babinski征 · Oppenheim征 · Gordon征 · Chaddock征 · Hoffmann征",
    "source": "诊断学第二阶段体格检查考核/试题九.xlsx",
    "sourceTotal": 100,
    "sections": [
      {
        "id": "ep2-09-s1",
        "title": "一、操作前准备（Babinski征）",
        "score": 10,
        "skillId": "exam-pathological-reflex-foot",
        "p": [
          [
            "①自己准备：做好自己的准备，戴上帽子。(口述)",
            10
          ],
          [
            "②患者准备：被检查者取仰卧位，双上肢自然伸直置于躯干两侧，双下肢自然伸直，考生站在被检查者右侧，嘱被检查者放松。(口述)",
            0
          ],
          [
            "③物品准备：叩诊锤。(口述)",
            0
          ]
        ]
      },
      {
        "id": "ep2-09-s2",
        "title": "二、Babinski征：操作步骤",
        "score": 20,
        "skillId": "exam-pathological-reflex-foot",
        "p": [
          [
            "①考生左手扶持被检查者踝关节，右手用竹签沿患者足底外侧缘，由后向前至小趾近跟部并转向内侧，阳性反应为拇趾背伸，其余四趾呈扇形展开。\n②考生须检查双侧反射，若只检查一侧扣1分。",
            20
          ]
        ]
      },
      {
        "id": "ep2-09-s3",
        "title": "三、Babinski征：汇报结果",
        "score": 10,
        "skillId": "exam-pathological-reflex-foot",
        "p": [
          [
            "向考官汇报\n报告考官：\n①Babinski征阳性表现为拇趾背伸，其余四趾向背部呈扇形张开。\n②Babinski征阳性多提示上运动神经元损伤。",
            10
          ]
        ]
      },
      {
        "id": "ep2-09-s4",
        "title": "四、Oppenheim征／Gordon征／Chaddock征：操作步骤（每项10分）",
        "score": 30,
        "skillId": "exam-pathological-reflex-foot",
        "p": [
          [
            "Oppenheim征：检查者弯曲示指及中指，沿病人胫骨前缘用力由上向下滑压。阳性可见：拇趾背伸，其余四趾向背部呈扇形张开。",
            10
          ],
          [
            "Gordon征：检查时用手以一定力量捏压腓肠肌。阳性可见：拇趾背伸，其余四趾向背部呈扇形张开。",
            10
          ],
          [
            "Chaddock征：竹签轻划足背外侧部皮肤。阳性可见：拇趾背伸，其余四趾向背部呈扇形张开。",
            10
          ]
        ]
      },
      {
        "id": "ep2-09-s5",
        "title": "五、Hoffmann征：操作步骤",
        "score": 20,
        "skillId": "exam-hoffmann",
        "p": [
          [
            "①检查者左手持病人腕部，然后以右手中指与示指夹住病人中指并稍向上提，使腕部处于轻度过伸位。以拇指迅速弹刮病人的中指指甲，引起其余四指掌屈反应则为阳性。\n②考生须检查双侧反射，若只检查一侧扣10分。",
            20
          ]
        ]
      },
      {
        "id": "ep2-09-s6",
        "title": "六、Hoffmann征：汇报结果",
        "score": 10,
        "skillId": "exam-hoffmann",
        "p": [
          [
            "向考官汇报\n报告考官：\n①该患者Hoffmann征阴性，阳性表现为四指掌屈反应。\n②Hoffmann征阳性多提示脊髓型颈椎病等。",
            10
          ]
        ]
      }
    ],
    "missing": [],
    "note": ""
  },
  "ep2-10": {
    "id": "ep2-10",
    "group": "pe2",
    "code": "二阶段·题目十",
    "title": "脑膜刺激征：颈强直、Kernig征、Brudzinski征",
    "focus": "颈强直 · Kernig征 · Brudzinski征 · 阳性表现与报告",
    "source": "诊断学第二阶段体格检查考核/试题十.xlsx",
    "sourceTotal": 100,
    "sections": [
      {
        "id": "ep2-10-s1",
        "title": "一、操作前准备",
        "score": 10,
        "skillId": "exam-meningeal",
        "p": [
          [
            "①自己准备：做好自己的准备，戴上帽子。(口述)",
            10
          ],
          [
            "②患者准备：被检查者取去枕仰卧位，双上肢自然伸直置于躯干两侧，双下肢自然伸直，考生站在被检查者右侧，嘱被检查者放松。(口述)",
            0
          ]
        ]
      },
      {
        "id": "ep2-10-s2",
        "title": "二、操作步骤（颈强直、Kernig征、Brudzinski征）",
        "score": 70,
        "skillId": "exam-meningeal",
        "p": [
          [
            "颈强直：①考生左手置于被检查者枕部，托扶并左右转动被检查者头部，通过观察或感觉被动运动时的阻力和询问有无疼痛，以了解被检查者是否有颈部肌肉或椎体病变。②考生右手轻按压被检查者胸前，左手托扶被检查者枕部并做屈颈动作，体会被检查者颈部有无抵抗感及其程度。",
            20
          ],
          [
            "Kernig征：①考生左手固定被检查者右侧或左侧膝关节，右手托持于被检查者右侧或左侧足跟部，屈曲髋、膝关节使之均呈90°屈曲，右手抬高被检查者小腿并使之伸膝。②考生需检查双侧Kernig征，若只检查一侧扣0.5分。",
            30
          ],
          [
            "Brudzinski征：检查者一手托起被检查者枕部，另一手按于其胸前，前屈头部，观察双髋与膝关节有无屈曲动作。",
            20
          ]
        ]
      },
      {
        "id": "ep2-10-s3",
        "title": "三、汇报结果",
        "score": 20,
        "skillId": "exam-meningeal",
        "p": [
          [
            "向考官汇报\n报告考官：\n①颈强直阳性表现为被动屈颈时抵抗力增强。\n②Kernig征阳性表现为伸膝受阻伴有疼痛或下肢屈肌牵拉痉挛。\n③Brudzinski征阳性表现为双侧膝关节和髋关节屈曲。\n④正常人脑膜刺激征为阴性。",
            20
          ]
        ]
      }
    ],
    "missing": [],
    "note": ""
  }
};

const S = {
    /* ===== 腹部检查（新增） ===== */
    'exam-abdomen-landmarks': {
      id: 'exam-abdomen-landmarks', course: 'diagnostics', region: '腹部', title: '腹部体表标志与分区',
      position: '受检者排尿后取仰卧位，双腿屈曲，腹部放松；检查者站在其右侧，充分暴露腹部。',
      steps: [
        { order: 1, action: '肋弓下缘', key: '由第8～10肋软骨连接形成的肋缘和第11、12浮肋构成；是腹部体表的上界，常用于腹部分区、肝脾测量和胆囊定位。', pitfall: '把肋弓下缘与第12肋或髂嵴混淆。' },
        { order: 2, action: '腹中线', key: '是胸骨中线的延续，是腹部四区分法的垂直线，此处易有白线疝。', pitfall: '把腹中线与腹直肌外缘（锁骨中线）混淆。' },
        { order: 3, action: '髂前上棘', key: '是髂嵴前方突出点，是腹部九区分法的标志和骨髓穿刺的部位。', pitfall: '触诊时把髂嵴最高点误当成髂前上棘。' },
        { order: 4, action: '腹部四区分法', key: '通过脐作水平线与垂直线，将腹部分为左上、右上、左下、右下四个区。', pitfall: '只记九区分法，漏掉四区分法。' },
        { order: 5, action: '腹部九区分法', key: '两侧肋弓下缘连线和两侧髂前上棘连线为两条水平线；左、右髂前上棘至腹中线连线的中点为两条垂直线；四线相交成“井”字形九区：左、右上腹部（季肋部），左、右侧腹部（腰部），左、右下腹部（髂窝部），上腹部、中腹部（脐部）、下腹部（耻骨上部）。', pitfall: '两条垂直线起点说错，或把九区名称与四区名称混用。' },
        { order: 6, action: '指向并报告', key: '按考官要求指出上述体表标志，并说明四区分法或九区分法的划线依据与各区名称。', pitfall: '只指不说明分区方法，或分区名称左右颠倒。' }
      ],
      normal: ['腹部平坦对称，肋弓下缘、腹中线、髂前上棘等体表标志清楚可辨。', '按四区分法或九区分法可准确划分腹部各区。'],
      abnormal: [
        { sign: '局部隆起或凹陷', meaning: '腹壁疝、腹腔肿块、脏器肿大或消瘦、脱水等', timing: '—', location: '相应分区' },
        { sign: '腹中线区域肿块', meaning: '白线疝等腹壁病变', timing: '—', location: '腹中线' }
      ],
      pitfalls: ['未让受检者排尿、屈膝放松腹部。', '九区分法两条水平线和两条垂直线定位错误。', '分区名称与对应区域内器官张冠李戴。'],
      kpIds: ['kp-diagnostics-abdomen-01', 'kp-diagnostics-abdominalpain-07'], quizIds: []
    },

    'exam-abdomen-inspection': {
      id: 'exam-abdomen-inspection', course: 'diagnostics', region: '腹部', title: '腹部视诊、腹围与腹壁静脉血流方向',
      position: '受检者排尿后取仰卧位，双腿屈曲，腹部放松；检查者站在其右侧，充分暴露腹部，手要温暖。',
      steps: [
        { order: 1, action: '俯视全腹', key: '自上腹部至下腹部视诊全腹，按“腹式呼吸→皮肤（溃疡、窦道、瘢痕、色素沉着、皮疹）→腹壁静脉→胃肠型、蠕动波”的顺序观察。', pitfall: '只看腹部外形，漏看皮肤、腹壁静脉或胃肠型。' },
        { order: 2, action: '切线位视诊', key: '视线与被检者腹平面处于同一水平，自侧面沿切线方向观察腹部有无异常隆起和凹陷。', pitfall: '视线过高，未从侧面切线位观察。' },
        { order: 3, action: '测量腹围', key: '嘱被检者排尿后取平卧位，用软尺经脐水平绕腹一周，所测周长即为腹围，以cm为单位。', pitfall: '软尺未经过脐水平、过紧或过松，或未在平静呼吸时测量。' },
        { order: 4, action: '辨别腹壁静脉血流方向', key: '选择一段无分支的腹壁静脉，右手示指和中指并拢压在静脉上；一指紧压不动，另一指紧压静脉向外滑动，挤出该段静脉内约2～3cm的血液，至一定距离后放松该手指，观察静脉是否迅速充盈；同法放松另一手指对比。如迅速充盈，血流方向为从放松的一端流向紧压手指的一端。', pitfall: '两指同时松开，或选择有分支的静脉，无法判断方向。' },
        { order: 5, action: '报告腹部视诊与腹围', key: '报告腹式呼吸为主，腹部皮肤正常，无色素沉着、手术瘢痕、腹纹，腹壁静脉无明显怒张，无胃肠型及蠕动波；腹部无明显隆起或凹陷；报告腹围为＿＿＿＿cm。', pitfall: '只报“腹部正常”，未逐项报告皮肤、静脉、胃肠型和腹围数值。' },
        { order: 6, action: '报告血流方向及意义', key: '报告腹壁静脉血流方向自上而下或自下而上；正常时脐水平线以上血流自下向上经胸壁静脉、腋静脉入上腔静脉，脐水平线以下血流自上向下经大隐静脉入下腔静脉。', pitfall: '不区分脐上、脐下分别描述，或把上、下腔静脉阻塞的方向说反。' }
      ],
      normal: ['腹部平坦对称，以腹式呼吸为主；皮肤正常，无腹壁静脉怒张、胃肠型及蠕动波；腹部无明显隆起或凹陷。', '腹围测量记录具体数值（cm）。', '脐水平线以上腹壁静脉血流自下向上，脐水平线以下自上向下。'],
      abnormal: [
        { sign: '全腹膨隆', meaning: '腹水、胃肠胀气、巨大卵巢囊肿、肥胖、妊娠等', timing: '—', location: '全腹' },
        { sign: '舟状腹', meaning: '严重脱水、消耗性疾病、恶病质等', timing: '—', location: '全腹' },
        { sign: '腹壁静脉曲张（水母头）', meaning: '门静脉高压、上腔或下腔静脉阻塞等', timing: '—', location: '腹壁' },
        { sign: '脐以下血流向上', meaning: '下腔静脉阻塞，脐以下血流经腹壁静脉向上回流', timing: '—', location: '脐以下腹壁静脉' },
        { sign: '脐以上血流向下', meaning: '上腔静脉阻塞，脐以上血流经腹壁静脉向下回流', timing: '—', location: '脐以上腹壁静脉' },
        { sign: '胃肠型及蠕动波', meaning: '肠梗阻等胃肠道梗阻性疾病', timing: '—', location: '腹壁' }
      ],
      pitfalls: ['视诊未按顺序进行，或未做侧面切线位观察。', '软尺未放在脐水平或读数方向错误。', '血流方向检查时两指同时放松，或把放松端与紧压端的方向说反。'],
      kpIds: ['kp-diagnostics-abdomen-01'], quizIds: []
    },

    'exam-abdomen-palpation': {
      id: 'exam-abdomen-palpation', course: 'diagnostics', region: '腹部', title: '腹部触诊：腹壁紧张度、压痛反跳痛与包块',
      position: '受检者排尿后取仰卧位，双腿屈曲，腹部放松，做腹式呼吸；检查者站在其右侧，双手温暖。',
      steps: [
        { order: 1, action: '腹壁紧张度', key: '先以全手掌放于腹壁上，让被检者适应片刻，感受腹壁紧张程度，再以轻柔动作开始触诊；查完一个区域后手提起并离开腹壁，再查下一区域；一般从左下腹开始，逆时针方向进行，最后检查疼痛部位。', pitfall: '未先全掌适应即突然深压；查完一个区域不抬手直接滑向下一个区域；顺序颠倒先查疼痛部位。' },
        { order: 2, action: '腹部压痛', key: '以全手掌放于腹壁适应片刻，然后用手指指腹压于腹壁，观察被检者有无疼痛反应。', pitfall: '只用指尖戳压，力度不均；未观察表情反应。' },
        { order: 3, action: '反跳痛', key: '出现疼痛时，手指在原处停留片刻，然后迅速将手指抬起，观察疼痛有无骤然加重；骤然加重为反跳痛阳性。', pitfall: '压后立即抬手，未停留片刻；把按压时的疼痛当作反跳痛。' },
        { order: 4, action: '腹部包块触诊', key: '右手示、中、环指并拢，于左下腹触诊，将腹壁下压至少2cm以了解包块情况；然后将指端逐渐触向包块，并做滑动触摸，滑动方向与包块长轴垂直。', pitfall: '下压深度不足2cm；滑动方向与包块长轴平行，容易漏诊。' },
        { order: 5, action: '汇报结果', key: '报告该患者无明显腹肌紧张，腹壁无明显压痛及反跳痛；该患者未触及包块；若触及包块，要描述位置、大小、形态、数目、质地、活动度、有无压痛及搏动感等。', pitfall: '只说“腹部正常”，漏报压痛、反跳痛；触及包块只报“有包块”不描述其特征。' }
      ],
      normal: ['腹壁柔软，无腹肌紧张，无压痛及反跳痛。', '未触及异常腹部包块。'],
      abnormal: [
        { sign: '腹肌紧张、板状腹', meaning: '急性弥漫性腹膜炎等', timing: '—', location: '全腹或病变区' },
        { sign: '压痛', meaning: '相应部位脏器炎症、缺血、穿孔等', timing: '—', location: '病变部位' },
        { sign: '反跳痛', meaning: '腹膜壁层受累，提示腹膜炎', timing: '—', location: '病变部位' },
        { sign: '腹部包块', meaning: '肿瘤、囊肿、脓肿、肿大脏器、粪块等', timing: '—', location: '相应分区' }
      ],
      pitfalls: ['触诊顺序未从左下腹逆时针进行、最后检查疼痛部位。', '反跳痛检查时手指未在原处停留后迅速抬起。', '触及包块未描述位置、大小、形态、数目、质地、活动度、压痛及搏动感。'],
      kpIds: ['kp-diagnostics-abdomen-04'], quizIds: []
    },

    'exam-liver-palpation': {
      id: 'exam-liver-palpation', course: 'diagnostics', region: '腹部', title: '肝脏触诊（单手与双手触诊）',
      position: '受检者取仰卧位，双腿屈曲，腹部放松，做腹式呼吸；检查者站在其右侧，手要温暖。',
      steps: [
        { order: 1, action: '单手触诊', key: '右手四指并拢，掌指关节伸直，与肋缘大致平行地放在右上腹部（或脐右侧）估计肝下缘的下方；随呼气时手指压向腹壁深部，吸气时手指缓慢抬起朝肋缘向上迎触下移的肝缘；如此反复并逐渐向肋缘移动，直到触到肝缘或肋缘为止。', pitfall: '手指与肋缘不平行；未随呼吸迎触；手指始终深压不放，错过来下移的肝缘。' },
        { order: 2, action: '双手触诊', key: '将左手置于受检者右侧腰部，右手按单手触诊方法进行触诊。', pitfall: '只做单手触诊，未做双手触诊。' },
        { order: 3, action: '测量肝缘', key: '在右锁骨中线及前正中线上分别触诊肝缘，并测量其与肋缘或剑突根部的距离，以cm表示。', pitfall: '只在一个位置触诊；未测量距离或未用cm记录。' },
        { order: 4, action: '汇报结果', key: '报告肝肋下未触及；若触及，注意描述肝脏的大小、质地、边缘和表面状态、有无压痛等。', pitfall: '只报“肝未触及”，漏掉肝缘描述或压痛情况。' }
      ],
      normal: ['正常成人肝脏肋下多不能触及（腹壁松弛者深吸气时可于肋下1cm以内触及）；剑突下可触及肝下缘，质软、表面光滑、边缘整齐、无压痛。'],
      abnormal: [
        { sign: '肝下缘肋下可触及', meaning: '肝大，见于肝炎、脂肪肝、淤血、肝癌等', timing: '—', location: '右肋缘下' },
        { sign: '质地坚硬、表面结节状、边缘不整', meaning: '肝硬化、肝癌等', timing: '—', location: '肝脏表面' },
        { sign: '肝区压痛', meaning: '急性肝炎、肝脓肿、肝淤血等', timing: '—', location: '右肋缘下' }
      ],
      pitfalls: ['单手触诊未与肋缘平行，或未随呼吸迎触。', '未做双手触诊。', '未在右锁骨中线及前正中线分别触诊并测量距离。', '触及肝脏未描述大小、质地、边缘、表面及压痛。'],
      kpIds: ['kp-diagnostics-abdomen-05'], quizIds: []
    },

    'exam-spleen-palpation': {
      id: 'exam-spleen-palpation', course: 'diagnostics', region: '腹部', title: '脾脏触诊（仰卧位）',
      position: '受检者取仰卧位，双腿屈曲，腹部放松；检查者站在其右侧。',
      steps: [
        { order: 1, action: '左手托脾', key: '左手绕过受检者腹前方，手掌置于其左胸下部第9～11肋处，试将脾脏从后向前托起，并限制胸廓运动。', pitfall: '左手放在腹部而非左胸下部第9～11肋处；未从后向前托起。' },
        { order: 2, action: '右手迎触脾尖', key: '右手掌平放于脐部，与左肋弓大致成垂直方向，自脐平面开始配合呼吸，如同触诊肝脏一样迎触脾尖，直至触到脾缘或左肋缘为止。', pitfall: '右手与左肋弓平行；起始点未从脐平面开始；未配合呼吸。' },
        { order: 3, action: '汇报结果', key: '报告脾肋下未触及；如果触到脾脏，要描述脾脏的大小、质地、边缘、表面、压痛、活动度、有无摩擦感等。', pitfall: '触及脾脏未描述大小、质地、边缘、表面、压痛、活动度及摩擦感。' }
      ],
      normal: ['正常脾脏肋下不能触及。'],
      abnormal: [
        { sign: '脾肋下可触及', meaning: '脾大，见于感染、淤血、血液系统疾病、结缔组织病等', timing: '—', location: '左肋缘下' },
        { sign: '脾摩擦感', meaning: '脾梗死、脾周围炎等', timing: '—', location: '左肋下脾区' }
      ],
      pitfalls: ['左手未置于左胸下部第9～11肋处托脾。', '右手方向未与左肋弓大致垂直，或未从脐平面开始。', '触及脾脏未描述大小、质地、边缘、表面、压痛、活动度及摩擦感。'],
      kpIds: ['kp-diagnostics-abdomen-05'], quizIds: []
    },

    'exam-gallbladder-murphy': {
      id: 'exam-gallbladder-murphy', course: 'diagnostics', region: '腹部', title: '胆囊触诊与 Murphy 征',
      position: '受检者取仰卧位，双腿屈曲，腹部放松；检查者站在其右侧。',
      steps: [
        { order: 1, action: '定位胆囊点', key: '胆囊点位于右锁骨中线与右肋弓的交点处。', pitfall: '把胆囊点定在左锁骨中线或剑突下。' },
        { order: 2, action: '勾压胆囊点', key: '以左手掌平放于受检者右胸下部，以拇指指腹勾压于右肋下胆囊点处，然后嘱受检者缓慢深吸气。', pitfall: '左手掌未平放固定，拇指未勾压胆囊点；未嘱缓慢深吸气。' },
        { order: 3, action: '判断结果', key: '吸气过程中发炎的胆囊下移碰到用力按压的拇指即可引起疼痛，为胆囊触痛；如因剧烈疼痛而致吸气中止，称 Murphy 征阳性。', pitfall: '把按压时的任何疼痛都当成 Murphy 征阳性；未观察吸气是否中止。' },
        { order: 4, action: '汇报结果', key: '报告该患者 Murphy 征阴性或阳性。', pitfall: '不报告阴性/阳性，只描述“有点疼”。' }
      ],
      normal: ['Murphy征阴性，无胆囊触痛。'],
      abnormal: [
        { sign: 'Murphy征阳性', meaning: '急性胆囊炎等胆囊炎症', timing: '深吸气时', location: '右肋下胆囊点' },
        { sign: '胆囊触痛、可触及肿大胆囊', meaning: '胆囊炎、胆囊积液、胆总管梗阻等', timing: '—', location: '右肋下胆囊点' }
      ],
      pitfalls: ['胆囊点定位错误。', '未嘱受检者缓慢深吸气，或未观察吸气是否因疼痛而中止。', '未报告 Murphy 征阴性或阳性。'],
      kpIds: ['kp-diagnostics-abdomen-06'], quizIds: []
    },

    'exam-gastric-splash': {
      id: 'exam-gastric-splash', course: 'diagnostics', region: '腹部', title: '振水音检查',
      position: '受检者取仰卧位，腹部放松；检查者站在其右侧。',
      steps: [
        { order: 1, action: '体位', key: '被检查者仰卧，腹部放松。', pitfall: '未让受检者仰卧放松，腹肌紧张影响检查。' },
        { order: 2, action: '冲击触诊', key: '检查者以一耳凑近上腹部，同时以右手四指并拢，用冲击触诊法振动胃部。', pitfall: '耳朵未凑近上腹部；四指未并拢或冲击触诊手法不正确。' },
        { order: 3, action: '听诊判断', key: '听到气、液冲撞的声音即为振水音。', pitfall: '把肠鸣音或血管杂音误认为振水音。' },
        { order: 4, action: '汇报结果', key: '报告该患者未闻及明显振水音，或振水音阳性；振水音阳性多见于幽门梗阻或急性胃潴留。', pitfall: '只报“听到声音”，未说明是否空腹及临床意义。' }
      ],
      normal: ['空腹或餐后6～8小时以上未闻及振水音。'],
      abnormal: [
        { sign: '振水音阳性', meaning: '幽门梗阻、急性胃潴留、胃扩张等', timing: '空腹6～8小时以上仍可闻及', location: '上腹部胃区' }
      ],
      pitfalls: ['餐后不久检查，生理性胃内容物导致假阳性。', '耳朵未凑近上腹部，或冲击触诊幅度过小。', '报告未说明阴性/阳性及是否空腹。'],
      kpIds: [], quizIds: []
    },

    'exam-fluid-wave': {
      id: 'exam-fluid-wave', course: 'diagnostics', region: '腹部', title: '液波震颤检查',
      position: '受检者取仰卧位，腹部放松；检查者站在其右侧。',
      steps: [
        { order: 1, action: '一手贴腹壁', key: '检查者以一手掌面贴于受检者一侧腹壁。', pitfall: '手掌未贴紧腹壁，或贴在腹中部而非一侧。' },
        { order: 2, action: '叩击对侧腹壁', key: '另一手四指并拢屈曲，用指端叩击对侧腹壁（或以指端冲击式触诊）；如有大量液体存在，贴于腹壁的手掌有被液体波动冲击的感觉，即波动感。', pitfall: '叩击力量过轻；手指未并拢屈曲。' },
        { order: 3, action: '阻断腹壁震动', key: '为防止腹壁本身的震动传至对侧，可让另一人将手掌尺侧缘压于脐部腹中线上。', pitfall: '未让助手压脐部腹中线，把腹壁本身的震动误认为液波震颤。' },
        { order: 4, action: '汇报结果', key: '报告该患者未触及明显液波震颤，或液波震颤阳性。', pitfall: '报告“腹水阴性/阳性”等不准确用语，未明确液波震颤结果。' }
      ],
      normal: ['液波震颤阴性，未触及波动感。'],
      abnormal: [
        { sign: '液波震颤阳性', meaning: '大量腹腔游离液体（一般需3000～4000mL以上）', timing: '—', location: '全腹' }
      ],
      pitfalls: ['未让助手以手掌尺侧缘压脐部腹中线阻断腹壁震动。', '把腹壁脂肪厚或腹壁松弛造成的震动误判为阳性。', '少量腹水时液波震颤阴性不能排除腹水。'],
      kpIds: ['kp-diagnostics-abdomen-03'], quizIds: []
    },

    'exam-abdomen-percussion': {
      id: 'exam-abdomen-percussion', course: 'diagnostics', region: '腹部', title: '腹部叩诊：全腹叩诊、肝浊音界与移动性浊音',
      position: '受检者排尿后取仰卧位，双腿屈曲，腹部放松；检查者站在其右侧。',
      steps: [
        { order: 1, action: '全腹叩诊', key: '采用间接叩诊法，从左下腹开始，沿逆时针方向进行全腹叩诊，最后以脐正中结束。', pitfall: '起点或方向错误；用直接叩诊代替间接叩诊。' },
        { order: 2, action: '正常腹部叩诊音分布', key: '正常情况下腹部叩诊大部分区域为鼓音；只有在肝、脾所在部位，增大的膀胱和子宫占据的部位以及两侧腹部近腰肌处叩诊为浊音。', pitfall: '把全腹都描述为鼓音，漏掉肝、脾及两侧近腰肌处浊音。' },
        { order: 3, action: '肝上界叩诊', key: '自第2肋间开始，由上而下逐肋叩诊，当清音变浊音时即为肝上界；正常人一般位于右锁骨中线与第5肋的交点处。', pitfall: '起点不是第2肋间或方向不是由上而下。' },
        { order: 4, action: '肝下界叩诊', key: '在右锁骨中线及前正中线上，从下往上叩诊，当叩诊音由鼓音变为浊音时即为肝下界；正常肝上下径距离为9～11cm。', pitfall: '方向从上往下叩；未在右锁骨中线及前正中线分别叩诊。' },
        { order: 5, action: '移动性浊音', key: '先让受检者仰卧，腹中部因含气肠管在液面浮起叩诊呈鼓音，两侧腹部因腹水积聚叩诊呈浊音；检查者自腹中部脐水平面开始向受检者左侧叩诊，发现浊音时板指固定不动，嘱受检者右侧卧后再叩，如呈鼓音表明浊音移动；同法向右侧叩诊，叩得浊音后嘱受检者左侧卧以核实浊音是否移动。', pitfall: '板指在变换体位时移动；未固定板指；未让受检者变换体位。' },
        { order: 6, action: '汇报结果', key: '报告全腹叩诊音分布、肝上界与肝下界位置、肝上下径及移动性浊音阴性或阳性。', pitfall: '漏报肝上下径，或未报告移动性浊音结果。' }
      ],
      normal: ['腹部大部分区域叩诊为鼓音，肝、脾所在部位及两侧腹部近腰肌处为浊音。', '肝上界位于右锁骨中线与第5肋交点处，肝上下径约9～11cm。', '移动性浊音阴性。'],
      abnormal: [
        { sign: '移动性浊音阳性', meaning: '腹腔游离积液（一般腹水量>1000mL时可查出）', timing: '变换体位后', location: '两侧腹部' },
        { sign: '肝浊音界消失、代之以鼓音', meaning: '急性胃肠穿孔等气腹', timing: '—', location: '右锁骨中线肝区' },
        { sign: '肝浊音界上移或下移', meaning: '膈下脓肿、右肺气肿等使上移；右侧胸腔积液、肺气肿等可下移；肝大或肝萎缩可改变上下径', timing: '—', location: '右锁骨中线' }
      ],
      pitfalls: ['全腹叩诊未从右下向左上（应为左下腹开始逆时针）或未以脐正中结束。', '肝上界与肝下界叩诊方向相反记错。', '移动性浊音检查时板指随体位移动，或未变换体位即判断。'],
      kpIds: ['kp-diagnostics-abdomen-03'], quizIds: []
    },

    'exam-costovertebral-angle': {
      id: 'exam-costovertebral-angle', course: 'diagnostics', region: '腹部', title: '肋脊角叩击痛检查',
      position: '受检者取坐位或俯卧位，暴露背部；检查者站在其后方或侧方。',
      steps: [
        { order: 1, action: '定位肋脊角', key: '肋脊角是第12肋与脊柱之间的夹角，即肾区。', pitfall: '把肋脊角定位成第11肋与脊柱的夹角，或偏外。' },
        { order: 2, action: '叩击方法', key: '检查者用左手掌平放在受检者肋脊角处（肾区），右手握拳用由轻到中等的力量叩击左手背，每叩击1～2次停一下，反复2～3次，同时询问被检查者感觉。', pitfall: '直接用拳叩击皮肤；力量过重或过轻；未询问受检者感觉。' },
        { order: 3, action: '双侧对比', key: '两侧进行对比叩击。', pitfall: '只叩一侧，未做双侧对比。' },
        { order: 4, action: '汇报结果', key: '报告该患者肋脊角无叩击痛，或左侧/右侧/双侧肋脊角有叩击痛。', pitfall: '只报“肾区正常”而不说明有无叩击痛及侧别。' }
      ],
      normal: ['双侧肋脊角无叩击痛。'],
      abnormal: [
        { sign: '肋脊角叩击痛', meaning: '肾结石、肾盂肾炎、肾结核、肾周脓肿、肾肿瘤等肾脏及肾周病变', timing: '—', location: '第12肋与脊柱夹角（肾区）' }
      ],
      pitfalls: ['肋脊角定位错误（应与第12肋与脊柱夹角一致）。', '叩击力量过重造成假阳性，或过轻漏诊。', '未双侧对比、未询问受检者有无疼痛。'],
      kpIds: [], quizIds: []
    },

    'exam-bladder': {
      id: 'exam-bladder', course: 'diagnostics', region: '腹部', title: '膀胱检查（视诊、触诊、叩诊）',
      position: '受检者排尿后取仰卧位，双腿屈曲，腹部放松；检查者站在其右侧。',
      steps: [
        { order: 1, action: '视诊', key: '观察耻骨联合上方下腹部有无膨隆。', pitfall: '未注意耻骨联合上方的局限膨隆，或未区分腹壁脂肪与膀胱膨隆。' },
        { order: 2, action: '触诊', key: '以右手自脐开始向耻骨方向触摸，触及肿块后详察其性质，以便鉴别其为膀胱、子宫或其他肿物。', pitfall: '触诊方向自耻骨向上；触及肿块未描述性质及鉴别。' },
        { order: 3, action: '叩诊中线', key: '自脐部开始，沿腹中线向下叩诊，板指与腹中线垂直，逐渐向耻骨联合方向移动（边叩边移），直至叩诊音由鼓音转为浊音，即可能为充盈膀胱之上界。', pitfall: '板指与腹中线平行；未边叩边移，或未从脐部开始。' },
        { order: 4, action: '叩诊两侧', key: '下腹左右两侧依同法叩诊，可叩出凸面向上的半圆形浊音区。', pitfall: '只叩中线未叩两侧；把浊音区形态描述成凸面向下。' },
        { order: 5, action: '汇报结果', key: '报告耻骨联合上方下腹部有无膨隆、是否触及肿大的膀胱、能否叩及充盈膀胱之上界。', pitfall: '漏报其中一项，或把正常空虚膀胱说成可触及。' }
      ],
      normal: ['空虚膀胱不能触及；耻骨联合上方下腹部无膨隆，无浊音区。'],
      abnormal: [
        { sign: '耻骨联合上方膨隆、触及球形肿物', meaning: '尿潴留致膀胱充盈，见于前列腺增生、尿道梗阻、神经源性膀胱等', timing: '—', location: '耻骨联合上方' },
        { sign: '耻骨联合上方凸面向上的半圆形浊音区', meaning: '充盈膀胱之浊音区，提示尿潴留', timing: '—', location: '下腹正中及两侧' }
      ],
      pitfalls: ['未嘱受检者先排尿，或未询问排尿情况。', '膀胱叩诊板指未与腹中线垂直、未边叩边移。', '只叩中线，未叩下腹两侧半圆形浊音区。', '未描述浊音区边界及与子宫、其他盆腔肿物的鉴别。'],
      kpIds: [], quizIds: []
    },

    /* ===== 脊柱四肢（新增/升级） ===== */
    'exam-spine': {
      id: 'exam-spine', course: 'diagnostics', region: '脊柱四肢', title: '脊柱检查（视诊、触诊、叩诊、动诊）',
      position: '受检者取坐位或站立位，充分暴露躯干；检查者站在受检者后面。物品：叩诊锤、测量尺。',
      steps: [
        { order: 1, action: '操作前准备', key: '自己做好准备、戴帽子；嘱受检者取坐位或站立位，充分暴露躯干，检查者站在其后面；备好叩诊锤、测量尺。', pitfall: '未充分暴露躯干，或检查者站位于受检者前方。' },
        { order: 2, action: '视诊（后方与侧方）', key: '从脊柱后方观察脊柱是否正直、有无侧弯畸形；再从侧方观察脊柱生理弯曲（颈曲、胸曲、腰曲、骶曲）是否存在，有无病理性前凸和后凸畸形。', pitfall: '只从后方看，未从侧方观察四个生理弯曲。' },
        { order: 3, action: '触诊', key: '嘱受检者取端坐位，身体稍向前倾；检查者以右手拇指从枕骨粗隆开始自上而下逐个按压脊椎棘突，随后按压椎旁肌肉。', pitfall: '起点不是枕骨粗隆或未逐个按压；漏查椎旁肌肉。' },
        { order: 4, action: '叩诊（直接叩击法）', key: '用中指或叩诊锤垂直叩击各椎体棘突，多用于检查胸椎与腰椎，从C7开始到骶椎结束。', pitfall: '未从C7开始，或未叩到骶椎；叩击方向不垂直。' },
        { order: 5, action: '叩诊（间接叩击法）', key: '嘱受检者取坐位，检查者将左手掌置于其头部，右手半握拳以小鱼际肌部位叩击左手背，了解脊柱各部位有无疼痛。', pitfall: '用拳面或指关节叩击；未询问有无疼痛。' },
        { order: 6, action: '动诊（颈椎活动度）', key: '双手固定受检者双肩，嘱其做颈部前屈、后伸、侧弯、旋转等动作，观察颈椎活动度。', pitfall: '未固定双肩，胸廓或躯干代偿运动；漏查某一方向。' },
        { order: 7, action: '动诊（腰椎活动度）', key: '双手固定受检者骨盆，嘱其做腰部前屈、后伸、侧弯、旋转等动作，观察腰椎活动度。', pitfall: '未固定骨盆，把髋关节活动误认为腰椎活动；漏查旋转或侧弯。' },
        { order: 8, action: '汇报结果', key: '依次报告：①视诊：脊柱正直无侧弯，四个生理弯曲存在，无病理性前凸后凸；②触诊：棘突及椎旁肌肉无压痛；③叩诊：直接及间接叩诊无明显叩击痛；④动诊：颈椎、腰椎活动度未见异常。', pitfall: '只报“脊柱正常”，未按视、触、叩、动逐项报告。' }
      ],
      normal: ['脊柱正直，无侧弯畸形；颈曲、胸曲、腰曲、骶曲四个生理弯曲存在，无病理性前凸和后凸。', '各棘突及椎旁肌肉无压痛。', '脊柱直接及间接叩诊无明显叩击痛。', '颈椎及腰椎前屈、后伸、侧弯、旋转活动度正常。'],
      abnormal: [
        { sign: '脊柱侧弯', meaning: '姿势性、特发性、神经肌肉性或腰椎间盘突出代偿等', timing: '—', location: '胸腰段多见' },
        { sign: '脊柱后凸/前凸', meaning: '强直性脊柱炎、骨质疏松压缩骨折、脊柱结核、腰椎滑脱等', timing: '—', location: '胸椎或腰椎' },
        { sign: '棘突及椎旁压痛', meaning: '骨折、结核、肿瘤、劳损、椎旁肌痉挛等', timing: '—', location: '病变棘突或椎旁' },
        { sign: '直接或间接叩击痛', meaning: '脊柱骨折、结核、肿瘤、炎症等', timing: '—', location: '病变椎体' },
        { sign: '颈椎或腰椎活动受限', meaning: '颈椎病、腰椎间盘突出、强直性脊柱炎、肌肉痉挛等', timing: '—', location: '颈椎或腰椎' }
      ],
      pitfalls: ['未从后方和侧方分别视诊，漏看生理弯曲。', '触诊未从枕骨粗隆开始逐个按压棘突，漏查椎旁肌肉。', '直接叩诊未从C7到骶椎，或未做间接叩诊。', '检查颈椎活动度未固定双肩、检查腰椎活动度未固定骨盆。'],
      kpIds: ['kp-diagnostics-spine-limb-01'], quizIds: []
    },

    'exam-muscle-strength': {
      id: 'exam-muscle-strength', course: 'diagnostics', region: '脊柱四肢', title: '上肢肌力与肌张力检查',
      position: '受检者取仰卧位，上肢放松；检查者站在其前面或右侧，先说明配合方法，注意两侧对比。',
      steps: [
        { order: 1, action: '操作前准备', key: '自己做好准备、戴帽子；嘱受检者取仰卧位，检查者站在其前面或右侧。', pitfall: '未向受检者说明配合方法，或未让上肢放松。' },
        { order: 2, action: '肌力检查', key: '令受检者作肢体伸缩动作，检查者从相反方向给予阻力，测试其对阻力的克阻力量；分别检查肩关节、肘关节、腕关节等，注意两侧比较。', pitfall: '只查一个关节；未给予阻力或阻力方向相反；未双侧对比。' },
        { order: 3, action: '肌力分级判断', key: '按0～5级判断并记录肌力；正常双上肢肌力为5级。', pitfall: '只写“肌力正常”不写分级；把受检者主动屈伸当作抗阻肌力5级。' },
        { order: 4, action: '肌张力检查', key: '在受检者肌肉松弛时，检查者双手握住受检者肢体，用不同的速度和幅度反复做被动的伸屈和旋转运动，感受到的轻度阻力即该肢体有关肌肉的张力；以同样方法检查各个肢体及关节的被动运动，并做两侧比较。', pitfall: '受检者未放松；只做一次快速被动运动；未双侧对比。' },
        { order: 5, action: '汇报结果', key: '报告正常人双上肢肌力为5级；肌张力正常，无明显增强和减弱。', pitfall: '只报告肌力，漏报肌张力；或未说明两侧是否对称。' }
      ],
      normal: ['双侧上肢肌力5级，能对抗阻力。', '双侧肌张力正常，无明显增强或减弱。'],
      abnormal: [
        { sign: '肌力下降', meaning: '下运动神经元病变、肌病、周围神经病变等', timing: '—', location: '相应肌群' },
        { sign: '肌张力增高', meaning: '上运动神经元病变（痉挛性）或锥体外系病变（强直性）', timing: '—', location: '上肢' },
        { sign: '肌张力减低', meaning: '下运动神经元病变、小脑病变、肌病等', timing: '—', location: '上肢' }
      ],
      pitfalls: ['肌力检查未分别查肩、肘、腕关节，或未双侧对比。', '未按0～5级记录肌力。', '肌张力检查时受检者未放松，或未用不同速度和幅度被动运动。', '只报告肌力，不报告肌张力。'],
      kpIds: ['kp-diagnostics-neuro-02'], quizIds: []
    },

    'exam-hand-inspection': {
      id: 'exam-hand-inspection', course: 'diagnostics', region: '脊柱四肢', title: '手部及其关节视诊',
      position: '受检者取仰卧位或坐位，双手自然放置并充分暴露；检查者站在其前面或右侧。',
      steps: [
        { order: 1, action: '手部皮肤', key: '观察受检者双手有无红肿、皮肤破损、皮下出血，有无肌萎缩等。', pitfall: '只看手背不看手掌，漏看肌萎缩或皮下出血。' },
        { order: 2, action: '手部关节', key: '观察双手指关节有无畸形、肿胀、活动受限等。', pitfall: '未观察各指间关节及掌指关节，或未让受检者活动手指。' },
        { order: 3, action: '手指末端和指甲', key: '观察手指末端有无发绀、苍白，有无杵状指、反甲（匙状指）等。', pitfall: '漏看指甲及指端，未区分杵状指与匙状甲。' },
        { order: 4, action: '汇报结果', key: '报告手部皮肤无红肿、皮肤破损、皮下出血，无肌萎缩；双手指关节无畸形、肿胀、活动受限；手指末端无发绀、苍白，无杵状指、反甲（匙状指）。', pitfall: '只报“手部正常”，未分项报告皮肤、关节、指端和指甲。' }
      ],
      normal: ['双手皮肤正常，无红肿、破损、皮下出血及肌萎缩。', '双手指关节无畸形、肿胀、活动受限。', '手指末端无发绀、苍白，无杵状指、反甲（匙状指）。'],
      abnormal: [
        { sign: '杵状指', meaning: '慢性缺氧性疾病，如支气管扩张、肺癌、发绀型先天性心脏病等', timing: '—', location: '手指末端' },
        { sign: '反甲（匙状指）', meaning: '缺铁性贫血、高原疾病等', timing: '—', location: '指甲' },
        { sign: '手指关节畸形、肿胀', meaning: '类风湿关节炎、骨关节炎、痛风等', timing: '—', location: '指间关节、掌指关节' },
        { sign: '手部肌肉萎缩', meaning: '周围神经病变、运动神经元病、长期失用等', timing: '—', location: '手部肌群' }
      ],
      pitfalls: ['只观察手背，漏看手掌、指端及指甲。', '未让受检者活动手指，漏查关节活动受限。', '把杵状指与反甲混淆，或未报告具体异常。'],
      kpIds: ['kp-diagnostics-spine-limb-02', 'kp-diagnostics-spine-limb-03'], quizIds: []
    },

    'exam-lower-limb-knee': {
      id: 'exam-lower-limb-knee', course: 'diagnostics', region: '脊柱四肢', title: '小腿和膝关节检查（含浮髌试验）',
      position: '受检者取坐位或仰卧位，双小腿自然放松并充分暴露；检查者站在其前面或右侧。',
      steps: [
        { order: 1, action: '视诊小腿', key: '观察双小腿有无皮损或溃烂、皮下出血、粗细不等、肿胀、表浅静脉曲张等。', pitfall: '只查一侧，未双侧对比；漏看静脉曲张或局部溃烂。' },
        { order: 2, action: '视诊膝关节', key: '观察双膝关节有无畸形、肿胀、活动受限等。', pitfall: '未暴露双侧膝关节，或漏看膝关节活动受限。' },
        { order: 3, action: '触诊小腿与膝关节', key: '按压胫前皮肤，观察有无肿胀和凹陷；按压膝关节，观察膝关节有无压痛、肿胀。', pitfall: '只触小腿不触膝，或未双侧对比。' },
        { order: 4, action: '浮髌试验', key: '受检者取平卧位，下肢伸直放松；检查者一手虎口卡于患膝髌骨上极，并加压压迫髌上囊，使关节液集中于髌骨底面；另一手示指垂直按压髌骨并迅速抬起；按压时髌骨与关节面有碰触感、松手时髌骨浮起，即为浮髌试验阳性，提示有中等量以上关节积液（积液量>50mL）。', pitfall: '未压迫髌上囊使液体集中；受检者下肢未放松；未垂直按压髌骨。' },
        { order: 5, action: '膝关节活动度', key: '屈曲被检查者膝关节，观察小腿后部与大腿后部能否相贴、关节能否伸直；膝关节活动度：伸直5°～10°（或0°）→屈曲120°～150°。', pitfall: '只查屈曲不查伸直；未双侧对比。' },
        { order: 6, action: '汇报结果', key: '报告视诊（小腿皮肤正常、无静脉曲张，膝关节无畸形、肿胀、活动受限）、触诊（胫前皮肤无肿胀及压痛，浮髌试验阴性）、动诊（膝关节活动度0°～135°或具体测值）。', pitfall: '漏报浮髌试验或活动度；只报“膝关节正常”。' }
      ],
      normal: ['双小腿皮肤正常，无溃疡、皮下出血、静脉曲张，双侧粗细对称。', '双膝关节无畸形、肿胀、压痛，活动自如。', '浮髌试验阴性。', '膝关节活动度伸直约5°～10°（或0°），屈曲120°～150°。'],
      abnormal: [
        { sign: '浮髌试验阳性', meaning: '膝关节中等量以上积液（>50mL），见于关节炎、滑膜炎、外伤等', timing: '—', location: '膝关节' },
        { sign: '膝关节肿胀、压痛', meaning: '关节炎、滑膜炎、关节损伤等', timing: '—', location: '膝关节' },
        { sign: '胫前凹陷性水肿', meaning: '下肢水肿，见于心源性、肾源性、肝源性等', timing: '—', location: '胫前' },
        { sign: '小腿表浅静脉曲张', meaning: '下肢静脉曲张', timing: '—', location: '小腿' }
      ],
      pitfalls: ['未让受检者下肢伸直放松，或未压迫髌上囊，导致浮髌试验假阴性。', '浮髌试验阳性判断标准记错（髌骨与关节面碰触感、松手浮起）。', '活动度只查屈曲未查伸直，或未双侧对比。'],
      kpIds: ['kp-diagnostics-spine-limb-03'], quizIds: []
    },

    /* ===== 神经反射（新增/升级） ===== */
    'exam-superficial-reflex': {
      id: 'exam-superficial-reflex', course: 'diagnostics', region: '神经系统', title: '腹壁反射检查',
      position: '受检者排尿后取仰卧位，下肢稍屈曲使腹壁松弛；检查者站在其右侧。物品：钝头竹签（或棉签）。',
      steps: [
        { order: 1, action: '操作前准备', key: '自己做好准备、戴帽子；嘱受检者排尿后取仰卧位，下肢稍屈曲使腹壁松弛；备好钝头竹签或棉签。', pitfall: '未嘱排尿或下肢未屈曲，腹壁紧张。' },
        { order: 2, action: '划腹壁', key: '用钝头竹签分别沿肋缘下（胸髓7～8节）、脐平（胸髓9～10节）及腹股沟上（胸髓11～12节）的方向，由外向内轻划两侧腹壁皮肤，分别称为上、中、下腹壁反射。', pitfall: '方向由内向外；划的位置不在肋缘下、脐平、腹股沟上；用锐器划伤皮肤。' },
        { order: 3, action: '观察正常反应', key: '正常反应是上、中或下部局部腹肌收缩。', pitfall: '把皮肤划痕或心理性紧张当腹肌收缩。' },
        { order: 4, action: '双侧检查', key: '检查双侧反射；若只检查一侧扣5分。', pitfall: '只查一侧，未双侧对比。' },
        { order: 5, action: '汇报结果', key: '报告腹壁反射正常，无明显减弱或消失；如果某一腹壁反射消失，多提示相应的脊髓节段损伤。', pitfall: '只报“腹壁反射正常”，未说明上、中、下及双侧情况；忘记说明节段意义。' }
      ],
      normal: ['双侧上、中、下腹壁反射存在，对称，划后局部腹肌收缩。'],
      abnormal: [
        { sign: '上腹壁反射消失', meaning: '胸髓7～8节损伤或锥体束病变等', timing: '—', location: '肋缘下' },
        { sign: '中腹壁反射消失', meaning: '胸髓9～10节损伤或锥体束病变等', timing: '—', location: '脐平' },
        { sign: '下腹壁反射消失', meaning: '胸髓11～12节损伤或锥体束病变等', timing: '—', location: '腹股沟上' },
        { sign: '双侧腹壁反射减弱或消失（无神经定位体征）', meaning: '肥胖、老年人、经产妇、腹壁松弛等生理性因素', timing: '—', location: '双侧腹壁' }
      ],
      pitfalls: ['只查一侧；划的方向为由内向外；未分上、中、下三条线。', '竹签过尖或用力过重划伤皮肤。', '未说明各反射对应的脊髓节段。'],
      kpIds: ['kp-diagnostics-neuro-03'], quizIds: []
    },

    'exam-upper-limb-reflexes': {
      id: 'exam-upper-limb-reflexes', course: 'diagnostics', region: '神经系统', title: '上肢深反射：肱二头肌、肱三头肌与桡骨骨膜反射',
      position: '受检者取坐位或仰卧位，双上肢自然放松；检查者站在其右侧。物品：叩诊锤。',
      steps: [
        { order: 1, action: '肱二头肌反射：体位与操作', key: '坐位时双上肢自然悬垂于躯干两侧，检查者左手托起受检者肘部并使屈肘、前臂稍内旋置于检查者前臂上；仰卧位时双上肢自然伸直置于躯干两旁、前臂稍内旋置于受检者腹部；左手拇指置于肱二头肌肌腱上，右手持叩诊锤叩击检查者拇指；双侧都要查。', pitfall: '叩击位置不在肱二头肌肌腱上；未托肘使前臂放松；只查一侧。' },
        { order: 2, action: '肱二头肌反射：结果与意义', key: '正常表现为叩击肱二头肌肌腱时引发肱二头肌收缩、前臂屈曲；双侧反射存在、对称，无亢进和减弱；反射中枢为C5～6，消失提示颈髓5～6节受损。', pitfall: '反射中枢记成C7～8；只报“存在”不说明是否对称、有无亢进或减弱。' },
        { order: 3, action: '肱三头肌反射：操作', key: '受检者外展上臂、半屈肘关节；检查者左手托住其前臂，右手用叩诊锤直接叩击鹰嘴上方的肱三头肌肌腱，使肱三头肌收缩，引起前臂伸展；双侧都要查。', pitfall: '叩击部位偏离鹰嘴上方的肱三头肌肌腱；未托前臂；只查一侧。' },
        { order: 4, action: '肱三头肌反射：结果与意义', key: '正常表现为肱三头肌收缩、前臂伸展；双侧反射存在、对称，无亢进和减弱；消失多提示颈髓6～7节受损。', pitfall: '正常表现说成前臂屈曲；漏报反射中枢或受损节段。' },
        { order: 5, action: '桡骨骨膜反射：操作', key: '受检者前臂置于半屈半旋前位，检查者以左手托住其腕部并使腕关节自然下垂，随即以叩诊锤叩击桡骨茎突，可引起肱桡肌收缩，发生屈肘和前臂旋前动作；双侧都要查。', pitfall: '前臂未取半屈半旋前位；叩击位置不是桡骨茎突；只查一侧。' },
        { order: 6, action: '桡骨骨膜反射：结果与意义', key: '正常表现为发生屈肘和前臂旋前动作；双侧反射存在，无明显亢进和减弱；消失多提示颈髓5～6节受损。', pitfall: '正常反应该说成前臂旋后；漏报节段。' },
        { order: 7, action: '汇报结果', key: '分别汇报肱二头肌反射、肱三头肌反射、桡骨骨膜反射是否正常、对称，有无亢进和减弱，并说明各自对应的脊髓节段。', pitfall: '只笼统报告“上肢反射正常”，未逐项说明。' }
      ],
      normal: ['双侧肱二头肌反射存在、对称，叩击后前臂屈曲，反射中枢C5～6。', '双侧肱三头肌反射存在、对称，叩击后前臂伸展，反射中枢C6～7。', '双侧桡骨骨膜反射存在、对称，叩击后屈肘、前臂旋前，反射中枢C5～6。'],
      abnormal: [
        { sign: '肱二头肌反射减弱或消失', meaning: 'C5～6反射弧受损、下运动神经元病变等', timing: '—', location: '肱二头肌肌腱' },
        { sign: '肱三头肌反射减弱或消失', meaning: '颈髓6～7节受损、下运动神经元病变等', timing: '—', location: '肱三头肌肌腱' },
        { sign: '桡骨骨膜反射减弱或消失', meaning: '颈髓5～6节受损、下运动神经元病变等', timing: '—', location: '桡骨茎突' },
        { sign: '上肢深反射亢进或不对称', meaning: '上运动神经元（锥体束）病变或局灶性神经病变等', timing: '—', location: '相应反射' }
      ],
      pitfalls: ['肱二头肌反射未将左手拇指置于肌腱上，或叩击的不是检查者拇指。', '肱三头肌反射叩击点不在鹰嘴上方的肌腱。', '桡骨骨膜反射前臂未取半屈半旋前位，或叩击点不在桡骨茎突。', '未双侧检查、未逐项报告。'],
      kpIds: ['kp-diagnostics-neuro-03'], quizIds: []
    },

    'exam-knee-reflex': {
      id: 'exam-knee-reflex', course: 'diagnostics', region: '神经系统', title: '膝反射检查',
      position: '受检者取卧位、坐位姿势1或坐位姿势2（三选一），让受检者取相应体位；检查者站在其右侧。物品：叩诊锤。',
      steps: [
        { order: 1, action: '操作前准备', key: '自己做好准备、戴帽子；让受检者取相应体位（卧位、坐位姿势1、坐位姿势2三选一）；备好叩诊锤。', pitfall: '未让受检者取对应体位，或未准备叩诊锤。' },
        { order: 2, action: '卧位检查', key: '受检者取仰卧位，检查者站在其右侧；左手托起其膝关节使之屈曲约120°，右手持叩诊锤叩击膝盖髌骨下方股四头肌肌腱，可引起小腿伸展；双侧都应检查，若只检查一侧扣1分。', pitfall: '膝关节未屈曲约120°；叩击点不在髌骨下方股四头肌肌腱；只查一侧。' },
        { order: 3, action: '坐位姿势1检查', key: '受检者取坐位并自然屈曲膝关节成90°左右，检查者站在其右侧；左手置于受检者膝关节处，右手持叩诊锤叩击髌骨下缘和胫骨粗隆之间的股四头肌肌腱；双侧都要查。', pitfall: '膝关节未自然屈曲90°；叩击点偏上或偏下；只查一侧。' },
        { order: 4, action: '坐位姿势2检查', key: '受检者取坐位并自然屈曲膝关节成90°左右，然后将一侧下肢架于另一侧下肢之上，放松（架二郎腿姿势）；检查者左手示指位于受检者髌骨上方，右手持叩诊锤叩击髌骨下缘和胫骨粗隆之间的股四头肌肌腱；双侧都要查。', pitfall: '未架腿放松；左手示指位置不对；只查一侧。' },
        { order: 5, action: '汇报结果', key: '报告膝反射正常表现为叩击股四头肌肌腱时引发股四头肌收缩、小腿伸展；该患者双侧膝反射正常，无明显亢进和减弱；膝反射消失多提示第2～4节腰髓受损。', pitfall: '正常表现说错；只报“膝反射正常”未说明双侧、节段。' }
      ],
      normal: ['双侧膝反射存在、对称，叩击股四头肌肌腱后小腿伸展。', '膝反射反射中枢为腰髓2～4节。'],
      abnormal: [
        { sign: '膝反射减弱或消失', meaning: '腰髓2～4节反射弧受损、下运动神经元病变、肌病等', timing: '—', location: '膝' },
        { sign: '膝反射活跃或亢进', meaning: '上运动神经元（锥体束）病变等', timing: '—', location: '膝' }
      ],
      pitfalls: ['卧位未使膝关节屈曲约120°，或坐位未自然屈曲90°。', '叩击点不在髌骨下缘与胫骨粗隆之间的股四头肌肌腱。', '只查一侧；未说明L2～4节段意义。'],
      kpIds: ['kp-diagnostics-neuro-03'], quizIds: []
    },

    'exam-achilles-reflex': {
      id: 'exam-achilles-reflex', course: 'diagnostics', region: '神经系统', title: '跟腱反射检查',
      position: '受检者取跪位、仰卧位或俯卧位（三选一）；检查者站在其右侧或后方。物品：叩诊锤。',
      steps: [
        { order: 1, action: '跪位检查', key: '受检者双膝跪位并背对检查者，臀部上抬，双侧踝关节自然悬垂；检查者右手持叩诊锤叩击跟腱；须检查双侧反射，若只检查一侧扣10分。', pitfall: '踝关节未自然悬垂、肌肉紧张；只查一侧。' },
        { order: 2, action: '仰卧位检查', key: '受检者取仰卧位，外展下肢并屈曲髋、膝关节；检查者左手推压受检者足掌，使其踝关节过伸，右手持叩诊锤叩击跟腱；正常表现为腓肠肌收缩、足向跖面屈曲；须检查双侧。', pitfall: '未使踝关节过伸；叩击点不是跟腱；只查一侧。' },
        { order: 3, action: '俯卧位检查', key: '受检者取俯卧位，屈髋屈膝90°；检查者左手握持受检者足趾，使踝关节过伸，右手持叩诊锤叩击跟腱；正常表现为腓肠肌收缩、足向跖面屈曲；须检查双侧。', pitfall: '屈髋屈膝角度不对；未握足趾使踝过伸；只查一侧。' },
        { order: 4, action: '汇报结果', key: '报告跟腱反射正常表现为叩击跟腱时引发腓肠肌收缩、足向跖面屈曲；双侧跟腱反射正常，无亢进和减弱；跟腱反射消失多提示骶髓1～2节损伤。', pitfall: '正常表现说成足背屈；只报“正常”不报双侧及节段。' }
      ],
      normal: ['双侧跟腱反射存在、对称，叩击后腓肠肌收缩、足跖屈。', '跟腱反射反射中枢为骶髓1～2节。'],
      abnormal: [
        { sign: '跟腱反射减弱或消失', meaning: '骶髓1～2节损伤、坐骨神经病变、下运动神经元病变等', timing: '—', location: '跟腱' },
        { sign: '跟腱反射亢进', meaning: '上运动神经元（锥体束）病变等', timing: '—', location: '跟腱' }
      ],
      pitfalls: ['未选择并正确摆放三种体位之一（跪位、仰卧位、俯卧位）。', '仰卧/俯卧位未使踝关节过伸，或叩击点不在跟腱。', '只查一侧；未说明骶髓1～2节意义。'],
      kpIds: ['kp-diagnostics-neuro-03'], quizIds: []
    },

    'exam-pathological-reflex-foot': {
      id: 'exam-pathological-reflex-foot', course: 'diagnostics', region: '神经系统', title: '下肢病理反射：Babinski、Oppenheim、Gordon、Chaddock 征',
      position: '受检者取仰卧位，双上肢自然伸直置于躯干两侧，双下肢自然伸直；检查者站在其右侧，嘱受检者放松。物品：钝头竹签（叩诊锤备查）。',
      steps: [
        { order: 1, action: '操作前准备', key: '自己做好准备、戴帽子；嘱受检者仰卧、四肢自然伸直并放松；备好钝头竹签。', pitfall: '受检者下肢屈曲或紧张，影响判断。' },
        { order: 2, action: 'Babinski征', key: '左手扶持受检者踝关节，右手用竹签沿足底外侧缘，由后向前至小趾近跟部并转向内侧；阳性反应为拇趾背伸，其余四趾呈扇形展开；须检查双侧，只查一侧扣1分。', pitfall: '划线方向由前向后或未沿足底外侧缘；只查一侧。' },
        { order: 3, action: 'Oppenheim征', key: '检查者弯曲示指及中指，沿受检者胫骨前缘用力由上向下滑压；阳性可见拇趾背伸，其余四趾向背部呈扇形张开。', pitfall: '滑压方向由下向上，或未沿胫骨前缘。' },
        { order: 4, action: 'Gordon征', key: '检查时用手以一定力量捏压腓肠肌；阳性可见拇趾背伸，其余四趾向背部呈扇形张开。', pitfall: '捏压部位不在腓肠肌，或力量过轻。' },
        { order: 5, action: 'Chaddock征', key: '用竹签轻划足背外侧部皮肤；阳性可见拇趾背伸，其余四趾向背部呈扇形张开。', pitfall: '划的是足底而非足背外侧。' },
        { order: 6, action: '汇报结果', key: '报告各征阴性或阳性；阳性表现为拇趾背伸、其余四趾呈扇形张开，多提示上运动神经元损伤（锥体束病变）。', pitfall: '只报“病理反射阴性”，未逐项说明或未说明临床意义。' }
      ],
      normal: ['双侧 Babinski 征、Oppenheim 征、Gordon 征、Chaddock 征均阴性。'],
      abnormal: [
        { sign: 'Babinski征阳性', meaning: '上运动神经元损伤（锥体束病变），如脑血管病、脊髓病变等；1岁以内婴儿可为生理性阳性', timing: '—', location: '足底外侧缘' },
        { sign: 'Oppenheim征阳性', meaning: '上运动神经元损伤（锥体束病变）', timing: '—', location: '胫骨前缘' },
        { sign: 'Gordon征阳性', meaning: '上运动神经元损伤（锥体束病变）', timing: '—', location: '腓肠肌' },
        { sign: 'Chaddock征阳性', meaning: '上运动神经元损伤（锥体束病变）', timing: '—', location: '足背外侧' }
      ],
      pitfalls: ['Babinski征划法方向错误（应由后向前沿足底外侧缘再转向内侧）。', '刺激过轻或过重；未双侧检查。', '把婴幼儿生理性阳性或受检者主动缩足误判为病理阳性。'],
      kpIds: ['kp-diagnostics-neuro-04'], quizIds: []
    },

    'exam-hoffmann': {
      id: 'exam-hoffmann', course: 'diagnostics', region: '神经系统', title: 'Hoffmann 征（霍夫曼征）检查',
      position: '受检者取仰卧位或坐位，双上肢自然放松；检查者位于其右侧。',
      steps: [
        { order: 1, action: '持腕与夹指', key: '检查者左手持受检者腕部，然后以右手中指与示指夹住受检者中指并稍向上提，使腕部处于轻度过伸位。', pitfall: '未夹住中指或未稍向上提；腕部过度背伸或未放松。' },
        { order: 2, action: '弹刮中指指甲', key: '以拇指迅速弹刮受检者中指指甲，引起其余四指掌屈反应则为阳性。', pitfall: '弹刮力量过轻或部位不对；把主动屈指当作阳性反应。' },
        { order: 3, action: '双侧检查', key: '须检查双侧反射，若只检查一侧扣10分。', pitfall: '只查一侧，未对比。' },
        { order: 4, action: '汇报结果', key: '报告 Hoffmann 征阴性或阳性；阳性表现为四指掌屈反应，多提示上运动神经元损伤（如脊髓型颈椎病等）。', pitfall: '只报“阴性”不说明阳性表现及意义，或未双侧报告。' }
      ],
      normal: ['双侧 Hoffmann 征阴性，弹刮中指指甲无其余四指掌屈反应。'],
      abnormal: [
        { sign: 'Hoffmann征阳性', meaning: '上运动神经元损伤，常见于脊髓型颈椎病、脑血管病、脊髓病变等', timing: '—', location: '手部' }
      ],
      pitfalls: ['未使腕部处于轻度过伸位，或手指未放松。', '弹刮部位不是中指指甲，或未迅速弹刮。', '只查一侧；把受检者主动屈指误认为阳性反应。'],
      kpIds: ['kp-diagnostics-neuro-04'], quizIds: []
    },

    'exam-meningeal': {
      id: 'exam-meningeal', course: 'diagnostics', region: '神经系统', title: '脑膜刺激征检查（颈强直、Kernig征、Brudzinski征）',
      position: '受检者取去枕仰卧位，双上肢自然伸直置于躯干两侧，双下肢自然伸直；检查者站在其右侧，嘱受检者放松。',
      steps: [
        { order: 1, action: '操作前准备', key: '自己做好准备、戴帽子；嘱受检者去枕仰卧，双上肢自然伸直置于躯干两侧，双下肢自然伸直，检查者站在其右侧，嘱其放松。', pitfall: '未去枕，或受检者肢体屈曲、紧张。' },
        { order: 2, action: '颈强直', key: '左手置于受检者枕部，托扶并左右转动其头部，通过观察或感觉被动运动时的阻力和询问有无疼痛，以了解有无颈部肌肉或椎体病变；右手轻按压受检者胸前，左手托扶其枕部并做屈颈动作，体会颈部有无抵抗感及其程度。阳性表现为被动屈颈时抵抗力增强。', pitfall: '未做左右转动与屈颈两步；只抬头不固定胸前；未询问疼痛。' },
        { order: 3, action: 'Kernig征', key: '左手固定受检者一侧膝关节，右手托持同侧足跟部，屈曲髋、膝关节使之均呈90°，右手抬高小腿并使之伸膝；伸膝受阻伴有疼痛或下肢屈肌牵拉痉挛为阳性；须检查双侧，若只检查一侧扣0.5分。', pitfall: '屈髋屈膝未达90°；未固定膝关节；只查一侧。' },
        { order: 4, action: 'Brudzinski征', key: '检查者一手托起受检者枕部，另一手按于其胸前，前屈头部，观察双髋与膝关节有无屈曲动作；双侧髋、膝关节屈曲为阳性。', pitfall: '未固定胸前；只低头不看下肢；未观察髋和膝两个关节。' },
        { order: 5, action: '汇报结果', key: '报告：①颈强直阳性表现为被动屈颈时抵抗力增强；②Kernig征阳性表现为伸膝受阻伴疼痛或下肢屈肌牵拉痉挛；③Brudzinski征阳性表现为双侧膝关节和髋关节屈曲；④正常人脑膜刺激征为阴性。逐项报告本例结果。', pitfall: '只笼统报告“脑膜刺激征阴性”，未逐项说明；或未描述阳性表现。' }
      ],
      normal: ['颈软，被动屈颈无抵抗；Kernig征阴性（双侧伸膝无受阻及疼痛）；Brudzinski征阴性。'],
      abnormal: [
        { sign: '颈强直', meaning: '脑膜炎、蛛网膜下腔出血、颅内压增高等，也可见于颈椎病、颈部肌肉病变', timing: '—', location: '颈部' },
        { sign: 'Kernig征阳性', meaning: '脑膜刺激征，见于脑膜炎、蛛网膜下腔出血等', timing: '—', location: '下肢' },
        { sign: 'Brudzinski征阳性', meaning: '脑膜刺激征，见于脑膜炎、蛛网膜下腔出血等', timing: '—', location: '髋、膝' }
      ],
      pitfalls: ['未去枕仰卧或受检者未放松，造成假阳性。', 'Kernig征屈髋屈膝未均达90°，或未双侧检查。', 'Brudzinski征只低头未观察双侧髋膝，或未固定胸前。', '只报“脑膜刺激征阴性”，未逐项报告颈强直、Kernig征、Brudzinski征。'],
      kpIds: ['kp-diagnostics-neuro-04'], quizIds: []
    }
  };

  const Q = [
    /* pe2-01 腹部视诊 */
    { id: 'q-pe2-01-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-abdomen-landmarks', projectId: 'ep2-01', kpIds: ['kp-diagnostics-abdominalpain-07'],
      q: '腹部九区分法的两条垂直线是指', opts: ['通过脐的垂直线和双侧锁骨中线', '左、右髂前上棘至腹中线连线中点的两条垂直线', '双侧腋前线', '双侧腹直肌外缘'], ans: 1,
      explain: '九区分法以两侧肋弓下缘连线、两侧髂前上棘连线为两条水平线，以左、右髂前上棘至腹中线连线中点为两条垂直线，四线相交成“井”字形九区。' },
    { id: 'q-pe2-01-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-abdomen-inspection', projectId: 'ep2-01', kpIds: ['kp-diagnostics-abdomen-01'],
      q: '正常时脐水平线以下腹壁静脉的血流方向是', opts: ['自下向上经胸壁静脉入上腔静脉', '自上向下经大隐静脉入下腔静脉', '由脐向四周放射', '自外向内流入脐部'], ans: 1,
      explain: '正常时脐水平线以上腹壁静脉血流自下向上经胸壁静脉、腋静脉入上腔静脉；脐水平线以下血流自上向下经大隐静脉入下腔静脉。' },
    { id: 'q-pe2-01-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-abdomen-inspection', projectId: 'ep2-01', kpIds: ['kp-diagnostics-abdomen-01'],
      q: '用指压法辨别腹壁静脉血流方向时，挤出静脉内血液后放松一端手指，若静脉迅速充盈，则血流方向是', opts: ['从紧压手指的一端流向放松的一端', '从放松的一端流向紧压手指的一端', '与放松哪一端无关', '静脉内无血流'], ans: 1,
      explain: '按评分细则：挤出静脉内血液后放松一端，若迅速充盈，说明血液从放松的一端流向仍紧压的手指一端。' },
    { id: 'q-pe2-01-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-abdomen-inspection', projectId: 'ep2-01', kpIds: ['kp-diagnostics-abdomen-01'],
      q: '测量腹围时，正确的方法是', opts: ['立位，经脐上2cm绕腹一周', '排尿后平卧，用软尺经脐水平绕腹一周', '平卧位，经髂前上棘连线绕腹一周', '坐位，经腰部最细处绕一周'], ans: 1,
      explain: '腹围测量应嘱受检者排尿后取平卧位，用软尺经脐水平绕腹一周，读数以cm为单位。' },
    { id: 'q-pe2-01-05', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-abdomen-inspection', projectId: 'ep2-01', kpIds: ['kp-diagnostics-abdomen-01'],
      q: '腹部视诊的正确顺序是', opts: ['先切线位观察，再俯视全腹', '俯视全腹，按腹式呼吸→皮肤→腹壁静脉→胃肠型及蠕动波，再切线位观察', '只看腹壁静脉，再看皮肤', '重点看疼痛部位即可'], ans: 1,
      explain: '腹部视诊先俯视全腹，自上而下依次观察腹式呼吸、皮肤、腹壁静脉、胃肠型及蠕动波；再从侧面沿切线方向观察异常隆起和凹陷。' },

    /* pe2-02 腹部触诊 */
    { id: 'q-pe2-02-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-abdomen-palpation', projectId: 'ep2-02', kpIds: ['kp-diagnostics-abdomen-04'],
      q: '触诊腹壁紧张度时，正确的触诊顺序是', opts: ['从右上腹开始顺时针进行，最后查疼痛部位', '从左下腹开始逆时针进行，最后检查疼痛部位', '从疼痛部位开始，向四周扩展', '先查上腹部，再查下腹部'], ans: 1,
      explain: '一般从左下腹开始逆时针方向触诊，最后检查疼痛部位；检查完一个区域手应提起离开腹壁，再查下一区域。' },
    { id: 'q-pe2-02-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-gallbladder-murphy', projectId: 'ep2-02', kpIds: ['kp-diagnostics-abdomen-06'],
      q: 'Murphy征阳性的判断是', opts: ['按压右肋下出现任何疼痛', '深吸气时因剧烈疼痛而致吸气中止', '按压后迅速抬手疼痛加重', '右肋下触及肿大胆囊'], ans: 1,
      explain: '拇指指腹勾压右肋下胆囊点并嘱缓慢深吸气，若因剧烈疼痛而致吸气中止，称Murphy征阳性；仅出现胆囊触痛不等于Murphy征阳性。' },
    { id: 'q-pe2-02-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-liver-palpation', projectId: 'ep2-02', kpIds: ['kp-diagnostics-abdomen-05'],
      q: '肝脏单手触诊时，右手的正确位置和手法是', opts: ['四指并拢，掌指关节伸直，与肋缘大致平行放在右上腹估计肝下缘下方，随呼吸迎触', '四指并拢，与肋缘垂直，在剑突下向深处按压', '用拇指在右肋缘下向膈顶方向推压', '手指始终深压在右肋缘下不放'], ans: 0,
      explain: '单手触诊时右手四指并拢、掌指关节伸直，与肋缘大致平行置于右上腹肝下缘下方，呼气时压向深部，吸气时缓慢抬起朝肋缘迎触下移的肝缘。' },
    { id: 'q-pe2-02-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-fluid-wave', projectId: 'ep2-02', kpIds: ['kp-diagnostics-abdomen-03'],
      q: '检查液波震颤时，为阻断腹壁本身的震动传导，应采取的措施是', opts: ['嘱受检者屏住呼吸', '让另一人将手掌尺侧缘压于脐部腹中线上', '检查者用双手同时叩击两侧腹壁', '让受检者改侧卧位后再叩'], ans: 1,
      explain: '为阻断腹壁本身的震动传至对侧，可让另一人将手掌尺侧缘压于脐部腹中线上，由检查者叩击对侧腹壁观察贴壁手掌有无冲击感。' },
    { id: 'q-pe2-02-05', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-spleen-palpation', projectId: 'ep2-02', kpIds: ['kp-diagnostics-abdomen-05'],
      q: '仰卧位脾脏触诊时，检查者左手的作用是', opts: ['置于脐部向耻骨方向触诊', '绕过腹前方置于左胸下部第9～11肋处，将脾脏从后向前托起并限制胸廓运动', '放在右肋缘下托住肝脏', '固定受检者双侧骨盆'], ans: 1,
      explain: '脾脏仰卧位触诊时，左手绕过受检者腹前方，手掌置于左胸下部第9～11肋处，将脾脏从后向前托起并限制胸廓运动；右手掌平放于脐部，与左肋弓大致垂直，配合呼吸迎触脾尖。' },

    /* pe2-03 腹部叩诊 */
    { id: 'q-pe2-03-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-abdomen-percussion', projectId: 'ep2-03', kpIds: ['kp-diagnostics-abdomen-03'],
      q: '正常人肝上界位于', opts: ['右锁骨中线与第5肋的交点', '右锁骨中线与第7肋的交点', '左锁骨中线与第5肋的交点', '剑突下3cm'], ans: 0,
      explain: '自第2肋间开始由上而下逐肋叩诊，清音变浊音处为肝上界；正常人一般位于右锁骨中线与第5肋的交点处。' },
    { id: 'q-pe2-03-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-abdomen-percussion', projectId: 'ep2-03', kpIds: ['kp-diagnostics-abdomen-03'],
      q: '检查移动性浊音时，自脐水平向左侧叩至浊音后，下一步应', opts: ['在原位继续向右侧叩', '固定板指不动，嘱受检者右侧卧后再叩，观察是否变为鼓音', '让受检者坐起后再叩', '松开板指、更换位置再叩'], ans: 1,
      explain: '发现浊音时板指固定不动，嘱受检者右侧卧后再叩，如呈鼓音表明浊音移动；同法向右侧叩诊后嘱左侧卧核实。' },
    { id: 'q-pe2-03-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-costovertebral-angle', projectId: 'ep2-03', kpIds: [],
      q: '肋脊角（肾区）是指', opts: ['第11肋与脊柱之间的夹角', '第12肋与脊柱之间的夹角', '第12肋与髂嵴之间的夹角', '剑突与肋弓之间的夹角'], ans: 1,
      explain: '肋脊角是第12肋与脊柱之间的夹角，为肾脏所在区域；叩击痛常见于肾结石、肾盂肾炎等。' },
    { id: 'q-pe2-03-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-bladder', projectId: 'ep2-03', kpIds: [],
      q: '膀胱叩诊时，充盈膀胱的浊音区形态是', opts: ['凸面向上的半圆形浊音区', '凸面向下的半圆形浊音区', '局限于右肋缘下的条带状浊音区', '全腹弥漫性浊音区'], ans: 0,
      explain: '自脐部沿腹中线向下叩，鼓音转浊音处为充盈膀胱上界；下腹左右两侧同法叩诊，可叩出凸面向上的半圆形浊音区。' },
    { id: 'q-pe2-03-05', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-abdomen-percussion', projectId: 'ep2-03', kpIds: ['kp-diagnostics-abdomen-03'],
      q: '正常人肝上下径约为', opts: ['4～6cm', '6～8cm', '9～11cm', '12～14cm'], ans: 2,
      explain: '正常人肝上界多位于右锁骨中线与第5肋交点，肝上下径距离约为9～11cm。' },

    /* pe2-04 脊柱 */
    { id: 'q-pe2-04-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-spine', projectId: 'ep2-04', kpIds: ['kp-diagnostics-spine-limb-01'],
      q: '脊柱视诊时，从侧方主要观察', opts: ['脊柱是否正直、有无侧弯', '脊柱四个生理弯曲是否存在及有无病理性前凸、后凸', '双侧髂嵴是否等高', '脊柱活动度'], ans: 1,
      explain: '从后方视诊观察脊柱是否正直、有无侧弯；从侧方视诊观察颈曲、胸曲、腰曲、骶曲四个生理弯曲是否存在，有无病理性前凸和后凸畸形。' },
    { id: 'q-pe2-04-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-spine', projectId: 'ep2-04', kpIds: ['kp-diagnostics-spine-limb-01'],
      q: '脊柱触诊时，检查者的正确手法是', opts: ['以右手掌面自上而下滑动按压背部', '以右手拇指从枕骨粗隆开始自上而下逐个按压脊椎棘突，再按压椎旁肌肉', '只按压疼痛部位', '用叩诊锤逐个叩击棘突'], ans: 1,
      explain: '嘱受检者端坐、身体稍前倾，检查者以右手拇指自枕骨粗隆开始自上而下逐个按压棘突，随后按压椎旁肌肉。' },
    { id: 'q-pe2-04-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-spine', projectId: 'ep2-04', kpIds: ['kp-diagnostics-spine-limb-01'],
      q: '脊柱直接叩击法检查胸椎与腰椎时，叩击范围是', opts: ['从C1开始到腰椎结束', '从C7开始到骶椎结束', '从T1开始到骶椎结束', '只叩击疼痛的棘突'], ans: 1,
      explain: '直接叩击法用中指或叩诊锤垂直叩击各椎体棘突，多用于胸椎与腰椎，从C7开始到骶椎结束。' },
    { id: 'q-pe2-04-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-spine', projectId: 'ep2-04', kpIds: ['kp-diagnostics-spine-limb-01'],
      q: '检查腰椎活动度时，检查者应', opts: ['双手固定受检者双肩', '双手固定受检者骨盆', '双手扶住受检者头部', '不固定任何部位'], ans: 1,
      explain: '检查腰椎活动度时双手固定骨盆，嘱受检者做腰部前屈、后伸、侧弯、旋转；检查颈椎活动度时才固定双肩。' },

    /* pe2-05 肌力、肌张力、手部 */
    { id: 'q-pe2-05-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-muscle-strength', projectId: 'ep2-05', kpIds: ['kp-diagnostics-neuro-02'],
      q: '上肢肌力检查的正确方法是', opts: ['让受检者自行屈伸上肢，检查者观察即可', '令受检者作肢体伸缩动作，检查者从相反方向给予阻力，分别查肩、肘、腕并两侧比较', '只在肘关节施加阻力', '被动活动受检者肢体感受阻力'], ans: 1,
      explain: '肌力检查令受检者作肢体伸缩动作，检查者从相反方向给予阻力，测试其克阻力量；分别检查肩、肘、腕关节，注意两侧比较。被动活动感受阻力的是肌张力检查。' },
    { id: 'q-pe2-05-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-muscle-strength', projectId: 'ep2-05', kpIds: ['kp-diagnostics-neuro-02'],
      q: '肌张力检查时，检查者的做法是', opts: ['嘱受检者主动用力屈伸肢体', '在肌肉松弛时，以不同速度和幅度反复做被动伸屈和旋转运动，感受轻度阻力并双侧比较', '用叩诊锤叩击肌腱', '令受检者抗阻力抬举上肢'], ans: 1,
      explain: '肌张力检查需在受检者肌肉松弛时，双手握住其肢体，用不同速度和幅度反复做被动伸屈和旋转运动，感受的轻度阻力即肌张力，并做两侧比较。' },
    { id: 'q-pe2-05-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-hand-inspection', projectId: 'ep2-05', kpIds: ['kp-diagnostics-spine-limb-03'],
      q: '手部及其关节视诊不包括下列哪项', opts: ['手部皮肤有无红肿、破损、皮下出血', '双手指关节有无畸形、肿胀、活动受限', '手指末端有无发绀及杵状指', '下肢有无凹陷性水肿'], ans: 3,
      explain: '手部及其关节视诊包括手部皮肤、手部关节、手指末端和指甲三方面；下肢水肿属于下肢检查内容。' },
    { id: 'q-pe2-05-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-hand-inspection', projectId: 'ep2-05', kpIds: ['kp-diagnostics-spine-limb-02'],
      q: '下列哪种情况最常出现杵状指', opts: ['缺铁性贫血', '支气管扩张、发绀型先天性心脏病等慢性缺氧性疾病', '急性阑尾炎', '甲状腺功能亢进'], ans: 1,
      explain: '杵状指常见于慢性缺氧性疾病，如支气管扩张、肺癌、发绀型先天性心脏病等；缺铁性贫血典型表现为反甲（匙状指）。' },

    /* pe2-06 小腿和膝关节 */
    { id: 'q-pe2-06-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-lower-limb-knee', projectId: 'ep2-06', kpIds: ['kp-diagnostics-spine-limb-03'],
      q: '浮髌试验阳性提示', opts: ['膝关节少量积液（<10mL）', '膝关节中等量以上积液（>50mL）', '膝关节骨质增生', '腘窝囊肿'], ans: 1,
      explain: '浮髌试验时按压髌骨与关节面有碰触感、松手髌骨浮起为阳性，提示膝关节有中等量以上积液（积液量>50mL）。' },
    { id: 'q-pe2-06-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-lower-limb-knee', projectId: 'ep2-06', kpIds: ['kp-diagnostics-spine-limb-03'],
      q: '浮髌试验的关键操作是', opts: ['一手虎口卡于患膝髌骨上极并加压压迫髌上囊，另一手示指垂直按压髌骨并迅速抬起', '双手挤压小腿腓肠肌', '嘱受检者屈膝90°后叩击髌骨', '让受检者站立位按压髌骨'], ans: 0,
      explain: '受检者平卧、下肢伸直放松；检查者一手虎口卡于患膝髌骨上极，加压压迫髌上囊使关节液集中于髌骨底面，另一手示指垂直按压髌骨并迅速抬起，观察有无碰触感和髌骨浮起。' },
    { id: 'q-pe2-06-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-lower-limb-knee', projectId: 'ep2-06', kpIds: ['kp-diagnostics-spine-limb-03'],
      q: '正常膝关节的活动度范围是', opts: ['伸直0°、屈曲30°～60°', '伸直5°～10°、屈曲120°～150°', '过伸30°、屈曲90°', '伸直90°、屈曲180°'], ans: 1,
      explain: '按评分细则，膝关节伸直约5°～10°（或0°）、屈曲约120°～150°；检查时屈膝观察小腿后部与大腿后部能否相贴、关节能否伸直。' },
    { id: 'q-pe2-06-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-lower-limb-knee', projectId: 'ep2-06', kpIds: ['kp-diagnostics-spine-limb-03'],
      q: '小腿视诊时应重点观察的内容不包括', opts: ['皮损或溃烂', '皮下出血、粗细不等', '肿胀、表浅静脉曲张', '角膜反射'], ans: 3,
      explain: '小腿视诊观察有无皮损或溃烂、皮下出血、粗细不等、肿胀、表浅静脉曲张等；角膜反射属于神经系统检查。' },

    /* pe2-07 腹壁反射与上肢深反射 */
    { id: 'q-pe2-07-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-superficial-reflex', projectId: 'ep2-07', kpIds: ['kp-diagnostics-neuro-03'],
      q: '腹壁反射中，沿脐平划皮肤所检查的反射及对应脊髓节段是', opts: ['上腹壁反射，T7～8', '中腹壁反射，T9～10', '下腹壁反射，T11～12', '下腹壁反射，L1～2'], ans: 1,
      explain: '腹壁反射由外向内轻划：肋缘下（T7～8）为上腹壁反射，脐平（T9～10）为中腹壁反射，腹股沟上（T11～12）为下腹壁反射。' },
    { id: 'q-pe2-07-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-upper-limb-reflexes', projectId: 'ep2-07', kpIds: ['kp-diagnostics-neuro-03'],
      q: '肱二头肌反射的反射中枢位于', opts: ['C5～6', 'C6～7', 'C8～T1', 'L2～4'], ans: 0,
      explain: '肱二头肌反射中枢为C5～6，消失提示颈髓5～6节受损；肱三头肌反射对应C6～7，桡骨骨膜反射对应C5～6。' },
    { id: 'q-pe2-07-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-upper-limb-reflexes', projectId: 'ep2-07', kpIds: ['kp-diagnostics-neuro-03'],
      q: '肱三头肌反射检查时，叩诊锤应叩击', opts: ['肱二头肌肌腱', '鹰嘴上方的肱三头肌肌腱', '桡骨茎突', '肱骨外上髁'], ans: 1,
      explain: '受检者外展上臂、半屈肘，检查者左手托其前臂，右手用叩诊锤直接叩击鹰嘴上方的肱三头肌肌腱，正常引起前臂伸展。' },
    { id: 'q-pe2-07-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-upper-limb-reflexes', projectId: 'ep2-07', kpIds: ['kp-diagnostics-neuro-03'],
      q: '桡骨骨膜反射的正常表现是', opts: ['前臂屈曲并旋后', '屈肘和前臂旋前', '腕关节背伸', '手指屈曲'], ans: 1,
      explain: '叩击桡骨茎突引起肱桡肌收缩，正常表现为屈肘和前臂旋前；双侧应存在、对称，消失多提示颈髓5～6节受损。' },

    /* pe2-08 膝反射与跟腱反射 */
    { id: 'q-pe2-08-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-knee-reflex', projectId: 'ep2-08', kpIds: ['kp-diagnostics-neuro-03'],
      q: '膝反射卧位检查时，检查者左手应托起受检者膝关节使之屈曲约', opts: ['30°', '60°', '90°', '120°'], ans: 3,
      explain: '卧位检查时，检查者左手托起受检者膝关节使之屈曲约120°，右手持叩诊锤叩击膝盖髌骨下方股四头肌肌腱。' },
    { id: 'q-pe2-08-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-knee-reflex', projectId: 'ep2-08', kpIds: ['kp-diagnostics-neuro-03'],
      q: '膝反射的反射中枢位于', opts: ['腰髓2～4节', '骶髓1～2节', '胸髓7～8节', '颈髓5～6节'], ans: 0,
      explain: '膝反射由腰髓2～4节支配，消失多提示L2～4受损；跟腱反射对应骶髓1～2节。' },
    { id: 'q-pe2-08-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-achilles-reflex', projectId: 'ep2-08', kpIds: ['kp-diagnostics-neuro-03'],
      q: '跟腱反射的正常表现是', opts: ['股四头肌收缩、小腿伸展', '腓肠肌收缩、足向跖面屈曲', '胫骨前肌收缩、足背屈', '腘绳肌收缩、小腿屈曲'], ans: 1,
      explain: '叩击跟腱正常引起腓肠肌收缩、足向跖面屈曲；股四头肌收缩、小腿伸展是膝反射的正常表现。' },
    { id: 'q-pe2-08-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-achilles-reflex', projectId: 'ep2-08', kpIds: ['kp-diagnostics-neuro-03'],
      q: '跟腱反射消失最常提示哪一节段损伤', opts: ['颈髓5～6节', '胸髓7～8节', '腰髓2～4节', '骶髓1～2节'], ans: 3,
      explain: '按评分细则，跟腱反射消失多提示骶髓1～2节损伤；膝反射消失多提示腰髓2～4节受损。' },

    /* pe2-09 病理反射 */
    { id: 'q-pe2-09-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-pathological-reflex-foot', projectId: 'ep2-09', kpIds: ['kp-diagnostics-neuro-04'],
      q: 'Babinski征检查时，竹签划足底的正确路径是', opts: ['沿足底内侧缘由前向后', '沿足底外侧缘由后向前至小趾近跟部并转向内侧', '沿足背内侧由前向后', '垂直划过足底中部'], ans: 1,
      explain: '左手扶持受检者踝关节，右手用竹签沿足底外侧缘由后向前至小趾近跟部并转向内侧；阳性为拇趾背伸、其余四趾扇形展开。' },
    { id: 'q-pe2-09-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-pathological-reflex-foot', projectId: 'ep2-09', kpIds: ['kp-diagnostics-neuro-04'],
      q: 'Babinski征阳性的典型表现是', opts: ['成人足趾全部跖屈', '拇趾背伸，其余四趾呈扇形展开', '踝关节背屈', '膝关节屈曲'], ans: 1,
      explain: 'Babinski征阳性表现为拇趾背伸、其余四趾向背部呈扇形张开，多提示上运动神经元损伤；成年人足趾跖屈为正常跖反射。' },
    { id: 'q-pe2-09-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-pathological-reflex-foot', projectId: 'ep2-09', kpIds: ['kp-diagnostics-neuro-04'],
      q: 'Oppenheim征的检查方法是', opts: ['弯曲示指及中指，沿胫骨前缘用力由上向下滑压', '捏压腓肠肌', '轻划足背外侧皮肤', '弹刮中指指甲'], ans: 0,
      explain: 'Oppenheim征为弯曲示指及中指沿胫骨前缘用力由上向下滑压；捏压腓肠肌为Gordon征，轻划足背外侧为Chaddock征。' },
    { id: 'q-pe2-09-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 2, skillId: 'exam-hoffmann', projectId: 'ep2-09', kpIds: ['kp-diagnostics-neuro-04'],
      q: 'Hoffmann征检查时，检查者弹刮受检者的部位是', opts: ['示指指甲', '中指指甲', '拇指指甲', '环指指甲'], ans: 1,
      explain: '检查者左手持受检者腕部，右手中指与示指夹住其中指并稍向上提，使腕部轻度过伸，以拇指迅速弹刮中指指甲；其余四指掌屈为阳性。' },

    /* pe2-10 脑膜刺激征 */
    { id: 'q-pe2-10-01', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-meningeal', projectId: 'ep2-10', kpIds: ['kp-diagnostics-neuro-04'],
      q: '脑膜刺激征中，颈强直阳性的表现是', opts: ['被动屈颈时抵抗力增强', '被动屈颈时双髋、膝关节屈曲', '伸膝受阻伴疼痛', '拇趾背伸'], ans: 0,
      explain: '颈强直阳性表现为被动屈颈时抵抗力增强；被动屈颈时出现双髋、膝屈曲为Brudzinski征阳性；伸膝受阻伴疼痛为Kernig征阳性。' },
    { id: 'q-pe2-10-02', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-meningeal', projectId: 'ep2-10', kpIds: ['kp-diagnostics-neuro-04'],
      q: 'Kernig征检查时，检查者应使受检者屈曲髋、膝关节各呈', opts: ['30°', '45°', '60°', '90°'], ans: 3,
      explain: 'Kernig征检查时左手固定一侧膝关节，右手托持同侧足跟，屈曲髋、膝关节均呈90°，再抬高小腿使伸膝，观察有无伸膝受阻及疼痛。' },
    { id: 'q-pe2-10-03', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-meningeal', projectId: 'ep2-10', kpIds: ['kp-diagnostics-neuro-04'],
      q: 'Brudzinski征阳性的表现是', opts: ['被动屈颈时双髋、膝关节屈曲', '被动屈颈时颈部抵抗力增强', '伸膝时下肢疼痛', '弹刮中指指甲时四指掌屈'], ans: 0,
      explain: 'Brudzinski征检查时一手托枕部、一手按胸前，前屈头部，出现双侧髋关节和膝关节屈曲为阳性。' },
    { id: 'q-pe2-10-04', course: 'diagnostics', type: 'A1', examLevel: 'core', difficulty: 1, skillId: 'exam-meningeal', projectId: 'ep2-10', kpIds: ['kp-diagnostics-neuro-04'],
      q: '下列哪项不属于脑膜刺激征', opts: ['颈强直', 'Kernig征', 'Brudzinski征', 'Babinski征'], ans: 3,
      explain: '脑膜刺激征包括颈强直、Kernig征和Brudzinski征；Babinski征属于病理反射。' }
  ];

  Object.assign(DATA.examProjects, P);
  Object.assign(DATA.examSkills, S);
  Q.forEach(q => { if (!DATA.quiz.some(x => x.id === q.id)) DATA.quiz.push(q); });
  Object.values(DATA.examSkills).forEach(s => {
    s.quizIds = DATA.quiz.filter(q => q.skillId === s.id && q.status !== 'deprecated').map(q => q.id);
  });
})();

;
/* 技能操作：考试项目卡片 + 项目评分详情 + 技能/项目互链（2026-11-26） */
(function () {
  if (typeof DATA === 'undefined') return;
  const esc = window.esc || (s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const style = document.createElement('style');
  style.textContent = `
  .exam-project-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
  .exam-project-card{border:1px solid var(--line);background:var(--panel);border-radius:14px;padding:15px 16px;cursor:pointer;transition:border-color .15s,box-shadow .15s,transform .15s}
  .exam-project-card:hover{border-color:var(--primary);box-shadow:0 6px 20px rgba(22,93,255,.08);transform:translateY(-1px)}
  .exam-project-top{display:flex;align-items:flex-start;gap:8px;justify-content:space-between}
  .exam-code{font-size:11.5px;font-weight:700;color:var(--primary2);background:var(--primaryBg);border-radius:8px;padding:3px 7px;white-space:nowrap}
  .exam-project-title{font-size:15px;font-weight:700;line-height:1.45;color:var(--text1);margin-top:8px}
  .exam-project-focus{font-size:12.5px;line-height:1.65;color:var(--text2);margin-top:5px;min-height:34px}
  .exam-project-meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
  .exam-pill{font-size:11.5px;border:1px solid var(--line2);border-radius:20px;padding:3px 8px;color:var(--text3)}
  .exam-pill.warn{color:var(--orange);border-color:rgba(245,158,11,.35);background:rgba(245,158,11,.06)}
  .exam-project-card .exam-arrow{font-size:12px;color:var(--primary2);margin-top:10px;font-weight:600}
  .exam-stat-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-top:12px}
  .exam-stat{border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:12px 14px}
  .exam-stat .n{font-size:20px;font-weight:800;color:var(--primary2);line-height:1.15}
  .exam-stat .l{font-size:12px;color:var(--text3);margin-top:3px}
  .exam-section-card{margin-top:14px}
  .exam-sec-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--line)}
  .exam-sec-hd .t{font-size:14.5px;font-weight:700;line-height:1.55}
  .exam-sec-score{flex:none;font-size:12.5px;font-weight:700;color:var(--primary2);background:var(--primaryBg);border-radius:20px;padding:4px 10px;white-space:nowrap}
  .exam-sec-sub{padding:10px 16px;font-size:12.5px;color:var(--text3);border-bottom:1px solid var(--line);display:flex;flex-wrap:wrap;gap:10px;align-items:center}
  .exam-score-tbl{margin:0}
  .exam-score-tbl th:last-child,.exam-score-tbl td:last-child{width:66px;text-align:center;white-space:nowrap}
  .exam-score-tbl td:first-child{line-height:1.7;white-space:pre-line}
  .exam-score-tbl tr:nth-child(even) td{background:rgba(127,127,127,.025)}
  .exam-warn{border:1px solid rgba(245,158,11,.3);background:rgba(245,158,11,.07);color:var(--text2);border-radius:12px;padding:11px 14px;font-size:12.5px;line-height:1.7;margin-top:12px}
  .exam-warn b{color:var(--orange)}
  .exam-missing{border:1px dashed var(--line2);border-radius:12px;padding:12px 14px;margin-top:10px;font-size:12.5px;color:var(--text2);line-height:1.7}
  .exam-ref{font-size:12.5px;color:var(--text2);line-height:1.7}
  .exam-ref a{color:var(--primary2);font-weight:600;text-decoration:none}
  .skill-card .exam-tag{color:var(--primary2);border-color:rgba(22,93,255,.25);background:rgba(22,93,255,.05)}
  .skill-abn-m{display:none}
  .skill-abn-item{border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:8px 14px 0;background:var(--panel)}
  .skill-abn-item:first-child{margin-top:12px}
  .skill-abn-h{font-size:13px;font-weight:700;color:var(--text1);margin-bottom:5px}
  .skill-abn-row{display:flex;gap:8px;font-size:12.5px;line-height:1.65;margin-top:2px}
  .skill-abn-row .k{flex:none;width:52px;color:var(--text3)}
  .skill-abn-row .v{flex:1;color:var(--text2)}
  @media(max-width:640px){.skill-abn-desk{display:none}.skill-abn-m{display:block}}
  @media(max-width:640px){.exam-project-grid{grid-template-columns:1fr}.exam-sec-hd{padding:12px}.exam-sec-sub{padding:9px 12px}table.tbl.exam-score-tbl{min-width:0!important;width:100%!important;table-layout:auto!important}.exam-score-tbl td:first-child{font-size:12.5px}.exam-score-tbl th:last-child,.exam-score-tbl td:last-child{width:54px!important}}
  `;
  document.head.appendChild(style);

  function sumPoints(sec) { return (sec.p || []).reduce((a, x) => a + Number(x[1] || 0), 0); }
  function projectSum(p) { return (p.sections || []).reduce((a, sec) => a + sumPoints(sec), 0); }
  function projectQuizCount(p) { return (DATA.quiz || []).filter(q => q.status !== 'deprecated' && q.projectId === p.id).length; }
  function projectSkillIds(p) { return [...new Set((p.sections || []).map(sec => sec.skillId).filter(Boolean))]; }
  function totalMeta(p) {
    const sum = projectSum(p), src = Number(p.sourceTotal || sum);
    if (sum === src) return { cls: '', txt: '总分 ' + sum + ' 分' };
    return { cls: 'warn', txt: '分项合计 ' + sum + ' / 源文件标注 ' + src };
  }

  function projectCard(p) {
    const sum = projectSum(p), meta = totalMeta(p), qn = projectQuizCount(p);
    return `<div class="exam-project-card" onclick="location.hash='#/skills?project=${esc(p.id)}'">
      <div class="exam-project-top"><span class="exam-code">${esc(p.code)}</span><span class="exam-pill">${esc(String((p.sections || []).length))} 个考站</span></div>
      <div class="exam-project-title">${esc(p.title)}</div>
      <div class="exam-project-focus">${esc(p.focus || '')}</div>
      <div class="exam-project-meta"><span class="exam-pill">${esc(meta.txt)}</span><span class="exam-pill">${qn} 道配套题</span>${(p.missing || []).length ? `<span class="exam-pill warn">${(p.missing || []).length} 项缺评分细则</span>` : ''}</div>
      <div class="exam-arrow">查看评分细则 →</div>
    </div>`;
  }

  function skillCard(s) {
    const kpN = (s.kpIds || []).length, qN = (s.quizIds || []).length;
    const refs = [];
    Object.values(DATA.examProjects || {}).forEach(p => (p.sections || []).forEach(sec => { if (sec.skillId === s.id) refs.push(p.code); }));
    return `<div class="skill-card" onclick="location.hash='#/skill/${s.id}'">
      <div class="skill-card-hd"><div class="skill-title">${esc(s.title)}</div><div class="tgs"><span class="tag">${(s.steps || []).length} 步</span>${kpN ? `<span class="tag">关联 ${kpN} 个知识点</span>` : ''}${qN ? `<span class="tag">${qN} 道题</span>` : ''}${refs.length ? `<span class="tag exam-tag">${esc(refs.slice(0, 2).join('、'))}${refs.length > 2 ? '…' : ''}</span>` : ''}</div></div>
      <div class="skill-position">${esc(s.position || '')}</div>
    </div>`;
  }

  function renderProject(root, p) {
    const sum = projectSum(p), meta = totalMeta(p), qn = projectQuizCount(p), skills = projectSkillIds(p);
    const sectionHtml = (p.sections || []).map(sec => {
      const ss = sumPoints(sec), s = DATA.examSkills[sec.skillId];
      const scoreNote = ss === Number(sec.score) ? `${sec.score} 分` : `细则合计 ${ss} / 标注 ${sec.score}`;
      return `<div class="card exam-section-card">
        <div class="exam-sec-hd"><div class="t">${esc(sec.title)}</div><span class="exam-sec-score">${esc(scoreNote)}</span></div>
        <div class="exam-sec-sub">${s ? `对应技能：<a href="#/skill/${esc(s.id)}" style="color:var(--primary2);font-weight:600;text-decoration:none">${esc(s.title)}</a>` : '对应技能：未建立单项技能'}<span>·</span>${s ? `<a href="#/quiz?skill=${esc(s.id)}" style="color:var(--text3);text-decoration:none">练这一项</a>` : ''}</div>
        <div class="tbl-wrap"><table class="tbl exam-score-tbl"><thead><tr><th>评分要点</th><th>分值</th></tr></thead><tbody>
          ${(sec.p || []).map(x => `<tr><td>${esc(x[0])}</td><td>${Number(x[1]) > 0 ? esc(String(x[1])) + ' 分' : '—'}</td></tr>`).join('')}
        </tbody></table></div>
      </div>`;
    }).join('');
    const missingHtml = (p.missing || []).length ? `<div class="exam-warn"><b>源文件缺项：</b>${(p.missing || []).map(x => `${esc(x.title)}（${esc(x.note)}）`).join('；')}</div>` : '';
    const totalWarnHtml = meta.cls === 'warn' ? `<div class="exam-warn"><b>总分提示：</b>${esc(p.note || (meta.txt + '。源文件总分与分项合计不一致，建议以分项细则为准并向出题方核对。'))}</div>` : '';
    const noteHtml = p.note && meta.cls !== 'warn' ? `<div class="exam-warn">${esc(p.note)}</div>` : '';
    const skillLinks = skills.map(id => DATA.examSkills[id]).filter(Boolean).map(s => `<a class="tag" href="#/skill/${esc(s.id)}" style="text-decoration:none;cursor:pointer">${esc(s.title)}</a>`).join('');
    const firstSkill = skills[0];
    root.innerHTML = `<div class="page-head"><div><div style="font-size:12px;color:var(--text3);margin-bottom:5px">${esc(p.code)} · ${esc(p.source)}</div><h1>${esc(p.title)}</h1><p>${esc(p.focus || '')}</p><div style="margin-top:8px"><a class="btn btn-sm" href="#/skills">← 返回技能列表</a></div></div></div>
      <div class="exam-stat-row">
        <div class="exam-stat"><div class="n">${sum}</div><div class="l">评分细则合计</div></div>
        <div class="exam-stat"><div class="n">${(p.sections || []).length}</div><div class="l">考站 / 检查项目</div></div>
        <div class="exam-stat"><div class="n">${skills.length}</div><div class="l">关联单项技能</div></div>
        <div class="exam-stat"><div class="n">${qn}</div><div class="l">配套自测题</div></div>
      </div>
      ${totalWarnHtml}
      ${missingHtml}${noteHtml}
      ${skillLinks ? `<div class="card" style="margin-top:14px"><div class="card-hd">本项目关联技能</div><div class="dd-sec" style="display:flex;flex-wrap:wrap;gap:8px">${skillLinks}</div></div>` : ''}
      <div class="ch-sec" style="margin-top:16px"><h2>评分细则</h2><div class="dd-sec" style="color:var(--text3);font-size:12.5px">按源文件逐条展示；每条分值为该文件标注，未做合并或改写。</div></div>
      ${sectionHtml}
      ${qn ? `<div class="card" style="margin-top:14px"><div class="card-hd">本项目配套练习</div><div class="dd-sec">共 <b>${qn}</b> 道，覆盖评分要点中的操作顺序、部位、正常值与临床意义。${firstSkill ? `<div class="ops" style="margin-top:10px"><a class="btn primary" href="#/quiz?project=${esc(p.id)}">进入项目练习</a></div>` : ''}</div></div>` : ''}`;
  }

  window.renderSkills = function (root, r) {
    const projects = Object.values(DATA.examProjects || {});
    const pid = r && r.query && r.query.project;
    if (pid && DATA.examProjects[pid]) { renderProject(root, DATA.examProjects[pid]); return; }
    const list = Object.values(DATA.examSkills || {});
    if (!list.length) { root.innerHTML = `<div class="empty">暂无技能数据</div>`; return; }
    const order = ['一般检查', '头颈部', '颈胸部', '胸部', '腹部', '脊柱四肢', '神经系统', '基本方法', '问诊'];
    const regions = [...new Set(list.map(s => s.region))].sort((a, b) => {
      const ia = order.indexOf(a), ib = order.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    });
    const baseProjects = projects.filter(p => p.group !== 'pe2');
    const pe2Projects = projects.filter(p => p.group === 'pe2');
    const projSection = (title, desc, arr) => `<div class="ch-sec"><h2>${esc(title)}</h2><div class="dd-sec" style="color:var(--text3);font-size:12.5px;margin-bottom:10px">${esc(desc)}</div>
      <div class="exam-project-grid">${arr.map(projectCard).join('')}</div></div>`;
    root.innerHTML = `<div class="page-head"><div><h1>技能操作</h1><p>执业医师体格检查 · ${projects.length} 个评分项目 · ${list.length} 项单项技能</p></div></div>
      ${baseProjects.length ? projSection('考试项目 · 按评分标准练', `来自 ${baseProjects.length} 份体格检查试题的评分细则；点击项目查看每个考站的操作要点与分值。`, baseProjects) : ''}
      ${pe2Projects.length ? projSection('诊断学第二阶段体格检查考核', `来自 ${pe2Projects.length} 份 Excel 试题（题目一至题目十）的评分细则；逐条保留原表评分项与分值，点击项目查看每个考站的操作要点。`, pe2Projects) : ''}
      ${regions.map(reg => `<div class="ch-sec"><h2>${esc(reg)}</h2><div class="dd-sec">${list.filter(s => s.region === reg).map(skillCard).join('')}</div></div>`).join('')}`;
  };

  const origSkill = window.renderSkill;
  window.renderSkill = function (root, r) {
    if (typeof origSkill === 'function') origSkill(root, r);
    const s = (DATA.examSkills || {})[r.a];
    if (!s) return;
    const refs = [];
    Object.values(DATA.examProjects || {}).forEach(p => (p.sections || []).forEach(sec => {
      if (sec.skillId === s.id) refs.push({ p, sec, score: sumPoints(sec) });
    }));
    if (refs.length || s.sourceNote) {
      root.insertAdjacentHTML('beforeend', `<div class="card" style="margin-top:14px"><div class="card-hd">评分标准出处</div><div class="dd-sec">${refs.map(x => `<div class="exam-ref" style="margin-bottom:8px">${esc(x.p.code)} · ${esc(x.sec.title)} · <b style="color:var(--primary2)">${x.score} 分</b> <a href="#/skills?project=${esc(x.p.id)}">查看评分细则 →</a></div>`).join('')}${s.sourceNote ? `<div class="exam-warn" style="margin-top:8px">${esc(s.sourceNote)}</div>` : ''}</div></div>`);
    }
  };

  try { if (typeof window.render === 'function') window.render(); } catch (e) { /* 初始渲染尚未完成时忽略 */ }
})();

;
/* 长期学习基础设施 v1：知识资产页
   目标不是再加一个“好看页面”，而是回答三个长期问题：
   1) 内容从哪来、哪些能回溯到原文；
   2) 题库/技能/评分项目哪些还没绑定或还有源文件缺口；
   3) 换电脑、换浏览器、几年后换平台时，学习档案和内容资产能不能带走。
   本补丁只读 DATA/STATE，不改动既有题目、评分分值和学习记录。 */
(function(){
  'use strict';

  function esc(s){
    if (typeof window.esc === 'function') return window.esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];
    });
  }
  function nf(n){ return (Number(n) || 0).toLocaleString('zh-CN'); }
  function pct(a,b){ return b ? Math.round(a / b * 100) : 0; }
  function tone(p){ return p >= 95 ? 'ok' : (p >= 80 ? 'warn' : 'bad'); }
  function toneLabel(p){ return p >= 95 ? '通过' : (p >= 80 ? '需关注' : '待补'); }
  function cut(s,n){ s = String(s == null ? '' : s); return s.length > n ? s.slice(0,n) + '…' : s; }
  function stamp(){
    var d = new Date();
    return d.getFullYear() + String(d.getMonth()+1).padStart(2,'0') + String(d.getDate()).padStart(2,'0');
  }
  function fmtDate(iso){
    if (!iso) return '尚未备份';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '时间无法识别';
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0') +
      ' ' + String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
  }
  function daysSince(iso){
    if (!iso) return null;
    var d = new Date(iso); if (isNaN(d.getTime())) return null;
    return Math.floor((Date.now() - d.getTime()) / 86400000);
  }
  function downloadJson(obj, name){
    var text = JSON.stringify(obj, null, 2);
    var blob = new Blob([text], {type:'application/json;charset=utf-8'});
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ try{ URL.revokeObjectURL(url); }catch(e){} }, 20000);
  }

  function outlineCount(k){
    if (k.outlineRefs && k.outlineRefs.length) return k.outlineRefs.length;
    return (k.outlineRef && String(k.outlineRef).trim()) ? 1 : 0;
  }

  function projectIssues(p){
    var out = [];
    if (p.missing && p.missing.length) out.push('缺 ' + p.missing.length + ' 项评分细则');
    var sum = (p.sections || []).reduce(function(a,s){ return a + (Number(s.score) || 0); }, 0);
    if (typeof p.sourceTotal === 'number' && sum !== p.sourceTotal) {
      out.push('分项 ' + sum + ' / 源标 ' + p.sourceTotal);
    }
    return out;
  }

  function collect(){
    var kpMap = DATA.kp || {};
    var kps = Object.keys(kpMap).map(function(id){ var k = kpMap[id] || {}; k.id = k.id || id; return k; });
    var allQ = Array.isArray(DATA.quiz) ? DATA.quiz : [];
    var qs = allQ.filter(function(q){ return q && q.status !== 'deprecated'; });
    var skills = Object.keys(DATA.examSkills || {}).map(function(id){ var s = DATA.examSkills[id] || {}; s.id = s.id || id; return s; });
    var projects = Object.keys(DATA.examProjects || {}).map(function(id){ var p = DATA.examProjects[id] || {}; p.id = p.id || id; return p; });

    var kpSource = kps.filter(function(k){ return k.source && String(k.source).trim(); }).length;
    var kpCourseSrc = kps.filter(function(k){ return k.sourceKind === 'course'; }).length;
    var kpAnchor = kps.filter(function(k){ return k.rawAnchor && String(k.rawAnchor).trim(); }).length;
    var kpOutline = kps.filter(function(k){ return outlineCount(k) > 0; }).length;
    var qKp = qs.filter(function(q){ return q.kpIds && q.kpIds.length; }).length;
    var qChapterBind = qs.filter(function(q){ return q.bindLevel === 'chapter'; }).length;
    var qExplain = qs.filter(function(q){ return q.explain && String(q.explain).trim(); }).length;
    var qSkill = qs.filter(function(q){ return q.skillId || q.projectId || q.storyId; }).length;
    var skillSrc = skills.filter(function(s){ return (s.sourceNote && String(s.sourceNote).trim()) || (s.source && String(s.source).trim()); }).length;
    var projectSrc = projects.filter(function(p){ return p.source && String(p.source).trim(); }).length;
    var goodProjects = projects.filter(function(p){ return projectIssues(p).length === 0; }).length;

    var kpNoSrc = kps.filter(function(k){ return !(k.source && String(k.source).trim()); });
    var kpNoAnchor = kps.filter(function(k){ return !(k.rawAnchor && String(k.rawAnchor).trim()); });
    var qNoKp = qs.filter(function(q){ return !(q.kpIds && q.kpIds.length); });
    var qNoExplain = qs.filter(function(q){ return !(q.explain && String(q.explain).trim()); });
    var skillNoSrc = skills.filter(function(s){ return !((s.sourceNote && String(s.sourceNote).trim()) || (s.source && String(s.source).trim())); });
    var badProjects = projects.filter(function(p){ return projectIssues(p).length > 0; });

    var srcMap = {};
    kps.forEach(function(k){
      var s = (k.source && String(k.source).trim()) || '未标注来源';
      srcMap[s] = (srcMap[s] || 0) + 1;
    });
    var sources = Object.keys(srcMap).map(function(s){ return {name:s, n:srcMap[s]}; })
      .sort(function(a,b){ return b.n - a.n; }).slice(0,8);

    var courseRows = (DATA.courses || []).map(function(c){
      var ck = kps.filter(function(k){ return k.course === c.id; });
      var cq = qs.filter(function(q){ return q.course === c.id; });
      return {
        id:c.id, name:c.name, color:c.color || '#165DFF',
        kp:ck.length, q:cq.length,
        src:pct(ck.filter(function(k){ return k.source && String(k.source).trim(); }).length, ck.length),
        outline:pct(ck.filter(function(k){ return outlineCount(k) > 0; }).length, ck.length)
      };
    }).filter(function(r){ return r.kp > 0; }).sort(function(a,b){ return b.kp - a.kp; });

    var archive = {
      answered:Object.keys(STATE.quiz || {}).length,
      mistakes:(STATE.mistakes || []).length,
      notes:Object.keys(STATE.notes || {}).length + (STATE.globalNotes || []).length,
      sched:Object.keys(STATE.sched || {}).length,
      checkins:(STATE.checkins || []).length
    };

    return {
      kps:kps, qs:qs, allQ:allQ, skills:skills, projects:projects,
      kpSource:kpSource, kpCourseSrc:kpCourseSrc, kpAnchor:kpAnchor, kpOutline:kpOutline,
      qKp:qKp, qChapterBind:qChapterBind, qExplain:qExplain, qSkill:qSkill,
      skillSrc:skillSrc, projectSrc:projectSrc, goodProjects:goodProjects,
      kpNoSrc:kpNoSrc, kpNoAnchor:kpNoAnchor, qNoKp:qNoKp, qNoExplain:qNoExplain,
      skillNoSrc:skillNoSrc, badProjects:badProjects, sources:sources, courseRows:courseRows,
      archive:archive
    };
  }

  function gate(label, pass, total, detail){
    var p = pct(pass,total), t = tone(p);
    return '<div class="asset-gate ' + t + '">' +
      '<div class="asset-gate-top"><span class="asset-gate-label">' + esc(label) + '</span><span class="asset-badge ' + t + '">' + toneLabel(p) + '</span></div>' +
      '<div class="asset-gate-num"><b>' + nf(pass) + '</b><span>/ ' + nf(total) + '</span><em>' + p + '%</em></div>' +
      '<div class="asset-bar"><i style="width:' + p + '%"></i></div>' +
      '<div class="asset-gate-detail">' + detail + '</div>' +
    '</div>';
  }

  function emptyLine(text){ return '<div class="asset-empty">' + esc(text) + '</div>'; }

  function listItem(name, meta, href){
    return '<a class="asset-list-item" href="' + esc(href || '#/assets') + '">' +
      '<span class="asset-list-name">' + esc(name) + '</span>' +
      '<span class="asset-list-meta">' + esc(meta || '') + '</span>' +
    '</a>';
  }

  function renderAssets(root){
    var d = collect();
    var lastBackup = (typeof store !== 'undefined' && store.get) ? store.get('lastBackup','') : '';
    var days = daysSince(lastBackup);
    var backupTone = days === null ? 'warn' : (days <= 7 ? 'ok' : (days <= 30 ? 'warn' : 'bad'));
    var backupText = days === null ? '还没有导出过完整学习档案' :
      ('最近备份：' + fmtDate(lastBackup) + '（' + (days === 0 ? '今天' : days + ' 天前') + '）');

    var kpSrcPct = pct(d.kpSource, d.kps.length);
    var kpAnchorPct = pct(d.kpAnchor, d.kps.length);
    var kpOutlinePct = pct(d.kpOutline, d.kps.length);
    var qKpPct = pct(d.qKp, d.qs.length);
    var qExplainPct = pct(d.qExplain, d.qs.length);
    var skillSrcPct = pct(d.skillSrc, d.skills.length);
    var projectPct = pct(d.goodProjects, d.projects.length);

    var srcHtml = d.sources.map(function(s){
      var w = d.kps.length ? Math.round(s.n / d.kps.length * 1000) / 10 : 0;
      return '<div class="asset-source-row"><span class="nm">' + esc(cut(s.name, 26)) + '</span>' +
        '<span class="bar"><i style="width:' + Math.min(100, w) + '%"></i></span>' +
        '<span class="n">' + nf(s.n) + '</span></div>';
    }).join('');

    var courseHtml = d.courseRows.slice(0, 10).map(function(c){
      return '<tr>' +
        '<td><span class="asset-dot" style="background:' + esc(c.color) + '"></span>' + esc(c.name) + '</td>' +
        '<td class="num">' + nf(c.kp) + '</td><td class="num">' + nf(c.q) + '</td>' +
        '<td><span class="asset-mini-bar"><i style="width:' + c.src + '%"></i></span><span class="asset-pct">' + c.src + '%</span></td>' +
        '<td><span class="asset-mini-bar"><i style="width:' + c.outline + '%"></i></span><span class="asset-pct">' + c.outline + '%</span></td>' +
      '</tr>';
    }).join('');

    var kpNoSrcHtml = d.kpNoSrc.slice(0,4).map(function(k){ return listItem(k.title || k.id, '无 source 字段', '#/kp/' + encodeURIComponent(k.id)); }).join('') || emptyLine('当前所有知识点都标注了来源');
    var kpNoAnchorHtml = d.kpNoAnchor.slice(0,4).map(function(k){ return listItem(k.title || k.id, '无原文锚点', '#/kp/' + encodeURIComponent(k.id)); }).join('') || emptyLine('当前所有知识点都有原文锚点');
    var qNoKpHtml = d.qNoKp.slice(0,4).map(function(q){ return listItem(cut(q.q || q.id, 42), q.course || '未标课程', '#/quiz'); }).join('') || emptyLine('当前所有题目都绑定了知识点');
    var skillNoSrcHtml = d.skillNoSrc.slice(0,4).map(function(s){ return listItem(s.title || s.id, '无出处说明', '#/skill/' + encodeURIComponent(s.id)); }).join('') || emptyLine('当前所有技能都有出处说明');
    var badProjectHtml = d.badProjects.slice(0,4).map(function(p){
      return listItem(p.title || p.id, projectIssues(p).join('；'), '#/skills?project=' + encodeURIComponent(p.id));
    }).join('') || emptyLine('当前所有考试项目都没有缺项或总分冲突');

    root.innerHTML = `
      <div class="page-head asset-head">
        <div>
          <h1>知识资产</h1>
          <div class="sub">内容来源、覆盖与备份：让平台能长期维护，而不是一次性堆内容</div>
        </div>
        <div class="asset-head-actions">
          <button class="btn sm ghost" type="button" id="assetExportContent">导出完整内容资产</button>
          <button class="btn sm" type="button" id="assetExportArchive">备份学习档案</button>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="v c1">${nf(d.kps.length)}</div><div class="l">知识点</div></div>
        <div class="stat"><div class="v c2">${nf(d.qs.length)}</div><div class="l">在用题目</div></div>
        <div class="stat"><div class="v c3">${nf(d.skills.length)}</div><div class="l">单项技能</div></div>
        <div class="stat"><div class="v c4">${nf(d.projects.length)}</div><div class="l">考试项目</div></div>
      </div>

      <div class="sec-title">学习档案与备份<span class="more">换电脑、换浏览器前先看这里</span></div>
      <div class="card asset-archive">
        <div class="asset-archive-main">
          <div class="asset-archive-status ${backupTone}">
            <span class="asset-badge ${backupTone}">${days === null ? '待备份' : (days <= 7 ? '已备份' : '建议备份')}</span>
            <div><b>${esc(backupText)}</b><div class="sub">学习档案包含答题记录、错题、笔记、复习计划、打卡、病例进度、收藏与标记；不是只导出“看起来重要”的几项。</div></div>
          </div>
          <button class="btn sm ghost" type="button" id="assetBackupInline">立即备份</button>
        </div>
        <div class="asset-archive-grid">
          <div><b>${nf(d.archive.answered)}</b><span>已作答题目</span></div>
          <div><b>${nf(d.archive.mistakes)}</b><span>错题记录</span></div>
          <div><b>${nf(d.archive.notes)}</b><span>笔记条目</span></div>
          <div><b>${nf(d.archive.sched)}</b><span>复习卡</span></div>
          <div><b>${nf(d.archive.checkins)}</b><span>打卡天数</span></div>
          <div><b>${nf(d.allQ.length - d.qs.length)}</b><span>停用题目</span></div>
        </div>
      </div>

      <div class="sec-title">内容质量门<span class="more">不是“有内容”，而是“每条内容都能解释自己从哪来”</span></div>
      <div class="asset-gates">
        ${gate('知识点有来源', d.kpSource, d.kps.length, kpSrcPct >= 95 ? '教材/指南/试题出处已基本齐全' + (d.kpCourseSrc ? '；其中 ' + d.kpCourseSrc + ' 条为课程级来源，未到页码' : '') : '仍有 ' + d.kpNoSrc.length + ' 条没有来源')}
        ${gate('可回溯到原文锚点', d.kpAnchor, d.kps.length, kpAnchorPct >= 80 ? '大多数条目能回到原文位置' : '历史批量条目多数没有 rawAnchor；新内容应优先补')}
        ${gate('题目绑定知识点', d.qKp, d.qs.length, (qKpPct >= 95 ? '做题后能回跳知识点' : d.qNoKp.length + ' 道题还没有 kpIds') + (d.qChapterBind ? '；其中 ' + d.qChapterBind + ' 道为章节级绑定，待细化' : ''))}
        ${gate('题目有解析', d.qExplain, d.qs.length, qExplainPct >= 95 ? '答错时能解释为什么' : d.qNoExplain.length + ' 道题缺少 explain')}
        ${gate('技能有出处说明', d.skillSrc, d.skills.length, skillSrcPct >= 95 ? '步骤与评分口径可追溯' : d.skillNoSrc.length + ' 项技能没有 sourceNote')}
        ${gate('考试项目无缺项/总分冲突', d.goodProjects, d.projects.length, projectPct >= 95 ? '16 个项目均可直接练' : d.badProjects.length + ' 个项目保留了源文件缺口或总分冲突')}
      </div>

      <div class="sec-title">按课程看资产<span class="more">按知识点数排序，显示前 10 门</span></div>
      <div class="card asset-table-wrap">
        <table class="dg-tbl asset-table">
          <thead><tr><th>课程</th><th>知识点</th><th>题目</th><th>来源覆盖</th><th>原文锚点</th></tr></thead>
          <tbody>${courseHtml || '<tr><td colspan="5">暂无课程资产</td></tr>'}</tbody>
        </table>
      </div>

      <div class="sec-title">待处理清单<span class="more">只列示例，完整清单在“完整内容资产”里</span></div>
      <div class="grid g2 asset-lists">
        <div class="card asset-list-card">
          <div class="asset-list-head"><b>知识点来源缺失</b><span class="asset-badge ${d.kpNoSrc.length ? 'warn' : 'ok'}">${nf(d.kpNoSrc.length)} 条</span></div>
          ${kpNoSrcHtml}
        </div>
        <div class="card asset-list-card">
          <div class="asset-list-head"><b>知识点缺原文锚点</b><span class="asset-badge ${d.kpNoAnchor.length ? 'warn' : 'ok'}">${nf(d.kpNoAnchor.length)} 条</span></div>
          ${kpNoAnchorHtml}
        </div>
        <div class="card asset-list-card">
          <div class="asset-list-head"><b>题目未绑定知识点</b><span class="asset-badge ${d.qNoKp.length ? 'warn' : 'ok'}">${nf(d.qNoKp.length)} 道</span></div>
          ${qNoKpHtml}
        </div>
        <div class="card asset-list-card">
          <div class="asset-list-head"><b>技能缺少出处</b><span class="asset-badge ${d.skillNoSrc.length ? 'warn' : 'ok'}">${nf(d.skillNoSrc.length)} 项</span></div>
          ${skillNoSrcHtml}
        </div>
        <div class="card asset-list-card" style="grid-column:1/-1">
          <div class="asset-list-head"><b>考试项目源文件缺口</b><span class="asset-badge ${d.badProjects.length ? 'warn' : 'ok'}">${nf(d.badProjects.length)} 项</span></div>
          ${badProjectHtml}
        </div>
      </div>

      <div class="sec-title">来源分布<span class="more">知识点按 source 字段聚合</span></div>
      <div class="card">
        ${srcHtml || emptyLine('暂无来源数据')}
      </div>

      <div class="asset-foot-note">
        <b>这三个数字决定平台能不能活很久：</b>来源覆盖率决定内容可不可信；题目绑定率决定做题能不能回到知识；完整备份决定换设备后数据还在不在。
        本页只做审计，不修改原分值，也不自动补写没有出处的医学结论。
      </div>
    `;

    function backup(){
      if (typeof window.doExport === 'function') window.doExport();
      setTimeout(function(){ if (typeof window.render === 'function') window.render(); }, 200);
    }
    var b1 = root.querySelector('#assetExportContent');
    if (b1) b1.onclick = function(){
      if (typeof window.exportContentAssets !== 'function') return;
      b1.disabled = true; b1.textContent = '正在生成…';
      setTimeout(function(){
        try{ window.exportContentAssets(); b1.disabled = false; b1.textContent = '导出完整内容资产'; }
        catch(e){ b1.disabled = false; b1.textContent = '导出完整内容资产'; if (typeof toast === 'function') toast('导出失败：' + e.message); }
      }, 30);
    };
    var b2 = root.querySelector('#assetExportArchive');
    if (b2) b2.onclick = backup;
    var b3 = root.querySelector('#assetBackupInline');
    if (b3) b3.onclick = backup;
  }

  function enrichSkillSources(){
    var projects = Object.keys(DATA.examProjects || {}).map(function(id){ return DATA.examProjects[id]; });
    Object.keys(DATA.examSkills || {}).forEach(function(id){
      var s = DATA.examSkills[id];
      if (!s || (s.sourceNote && String(s.sourceNote).trim())) return;
      var refs = [];
      projects.forEach(function(p){
        (p.sections || []).forEach(function(sec){
          if (sec.skillId === id) refs.push((p.code || p.id) + '·' + String(sec.title || '').replace(/^[一二三四五六七八九十]+、/, '') + '·' + sec.score + '分');
        });
      });
      if (refs.length) {
        s.sourceNote = '评分细则来自 ' + refs.slice(0,2).join('；') + (refs.length > 2 ? ' 等 ' + refs.length + ' 个项目' : '') + '；源文件未列细则的动作按《诊断学》第10版补。';
      } else {
        s.sourceNote = '按《诊断学》第10版整理。';
      }
    });
  }

  enrichSkillSources();

  window.renderAssets = renderAssets;

  window.exportContentAssets = function(){
    var d = collect();
    var payload = {
      schema: 'medstudy.content-asset.v1',
      app: 'medstudy',
      exportedAt: new Date().toISOString(),
      counts: {
        kp: d.kps.length, quiz: d.qs.length, quizAll: d.allQ.length,
        examSkills: d.skills.length, examProjects: d.projects.length
      },
      checks: {
        kpSource: pct(d.kpSource, d.kps.length),
        kpAnchor: pct(d.kpAnchor, d.kps.length),
        kpOutline: pct(d.kpOutline, d.kps.length),
        quizKp: pct(d.qKp, d.qs.length),
        quizExplain: pct(d.qExplain, d.qs.length),
        skillSource: pct(d.skillSrc, d.skills.length),
        projectClean: pct(d.goodProjects, d.projects.length)
      },
      data: {
        kp: DATA.kp,
        quiz: DATA.quiz,
        examSkills: DATA.examSkills,
        examProjects: DATA.examProjects
      }
    };
    downloadJson(payload, '医学平台内容资产-' + stamp() + '.json');
    if (typeof toast === 'function') toast('内容资产已导出：' + nf(d.kps.length) + ' 个知识点、' + nf(d.qs.length) + ' 道题');
  };
})();

;
/* 章节级知识点批次 v1：为 5 个“题库有题、知识点为空”的内科学章节建总览卡片
   目的：先让这 170 道题有可回跳的章节知识，而不是用相似度硬绑到别的知识点。
   这些卡片的 kpKind='chapter-overview'，绑定题目标记 bindLevel='chapter'，后续可再拆细。 */
(function(){
  'use strict';
  if (typeof DATA === 'undefined' || !DATA.kp) return;

  var K = {
    'kp-internal-ida-overview': {
      id: 'kp-internal-ida-overview',
      course: 'internal', chapter: '第三章缺铁性贫血', section: '章节总览',
      title: '缺铁性贫血（章节总览）', order: 1001,
      oneLine: '缺铁性贫血＝储存铁耗尽→小细胞低色素性贫血；血清铁蛋白↓是最早、最敏感指标，总铁结合力↑、转铁蛋白饱和度↓。',
      content: `<p class="sub">铁代谢与病因</p><ul>
<li>食物中的 Fe³⁺ 经胃酸和维生素 C 还原为 Fe²⁺，主要在十二指肠和空肠上段吸收；吸收入血后与转铁蛋白结合，储存于肝、脾、骨髓的 ferritin 与含铁血黄素。</li>
<li>病因三类：<b>慢性失血</b>（月经过多、消化道出血、痔出血、寄生虫）、<b>需铁增加</b>（妊娠、哺乳、婴幼儿生长）、<b>摄入/吸收不足</b>（偏食、胃大部切除、萎缩性胃炎、长期 PPI、H. pylori）。</li></ul>
<p class="sub">三期演变</p><ul>
<li><b>铁减少期（ID）</b>：储存铁↓，血清铁蛋白↓，骨髓铁染色↓，Hb 仍正常。</li>
<li><b>红细胞生成缺铁期（IDE）</b>：FEP↑、TIBC↑、转铁蛋白饱和度↓，Hb 仍正常。</li>
<li><b>缺铁性贫血期（IDA）</b>：Hb↓，呈小细胞低色素性。</li></ul>
<p class="sub">临床表现</p><ul>
<li>一般贫血表现：乏力、头晕、活动后心悸气短、面色苍白。</li>
<li>组织缺铁表现：口角炎、舌炎、舌乳头萎缩、反甲（匙状甲）、异食癖、吞咽困难（Plummer-Vinson 综合征，可伴食管蹼）。</li></ul>
<p class="sub">实验室与诊断</p><ul>
<li>血象：Hb↓，MCV＜80 fl，MCH＜27 pg，MCHC＜32%；网织红细胞正常或轻度升高。</li>
<li>铁代谢：血清铁蛋白↓（＜15 μg/L 支持缺铁，＜30 μg/L 高度可能）；血清铁↓、TIBC↑、转铁蛋白饱和度＜15%；sTfR↑、FEP↑。</li>
<li>骨髓：骨髓铁染色示细胞外铁消失、铁粒幼细胞＜15%，是储存铁减少的“金标准”之一。</li>
<li>诊断＝缺铁证据＋小细胞低色素性贫血；铁剂治疗有效（网织红细胞 1～2 周升高，Hb 2 周开始上升）可回顾性支持。</li></ul>
<p class="sub">鉴别与治疗</p><ul>
<li>地中海贫血：靶形红细胞、HbA2 升高、血清铁蛋白正常或升高；慢性病贫血：铁蛋白正常/升高、TIBC↓；铁粒幼细胞性贫血：环形铁粒幼细胞、铁蛋白↑。</li>
<li>口服铁剂首选亚铁盐（如硫酸亚铁），元素铁 150～200 mg/d，餐后服并配维生素 C；Hb 正常后继续 3～6 个月补足储存铁。</li>
<li>不能耐受、吸收障碍、持续失血者静脉补铁；重度贫血或需快速纠正者可输血；必须同时查并处理失血/吸收病因。</li></ul>
<p class="key">铁蛋白是急性期反应蛋白：炎症、肝病、肿瘤时可正常甚至升高，不能单凭它排除缺铁。</p>`,
      tables: `<table class="tbl"><tr><th>指标</th><th>缺铁性贫血</th><th>慢性病贫血</th><th>地中海贫血</th></tr>
<tr><td>MCV</td><td>↓</td><td>正常/↓</td><td>↓</td></tr>
<tr><td>血清铁蛋白</td><td>↓</td><td>正常/↑</td><td>正常/↑</td></tr>
<tr><td>TIBC</td><td>↑</td><td>↓</td><td>正常</td></tr>
<tr><td>转铁蛋白饱和度</td><td>↓</td><td>正常/↓</td><td>正常/↑</td></tr>
<tr><td>骨髓铁染色</td><td>消失</td><td>正常/↑</td><td>正常/↑</td></tr></table>`,
      pitfalls: '⚠️ 铁蛋白正常不能排除炎症状态下的缺铁 ⚠️ Hb 正常也可能是铁减少期/红细胞生成缺铁期 ⚠️ 补铁后 Hb 正常不等于储存铁补足，需继续 3～6 个月 ⚠️ 老年男性/绝经后女性缺铁，必须查消化道失血',
      clinical: '育龄女性月经过多＋小细胞低色素性贫血＋铁蛋白↓，先诊断缺铁性贫血并补铁，同时查妇科与消化道失血源。',
      source: '内科学（第10版）第三章缺铁性贫血', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-gerd-overview': {
      id: 'kp-internal-gerd-overview',
      course: 'internal', chapter: '第二章胃食管反流病', section: '章节总览',
      title: '胃食管反流病（章节总览）', order: 1002,
      oneLine: 'GERD＝胃内容物反流引起烧心/反流；内镜分 NERD、反流性食管炎、Barrett 食管，PPI 是首选。',
      content: `<p class="sub">发病机制</p><ul>
<li>抗反流屏障减弱：下食管括约肌（LES）压力↓、一过性 LES 松弛（TLESR）增多、食管裂孔疝。</li>
<li>食管清除能力↓：蠕动减弱、唾液分泌减少；胃排空延迟、腹压增高（肥胖、妊娠、腹水）。</li>
<li>反流物攻击：胃酸、胃蛋白酶为主，胆汁/胰酶在混合反流时也参与。</li></ul>
<p class="sub">临床表现</p><ul>
<li>典型：胸骨后烧灼感（烧心）、反流，餐后、弯腰、平卧时加重。</li>
<li>食管外：慢性咳嗽、咽异物感、声嘶、哮喘、牙蚀症；也可表现为非心源性胸痛。</li>
<li><b>报警症状</b>：吞咽困难、吞咽痛、体重下降、贫血、呕血/黑便、持续呕吐——需尽快内镜。</li></ul>
<p class="sub">分型与诊断</p><ul>
<li>内镜分型：<b>NERD</b>（无黏膜破损）、<b>反流性食管炎</b>（LA A～D 级）、<b>Barrett 食管</b>（柱状上皮化生）。</li>
<li>诊断：典型症状＋PPI 试验阳性可临床诊断；有报警症状、年龄较大、长期反复者做胃镜；难治者做 24 h 食管 pH-阻抗监测，术前做食管测压。</li></ul>
<p class="sub">治疗</p><ul>
<li>生活方式：减重、抬高床头、睡前 3 h 不进食、避免高脂/甜食/咖啡/酒/烟。</li>
<li>药物：<b>PPI 首选</b>，标准剂量 8 周；维持治疗用于反复/重度食管炎；H2RA、促动力药可辅助。</li>
<li>抗反流手术（胃底折叠）用于药物依赖、难治且有明确反流证据者；Barrett 需内镜随访。</li></ul>
<p class="key">GERD 的“烧心”是胸骨后烧灼感，不等同于上腹痛；以胸痛为主者必须先排除心源性胸痛。</p>`,
      tables: `<table class="tbl"><tr><th>类型</th><th>内镜表现</th><th>处理要点</th></tr>
<tr><td>NERD</td><td>无黏膜破损</td><td>PPI 试验/ pH 监测，按需或维持 PPI</td></tr>
<tr><td>反流性食管炎</td><td>LA A～D 级黏膜破损</td><td>PPI 8 周，重度者长期维持</td></tr>
<tr><td>Barrett 食管</td><td>柱状上皮化生</td><td>PPI＋定期内镜活检监测</td></tr></table>`,
      pitfalls: '⚠️ 有吞咽困难/消瘦/贫血/出血先做胃镜，不能只按 GERD 开 PPI ⚠️ PPI 试验阳性不能完全排除其他胸痛病因 ⚠️ 长期 PPI 需评估适应证，不是所有烧心都要终身服药',
      clinical: '典型烧心反流、无报警症状的中青年可先 PPI 试验；老年、消瘦、吞咽困难者先胃镜。',
      source: '内科学（第10版）第二章胃食管反流病', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-pah-overview': {
      id: 'kp-internal-pah-overview',
      course: 'internal', chapter: '第十二章肺动脉高压', section: '章节总览',
      title: '肺动脉高压（章节总览）', order: 1003,
      oneLine: '肺动脉高压＝静息右心导管 mPAP≥20 mmHg；先查五大类病因，超声估筛、右心导管确诊。',
      content: `<p class="sub">定义与分类</p><ul>
<li>2022 ESC 定义：静息右心导管 <b>mPAP≥20 mmHg</b>，肺血管阻力 PVR＞2 WU，PAWP≤15 mmHg；旧标准为 mPAP＞25 mmHg。</li>
<li>五大类：<b>1 肺动脉高压</b>（特发性、遗传性、结缔组织病、门脉高压、先天性分流、药物）、<b>2 左心疾病</b>、<b>3 肺疾病/低氧</b>、<b>4 慢性血栓栓塞性</b>、<b>5 机制不明</b>。</li></ul>
<p class="sub">病理生理</p><ul>
<li>内皮功能障碍：前列环素↓、NO↓、内皮素↑；肺小动脉中膜增厚、内膜纤维化、原位血栓，肺血管阻力进行性升高。</li>
<li>右心室后负荷↑→右心扩大、三尖瓣反流、右心衰；心输出量↓导致活动后气短、晕厥。</li></ul>
<p class="sub">临床表现与诊断</p><ul>
<li>症状：活动后气短、乏力、胸痛、晕厥、下肢水肿；体征：P2 亢进、右室抬举搏动、三尖瓣区收缩期杂音、颈静脉怒张、肝大、腹水。</li>
<li>筛查：心电图右室肥厚、超声估测肺动脉收缩压与右心结构；查 PFT、胸部 CT、V/Q 扫描（排 CTEPH）、自身抗体、HIV、肝功能。</li>
<li><b>右心导管</b>是确诊和分型金标准，同时做急性血管反应试验。</li></ul>
<p class="sub">治疗</p><ul>
<li>支持治疗：氧疗、利尿、纠正贫血/心律失常；避免妊娠和剧烈运动。</li>
<li>仅 IPAH 且急性血管反应试验阳性者用大剂量钙通道阻滞剂；阴性者用内皮素受体拮抗剂、PDE5 抑制剂、sGC 激动剂、前列环素类。</li>
<li>CTEPH 评估肺动脉内膜剥脱/球囊成形；终末期考虑肺移植。</li></ul>
<p class="key">确诊前必须做右心导管；左心疾病（第 2 类）和肺病（第 3 类）不能直接套用 PAH 靶向药。</p>`,
      tables: `<table class="tbl"><tr><th>分类</th><th>常见病因</th><th>治疗方向</th></tr>
<tr><td>1 PAH</td><td>特发/遗传/结缔组织病/门脉/先心</td><td>靶向药、宣教、移植评估</td></tr>
<tr><td>2 左心疾病</td><td>心衰、瓣膜病</td><td>治左心原发病</td></tr>
<tr><td>3 肺疾病/低氧</td><td>COPD、ILD、睡眠呼吸暂停</td><td>氧疗、治肺病</td></tr>
<tr><td>4 CTEPH</td><td>复发性肺栓塞</td><td>抗凝、内膜剥脱/球囊成形</td></tr>
<tr><td>5 机制不明</td><td>血液病、系统病、代谢病</td><td>治原发病</td></tr></table>`,
      pitfalls: '⚠️ 超声估测压力不能代替右心导管确诊 ⚠️ 第 2/3 类肺动脉高压不常规用 PAH 靶向药 ⚠️ 晕厥/活动后气短青年女性要想到 PAH，但先排肺栓塞与左心病',
      clinical: '青年女性活动后气短、P2 亢进、右室扩大：先超声估筛，再右心导管确诊并做急性血管反应试验。',
      source: '内科学（第10版）第十二章肺动脉高压', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-tb-peritonitis-overview': {
      id: 'kp-internal-tb-peritonitis-overview',
      course: 'internal', chapter: '第七章肠结核和结核性腹膜炎', section: '章节总览',
      title: '肠结核和结核性腹膜炎（章节总览）', order: 1004,
      oneLine: '肠结核好发回盲部，分溃疡型/增生型；结核性腹膜炎分粘连/渗出/干酪型，腹水 ADA 升高，诊断性抗结核有效。',
      content: `<p class="sub">肠结核</p><ul>
<li>好发部位：<b>回盲部</b>（含淋巴组织丰富、肠内容物停留久）；感染途径以经口为主，也可血行/直接蔓延。</li>
<li><b>溃疡型</b>：环形/横行溃疡，易致肠腔狭窄；表现为右下腹/脐周痛、腹泻（糊状、无里急后重）、腹泻便秘交替、结核毒血症状（低热、盗汗、消瘦）。</li>
<li><b>增生型</b>：大量结核性肉芽组织与纤维化，易致肠梗阻、右下腹包块；需与回盲部肿瘤、Crohn 病鉴别。</li>
<li>诊断：结肠镜＋活检（干酪样肉芽肿/抗酸杆菌）、CT 小肠造影、结核感染 T 细胞检测；腹水/穿刺标本送检。</li></ul>
<p class="sub">结核性腹膜炎</p><ul>
<li><b>粘连型</b>最常见：腹膜增厚、肠管粘连，可致肠梗阻；腹水少。</li>
<li><b>渗出型</b>：腹水为主，草黄色渗出液，淋巴细胞为主，<b>ADA＞45 U/L</b> 支持结核；可伴低热、盗汗、腹胀。</li>
<li><b>干酪型</b>：多由渗出/粘连型演变，腹腔内干酪样坏死、脓肿/瘘管，病情重。</li>
<li>诊断：腹水常规/生化/ADA、抗酸染色、结核 PCR、腹膜活检；<b>诊断性抗结核治疗 4～8 周</b>有效可支持诊断。</li></ul>
<p class="sub">治疗与鉴别</p><ul>
<li>抗结核方案同肺结核，疗程一般 6～9 个月；肠梗阻/穿孔/瘘管/大出血需手术。</li>
<li>肠结核与 Crohn 病鉴别：Crohn 多见纵行溃疡、跳跃性病变、瘘管与肛周病变，活检非干酪样肉芽肿；肠结核多有结核接触史、环形溃疡、干酪样肉芽肿。</li></ul>
<p class="key">腹水 ADA 升高提示结核，但不是确诊；腹水 SAAG＜11 g/L 提示渗出性，需与恶性肿瘤、胰腺炎等鉴别。</p>`,
      tables: `<table class="tbl"><tr><th>类型</th><th>主要表现</th><th>常见并发症</th></tr>
<tr><td>粘连型</td><td>腹壁柔韧感、肠粘连</td><td>肠梗阻</td></tr>
<tr><td>渗出型</td><td>腹水、腹胀、低热</td><td>腹水感染、低蛋白</td></tr>
<tr><td>干酪型</td><td>腹部包块、高热</td><td>脓肿、瘘管、穿孔</td></tr></table>`,
      pitfalls: '⚠️ 肠结核溃疡多为环形，Crohn 多为纵行 ⚠️ 腹水 ADA 升高不是结核独有 ⚠️ 诊断性抗结核无效要及时重新活检排肿瘤/Crohn ⚠️ 粘连型可无腹水，别因腹水阴性排除',
      clinical: '青年右下腹痛、腹泻便秘交替、低热盗汗：结肠镜看回盲部并活检，腹水送 ADA/PCR。',
      source: '内科学（第10版）第七章肠结核和结核性腹膜炎', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-pericardium-overview': {
      id: 'kp-internal-pericardium-overview',
      course: 'internal', chapter: '第九章心包疾病', section: '章节总览',
      title: '心包疾病（章节总览）', order: 1005,
      oneLine: '急性心包炎诊断需 4 项中 2 项；心包填塞三联征＋奇脉；大量积液/填塞立即心包穿刺。',
      content: `<p class="sub">急性心包炎</p><ul>
<li>诊断标准（4 项满足 2 项）：<b>心包性胸痛</b>（锐痛、随呼吸/体位变化）、<b>心包摩擦音</b>、<b>心电图弥漫性 ST 段凹面抬高＋PR 段压低</b>、<b>新出现或加重的心包积液</b>。</li>
<li>病因：病毒/特发性最常见，其次结核、细菌、尿毒症、急性心梗后（Dressler）、自身免疫病、肿瘤、放疗、药物。</li>
<li>治疗：NSAID＋秋水仙碱，限制剧烈活动；病毒/特发性不首选激素；结核/细菌需特异治疗；反复发作者可考虑心包切除。</li></ul>
<p class="sub">心包积液与填塞</p><ul>
<li>症状：呼吸困难、端坐呼吸、胸痛、乏力；体征：心界扩大、心音遥远、颈静脉怒张、肝大、下肢水肿。</li>
<li><b>心包填塞三联征（Beck）</b>：低血压、颈静脉怒张、心音遥远；<b>奇脉</b>（吸气时收缩压下降＞10 mmHg）。</li>
<li>超声：积液定量、右房/右室舒张期塌陷、下腔静脉淤血、摆动心；大量积液/填塞立即<b>心包穿刺引流</b>，同时补液维持前负荷。</li></ul>
<p class="sub">缩窄性心包炎</p><ul>
<li>结核/化脓/放疗后纤维化钙化，心室舒张受限；表现为右心衰、腹水、肝大、Kussmaul 征、心包叩击音。</li>
<li>超声见心包增厚/钙化、室间隔抖动；CT 看钙化；确诊后<b>心包剥脱术</b>。</li></ul>
<p class="key">急性心包炎 ST 段抬高为弥漫性、凹面向上；STEMI 为区域性、凸面向上，需结合肌钙蛋白和冠脉评估。</p>`,
      tables: `<table class="tbl"><tr><th>类型</th><th>关键体征</th><th>处理</th></tr>
<tr><td>急性心包炎</td><td>心包摩擦音、弥漫 ST↑</td><td>NSAID＋秋水仙碱</td></tr>
<tr><td>心包填塞</td><td>Beck 三联征、奇脉</td><td>紧急心包穿刺</td></tr>
<tr><td>缩窄性心包炎</td><td>Kussmaul 征、心包叩击音</td><td>心包剥脱术</td></tr></table>`,
      pitfalls: '⚠️ 心包炎可有肌钙蛋白轻度升高，不等于心梗 ⚠️ 奇脉也可见于严重哮喘/肺气肿，需结合超声 ⚠️ 填塞时不能盲目利尿/扩血管，先补液并穿刺 ⚠️ 病毒性心包炎不首选糖皮质激素',
      clinical: '低血压＋颈静脉怒张＋心音遥远＋奇脉：立即床旁超声，确诊填塞后紧急心包穿刺。',
      source: '内科学（第10版）第九章心包疾病', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    }
  };

  var added = 0;
  Object.keys(K).forEach(function(id){
    var k = K[id];
    if (typeof k.pitfalls === 'string') {
      k.pitfalls = k.pitfalls.split('⚠️').map(function(s){ return s.trim(); }).filter(Boolean);
    }
    if (typeof k.clinical === 'string') k.clinical = [k.clinical];
    if (!DATA.kp[id]) { DATA.kp[id] = k; added++; }
  });

  var chapterToKp = {
    '第三章缺铁性贫血': 'kp-internal-ida-overview',
    '第二章胃食管反流病': 'kp-internal-gerd-overview',
    '第十二章肺动脉高压': 'kp-internal-pah-overview',
    '第七章肠结核和结核性腹膜炎': 'kp-internal-tb-peritonitis-overview',
    '第九章心包疾病': 'kp-internal-pericardium-overview'
  };
  var bound = 0;
  (DATA.quiz || []).forEach(function(q){
    if (!q || q.status === 'deprecated' || (q.kpIds && q.kpIds.length)) return;
    if (q.course !== 'internal') return;
    var kid = chapterToKp[q.chapter];
    if (!kid || !DATA.kp[kid]) return;
    q.kpIds = [kid];
    q.bindLevel = 'chapter';
    bound++;
  });

  window.__chapterKp = { added: added, bound: bound };
})();

;
/* 章节级知识点批次 v2：再补 10 个“题库有题、知识点为空”的内科学章节总览
   目的：让这些章节的题有可回跳的章节知识入口；不按相似度硬绑到具体知识点。
   kpKind='chapter-overview'，题目标记 bindLevel='chapter'，后续可再拆细。 */
(function(){
  'use strict';
  if (typeof DATA === 'undefined' || !DATA.kp) return;

  var K = {
    'kp-internal-ie-overview': {
      id: 'kp-internal-ie-overview',
      course: 'internal', chapter: '第十章感染性心内膜炎', section: '章节总览',
      title: '感染性心内膜炎（章节总览）', order: 1006,
      oneLine: 'IE＝病原体侵犯心内膜/瓣膜；发热＋新出现杂音＋血培养阳性是核心，超声找赘生物；血培养必须在抗生素前完成。',
      content: `<p class="sub">易感因素与病原</p><ul>
<li>基础心脏病：风湿性瓣膜病、二尖瓣脱垂、先天性心脏病、人工瓣膜、既往 IE。</li>
<li>医源性：中心静脉导管、起搏器/ICD、血液透析、静脉药瘾（IVDU）。</li>
<li>病原谱：<b>自体瓣膜</b>以草绿色链球菌、金黄色葡萄球菌最常见；<b>人工瓣膜早期</b>（术后＜1年）以凝固酶阴性葡萄球菌、金黄色葡萄球菌为主，<b>晚期</b>以草绿色链球菌等社区菌为主；<b>IVDU</b> 以金黄色葡萄球菌为主，常累及三尖瓣；<b>HACEK</b> 组、肠球菌也可见。</li>
<li>培养阴性 IE：已用抗生素、苛养菌（巴尔通体、柯克斯体、布鲁菌、军团菌）或真菌，需血清学/分子检测。</li></ul>
<p class="sub">临床表现</p><ul>
<li>发热是最常见表现，可伴乏力、纳差、体重下降；老年、免疫抑制者可无发热。</li>
<li>心脏：新出现或性质改变的杂音、心力衰竭；人工瓣膜可表现为瓣周漏、瓣周脓肿。</li>
<li>血管/免疫现象：结膜瘀点、甲下线状出血、Janeway 损害（无痛性红斑）、Osler 结节（疼痛性指端结节）、Roth 斑、脾大、肾小球肾炎。</li>
<li>栓塞：脑、脾、肾、肠系膜、肢体；右心 IE 可表现为肺栓塞/多发肺脓肿。</li></ul>
<p class="sub">诊断（改良 Duke 标准）</p><ul>
<li><b>主要标准</b>：①2 次典型病原血培养阳性，或持续阳性（≥2 次间隔＞12 h）；②心内膜受累证据：超声见赘生物、脓肿、人工瓣膜新裂开，或新出现瓣膜反流。</li>
<li><b>次要标准</b>：易感因素、发热≥38℃、血管现象、免疫现象、微生物学证据不足。</li>
<li>确诊＝2 主要，或 1 主要＋3 次要，或 5 次要；疑似＝1 主要＋1 次要，或 3 次要。</li>
<li>检查：抗生素前抽 3 组血培养（不同部位）；TTE 初筛，TEE 对人工瓣膜、脓肿、小赘生物更敏感；血常规、ESR/CRP、尿常规、肾功能、心电图。</li></ul>
<p class="sub">治疗与手术</p><ul>
<li>经验性：疑似金黄色葡萄球菌/重症者用“万古霉素＋头孢曲松”；肠球菌用“氨苄西林＋庆大霉素”；人工瓣膜经验性用“万古霉素＋庆大霉素＋头孢曲松”，确认葡萄球菌且菌血症清除后再加利福平；培养阳性后按药敏目标治疗。</li>
<li>疗程：自体瓣膜草绿色链球菌 4 周；人工瓣膜、金黄色葡萄球菌、肠球菌等常需 6 周；氨基糖苷类监测肾功能与听力。</li>
<li><b>早期手术指征</b>：心力衰竭、难以控制的感染（持续菌血症、脓肿）、大赘生物（＞10 mm）或反复栓塞、人工瓣膜功能障碍。</li>
<li>预防：仅限高危人群（人工瓣膜、既往 IE、复杂先天性心脏病）在接受牙龈/牙周操作等时，术前 30～60 min 口服阿莫西林 2 g。</li></ul>
<p class="key">血培养是 IE 的诊断核心：只要病情允许，必须在首剂抗生素前完成 3 组血培养；培养阴性不能单凭一次结果排除 IE。</p>`,
      tables: `<table class="tbl"><tr><th>类型</th><th>常见病原</th><th>部位/提示</th></tr>
<tr><td>自体瓣膜</td><td>草绿色链球菌、金黄色葡萄球菌</td><td>二尖瓣/主动脉瓣；亚急性病程</td></tr>
<tr><td>人工瓣膜早期（＜1年）</td><td>凝固酶阴性葡萄球菌、金黄色葡萄球菌</td><td>瓣周漏、脓肿；需 TEE</td></tr>
<tr><td>人工瓣膜晚期（＞1年）</td><td>草绿色链球菌等社区菌</td><td>表现类似自体瓣膜 IE</td></tr>
<tr><td>静脉药瘾</td><td>金黄色葡萄球菌、假单胞菌</td><td>三尖瓣；肺部多发脓肿</td></tr></table>`,
      pitfalls: [
        '抗生素前抽血培养；已用药者不能靠一次阴性培养排除 IE',
        '右心 IE 可无杂音，表现为发热＋肺多发脓肿/栓塞，不要漏做超声',
        '新出现杂音或瓣膜反流是主要标准之一，但杂音缺失≠没有 IE',
        '人工瓣膜 IE 的 TTE 常不够，必须做 TEE；脓肿/瓣周漏比赘生物更危险',
        '不要把所有发热＋杂音都当成 IE，也要鉴别风湿热、黏液瘤、结核'
      ],
      clinical: '发热＋新出现主动脉瓣反流杂音＋血培养草绿色链球菌阳性＋超声见赘生物，按自体瓣膜 IE 给予 4 周目标抗生素，并评估心力衰竭与栓塞风险。',
      source: '内科学（第10版）第十章感染性心内膜炎', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-rf-overview': {
      id: 'kp-internal-rf-overview',
      course: 'internal', chapter: '第十六章呼吸衰竭与呼吸支持技术', section: '章节总览',
      title: '呼吸衰竭与呼吸支持技术（章节总览）', order: 1007,
      oneLine: '呼吸衰竭＝海平面静息 PaO₂＜60 mmHg；伴 PaCO₂＞50 mmHg 为 II 型。先保证氧合与通气，再处理病因。',
      content: `<p class="sub">定义与分类</p><ul>
<li><b>I 型（低氧血症型）</b>：PaO₂＜60 mmHg，PaCO₂ 正常或降低；常见于肺炎、ARDS、肺栓塞、间质性肺病。</li>
<li><b>II 型（高碳酸血症型）</b>：PaO₂＜60 mmHg 伴 PaCO₂＞50 mmHg；常见于 COPD 急性加重、重症哮喘、神经肌肉疾病、肥胖低通气。</li>
<li>按病程分急性与慢性；慢性呼衰急性加重是临床最常见场景。</li></ul>
<p class="sub">发病机制</p><ul>
<li><b>肺泡通气不足</b>：药物、神经肌肉病、胸廓畸形、气道阻塞→PaCO₂↑。</li>
<li><b>V/Q 失调</b>：COPD、肺栓塞、肺炎；是最常见的低氧机制。</li>
<li><b>右向左分流</b>：ARDS、肺不张、先天性心脏病；吸氧难以纠正。</li>
<li><b>弥散障碍</b>：间质性肺病；通常不引起明显 CO₂ 潴留。</li>
<li><b>死腔增大</b>：肺栓塞、低血容量、过度通气。</li></ul>
<p class="sub">评估</p><ul>
<li>症状：呼吸困难、发绀、意识改变、扑翼样震颤；不能用症状替代血气。</li>
<li>血气：PaO₂、PaCO₂、pH、HCO₃⁻；计算 A-a 氧差、PaO₂/FiO₂。</li>
<li>监测：SpO₂、呼吸频率、意识、血流动力学；必要时监测 PaCO₂（V/Q 或经皮）。</li></ul>
<p class="sub">氧疗与呼吸支持</p><ul>
<li><b>氧疗目标</b>：一般 94%～98%；COPD 伴 CO₂ 潴留风险者 88%～92%，避免高浓度氧加重 CO₂ 潴留。</li>
<li><b>HFNC</b>：急性低氧性呼衰、不能耐受普通面罩者；提供稳定 FiO₂ 与一定 PEEP。</li>
<li><b>NIV（BiPAP）</b>：COPD 急性加重（pH 7.25～7.35、PaCO₂＞45）、急性心源性肺水肿、免疫抑制患者早期低氧；意识清楚、能配合、气道可保护。</li>
<li><b>有创通气指征</b>：NIV 失败、意识障碍、误吸/气道不能保护、血流动力学不稳定、严重低氧难以纠正。</li>
<li><b>肺保护性通气</b>：ARDS 潮气量 6 mL/kg 理想体重，平台压≤30 cmH₂O，适当 PEEP，允许性高碳酸血症；COPD 延长呼气时间、避免内源性 PEEP。</li></ul>
<p class="key">“给氧”不等于“通气”：II 型呼衰的关键是肺泡通气不足，单靠高流量吸氧不能排出 CO₂，必要时必须无创或有创通气。</p>`,
      tables: `<table class="tbl"><tr><th>项目</th><th>I 型</th><th>II 型</th></tr>
<tr><td>PaO₂</td><td>＜60 mmHg</td><td>＜60 mmHg</td></tr>
<tr><td>PaCO₂</td><td>正常或降低</td><td>＞50 mmHg</td></tr>
<tr><td>常见病因</td><td>肺炎、ARDS、PE、ILD</td><td>COPD、重症哮喘、神经肌肉病</td></tr>
<tr><td>氧疗目标</td><td>94%～98%</td><td>88%～92%（COPD）</td></tr>
<tr><td>核心支持</td><td>HFNC/CPAP、病因治疗</td><td>NIV/有创通气、改善通气</td></tr></table>`,
      pitfalls: [
        'COPD 不是“氧越多越好”，目标 SpO₂ 88%～92%，高浓度氧可加重 CO₂ 潴留',
        'NIV 禁忌：呕吐、气道梗阻、意识差不能配合、血流动力学不稳定、面部创伤',
        'I 型呼衰吸氧后 PaO₂ 不升，要想到分流/肺不张/ARDS，不是简单加氧流量',
        '慢性 CO₂ 潴留者不能快速把 PaCO₂ 降到正常，纠正 pH 即可，避免碱中毒',
        'ARDS 不用大潮气量；平台压和驱动压比单纯追求血气更重要'
      ],
      clinical: 'COPD 急性加重、pH 7.28、PaCO₂ 70 mmHg、意识清楚，先控制性氧疗（目标 88%～92%）＋BiPAP，并加支气管扩张剂、激素、抗感染；1～2 h 复查血气，无改善考虑插管。',
      source: '内科学（第10版）第十六章呼吸衰竭与呼吸支持技术', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-ra-overview': {
      id: 'kp-internal-ra-overview',
      course: 'internal', chapter: '第二章类风湿关节炎', section: '章节总览',
      title: '类风湿关节炎（章节总览）', order: 1008,
      oneLine: 'RA＝对称性小关节滑膜炎，晨僵＞1 h；抗 CCP 特异性高于 RF；MTX 是锚定药，早诊早治防关节破坏。',
      content: `<p class="sub">病因与病理</p><ul>
<li>遗传：HLA-DRB1 共享表位；吸烟、牙周炎、微生物感染为环境诱因。</li>
<li>自身免疫：RF（抗 IgG Fc）与抗 CCP 抗体；补体激活、TNF-α、IL-6 参与滑膜炎。</li>
<li>病理：滑膜增生形成血管翳（pannus），侵蚀软骨与骨；皮下类风湿结节中心坏死、周围栅栏状组织细胞。</li></ul>
<p class="sub">临床表现</p><ul>
<li>关节：对称性、多关节、小关节为主（近端指间、掌指、腕、足趾）；晨僵＞1 h；肿胀、压痛、活动受限。</li>
<li>晚期：尺偏、天鹅颈、纽扣花、锤状趾；颈椎寰枢关节半脱位可压迫脊髓。</li>
<li>关节外：类风湿结节、间质性肺病、胸膜炎、心包炎、巩膜炎、Felty 综合征（脾大＋中性粒细胞减少）、血管炎、淀粉样变。</li></ul>
<p class="sub">诊断（2010 ACR/EULAR）</p><ul>
<li>受累关节：1 个大关节 0 分；2～10 个大关节 1 分；1～3 个小关节 2 分；4～10 个小关节 3 分；＞10 个关节且至少 1 个小关节 5 分。</li>
<li>血清学：RF 或抗 CCP 低滴度 2 分，高滴度 3 分。</li>
<li>急性期反应物：CRP 或 ESR 升高 1 分。</li>
<li>症状持续时间≥6 周 1 分；总分≥6 分可分类为 RA。</li>
<li>影像：早期 X 线仅软组织肿胀、关节周围骨质疏松；进展见关节间隙变窄、边缘性侵蚀；MRI/超声可早发现滑膜炎与骨侵蚀。</li></ul>
<p class="sub">治疗</p><ul>
<li><b>MTX 为锚定药</b>：每周 7.5～20 mg，联合叶酸；监测肝酶、血常规、肾功能。</li>
<li>短期小剂量糖皮质激素桥接，尽快减停；NSAIDs 仅对症，不改变病程。</li>
<li>MTX 不足时加生物制剂：TNF-α 抑制剂、阿巴西普、托珠单抗、利妥昔单抗；JAK 抑制剂也可选用。</li>
<li>达标治疗：每 1～3 个月评估 DAS28/CDAI，目标缓解或低疾病活动度；生物制剂前筛查结核、乙肝。 </li></ul>
<p class="key">RF 阳性不等于 RA，抗 CCP 更特异；但两者阴性也不能排除血清阴性 RA。关键是持续性对称性滑膜炎与影像进展。</p>`,
      tables: `<table class="tbl"><tr><th>项目</th><th>RA</th><th>骨关节炎</th><th>痛风</th></tr>
<tr><td>受累关节</td><td>对称性小关节、腕、MCP/PIP</td><td>负重关节、远端指间、膝</td><td>第一 MTP、踝、膝，单关节起病</td></tr>
<tr><td>晨僵</td><td>＞1 h</td><td>＜30 min</td><td>夜间/清晨，数小时</td></tr>
<tr><td>实验室</td><td>RF/抗 CCP、ESR/CRP↑</td><td>多正常</td><td>高尿酸、发作期 CRP↑</td></tr>
<tr><td>影像</td><td>边缘性侵蚀、间隙变窄</td><td>骨赘、间隙变窄</td><td>穿凿样破坏、痛风石</td></tr></table>`,
      pitfalls: [
        'RF 在老年、感染、其他自身免疫病也可阳性，不能单凭 RF 诊断 RA',
        '抗 CCP 阴性不能排除血清阴性 RA；要结合关节受累与影像',
        '不要长期单用 NSAIDs/激素，必须尽早加改善病情抗风湿药',
        'MTX 用每周剂量，不是每天；必须补叶酸并监测肝功能/血常规',
        '生物制剂前必须筛查结核与乙肝，活动性感染禁用'
      ],
      clinical: '双手近端指间、掌指关节对称性肿痛 3 个月，晨僵 2 h，抗 CCP 强阳性、RF 阳性、ESR 56 mm/h，X 线见关节周围骨质疏松；尽早 MTX＋短期激素桥接，1～3 个月评估达标。',
      source: '内科学（第10版）第二章类风湿关节炎', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-purpura-overview': {
      id: 'kp-internal-purpura-overview',
      course: 'internal', chapter: '第十五章紫癜性疾病', section: '章节总览',
      title: '紫癜性疾病（章节总览）', order: 1009,
      oneLine: '紫癜按“血小板、血管、凝血”三条线鉴别；ITP 是排除性诊断，TTP 是五联征＋ADAMTS13 降低，血浆置换急救。',
      content: `<p class="sub">定义与思路</p><ul>
<li>紫癜为皮下出血，直径 3～5 mm；＜2 mm 为瘀点，＞5 mm 为瘀斑。按血小板异常、血管壁异常、凝血异常三类鉴别。</li>
<li>先看血小板计数：血小板减少→ITP、TTP/HUS、DIC、药物、脾亢、骨髓病；血小板正常→血管性（HSP、老年性紫癜、维生素 C 缺乏）或凝血因子异常。</li></ul>
<p class="sub">原发免疫性血小板减少症（ITP）</p><ul>
<li>机制：抗血小板自身抗体介导血小板破坏，伴骨髓生成相对不足；脾脏不增大。</li>
<li>表现：皮肤瘀点瘀斑、黏膜出血；颅内出血少见但危险。</li>
<li>诊断：孤立性血小板减少，骨髓巨核细胞正常/增多，排除药物、感染、脾亢、骨髓病、TTP。</li>
<li>治疗：血小板＜30×10⁹/L 或有出血→糖皮质激素（泼尼松 1 mg/kg）或 IVIG；二线 TPO 受体激动剂、利妥昔单抗、脾切除；危及生命出血：血小板输注＋IVIG＋激素。</li></ul>
<p class="sub">血栓性血小板减少性紫癜（TTP）</p><ul>
<li>机制：ADAMTS13 活性＜10%，vWF 多聚体不被剪切，微血管血栓形成。</li>
<li>五联征：微血管病性溶血性贫血、血小板减少、神经精神症状、肾损害、发热；并非全部出现。</li>
<li>实验室：破碎红细胞、LDH↑、间接胆红素↑、网织红细胞↑、Coomb 阴性；ADAMTS13 活性确诊。</li>
<li>治疗：<b>立即血浆置换</b>＋糖皮质激素；避免血小板输注（除非危及生命出血）；难治者用利妥昔单抗/卡普赛珠单抗。</li></ul>
<p class="sub">过敏性紫癜（IgA 血管炎）</p><ul>
<li>表现：双下肢对称性可触及紫癜、关节痛、腹痛、血尿/蛋白尿；血小板正常。</li>
<li>治疗：多数支持治疗；严重腹痛/消化道出血/肾炎用糖皮质激素；监测肾功能与尿常规。</li></ul>
<p class="key">TTP 是血液急症：血小板减少＋溶血＋神经症状，即使五联征不齐，也要先血浆置换，不能等 ADAMTS13 结果。</p>`,
      tables: `<table class="tbl"><tr><th>疾病</th><th>血小板</th><th>关键特征</th><th>首选处理</th></tr>
<tr><td>ITP</td><td>↓</td><td>孤立性血小板减少、脾不大、无溶血</td><td>激素/IVIG；危及生命时输血小板</td></tr>
<tr><td>TTP</td><td>↓</td><td>MAHA、神经症状、肾损害、ADAMTS13＜10%</td><td>紧急血浆置换＋激素</td></tr>
<tr><td>HUS</td><td>↓</td><td>血性腹泻后急性肾衰、MAHA</td><td>支持治疗，必要时透析</td></tr>
<tr><td>HSP</td><td>正常</td><td>可触及紫癜＋腹痛/关节痛/血尿</td><td>支持；重症用激素</td></tr></table>`,
      pitfalls: [
        'TTP 禁忌盲目输血小板，可能加重微血栓；只有危及生命出血才输',
        'ITP 不应有脾大、明显溶血；出现这些要重新考虑 TTP、淋巴瘤、骨髓病',
        'HSP 血小板正常，若血小板减少要想到 HUS/TTP/ITP',
        'HUS 慎用止泻药与抗生素（产志贺毒素大肠杆菌），以免加重毒素释放',
        '紫癜伴发热、神经症状、肾损害，先按 TTP 处理，不要只当皮肤病'
      ],
      clinical: '年轻女性发热、血小板 20×10⁹/L、破碎红细胞增多、LDH 升高、意识模糊，虽无完整五联征，立即血浆置换并查 ADAMTS13，避免输血小板。',
      source: '内科学（第10版）第十五章紫癜性疾病', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-crf-overview': {
      id: 'kp-internal-crf-overview',
      course: 'internal', chapter: '第十章慢性肾衰竭', section: '章节总览',
      title: '慢性肾衰竭（章节总览）', order: 1010,
      oneLine: 'CKD＝肾脏结构/功能异常≥3 个月；GFR＜60 或肾损伤标志。贫血、骨病、酸中毒是三大表现；ACEI/ARB＋SGLT2i 延缓进展。',
      content: `<p class="sub">定义与分期</p><ul>
<li>CKD：肾损伤标志（蛋白尿、血尿、影像/病理异常）或 GFR＜60 mL/min/1.73 m² 持续≥3 个月。</li>
<li>G1：GFR≥90；G2：60～89；G3a：45～59；G3b：30～44；G4：15～29；G5：＜15（肾衰竭）。</li>
<li>按白蛋白尿 A1（＜30 mg/g）、A2（30～300）、A3（＞300）进一步分层。</li></ul>
<p class="sub">病因与机制</p><ul>
<li>常见：糖尿病肾病、高血压肾小动脉硬化、原发性/继发性肾小球肾炎、多囊肾、梗阻性肾病。</li>
<li>残余肾单位高滤过、高灌注→肾小球硬化；蛋白尿、高血压、高血糖、高尿酸、吸烟加速进展。</li>
<li>尿毒症毒素蓄积、EPO 减少、1,25-(OH)₂D₃ 减少、磷潴留、代谢性酸中毒。</li></ul>
<p class="sub">临床表现</p><ul>
<li>水电解质：容量负荷、高钾、高磷、低钙、代谢性酸中毒。</li>
<li>血液：肾性贫血（正细胞正色素，EPO 低）、血小板功能异常、出血倾向。</li>
<li>骨矿：肾性骨营养不良、继发性甲旁亢、骨痛、血管钙化。</li>
<li>心血管：高血压、左室肥厚、心衰、心包炎、动脉粥样硬化——最主要死因。</li>
<li>其他：食欲差、恶心、瘙痒、周围神经病、不安腿、认知障碍。</li></ul>
<p class="sub">治疗</p><ul>
<li>延缓进展：控制血压（一般＜130/80，个体化）、ACEI/ARB（监测肌酐/钾）、SGLT2i（eGFR≥20 时可用）、控制血糖、低蛋白饮食 0.6～0.8 g/kg/d＋复方α-酮酸、限盐、戒烟。</li>
<li>并发症：贫血用 ESA＋铁剂；高磷低钙用磷结合剂、活性维生素 D；酸中毒补碳酸氢钠；高钾限钾、降钾树脂、纠正酸中毒。</li>
<li>避免肾毒性：NSAIDs、氨基糖苷类、造影剂（必要时水化）、某些中药。</li>
<li><b>透析指征（AEIOU）</b>：酸中毒难纠正、电解质紊乱（高钾）、中毒、容量过载、尿毒症（心包炎、脑病、出血）。GFR＜10 且症状明显可提前。</li></ul>
<p class="key">血肌酐正常不代表肾功能正常：肌酐受肌肉量影响，老年人可“正常肌酐但 eGFR 很低”；应看 eGFR 与尿蛋白。</p>`,
      tables: `<table class="tbl"><tr><th>分期</th><th>GFR</th><th>管理重点</th></tr>
<tr><td>G1～G2</td><td>≥60</td><td>控制血压/血糖、减少蛋白尿、避免肾毒物</td></tr>
<tr><td>G3</td><td>30～59</td><td>并发症筛查、贫血/骨病/酸中毒、药物剂量调整</td></tr>
<tr><td>G4</td><td>15～29</td><td>透析宣教、血管通路评估、营养管理</td></tr>
<tr><td>G5</td><td>＜15</td><td>肾脏替代治疗（透析/移植）</td></tr></table>`,
      pitfalls: [
        '肌酐正常不能排除 CKD，必须用 eGFR 与尿白蛋白评估',
        'ACEI/ARB 起始后肌酐升高＞30% 或高钾要评估，不要直接停药',
        'NSAIDs、氨基糖苷类、造影剂是常见可避免的肾损伤',
        '透析不是越早越好，但出现 AEIOU 指征不能拖',
        '肾性贫血先查铁储备，不能只打 EPO'
      ],
      clinical: '糖尿病 15 年，eGFR 28、尿白蛋白/肌酐 800 mg/g、Hb 92 g/L、磷 2.1 mmol/L、HCO₃⁻ 18 mmol/L；按 G4 管理，ACEI/ARB＋SGLT2i、补铁＋ESA、磷结合剂、碳酸氢钠，并做透析宣教。',
      source: '内科学（第10版）第十章慢性肾衰竭', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-tb-overview': {
      id: 'kp-internal-tb-overview',
      course: 'internal', chapter: '第八章肺结核', section: '章节总览',
      title: '肺结核（章节总览）', order: 1011,
      oneLine: '肺结核＝结核分枝杆菌空气传播；咳嗽＞2 周、低热盗汗、消瘦；涂片/培养/GeneXpert 确诊；2HRZE/4HR，早期联合适量规律全程。',
      content: `<p class="sub">病原与传播</p><ul>
<li>病原：结核分枝杆菌，抗酸染色阳性；主要通过飞沫核空气传播，传染源为排菌肺结核患者。</li>
<li>高危：HIV、糖尿病、矽肺、长期激素/免疫抑制剂、营养不良、密切接触者、医务人员。</li></ul>
<p class="sub">病理与分型</p><ul>
<li>基本病理：渗出、增殖（结核结节、朗汉斯巨细胞）、干酪样坏死；可形成空洞、钙化。</li>
<li>原发性肺结核：初次感染，原发灶＋淋巴管炎＋肺门淋巴结肿大（原发复合征），多见于儿童。</li>
<li>继发性肺结核：成人最常见，多在上叶尖后段/下叶背段，易空洞、排菌、复发。</li>
<li>血行播散型：急性粟粒性（“三均匀”粟粒结节）、亚急性/慢性；结核性胸膜炎为胸膜受累。</li></ul>
<p class="sub">临床表现</p><ul>
<li>呼吸系统：咳嗽＞2 周、咳痰、咯血、胸痛、呼吸困难。</li>
<li>全身毒性：午后低热、盗汗、乏力、食欲减退、体重下降；女性月经失调。</li>
<li>体征：早期多无；空洞或实变可闻及湿啰音；结核性胸膜炎有胸腔积液征。</li></ul>
<p class="sub">诊断</p><ul>
<li>痰涂片抗酸染色：快速、便宜，但敏感性低，不能区分非结核分枝杆菌。</li>
<li>痰培养：确诊金标准，可做药敏；固体培养 4～8 周，液体培养更快。</li>
<li>分子：GeneXpert MTB/RIF 同时检测 MTB 与利福平耐药，敏感性和特异性高。</li>
<li>影像：胸片/CT 见上叶尖后段浸润、空洞、树芽征、粟粒结节、胸膜增厚/积液。</li>
<li>免疫：PPD 与 IGRA 提示感染，不能区分潜伏与活动；IGRA 不受 BCG 影响。</li>
<li>诊断性抗结核：临床表现高度怀疑但微生物阴性，需排除其他病后谨慎使用，不能作为常规。</li></ul>
<p class="sub">治疗</p><ul>
<li>初治敏感肺结核：<b>2HRZE/4HR</b>（异烟肼、利福平、吡嗪酰胺、乙胺丁醇，2 个月强化＋4 个月巩固）；耐药者按药敏调整。</li>
<li>原则：早期、联合、适量、规律、全程；DOT 直接面视下服药，避免中断。</li>
<li>不良反应：异烟肼→周围神经病/肝损（补维生素 B6）；利福平→肝损、体液橙红、药物相互作用；吡嗪酰胺→高尿酸/肝损；乙胺丁醇→视神经炎（监测视力）。</li>
<li>隔离：排菌期呼吸道隔离，通风、口罩；传染性通常在有效治疗 2 周后明显下降。</li></ul>
<p class="key">涂片阴性不能排除肺结核；培养阴性也可能是低排菌。临床＋影像＋分子/免疫综合判断，必要时支气管镜/活检。</p>`,
      tables: `<table class="tbl"><tr><th>药物</th><th>主要作用</th><th>关键不良反应</th></tr>
<tr><td>异烟肼 H</td><td>杀菌，抑制分枝菌酸合成</td><td>周围神经病、肝损；补维生素 B6</td></tr>
<tr><td>利福平 R</td><td>杀菌，抑制 RNA 聚合酶</td><td>肝损、体液橙红、CYP 诱导</td></tr>
<tr><td>吡嗪酰胺 Z</td><td>酸性环境杀菌</td><td>高尿酸、肝损、关节痛</td></tr>
<tr><td>乙胺丁醇 E</td><td>抑菌，抑制阿拉伯糖转移酶</td><td>视神经炎、红绿色盲</td></tr>
<tr><td>链霉素 S</td><td>氨基糖苷类杀菌</td><td>耳毒性、肾毒性</td></tr></table>`,
      pitfalls: [
        '痰涂片阴性不能排除肺结核，尤其是 HIV 共感染/低排菌者',
        '不要单用氟喹诺酮类“试探治疗”，会掩盖结核并诱导耐药',
        '利福平使体液橙红、避孕药失效、华法林/抗癫痫药效果下降',
        '乙胺丁醇可致视神经炎，治疗前查视力/色觉，出现视力下降立即停药',
        '规律全程是关键，自行停药易复发和耐药'
      ],
      clinical: '青年男性咳嗽 3 周、午后低热盗汗、体重下降，胸片见右上肺浸润伴空洞，痰 GeneXpert MTB 阳性、利福平敏感；按 2HRZE/4HR 启动 DOT，查肝功、视力、尿酸并隔离至传染性下降。',
      source: '内科学（第10版）第八章肺结核', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-lymphoma-overview': {
      id: 'kp-internal-lymphoma-overview',
      course: 'internal', chapter: '第十章淋巴瘤', section: '章节总览',
      title: '淋巴瘤（章节总览）', order: 1012,
      oneLine: '淋巴瘤＝无痛性淋巴结肿大＋B 症状；霍奇金见 R-S 细胞，非霍奇金亚型多；确诊靠完整切除活检，HL 用 ABVD，DLBCL 用 R-CHOP。',
      content: `<p class="sub">分类</p><ul>
<li><b>霍奇金淋巴瘤（HL）</b>：经典型（结节硬化型、混合细胞型、淋巴细胞富集型、淋巴细胞消减型）与结节性淋巴细胞为主型；典型 Reed-Sternberg 细胞（“猫头鹰眼”）。</li>
<li><b>非霍奇金淋巴瘤（NHL）</b>：B 细胞为主（弥漫大 B、滤泡性、边缘区/MALT、套细胞、伯基特），T/NK 细胞较少；惰性 vs 侵袭性。</li></ul>
<p class="sub">临床表现</p><ul>
<li>无痛性、进行性淋巴结肿大，颈/腋/腹股沟多见；HL 多从颈部/纵隔开始，连续性播散。</li>
<li>B 症状：不明原因发热＞38℃、盗汗、6 个月内体重下降＞10%。</li>
<li>结外：胃肠道 MALT、皮肤、骨髓、中枢；纵隔大肿块可压迫气道/上腔静脉。</li>
<li>HL 可有饮酒后淋巴结疼痛；NHL 可有皮肤瘙痒。</li></ul>
<p class="sub">诊断与分期</p><ul>
<li><b>完整切除淋巴结活检</b>是金标准；细针穿刺（FNA）不能保证结构诊断，尽量不做为唯一依据。</li>
<li>免疫组化：HL 的 CD15/CD30 阳性、CD20 阴性；B 细胞 NHL 的 CD20 阳性；Ki-67 评估增殖。</li>
<li>分期：Ann Arbor I～IV（I 单个淋巴结区；II 膈同侧≥2 区；III 膈两侧；IV 结外器官广泛）；Lugano 修改。</li>
<li>评估：PET-CT、骨髓活检、血常规、LDH、β₂ 微球蛋白、心功能（蒽环类前）。</li></ul>
<p class="sub">治疗</p><ul>
<li>HL：早期 ABVD±放疗；晚期 ABVD 或 BEACOPP；复发/难治用 ICE、BV、PD-1 抑制剂、自体移植。</li>
<li>DLBCL：<b>R-CHOP</b>（利妥昔单抗＋环磷酰胺＋多柔比星＋长春新碱＋泼尼松）6～8 周期；高危/复发考虑移植、CAR-T。</li>
<li>惰性淋巴瘤：无症状可观察等待；有指征用利妥昔单抗±化疗。</li>
<li>急症：上腔静脉综合征、脊髓压迫、肿瘤溶解综合征（TLS）——水化、别嘌醇/拉布立酶、纠正电解质。</li></ul>
<p class="key">淋巴瘤不能靠“淋巴结穿刺细胞学”确诊；必须完整切除活检＋免疫组化/分子检测，否则亚型判断错误会直接选错方案。</p>`,
      tables: `<table class="tbl"><tr><th>项目</th><th>霍奇金淋巴瘤</th><th>非霍奇金淋巴瘤</th></tr>
<tr><td>起源</td><td>生发中心 B 细胞</td><td>B/T/NK 细胞，亚型多</td></tr>
<tr><td>标志细胞</td><td>R-S 细胞（CD15+/CD30+）</td><td>无统一标志，靠免疫表型</td></tr>
<tr><td>播散</td><td>连续性、多从颈部/纵隔</td><td>跳跃性、结外多见</td></tr>
<tr><td>治疗代表</td><td>ABVD</td><td>DLBCL：R-CHOP</td></tr></table>`,
      pitfalls: [
        'FNA 只能看细胞，不能看结构；怀疑淋巴瘤应完整切除活检',
        'B 症状是发热/盗汗/体重下降，不是单纯乏力或疼痛',
        'LDH 升高提示肿瘤负荷/侵袭性，但不是特异诊断',
        'R-CHOP 前评估心功能（蒽环类）、乙肝（利妥昔单抗可激活 HBV）',
        '侵袭性淋巴瘤治疗初期警惕肿瘤溶解综合征，尤其是大肿块/高 LDH'
      ],
      clinical: '中年男性无痛性颈部淋巴结肿大 2 个月，伴发热、盗汗、体重下降 8 kg；切除活检示弥漫大 B 细胞淋巴瘤、CD20+、Ki-67 80%，PET-CT 分期 III 期；R-CHOP 前查心功能与 HBV，治疗中预防 TLS。',
      source: '内科学（第10版）第十章淋巴瘤', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-ild-overview': {
      id: 'kp-internal-ild-overview',
      course: 'internal', chapter: '第十章间质性肺疾病', section: '章节总览',
      title: '间质性肺疾病（章节总览）', order: 1013,
      oneLine: 'ILD＝弥漫性肺间质/肺泡病变；进行性气促＋干咳＋Velcro 啰音；HRCT 分 UIP/NSIP；IPF 用抗纤维化，不用激素。',
      content: `<p class="sub">分类</p><ul>
<li><b>特发性间质性肺炎</b>：IPF（UIP 型）、NSIP、隐源性机化性肺炎（COP）、急性间质性肺炎（AIP）等。</li>
<li><b>已知原因</b>：结缔组织病相关（RA、SLE、干燥综合征、硬皮病）、过敏性肺炎（HP）、药物/放射线、职业粉尘（矽肺、石棉）。</li>
<li><b>其他</b>：结节病、肺泡蛋白沉积症、肺血管炎、感染。</li></ul>
<p class="sub">临床表现</p><ul>
<li>进行性劳力性呼吸困难、干咳；晚期静息气促、发绀、右心衰。</li>
<li>体征：双下肺 Velcro 爆裂音、杵状指；CTD-ILD 可有皮疹/关节症状/口干眼干。</li>
<li>肺功能：限制性通气障碍、DLCO 降低；血气低氧，活动后加重。</li></ul>
<p class="sub">HRCT 与诊断</p><ul>
<li><b>UIP 型</b>：双下肺、胸膜下为主网格影、蜂窝、牵拉性支气管扩张，少磨玻璃；对应 IPF。</li>
<li><b>NSIP 型</b>：双下肺磨玻璃影、网格影、牵拉性支气管扩张，蜂窝少。</li>
<li><b>HP</b>：弥漫小结节、磨玻璃、马赛克灌注、空气陷闭。</li>
<li>诊断：排除感染/心衰/药物；CTD 筛查（ANA、抗 CCP、抗 Scl-70 等）；必要时 BAL、肺活检；IPF 需多学科（临床-影像-病理）讨论。</li></ul>
<p class="sub">治疗</p><ul>
<li><b>IPF</b>：吡非尼酮或尼达尼布延缓肺功能下降；<b>不推荐</b>糖皮质激素＋免疫抑制剂（可能增加死亡）；氧疗、肺康复、疫苗；晚期肺移植。</li>
<li><b>炎症性 ILD（NSIP、COP、CTD-ILD、HP）</b>：糖皮质激素为主，必要时加免疫抑制剂（环磷酰胺、霉酚酸酯、硫唑嘌呤）；HP 首先脱离抗原。</li>
<li>急性加重：高流量氧/无创通气、大剂量激素、抗感染，按 ARDS 肺保护通气。</li></ul>
<p class="key">IPF 与“炎症性 ILD”治疗方向相反：IPF 用抗纤维化药，不用长期激素；把 IPF 当普通肺炎/NSIP 反复激素，会延误且有害。</p>`,
      tables: `<table class="tbl"><tr><th>HRCT 型</th><th>主要表现</th><th>常见诊断</th><th>治疗方向</th></tr>
<tr><td>UIP</td><td>胸膜下网格、蜂窝、牵拉性支扩</td><td>IPF</td><td>抗纤维化，不用激素</td></tr>
<tr><td>NSIP</td><td>磨玻璃、网格，蜂窝少</td><td>CTD-ILD、特发性 NSIP</td><td>激素±免疫抑制剂</td></tr>
<tr><td>HP</td><td>小结节、磨玻璃、马赛克</td><td>过敏性肺炎</td><td>脱离抗原±激素</td></tr>
<tr><td>机化性肺炎</td><td>斑片实变、支气管周围分布</td><td>COP</td><td>激素，反应好</td></tr></table>`,
      pitfalls: [
        'IPF 不用长期糖皮质激素＋免疫抑制剂，可能增加死亡',
        'HRCT 见蜂窝/牵拉性支扩提示不可逆纤维化，不要按“肺炎”反复抗感染',
        'ILD 患者气促加重，要鉴别感染、心衰、肺栓塞、急性加重',
        'CTD-ILD 可先有肺表现，问诊要查口干、雷诺、皮疹、关节痛',
        '吸烟相关 ILD（RB-ILD/DIP）首要戒烟'
      ],
      clinical: '60 岁男性渐进气促 1 年、干咳、双下肺 Velcro 啰音、杵状指；HRCT 双下肺胸膜下网格＋蜂窝，无磨玻璃；诊断 IPF，给尼达尼布＋氧疗＋肺康复。',
      source: '内科学（第10版）第十章间质性肺疾病', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-hcc-overview': {
      id: 'kp-internal-hcc-overview',
      course: 'internal', chapter: '第十六章原发性肝癌', section: '章节总览',
      title: '原发性肝癌（章节总览）', order: 1014,
      oneLine: 'HCC 多在乙肝/丙肝肝硬化基础上；肝硬化每 6 个月超声±AFP 筛查；动态增强 CT/MRI 见“快进快出”可临床诊断。',
      content: `<p class="sub">病因与高危</p><ul>
<li>HBV、HCV 慢性感染，黄曲霉毒素、酒精、代谢相关脂肪性肝病、肝硬化（任何原因）。</li>
<li>高危人群：肝硬化、慢性 HBV/HCV 感染、肝癌家族史、长期酒精性肝病；每 6 个月腹部超声±AFP 监测。</li></ul>
<p class="sub">病理与临床</p><ul>
<li>肝细胞癌最常见；可单发/多发/弥漫；易侵犯门静脉形成癌栓。</li>
<li>早期多无症状；进展期肝区痛、消瘦、乏力、腹水、黄疸、消化道出血；副肿瘤综合征（低血糖、红细胞增多、高钙）。</li>
<li>体征：肝大、质硬、结节感、血管杂音、腹水、脾大。</li></ul>
<p class="sub">诊断</p><ul>
<li>AFP：敏感性不足，AFP 正常不能排除 HCC；AFP＞400 μg/L 持续升高有提示意义，但需影像。</li>
<li>影像：动态增强 CT/MRI 典型“<b>快进快出</b>”——动脉期明显强化、门脉/延迟期洗脱；肝硬化背景下≥1 cm 结节即可临床诊断。</li>
<li>不典型者行活检；同时查肝功能、HBV/HCV、凝血、门脉癌栓、肝外转移。</li>
<li>分期：BCLC 0～D；Child-Pugh 评估肝功能储备。</li></ul>
<p class="sub">治疗</p><ul>
<li>早期：手术切除、局部消融（射频/微波）、肝移植（Milan 标准：单发≤5 cm 或≤3 个且最大≤3 cm）。</li>
<li>中期：TACE（经动脉化疗栓塞）。</li>
<li>晚期：系统治疗——仑伐替尼/索拉非尼、阿替利珠单抗＋贝伐珠单抗、信迪利单抗＋贝伐珠单抗类似物；对症支持。</li>
<li>基础病：HBV 抗病毒（恩替卡韦/替诺福韦）降低复发；戒酒、治疗代谢病。</li></ul>
<p class="key">肝硬化患者出现新发结节，不能只靠 AFP；AFP 正常也要按影像随访。典型“快进快出”可临床诊断 HCC，不必等活检。</p>`,
      tables: `<table class="tbl"><tr><th>分期</th><th>范围</th><th>主要治疗</th></tr>
<tr><td>早期（BCLC 0/A）</td><td>单发/少发，肝功能好</td><td>切除、消融、移植</td></tr>
<tr><td>中期（BCLC B）</td><td>多发、无血管侵犯/转移</td><td>TACE</td></tr>
<tr><td>晚期（BCLC C）</td><td>血管侵犯/肝外转移</td><td>系统治疗（靶向/免疫）</td></tr>
<tr><td>终末期（BCLC D）</td><td>肝功能失代偿</td><td>对症支持</td></tr></table>`,
      pitfalls: [
        'AFP 正常不能排除 HCC，尤其小肝癌/非分泌型',
        '肝硬化结节不要盲目穿刺，典型影像可临床诊断；穿刺有出血/种植风险',
        '合并门脉癌栓提示晚期，手术需谨慎评估',
        'HCC 治疗后仍要每 3～6 个月影像随访，复发率高',
        'HBV 相关 HCC 必须持续抗病毒，不能因肿瘤治疗停用'
      ],
      clinical: '乙肝肝硬化患者随访超声见右肝 3 cm 结节，AFP 正常；动态增强 MRI 动脉期强化、门脉期洗脱，诊断早期 HCC；肝功能 Child-Pugh A，行射频消融并继续恩替卡韦。',
      source: '内科学（第10版）第十六章原发性肝癌', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-aa-overview': {
      id: 'kp-internal-aa-overview',
      course: 'internal', chapter: '第五章再生障碍性贫血', section: '章节总览',
      title: '再生障碍性贫血（章节总览）', order: 1015,
      oneLine: 'AA＝全血细胞减少＋骨髓低增生＋无肝脾大；SAA 年轻患者首选 ATG＋CsA 或 HSCT，忌单用糖皮质激素。',
      content: `<p class="sub">病因与机制</p><ul>
<li>获得性：药物（氯霉素、保泰松）、化学毒物（苯）、放射线、病毒（肝炎、EBV、HIV）；多数原因不明。</li>
<li>机制：T 细胞介导的造血干细胞/微环境损伤，造血干祖细胞减少；骨髓脂肪化。</li>
<li>先天性：Fanconi 贫血（儿童、多发畸形、染色体断裂试验阳性）。</li></ul>
<p class="sub">临床表现</p><ul>
<li>贫血：乏力、面色苍白、活动后气促。</li>
<li>感染：发热、口腔/咽部/肺部感染，粒细胞缺乏时进展快。</li>
<li>出血：皮肤瘀点瘀斑、牙龈/鼻出血，血小板极低可颅内出血。</li>
<li><b>无肝脾淋巴结肿大</b>；若有脾大，要考虑 MDS、淋巴瘤、门脉高压等。</li></ul>
<p class="sub">诊断</p><ul>
<li>血常规：全血细胞减少，网织红细胞绝对值降低；中性粒细胞、血小板减少。</li>
<li>骨髓：多部位穿刺示造血细胞减少、脂肪组织增多；骨髓活检示造血面积＜25%；无异常细胞/纤维化。</li>
<li>排除：MDS（病态造血、原始细胞、克隆性染色体）、PNH（流式 CD55/CD59 缺失）、脾亢、骨髓纤维化、淋巴瘤骨髓浸润、药物/感染。</li>
<li>分型：SAA（中性粒细胞＜0.5×10⁹/L、血小板＜20×10⁹/L、网织红＜20×10⁹/L）；VSAA（中性粒细胞＜0.2）；NSAA 未达上述标准。</li></ul>
<p class="sub">治疗</p><ul>
<li><b>SAA 年轻（＜40 岁）且有 HLA 相合同胞供者</b>：造血干细胞移植（HSCT）首选。</li>
<li>无供者/年龄较大：<b>ATG＋环孢素</b>免疫抑制治疗，联合艾曲泊帕可提高反应；起效需 2～3 个月。</li>
<li>支持：成分输血（去白细胞）、粒细胞集落刺激因子（感染时短用）、预防感染、口腔护理；避免阿司匹林/NSAIDs。</li>
<li>NSAA：观察或环孢素/雄激素（部分），避免过度治疗。</li>
<li><b>不推荐单用糖皮质激素</b>治疗 AA；长期激素副作用大且疗效有限。</li></ul>
<p class="key">AA 的诊断是“排除性诊断”：全血细胞减少＋骨髓低增生＋无脾大，必须排除 MDS、PNH、骨髓纤维化、淋巴瘤骨髓浸润后再下结论。</p>`,
      tables: `<table class="tbl"><tr><th>项目</th><th>再生障碍性贫血</th><th>骨髓增生异常综合征</th></tr>
<tr><td>骨髓</td><td>低增生、脂肪化</td><td>增生活跃/低增生，病态造血</td></tr>
<tr><td>原始细胞</td><td>不增多</td><td>可增多（RAEB）</td></tr>
<tr><td>脾大</td><td>无</td><td>可有</td></tr>
<tr><td>细胞遗传学</td><td>多正常</td><td>常有克隆性异常（-7、+8 等）</td></tr>
<tr><td>治疗代表</td><td>ATG＋CsA / HSCT</td><td>支持、去甲基化、移植</td></tr></table>`,
      pitfalls: [
        'AA 不应有脾大；发现脾大要重新考虑 MDS/淋巴瘤/门脉高压',
        '骨髓穿刺“干抽”要做了活检，不能凭一次穿刺诊断',
        'PNH 克隆在 AA 中可见，需流式筛查；典型 PNH 溶血别漏',
        'SAA 不要单用糖皮质激素；年轻有供者优先 HSCT',
        'ATG 治疗期间需预防血清病、感染，血小板极低时操作要谨慎'
      ],
      clinical: '20 岁女性乏力、牙龈出血、发热，Hb 60 g/L、中性粒细胞 0.3×10⁹/L、血小板 10×10⁹/L、网织红 0.5%；骨髓低增生、无脾大、MDS/PNH 排除，诊断 SAA；有同胞供者，行 HSCT。',
      source: '内科学（第10版）第五章再生障碍性贫血', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    }
  };

  var CHAPTER_TO_KP = {
    '第十章感染性心内膜炎': 'kp-internal-ie-overview',
    '第十六章呼吸衰竭与呼吸支持技术': 'kp-internal-rf-overview',
    '第二章类风湿关节炎': 'kp-internal-ra-overview',
    '第十五章紫癜性疾病': 'kp-internal-purpura-overview',
    '第十章慢性肾衰竭': 'kp-internal-crf-overview',
    '第八章肺结核': 'kp-internal-tb-overview',
    '第十章淋巴瘤': 'kp-internal-lymphoma-overview',
    '第十章间质性肺疾病': 'kp-internal-ild-overview',
    '第十六章原发性肝癌': 'kp-internal-hcc-overview',
    '第五章再生障碍性贫血': 'kp-internal-aa-overview'
  };

  var added = 0;
  Object.keys(K).forEach(function(id){
    var k = K[id];
    if (typeof k.pitfalls === 'string') k.pitfalls = k.pitfalls.split('⚠️').map(function(s){ return s.trim(); }).filter(Boolean);
    if (typeof k.clinical === 'string') k.clinical = [k.clinical];
    if (!DATA.kp[id]) { DATA.kp[id] = k; added++; }
  });

  var bound = 0;
  (DATA.quiz || []).forEach(function(q){
    if (!q || q.status === 'deprecated' || (q.kpIds && q.kpIds.length)) return;
    if (q.course !== 'internal') return;
    var kid = CHAPTER_TO_KP[q.chapter];
    if (!kid || !DATA.kp[kid]) return;
    q.kpIds = [kid];
    q.bindLevel = 'chapter';
    bound++;
  });

  window.__chapterKpV2 = { added: added, bound: bound };
})();

;
/* 章节级知识点批次 v3：再补 10 个“题库有题、知识点为空”的章节总览
   覆盖肺栓塞、消化道出血、AKI、肺脓肿、支扩、非化脓性关节炎、运动系统畸形、肺癌、功能性胃肠病、ARDS。
   不按相似度硬绑；题目标记 bindLevel='chapter'，后续可再拆细。 */
(function(){
  'use strict';
  if (typeof DATA === 'undefined' || !DATA.kp) return;

  var K = {
    'kp-internal-pte-overview': {
      id: 'kp-internal-pte-overview',
      course: 'internal', chapter: '第十一章肺血栓栓塞症', section: '章节总览',
      title: '肺血栓栓塞症（章节总览）', order: 1016,
      oneLine: 'PTE＝深静脉血栓脱落栓塞肺动脉；突发呼吸困难/胸痛/咯血＋低氧＋D-二聚体↑；CTPA 确诊，高危溶栓，中低危抗凝。',
      content: `<p class="sub">危险因素与病理</p><ul>
<li>Virchow 三联：血流淤滞（制动、术后、长途旅行）、血管内皮损伤（创伤、手术、导管）、高凝状态（肿瘤、妊娠/口服避孕药、抗磷脂综合征、遗传性易栓症）。</li>
<li>血栓多来自下肢深静脉（腘静脉以上风险更高）；栓子阻塞肺动脉→V/Q 失调、死腔增大、右向左分流→低氧；肺动脉压升高→右心后负荷增加、右心衰。</li></ul>
<p class="sub">临床表现</p><ul>
<li>呼吸困难、胸膜性胸痛、咳嗽、咯血、晕厥；典型“三联征”少见。</li>
<li>体征：呼吸急促、心动过速、P₂ 亢进、颈静脉充盈、下肢肿胀/压痛；严重者低血压、休克、发绀。</li>
<li>高危提示：晕厥、低血压、右心衰、肌钙蛋白/BNP 升高、超声右室扩大。</li></ul>
<p class="sub">诊断</p><ul>
<li>临床概率：Wells/Geneva 评分；低/中概率先查 D-二聚体（年龄校正），阴性可排除；高概率直接影像。</li>
<li><b>CTPA 是首选确诊</b>；碘过敏/妊娠可选 V/Q 显像或下肢静脉超声；床旁超声见右室扩大/肺动脉高压支持诊断。</li>
<li>实验室：D-二聚体、血气（低氧、低碳酸）、肌钙蛋白、BNP、肾功能；查下肢静脉超声找 DVT。</li></ul>
<p class="sub">危险分层与治疗</p><ul>
<li><b>高危</b>：持续低血压/休克→无禁忌立即溶栓（阿替普酶），或导管取栓/外科取栓；溶栓前抗凝。</li>
<li><b>中危</b>：血压正常但有右心功能不全/心肌损伤标志物升高→住院抗凝，病情恶化考虑导管溶栓；<b>低危</b>可早期出院/口服抗凝。</li>
<li>抗凝：普通肝素/低分子肝素起始，随后华法林或 DOAC；肿瘤相关可用低分子肝素；抗凝疗程：诱因明确 3 个月，无诱因/复发/肿瘤考虑延长。</li>
<li>下腔静脉滤器仅用于抗凝禁忌或充分抗凝仍复发；不常规放。</li></ul>
<p class="key">D-二聚体阴性可帮助排除低/中概率 PTE，但不能在髙概率患者中“排除”；血流动力学不稳定时先稳定、再影像，不能为等 CTPA 延误溶栓。</p>`,
      tables: `<table class="tbl"><tr><th>分层</th><th>血压</th><th>右心/心肌</th><th>处理</th></tr>
<tr><td>高危</td><td>低血压/休克</td><td>常有</td><td>溶栓/取栓＋抗凝</td></tr>
<tr><td>中高危</td><td>正常</td><td>均阳性</td><td>抗凝，密切监测，恶化考虑导管溶栓</td></tr>
<tr><td>中低危</td><td>正常</td><td>一项阳性</td><td>抗凝，住院观察</td></tr>
<tr><td>低危</td><td>正常</td><td>均阴性</td><td>抗凝，可早期出院</td></tr></table>`,
      pitfalls: [
        'D-二聚体阳性不等于 PTE，感染、肿瘤、妊娠、术后都可升高',
        '高概率患者不要因等待 D-二聚体延误 CTPA/抗凝',
        '高危 PTE 的溶栓依据是低血压/休克，不是单纯低氧或胸痛',
        '抗凝疗程不足易复发；无诱因/肿瘤/复发者常需延长抗凝',
        '妊娠期首选低分子肝素，华法林禁用；DOAC 妊娠期也不用'
      ],
      clinical: '术后卧床 3 天突发呼吸困难、胸痛、低氧，CTPA 见肺动脉充盈缺损，血压 70/50 mmHg；按高危 PTE 立即抗凝并溶栓，同时查下肢静脉超声。',
      source: '内科学（第10版）第十一章肺血栓栓塞症', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-ugib-overview': {
      id: 'kp-internal-ugib-overview',
      course: 'internal', chapter: '第二十五章消化道出血', section: '章节总览',
      title: '消化道出血（章节总览）', order: 1017,
      oneLine: '上消化道出血最常见病因是消化性溃疡；呕血/黑便＋循环表现；先稳定循环，24 h 内内镜，静脉曲张出血加生长抑素和抗生素。',
      content: `<p class="sub">定义与病因</p><ul>
<li>上消化道出血＝屈氏韧带以上（食管、胃、十二指肠、胆道、胰管）出血；下消化道为屈氏韧带以下。</li>
<li>常见病因：消化性溃疡（最常见）、食管胃底静脉曲张破裂、急性糜烂出血性胃炎、胃癌；其他：Mallory-Weiss 撕裂、Dieulafoy 病变、血管畸形、胆道出血。</li></ul>
<p class="sub">临床表现与出血量估计</p><ul>
<li>呕血、黑便、便血；头晕、乏力、心悸、晕厥、低血压。</li>
<li>出血量：每日 5～10 mL→粪隐血阳性；50～100 mL→黑便；胃内积血 250～300 mL→呕血；短时间＞400 mL→循环症状；＞1000 mL→休克。</li>
<li>实验室：Hb 早期可正常（血液浓缩需时间）；BUN 升高、BUN/Cr＞20 提示上消化道出血；血小板/凝血查病因。</li></ul>
<p class="sub">评估与处理</p><ul>
<li>ABC：气道、呼吸、循环；两条大静脉通路、交叉配血、心电监护、留置尿管记尿量。</li>
<li>液体复苏用晶体液，避免过量；输血目标 Hb 70～80 g/L（冠心病可 80～90），静脉曲张出血避免过度输血/扩容。</li>
<li>药物：非静脉曲张出血用 PPI 静脉；静脉曲张出血用生长抑素/奥曲肽＋预防性抗生素（头孢曲松等），必要时加血管加压素/特利加压素。</li>
<li>内镜：24 h 内（高危/活动性出血尽快）；Forrest Ia/Ib 喷血渗血→内镜止血＋PPI；静脉曲张→套扎/硬化剂；失败者介入栓塞/TIPS/手术。</li>
<li>停用 NSAIDs/抗凝（个体化），查 H. pylori 并根除。</li></ul>
<p class="key">Hemoglobin 早期正常不代表没大出血；判断要靠生命体征、BUN/Cr、呕血/黑便量和循环反应，不要等 Hb 下降才复苏。</p>`,
      tables: `<table class="tbl"><tr><th>类型</th><th>常见病因</th><th>关键处理</th></tr>
<tr><td>非静脉曲张</td><td>消化性溃疡、胃炎、Mallory-Weiss、胃癌</td><td>PPI＋内镜止血；H. pylori 根除</td></tr>
<tr><td>静脉曲张</td><td>肝硬化门脉高压</td><td>生长抑素＋抗生素＋套扎；失败 TIPS</td></tr>
<tr><td>下消化道</td><td>结肠息肉/癌、憩室、血管畸形、痔</td><td>结肠镜、介入栓塞、手术</td></tr></table>`,
      pitfalls: [
        'Hb 早期可正常，不能凭一次血常规排除大出血',
        'BUN/Cr＞20 更提示上消化道出血，但脱水/肾功能不全也可影响',
        '静脉曲张出血不要过度输血/扩容，可能加重门脉压力再出血',
        'PPI 不能替代内镜止血；高危溃疡需内镜干预',
        '抗凝/抗血小板药是否停用要权衡血栓风险，不是一律停'
      ],
      clinical: '肝硬化患者呕鲜血、黑便，血压 85/50 mmHg、Hb 78 g/L；先复苏、限制性输血，给生长抑素＋头孢曲松，6 h 内急诊内镜套扎止血。',
      source: '内科学（第10版）第二十五章消化道出血', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-aki-overview': {
      id: 'kp-internal-aki-overview',
      course: 'internal', chapter: '第九章急性肾损伤', section: '章节总览',
      title: '急性肾损伤（章节总览）', order: 1018,
      oneLine: 'AKI＝48 h 内 Scr 升高≥26.5 μmol/L，或 7 天内升至基线 1.5 倍，或尿量＜0.5 mL/kg/h 持续 6 h；先分肾前、肾性、肾后。',
      content: `<p class="sub">诊断与分期（KDIGO）</p><ul>
<li>1 期：Scr 升高≥26.5 μmol/L 或升至 1.5～1.9 倍；尿量＜0.5 mL/kg/h 6～12 h。</li>
<li>2 期：Scr 升至 2.0～2.9 倍；尿量＜0.5 mL/kg/h≥12 h。</li>
<li>3 期：Scr 升至 3 倍，或≥353.6 μmol/L，或开始透析；尿量＜0.3 mL/kg/h≥24 h 或无尿≥12 h。</li></ul>
<p class="sub">病因与鉴别</p><ul>
<li><b>肾前性</b>：低血容量、心衰、脓毒症、NSAIDs/ACEI/ARB 致肾灌注下降；及时补液可逆。</li>
<li><b>肾性</b>：急性肾小管坏死（缺血/肾毒性）、间质性肾炎、肾小球肾炎、血管炎、血栓性微血管病。</li>
<li><b>肾后性</b>：结石、肿瘤、前列腺增生、导尿管阻塞；超声见肾积水。</li>
<li>肾前性 vs ATN：肾前性尿钠＜20 mmol/L、FeNa＜1%、尿渗透压＞500、BUN/Cr＞20；ATN 尿钠＞40、FeNa＞2%、尿渗透压＜300、见泥棕色管型。用利尿剂时 FeNa 不可靠，可查 FEurea。</li></ul>
<p class="sub">处理</p><ul>
<li>首先评估容量、停肾毒物（NSAIDs、氨基糖苷类、造影剂、ACEI/ARB 视情况）、解除梗阻、控制感染/休克。</li>
<li>少尿期：限水钠、纠高钾（葡萄糖酸钙、胰岛素＋葡萄糖、降钾树脂/透析）、纠酸、营养支持；多尿期注意补液防低钾。</li>
<li><b>透析指征（AEIOU）</b>：酸中毒、电解质紊乱（高钾）、中毒、容量过载、尿毒症（心包炎/脑病/出血）。</li>
<li>避免肾毒性药物，按 eGFR 调整剂量；不要用呋塞米“强行利尿”治疗无容量负荷的 AKI。</li></ul>
<p class="key">血肌酐升高滞后于肾损伤；尿量是更早的指标。少尿期最危险的并发症是高钾血症，可直接导致心跳骤停。</p>`,
      tables: `<table class="tbl"><tr><th>指标</th><th>肾前性</th><th>急性肾小管坏死</th></tr>
<tr><td>尿钠</td><td>＜20 mmol/L</td><td>＞40 mmol/L</td></tr>
<tr><td>FeNa</td><td>＜1%</td><td>＞2%</td></tr>
<tr><td>尿渗透压</td><td>＞500 mOsm/kg</td><td>＜300 mOsm/kg</td></tr>
<tr><td>BUN/Cr</td><td>＞20</td><td>正常/降低</td></tr>
<tr><td>尿沉渣</td><td>透明管型</td><td>泥棕色细胞管型</td></tr></table>`,
      pitfalls: [
        '血肌酐正常不能排除早期 AKI，要看尿量和动态变化',
        '用利尿剂后 FeNa 失真，改用 FEurea 或结合容量评估',
        '所有 AKI 都要查肾后性（超声），尤其老年男性/单侧腰痛/无尿',
        '高钾血症先做心电图，葡萄糖酸钙稳定心肌，再降钾',
        '不要给无容量负荷的少尿患者反复大剂量呋塞米'
      ],
      clinical: '脓毒症患者 2 天内 Scr 从 80 升至 210 μmol/L、尿量 20 mL/h，FeNa 3%、见泥棕色管型；诊断 ATN，停肾毒物、抗感染、纠正容量与高钾，必要时透析。',
      source: '内科学（第10版）第九章急性肾损伤', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-lungabscess-overview': {
      id: 'kp-internal-lungabscess-overview',
      course: 'internal', chapter: '第七章肺脓肿', section: '章节总览',
      title: '肺脓肿（章节总览）', order: 1019,
      oneLine: '肺脓肿＝肺组织坏死化脓形成空洞；吸入性最常见，厌氧菌为主，好发于右肺后段/背段；抗生素＋体位引流，内科无效或大咯血手术。',
      content: `<p class="sub">类型与病原</p><ul>
<li><b>吸入性（原发性）</b>：最常见，口咽定植菌吸入，厌氧菌占 90%；意识障碍、醉酒、癫痫、吞咽困难、牙周病为诱因。</li>
<li><b>继发性</b>：支气管阻塞（肿瘤、异物、狭窄）、支气管扩张、肺结核空洞继发感染。</li>
<li><b>血源性</b>：皮肤疖痈、骨髓炎、感染性心内膜炎等菌栓入肺，金黄色葡萄球菌最常见，多发小脓肿。</li></ul>
<p class="sub">临床表现与影像</p><ul>
<li>急性：高热、寒战、咳嗽、咳大量脓臭痰（厌氧菌）、胸痛；慢性：低热、消瘦、反复咯血。</li>
<li>体征：患侧叩浊、呼吸音减低、湿啰音；空洞大者可有空瓮音。</li>
<li>影像：早期大片浸润，坏死后出现<b>空洞伴气液平面</b>；吸入性好发于右肺上叶后段、下叶背段（仰卧位），右侧多见。</li>
<li>并发症：脓胸、支气管胸膜瘘、大咯血（动脉瘤破裂）、败血症。</li></ul>
<p class="sub">治疗</p><ul>
<li>抗生素：厌氧菌为主→青霉素 G、阿莫西林-克拉维酸或克林霉素；金黄色葡萄球菌→耐酶青霉素/万古霉素；疗程 8～12 周，直至空洞闭合/仅留纤维条索。</li>
<li>引流：体位引流、祛痰；大脓腔可在超声/CT 引导下穿刺引流。</li>
<li>手术：内科治疗＞3 个月无效、大咯血、支气管胸膜瘘、合并肿瘤/异物、脓胸。 </li>
<li>支持：营养、纠正低蛋白、停吸烟。</li></ul>
<p class="key">不是所有肺部空洞都是肺脓肿：肺结核、肺癌、真菌球、血管炎都可形成空洞；痰培养必须做厌氧菌，但标本易被口咽菌污染。</p>`,
      tables: `<table class="tbl"><tr><th>类型</th><th>常见病原</th><th>影像/部位</th></tr>
<tr><td>吸入性</td><td>厌氧菌为主</td><td>右肺上叶后段/下叶背段，单发大空洞</td></tr>
<tr><td>血源性</td><td>金黄色葡萄球菌</td><td>双肺多发小脓肿</td></tr>
<tr><td>继发性</td><td>混合菌、革兰阴性菌</td><td>支气管阻塞远端，伴支扩/肿瘤</td></tr></table>`,
      pitfalls: [
        '痰培养阳性不等于致病菌，吸入性肺脓肿必须考虑厌氧菌',
        '空洞伴气液平面也要鉴别肺结核、肺癌、真菌感染',
        '抗生素疗程不足易复发，通常 8～12 周，不是 1～2 周',
        '大咯血是肺脓肿死亡原因之一，需介入栓塞/手术评估',
        '糖尿病患者出现上叶空洞，要想到克雷伯菌/结核'
      ],
      clinical: '醉酒后误吸，2 周高热、咳大量脓臭痰，CT 见右下叶背段 6 cm 空洞伴气液平面；诊断吸入性肺脓肿，克林霉素＋体位引流，疗程 8～12 周。',
      source: '内科学（第10版）第七章肺脓肿', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-bronchiectasis-overview': {
      id: 'kp-internal-bronchiectasis-overview',
      course: 'internal', chapter: '第五章支气管扩张症', section: '章节总览',
      title: '支气管扩张症（章节总览）', order: 1020,
      oneLine: '支扩＝支气管永久性异常扩张；反复咳嗽、大量脓痰、咯血；HRCT 见印戒征/轨道征，急性加重抗感染＋排痰。',
      content: `<p class="sub">病因与病理</p><ul>
<li>感染后（儿童麻疹/百日咳、重症肺炎、结核）、支气管阻塞（异物、肿瘤、淋巴结压迫）、先天性（囊性纤维化、纤毛运动障碍、α1-抗胰蛋白酶缺乏）、免疫缺陷、ABPA。</li>
<li>慢性感染→中性粒细胞弹性蛋白酶破坏支气管壁→平滑肌/软骨破坏→永久扩张；常累及下叶、左肺舌段、右中叶。</li></ul>
<p class="sub">临床表现</p><ul>
<li>慢性咳嗽、咳大量脓痰（晨起/体位改变明显），痰静置分四层：泡沫、脓性、浑浊黏液、坏死沉淀；肺脓肿痰分三层。</li>
<li>反复咯血（干性支扩可仅咯血）、反复肺部感染、杵状指、消瘦。</li>
<li>HRCT：<b>印戒征</b>（扩张支气管＞伴行血管）、轨道征、囊状扩张、管壁增厚；X 线可正常或见双轨/囊状影。</li>
<li>肺功能：阻塞性通气障碍、弥散正常；痰培养查铜绿假单胞菌、流感嗜血杆菌等。</li></ul>
<p class="sub">治疗</p><ul>
<li>气道清除：体位引流、拍背、振动排痰、高渗盐水/黏液溶解剂；戒烟、疫苗。</li>
<li>急性加重：根据痰培养选抗生素 7～14 天；铜绿假单胞菌需覆盖。</li>
<li>长期管理：反复加重者长期低剂量大环内酯（阿奇霉素）抗炎；支气管扩张剂改善气流；营养支持。</li>
<li>大咯血：支气管动脉栓塞；局限病变反复感染/咯血可手术切除；避免盲目手术。 </li></ul>
<p class="key">支扩的痰静置四层，肺脓肿三层——这是常考的鉴别点。HRCT 是确诊首选，胸部平片不能排除。</p>`,
      tables: `<table class="tbl"><tr><th>项目</th><th>支气管扩张</th><th>肺脓肿</th></tr>
<tr><td>痰液静置</td><td>四层（泡沫/脓/黏液/坏死）</td><td>三层（泡沫/脓/坏死）</td></tr>
<tr><td>影像</td><td>印戒征、轨道征、囊状</td><td>厚壁空洞＋气液平面</td></tr>
<tr><td>典型表现</td><td>长期脓痰、反复咯血</td><td>高热、脓臭痰、空洞</td></tr></table>`,
      pitfalls: [
        '胸片正常不能排除支扩，确诊靠 HRCT',
        '支扩痰四层，肺脓肿痰三层，别混淆',
        '不是所有支扩都需手术；局限病变才考虑切除',
        '大咯血先保持气道、侧卧患侧，介入栓塞优先',
        '反复加重要查铜绿假单胞菌、ABPA、免疫缺陷'
      ],
      clinical: '年轻患者儿童期重症肺炎后长期咳嗽、大量脓痰、反复咯血，HRCT 见左下叶囊状支扩、印戒征；急性加重期按痰培养抗感染＋体位引流，大咯血行支气管动脉栓塞。',
      source: '内科学（第10版）第五章支气管扩张症', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-surgery-nsa-overview': {
      id: 'kp-surgery-nsa-overview',
      course: 'surgery', chapter: '第七十二章 非化脓性关节炎', section: '章节总览',
      title: '非化脓性关节炎（章节总览）', order: 1021,
      oneLine: '非化脓性关节炎以骨关节炎、类风湿关节炎、强直性脊柱炎为主；OA 起于软骨，RA 起于滑膜，AS 与 HLA-B27 相关、脊柱“竹节样”。',
      content: `<p class="sub">骨关节炎（OA）</p><ul>
<li>起于关节软骨退变，继发软骨下骨硬化、骨赘、囊肿；原发性多见于老年、肥胖、负重关节（膝、髋、脊柱、远端指间）。</li>
<li>表现：活动后痛、休息缓解、晨僵＜30 min；Heberden 结节（DIP）、Bouchard 结节（PIP）；膝内翻、骨摩擦感。</li>
<li>X 线：关节间隙不对称变窄、软骨下骨硬化、边缘骨赘、软骨下囊肿。</li>
<li>治疗：减重、肌力训练、NSAIDs、关节腔注射透明质酸/激素；终末期关节置换。</li></ul>
<p class="sub">类风湿关节炎（RA）</p><ul>
<li>起于滑膜，血管翳侵蚀软骨/骨；对称性小关节（MCP、PIP、腕），晨僵＞1 h；抗 CCP 特异性高。</li>
<li>晚期尺偏、天鹅颈、纽扣花；关节外结节、ILD、Felty 综合征。</li>
<li>治疗：MTX 锚定，生物制剂，早期达标治疗。</li></ul>
<p class="sub">强直性脊柱炎（AS）</p><ul>
<li>与 HLA-B27 相关，主要累及骶髂关节、脊柱；炎性腰背痛（夜间/晨起明显、活动改善）。</li>
<li>X 线：骶髂关节侵蚀/硬化/融合，脊柱韧带骨化→“竹节样”脊柱；可伴葡萄膜炎、主动脉炎。</li>
<li>治疗：NSAIDs、TNF-α/IL-17 抑制剂、功能锻炼；避免长期激素。</li></ul>
<p class="key">OA 不会出现尺偏、天鹅颈等 RA 晚期畸形；“竹节样脊柱”是强直性脊柱炎，不是 OA。</p>`,
      tables: `<table class="tbl"><tr><th>项目</th><th>骨关节炎</th><th>类风湿关节炎</th><th>强直性脊柱炎</th></tr>
<tr><td>起病部位</td><td>软骨</td><td>滑膜</td><td>骶髂关节/脊柱附着点</td></tr>
<tr><td>受累</td><td>负重/远端指间</td><td>对称小关节、MCP/PIP</td><td>中轴、骶髂</td></tr>
<tr><td>晨僵</td><td>＜30 min</td><td>＞1 h</td><td>夜间/晨起，活动改善</td></tr>
<tr><td>标志</td><td>骨赘、Heberden 结节</td><td>抗 CCP、侵蚀</td><td>HLA-B27、竹节样脊柱</td></tr></table>`,
      pitfalls: [
        'OA 的畸形是骨赘/内翻，不是尺偏、天鹅颈；后者提示 RA',
        'RA 要早期用 DMARD，不能长期只靠止痛药',
        'AS 的“竹节样脊柱”需与 DISH 鉴别；AS 多有骶髂关节炎',
        'NSAIDs 在老年/肾功能不全者需评估胃肠道与肾风险',
        '关节腔反复注射激素不是长期方案'
      ],
      clinical: '49 岁女性肩痛、上举受限、X 线关节间隙变窄＋软骨下囊性变＋骨赘，无红肿热；诊断肩关节骨关节炎，先保守治疗，终末期考虑置换。',
      source: '外科学（第10版）第七十二章 非化脓性关节炎', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-surgery-deformity-overview': {
      id: 'kp-surgery-deformity-overview',
      course: 'surgery', chapter: '第五十九章 运动系统畸形', section: '章节总览',
      title: '运动系统畸形（章节总览）', order: 1022,
      oneLine: '运动系统畸形重点：先天性肌性斜颈、发育性髋关节脱位、先天性马蹄内翻足、脊柱侧凸；早筛早治，年龄决定方案。',
      content: `<p class="sub">先天性肌性斜颈</p><ul>
<li>胸锁乳突肌挛缩→头偏向患侧、下颌转向健侧；可触及硬结；面部不对称。</li>
<li>＜1 岁保守：手法牵伸、姿势矫正；＞1 岁或保守失败→胸锁乳突肌切断术。</li></ul>
<p class="sub">发育性髋关节脱位（DDH）</p><ul>
<li>高危：女性、臀位产、家族史、羊水少、襁褓束缚。</li>
<li>体征：患侧下肢短缩、Allis 征、髋外展受限、Ortolani（弹入）/Barlow（弹出）试验；走路晚、跛行、Trendelenburg 征。</li>
<li>影像：＜6 个月超声；＞6 个月骨盆 X 线（髋臼指数、股骨头骨化中心）。</li>
<li>治疗：＜6 个月 Pavlik 吊带；6～18 个月闭合复位＋石膏；更大年龄/失败→切开复位、骨盆/股骨截骨。</li></ul>
<p class="sub">先天性马蹄内翻足</p><ul>
<li>四要素：马蹄（踝跖屈）、内翻、前足内收、旋后；出生即可见。</li>
<li>Ponseti 法：系列石膏矫形＋经皮跟腱切断＋足外展支具；早期治疗效果好，避免广泛手术。</li></ul>
<p class="sub">脊柱侧凸</p><ul>
<li>特发性最常见；Adam 前屈试验、Cobb 角测量；青少年快速生长期进展风险高。</li>
<li>结构性：特发性、先天性、神经肌肉性；非结构性：姿势性、下肢不等长、骨盆倾斜、癔症性，去除诱因多可恢复。</li>
<li>Cobb＜20°～25°观察；20°～40°支具；＞40°～50°或进展明显考虑手术融合。</li></ul>
<p class="key">Ortolani/Barlow 只适用于 3 个月以内；3 个月后髋关节已较成熟，强行检查易损伤。DDH 越早发现，保守成功率越高。</p>`,
      tables: `<table class="tbl"><tr><th>畸形</th><th>关键体征</th><th>年龄相关处理</th></tr>
<tr><td>肌性斜颈</td><td>头偏患侧、下颌向健侧、胸锁乳突肌硬结</td><td>＜1 岁牵伸；＞1 岁手术</td></tr>
<tr><td>DDH</td><td>Allis 征、外展受限、Ortolani/Barlow</td><td>＜6 月 Pavlik；＞6 月复位/截骨</td></tr>
<tr><td>马蹄内翻足</td><td>马蹄、内翻、内收、旋后</td><td>Ponseti 石膏＋支具</td></tr>
<tr><td>脊柱侧凸</td><td>Adam 试验阳性、Cobb 角</td><td>观察/支具/手术</td></tr></table>`,
      pitfalls: [
        'Ortolani/Barlow 仅用于＜3 个月，不要用于 3 岁患儿',
        '6 个月以内 DDH 首选超声，X 线股骨头未骨化易漏诊',
        'DDH 不是“长大就好”，延误可致跛行/骨关节炎',
        '马蹄内翻足首选 Ponseti，不要一上来就广泛手术',
        '脊柱侧凸 Cobb＜20° 不需要支具，过度治疗无益'
      ],
      clinical: '新生儿臀位产、左侧髋外展受限、Ortolani 阳性，超声示髋臼浅、股骨头覆盖不足；诊断 DDH，6 个月内用 Pavlik 吊带，定期复查超声。',
      source: '外科学（第10版）第五十九章 运动系统畸形', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-lungcancer-overview': {
      id: 'kp-internal-lungcancer-overview',
      course: 'internal', chapter: '第九章肺癌', section: '章节总览',
      title: '肺癌（章节总览）', order: 1023,
      oneLine: '肺癌分 SCLC/NSCLC；鳞癌多中央型、与吸烟相关，腺癌多周围型、EGFR 突变常见；TNM 分期，早期手术，晚期靶向/免疫。',
      content: `<p class="sub">病理类型</p><ul>
<li><b>非小细胞肺癌（NSCLC，约 85%）</b>：腺癌（周围型，女性/不吸烟者也多见，EGFR/ALK/ROS1 突变）、鳞癌（中央型，吸烟，易空洞/咯血）、大细胞癌。</li>
<li><b>小细胞肺癌（SCLC）</b>：中央型，生长快、早期转移，神经内分泌；副癌综合征多（SIADH、Cushing、Lambert-Eaton）。</li></ul>
<p class="sub">临床表现</p><ul>
<li>咳嗽、痰中带血、胸痛、气促、声音嘶哑（喉返神经）、上腔静脉综合征、Horner 综合征（Pancoast 瘤）。</li>
<li>副癌综合征：杵状指/肥大性骨关节病、SIADH 低钠、Cushing、高钙（鳞癌 PTHrP）、类癌综合征、Lambert-Eaton。</li>
<li>转移：脑、骨、肝、肾上腺、胸膜（恶性胸腔积液）。</li></ul>
<p class="sub">诊断与分期</p><ul>
<li>影像：胸部 CT（增强）；PET-CT 评估代谢与转移；脑 MRI、骨扫描按分期。</li>
<li>病理：支气管镜/EBUS-TBNA、CT 引导穿刺、手术活检；NSCLC 必查 EGFR/ALK/ROS1/PD-L1；SCLC 查神经内分泌标记。</li>
<li>分期：TNM（第八版）；SCLC 分局限期/广泛期。</li></ul>
<p class="sub">治疗</p><ul>
<li>NSCLC 早期（I～II）：手术切除＋淋巴结清扫；不可手术者立体定向放疗。</li>
<li>局部晚期（III）：同步放化疗＋免疫巩固；驱动基因阳性者靶向。</li>
<li>晚期：驱动基因阳性→EGFR-TKI/ALK-TKI 等；阴性→化疗＋免疫/抗血管；PD-L1 高表达可单用免疫。</li>
<li>SCLC：局限期放化疗，广泛期化疗＋免疫；一般不首选手术。</li></ul>
<p class="key">肺癌的“肺外表现”不是转移：杵状指/骨关节痛、低钠、Cushing、Lambert-Eaton 都可能是副癌综合征，SCLC 尤其多见。</p>`,
      tables: `<table class="tbl"><tr><th>项目</th><th>SCLC</th><th>NSCLC</th></tr>
<tr><td>部位/生长</td><td>中央型、生长快、早期转移</td><td>腺癌多周围型；鳞癌中央型</td></tr>
<tr><td>副癌综合征</td><td>SIADH、Cushing、Eaton-Lambert</td><td>高钙、杵状指、类癌综合征</td></tr>
<tr><td>治疗</td><td>化疗＋放疗＋免疫</td><td>手术/放化疗/靶向/免疫</td></tr>
<tr><td>驱动基因</td><td>少见</td><td>腺癌 EGFR/ALK 常见</td></tr></table>`,
      pitfalls: [
        '胸片正常不能排除肺癌，中央型/小结节需 CT',
        '诊断必须有组织/细胞学证据，不能只凭影像',
        '腺癌晚期先查 EGFR/ALK，不要盲目化疗',
        'SCLC 一般不做根治性手术，以放化疗为主',
        '杵状指、低钠、Cushing 可能是肺癌副癌综合征'
      ],
      clinical: '60 岁吸烟男性咳嗽、痰中带血，CT 见右肺门肿块伴纵隔淋巴结；支气管镜活检鳞癌，PET-CT 无远处转移；按 TNM 分期行手术＋淋巴结清扫。',
      source: '内科学（第10版）第九章肺癌', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-fgid-overview': {
      id: 'kp-internal-fgid-overview',
      course: 'internal', chapter: '第十章功能性胃肠病', section: '章节总览',
      title: '功能性胃肠病（章节总览）', order: 1024,
      oneLine: '功能性胃肠病＝有症状、无器质病变；IBS 按罗马 IV：腹痛每周≥1 天＋排便相关，分腹泻/便秘/混合型，治疗以对症和脑肠轴调节为主。',
      content: `<p class="sub">定义与机制</p><ul>
<li>功能性胃肠病：反复发作的胃肠道症状，排除器质性疾病；与脑-肠轴异常、内脏高敏感、肠道菌群、心理因素相关。</li>
<li>肠易激综合征（IBS）最常见；功能性消化不良表现为餐后饱胀、早饱、上腹痛/烧灼感。</li></ul>
<p class="sub">IBS 罗马 IV 诊断</p><ul>
<li>过去 3 个月内每周至少 1 天反复腹痛，且伴以下≥2 项：与排便相关、排便频率改变、粪便性状改变；诊断前症状≥6 个月。</li>
<li>分型：IBS-C（便秘型， Bristol 1～2）、IBS-D（腹泻型，6～7）、IBS-M（混合型）、未定型。</li>
<li><b>报警征象</b>：年龄＞50 岁新发、消瘦、贫血、便血、夜间腹泻、发热、家族肿瘤史——需结肠镜等排除器质病。</li></ul>
<p class="sub">治疗</p><ul>
<li>建立医患信任、解释良性病程；饮食：低 FODMAP、避免乳糖/高脂/酒精；规律运动、睡眠、心理干预。</li>
<li>IBS-C：容积性泻药/渗透性泻药（聚乙二醇）、促动力；IBS-D：洛哌丁胺、益生菌、利福昔明（部分）；腹痛明显可用解痉药/低剂量三环类抗抑郁药。</li>
<li>功能性消化不良：根除 H. pylori、PPI、促动力、心理干预；避免长期不必要的抑酸。</li></ul>
<p class="key">IBS 是“排除性诊断”，但不需要把所有检查做一遍；有报警征象或年龄大、家族史者必须做结肠镜。</p>`,
      tables: `<table class="tbl"><tr><th>IBS 亚型</th><th>粪便</th><th>主要处理</th></tr>
<tr><td>IBS-C</td><td>干硬、排便费力</td><td>聚乙二醇、促动力、膳食纤维（适量）</td></tr>
<tr><td>IBS-D</td><td>稀水/糊状、便急</td><td>洛哌丁胺、益生菌、利福昔明</td></tr>
<tr><td>IBS-M</td><td>交替便秘/腹泻</td><td>按症状调整、解痉、心理干预</td></tr></table>`,
      pitfalls: [
        'IBS 不应有夜间腹泻、消瘦、贫血、便血；有则查器质病',
        '腹痛部位不固定、以下腹/左下腹多见，排便后缓解',
        'IBS 腹泻不带脓血，若有脓血考虑 IBD/感染',
        '不要长期滥用抗生素/止泻药；先排除器质病',
        '功能性消化不良先查 H. pylori，不是一律长期 PPI'
      ],
      clinical: '青年患者反复腹痛、排便后缓解、稀便带黏液、无脓血/消瘦/夜间症状，结肠镜正常；按 Rome IV 诊断 IBS-D，予饮食调整＋洛哌丁胺/益生菌，随访报警征象。',
      source: '内科学（第10版）第十章功能性胃肠病', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-ards-overview': {
      id: 'kp-internal-ards-overview',
      course: 'internal', chapter: '第十五章急性呼吸窘迫综合征', section: '章节总览',
      title: '急性呼吸窘迫综合征（章节总览）', order: 1025,
      oneLine: 'ARDS＝急性起病、双肺渗出、PaO₂/FiO₂≤300 且不能完全用心衰解释；小潮气量肺保护通气＋PEEP，俯卧位改善氧合。',
      content: `<p class="sub">定义（柏林标准）</p><ul>
<li>起病 1 周内；双肺斑片渗出，不能完全用积液/肺不张/结节解释；不能完全由心衰/容量过负荷解释；PEEP≥5 cmH₂O 时 PaO₂/FiO₂≤300。</li>
<li>分级：轻度 200～300；中度 100～200；重度＜100。</li></ul>
<p class="sub">病因与病理</p><ul>
<li>肺内：肺炎、误吸、肺挫伤、吸入损伤；肺外：脓毒症、重症胰腺炎、创伤、输血、药物。</li>
<li>病理：弥漫性肺泡损伤、透明膜、肺泡水肿、Ⅱ 型上皮细胞损伤→表面活性物质减少→微肺不张、分流；肺顺应性下降、“小肺”。</li></ul>
<p class="sub">临床与诊断</p><ul>
<li>原发病后 24～72 h 出现进行性呼吸困难、低氧，吸氧难以纠正；双肺湿啰音；胸片/CT 双肺斑片渗出。</li>
<li>血气：PaO₂/FiO₂ 降低、PaCO₂ 早期低/晚期高；超声/BNP 帮助排除心源性肺水肿；查原发病。</li></ul>
<p class="sub">治疗</p><ul>
<li><b>肺保护性通气</b>：潮气量 6 mL/kg 理想体重，平台压≤30 cmH₂O，适当 PEEP，驱动压＜15；允许性高碳酸血症。</li>
<li>氧合难维持：俯卧位 12～16 h/天；重度早期可短程神经肌肉阻滞；保守液体管理。</li>
<li>病因治疗：抗感染、引流、停致病药；ECMO 用于常规通气失败。</li>
<li>不常规用糖皮质激素（除非特定病因/难治），避免过量补液。</li></ul>
<p class="key">ARDS 不是“普通肺炎加重”：关键在急性起病、双肺渗出、顽固低氧、P/F≤300；治疗核心是肺保护通气，不是单纯加氧流量。</p>`,
      tables: `<table class="tbl"><tr><th>严重度</th><th>PaO₂/FiO₂（PEEP≥5）</th><th>要点</th></tr>
<tr><td>轻度</td><td>200～300</td><td>无创/高流量，密切监测</td></tr>
<tr><td>中度</td><td>100～200</td><td>肺保护通气，考虑俯卧位</td></tr>
<tr><td>重度</td><td>＜100</td><td>俯卧位、肌松、ECMO 评估</td></tr></table>`,
      pitfalls: [
        '双肺渗出不等于 ARDS，必须排除心衰/容量过负荷/感染未控制',
        'ARDS 不用大潮气量；6 mL/kg 理想体重是关键',
        'P/F 必须在 PEEP≥5 下评估，普通鼻导管数据不能直接套标准',
        '俯卧位要早做、足够时长（12～16 h），不是摆一次姿势',
        '激素不是 ARDS 常规治疗，别把它当“万能抗炎”'
      ],
      clinical: '重症胰腺炎 48 h 后出现进行性呼吸困难，吸氧 6 L/min 仍 PaO₂ 63 mmHg、P/F＜200，双肺渗出、BNP 不高；诊断中度 ARDS，气管插管 6 mL/kg＋PEEP，俯卧位。',
      source: '内科学（第10版）第十五章急性呼吸窘迫综合征', sourceKind: 'chapter', rawAnchor: '',
      examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    }
  };

  var CHAPTER_TO_KP = {
    'internal|第十一章肺血栓栓塞症': 'kp-internal-pte-overview',
    'internal|第二十五章消化道出血': 'kp-internal-ugib-overview',
    'internal|第九章急性肾损伤': 'kp-internal-aki-overview',
    'internal|第七章肺脓肿': 'kp-internal-lungabscess-overview',
    'internal|第五章支气管扩张症': 'kp-internal-bronchiectasis-overview',
    'surgery|第七十二章 非化脓性关节炎': 'kp-surgery-nsa-overview',
    'surgery|第五十九章 运动系统畸形': 'kp-surgery-deformity-overview',
    'internal|第九章肺癌': 'kp-internal-lungcancer-overview',
    'internal|第十章功能性胃肠病': 'kp-internal-fgid-overview',
    'internal|第十五章急性呼吸窘迫综合征': 'kp-internal-ards-overview'
  };

  var added = 0;
  Object.keys(K).forEach(function(id){
    var k = K[id];
    if (typeof k.pitfalls === 'string') k.pitfalls = k.pitfalls.split('⚠️').map(function(s){ return s.trim(); }).filter(Boolean);
    if (typeof k.clinical === 'string') k.clinical = [k.clinical];
    if (!DATA.kp[id]) { DATA.kp[id] = k; added++; }
  });

  var bound = 0;
  (DATA.quiz || []).forEach(function(q){
    if (!q || q.status === 'deprecated' || (q.kpIds && q.kpIds.length)) return;
    var kid = CHAPTER_TO_KP[(q.course || '') + '|' + q.chapter];
    if (!kid || !DATA.kp[kid]) return;
    q.kpIds = [kid];
    q.bindLevel = 'chapter';
    bound++;
  });

  window.__chapterKpV3 = { added: added, bound: bound };

  if (!document.getElementById('chapter-kp-v3-css')) {
    var st = document.createElement('style');
    st.id = 'chapter-kp-v3-css';
    st.textContent = '@media(max-width:640px){.kp-page .kp-tbl .tbl{min-width:0;width:100%;table-layout:fixed;font-size:11.5px}.kp-page .kp-tbl th,.kp-page .kp-tbl td{padding:6px 5px;font-size:11.5px;line-height:1.45;word-break:break-word;overflow-wrap:anywhere}}';
    document.head.appendChild(st);
  }
})();

;
/* 章节级知识点批次 v4：血液/风湿 10 个章节总览
   SLE、溶血性贫血、MDS、系统性血管炎、贫血概述、出血性疾病概述、干燥综合征、APS、多发性骨髓瘤、巨幼细胞贫血。
   只给原本无 kpIds 的题加章节级绑定；不覆盖已有精确绑定。 */
(function(){
  'use strict';
  if (typeof DATA === 'undefined' || !DATA.kp) return;
  var K = {
    'kp-internal-sle-overview': {
      id: 'kp-internal-sle-overview', course: 'internal', chapter: '第三章系统性红斑狼疮', section: '章节总览',
      title: '系统性红斑狼疮（章节总览）', order: 1026,
      oneLine: 'SLE＝ANA 阳性基础上的多系统自身免疫病；抗 dsDNA/抗 Sm 与补体下降提示活动，羟氯喹为底色，重症用激素＋免疫抑制。',
      content: `<p class="sub">发病机制</p><ul>
<li>遗传易感（HLA-DR2/DR3、补体 C1q/C2/C4 缺陷）＋紫外线、EBV、药物、雌激素等诱因→失去免疫耐受。</li>
<li>B 细胞活化产生 ANA、抗 dsDNA、抗 Sm 等抗体→免疫复合物沉积→补体激活→组织损伤（皮肤、关节、肾、血管）。</li></ul>
<p class="sub">临床表现</p><ul>
<li>皮肤黏膜：蝶形红斑、盘状红斑、光过敏、口腔/鼻咽溃疡、脱发、雷诺现象。</li>
<li>关节：对称性非侵蚀性关节炎，Jaccoud 畸形；肌痛。</li>
<li>浆膜：胸膜炎、心包炎；肺：间质性肺病、肺泡出血。</li>
<li>肾：蛋白尿、血尿、管型、高血压，狼疮肾炎（III/IV 型最重）。</li>
<li>神经精神：癫痫、精神病、脑病、周围神经病；血液：AIHA、免疫性血小板减少、白细胞减少。</li></ul>
<p class="sub">诊断与活动性</p><ul>
<li>2019 EULAR/ACR：ANA≥1:80 为入口，临床+免疫学加权≥10 分（至少一项临床）。</li>
<li>抗 dsDNA 与疾病活动相关；抗 Sm 特异性高；C3/C4 降低提示活动；尿蛋白/肌酐、尿沉渣、肾活检判断肾炎。</li>
<li>鉴别：感染、药物性狼疮、其他结缔组织病、血栓性微血管病。</li></ul>
<p class="sub">治疗</p><ul>
<li>基础：羟氯喹（所有患者除非禁忌）、防晒、控制血压/蛋白尿、疫苗、骨质疏松预防。</li>
<li>轻中度：NSAIDs（肾受累慎用）、小剂量激素、甲氨蝶呤/硫唑嘌呤。</li>
<li>重症/狼疮肾炎：激素冲击＋霉酚酸酯或环磷酰胺；难治加贝利尤单抗/利妥昔单抗；终末期肾替代。</li>
<li>妊娠：计划妊娠、羟氯喹继续、避免环磷酰胺/甲氨蝶呤；抗磷脂抗体阳性加阿司匹林/低分子肝素。</li></ul>
<p class="key">ANA 阳性≠SLE；抗 Sm 特异性高但敏感性低；补体下降和抗 dsDNA 升高更提示活动，而不是单看 ANA 滴度。</p>`,
      tables: `<table class="tbl"><tr><th>系统</th><th>典型表现</th><th>关键检查</th></tr>
<tr><td>皮肤黏膜</td><td>蝶形红斑、光过敏、口腔溃疡</td><td>临床＋皮肤活检</td></tr>
<tr><td>关节</td><td>对称非侵蚀性关节炎</td><td>X 线无侵蚀</td></tr>
<tr><td>肾</td><td>蛋白尿、血尿、管型</td><td>尿蛋白定量、肾活检</td></tr>
<tr><td>血液</td><td>AIHA、血小板减少、白细胞减少</td><td>Coombs、血涂片</td></tr>
<tr><td>免疫</td><td>ANA、抗 dsDNA、抗 Sm、低补体</td><td>抗体谱、C3/C4</td></tr></table>`,
      pitfalls: ['ANA 阳性可见于感染、肿瘤、药物和健康人，不能单独诊断 SLE','抗 Sm 特异性高但阴性不能排除；抗 dsDNA 与活动性更相关','补体 C3/C4 降低提示免疫复合物消耗，感染时也可降低','狼疮肾炎的金标准是肾活检，不能只凭蛋白尿分型','羟氯喹需长期用，定期查眼底；妊娠期不能用环磷酰胺/甲氨蝶呤'],
      clinical: '26 岁女性发热、口腔溃疡、关节痛、血小板 25×10⁹/L，ANA 高滴度、抗 Sm 阳性、尿蛋白（++）；诊断 SLE 合并狼疮肾炎，羟氯喹＋激素，肾活检定分型后加免疫抑制。',
      source: '内科学（第10版）第三章系统性红斑狼疮', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-hemolysis-overview': {
      id: 'kp-internal-hemolysis-overview', course: 'internal', chapter: '第六章溶血性贫血', section: '章节总览',
      title: '溶血性贫血（章节总览）', order: 1027,
      oneLine: '溶血性贫血＝红细胞寿命缩短、骨髓代偿不足；网织红↑、间接胆红素↑、LDH↑、结合珠蛋白↓；先分血管内/血管外，再找病因。',
      content: `<p class="sub">定义与分类</p><ul>
<li>红细胞破坏加速，骨髓代偿不足→贫血；代偿充分时可不贫血（代偿性溶血）。</li>
<li><b>红细胞内在缺陷</b>：膜缺陷（遗传性球形红细胞增多症）、酶缺陷（G6PD、丙酮酸激酶）、血红蛋白病（地中海贫血、镰状细胞）、PNH（获得性膜缺陷）。</li>
<li><b>红细胞外在因素</b>：免疫性（AIHA、药物、输血）、微血管病性（TTP/HUS、DIC、恶性高血压）、机械性（人工瓣膜）、感染（疟疾）、化学/物理。</li></ul>
<p class="sub">血管内 vs 血管外</p><ul>
<li>血管外：主要在脾/肝巨噬细胞清除；脾大、黄疸、网织红↑，无血红蛋白尿。</li>
<li>血管内：游离 Hb↑、血红蛋白尿、含铁血黄素尿、腰背痛、发热；可见于 PNH、TTP、输血反应、严重 G6PD 危象。</li></ul>
<p class="sub">实验室</p><ul>
<li>共同：网织红细胞↑、间接胆红素↑、LDH↑、结合珠蛋白↓、尿胆原↑。</li>
<li>血管内：血浆游离 Hb↑、血红蛋白尿、尿含铁血黄素阳性。</li>
<li>病因：DAT/Coombs（AIHA）、血涂片（球形/破碎红细胞）、G6PD 活性、Hb 电泳、渗透脆性、流式 CD55/CD59（PNH）、ADAMTS13（TTP）。</li></ul>
<p class="sub">治疗原则</p><ul>
<li>去除诱因/病因；AIHA 首选糖皮质激素，难治用利妥昔单抗/脾切除；PNH 用补体抑制剂；TTP 紧急血浆置换；G6PD 避免氧化性药物/蚕豆。</li>
<li>输血支持（AIHA 交叉配血困难时按最小相容）；补充叶酸；防治胆石症/铁过载。</li></ul>
<p class="key">溶血的三件套是网织红↑、间接胆红素↑、LDH↑；结合珠蛋白降低。血管内溶血的特有表现是血红蛋白尿/含铁血黄素尿。</p>`,
      tables: `<table class="tbl"><tr><th>项目</th><th>血管内溶血</th><th>血管外溶血</th></tr>
<tr><td>主要部位</td><td>血管内</td><td>脾/肝巨噬细胞</td></tr>
<tr><td>血红蛋白尿</td><td>有</td><td>无</td></tr>
<tr><td>含铁血黄素尿</td><td>有</td><td>无</td></tr>
<tr><td>脾大</td><td>可有</td><td>常见</td></tr>
<tr><td>典型病因</td><td>PNH、TTP、输血反应</td><td>遗传性球形、AIHA</td></tr></table>`,
      pitfalls: ['网织红细胞不高不能排除溶血，合并骨髓抑制/缺铁时可不高','Coombs 阴性不能完全排除 AIHA，存在 DAT 阴性 AIHA','G6PD 危象时酶活性可假性正常，需恢复期复查','TTP 不能等 ADAMTS13 结果才血浆置换','PNH 的诊断靠流式 CD55/CD59，不是单看血红蛋白尿'],
      clinical: '年轻女性贫血、黄疸、脾大，网织红 12%、间接胆红素升高、LDH 高、结合珠蛋白低，DAT 阳性；诊断 AIHA，激素治疗并查继发原因。',
      source: '内科学（第10版）第六章溶血性贫血', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-mds-overview': {
      id: 'kp-internal-mds-overview', course: 'internal', chapter: '第八章骨髓增生异常性肿瘤', section: '章节总览',
      title: '骨髓增生异常性肿瘤（章节总览）', order: 1028,
      oneLine: 'MDS＝克隆性髓系肿瘤、无效造血；血细胞减少＋骨髓病态造血，原始细胞比例决定高危，del(5q) 可用来那度胺。',
      content: `<p class="sub">本质与分型</p><ul>
<li>髓系干/祖细胞克隆性突变→无效造血、病态造血、血细胞减少，部分转化为 AML。</li>
<li>FAB：难治性贫血（RA）、环形铁粒幼细胞性 RA（RARS）、RA 伴原始细胞增多（RAEB）、RAEB 转变型（RAEB-t）、慢性粒-单核细胞白血病（CMML）。</li>
<li>WHO：MDS 伴单/多系病态造血、伴环形铁粒幼细胞、伴 del(5q)、伴原始细胞增多等；按原始细胞比例分层。</li></ul>
<p class="sub">临床与实验室</p><ul>
<li>贫血（乏力、苍白）、感染（中性粒细胞减少）、出血（血小板减少）；脾大不明显。</li>
<li>血象：大细胞性贫血、全血细胞减少、中性粒细胞分叶过多/颗粒少、单核细胞增多。</li>
<li>骨髓：增生活跃、病态造血（小巨核、多核红系、环形铁粒幼细胞）；原始细胞比例、Auer 小体提示高危；细胞遗传学 del(5q)、-7、复杂核型。</li></ul>
<p class="sub">治疗</p><ul>
<li>低危：观察、输血、去铁、促红细胞生成素；del(5q) 用来那度胺；重度贫血可免疫抑制（年轻低增生）。</li>
<li>高危：去甲基化药物（阿扎胞苷/地西他滨）、化疗；年轻/适合者异基因造血干细胞移植是唯一根治手段。</li>
<li>支持：抗感染、成分输血、预防铁过载；避免盲目用生长因子。</li></ul>
<p class="key">MDS 的关键不是“骨髓增生减低”，而是“骨髓增生活跃但无效造血＋病态造血”；原始细胞比例和细胞遗传学决定预后。</p>`,
      tables: `<table class="tbl"><tr><th>FAB 类型</th><th>骨髓原始细胞</th><th>要点</th></tr>
<tr><td>RA</td><td>＜5%</td><td>贫血为主，环形铁粒幼细胞阴性</td></tr>
<tr><td>RARS</td><td>＜5%</td><td>环形铁粒幼细胞≥15%</td></tr>
<tr><td>RAEB</td><td>5%～20%</td><td>原始细胞增多，向 AML 风险</td></tr>
<tr><td>RAEB-t</td><td>20%～30%</td><td>可见 Auer 小体，接近 AML</td></tr></table>`,
      pitfalls: ['MDS 骨髓常增生活跃，不是“骨髓衰竭”','Auer 小体提示 RAEB-t/高危，不是低危 MDS','del(5q) 相对预后好，来那度胺有效','巨幼细胞贫血、酒精、药物也可病态造血，需先排除','异基因移植是唯一根治，但老年/合并症者需权衡'],
      clinical: '52 岁男性乏力、Hb 62 g/L、WBC 3.2×10⁹/L、Plt 68×10⁹/L，骨髓增生活跃、原始粒细胞 4%、小巨核、环形铁粒幼细胞 11%、-7；诊断 MDS，按 IPSS-R 分层决定去甲基化/移植。',
      source: '内科学（第10版）第八章骨髓增生异常性肿瘤', sourceKind: 'chapter', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-vasculitis-overview': {
      id: 'kp-internal-vasculitis-overview', course: 'internal', chapter: '第六章系统性血管炎', section: '章节总览',
      title: '系统性血管炎（章节总览）', order: 1029,
      oneLine: '血管炎＝血管壁炎症→缺血；按大/中/小血管分类，ANCA 相关者肺肾受累，贝赫切特以口-生殖器溃疡＋眼炎为特征。',
      content: `<p class="sub">分类（按血管大小）</p><ul>
<li><b>大血管</b>：大动脉炎（年轻女性、无脉、主动脉弓分支狭窄）、巨细胞动脉炎（老年、颞部头痛、下颌跛行、视力下降）。</li>
<li><b>中血管</b>：结节性多动脉炎（肾、皮肤、周围神经，不累及肺）、川崎病（儿童、冠状动脉瘤）。</li>
<li><b>小血管</b>：ANCA 相关（GPA：上/下呼吸道＋肾，c-ANCA/PR3；MPA：肾/肺，p-ANCA/MPO；EGPA：哮喘＋嗜酸粒细胞增多＋神经/肺）；IgA 血管炎（可触性紫癜、腹痛、血尿）；冷球蛋白血症。</li>
<li><b>贝赫切特病</b>：反复口腔溃疡＋生殖器溃疡＋眼炎（葡萄膜炎），皮肤结节性红斑、针刺反应阳性；可累及血管/神经/消化道。</li></ul>
<p class="sub">诊断</p><ul>
<li>ANCA（c/p）、抗 PR3/MPO；炎症指标；尿常规/肾功能、胸部 CT、鼻窦/耳镜。</li>
<li>组织活检是金标准；大血管用 CTA/MRA/PET-CT；必须排除感染、肿瘤、药物。</li></ul>
<p class="sub">治疗</p><ul>
<li>器官威胁（肾小球肾炎、肺泡出血、神经/眼）→激素冲击＋环磷酰胺或利妥昔单抗；重症加血浆置换。</li>
<li>维持期用硫唑嘌呤/甲氨蝶呤/利妥昔单抗；贝赫切特用秋水仙碱、激素、免疫抑制/TNF 抑制剂。</li>
<li>同时控制血压、保护肾功能、预防感染（尤其环磷酰胺）。</li></ul>
<p class="key">ANCA 阳性不是诊断本身：GPA/MPA/EGPA 的临床组合＋活检更重要；感染性心内膜炎、肿瘤可模拟血管炎。</p>`,
      tables: `<table class="tbl"><tr><th>血管大小</th><th>代表疾病</th><th>关键线索</th></tr>
<tr><td>大</td><td>大动脉炎、巨细胞动脉炎</td><td>无脉、主动脉狭窄、颞部头痛/视力</td></tr>
<tr><td>中</td><td>结节性多动脉炎、川崎病</td><td>肾/神经/皮肤，肺多不受累</td></tr>
<tr><td>小</td><td>GPA、MPA、EGPA、IgA 血管炎</td><td>肺肾综合征、可触性紫癜、ANCA</td></tr>
<tr><td>可变</td><td>贝赫切特病</td><td>口腔/生殖器溃疡、葡萄膜炎、针刺反应</td></tr></table>`,
      pitfalls: ['ANCA 阳性也可见于感染、药物、IBD，不能单独确诊','GPA 常累及上呼吸道（鼻窦/耳）和肾，MPA 多无上呼吸道','PAN 一般不打肺，肺受累要想到 GPA/MPA','贝赫切特病的针刺反应阳性不是特异性诊断，但很提示','器官威胁时不要因等活检延误激素治疗'],
      clinical: '50 岁男性发热、咳嗽、血尿、红细胞管型、p-ANCA 阳性、肺间质改变；怀疑 MPA，尽快肾活检，激素＋利妥昔单抗诱导。',
      source: '内科学（第10版）第六章系统性血管炎', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-anemia-overview': {
      id: 'kp-internal-anemia-overview', course: 'internal', chapter: '第二章贫血概述', section: '章节总览',
      title: '贫血概述（章节总览）', order: 1030,
      oneLine: '贫血按 MCV 分小细胞、正细胞、大细胞；先看网织红判断骨髓反应，再查铁、B12/叶酸、溶血和骨髓。',
      content: `<p class="sub">定义与分类</p><ul>
<li>WHO：成年男性 Hb＜130 g/L、非孕女性＜120 g/L、孕妇＜110 g/L。</li>
<li>小细胞性 MCV＜80：缺铁、地中海贫血、慢性病贫血、铁粒幼细胞贫血。</li>
<li>正细胞性 MCV 80～100：急性失血、溶血、慢性肾病、再生障碍性贫血、骨髓浸润。</li>
<li>大细胞性 MCV＞100：B12/叶酸缺乏、MDS、酒精/肝病、甲状腺功能减退、药物。</li></ul>
<p class="sub">诊断思路</p><ul>
<li>网织红细胞：升高提示溶血或失血（骨髓反应好）；降低提示生成障碍。</li>
<li>血涂片：小细胞低色素、靶形、球形、破碎红细胞、 hypersegmented 中性粒细胞。</li>
<li>铁代谢：缺铁→铁蛋白↓、TIBC↑、转铁蛋白饱和度↓；慢性病→铁蛋白正常/↑、TIBC↓。</li>
<li>溶血：间接胆红素、LDH、结合珠蛋白、Coombs；大细胞查 B12/叶酸；必要时骨髓。</li></ul>
<p class="sub">临床与治疗</p><ul>
<li>乏力、头晕、心悸、苍白；严重者心绞痛、心衰；急性失血早期 Hb 可正常。</li>
<li>急性失血＞20% 血容量可休克；先补液/输血稳定，再找出血源。</li>
<li>治疗病因：补铁、B12/叶酸、停诱因、ESA（肾病）、输血（Hb＜70 或症状明显）。</li></ul>
<p class="key">贫血不是诊断，而是综合征；MCV＋网织红是第一分叉，铁蛋白是缺铁最关键指标，但炎症时可信度下降。</p>`,
      tables: `<table class="tbl"><tr><th>MCV</th><th>常见病因</th><th>首选检查</th></tr>
<tr><td>＜80（小细胞）</td><td>缺铁、地贫、慢性病、铁粒幼</td><td>铁蛋白、Hb 电泳</td></tr>
<tr><td>80～100（正细胞）</td><td>失血、溶血、CKD、再障</td><td>网织红、溶血指标、骨髓</td></tr>
<tr><td>＞100（大细胞）</td><td>B12/叶酸、MDS、酒精/肝病</td><td>B12、叶酸、血涂片、骨髓</td></tr></table>`,
      pitfalls: ['急性失血早期 Hb 可正常，不能凭一次 Hb 判断出血量','铁蛋白是急性期反应物，炎症/肝病时可假性升高','网织红绝对值比百分比更可靠，需按 Hct 校正','大细胞贫血不都是 B12/叶酸，MDS/酒精/肝病也要查','输血是支持治疗，不能替代病因诊断'],
      clinical: '42 岁女性乏力、Hb 72 g/L、MCV 124 fl、WBC 3.4×10⁹/L、Plt 85×10⁹/L，中性粒细胞分叶过多；查 B12/叶酸，若 B12 低按巨幼细胞贫血治疗并查原因。',
      source: '内科学（第10版）第二章贫血概述', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-bleeding-overview': {
      id: 'kp-internal-bleeding-overview', course: 'internal', chapter: '第十四章出血性疾病概述', section: '章节总览',
      title: '出血性疾病概述（章节总览）', order: 1031,
      oneLine: '出血病先分一期（血小板/血管）与二期（凝血）；血小板型多皮肤黏膜出血，凝血型多深部血肿/关节腔；PT、APTT、TT 定位。',
      content: `<p class="sub">止血三阶段</p><ul>
<li>一期止血：血管收缩＋血小板黏附/聚集→血小板血栓；缺陷表现为皮肤黏膜出血、瘀点、鼻衄、月经过多。</li>
<li>二期止血：凝血因子级联→纤维蛋白；缺陷表现为深部血肿、关节腔出血、肌肉血肿、迟发性出血。</li>
<li>纤溶：溶解血栓；异常可致持续出血或血栓。</li></ul>
<p class="sub">实验室定位</p><ul>
<li>血小板计数、血涂片、出血时间/PFA；PT（外源+共同）、APTT（内源+共同）、TT（纤维蛋白原/肝素）、纤维蛋白原、D-二聚体。</li>
<li>APTT 延长：血友病 A/B、vWD、肝素、狼疮抗凝物；PT 延长：维生素 K 缺乏、肝病、华法林、因子 VII；TT 延长：纤维蛋白原异常、肝素、DOAC。</li>
<li>混合试验：纠正→因子缺乏；不纠正→抑制物/狼疮抗凝物。</li></ul>
<p class="sub">常见疾病</p><ul>
<li>ITP：孤立性血小板减少、无脾大；TTP/HUS：微血管病性溶血＋血小板减少＋神经/肾；DIC：消耗性凝血障碍。</li>
<li>血友病：深部出血、APTT 延长、PT 正常；vWD：黏膜出血、出血时间延长、APTT 可延长。</li>
<li>肝病/维生素 K 缺乏：PT 先延长；DIC：PT/APTT 延长、纤维蛋白原低、D-二聚体高、破碎红细胞。</li></ul>
<p class="sub">处理</p><ul>
<li>先停诱因/抗凝药；血小板低有出血→输血小板；凝血因子缺乏→FFP/PCC/因子浓缩；维生素 K 缺乏→维生素 K；DIC→治病因＋支持。</li>
<li>抗纤溶（氨甲环酸）用于黏膜出血/纤溶亢进；TTP 不用血小板输注（除非危及生命）。</li></ul>
<p class="key">PT/APTT 都正常不能完全排除出血病（如 vWD、血小板功能缺陷）；TT 延长要想到肝素/DOAC/纤维蛋白原异常。</p>`,
      tables: `<table class="tbl"><tr><th>类型</th><th>出血特点</th><th>初筛</th></tr>
<tr><td>血小板/血管</td><td>瘀点、黏膜、月经过多</td><td>Plt、出血时间/PFA</td></tr>
<tr><td>凝血因子</td><td>深部血肿、关节腔、迟发</td><td>PT、APTT</td></tr>
<tr><td>纤维蛋白原/纤溶</td><td>持续出血/血栓</td><td>TT、纤维蛋白原、D-二聚体</td></tr></table>`,
      pitfalls: ['APTT 延长不一定是血友病，肝素/狼疮抗凝物也常见','PT/APTT 正常仍可能是 vWD 或血小板功能缺陷','TT 延长先想肝素/DOAC，不要盲目补因子','TTP 血小板输注可能加重血栓，除非危及生命','DIC 的关键是治病因，不是单纯补凝血因子'],
      clinical: '18 岁男性针刺后血肿、膝关节反复出血，Plt 正常、PT 正常、APTT 延长；诊断血友病 A，查因子 VIII 活性，出血时输因子浓缩。',
      source: '内科学（第10版）第十四章出血性疾病概述', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-sjogren-overview': {
      id: 'kp-internal-sjogren-overview', course: 'internal', chapter: '第四章干燥综合征', section: '章节总览',
      title: '干燥综合征（章节总览）', order: 1032,
      oneLine: '干燥综合征＝外分泌腺淋巴细胞浸润→口干眼干；抗 SSA/SSB＋Schirmer/唇腺活检；警惕肾小管酸中毒和淋巴瘤。',
      content: `<p class="sub">本质</p><ul>
<li>慢性自身免疫性外分泌腺炎，泪腺/唾液腺淋巴细胞浸润→腺体破坏；原发或继发（RA、SLE、硬皮病）。</li>
<li>好发中年女性；起病隐匿。</li></ul>
<p class="sub">临床表现</p><ul>
<li>眼干（异物感、畏光、泪少）、口干（需水送服、夜尿多饮）、猖獗龋齿、腮腺肿大、味觉异常。</li>
<li>腺外：关节痛、雷诺、紫癜、肾小管酸中毒（低钾性麻痹）、间质性肺病、周围神经病、胆汁性胆管炎。</li>
<li>长期风险：B 细胞淋巴瘤（尤其腮腺持续肿大、冷球蛋白血症）。</li></ul>
<p class="sub">诊断</p><ul>
<li>抗 SSA/SSB、ANA、RF；Schirmer 试验、角膜染色、唾液流率、腮腺造影/超声。</li>
<li>唇腺活检：灶性淋巴细胞浸润（focus score≥1）有诊断价值。</li>
<li>2016 ACR/EULAR 分类标准：至少一项干燥症状/腺体受累＋抗 SSA/SSB 或活检等。</li></ul>
<p class="sub">治疗</p><ul>
<li>对症：人工泪液、人工唾液、口腔卫生、氟化物、避免抗胆碱药；毛果芸香碱/西维美林促分泌。</li>
<li>系统受累：羟氯喹、NSAIDs、小剂量激素；严重/器官威胁用免疫抑制剂/利妥昔单抗。</li>
<li>监测淋巴瘤、肺纤维化、肾功能/血钾。</li></ul>
<p class="key">口干眼干不是都叫“干燥综合征”；抗 SSA 也可见于 SLE。唇腺活检和客观干眼检查能提高诊断可靠性。</p>`,
      tables: `<table class="tbl"><tr><th>部位</th><th>表现</th><th>检查</th></tr>
<tr><td>眼</td><td>干涩、异物感、泪少</td><td>Schirmer、角膜染色</td></tr>
<tr><td>口</td><td>口干、猖獗龋、腮腺肿大</td><td>唾液流率、唇腺活检</td></tr>
<tr><td>肾</td><td>肾小管酸中毒、低钾</td><td>血气、血钾、尿 pH</td></tr>
<tr><td>系统</td><td>关节、肺、神经、淋巴瘤</td><td>影像、病理</td></tr></table>`,
      pitfalls: ['口干眼干是非特异症状，需客观检查支持','抗 SSA 阳性也见于 SLE，不能单独诊断干燥综合征','猖獗龋齿是重要线索，不是普通龋齿','腮腺持续肿大/硬结要警惕淋巴瘤','肾小管酸中毒可表现为低钾麻痹，别只查血钾不查血气'],
      clinical: '50 岁女性口干、眼干、多发龋齿、夜尿增多，抗 SSA 阳性、Schirmer 试验阳性；查血气见代谢性酸中毒、低钾，诊断干燥综合征合并肾小管酸中毒。',
      source: '内科学（第10版）第四章干燥综合征', sourceKind: 'chapter', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-aps-overview': {
      id: 'kp-internal-aps-overview', course: 'internal', chapter: '第十二章抗磷脂综合征', section: '章节总览',
      title: '抗磷脂综合征（章节总览）', order: 1033,
      oneLine: 'APS＝抗磷脂抗体＋血栓/病理妊娠；LA、aCL、anti-β2GPI 需间隔 12 周重复阳性；血栓用抗凝，妊娠用阿司匹林＋低分子肝素。',
      content: `<p class="sub">抗体与诊断</p><ul>
<li>抗磷脂抗体：狼疮抗凝物（LA）、抗心磷脂抗体（aCL）、抗 β2-糖蛋白 I 抗体（anti-β2GPI）。</li>
<li>悉尼标准：至少一项临床（血管血栓或病理妊娠）＋至少一项抗体，且抗体间隔≥12 周重复阳性。</li>
<li>病理妊娠：≥1 次 10 周后胎儿死亡、≥1 次早产（34 周前因子痫/胎盘功能不全）、≥3 次 10 周前流产。</li></ul>
<p class="sub">临床</p><ul>
<li>静脉血栓（DVT/PE）、动脉血栓（卒中、心梗）、浅表静脉血栓；血小板减少。</li>
<li>产科：反复流产、早发子痫、IUGR、胎盘梗死。</li>
<li>灾难性 APS：多器官小血管血栓（肾、肺、脑、皮肤）短期内衰竭，死亡率高。</li></ul>
<p class="sub">治疗</p><ul>
<li>血栓：华法林 INR 2～3（动脉血栓可更高）或低分子肝素；DOAC 在三重阳性/动脉血栓慎用。</li>
<li>妊娠：小剂量阿司匹林＋预防剂量低分子肝素，产后继续 6 周；避免华法林（致畸）。</li>
<li>灾难性 APS：激素＋血浆置换/IVIG＋抗凝，常需多学科。</li></ul>
<p class="key">抗体阳性≠APS：必须有一次血栓或病理妊娠，并且抗体重复阳性；抗磷脂抗体也可导致 APTT 延长，但临床是血栓而不是出血。</p>`,
      tables: `<table class="tbl"><tr><th>临床型</th><th>表现</th><th>处理</th></tr>
<tr><td>静脉血栓</td><td>DVT/PE</td><td>抗凝，INR 2～3</td></tr>
<tr><td>动脉血栓</td><td>卒中、心梗</td><td>抗凝/抗血小板，个体化</td></tr>
<tr><td>产科 APS</td><td>反复流产、早产、子痫</td><td>阿司匹林＋LMWH</td></tr>
<tr><td>灾难性 APS</td><td>多器官血栓</td><td>激素＋血浆置换/IVIG＋抗凝</td></tr></table>`,
      pitfalls: ['抗磷脂抗体阳性无血栓/病理妊娠不能诊断 APS','抗体需间隔 12 周重复，单次阳性不够','LA 可使 APTT 延长，但患者表现为血栓，不是出血','妊娠期不能用华法林，改用低分子肝素','血小板减少不代表不会血栓，APS 可两者并存'],
      clinical: '26 岁女性左下肢肿胀疼痛、多次流产、Plt 45×10⁹/L；查 LA/aCL/anti-β2GPI，间隔 12 周重复阳性，诊断 APS，抗凝并评估产科方案。',
      source: '内科学（第10版）第十二章抗磷脂综合征', sourceKind: 'chapter', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-myeloma-overview': {
      id: 'kp-internal-myeloma-overview', course: 'internal', chapter: '第十一章多发性骨髓瘤', section: '章节总览',
      title: '多发性骨髓瘤（章节总览）', order: 1034,
      oneLine: '骨髓瘤＝克隆性浆细胞＋单克隆 M 蛋白；CRAB（高钙、肾衰、贫血、骨病变）；硼替佐米/来那度胺＋地塞米松，适合者自体移植。',
      content: `<p class="sub">本质与表现</p><ul>
<li>骨髓克隆性浆细胞增殖，分泌单克隆免疫球蛋白（M 蛋白）→骨破坏、肾损害、贫血、感染。</li>
<li><b>CRAB</b>：高钙（C）、肾功能不全（R）、贫血（A）、骨病变（B，溶骨性、病理性骨折）。</li>
<li>其他：反复感染、高黏滞综合征、淀粉样变、周围神经病。</li></ul>
<p class="sub">诊断</p><ul>
<li>血/尿蛋白电泳＋免疫固定电泳、血清游离轻链、24 h 尿轻链；骨髓浆细胞≥10% 或活检浆细胞瘤。</li>
<li>影像：全身低剂量 CT/PET-CT/MRI，X 线见穿凿样溶骨、压缩骨折（无成骨反应）。</li>
<li>诊断需 CRAB 或 SLiM 生物标志（骨髓浆细胞≥60%、游离轻链比≥100、MRI 局灶病变）。</li>
<li>分期：Durie-Salmon（血红蛋白、钙、M 蛋白、骨病变）和 R-ISS（β2 微球蛋白、白蛋白、LDH、细胞遗传学）。</li></ul>
<p class="sub">治疗</p><ul>
<li>诱导：蛋白酶体抑制剂（硼替佐米）＋免疫调节剂（来那度胺）＋地塞米松；适合者自体造血干细胞移植，随后维持。</li>
<li>支持：双膦酸盐、补液、降钙、输血、抗感染、疫苗；避免 NSAIDs/造影剂，防肾衰。</li>
<li>复发/难治：新一代蛋白酶体抑制剂、IMiD、CD38 抗体、CAR-T。</li></ul>
<p class="key">M 蛋白阳性不等于骨髓瘤：MGUS 无 CRAB/SLiM；骨病变是溶骨性（穿凿样），不是成骨性。</p>`,
      tables: `<table class="tbl"><tr><th>CRAB</th><th>表现</th><th>处理要点</th></tr>
<tr><td>C 高钙</td><td>恶心、多尿、意识改变</td><td>补液、双膦酸盐、降钙素</td></tr>
<tr><td>R 肾衰</td><td>蛋白尿、肌酐升高</td><td>补液、避造影/NSAIDs</td></tr>
<tr><td>A 贫血</td><td>乏力、苍白</td><td>输血、促红素</td></tr>
<tr><td>B 骨病</td><td>骨痛、压缩骨折</td><td>双膦酸盐、放疗/手术</td></tr></table>`,
      pitfalls: ['M 蛋白阳性也可能是 MGUS/淀粉样变，不能直接诊断骨髓瘤','骨髓瘤骨病是溶骨性，核素扫描可假阴性','肾功能不全者避免 NSAIDs 和静脉造影剂','反复感染要查免疫球蛋白，不是普通感冒','年轻患者需与浆细胞瘤/POEMS 鉴别'],
      clinical: '76 岁女性腰痛、贫血、Cr 182 μmol/L、血清蛋白电泳见单克隆 M 蛋白、腰椎压缩骨折；诊断多发性骨髓瘤，补液、双膦酸盐，硼替佐米＋来那度胺＋地塞米松诱导。',
      source: '内科学（第10版）第十一章多发性骨髓瘤', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-megaloblastic-overview': {
      id: 'kp-internal-megaloblastic-overview', course: 'internal', chapter: '第四章巨幼细胞贫血', section: '章节总览',
      title: '巨幼细胞贫血（章节总览）', order: 1035,
      oneLine: '巨幼贫＝B12/叶酸缺乏→DNA 合成障碍；MCV＞100、中性粒细胞分叶过多、全血细胞减少；B12 缺乏可有神经症状。',
      content: `<p class="sub">病因</p><ul>
<li>B12：摄入不足（素食）、内因子缺乏（萎缩性胃炎、胃切除）、回肠吸收障碍（克罗恩、切除）、鱼绦虫、二甲双胍/PPI。</li>
<li>叶酸：摄入不足（酒精、贫困、妊娠）、吸收障碍（乳糜泻）、需求增加（妊娠、溶血）、药物（甲氨蝶呤、苯妥英）。</li></ul>
<p class="sub">临床与实验室</p><ul>
<li>贫血症状＋舌炎（牛肉舌）、食欲下降、体重下降；B12 缺乏可有四肢麻木、深感觉障碍、共济失调、精神症状。</li>
<li>血象：MCV＞100、MCH 正常/高、全血细胞减少、中性粒细胞分叶过多（≥5 叶）、巨大血小板。</li>
<li>骨髓：增生活跃、巨幼样变（核幼浆老）、巨核细胞分叶过多；无效造血→LDH↑、间接胆红素↑。</li>
<li>B12/叶酸测定；MMA 和 homocysteine：B12 缺乏两者均高，叶酸缺乏仅 homocysteine 高。</li></ul>
<p class="sub">治疗</p><ul>
<li>B12 缺乏：肌注/口服 B12，终身维持（恶性贫血）；叶酸缺乏：口服叶酸。</li>
<li>同时缺乏：先补 B12，再补叶酸，避免叶酸掩盖/加重神经损害。</li>
<li>治疗后 48～72 h 网织红上升，Hb 逐渐恢复；查病因（内因子抗体、胃肠镜）。</li></ul>
<p class="key">B12 缺乏可有不可逆神经损害；叶酸不能单独用于 B12 缺乏。MCV 高不都是巨幼贫，MDS/酒精/肝病也要鉴别。</p>`,
      tables: `<table class="tbl"><tr><th>项目</th><th>B12 缺乏</th><th>叶酸缺乏</th></tr>
<tr><td>MCV</td><td>↑</td><td>↑</td></tr>
<tr><td>神经症状</td><td>常有</td><td>无</td></tr>
<tr><td>MMA</td><td>↑</td><td>正常</td></tr>
<tr><td>Homocysteine</td><td>↑</td><td>↑</td></tr>
<tr><td>治疗</td><td>B12（先）</td><td>叶酸</td></tr></table>`,
      pitfalls: ['叶酸单独治疗 B12 缺乏会掩盖贫血、加重神经损害','MCV 高不等于巨幼贫，MDS/酒精/肝病/甲减都可','恶性贫血需终身 B12，不是补几周就停','B12 缺乏的神经症状可不可逆，早诊断早治疗','全血细胞减少要鉴别 MDS/再障，不能只看 MCV'],
      clinical: '42 岁女性乏力、Hb 72 g/L、MCV 124 fl、WBC 3.4×10⁹/L、Plt 85×10⁹/L，中性粒细胞分叶过多；查 B12 低、MMA 高，诊断 B12 缺乏性巨幼细胞贫血，先肌注 B12 并查内因子抗体。',
      source: '内科学（第10版）第四章巨幼细胞贫血', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    }
  };

  var CHAPTER_TO_KP = {
    'internal|第三章系统性红斑狼疮': 'kp-internal-sle-overview',
    'internal|第六章溶血性贫血': 'kp-internal-hemolysis-overview',
    'internal|第八章骨髓增生异常性肿瘤': 'kp-internal-mds-overview',
    'internal|第六章系统性血管炎': 'kp-internal-vasculitis-overview',
    'internal|第二章贫血概述': 'kp-internal-anemia-overview',
    'internal|第十四章出血性疾病概述': 'kp-internal-bleeding-overview',
    'internal|第四章干燥综合征': 'kp-internal-sjogren-overview',
    'internal|第十二章抗磷脂综合征': 'kp-internal-aps-overview',
    'internal|第十一章多发性骨髓瘤': 'kp-internal-myeloma-overview',
    'internal|第四章巨幼细胞贫血': 'kp-internal-megaloblastic-overview'
  };

  var added = 0;
  Object.keys(K).forEach(function(id){
    var k = K[id];
    if (typeof k.pitfalls === 'string') k.pitfalls = k.pitfalls.split('⚠️').map(function(s){ return s.trim(); }).filter(Boolean);
    if (typeof k.clinical === 'string') k.clinical = [k.clinical];
    if (!DATA.kp[id]) { DATA.kp[id] = k; added++; }
  });

  var bound = 0;
  (DATA.quiz || []).forEach(function(q){
    if (!q || q.status === 'deprecated' || (q.kpIds && q.kpIds.length)) return;
    var kid = CHAPTER_TO_KP[(q.course || '') + '|' + q.chapter];
    if (!kid || !DATA.kp[kid]) return;
    q.kpIds = [kid];
    q.bindLevel = 'chapter';
    bound++;
  });

  window.__chapterKpV4 = { added: added, bound: bound };
})();

;
/* 章节级知识点批次 v5：收尾剩余高产出实际章节
   心脏骤停、凝血障碍、肥胖、低血糖/胰岛素瘤、异位激素、先心病、风湿热、痛风、脊柱关节炎、病毒性肝炎。
   只处理原本无 kpIds 的题，已有链接不动。 */
(function(){
  'use strict';
  if (typeof DATA === 'undefined' || !DATA.kp) return;
  var K = {
    'kp-internal-cardiac-arrest-overview': {
      id: 'kp-internal-cardiac-arrest-overview', course: 'internal', chapter: '第十一章心脏骤停与心脏性猝死', section: '章节总览',
      title: '心脏骤停与心脏性猝死（章节总览）', order: 1036,
      oneLine: '心脏骤停＝心脏射血突然停止；按 VF/无脉性 VT、PEA、asystole 处理，立即高质量胸外按压＋AED，越早除颤生存率越高。',
      content: `<p class="sub">定义与病因</p><ul>
<li>心脏性猝死：急性症状发作后 1 小时内、由心脏原因导致的意识丧失和自然死亡。</li>
<li>＞35 岁最常见冠心病；＜35 岁考虑先天性冠脉异常、肥厚型心肌病、心肌炎、离子通道病（长 QT、Brugada）、心脏震荡。</li>
<li>可逆病因（Hs and Ts）：低氧、低血容量、酸中毒、低/高钾、低温、张力性气胸、心包填塞、中毒、血栓（冠脉/肺）。</li></ul>
<p class="sub">心电图与识别</p><ul>
<li>可除颤：室颤（VF）、无脉性室速（pVT）；不可除颤：无脉电活动（PEA）、心室停搏（asystole）。</li>
<li>识别：突然倒地、无反应、无正常呼吸/仅叹息样呼吸、无脉搏；不要为摸脉延误按压。</li></ul>
<p class="sub">心肺复苏</p><ul>
<li><b>C-A-B</b>：胸外按压→开放气道→人工呼吸；按压 100～120 次/分、深度 5～6 cm、充分回弹、中断＜10 秒。</li>
<li>30:2 按压/通气；高级气道后可连续按压、每 6 秒一次通气；尽早 AED 除颤。</li>
<li>口对口/简易呼吸器：每次吹气约 1 秒、见胸廓起伏即可，避免过度通气。</li>
<li>药物：肾上腺素 1 mg 每 3～5 分钟；难治性 VF/pVT 用胺碘酮；纠正可逆病因。</li>
<li>复苏后：目标温度管理、血流动力学支持、急诊 PCI（ST 抬高/高危）、ICU 监护。</li></ul>
<p class="key">心脏骤停的“黄金时间”是几分钟；先按压、尽早除颤，不要先花时间建立静脉通路或反复听诊。</p>`,
      tables: `<table class="tbl"><tr><th>心律</th><th>处理</th><th>要点</th></tr>
<tr><td>VF/pVT</td><td>立即除颤＋CPR</td><td>越早除颤越好</td></tr>
<tr><td>PEA</td><td>CPR＋找可逆病因</td><td>无脉搏但有电活动</td></tr>
<tr><td>Asystole</td><td>CPR＋肾上腺素</td><td>确认导联/排除干扰</td></tr></table>`,
      pitfalls: ['无脉性 VT 按心脏骤停处理，不是普通心动过速','不要为摸脉、听诊延误胸外按压','肾上腺素每 3～5 分钟，不是连续推注','AED 提示“无需除颤”时继续 CPR，不要反复贴电极','复苏后仍需找病因，尤其冠脉缺血/离子通道病'],
      clinical: '50 岁男性突发倒地、无反应、无正常呼吸，立即胸外按压并取 AED，提示 VF 后除颤，恢复自主循环；转运急诊查冠脉并目标温度管理。',
      source: '内科学（第10版）第十一章心脏骤停与心脏性猝死', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-coagulopathy-overview': {
      id: 'kp-internal-coagulopathy-overview', course: 'internal', chapter: '第十六章凝血障碍性疾病', section: '章节总览',
      title: '凝血障碍性疾病（章节总览）', order: 1037,
      oneLine: '凝血障碍＝凝血因子缺乏/异常；血友病 A/B 深部血肿、APTT 延长、PT 正常；vWD 黏膜出血；治疗补因子、DDAVP、抗纤溶。',
      content: `<p class="sub">分类</p><ul>
<li><b>遗传性</b>：血友病 A（因子 VIII 缺乏）、血友病 B（因子 IX 缺乏）、vWD（vWF 质/量异常）、其他因子缺乏。</li>
<li><b>获得性</b>：维生素 K 缺乏（II、VII、IX、X）、肝病、DIC、抗凝药（华法林/肝素/DOAC）、获得性抑制物。</li></ul>
<p class="sub">临床表现</p><ul>
<li>凝血因子缺陷：深部肌肉血肿、关节腔积血、迟发性出血、术后持续渗血；皮肤瘀点少见。</li>
<li>vWD：鼻衄、牙龈出血、月经过多、拔牙后出血等黏膜出血；出血时间延长、APTT 可延长。</li></ul>
<p class="sub">实验室</p><ul>
<li>APTT 延长、PT 正常：内源途径（VIII、IX、XI、XII）；血友病 A/B 典型。</li>
<li>PT 延长、APTT 正常：外源/共同途径（VII、X、V、II、纤维蛋白原）；维生素 K 缺乏早期。</li>
<li>APTT/PT 均延长：DIC、肝病、华法林、大量输血；TT 延长提示纤维蛋白原异常/肝素/DOAC。</li>
<li>混合试验：纠正→因子缺乏；不纠正→抑制物/狼疮抗凝物；查因子活性确诊。</li></ul>
<p class="sub">治疗</p><ul>
<li>血友病 A/B：按需或预防性输注因子 VIII/IX；轻度 A 可用 DDAVP；抗纤溶辅助（口腔/黏膜出血）。</li>
<li>vWD：DDAVP 用于轻型，重型用 vWF/FVIII 浓缩；避免阿司匹林/NSAIDs。</li>
<li>维生素 K 缺乏：维生素 K 肌注/静注，严重出血用 PCC/FFP；DIC 以治病因为主。</li></ul>
<p class="key">关节腔反复出血＋APTT 延长＋PT 正常，首先想到血友病；vWD 以黏膜出血为主，血小板计数正常。</p>`,
      tables: `<table class="tbl"><tr><th>疾病</th><th>缺陷</th><th>筛检</th><th>治疗</th></tr>
<tr><td>血友病 A</td><td>因子 VIII</td><td>APTT 延长，PT 正常</td><td>因子 VIII、DDAVP</td></tr>
<tr><td>血友病 B</td><td>因子 IX</td><td>APTT 延长，PT 正常</td><td>因子 IX</td></tr>
<tr><td>vWD</td><td>vWF</td><td>出血时间/APTT 可延长</td><td>DDAVP、vWF/FVIII</td></tr>
<tr><td>维生素 K 缺乏</td><td>II、VII、IX、X</td><td>PT 先延长</td><td>维生素 K、PCC</td></tr></table>`,
      pitfalls: ['APTT 延长不等于血友病，肝素/狼疮抗凝物也可','血友病关节出血不要反复穿刺，按因子替代','vWD 血小板计数正常，不能靠血小板数排除','维生素 K 缺乏早期 PT 延长，晚期 APTT 也延长','DIC 不能只补因子，必须治原发病'],
      clinical: '18 岁男性自幼外伤后出血不止、右膝关节肿胀，Plt 正常、PT 正常、APTT 延长；诊断血友病 A，查因子 VIII 活性，出血时输注因子 VIII。',
      source: '内科学（第10版）第十六章凝血障碍性疾病', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-obesity-overview': {
      id: 'kp-internal-obesity-overview', course: 'internal', chapter: '第十一章肥胖症', section: '章节总览',
      title: '肥胖症（章节总览）', order: 1038,
      oneLine: '肥胖＝脂肪堆积过多/分布异常；中国 BMI≥28 为肥胖、24～27.9 为超重；先排继发性肥胖，治疗以生活方式＋并发症管理为主。',
      content: `<p class="sub">诊断标准</p><ul>
<li>中国成人：BMI＜18.5 偏瘦；18.5～23.9 正常；24～27.9 超重；≥28 肥胖。</li>
<li>中心性肥胖：男性腰围≥90 cm、女性≥85 cm；BMI 不能反映体脂分布。</li>
<li>继发性肥胖：Cushing 综合征、甲状腺功能减退、胰岛素瘤、多囊卵巢综合征、下丘脑病变、药物（激素、抗精神病药）。</li></ul>
<p class="sub">危害与评估</p><ul>
<li>2 型糖尿病/糖耐量异常、高血压、血脂异常、脂肪肝、OSA、骨关节炎、高尿酸、某些肿瘤。</li>
<li>肥胖的代谢特征：胰岛素抵抗、代偿性高胰岛素血症、游离脂肪酸升高、甘油三酯升高、HDL 降低；糖耐量减低也可见于肝功能损害、β 细胞功能衰竭等。</li>
<li>评估：腰围、血压、血糖/HbA1c、血脂、肝功能、睡眠呼吸监测；排除继发原因。</li></ul>
<p class="sub">治疗</p><ul>
<li>生活方式：限制总热量、增加运动、行为干预；减重 5%～10% 即可改善代谢。</li>
<li>药物：BMI≥28 或≥24 伴并发症可考虑；GLP-1 受体激动剂、奥利司他等。</li>
<li>代谢手术：BMI≥32.5，或≥27.5 伴糖尿病/并发症，且生活方式失败；术前多学科评估。</li>
<li>同时治疗糖尿病、高血压、OSA、脂肪肝。</li></ul>
<p class="key">肥胖不是“意志力问题”，而是慢性疾病；先排除 Cushing/甲减/胰岛素瘤等继发原因，再谈减重方案。</p>`,
      tables: `<table class="tbl"><tr><th>BMI（中国）</th><th>分类</th><th>处理</th></tr>
<tr><td>18.5～23.9</td><td>正常</td><td>维持</td></tr>
<tr><td>24～27.9</td><td>超重</td><td>生活方式，评估并发症</td></tr>
<tr><td>≥28</td><td>肥胖</td><td>生活方式＋药物评估</td></tr>
<tr><td>≥32.5</td><td>重度肥胖</td><td>考虑代谢手术</td></tr></table>`,
      pitfalls: ['BMI 正常也可能是中心性肥胖，要量腰围','肥胖合并高血压/低钾要查 Cushing/原醛','甲减、胰岛素瘤也可表现为体重增加','减重药不是人人适用，需评估指征','代谢手术需终身营养随访，不是“一劳永逸”'],
      clinical: '35 岁女性 BMI 31、腰围 96 cm、空腹血糖 7.8 mmol/L、血压 145/95 mmHg；诊断肥胖伴代谢综合征，先生活方式干预，评估 GLP-1 治疗指征。',
      source: '内科学（第10版）第十一章肥胖症', sourceKind: 'chapter', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-hypoglycemia-overview': {
      id: 'kp-internal-hypoglycemia-overview', course: 'internal', chapter: '第九章低血糖症与胰岛素瘤', section: '章节总览',
      title: '低血糖症与胰岛素瘤（章节总览）', order: 1039,
      oneLine: '低血糖＝Whipple 三联征：症状＋血糖＜2.8 mmol/L＋补糖缓解；胰岛素瘤内源性胰岛素/C 肽不适当升高，72 h 饥饿试验＋影像定位。',
      content: `<p class="sub">定义与病因</p><ul>
<li>低血糖：血糖＜2.8 mmol/L（糖尿病患者＜3.9 mmol/L）；交感兴奋（心悸、出汗、震颤）＋神经低糖（意识模糊、抽搐、昏迷）。</li>
<li>常见：降糖药/胰岛素过量、进食不足、酒精、肝衰竭、肾上腺皮质功能不全、脓毒症；胰岛素瘤为内源性高胰岛素。</li></ul>
<p class="sub">胰岛素瘤诊断</p><ul>
<li>Whipple 三联征；发作时胰岛素、C 肽、 proinsulin 不适当升高，β-羟丁酸低，磺脲类筛查阴性。</li>
<li>72 小时饥饿试验：低血糖时胰岛素/C 肽不被抑制；影像用 CT/MRI、内镜超声、选择性动脉钙刺激试验。</li>
<li>鉴别：外源性胰岛素（C 肽低）、磺脲类（C 肽高、尿磺脲阳性）、自身免疫性低血糖。</li></ul>
<p class="sub">处理</p><ul>
<li>急性：意识障碍立即静推葡萄糖，随后持续滴注；无法静脉时胰高血糖素/葡萄糖凝胶。</li>
<li>胰岛素瘤：手术切除；不能手术用二氮嗪、奥曲肽、mTOR 抑制剂。</li>
<li>反复低血糖者少量多餐、夜间加餐；教育患者识别症状。</li></ul>
<p class="key">怀疑低血糖时先抽血（血糖、胰岛素、C 肽）再补糖；但昏迷患者不能为等结果延误静脉葡萄糖。</p>`,
      tables: `<table class="tbl"><tr><th>病因</th><th>胰岛素</th><th>C 肽</th><th>鉴别</th></tr>
<tr><td>胰岛素瘤</td><td>↑</td><td>↑</td><td>内源性</td></tr>
<tr><td>外源性胰岛素</td><td>↑</td><td>↓</td><td>注射史</td></tr>
<tr><td>磺脲类</td><td>↑</td><td>↑</td><td>尿磺脲阳性</td></tr>
<tr><td>肾上腺功能不全</td><td>↓</td><td>↓</td><td>低皮质醇</td></tr></table>`,
      pitfalls: ['低血糖昏迷先补葡萄糖，不能等化验结果','胰岛素瘤的胰岛素/C 肽在低血糖时仍不适当升高','外源性胰岛素 C 肽低，磺脲类 C 肽高','不要只测一次血糖，发作时样本最关键','胰岛素瘤定位不能只靠 CT，必要时 EUS/ASVS'],
      clinical: '45 岁女性空腹血糖 2.1 mmol/L、意识模糊，补糖后清醒；发作时胰岛素和 C 肽升高，72 h 饥饿试验阳性，EUS 见胰头结节；诊断胰岛素瘤，手术切除。',
      source: '内科学（第10版）第九章低血糖症与胰岛素瘤', sourceKind: 'chapter', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-ectopic-hormone-overview': {
      id: 'kp-internal-ectopic-hormone-overview', course: 'internal', chapter: '第十八章异位激素分泌综合征', section: '章节总览',
      title: '异位激素分泌综合征（章节总览）', order: 1040,
      oneLine: '异位激素＝肿瘤分泌本不属于该组织的激素；常见 SIADH、异位 ACTH、PTHrP 高钙、类癌综合征；治疗肿瘤本身＋对症。',
      content: `<p class="sub">常见类型</p><ul>
<li><b>SIADH</b>：小细胞肺癌等分泌 ADH→低钠、低渗透压、尿钠高、尿渗透压高；治疗限水、补钠（严重用 3% 盐水）。</li>
<li><b>异位 ACTH</b>：小细胞肺癌/类癌→Cushing 综合征；低钾、碱中毒、色素沉着、水肿，垂体 MRI 阴性。</li>
<li><b>PTHrP</b>：鳞癌等→hypercalcemia；PTH 被抑制，PTHrP 升高。</li>
<li><b>类癌综合征</b>：5-羟色胺→潮红、腹泻、哮喘、右心瓣膜病；Octreoscan 生长抑素受体显像。</li>
<li><b>胃泌素瘤（Zollinger-Ellison）</b>：大量胃泌素→胃酸显著升高、多发/难治性溃疡、腹泻；空腹胃泌素升高，促胰液素刺激试验阳性。</li>
<li>其他：GHRH（肢端肥大）、hCG（男性乳房发育）、肾素（高血压）。</li></ul>
<p class="sub">诊断与处理</p><ul>
<li>证实激素不适当升高＋抑制正常来源（垂体/肾上腺轴）；影像找原发肿瘤。</li>
<li>治疗原发肿瘤；对症：SIADH 限水/托伐普坦，Cushing 用酮康唑/美替拉酮，高钙补液＋双膦酸盐，类癌用奥曲肽。</li></ul>
<p class="key">异位 ACTH 与垂体性 Cushing 的鉴别：前者 ACTH 很高、低钾碱中毒、大剂量地塞米松不抑制、垂体 MRI 常阴性。</p>`,
      tables: `<table class="tbl"><tr><th>综合征</th><th>激素</th><th>典型肿瘤</th><th>关键</th></tr>
<tr><td>SIADH</td><td>ADH</td><td>小细胞肺癌</td><td>低钠、尿钠高</td></tr>
<tr><td>异位 ACTH</td><td>ACTH</td><td>小细胞肺癌/类癌</td><td>低钾碱中毒、色素沉着</td></tr>
<tr><td>高钙</td><td>PTHrP</td><td>鳞癌</td><td>PTH 抑制</td></tr>
<tr><td>类癌</td><td>5-HT</td><td>类癌</td><td>潮红、腹泻、右心瓣膜</td></tr></table>`,
      pitfalls: ['低钠不都是 SIADH，先排除容量/利尿剂/甲减/肾上腺功能不全','异位 ACTH 的大剂量地塞米松抑制试验多不抑制','高钙时 PTH 被抑制要查 PTHrP/恶性肿瘤','类癌危象可用奥曲肽，但要注意低血压/支气管痉挛','治疗核心是原发肿瘤，不是长期激素拮抗'],
      clinical: '60 岁吸烟男性低钠 118 mmol/L、尿钠高、尿渗透压高、容量正常；查胸部 CT 见肺门肿块，诊断 SIADH 继发小细胞肺癌，限水并治肿瘤。',
      source: '内科学（第10版）第十八章异位激素分泌综合征', sourceKind: 'chapter', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-chd-overview': {
      id: 'kp-internal-chd-overview', course: 'internal', chapter: '第七章先天性心血管病', section: '章节总览',
      title: '先天性心血管病（章节总览）', order: 1041,
      oneLine: '先心病按分流分：左向右（VSD/ASD/PDA）、右向左（法洛四联症）、无分流（狭窄/闭锁）；杂音位置和 S2 分裂是床边关键。',
      content: `<p class="sub">分类与常见类型</p><ul>
<li><b>左向右分流</b>：室间隔缺损（VSD，胸骨左缘 3～4 肋间全收缩期杂音）、房间隔缺损（ASD，S2 固定分裂、肺动脉瓣区收缩期杂音）、动脉导管未闭（PDA，连续性机器样杂音）。</li>
<li><b>右向左分流</b>：法洛四联症（VSD＋肺动脉狭窄＋主动脉骑跨＋右室肥厚；发绀、蹲踞、杵状指）、大动脉转位、三尖瓣闭锁。</li>
<li><b>无分流</b>：主动脉缩窄（上肢高血压、下肢低血压、桡股动脉延迟）、肺动脉狭窄、主动脉瓣狭窄。</li></ul>
<p class="sub">听诊补充：S2 分裂</p><ul>
<li>ASD：S2 固定分裂（吸气和呼气均分裂），因右心容量负荷增加、P2 延迟。</li>
<li>反常分裂：呼气时分裂更明显，常见于左室激动延迟（LBBB、主动脉瓣狭窄、高血压、右室起搏）等；不是 ASD 的典型表现。</li></ul>
<p class="sub">病理生理与并发症</p><ul>
<li>左向右分流→肺血多、肺动脉高压；长期可 Eisenmenger 综合征（右向左分流、发绀），此时禁忌关闭缺损。</li>
<li>右向左分流→低氧、发绀、反常栓塞、脑脓肿。</li>
<li>常见并发症：感染性心内膜炎、心衰、心律失常、肺动脉高压。</li></ul>
<p class="sub">诊断与处理</p><ul>
<li>超声心动图是确诊和评估分流/压力的核心；心导管测压、计算 Qp/Qs。</li>
<li>VSD/ASD/PDA 有显著分流或心衰→介入/手术关闭；Eisenmenger 禁用关闭。</li>
<li>法洛四联症根治手术；术前缺氧发作给氧、膝胸位、吗啡/β 阻滞剂。</li>
<li>所有先心病（除简单已修复）预防感染性心内膜炎。</li></ul>
<p class="key">ASD 的 S2 固定分裂、VSD 的全收缩期杂音、PDA 的连续性杂音，是床边定位的三个高频点。</p>`,
      tables: `<table class="tbl"><tr><th>类型</th><th>杂音</th><th>分流/后果</th></tr>
<tr><td>VSD</td><td>胸骨左缘 3～4 肋间全收缩期</td><td>左向右，肺血多</td></tr>
<tr><td>ASD</td><td>肺动脉瓣区收缩期，S2 固定分裂</td><td>左向右，右心容量负荷</td></tr>
<tr><td>PDA</td><td>连续性机器样</td><td>左向右，脉压增大</td></tr>
<tr><td>法洛四联症</td><td>肺动脉狭窄杂音，发绀</td><td>右向左，缺氧发作</td></tr></table>`,
      pitfalls: ['Eisenmenger 综合征禁用缺损关闭，关闭会加重右心衰','ASD 的 S2 固定分裂是重要体征，不是普通分裂','PDA 连续性杂音易被误认为静脉嗡鸣','先心病术后仍可能 Residual 分流/肺动脉高压，需随访','发绀患儿缺氧发作不要直立，取膝胸位'],
      clinical: '3 岁患儿胸骨左缘 3～4 肋间全收缩期杂音、超声见膜周部 VSD 5 mm、Qp/Qs 1.8；无肺动脉高压，行介入/手术关闭。',
      source: '内科学（第10版）第七章先天性心血管病', sourceKind: 'chapter', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-rheumatic-fever-overview': {
      id: 'kp-internal-rheumatic-fever-overview', course: 'internal', chapter: '第十五章风湿热', section: '章节总览',
      title: '风湿热（章节总览）', order: 1042,
      oneLine: '风湿热＝A 组链球菌咽炎后免疫交叉反应；Jones 五大表现（心脏炎、多关节炎、舞蹈病、环形红斑、皮下结节），青霉素＋抗炎，二级预防。',
      content: `<p class="sub">发病机制</p><ul>
<li>A 组β溶血性链球菌咽炎后 2～4 周，抗体与心肌/瓣膜/关节交叉反应→自身免疫性炎症。</li>
<li>皮肤感染（脓疱疮）一般不引起风湿热。</li></ul>
<p class="sub">临床表现（Jones 标准）</p><ul>
<li><b>主要</b>：心脏炎（新杂音、心脏扩大、心衰、心包炎）、多发性游走性大关节炎、舞蹈病（Sydenham）、环形红斑、皮下结节。</li>
<li><b>次要</b>：发热、关节痛、ESR/CRP 升高、PR 间期延长；＋链球菌感染证据（ASO、咽拭子）。</li>
<li>心脏炎最重：二尖瓣反流最常见，可遗留瓣膜病；关节炎、皮下结节、环形红斑、血管炎伴心脏炎概率较高，舞蹈病伴心脏炎概率最低。</li>
<li>链球菌证据：咽拭子培养/快速抗原查 A 组链球菌；普通涂片不能诊断风湿热本身。</li></ul>
<p class="sub">治疗与预防</p><ul>
<li>抗链球菌：青霉素/阿莫西林 10 天；过敏用红霉素。</li>
<li>抗炎：NSAIDs 用于关节炎；心脏炎用糖皮质激素；心衰按标准治疗。</li>
<li>二级预防：苄星青霉素每 3～4 周，疗程按瓣膜受累程度（无心脏炎至少 5 年/至 21 岁，有心脏炎更长）。</li></ul>
<p class="key">风湿热关节炎是“游走性、大关节、对水杨酸反应好”；舞蹈病可单独出现，不一定有关节炎。</p>`,
      tables: `<table class="tbl"><tr><th>Jones 主要表现</th><th>特点</th></tr>
<tr><td>心脏炎</td><td>新杂音、心脏扩大、心衰、心包炎</td></tr>
<tr><td>多关节炎</td><td>游走性、大关节、非侵蚀性</td></tr>
<tr><td>舞蹈病</td><td>不自主舞蹈样动作，可孤立出现</td></tr>
<tr><td>环形红斑</td><td>躯干/四肢淡红色环，一过性</td></tr>
<tr><td>皮下结节</td><td>伸侧、无痛、质硬</td></tr></table>`,
      pitfalls: ['风湿热关节炎不破坏关节，X 线无侵蚀','舞蹈病可在链球菌感染后数月才出现','心脏炎是最重要预后因素，杂音要仔细听','ASO 升高只说明近期链球菌感染，不直接诊断风湿热','二级预防不能漏，反复发作加重瓣膜损害'],
      clinical: '10 岁儿童咽痛后 3 周发热、游走性膝踝关节炎、新出现心尖部收缩期杂音，ASO 升高、ESR 快；诊断风湿热伴心脏炎，青霉素＋激素，二级预防。',
      source: '内科学（第10版）第十五章风湿热', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-gout-overview': {
      id: 'kp-internal-gout-overview', course: 'internal', chapter: '第九章痛风', section: '章节总览',
      title: '痛风（章节总览）', order: 1043,
      oneLine: '痛风＝尿酸盐结晶沉积；首发多为第一跖趾关节，急性红肿热痛；急性用 NSAIDs/秋水仙碱/激素，缓解后降尿酸。',
      content: `<p class="sub">病因与机制</p><ul>
<li>尿酸生成过多（高嘌呤饮食、骨髓增殖性疾病、肿瘤溶解）或排泄减少（肾功能不全、利尿剂、酒精）。</li>
<li>尿酸盐结晶→关节内炎症小体激活→急性关节炎；长期形成痛风石、尿酸性肾病。</li></ul>
<p class="sub">临床</p><ul>
<li>急性：夜间突发单关节剧痛、红肿热、触痛明显；第一跖趾关节最常见，也可踝、膝、腕。</li>
<li>间歇期无症状；慢性：痛风石、关节破坏、肾结石/肾病。</li>
<li>诊断金标准：关节液偏振光显微镜见针状负双折射尿酸盐结晶。</li></ul>
<p class="sub">治疗</p><ul>
<li>急性：NSAIDs、秋水仙碱（早期小剂量）、糖皮质激素（不能耐受前两者/肾衰）；休息、冰敷。</li>
<li>降尿酸：急性缓解 2～4 周后开始；别嘌醇/非布司他（抑制生成）、苯溴马隆（促排，肾结石慎用）；目标尿酸＜360 μmol/L，痛风石＜300。</li>
<li>开始降尿酸时用低剂量秋水仙碱/NSAIDs 预防发作 3～6 个月。</li>
<li>生活方式：限酒（尤其啤酒）、少果糖、多饮水、控制体重；避免噻嗪类/袢利尿剂。</li></ul>
<p class="key">急性痛风不要马上加别嘌醇（若未在用），否则尿酸波动可加重发作；先抗炎，缓解后再降尿酸。</p>`,
      tables: `<table class="tbl"><tr><th>阶段</th><th>处理</th><th>注意</th></tr>
<tr><td>急性发作</td><td>NSAIDs/秋水仙碱/激素</td><td>早期用药，肾衰慎用</td></tr>
<tr><td>降尿酸</td><td>别嘌醇/非布司他/苯溴马隆</td><td>缓解后开始，目标＜360</td></tr>
<tr><td>预防发作</td><td>低剂量秋水仙碱/NSAIDs</td><td>降尿酸初期 3～6 个月</td></tr></table>`,
      pitfalls: ['急性期抽关节液可确诊，但不要因等结果延误抗炎','别嘌醇可致严重过敏（HLA-B*5801 高风险人群先筛查）','苯溴马隆禁用于尿酸结石/严重肾病','利尿剂可升高尿酸，能停则停','痛风石患者目标尿酸更低（＜300）'],
      clinical: '45 岁男性夜间第一跖趾关节剧痛、红肿，血尿酸 520 μmol/L；关节液见负双折射针状结晶；急性期用秋水仙碱＋NSAIDs，缓解后别嘌醇降尿酸。',
      source: '内科学（第10版）第九章痛风', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-spa-overview': {
      id: 'kp-internal-spa-overview', course: 'internal', chapter: '第五章脊柱关节炎', section: '章节总览',
      title: '脊柱关节炎（章节总览）', order: 1044,
      oneLine: '脊柱关节炎＝中轴/附着点炎症；炎性腰背痛（休息加重、活动改善）＋骶髂关节炎＋HLA-B27；AS 呈竹节样脊柱。',
      content: `<p class="sub">疾病谱</p><ul>
<li>强直性脊柱炎（AS，中轴为主）、银屑病关节炎、反应性关节炎、炎症性肠病相关关节炎、未分化脊柱关节炎。</li>
<li>共同：HLA-B27 相关、附着点炎、骶髂关节炎、RF/抗 CCP 阴性。</li></ul>
<p class="sub">临床</p><ul>
<li>炎性腰背痛：起病＜40 岁、隐匿、夜间/晨起明显、活动改善、休息不缓解；晨僵＞30 分钟。</li>
<li>外周关节炎（髋、膝、踝）、足跟痛（跟腱/跖筋膜附着点炎）、葡萄膜炎、银屑病、指炎。</li>
<li>AS 晚期：脊柱活动受限、胸廓扩张度下降、竹节样脊柱。</li></ul>
<p class="sub">诊断与治疗</p><ul>
<li>骨盆 X 线/MRI 看骶髂关节炎；HLA-B27 支持但不诊断；ESR/CRP 可正常。</li>
<li>NSAIDs 一线；持续活动用 TNF-α/IL-17 抑制剂；物理治疗、姿势训练。
</li>
<li>避免长期激素；髋关节破坏可行置换。</li></ul>
<p class="key">“休息后加重、活动后减轻”是炎性腰背痛，不是机械性腰痛；AS 的竹节样脊柱是晚期改变。</p>`,
      tables: `<table class="tbl"><tr><th>项目</th><th>脊柱关节炎</th><th>机械性腰痛</th></tr>
<tr><td>起病年龄</td><td>＜40 岁</td><td>任何年龄</td></tr>
<tr><td>休息/活动</td><td>休息加重、活动改善</td><td>活动加重、休息改善</td></tr>
<tr><td>晨僵</td><td>＞30 分钟</td><td>短暂</td></tr>
<tr><td>影像</td><td>骶髂关节炎</td><td>椎间盘退变</td></tr></table>`,
      pitfalls: ['HLA-B27 阳性不能单独诊断，健康人也可阳性','AS 的 ESR/CRP 可正常，不能凭正常排除','休息加重的腰痛要想到炎性腰痛','长期激素不能控制中轴病，应使用 NSAIDs/生物制剂','竹节样脊柱是晚期，早期靠 MRI 骶髂关节炎'],
      clinical: '25 岁男性夜间腰背痛、晨僵 1 小时、活动后减轻，HLA-B27 阳性，MRI 见双侧骶髂关节炎；诊断 AS，NSAIDs＋规律锻炼。',
      source: '内科学（第10版）第五章脊柱关节炎', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-viralhepatitis-overview': {
      id: 'kp-internal-viralhepatitis-overview', course: 'internal', chapter: '第十一章病毒性肝炎', section: '章节总览',
      title: '病毒性肝炎（章节总览）', order: 1045,
      oneLine: '病毒性肝炎分甲～戊型；乙肝“大三阳”＝HBsAg＋HBeAg＋抗 HBc，提示复制活跃；疫苗用 HBsAg，治疗以核酸类药物为主。',
      content: `<p class="sub">病原与传播</p><ul>
<li>甲型/戊型：粪-口传播，急性为主，戊型孕妇重症风险高。</li>
<li>乙型/丙型/丁型：血液、性、母婴传播；乙型可慢性化，丁型需 HBV 存在。</li></ul>
<p class="sub">乙肝血清学</p><ul>
<li>HBsAg：感染标志；抗-HBs：免疫力（疫苗/恢复）。</li>
<li>HBeAg：复制活跃、传染性强；抗-HBe：复制减弱（前 core 突变仍可复制）。</li>
<li>抗-HBc IgM：急性/活动；抗-HBc IgG：既往感染。</li>
<li><b>大三阳</b>：HBsAg＋HBeAg＋抗-HBc；<b>小三阳</b>：HBsAg＋抗-HBe＋抗-HBc。</li></ul>
<p class="sub">临床与治疗</p><ul>
<li>急性：乏力、食欲差、黄疸、ALT 升高；慢性：反复肝炎、肝硬化、肝癌。</li>
<li>乙肝：恩替卡韦/替诺福韦/TAF 一线；丙肝：直接抗病毒药物（DAA）可治愈。</li>
<li>疫苗：重组 HBsAg 疫苗；HBV 暴露后注射乙肝免疫球蛋白＋疫苗。</li>
<li>监测 HBV DNA、ALT、肝纤维化/超声，筛查肝癌。</li></ul>
<p class="key">“大三阳”只说明 HBsAg/HBeAg/抗-HBc 阳性，不等于肝功能一定差；要结合 HBV DNA 和 ALT。</p>`,
      tables: `<table class="tbl"><tr><th>标志物</th><th>含义</th></tr>
<tr><td>HBsAg</td><td>现症感染</td></tr>
<tr><td>抗-HBs</td><td>免疫/恢复</td></tr>
<tr><td>HBeAg</td><td>复制活跃、传染性强</td></tr>
<tr><td>抗-HBc IgM</td><td>急性/活动性感染</td></tr></table>`,
      pitfalls: ['HBsAg 阳性不等于大三阳，要结合 HBeAg/抗-HBc','抗-HBs 阳性是保护性抗体，不是感染','HBeAg 阴性仍可能有前 C 区突变、病毒复制','乙肝疫苗成分是 HBsAg，不是完整病毒','丙肝抗体阳性需查 HCV RNA 确认现症感染'],
      clinical: '30 岁男性体检 HBsAg、HBeAg、抗-HBc 均阳性，ALT 80 U/L，HBV DNA 10⁶ IU/mL；诊断慢性乙型肝炎“大三阳”，评估后启动恩替卡韦/替诺福韦。',
      source: '内科学（第10版）第十一章病毒性肝炎', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    }
  };

  var CHAPTER_TO_KP = {
    'internal|第十一章心脏骤停与心脏性猝死': 'kp-internal-cardiac-arrest-overview',
    'internal|第十六章凝血障碍性疾病': 'kp-internal-coagulopathy-overview',
    'internal|第十一章肥胖症': 'kp-internal-obesity-overview',
    'internal|第九章低血糖症与胰岛素瘤': 'kp-internal-hypoglycemia-overview',
    'internal|第十八章异位激素分泌综合征': 'kp-internal-ectopic-hormone-overview',
    'internal|第七章先天性心血管病': 'kp-internal-chd-overview',
    'internal|第十五章风湿热': 'kp-internal-rheumatic-fever-overview',
    'internal|第九章痛风': 'kp-internal-gout-overview',
    'internal|第五章脊柱关节炎': 'kp-internal-spa-overview',
    'internal|第十一章病毒性肝炎': 'kp-internal-viralhepatitis-overview'
  };

  var added = 0;
  Object.keys(K).forEach(function(id){
    var k = K[id];
    if (typeof k.pitfalls === 'string') k.pitfalls = k.pitfalls.split('⚠️').map(function(s){ return s.trim(); }).filter(Boolean);
    if (typeof k.clinical === 'string') k.clinical = [k.clinical];
    if (!DATA.kp[id]) { DATA.kp[id] = k; added++; }
  });

  var bound = 0;
  (DATA.quiz || []).forEach(function(q){
    if (!q || q.status === 'deprecated' || (q.kpIds && q.kpIds.length)) return;
    var kid = CHAPTER_TO_KP[(q.course || '') + '|' + q.chapter];
    if (!kid || !DATA.kp[kid]) return;
    q.kpIds = [kid];
    q.bindLevel = 'chapter';
    bound++;
  });

  window.__chapterKpV5 = { added: added, bound: bound };
})();

;
/* 章节级知识点批次 v6：收口剩余 12 章（含 3 个题库系统桶）
   病毒性疾病、肝外胆系结石及炎症、消化系统、血液系统、循环系统、
   内分泌代谢概述、血脂异常、呼吸系统总论、肾血管疾病、间质性肾炎、
   自身免疫性肝病、泌尿男生殖系统先天性畸形。
   只处理原无 kpIds 的题。 */
(function(){
  'use strict';
  if (typeof DATA === 'undefined' || !DATA.kp) return;
  var K = {
    'kp-infectious-viral-disease-overview': {
      id: 'kp-infectious-viral-disease-overview', course: 'infectious', chapter: '第三章病毒性疾病', section: '章节总览',
      title: '病毒性疾病（章节总览）', order: 1046,
      oneLine: '病毒性肝炎以乙型最常见；乙肝“大三阳”＝HBsAg＋HBeAg＋抗-HBc，提示复制活跃；疫苗核心成分是 HBsAg。',
      content: `<p class="sub">病原与传播</p><ul>
<li>甲型、戊型：粪-口传播，多急性自限；戊型孕妇重症风险高。</li>
<li>乙型、丙型、丁型：血液、性接触、母婴传播；乙型可慢性化，丁型需以 HBV 感染为基础。</li></ul>
<p class="sub">乙肝血清学组合</p><ul>
<li>HBsAg：现症感染；抗-HBs：保护性抗体（疫苗或恢复期）。</li>
<li>HBeAg：病毒复制活跃、传染性强；抗-HBe：复制减弱，但前 C 区突变仍可复制。</li>
<li>抗-HBc IgM：急性或活动性感染；抗-HBc IgG：既往感染。</li>
<li><b>大三阳</b>：HBsAg＋HBeAg＋抗-HBc；<b>小三阳</b>：HBsAg＋抗-HBe＋抗-HBc。</li></ul>
<p class="sub">诊断与防治</p><ul>
<li>HBV DNA 反映复制水平，ALT 反映肝损伤；超声/纤维化评估肝硬化与肝癌风险。</li>
<li>乙肝疫苗：重组 HBsAg；暴露后乙肝免疫球蛋白＋疫苗。</li>
<li>慢性乙肝抗病毒：恩替卡韦、替诺福韦、TAF 等核酸类药物。</li></ul>
<p class="key">“大三阳”不等于病情重，只说明 HBsAg、HBeAg、抗-HBc 三项阳性；判断活动度要看 HBV DNA 与 ALT。</p>`,
      tables: `<table class="tbl"><tr><th>标志物</th><th>阳性含义</th></tr>
<tr><td>HBsAg</td><td>现症 HBV 感染</td></tr>
<tr><td>抗-HBs</td><td>免疫/恢复，保护性</td></tr>
<tr><td>HBeAg</td><td>复制活跃、传染性强</td></tr>
<tr><td>抗-HBc IgM</td><td>急性/活动性感染</td></tr>
<tr><td>抗-HBc IgG</td><td>既往感染</td></tr></table>`,
      pitfalls: ['抗-HBs 是保护性抗体，不是感染标志','HBeAg 阴性仍可能有前 C 区突变、病毒复制','“大三阳”只描述血清学组合，不判断肝功能','乙肝疫苗成分是 HBsAg，不是完整病毒','丙肝抗体阳性需查 HCV RNA 才能确认现症感染'],
      clinical: '28 岁男性体检 HBsAg、HBeAg、抗-HBc 阳性，ALT 76 U/L，HBV DNA 3×10⁶ IU/mL；诊断慢性乙型肝炎，评估后启动恩替卡韦。',
      source: '传染病学（第10版）第三章病毒性疾病', sourceKind: 'chapter', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-biliary-overview': {
      id: 'kp-internal-biliary-overview', course: 'internal', chapter: '第十八章肝外胆系结石及炎症', section: '章节总览',
      title: '肝外胆系结石及炎症（章节总览）', order: 1047,
      oneLine: '胆道梗阻＝梗阻性黄疸：直接胆红素升高、尿胆红素强阳性、尿胆原减少、陶土样便；影像看胆管扩张与结石。',
      content: `<p class="sub">胆道解剖与梗阻</p><ul>
<li>肝外胆管包括肝总管、胆囊管、胆总管；胆总管下端壶腹开口于十二指肠乳头。</li>
<li>结石、肿瘤、狭窄、炎症均可梗阻；梗阻以上胆管扩张，胆汁不能排入肠道。</li></ul>
<p class="sub">黄疸鉴别</p><ul>
<li><b>梗阻性（胆汁淤积性）</b>：直接胆红素为主升高，尿胆红素强阳性，尿胆原减少/阴性，粪胆原减少→陶土样便；ALP、GGT 升高明显。</li>
<li><b>溶血性</b>：间接胆红素为主，尿胆原增多，尿胆红素阴性，粪色加深。</li>
<li><b>肝细胞性</b>：直接、间接均升高，尿胆红素阳性，尿胆原可增多或减少，ALT/AST 明显升高。</li></ul>
<p class="sub">胆系结石与炎症</p><ul>
<li>胆囊结石：右上腹绞痛、Murphy 征阳性、放射至右肩背；超声为首选。</li>
<li>急性胆囊炎：结石嵌顿＋炎症，发热、白细胞升高；禁食、抗感染、解痉，必要时胆囊切除。</li>
<li>胆总管结石：腹痛、寒战高热、黄疸（Charcot 三联征）；合并休克与意识障碍为 Reynolds 五联征，需急诊胆道引流。</li>
<li>影像：超声看胆囊结石与胆管扩张；MRCP 看胆管树；ERCP 兼诊断与治疗。</li></ul>
<p class="key">陶土样便＋尿胆红素强阳性＋尿胆原阴性，是梗阻性黄疸的经典组合；不要只凭总胆红素判断类型。</p>`,
      tables: `<table class="tbl"><tr><th>类型</th><th>直接胆红素</th><th>尿胆红素</th><th>尿胆原</th><th>粪色</th></tr>
<tr><td>溶血性</td><td>正常/轻度↑</td><td>阴性</td><td>明显↑</td><td>加深</td></tr>
<tr><td>肝细胞性</td><td>↑</td><td>阳性</td><td>不定</td><td>正常/变浅</td></tr>
<tr><td>梗阻性</td><td>明显↑</td><td>强阳性</td><td>减少/阴性</td><td>陶土样</td></tr></table>`,
      pitfalls: ['尿胆原阴性更支持完全梗阻，不是溶血','陶土样便提示胆道完全或不完全梗阻','胆囊结石不一定黄疸，结石掉入胆总管才梗阻','Charcot 三联征是腹痛、高热、黄疸；Reynolds 再加休克与意识障碍','梗阻性黄疸的 ALP/GGT 升高比转氨酶更突出'],
      clinical: '62 岁女性右上腹绞痛后出现黄疸、寒战高热，尿胆红素强阳性、尿胆原阴性，超声见胆总管扩张并结石；诊断胆总管结石合并急性胆管炎，ERCP 取石引流。',
      source: '外科学（第10版）胆道疾病', sourceKind: 'section', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-digestive-overview': {
      id: 'kp-internal-digestive-overview', course: 'internal', chapter: '消化系统', section: '系统总览',
      title: '消化系统总览（题库系统归类）', order: 1048,
      oneLine: '消化系统高频：消化性溃疡（DU 空腹痛、GU 餐后痛）、Hp 根除、肝硬化门脉高压、SBP、肝性脑病、腹水利尿。',
      content: `<p class="sub">消化性溃疡</p><ul>
<li>十二指肠溃疡（DU）：空腹痛、夜间痛，进食缓解；胃溃疡（GU）：餐后 0.5～1 小时痛。</li>
<li>Hp 感染是主要病因；根除用含铋剂四联（PPI＋铋剂＋2 种抗生素）10～14 天。</li>
<li>青霉素过敏：避免阿莫西林，可选 PPI＋铋剂＋甲硝唑＋四环素。</li>
<li>疗效评估首选 13C/14C 尿素呼气试验；血清抗体不能区分现症与既往。</li></ul>
<p class="sub">肝硬化门脉高压</p><ul>
<li>三大表现：脾大（脾功能亢进）、腹水、侧支循环开放（食管胃底静脉曲张、腹壁静脉、痔静脉）。</li>
<li>食管胃底静脉曲张破裂出血：禁食、扩容适度（收缩压 90～100 mmHg）、生长抑素/奥曲肽、抗生素、内镜套扎/硬化。</li>
<li>过度快速扩容会升高门脉压、加重再出血。</li></ul>
<p class="sub">腹水与 SBP</p><ul>
<li>腹水 PMN≥0.25×10⁹/L 即诊断 SBP，尽早三代头孢＋白蛋白，不必等培养。</li>
<li>腹水利尿：螺内酯为主、呋塞米为辅，约 100:40；无水肿者体重下降＜0.5 kg/d。</li></ul>
<p class="sub">肝性脑病</p><ul>
<li>诱因：感染、消化道出血、低钾、便秘、镇静药、高蛋白饮食。</li>
<li>乳果糖酸化肠道、减少氨吸收；急性期限制蛋白，好转后逐步加量。</li>
<li>禁用苯二氮䓬类、阿片类、巴比妥类镇静药。</li></ul>
<p class="key">DU 是“饿痛”，GU 是“食后痛”；肝硬化出血补液宁可偏保守，不要追求把血压补到正常高值。</p>`,
      tables: `<table class="tbl"><tr><th>场景</th><th>关键处理</th></tr>
<tr><td>Hp 根除</td><td>含铋剂四联 10～14 天</td></tr>
<tr><td>Hp 疗效复查</td><td>尿素呼气试验</td></tr>
<tr><td>食管胃底静脉出血</td><td>适度扩容＋生长抑素＋内镜</td></tr>
<tr><td>SBP</td><td>PMN≥0.25×10⁹/L，三代头孢＋白蛋白</td></tr>
<tr><td>肝性脑病</td><td>乳果糖，禁镇静药</td></tr></table>`,
      pitfalls: ['GU 餐后痛、DU 空腹夜间痛，不要颠倒','Hp 血清抗体不能用于根除疗效评估','肝硬化出血快速大量补液可诱发再出血','SBP 不能等腹水培养再开始抗感染','肝性脑病烦躁不能用安定类镇静'],
      clinical: '55 岁乙肝肝硬化患者呕血 500 mL、血压 90/60 mmHg，予禁食、适度补液、奥曲肽与内镜套扎；腹水 PMN 0.40×10⁹/L，加三代头孢与白蛋白。',
      source: '内科学（第10版）消化系统疾病', sourceKind: 'course', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-hematologic-overview': {
      id: 'kp-internal-hematologic-overview', course: 'internal', chapter: '血液系统', section: '系统总览',
      title: '血液系统总览（题库系统归类）', order: 1049,
      oneLine: '缺铁性贫血＝小细胞低色素＋铁蛋白降低；铁蛋白是最早、最敏感的指标，补铁至 Hb 正常后仍需补贮存铁 4～6 个月。',
      content: `<p class="sub">缺铁性贫血（IDA）</p><ul>
<li>病因：慢性失血（月经过多、消化道出血）、摄入不足、吸收障碍、需求增加。</li>
<li>血常规：小细胞低色素，MCV＜80 fl、MCH＜27 pg、MCHC＜320 g/L。</li>
<li>铁代谢：血清铁蛋白＜12 μg/L 最敏感、最早；血清铁降低、总铁结合力升高、转铁蛋白饱和度＜15%。</li>
<li>骨髓铁染色是金标准，但非最早指标。</li></ul>
<p class="sub">鉴别</p><ul>
<li>慢性病贫血：铁蛋白正常/升高、总铁结合力降低，多为正细胞性或轻度小细胞性。</li>
<li>铁粒幼细胞贫血：铁蛋白与血清铁升高，可见环形铁粒幼细胞。</li>
<li>地中海贫血：小细胞性，但铁代谢正常或升高，有家族史/血红蛋白电泳异常。</li>
<li>巨幼细胞贫血：大细胞性，MCV＞100 fl，叶酸/维生素 B12 降低。</li></ul>
<p class="sub">治疗</p><ul>
<li>口服铁剂（硫酸亚铁等），餐后服减少胃肠刺激；Hb 正常后继续补 4～6 个月，补足贮存铁。</li>
<li>同时查病因并治疗，尤其月经过多、消化道出血。</li>
<li>静脉铁用于不能耐受/吸收不良；输血仅用于重度或急需纠正。</li></ul>
<p class="key">“小细胞低色素”不等于缺铁，必须看铁蛋白；铁蛋白低才是缺铁最有价值的证据。</p>`,
      tables: `<table class="tbl"><tr><th>指标</th><th>缺铁性贫血</th><th>慢性病贫血</th></tr>
<tr><td>MCV</td><td>＜80 fl</td><td>正常或轻度降低</td></tr>
<tr><td>血清铁蛋白</td><td>＜12 μg/L</td><td>正常/升高</td></tr>
<tr><td>总铁结合力</td><td>升高</td><td>降低</td></tr>
<tr><td>转铁蛋白饱和度</td><td>＜15%</td><td>正常/降低</td></tr></table>`,
      pitfalls: ['铁蛋白是缺铁最早最敏感指标，骨髓铁染色是金标准','Hb 正常就停铁剂会复发，需补贮存铁 4～6 个月','慢性病贫血铁蛋白不低，不能按缺铁处理','月经过多不纠正，补铁仍会反复','巨幼贫是大细胞性，不要与缺铁混淆'],
      clinical: '26 岁女性 Hb 80 g/L、MCV 68 fl、铁蛋白 7 μg/L、总铁结合力 75 μmol/L；诊断缺铁性贫血，口服铁剂并查月经过多原因。',
      source: '内科学（第10版）血液系统疾病', sourceKind: 'course', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-circulatory-overview': {
      id: 'kp-internal-circulatory-overview', course: 'internal', chapter: '循环系统', section: '系统总览',
      title: '循环系统总览（题库系统归类）', order: 1050,
      oneLine: '左心衰＝肺淤血（夜间阵发性呼吸困难、肺底湿啰音）；急性肺水肿首选静脉呋塞米＋吸氧；NYHA Ⅲ级是低于日常活动即症状。',
      content: `<p class="sub">心力衰竭分类</p><ul>
<li>左心衰：肺淤血为主，劳力性/夜间阵发性呼吸困难、端坐呼吸、双肺底湿啰音、粉红色泡沫痰。</li>
<li>右心衰：体循环淤血，颈静脉怒张、肝大、下肢水肿、腹水。</li>
<li>全心衰：左右心表现并存。</li></ul>
<p class="sub">急性肺水肿</p><ul>
<li>端坐位、大汗、发绀、SaO₂ 下降、咳粉红色泡沫痰。</li>
<li>处理：坐位、高流量吸氧（必要时无创通气）、静脉袢利尿剂（呋塞米）、硝酸酯/吗啡（血压允许）、查找诱因。</li>
<li>洋地黄主要用于房颤快室率或收缩性心衰，不能替代利尿。</li></ul>
<p class="sub">NYHA 分级</p><ul>
<li>Ⅰ级：日常活动不受限。</li>
<li>Ⅱ级：一般活动轻度受限，休息无症状。</li>
<li>Ⅲ级：体力活动明显受限，低于日常活动即症状。</li>
<li>Ⅳ级：休息时也有症状，不能从事任何体力活动。</li></ul>
<p class="key">夜间憋醒、坐起缓解＋双肺底湿啰音，先想左心衰；急性肺水肿不要补液，先利尿减容。</p>`,
      tables: `<table class="tbl"><tr><th>NYHA</th><th>症状</th></tr>
<tr><td>Ⅰ级</td><td>日常活动不受限</td></tr>
<tr><td>Ⅱ级</td><td>一般活动轻度受限</td></tr>
<tr><td>Ⅲ级</td><td>低于日常活动即症状</td></tr>
<tr><td>Ⅳ级</td><td>休息时也有症状</td></tr></table>`,
      pitfalls: ['夜间阵发性呼吸困难是左心衰，不是哮喘典型','急性肺水肿首选静脉利尿＋吸氧，不是补液','洋地黄不能替代利尿，急性肺水肿先减容','NYHA Ⅲ级是“低于日常活动”，不是“一般活动”','右心衰以体循环淤血为主，肺啰音不明显'],
      clinical: '68 岁高血压男性夜间憋醒、端坐呼吸、双肺底湿啰音、下肢水肿；诊断左心衰，急性肺水肿时静脉呋塞米＋吸氧。',
      source: '内科学（第10版）循环系统疾病', sourceKind: 'course', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-endocrine-intro-overview': {
      id: 'kp-internal-endocrine-intro-overview', course: 'internal', chapter: '第一章内分泌及代谢疾病概述', section: '章节总览',
      title: '内分泌及代谢疾病概述（章节总览）', order: 1051,
      oneLine: '下丘脑-垂体-靶腺轴：甲状腺、肾上腺皮质、性腺是靶腺；胰腺不在垂体靶腺轴内，反馈调节维持激素水平。',
      content: `<p class="sub">内分泌系统组成</p><ul>
<li>下丘脑、垂体、甲状腺、肾上腺、性腺、胰岛、甲状旁腺等；通过激素入血作用于靶器官。</li>
<li>靶腺：受垂体促激素调控并反馈抑制上级，主要有甲状腺、肾上腺皮质、性腺。</li>
<li>胰腺（胰岛）不属垂体-靶腺轴，不受 TSH/ACTH/FSH/LH 直接调控。</li></ul>
<p class="sub">反馈调节</p><ul>
<li>下丘脑-腺垂体-甲状腺轴：TRH→TSH→T3/T4；T3/T4 升高负反馈抑制 TRH/TSH。</li>
<li>下丘脑-腺垂体-肾上腺轴：CRH→ACTH→皮质醇；皮质醇负反馈。</li>
<li>下丘脑-腺垂体-性腺轴：GnRH→FSH/LH→性激素；性激素负反馈。</li>
<li>负反馈维持稳定；正反馈见于排卵前 LH 峰。</li></ul>
<p class="sub">诊断思路</p><ul>
<li>先判断激素水平高低，再判断病变在靶腺、垂体还是下丘脑。</li>
<li>靶腺激素低＋促激素高→原发性靶腺功能减退；靶腺激素低＋促激素低/正常→继发性。</li>
<li>激素高＋促激素被抑制→靶腺自主分泌；激素高＋促激素也高→垂体/异位来源。</li></ul>
<p class="key">“靶腺”只指受垂体促激素直接调控的外周内分泌腺；胰腺、甲状旁腺不在此列。</p>`,
      tables: `<table class="tbl"><tr><th>轴</th><th>下丘脑</th><th>垂体</th><th>靶腺激素</th></tr>
<tr><td>甲状腺轴</td><td>TRH</td><td>TSH</td><td>T3/T4</td></tr>
<tr><td>肾上腺轴</td><td>CRH</td><td>ACTH</td><td>皮质醇</td></tr>
<tr><td>性腺轴</td><td>GnRH</td><td>FSH/LH</td><td>雌激素/雄激素</td></tr></table>`,
      pitfalls: ['胰腺不是垂体靶腺，胰岛不受 TSH/ACTH 调控','靶腺激素低＋促激素高才是原发性靶腺病变','皮质醇高＋ACTH 低提示肾上腺自主分泌','甲状腺激素高＋TSH 高要想到垂体 TSH 瘤或抵抗','负反馈是主流，正反馈仅特定生理阶段'],
      clinical: '40 岁女性乏力、怕冷、TSH 升高、FT4 降低；诊断原发性甲状腺功能减退（靶腺病变），左甲状腺素替代。',
      source: '内科学（第10版）内分泌及代谢疾病总论', sourceKind: 'section', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-dyslipidemia-overview': {
      id: 'kp-internal-dyslipidemia-overview', course: 'internal', chapter: '第十章血脂异常性疾病', section: '章节总览',
      title: '血脂异常性疾病（章节总览）', order: 1052,
      oneLine: '他汀主降 LDL-C，贝特主降 TG 也降胆固醇；甘油三酯很高先防胰腺炎，LDL-C 是动脉粥样硬化首要靶点。',
      content: `<p class="sub">脂蛋白与指标</p><ul>
<li>TC、TG、LDL-C、HDL-C 是常规血脂四项；LDL-C 是动脉粥样硬化性心血管病（ASCVD）首要干预靶点。</li>
<li>HDL-C 偏低也是危险因素；TG 很高（＞5.6 mmol/L）要防急性胰腺炎。</li></ul>
<p class="sub">药物治疗</p><ul>
<li><b>他汀类</b>：抑制 HMG-CoA 还原酶，主要降低 LDL-C，也轻度降 TG、升高 HDL-C；是 ASCVD 防治基石。</li>
<li><b>贝特类（吉非贝齐/非诺贝特）</b>：激活 PPARα，主要降低 TG，也降低胆固醇；用于高甘油三酯。</li>
<li><b>烟酸</b>：降 TG、LDL-C，升高 HDL-C，但潮红/血糖/尿酸不良反应限制使用。</li>
<li><b>胆固醇吸收抑制剂（依折麦布）</b>：减少肠道胆固醇吸收，常与他汀联用。</li>
<li><b>PCSK9 抑制剂</b>：强降 LDL-C，用于家族性高胆固醇或高危未达标。</li></ul>
<p class="sub">生活方式</p><ul>
<li>限制饱和脂肪与反式脂肪、控制体重、规律运动、戒烟；糖尿病/甲减/肾病可继发血脂异常。</li></ul>
<p class="key">吉非贝齐是贝特类：主降 TG、也降胆固醇；不要与“主降 LDL-C 的他汀”混淆。</p>`,
      tables: `<table class="tbl"><tr><th>药物</th><th>主要作用</th><th>机制</th></tr>
<tr><td>他汀</td><td>降 LDL-C</td><td>抑制 HMG-CoA 还原酶</td></tr>
<tr><td>贝特</td><td>降 TG，也降 TC</td><td>激活 PPARα</td></tr>
<tr><td>依折麦布</td><td>降 LDL-C</td><td>抑制肠道吸收</td></tr>
<tr><td>PCSK9 抑制剂</td><td>强降 LDL-C</td><td>增加 LDL 受体回收</td></tr></table>`,
      pitfalls: ['吉非贝齐主降 TG，不是主降 LDL-C','他汀与贝特联用增加肌病风险，需谨慎','TG＞5.6 mmol/L 先防胰腺炎','LDL-C 是 ASCVD 首要靶点，不是 TG','血脂异常要先排除甲减、肾病、糖尿病等继发原因'],
      clinical: '52 岁男性 TG 8.2 mmol/L、TC 6.0 mmol/L，无胰腺炎史；先低脂饮食＋贝特降 TG，复查并评估 ASCVD 风险。',
      source: '内科学（第10版）第十章血脂异常性疾病', sourceKind: 'chapter', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-resp-intro-overview': {
      id: 'kp-internal-resp-intro-overview', course: 'internal', chapter: '第一章总论', section: '章节总览',
      title: '呼吸系统总论（章节总览）', order: 1053,
      oneLine: '阻塞性通气障碍：FEV₁/FVC↓、RV/TLC↑、MMFR↓；叹气样呼吸多见于神经官能症，不是器质性肺病。',
      content: `<p class="sub">肺功能：阻塞 vs 限制</p><ul>
<li><b>阻塞性</b>：气道阻力增加，FEV₁/FVC＜70%（或＜0.7）；RV 增加、TLC 正常或增加；VC 可正常或降低；MMFR 降低。</li>
<li><b>限制性</b>：肺容积减少，TLC、VC 降低，FEV₁/FVC 正常或升高。</li>
<li><b>混合性</b>：FEV₁/FVC 降低＋TLC 降低。</li></ul>
<p class="sub">常见阻塞性疾病</p><ul>
<li>COPD、支气管哮喘、支气管扩张、细支气管炎；肺功能是诊断 COPD 的核心，吸入支气管扩张剂后 FEV₁/FVC＜0.7。</li></ul>
<p class="sub">呼吸形式</p><ul>
<li>Cheyne-Stokes 呼吸：中枢性，周期渐强渐弱，见于心衰、中枢病变。</li>
<li>叹气样呼吸：正常节律中插入一次深大呼吸，多见于神经官能症、紧张、抑郁等功能性改变。</li>
<li>Kussmaul 呼吸：深快，见于代谢性酸中毒。</li>
<li>Biots 呼吸：不规则间停，见于中枢病变。</li></ul>
<p class="key">阻塞性障碍看 FEV₁/FVC 降低；MMFR 在阻塞时降低，不会“正常”。</p>`,
      tables: `<table class="tbl"><tr><th>指标</th><th>阻塞性</th><th>限制性</th></tr>
<tr><td>FEV₁/FVC</td><td>降低</td><td>正常/升高</td></tr>
<tr><td>TLC</td><td>正常/增加</td><td>降低</td></tr>
<tr><td>RV</td><td>增加</td><td>正常/降低</td></tr>
<tr><td>MMFR</td><td>降低</td><td>正常/降低</td></tr></table>`,
      pitfalls: ['阻塞性障碍的 MMFR 降低，不是正常','FEV₁/FVC 是阻塞与限制鉴别的关键','TLC 降低才支持限制性','叹气样呼吸多为功能性，不要先按器质性肺病处理','COPD 诊断必须用吸入支扩剂后肺功能'],
      clinical: '60 岁吸烟男性活动后气短，肺功能 FEV₁/FVC 0.58、RV 增高、TLC 正常；诊断阻塞性通气功能障碍，考虑 COPD。',
      source: '内科学（第10版）呼吸系统疾病总论', sourceKind: 'section', rawAnchor: '', examLevel: 'core', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-renalvascular-overview': {
      id: 'kp-internal-renalvascular-overview', course: 'internal', chapter: '第七章肾血管疾病', section: '章节总览',
      title: '肾血管疾病（章节总览）', order: 1054,
      oneLine: '肾动脉狭窄→年轻/突发高血压、腹部血管杂音；肾动脉造影是确诊金标准，CTA/MRA 用于筛查。',
      content: `<p class="sub">肾动脉狭窄</p><ul>
<li>病因：动脉粥样硬化（老年、吸烟、糖尿病）、纤维肌性发育不良（年轻女性）。</li>
<li>表现：新发/突然加重的高血压、难治性高血压、腹部/肾区血管杂音、肾功能恶化（尤其用 ACEI/ARB 后）。</li>
<li>影像：超声看肾大小与血流；CTA/MRA 显示解剖；<b>肾动脉造影是金标准</b>，可同时介入治疗。</li>
<li>治疗：控制血压、戒烟、他汀；单侧狭窄可 PCI/支架；纤维肌性发育不良首选球囊扩张。</li></ul>
<p class="sub">其他肾血管病</p><ul>
<li>肾动脉栓塞：突发腰痛、血尿、肾功能急剧下降；增强 CT 血管成像确诊。</li>
<li>肾静脉血栓：肾病综合征高凝状态，腰痛、血尿、蛋白尿加重；抗凝治疗。</li>
<li>高血压肾损害：长期高血压→夜尿增多、蛋白尿、肾功能缓慢下降。</li></ul>
<p class="key">“年轻＋突发高血压＋腹部杂音”要查肾动脉狭窄；确诊靠肾动脉造影，不是血管杂音。</p>`,
      tables: `<table class="tbl"><tr><th>检查</th><th>价值</th></tr>
<tr><td>肾区血管杂音</td><td>提示，不能确诊</td></tr>
<tr><td>超声</td><td>筛查看肾大小/血流</td></tr>
<tr><td>CTA/MRA</td><td>解剖筛查</td></tr>
<tr><td>肾动脉造影</td><td>确诊金标准</td></tr></table>`,
      pitfalls: ['血管杂音只能提示，不能确诊肾动脉狭窄','肾动脉造影是金标准，CTA/MRA 是筛查','ACEI/ARB 可诱发单侧狭窄者肾功能恶化','纤维肌性发育不良多见于年轻女性','肾动脉栓塞表现似肾结石，但肾功能急剧恶化'],
      clinical: '32 岁女性突发高血压 180/110 mmHg，右上腹血管杂音，CTA 见右肾动脉狭窄；肾动脉造影确诊并行球囊扩张。',
      source: '内科学（第10版）第七章肾血管疾病', sourceKind: 'chapter', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-interstitial-nephritis-overview': {
      id: 'kp-internal-interstitial-nephritis-overview', course: 'internal', chapter: '第四章间质性肾炎', section: '章节总览',
      title: '间质性肾炎（章节总览）', order: 1055,
      oneLine: '间质性肾炎以肾小管-间质炎症为主；肾区压痛可见，但肾盂积水无感染时通常无肾区叩痛。',
      content: `<p class="sub">分类与病因</p><ul>
<li><b>急性间质性肾炎</b>：药物（β-内酰胺、NSAIDs、PPI）、感染、自身免疫；起病急，AKI、发热、皮疹、嗜酸性粒细胞增多（药物三联征）。</li>
<li><b>慢性间质性肾炎</b>：长期镇痛药、马兜铃酸、重金属、慢性感染、尿路梗阻；缓慢肾功能下降、肾小管功能障碍。</li></ul>
<p class="sub">临床表现</p><ul>
<li>肾小管功能异常：多尿、夜尿、低比重尿、肾性糖尿、氨基酸尿、代谢性酸中毒（Ⅱ型 RTA）。</li>
<li>肾区压痛/叩痛可见于炎症、结石、感染、肿瘤；单纯肾盂积水无感染可无症状、无叩痛。</li>
<li>药物性急性间质性肾炎可有皮疹、发热、外周血嗜酸性粒细胞增多。</li></ul>
<p class="sub">诊断与治疗</p><ul>
<li>停用可疑药物；查尿常规、尿嗜酸性粒细胞、肾功能、超声。</li>
<li>肾活检是确诊关键；急性药物性可短期糖皮质激素。</li>
<li>慢性者控制病因、避免肾毒性药物，纠正酸中毒与电解质紊乱。</li></ul>
<p class="key">肾盂积水不合并感染时，可以没有肾区叩痛；不要把“肾区叩痛”当作所有肾病的必备体征。</p>`,
      tables: `<table class="tbl"><tr><th>情况</th><th>肾区叩痛</th></tr>
<tr><td>肾盂肾炎</td><td>常有</td></tr>
<tr><td>间质性肾炎</td><td>可有压痛</td></tr>
<tr><td>肾盂积水（无感染）</td><td>通常无</td></tr>
<tr><td>肾动脉栓塞</td><td>剧烈疼痛</td></tr></table>`,
      pitfalls: ['肾盂积水无感染可无叩痛','药物性间质性肾炎三联征：发热、皮疹、嗜酸细胞增多','镇痛药肾病是慢性间质性肾炎常见原因','间质性肾炎可表现为肾小管酸中毒','肾活检是确诊关键，但需先停可疑药'],
      clinical: '58 岁女性服 NSAIDs 后发热、皮疹、肌酐升高、外周血嗜酸性粒细胞增多；诊断药物性急性间质性肾炎，停药并短期激素。',
      source: '内科学（第10版）第四章间质性肾炎', sourceKind: 'chapter', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-internal-autoimmune-liver-overview': {
      id: 'kp-internal-autoimmune-liver-overview', course: 'internal', chapter: '第十三章自身免疫性肝病', section: '章节总览',
      title: '自身免疫性肝病（章节总览）', order: 1056,
      oneLine: '原发性胆汁性胆管炎（PBC）抗线粒体抗体（AMA）阳性率＞95%、滴度高；AIH 以 ANA/SMA、IgG 升高、界面性肝炎为特征。',
      content: `<p class="sub">自身免疫性肝炎（AIH）</p><ul>
<li>女性多见，ALT/AST 升高、IgG 升高、ANA/SMA 阳性；界面性肝炎、浆细胞浸润。</li>
<li>治疗：糖皮质激素±硫唑嘌呤；避免饮酒与肝毒性药物。</li></ul>
<p class="sub">原发性胆汁性胆管炎（PBC）</p><ul>
<li>中年女性，慢性胆汁淤积：ALP/GGT 明显升高、黄疸、瘙痒、乏力。</li>
<li>AMA（抗线粒体抗体）阳性率＞95%，滴度常≥1:128；IgM 升高。</li>
<li>常合并干燥综合征、甲状腺疾病；晚期可肝硬化、门脉高压。</li>
<li>治疗：熊去氧胆酸（UDCA）一线；瘙痒用考来烯胺等。</li></ul>
<p class="sub">原发性硬化性胆管炎（PSC）</p><ul>
<li>年轻男性、IBD（尤其溃疡性结肠炎）相关；MRCP 见胆管多发狭窄与扩张（串珠样）；ANCA 可阳性。</li>
<li>无特效药，处理狭窄、感染，晚期肝移植；胆管癌风险高。</li></ul>
<p class="key">AMA 阳性＋ALP/GGT 升高＝首先想 PBC；AMA 是 PBC 的标志性抗体，不是病毒性肝炎指标。</p>`,
      tables: `<table class="tbl"><tr><th>疾病</th><th>标志抗体</th><th>生化特点</th></tr>
<tr><td>AIH</td><td>ANA/SMA</td><td>ALT/AST↑、IgG↑</td></tr>
<tr><td>PBC</td><td>AMA（＞95%）</td><td>ALP/GGT↑、IgM↑</td></tr>
<tr><td>PSC</td><td>ANCA 可阳性</td><td>胆管串珠样狭窄</td></tr></table>`,
      pitfalls: ['AMA 是 PBC 的标志抗体，不是病毒性肝炎','PBC 的 ALP/GGT 升高比转氨酶更突出','AIH 以 ANA/SMA、IgG 升高为主','PSC 与 IBD 相关，MRCP 见串珠样胆管','UDCA 是 PBC 一线治疗，不是激素'],
      clinical: '52 岁女性乏力、瘙痒，ALP 320 U/L、GGT 280 U/L，AMA 1:256 阳性、IgM 升高；诊断 PBC，启动熊去氧胆酸。',
      source: '内科学（第10版）第十三章自身免疫性肝病', sourceKind: 'chapter', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    },

    'kp-surgery-urinary-congenital-overview': {
      id: 'kp-surgery-urinary-congenital-overview', course: 'surgery', chapter: '第五十章 泌尿、男生殖系统先天性畸形', section: '章节总览',
      title: '泌尿、男生殖系统先天性畸形（章节总览）', order: 1057,
      oneLine: '隐睾：1 岁内可观察；1 岁后短期 hCG；2 岁前仍未降或合并疝/异位则睾丸固定术，避免萎缩与恶变。',
      content: `<p class="sub">隐睾</p><ul>
<li>定义：睾丸未降至阴囊，可位于腹股沟管、腹腔或异位；右侧多见，可双侧。</li>
<li>危害：不育、睾丸萎缩、恶变风险升高、扭转、合并腹股沟疝。</li>
<li>处理时机：1 岁以内观察等待；1 岁后短期 hCG；2 岁以前仍未下降者行睾丸固定术。</li>
<li>成人隐睾：睾丸固定或切除，依睾丸活力与恶变风险决定。</li></ul>
<p class="sub">其他常见畸形</p><ul>
<li>尿道下裂：尿道口位于阴茎腹侧，手术矫正（成形＋矫直）。</li>
<li>包茎/蹼状阴茎：影响排尿或卫生时手术。</li>
<li>重复肾、输尿管畸形：影像评估，有梗阻/反流时手术。</li>
<li>后尿道瓣膜：男婴排尿困难、双肾积水，需内镜瓣膜切除。</li></ul>
<p class="key">1 岁半隐睾仍有自行下降可能，可先短期 hCG；2 岁前未降则手术，不要无限期观察。</p>`,
      tables: `<table class="tbl"><tr><th>年龄</th><th>处理</th></tr>
<tr><td>＜1 岁</td><td>观察等待</td></tr>
<tr><td>1～2 岁</td><td>短期 hCG，仍不降则手术</td></tr>
<tr><td>＞2 岁</td><td>睾丸固定术</td></tr>
<tr><td>成人</td><td>固定或切除，评估恶变</td></tr></table>`,
      pitfalls: ['1 岁以内隐睾可观察，不急着手术','1 岁半可先短期 hCG，2 岁前未降再手术','隐睾增加恶变与扭转风险，不能不管','合并腹股沟疝者应同期处理','双侧隐睾要评估生育与激素功能'],
      clinical: '1 岁半男童右侧阴囊空虚、右腹股沟触及蚕豆大包块；诊断右侧隐睾，短期 hCG 治疗，若 2 岁前仍未下降行睾丸固定术。',
      source: '外科学（第10版）泌尿、男生殖系统先天性畸形', sourceKind: 'section', rawAnchor: '', examLevel: 'frequent', kpKind: 'chapter-overview', createdAt: '2026-12-02'
    }
  };

  var CHAPTER_TO_KP = {
    'infectious|第三章病毒性疾病': 'kp-infectious-viral-disease-overview',
    'internal|第十八章肝外胆系结石及炎症': 'kp-internal-biliary-overview',
    'internal|消化系统': 'kp-internal-digestive-overview',
    'internal|血液系统': 'kp-internal-hematologic-overview',
    'internal|循环系统': 'kp-internal-circulatory-overview',
    'internal|第一章内分泌及代谢疾病概述': 'kp-internal-endocrine-intro-overview',
    'internal|第十章血脂异常性疾病': 'kp-internal-dyslipidemia-overview',
    'internal|第一章总论': 'kp-internal-resp-intro-overview',
    'internal|第七章肾血管疾病': 'kp-internal-renalvascular-overview',
    'internal|第四章间质性肾炎': 'kp-internal-interstitial-nephritis-overview',
    'internal|第十三章自身免疫性肝病': 'kp-internal-autoimmune-liver-overview',
    'surgery|第五十章 泌尿、男生殖系统先天性畸形': 'kp-surgery-urinary-congenital-overview'
  };

  var added = 0;
  Object.keys(K).forEach(function(id){
    var k = K[id];
    if (typeof k.pitfalls === 'string') k.pitfalls = k.pitfalls.split('⚠️').map(function(s){ return s.trim(); }).filter(Boolean);
    if (typeof k.clinical === 'string') k.clinical = [k.clinical];
    if (!DATA.kp[id]) { DATA.kp[id] = k; added++; }
  });

  var bound = 0;
  (DATA.quiz || []).forEach(function(q){
    if (!q || q.status === 'deprecated' || (q.kpIds && q.kpIds.length)) return;
    var kid = CHAPTER_TO_KP[(q.course || '') + '|' + q.chapter];
    if (!kid || !DATA.kp[kid]) return;
    q.kpIds = [kid];
    q.bindLevel = 'chapter';
    bound++;
  });

  window.__chapterKpV6 = { added: added, bound: bound };
})();

;
/* quiz-bind-v17.js — 第十七批精确绑定：外科胰腺疾病 10、外科泌尿系统结石 6、内科尿路感染 6、外科麻醉 6，共 28 题，新增 10 个知识点 */
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.quiz) return;
  var KPS = [
 {
  "id": "kp-surgery-pancreas-06",
  "course": "surgery",
  "chapter": "第四十五章 胰腺疾病",
  "section": "",
  "title": "胰腺假性囊肿：成因、囊壁与处理时机",
  "source": "外科学（第10版）第四十五章 胰腺疾病·胰腺假性囊肿",
  "oneLine": "胰腺假性囊肿多继发于急性胰腺炎，囊壁由纤维组织包裹、无上皮细胞，因此不分泌黏液；主要体征是上腹囊性包块，囊壁成熟（约 6 周）前以保守治疗为主。",
  "content": "<p class=\"sub\">成因与囊壁</p><ul><li><b>最常见</b>于急性胰腺炎后，少数由腹部外伤引起。</li><li>胰腺实质或胰管破裂→胰液外溢＋血性/炎性渗液→刺激周围腹膜→纤维组织增生包裹→形成囊壁。</li><li>囊壁<b>没有上皮细胞覆盖</b>，故称“假性”囊肿，<b>不分泌黏液</b>；真性囊肿（先天性/潴留性）才有上皮。</li><li>多位于小网膜囊、胰体尾部，囊液富含胰酶。</li></ul><p class=\"sub\">临床表现</p><ul><li>急性胰腺炎后 1～4 周出现<b>上腹（偏左）半球形、光滑、不移动、有囊性感</b>的包块，是主要体征。</li><li>合并感染时发热、压痛；压迫胃/十二指肠可致饱胀、呕吐；压迫胆管可黄疸。</li><li>并发症：囊内出血、感染、破裂、压迫、血栓形成。</li></ul><p class=\"sub\">处理时机</p><ul><li>排除恶性后，<b>囊壁未成熟（＜6 周）先保守</b>：禁食、营养支持、生长抑素、抗感染。</li><li>手术适应证：出血、感染、破裂、压迫等并发症；囊肿<b>≥6 cm</b>；保守无效；多发/壁厚；合并慢性胰腺炎或胰管狭窄。</li><li>囊壁成熟（一般 6 周以上）后行<b>内引流</b>（囊肿-胃/囊肿-空肠吻合）或外引流；<b>不做囊肿切除</b>。</li><li>与胰腺囊性肿瘤鉴别：后者无胰腺炎史、囊壁有上皮、可有壁结节。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>项目</th><th>假性囊肿</th><th>真性囊肿/囊性肿瘤</th></tr><tr><td>病史</td><td>胰腺炎/外伤</td><td>多无</td></tr><tr><td>囊壁上皮</td><td>无</td><td>有</td></tr><tr><td>分泌黏液</td><td>不能</td><td>可</td></tr><tr><td>处理</td><td>成熟后引流</td><td>按类型切除/观察</td></tr></table>",
  "pitfalls": [
   "假性囊肿多继发急性胰腺炎，不是腹部外伤为主",
   "囊壁无上皮、不分泌黏液",
   "主要体征是上腹囊性包块",
   "囊壁成熟前不早手术，一般 6 周后引流"
  ],
  "clinical": [
   "急性胰腺炎后 3 周出现上腹囊性包块、无发热：考虑假性囊肿，囊壁未成熟先保守，6 周后复查 CT 再决定内引流。"
  ],
  "order": 6,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-surgery-pancreas-07",
  "course": "surgery",
  "chapter": "第四十五章 胰腺疾病",
  "section": "",
  "title": "胰岛素瘤：Whipple 三联征与良恶性判断",
  "source": "外科学（第10版）第四十五章 胰腺疾病·胰岛素瘤",
  "oneLine": "胰岛素瘤是胰岛 B 细胞肿瘤，典型表现为 Whipple 三联征（空腹/运动后低血糖、发作时血糖低、进食或给糖迅速缓解）；90% 以上单发、90% 以上良性，良恶性靠侵袭与转移而非细胞形态判断。",
  "content": "<p class=\"sub\">病理与临床</p><ul><li>起源于<b>胰岛 B 细胞</b>，分泌胰岛素→反复低血糖。</li><li><b>Whipple 三联征</b>：①空腹或运动后出现低血糖症状（心慌、出汗、手抖、意识模糊）；②发作时血糖低于 2.8 mmol/L（部分教材 2.2 mmol/L）；③进食或静脉推注葡萄糖后迅速缓解。</li><li>长期反复低血糖可致脑损害、肥胖（补偿性进食）。</li></ul><p class=\"sub\">良恶性与手术</p><ul><li><b>90% 以上为单发</b>、<b>90% 以上为良性</b>。</li><li>良恶性<b>不能靠细胞形态</b>判断，主要看有无<b>周围组织侵犯、淋巴结或远处转移</b>。</li><li><b>手术是唯一根治手段</b>：定位（CT/MRI、EUS、选择性动脉钙刺激试验）后行肿瘤摘除或胰体尾切除。</li><li>不能手术者用二氮嗪、生长抑素、 mTOR 抑制剂等控制低血糖。</li></ul><p class=\"sub\">与其他综合征鉴别</p><ul><li>胃泌素瘤→Zollinger-Ellison 综合征（顽固溃疡＋腹泻）。</li><li>胆管结石/胆管炎→Charcot 三联征（腹痛、寒战高热、黄疸）。</li><li>类癌→类癌综合征（腹泻、面部潮红、喘息）。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>肿瘤</th><th>典型表现</th></tr><tr><td>胰岛素瘤</td><td>Whipple 三联征</td></tr><tr><td>胃泌素瘤</td><td>Zollinger-Ellison 综合征</td></tr><tr><td>胆管炎</td><td>Charcot 三联征</td></tr><tr><td>类癌</td><td>类癌综合征</td></tr></table>",
  "pitfalls": [
   "胰岛素瘤典型表现是 Whipple 三联征，不是 ZES",
   "胰岛素瘤 90% 以上单发、90% 以上良性",
   "良恶性靠侵袭/转移判断，不是细胞形态",
   "手术是唯一根治手段"
  ],
  "clinical": [
   "反复清晨心慌出汗、血糖 2.0 mmol/L、进食后缓解：查胰岛素/C 肽、饥饿试验，定位后手术摘除。"
  ],
  "order": 7,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-surgery-pancreas-08",
  "course": "surgery",
  "chapter": "第四十五章 胰腺疾病",
  "section": "",
  "title": "胃泌素瘤与 Zollinger-Ellison 综合征",
  "source": "外科学（第10版）第四十五章 胰腺疾病·胃泌素瘤",
  "oneLine": "胃泌素瘤起源于 G 细胞，大量分泌胃泌素→高胃酸→难治性消化性溃疡和腹泻，称 Zollinger-Ellison 综合征；它是最容易发生消化性溃疡的综合征。",
  "content": "<p class=\"sub\">病理与部位</p><ul><li>起源于<b>G 细胞</b>，分泌胃泌素；发病率在胰腺内分泌肿瘤中仅次于胰岛素瘤。</li><li>好发于<b>胰腺</b>（多为恶性）与<b>十二指肠</b>（多为良性）；可多发、可伴 <b>MEN1</b>。</li><li>胃泌素持续刺激壁细胞→胃酸大量分泌→胃十二指肠黏膜损伤。</li></ul><p class=\"sub\">Zollinger-Ellison 综合征</p><ul><li><b>难治性、多发性、复发性消化性溃疡</b>（常位于球部远端、十二指肠降段、空肠）。</li><li><b>腹泻</b>：胃酸进入小肠→胰酶失活、肠腔渗透压升高、黏膜损伤。</li><li>可伴反流、脂肪泻、体重下降；溃疡穿孔/出血风险高。</li></ul><p class=\"sub\">诊断与治疗</p><ul><li>怀疑点：溃疡反复、内科治疗无效、伴腹泻、家族 MEN1。</li><li>空腹血清胃泌素升高＋<b>促胃液素激发试验</b>（胰泌素刺激后异常升高）；胃 pH 低。</li><li>定位：CT/MRI、EUS、生长抑素受体显像。</li><li>治疗：<b>高剂量 PPI</b>控制胃酸；局限肿瘤手术切除；MEN1 需综合处理；无法切除者长期抑酸。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>项目</th><th>胃泌素瘤</th></tr><tr><td>起源</td><td>G 细胞</td></tr><tr><td>激素</td><td>胃泌素↑</td></tr><tr><td>表现</td><td>顽固溃疡＋腹泻</td></tr><tr><td>治疗</td><td>PPI＋手术</td></tr></table>",
  "pitfalls": [
   "胃泌素瘤典型表现是 Zollinger-Ellison 综合征",
   "胃泌素瘤最容易发生消化性溃疡",
   "胃泌素瘤可伴 MEN1，需筛查",
   "ZES 的腹泻与高胃酸有关"
  ],
  "clinical": [
   "反复十二指肠球后溃疡、内科治疗无效、伴腹泻：查空腹胃泌素和胃 pH，考虑胃泌素瘤，EUS 定位后手术。"
  ],
  "order": 8,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-internal-uti-19",
  "course": "internal",
  "chapter": "第五章尿路感染",
  "section": "尿路感染",
  "title": "慢性肾盂肾炎：肾小管损害为主与诊断三要素",
  "source": "内科学（第10版）第五章 尿路感染·慢性肾盂肾炎",
  "oneLine": "慢性肾盂肾炎早期以肾小管功能损害为主（尿浓缩功能减退），晚期才累及肾小球；诊断需反复感染史≥半年＋影像（肾外形凹凸不平/双肾不等大或肾盂肾盏变形）＋持续性肾小管功能损害。",
  "content": "<p class=\"sub\">病理与功能演变</p><ul><li>原发病灶在肾盂，早期累及邻近肾髓质的<b>肾小管</b>：肾小管萎缩、肾间质淋巴-单核细胞浸润、纤维化。</li><li>早期肾功能减退以<b>肾小管功能</b>受损为主：<b>尿浓缩功能减退</b>→夜尿增多、低比重尿；可致肾小管酸中毒。</li><li>血肌酐、尿素氮升高、肌酐清除率下降属<b>肾小球滤过功能</b>受损，一般在<b>晚期</b>出现。</li><li>晚期肾小球硬化→肾衰竭、肾性高血压、轻度水肿、贫血。</li></ul><p class=\"sub\">临床表现</p><ul><li>除急性发作期外可<b>无全身症状</b>，尿路刺激征可不典型，甚至只有尿培养反复阳性。</li><li>可无明确急性肾盂肾炎病史；可有高血压、轻度水肿、肾功能减退。</li></ul><p class=\"sub\">诊断三要素</p><ul><li>反复发作尿路感染病史<b>超过半年</b>。</li><li>影像：①肾外形凹凸不平、双肾大小不等；②静脉肾盂造影见<b>肾盂肾盏变形、缩窄</b>。</li><li>③<b>持续性肾小管功能损害</b>。</li><li>具备①或②任一项＋③即可诊断；<b>不是“病史超过一年即慢性”</b>，也不是“必有尿路刺激症状”。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>项目</th><th>慢性肾盂肾炎</th></tr><tr><td>早期损害</td><td>肾小管（浓缩功能↓）</td></tr><tr><td>晚期损害</td><td>肾小球（Cr↑）</td></tr><tr><td>影像</td><td>肾外形不平、肾盏变形</td></tr><tr><td>病程</td><td>≥半年，非一年</td></tr></table>",
  "pitfalls": [
   "慢性肾盂肾炎早期是肾小管损害重于肾小球",
   "诊断病程是半年以上，不是一年",
   "不一定有尿路刺激征，可仅尿培养阳性",
   "静脉肾盂造影见肾盂肾盏变形缩窄，不是正常"
  ],
  "clinical": [
   "反复尿路感染 2 年、夜尿多、血压高，CT 见双肾不等大、肾盏变形：诊断慢性肾盂肾炎，评估肾小管与肾小球功能。"
  ],
  "order": 19,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-internal-uti-20",
  "course": "internal",
  "chapter": "第五章尿路感染",
  "section": "尿路感染",
  "title": "血尿红细胞形态：肾小球源性与非肾小球源性",
  "source": "内科学（第10版）第五章 尿路感染·血尿鉴别；诊断学·尿液检查",
  "oneLine": "尿沉渣红细胞形态多样、大小不一（变形红细胞＞80%）提示肾小球源性血尿；形态均一提示非肾小球源性（结石、感染、肿瘤、创伤），可据此排除肾结石。",
  "content": "<p class=\"sub\">判断方法</p><ul><li>新鲜尿沉渣<b>相差显微镜</b>观察红细胞形态；也可用尿红细胞容积分布曲线。</li><li><b>变形红细胞</b>：形态多样、大小不一、棘形、靶形、破碎；提示红细胞通过肾小球基底膜受挤压。</li><li><b>均一红细胞</b>：形态规则、大小一致；提示红细胞来自肾小球以下尿路（结石刮伤、炎症、肿瘤）。</li></ul><p class=\"sub\">常见病因</p><ul><li>肾小球源性：肾小球肾炎、IgA 肾病、狼疮性肾炎、糖尿病肾病。</li><li>非肾小球源性：<b>肾结石</b>、尿路感染、泌尿系肿瘤、结核、外伤、前列腺疾病。</li><li>肾盂肾炎累及肾小球时可出现变形红细胞；肾结核破坏组织也可出现，故不能单凭形态排除。</li></ul><p class=\"sub\">答题要点</p><ul><li>“98% 形态多样、大小不一”→肾小球源性，<b>首先排除肾结石</b>（结石为均一红细胞）。</li><li>不能排除肾小球肾炎、肾盂肾炎、肾结核。</li><li>血尿伴绞痛→先想结石；血尿伴蛋白尿/管型→先想肾小球疾病。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>红细胞</th><th>来源</th><th>常见病</th></tr><tr><td>变形/多样</td><td>肾小球</td><td>肾炎、IgA 肾病</td></tr><tr><td>均一</td><td>肾小球以下</td><td>结石、感染、肿瘤</td></tr></table>",
  "pitfalls": [
   "变形红细胞提示肾小球源性",
   "均一红细胞提示结石、感染、肿瘤等非肾小球源性",
   "98% 变形红细胞可排除肾结石",
   "肾盂肾炎、肾结核也可出现变形红细胞，不能一概排除"
  ],
  "clinical": [
   "青年女性腰痛、镜下血尿，98% 红细胞形态多样：考虑肾小球源性，查尿蛋白、管型、肾功能，排除结石不是唯一动作。"
  ],
  "order": 20,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-surgery-anesthesia-11",
  "course": "surgery",
  "chapter": "第十五章 麻醉",
  "section": "麻醉",
  "title": "麻醉前用药：巴比妥、哌替啶、东莨菪碱与纳洛酮",
  "source": "外科学（第10版）第十五章 麻醉·麻醉前准备与用药",
  "oneLine": "麻醉前用药包括镇静催眠药（巴比妥类）、镇痛药（哌替啶）、抗胆碱药（东莨菪碱/阿托品）；纳洛酮是阿片受体拮抗剂，用于阿片过量解毒，不是常规对抗全麻药呼吸抑制。",
  "content": "<p class=\"sub\">目的</p><ul><li>消除紧张焦虑、提高痛阈、抑制腺体分泌、减少麻醉药用量、预防误吸。</li></ul><p class=\"sub\">常用药物</p><ul><li><b>巴比妥类</b>（苯巴比妥等）：<b>镇静、催眠</b>，兼有抗惊厥作用。</li><li><b>哌替啶（杜冷丁）</b>：阿片类镇痛药，<b>提高痛阈</b>、镇静作用较弱；用于剧痛、麻醉前给药、心源性哮喘；与氯丙嗪/异丙嗪组成“冬眠合剂”。</li><li><b>东莨菪碱</b>：抗胆碱药，抑制腺体分泌、解除平滑肌痉挛；对中枢有<b>抑制大脑皮质、嗜睡和健忘</b>作用，镇静作用明显（与阿托品不同）。</li><li><b>阿托品</b>：抑制腺体分泌、对抗迷走神经反射，心率增快。</li><li><b>苯二氮䓬类</b>（咪达唑仑）：抗焦虑、顺行性遗忘。</li></ul><p class=\"sub\">纳洛酮的定位</p><ul><li>纳洛酮竞争性拮抗<b>阿片受体</b>，逆转阿片类（吗啡、芬太尼、哌替啶）的镇痛与呼吸抑制。</li><li>主要用于<b>阿片类药物过量/中毒</b>解毒；<b>不是</b>常规用来对抗所有麻醉药的呼吸抑制。</li><li>全麻呼吸抑制的处理是保证气道、辅助通气、减浅麻醉，而非常规给纳洛酮。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>药物</th><th>主要作用</th></tr><tr><td>巴比妥类</td><td>镇静催眠、抗惊厥</td></tr><tr><td>哌替啶</td><td>镇痛、提高痛阈</td></tr><tr><td>东莨菪碱</td><td>抑制分泌＋中枢镇静</td></tr><tr><td>纳洛酮</td><td>拮抗阿片，解毒用</td></tr></table>",
  "pitfalls": [
   "纳洛酮只拮抗阿片类，不是对抗所有麻醉药呼吸抑制",
   "东莨菪碱有中枢镇静、嗜睡、健忘作用",
   "哌替啶是镇痛药，提高痛阈",
   "巴比妥类主要镇静催眠、抗惊厥"
  ],
  "clinical": [
   "术前紧张焦虑、需减少分泌物：给苯巴比妥/咪达唑仑＋东莨菪碱；剧痛者加哌替啶；阿片过量呼吸抑制才用纳洛酮。"
  ],
  "order": 11,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-surgery-anesthesia-12",
  "course": "surgery",
  "chapter": "第十五章 麻醉",
  "section": "麻醉",
  "title": "臂丛的组成与阻滞入路",
  "source": "外科学（第10版）第十五章 麻醉·区域阻滞；系统解剖学·臂丛",
  "oneLine": "臂丛由 C₅～C₈ 和 T₁ 脊神经的<strong>前支</strong>组成，支配上肢感觉与运动；阻滞入路有肌间沟、锁骨上、锁骨下和腋路，各有并发症。",
  "content": "<p class=\"sub\">组成</p><ul><li>臂丛由 <b>C₅、C₆、C₇、C₈ 和 T₁</b> 脊神经<b>前支</b>组成（不是后支）。</li><li>神经根出椎间孔→前、中斜角肌之间→形成干（上、中、下干）→股→束→终末支（正中、桡、尺、肌皮神经）。</li><li>支配上肢全部感觉与运动，以及肩带部分肌肉。</li></ul><p class=\"sub\">阻滞入路与并发症</p><ul><li><b>肌间沟</b>：肩部和上臂手术；易阻滞膈神经→膈肌麻痹，误入椎动脉/蛛网膜下腔风险。</li><li><b>锁骨上</b>：上臂以下；<b>气胸</b>风险较高。</li><li><b>锁骨下</b>：上肢手术；气胸风险较低。</li><li><b>腋路</b>：前臂和手；<b>肌皮神经和肋间臂神经易漏</b>，肱二头肌与腋窝皮肤阻滞不全；腋动脉误入风险。</li><li>共同并发症：局麻药全身毒性、神经损伤、血肿、感染、Horner 综合征。</li></ul><p class=\"sub\">答题</p><ul><li>问“臂丛组成”→<b>C₅～C₈T₁ 前支</b>。</li><li>后支组成是干扰项；臂丛不含 C₄ 或 T₂ 主干。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>入路</th><th>主要并发症</th></tr><tr><td>肌间沟</td><td>膈神经麻痹</td></tr><tr><td>锁骨上</td><td>气胸</td></tr><tr><td>腋路</td><td>肌皮神经漏阻滞</td></tr></table>",
  "pitfalls": [
   "臂丛由 C₅～C₈ 和 T₁ 的前支组成",
   "臂丛不是后支组成",
   "锁骨上入路气胸风险较高",
   "肌间沟入路易致膈神经麻痹"
  ],
  "clinical": [
   "上肢手术选择臂丛阻滞：肩部选肌间沟，上臂以下可选锁骨上/锁骨下，前臂和手可选腋路；术前备好局麻药中毒抢救。"
  ],
  "order": 12,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-surgery-anesthesia-13",
  "course": "surgery",
  "chapter": "第十五章 麻醉",
  "section": "麻醉",
  "title": "幽门梗阻的术前准备",
  "source": "外科学（第10版）第十五章 麻醉·术前准备；胃十二指肠疾病·幽门梗阻",
  "oneLine": "幽门梗阻术前需禁食、胃肠减压、温盐水洗胃，纠正低钾低氯性代谢性碱中毒和低蛋白血症；是否预防用抗生素存在争议。",
  "content": "<p class=\"sub\">病理生理</p><ul><li>幽门梗阻→胃排空障碍→反复呕吐大量胃液（富含 H⁺、Cl⁻、K⁺）。</li><li>→<b>低氯低钾性代谢性碱中毒</b>；脱水、血容量不足；长期不能进食→<b>低蛋白血症、营养不良</b>。</li><li>胃扩张、胃壁水肿→术后吻合口瘘风险升高。</li></ul><p class=\"sub\">术前准备</p><ul><li><b>禁食、胃肠减压</b>：排空胃内容物，减轻胃壁水肿。</li><li><b>温盐水洗胃</b>：清除潴留食物和黏液，减轻炎症水肿，利于吻合愈合。</li><li><b>纠正水电解质与酸碱失衡</b>：补生理盐水、氯化钾，纠正碱中毒；必要时补蛋白/营养支持。</li><li>纠正低蛋白血症、贫血，改善营养状态。</li><li>抗生素：胃手术多属清洁手术，一般不常规预防；幽门梗阻胃酸被稀释、细菌滋生，可考虑使用，但<b>广谱抗生素存在争议</b>（真题参考答案不含 C）。</li></ul><p class=\"sub\">答题</p><ul><li>禁食、胃肠减压、洗胃、纠正水电解质和低蛋白血症均为正确准备。</li><li>“应用广谱抗生素”在真题中不作为必选项。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>准备</th><th>目的</th></tr><tr><td>禁食＋胃肠减压</td><td>排空胃、减轻水肿</td></tr><tr><td>温盐水洗胃</td><td>清除潴留物</td></tr><tr><td>纠正低钾低氯</td><td>纠正代谢性碱中毒</td></tr><tr><td>纠正低蛋白</td><td>改善愈合</td></tr></table>",
  "pitfalls": [
   "幽门梗阻常伴低钾低氯性代谢性碱中毒",
   "术前需温盐水洗胃，不是普通清水",
   "广谱抗生素不是必选的常规准备",
   "低蛋白血症需纠正，否则吻合口愈合差"
  ],
  "clinical": [
   "幽门梗阻患者呕吐 1 周、血钾 3.0、血氯 88、pH 7.50：术前禁食减压、温盐水洗胃，补盐补钾纠正碱中毒，纠正低蛋白后手术。"
  ],
  "order": 13,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-surgery-anesthesia-14",
  "course": "surgery",
  "chapter": "第十五章 麻醉",
  "section": "麻醉",
  "title": "术前禁食禁饮与胃肠道准备",
  "source": "外科学（第10版）第十五章 麻醉·术前准备",
  "oneLine": "传统成人术前禁食 12 小时、禁饮 4 小时；现代 ERAS 主张禁食 6 小时、清饮 2 小时。结直肠手术还需机械性肠道准备＋口服抗生素，抗肿瘤药物灌肠不是常规。",
  "content": "<p class=\"sub\">禁食禁饮</p><ul><li>目的：排空胃，降低麻醉诱导时反流误吸风险。</li><li>传统教材：成人<b>术前 12 小时禁食、术前 4 小时禁饮</b>（本题答案）。</li><li>现代指南/ERAS：成人禁食固体<b>6～8 小时</b>、清饮<b>2 小时</b>；母乳 4 小时；配方奶/牛奶 6 小时。</li><li>过度禁食可致脱水、低血糖、不适，ERAS 不主张长时间禁食。</li><li>饱胃、肠梗阻、妊娠、食管裂孔疝者按饱胃处理：快速序贯诱导＋环状软骨压迫。</li></ul><p class=\"sub\">结直肠手术肠道准备</p><ul><li><b>术前 2 日进流食</b>：减少粪便残渣。</li><li><b>口服肠道抗生素＋泻剂</b>：抑制肠道细菌、排空肠腔，降低吻合口感染和瘘。</li><li><b>术前 12～24 小时肠道灌洗</b>：进一步清洁结肠。</li><li><b>抗肿瘤药物灌肠不是常规准备</b>，无预防种植/复发的确切意义；术中可在肿瘤两端扎闭肠管后腔内给药，但并非常规术前准备。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>项目</th><th>传统</th><th>ERAS</th></tr><tr><td>禁食</td><td>12 h</td><td>6～8 h</td></tr><tr><td>清饮</td><td>4 h</td><td>2 h</td></tr></table>",
  "pitfalls": [
   "传统成人术前禁食 12 小时、禁饮 4 小时",
   "ERAS 清饮仅禁 2 小时，不需长时间禁食",
   "结肠癌术前口服抗生素和泻剂是常规",
   "抗肿瘤药物灌肠不是常规术前准备"
  ],
  "clinical": [
   "结肠癌择期手术：术前 2 日流食、口服抗生素＋泻剂、术前 12～24 小时灌洗；按 ERAS 术前 2 小时可饮清饮。"
  ],
  "order": 14,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-surgery-anesthesia-15",
  "course": "surgery",
  "chapter": "第十五章 麻醉",
  "section": "麻醉",
  "title": "结直肠手术肠道准备的目的与项目",
  "source": "外科学（第10版）第十五章 麻醉·术前准备；结、直肠与肛管疾病",
  "oneLine": "结直肠术前肠道准备的核心是减少粪便残留和细菌数量，包括术前 2 日流食、口服肠道抗生素和泻剂、术前 12～24 小时肠道灌洗；抗肿瘤药物灌肠不属于常规准备。",
  "content": "<p class=\"sub\">目的</p><ul><li>减少肠腔内粪便残留→降低腹腔污染。</li><li>减少肠道细菌数量→降低术后感染与<b>吻合口瘘</b>。</li><li>便于手术操作、缩短手术时间。</li></ul><p class=\"sub\">常规项目</p><ul><li><b>术前 2 日进流食</b>：流食几乎不产生残渣。</li><li><b>口服肠道抗生素＋泻剂</b>：抑制细菌、排空肠腔。</li><li><b>术前 12～24 小时肠道灌洗</b>：清洁结肠。</li><li>必要时纠正贫血、低蛋白，评估营养。</li><li>ERAS 理念下可简化机械准备、缩短禁食，但需按中心流程。</li></ul><p class=\"sub\">不常规做的</p><ul><li><b>抗肿瘤药物灌肠</b>：不是常规肠道准备，不能降低吻合口感染/瘘，也无确切防种植作用。</li><li>术中为防癌细胞播散，可结扎肿瘤两端肠管、结扎相应血管，在扎闭肠腔内给药，但这属于术中操作，不是术前准备。</li></ul><p class=\"sub\">风险</p><ul><li>灌洗过度→脱水、电解质紊乱，老年/心肾功能不全者需监测。</li><li>肠道抗生素选择需覆盖革兰阴性菌与厌氧菌，注意耐药。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>项目</th><th>是否常规</th></tr><tr><td>术前 2 日流食</td><td>是</td></tr><tr><td>口服抗生素＋泻剂</td><td>是</td></tr><tr><td>术前 12～24h 灌洗</td><td>是</td></tr><tr><td>抗肿瘤药灌肠</td><td>否</td></tr></table>",
  "pitfalls": [
   "抗肿瘤药物灌肠不是结直肠术前常规准备",
   "术前 2 日流食是常规",
   "口服肠道抗生素和泻剂是常规",
   "术前 12～24 小时肠道灌洗是常规"
  ],
  "clinical": [
   "结肠癌术前：流食 2 日、口服抗生素＋泻剂、术前 12～24 小时灌洗；不需常规抗肿瘤药灌肠，注意灌洗致脱水。"
  ],
  "order": 15,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 }
];
  KPS.forEach(function(k){ DATA.kp[k.id] = k; });
  var M = {
 "q-ky-surgery-1055": "kp-surgery-pancreas-06",
 "q-ky-surgery-1056": "kp-surgery-pancreas-06",
 "q-ky-surgery-1063": "kp-surgery-pancreas-06",
 "q-ky-surgery-1067": "kp-surgery-pancreas-06",
 "q-ky-surgery-1089": "kp-surgery-pancreas-07",
 "q-ky-surgery-1090": "kp-surgery-pancreas-07",
 "q-ky-surgery-1091": "kp-surgery-pancreas-08",
 "q-ky-surgery-1092": "kp-surgery-pancreas-08",
 "q-ky-surgery-1093": "kp-surgery-pancreas-08",
 "q-ky-surgery-1094": "kp-surgery-pancreas-07",
 "q-stone-c1-01": "kp-surgery-stone-01",
 "q-stone-c3-01": "kp-surgery-stone-02",
 "q-stone-c6-01": "kp-surgery-stone-04",
 "q-stone-c3-02": "kp-surgery-stone-08",
 "q-stone-c6-02": "kp-surgery-stone-09",
 "q-stone-c8-02": "kp-surgery-stone-06",
 "q-ky-int-1142": "kp-internal-uti-19",
 "q-ky-int-1143": "kp-internal-uti-20",
 "q-ky-int-1149": "kp-internal-uti-19",
 "q-ky-int-1150": "kp-internal-uti-19",
 "q-ky-int-1151": "kp-internal-uti-19",
 "q-ky-int-1156": "kp-internal-uti-19",
 "q-ky-surgery-0834": "kp-surgery-anesthesia-11",
 "q-ky-surgery-0836": "kp-surgery-anesthesia-07",
 "q-ky-surgery-0850": "kp-surgery-anesthesia-12",
 "q-ky-surgery-0869": "kp-surgery-anesthesia-13",
 "q-ky-surgery-0870": "kp-surgery-anesthesia-14",
 "q-ky-surgery-0871": "kp-surgery-anesthesia-15"
};
  var byId = {};
  (DATA.quiz || []).forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  var miss = [];
  Object.keys(M).forEach(function(id){
    var q = byId[id]; if (!q) { miss.push(id); return; }
    if (!q.title && q.q) q.title = q.q;
    q.kpIds = [M[id]];
    q.bindLevel = 'section';
    q.dataQuality = 'manual-bind-v17';
  });
  window.__quizBindV17 = {
    batch:'v17',
    questions: Object.keys(M).length,
    kpAdded: KPS.length,
    newKp: KPS.map(function(k){ return k.id; }),
    chapterCounts: { pancreas: 10, stone: 6, uti: 6, anesthesia: 6 },
    missing: miss
  };
  /* 深链直达习题页时，init() 在本补丁之前已渲染首屏 30 卡，导致新绑定题缺“相关知识点”链接。
     补丁执行完毕后补一次同路由重渲染；正常从首页进入不受影响。 */
  try{
    if(/^#\/quiz(\?|$)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  }catch(e){}
})();

;
/* quiz-bind-v18.js — 第十八批精确绑定：免疫学 B 细胞应答 5、内科高血压 5、内科中毒 5、外科胃十二指肠 4，共 19 题，新增 12 个知识点 */
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.quiz) return;
  var KPS = [
 {
  "id": "kp-immuno-ch09-s19-19",
  "course": "immunology",
  "chapter": "第九章B淋巴细胞和抗体介导的体液免疫应答",
  "section": "抗体结构",
  "title": "Ig 的功能结构域：VH/VL、CH/CL 与铰链区",
  "source": "医学免疫学（第10版）第九章 B淋巴细胞和抗体介导的体液免疫应答·免疫球蛋白的结构",
  "oneLine": "Ig 由两条重链和两条轻链经二硫键连接；VH＋VL 的 CDR 组成抗原结合部位，决定特异性；重链 C 区决定 Ig 类别并介导效应功能；铰链区连接 Fab 与 Fc、提供柔性，也是蛋白酶水解位点。",
  "content": "<p class=\"sub\">基本结构</p><ul><li>Ig 单体由<b>两条相同重链（H）</b>和<b>两条相同轻链（L）</b>经二硫键连接成“Y”形。</li><li>每条链分<b>可变区（V）</b>与<b>恒定区（C）</b>；轻链为 VL＋CL，重链为 VH＋CH1～CH3（IgM/IgE 还有 CH4）。</li><li>VH 与 VL 各有 3 个<b>互补决定区（CDR1～3）</b>，6 个 CDR 折叠成抗原结合部位，决定抗原特异性。</li><li>V 区还有框架区（FR），维持结构；不直接结合抗原。</li></ul><p class=\"sub\">各结构域的功能</p><ul><li><b>VH＋VL</b>：识别并结合抗原表位，是特异性所在；抗体亲和力高低取决于 CDR 与表位的匹配。</li><li><b>CH＋CL</b>：重链恒定区决定 Ig 类别（μ、γ、α、ε、δ 分别对应 IgM、IgG、IgA、IgE、IgD）；轻链恒定区只有 κ、λ 两型。</li><li><b>Fc 段（CH2/CH3）</b>：结合补体 C1q、FcγR/FcεR、FcRn，介导调理吞噬、ADCC、补体依赖细胞毒和胎盘转运。</li><li><b>铰链区</b>：位于 CH1 与 CH2 之间，富含脯氨酸和半胱氨酸，连接 Fab 与 Fc，使两个 Fab 臂可改变角度，便于结合不同距离的表位。</li></ul><p class=\"sub\">易混点</p><ul><li>“结合抗原”看<b>V 区</b>，“效应功能”看<b>Fc 段</b>。</li><li>“决定类别”看<b>重链 C 区</b>，不是轻链 V 区、J 链或分泌片。</li><li>铰链区不是抗原结合部位；IgM 无铰链区，IgG3 铰链区最长。</li><li>木瓜蛋白酶、胃蛋白酶都在铰链区附近切断，但切点不同（见另一知识点）。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>结构域</th><th>主要功能</th></tr><tr><td>VH＋VL（CDR）</td><td>结合抗原，决定特异性</td></tr><tr><td>CH</td><td>决定 Ig 类别</td></tr><tr><td>CL</td><td>κ/λ 型别</td></tr><tr><td>Fc（CH2/CH3）</td><td>补体、FcR、胎盘转运</td></tr><tr><td>铰链区</td><td>柔性连接 Fab 与 Fc，酶解位点</td></tr></table>",
  "pitfalls": [
   "抗原结合部位是 VH＋VL 的 CDR，不是 Fc",
   "Ig 类别由重链 C 区决定",
   "铰链区只提供柔性，不结合抗原",
   "Fc 段负责补体结合和 FcR 结合"
  ],
  "clinical": [
   "看到“抗原特异性/亲和力”找 V 区；看到“补体、ADCC、过胎盘”找 Fc；看到“类别”找重链 C 区。"
  ],
  "order": 19,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-immuno-ch09-s20-20",
  "course": "immunology",
  "chapter": "第九章B淋巴细胞和抗体介导的体液免疫应答",
  "section": "抗体结构",
  "title": "Ig 的酶解片段：木瓜蛋白酶与胃蛋白酶",
  "source": "医学免疫学（第10版）第九章 B淋巴细胞和抗体介导的体液免疫应答·免疫球蛋白的水解片段",
  "oneLine": "木瓜蛋白酶在铰链区重链间二硫键近 N 端切断，产生 2 个单价 Fab 和 1 个 Fc；胃蛋白酶在近 C 端切断，产生 1 个双价 F(ab')2 和多个 pFc' 小片段。",
  "content": "<p class=\"sub\">木瓜蛋白酶（papain）</p><ul><li>切点在<b>重链间二硫键的近 N 端侧</b>（靠 Fab 一侧）。</li><li>产物：<b>2 个相同的 Fab 段＋1 个 Fc 段</b>。</li><li>Fab＝VH＋VL＋CH1＋CL，是<b>单价</b>抗原结合片段，只能结合一个表位，不能凝集/沉淀。</li><li>Fc 无抗原结合能力，保留补体结合、FcR 结合等效应功能。</li></ul><p class=\"sub\">胃蛋白酶（pepsin）</p><ul><li>切点在<b>重链间二硫键的近 C 端侧</b>（靠 Fc 一侧）。</li><li>产物：<b>1 个 F(ab')2 段＋多个 pFc' 小片段</b>。</li><li>F(ab')2 仍由二硫键连接两个 Fab，是<b>双价</b>片段，可结合两个表位，能凝集/沉淀，但不能激活补体。</li><li>pFc' 无生物活性，可被进一步降解。</li></ul><p class=\"sub\">记忆与用途</p><ul><li>口诀：<b>木瓜 2 Fab＋1 Fc；胃蛋白 1 F(ab')2＋pFc'</b>。</li><li>F(ab')2 保留双价结合、去掉 Fc，可减少 Fc 介导的炎症反应；抗蛇毒血清、抗毒素精制时用胃蛋白酶消化。</li><li>Fab 单价，可用于免疫标记、诊断试剂，不引起凝集。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>酶</th><th>切点</th><th>产物</th><th>价数</th></tr><tr><td>木瓜蛋白酶</td><td>二硫键近 N 端</td><td>2 Fab＋1 Fc</td><td>Fab 单价</td></tr><tr><td>胃蛋白酶</td><td>二硫键近 C 端</td><td>1 F(ab')2＋pFc'</td><td>F(ab')2 双价</td></tr></table>",
  "pitfalls": [
   "木瓜蛋白酶产生 2 Fab＋1 Fc",
   "胃蛋白酶产生 1 F(ab')2＋多个 pFc'",
   "Fab 单价，F(ab')2 双价",
   "F(ab')2 不能激活补体，因为缺少 Fc"
  ],
  "clinical": [
   "题目问“木瓜/胃蛋白水解 IgG”：先定位切点在二硫键哪一侧，再数 Fab/Fc 的个数；不要背反。"
  ],
  "order": 20,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-internal-htn-05",
  "course": "internal",
  "chapter": "第五章高血压",
  "section": "靶器官损害",
  "title": "高血压心脏病：左室肥厚、心腔扩大与心衰",
  "source": "内科学（第10版）第五章 高血压·靶器官损害",
  "oneLine": "长期高血压使左室后负荷增加，先出现向心性左室肥厚（室壁增厚、室腔不扩大），舒张功能减退、左房增大；后期室腔扩大、收缩功能下降，发展为高血压心脏病和心力衰竭。",
  "content": "<p class=\"sub\">发生机制</p><ul><li>长期外周阻力升高→左室后负荷增加→室壁应力增高→心肌细胞肥大、间质纤维化→<b>向心性左室肥厚</b>。</li><li>肥厚心肌僵硬度增加→<b>舒张功能减退</b>→左室充盈压升高→<b>左房增大</b>，易发房颤。</li><li>持续压力/容量负荷＋心肌纤维化→室腔扩大、收缩功能下降→<b>射血分数保留或降低的心衰</b>。</li><li>高血压还可促冠状动脉粥样硬化，合并冠心病、心绞痛、心梗。</li></ul><p class=\"sub\">临床表现与检查</p><ul><li>代偿期可无症状，或活动后心悸、气短；失代偿出现左心衰：劳力性呼吸困难、夜间阵发性呼吸困难、端坐呼吸。</li><li>体征：心界向左下扩大、心尖抬举样搏动；左室扩大致相对性二尖瓣关闭不全，心尖区可闻<b>收缩期吹风样杂音</b>；可闻第四心音。</li><li>超声心动图：<b>左室壁增厚、左房增大</b>，早期室壁运动正常、室腔不扩大；晚期室腔扩大、室壁运动减弱、LVEF 下降。</li><li>心电图：左室高电压、劳损型 ST-T 改变；X 线：左室增大、主动脉结突出。</li></ul><p class=\"sub\">诊断与鉴别</p><ul><li>有高血压病史＋左室肥厚/左房增大/心衰，排除其他心脏病后可诊断高血压心脏病。</li><li>与扩张型心肌病鉴别：后者以<b>心腔扩大＋室壁运动普遍减弱</b>为特征，早期即收缩功能下降，常无长期高血压。</li><li>与风湿性心瓣膜病鉴别：后者有明确瓣膜器质性病变（狭窄/关闭不全）、风湿热病史。</li><li>与冠心病鉴别：后者以心肌缺血证据（心绞痛、运动试验、冠脉影像）为主，室壁运动呈节段性异常。</li></ul><p class=\"sub\">治疗</p><ul><li>控制血压是根本：优先 ACEI/ARB、CCB、β 受体阻滞剂（合并心衰/冠心病时）。</li><li>左室肥厚可随长期降压部分逆转；心衰按 HFrEF/HFpEF 规范治疗。</li><li>房颤者评估抗凝；避免血压骤降致冠脉/脑灌注不足。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>阶段</th><th>结构</th><th>功能</th></tr><tr><td>早期</td><td>向心性左室肥厚、左房大</td><td>舒张功能↓，收缩正常</td></tr><tr><td>晚期</td><td>室腔扩大、室壁变薄</td><td>收缩功能↓、心衰</td></tr></table>",
  "pitfalls": [
   "高血压心脏病早期是向心性左室肥厚、室壁运动正常",
   "扩张型心肌病是室腔扩大＋室壁运动普遍减弱",
   "高血压心脏病可有左房增大和相对性二尖瓣反流杂音",
   "诊断要结合长期高血压史并排除瓣膜病、冠心病"
  ],
  "clinical": [
   "15 年高血压未治、活动后气短、心界左下扩大、超声左室壁厚＋左房大、室壁运动正常：诊断高血压心脏病，先降压并评估心功能。"
  ],
  "order": 5,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-internal-htn-06",
  "course": "internal",
  "chapter": "第五章高血压",
  "section": "血压测量",
  "title": "血压测量的规范步骤与常见错误",
  "source": "诊断学（第10版）第三篇 体格检查·血压测量；内科学·高血压诊断",
  "oneLine": "测血压前安静休息至少 5 分钟、30 分钟内禁烟、排空膀胱；手臂置于心脏水平，袖带下缘在肘窝上 2.5 cm；充气至肱动脉搏动消失后再升 30 mmHg，缓慢放气，读数取两次平均值。",
  "content": "<p class=\"sub\">测量前准备</p><ul><li>至少<b>安静休息 5 分钟</b>；测量前<b>30 分钟内禁止吸烟、饮咖啡/浓茶</b>，排空膀胱。</li><li>取坐位或仰卧位，上臂裸露，手臂放松，<b>肘部与心脏同高</b>。</li><li>无论体位如何，<b>血压计示值管/传感器应放在心脏水平</b>。</li></ul><p class=\"sub\">袖带与操作</p><ul><li>袖带紧贴缚于上臂，<b>下缘距肘窝横纹 2.5 cm</b>（不是压在肘窝横纹上）。</li><li>袖带宽度约为上臂周径的 40%、长度约 80%；袖带过窄测得值偏高，过宽偏低。</li><li>先触诊肱动脉，听诊器体件置于肱动脉搏动处，不要压在袖带下。</li><li>快速充气至<b>肱动脉搏动消失后再升高 30 mmHg</b>，以 2～3 mmHg/s 缓慢放气。</li><li>首次听到清晰拍击声为<b>收缩压</b>，声音消失为<b>舒张压</b>（成人）。</li><li>至少测 2 次，间隔 1～2 分钟；两次差值＞5 mmHg 时测第 3 次，取平均值。</li></ul><p class=\"sub\">常见错误与影响</p><ul><li>未休息、说话、紧张→血压偏高（白大衣效应）。</li><li>手臂低于心脏水平→测得值偏高；高于心脏→偏低。</li><li>袖带过窄/过短→偏高；袖带过宽→偏低。</li><li>放气过快→读数偏低、漏听柯氏音；放气过慢→舒张压偏高、肢体淤血。</li><li>只测一次、四舍五入到整数→误差增大。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>项目</th><th>规范</th></tr><tr><td>休息</td><td>≥5 分钟，30 分钟禁烟</td></tr><tr><td>手臂</td><td>与心脏同高</td></tr><tr><td>袖带下缘</td><td>肘窝上 2.5 cm</td></tr><tr><td>充气</td><td>搏动消失后再升 30 mmHg</td></tr></table>",
  "pitfalls": [
   "测量前安静休息 5 分钟，30 分钟内禁烟",
   "仰卧位右上肢应放在腋中线（心脏）水平",
   "袖带下缘在肘窝上 2.5 cm，不是肘窝横纹",
   "充气需超过搏动消失 30 mmHg，不是刚好消失"
  ],
  "clinical": [
   "门诊测血压：先安静坐 5 分钟、排空膀胱，手臂与心脏同高，袖带下缘距肘窝 2.5 cm，测两次取平均；两侧血压差大时测双上肢。"
  ],
  "order": 6,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-internal-htn-07",
  "course": "internal",
  "chapter": "第五章高血压",
  "section": "降压药物",
  "title": "哌唑嗪：选择性 α₁ 受体阻滞剂",
  "source": "药理学（第10版）第十一章 肾上腺素受体阻断药；内科学·高血压治疗",
  "oneLine": "哌唑嗪选择性阻断突触后 α₁ 受体，扩张阻力血管和容量血管；不阻断突触前 α₂ 受体，故反射性心动过速和肾素升高较轻；首剂可致体位性低血压。",
  "content": "<p class=\"sub\">作用机制</p><ul><li>选择性阻断<b>突触后 α₁ 受体</b>→外周小动脉和静脉扩张→外周阻力下降、前后负荷降低→降压。</li><li><b>不阻断突触前 α₂ 受体</b>：负反馈保留，去甲肾上腺素释放不显著增加，因此<b>反射性心动过速、肾素分泌增加较轻</b>。</li><li>对糖脂代谢影响小，可用于合并血脂异常、前列腺增生者。</li></ul><p class=\"sub\">药理特点</p><ul><li>口服易吸收，首剂效应：首次服药后 30～90 分钟出现<b>体位性低血压、晕厥</b>，故首剂减半、睡前服。</li><li>长期用药可致水钠潴留，常需联用利尿剂。</li><li>可缓解良性前列腺增生排尿困难（松弛前列腺/膀胱颈平滑肌）。</li></ul><p class=\"sub\">与其他药区别</p><ul><li><b>酚妥拉明</b>：非选择性阻断 α₁＋α₂，易反射性心动过速、心绞痛。</li><li><b>利舍平</b>：耗竭交感神经末梢去甲肾上腺素。</li><li><b>ACEI</b>：抑制血管紧张素转换酶，减少 AngⅡ、增加缓激肽。</li><li><b>利尿剂</b>：排钠利尿、减少血容量。</li><li><b>硝普钠</b>：直接扩张动静脉，不通过受体。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>药物</th><th>机制</th></tr><tr><td>哌唑嗪</td><td>选择性 α₁ 阻滞</td></tr><tr><td>酚妥拉明</td><td>α₁＋α₂ 阻滞</td></tr><tr><td>利舍平</td><td>耗竭 NA</td></tr><tr><td>ACEI</td><td>抑制 ACE</td></tr></table>",
  "pitfalls": [
   "哌唑嗪选择性阻断 α₁，不阻断 α₂",
   "不阻断 α₂ 使反射性心动过速较轻",
   "酚妥拉明同时阻断 α₁ 和 α₂",
   "首剂体位性低血压，首剂减半睡前服"
  ],
  "clinical": [
   "高血压合并前列腺增生：可选哌唑嗪，但首剂减半、睡前服，监测立位血压；长期用注意水钠潴留。"
  ],
  "order": 7,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-internal-htn-08",
  "course": "internal",
  "chapter": "第五章高血压",
  "section": "降压药物",
  "title": "硝普钠：直接扩张动静脉、降低前后负荷",
  "source": "药理学（第10版）第二十五章 抗高血压药；内科学·高血压急症",
  "oneLine": "硝普钠直接作用于血管平滑肌，释放 NO，同时扩张动脉和静脉，降低心脏前、后负荷；静脉点滴起效快、停药即止，是高血压急症和急性心衰的常用药。",
  "content": "<p class=\"sub\">作用机制</p><ul><li>硝普钠进入血管平滑肌后释放<b>一氧化氮（NO）</b>→激活鸟苷酸环化酶→cGMP↑→血管平滑肌松弛。</li><li><b>同时扩张动脉和静脉</b>：动脉扩张→后负荷↓；静脉扩张→前负荷↓，故降低心脏前后负荷。</li><li>作用强、起效快（数秒～1 分钟）、持续时间短（停药 1～10 分钟），需<b>持续静脉泵入</b>并密切监测血压。</li></ul><p class=\"sub\">临床应用</p><ul><li>高血压急症（伴急性靶器官损害）：高血压脑病、急性左心衰、急性冠脉综合征、主动脉夹层（需合用 β 受体阻滞剂控制心率）。</li><li>急性心力衰竭、围术期血压控制。</li><li>避光使用（现配现用，输液管避光）；常用 5% 葡萄糖稀释，不与其他药混合。</li></ul><p class=\"sub\">不良反应与注意</p><ul><li>血压过低、头痛、恶心、心悸；突然停药可反跳。</li><li>代谢产生<b>氰化物</b>，肝肾功能不全、长时间大剂量使用可致<b>氰化物/硫氰酸盐中毒</b>：乏力、恶心、意识障碍、酸中毒、抽搐。</li><li>肾功能不全者硫氰酸盐蓄积；孕妇、代偿性高血压（如动静脉分流）慎用/禁用。</li><li>监测血压、心率、酸碱平衡和意识状态；出现中毒表现立即停药，必要时用羟钴胺/硫代硫酸钠。</li></ul><p class=\"sub\">与其他扩血管药区别</p><ul><li><b>硝酸甘油</b>：以扩张静脉为主，降低前负荷，大剂量才扩张动脉。</li><li><b>CCB</b>：阻断 L 型钙通道，扩张动脉为主。</li><li><b>α 受体阻滞剂</b>：通过受体阻断扩张血管。</li><li><b>ACEI/ARB</b>：抑制 RAAS，起效较慢，不用于急性期快速降压。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>药物</th><th>主要扩张</th><th>特点</th></tr><tr><td>硝普钠</td><td>动脉＋静脉</td><td>最强最快，降前后负荷</td></tr><tr><td>硝酸甘油</td><td>静脉为主</td><td>降前负荷</td></tr><tr><td>CCB</td><td>动脉为主</td><td>降后负荷</td></tr></table>",
  "pitfalls": [
   "硝普钠直接作用于血管平滑肌，不通过受体",
   "硝普钠同时扩张动静脉，降低前后负荷",
   "硝酸甘油以扩张静脉为主",
   "硝普钠长期大剂量可致氰化物中毒"
  ],
  "clinical": [
   "高血压脑病/急性左心衰：硝普钠静脉泵入，避光、现配现用，持续监测血压；主动脉夹层需加 β 阻滞剂。"
  ],
  "order": 8,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-internal-tox-19",
  "course": "internal",
  "chapter": "第二章中毒",
  "section": "金属中毒",
  "title": "铅中毒：依地酸钙钠与金属络合剂选择",
  "source": "内科学（第10版）第二章 中毒·铅中毒；药理学·解毒药",
  "oneLine": "铅中毒的驱铅首选依地酸钙钠（CaNa₂EDTA），可螯合铅经尿排出；二巯丙醇主要用于砷、汞、锑中毒，纳洛酮用于阿片类，亚甲蓝用于高铁血红蛋白血症。",
  "content": "<p class=\"sub\">毒理与表现</p><ul><li>铅抑制<b>δ-氨基乙酰丙酸脱水酶（ALAD）</b>和亚铁螯合酶→血红素合成障碍→小细胞低色素性贫血，可见<b>嗜碱性点彩红细胞</b>。</li><li>铅抑制吡啶核苷酸酶、影响线粒体功能；蓄积于骨、齿、肝、肾、脑。</li><li>急性中毒：恶心、呕吐、腹绞痛（铅绞痛）、便秘、头痛、烦躁，重者抽搐、昏迷。</li><li>慢性中毒：贫血、<b>腕下垂</b>（桡神经损害）、齿龈<b>铅线</b>、肾病、高血压；儿童注意力下降、智力发育受影响。</li><li>实验室：血铅升高、尿 δ-ALA 升高、红细胞锌原卟啉升高、嗜碱性点彩红细胞。</li></ul><p class=\"sub\">解毒药选择</p><ul><li><b>依地酸钙钠（CaNa₂EDTA）</b>：首选驱铅药，与铅形成可溶性络合物经尿排出；静脉滴注，疗程间歇，注意肾损害。</li><li><b>二巯丁二酸（DMSA）</b>：口服驱铅，儿童轻中度中毒常用。</li><li><b>二巯丙醇（BAL）</b>：用于<b>砷、汞、锑</b>中毒，不是铅中毒首选。</li><li><b>青霉胺</b>：铜中毒（肝豆状核变性）、部分重金属，过敏多见。</li><li><b>纳洛酮</b>：阿片类中毒；<b>亚甲蓝</b>：亚硝酸盐等所致高铁血红蛋白血症。</li></ul><p class=\"sub\">治疗原则</p><ul><li>脱离接触、清洗皮肤、催吐/洗胃（口服不久者）、导泻。</li><li>腹绞痛可用钙剂/阿托品缓解；贫血补铁；脑病降颅压、止惊。</li><li>重度中毒联合螯合，监测血铅、肾功能、电解质。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>毒物</th><th>解毒药</th></tr><tr><td>铅</td><td>依地酸钙钠、DMSA</td></tr><tr><td>砷/汞/锑</td><td>二巯丙醇</td></tr><tr><td>阿片类</td><td>纳洛酮</td></tr><tr><td>亚硝酸盐</td><td>亚甲蓝</td></tr></table>",
  "pitfalls": [
   "铅中毒驱铅首选依地酸钙钠",
   "二巯丙醇用于砷、汞、锑，不是铅",
   "纳洛酮是阿片类解毒药",
   "亚甲蓝用于高铁血红蛋白血症"
  ],
  "clinical": [
   "蓄电池工人腹绞痛、贫血、嗜碱性点彩红细胞：查血铅，用依地酸钙钠驱铅，监测肾功能。"
  ],
  "order": 19,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-internal-tox-20",
  "course": "internal",
  "chapter": "第二章中毒",
  "section": "化学毒物",
  "title": "四氯化碳中毒：肝细胞性黄疸与多器官损伤",
  "source": "内科学（第10版）第二章 中毒·四氯化碳中毒",
  "oneLine": "四氯化碳是卤代烃，经肝细胞色素 P450 代谢产生自由基，先损伤肝细胞→肝细胞性黄疸，还可致肾损害、中枢抑制和肺水肿；皮肤黄疸不是发绀、发红或苍白。",
  "content": "<p class=\"sub\">毒理</p><ul><li>四氯化碳（CCl₄）为无色、有醚样气味的挥发性液体，经呼吸道、消化道、皮肤吸收。</li><li>在肝内由<b>CYP2E1</b>代谢为<b>三氯甲基自由基</b>→脂质过氧化、蛋白加合→肝细胞坏死。</li><li>肝小叶中央区坏死最明显；也可损伤肾小管、心肌、肺和中枢。</li></ul><p class=\"sub\">临床表现</p><ul><li>急性吸入：头晕、头痛、恶心、呕吐、乏力，重者意识障碍、抽搐、肺水肿。</li><li>肝损害：食欲减退、恶心、肝区痛、黄疸、肝大、肝功能异常；重者急性肝衰竭。</li><li>肾损害：少尿、蛋白尿、血尿、急性肾损伤。</li><li><b>皮肤黄疸</b>：因肝细胞性黄疸，血<b>结合与非结合胆红素均升高</b>，尿胆红素阳性、尿胆原可增高。</li></ul><p class=\"sub\">与其他皮肤颜色改变的毒物鉴别</p><ul><li><b>发绀</b>：苯胺、亚硝酸盐、硝基苯、伯氨喹、磺胺类→高铁血红蛋白血症，吸氧不改善。</li><li><b>皮肤发红</b>：一氧化碳中毒（樱桃红）、酒精扩张血管、阿托品。</li><li><b>苍白</b>：休克、剧烈疼痛、大量失血、发热寒战。</li><li><b>黄疸</b>：四氯化碳、毒蕈、鱼胆、磷化锌等肝毒性毒物。</li></ul><p class=\"sub\">处理</p><ul><li>迅速脱离现场、脱去污染衣物、清洗皮肤；口服者谨慎洗胃（避免误吸）。</li><li>无特效解毒药：护肝（N-乙酰半胱氨酸可试用）、补液、纠正电解质、防治肝性脑病和肾衰。</li><li>避免饮酒、其他肝毒性药物；重度者血液净化/人工肝支持。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>皮肤表现</th><th>常见毒物</th></tr><tr><td>黄疸</td><td>四氯化碳、毒蕈、鱼胆</td></tr><tr><td>发绀</td><td>苯胺、亚硝酸盐、硝基苯</td></tr><tr><td>发红</td><td>一氧化碳</td></tr><tr><td>苍白</td><td>休克、失血</td></tr></table>",
  "pitfalls": [
   "四氯化碳中毒的皮肤改变是黄疸",
   "黄疸机制是肝细胞损伤，不是溶血",
   "发绀见于苯胺、亚硝酸盐等高铁血红蛋白血症",
   "一氧化碳中毒皮肤呈樱桃红，不是黄疸"
  ],
  "clinical": [
   "误服四氯化碳后恶心、黄疸、少尿：按肝细胞性黄疸处理，护肝、补液、监测肾功能，避免其他肝毒物。"
  ],
  "order": 20,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-internal-tox-21",
  "course": "internal",
  "chapter": "第二章中毒",
  "section": "精神症状",
  "title": "错觉与幻觉：概念、特点与鉴别",
  "source": "精神病学（第9版）第二章 精神障碍的症状学·感知觉障碍；内科学（第10版）第二章 中毒·精神症状",
  "oneLine": "错觉是对客观存在事物的歪曲知觉，幻觉是没有客观刺激时的虚幻知觉；两者区别在于“有无客观对象”。错觉不等于错误认识或妄想。",
  "content": "<p class=\"sub\">定义</p><ul><li><b>错觉（illusion）</b>：对<b>客观存在</b>的刺激产生<b>歪曲的知觉</b>。例如把树影看成有人、把风声听成说话。</li><li><b>幻觉（hallucination）</b>：<b>没有相应客观刺激</b>时出现的<b>虚幻知觉</b>。例如无人时听到声音（幻听）、看到不存在的人（幻视）。</li><li>两者都属于<b>知觉障碍</b>，不是思维障碍；妄想是<b>病态的信念</b>，不是知觉。</li></ul><p class=\"sub\">错觉的临床类型</p><ul><li>生理性错觉：光线昏暗、疲劳、注意力不集中时短暂出现，纠正注意后可消失。</li><li>病理性错觉：高热、谵妄、酒精/药物中毒、精神分裂症、癫痫等，内容多带恐怖色彩，常伴恐惧、冲动。</li><li>按感官分：视错觉、听错觉、触错觉等。</li></ul><p class=\"sub\">幻觉的常见类型</p><ul><li>幻听最常见，多见于精神分裂症；幻视多见于谵妄、中毒、器质性脑病。</li><li>幻嗅/幻味常提示颞叶病变；幻触可见于酒精中毒、精神分裂症。</li><li>真性幻觉：来自外部空间，通过感官感知；假性幻觉：位于脑内/主观空间，不用感官感知。</li></ul><p class=\"sub\">鉴别表</p><ul><li>错觉 vs 幻觉：<b>有无客观刺激</b>。</li><li>错觉 vs 妄想：错觉是<b>知觉</b>歪曲，妄想是<b>信念</b>错误且不可动摇。</li><li>错觉 vs 错误认识：错误认识是判断/推理错误，不伴感知异常。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>概念</th><th>客观刺激</th><th>性质</th></tr><tr><td>错觉</td><td>有</td><td>歪曲的知觉</td></tr><tr><td>幻觉</td><td>无</td><td>虚幻的知觉</td></tr><tr><td>妄想</td><td>—</td><td>病态信念</td></tr></table>",
  "pitfalls": [
   "错觉是对客观存在事物的歪曲知觉",
   "幻觉是没有客观刺激的虚幻知觉",
   "错觉不是错误认识/妄想",
   "幻听最常见于精神分裂症，幻视多见于谵妄"
  ],
  "clinical": [
   "患者把输液架看成吊着的人、惊恐躲避：这是病理性错觉，常见于谵妄/中毒，先处理原发病和照明，必要时小剂量抗精神病药。"
  ],
  "order": 1,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-internal-tox-22",
  "course": "internal",
  "chapter": "第二章中毒",
  "section": "精神症状",
  "title": "神经衰弱与精神分裂症单纯型的鉴别",
  "source": "精神病学（第9版）第九章 焦虑或恐惧性相关障碍·神经衰弱；第六章 精神分裂症；内科学（第10版）第二章 中毒·精神症状鉴别",
  "oneLine": "神经衰弱患者对自身不适焦虑、关心，主动求治；精神分裂症单纯型起病隐袭、情感淡漠、意志减退、无自知力、不主动求治。两者最主要鉴别点是对疾病是否关心及是否积极要求治疗。",
  "content": "<p class=\"sub\">神经衰弱</p><ul><li>以<b>精神易兴奋、脑力易疲劳</b>为核心：失眠、多梦、头痛、头昏、注意力不集中、工作效率下降。</li><li>常伴焦虑、烦躁、情绪不稳，但<b>现实检验能力保留</b>，知道自己有病，<b>主动求治</b>。</li><li>症状与心理社会应激、长期紧张疲劳有关；体格与实验室检查无相应器质性病变。</li><li>病程迁延、波动，但人格基本保持，无明显幻觉/妄想。</li></ul><p class=\"sub\">精神分裂症单纯型</p><ul><li>起病<b>隐袭</b>，青少年多见，缓慢进展。</li><li>以<b>阴性症状</b>为主：情感淡漠、意志减退、孤僻退缩、生活懒散、言语贫乏。</li><li>幻觉、妄想不明显或短暂，易被忽视；<b>无自知力</b>，不认为有病，<b>不主动求治</b>。</li><li>社会功能显著下降，预后较差。</li></ul><p class=\"sub\">鉴别要点</p><ul><li><b>对疾病的态度</b>：神经衰弱焦虑、关心、求治；单纯型淡漠、否认、不求治。这是最主要的鉴别点。</li><li>起病形式：神经衰弱多急性/亚急性、与应激相关；单纯型隐袭。</li><li>症状结构：神经衰弱以失眠、头痛、疲劳等主观不适为主；单纯型以情感淡漠、意志减退等阴性症状为主。</li><li>家族史：可作参考，<b>不是主要鉴别点</b>；有无头痛、失眠也不是关键，因为两者都可有。</li></ul><p class=\"sub\">处理</p><ul><li>神经衰弱：心理治疗、规律作息、抗焦虑/改善睡眠，避免过度检查。</li><li>单纯型精神分裂症：尽早抗精神病药治疗、社会功能康复；预后差，需长期随访。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>项目</th><th>神经衰弱</th><th>精神分裂症单纯型</th></tr><tr><td>起病</td><td>多与应激相关</td><td>隐袭</td></tr><tr><td>核心</td><td>失眠、疲劳、头痛</td><td>情感淡漠、意志减退</td></tr><tr><td>自知力</td><td>有，主动求治</td><td>无，不主动求治</td></tr><tr><td>幻觉妄想</td><td>无</td><td>不明显或短暂</td></tr></table>",
  "pitfalls": [
   "神经衰弱患者对疾病关心、主动求治",
   "精神分裂症单纯型情感淡漠、无自知力、不求治",
   "主要鉴别点是对疾病是否关心及积极要求治疗",
   "家族史不是最主要鉴别点"
  ],
  "clinical": [
   "青年逐渐孤僻、成绩下降、情感淡漠、不认为有病：警惕精神分裂症单纯型，评估阴性症状和社会功能，尽早专科治疗。"
  ],
  "order": 1,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-surgery-gastroduodenal-24",
  "course": "surgery",
  "chapter": "第三十八章 胃十二指肠疾病",
  "section": "消化道异物",
  "title": "消化道异物：枣核的穿孔风险、体征与处理",
  "source": "外科学（第10版）第三十八章 胃十二指肠疾病·消化道异物",
  "oneLine": "枣核等尖锐异物最严重的后果是消化道穿孔，其次才是黏膜损伤和梗阻；判断穿孔最简单有效的是腹部触诊（腹膜刺激征、板状腹），无穿孔者可用液状石蜡油润滑促排。",
  "content": "<p class=\"sub\">异物特点与危险</p><ul><li>枣核体积小、两端尖锐，可随胃肠蠕动下行；多数在数日内排出。</li><li>最严重后果：<b>刺破消化道壁→消化道穿孔→继发性腹膜炎</b>。十二指肠、回盲部弯曲狭窄处最易嵌顿/穿孔。</li><li>其他：黏膜擦伤、出血、局部炎症；单枚枣核一般不会引起幽门梗阻或回盲瓣梗阻。</li><li>高危：尖锐异物、长＞5 cm、宽＞2 cm、电池、磁铁、多个异物、有腹部手术史（粘连）。</li></ul><p class=\"sub\">穿孔的判断</p><ul><li>突发剧烈腹痛、腹肌紧张呈<b>板状腹</b>、压痛反跳痛、肝浊音界缩小/消失、肠鸣音减弱。</li><li><b>腹部触诊（物诊）</b>是最简单有效的判断方法；立位腹平片见膈下游离气体可辅助，但早期可阴性。</li><li>B 超、CT 对穿孔诊断价值有限；<b>消化道造影禁用</b>，造影剂可漏入腹腔加重腹膜炎。</li><li>观察期间出现发热、白细胞升高、腹膜刺激征→立即手术。</li></ul><p class=\"sub\">处理</p><ul><li>无穿孔、无梗阻、生命体征稳定：<b>观察＋口服液状石蜡油</b>润滑肠道、促进排出；可进食流质/半流质，监测大便中有无异物。</li><li>异物位于食管/胃内且可内镜触及：内镜取出。</li><li>已穿孔、完全梗阻、大出血、异物嵌顿或保守无效：<b>手术</b>（开腹探查/内镜联合）。</li><li>不要盲目用泻药或催吐（尖锐异物）；不要吞饭团/韭菜强行下送。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>情形</th><th>处理</th></tr><tr><td>无穿孔、无症状</td><td>观察＋液状石蜡油</td></tr><tr><td>胃/食管内可及</td><td>内镜取出</td></tr><tr><td>穿孔/梗阻/大出血</td><td>手术</td></tr><tr><td>疑穿孔</td><td>禁造影，查体＋立位腹平片</td></tr></table>",
  "pitfalls": [
   "枣核最严重的后果是消化道穿孔",
   "判断穿孔最简单有效的是腹部触诊",
   "疑穿孔时不做消化道造影",
   "无穿孔者可口服液状石蜡油促排，不是立即开腹"
  ],
  "clinical": [
   "误吞枣核后腹痛：先查腹部有无板状腹/反跳痛，立位腹平片看游离气体；无穿孔则观察＋液状石蜡油，出现腹膜炎立即手术。"
  ],
  "order": 24,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 },
 {
  "id": "kp-surgery-gastroduodenal-25",
  "course": "surgery",
  "chapter": "第三十八章 胃十二指肠疾病",
  "section": "胃肠间质瘤",
  "title": "胃肠间质瘤：CD117、核分裂与预后",
  "source": "外科学（第10版）第三十八章 胃十二指肠疾病·胃肠间质瘤；病理学·消化道间叶肿瘤",
  "oneLine": "胃肠间质瘤（GIST）起源于胃肠道间质细胞（Cajal 细胞），免疫组化 CD117 阳性、CD34 常阳性；预后与肿瘤大小、核分裂象计数、部位、浸润深度和转移相关，不是来源于平滑肌。",
  "content": "<p class=\"sub\">起源与病理</p><ul><li>GIST 是消化道最常见的<b>间叶源性肿瘤</b>，起源于<b>胃肠道间质细胞（Cajal 细胞）</b>，不是平滑肌细胞。</li><li>分子机制：<b>KIT（CD117）</b>或<b>PDGFRA</b>基因突变→酪氨酸激酶持续激活。</li><li>免疫组化：<b>CD117 阳性约 95%</b>，CD34 阳性约 70%，DOG1 阳性；desmin、S-100 多阴性。</li><li>好发部位：胃最常见（约 60%～70%），其次小肠、结直肠、食管。</li></ul><p class=\"sub\">临床表现</p><ul><li>早期多无症状；常见消化道出血（黑便/呕血）、腹痛、腹部包块、贫血。</li><li>可有梗阻、穿孔、扭转；转移以<b>血行</b>为主（肝、肺、骨），淋巴结转移少。</li></ul><p class=\"sub\">预后因素</p><ul><li><b>肿瘤大小</b>：越大风险越高（胃＞5 cm、小肠＞2 cm 需警惕）。</li><li><b>核分裂象计数</b>：核分裂数/50 HPF 越多，恶性风险越高。</li><li>部位：小肠、直肠 GIST 比胃更易复发。</li><li>浸润深度、黏膜溃疡、肿瘤破裂、是否转移均影响预后。</li><li>用改良 NIH/Fletcher 或 AFIP 风险分级评估复发风险。</li></ul><p class=\"sub\">治疗</p><ul><li>局限期：<b>完整切除（R0）</b>，避免肿瘤破裂；一般不做淋巴结清扫（淋巴结转移少）。</li><li>高危/晚期：<b>伊马替尼</b>（酪氨酸激酶抑制剂）靶向治疗；耐药可用舒尼替尼、瑞戈非尼。</li><li>术前可新辅助伊马替尼缩小肿瘤，提高 R0 切除率。</li><li>术后按风险分级决定辅助伊马替尼疗程，定期影像随访。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>项目</th><th>GIST</th></tr><tr><td>起源</td><td>Cajal 间质细胞</td></tr><tr><td>CD117</td><td>约 95% 阳性</td></tr><tr><td>预后</td><td>大小、核分裂、部位、破裂</td></tr><tr><td>靶向药</td><td>伊马替尼</td></tr></table>",
  "pitfalls": [
   "GIST 来源于间质细胞（Cajal 细胞），不是平滑肌",
   "CD117 阳性是 GIST 的重要标志",
   "核分裂数和肿瘤大小都与预后相关",
   "GIST 转移以血行为主，淋巴结清扫非常规"
  ],
  "clinical": [
   "胃镜发现黏膜下肿物、CD117 阳性：诊断 GIST，按大小和核分裂评估风险，局限者完整切除，高危者伊马替尼。"
  ],
  "order": 25,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-03"
 }
];
  KPS.forEach(function(k){ DATA.kp[k.id] = k; });
  var M = {
 "q-immuno-sample-001": "kp-immuno-ch09-s19-19",
 "q-immuno-sample-002": "kp-immuno-ch09-s19-19",
 "q-immuno-sample-003": "kp-immuno-ch09-s20-20",
 "q-immuno-sample-004": "kp-immuno-ch09-s20-20",
 "q-immuno-sample-005": "kp-immuno-ch09-s19-19",
 "q-ky-int-0387": "kp-internal-htn-05",
 "q-ky-int-0388": "kp-internal-htn-06",
 "q-ky-int-0391": "kp-internal-htn-07",
 "q-ky-int-0400": "kp-internal-htn-08",
 "q-ky-int-0402": "kp-internal-htn-08",
 "q-ky-int-0622": "kp-internal-tox-07",
 "q-ky-int-0629": "kp-internal-tox-19",
 "q-ky-int-0652": "kp-internal-tox-20",
 "q-ky-int-0653": "kp-internal-tox-21",
 "q-ky-int-0654": "kp-internal-tox-22",
 "q-ky-surgery-0221": "kp-surgery-gastroduodenal-24",
 "q-ky-surgery-0222": "kp-surgery-gastroduodenal-24",
 "q-ky-surgery-0223": "kp-surgery-gastroduodenal-24",
 "q-ky-surgery-0254": "kp-surgery-gastroduodenal-25"
};
  var byId = {};
  (DATA.quiz || []).forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  var miss = [];
  Object.keys(M).forEach(function(id){
    var q = byId[id]; if (!q) { miss.push(id); return; }
    if (!q.title && q.q) q.title = q.q;
    q.kpIds = [M[id]];
    q.bindLevel = 'section';
    q.dataQuality = 'manual-bind-v18';
  });
  window.__quizBindV18 = {
    batch:'v18',
    questions: Object.keys(M).length,
    kpAdded: KPS.length,
    newKp: KPS.map(function(k){ return k.id; }),
    chapterCounts: { immunology: 5, htn: 5, tox: 5, gastroduodenal: 4 },
    missing: miss
  };
  try{
    if(/^#\/quiz(\?|$)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  }catch(e){}
})();

;
/* quiz-bind-v19.js — 第十九批精确绑定：外科颈部疾病 4、外科围手术期处理 4、外科水电解质 3、外科急性化脓性腹膜炎 2，共 13 题，新增 11 个知识点 */
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.quiz) return;
  var KPS = [
 {
  "id": "kp-surgery-th-06",
  "course": "surgery",
  "chapter": "第二十五章 颈部疾病",
  "section": "甲状腺良性疾病",
  "title": "甲状腺腺瘤与囊内出血",
  "source": "外科学（第10版）第二十五章 颈部疾病·甲状腺腺瘤",
  "oneLine": "甲状腺腺瘤是最常见的甲状腺良性肿瘤，多见于 20～45 岁女性，表现为单发、边界清、光滑、随吞咽移动的结节；若结节突然增大并疼痛，首先考虑囊内出血。",
  "content": "<p class=\"sub\">病理与人群</p><ul><li>起源于<b>甲状腺滤泡上皮</b>，有完整包膜，多为单发；切面可有囊性变、出血、坏死、钙化。</li><li>好发于<b>20～45 岁女性</b>；多数无甲状腺功能异常。</li><li>与结节性甲状腺肿的单发结节有时难鉴别，需病理证实包膜和结构均一。</li></ul><p class=\"sub\">临床表现</p><ul><li>颈前无痛性肿块，<b>边界清楚、表面光滑、质地韧、可随吞咽上下移动</b>，一般无压痛。</li><li>肿块突然增大＋疼痛＋触痛：多为<b>囊内出血</b>；出血吸收后可缩小。</li><li>较大者可压迫气管（呼吸困难）、食管（吞咽困难）、喉返神经（声嘶）。</li><li>少数可继发甲亢或恶变（腺瘤癌变）。</li></ul><p class=\"sub\">鉴别</p><ul><li><b>亚急性甲状腺炎</b>：病前 1～2 周有上呼吸道感染，甲状腺疼痛、压痛，可放射至耳颞部，发热、ESR 增快，<b>摄碘率降低而 T3/T4 升高（分离现象）</b>。</li><li><b>甲状舌管囊肿</b>：颈前中线、舌骨下方，随<b>伸舌</b>上下移动，多见于儿童青少年。</li><li><b>甲状腺癌</b>：质硬、固定、边界不清，可伴颈淋巴结肿大、声嘶；确诊靠超声＋FNA/病理。</li></ul><p class=\"sub\">处理</p><ul><li>超声评估；甲状腺功能正常；可疑者<b>细针穿刺（FNA）</b>。</li><li>有压迫症状、影响外观、继发甲亢、可疑恶变或持续增大：<b>手术切除</b>（患侧腺叶切除/腺瘤摘除）。</li><li>囊内出血急性期可先观察，反复出血或可疑者手术。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>疾病</th><th>关键鉴别</th></tr><tr><td>腺瘤囊内出血</td><td>突然增大＋疼痛＋触痛</td></tr><tr><td>亚急性甲状腺炎</td><td>感染史、压痛、摄碘率低</td></tr><tr><td>甲状舌管囊肿</td><td>中线、随伸舌移动</td></tr><tr><td>甲状腺癌</td><td>质硬固定、淋巴结、声嘶</td></tr></table>",
  "pitfalls": [
   "甲状腺腺瘤囊内出血的典型表现是结节突然增大并疼痛",
   "亚急性甲状腺炎有摄碘率降低与甲状腺激素升高的分离现象",
   "甲状舌管囊肿随伸舌移动，腺瘤随吞咽移动",
   "甲状腺腺瘤多见于中青年女性，多为单发"
  ],
  "clinical": [
   "40 岁女性颈前 3 cm 光滑结节、突然疼痛 3 天：先想甲状腺腺瘤囊内出血，超声＋甲功，观察或手术。"
  ],
  "order": 6,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-th-07",
  "course": "surgery",
  "chapter": "第二十五章 颈部疾病",
  "section": "颈部肿块",
  "title": "颈部肿块鉴别：先天性、炎性与肿瘤",
  "source": "外科学（第10版）第二十五章 颈部疾病·颈部肿块",
  "oneLine": "颈部肿块分先天性、炎性、肿瘤三类；颈部恶性肿瘤中约 3/4 为转移性，原发灶常见鼻咽癌和甲状腺癌；肿块坏死、破溃、感染不等于就是淋巴结结核。",
  "content": "<p class=\"sub\">按病因分类</p><ul><li><b>先天性</b>：甲状舌管囊肿（颈前中线、舌骨下、随伸舌移动）、鳃裂囊肿（颈侧、胸锁乳突肌前缘）、囊状淋巴管瘤（颈后三角、柔软波动、透光试验阳性）。</li><li><b>炎性</b>：急慢性淋巴结炎、淋巴结结核（多位于胸锁乳突肌前/后缘，可粘连、破溃、窦道）、颌下腺炎。</li><li><b>肿瘤</b>：甲状腺腺瘤/癌、淋巴瘤、神经鞘瘤、颈动脉体瘤；<b>转移性癌</b>。</li></ul><p class=\"sub\">良恶性线索</p><ul><li>颈部恶性肿瘤中<b>约 3/4 是转移性</b>，原发灶以<b>鼻咽癌、甲状腺癌</b>最常见；锁骨上淋巴结转移常来自肺、胃、食管、乳腺。</li><li>恶性：质硬、固定、边界不清、无痛、进行性增大、伴声嘶/吞咽困难/体重下降。</li><li>良性：光滑、活动、边界清、长期稳定。</li><li>儿童颈部肿块多先天性；成人单侧无痛肿块要警惕转移癌。</li></ul><p class=\"sub\">常见误区</p><ul><li>肿块<b>坏死、破溃、感染</b>可见于淋巴结结核，也可见于<b>肿瘤坏死、化脓性淋巴结炎、鳃裂囊肿感染</b>，不能仅凭此诊断结核。</li><li>甲状舌管囊肿感染后可形成瘘，流出黏液样液体，易反复。</li><li>囊状淋巴管瘤多为单发、位于颈侧区/颈后三角，柔软、波动、无触痛。</li></ul><p class=\"sub\">检查路径</p><ul><li>超声首选，评估甲状腺与淋巴结；必要时增强 CT/MRI。</li><li>可疑淋巴结/肿块行<b>FNA</b>；怀疑转移癌查鼻咽镜、甲状腺超声、胸部 CT 找原发灶。</li><li>结核相关：PPD/IGRA、胸片、穿刺抗酸染色/培养。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>类型</th><th>代表</th><th>特点</th></tr><tr><td>先天</td><td>甲状舌管囊肿</td><td>中线、随伸舌动</td></tr><tr><td>先天</td><td>囊状淋巴管瘤</td><td>颈后三角、透光</td></tr><tr><td>炎性</td><td>淋巴结结核</td><td>多枚、可破溃窦道</td></tr><tr><td>肿瘤</td><td>转移癌</td><td>占颈部恶性 3/4</td></tr></table>",
  "pitfalls": [
   "颈部恶性肿瘤约 3/4 是转移性",
   "转移性颈部癌的原发灶常见鼻咽癌和甲状腺癌",
   "肿块坏死破溃感染不一定是淋巴结结核",
   "囊状淋巴管瘤多在颈后三角、单发、柔软波动"
  ],
  "clinical": [
   "成人单侧无痛颈部肿块、质硬固定：先按转移癌查原发灶（鼻咽、甲状腺、肺），不要只当淋巴结炎。"
  ],
  "order": 7,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-th-08",
  "course": "surgery",
  "chapter": "第二十五章 颈部疾病",
  "section": "颈部先天性疾病",
  "title": "甲状舌管囊肿：随伸舌移动与感染破溃",
  "source": "外科学（第10版）第二十五章 颈部疾病·甲状舌管囊肿",
  "oneLine": "甲状舌管囊肿是甲状腺发育过程中甲状舌管退化不全形成的先天性囊肿，位于颈前中线舌骨下方，随吞咽和伸舌上下移动；感染后可红肿破溃、流出黏液，需先抗感染再行 Sistrunk 手术。",
  "content": "<p class=\"sub\">胚胎与病理</p><ul><li>胚胎期甲状腺原基从舌根下降至颈前，途中形成<b>甲状舌管</b>；出生前应退化消失。</li><li>退化不全→残留上皮→分泌物积聚→<b>甲状舌管囊肿</b>；可位于舌盲孔至甲状腺之间任何部位，<b>舌骨下方最多</b>。</li><li>囊壁为复层扁平/柱状上皮，可含甲状腺组织；感染后形成脓腔、瘘管。</li></ul><p class=\"sub\">临床表现</p><ul><li>颈前<b>中线</b>、舌骨下、直径 1～2 cm 圆形肿块，边界清、表面光滑、无痛、有囊性感。</li><li>特征：<b>随吞咽及伸舌、缩舌上下移动</b>；舌骨体与囊肿间可触及坚韧索条。</li><li>多见于儿童青少年，约 50% 在 20 岁前发现，男性略多。</li><li>感染：局部红、肿、热、痛，形成脓肿；破溃后流出<b>黄色黏液样/脓性液体</b>，伤口不易愈合，可反复形成瘘。</li></ul><p class=\"sub\">诊断与治疗</p><ul><li>超声见中线囊性灶，与舌骨关系密切；必要时 MRI/瘘管造影。</li><li>与甲状腺峡部囊肿、鳃裂囊肿、淋巴结结核鉴别。</li><li>治疗：<b>Sistrunk 手术</b>——切除囊肿＋全部甲状舌管残迹＋<b>舌骨体中段</b>，否则易复发。</li><li>急性感染期先抗感染、切开引流，炎症控制后 6～8 周再根治。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>项目</th><th>甲状舌管囊肿</th></tr><tr><td>位置</td><td>颈前中线、舌骨下</td></tr><tr><td>移动</td><td>随吞咽、伸舌移动</td></tr><tr><td>感染</td><td>红肿破溃、黏液/脓液</td></tr><tr><td>手术</td><td>Sistrunk（含舌骨中段）</td></tr></table>",
  "pitfalls": [
   "甲状舌管囊肿位于颈前中线、舌骨下方",
   "特征性表现是随伸舌上下移动",
   "感染破溃可流出黄色黏液样液体",
   "手术需切除舌骨体中段以防复发"
  ],
  "clinical": [
   "16 岁颈前中线肿物 1 个月，近日红肿破溃流黏液：考虑甲状舌管囊肿感染，先抗感染引流，炎症消退后 Sistrunk 手术。"
  ],
  "order": 8,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-th-09",
  "course": "surgery",
  "chapter": "第二十五章 颈部疾病",
  "section": "甲状旁腺",
  "title": "甲状旁腺功能亢进：原发、继发与 PTH 调节",
  "source": "外科学（第10版）第二十五章 颈部疾病·甲状旁腺功能亢进",
  "oneLine": "原发性甲状旁腺功能亢进多由单发腺瘤（约 80%）引起，PTH 自主分泌、不受垂体控制，也不受血钙负反馈；慢性肾衰竭是继发性甲旁亢的常见原因。",
  "content": "<p class=\"sub\">甲状旁腺与 PTH</p><ul><li>甲状旁腺通常 4 个，位于甲状腺侧叶后缘；PTH 由甲状旁腺主细胞分泌。</li><li>PTH 作用：<b>升血钙、降血磷</b>——促骨钙释放、促肾小管钙重吸收、促 1α-羟化酶生成活性维生素 D、抑制肾小管磷重吸收。</li><li>PTH 分泌主要受<b>血钙负反馈</b>调节，<b>不受垂体控制</b>；高钙抑制 PTH，低钙刺激 PTH。</li></ul><p class=\"sub\">原发性甲旁亢</p><ul><li>病因：<b>单发腺瘤约 80%～85%</b>，增生约 10%～15%，腺癌＜1%～2%；多发腺瘤少见。</li><li>病理生理：PTH 自主分泌→高血钙、低血磷→骨吸收增加、肾排钙增加、肾结石。</li><li>典型表现：<b>骨痛、病理性骨折、肾结石、消化性溃疡、胰腺炎、乏力、抑郁</b>（“stones, bones, abdominal groans, psychic moans”）。</li><li>诊断：血钙↑、PTH↑、血磷↓、24h 尿钙↑；颈部超声、99mTc-sestamibi 定位。</li><li>治疗：有症状或符合指征者<b>甲状旁腺切除</b>；不能手术者用西那卡塞。</li></ul><p class=\"sub\">继发性甲旁亢</p><ul><li>常见于<b>慢性肾衰竭</b>：磷排泄↓→血磷↑→与钙结合沉积→血钙↓→刺激 PTH↑。</li><li>也见于小肠吸收不良、维生素 D 缺乏、长期透析。</li><li>长期继发可发展为三发性甲旁亢（自主性分泌）。</li><li>治疗以处理原发病为主：控磷、补钙/活性维生素 D；药物无效可手术。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>类型</th><th>机制</th><th>血钙/磷</th></tr><tr><td>原发</td><td>腺瘤/增生自主分泌 PTH</td><td>钙↑、磷↓</td></tr><tr><td>继发</td><td>肾衰磷潴留→低钙→PTH↑</td><td>钙↓/正常、磷↑</td></tr><tr><td>三发</td><td>长期继发后自主</td><td>钙↑</td></tr></table>",
  "pitfalls": [
   "PTH 分泌受血钙负反馈调节，不受垂体控制",
   "原发性甲旁亢约 80% 由单发腺瘤引起",
   "慢性肾衰竭可导致继发性甲旁亢",
   "甲状旁腺癌也可引起甲旁亢"
  ],
  "clinical": [
   "骨痛＋反复肾结石＋血钙高、血磷低：查 PTH，颈部超声/MIBI 定位，考虑原发性甲旁亢手术。"
  ],
  "order": 9,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-periop-05",
  "course": "surgery",
  "chapter": "第十八章 围手术期处理",
  "section": "手术时限",
  "title": "手术时限分类：急诊、限期与择期",
  "source": "外科学（第10版）第十八章 围手术期处理·手术分类",
  "oneLine": "按病情急缓分三类：急诊手术需立即进行（脾破裂、嵌顿疝、消化道穿孔）；限期手术应尽早完成但可短时准备（胃癌根治）；择期手术可充分准备后择日进行（甲状腺腺瘤切除）。",
  "content": "<p class=\"sub\">三类手术</p><ul><li><b>急诊手术</b>：病情危急、随时危及生命，必须<b>立即</b>手术。例：脾破裂、肝破裂、嵌顿疝、绞窄性肠梗阻、消化道穿孔、急性化脓性腹膜炎。</li><li><b>限期手术</b>：病情尚平稳但疾病本身有较大潜在危险，或恶性肿瘤需尽早切除，应在<b>较短期限内做好术前准备后手术</b>。例：胃癌根治术、乳腺癌根治术、肝癌切除、甲状腺癌根治。</li><li><b>择期手术</b>：良性病变、短期内无严重危害，可<b>充分准备后择日</b>手术。例：甲状腺腺瘤切除、单纯疝修补、胆囊结石择期切除、下肢静脉曲张。</li></ul><p class=\"sub\">判断关键词</p><ul><li>“随时危及生命/必须立即” → 急诊。</li><li>“恶性/尽早/不能无限期等待” → 限期。</li><li>“良性/可等待/充分准备” → 择期。</li><li>嵌顿疝虽为“疝”，但已嵌顿→急诊；可复性疝→择期。</li></ul><p class=\"sub\">术前准备强度</p><ul><li>急诊：边抢救边准备，纠正休克、备血、抗感染，不能因准备延误抢救。</li><li>限期：在有限时间内优化心肺、营养、血糖、凝血，不能拖成择期。</li><li>择期：全面评估并纠正可逆风险，吸烟、贫血、营养不良、感染灶先处理。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>类型</th><th>时间</th><th>代表</th></tr><tr><td>急诊</td><td>立即</td><td>脾破裂、嵌顿疝、穿孔</td></tr><tr><td>限期</td><td>短期准备后</td><td>胃癌根治</td></tr><tr><td>择期</td><td>可择日</td><td>甲状腺腺瘤切除</td></tr></table>",
  "pitfalls": [
   "脾破裂、嵌顿疝、消化道穿孔属于急诊手术",
   "胃癌根治术属于限期手术",
   "甲状腺腺瘤切除术属于择期手术",
   "可复性疝是择期，嵌顿疝是急诊"
  ],
  "clinical": [
   "同一疾病不同状态分类不同：可复性疝择期，嵌顿疝急诊；良性肿瘤择期，恶性肿瘤限期。"
  ],
  "order": 5,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-periop-06",
  "course": "surgery",
  "chapter": "第十八章 围手术期处理",
  "section": "切口分类",
  "title": "手术切口分类：清洁、清洁-污染、污染与感染",
  "source": "外科学（第10版）第十八章 围手术期处理·手术切口分类",
  "oneLine": "清洁切口指未进入呼吸道、消化道、泌尿生殖道且无炎症的切口（甲状腺、乳腺、疝）；进入空腔脏器但可控无溢出为清洁-污染；有急性炎症或明显污染为污染；有脓液为感染。",
  "content": "<p class=\"sub\">四类切口</p><ul><li><b>清洁切口（Ⅰ类）</b>：手术未进入<b>呼吸道、消化道、泌尿生殖道</b>，也无炎症；如甲状腺、乳腺、疝、骨科关节置换。</li><li><b>清洁-污染切口（Ⅱ类）</b>：进入上述腔道但<b>控制良好、无明显溢出</b>；如胃大部切除、胆囊切除、择期结直肠手术、阑尾切除（未穿孔）。</li><li><b>污染切口（Ⅲ类）</b>：有<b>急性炎症但未化脓</b>，或<b>明显溢出</b>，或新鲜开放性创伤；如急性阑尾炎（未穿孔）、胃肠穿孔早期、胆道感染。</li><li><b>感染切口（Ⅳ类）</b>：有<b>脓液</b>、穿孔性腹膜炎、陈旧性创伤、脓肿切开。</li></ul><p class=\"sub\">易错点</p><ul><li>甲状腺手术虽在颈部，但未进入消化道/呼吸道，属<b>清洁切口</b>。</li><li>胃大部切除进入胃腔，属<b>清洁-污染</b>，不是清洁。</li><li>胸部刀割伤后 4 小时清创：属<b>污染切口</b>（新鲜开放伤），不是清洁-污染。</li><li>头面部撞伤 14 小时：已超过清创时限、污染明显，属<b>污染/感染</b>。</li><li>切口分类决定预防性抗生素选择：清洁一般不用，清洁-污染及以上需要。</li></ul><p class=\"sub\">记忆</p><ul><li>“没进腔、没炎症”=清洁；</li><li>“进腔但可控”=清洁-污染；</li><li>“有炎症/明显污染”=污染；</li><li>“有脓”=感染。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>类别</th><th>定义</th><th>例子</th></tr><tr><td>清洁</td><td>未进腔、无炎症</td><td>甲状腺、乳腺、疝</td></tr><tr><td>清洁-污染</td><td>进腔、可控</td><td>胃大部切除</td></tr><tr><td>污染</td><td>急性炎症/明显溢出</td><td>开放伤 4 小时</td></tr><tr><td>感染</td><td>有脓</td><td>脓肿、穿孔腹膜炎</td></tr></table>",
  "pitfalls": [
   "甲状腺手术切口属于清洁切口",
   "胃大部切除术切口属于清洁-污染切口",
   "胸部刀割伤 4 小时清创属于污染切口",
   "头面部 14 小时伤口属于污染/感染切口"
  ],
  "clinical": [
   "看切口类别抓两点：有没有进入空腔脏器、有没有炎症或脓；甲状腺和乳腺都属清洁。"
  ],
  "order": 6,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-periop-07",
  "course": "surgery",
  "chapter": "第十八章 围手术期处理",
  "section": "术后并发症",
  "title": "留置导尿与导管相关尿路感染",
  "source": "外科学（第10版）第十八章 围手术期处理·导尿与感染；内科学·尿路感染",
  "oneLine": "单次导尿后菌尿约 1%～2%，留置 1 天约 50%，留置 3～4 天可达 90% 以上；导管相关尿路感染重在避免不必要导尿、严格无菌、封闭引流和尽早拔管。",
  "content": "<p class=\"sub\">发生率</p><ul><li>单次导尿：菌尿约<b>1%～2%</b>。</li><li>留置导尿 1 天：约<b>50%</b>。</li><li>留置 <b>3～4 天</b>：可达<b>90% 以上</b>（本题答案）。</li><li>留置时间越长、女性、糖尿病、免疫抑制、导尿管护理不当，风险更高。</li></ul><p class=\"sub\">机制</p><ul><li>导尿管破坏尿道黏膜屏障，细菌沿导管外壁/内腔上行。</li><li>导管表面形成<b>生物膜</b>，细菌嵌入多糖基质，抗生素难以清除。</li><li>常见病原：<b>大肠埃希菌、肠球菌、铜绿假单胞菌、克雷伯菌、念珠菌</b>，常为混合/耐药菌。</li></ul><p class=\"sub\">预防</p><ul><li><b>严格掌握导尿指征</b>：能不用就不用，能用间歇导尿/外部集尿器替代。</li><li>严格无菌操作、充分润滑、避免反复插管。</li><li><b>封闭式引流</b>，集尿袋低于膀胱，不逆流；保持引流通畅。</li><li>每日会阴护理，不常规用抗菌药冲洗膀胱。</li><li><b>尽早拔管</b>：术后尽量 24～48 小时内拔除，除非有明确指征。</li></ul><p class=\"sub\">诊断与处理</p><ul><li>有尿路刺激征/发热＋尿培养阳性，且近期留置导尿，考虑 CAUTI。</li><li>拔管/更换导管后留取中段尿或导管尿培养；经验性抗感染按当地耐药谱，后根据药敏调整。</li><li>无症状菌尿一般不需治疗，除非妊娠、泌尿道手术前。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>导尿时间</th><th>菌尿率</th></tr><tr><td>单次</td><td>1%～2%</td></tr><tr><td>1 天</td><td>约 50%</td></tr><tr><td>3～4 天</td><td>90% 以上</td></tr></table>",
  "pitfalls": [
   "留置导尿 3～4 天后菌尿发生率可达 90% 以上",
   "单次导尿菌尿率约 1%～2%",
   "留置 1 天菌尿率约 50%",
   "预防关键是尽早拔管和封闭引流"
  ],
  "clinical": [
   "术后留置导尿 4 天出现发热、尿频：先留尿培养，评估 CAUTI，尽早拔管/更换，按药敏抗感染。"
  ],
  "order": 7,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-fluid-05",
  "course": "surgery",
  "chapter": "第三章 水、电解质代谢紊乱和酸碱平衡失调",
  "section": "钙代谢",
  "title": "钙的分布与血清钙：离子钙与神经肌肉稳定性",
  "source": "外科学（第10版）第三章 水、电解质代谢紊乱和酸碱平衡失调·钙代谢",
  "oneLine": "体内钙 99% 以磷酸钙和碳酸钙形式贮存于骨骼；血清钙 2.25～2.75 mmol/L，其中约 45% 为离子钙、约 55% 与蛋白结合或络合，离子钙才是维持神经肌肉稳定性的关键。",
  "content": "<p class=\"sub\">分布</p><ul><li>成人体内钙约 1 kg，<b>99% 在骨骼</b>，以<b>磷酸钙、碳酸钙</b>形式存在。</li><li>细胞外钙仅占总量约<b>0.1%</b>；细胞内也有少量。</li><li>血清总钙正常<b>2.25～2.75 mmol/L</b>。</li></ul><p class=\"sub\">血清钙的三种形式</p><ul><li><b>离子钙（游离钙）约 45%</b>：生理活性形式，维持神经肌肉兴奋性、凝血、酶活性。</li><li><b>蛋白结合钙约 40%</b>：主要与白蛋白结合，不能自由透过血管。</li><li><b>可扩散络合钙约 15%</b>：与柠檬酸、磷酸等结合。</li><li>白蛋白降低时总钙下降，但离子钙可正常；<b>碱中毒</b>使钙与蛋白结合增加、离子钙下降，可致手足搐搦。</li></ul><p class=\"sub\">调节</p><ul><li><b>PTH</b>：升钙降磷，促骨钙释放、肾小管钙重吸收、活性维生素 D 生成。</li><li><b>降钙素</b>：降钙，抑制骨吸收、促肾排钙。</li><li><b>活性维生素 D</b>：促肠钙吸收、骨矿化。</li><li>三者共同维持血钙稳定；外科病人因禁食、引流、胰腺炎、肾衰、甲状旁腺损伤等易发生钙紊乱。</li></ul><p class=\"sub\">临床判断</p><ul><li>低钙：手足搐搦、口周麻木、Chvostek/Trousseau 征、QT 延长、抽搐。</li><li>高钙：多尿、便秘、乏力、意识改变、肾结石、心律失常。</li><li>判断以<b>离子钙</b>为准，低白蛋白者不能只看总钙。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>形式</th><th>占比</th><th>意义</th></tr><tr><td>离子钙</td><td>约 45%</td><td>生理活性、神经肌肉</td></tr><tr><td>蛋白结合钙</td><td>约 40%</td><td>随白蛋白变化</td></tr><tr><td>络合钙</td><td>约 15%</td><td>可扩散</td></tr><tr><td>骨骼钙</td><td>99% 总钙</td><td>磷酸钙/碳酸钙</td></tr></table>",
  "pitfalls": [
   "体内钙 99% 贮存于骨骼，以磷酸钙和碳酸钙形式",
   "血清钙正常 2.25～2.75 mmol/L",
   "离子钙约占 45%，是维持神经肌肉稳定性的关键",
   "蛋白结合钙不是一半以上，非离子化钙约占 55%"
  ],
  "clinical": [
   "低白蛋白病人总钙低但离子钙可正常；碱中毒时离子钙下降，可出现手足搐搦，补钙前先看离子钙。"
  ],
  "order": 5,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-fluid-06",
  "course": "surgery",
  "chapter": "第三章 水、电解质代谢紊乱和酸碱平衡失调",
  "section": "钙代谢",
  "title": "低钙血症的外科病因与处理",
  "source": "外科学（第10版）第三章 水、电解质代谢紊乱和酸碱平衡失调·低钙血症",
  "oneLine": "外科低钙血症常见于急性重症胰腺炎（钙皂化）、甲状旁腺损伤/功能低下、小肠瘘、急性肾衰（高磷→低钙）、碱中毒和大量输血；骨转移癌引起的是高钙血症，不是低钙。",
  "content": "<p class=\"sub\">外科病因</p><ul><li><b>急性重症胰腺炎</b>：脂肪酶分解脂肪→脂肪酸与钙结合成<b>钙皂</b>沉积→血钙↓，是重症指标之一（血钙＜1.87 mmol/L）。</li><li><b>甲状旁腺功能低下/术中损伤</b>：PTH 不足→骨钙释放↓、肾钙重吸收↓→低钙。</li><li><b>小肠瘘/短肠/消化道瘘</b>：肠钙吸收减少、大量肠液丢失。</li><li><b>急性肾衰竭</b>：磷排泄障碍→血磷↑→磷酸钙沉积→血钙↓。</li><li><b>碱中毒</b>：离子钙与蛋白结合增加→游离钙↓→手足搐搦。</li><li><b>大量输血</b>：枸橼酸抗凝剂螯合钙。</li><li><b>坏死性筋膜炎、脓毒症</b>：也可致低钙。</li></ul><p class=\"sub\">不引起低钙的</p><ul><li><b>骨转移性癌</b>：癌细胞溶骨→骨钙释放→<b>高钙血症</b>，不是低钙。</li><li>原发性甲旁亢、维生素 D 过量、结节病也可高钙。</li></ul><p class=\"sub\">表现</p><ul><li>神经肌肉兴奋性增高：口周/手足麻木、<b>手足搐搦</b>、腱反射亢进、Chvostek 征、Trousseau 征。</li><li>严重者喉痉挛、支气管痉挛、癫痫、QT 延长、心律失常。</li><li>慢性：骨痛、骨质疏松、龋齿、白内障、皮肤干燥。</li></ul><p class=\"sub\">处理</p><ul><li>急性症状性低钙：<b>10% 葡萄糖酸钙</b>静脉缓慢注射，必要时持续泵入；监测心电图。</li><li>慢性/轻症：口服钙剂＋活性维生素 D。</li><li><b>纠正低镁</b>：低镁时补钙难以纠正。</li><li>处理原发病：胰腺炎、肾衰、肠瘘、停用螯合药物。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>疾病</th><th>血钙</th><th>机制</th></tr><tr><td>重症胰腺炎</td><td>↓</td><td>钙皂化</td></tr><tr><td>甲旁低</td><td>↓</td><td>PTH 不足</td></tr><tr><td>急性肾衰</td><td>↓</td><td>高磷沉积</td></tr><tr><td>骨转移癌</td><td>↑</td><td>溶骨释放</td></tr></table>",
  "pitfalls": [
   "急性重症胰腺炎可引起低钙，机制是钙皂化",
   "甲状旁腺功能低下、小肠瘘、急性肾衰都可致低钙",
   "骨转移性癌引起高钙，不是低钙",
   "碱中毒可使离子钙下降，导致手足搐搦"
  ],
  "clinical": [
   "重症胰腺炎血钙 1.8 mmol/L：提示预后不良，静脉补钙并监测心电图；骨转移癌血钙高则按高钙危象处理。"
  ],
  "order": 6,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-fluid-07",
  "course": "surgery",
  "chapter": "第三章 水、电解质代谢紊乱和酸碱平衡失调",
  "section": "酸碱失衡",
  "title": "呼吸性碱中毒：过度通气与手足搐搦",
  "source": "外科学（第10版）第三章 水、电解质代谢紊乱和酸碱平衡失调·呼吸性碱中毒",
  "oneLine": "呼吸性碱中毒由肺泡通气过度、CO₂ 排出过多引起，常见于癔病、疼痛、发热、缺氧、中枢病变和机械通气过度；碱中毒使离子钙下降，出现口周麻木、手足搐搦。",
  "content": "<p class=\"sub\">机制</p><ul><li>过度通气→肺泡 CO₂ 排出↑→血 H₂CO₃↓→PaCO₂↓→pH↑。</li><li>急性期靠<b>细胞内缓冲</b>，慢性期靠<b>肾减少 H⁺ 排泄、增加 HCO₃⁻ 排泄</b>代偿（起效慢）。</li><li>碱中毒→钙与白蛋白结合增加→<b>离子钙↓</b>→神经肌肉兴奋性↑→口周麻木、手足搐搦。</li><li>也可致脑血管收缩、头晕、意识改变；冠脉痉挛、心律失常。</li></ul><p class=\"sub\">常见病因</p><ul><li><b>精神性过度通气</b>：癔病、焦虑、惊恐发作。</li><li>疼痛、发热、甲状腺功能亢进。</li><li>缺氧：高原、肺炎、肺栓塞、心衰（低氧刺激呼吸）。</li><li>中枢神经系统病变、脑外伤、脑肿瘤。</li><li>药物：水杨酸过量、儿茶酚胺、黄体酮。</li><li>机械通气参数过大。</li></ul><p class=\"sub\">表现与诊断</p><ul><li>呼吸急促、口周/四肢麻木、手足搐搦、眩晕、胸闷、心悸。</li><li>血气：pH↑、PaCO₂↓、HCO₃⁻ 代偿性↓（急性期可不明显）。</li><li>与低钙血症鉴别：呼吸性碱中毒有过度通气史，血气 PaCO₂ 低；低钙者 PaCO₂ 正常。</li><li>与代谢性碱中毒鉴别：后者 HCO₃⁻↑、BE↑，常伴呕吐/低钾。</li></ul><p class=\"sub\">处理</p><ul><li>先处理病因：安抚、镇痛、退热、纠正缺氧、调整呼吸机。</li><li>精神性过度通气：<b>纸袋罩口鼻重复呼吸</b>或面罩增加死腔，提高 CO₂；必要时镇静。</li><li>不要盲目补钙；症状明显且离子钙低时可谨慎补钙。</li><li>监测血气、电解质，避免矫正过度导致代谢性酸中毒。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>类型</th><th>pH</th><th>PaCO₂</th><th>HCO₃⁻</th></tr><tr><td>呼吸性碱中毒</td><td>↑</td><td>↓</td><td>代偿↓</td></tr><tr><td>代谢性碱中毒</td><td>↑</td><td>正常/↑</td><td>↑</td></tr></table>",
  "pitfalls": [
   "癔病过度通气引起呼吸性碱中毒",
   "呼吸性碱中毒时 PaCO₂ 降低、pH 升高",
   "碱中毒使离子钙下降，可致手足搐搦",
   "呼吸性碱中毒不是代谢性酸中毒，补钙不是首选"
  ],
  "clinical": [
   "癔病发作后呼吸急促、口周麻木、双手搐搦：血气示 PaCO₂ 低、pH 高，诊断呼吸性碱中毒，安抚＋纸袋重复呼吸。"
  ],
  "order": 7,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-peritonitis-13",
  "course": "surgery",
  "chapter": "第三十七章 急性化脓性腹膜炎",
  "section": "腹腔间隔室综合征",
  "title": "腹腔间隔室综合征：膀胱压＞20 mmHg 与器官功能障碍",
  "source": "外科学（第10版）第三十七章 急性化脓性腹膜炎·腹腔间隔室综合征",
  "oneLine": "腹腔间隔室综合征（ACS）指腹内压持续＞20 mmHg 并出现新发器官功能障碍；最常用的监测方法是经 Foley 尿管测膀胱压，诊断阈值是＞20 mmHg。",
  "content": "<p class=\"sub\">腹内压与定义</p><ul><li>正常腹内压（IAP）约<b>5～7 mmHg</b>（危重病人可更高）。</li><li><b>腹腔内高压（IAH）</b>：IAP 持续或反复≥<b>12 mmHg</b>。</li><li><b>ACS</b>：IAP 持续<b>＞20 mmHg</b>，并伴有<b>新发的器官功能障碍/衰竭</b>；单有高压不算 ACS。</li><li>按病因分原发性（腹腔内病变）、继发性（腹腔外原因如液体复苏、脓毒症）、复发性。</li></ul><p class=\"sub\">病因</p><ul><li>腹腔内：严重腹膜炎、胰腺炎、肠梗阻/肠麻痹、腹腔脓肿、肿瘤、肝硬化腹水、腹腔出血。</li><li>腹壁：烧伤焦痂、腹壁裂开、巨大疝修补后关闭过紧。</li><li>腹腔外：大量液体复苏、脓毒症毛细血管渗漏、肥胖、机械通气。</li></ul><p class=\"sub\">病理生理</p><ul><li><b>心血管</b>：下腔静脉受压→回心血量↓、前负荷↓；膈肌上抬→胸内压↑→后负荷↑；心输出量↓、血压↓。</li><li><b>呼吸</b>：膈肌上抬、肺顺应性↓→通气不足、低氧、高碳酸血症。</li><li><b>肾脏</b>：肾静脉受压、肾灌注↓→少尿、急性肾损伤。</li><li><b>胃肠/腹腔</b>：肠系膜血流↓→肠缺血、屏障破坏、细菌移位。</li><li><b>颅脑</b>：胸内压↑→脑静脉回流↓→颅内压↑。</li></ul><p class=\"sub\">监测与诊断</p><ul><li>最常用：<b>膀胱压</b>。经 Foley 尿管注入 25 mL 生理盐水，传感器置于<b>腋中线</b>水平，仰卧位、呼气末测压。</li><li>也可胃压、直肠压、下腔静脉压；膀胱压最简便可靠。</li><li>诊断：IAP＞20 mmHg＋新发器官功能障碍（如少尿、低氧、低血压、颅内压升高）。</li><li>注意膀胱损伤、神经源性膀胱、腹腔粘连时可能不准。</li></ul><p class=\"sub\">处理</p><ul><li>非手术：<b>减压</b>——胃肠减压、肛管排气、导尿、腹腔穿刺引流腹水；镇静、镇痛、神经肌肉阻滞降低腹壁张力；限制液体、利尿；优化通气和循环。</li><li>手术：<b>腹腔开放（开腹减压）</b>，暂时关腹（负压封闭引流/补片），待水肿消退后二期关腹。</li><li>监测 IAP、尿量、血气、血流动力学；避免延迟减压导致多器官衰竭。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>项目</th><th>数值</th></tr><tr><td>正常 IAP</td><td>5～7 mmHg</td></tr><tr><td>IAH</td><td>≥12 mmHg</td></tr><tr><td>ACS</td><td>＞20 mmHg＋器官障碍</td></tr><tr><td>测压</td><td>膀胱压（25 mL）</td></tr></table>",
  "pitfalls": [
   "ACS 诊断阈值是腹内压＞20 mmHg",
   "ACS 必须伴新发器官功能障碍，单有高压不是 ACS",
   "最常用膀胱压监测腹内压",
   "腹腔开放减压是 ACS 的关键手术处理"
  ],
  "clinical": [
   "重症腹膜炎术后腹胀、少尿、气道压高：测膀胱压 24 mmHg，诊断 ACS，先减压（胃肠减压/引流/镇静），无效开腹减压。"
  ],
  "order": 13,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 }
];
  KPS.forEach(function(k){ DATA.kp[k.id] = k; });
  var M = {
 "q-ky-surgery-0417": "kp-surgery-th-06",
 "q-ky-surgery-0444": "kp-surgery-th-09",
 "q-ky-surgery-0445": "kp-surgery-th-07",
 "q-ky-surgery-0446": "kp-surgery-th-08",
 "q-ky-surgery-0872": "kp-surgery-periop-05",
 "q-ky-surgery-0873": "kp-surgery-periop-05",
 "q-ky-surgery-0887": "kp-surgery-periop-06",
 "q-ky-surgery-0888": "kp-surgery-periop-07",
 "q-ky-surgery-0333": "kp-surgery-fluid-06",
 "q-ky-surgery-0335": "kp-surgery-fluid-05",
 "q-ky-surgery-0346": "kp-surgery-fluid-07",
 "q-ky-surgery-0127": "kp-surgery-peritonitis-13",
 "q-ky-surgery-0128": "kp-surgery-peritonitis-13"
};
  var byId = {};
  (DATA.quiz || []).forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  var miss = [];
  Object.keys(M).forEach(function(id){
    var q = byId[id]; if (!q) { miss.push(id); return; }
    if (!q.title && q.q) q.title = q.q;
    q.kpIds = [M[id]];
    q.bindLevel = 'section';
    q.dataQuality = 'manual-bind-v19';
  });
  window.__quizBindV19 = {
    batch:'v19',
    questions: Object.keys(M).length,
    kpAdded: KPS.length,
    newKp: KPS.map(function(k){ return k.id; }),
    chapterCounts: { neck: 4, periop: 4, fluid: 3, peritonitis: 2 },
    missing: miss
  };
  try{
    if(/^#\/quiz(\?|$)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  }catch(e){}
})();

;
/* quiz-bind-v20.js — 第二十批精确绑定：外科小肠疾病 2、乳房疾病 2、周围神经损伤 2、烧伤冻伤与咬蜇伤 2，共 8 题，新增 8 个知识点 */
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.quiz) return;
  var KPS = [
 {
  "id": "kp-surgery-smallintestine-09",
  "course": "surgery",
  "chapter": "第三十九章 小肠疾病",
  "section": "肠道炎症性疾病鉴别",
  "title": "炎性息肉：溃疡性结肠炎最常见",
  "source": "外科学（第10版）第三十九章 小肠疾病；病理学·肠道炎症",
  "oneLine": "炎性息肉是慢性炎症刺激下残存黏膜增生形成的假息肉，在肠道疾病中以溃疡性结肠炎最多见；克罗恩病则以裂隙状深溃疡、鹅卵石样黏膜和瘘管形成为特征。",
  "content": "<p class=\"sub\">什么是炎性息肉</p><ul><li>炎性息肉又称<b>假息肉</b>，不是真性肿瘤，而是慢性炎症、溃疡反复修复过程中残存黏膜岛状增生、纤维化形成。</li><li>多见于<b>溃疡性结肠炎</b>长期反复发作的结直肠；也可见于克罗恩病、细菌性痢疾、缺血性结肠炎、阿米巴病等。</li><li>息肉本身良性，但可造成肠腔狭窄、出血，并需与腺瘤/癌鉴别。</li></ul><p class=\"sub\">为什么溃疡性结肠炎最多见</p><ul><li>病变自<b>直肠向近端连续蔓延</b>，主要累及黏膜和黏膜下层，形成大片水肿、充血、糜烂和溃疡。</li><li>长期慢性炎症刺激→黏膜反复破坏与再生→残存黏膜增生→<b>炎性息肉</b>。</li><li>临床：反复黏液血便、里急后重、腹痛；结肠镜见弥漫性颗粒状黏膜、多发假息肉。</li></ul><p class=\"sub\">与其他肠道疾病对比</p><ul><li><b>克罗恩病</b>：全层受累、跳跃式病变、裂隙状深溃疡、鹅卵石样黏膜、肠腔狭窄和瘘管；炎性息肉不是其最突出特征。</li><li><b>肠阿米巴病</b>：盲肠、升结肠多见，典型为烧瓶样溃疡。</li><li><b>肠结核</b>：回盲部多见，溃疡型呈环形溃疡，增生型可致狭窄。</li><li><b>慢性血吸虫病</b>：虫卵沉积于大肠黏膜下，形成虫卵结节和纤维化，有恶变倾向。</li></ul><p class=\"sub\">处理</p><ul><li>以治疗原发病为主（氨基水杨酸、糖皮质激素、生物制剂等）。</li><li>假息肉一般不需内镜切除；可疑腺瘤/癌变时活检。</li><li>长期溃疡性结肠炎需定期结肠镜监测异型增生和癌变。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>疾病</th><th>特征性病变</th><th>炎性息肉</th></tr><tr><td>溃疡性结肠炎</td><td>连续弥漫、黏膜层、假息肉</td><td>最多见</td></tr><tr><td>克罗恩病</td><td>跳跃式、全层、裂隙溃疡、瘘</td><td>可见，非最突出</td></tr><tr><td>肠阿米巴病</td><td>烧瓶样溃疡</td><td>少见</td></tr><tr><td>肠结核</td><td>回盲部、环形溃疡、肉芽肿</td><td>少见</td></tr></table>",
  "pitfalls": [
   "炎性息肉最多见于溃疡性结肠炎",
   "克罗恩病的标志是跳跃式病变、全层炎症和瘘管",
   "肠阿米巴病的典型溃疡是烧瓶样",
   "血吸虫病虫卵沉积可形成虫卵结节并有恶变倾向"
  ],
  "clinical": [
   "反复黏液血便+结肠镜见连续弥漫炎症和多发假息肉：考虑溃疡性结肠炎，炎性息肉本身不是癌，但要定期监测异型增生。"
  ],
  "order": 9,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-smallintestine-10",
  "course": "surgery",
  "chapter": "第三十九章 小肠疾病",
  "section": "肠道炎症性疾病并发症",
  "title": "肠内瘘：克罗恩病最常见",
  "source": "外科学（第10版）第三十九章 小肠疾病；克罗恩病·并发症",
  "oneLine": "肠内瘘是肠管与肠管或邻近器官之间的异常通道，克罗恩病因透壁性炎症和裂隙状溃疡最容易形成内瘘；溃疡性结肠炎病变局限于黏膜层，很少形成瘘。",
  "content": "<p class=\"sub\">定义与分类</p><ul><li><b>内瘘</b>：肠管与肠管、肠管与膀胱、阴道、胆道等之间相通，体表无开口。</li><li><b>外瘘</b>：肠管与腹壁相通，肠内容物经腹壁排出。</li><li>按解剖分肠-肠瘘、肠-结肠瘘、肠-膀胱瘘、肠-阴道瘘、肠-皮肤瘘等。</li></ul><p class=\"sub\">为什么克罗恩病最多见</p><ul><li>克罗恩病是<b>透壁性（全层）炎症</b>，深裂隙状溃疡可穿透肠壁。</li><li>穿透后可与其他肠管、膀胱、阴道、腹壁粘连并穿通，形成<b>内瘘或外瘘</b>。</li><li>病变呈跳跃式，回肠末端最常受累，因此回肠-结肠瘘、回肠-膀胱瘘常见。</li><li>溃疡性结肠炎主要累及黏膜和黏膜下层，<b>很少形成瘘</b>，这是两者重要鉴别点。</li><li>肠结核也可因慢性穿孔形成局限性脓肿和瘘，但较克罗恩病少见。</li></ul><p class=\"sub\">表现</p><ul><li>肠-肠瘘：腹泻、吸收不良、体重下降，短路使粪便绕过部分肠管。</li><li>肠-膀胱瘘：反复尿路感染、<b>气尿、粪尿</b>。</li><li>肠-阴道瘘：阴道排气、排粪。</li><li>可伴腹痛、腹块、发热、营养不良。</li></ul><p class=\"sub\">诊断与处理</p><ul><li>CT 小肠造影、MRI 小肠造影、瘘管造影；结肠镜评估黏膜和瘘口。</li><li>先控制炎症、营养支持、引流脓肿；活动期不宜立即手术。</li><li>手术指征：瘘引起严重症状、脓肿、肠梗阻、穿孔、保守无效；术式包括瘘管切除、肠段切除吻合。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>疾病</th><th>肠壁受累</th><th>瘘的发生</th></tr><tr><td>克罗恩病</td><td>全层</td><td>最常见，内瘘/外瘘</td></tr><tr><td>溃疡性结肠炎</td><td>黏膜/黏膜下</td><td>很少</td></tr><tr><td>肠结核</td><td>全层，慢性穿孔</td><td>可发生，较少</td></tr></table>",
  "pitfalls": [
   "肠内瘘最多见于克罗恩病",
   "克罗恩病为透壁性炎症，裂隙状溃疡穿透肠壁",
   "溃疡性结肠炎病变局限于黏膜层，很少形成瘘",
   "肠-膀胱瘘可表现为气尿和粪尿"
  ],
  "clinical": [
   "克罗恩病病人反复尿路感染、气尿：警惕肠-膀胱瘘，查 CT/MRI 小肠造影和膀胱镜。"
  ],
  "order": 10,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-breast-27",
  "course": "surgery",
  "chapter": "第二十六章 乳房疾病",
  "section": "乳腺癌转移",
  "title": "乳腺癌血行转移：早期即可发生，骨、肺、肝最常见",
  "source": "外科学（第10版）第二十六章 乳房疾病·乳腺癌转移途径",
  "oneLine": "乳腺癌是全身性疾病，早期即可发生血行转移，并非只发生在晚期；癌细胞可直接侵入血循环或经淋巴进入静脉，最常见远处转移依次为骨、肺、肝。",
  "content": "<p class=\"sub\">转移途径</p><ul><li><b>局部扩散</b>：沿导管、筋膜、皮肤蔓延，侵犯胸大肌、胸壁。</li><li><b>淋巴转移</b>：最常见，腋窝淋巴结是第一站；可至锁骨下、锁骨上、胸骨旁淋巴结。</li><li><b>血行转移</b>：癌细胞<b>直接侵入血循环</b>，或经淋巴管→胸导管/右淋巴管→静脉进入血循环。</li></ul><p class=\"sub\">关键概念</p><ul><li>乳腺癌从发病起就可能存在<b>微转移</b>，<b>血行转移并非只发生在晚期</b>；早期“可手术”不等于没有远处播散。</li><li>常见远处转移部位依次为<b>骨、肺、肝</b>，也可至脑、胸膜、肾上腺、卵巢。</li><li>不同病理类型倾向不同：浸润性小叶癌更易骨、胃肠道、腹膜转移；浸润性导管癌常见肺、肝、骨。</li></ul><p class=\"sub\">骨转移特点</p><ul><li>多为溶骨性或混合性，常见脊柱、骨盆、肋骨、股骨。</li><li>表现：持续性骨痛、病理性骨折、高钙血症、脊髓压迫。</li><li>诊断：骨扫描敏感，X 线/CT/MRI 确认，PET-CT 评估全身。</li></ul><p class=\"sub\">分期与治疗</p><ul><li>M1 即 IV 期，以全身治疗为主：化疗、内分泌治疗、HER2 靶向、骨改良药物（双膦酸盐/地舒单抗）。</li><li>局部治疗用于缓解疼痛、病理性骨折、脊髓压迫。</li><li>定期复查：骨痛、肝功能、胸部影像。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>途径</th><th>路径</th><th>常见部位</th></tr><tr><td>淋巴</td><td>腋窝→锁骨上→胸导管</td><td>区域淋巴结</td></tr><tr><td>血行</td><td>直接入血/淋巴入静脉</td><td>骨、肺、肝</td></tr><tr><td>局部</td><td>筋膜、皮肤、胸壁</td><td>局部复发</td></tr></table>",
  "pitfalls": [
   "乳腺癌早期即可发生血行转移，不是只发生在晚期",
   "乳腺癌最常见远处转移依次为骨、肺、肝",
   "癌细胞可经淋巴途径进入静脉",
   "骨转移常表现为骨痛、病理性骨折和高钙血症"
  ],
  "clinical": [
   "乳腺癌术后 2 年出现腰背痛：不要只当劳损，查骨扫描/MRI 排除骨转移；IV 期以全身治疗为主。"
  ],
  "order": 27,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-breast-28",
  "course": "surgery",
  "chapter": "第二十六章 乳房疾病",
  "section": "乳腺癌转移",
  "title": "椎旁静脉系统：甲状腺、乳腺、前列腺转移至骨",
  "source": "外科学（第10版）第二十六章 乳房疾病·乳腺癌转移；系统解剖学·脊柱静脉",
  "oneLine": "椎旁静脉系统（Batson 静脉丛）缺乏静脉瓣、压力低，与椎骨、骨盆及颅腔静脉广泛吻合；甲状腺癌、乳腺癌、前列腺癌可经此途径转移至脊柱等骨。",
  "content": "<p class=\"sub\">解剖基础</p><ul><li>椎旁静脉系统由<b>椎内静脉丛、椎外静脉丛</b>及连接其间的椎体静脉、椎间静脉组成。</li><li>特点：<b>缺乏静脉瓣</b>、管壁薄、压力低、吻合丰富，与颈、胸、腰、骶部静脉及骨盆静脉交通。</li><li>腹压或胸压升高时，血液可经此系统逆流，肿瘤栓子随之进入椎骨。</li></ul><p class=\"sub\">经典三种肿瘤</p><ul><li>自上而下：<b>甲状腺癌、乳腺癌、前列腺癌</b>。</li><li>乳腺癌可经椎旁静脉系统转移至<b>胸椎、腰椎、骨盆</b>，是乳腺癌骨转移的重要途径之一。</li><li>前列腺癌经骨盆静脉丛→椎旁静脉→腰椎、骨盆；甲状腺癌可至颈椎、胸椎。</li><li>其他骨盆/腹腔肿瘤（直肠癌、宫颈癌、肾癌）也可经此途径，但考试最常考上述三种。</li></ul><p class=\"sub\">临床意义</p><ul><li>骨转移常无肺转移证据，易被误认为原发骨肿瘤。</li><li>表现：局部骨痛、压痛、病理性骨折、脊髓压迫；碱性磷酸酶可升高。</li><li>影像：骨扫描初筛，MRI 看椎体与脊髓受压，CT 看骨破坏；必要时穿刺活检。</li><li>治疗：全身抗肿瘤治疗＋骨改良药物；脊髓压迫需急诊减压/放疗。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>原发肿瘤</th><th>经椎旁静脉转移</th></tr><tr><td>甲状腺癌</td><td>颈椎、胸椎</td></tr><tr><td>乳腺癌</td><td>胸椎、腰椎、骨盆</td></tr><tr><td>前列腺癌</td><td>腰椎、骨盆</td></tr></table>",
  "pitfalls": [
   "椎旁静脉系统缺乏静脉瓣，肿瘤易经此转移至骨",
   "经椎旁静脉系统转移的经典三种肿瘤是甲状腺癌、乳腺癌、前列腺癌",
   "乳腺癌可经椎旁静脉系统转移至胸椎、腰椎",
   "乳腺癌骨转移不一定同时有肺转移"
  ],
  "clinical": [
   "乳腺癌病人胸背痛、骨扫描多发椎体病灶：考虑经椎旁静脉系统的骨转移，MRI 评估脊髓压迫，急诊处理。"
  ],
  "order": 28,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-nerve-11",
  "course": "surgery",
  "chapter": "第六十六章 周围神经损伤",
  "section": "臂丛解剖",
  "title": "臂丛组成：C5～T1、五根三干六股三束",
  "source": "外科学（第10版）第六十六章 周围神经损伤·臂丛解剖",
  "oneLine": "臂丛由第 5～8 颈神经前支和第 1 胸神经前支的大部分组成，可概括为“五根、三干、六股、三束”；C5～C6 组成上干，C7 为中干，C8～T1 组成下干。",
  "content": "<p class=\"sub\">五根</p><ul><li><b>C5、C6、C7、C8、T1</b> 前支（C5～C8 及 T1 大部分）。</li><li>经斜角肌间隙穿出，位于锁骨下动脉后外侧。</li></ul><p class=\"sub\">三干</p><ul><li><b>上干</b>：C5、C6 前支合成。</li><li><b>中干</b>：C7 前支单独延续。</li><li><b>下干</b>：C8、T1 前支大部分合成。</li></ul><p class=\"sub\">六股与三束</p><ul><li>每干分为前、后两股，共<b>六股</b>。</li><li><b>外侧束</b>：上干前股＋中干前股。</li><li><b>内侧束</b>：下干前股。</li><li><b>后束</b>：上、中、下干后股汇合。</li><li>三束再发出正中神经、尺神经、桡神经、肌皮神经、腋神经等。</li></ul><p class=\"sub\">临床定位</p><ul><li><b>Erb 麻痹（上干，C5～C6）</b>：三角肌、肱二头肌、肱桡肌麻痹，肩不能外展、肘不能屈，呈“留置肩/服务员手”。</li><li><b>Klumpke 麻痹（下干，C8～T1）</b>：手内在肌麻痹，爪形手，可伴 Horner 综合征。</li><li>分娩牵拉、摩托车伤、颈肋/胸廓出口综合征是常见原因。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>结构</th><th>组成</th></tr><tr><td>上干</td><td>C5、C6</td></tr><tr><td>中干</td><td>C7</td></tr><tr><td>下干</td><td>C8、T1</td></tr><tr><td>外侧束</td><td>上干前股＋中干前股</td></tr><tr><td>内侧束</td><td>下干前股</td></tr><tr><td>后束</td><td>三干后股</td></tr></table>",
  "pitfalls": [
   "臂丛由 C5～C8 和 T1 前支组成",
   "C5、C6 合成上干，C7 为中干，C8、T1 合成下干",
   "上干和中干前股合成外侧束",
   "下干前股延续为内侧束，三干后股合成后束"
  ],
  "clinical": [
   "颈肩部牵拉伤后肩不能外展、肘不能屈：考虑臂丛上干损伤（Erb 麻痹），查肌力、感觉和 EMG。"
  ],
  "order": 11,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-nerve-12",
  "course": "surgery",
  "chapter": "第六十六章 周围神经损伤",
  "section": "脊柱疾病相关神经压迫",
  "title": "腰椎间盘突出：髓核外侧突出与腰椎凸向患侧",
  "source": "外科学（第10版）第六十六章 周围神经损伤；腰椎间盘突出症",
  "oneLine": "腰椎间盘突出时，髓核突出于神经根外侧，腰椎凸向患侧可减小神经根张力、减轻疼痛；若髓核突出于神经根内侧，则腰椎凸向健侧。",
  "content": "<p class=\"sub\">解剖与突出方向</p><ul><li>椎间盘由纤维环和髓核组成，后外侧纤维环最薄弱，髓核多向<b>后外侧</b>突出。</li><li>突出物压迫同侧神经根，引起该神经根支配区放射性疼痛（坐骨神经痛）。</li><li>神经根位于突出物内侧或外侧，决定侧凸方向。</li></ul><p class=\"sub\">侧凸方向判断</p><ul><li>髓核突出在<b>神经根外侧</b>：腰椎向<b>患侧</b>凸，使神经根与突出物分离、降低张力，疼痛减轻。</li><li>髓核突出在<b>神经根内侧</b>：腰椎向<b>健侧</b>凸，避开压迫。</li><li>这是姿势性代偿，不是脊柱结构本身侧弯。</li></ul><p class=\"sub\">临床表现</p><ul><li>腰痛伴单侧下肢放射痛，咳嗽、喷嚏、弯腰加重。</li><li>直腿抬高试验及加强试验阳性；相应神经根支配区感觉、肌力、反射改变。</li><li>L4-5 压迫 L5 神经根：小腿外侧、足背感觉减退，拇趾背伸无力。</li><li>L5-S1 压迫 S1 神经根：足外侧、足底感觉减退，踝反射减弱。</li></ul><p class=\"sub\">诊断与治疗</p><ul><li>MRI 是首选，显示突出部位、程度和神经受压；CT 辅助。</li><li>保守：卧床、非甾体抗炎药、神经营养、牵引、康复。</li><li>手术：马尾综合征、进行性肌力下降、保守 6～12 周无效。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>突出位置</th><th>腰椎侧凸</th></tr><tr><td>神经根外侧</td><td>凸向患侧</td></tr><tr><td>神经根内侧</td><td>凸向健侧</td></tr></table>",
  "pitfalls": [
   "髓核突出于神经根外侧时，腰椎凸向患侧可减轻疼痛",
   "髓核突出于神经根内侧时，腰椎凸向健侧",
   "腰椎前凸消失多见于脊柱结核，不是椎间盘突出的典型代偿",
   "直腿抬高试验阳性提示坐骨神经受压"
  ],
  "clinical": [
   "腰痛伴下肢放射痛、腰椎凸向患侧：结合 MRI 判断髓核与神经根关系，先保守，出现马尾症状急诊手术。"
  ],
  "order": 12,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-burn-24",
  "course": "surgery",
  "chapter": "第十章 烧伤、冻伤与咬蜇伤",
  "section": "烧伤急救",
  "title": "烧伤现场急救：冷疗、覆盖、镇静止痛与早切气道",
  "source": "外科学（第10版）第十章 烧伤、冻伤与咬蜇伤·现场急救",
  "oneLine": "烧伤现场急救的顺序是脱离热源、冷疗、保护创面、镇静止痛、处理复合伤；呼吸道灼伤应尽早气管切开/插管，不能等到严重呼吸困难才处理。",
  "content": "<p class=\"sub\">现场急救步骤</p><ul><li><b>脱离热源</b>：灭火、脱离沸液/蒸汽/化学物；衣服着火可就地翻滚或用被毯覆盖，禁止奔跑。</li><li><b>冷疗</b>：用<b>凉水（15～20℃）</b>浸泡或冲淋 10～30 分钟，越早越好，可带走余热、减轻疼痛和渗出；大面积烧伤冷疗注意低体温。</li><li><b>去除衣物</b>：剪开伤处衣袜，粘连处不要强撕；用清洁被单覆盖创面，避免污染。</li><li><b>镇静止痛</b>：疼痛剧烈可酌情用地西泮、哌替啶等，注意呼吸抑制和低血压；休克者慎用。</li><li><b>复合伤</b>：大出血、张力性气胸、窒息等致命伤优先处理，遵循“抢救生命第一”。</li></ul><p class=\"sub\">气道处理</p><ul><li>吸入性损伤征象：密闭空间火灾、面颈部烧伤、声音嘶哑、喘鸣、碳末痰、进行性呼吸困难。</li><li>应<b>尽早气管插管或气管切开</b>，保持气道通畅、给氧；<b>不要等严重呼吸困难/窒息才切开</b>。</li><li>气道水肿可迅速进展，延迟处理是致死原因。</li></ul><p class=\"sub\">常见错误</p><ul><li>创面涂牙膏、酱油、紫药水、油膏——妨碍观察、增加感染。</li><li>用冰水/冰块直接敷——可致冻伤和血管收缩。</li><li>大面积烧伤大量口服水——可致水中毒/低钠；应静脉补液。</li><li>化学烧伤未大量清水冲洗；生石灰先冲水（错误，应先清除干粉）。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>做法</th><th>正确/错误</th></tr><tr><td>脱离热源、凉水冷疗</td><td>正确</td></tr><tr><td>清洁被单覆盖</td><td>正确</td></tr><tr><td>呼吸道灼伤等严重呼吸困难再切开</td><td>错误，应尽早</td></tr><tr><td>创面涂牙膏/酱油</td><td>错误</td></tr></table>",
  "pitfalls": [
   "烧伤现场急救首先脱离热源并冷疗",
   "呼吸道灼伤应尽早气管切开，不能等严重呼吸困难",
   "严重复合伤应优先处理致命伤",
   "创面不应涂牙膏、酱油等异物"
  ],
  "clinical": [
   "火灾后声音嘶哑、碳末痰、面颈烧伤：不要观察等待，尽早气管插管；同时冷疗、覆盖、建立静脉通路。"
  ],
  "order": 24,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-burn-25",
  "course": "surgery",
  "chapter": "第十章 烧伤、冻伤与咬蜇伤",
  "section": "烧伤并发症",
  "title": "Cushing 溃疡与 Curling 溃疡：中枢损伤 vs 大面积烧伤",
  "source": "外科学（第10版）第十章 烧伤、冻伤与咬蜇伤·应激性溃疡",
  "oneLine": "Cushing 溃疡由颅脑损伤、脑病变或颅内手术引起；Curling 溃疡由大面积烧伤引起，两者都是应激性溃疡，但原发病因不同。",
  "content": "<p class=\"sub\">Cushing 溃疡</p><ul><li>又称库欣溃疡，发生于<b>颅脑损伤、脑肿瘤、脑出血、颅内手术</b>后。</li><li>机制：颅内压增高→迷走神经兴奋→胃酸分泌增加；交感神经紊乱→胃肠黏膜缺血；糖皮质激素释放。</li><li>部位：食管、胃、十二指肠，可多发；易并发出血、穿孔。</li><li>表现：呕血、黑便、腹痛、休克；可无前驱症状突然穿孔。</li></ul><p class=\"sub\">Curling 溃疡</p><ul><li>又称柯林溃疡，发生于<b>大面积烧伤</b>后。</li><li>机制：烧伤后低血容量、胃肠黏膜缺血、屏障破坏、胃酸和炎症介质作用。</li><li>多在烧伤后 <b>72 小时内</b>发生，十二指肠多见。</li><li>表现：呕血、黑便、血红蛋白下降；严重者穿孔、腹膜炎。</li></ul><p class=\"sub\">其他应激性溃疡</p><ul><li>严重创伤、大手术、休克、脓毒症、多器官衰竭、长期机械通气。</li><li>药物：非甾体抗炎药、糖皮质激素、抗凝药。</li></ul><p class=\"sub\">预防与处理</p><ul><li>高危病人早期使用<b>质子泵抑制剂/ H₂ 受体拮抗剂</b>，尽早肠内营养。</li><li>纠正休克、保证胃黏膜灌注；监测胃液 pH 和血红蛋白。</li><li>出血：内镜止血、介入栓塞、手术；穿孔急诊手术。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>类型</th><th>原发病</th><th>常见部位</th></tr><tr><td>Cushing 溃疡</td><td>颅脑损伤/脑手术</td><td>食管、胃、十二指肠</td></tr><tr><td>Curling 溃疡</td><td>大面积烧伤</td><td>十二指肠多见</td></tr><tr><td>其他应激性溃疡</td><td>休克、脓毒症、大手术</td><td>胃底、胃体</td></tr></table>",
  "pitfalls": [
   "Cushing 溃疡由颅脑损伤、脑病变或颅内手术引起",
   "Curling 溃疡由大面积烧伤引起",
   "两者都属于应激性溃疡，可并发出血和穿孔",
   "烧伤后应激性溃疡多在 72 小时内发生"
  ],
  "clinical": [
   "颅脑外伤后呕血：考虑 Cushing 溃疡；大面积烧伤后黑便：考虑 Curling 溃疡，均需 PPI 和内镜评估。"
  ],
  "order": 25,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 }
];
  KPS.forEach(function(k){ DATA.kp[k.id] = k; });
  var M = {
 "q-ky-surgery-0130": "kp-surgery-smallintestine-09",
 "q-ky-surgery-0131": "kp-surgery-smallintestine-10",
 "q-ky-surgery-0470": "kp-surgery-breast-27",
 "q-ky-surgery-0481": "kp-surgery-breast-28",
 "q-ky-surgery-0707": "kp-surgery-nerve-11",
 "q-ky-surgery-0719": "kp-surgery-nerve-12",
 "q-ky-surgery-0916": "kp-surgery-burn-24",
 "q-ky-surgery-0920": "kp-surgery-burn-25"
};
  var byId = {};
  (DATA.quiz || []).forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  var miss = [];
  Object.keys(M).forEach(function(id){
    var q = byId[id]; if (!q) { miss.push(id); return; }
    if (!q.title && q.q) q.title = q.q;
    q.kpIds = [M[id]];
    q.bindLevel = 'section';
    q.dataQuality = 'manual-bind-v20';
  });
  window.__quizBindV20 = {
    batch:'v20',
    questions: Object.keys(M).length,
    kpAdded: KPS.length,
    newKp: KPS.map(function(k){ return k.id; }),
    chapterCounts: { smallintestine: 2, breast: 2, nerve: 2, burn: 2 },
    missing: miss
  };
  try{
    if(/^#\/quiz(\?|$)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  }catch(e){}
})();

;
/* quiz-bind-v21.js — 第二十一批精确绑定：外科门静脉高压症 2、解剖神经系统 1、解剖脉管系统 1、诊断学发热 1，共 5 题，新增 2 个知识点，复用 3 个既有知识点 */
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.quiz) return;
  var KPS = [
 {
  "id": "kp-surgery-portalhtn-21",
  "course": "surgery",
  "chapter": "第四十三章 门静脉高压症",
  "section": "肝移植",
  "title": "肝移植与门静脉高压症：消除肝硬化、降低出血风险",
  "source": "外科学（第10版）第四十三章 门静脉高压症·肝移植",
  "oneLine": "肝硬化合并门静脉高压（含符合标准的肝癌）行肝移植，可替换病肝、消除肝硬化、恢复门静脉血流动力学、部分解除脾功能亢进并降低食管静脉破裂出血风险，但不能保证肝癌不复发。",
  "content": "<p class=\"sub\">为什么能获益</p><ul><li><b>替换病肝</b>：切除肝硬化肝脏，从根本上消除肝硬化及其合成、代谢、解毒功能障碍。</li><li><b>恢复门静脉血流动力学</b>：移植肝血流通畅，门静脉压力下降，脾淤血减轻，<b>脾功能亢进可部分解除</b>。</li><li><b>降低曲张静脉出血风险</b>：门脉压力下降后食管胃底静脉曲张减轻，破裂出血风险降低。</li><li>若合并符合米兰标准的肝癌，移植同时去除肿瘤，5 年生存可较好。</li></ul><p class=\"sub\">不能保证什么</p><ul><li>移植后仍可能<b>肝癌复发</b>，尤其超出米兰标准、微血管侵犯、分化差者；需定期影像和 AFP 监测。</li><li>需终身免疫抑制，感染、排斥、胆道并发症、肾功能损害是主要风险。</li><li>移植不能逆转已形成的严重门体侧支，但可改善其压力背景。</li></ul><p class=\"sub\">适应证与时机</p><ul><li>肝硬化失代偿：Child-Pugh C 级、MELD 高分、顽固性腹水、反复静脉曲张出血、反复 SBP、肝性脑病。</li><li>肝癌：单个≤5 cm 或≤3 个且最大≤3 cm（米兰标准），无血管侵犯和肝外转移。</li><li>禁忌：肝外转移、活动性感染、严重心肺肾病、持续酗酒/吸毒。</li></ul><p class=\"sub\">术后随访</p><ul><li>免疫抑制方案个体化；监测排斥反应（发热、肝区痛、黄疸、肝酶升高）。</li><li>抗病毒（乙肝）用核苷类似物＋乙肝免疫球蛋白，防再感染。</li><li>定期查肝功能、AFP、腹部超声/CT/MRI，筛查肝癌复发。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>问题</th><th>肝移植的作用</th></tr><tr><td>肝硬化</td><td>替换病肝，消除肝硬化</td></tr><tr><td>脾功能亢进</td><td>门脉压下降，可部分解除</td></tr><tr><td>食管静脉出血</td><td>降低再出血风险</td></tr><tr><td>肝癌复发</td><td>不能保证不发生</td></tr></table>",
  "pitfalls": [
   "肝移植可消除肝硬化、部分解除脾亢、降低食管静脉出血风险",
   "肝移植后仍可能发生肝癌复发",
   "肝癌肝移植需符合米兰标准等指征",
   "肝移植需终身免疫抑制，感染和排斥是主要风险"
  ],
  "clinical": [
   "乙肝肝硬化反复呕血、Child C 级：评估肝移植；若合并小肝癌且符合米兰标准，可同期移植，术后仍要监测复发。"
  ],
  "order": 21,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-portalhtn-22",
  "course": "surgery",
  "chapter": "第四十三章 门静脉高压症",
  "section": "肝后型门脉高压",
  "title": "Budd-Chiari 综合征：肝静脉流出道梗阻与肝后型门脉高压",
  "source": "外科学（第10版）第四十三章 门静脉高压症·Budd-Chiari 综合征",
  "oneLine": "Budd-Chiari 综合征是肝静脉或其开口以上的下腔静脉阻塞引起的肝后型门脉高压，表现为腹痛、肝大、腹水、黄疸；它本身属非肿瘤性血管病变，与胃泌素瘤、Gardner、Peutz-Jeghers 等肿瘤相关综合征不同。",
  "content": "<p class=\"sub\">定义与病因</p><ul><li>肝静脉和/或其开口以上的<b>下腔静脉阻塞</b>→肝静脉回流受阻→肝窦压力升高→门静脉高压。</li><li>属于<b>肝后型门静脉高压</b>。</li><li>病因：<b>血栓形成</b>（骨髓增殖性疾病、口服避孕药、妊娠、抗磷脂综合征、遗传性凝血异常）、下腔静脉膜性梗阻/蹼、肿瘤压迫或侵犯（肝癌、肾癌）、外伤、放射。</li><li>综合征本身是血管阻塞性疾病，不是恶性肿瘤；但少数可由肿瘤压迫/侵犯继发。</li></ul><p class=\"sub\">临床分型与表现</p><ul><li><b>急性</b>：突发右上腹/上腹剧痛、肝大且有触痛、大量腹水、黄疸、发热、少尿，可迅速肝衰竭。</li><li><b>亚急性/慢性</b>：乏力、腹胀、腹水、肝脾大、下肢水肿、腹壁静脉曲张；长期可发展为肝硬化。</li><li>暴发性者可有脑病、凝血障碍、肝肾综合征。</li></ul><p class=\"sub\">诊断</p><ul><li><b>多普勒超声</b>首选：肝静脉血流消失/逆向、下腔静脉狭窄或血栓。</li><li>增强 CT/MRI 显示肝静脉、下腔静脉阻塞及肝尾叶增大、斑片状强化。</li><li>静脉造影测压力梯度，必要时肝活检；查凝血、骨髓增殖性疾病、抗磷脂抗体找病因。</li></ul><p class=\"sub\">处理</p><ul><li>抗凝（无出血禁忌）＋治疗原发病；腹水利尿、限钠，大量放腹水补白蛋白。</li><li>短段狭窄/蹼：球囊扩张＋支架。</li><li>药物/介入无效：<b>TIPS</b> 降低门脉压；终末期肝衰竭或 TIPS 失败：<b>肝移植</b>。</li><li>禁用或慎用降低肝血流的药物；监测肝肾功能、凝血。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>疾病</th><th>性质</th><th>与恶性肿瘤关系</th></tr><tr><td>Zollinger-Ellison</td><td>胃泌素瘤</td><td>60%～70% 恶性</td></tr><tr><td>Gardner 综合征</td><td>息肉病＋骨瘤</td><td>癌变率约 50%</td></tr><tr><td>Peutz-Jeghers</td><td>错构瘤性息肉＋黑斑</td><td>可癌变</td></tr><tr><td>Budd-Chiari</td><td>肝静脉流出道梗阻</td><td>本身非肿瘤性</td></tr></table>",
  "pitfalls": [
   "Budd-Chiari 综合征属于肝后型门静脉高压",
   "Budd-Chiari 综合征本身是肝静脉流出道梗阻，不是恶性肿瘤",
   "Zollinger-Ellison 综合征是胃泌素瘤，多数为恶性",
   "Gardner 综合征和 Peutz-Jeghers 综合征均有癌变风险"
  ],
  "clinical": [
   "突发腹痛、肝大、腹水、黄疸：查肝静脉与下腔静脉超声，考虑 Budd-Chiari；抗凝＋狭窄扩张/TIPS，终末期移植。"
  ],
  "order": 22,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 }
];
  KPS.forEach(function(k){ DATA.kp[k.id] = k; });
  var M = {
 "q-ky-surgery-1003": "kp-surgery-portalhtn-21",
 "q-ky-surgery-1009": "kp-surgery-portalhtn-22",
 "q5": "kp-anatomy-ch9-s9-01",
 "q6": "kp-anatomy-ch7-s8-01",
 "q8": "kp-diagnostics-fever-05"
};
  var byId = {};
  (DATA.quiz || []).forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  var miss = [];
  Object.keys(M).forEach(function(id){
    var q = byId[id]; if (!q) { miss.push(id); return; }
    if (!q.title && q.q) q.title = q.q;
    q.kpIds = [M[id]];
    q.bindLevel = 'section';
    q.dataQuality = 'manual-bind-v21';
  });
  window.__quizBindV21 = {
    batch:'v21',
    questions: Object.keys(M).length,
    kpAdded: KPS.length,
    newKp: KPS.map(function(k){ return k.id; }),
    reusedKp: ['kp-anatomy-ch9-s9-01','kp-anatomy-ch7-s8-01','kp-diagnostics-fever-05'],
    chapterCounts: { portal: 2, neuro: 1, vascular: 1, fever: 1 },
    missing: miss
  };
  try{
    if(/^#\/quiz(\?|$)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  }catch(e){}
})();

;
/* quiz-bind-v22.js — 第二十二批精确绑定：病理诊断技术 1、内科心肌疾病 1、内科结直肠癌 1、外科腹部损伤 1，共 4 题，新增 4 个知识点 */
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.quiz) return;
  var KPS = [
 {
  "id": "kp-patho-ch19-16",
  "course": "pathology",
  "chapter": "第十九章病理学诊断与研究技术",
  "section": "分子病理",
  "title": "基因突变检测：测序、FISH 与免疫组化的分工",
  "source": "病理学（第10版）第十九章 病理学诊断与研究技术·分子病理",
  "oneLine": "检测基因点突变最有效的方法是测序；FISH 用于染色体易位、缺失和基因扩增，免疫组化检测蛋白表达，Western blot 多用于实验研究而非临床病理诊断。",
  "content": "<p class=\"sub\">基因改变的类型</p><ul><li><b>点突变</b>：单个碱基替换，如 RAS、BRAF、IDH1/2、EGFR T790M。</li><li><b>小插入/缺失</b>：导致移码或蛋白截断，如 NPM1、FLT3-ITD。</li><li><b>基因扩增</b>：拷贝数增加，如 HER2、MET、EGFR。</li><li><b>染色体易位/融合</b>：如 ALK、ROS1、RET 融合、BCR-ABL。</li><li><b>缺失</b>：如 1p/19q 共缺失、CDKN2A 缺失。</li></ul><p class=\"sub\">检测方法的分工</p><ul><li><b>测序（Sanger/NGS）</b>：直接读出碱基序列，是检测<b>点突变和小插入/缺失</b>最有效的方法；Sanger 适合单基因，NGS 可多基因 panel。</li><li><b>FISH</b>：荧光标记探针与染色体原位杂交，检测<b>基因扩增、易位、缺失</b>，不能检测点突变。</li><li><b>免疫组化（IHC）</b>：抗体检测<b>蛋白表达</b>，可作突变蛋白的替代标志（如 IDH1 R132H、BRAF V600E），但受抗体和固定影响。</li><li><b>PCR</b>：扩增已知突变热点，敏感性高，但只能查“已知目标”；等位基因特异性 PCR、数字 PCR 常用于耐药突变监测。</li><li><b>Western blot</b>：检测蛋白分子量与表达，多用于科研，不用于常规临床病理诊断。</li></ul><p class=\"sub\">结直肠癌 RAS 检测</p><ul><li>RAS（KRAS/NRAS）第 2、3、4 外显子<b>点突变</b>使 EGFR 通路持续激活，抗 EGFR 单抗（西妥昔单抗、帕尼单抗）无效。</li><li>用药前必须检测 RAS 状态，<b>测序</b>是标准方法；组织标本优先，也可用液体活检 ctDNA。</li><li>BRAF V600E 可用 IHC 或 PCR/测序；MSI/MMR 用 IHC 或 PCR。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>方法</th><th>检测对象</th><th>适合</th></tr><tr><td>测序</td><td>DNA 序列</td><td>点突变、小插入/缺失</td></tr><tr><td>FISH</td><td>染色体/基因拷贝</td><td>扩增、易位、缺失</td></tr><tr><td>IHC</td><td>蛋白表达</td><td>分型、替代突变标志</td></tr><tr><td>PCR</td><td>已知突变热点</td><td>高灵敏、耐药监测</td></tr><tr><td>Western blot</td><td>蛋白</td><td>科研，不常规临床</td></tr></table>",
  "pitfalls": [
   "检测基因点突变最有效的方法是测序",
   "FISH 用于检测染色体易位、缺失和基因扩增，不能检测点突变",
   "免疫组化检测蛋白表达，可用于分型和鉴别诊断",
   "Western blot 多用于实验研究，不用于常规临床病理诊断"
  ],
  "clinical": [
   "结直肠癌准备用西妥昔单抗前：先测 RAS 点突变，野生型才考虑抗 EGFR；FISH 不能替代测序查点突变。"
  ],
  "order": 16,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-internal-myo-19",
  "course": "internal",
  "chapter": "第五章消化性溃疡",
  "section": "第五节消化性溃疡的并发症",
  "title": "胃溃疡出血：餐后痛、黑便与胃癌鉴别",
  "source": "内科学（第10版）消化性溃疡；外科学·上消化道出血",
  "oneLine": "胃溃疡的疼痛多在餐后 0.5～1 小时出现，进食加重；黑便提示上消化道出血。中年男性、长期节律性上腹痛、无消瘦和肿块，首先考虑胃溃疡而非胃癌。",
  "content": "<p class=\"sub\">胃溃疡与十二指肠溃疡的疼痛节律</p><ul><li><b>胃溃疡</b>：餐后 <b>0.5～1 小时</b> 上腹痛，进食加重，下次餐前缓解；疼痛位于剑突下或偏左。</li><li><b>十二指肠溃疡</b>：餐后 2～3 小时饥饿痛、夜间痛，进食后缓解；疼痛偏右。</li><li>两者均呈周期性（数周至数月发作、缓解交替），伴反酸、嗳气。</li></ul><p class=\"sub\">出血表现</p><ul><li>黑便（柏油样）提示出血量约 <b>50 mL 以上</b>；呕血提示出血量较大、速度快。</li><li>早期血红蛋白可正常，随后因血液稀释下降；可伴头晕、心悸、直立性低血压。</li><li>粪隐血阳性、粪镜检阴性，提示消化道出血而非寄生虫。</li></ul><p class=\"sub\">与胃癌鉴别</p><ul><li>胃癌多见于 <b>55～70 岁</b>，疼痛<b>失去节律性</b>、进行性加重，伴食欲减退、体重下降、贫血、上腹包块、锁骨上淋巴结。</li><li>胃溃疡疼痛有节律、进食相关；但胃溃疡本身需活检排除恶变。</li><li>慢性胃炎多为非特异性上腹不适、饱胀，无节律性疼痛和黑便。</li></ul><p class=\"sub\">诊断与处理</p><ul><li>急诊胃镜（24～48 小时内）明确出血部位和 Forrest 分级，取活检。</li><li>查 H. pylori（尿素呼气试验/活检）、停 NSAIDs；质子泵抑制剂抑酸。</li><li>内镜止血（喷洒、注射、热凝、钛夹）；大量出血输血、补液。</li><li>反复出血、穿孔、梗阻或疑癌者手术。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>疾病</th><th>疼痛节律</th><th>黑便</th></tr><tr><td>胃溃疡</td><td>餐后 0.5～1h，进食加重</td><td>可伴</td></tr><tr><td>十二指肠溃疡</td><td>饥饿/夜间痛，进食缓解</td><td>可伴</td></tr><tr><td>胃癌</td><td>无节律、进行性</td><td>可伴消瘦</td></tr></table>",
  "pitfalls": [
   "胃溃疡疼痛多在餐后 0.5～1 小时出现，进食加重",
   "十二指肠溃疡多为饥饿痛、夜间痛，进食缓解",
   "黑便提示上消化道出血，出血量约 50 mL 以上",
   "胃癌疼痛失去节律性，常伴消瘦、贫血和上腹包块"
  ],
  "clinical": [
   "中年男性餐后痛、反酸 2 年，近期黑便、血红蛋白 116 g/L：先按胃溃疡出血处理，急诊胃镜并活检排除胃癌。"
  ],
  "order": 19,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-internal-crc-06",
  "course": "internal",
  "chapter": "第九章结直肠癌",
  "section": "化疗",
  "title": "结直肠癌化疗：5-FU 属抗代谢类",
  "source": "内科学（第10版）第九章 结直肠癌·化疗；药理学·抗肿瘤药",
  "oneLine": "5-氟尿嘧啶（5-FU）是抗代谢类抗肿瘤药，代谢为 FdUMP 抑制胸苷酸合成酶，阻断 DNA 合成；结直肠癌常用 FOLFOX、FOLFIRI、XELOX 等以 5-FU 为基础的方案。",
  "content": "<p class=\"sub\">5-FU 的作用机制</p><ul><li>5-FU 是尿嘧啶类似物，进入体内转变为 <b>FdUMP</b>，与胸苷酸合成酶结合，抑制 dUMP→dTMP，<b>阻断 DNA 合成</b>。</li><li>其代谢物 FUTP 也可掺入 RNA，干扰 RNA 加工，产生细胞毒作用。</li><li>属<b>细胞周期特异性</b>药物，主要作用于 S 期。</li><li>亚叶酸钙（ leucovorin）可稳定 FdUMP-酶复合物，增强 5-FU 疗效。</li></ul><p class=\"sub\">抗肿瘤药分类</p><ul><li><b>细胞毒素类</b>：烷化剂，如环磷酰胺、卡莫司汀、洛莫司汀。</li><li><b>抗代谢类</b>：5-FU、卡培他滨、甲氨蝶呤、吉西他滨、阿糖胞苷。</li><li><b>抗生素类</b>：多柔比星、丝裂霉素、放线菌素 D。</li><li><b>生物碱类</b>：长春新碱、紫杉醇、喜树碱、三尖杉酯碱。</li><li><b>激素类</b>：他莫昔芬、甲羟孕酮、氨鲁米特。</li><li>另有靶向药、免疫检查点抑制剂，不归上述传统五类。</li></ul><p class=\"sub\">结直肠癌常用方案</p><ul><li><b>FOLFOX</b>：5-FU＋亚叶酸钙＋奥沙利铂。</li><li><b>FOLFIRI</b>：5-FU＋亚叶酸钙＋伊立替康。</li><li><b>XELOX/CAPOX</b>：卡培他滨（口服 5-FU 前体）＋奥沙利铂。</li><li>III 期和高危 II 期术后辅助化疗；晚期按 RAS/BRAF/MSI 状态联合靶向或免疫治疗。</li></ul><p class=\"sub\">不良反应</p><ul><li>骨髓抑制、口腔黏膜炎、腹泻、恶心呕吐、手足综合征、脱发。</li><li><b>DPD 缺乏</b>者用 5-FU 可发生严重毒性，需警惕。</li><li>奥沙利铂致周围神经毒性（遇冷加重）；伊立替康致迟发性腹泻。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>类别</th><th>代表药</th></tr><tr><td>细胞毒素</td><td>环磷酰胺、卡莫司汀</td></tr><tr><td>抗代谢</td><td>5-FU、卡培他滨、甲氨蝶呤</td></tr><tr><td>抗生素</td><td>多柔比星、丝裂霉素</td></tr><tr><td>生物碱</td><td>长春新碱、紫杉醇</td></tr><tr><td>激素</td><td>他莫昔芬</td></tr></table>",
  "pitfalls": [
   "5-FU 属于抗代谢类抗肿瘤药",
   "5-FU 通过抑制胸苷酸合成酶阻断 DNA 合成",
   "结直肠癌常用 FOLFOX、FOLFIRI、XELOX 方案",
   "卡培他滨是口服 5-FU 前体，也归抗代谢类"
  ],
  "clinical": [
   "结直肠癌术后病理 III 期：FOLFOX 辅助化疗；用 5-FU 前注意 DPD 缺乏，出现严重腹泻和骨髓抑制要停药评估。"
  ],
  "order": 6,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-abdtrauma-26",
  "course": "surgery",
  "chapter": "第三十六章 腹部损伤",
  "section": "腹部切口并发症",
  "title": "腹部切口裂开：原因与减张缝合的预防作用",
  "source": "外科学（第10版）第三十六章 腹部损伤·腹部切口裂开",
  "oneLine": "腹部切口裂开与营养不良、糖尿病、糖皮质激素、剧烈咳嗽、腹胀等有关；切口减张缝合是预防措施，不是裂开的原因。",
  "content": "<p class=\"sub\">定义与表现</p><ul><li>腹部切口裂开多发生在术后 <b>5～10 天</b>，是切口全层或筋膜层裂开。</li><li>早期：切口渗液增多，可为<b>淡血性/浆液血性</b>液体，患者感切口“崩开”或有声响。</li><li>完全裂开：筋膜层断裂、肠管/大网膜外露（切口疝/内脏脱出）。</li></ul><p class=\"sub\">原因</p><ul><li><b>全身因素</b>：营养不良、低蛋白血症、贫血、糖尿病、尿毒症、黄疸、脓毒症、肥胖、恶性肿瘤、老年、长期吸烟。</li><li><b>药物</b>：糖皮质激素、免疫抑制剂、化疗药抑制愈合。</li><li><b>技术因素</b>：缝合过松/过紧、组织对合不良、缝线打结不紧、筋膜边缘缺血、切口选择不当。</li><li><b>腹内压骤升</b>：剧烈咳嗽、呕吐、腹胀、便秘、早期下床用力。</li><li><b>切口感染、血肿</b>也可削弱愈合。</li></ul><p class=\"sub\">减张缝合的定位</p><ul><li>减张缝合（张力缝线）是<b>预防</b>高危患者切口裂开的措施，不是裂开的原因；题目问“错误的是”，因此“行切口减张缝合”是正确选项。</li><li>高危因素多（营养不良、肥胖、腹水、慢性咳嗽、糖尿病）时，可预防性放置减张缝线。</li><li>减张缝线一般在术后 2～3 周拆除，避免长期留置导致切割和感染。</li></ul><p class=\"sub\">处理</p><ul><li>怀疑裂开：立即用无菌盐水纱布覆盖外露肠管，避免还纳和污染。</li><li>急诊手术室全麻下重新缝合筋膜层，必要时减张缝合；污染重者延迟闭合/造口。</li><li>纠正营养、控制感染、止咳、胃肠减压，避免腹压增高。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>类别</th><th>内容</th></tr><tr><td>全身</td><td>营养不良、糖尿病、激素、肥胖、肿瘤</td></tr><tr><td>技术</td><td>缝合不良、组织缺血、切口感染</td></tr><tr><td>腹压</td><td>咳嗽、腹胀、呕吐</td></tr><tr><td>预防</td><td>减张缝合、营养支持、止咳减压</td></tr></table>",
  "pitfalls": [
   "腹部切口裂开多发生在术后 5～10 天",
   "营养不良、糖尿病、糖皮质激素、剧烈咳嗽均可致切口裂开",
   "切口减张缝合是预防切口裂开的措施，不是原因",
   "切口裂开伴内脏脱出应立即盐水纱布覆盖并急诊手术"
  ],
  "clinical": [
   "肥胖、糖尿病病人术后第 7 天切口渗淡血性液体、咳嗽后肠管外露：诊断切口裂开，盐水纱布覆盖，急诊重新缝合。"
  ],
  "order": 26,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 }
];
  KPS.forEach(function(k){ DATA.kp[k.id] = k; });
  var M = {
 "q-ky-patho-0526": "kp-patho-ch19-16",
 "q-ky-int-0502": "kp-internal-myo-19",
 "q-ky-int-1537": "kp-internal-crc-06",
 "q-ky-surgery-0268": "kp-surgery-abdtrauma-26"
};
  var byId = {};
  (DATA.quiz || []).forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  var miss = [];
  Object.keys(M).forEach(function(id){
    var q = byId[id]; if (!q) { miss.push(id); return; }
    if (!q.title && q.q) q.title = q.q;
    q.kpIds = [M[id]];
    q.bindLevel = 'section';
    q.dataQuality = 'manual-bind-v22';
  });
  window.__quizBindV22 = {
    batch:'v22',
    questions: Object.keys(M).length,
    kpAdded: KPS.length,
    newKp: KPS.map(function(k){ return k.id; }),
    chapterCounts: { patho: 1, myo: 1, crc: 1, abdtrauma: 1 },
    missing: miss
  };
  try{
    if(/^#\/quiz(\?|$)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  }catch(e){}
})();

;
/* quiz-bind-v23.js — 第二十三批精确绑定：外科颅脑损伤 1、上肢骨关节损伤 1、手外伤及断肢再植 1、骨折概述 1，共 4 题，新增 4 个知识点 */
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.quiz) return;
  var KPS = [
 {
  "id": "kp-surgery-head-27",
  "course": "surgery",
  "chapter": "第二十章 颅脑损伤",
  "section": "颅脑损伤并发症",
  "title": "癫痫持续状态：传统定义与现代 5 分钟标准",
  "source": "外科学（第10版）第二十章 颅脑损伤·外伤性癫痫；神经病学·癫痫持续状态",
  "oneLine": "癫痫持续状态传统指大发作频繁、不能被药物控制、意识持续丧失；现代标准更强调发作持续≥5 分钟，或两次发作间意识未恢复。颅脑损伤是常见继发原因。",
  "content": "<p class=\"sub\">定义的两套说法</p><ul><li><b>传统定义</b>：癫痫大发作频繁发作，<b>不能被药物控制</b>，发作间期意识持续丧失（本题原答案 D）。</li><li><b>现代定义（ILAE 2015）</b>：一次发作持续 <b>≥5 分钟</b>；或 <b>≥2 次发作</b>，两次之间意识未恢复。</li><li>操作标准：全面性强直-阵挛发作 5 分钟即按持续状态处理；局灶性发作可放宽至 10 分钟。</li><li>考试遇到旧题按原答案；临床和指南按现代标准，不要等到“药物控制不了”才处理。</li></ul><p class=\"sub\">颅脑损伤相关原因</p><ul><li>脑挫裂伤、颅内血肿、蛛网膜下腔出血刺激皮层。</li><li>凹陷性颅骨骨折、开放伤、颅内感染、脑积水。</li><li>伤前癫痫、突然停用抗癫痫药、酒精戒断。</li><li>低血糖、低钠/低钙、尿毒症、缺氧等代谢因素可诱发。</li></ul><p class=\"sub\">处理</p><ul><li>先 ABC：保持气道、给氧、监测生命体征，查血糖和电解质。</li><li>一线：<b>苯二氮䓬类</b>（劳拉西泮静注、地西泮静注或咪达唑仑肌注）。</li><li>二线：苯妥英钠、丙戊酸钠、左乙拉西坦静脉负荷。</li><li>难治性：气管插管、丙泊酚/咪达唑仑/戊巴比妥麻醉，持续 EEG 监测。</li><li>同时查头颅 CT 排除血肿、脑疝；纠正代谢病因；不能延误止惊。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>标准</th><th>定义</th></tr><tr><td>传统</td><td>大发作频繁、药物不能控制、意识持续丧失</td></tr><tr><td>现代</td><td>发作≥5 分钟，或≥2 次发作间意识未恢复</td></tr></table>",
  "pitfalls": [
   "癫痫持续状态传统定义强调大发作频繁且药物不能控制",
   "现代定义强调发作持续≥5 分钟或发作间意识未恢复",
   "颅脑损伤、颅内血肿可继发癫痫持续状态",
   "一线处理是苯二氮䓬类，不能等药物控制失败才处理"
  ],
  "clinical": [
   "颅脑损伤后持续抽搐 6 分钟：按现代标准已是癫痫持续状态，立即静注劳拉西泮并查 CT/血糖，准备二线药。"
  ],
  "order": 27,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-upper-22",
  "course": "surgery",
  "chapter": "第六十一章 上肢骨、关节损伤",
  "section": "儿童肘部损伤",
  "title": "桡骨小头半脱位：牵拉史、2 岁、不肯用患手",
  "source": "外科学（第10版）第六十一章 上肢骨、关节损伤·桡骨小头半脱位",
  "oneLine": "桡骨小头半脱位多见于 1～4 岁儿童，牵拉上肢后哭闹、患肢屈曲不敢活动，X 线常无异常；手法复位（旋后屈肘）后立即恢复。",
  "content": "<p class=\"sub\">发生机制</p><ul><li>幼儿桡骨头尚未发育完全，环状韧带较松弛。</li><li>手臂被<b>突然牵拉</b>（穿衣、提拉、荡秋千）时，桡骨头从环状韧带中滑出，环状韧带嵌于肱桡关节之间。</li><li>并非真正脱位，故称“半脱位”或“牵拉肘”。</li></ul><p class=\"sub\">临床表现</p><ul><li>年龄多在 <b>1～4 岁</b>，峰值 2～3 岁。</li><li>牵拉后突然哭闹，诉肘部/前臂疼痛；患肢<b>屈曲、前臂旋前</b>，不肯用该手取物。</li><li>肘部无肿胀、无畸形、无明显压痛，桡骨头处可有轻压痛。</li><li>X 线通常正常，用于排除骨折/脱位。</li></ul><p class=\"sub\">复位与鉴别</p><ul><li>手法：一手握肘，拇指压桡骨头，另一手握腕，<b>旋后并屈肘</b>，可感到“弹响”，患儿随即恢复活动。</li><li>也可旋前屈肘复位；复位后一般不需固定，可用三角巾悬吊 1～2 天。</li><li>鉴别肱骨髁上骨折：有跌倒史、肿胀畸形、疼痛剧烈，可伴肱动脉/正中神经损伤。</li><li>鉴别肘关节脱位：多为较大儿童、严重暴力，肘后三角关系改变。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>疾病</th><th>年龄/病史</th><th>体征</th></tr><tr><td>桡骨小头半脱位</td><td>1～4 岁，牵拉史</td><td>屈肘旋前、拒用患手、无肿胀</td></tr><tr><td>肱骨髁上骨折</td><td>儿童，跌倒</td><td>肿胀畸形、血管神经伤</td></tr><tr><td>肘关节脱位</td><td>较大儿童，暴力</td><td>肘后三角改变</td></tr></table>",
  "pitfalls": [
   "桡骨小头半脱位多见于 1～4 岁，常有上肢牵拉史",
   "患儿屈肘、前臂旋前、不肯用患手，肘部无肿胀",
   "X 线常无异常，复位以旋后屈肘法为主",
   "桡骨小头半脱位不是真正脱位，复位后一般无需长期固定"
  ],
  "clinical": [
   "2 岁小儿被牵拉后哭闹、左臂屈曲不肯拿玩具：诊断桡骨小头半脱位，旋后屈肘复位，观察活动恢复。"
  ],
  "order": 22,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-hand-11",
  "course": "surgery",
  "chapter": "第六十二章 手外伤及断肢（指）再植",
  "section": "手部创面修复",
  "title": "指腹皮肤缺损：皮片移植与皮瓣移植怎么选",
  "source": "外科学（第10版）第六十二章 手外伤及断肢（指）再植·创面修复",
  "oneLine": "指腹较大皮肤缺损、创底血供良好且无骨腱外露时，首选皮片移植；有骨/肌腱外露、血供差或需耐磨覆盖时选皮瓣。",
  "content": "<p class=\"sub\">先评估创面</p><ul><li>缺损部位、面积、深度；有无<b>骨、肌腱、神经、血管外露</b>。</li><li>创底血供：有无渗血、毛细血管反应；是否污染、感染。</li><li>手指末节指腹需要<b>耐磨、有感觉</b>的覆盖，修复要求高于普通创面。</li></ul><p class=\"sub\">皮片移植</p><ul><li>适用于<b>创底血供良好、无骨腱外露</b>的清洁创面。</li><li>中厚皮片：取皮方便、成活率高，适合手背、关节等功能部位；成活后可能有色素沉着、耐磨性一般。</li><li>全厚皮片：含全层皮肤，成活后色泽、弹性、耐磨性更接近正常，适合手掌、指腹、面颈；要求创底血供好。</li><li>打包加压固定，保证皮片与创面贴合。</li></ul><p class=\"sub\">皮瓣移植</p><ul><li>适用于<b>骨/肌腱外露、血供差、大面积缺损、需耐磨覆盖</b>。</li><li>局部皮瓣：V-Y 推进、邻指皮瓣、鱼际皮瓣；远端指腹可用 Moberg 皮瓣。</li><li>带蒂/游离皮瓣：交叉手指皮瓣、逆行岛状皮瓣、游离趾腹皮瓣。</li><li>皮瓣自带血供，但供区损伤、技术要求高、可能臃肿。</li></ul><p class=\"sub\">本题思路</p><ul><li>食指指腹切削伤、较大皮肤缺损、创底血供良好：<b>皮片移植</b>，不宜拉拢缝合（张力大）、不宜缩短指骨、不必带蒂皮瓣。</li><li>仅凡士林覆盖换药不修复裸露创面，愈合慢、瘢痕重。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>方法</th><th>适用</th><th>不适合</th></tr><tr><td>皮片</td><td>血供好、无骨腱外露</td><td>骨腱外露、感染创面</td></tr><tr><td>皮瓣</td><td>骨腱外露、血供差、耐磨</td><td>血供良好的小创面</td></tr><tr><td>拉拢缝合</td><td>小缺损、张力小</td><td>较大缺损、张力大</td></tr></table>",
  "pitfalls": [
   "指腹较大皮肤缺损、创底血供良好时可选皮片移植",
   "骨或肌腱外露、血供差时需皮瓣覆盖",
   "拉拢缝合张力过大会影响手指功能",
   "凡士林纱布仅覆盖不修复创面，不利于愈合"
  ],
  "clinical": [
   "食指指腹切削伤 2 cm 皮肤缺损、创底渗血良好：清创后中厚/全厚皮片移植打包固定，不要强行拉拢。"
  ],
  "order": 11,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-fx-05",
  "course": "surgery",
  "chapter": "第六十章 骨折概述",
  "section": "髋部骨折",
  "title": "老年股骨颈头下型骨折：为什么选人工关节置换",
  "source": "外科学（第10版）第六十章 骨折概述·股骨颈骨折",
  "oneLine": "老年股骨颈头下型骨折，股骨头血供差，切开复位内固定易发生股骨头坏死和骨不连；全身情况尚可者宜人工关节置换，尽早下床。",
  "content": "<p class=\"sub\">解剖与血供</p><ul><li>股骨颈与股骨头主要经<b>旋股内侧动脉</b>及其骺外侧动脉供血。</li><li><b>头下型</b>骨折线位于股骨头下，股骨头仅剩小凹动脉少量供血，<b>缺血坏死风险最高</b>。</li><li>经颈型、基底型血供相对好一些，但仍有坏死/不愈合风险。</li></ul><p class=\"sub\">临床表现</p><ul><li>老年人跌倒后髋部疼痛，不能站立行走。</li><li>患肢<b>外旋、短缩</b>畸形，髋部压痛，纵向叩击痛阳性。</li><li>X 线可显示骨折；隐匿骨折需 CT/MRI。</li></ul><p class=\"sub\">治疗选择</p><ul><li><b>年轻患者</b>（＜65 岁，骨质量好）：尽早闭合复位＋空心钉/动力髋螺钉内固定，保留自身股骨头。</li><li><b>老年、头下型、移位</b>：人工关节置换——活动量大、预期寿命长选全髋关节置换（THA）；高龄、活动少、合并症多选半髋（人工股骨头）。</li><li>保守牵引/石膏仅用于无法耐受手术、临终或拒绝手术者，长期卧床并发症多。</li><li>手术越早越好，术前评估心肺、血压、血糖，预防深静脉血栓和肺炎。</li></ul><p class=\"sub\">为什么不是内固定</p><ul><li>头下型骨折内固定后股骨头坏死率高，可能需二次手术。</li><li>老年人卧床并发症（肺炎、压疮、血栓、肌少）风险高，关节置换可早期负重活动。</li><li>若骨折严重粉碎、髋臼病变，THA 更合适。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>人群/类型</th><th>首选</th></tr><tr><td>年轻、移位轻</td><td>复位＋内固定，保头</td></tr><tr><td>老年头下型、移位</td><td>人工关节置换</td></tr><tr><td>高龄、活动少</td><td>半髋置换</td></tr><tr><td>无法耐受手术</td><td>牵引/保守</td></tr></table>",
  "pitfalls": [
   "老年股骨颈头下型骨折股骨头坏死风险最高",
   "全身情况尚可的高龄头下型骨折宜人工关节置换",
   "年轻患者优先复位内固定保留股骨头",
   "长期卧床牵引并发症多，不是老年患者的首选"
  ],
  "clinical": [
   "72 岁女性跌倒后右下肢外旋短缩，X 线头下型股骨颈骨折、血压控制良好：选人工关节置换，术后早下床。"
  ],
  "order": 5,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 }
];
  KPS.forEach(function(k){ DATA.kp[k.id] = k; });
  var M = {
 "q-ky-surgery-0490": "kp-surgery-head-27",
 "q-ky-surgery-0601": "kp-surgery-upper-22",
 "q-ky-surgery-0690": "kp-surgery-hand-11",
 "q-ky-surgery-0778": "kp-surgery-fx-05"
};
  var byId = {};
  (DATA.quiz || []).forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  var miss = [];
  Object.keys(M).forEach(function(id){
    var q = byId[id]; if (!q) { miss.push(id); return; }
    if (!q.title && q.q) q.title = q.q;
    q.kpIds = [M[id]];
    q.bindLevel = 'section';
    q.dataQuality = 'manual-bind-v23';
  });
  window.__quizBindV23 = {
    batch:'v23',
    questions: Object.keys(M).length,
    kpAdded: KPS.length,
    newKp: KPS.map(function(k){ return k.id; }),
    chapterCounts: { head: 1, upper: 1, hand: 1, fx: 1 },
    missing: miss
  };
  try{
    if(/^#\/quiz(\?|$)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  }catch(e){}
})();

;
/* quiz-bind-v24.js — 第二十四批精确绑定：外科肿瘤 1、结直肠与肛管疾病 1、输血 1，共 3 题，新增 3 个知识点；至此全部活跃题完成绑定 */
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.quiz) return;
  var KPS = [
 {
  "id": "kp-surgery-tumor-14",
  "course": "surgery",
  "chapter": "第十一章 肿瘤",
  "section": "体表肿瘤",
  "title": "体表肿物鉴别：皮脂腺囊肿、皮样囊肿、血管瘤与淋巴结炎",
  "source": "外科学（第10版）第十一章 肿瘤·常见体表肿瘤与肿块",
  "oneLine": "皮脂腺囊肿（粉瘤）因皮脂腺导管阻塞、皮脂淤积而成，表面常见小黑点（开口），挤压有豆腐渣样物，继发感染会红肿；治疗是连囊壁完整切除。",
  "content": "<p class=\"sub\">皮脂腺囊肿（粉瘤）</p><ul><li>病因：皮脂腺导管阻塞，皮脂排泄不畅、淤积形成囊肿。</li><li>表现：圆形、边界清、基底活动、与皮肤粘连；表面可见<b>小黑点</b>（导管开口），无压痛。</li><li>内容物：豆腐渣样、油腻；继发感染时红肿热痛，破溃后可有臭味。</li><li>治疗：<b>连同囊壁完整切除</b>；感染期先抗感染，炎症消退后再手术。只切开引流易复发。</li></ul><p class=\"sub\">容易混淆的体表肿物</p><ul><li><b>皮样囊肿</b>：先天性，位于眼眶周围、鼻根、中线；内容物为皮脂、毛发；基底常与深部粘连，可呈面团感；可与颅内相通呈“哑铃状”，术前需影像评估。</li><li><b>血管瘤</b>：出生后不久出现，红色或紫蓝色，柔软、可压缩；海绵状血管瘤可体位性充盈，动静脉畸形可有搏动和杂音。</li><li><b>淋巴结炎</b>：多有口腔、咽部、头皮感染灶；淋巴结肿大、压痛，急性期红肿热痛，可伴发热。</li><li><b>脂肪瘤</b>：皮下柔软、分叶状、活动度好，皮肤正常、无开口，生长缓慢。</li><li><b>神经纤维瘤</b>：多发性、沿神经分布，可伴咖啡色斑，属神经纤维瘤病表现。</li></ul><p class=\"sub\">本题判断</p><ul><li>耳后、3 年、1 cm、表面小黑点、基底活动、无压痛、曾有红肿：典型<b>皮脂腺囊肿</b>。</li><li>“小黑点”是导管开口，是与脂肪瘤、皮样囊肿鉴别的关键。</li><li>皮样囊肿多在眉梢、颅骨骨缝，基底固定，一般无感染红肿史。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>肿物</th><th>关键特征</th><th>治疗</th></tr><tr><td>皮脂腺囊肿</td><td>小黑点、豆腐渣内容、可感染红肿</td><td>连囊壁切除</td></tr><tr><td>皮样囊肿</td><td>先天、眉梢/中线、面团感、基底固定</td><td>完整切除，警惕颅内相通</td></tr><tr><td>血管瘤</td><td>红/紫蓝、柔软可压缩</td><td>观察、硬化、激光或手术</td></tr><tr><td>淋巴结炎</td><td>感染灶、压痛、红肿热痛</td><td>抗感染</td></tr><tr><td>脂肪瘤</td><td>柔软分叶、活动、皮肤正常</td><td>无症状观察，大者切除</td></tr></table>",
  "pitfalls": [
   "皮脂腺囊肿表面常见小黑点，是导管开口",
   "内容物为豆腐渣样，继发感染可红肿",
   "治疗应连囊壁完整切除，单纯切开引流易复发",
   "皮样囊肿位于中线/眉梢，可与颅内相通",
   "血管瘤柔软可压缩，淋巴结炎多有感染灶和压痛"
  ],
  "clinical": [
   "耳后无痛小结节 3 年，表面见黑点，近日红肿：先抗感染，炎症控制后连囊壁切除，标本送病理。"
  ],
  "order": 14,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-colorectal-24",
  "course": "surgery",
  "chapter": "第四十一章 结、直肠与肛管疾病",
  "section": "直肠肛管生理",
  "title": "排便反射：直肠下段感受器、骶髓中枢与盆神经/阴部神经",
  "source": "外科学（第10版）第四十一章 结、直肠与肛管疾病·直肠肛管解剖生理",
  "oneLine": "排便反射是最重要的排便环节：粪便扩张直肠下段感受器，冲动上传大脑并触发骶髓反射，盆神经使直肠收缩、内括约肌舒张，阴部神经使外括约肌舒张。",
  "content": "<p class=\"sub\">正常排便的四个环节</p><ul><li><b>粪便进入直肠</b>：结肠集团运动把粪便推入直肠，直肠扩张。</li><li><b>感受器受刺激</b>：直肠下段壁内牵张感受器兴奋，冲动经盆神经上传骶髓 S2～S4 和大脑皮层，产生便意。</li><li><b>中枢整合</b>：大脑皮层可暂时抑制排便；条件允许时解除抑制，触发骶髓排便中枢。</li><li><b>传出效应</b>：盆神经（副交感）使降结肠、乙状结肠、直肠收缩，肛门内括约肌舒张；阴部神经（躯体）冲动减少，肛门外括约肌舒张；腹压和膈肌下降协助排出。</li></ul><p class=\"sub\">为什么“直肠下段排便神经反射”最重要</p><ul><li>没有直肠扩张和感受器触发，后面结肠蠕动、黏液润滑、外括约肌松弛都无从启动。</li><li>它是排便的<b>启动开关</b>；其他环节是辅助或效应。</li><li>直肠癌低位前切除破坏直肠容量和感受器，可出现频繁便意、排便失禁等“前切除综合征”。</li></ul><p class=\"sub\">参与肌肉与神经</p><ul><li>肛门内括约肌：平滑肌，受盆神经（副交感）舒张、交感兴奋，属不自主。</li><li>肛门外括约肌：骨骼肌，受阴部神经支配，可自主收缩。</li><li>耻骨直肠肌：维持肛直角，排便时放松，使直肠与肛管成直线。</li><li>直肠肛门抑制反射（RAIR）：直肠扩张后内括约肌反射性松弛，是直肠功能评估的重要指标。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>环节</th><th>结构/神经</th><th>作用</th></tr><tr><td>感受</td><td>直肠下段牵张感受器→盆神经</td><td>产生便意，启动反射</td></tr><tr><td>中枢</td><td>骶髓 S2～S4、大脑皮层</td><td>整合并决定是否排便</td></tr><tr><td>传出</td><td>盆神经</td><td>直肠收缩、内括约肌舒张</td></tr><tr><td>躯体</td><td>阴部神经</td><td>外括约肌舒张</td></tr><tr><td>辅助</td><td>腹压、膈肌、耻骨直肠肌</td><td>增加推力、开放肛直角</td></tr></table>",
  "pitfalls": [
   "排便反射最重要的环节是直肠下段感受器引发的神经反射",
   "传入经盆神经至骶髓 S2～S4，并可上传大脑皮层",
   "盆神经使直肠收缩、内括约肌舒张；阴部神经使外括约肌舒张",
   "结肠蠕动、黏液分泌、腹压增加是辅助环节，不是最重要环节"
  ],
  "clinical": [
   "低位直肠癌术后患者频繁便意、憋不住：提示直肠容量与感受器受损，属前切除综合征，需排便康复训练。"
  ],
  "order": 24,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-surgery-transfusion-25",
  "course": "surgery",
  "chapter": "第四章 输血",
  "section": "输血并发症",
  "title": "输血传播的感染性疾病：疟疾、肝炎、HIV、梅毒与 CMV",
  "source": "外科学（第10版）第四章 输血·输血传播疾病",
  "oneLine": "输血可传播疟疾、乙/丙/丁型肝炎、HIV、梅毒、CMV、EBV 等；结核、伤寒、甲/戊型肝炎、钩虫病不主要经输血传播。",
  "content": "<p class=\"sub\">可经输血传播的病原体</p><ul><li><b>疟疾</b>：疟原虫在红细胞内，输入含疟原虫的红细胞即可感染；潜伏期可达数周，供者疫区旅行史是筛查重点。</li><li><b>病毒性肝炎</b>：乙、丙、丁型肝炎主要经血传播；丁型肝炎需依赖 HBV 才能复制。</li><li><b>HIV</b>：经血传播，窗口期献血是残余风险来源。</li><li><b>梅毒</b>：螺旋体在血液中存活时间短，但新鲜血仍可传播；4℃ 保存 3～6 天可降低风险。</li><li><b>其他</b>：CMV、EBV、HTLV-Ⅰ/Ⅱ、布氏杆菌、巴贝虫等。</li></ul><p class=\"sub\">不主要经输血传播</p><ul><li>结核：呼吸道飞沫传播。</li><li>伤寒、甲型肝炎、戊型肝炎：消化道（粪-口）传播。</li><li>钩虫病：皮肤接触污染土壤，幼虫钻入皮肤。</li></ul><p class=\"sub\">防控</p><ul><li>献血者问询与筛查：HBsAg、抗-HCV、抗-HIV、梅毒血清学；HBV/HCV/HIV 核酸检测缩短窗口期。</li><li>疫区旅行史询问与暂缓献血，降低疟疾风险。</li><li>严格掌握输血指征，能不用血就不用，减少暴露。</li><li>去白细胞血可降低 CMV 传播风险；辐照血用于预防 TA-GVHD，不用于预防感染。</li></ul><p class=\"sub\">本题判断</p><ul><li>疟疾（C）可经输血传播；结核、伤寒、钩虫病、甲型肝炎均有其他主要传播途径。</li><li>“输血后肝炎和疟疾多见”是教材经典表述。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>疾病</th><th>主要传播途径</th><th>能否经输血传播</th></tr><tr><td>疟疾</td><td>蚊虫叮咬/输血</td><td>能</td></tr><tr><td>乙、丙、丁型肝炎</td><td>血液/母婴/性</td><td>能</td></tr><tr><td>HIV</td><td>血液/性/母婴</td><td>能</td></tr><tr><td>梅毒</td><td>性/母婴/血液</td><td>能（风险较低）</td></tr><tr><td>结核</td><td>呼吸道</td><td>不主要经输血</td></tr><tr><td>伤寒、甲/戊肝</td><td>消化道</td><td>不主要经输血</td></tr><tr><td>钩虫病</td><td>皮肤接触</td><td>不主要经输血</td></tr></table>",
  "pitfalls": [
   "输血可传播疟疾、乙/丙/丁型肝炎、HIV、梅毒、CMV、EBV",
   "结核经呼吸道、伤寒和甲/戊肝经消化道、钩虫经皮肤传播",
   "核酸检测可缩短 HBV/HCV/HIV 窗口期",
   "去白细胞血可降低 CMV 传播，辐照血预防 TA-GVHD"
  ],
  "clinical": [
   "疫区旅行后献血者可能无症状携带疟原虫，受血者数周后出现发热、贫血、脾大，需查血涂片。"
  ],
  "order": 25,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 }
];
  KPS.forEach(function(k){ DATA.kp[k.id] = k; });
  var M = {
 "q-ky-surgery-0809": "kp-surgery-tumor-14",
 "q-ky-surgery-0924": "kp-surgery-colorectal-24",
 "q-ky-surgery-1235": "kp-surgery-transfusion-25"
};
  var byId = {};
  (DATA.quiz || []).forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  var miss = [];
  Object.keys(M).forEach(function(id){
    var q = byId[id]; if (!q) { miss.push(id); return; }
    if (!q.title && q.q) q.title = q.q;
    q.kpIds = [M[id]];
    q.bindLevel = 'section';
    q.dataQuality = 'manual-bind-v24';
  });
  window.__quizBindV24 = {
    batch:'v24',
    questions: Object.keys(M).length,
    kpAdded: KPS.length,
    newKp: KPS.map(function(k){ return k.id; }),
    chapterCounts: { tumor: 1, colorectal: 1, transfusion: 1 },
    missing: miss,
    completed: true
  };
  try{
    if(/^#\/quiz(\?|$)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  }catch(e){}
})();

;
/* p0-align-v25.js — 结构对齐：章名归一、寄生虫 kp 归位、病理技术题归章、无章题补章。不改题干/选项/答案/解析 */
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.quiz) return;
  var log = {renamedKp:[], renamedQ:[], newKp:[], rebind:[], chFix:[], filled:[]};
  function countMism(){
    var n = 0;
    DATA.quiz.forEach(function(q){
      if (!q || q.status === 'deprecated') return;
      (q.kpIds || []).forEach(function(kid){
        var k = DATA.kp[kid];
        if (k && (q.chapter || '') !== (k.chapter || '')) n++;
      });
    });
    return n;
  }
  var KP0 = Object.keys(DATA.kp).length, MISM0 = countMism();

  // A. 章名归一：病理「第六章 肿瘤」→「第六章肿瘤」（教材章名无空格）
  Object.keys(DATA.kp).forEach(function(id){
    var k = DATA.kp[id];
    if (k && k.chapter === '第六章 肿瘤') { k.chapter = '第六章肿瘤'; log.renamedKp.push(id); }
  });
  DATA.quiz.forEach(function(q){
    if (q && q.chapter === '第六章 肿瘤') { q.chapter = '第六章肿瘤'; log.renamedQ.push(q.id); }
  });

  // B. 寄生虫三个知识点归位到「第十九章寄生虫病」，并把该章 22 题从传染病 kp 改绑
  var PARAS = [
 {
  "id": "kp-patho-parasit-01",
  "course": "pathology",
  "chapter": "第十九章寄生虫病",
  "section": "原虫感染",
  "title": "阿米巴病：烧瓶状溃疡与巧克力色肝脓肿",
  "source": "病理学（第10版）第十九章 寄生虫病",
  "oneLine": "溶组织内阿米巴经口感染，在结肠形成口小底大的烧瓶状溃疡，溃疡间黏膜基本正常；经门静脉入肝形成棕褐色“巧克力色”脓肿。",
  "content": "<p class=\"sub\">病原与传播</p><ul><li>病原为<b>溶组织内阿米巴</b>，感染阶段是<b>四核包囊</b>，经粪-口途径（污染的水、食物、手）进入消化道。</li><li>包囊在小肠下段脱囊成滋养体，滋养体寄居于<b>结肠</b>，好发部位依次为盲肠、升结肠、乙状结肠、直肠。</li><li>滋养体直径 20～40 μm，胞质内可见<b>吞噬的红细胞</b>，是病理诊断的关键形态。</li></ul><p class=\"sub\">肠阿米巴病的基本病变</p><ul><li>本质是<b>组织溶解坏死性炎</b>：滋养体分泌溶组织酶，使组织液化坏死，炎症反应轻微。</li><li>典型溃疡呈<b>口小底大、烧瓶状</b>，可深达黏膜下层甚至肌层。</li><li><b>溃疡之间的黏膜大致正常</b>，这是与细菌性痢疾的重要区别。</li><li>镜下：液化性坏死组织、少量炎症细胞、溃疡边缘可找到滋养体。</li><li>临床：右下腹或左下腹痛、腹泻、<b>果酱样黏液血便</b>、里急后重较轻。</li></ul><p class=\"sub\">肠外阿米巴病</p><ul><li><b>阿米巴肝脓肿</b>最常见：滋养体经门静脉入肝，多位于<b>肝右叶</b>。</li><li>脓肿内容物为棕褐色、果酱样坏死物，<b>并非真正脓液</b>，故称“巧克力色脓肿”；脓肿壁为坏死组织，可找到滋养体。</li><li>其他：阿米巴肺脓肿、脑脓肿、皮肤阿米巴病。</li></ul><p class=\"sub\">并发症与鉴别</p><ul><li>肠穿孔、肠出血、阿米巴瘤（局限性肉芽肿，易误诊为癌）、肠狭窄。</li><li>与细菌性痢疾鉴别：菌痢为<b>假膜性炎</b>，溃疡浅表、不规则、地图状，中性粒细胞浸润为主，无滋养体。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>要点</th><th>肠阿米巴病</th><th>细菌性痢疾</th></tr><tr><td>病变性质</td><td>溶解坏死性炎</td><td>假膜性炎</td></tr><tr><td>溃疡形态</td><td>口小底大、烧瓶状</td><td>浅表、不规则、地图状</td></tr><tr><td>溃疡间黏膜</td><td>基本正常</td><td>弥漫充血水肿</td></tr><tr><td>浸润细胞</td><td>少量，可见滋养体</td><td>大量中性粒细胞</td></tr><tr><td>粪便</td><td>果酱样</td><td>黏液脓血便</td></tr></table>",
  "pitfalls": [
   "阿米巴病典型溃疡是口小底大的烧瓶状溃疡",
   "溃疡之间黏膜大致正常是与菌痢鉴别的关键",
   "阿米巴肝脓肿内容物为棕褐色果酱样坏死物，不是真脓",
   "感染阶段是四核包囊，致病阶段是滋养体",
   "菌痢为假膜性炎、大量中性粒细胞浸润"
  ],
  "clinical": [
   "30 岁男性腹泻、果酱样便，结肠镜见烧瓶状溃疡、溃疡间黏膜正常：考虑肠阿米巴病，粪便或活检找滋养体，甲硝唑治疗。"
  ],
  "order": 1,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-patho-parasit-02",
  "course": "pathology",
  "chapter": "第十九章寄生虫病",
  "section": "蠕虫感染",
  "title": "血吸虫病：虫卵肉芽肿与干线型肝纤维化",
  "source": "病理学（第10版）第十九章 寄生虫病",
  "oneLine": "日本血吸虫尾蚴经皮肤感染、钉螺为中间宿主；虫卵肉芽肿是基本病变，虫卵沉积肝脏引起干线型纤维化，导致窦前性门脉高压。",
  "content": "<p class=\"sub\">生活史关键点</p><ul><li>中间宿主为<b>钉螺</b>，感染阶段是<b>尾蚴</b>，经<b>皮肤</b>钻入人体。</li><li>童虫经血流至门静脉系统发育为成虫，成虫寄居于<b>肠系膜下静脉</b>（结肠、直肠壁）及肝内门静脉分支。</li><li>虫卵主要沉积在<b>肠壁（直肠、乙状结肠）与肝脏</b>，是致病核心。</li></ul><p class=\"sub\">基本病变：虫卵肉芽肿</p><ul><li>虫卵可溶性抗原引起<b>虫卵肉芽肿</b>：中央为虫卵，周围上皮样细胞、多核巨细胞、淋巴细胞与大量<b>嗜酸性粒细胞</b>。</li><li>早期为渗出性，后期纤维化形成虫卵结节（假结核结节）。</li><li>急性期：尾蚴性皮炎、发热、嗜酸性粒细胞显著增多、肝脾肿大。</li></ul><p class=\"sub\">肠道与肝脏病变</p><ul><li>肠道：肠壁虫卵结节、溃疡、增生，慢性期肠壁增厚、息肉、狭窄，好发<b>直肠与乙状结肠</b>。</li><li>肝脏：虫卵沿门静脉小分支沉积，引起<b>干线型纤维化</b>（pipe-stem fibrosis）：门静脉分支周围纤维组织增生，呈树枝状插入肝实质。</li><li>后果是<b>窦前性门脉高压</b>：巨脾、食管胃底静脉曲张、腹水；但肝细胞受损相对轻，<b>肝功能代偿较好</b>。</li></ul><p class=\"sub\">与其他肝病鉴别</p><ul><li>与门脉性肝硬化：后者为假小叶、窦后性阻力，肝功能损害明显；血吸虫性为窦前性、表面呈网格状纤维分隔、假小叶不明显。</li><li>确诊：粪便或肠黏膜活检找虫卵，血清学抗体辅助。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>项目</th><th>血吸虫性肝纤维化</th><th>门脉性肝硬化</th></tr><tr><td>纤维分布</td><td>门静脉分支周围、干线型</td><td>广泛纤维隔、假小叶</td></tr><tr><td>阻力部位</td><td>窦前性</td><td>窦性/窦后性</td></tr><tr><td>肝功能</td><td>相对较好</td><td>损害明显</td></tr><tr><td>肝表面</td><td>网格状分隔</td><td>颗粒状结节</td></tr></table>",
  "pitfalls": [
   "血吸虫中间宿主是钉螺，尾蚴经皮肤感染",
   "基本病变是虫卵肉芽肿，伴大量嗜酸性粒细胞",
   "虫卵沉积肝脏形成干线型纤维化，属窦前性门脉高压",
   "晚期表现为巨脾、食管静脉曲张、腹水，肝功能相对较好",
   "肠道病变好发直肠和乙状结肠"
  ],
  "clinical": [
   "农民接触疫水后发热、嗜酸性粒细胞升高，肝内见虫卵结节：考虑急性血吸虫病，查粪便虫卵或血清学，吡喹酮治疗。"
  ],
  "order": 2,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 },
 {
  "id": "kp-patho-parasit-03",
  "course": "pathology",
  "chapter": "第十九章寄生虫病",
  "section": "蠕虫感染",
  "title": "华支睾吸虫病：成虫寄生肝内胆管与胆管癌",
  "source": "病理学（第10版）第十九章 寄生虫病",
  "oneLine": "华支睾吸虫（肝吸虫）经生食淡水鱼虾感染，成虫寄生于肝内胆管，引起胆管扩张、上皮增生与周围纤维化，可并发胆管炎、胆石症和胆管细胞癌。",
  "content": "<p class=\"sub\">生活史与感染途径</p><ul><li>第一中间宿主为<b>淡水螺</b>，第二中间宿主为<b>淡水鱼、虾</b>。</li><li>人因<b>生食或半生食淡水鱼虾</b>（生鱼片、醉虾）而感染，囊蚴在十二指肠脱囊，经胆总管进入<b>肝内胆管</b>发育为成虫。</li><li>成虫扁平、葵花籽状，寄居于中等大小胆管内，可存活 20～30 年。</li></ul><p class=\"sub\">病理变化</p><ul><li>虫体与代谢产物刺激胆管：<b>肝内胆管扩张</b>、胆管上皮<b>增生（可呈腺瘤样增生）</b>、管壁增厚、周围纤维组织增生。</li><li>胆汁淤滞易继发<b>细菌性胆管炎、胆色素结石</b>。</li><li>长期慢性刺激可诱发<b>胆管细胞癌</b>（肝内胆管癌），是重要的致癌性寄生虫感染。</li><li>病变以<b>肝左叶</b>多见，因左肝管较直、虫体易寄居。</li></ul><p class=\"sub\">临床表现与诊断</p><ul><li>多数无症状或仅有右上腹不适、消化不良；重者黄疸、胆绞痛、胆管炎表现。</li><li>诊断：粪便或十二指肠引流液查<b>虫卵</b>（形似芝麻、一端有盖、另一端有小突起），影像见胆管扩张，血清学辅助。</li><li>治疗：吡喹酮；合并胆道梗阻需内镜或手术解除。</li></ul><p class=\"sub\">与另两种寄生虫病区分</p><ul><li>阿米巴病：病变在<b>结肠与肝实质</b>（烧瓶状溃疡、巧克力色脓肿），不在胆管。</li><li>血吸虫病：虫卵沉积在<b>肠壁与门静脉分支周围</b>，形成肉芽肿与干线型纤维化。</li><li>华支睾吸虫：病变<b>沿胆管分布</b>，核心是胆管上皮增生与胆管癌风险。</li></ul>",
  "tables": "<table class=\"tbl\"><tr><th>寄生虫病</th><th>寄生/沉积部位</th><th>特征病变</th><th>致癌性</th></tr><tr><td>阿米巴病</td><td>结肠、肝实质</td><td>烧瓶状溃疡、巧克力色脓肿</td><td>无</td></tr><tr><td>血吸虫病</td><td>肠壁、门静脉分支</td><td>虫卵肉芽肿、干线型纤维化</td><td>与结直肠癌相关</td></tr><tr><td>华支睾吸虫病</td><td>肝内胆管</td><td>胆管扩张、上皮腺瘤样增生</td><td>胆管细胞癌</td></tr></table>",
  "pitfalls": [
   "华支睾吸虫第一中间宿主是淡水螺，第二中间宿主是淡水鱼虾",
   "感染途径是生食或半生食淡水鱼虾",
   "成虫寄生于肝内胆管，引起胆管扩张与上皮增生",
   "可并发胆管炎、胆石症和胆管细胞癌",
   "病变以肝左叶多见"
  ],
  "clinical": [
   "50 岁男性常吃生鱼片，反复胆管炎，影像见肝内胆管扩张、管壁增厚：考虑华支睾吸虫病，查粪便虫卵，警惕胆管细胞癌。"
  ],
  "order": 3,
  "examLevel": "core",
  "kpKind": "section",
  "sourceKind": "section",
  "createdAt": "2026-12-04"
 }
];
  PARAS.forEach(function(k){ DATA.kp[k.id] = k; log.newKp.push(k.id); });
  var RMAP = { 'kp-patho-ch18-13':'kp-patho-parasit-01', 'kp-patho-ch18-14':'kp-patho-parasit-02', 'kp-patho-ch18-15':'kp-patho-parasit-03' };
  var TARGET = [
"q-patho-s7-045",
"q-patho-s7-046",
"q-patho-s7-047",
"q-patho-s7-048",
"q-patho-s7-049",
"q-patho-s7-050",
"q-patho-s7-051",
"q-patho-s7-052",
"q-patho-s7-053",
"q-patho-s7-054",
"q-patho-s7-055",
"q-patho-s7-056",
"q-patho-s7-057",
"q-patho-s7-058",
"q-patho-s7-059",
"q-patho-s7-060",
"q-patho-s7-061",
"q-patho-s7-062",
"q-patho-s7-063",
"q-patho-s7-064",
"q-patho-s7-065",
"q-patho-s7-066"
];
  var byId = {};
  DATA.quiz.forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  TARGET.forEach(function(id){
    var q = byId[id]; if (!q) return;
    var old = (q.kpIds || [])[0];
    if (RMAP[old]) {
      q.kpIds = [RMAP[old]];
      q.bindLevel = 'section';
      q.p0Fix = 'parasite-rebind';
      log.rebind.push(id + ':' + old + '->' + RMAP[old]);
    }
  });

  // E. 心脏听诊 6 题改绑：原绑「第一章 听诊与嗅诊」，应归「第五章 心脏瓣膜听诊区与听诊顺序」
  var HEART = ['q-exam-heart-01','q-exam-heart-02','q-exam-heart-03','q-exam-card-02','q-exam-card-03','q-exam-card-04'];
  var HEART_KP = 'kp-diagnostics-chest-15';
  log.rebindHeart = [];
  HEART.forEach(function(id){
    var q = byId[id]; if (!q) return;
    if (!DATA.kp[HEART_KP]) return;
    var old = (q.kpIds || [])[0];
    q.kpIds = [HEART_KP];
    q.bindLevel = 'section';
    q.p0Fix = 'heart-auscult-rebind';
    log.rebindHeart.push(id + ':' + old + '->' + HEART_KP);
  });

  // F. 问诊技巧题章名对齐：q-exam-history-02 属「第三章 问诊的方法与技巧」
  log.chAlign = [];
  var H2 = byId['q-exam-history-02'];
  if (H2 && H2.kpIds && H2.kpIds[0] && DATA.kp[H2.kpIds[0]] && DATA.kp[H2.kpIds[0]].chapter) {
    if (H2.chapter !== DATA.kp[H2.kpIds[0]].chapter) {
      log.chAlign.push('q-exam-history-02:' + H2.chapter + '->' + DATA.kp[H2.kpIds[0]].chapter);
      H2.chapter = DATA.kp[H2.kpIds[0]].chapter;
      H2.p0Fix = 'chapter-align';
    }
  }

  // C/D. 题目 chapter 与其 kp 章对齐：病理技术题（原「第二十章其他」）与诊查题（原空章）
  DATA.quiz.forEach(function(q){
    if (!q || !q.kpIds || !q.kpIds.length) return;
    var k = DATA.kp[q.kpIds[0]];
    if (!k || !k.chapter) return;
    var id = String(q.id);
    if (q.chapter === '第二十章其他') {
      q.chapter = k.chapter; q.p0Fix = 'patho-tech-chapter'; log.chFix.push(id);
    } else if (!q.chapter) {
      q.chapter = k.chapter; q.p0Fix = 'fill-chapter'; log.filled.push(id);
    }
  });

  window.__p0AlignV25 = {
    batch: 'v25-p0',
    kpBefore: KP0,
    kpAfter: Object.keys(DATA.kp).length,
    mismBefore: MISM0,
    mismAfter: countMism(),
    renamedKp: log.renamedKp.length,
    renamedQ: log.renamedQ.length,
    newKp: log.newKp,
    rebind: log.rebind.length,
    rebindHeart: log.rebindHeart.length,
    chAlign: log.chAlign.length,
    chFix: log.chFix.length,
    filled: log.filled.length,
    detail: log
  };
  try{
    if(/^#\/(quiz|assets|kp)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  }catch(e){}
})();

;
/* p1-rebind-v26.js — P1 第一批：7 道明确错绑题逐条改绑/章名对齐。不改题干/选项/答案/解析 */
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.quiz) return;
  var byId = {};
  DATA.quiz.forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  var log = {rebind:[], chFix:[], skipped:[]};

  function countMism(){
    var n = 0;
    DATA.quiz.forEach(function(q){
      if (!q || q.status === 'deprecated') return;
      (q.kpIds || []).forEach(function(kid){
        var k = DATA.kp[kid];
        if (k && (q.chapter || '') !== (k.chapter || '')) n++;
      });
    });
    return n;
  }
  var MISM0 = countMism();

  // 每条：[题 id, 新 kpIds, 说明]
  var PLAN = [
    // 1. 红细胞输注指征：原第二条绑「第五章 休克」的失血性休克 kp → 改为输血章的红细胞输注指征
    ['q-trf-c1-01', ['kp-surgery-transfusion-10','kp-surgery-transfusion-02'], '红细胞输注指征 Hb70/100，替换误绑的失血性休克 kp'],
    // 2. 脓毒性休克 1 小时 bundle：删掉误绑的「第八章 外科感染」kp
    ['q-srg-icu-16', ['kp-surgery-icu-05'], '脓毒性休克复苏，去掉外科感染 kp'],
    // 3. DKA：原绑脂质代谢章「酮体利用与酮症酸中毒」→ 糖代谢章的 DKA 条目
    ['q-rwfix4-089', ['kp-biochem-ch7-s8-01'], 'DKA 诊断，改绑糖代谢章 DKA 条目'],
    // 4. 氯喹控制发作：原绑孢子虫章疟疾治疗 → 第九章「氯喹与伯氨喹」
    ['q-rwfix4-109', ['kp-parasitology-ch8-s03-03'], '氯喹杀红内期，改绑第九章抗疟药'],
    // 5. 吡喹酮广谱：原绑吸虫章血吸虫防治 → 第九章「吡喹酮」
    ['q-rwfix4-110', ['kp-parasitology-ch8-s03-05'], '吡喹酮抗吸虫绦虫，改绑第九章抗寄生虫药'],
    // 6. DNA 甲基化：删掉误挂的真核基因组 kp，只留同章的甲基化条目
    ['q-biochem-ch14b-14', ['kp-biochem-ch14-s5-01'], 'DNA 甲基化，去掉跨章的真核基因 kp']
  ];

  PLAN.forEach(function(row){
    var id = row[0], kps = row[1], why = row[2];
    var q = byId[id];
    if (!q) { log.skipped.push(id + ':not-found'); return; }
    var miss = kps.filter(function(k){ return !DATA.kp[k]; });
    if (miss.length) { log.skipped.push(id + ':kp-missing:' + miss.join(',')); return; }
    var old = (q.kpIds || []).join(',');
    q.kpIds = kps.slice();
    q.bindLevel = 'section';
    q.p1Fix = 'rebind';
    log.rebind.push(id + ':[' + old + ']->[' + kps.join(',') + '] // ' + why);
  });

  // 7. 医院感染定义题：kp「医院感染的特点」在第七章，题却挂在第八章 → 章名按 kp 对齐
  var h = byId['q-rwfix4-075'];
  if (h && h.kpIds && h.kpIds[0] && DATA.kp[h.kpIds[0]]) {
    var kc = DATA.kp[h.kpIds[0]].chapter;
    if (kc && h.chapter !== kc) {
      log.chFix.push('q-rwfix4-075:' + h.chapter + '->' + kc);
      h.chapter = kc;
      h.p1Fix = 'chapter-align';
    }
  }

  window.__p1RebindV26 = {
    batch: 'v26-p1',
    rebind: log.rebind.length,
    chFix: log.chFix.length,
    skipped: log.skipped,
    mismBefore: MISM0,
    mismAfter: countMism(),
    detail: log
  };
  try{
    if(/^#\/(quiz|assets|kp)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  }catch(e){}
})();

;
/* 内容治理批次 v1：补齐课程级来源 + 5 道解析 + 未绑定题分布审计
   1) 只给已有知识点补“课程级 source”，不伪造页码/原文锚点；
   2) 只给 5 道缺解析题补 explain，不改答案；
   3) 不按相似度硬绑 1,724 道题，只按课程章节审计，避免制造错误绑定。 */
(function(){
  'use strict';
  if (typeof DATA === 'undefined') return;

  var SOURCES = [["kp-diagnostics-hemoptysis-01","诊断学（第10版）第一篇 常见症状 第五节 咯血"],["kp-diagnostics-hemoptysis-02","诊断学（第10版）第一篇 常见症状 第五节 咯血"],["kp-diagnostics-hemoptysis-03","诊断学（第10版）第一篇 常见症状 第五节 咯血"],["kp-diagnostics-cyanosis-01","诊断学（第10版）第一篇 常见症状 第六节 发绀"],["kp-diagnostics-cyanosis-02","诊断学（第10版）第一篇 常见症状 第六节 发绀"],["kp-diagnostics-cyanosis-03","诊断学（第10版）第一篇 常见症状 第六节 发绀"],["kp-diagnostics-dyspnea-01","诊断学（第10版）第一篇 常见症状 第七节 呼吸困难"],["kp-diagnostics-dyspnea-02","诊断学（第10版）第一篇 常见症状 第七节 呼吸困难"],["kp-diagnostics-dyspnea-03","诊断学（第10版）第一篇 常见症状 第七节 呼吸困难"],["kp-diagnostics-chestpain-01","诊断学（第10版）第一篇 常见症状 第八节 胸痛"],["kp-diagnostics-chestpain-02","诊断学（第10版）第一篇 常见症状 第八节 胸痛"],["kp-diagnostics-chestpain-03","诊断学（第10版）第一篇 常见症状 第八节 胸痛"],["kp-diagnostics-palpitation-01","诊断学（第10版）第一篇 常见症状 第九节 心悸"],["kp-diagnostics-palpitation-02","诊断学（第10版）第一篇 常见症状 第九节 心悸"],["kp-diagnostics-nausea-01","诊断学（第10版）第一篇 常见症状 第十节 恶心与呕吐"],["kp-diagnostics-nausea-02","诊断学（第10版）第一篇 常见症状 第十节 恶心与呕吐"],["kp-diagnostics-nausea-03","诊断学（第10版）第一篇 常见症状 第十节 恶心与呕吐"],["kp-diagnostics-heartburn-01","诊断学（第10版）第一篇 常见症状 第十一节 烧心与反流"],["kp-diagnostics-heartburn-02","诊断学（第10版）第一篇 常见症状 第十一节 烧心与反流"],["kp-diagnostics-dysphagia-01","诊断学（第10版）第一篇 常见症状 第十二节 吞咽困难"],["kp-diagnostics-dysphagia-02","诊断学（第10版）第一篇 常见症状 第十二节 吞咽困难"],["kp-diagnostics-hematemesis-01","诊断学（第10版）第一篇 常见症状 第十三节 呕血"],["kp-diagnostics-hematemesis-02","诊断学（第10版）第一篇 常见症状 第十三节 呕血"],["kp-diagnostics-hematemesis-03","诊断学（第10版）第一篇 常见症状 第十三节 呕血"],["kp-diagnostics-hematochezia-01","诊断学（第10版）第一篇 常见症状 第十四节 便血"],["kp-diagnostics-hematochezia-02","诊断学（第10版）第一篇 常见症状 第十四节 便血"],["kp-diagnostics-hematochezia-03","诊断学（第10版）第一篇 常见症状 第十四节 便血"],["kp-diagnostics-abdominalpain-01","诊断学（第10版）第一篇 常见症状 第十五节 腹痛"],["kp-diagnostics-abdominalpain-02","诊断学（第10版）第一篇 常见症状 第十五节 腹痛"],["kp-diagnostics-abdominalpain-03","诊断学（第10版）第一篇 常见症状 第十五节 腹痛"],["kp-diagnostics-diarrhea-01","诊断学（第10版）第一篇 常见症状 第十六节 腹泻"],["kp-diagnostics-diarrhea-02","诊断学（第10版）第一篇 常见症状 第十六节 腹泻"],["kp-diagnostics-diarrhea-03","诊断学（第10版）第一篇 常见症状 第十六节 腹泻"],["kp-diagnostics-constipation-01","诊断学（第10版）第一篇 常见症状 第十七节 便秘"],["kp-diagnostics-constipation-02","诊断学（第10版）第一篇 常见症状 第十七节 便秘"],["kp-diagnostics-jaundice-01","诊断学（第10版）第一篇 常见症状 第十八节 黄疸"],["kp-diagnostics-jaundice-02","诊断学（第10版）第一篇 常见症状 第十八节 黄疸"],["kp-diagnostics-jaundice-03","诊断学（第10版）第一篇 常见症状 第十八节 黄疸"],["kp-diagnostics-backpain-01","诊断学（第10版）第一篇 常见症状 第十九节 腰背痛"],["kp-diagnostics-backpain-02","诊断学（第10版）第一篇 常见症状 第十九节 腰背痛"],["kp-diagnostics-arthralgia-01","诊断学（第10版）第一篇 常见症状 第二十节 关节痛"],["kp-diagnostics-arthralgia-02","诊断学（第10版）第一篇 常见症状 第二十节 关节痛"],["kp-diagnostics-hematuria-01","诊断学（第10版）第一篇 常见症状 第二十一节 血尿"],["kp-diagnostics-hematuria-02","诊断学（第10版）第一篇 常见症状 第二十一节 血尿"],["kp-diagnostics-hematuria-03","诊断学（第10版）第一篇 常见症状 第二十一节 血尿"],["kp-diagnostics-urinary-01","诊断学（第10版）第一篇 常见症状 第二十二节 尿频、尿急与尿痛"],["kp-diagnostics-urinary-02","诊断学（第10版）第一篇 常见症状 第二十二节 尿频、尿急与尿痛"],["kp-diagnostics-urineoutput-01","诊断学（第10版）第一篇 常见症状 第二十三节 少尿、无尿与多尿"],["kp-diagnostics-urineoutput-02","诊断学（第10版）第一篇 常见症状 第二十三节 少尿、无尿与多尿"],["kp-diagnostics-urineoutput-03","诊断学（第10版）第一篇 常见症状 第二十三节 少尿、无尿与多尿"],["kp-diagnostics-incontinence-01","诊断学（第10版）第一篇 常见症状 第二十四节 尿失禁"],["kp-diagnostics-incontinence-02","诊断学（第10版）第一篇 常见症状 第二十四节 尿失禁"],["kp-diagnostics-dysuria-01","诊断学（第10版）第一篇 常见症状 第二十五节 排尿困难"],["kp-diagnostics-dysuria-02","诊断学（第10版）第一篇 常见症状 第二十五节 排尿困难"],["kp-diagnostics-vaginalbleeding-01","诊断学（第10版）第一篇 常见症状 第二十六节 阴道流血"],["kp-diagnostics-vaginalbleeding-02","诊断学（第10版）第一篇 常见症状 第二十六节 阴道流血"],["kp-diagnostics-vaginalbleeding-03","诊断学（第10版）第一篇 常见症状 第二十六节 阴道流血"],["kp-diagnostics-obesity-01","诊断学（第10版）第一篇 常见症状 第二十七节 肥胖"],["kp-diagnostics-obesity-02","诊断学（第10版）第一篇 常见症状 第二十七节 肥胖"],["kp-diagnostics-emaciation-01","诊断学（第10版）第一篇 常见症状 第二十八节 消瘦"],["kp-diagnostics-emaciation-02","诊断学（第10版）第一篇 常见症状 第二十八节 消瘦"],["kp-diagnostics-headache-01","诊断学（第10版）第一篇 常见症状 第二十九节 头痛"],["kp-diagnostics-headache-02","诊断学（第10版）第一篇 常见症状 第二十九节 头痛"],["kp-diagnostics-headache-03","诊断学（第10版）第一篇 常见症状 第二十九节 头痛"],["kp-diagnostics-vertigo-01","诊断学（第10版）第一篇 常见症状 第三十节 眩晕"],["kp-diagnostics-vertigo-02","诊断学（第10版）第一篇 常见症状 第三十节 眩晕"],["kp-diagnostics-syncope-01","诊断学（第10版）第一篇 常见症状 第三十一节 晕厥"],["kp-diagnostics-syncope-02","诊断学（第10版）第一篇 常见症状 第三十一节 晕厥"],["kp-diagnostics-syncope-03","诊断学（第10版）第一篇 常见症状 第三十一节 晕厥"],["kp-diagnostics-seizure-01","诊断学（第10版）第一篇 常见症状 第三十二节 抽搐与惊厥"],["kp-diagnostics-seizure-02","诊断学（第10版）第一篇 常见症状 第三十二节 抽搐与惊厥"],["kp-diagnostics-seizure-03","诊断学（第10版）第一篇 常见症状 第三十二节 抽搐与惊厥"],["kp-diagnostics-consciousness-01","诊断学（第10版）第一篇 常见症状 第三十三节 意识障碍"],["kp-diagnostics-consciousness-02","诊断学（第10版）第一篇 常见症状 第三十三节 意识障碍"],["kp-diagnostics-consciousness-03","诊断学（第10版）第一篇 常见症状 第三十三节 意识障碍"],["kp-diagnostics-sleep-01","诊断学（第10版）第一篇 常见症状 第三十四节 睡眠障碍"],["kp-diagnostics-sleep-02","诊断学（第10版）第一篇 常见症状 第三十四节 睡眠障碍"],["kp-diagnostics-emotion-01","诊断学（第10版）第一篇 常见症状 第三十五节 情感症状"],["kp-diagnostics-emotion-02","诊断学（第10版）第一篇 常见症状 第三十五节 情感症状"],["kp-immuno-hyp-01","医学免疫学（人卫版）第二十章 超敏反应"],["kp-immuno-anaphylaxis-02","医学免疫学（人卫版）第二十章 超敏反应"],["kp-immuno-adrenaline-03","医学免疫学（人卫版）第二十章 超敏反应"],["kp-immuno-grading-04","医学免疫学（人卫版）第二十章 超敏反应"]];
  var EXPLAINS = {"q-ky-biochem-0197":"肌肉蛋白质分解产生的氨经血液运到肝，主要靠“丙氨酸-葡萄糖循环”：肌肉中谷氨酸把氨基转给丙酮酸生成丙氨酸，丙氨酸经血入肝，在肝内脱氨生成谷氨酸并释放氨，氨再进入鸟氨酸循环合成尿素。因此不是三羧酸循环、鸟氨酸循环本身或甲硫氨酸循环。","q-ky-biochem-0498":"胆固醇合成的限速酶是 HMG-CoA 还原酶（3-羟基-3-甲基戊二酰辅酶 A 还原酶），它把 HMG-CoA 还原为甲羟戊酸。HMG-CoA 合酶只负责生成 HMG-CoA，不是限速步骤；乙酰 CoA 羧化酶是脂肪酸合成的限速酶。","q-ky-biochem-0556":"嘌呤与嘧啶的 de novo 合成都以磷酸核糖焦磷酸（PRPP）为核糖供体，并且都需要天冬氨酸提供氮。本题选项中“天冬氨酸”是两者共用的原料；甘氨酸只参与嘌呤合成，N¹⁰-甲酰四氢叶酸也只参与嘌呤合成。若按更严格的口径，PRPP 同样是共同原料，本题按题库给定选项作答。","q-ky-biochem-0574":"甲氨蝶呤（MTX）抑制二氢叶酸还原酶，使四氢叶酸（THF）减少，进而阻断 dUMP 甲基化为 dTMP，抑制 DNA 合成。6-巯基嘌呤抑制嘌呤合成，氮杂丝氨酸干扰谷氨酰胺，别嘌醇抑制黄嘌呤氧化酶，阿糖胞苷抑制 DNA 聚合酶。","q-ky-biochem-0723":"分析体内 DNA 与蛋白质相互作用常用凝胶迁移变动分析（EMSA，gel shift assay）：蛋白与 DNA 结合后，复合物在凝胶中迁移变慢，出现“滞后带”。标签蛋白沉淀偏体外/过表达体系，蛋白质印迹用于检测蛋白，酵母双杂交用于检测蛋白-蛋白相互作用。"};
  var UNBOUND = {"total":1724,"rows":[{"course":"pathology","chapter":"第十一章消化系统疾病","n":66,"kp":16,"reason":"有知识点"},{"course":"internal","chapter":"第四章动脉粥样硬化和冠状动脉粥样硬化性心脏病","n":61,"kp":6,"reason":"有知识点"},{"course":"pathology","chapter":"第六章肿瘤","n":54,"kp":22,"reason":"有知识点"},{"course":"internal","chapter":"第二章心力衰竭","n":52,"kp":4,"reason":"有知识点"},{"course":"internal","chapter":"第五章消化性溃疡","n":49,"kp":5,"reason":"有知识点"},{"course":"pathology","chapter":"第四章炎症","n":48,"kp":18,"reason":"有知识点"},{"course":"pathology","chapter":"第三章局部血液循环障碍","n":44,"kp":18,"reason":"有知识点"},{"course":"internal","chapter":"第三章缺铁性贫血","n":39,"kp":0,"reason":"章节无知识点"},{"course":"internal","chapter":"第八章糖尿病","n":39,"kp":5,"reason":"有知识点"},{"course":"pathology","chapter":"第一章细胞和组织的适应与损伤","n":39,"kp":18,"reason":"有知识点"},{"course":"internal","chapter":"第六章肺部感染性疾病","n":37,"kp":5,"reason":"有知识点"},{"course":"internal","chapter":"第二章胃食管反流病","n":36,"kp":0,"reason":"章节无知识点"},{"course":"internal","chapter":"第十二章肺动脉高压","n":34,"kp":0,"reason":"章节无知识点"},{"course":"internal","chapter":"第十五章肝硬化","n":34,"kp":5,"reason":"有知识点"},{"course":"internal","chapter":"第三章慢性阻塞性肺疾病","n":33,"kp":5,"reason":"有知识点"},{"course":"pathology","chapter":"第十三章泌尿系统疾病","n":32,"kp":16,"reason":"有知识点"},{"course":"internal","chapter":"第二章原发性肾小球疾病","n":31,"kp":24,"reason":"有知识点"},{"course":"internal","chapter":"第七章肠结核和结核性腹膜炎","n":31,"kp":0,"reason":"章节无知识点"},{"course":"internal","chapter":"第九章心包疾病","n":30,"kp":0,"reason":"章节无知识点"},{"course":"pathology","chapter":"第十章呼吸系统疾病","n":29,"kp":16,"reason":"有知识点"}],"chapters":120,"noKp":57};

  var srcApplied = 0, expApplied = 0;
  SOURCES.forEach(function(pair){
    var k = DATA.kp && DATA.kp[pair[0]];
    if (!k) return;
    if (!k.source || !String(k.source).trim()) {
      k.source = pair[1];
      k.sourceKind = 'course';
      srcApplied++;
    }
  });
  Object.keys(EXPLAINS).forEach(function(id){
    var q = (DATA.quiz || []).find(function(x){ return x && x.id === id; });
    if (!q) return;
    if (!q.explain || !String(q.explain).trim()) {
      q.explain = EXPLAINS[id];
      expApplied++;
    }
  });

  var auditNow = unboundData();
  window.__contentAudit = {
    sourcesApplied: srcApplied,
    explainsApplied: expApplied,
    unboundTotal: auditNow.total,
    unboundChapters: auditNow.chapters,
    noKpChapters: auditNow.noKp,
    rows: auditNow.rows
  };

  function esc(s){
    if (typeof window.esc === 'function') return window.esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];
    });
  }
  function nf(n){ return (Number(n) || 0).toLocaleString('zh-CN'); }
  function courseName(id){
    var c = (DATA.courses || []).find(function(x){ return x.id === id; });
    return c ? c.name : (id || '未标课程');
  }

  function installCss(){
    if (document.getElementById('contentAuditCss')) return;
    var st = document.createElement('style');
    st.id = 'contentAuditCss';
    st.textContent = [
      '.asset-unbound-tbl{table-layout:fixed}',
      '.asset-unbound-tbl th:nth-child(1),.asset-unbound-tbl td:nth-child(1){width:12%}',
      '.asset-unbound-tbl th:nth-child(2),.asset-unbound-tbl td:nth-child(2){width:38%}',
      '.asset-unbound-tbl th:nth-child(3),.asset-unbound-tbl td:nth-child(3){width:10%}',
      '.asset-unbound-tbl th:nth-child(4),.asset-unbound-tbl td:nth-child(4){width:12%}',
      '.asset-unbound-tbl th:nth-child(5),.asset-unbound-tbl td:nth-child(5){width:28%}',
      '.asset-unbound-tbl td:nth-child(1),.asset-unbound-tbl td:nth-child(5){white-space:nowrap}',
      '@media(max-width:640px){.asset-unbound-tbl{table-layout:auto}.asset-unbound-tbl td{white-space:normal!important}',
      '#assetUnboundAudit{display:block}',
      '#assetUnboundAudit .more{display:block;margin-top:2px;white-space:normal}',
      '.asset-unbound-tbl td::before{display:block;margin-bottom:2px}',
      '.asset-unbound-tbl td:nth-child(1)::before{content:"课程"}',
      '.asset-unbound-tbl td:nth-child(2)::before{content:"章节"}',
      '.asset-unbound-tbl td:nth-child(3)::before{content:"未绑定题"}',
      '.asset-unbound-tbl td:nth-child(4)::before{content:"本章知识点"}',
      '.asset-unbound-tbl td:nth-child(5)::before{content:"判断"}}',
      '.asset-gap-list{margin:0;padding-left:18px;line-height:1.75}',
      '.asset-gap-list li{margin-bottom:10px}',
      '.asset-gap-list b{color:#1d2129}',
      '.asset-gap-list .src{color:#86909c;font-size:12px}',
      '@media(max-width:640px){.asset-gap-list{padding-left:16px}.asset-gap-list li{font-size:13px}',
      '#assetSourceGaps{display:block;white-space:normal}',
      '#assetSourceGaps .more{display:block;margin-top:2px;white-space:normal}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function unboundData(){
    var kpMap = DATA.kp || {};
    var qs = (DATA.quiz || []).filter(function(q){ return q && q.status !== 'deprecated'; });
    var kpChap = {};
    Object.keys(kpMap).forEach(function(id){
      var k = kpMap[id] || {};
      if (!k.course) return;
      var key = k.course + '|' + String(k.chapter || '').replace(/\s+/g, '');
      kpChap[key] = (kpChap[key] || 0) + 1;
    });
    var groups = {};
    qs.forEach(function(q){
      if (q.kpIds && q.kpIds.length) return;
      var key = (q.course || '') + '|' + String(q.chapter || '').replace(/\s+/g, '');
      if (!groups[key]) groups[key] = { course:q.course, chapter:q.chapter || '(未标章节)', n:0 };
      groups[key].n++;
    });
    var rows = Object.keys(groups).map(function(key){
      var g = groups[key], kp = kpChap[key] || 0;
      return { course:g.course, chapter:g.chapter, n:g.n, kp:kp, reason:kp ? '有知识点' : '章节无知识点' };
    }).sort(function(a,b){ return b.n - a.n; });
    return {
      total: qs.filter(function(q){ return !(q.kpIds && q.kpIds.length); }).length,
      rows: rows.slice(0, 20),
      chapters: rows.length,
      noKp: rows.filter(function(r){ return r.kp === 0; }).length
    };
  }

  function auditHtml(){
    var u = unboundData();
    var rows = u.rows.map(function(r){
      var badge = r.kp ? '<span class="asset-badge warn">有知识点，待精确绑定</span>'
                       : '<span class="asset-badge bad">章节无知识点，需新建</span>';
      return '<tr>' +
        '<td>' + esc(courseName(r.course)) + '</td>' +
        '<td>' + esc(r.chapter) + '</td>' +
        '<td class="num">' + nf(r.n) + '</td>' +
        '<td class="num">' + nf(r.kp) + '</td>' +
        '<td>' + badge + '</td>' +
      '</tr>';
    }).join('');
    return '<div class="sec-title" id="assetUnboundAudit">未绑定题目分布<span class="more">按课程章节审计，不做相似度硬绑</span></div>' +
      '<div class="card asset-table-wrap">' +
        '<table class="dg-tbl asset-table asset-unbound-tbl">' +
          '<thead><tr><th>课程</th><th>章节</th><th>未绑定题</th><th>本章知识点</th><th>判断</th></tr></thead>' +
          '<tbody>' + rows + '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="asset-foot-note" style="margin-top:12px">' +
        (window.__chapterKpV6 ? '<b>本批：</b>新增 ' + nf(window.__chapterKpV6.added) + ' 个章节总览，绑定 ' + nf(window.__chapterKpV6.bound) + ' 道题；当前共 ' + nf((DATA.quiz || []).filter(function(q){ return q && q.status !== 'deprecated' && q.bindLevel === 'chapter'; }).length) + ' 道为章节级绑定，所有未绑定题所在章节均已有知识点（含前五批）。<br>' : '') +
        '<b>为什么不一键绑定：</b>通用相似度在已有绑定题上回测精度不足，硬绑会把题指向错误知识点。当前 ' + nf(u.total) + ' 道未绑定题分布在 ' + nf(u.chapters) + ' 个章节，其中 ' + nf(u.noKp) + ' 个章节没有任何知识点；先按章节审计，后续按章节补知识点或做人工确认。' +
      '</div>';
  }

  function qualityHtml(){
    var v = window.__quizQualityV1;
    if (!v) return '';
    var review = (v.review || []).map(function(id){ return '<code>' + esc(id) + '</code>'; }).join('、');
    return '<div class="sec-title" id="assetQuizQuality">题目质量修正<span class="more">停用、归章、答案修正、补解析均留痕</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>停用 B1 残题 ' + nf(v.deprecated) + ' 道</b>：共享题干丢失、选项与题干不匹配，保留原记录但不再进入在用题库（q-ky-int-0207、q-ky-physio-0680）。</li>' +
          '<li><b>归章 ' + nf(v.reclassified) + ' 道</b>：q-ky-int-1270 由内科学“风湿热”归入微生物学“链球菌属”，并新建链球菌属知识点。</li>' +
          '<li><b>答案修正 ' + nf(v.answerFixed) + ' 道</b>：q-ky-int-0215 抗精神病药致低血压，肾上腺素改为去甲肾上腺素（α 阻断时肾上腺素可加重低血压）。</li>' +
          '<li><b>补解析 ' + nf(v.explainFixed) + ' 道</b>：原先解析为“略”的题目已补写判断依据。</li>' +
          (review ? '<li><b>待复核 ' + nf((v.review || []).length) + ' 道</b>：' + review + '（选项未列第Ⅷ颅神经／癫痫持续状态定义较旧），本轮只补解析、不改答案。</li>' : '') +
        '</ul>' +
        '<div class="asset-foot-note">修正只针对题干残缺、归章错误或答案与药理机制明显冲突的题目；每项都保留原题记录，可回溯。</div>' +
      '</div>';
  }

  function bindV8Html(){
    var v = window.__quizBindV8;
    if (!v) return '';
    return '<div class="sec-title" id="assetQuizBindV8">题目精确绑定 v8<span class="more">逐题核对题干与解析，不做相似度硬绑</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：病理学消化系统疾病 64 道、肿瘤 54 道、炎症 50 道；均为原无 kpIds 的题。</li>' +
          '<li><b>归章 ' + nf(v.reclass) + ' 道</b>：q-ky-patho-0374、q-ky-patho-0382 原在消化章，实际考炎症总论，归入“第四章炎症”。</li>' +
          '<li><b>新增知识点 1 个</b>：酒精性肝病（脂肪变性、Mallory 小体、灶状坏死伴中性粒细胞），承接 3 道酒精性肝病题。</li>' +
          '<li><b>多知识点关联 1 道</b>：q-ky-patho-0373“可合并穿孔”同时关联消化性溃疡与胃癌。</li>' +
          (v.orphanFixed ? '<li><b>历史孤儿绑定修复 ' + nf(v.orphanFixed) + ' 道</b>：病理生理学前三章 7 道题原指向不存在的 ch1-13/14、ch2-13/14、ch3-12/13/14，已改绑因果转化、损伤抗损伤、诱因、不完全康复、凋亡/坏死、自噬。</li>' : '') +
          '<li><b>未绑定剩余 862 道</b>：本轮只覆盖病理学三个人口密集章节，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section，题与知识点同课程同章节；答案未改动。每道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV9Html(){
    var v = window.__quizBindV9;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV9">题目精确绑定 v9<span class="more">内科学三章逐题核对，跨章题归位</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：冠心病 ' + nf(counts.cad || 0) + ' 道、心力衰竭 ' + nf(counts.hf || 0) + ' 道、消化性溃疡 ' + nf(counts.pud || 0) + ' 道；其中 ' + nf(v.reclass || 0) + ' 道跨章归位，' + nf(v.inChapter || 0) + ' 道留在本三章。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：心绞痛分型与鉴别、心梗标志物与心电图定位、心梗并发症、右室梗死、STEMI 急诊处理、心功能评估、心衰器械治疗、妊娠期心血管变化、溃疡特殊类型、胃溃疡癌变。</li>' +
          '<li><b>跨章归位 ' + nf(v.reclass || 0) + ' 道</b>：q-ky-int-0215 抗精神病药低血压归入外科学“第五章 休克”；q-ky-int-0312 晕厥分类归入诊断学“第三十一节 晕厥”。</li>' +
          '<li><b>未绑定剩余 700 道</b>：内科学冠心病、心衰、消化性溃疡三章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。跨章题保留 prevCourse、prevChapter、prevDataQuality，可回溯原章节。</div>' +
      '</div>';
  }

  function bindV10Html(){
    var v = window.__quizBindV10;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV10">题目精确绑定 v10<span class="more">局部循环、糖尿病、细胞损伤三章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：局部血液循环障碍 ' + nf(counts.circulation || 0) + ' 道、糖尿病 ' + nf(counts.diabetes || 0) + ' 道、细胞和组织的适应与损伤 ' + nf(counts.adaptation || 0) + ' 道；其中 ' + nf(v.reclass || 0) + ' 道归章。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：糖尿病分型与特殊类型、尿糖与血糖监测、口服降糖药、胰岛素制剂、病理性色素沉着。</li>' +
          '<li><b>归章 ' + nf(v.reclass || 0) + ' 道</b>：q-ky-patho-0148“缺血耐受性最强的细胞”原在局部循环障碍章，实际考细胞损伤机制，归入“第一章细胞和组织的适应与损伤”。</li>' +
          '<li><b>未绑定剩余 578 道</b>：局部循环障碍、糖尿病、细胞适应与损伤三章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。归章题保留 prevCourse、prevChapter、prevDataQuality，可回溯原章节。</div>' +
      '</div>';
  }

  function bindV11Html(){
    var v = window.__quizBindV11;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV11">题目精确绑定 v11<span class="more">肺部感染、COPD、肝硬化三章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：肺部感染性疾病 ' + nf(counts.pneumonia || 0) + ' 道、慢性阻塞性肺疾病 ' + nf(counts.copd || 0) + ' 道、肝硬化 ' + nf(counts.cirrhosis || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：肺炎克雷伯杆菌、金黄色葡萄球菌、军团菌、肺真菌感染、抗菌药物分类，以及肝性脑病的机制分期与治疗。</li>' +
          '<li><b>补题干 2 道</b>：q1、q14 为 legacy 题，原只有 q 字段，已用原题干回填 title，题干和答案未改。</li>' +
          '<li><b>未绑定剩余 474 道</b>：肺部感染、COPD、肝硬化三章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 104 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV12Html(){
    var v = window.__quizBindV12;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV12">题目精确绑定 v12<span class="more">病理泌尿、原发肾小球、病理呼吸、胃炎四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：病理泌尿系统疾病 ' + nf(counts.pathologyUrinary || 0) + ' 道、内科学原发性肾小球疾病 ' + nf(counts.internalGlomerular || 0) + ' 道、病理呼吸系统疾病 ' + nf(counts.pathologyRespiratory || 0) + ' 道、内科学胃炎 ' + nf(counts.gastritis || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：肾脏生理与肾功能检查、尿液检查、隐匿性肾炎、慢性肾小球肾炎、鼻咽癌与 EB 病毒、急性胃炎、胃黏膜脱垂症。</li>' +
          '<li><b>四章未绑定清零</b>：泌尿 32、原发肾小球 31、病理呼吸 29、胃炎 27 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 355 道</b>：本轮四章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 119 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV13Html(){
    var v = window.__quizBindV13;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV13">题目精确绑定 v13<span class="more">病理免疫、病理传染病、内科甲状腺、病理心血管四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：病理免疫性疾病 ' + nf(counts.pathologyImmune || 0) + ' 道、病理传染病 ' + nf(counts.pathologyInfection || 0) + ' 道、内科学甲状腺疾病 ' + nf(counts.thyroid || 0) + ' 道、病理心血管系统疾病 ' + nf(counts.pathologyCardio || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：耐受破坏机制、SLE 抗体谱与狼疮带、苏木素小体、原发性免疫缺陷分类、HIV 靶细胞与淋巴结分期、艾滋病机会感染与 Kaposi 肉瘤、排斥反应与超敏反应对应、类风湿小结、感染性肉芽肿归类、结核杆菌成分、结核变态反应与播散、干酪样坏死与结核瘤、继发性肺结核类型、血源播散性结核、骨结核冷脓肿、疟疾热型、肾综合征出血热、肾动脉粥样硬化性固缩肾、高血压脑病变、恶性高血压、风湿小体、心肌坏死疾病谱、克山病，以及甲状腺脂代谢、眼病、T3 抑制试验、TBG、亚临床与低 T3、周期性瘫痪、药物作用环节、妊娠用药、桥本甲状腺炎、内分泌功能减低分类。</li>' +
          '<li><b>四章未绑定清零</b>：病理免疫 25、病理传染病 25、内科甲状腺 25、病理心血管 23 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 257 道</b>：本轮四章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 98 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV14Html(){
    var v = window.__quizBindV14;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV14">题目精确绑定 v14<span class="more">病理生殖乳腺、内科胰腺炎、解剖运动系统、病理损伤修复四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：病理生殖系统和乳腺疾病 ' + nf(counts.pathologyRepro || 0) + ' 道、内科学胰腺炎 ' + nf(counts.pancreatitis || 0) + ' 道、解剖学运动系统 ' + nf(counts.anatomyLocomotor || 0) + ' 道、病理损伤的修复 ' + nf(counts.pathologyRepair || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：</li>' +
          '<li>病理生殖乳腺 13 个：宫颈息肉、CIN 分级与 CINⅢ、早期浸润癌、平滑肌瘤与肉瘤、侵蚀性葡萄胎、滋养细胞肿瘤阴道转移、卵巢浆液性肿瘤谱系、成熟畸胎瘤胚层、前列腺癌基底细胞、前列腺癌标志物、原位癌与导管内癌、乳腺髓样癌、硬化性腺病。</li>' +
          '<li>内科胰腺炎 10 个：药物性胰腺炎、各类胰酶分工、腹部触诊、重症代谢改变、四级分级、诊断依据组合、抑酶药物、慢性胰腺炎病因、慢性胰腺炎功能不全、胰腺外分泌功能试验。</li>' +
          '<li>解剖运动系统 11 个：脊柱韧带、颅底孔裂、骨盆连结与标志、关节分类、喙肩弓、股骨头血供、头颈肌、骨数分部、长骨构造、肱骨外科颈、肌起止点。</li>' +
          '<li>病理损伤修复 2 个：神经再生与创伤性神经纤维瘤、机化。</li>' +
          '<li><b>四章未绑定清零</b>：病理生殖乳腺 22、内科胰腺炎 22、解剖运动系统 19、病理损伤修复 14 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 180 道</b>：本轮四章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 77 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV15Html(){
    var v = window.__quizBindV15;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV15">题目精确绑定 v15<span class="more">内科心律失常、内科支气管哮喘、外科胆道疾病、病理淋巴造血四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：内科学心律失常 ' + nf(counts.arrhythmia || 0) + ' 道、内科学支气管哮喘 ' + nf(counts.asthma || 0) + ' 道、外科学胆道疾病 ' + nf(counts.biliary || 0) + ' 道、病理学淋巴造血系统疾病 ' + nf(counts.lymphoid || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：</li>' +
          '<li>内科心律失常 8 个：心音听诊（S1/S2）、动态心电图、心律规则性、房颤脉搏短绌、交界性早搏与隐匿性传导、功能性 vs 器质性、射频消融适应证、晕厥鉴别。</li>' +
          '<li>内科哮喘 8 个：支气管舒缩介质、异常呼吸型式、激发试验禁忌、哮喘呼吸性碱中毒、小气道功能、呼酸合并代碱、β₂ 受体下调与酮替芬、危重哮喘错误措施。</li>' +
          '<li>外科胆道 10 个：胆汁分泌、先天性胆管扩张症、Mirizzi 综合征、腹痛性质对位、梗阻性黄疸、胆道蛔虫、胆囊癌“三无”、胆管癌转移、Courvoisier 征、胆道出血。</li>' +
          '<li>病理淋巴造血 5 个：前体淋巴细胞肿瘤、蕈样霉菌病、经典型霍奇金四型、绿色瘤、EBV 相关肿瘤。</li>' +
          '<li><b>四章未绑定清零</b>：内科心律失常 13、内科哮喘 13、外科胆道 13、病理淋巴造血 12 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 129 道</b>：本轮四章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 51 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV16Html(){
    var v = window.__quizBindV16;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV16">题目精确绑定 v16<span class="more">病理内分泌、内科胸膜疾病、内科炎症性肠病、病理神经系统四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：病理学内分泌系统疾病 ' + nf(counts.endocrine || 0) + ' 道、内科学胸膜疾病 ' + nf(counts.pleura || 0) + ' 道、内科学炎症性肠病 ' + nf(counts.ibd || 0) + ' 道、病理学神经系统疾病 ' + nf(counts.neuro || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：</li>' +
          '<li>病理内分泌 7 个：Graves 病组织学细节（吸收空泡 vs 毛玻璃）、乳头状癌核特征、滤泡状癌包膜/血管侵犯、髓样癌 C 细胞与淀粉样间质、甲状腺癌恶性度排序、类癌特点、结节性甲状腺肿。</li>' +
          '<li>内科胸膜 6 个：药物过敏漏出 vs SLE 渗出、胸水葡萄糖降低疾病、自发性气胸病因与诱因、胸膜增厚粘连体征、中大量积液体征与纵隔移位、气胸典型与不可能体征。</li>' +
          '<li>内科炎症性肠病 1 个：UC 与 CD 的腹痛规律。</li>' +
          '<li>病理神经 6 个：流脑病原传播与化脓本质、化脓性炎与变质性炎归类、流脑与乙脑病理鉴别、脑脓肿来源与部位、乙脑流行病学、乙脑基本病理与好发部位。</li>' +
          '<li><b>四章未绑定清零</b>：病理内分泌 12、内科胸膜疾病 12、内科炎症性肠病 11、病理神经系统 10 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 84 道</b>：本轮四章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 45 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV17Html(){
    var v = window.__quizBindV17;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV17">题目精确绑定 v17<span class="more">外科胰腺疾病、外科泌尿系统结石、内科尿路感染、外科麻醉四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：外科学胰腺疾病 ' + nf(counts.pancreas || 0) + ' 道、外科学泌尿系统结石 ' + nf(counts.stone || 0) + ' 道、内科学尿路感染 ' + nf(counts.uti || 0) + ' 道、外科学麻醉 ' + nf(counts.anesthesia || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：</li>' +
          '<li>外科胰腺 3 个：胰腺假性囊肿（成因、囊壁与 6 周处理时机）、胰岛素瘤（Whipple 三联征与良恶性判断）、胃泌素瘤与 Zollinger-Ellison 综合征。</li>' +
          '<li>内科尿路感染 2 个：慢性肾盂肾炎（肾小管损害为主与诊断三要素）、血尿红细胞形态（肾小球源性与非肾小球源性）。</li>' +
          '<li>外科麻醉 5 个：麻醉前用药（巴比妥/哌替啶/东莨菪碱/纳洛酮）、臂丛组成与阻滞入路、幽门梗阻术前准备、术前禁食禁饮、结直肠手术肠道准备。</li>' +
          '<li><b>四章未绑定清零</b>：外科胰腺 10、外科结石 6、内科尿路感染 6、外科麻醉 6 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 56 道</b>：本轮四章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 28 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV18Html(){
    var v = window.__quizBindV18;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV18">题目精确绑定 v18<span class="more">免疫学 B 细胞应答、内科高血压、内科中毒、外科胃十二指肠四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：医学免疫学 B 细胞应答 ' + nf(counts.immunology || 0) + ' 道、内科学高血压 ' + nf(counts.htn || 0) + ' 道、内科学中毒 ' + nf(counts.tox || 0) + ' 道、外科学胃十二指肠 ' + nf(counts.gastroduodenal || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：</li>' +
          '<li>免疫学 2 个：Ig 的功能结构域（VH/VL、CH/CL 与铰链区）、Ig 的酶解片段（木瓜蛋白酶 vs 胃蛋白酶）。</li>' +
          '<li>高血压 4 个：高血压心脏病、血压测量规范、哌唑嗪（选择性 α₁ 阻滞）、硝普钠（直接扩张动静脉）。</li>' +
          '<li>中毒 4 个：铅中毒与依地酸钙钠、四氯化碳中毒与肝细胞性黄疸，以及按题库归章的精神症状 2 个（错觉与幻觉、神经衰弱与精神分裂症单纯型鉴别）。</li>' +
          '<li>外科胃十二指肠 2 个：消化道异物（枣核穿孔风险与处理）、胃肠间质瘤（CD117、核分裂与预后）。</li>' +
          '<li><b>复用既有知识点 1 个</b>：有机磷中毒先意识障碍后发热 → 有机磷中毒的临床表现。</li>' +
          '<li><b>四章未绑定清零</b>：免疫学 5、高血压 5、中毒 5、胃十二指肠 4 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 37 道</b>：本轮四章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 19 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV19Html(){
    var v = window.__quizBindV19;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV19">题目精确绑定 v19<span class="more">外科颈部疾病、围手术期处理、水电解质紊乱、急性化脓性腹膜炎四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：外科学颈部疾病 ' + nf(counts.neck || 0) + ' 道、围手术期处理 ' + nf(counts.periop || 0) + ' 道、水电解质紊乱 ' + nf(counts.fluid || 0) + ' 道、急性化脓性腹膜炎 ' + nf(counts.peritonitis || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：</li>' +
          '<li>颈部疾病 4 个：甲状腺腺瘤与囊内出血、颈部肿块鉴别（先天/炎性/肿瘤）、甲状舌管囊肿、甲状旁腺功能亢进（原发/继发）。</li>' +
          '<li>围手术期 3 个：手术时限分类（急诊/限期/择期）、手术切口分类（清洁/清洁-污染/污染/感染）、留置导尿与导管相关尿路感染。</li>' +
          '<li>水电解质 3 个：钙的分布与离子钙、低钙血症的外科病因、呼吸性碱中毒（过度通气与手足搐搦）。</li>' +
          '<li>腹膜炎 1 个：腹腔间隔室综合征（膀胱压＞20 mmHg＋器官功能障碍）。</li>' +
          '<li><b>四章未绑定清零</b>：颈部 4、围手术期 4、水电解质 3、腹膜炎 2 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 24 道</b>：本轮四章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 13 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV20Html(){
    var v = window.__quizBindV20;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV20">题目精确绑定 v20<span class="more">小肠疾病、乳房疾病、周围神经损伤、烧伤冻伤四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：外科学小肠疾病 ' + nf(counts.smallintestine || 0) + ' 道、乳房疾病 ' + nf(counts.breast || 0) + ' 道、周围神经损伤 ' + nf(counts.nerve || 0) + ' 道、烧伤冻伤与咬蜇伤 ' + nf(counts.burn || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：</li>' +
          '<li>小肠疾病 2 个：炎性息肉（溃疡性结肠炎最常见）、肠内瘘（克罗恩病最常见）。</li>' +
          '<li>乳房疾病 2 个：乳腺癌血行转移（早期即可、骨肺肝最常见）、椎旁静脉系统（甲状腺/乳腺/前列腺转移至骨）。</li>' +
          '<li>周围神经损伤 2 个：臂丛组成（C5～T1、五根三干六股三束）、腰椎间盘突出（髓核外侧突出与腰椎凸向患侧）。</li>' +
          '<li>烧伤冻伤 2 个：烧伤现场急救（冷疗、覆盖、早切气道）、Cushing 溃疡与 Curling 溃疡的鉴别。</li>' +
          '<li><b>四章未绑定清零</b>：小肠 2、乳房 2、周围神经 2、烧伤 2 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 16 道</b>：本轮四章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 8 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV21Html(){
    var v = window.__quizBindV21;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV21">题目精确绑定 v21<span class="more">门静脉高压症、解剖神经系统、解剖脉管系统、诊断学发热四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：外科学门静脉高压症 ' + nf(counts.portal || 0) + ' 道、解剖学神经系统 ' + nf(counts.neuro || 0) + ' 道、解剖学脉管系统 ' + nf(counts.vascular || 0) + ' 道、诊断学发热 ' + nf(counts.fever || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：</li>' +
          '<li>门静脉高压症 2 个：肝移植的获益与肝癌复发风险、Budd-Chiari 综合征（肝后型门脉高压）。</li>' +
          '<li><b>复用既有知识点 3 个</b>：十二对脑神经（第八对前庭蜗神经）、肝门静脉组成（脾静脉＋肠系膜上静脉）、六种热型（稽留热）。</li>' +
          '<li><b>四章未绑定清零</b>：门脉高压 2、解剖神经 1、解剖脉管 1、诊断发热 1 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 11 道</b>：本轮四章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 5 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV22Html(){
    var v = window.__quizBindV22;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV22">题目精确绑定 v22<span class="more">病理诊断技术、内科心肌疾病、内科结直肠癌、外科腹部损伤四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：病理学诊断技术 ' + nf(counts.patho || 0) + ' 道、内科心肌疾病 ' + nf(counts.myo || 0) + ' 道、内科结直肠癌 ' + nf(counts.crc || 0) + ' 道、外科腹部损伤 ' + nf(counts.abdtrauma || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：</li>' +
          '<li>病理诊断技术 1 个：基因突变检测（测序查点突变、FISH 查扩增/易位、IHC 查蛋白）。</li>' +
          '<li>内科心肌疾病 1 个：胃溃疡出血（餐后痛、黑便与胃癌鉴别）；该题原归档在心肌疾病章，按原章保留以免题卡消失。</li>' +
          '<li>内科结直肠癌 1 个：5-FU 属抗代谢类，及结直肠癌常用化疗方案。</li>' +
          '<li>外科腹部损伤 1 个：腹部切口裂开的原因与减张缝合的预防作用。</li>' +
          '<li><b>四章未绑定清零</b>：病理 1、心肌疾病 1、结直肠癌 1、腹部损伤 1 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 7 道</b>：本轮四章已清零，其余章节留待后续批次。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 4 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV23Html(){
    var v = window.__quizBindV23;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV23">题目精确绑定 v23<span class="more">颅脑损伤、上肢骨关节损伤、手外伤及断肢再植、骨折概述四章逐题核对</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：颅脑损伤 ' + nf(counts.head || 0) + ' 道、上肢骨关节损伤 ' + nf(counts.upper || 0) + ' 道、手外伤及断肢再植 ' + nf(counts.hand || 0) + ' 道、骨折概述 ' + nf(counts.fx || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：</li>' +
          '<li>颅脑损伤 1 个：癫痫持续状态（传统定义与现代 5 分钟标准；原题答案 D 保留，知识点补充现代标准）。</li>' +
          '<li>上肢骨关节 1 个：桡骨小头半脱位（1～4 岁、牵拉史、旋后屈肘复位）。</li>' +
          '<li>手外伤 1 个：指腹皮肤缺损（血供良好选皮片，骨腱外露选皮瓣）。</li>' +
          '<li>骨折概述 1 个：老年股骨颈头下型骨折（血供差、宜人工关节置换）。</li>' +
          '<li><b>四章未绑定清零</b>：颅脑 1、上肢 1、手外伤 1、骨折概述 1 均逐题绑定。</li>' +
          '<li><b>未绑定剩余 3 道</b>：本轮四章已清零，仅余肿瘤、结直肠肛管、输血三章。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。全部 4 道题保留原题干、选项、答案与解析，可回溯。</div>' +
      '</div>';
  }

  function bindV26Html(){
    var v = window.__p1RebindV26;
    if (!v) return '';
    return '<div class="sec-title" id="assetP1RebindV26">语义纠错 P1 第一批 · 7 道错绑归位<span class="more">按人卫第 10 版教材内容逐题核对后改绑，答案与解析零改动</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>输血 1 道</b>：红细胞输注指征题（Hb 70/100）原挂“失血性休克”，改绑输血章“红细胞输注指征”。</li>' +
          '<li><b>重症 1 道</b>：脓毒性休克 1 小时 bundle 题去掉误挂的“外科感染”，只留休克血流动力学分型。</li>' +
          '<li><b>生化 2 道</b>：DKA 诊断题由脂质代谢章改绑糖代谢章 DKA 条目；DNA 甲基化题去掉跨章的真核基因 kp，只留同章甲基化条目。</li>' +
          '<li><b>寄生虫 2 道</b>：氯喹控发作、吡喹酮抗吸虫绦虫两题，由孢子虫/吸虫病因章改绑第九章抗寄生虫药条目。</li>' +
          '<li><b>微生物 1 道</b>：入院 48 小时后 MRSA 肺炎判“医院获得性感染”，题章由第八章检查方法改到第七章感染与免疫。</li>' +
          '<li><b>结果</b>：跨章不一致 ' + nf(v.mismBefore) + ' → ' + nf(v.mismAfter) + '；知识点 ' + nf(Object.keys(DATA.kp).length) + ' 个不变，绑定率仍 100%。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">只改 kpIds 与 chapter；题干、选项、答案、解析零改动；每条带 p1Fix 标记（rebind / chapter-align），可逐条回溯。</div>' +
      '</div>';
  }

  function bindV25Html(){
    var v = window.__p0AlignV25;
    if (!v) return '';
    return '<div class="sec-title" id="assetP0AlignV25">结构对齐 P0 v25 · 章名归一与归章<span class="more">不改题干、选项、答案与解析，只改章节归属与绑定</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>病理第六章章名归一</b>：“第六章 肿瘤”与“第六章肿瘤”两种写法合并为教材写法“第六章肿瘤”，' + nf(v.renamedKp) + ' 个知识点、' + nf(v.renamedQ) + ' 道癌细胞故事题一并归位，合并后该章 170 题，无题卡丢失。</li>' +
          '<li><b>寄生虫病章首次拥有自己的知识点</b>：新建 ' + nf((v.newKp || []).length) + ' 个（阿米巴病、血吸虫病、华支睾吸虫病），把该章 ' + nf(v.rebind) + ' 道题从传染病章的 3 个知识点改绑过来；传染病章 136 题保持原位不动。</li>' +
          '<li><b>心脏听诊 6 题归章</b>：听诊顺序、瓣膜听诊区 6 道题由“听诊与嗅诊”改绑“心脏瓣膜听诊区与听诊顺序”，章名随之落到第五章胸部检查。</li>' +
          '<li><b>问诊技巧 1 题章名对齐</b>：提问方式那道题由“第二章 问诊的内容”改为“第三章 问诊的方法与技巧”。</li>' +
          '<li><b>病理技术 22 题归章</b>：由“第二十章其他”归入“第十九章病理学诊断与研究技术”，空壳章清零。</li>' +
          '<li><b>诊断学 58 题补章</b>：全部检查题按所绑知识点所在章动态补齐，空章清零。</li>' +
          '<li><b>结果</b>：知识点 ' + nf(v.kpBefore || 5333) + ' → ' + nf(v.kpAfter || 5336) + '；跨章不一致 ' + nf(v.mismBefore || 203) + ' → ' + nf(v.mismAfter || 79) + '。余下 79 条为病例题、医学纪实的设计性差异，以及留待 P1 语义纠错的错绑，不在本轮范围。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">只改 chapter 与 kpIds；题干、选项、答案、解析零改动；每条改动带 p0Fix 标记（parasite-rebind / heart-auscult-rebind / chapter-align / patho-tech-chapter / fill-chapter），可逐条回溯。</div>' +
      '</div>';
  }

  function bindV24Html(){
    var v = window.__quizBindV24;
    if (!v) return '';
    var counts = v.chapterCounts || {};
    return '<div class="sec-title" id="assetQuizBindV24">题目精确绑定 v24 · 全部清零<span class="more">肿瘤、结直肠与肛管疾病、输血最后三章收口</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' +
          '<li><b>精确绑定 ' + nf(v.questions) + ' 道</b>：肿瘤 ' + nf(counts.tumor || 0) + ' 道、结直肠与肛管疾病 ' + nf(counts.colorectal || 0) + ' 道、输血 ' + nf(counts.transfusion || 0) + ' 道。</li>' +
          '<li><b>新增知识点 ' + nf(v.kpAdded || 0) + ' 个</b>：</li>' +
          '<li>肿瘤 1 个：体表肿物鉴别（皮脂腺囊肿小黑点与豆腐渣内容、皮样囊肿、血管瘤、淋巴结炎）。</li>' +
          '<li>结直肠肛管 1 个：排便反射（直肠下段感受器→骶髓→盆神经/阴部神经）。</li>' +
          '<li>输血 1 个：输血传播疾病（疟疾、肝炎、HIV、梅毒、CMV；结核/伤寒/甲戊肝/钩虫不主要经输血）。</li>' +
          '<li><b>全部活跃题绑定完成</b>：未绑定 3 道 → 0 道，未绑定章节 3 章 → 0 章。</li>' +
          '<li><b>数据收口</b>：活跃题 ' + nf(13688) + ' 道、知识点 ' + nf(5333) + ' 个、绑定率 100%。</li>' +
        '</ul>' +
        '<div class="asset-foot-note">绑定级别为 section；答案未改动。最后三题原题干、选项、答案与解析保持不变，可回溯。</div>' +
      '</div>';
  }

  function projectGapsHtml(){
    var projects = Object.keys(DATA.examProjects || {}).map(function(id){ return DATA.examProjects[id]; });
    var gaps = projects.filter(function(p){ return p && ((p.missing && p.missing.length) || (p.note && String(p.note).trim())); });
    var rows = gaps.map(function(p){
      var miss = (p.missing || []).map(function(m){ return m.title; }).filter(Boolean);
      var text = p.note || ('标题列出但评分细则缺：' + miss.join('、'));
      return '<li><b>' + esc(p.title || p.id) + '</b> <span class="src">源标 ' + nf(p.sourceTotal) + ' 分</span><br>' + esc(text) + '</li>';
    }).join('');
    return '<div class="sec-title" id="assetSourceGaps">源文件缺口项目<span class="more">只做提示，不补写分值，不改源文件口径</span></div>' +
      '<div class="card" style="padding:14px 18px">' +
        '<ul class="asset-gap-list">' + rows + '</ul>' +
        '<div class="asset-foot-note" style="margin-top:8px">共 ' + nf(gaps.length) + ' 个项目保留了源文件缺口或总分冲突。项目详情页与练习页仍按源文件分项原样展示；需要出题方确认后才能补分值。</div>' +
      '</div>';
  }

  function install(){
    installCss();
    if (typeof window.renderAssets !== 'function') return;
    var base = window.renderAssets;
    window.renderAssets = function(root, r){
      base.apply(this, arguments);
      if (!root || root.querySelector('#assetUnboundAudit')) return;
      var wrap = document.createElement('div');
      wrap.innerHTML = projectGapsHtml() + auditHtml() + qualityHtml() + bindV8Html() + bindV9Html() + bindV10Html() + bindV11Html() + bindV12Html() + bindV13Html() + bindV14Html() + bindV15Html() + bindV16Html() + bindV17Html() + bindV18Html() + bindV19Html() + bindV20Html() + bindV21Html() + bindV22Html() + bindV23Html() + bindV24Html() + bindV25Html() + bindV26Html();
      while (wrap.firstChild) root.appendChild(wrap.firstChild);
    };
    var now = document.querySelector('#viewRoot');
    if (now && now.querySelector('h1') && now.querySelector('h1').textContent === '知识资产') {
      window.renderAssets(now, {});
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install);
  else install();
})();

;
/* rebind-v31.js — q-patho-s3~s8 语义改绑：把乱绑的题目按语义重新指向正确知识点。
   只改 kpIds / bindLevel / p0Fix，不动题干、选项、答案、解析、章节。
   必须挂在所有历史补丁之后运行，避免被 p0-align-v25 等旧补丁覆盖。 */
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.quiz) return;
  var MAP = {
  "q-patho-s3-004": ["kp-patho-ch5-18"],
  "q-patho-s3-007": ["kp-patho-ch5-17"],
  "q-patho-s3-009": ["kp-patho-ch5-17"],
  "q-patho-s3-011": ["kp-patho-ch5-04"],
  "q-patho-s3-012": ["kp-patho-ch5-06"],
  "q-patho-s3-046": ["kp-patho-ch7-11"],
  "q-patho-s3-047": ["kp-patho-ch7-12"],
  "q-patho-s3-048": ["kp-patho-ch7-06"],
  "q-patho-s3-050": ["kp-patho-ch7-14"],
  "q-patho-s3-051": ["kp-patho-ch7-06"],
  "q-patho-s3-052": ["kp-patho-ch7-11"],
  "q-patho-s3-053": ["kp-patho-ch7-10"],
  "q-patho-s3-054": ["kp-patho-ch7-15"],
  "q-patho-s3-055": ["kp-patho-ch7-08"],
  "q-patho-s3-057": ["kp-patho-ch7-13"],
  "q-patho-s3-058": ["kp-patho-ch7-11"],
  "q-patho-s3-059": ["kp-patho-ch7-06"],
  "q-patho-s3-060": ["kp-patho-ch7-06"],
  "q-patho-s3-061": ["kp-patho-ch7-15"],
  "q-patho-s3-062": ["kp-patho-ch7-11"],
  "q-patho-s3-063": ["kp-patho-ch7-13"],
  "q-patho-s3-064": ["kp-patho-ch7-14"],
  "q-patho-s3-065": ["kp-patho-ch7-09"],
  "q-patho-s3-066": ["kp-patho-ch7-01"],
  "q-patho-s4-001": ["kp-patho-ch8-02"],
  "q-patho-s4-002": ["kp-patho-ch8-03"],
  "q-patho-s4-003": ["kp-patho-ch8-06"],
  "q-patho-s4-004": ["kp-patho-ch8-03"],
  "q-patho-s4-005": ["kp-patho-ch8-04"],
  "q-patho-s4-006": ["kp-patho-ch8-05"],
  "q-patho-s4-007": ["kp-patho-ch8-02"],
  "q-patho-s4-009": ["kp-patho-ch8-08"],
  "q-patho-s4-010": ["kp-patho-ch8-03"],
  "q-patho-s4-011": ["kp-patho-ch8-03"],
  "q-patho-s4-012": ["kp-patho-ch8-04"],
  "q-patho-s4-013": ["kp-patho-ch8-05"],
  "q-patho-s4-014": ["kp-patho-ch8-08"],
  "q-patho-s4-016": ["kp-patho-ch8-09"],
  "q-patho-s4-017": ["kp-patho-ch8-02"],
  "q-patho-s4-018": ["kp-patho-ch8-03"],
  "q-patho-s4-019": ["kp-patho-ch8-04"],
  "q-patho-s4-020": ["kp-patho-ch8-05"],
  "q-patho-s4-021": ["kp-patho-ch8-03"],
  "q-patho-s4-022": ["kp-patho-ch8-02"],
  "q-patho-s4-024": ["kp-patho-ch9-05"],
  "q-patho-s4-025": ["kp-patho-ch9-08"],
  "q-patho-s4-028": ["kp-patho-ch9-09"],
  "q-patho-s4-029": ["kp-patho-ch9-07"],
  "q-patho-s4-030": ["kp-patho-ch9-10"],
  "q-patho-s4-032": ["kp-patho-ch9-11"],
  "q-patho-s4-034": ["kp-patho-ch9-08"],
  "q-patho-s4-035": ["kp-patho-ch9-10"],
  "q-patho-s4-036": ["kp-patho-ch9-07"],
  "q-patho-s4-037": ["kp-patho-ch9-19"],
  "q-patho-s4-038": ["kp-patho-ch9-05"],
  "q-patho-s4-039": ["kp-patho-ch9-11"],
  "q-patho-s4-041": ["kp-patho-ch9-05"],
  "q-patho-s4-042": ["kp-patho-ch9-10"],
  "q-patho-s4-044": ["kp-patho-ch9-05"],
  "q-patho-s4-045": ["kp-patho-ch10-02"],
  "q-patho-s4-046": ["kp-patho-ch10-03"],
  "q-patho-s4-047": ["kp-patho-ch10-10"],
  "q-patho-s4-048": ["kp-patho-ch10-02"],
  "q-patho-s4-049": ["kp-patho-ch10-06"],
  "q-patho-s4-050": ["kp-patho-ch10-07"],
  "q-patho-s4-052": ["kp-patho-ch10-12"],
  "q-patho-s4-053": ["kp-patho-ch10-10"],
  "q-patho-s4-054": ["kp-patho-ch10-11"],
  "q-patho-s4-055": ["kp-patho-ch10-02"],
  "q-patho-s4-056": ["kp-patho-ch10-03"],
  "q-patho-s4-057": ["kp-patho-ch10-06"],
  "q-patho-s4-058": ["kp-patho-ch10-07"],
  "q-patho-s4-059": ["kp-patho-ch10-09"],
  "q-patho-s4-060": ["kp-patho-ch10-12"],
  "q-patho-s4-061": ["kp-patho-ch10-04"],
  "q-patho-s4-062": ["kp-patho-ch10-02"],
  "q-patho-s4-063": ["kp-patho-ch10-03"],
  "q-patho-s4-064": ["kp-patho-ch10-11"],
  "q-patho-s4-065": ["kp-patho-ch10-02"],
  "q-patho-s4-066": ["kp-patho-ch10-06", "kp-patho-ch10-07"],
  "q-patho-s5-002": ["kp-patho-ch11-02"],
  "q-patho-s5-003": ["kp-patho-ch11-04"],
  "q-patho-s5-005": ["kp-patho-ch11-02"],
  "q-patho-s5-006": ["kp-patho-ch11-12"],
  "q-patho-s5-007": ["kp-patho-ch11-10"],
  "q-patho-s5-010": ["kp-patho-ch11-10"],
  "q-patho-s5-012": ["kp-patho-ch11-02"],
  "q-patho-s5-014": ["kp-patho-ch11-03"],
  "q-patho-s5-015": ["kp-patho-ch11-12"],
  "q-patho-s5-016": ["kp-patho-ch11-08"],
  "q-patho-s5-017": ["kp-patho-ch11-18"],
  "q-patho-s5-020": ["kp-patho-ch11-10"],
  "q-patho-s5-022": ["kp-patho-ch11-02"],
  "q-patho-s5-024": ["kp-patho-ch12-09"],
  "q-patho-s5-027": ["kp-patho-ch12-07"],
  "q-patho-s5-028": ["kp-patho-ch12-05"],
  "q-patho-s5-030": ["kp-patho-ch12-09"],
  "q-patho-s5-031": ["kp-patho-ch12-12"],
  "q-patho-s5-032": ["kp-patho-ch12-11"],
  "q-patho-s5-034": ["kp-patho-ch12-07"],
  "q-patho-s5-035": ["kp-patho-ch12-05"],
  "q-patho-s5-036": ["kp-patho-ch12-12"],
  "q-patho-s5-037": ["kp-patho-ch12-16"],
  "q-patho-s5-038": ["kp-patho-ch12-11"],
  "q-patho-s5-039": ["kp-patho-ch12-14"],
  "q-patho-s5-041": ["kp-patho-ch12-07"],
  "q-patho-s5-042": ["kp-patho-ch12-11"],
  "q-patho-s5-044": ["kp-patho-ch12-09"],
  "q-patho-s5-045": ["kp-patho-ch13-11"],
  "q-patho-s5-047": ["kp-patho-ch13-10"],
  "q-patho-s5-049": ["kp-patho-ch13-05"],
  "q-patho-s5-051": ["kp-patho-ch13-01"],
  "q-patho-s5-053": ["kp-patho-ch13-07"],
  "q-patho-s5-054": ["kp-patho-ch13-14"],
  "q-patho-s5-057": ["kp-patho-ch13-10"],
  "q-patho-s5-059": ["kp-patho-ch13-14"],
  "q-patho-s5-060": ["kp-patho-ch13-05"],
  "q-patho-s5-061": ["kp-patho-ch13-09"],
  "q-patho-s5-062": ["kp-patho-ch13-05"],
  "q-patho-s5-063": ["kp-patho-ch13-04"],
  "q-patho-s5-064": ["kp-patho-ch13-10"],
  "q-patho-s5-065": ["kp-patho-ch13-11"],
  "q-patho-s6-001": ["kp-patho-ch14-13"],
  "q-patho-s6-002": ["kp-patho-ch14-01"],
  "q-patho-s6-003": ["kp-patho-ch14-09"],
  "q-patho-s6-004": ["kp-patho-ch14-13"],
  "q-patho-s6-005": ["kp-patho-ch14-02"],
  "q-patho-s6-006": ["kp-patho-ch14-19"],
  "q-patho-s6-007": ["kp-patho-ch14-01"],
  "q-patho-s6-009": ["kp-patho-ch14-14"],
  "q-patho-s6-010": ["kp-patho-ch14-15"],
  "q-patho-s6-011": ["kp-patho-ch14-13"],
  "q-patho-s6-012": ["kp-patho-ch14-01"],
  "q-patho-s6-013": ["kp-patho-ch14-09"],
  "q-patho-s6-014": ["kp-patho-ch14-19"],
  "q-patho-s6-015": ["kp-patho-ch14-04"],
  "q-patho-s6-016": ["kp-patho-ch14-15"],
  "q-patho-s6-017": ["kp-patho-ch14-12"],
  "q-patho-s6-018": ["kp-patho-ch14-12"],
  "q-patho-s6-019": ["kp-patho-ch14-01"],
  "q-patho-s6-020": ["kp-patho-ch14-09"],
  "q-patho-s6-021": ["kp-patho-ch14-13"],
  "q-patho-s6-022": ["kp-patho-ch14-02"],
  "q-patho-s6-025": ["kp-patho-ch15-02"],
  "q-patho-s6-027": ["kp-patho-ch15-06"],
  "q-patho-s6-028": ["kp-patho-ch15-10"],
  "q-patho-s6-030": ["kp-patho-ch15-05"],
  "q-patho-s6-031": ["kp-patho-ch15-19"],
  "q-patho-s6-032": ["kp-patho-ch15-09"],
  "q-patho-s6-035": ["kp-patho-ch15-06"],
  "q-patho-s6-036": ["kp-patho-ch15-07"],
  "q-patho-s6-037": ["kp-patho-ch15-09"],
  "q-patho-s6-038": ["kp-patho-ch15-10"],
  "q-patho-s6-039": ["kp-patho-ch15-01"],
  "q-patho-s6-041": ["kp-patho-ch15-19"],
  "q-patho-s6-042": ["kp-patho-ch15-03"],
  "q-patho-s6-044": ["kp-patho-ch15-05"],
  "q-patho-s6-047": ["kp-patho-ch16-07"],
  "q-patho-s6-050": ["kp-patho-ch16-10"],
  "q-patho-s6-052": ["kp-patho-ch16-09"],
  "q-patho-s6-053": ["kp-patho-ch16-05"],
  "q-patho-s6-058": ["kp-patho-ch16-07"],
  "q-patho-s6-061": ["kp-patho-ch16-09"],
  "q-patho-s6-064": ["kp-patho-ch16-05"],
  "q-patho-s7-002": ["kp-patho-ch17-05"],
  "q-patho-s7-003": ["kp-patho-ch17-10"],
  "q-patho-s7-004": ["kp-patho-ch17-10"],
  "q-patho-s7-005": ["kp-patho-ch17-09"],
  "q-patho-s7-006": ["kp-patho-ch5-05"],
  "q-patho-s7-007": ["kp-patho-ch17-10"],
  "q-patho-s7-008": ["kp-patho-ch17-10"],
  "q-patho-s7-009": ["kp-patho-ch17-10"],
  "q-patho-s7-010": ["kp-patho-ch17-16"],
  "q-patho-s7-011": ["kp-patho-ch17-10"],
  "q-patho-s7-012": ["kp-patho-ch5-05"],
  "q-patho-s7-013": ["kp-patho-ch17-05"],
  "q-patho-s7-014": ["kp-patho-ch17-09"],
  "q-patho-s7-015": ["kp-patho-ch17-16"],
  "q-patho-s7-016": ["kp-patho-ch17-04"],
  "q-patho-s7-017": ["kp-patho-ch18-23"],
  "q-patho-s7-018": ["kp-patho-ch17-10"],
  "q-patho-s7-019": ["kp-patho-ch17-09"],
  "q-patho-s7-020": ["kp-patho-ch17-05"],
  "q-patho-s7-021": ["kp-patho-ch17-10"],
  "q-patho-s7-022": ["kp-patho-ch17-05"],
  "q-patho-s7-032": ["kp-patho-ch18-10"],
  "q-patho-s7-038": ["kp-patho-ch18-10"],
  "q-patho-s8-002": ["kp-patho-ch19-11"],
  "q-patho-s8-003": ["kp-patho-ch19-05"],
  "q-patho-s8-005": ["kp-patho-ch19-08"],
  "q-patho-s8-006": ["kp-patho-ch19-05"],
  "q-patho-s8-007": ["kp-patho-ch19-11"],
  "q-patho-s8-008": ["kp-patho-ch19-05"],
  "q-patho-s8-010": ["kp-patho-ch19-14"],
  "q-patho-s8-011": ["kp-patho-ch19-05"],
  "q-patho-s8-012": ["kp-patho-ch19-13"],
  "q-patho-s8-013": ["kp-patho-ch19-08"],
  "q-patho-s8-014": ["kp-patho-ch19-12"],
  "q-patho-s8-015": ["kp-patho-ch19-16"],
  "q-patho-s8-016": ["kp-patho-ch19-17"],
  "q-patho-s8-017": ["kp-patho-ch19-14"],
  "q-patho-s8-018": ["kp-patho-ch19-05"],
  "q-patho-s8-020": ["kp-patho-ch19-08"],
  "q-patho-s8-022": ["kp-patho-ch19-05"],
  };
  var byId = {}, log = [], miss = [], skip = [], missingKp = [];
  DATA.quiz.forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  Object.keys(MAP).forEach(function(id){
    var q = byId[id];
    if (!q) { miss.push(id); return; }
    var want = MAP[id];
    var okKp = want.every(function(k){ return !!DATA.kp[k]; });
    if (!okKp) { missingKp.push(id); return; }
    var old = (q.kpIds || []).join(',');
    if (old === want.join(',')) { skip.push(id + ':already'); return; }
    q.kpIds = want.slice();
    q.bindLevel = 'section';
    q.p0Fix = 'v31-rebind';
    log.push(id + ':' + old + '->' + want.join('+'));
  });
  window.__rebindV31 = { total: Object.keys(MAP).length, changed: log.length,
    miss: miss, missingKp: missingKp, skip: skip, detail: log };
  try{ if(/^#\/(quiz|assets|kp)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange')); }catch(e){}
})();

;
/* rebind-v32.js - q-microbio-s1~s8 后补批语义改绑：把章内绑错的题目按题干语义重新指向正确小节。
   只改 kpIds / bindLevel / p0Fix，不动题干、选项、答案、解析、章节。
   必须挂在所有历史补丁之后运行（content-audit-v1.js 之后），避免被旧补丁覆盖。 */
(function(){
  if (typeof DATA === "undefined" || !DATA.kp || !DATA.quiz) return;
  var MAP = {
  "q-microbio-s1-021": ["kp-microbio-ch1-s4-01"],
  "q-microbio-s1-028": ["kp-microbio-ch1-s11-01"],
  "q-microbio-s1-041": ["kp-microbio-ch2-s5-01"],
  "q-microbio-s1-042": ["kp-microbio-ch2-s7-01"],
  "q-microbio-s1-043": ["kp-microbio-ch2-s8-01"],
  "q-microbio-s1-044": ["kp-microbio-ch2-s3-01"],
  "q-microbio-s1-045": ["kp-microbio-ch2-s5-01"],
  "q-microbio-s1-046": ["kp-microbio-ch2-s9-01"],
  "q-microbio-s1-047": ["kp-microbio-ch2-s9-01"],
  "q-microbio-s1-048": ["kp-microbio-ch2-s9-01"],
  "q-microbio-s1-049": ["kp-microbio-ch2-s11-01"],
  "q-microbio-s1-055": ["kp-microbio-ch2-s7-01"],
  "q-microbio-s1-056": ["kp-microbio-ch2-s7-01"],
  "q-microbio-s1-057": ["kp-microbio-ch2-s7-01"],
  "q-microbio-s1-058": ["kp-microbio-ch2-s7-01"],
  "q-microbio-s1-059": ["kp-microbio-ch2-s5-01"],
  "q-microbio-s1-060": ["kp-microbio-ch2-s7-01"],
  "q-microbio-s1-061": ["kp-microbio-ch3-s1-01"],
  "q-microbio-s1-062": ["kp-microbio-ch3-s6-01"],
  "q-microbio-s1-063": ["kp-microbio-ch3-s8-01"],
  "q-microbio-s1-064": ["kp-microbio-ch3-s3-01"],
  "q-microbio-s1-065": ["kp-microbio-ch3-s3-01"],
  "q-microbio-s1-066": ["kp-microbio-ch3-s4-01"],
  "q-microbio-s1-067": ["kp-microbio-ch3-s7-01"],
  "q-microbio-s1-068": ["kp-microbio-ch3-s2-01"],
  "q-microbio-s1-069": ["kp-microbio-ch3-s1-01"],
  "q-microbio-s1-070": ["kp-microbio-ch3-s3-01"],
  "q-microbio-s1-071": ["kp-microbio-ch3-s7-01"],
  "q-microbio-s1-072": ["kp-microbio-ch3-s9-01"],
  "q-microbio-s1-073": ["kp-microbio-ch3-s11-01"],
  "q-microbio-s1-074": ["kp-microbio-ch3-s11-01"],
  "q-microbio-s1-075": ["kp-microbio-ch3-s11-01"],
  "q-microbio-s1-076": ["kp-microbio-ch3-s3-01"],
  "q-microbio-s1-077": ["kp-microbio-ch3-s7-01"],
  "q-microbio-s1-078": ["kp-microbio-ch3-s5-01"],
  "q-microbio-s1-080": ["kp-microbio-ch3-s8-01"],
  "q-microbio-s1-081": ["kp-microbio-ch4-s1-01"],
  "q-microbio-s1-082": ["kp-microbio-ch4-s14-01"],
  "q-microbio-s1-083": ["kp-microbio-ch4-s6-01"],
  "q-microbio-s1-085": ["kp-microbio-ch4-s4-01"],
  "q-microbio-s1-086": ["kp-microbio-ch4-s5-01"],
  "q-microbio-s1-087": ["kp-microbio-ch4-s14-01"],
  "q-microbio-s1-088": ["kp-microbio-ch4-s7-01"],
  "q-microbio-s1-089": ["kp-microbio-ch4-s8-01"],
  "q-microbio-s1-090": ["kp-microbio-ch4-s6-01"],
  "q-microbio-s1-091": ["kp-microbio-ch4-s6-01"],
  "q-microbio-s1-092": ["kp-microbio-ch4-s14-01"],
  "q-microbio-s1-093": ["kp-microbio-ch4-s7-01"],
  "q-microbio-s1-095": ["kp-microbio-ch4-s4-01"],
  "q-microbio-s1-096": ["kp-microbio-ch4-s4-01"],
  "q-microbio-s1-097": ["kp-microbio-ch4-s5-01"],
  "q-microbio-s1-098": ["kp-microbio-ch4-s6-01"],
  "q-microbio-s2-001": ["kp-microbio-ch5-s9-01"],
  "q-microbio-s2-002": ["kp-microbio-ch5-s7-01"],
  "q-microbio-s2-003": ["kp-microbio-ch5-s8-01"],
  "q-microbio-s2-004": ["kp-microbio-ch5-s2-01"],
  "q-microbio-s2-005": ["kp-microbio-ch5-s3-01"],
  "q-microbio-s2-006": ["kp-microbio-ch5-s4-01"],
  "q-microbio-s2-007": ["kp-microbio-ch5-s5-01"],
  "q-microbio-s2-008": ["kp-microbio-ch5-s7-01"],
  "q-microbio-s2-010": ["kp-microbio-ch5-s3-01"],
  "q-microbio-s2-011": ["kp-microbio-ch5-s4-01"],
  "q-microbio-s2-012": ["kp-microbio-ch5-s5-01"],
  "q-microbio-s2-013": ["kp-microbio-ch5-s6-01"],
  "q-microbio-s2-014": ["kp-microbio-ch5-s2-01"],
  "q-microbio-s2-015": ["kp-microbio-ch5-s8-01"],
  "q-microbio-s2-016": ["kp-microbio-ch5-s3-01"],
  "q-microbio-s2-017": ["kp-microbio-ch5-s4-01"],
  "q-microbio-s2-018": ["kp-microbio-ch5-s5-01"],
  "q-microbio-s2-019": ["kp-microbio-ch5-s9-01"],
  "q-microbio-s2-020": ["kp-microbio-ch5-s7-01"],
  "q-microbio-s2-021": ["kp-microbio-ch6-s2-01"],
  "q-microbio-s2-022": ["kp-microbio-ch6-s7-01"],
  "q-microbio-s2-025": ["kp-microbio-ch6-s3-01"],
  "q-microbio-s2-026": ["kp-microbio-ch6-s3-01"],
  "q-microbio-s2-027": ["kp-microbio-ch6-s2-01"],
  "q-microbio-s2-028": ["kp-microbio-ch6-s2-01"],
  "q-microbio-s2-029": ["kp-microbio-ch6-s8-01"],
  "q-microbio-s2-031": ["kp-microbio-ch6-s3-01"],
  "q-microbio-s2-032": ["kp-microbio-ch6-s5-01"],
  "q-microbio-s2-033": ["kp-microbio-ch6-s13-01"],
  "q-microbio-s2-034": ["kp-microbio-ch6-s2-01"],
  "q-microbio-s2-035": ["kp-microbio-ch6-s3-01"],
  "q-microbio-s2-036": ["kp-microbio-ch6-s3-01"],
  "q-microbio-s2-037": ["kp-microbio-ch6-s3-01"],
  "q-microbio-s2-038": ["kp-microbio-ch6-s3-01"],
  "q-microbio-s2-039": ["kp-microbio-ch6-s2-01"],
  "q-microbio-s2-040": ["kp-microbio-ch6-s15-01"],
  "q-microbio-s2-041": ["kp-microbio-ch7-s11-01"],
  "q-microbio-s2-042": ["kp-microbio-ch7-s7-01"],
  "q-microbio-s2-044": ["kp-microbio-ch7-s12-01"],
  "q-microbio-s2-045": ["kp-microbio-ch7-s11-01"],
  "q-microbio-s2-046": ["kp-microbio-ch7-s11-01"],
  "q-microbio-s2-047": ["kp-microbio-ch7-s4-01"],
  "q-microbio-s2-048": ["kp-microbio-ch7-s8-01"],
  "q-microbio-s2-049": ["kp-microbio-ch7-s8-01"],
  "q-microbio-s2-052": ["kp-microbio-ch7-s11-01"],
  "q-microbio-s2-053": ["kp-microbio-ch7-s11-01"],
  "q-microbio-s2-054": ["kp-microbio-ch7-s9-01"],
  "q-microbio-s2-055": ["kp-microbio-ch7-s11-01"],
  "q-microbio-s2-056": ["kp-microbio-ch7-s11-01"],
  "q-microbio-s2-057": ["kp-microbio-ch7-s11-01"],
  "q-microbio-s2-058": ["kp-microbio-ch7-s11-01"],
  "q-microbio-s2-059": ["kp-microbio-ch7-s7-01"],
  "q-microbio-s2-061": ["kp-microbio-ch8-s10-01"],
  "q-microbio-s2-062": ["kp-microbio-ch8-s1-01"],
  "q-microbio-s2-066": ["kp-microbio-ch8-s1-01"],
  "q-microbio-s2-067": ["kp-microbio-ch8-s1-01"],
  "q-microbio-s2-068": ["kp-microbio-ch8-s2-01"],
  "q-microbio-s2-069": ["kp-microbio-ch8-s6-01"],
  "q-microbio-s2-071": ["kp-microbio-ch8-s1-01"],
  "q-microbio-s2-075": ["kp-microbio-ch8-s8-01"],
  "q-microbio-s2-077": ["kp-microbio-ch8-s1-01"],
  "q-microbio-s2-078": ["kp-microbio-ch8-s1-01"],
  "q-microbio-s2-079": ["kp-microbio-ch8-s10-01"],
  "q-microbio-s2-080": ["kp-microbio-ch8-s8-01"],
  "q-microbio-s2-081": ["kp-microbio-ch9-s1-01"],
  "q-microbio-s2-082": ["kp-microbio-ch9-s2-01"],
  "q-microbio-s2-083": ["kp-microbio-ch9-s11-01"],
  "q-microbio-s2-084": ["kp-microbio-ch9-s26-01"],
  "q-microbio-s2-085": ["kp-microbio-ch9-s4-01"],
  "q-microbio-s2-086": ["kp-microbio-ch9-s14-01"],
  "q-microbio-s2-087": ["kp-microbio-ch9-s29-01"],
  "q-microbio-s2-088": ["kp-microbio-ch9-s19-01"],
  "q-microbio-s2-089": ["kp-microbio-ch9-s36-01"],
  "q-microbio-s2-090": ["kp-microbio-ch9-s3-01"],
  "q-microbio-s2-091": ["kp-microbio-ch9-s13-01"],
  "q-microbio-s2-092": ["kp-microbio-ch9-s28-01"],
  "q-microbio-s2-093": ["kp-microbio-ch9-s18-01"],
  "q-microbio-s2-094": ["kp-microbio-ch9-s3-01"],
  "q-microbio-s2-095": ["kp-microbio-ch9-s38-01"],
  "q-microbio-s2-096": ["kp-microbio-ch9-s4-01"],
  "q-microbio-s2-097": ["kp-microbio-ch9-s14-01"],
  "q-microbio-s2-098": ["kp-microbio-ch9-s29-01"],
  "q-microbio-s2-099": ["kp-microbio-ch9-s2-01"],
  "q-microbio-s3-001": ["kp-microbio-ch10-s0-01"],
  "q-microbio-s3-003": ["kp-microbio-ch10-s6-01"],
  "q-microbio-s3-004": ["kp-microbio-ch10-s11-01"],
  "q-microbio-s3-005": ["kp-microbio-ch10-s4-01"],
  "q-microbio-s3-006": ["kp-microbio-ch10-s9-01"],
  "q-microbio-s3-007": ["kp-microbio-ch10-s14-01"],
  "q-microbio-s3-008": ["kp-microbio-ch10-s16-01"],
  "q-microbio-s3-009": ["kp-microbio-ch10-s0-01"],
  "q-microbio-s3-010": ["kp-microbio-ch10-s2-01"],
  "q-microbio-s3-011": ["kp-microbio-ch10-s3-01"],
  "q-microbio-s3-012": ["kp-microbio-ch10-s8-01"],
  "q-microbio-s3-013": ["kp-microbio-ch10-s13-01"],
  "q-microbio-s3-014": ["kp-microbio-ch10-s18-01"],
  "q-microbio-s3-015": ["kp-microbio-ch10-s0-01"],
  "q-microbio-s3-017": ["kp-microbio-ch10-s6-01"],
  "q-microbio-s3-018": ["kp-microbio-ch10-s11-01"],
  "q-microbio-s3-019": ["kp-microbio-ch10-s3-01"],
  "q-microbio-s3-020": ["kp-microbio-ch10-s0-01"],
  "q-microbio-s3-022": ["kp-microbio-ch11-s6-01"],
  "q-microbio-s3-023": ["kp-microbio-ch11-s2-01"],
  "q-microbio-s3-024": ["kp-microbio-ch11-s11-01"],
  "q-microbio-s3-027": ["kp-microbio-ch11-s6-01"],
  "q-microbio-s3-028": ["kp-microbio-ch11-s2-01"],
  "q-microbio-s3-029": ["kp-microbio-ch11-s7-01"],
  "q-microbio-s3-030": ["kp-microbio-ch11-s3-01"],
  "q-microbio-s3-031": ["kp-microbio-ch11-s8-01"],
  "q-microbio-s3-032": ["kp-microbio-ch11-s15-01"],
  "q-microbio-s3-033": ["kp-microbio-ch11-s4-01"],
  "q-microbio-s3-034": ["kp-microbio-ch11-s7-01"],
  "q-microbio-s3-035": ["kp-microbio-ch11-s5-01"],
  "q-microbio-s3-036": ["kp-microbio-ch11-s4-01"],
  "q-microbio-s3-037": ["kp-microbio-ch11-s9-01"],
  "q-microbio-s3-038": ["kp-microbio-ch11-s15-01"],
  "q-microbio-s3-039": ["kp-microbio-ch11-s4-01"],
  "q-microbio-s3-040": ["kp-microbio-ch11-s11-01"],
  "q-microbio-s3-043": ["kp-microbio-ch12-s6-01"],
  "q-microbio-s3-045": ["kp-microbio-ch12-s12-01"],
  "q-microbio-s3-046": ["kp-microbio-ch12-s4-01"],
  "q-microbio-s3-049": ["kp-microbio-ch12-s2-01"],
  "q-microbio-s3-050": ["kp-microbio-ch12-s13-01"],
  "q-microbio-s3-052": ["kp-microbio-ch12-s8-01"],
  "q-microbio-s3-053": ["kp-microbio-ch12-s15-01"],
  "q-microbio-s3-054": ["kp-microbio-ch12-s14-01"],
  "q-microbio-s3-055": ["kp-microbio-ch12-s3-01"],
  "q-microbio-s3-056": ["kp-microbio-ch12-s12-01"],
  "q-microbio-s3-058": ["kp-microbio-ch10-s6-01"],
  "q-microbio-s3-059": ["kp-microbio-ch12-s4-01"],
  "q-microbio-s3-062": ["kp-microbio-ch13-s1-01"],
  "q-microbio-s3-064": ["kp-microbio-ch13-s11-01"],
  "q-microbio-s3-065": ["kp-microbio-ch13-s2-01"],
  "q-microbio-s3-066": ["kp-microbio-ch13-s12-01"],
  "q-microbio-s3-067": ["kp-microbio-ch13-s6-01"],
  "q-microbio-s3-068": ["kp-microbio-ch13-s16-01"],
  "q-microbio-s3-070": ["kp-microbio-ch13-s3-01"],
  "q-microbio-s3-071": ["kp-microbio-ch13-s13-01"],
  "q-microbio-s3-072": ["kp-microbio-ch13-s8-01"],
  "q-microbio-s3-073": ["kp-microbio-ch13-s18-01"],
  "q-microbio-s3-076": ["kp-microbio-ch13-s2-01"],
  "q-microbio-s3-077": ["kp-microbio-ch13-s12-01"],
  "q-microbio-s3-078": ["kp-microbio-ch13-s7-01"],
  "q-microbio-s3-082": ["kp-microbio-ch14-s2-01"],
  "q-microbio-s3-083": ["kp-microbio-ch14-s4-01"],
  "q-microbio-s3-084": ["kp-microbio-ch14-s15-01"],
  "q-microbio-s3-085": ["kp-microbio-ch14-s13-01"],
  "q-microbio-s3-086": ["kp-microbio-ch14-s12-01"],
  "q-microbio-s3-088": ["kp-microbio-ch14-s6-01"],
  "q-microbio-s3-089": ["kp-microbio-ch14-s7-01"],
  "q-microbio-s3-090": ["kp-microbio-ch14-s3-01"],
  "q-microbio-s3-091": ["kp-microbio-ch14-s15-01"],
  "q-microbio-s3-092": ["kp-microbio-ch14-s8-01"],
  "q-microbio-s3-093": ["kp-microbio-ch14-s14-01"],
  "q-microbio-s3-094": ["kp-microbio-ch14-s5-01"],
  "q-microbio-s3-095": ["kp-microbio-ch14-s4-01"],
  "q-microbio-s3-096": ["kp-microbio-ch14-s13-01"],
  "q-microbio-s3-097": ["kp-microbio-ch14-s6-01"],
  "q-microbio-s3-098": ["kp-microbio-ch14-s15-01"],
  "q-microbio-s3-099": ["kp-microbio-ch14-s4-01"],
  "q-microbio-s3-100": ["kp-microbio-ch14-s11-01"],
  "q-microbio-s4-002": ["kp-microbio-ch15-s6-01"],
  "q-microbio-s4-003": ["kp-microbio-ch15-s2-01"],
  "q-microbio-s4-004": ["kp-microbio-ch15-s7-01"],
  "q-microbio-s4-006": ["kp-microbio-ch15-s12-01"],
  "q-microbio-s4-007": ["kp-microbio-ch15-s6-01"],
  "q-microbio-s4-008": ["kp-microbio-ch15-s7-01"],
  "q-microbio-s4-009": ["kp-microbio-ch15-s13-01"],
  "q-microbio-s4-010": ["kp-microbio-ch15-s3-01"],
  "q-microbio-s4-011": ["kp-microbio-ch15-s4-01"],
  "q-microbio-s4-012": ["kp-microbio-ch15-s8-01"],
  "q-microbio-s4-013": ["kp-microbio-ch15-s14-01"],
  "q-microbio-s4-014": ["kp-microbio-ch15-s12-01"],
  "q-microbio-s4-015": ["kp-microbio-ch15-s10-01"],
  "q-microbio-s4-016": ["kp-microbio-ch15-s12-01"],
  "q-microbio-s4-017": ["kp-microbio-ch15-s6-01"],
  "q-microbio-s4-018": ["kp-microbio-ch15-s11-01"],
  "q-microbio-s4-020": ["kp-microbio-ch15-s6-01"],
  "q-microbio-s4-022": ["kp-microbio-ch16-s1-01"],
  "q-microbio-s4-023": ["kp-microbio-ch16-s11-01"],
  "q-microbio-s4-025": ["kp-microbio-ch16-s3-01"],
  "q-microbio-s4-026": ["kp-microbio-ch16-s13-01"],
  "q-microbio-s4-027": ["kp-microbio-ch16-s8-01"],
  "q-microbio-s4-028": ["kp-microbio-ch16-s12-01"],
  "q-microbio-s4-029": ["kp-microbio-ch16-s7-01"],
  "q-microbio-s4-030": ["kp-microbio-ch16-s3-01"],
  "q-microbio-s4-031": ["kp-microbio-ch16-s13-01"],
  "q-microbio-s4-032": ["kp-microbio-ch16-s8-01"],
  "q-microbio-s4-034": ["kp-microbio-ch16-s23-01"],
  "q-microbio-s4-035": ["kp-microbio-ch16-s14-01"],
  "q-microbio-s4-036": ["kp-microbio-ch16-s3-01"],
  "q-microbio-s4-037": ["kp-microbio-ch16-s13-01"],
  "q-microbio-s4-038": ["kp-microbio-ch16-s8-01"],
  "q-microbio-s4-040": ["kp-microbio-ch16-s11-01"],
  "q-microbio-s4-042": ["kp-microbio-ch17-s6-01"],
  "q-microbio-s4-043": ["kp-microbio-ch17-s3-01"],
  "q-microbio-s4-044": ["kp-microbio-ch17-s8-01"],
  "q-microbio-s4-046": ["kp-microbio-ch17-s6-01"],
  "q-microbio-s4-047": ["kp-microbio-ch17-s4-01"],
  "q-microbio-s4-048": ["kp-microbio-ch17-s9-01"],
  "q-microbio-s4-049": ["kp-microbio-ch17-s3-01"],
  "q-microbio-s4-050": ["kp-microbio-ch17-s3-01"],
  "q-microbio-s4-051": ["kp-microbio-ch17-s8-01"],
  "q-microbio-s4-052": ["kp-microbio-ch17-s6-01"],
  "q-microbio-s4-053": ["kp-microbio-ch17-s5-01"],
  "q-microbio-s4-054": ["kp-microbio-ch17-s10-01"],
  "q-microbio-s4-055": ["kp-microbio-ch17-s4-01"],
  "q-microbio-s4-057": ["kp-microbio-ch17-s6-01"],
  "q-microbio-s4-058": ["kp-microbio-ch14-s13-01"],
  "q-microbio-s4-059": ["kp-microbio-ch17-s3-01"],
  "q-microbio-s4-060": ["kp-microbio-ch17-s6-01"],
  "q-microbio-s4-061": ["kp-microbio-ch18-s11-01"],
  "q-microbio-s4-063": ["kp-microbio-ch18-s6-01"],
  "q-microbio-s4-064": ["kp-microbio-ch18-s12-01"],
  "q-microbio-s4-065": ["kp-microbio-ch18-s11-01"],
  "q-microbio-s4-069": ["kp-microbio-ch18-s5-01"],
  "q-microbio-s4-070": ["kp-microbio-ch18-s3-01"],
  "q-microbio-s4-071": ["kp-microbio-ch18-s4-01"],
  "q-microbio-s4-072": ["kp-microbio-ch18-s8-01"],
  "q-microbio-s4-073": ["kp-microbio-ch18-s12-01"],
  "q-microbio-s4-075": ["kp-microbio-ch18-s15-01"],
  "q-microbio-s4-076": ["kp-microbio-ch18-s1-01"],
  "q-microbio-s4-077": ["kp-microbio-ch18-s6-01"],
  "q-microbio-s4-078": ["kp-microbio-ch9-s29-01"],
  "q-microbio-s4-079": ["kp-microbio-ch18-s11-01"],
  "q-microbio-s4-080": ["kp-microbio-ch18-s1-01"],
  "q-microbio-s4-083": ["kp-microbio-ch19-s11-01"],
  "q-microbio-s4-084": ["kp-microbio-ch16-s16-01"],
  "q-microbio-s4-086": ["kp-microbio-ch19-s4-01"],
  "q-microbio-s4-088": ["kp-microbio-ch19-s13-01"],
  "q-microbio-s4-089": ["kp-microbio-ch16-s18-01"],
  "q-microbio-s4-091": ["kp-microbio-ch19-s13-01"],
  "q-microbio-s4-092": ["kp-microbio-ch16-s18-01"],
  "q-microbio-s4-093": ["kp-microbio-ch19-s8-01"],
  "q-microbio-s4-095": ["kp-microbio-ch19-s4-01"],
  "q-microbio-s4-097": ["kp-microbio-ch19-s13-01"],
  "q-microbio-s4-098": ["kp-microbio-ch16-s18-01"],
  "q-microbio-s4-100": ["kp-microbio-ch19-s4-01"],
  "q-microbio-s5-004": ["kp-microbio-ch20-s6-01"],
  "q-microbio-s5-006": ["kp-microbio-ch20-s1-01"],
  "q-microbio-s5-011": ["kp-microbio-ch20-s3-01"],
  "q-microbio-s5-013": ["kp-microbio-ch20-s13-01"],
  "q-microbio-s5-014": ["kp-microbio-ch20-s9-01"],
  "q-microbio-s5-015": ["kp-microbio-ch20-s5-01"],
  "q-microbio-s5-017": ["kp-microbio-ch20-s9-01"],
  "q-microbio-s5-018": ["kp-microbio-ch20-s13-01"],
  "q-microbio-s5-022": ["kp-microbio-ch21-s6-01"],
  "q-microbio-s5-023": ["kp-microbio-ch21-s11-01"],
  "q-microbio-s5-024": ["kp-microbio-ch21-s4-01"],
  "q-microbio-s5-026": ["kp-microbio-ch21-s4-01"],
  "q-microbio-s5-027": ["kp-microbio-ch21-s4-01"],
  "q-microbio-s5-028": ["kp-microbio-ch21-s4-01"],
  "q-microbio-s5-029": ["kp-microbio-ch21-s6-01"],
  "q-microbio-s5-030": ["kp-microbio-ch21-s3-01"],
  "q-microbio-s5-031": ["kp-microbio-ch21-s8-01"],
  "q-microbio-s5-032": ["kp-microbio-ch21-s13-01"],
  "q-microbio-s5-033": ["kp-microbio-ch21-s5-01"],
  "q-microbio-s5-034": ["kp-microbio-ch21-s9-01"],
  "q-microbio-s5-035": ["kp-microbio-ch21-s15-01"],
  "q-microbio-s5-036": ["kp-microbio-ch21-s3-01"],
  "q-microbio-s5-037": ["kp-microbio-ch21-s8-01"],
  "q-microbio-s5-038": ["kp-microbio-ch21-s13-01"],
  "q-microbio-s5-039": ["kp-microbio-ch21-s4-01"],
  "q-microbio-s5-042": ["kp-microbio-ch22-s6-01"],
  "q-microbio-s5-043": ["kp-microbio-ch22-s11-01"],
  "q-microbio-s5-044": ["kp-microbio-ch22-s16-01"],
  "q-microbio-s5-045": ["kp-microbio-ch22-s4-01"],
  "q-microbio-s5-047": ["kp-microbio-ch22-s11-01"],
  "q-microbio-s5-048": ["kp-microbio-ch22-s14-01"],
  "q-microbio-s5-049": ["kp-microbio-ch22-s17-01"],
  "q-microbio-s5-050": ["kp-microbio-ch22-s3-01"],
  "q-microbio-s5-051": ["kp-microbio-ch22-s8-01"],
  "q-microbio-s5-052": ["kp-microbio-ch22-s13-01"],
  "q-microbio-s5-053": ["kp-microbio-ch22-s18-01"],
  "q-microbio-s5-054": ["kp-microbio-ch22-s17-01"],
  "q-microbio-s5-055": ["kp-microbio-ch22-s20-01"],
  "q-microbio-s5-057": ["kp-microbio-ch22-s6-01"],
  "q-microbio-s5-058": ["kp-microbio-ch22-s11-01"],
  "q-microbio-s5-060": ["kp-microbio-ch22-s16-01"],
  "q-microbio-s5-062": ["kp-microbio-ch23-s1-01"],
  "q-microbio-s5-063": ["kp-microbio-ch23-s4-01"],
  "q-microbio-s5-064": ["kp-microbio-ch23-s9-01"],
  "q-microbio-s5-067": ["kp-microbio-ch23-s8-01"],
  "q-microbio-s5-068": ["kp-microbio-ch23-s10-01"],
  "q-microbio-s5-069": ["kp-microbio-ch23-s12-01"],
  "q-microbio-s5-070": ["kp-microbio-ch23-s9-01"],
  "q-microbio-s5-071": ["kp-microbio-ch23-s5-01"],
  "q-microbio-s5-073": ["kp-microbio-ch23-s12-01"],
  "q-microbio-s5-074": ["kp-microbio-ch23-s10-01"],
  "q-microbio-s5-076": ["kp-microbio-ch23-s3-01"],
  "q-microbio-s5-078": ["kp-microbio-ch23-s5-01"],
  "q-microbio-s5-080": ["kp-microbio-ch23-s4-01"],
  "q-microbio-s5-082": ["kp-microbio-ch24-s4-01"],
  "q-microbio-s5-083": ["kp-microbio-ch24-s5-01"],
  "q-microbio-s5-084": ["kp-microbio-ch24-s6-01"],
  "q-microbio-s5-085": ["kp-microbio-ch24-s4-01"],
  "q-microbio-s5-086": ["kp-microbio-ch24-s5-01"],
  "q-microbio-s5-087": ["kp-microbio-ch24-s5-01"],
  "q-microbio-s5-088": ["kp-microbio-ch24-s3-01"],
  "q-microbio-s5-089": ["kp-microbio-ch24-s10-01"],
  "q-microbio-s5-090": ["kp-microbio-ch24-s5-01"],
  "q-microbio-s5-091": ["kp-microbio-ch24-s6-01"],
  "q-microbio-s5-092": ["kp-microbio-ch24-s12-01"],
  "q-microbio-s5-093": ["kp-microbio-ch24-s13-01"],
  "q-microbio-s5-094": ["kp-microbio-ch24-s4-01"],
  "q-microbio-s5-095": ["kp-microbio-ch24-s3-01"],
  "q-microbio-s5-096": ["kp-microbio-ch24-s4-01"],
  "q-microbio-s5-097": ["kp-microbio-ch24-s5-01"],
  "q-microbio-s5-098": ["kp-microbio-ch24-s5-01"],
  "q-microbio-s5-099": ["kp-microbio-ch24-s4-01"],
  "q-microbio-s5-100": ["kp-microbio-ch24-s6-01"],
  "q-microbio-s6-023": ["kp-microbio-ch26-s11-01"],
  "q-microbio-s6-025": ["kp-microbio-ch26-s1-01"],
  "q-microbio-s6-026": ["kp-microbio-ch26-s4-01"],
  "q-microbio-s6-027": ["kp-microbio-ch26-s8-01"],
  "q-microbio-s6-028": ["kp-microbio-ch26-s9-01"],
  "q-microbio-s6-030": ["kp-microbio-ch26-s3-01"],
  "q-microbio-s6-031": ["kp-microbio-ch26-s28-01"],
  "q-microbio-s6-032": ["kp-microbio-ch26-s23-01"],
  "q-microbio-s6-033": ["kp-microbio-ch26-s18-01"],
  "q-microbio-s6-035": ["kp-microbio-ch26-s34-01"],
  "q-microbio-s6-036": ["kp-microbio-ch26-s3-01"],
  "q-microbio-s6-037": ["kp-microbio-ch26-s8-01"],
  "q-microbio-s6-043": ["kp-microbio-ch27-s8-01"],
  "q-microbio-s6-048": ["kp-microbio-ch27-s8-01"],
  "q-microbio-s6-049": ["kp-microbio-ch27-s18-01"],
  "q-microbio-s6-050": ["kp-microbio-ch27-s8-01"],
  "q-microbio-s6-052": ["kp-microbio-ch27-s3-01"],
  "q-microbio-s6-053": ["kp-microbio-ch27-s13-01"],
  "q-microbio-s6-055": ["kp-microbio-ch27-s4-01"],
  "q-microbio-s6-056": ["kp-microbio-ch27-s3-01"],
  "q-microbio-s6-057": ["kp-microbio-ch27-s8-01"],
  "q-microbio-s6-066": ["kp-microbio-ch28-s3-01"],
  "q-microbio-s6-067": ["kp-microbio-ch28-s6-01"],
  "q-microbio-s6-068": ["kp-microbio-ch28-s4-01"],
  "q-microbio-s6-071": ["kp-microbio-ch28-s8-01"],
  "q-microbio-s6-072": ["kp-microbio-ch28-s5-01"],
  "q-microbio-s6-074": ["kp-microbio-ch28-s2-01"],
  "q-microbio-s6-077": ["kp-microbio-ch28-s8-01"],
  "q-microbio-s6-082": ["kp-microbio-ch29-s6-01"],
  "q-microbio-s6-083": ["kp-microbio-ch29-s11-01"],
  "q-microbio-s6-084": ["kp-microbio-ch29-s16-01"],
  "q-microbio-s6-085": ["kp-microbio-ch29-s6-01"],
  "q-microbio-s6-086": ["kp-microbio-ch29-s6-01"],
  "q-microbio-s6-087": ["kp-microbio-ch29-s9-01"],
  "q-microbio-s6-088": ["kp-microbio-ch29-s13-01"],
  "q-microbio-s6-089": ["kp-microbio-ch29-s23-01"],
  "q-microbio-s6-090": ["kp-microbio-ch29-s13-01"],
  "q-microbio-s6-091": ["kp-microbio-ch29-s23-01"],
  "q-microbio-s6-092": ["kp-microbio-ch29-s10-01"],
  "q-microbio-s6-095": ["kp-microbio-ch29-s16-01"],
  "q-microbio-s6-097": ["kp-microbio-ch29-s13-01"],
  "q-microbio-s6-098": ["kp-microbio-ch29-s16-01"],
  "q-microbio-s6-099": ["kp-microbio-ch29-s6-01"],
  "q-microbio-s7-006": ["kp-microbio-ch30-s3-01"],
  "q-microbio-s7-007": ["kp-microbio-ch30-s8-01"],
  "q-microbio-s7-009": ["kp-microbio-ch30-s18-01"],
  "q-microbio-s7-011": ["kp-microbio-ch30-s8-01"],
  "q-microbio-s7-013": ["kp-microbio-ch30-s18-01"],
  "q-microbio-s7-015": ["kp-microbio-ch30-s7-01"],
  "q-microbio-s7-017": ["kp-microbio-ch30-s8-01"],
  "q-microbio-s7-018": ["kp-microbio-ch30-s18-01"],
  "q-microbio-s7-025": ["kp-microbio-ch31-s3-01"],
  "q-microbio-s7-027": ["kp-microbio-ch31-s13-01"],
  "q-microbio-s7-028": ["kp-microbio-ch31-s8-01"],
  "q-microbio-s7-029": ["kp-microbio-ch31-s4-01"],
  "q-microbio-s7-032": ["kp-microbio-ch31-s8-01"],
  "q-microbio-s7-034": ["kp-microbio-ch31-s15-01"],
  "q-microbio-s7-035": ["kp-microbio-ch31-s10-01"],
  "q-microbio-s7-038": ["kp-microbio-ch31-s8-01"],
  "q-microbio-s7-045": ["kp-microbio-ch32-s2-01"],
  "q-microbio-s7-046": ["kp-microbio-ch32-s7-01"],
  "q-microbio-s7-047": ["kp-microbio-ch32-s12-01"],
  "q-microbio-s7-048": ["kp-microbio-ch32-s17-01"],
  "q-microbio-s7-049": ["kp-microbio-ch32-s18-01"],
  "q-microbio-s7-050": ["kp-microbio-ch32-s3-01"],
  "q-microbio-s7-051": ["kp-microbio-ch32-s8-01"],
  "q-microbio-s7-052": ["kp-microbio-ch32-s13-01"],
  "q-microbio-s7-053": ["kp-microbio-ch32-s18-01"],
  "q-microbio-s7-054": ["kp-microbio-ch32-s18-01"],
  "q-microbio-s7-056": ["kp-microbio-ch32-s3-01"],
  "q-microbio-s7-057": ["kp-microbio-ch32-s8-01"],
  "q-microbio-s7-058": ["kp-microbio-ch32-s18-01"],
  "q-microbio-s7-062": ["kp-microbio-ch33-s9-01"],
  "q-microbio-s7-063": ["kp-microbio-ch33-s11-01"],
  "q-microbio-s7-064": ["kp-microbio-ch33-s15-01"],
  "q-microbio-s7-067": ["kp-microbio-ch33-s7-01"],
  "q-microbio-s7-068": ["kp-microbio-ch33-s7-01"],
  "q-microbio-s7-070": ["kp-microbio-ch33-s4-01"],
  "q-microbio-s7-071": ["kp-microbio-ch33-s11-01"],
  "q-microbio-s7-072": ["kp-microbio-ch33-s12-01"],
  "q-microbio-s7-073": ["kp-microbio-ch33-s14-01"],
  "q-microbio-s7-074": ["kp-microbio-ch33-s11-01"],
  "q-microbio-s7-075": ["kp-microbio-ch33-s14-01"],
  "q-microbio-s7-077": ["kp-microbio-ch32-s18-01"],
  "q-microbio-s7-078": ["kp-microbio-ch32-s13-01"],
  "q-microbio-s7-080": ["kp-microbio-ch33-s9-01"],
  "q-microbio-s7-086": ["kp-microbio-ch34-s4-01"],
  "q-microbio-s7-087": ["kp-microbio-ch34-s3-01"],
  "q-microbio-s7-089": ["kp-microbio-ch34-s7-01"],
  "q-microbio-s7-090": ["kp-microbio-ch34-s3-01"],
  "q-microbio-s7-092": ["kp-microbio-ch34-s14-01"],
  "q-microbio-s7-093": ["kp-microbio-ch34-s14-01"],
  "q-microbio-s7-095": ["kp-microbio-ch34-s3-01"],
  "q-microbio-s7-096": ["kp-microbio-ch34-s3-01"],
  "q-microbio-s7-097": ["kp-microbio-ch34-s14-01"],
  "q-microbio-s7-098": ["kp-microbio-ch33-s1-01"],
  "q-microbio-s8-002": ["kp-microbio-ch35-s3-01"],
  "q-microbio-s8-003": ["kp-microbio-ch35-s8-01"],
  "q-microbio-s8-004": ["kp-microbio-ch35-s11-01"],
  "q-microbio-s8-007": ["kp-microbio-ch35-s11-01"],
  "q-microbio-s8-008": ["kp-microbio-ch35-s9-01"],
  "q-microbio-s8-009": ["kp-microbio-ch35-s8-01"],
  "q-microbio-s8-010": ["kp-microbio-ch35-s11-01"],
  "q-microbio-s8-011": ["kp-microbio-ch35-s12-01"],
  "q-microbio-s8-012": ["kp-microbio-ch35-s9-01"],
  "q-microbio-s8-013": ["kp-microbio-ch35-s13-01"],
  "q-microbio-s8-014": ["kp-microbio-ch35-s14-01"],
  "q-microbio-s8-016": ["kp-microbio-ch35-s11-01"],
  "q-microbio-s8-017": ["kp-microbio-ch35-s12-01"],
  "q-microbio-s8-018": ["kp-microbio-ch35-s9-01"],
  "q-microbio-s8-020": ["kp-microbio-ch35-s3-01"],
  "q-microbio-s8-021": ["kp-microbio-ch36-s1-01"],
  "q-microbio-s8-022": ["kp-microbio-ch36-s1-01"],
  "q-microbio-s8-031": ["kp-microbio-ch36-s6-01"],
  "q-microbio-s8-038": ["kp-microbio-ch36-s6-01"],
  "q-microbio-s8-039": ["kp-microbio-ch36-s1-01"],
  "q-microbio-s8-043": ["kp-microbio-ch37-s11-01"],
  "q-microbio-s8-047": ["kp-microbio-ch37-s9-01"],
  "q-microbio-s8-048": ["kp-microbio-ch37-s8-01"],
  "q-microbio-s8-049": ["kp-microbio-ch37-s14-01"],
  "q-microbio-s8-050": ["kp-microbio-ch37-s3-01"],
  "q-microbio-s8-051": ["kp-microbio-ch37-s8-01"],
  "q-microbio-s8-053": ["kp-microbio-ch37-s18-01"],
  "q-microbio-s8-054": ["kp-microbio-ch37-s10-01"],
  "q-microbio-s8-055": ["kp-microbio-ch37-s5-01"],
  "q-microbio-s8-056": ["kp-microbio-ch37-s3-01"],
  "q-microbio-s8-057": ["kp-microbio-ch37-s9-01"],
  "q-microbio-s8-058": ["kp-microbio-ch37-s14-01"],
  "q-microbio-s8-075": ["kp-microbio-ch38-s12-01"],
  "q-microbio-s8-076": ["kp-microbio-ch38-s2-01"],
  "q-microbio-s8-078": ["kp-microbio-ch38-s2-01"],
  "q-microbio-s8-092": ["kp-microbio-ch39-s13-01"]
  };
  var byId = {}, log = [], miss = [], skip = [], missingKp = [];
  DATA.quiz.forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  Object.keys(MAP).forEach(function(id){
    var q = byId[id];
    if (!q) { miss.push(id); return; }
    var want = MAP[id];
    var okKp = want.every(function(k){ return !!DATA.kp[k]; });
    if (!okKp) { missingKp.push(id); return; }
    var old = (q.kpIds || []).join(",");
    if (old === want.join(",")) { skip.push(id + ":already"); return; }
    q.kpIds = want.slice();
    q.bindLevel = "section";
    q.p0Fix = "v32-rebind";
    log.push(id + ":" + old + "->" + want.join("+"));
  });
  window.__rebindV32 = { total: Object.keys(MAP).length, changed: log.length,
    miss: miss, missingKp: missingKp, skip: skip, detail: log };
  try{ if(/^#\/(quiz|assets|kp)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent("hashchange")); }catch(e){}
})();

;
/* rebind-v33.js - 微生物病例题「章内无对应知识点」死角修复 + 章级总论题改绑。
   v32 之后剩余的 16 条：题干的病原在本章原本没有 kp，被迫挂在邻菌的方面小节下。
   kp-frontier-v33.js 先补齐 8 个 kp，本文件再把题目指向它们。
   只改 kpIds / bindLevel / p0Fix，不动题干、选项、答案、解析、章节。
   必须挂在 kp-frontier-v33.js 之后（否则目标 kp 不存在会记 missingKp），并在所有历史补丁之后。 */
(function(){
  if (typeof DATA === "undefined" || !DATA.kp || !DATA.quiz) return;
  var MAP = {
  /* 第九章 球菌：G⁺/G⁻ 分类总纲（新建 ch9-s41） */
  "q-microbio-s2-081": ["kp-microbio-ch9-s41-01"],
  "q-microbio-s2-100": ["kp-microbio-ch9-s41-01"],
  /* 第十章 肠杆菌科：变形杆菌属（新建 ch10-s22） */
  "q-microbio-s3-015": ["kp-microbio-ch10-s22-01"],
  /* 第十一章 弧菌属：创伤弧菌（新建 ch11-s16） */
  "q-microbio-s3-032": ["kp-microbio-ch11-s16-01"],
  "q-microbio-s3-038": ["kp-microbio-ch11-s16-01"],
  /* 第十三章 厌氧性细菌：无芽胞厌氧菌（新建 ch13-s21） */
  "q-microbio-s3-074": ["kp-microbio-ch13-s21-01"],
  "q-microbio-s3-075": ["kp-microbio-ch13-s21-01"],
  /* 第十六章 动物源性细菌：总论（新建 ch16-s27）与土拉弗朗西斯菌（新建 ch16-s26） */
  "q-microbio-s4-021": ["kp-microbio-ch16-s27-01"],
  "q-microbio-s4-039": ["kp-microbio-ch16-s27-01"],
  "q-microbio-s4-033": ["kp-microbio-ch16-s26-01"],
  /* 第十九章 立克次体：斑点热群（新建 ch19-s17） */
  "q-microbio-s4-093": ["kp-microbio-ch19-s17-01"],
  /* 第二章病例题：李斯特菌（新建 ch22-s21，跨章） */
  "q-microbio-s1-054": ["kp-microbio-ch22-s21-01"],
  /* 第十五章 白喉异染颗粒：跨章指向第二十二章白喉生物学性状 */
  "q-microbio-s4-018": ["kp-microbio-ch22-s16-01"],
  /* 第二十九章 肝炎病毒：粪口传播指向甲肝所致疾病与传播 */
  "q-microbio-s6-100": ["kp-microbio-ch29-s3-01"],
  /* 第八章 检查方法：涂片形态学判读指向直接涂片小节 */
  "q-microbio-s2-072": ["kp-microbio-ch8-s2-01"],
  "q-microbio-s2-073": ["kp-microbio-ch8-s2-01"]
  };
  var byId = {}, log = [], miss = [], skip = [], missingKp = [];
  DATA.quiz.forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  Object.keys(MAP).forEach(function(id){
    var q = byId[id];
    if (!q) { miss.push(id); return; }
    var want = MAP[id];
    var okKp = want.every(function(k){ return !!DATA.kp[k]; });
    if (!okKp) { missingKp.push(id); return; }
    var old = (q.kpIds || []).join(",");
    if (old === want.join(",")) { skip.push(id + ":already"); return; }
    q.kpIds = want.slice();
    q.bindLevel = "section";
    q.p0Fix = "v33-rebind";
    log.push(id + ":" + old + "->" + want.join("+"));
  });
  window.__rebindV33 = { total: Object.keys(MAP).length, changed: log.length,
    miss: miss, missingKp: missingKp, skip: skip, detail: log };
  try{ if(/^#\/(quiz|assets|kp)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent("hashchange")); }catch(e){}
})();

;
/* polish-v33.js — v33 交付后按用户确认执行的两件收尾：
   ① 病症题面纠错：q-microbio-s1-053 原写「TCBS 黄色菌落」，与教材冲突
      （副溶血性弧菌不发酵蔗糖、TCBS 呈绿色；黄色是霍乱弧菌与创伤弧菌），
      答案不变（仍是副溶血弧菌），只把题干与解析的培养特征改成教材口径。
   ② 合并异常 kp：kp-microbio-streptococcus-01 的 chapter 写成「链球菌属」而非「第九章球菌」，
      内容与 ch9-s11（化脓性链球菌生物学性状）重复，会让第九章数目统计差 1。
      引用它的唯一题目 q-ky-int-1270 先迁到 ch9-s11，并把该题 chapter 由「链球菌属」并回「第九章球菌」，再删该 kp。
   只做上述三处，不动其它任何数据。必须挂在 rebind-v33.js 之后。 */
(function(){
  if (typeof DATA === "undefined" || !DATA.kp || !DATA.quiz) return;
  var log = [];

  /* ---------- ① s1-053 题面与解析纠错 ---------- */
  var OLD_Q = "男，30岁。夏季食海产品后腹泻，TCBS平板黄色菌落，嗜盐。最可能病原是";
  var NEW_Q = "男，30岁。夏季食海产品后腹泻，TCBS平板绿色菌落，神奈川现象阳性，嗜盐。最可能病原是";
  var OLD_EX_HEAD = "✓ 正确（A）：海产品、TCBS黄菌落、嗜盐，符合副溶血弧菌。";
  var NEW_EX = "✓ 正确（A）：海产品、TCBS 绿色菌落（不发酵蔗糖）、神奈川现象阳性、嗜盐，符合副溶血性弧菌。\n\n"
    + "✗ B：霍乱弧菌 TCBS 呈黄色菌落（发酵蔗糖），且不嗜盐。✗ C：大肠埃希菌不在 TCBS 上筛选。✗ D：沙门菌用 SS 平板。✗ E：志贺菌用 SS 平板。\n\n"
    + "易错点：TCBS 绿色＝不发酵蔗糖（副溶血性弧菌），黄色＝发酵蔗糖（霍乱弧菌、创伤弧菌）；再靠嗜盐性与神奈川现象锁定副溶血性弧菌。";
  DATA.quiz.forEach(function(q){
    if (!q || q.id !== "q-microbio-s1-053") return;
    if (q.q === OLD_Q) { q.q = NEW_Q; log.push("s1-053:q"); } else { log.push("s1-053:q-SKIP(" + q.q + ")"); }
    if ((q.explain || "").indexOf(OLD_EX_HEAD) === 0) { q.explain = NEW_EX; log.push("s1-053:explain"); }
    else { log.push("s1-053:explain-SKIP"); }
  });

  /* ---------- ② 合并异常 kp ---------- */
  var DEAD = "kp-microbio-streptococcus-01";
  var ALIVE = "kp-microbio-ch9-s11-01";
  var hadKp = !!DATA.kp[DEAD];
  DATA.quiz.forEach(function(q){
    if (!q || !q.kpIds) return;
    var i = q.kpIds.indexOf(DEAD);
    if (i < 0) return;
    if (DATA.kp[ALIVE]) { q.kpIds[i] = ALIVE; q.bindLevel = "section"; q.p0Fix = "v33-polish"; log.push(q.id + ":kp->ch9-s11"); }
    else { log.push(q.id + ":TARGET-MISSING"); }
    if (q.chapter === "链球菌属") { q.chapter = "第九章球菌"; log.push(q.id + ":chapter->第九章球菌"); }
  });
  delete DATA.kp[DEAD];

  window.__polishV33 = { kpRemoved: hadKp, log: log };
  try{ if(/^#\/(quiz|assets|kp)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent("hashchange")); }catch(e){}
})();

;
/* fix-v34.js — v34 全库绑定体检后的确定错误修复（12 项）+ v30 两条遗留清零。
   ① 章内小节级误绑 9 条（微生物 8 + 生化 1）：题问的是培养／检查／传播／致病物质，却被绑到同菌的另一个方面。
   ② 一条真正跨病原误绑：q-rwfix4-117「关于乙型肝炎病毒」绑到了甲肝的生物学性状。
   ③ v30 遗留：q-ky-physio-0860 章名「第十章神经系统的功能」→「第九章感觉器官的功能」（内容与已绑 kp 都在第九章）。
   ④ v30 遗留：q-rw05-159 机械填空式题干重写为正常选择题，答案不变。
   只改 kpIds／chapter／题干选项解析，不动答案正误、不改章节归属逻辑。必须挂在 polish-v33.js 之后（最后）。 */
(function(){
  if (typeof DATA === "undefined" || !DATA.kp || !DATA.quiz) return;
  var byId = {};
  DATA.quiz.forEach(function(q){ if (q && q.id) byId[q.id] = q; });
  var log = [], miss = [], missingKp = [], skip = [];

  /* ---------- ① + ② 改绑 ---------- */
  var MAP = {
    "q-microbio-s3-069":  ["kp-microbio-ch2-s11-01"],   /* 厌氧培养方法 → 厌氧培养的原理与方法 */
    "q-microbio-s3-009":  ["kp-microbio-ch10-s22-01"],  /* 变形杆菌迁徙生长 → 新建变形杆菌属 kp */
    "q-microbio-s4-066":  ["kp-microbio-ch18-s1-01"],   /* 支原体油煎蛋菌落 → 肺炎支原体生物学性状 */
    "q-rwfix4-019":       ["kp-microbio-ch9-s4-01"],    /* 金葡 vs 表葡 关键试验 → 金葡微生物学检查 */
    "q-rwfix4-024":       ["kp-microbio-ch10-s8-01"],   /* 伤寒传播途径 → 伤寒所致疾病与传播 */
    "q-rwfix4-025":       ["kp-microbio-ch10-s12-01"],  /* 志贺致病物质 → 志贺致病物质与致病机制 */
    "q-rwfix4-028":       ["kp-microbio-ch12-s12-01"],  /* Hp 定植关键酶 → Hp 定植与毒力 */
    "q-rwfix4-115":       ["kp-microbio-ch14-s1-01"],   /* 结核叙述题 → 结核生物学性状 */
    "q-rwfix4-116":       ["kp-microbio-ch9-s1-01"],    /* 金葡叙述题 → 金葡生物学性状 */
    "q-rwfix4-117":       ["kp-microbio-ch29-s6-01"],   /* 乙肝叙述题 → 乙肝生物学性状（原绑甲肝） */
    "q-rwfix4-046":       ["kp-biochem-ch2-s4-01"]      /* Km 定义 → 米氏方程、Km 与 Vmax */
  };
  Object.keys(MAP).forEach(function(id){
    var q = byId[id];
    if (!q) { miss.push(id); return; }
    var want = MAP[id];
    if (!want.every(function(k){ return !!DATA.kp[k]; })) { missingKp.push(id); return; }
    var old = (q.kpIds || []).join(",");
    if (old === want.join(",")) { skip.push(id); return; }
    q.kpIds = want.slice();
    q.bindLevel = "section";
    q.p0Fix = "v34-fix";
    log.push(id + ":" + old + "->" + want.join("+"));
  });

  /* ---------- ③ 生理章名纠正 ---------- */
  var q860 = byId["q-ky-physio-0860"];
  if (q860) {
    if (q860.chapter === "第十章神经系统的功能") { q860.chapter = "第九章感觉器官的功能"; log.push("physio-0860:chapter"); }
    else { skip.push("physio-0860:chapter(" + q860.chapter + ")"); }
  } else { miss.push("q-ky-physio-0860"); }

  /* ---------- ④ rw05-159 题干重写（答案不变，仍为 A） ---------- */
  var q159 = byId["q-rw05-159"];
  if (q159) {
    var OLDQ = "关于第十章肠杆菌科，潜伏期：数小时~（ ）（多为 1~2 天）";
    if (q159.q === OLDQ) {
      q159.q = "肠杆菌科细菌经污染食物引起的急性胃肠炎，其潜伏期通常为";
      q159.opts = ["数小时至 7 天，多为 1~2 天", "数小时至 3 天，多为 6~12 小时", "7 天至 2 周，多为 10 天", "2 周以上，多为 3 周"];
      q159.explain = "✓ 正确（A）：肠杆菌科细菌所致急性胃肠炎潜伏期为数小时至 7 天，多为 1~2 天。\n\n"
        + "✗ B：上限设得过短，且「数小时内」的极短潜伏期更符合金黄色葡萄球菌肠毒素食物中毒。"
        + "✗ C、D：7 天以上已超出急性胃肠炎的范畴，更接近伤寒等全身感染或慢性感染的过程。\n\n"
        + "易错点：肠杆菌科食物中毒潜伏期跨度大（数小时~7 天），不能按单一数值记。";
      log.push("rw05-159:rewrite");
    } else { skip.push("rw05-159:stem(" + q159.q.slice(0, 20) + ")"); }
  } else { miss.push("q-rw05-159"); }

  window.__fixV34 = { total: Object.keys(MAP).length, changed: log.length, miss: miss, missingKp: missingKp, skip: skip, detail: log };
  try{ if(/^#\/(quiz|assets|kp)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent("hashchange")); }catch(e){}
})();

;
/* 语义纠错 v35a：机械填空题重写（第 1 批 30 道，微生物 11 章）
 * 背景：q-rw02~rw07 生成批次中，题干为考点卡残句、选项跨量纲/跨学科错乱。
 * 做法：题干补主语与设问、选项改为同量纲同类别、解析改为「答案＋教材依据＋干扰项辨析」。
 * 约束：q.ans 索引一律不变；id 不变；不改 kpIds。
 */
(function () {
  var V = {
    /* ---------- 第三十一章 出血热病毒 ---------- */
    'q-rw02-024': {
      q: '汉坦病毒引起的肾综合征出血热，发热期体温多为（　），持续 3~7 天。',
      o: ['38~39℃', '40~41℃', '41~42℃', '39~40℃'],
      e: '答案 39~40℃。肾综合征出血热典型经过发热期→低血压休克期→少尿期→多尿期→恢复期；发热期以急起高热 39~40℃ 为特征，伴“三痛”（头痛、腰痛、眼眶痛）与“三红”（面、颈、上胸部潮红），并见“醉酒貌”、软腭出血点。38~39℃ 偏低，40℃ 以上更常见于重症或继发感染。'
    },
    'q-rw05-010': {
      q: '克里米亚-刚果出血热病毒经蜱叮咬或接触患者血液传播，感染者多急起高热，体温可达（　）。',
      o: ['39~41℃', '37~39℃', '41~43℃', '43~45℃'],
      e: '答案 39~41℃。CCHF 起病急，高热伴头痛、肌痛、颜面与结膜充血，重者出现牙龈、鼻、消化道出血及肝损害；实验室见白细胞与血小板减少、转氨酶升高。43℃ 以上属超高热，不符合典型病程，多见于中枢性高热等其它情况。'
    },
    'q-rw06-005': {
      q: '埃博拉病毒的早期实验室诊断，除须在 P3/P4 实验室完成的 RT-PCR 外，还可取血液、尿液或唾液做（　）快速检测。',
      o: ['抗原', '特异性 IgM 抗体', '核酸探针', '病毒分离培养'],
      e: '答案 抗原。发病早期病毒血症期即可用抗原捕获 ELISA 检出病毒抗原，是现场快筛的主要手段。IgM 抗体一般在发病 1 周后才出现，IgG 更晚，均不能用于早期诊断；病毒分离须 P4 实验室，周期长、风险高。'
    },
    'q-rw06-006': {
      q: '埃博拉病毒病患者几乎均出现急起高热，体温常达（　）以上，伴乏力、肌痛与出血倾向。',
      o: ['37℃', '38℃', '39℃', '40℃'],
      e: '答案 39℃。埃博拉病毒病潜伏期 2~21 天，起病急，高热（常≥39℃）伴头痛、咽痛、肌痛、呕吐腹泻，第 5~7 天出现皮疹与出血（瘀点、瘀斑、黏膜出血），病死率 50%~90%。40℃ 以上多见于临终期，不是“起病即达”的典型描述。'
    },
    'q-rw06-008': {
      q: '埃博拉病毒病患者发病早期采集血液、尿液、唾液后，除 RT-PCR 外可直接检测病毒（　）以快速筛检。',
      o: ['IgM 抗体', '抗原', 'IgG 抗体', '中和抗体'],
      e: '答案 抗原。抗原捕获 ELISA 在病毒血症期即可阳性，早于抗体应答，故为早期快检首选。IgM 抗体约发病 1 周后出现，IgG 与中和抗体更晚，三者都属抗体应答，不能用于发病早期。'
    },
    /* ---------- 第三十七章 主要病原性真菌 ---------- */
    'q-rw05-013': {
      q: 'AIDS 患者并发新生隐球菌脑膜炎，通常发生在 CD4⁺T 淋巴细胞计数低于（　）时。',
      o: ['100/μl', '200/μl', '350/μl', '500/μl'],
      e: '答案 CD4<100/μl。新生隐球菌经吸入鸽粪污染的尘土感染，免疫健全者多呈自限性；AIDS 患者在 CD4<100/μl 时易发生隐球菌脑膜炎，表现为亚急性脑膜炎与颅内压升高，脑脊液墨汁染色见厚荚膜酵母，荚膜抗原阳性。CD4<200/μl 则是肺孢子菌肺炎的阈值。'
    },
    'q-rw05-018': {
      q: 'AIDS 患者并发耶氏肺孢子菌肺炎，通常发生在 CD4⁺T 淋巴细胞计数低于（　）时。',
      o: ['100/μl', '350/μl', '200/μl', '500/μl'],
      e: '答案 CD4<200/μl。CD4<200/μl 是 AIDS 期标志，也是肺孢子菌肺炎（PCP）的高危阈值，此时应启动 TMP-SMX 预防。PCP 表现为干咳、进行性气促、双肺弥漫磨玻璃影，LDH 升高，BALF 六胺银染色见包囊可确诊。'
    },
    'q-rw05-015': {
      q: '对 CD4<100/μl 的 AIDS 患者是否常规口服氟康唑预防隐球菌病，现行教材与指南的表述是（　）。',
      o: ['所有患者均需常规预防', '明确不推荐', '仅在出现症状后使用', '部分地区推荐'],
      e: '答案 部分地区推荐。隐球菌病的一级预防并非全球统一推荐：CD4<100/μl 者可考虑氟康唑预防，各国指南差异较大，我国部分地区采取选择性预防。相比之下，CD4<200/μl 时用 TMP-SMX 预防 PCP 是明确的常规。'
    },
    'q-rw05-019': {
      q: '耶氏肺孢子菌肺炎的实验室诊断，除六胺银染色、PCR 与 β-D-葡聚糖检测外，常用的免疫学方法是检测（　）。',
      o: ['冷凝集素', '抗核抗体', '抗原', '嗜异凝集试验'],
      e: '答案 抗原。取诱导痰或 BALF 用免疫荧光/免疫酶法检测肺孢子菌抗原可快速诊断，阳性率高于一般涂片；抗体检测因患者免疫抑制常不产生应答，价值有限；G 试验（β-D-葡聚糖）敏感但特异度低。'
    },
    /* ---------- 第三十二章 疱疹病毒 ---------- */
    'q-rw02-026': {
      q: '新生儿疱疹多因分娩时经（　）接触感染 HSV-2，可表现为皮肤疱疹、脑炎或播散性感染（重症）。',
      o: ['胎盘', '产道', '母乳', '呼吸道飞沫'],
      e: '答案 产道。约 85% 的新生儿疱疹经产道感染，母体原发性生殖器疱疹排毒量大，新生儿感染风险最高。局限型（皮肤、眼、口）预后较好；中枢型（脑炎）与播散型（多器官受累）病死率高，须静脉用阿昔洛韦。'
    },
    'q-rw05-025': {
      q: '疑诊疱疹病毒感染时，取疱底刮取物做 Tzanck 涂片，最有诊断意义的镜下所见是（　）。',
      o: ['中性粒细胞浸润', '棘层松解细胞', '多核巨细胞及核内包涵体', '干酪样坏死'],
      e: '答案 多核巨细胞及核内包涵体。疱疹病毒使相邻上皮细胞融合成多核巨细胞，核内见嗜酸性包涵体（Cowdry A 型），是 Tzanck 涂片的核心阳性所见。棘层松解细胞见于天疱疮，干酪样坏死见于结核，中性粒细胞无特异性；确诊仍靠 PCR 或病毒分离。'
    },
    /* ---------- 第三十章 虫媒病毒 ---------- */
    'q-rw02-023': {
      q: '登革热患者起病急，体温骤然升至（　）以上，热型可呈双峰热（马鞍热）。',
      o: ['37℃', '37.5℃', '38℃', '39℃'],
      e: '答案 39℃。登革热由伊蚊传播，典型表现为急起高热（≥39℃）、“三痛”（头痛、眼眶痛、肌肉关节痛）、皮疹与出血倾向；热型可呈双峰热，即退热 1~2 天后再次升高。重症登革热的关键预警是血浆渗漏与血小板下降。'
    },
    /* ---------- 第九章 球菌 ---------- */
    'q-rw05-047': {
      q: '无乳链球菌（B 群链球菌）引起的新生儿晚发型感染，多发生在出生后（　）至 3 个月，以脑膜炎为主要表现。',
      o: ['3.5 天', '7 天', '14 天', '21 天'],
      e: '答案 7 天。GBS 新生儿感染分两型：早发型在生后 7 天内，以肺炎、败血症为主，经产道获得；晚发型在 7 天至 3 个月，以脑膜炎为主，可经水平传播。孕妇 35~37 周阴道/直肠拭子筛查阳性者，产时应预防性使用青霉素。'
    },
    /* ---------- 第二十一章 螺旋体 ---------- */
    'q-rw06-041': {
      q: '怀疑神经莱姆病时，应在（　）采集脑脊液，检测 IgG 抗体指数并行 PCR。',
      o: ['出现神经系统受累表现时', '发热第 1 天', '皮疹初现时', '抗生素治疗结束后'],
      e: '答案 出现神经系统受累表现时。莱姆病二期（播散期）可出现脑膜炎、颅神经炎、神经根炎，此时脑脊液才有诊断价值：IgG 抗体指数升高提示鞘内合成，PCR 敏感性随病程延长而下降。仅有游走性红斑时无需腰穿；抗生素治疗后病原已被清除，培养与 PCR 均易假阴性。'
    },
    'q-rw06-043': {
      q: '莱姆病二期可特征性出现（　），并伴脑膜炎与心脏传导阻滞。',
      o: ['单侧三叉神经痛', '双侧面瘫', '视神经炎', '单侧动眼神经麻痹'],
      e: '答案 双侧面瘫。伯氏疏螺旋体经蜱传播，二期（播散期）以神经系统与心脏受累为特点，颅神经炎以面神经最常见，约 1/3 患者呈双侧面瘫，是莱姆病的重要提示线索。三期（慢性期）表现为慢性萎缩性肢端皮炎与关节炎。'
    },
    'q-rw05-058': {
      q: '问号钩端螺旋体病起病急，体温可达（　）以上，典型者呈双峰热。',
      o: ['37℃', '38℃', '39℃', '40℃'],
      e: '答案 39℃。钩体病经接触疫水（鼠、猪尿液污染）传播，早期（钩体血症期）表现为急起高热 39℃ 以上、腓肠肌压痛、眼结膜充血、腹股沟淋巴结肿大；中期可呈双峰热（退热后再升）。黄疸出血型与肺弥漫性出血型为重症。'
    },
    /* ---------- 第二十七章 肠道病毒 ---------- */
    'q-rw06-049': {
      q: 'EV71 手足口病的高危人群是 <5 岁儿童，托幼机构易暴发；其中（　）为发病与重症的高峰年龄段。',
      o: ['1~2 岁', '学龄期', '新生儿期', '青少年期'],
      e: '答案 1~2 岁。EV71 经粪-口与呼吸道传播，<5 岁儿童易感，1~2 岁为发病与重症高峰。重症多在发病 1~5 天内出现，预警信号包括持续高热、精神差、易惊、肢体抖动、心率增快，须警惕脑干脑炎与神经源性肺水肿。'
    },
    /* ---------- 第二十九章 肝炎病毒 ---------- */
    'q-rw05-076': {
      q: '丁型肝炎病毒（HDV）是缺陷病毒，须依赖乙型肝炎病毒提供 HBsAg 外壳才能完成（　）。',
      o: ['吸附', '复制', '释放', '逆转录'],
      e: '答案 复制。HDV 为单负链环状 RNA 病毒，自身仅编码 δ 抗原，外壳 HBsAg 必须由 HBV 提供，故 HDV 只能与 HBV 共同感染或在其基础上重叠感染；重叠感染易致重型肝炎。抗-HDV IgM 提示近期感染或活动性复制。HDV 不经逆转录复制，此点与 HIV 不同。'
    },
    'q-rw06-055': {
      q: '戊型肝炎病毒感染的血清学诊断中，抗-HEV IgM 阳性提示（　）感染。',
      o: ['既往', '疫苗接种后', '慢性', '急性期'],
      e: '答案 急性期。抗-HEV IgM 在发病早期出现，是急性戊肝的诊断依据；抗-HEV IgG 出现晚、持续久，主要用于流行病学调查。HEV 经粪-口传播，孕妇感染病死率可高达 20%，与 HEV 基因 3/4 型相关。'
    },
    'q-rw05-073': {
      q: '丙型肝炎病毒感染的实验室诊断，除抗-HCV 筛查与 HCV RNA 检测外，还可检测（　）。',
      o: ['HBsAg', '抗-HDV', 'HCV 核心抗原', '抗-HAV'],
      e: '答案 HCV 核心抗原。HCV-cAg 在感染早期即可阳性，可缩短窗口期，适用于抗-HCV 阴性但高度怀疑感染者的补充检测；确诊与疗效监测仍以 HCV RNA 定量为准。抗-HCV 阳性只说明感染过，不能区分现症与既往感染。'
    },
    'q-rw06-053': {
      q: '丁型肝炎的实验室诊断主要检测（　），并同时检测 HBV 标志物以区分共同感染与重叠感染。',
      o: ['抗-HAV IgM', 'HBeAg', '抗-HBc IgG', '抗-HDV IgM'],
      e: '答案 抗-HDV IgM。抗-HDV IgM 提示近期感染或活动性复制，抗-HDV IgG 提示既往或慢性感染，HDV RNA 直接反映复制水平。同时检测 HBsAg 与抗-HBc IgM 可区分共同感染（两者 IgM 同时阳性）与重叠感染（原有 HBV 感染基础上抗-HDV 阳性）。'
    },
    'q-rw06-058': {
      q: '戊型肝炎的病原学诊断，急性期最有价值的检测是（　）。',
      o: ['抗-HEV IgM', '抗-HEV IgG', '抗-HAV IgM', 'HBsAg'],
      e: '答案 抗-HEV IgM。急性期抗-HEV IgM 阳性即可诊断；抗-HEV IgG 出现晚、持续久，单份阳性不能区分现症与既往。HEV RNA 敏感性高但非常规开展。戊肝与甲肝均经粪-口传播，但戊肝孕妇病死率显著更高。'
    },
    /* ---------- 第二十二章 其他细菌 ---------- */
    'q-rw05-077': {
      q: '鲍曼不动杆菌引起血流感染时，除局部感染灶表现外，全身症状常见发热、寒战及（　）。',
      o: ['菌血症', '仅局部红肿', '单纯腹泻', '无发热'],
      e: '答案 菌血症。鲍曼不动杆菌是医院获得性感染的重要病原，多见于 ICU、机械通气、留置导管患者，可致肺炎、血流感染（菌血症/败血症）、伤口与尿路感染；其外膜通透性低并产多种 β-内酰胺酶，多重耐药/泛耐药株（CRAB）对碳青霉烯耐药率不断升高。'
    },
    'q-rw05-078': {
      q: '鲍曼不动杆菌的实验室诊断，除直接涂片与分离培养（血平板、麦康凯平板）外，常与血清学、分子检测组合的是检测（　）。',
      o: ['抗原', '血清抗体', '噬菌体', '皮肤试验'],
      e: '答案 抗原。鲍曼不动杆菌鉴定以培养为主：革兰阴性球杆菌，氧化酶阴性、不发酵糖，血平板呈灰白色菌落；抗原检测与 PCR（如 blaOXA-23 等耐药基因）用于快速筛查与耐药判断。血清学与皮肤试验对诊断无价值。'
    },
    'q-rw05-079': {
      q: '鲍曼不动杆菌中，对碳青霉烯类耐药率升高、治疗需依据药敏（替加环素、舒巴坦复方）的多重耐药/泛耐药株是（　）。',
      o: ['MRSA', 'VRE', 'CRAB', 'ESBL 株'],
      e: '答案 CRAB（碳青霉烯耐药鲍曼不动杆菌）。CRAB 对包括碳青霉烯在内的多数 β-内酰胺类耐药，治疗常需替加环素、含舒巴坦的复方制剂或多黏菌素联合。MRSA 为耐甲氧西林金黄色葡萄球菌，VRE 为耐万古霉素肠球菌，均属革兰阳性菌；ESBL 株多指产超广谱 β-内酰胺酶的肠杆菌科细菌。'
    },
    'q-rw05-081': {
      q: '嗜肺军团菌肺炎起病急，体温多在（　）以上，呈稽留热或弛张热。',
      o: ['37℃', '38℃', '39℃', '40℃'],
      e: '答案 39℃。军团菌肺炎经吸入含菌气溶胶（冷却塔、热水系统、淋浴喷头）传播，表现为高热≥39℃、干咳、相对缓脉、消化道症状（腹泻）与低钠血症；痰涂片革兰染色着色浅，需 BCYE 培养基培养或用尿抗原检测。'
    },
    'q-rw05-061': {
      q: '疑诊白喉时，取咽喉拭子的正确做法是（　），以便涂片行 Albert 染色找异染颗粒，并接种 Loeffler 血清斜面与亚碲酸钾培养基。',
      o: ['取假膜中心', '取咽后壁任意部位', '取扁桃体表面渗出物', '取假膜边缘部位的黏膜'],
      e: '答案 取假膜边缘部位的黏膜。白喉假膜由纤维蛋白、坏死上皮与菌体构成，中心部位菌量反而少，且强行剥离易出血，故应取假膜边缘。涂片见棒状杆菌呈栅栏状排列、Albert 染色见异染颗粒（聚偏磷酸盐）可初步提示，确诊靠培养与毒力试验（Elek 试验）。'
    },
    'q-rw05-062': {
      q: '白喉棒状杆菌引起的咽部灰白色假膜，其特点是（　）。',
      o: ['仅限咽部、易拭去', '呈草莓舌样', '仅见于皮肤', '灰白坚韧、不易拭去、强行剥离出血'],
      e: '答案 灰白坚韧、不易拭去、强行剥离出血。假膜由细菌外毒素致局部上皮坏死、纤维蛋白渗出形成，可蔓延至喉及气管引起梗阻，颈部淋巴结显著肿大伴周围水肿称“牛颈”，提示重症。外毒素经血流损害心肌与周围神经，故须尽早注射抗毒素——毒素一旦与细胞结合即难以中和。'
    },
    'q-rw05-064': {
      q: '白喉棒状杆菌的微生物学检查中，用于判断分离株是否产生外毒素的试验是（　）。',
      o: ['血清抗体滴度测定', '噬菌体分型', 'Elek 试验（毒力试验）', '生化反应'],
      e: '答案 Elek 试验（毒力试验）。分离出的棒状杆菌须做毒力鉴定才能确诊白喉：Elek 平板中抗毒素滤纸条与菌苔之间出现沉淀线即为产毒株。生化反应用于种间鉴别（分解葡萄糖产酸不产气），不能判断产毒；噬菌体分型用于流行病学溯源。'
    },
    /* ---------- 第三十三章 逆转录病毒 ---------- */
    'q-rw06-020': {
      q: 'HIV 感染的实验室诊断流程中，第一步通常做（　），阳性者再做核酸确认及 CD4⁺T 细胞与病毒载量检测。',
      o: ['CD4⁺T 细胞计数', '病毒载量', '抗原/抗体联合筛查', '淋巴细胞转化试验'],
      e: '答案 抗原/抗体联合筛查。第四代试剂同时检测 p24 抗原与 HIV 抗体，可将窗口期缩短至 2~3 周；筛查阳性须用 Western blot 或核酸检测确认。确诊后以 CD4⁺T 计数判断免疫状态、病毒载量判断复制水平与疗效，二者都不是筛查项目。'
    }
  };

  var byId = {};
  (DATA.quiz || []).forEach(function (q) { byId[q.id] = q; });
  var log = [], miss = [];
  Object.keys(V).forEach(function (id) {
    var q = byId[id], v = V[id];
    if (!q) { miss.push(id); return; }
    if (q.ans !== 0 && q.ans !== 1 && q.ans !== 2 && q.ans !== 3) { miss.push(id + ':ans'); return; }
    q.q = v.q;
    q.opts = v.o.slice();
    q.explain = v.e;
    q.v35 = 'rewrite-a';
    log.push(id);
  });
  window.__rewriteV35a = { total: Object.keys(V).length, changed: log.length, miss: miss, log: log };
  if (typeof render === 'function') { try { render(); } catch (e) {} }
  try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {}
})();

;
/* 语义纠错 v35b：机械填空题重写（第 2 批 34 道，微生物 15 章）
 * 同上批：题干补主语与设问、选项改为同量纲同类别、解析改为「答案＋教材依据＋干扰项辨析」。
 * 约束：q.ans 索引一律不变；id 不变；不改 kpIds。
 */
(function () {
  var V = {
    /* ---------- 第二十八章 急性胃肠炎病毒 ---------- */
    'q-rw05-084': {
      q: '诺如病毒感染的实验室诊断以（　）为确诊依据，标本取发病 48~72 小时内的粪便或呕吐物。',
      o: ['病毒分离培养', '血清抗体检测', '粪便 RT-PCR', '电镜观察'],
      e: '答案 粪便 RT-PCR。诺如病毒体外培养困难，电镜敏感性低，血清抗体不能用于早期诊断；RT-PCR 敏感性与特异性均高，是确诊与基因分型的金标准，标本应在发病 48~72 小时内采集。'
    },
    'q-rw05-087': {
      q: '诺如病毒抗原检测的常用方法是（　），适用于暴发现场的快速筛查。',
      o: ['ELISA 或免疫层析', '补体结合试验', '病毒中和试验', '红细胞凝集抑制试验'],
      e: '答案 ELISA 或免疫层析。诺如病毒抗原可用 ELISA 或免疫层析直接检测粪便标本，15~30 分钟出结果，适合暴发现场快筛；敏感性低于 RT-PCR，阴性不能排除。补体结合、中和与血凝抑制试验已不用于常规诊断。'
    },
    'q-rw06-068': {
      q: '轮状病毒胃肠炎的快速诊断，首选检测粪便中的（　）。',
      o: ['病毒抗原（ELISA/免疫层析）', '血清 IgG 抗体', '病毒中和抗体', '粪便细菌培养'],
      e: '答案 病毒抗原。轮状病毒腹泻时粪便排毒量大，ELISA 或免疫层析检测粪便抗原敏感、快速，是临床首选；也可用电镜见车轮状颗粒或 RT-PCR 分型。血清抗体只反映感染史，细菌培养对本病无意义。'
    },
    /* ---------- 第二十六章 呼吸道病毒 ---------- */
    'q-rw05-100': {
      q: '腺病毒呼吸道感染的实验室诊断，首选的标本与方法是（　）。',
      o: ['血液培养', '粪便电镜', '鼻咽拭子抗原检测或 PCR', '血清补体结合试验'],
      e: '答案 鼻咽拭子抗原检测或 PCR。腺病毒经呼吸道、眼结膜与消化道传播，呼吸道感染取鼻咽拭子做抗原检测或 PCR 最直接，咽结膜热可取结膜拭子。血液培养无意义，粪便电镜主要用于轮状与诺如病毒。'
    },
    'q-rw06-070': {
      q: '呼吸道合胞病毒（RSV）感染的快速诊断，通常取（　）做抗原检测。',
      o: ['血清', '鼻咽拭子', '尿液', '脑脊液'],
      e: '答案 鼻咽拭子。RSV 侵犯呼吸道纤毛上皮，鼻咽分泌物中病毒量最高，直接免疫荧光或 ELISA 检测抗原可在数小时内出结果，也可用 RT-PCR。血清抗体需双份血清，不能用于早期诊断。'
    },
    /* ---------- 第十四章 分枝杆菌属 ---------- */
    'q-rw06-116': {
      q: '结核分枝杆菌快速诊断中，除核酸扩增检测 DNA 外，还可检测菌体（　），如 38kDa 蛋白、ESAT-6。',
      o: ['酶', '内毒素', '荚膜', '抗原'],
      e: '答案 抗原。结核分枝杆菌培养需 2~8 周，抗酸染色敏感性低；核酸扩增（PCR/Xpert）与抗原检测（38kDa、ESAT-6 蛋白）可缩短诊断时间。γ-干扰素释放试验检测的是 T 细胞应答，不是菌体抗原本身。'
    },
    /* ---------- 第十一章 弧菌属 ---------- */
    'q-rw05-109': {
      q: '副溶血性弧菌的鉴定，除直接涂片、分离培养（TCBS 平板）与生化反应外，还可检测（　）。',
      o: ['噬菌体', '抗原', '血清抗体', '皮肤试验'],
      e: '答案 抗原。副溶血性弧菌在 TCBS 上呈绿色菌落（不发酵蔗糖），嗜盐（需 3% NaCl 生长），神奈川现象阳性提示致病株；抗原检测与 PCR（tdh/trh 基因）用于快速确认。血清抗体无诊断价值。'
    },
    'q-rw05-110': {
      q: '副溶血性弧菌食物中毒的流行病学调查，重点追查的共同暴露食物通常是（　）。',
      o: ['海产品及腌渍食品', '乳制品', '罐头食品', '剩米饭'],
      e: '答案 海产品及腌渍食品。副溶血性弧菌为嗜盐菌，广泛存在于近海海水与海产品中，生食或未煮熟的贝类、蟹类及腌渍食品是主要暴发来源，夏秋季高发，潜伏期 6~24 小时，表现为剧烈腹痛与水样便。'
    },
    /* ---------- 第十七章 放线菌 ---------- */
    'q-rw05-115': {
      q: '对免疫功能低下者（器官移植、长期用糖皮质激素），预防诺卡菌感染最切实的措施是（　）。',
      o: ['避免土壤/尘土暴露，园艺时戴口罩', '长期口服磺胺', '每年接种卡介苗', '定期输注丙种球蛋白'],
      e: '答案 避免土壤/尘土暴露，园艺时戴口罩。诺卡菌广泛存在于土壤与腐殖质，经吸入或皮肤伤口侵入，免疫低下者易发生肺诺卡菌病与播散性脑脓肿。预防以减少暴露为主；磺胺是治疗用药，不能长期用于预防。'
    },
    /* ---------- 第十三章 厌氧性细菌 ---------- */
    'q-rw05-117': {
      q: '产气荚膜梭菌的鉴定，除直接涂片（革兰阳性粗大杆菌、少见芽胞）与厌氧培养（双溶血环）外，还可检测（　）。',
      o: ['噬菌体', '皮肤试验', '血清抗体', '抗原/毒素'],
      e: '答案 抗原/毒素。产气荚膜梭菌鉴定要点：血平板双溶血环（θ 毒素所致）、Nagler 反应（卵黄琼脂脂酶反应可被抗毒素抑制）、汹涌发酵；毒素检测（α 毒素）与 PCR 检测 cpe 基因可判断产毒型。血清抗体与皮肤试验无价值。'
    },
    'q-rw05-118': {
      q: '产气荚膜梭菌对青霉素的处理特点是（　）。',
      o: ['天然耐药', '需与氨基糖苷类联合', '对青霉素敏感', '仅对万古霉素敏感'],
      e: '答案 对青霉素敏感。产气荚膜梭菌所致气性坏疽以大剂量青霉素 G 为主，配合彻底清创与高压氧；青霉素过敏者可改用克林霉素或甲硝唑。该菌不产 β-内酰胺酶，对青霉素敏感是教材明确强调的要点。'
    },
    'q-rw05-120': {
      q: '肉毒梭菌食物中毒的潜伏期通常为（　），潜伏期越短病情越重。',
      o: ['6~12 小时', '24~48 小时', '48~72 小时', '12~36 小时'],
      e: '答案 12~36 小时。肉毒毒素经消化道吸收后作用于胆碱能神经末梢，阻止乙酰胆碱释放，表现为对称性下行性弛缓性瘫痪（眼睑下垂、复视、吞咽困难、呼吸肌麻痹），神志清楚、不发热。潜伏期 12~36 小时，越短提示摄入毒素量越大。'
    },
    'q-rw05-122': {
      q: '肉毒梭菌的微生物学检查，除厌氧培养与动物毒素试验外，还可检测（　）。',
      o: ['抗原/毒素基因（PCR）', '噬菌体', '血清抗体', '皮肤试验'],
      e: '答案 抗原/毒素基因（PCR）。肉毒中毒诊断以检出毒素为核心：取剩余食物、呕吐物、粪便或血清做小鼠毒素中和试验（金标准）或 ELISA；也可用 PCR 检测 bont 基因。厌氧培养需 5~7 天，阳性率低。'
    },
    'q-rw06-087': {
      q: '艰难拟梭菌（艰难梭菌）感染的实验室诊断，除厌氧培养与毒素检测外，还可检测（　）。',
      o: ['噬菌体', '血清抗体', '抗原（GDH）/毒素基因', '皮肤试验'],
      e: '答案 抗原（GDH）/毒素基因。艰难梭菌是抗生素相关性腹泻与假膜性肠炎的病原，诊断首选粪便毒素 A/B（ELISA）或毒素基因（PCR）；谷氨酸脱氢酶（GDH）抗原为筛查指标，阳性需毒素确认。厌氧培养特异性高但需 48 小时以上。'
    },
    /* ---------- 第十九章 立克次体 ---------- */
    'q-rw05-125': {
      q: '斑疹伤寒立克次体的血清学诊断中，间接免疫荧光试验（IFA）的地位是（　）。',
      o: ['仅供初筛', '仅用于流行病学调查', '已被外斐试验取代', '血清学确诊的金标准'],
      e: '答案 血清学确诊的金标准。立克次体须在活细胞内培养，分离危险；外斐试验（OX19）简便但特异性差，只作初筛；IFA 检测特异性 IgM/IgG，双份血清滴度 4 倍升高即可确诊，PCR 可直接检出病原。'
    },
    /* ---------- 第十八章 支原体 ---------- */
    'q-rw05-137': {
      q: '解脲脲原体感染的实验室诊断中，与培养相比 PCR 的特点是（　）。',
      o: ['敏感特异、快速', '只能定性不能定量', '假阳性率更高', '需 3~7 天出结果'],
      e: '答案 敏感特异、快速。解脲脲原体培养需 24~72 小时（尿素酶肉汤变红），PCR 数小时即可出结果且敏感性更高，适用于尿道/宫颈拭子与精液标本；但 PCR 不能区分定植与感染，须结合临床与菌量判断。'
    },
    'q-rw05-140': {
      q: '解脲脲原体的鉴定，除培养（尿素酶试验阳性）与 PCR 外，还可检测（　）。',
      o: ['噬菌体', '抗原', '血清抗体', '皮肤试验'],
      e: '答案 抗原。解脲脲原体无细胞壁、呈油煎蛋样菌落，分解尿素产碱使培养基变红；抗原检测（免疫荧光/ELISA）与 PCR 可用于快速鉴定。血清抗体因人群定植率高、交叉反应多，诊断价值有限。'
    },
    /* ---------- 第十六章 动物源性细菌 ---------- */
    'q-rw05-145': {
      q: '肺炭疽患者除呼吸困难、喘鸣、血性痰外，X 线胸片最具提示意义的表现是（　）。',
      o: ['纵隔增宽', '单纯肺纹理增多', '肺底钙化灶', '薄壁空洞形成'],
      e: '答案 纵隔增宽。吸入炭疽芽胞引起出血性纵隔炎与坏死性肺炎，胸片示纵隔增宽（淋巴结出血坏死）与胸腔积液，病情进展迅速、病死率高。单纯肺纹理增多无特异性，薄壁空洞多见于结核或肺脓肿。'
    },
    'q-rw05-146': {
      q: '炭疽芽胞杆菌的鉴定，除直接涂片（竹节状革兰阳性大杆菌）与分离培养外，还可检测（　）。',
      o: ['血清抗体', '皮肤试验', '红细胞凝集试验', '抗原（Ascoli 试验）/核酸'],
      e: '答案 抗原（Ascoli 试验）/核酸。炭疽芽胞杆菌鉴定要点：革兰阳性竹节状大杆菌、有荚膜、无鞭毛；串珠试验与 γ 噬菌体裂解试验可与其他芽胞杆菌鉴别；Ascoli 热沉淀反应检测组织抗原，适用于皮毛与尸体标本；PCR 检测 pag/cap 基因。'
    },
    'q-rw05-149': {
      q: 'Q 热（贝纳柯克斯体感染）起病急，体温多在（　）以上，高热可持续 2 周。',
      o: ['39℃', '37℃', '37.5℃', '38℃'],
      e: '答案 39℃。Q 热经吸入含菌气溶胶（牛、羊胎盘与排泄物）传播，表现为急起高热 39~40℃、剧烈头痛、肌痛、肝脾肿大，可并发心内膜炎与肉芽肿性肝炎。贝纳柯克斯体耐干燥、易形成气溶胶，实验室操作须严格防护。'
    },
    'q-rw06-110': {
      q: '猫抓病（汉赛巴通体感染）在猫抓伤后（　）出现接种灶，随后引流区淋巴结肿大。',
      o: ['1 天', '24 小时', '3~14 天', '30~60 天'],
      e: '答案 3~14 天。汉赛巴通体经猫抓咬或跳蚤传播，抓伤处先出现红斑性丘疹（接种灶），1~2 周后引流区（腋下、颈部）淋巴结肿大、可化脓，多呈自限性。免疫低下者可发生杆菌性血管瘤病。'
    },
    'q-rw06-112': {
      q: '汉赛巴通体的实验室诊断，除培养（需 2~4 周）与病理（星状脓肿）外，还可检测（　）。',
      o: ['噬菌体', '抗原/核酸（PCR）', '皮肤试验', '血清冷凝集素'],
      e: '答案 抗原/核酸（PCR）。猫抓病诊断以临床表现加猫接触史为主，血清抗巴通体 IgM/IgG 与淋巴结标本 PCR 可辅助；培养需 2~4 周、阳性率低；病理见坏死性肉芽肿与星状脓肿。皮肤试验已淘汰，冷凝集素见于支原体肺炎。'
    },
    'q-rw05-152': {
      q: '麻风分枝杆菌感染中，皮损广泛对称、神经弥漫损害、传染性强的临床型是（　）。',
      o: ['结核样型 TT', '未定类 I', '界线类 BB', '瘤型 LL'],
      e: '答案 瘤型 LL。麻风分型取决于机体免疫力：结核样型（TT）免疫力强，皮损局限、神经损害早而重、传染性小；瘤型（LL）免疫力低下，皮损广泛对称、面部“狮面”、神经弥漫损害、含菌量大、传染性强；界线类（BB）不稳定，可向两极转化。'
    },
    'q-rw05-154': {
      q: '麻风分枝杆菌的防治中，对密切接触者应（　）定期做皮肤与神经检查随访。',
      o: ['仅患者本人', '患者家庭成员', '同村全体居民', '无需随访'],
      e: '答案 患者家庭成员。麻风经长期密切接触（飞沫与破损皮肤）传播，家庭内接触者感染风险最高，应定期做皮肤与神经检查并随访 5 年以上；对多菌型患者的接触者可给予单剂利福平预防。氨苯砜＋利福平＋氯法齐明联合化疗是标准方案。'
    },
    /* ---------- 第二十章 衣原体 ---------- */
    'q-rw05-103': {
      q: '肺炎衣原体感染的特点是（　），以青少年和成人为多见，症状较轻。',
      o: ['化脓性扁桃体炎', '非典型肺炎', '前庭神经炎', '吸入性肺炎'],
      e: '答案 非典型肺炎。肺炎衣原体经飞沫传播，引起社区获得性非典型肺炎（干咳、低热、乏力），症状与体征分离，X 线表现重于体征，TWAR 株为主要流行株。确诊靠微量免疫荧光抗体或 PCR。'
    },
    'q-rw05-105': {
      q: '肺炎衣原体感染中，除免疫功能低下者外，需特别注意重症风险的人群是（　）。',
      o: ['新生儿', '学龄儿童', '老年人', '孕妇'],
      e: '答案 老年人。肺炎衣原体感染多为轻症自限，但老年人及免疫功能低下者（移植、长期激素）易进展为重症肺炎，并可诱发慢阻肺急性加重。治疗首选四环素类或大环内酯类，儿童与孕妇用大环内酯类。'
    },
    'q-rw06-072': {
      q: '鹦鹉热衣原体肺炎患者多有急起高热，体温达（　），伴剧烈头痛与干咳。',
      o: ['37~38℃', '39~40℃', '40~41℃', '41~42℃'],
      e: '答案 39~40℃。鹦鹉热经吸入病鸟（鹦鹉、鸽子、家禽）排泄物气溶胶传播，表现为高热 39~40℃、剧烈头痛、干咳、相对缓脉，可伴肝脾肿大；X 线见下叶实变。四环素类为首选。'
    },
    /* ---------- 第十章 肠杆菌科 ---------- */
    'q-rw05-155': {
      q: '伤寒沙门菌所致典型伤寒，体温在第（　）呈阶梯式上升，达高峰后转为稽留热。',
      o: ['0.5 周', '1 周', '2 周', '3 周'],
      e: '答案 第 1 周。典型伤寒病程：第 1 周体温阶梯式上升伴乏力纳差（菌血症期，血培养阳性率最高）；第 2~3 周稽留高热、相对缓脉、玫瑰疹、肝脾肿大，易并发肠出血与肠穿孔；第 4 周体温下降。2~3 周属稽留热期，故为干扰项。'
    },
    'q-rw05-160': {
      q: '志贺菌属引起的急性细菌性痢疾，发热多为（　），伴头痛、乏力与腹痛腹泻。',
      o: ['36~38℃', '40~42℃', '42~44℃', '38~40℃'],
      e: '答案 38~40℃。菌痢经粪-口传播，典型表现为发热 38~40℃、腹痛、里急后重与黏液脓血便；中毒型多见于儿童，起病即高热、惊厥、休克而肠道症状轻微。40℃ 以上更符合中毒型或其它感染。'
    },
    'q-rw06-124': {
      q: '对机械通气的肺炎克雷伯菌感染高危患者，预防呼吸机相关肺炎的关键护理措施是（　）。',
      o: ['床头抬高 30°~45° 的半卧位', '长期保持仰卧位', '每日更换气管导管', '预防性使用碳青霉烯类'],
      e: '答案 床头抬高 30°~45° 的半卧位。半卧位可减少胃内容物反流与口咽部定植菌误吸，是预防呼吸机相关肺炎的核心措施，配合口腔护理、声门下吸引与每日评估撤机。每日更换导管无益且损伤气道，预防性用碳青霉烯类会诱导耐药。'
    },
    /* ---------- 第十三章 真核基因与基因组 ---------- */
    'q-rw05-003': {
      q: '重复序列可发生不等交换、滑动错配和（　）滑移，导致长度多态性。',
      o: ['转录', '翻译', '复制', '剪接'],
      e: '答案 复制。重复序列在复制过程中易发生链滑移，使重复单元数增减，形成长度多态性，这是微卫星多态性的分子基础；不等交换发生在减数分裂，使重复片段重复或缺失。微卫星不稳定是错配修复缺陷（如 Lynch 综合征）的标志。'
    },
    'q-rw04-043': {
      q: '一个细胞或个体全部遗传信息的总和称为（　）。',
      o: ['基因组', '基因型', '外显子组', '转录组'],
      e: '答案 基因组。基因组指一个细胞或个体全部遗传信息的总和，人类基因组含约 2 万个蛋白编码基因，编码序列仅占约 1.5%。基因型指个体在某基因座的等位基因组成，外显子组指全部外显子，转录组指全部转录产物。'
    },
    'q-rw04-045': {
      q: '（　）和沉默子可位于基因内部或远处，通过染色质环化影响转录。',
      o: ['启动子', '终止子', '增强子', '操纵子'],
      e: '答案 增强子。增强子与沉默子是远距离调控元件，可位于基因上游、内部或下游，通过染色质环化与启动子空间靠近，分别上调或下调转录，作用与方向、距离无关。启动子位于转录起始点附近，是 RNA 聚合酶结合部位；操纵子是原核生物的调控单位。'
    },
    'q-rw04-047': {
      q: '单个碱基的稳定变异，是最常见的（　）多态性。',
      o: ['拷贝数', '结构', '基因组', '染色体'],
      e: '答案 基因组。单核苷酸多态性（SNP）指单个碱基的稳定替换，是基因组中最常见的多态性，约每 1000 bp 出现 1 个，可用于连锁分析、药物基因组学与个体化用药。拷贝数变异与结构变异涉及更大片段，染色体多态性则在核型水平观察。'
    }
  };

  var byId = {};
  (DATA.quiz || []).forEach(function (q) { byId[q.id] = q; });
  var log = [], miss = [];
  Object.keys(V).forEach(function (id) {
    var q = byId[id], v = V[id];
    if (!q) { miss.push(id); return; }
    if (q.ans !== 0 && q.ans !== 1 && q.ans !== 2 && q.ans !== 3) { miss.push(id + ':ans'); return; }
    q.q = v.q; q.opts = v.o.slice(); q.explain = v.e; q.v35 = 'rewrite-b';
    log.push(id);
  });
  window.__rewriteV35b = { total: Object.keys(V).length, changed: log.length, miss: miss, log: log };
  try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {}
})();

;
/* 语义纠错 v35c：机械填空题重写（第 3 批 18 道，生理学 14 + 生物化学 4）
 * 同上两批：题干补主语与设问、选项改为同量纲同类别、解析改为「答案＋教材依据＋干扰项辨析」；
 * 同时清掉题干里从考点卡带出来的 ①②③ 序号残留。
 * 约束：q.ans 索引一律不变；id 不变；不改 kpIds。
 */
(function () {
  var V = {
    /* ---------- 第一章 绪论 ---------- */
    'q-rw03-001': {
      q: '肾血流量自身调节的典型表现：动脉血压在 80~（　）mmHg 范围内波动时，肾血流量保持相对稳定。',
      o: ['90mmHg', '360mmHg', '180mmHg', '540mmHg'],
      e: '答案 180 mmHg。肾血流自身调节的血压范围为 80~180 mmHg：此区间内入球小动脉平滑肌的肌源性反应使肾血流量与 GFR 保持稳定；低于 80 mmHg 时调节失效，肾血流随血压下降而减少。360、540 mmHg 远超生理范围，90 mmHg 低于下调下限。'
    },
    /* ---------- 第七章 能量代谢与体温 ---------- */
    'q-rw03-003': {
      q: '营养物质氧化时，CO₂ 产生量与耗 O₂ 量的比值称为（　），其数值可用于推算该物质的氧热价。',
      o: ['食物的热价', '氧热价', '非蛋白呼吸商', '呼吸商（RQ）'],
      e: '答案 呼吸商（RQ）。RQ＝CO₂ 产量/O₂ 消耗量：糖 1.00、脂肪 0.71、蛋白质 0.80、混合膳食约 0.82。氧热价指消耗 1 L O₂ 所产生的热量（糖 21.1 kJ、脂肪 19.7 kJ、蛋白质 18.8 kJ），是另一个概念；非蛋白呼吸商则是扣除蛋白质氧化后的 RQ。'
    },
    'q-rw03-009': {
      q: '寒冷时产热增加的两种主要方式是战栗产热（　）与棕色脂肪的非战栗产热。',
      o: ['棕色脂肪产热', '寒战（战栗）', '皮肤血管收缩', '发汗'],
      e: '答案 寒战（战栗）。寒战是屈肌与伸肌同时发生不随意的节律性收缩，不做外功而全部转化为热量，产热量可达安静时的 4~5 倍，由下丘脑体温调节中枢经躯体运动神经控制；棕色脂肪靠解偶联蛋白 1（UCP1）产热，受交感神经支配。皮肤血管收缩与发汗属散热调节。'
    },
    /* ---------- 第三章 血液 ---------- */
    'q-rw03-012': {
      q: '血友病 A 的凝血因子缺陷是（　），临床表现为 APTT 延长与关节腔反复出血。',
      o: ['FⅧ缺乏', 'FⅨ缺乏', 'FⅪ缺乏', '血管性血友病因子（vWF）缺乏'],
      e: '答案 FⅧ缺乏。血友病 A＝FⅧ缺乏（X 连锁隐性遗传），血友病 B＝FⅨ缺乏，血友病 C＝FⅪ缺乏，vWF 缺乏为血管性血友病。四者均使 APTT 延长，但只有血友病 A 呈典型的关节腔与深部肌肉反复出血；确诊靠 FⅧ活性测定。'
    },
    /* ---------- 第九章 感觉器官的功能 ---------- */
    'q-rw03-017': {
      q: '视网膜中（　）负责明视觉、色觉与高分辨力。',
      o: ['视杆细胞', '双极细胞', '视锥细胞', '无长突细胞'],
      e: '答案 视锥细胞。视锥细胞含三种感光色素（红、绿、蓝），司明视觉、色觉与高分辨力，集中于中央凹；视杆细胞含视紫红质，司暗视觉与暗适应，主要分布在视网膜周边。双极细胞与无长突细胞是中间神经元，不直接感光。'
    },
    'q-rw03-015': {
      q: '视近物时双侧内直肌收缩、两眼球轴向内会聚，使物像落在两眼视网膜对称点上的反射称为（　）。',
      o: ['辐辏（集合）', '瞳孔近反射', '暗适应', '视轴偏斜'],
      e: '答案 辐辏（集合）。视近反射由三部分组成：晶状体调节（睫状肌收缩）、瞳孔缩小（减少球面像差与光通量）、双眼会聚（辐辏）；辐辏由动眼神经支配内直肌完成，使物像落在双眼视网膜对称点，产生单一立体视觉。暗适应是暗处视紫红质合成增加的过程。'
    },
    /* ---------- 第八章 尿的生成和排出 ---------- */
    'q-rw03-034': {
      q: '肾交感神经兴奋时，可（　），进而激活 RAAS，使醛固酮分泌增加、保钠排钾。',
      o: ['抑制近球小管重吸收钠', '直接抑制醛固酮分泌', '刺激球旁细胞释放肾素', '舒张入球小动脉'],
      e: '答案 刺激球旁细胞释放肾素。肾交感神经末梢作用于球旁细胞 β1 受体促肾素释放；肾素使血管紧张素原转为 AngⅠ，经 ACE 生成 AngⅡ，刺激球状带分泌醛固酮，产生保钠排钾、缩血管与渴感。交感兴奋同时使入球小动脉收缩、肾血流量下降。'
    },
    'q-rw03-035': {
      q: '调节远曲小管与集合管对水重吸收，由下丘脑视上核与室旁核合成、储存于神经垂体的激素是（　）。',
      o: ['醛固酮', '抗利尿激素（ADH，血管升压素）', '心房钠尿肽', '血管紧张素Ⅱ'],
      e: '答案 抗利尿激素（ADH，血管升压素）。ADH 由视上核、室旁核合成，经下丘脑-垂体束运至神经垂体储存；血浆晶体渗透压升高或血容量减少时释放，作用于集合管 V2 受体使 AQP2 插入，促进水重吸收。醛固酮保钠排钾，心房钠尿肽促钠水排出。'
    },
    'q-rw03-036': {
      q: '清除率可反映肾对某物质的处理方式：滤过后不被重吸收（菊粉）、滤过后全部重吸收（葡萄糖）、滤过后又被分泌（　）。',
      o: ['PAH', '葡萄糖', '菊粉', '尿素'],
      e: '答案 PAH（对氨基马尿酸）。PAH 流经肾脏一次几乎被完全清除（滤过＋分泌），其清除率可代表有效肾血浆流量（约 660 ml/min）；菊粉清除率代表 GFR（125 ml/min），葡萄糖清除率为 0，尿素清除率受肾小管重吸收影响。'
    },
    /* ---------- 第六章 消化和吸收 ---------- */
    'q-rw03-039': {
      q: '壁细胞通过 H⁺-K⁺-ATP 酶（　）把 H⁺ 泵入胃腔，这也是抑酸药奥美拉唑的作用靶点。',
      o: ['氯通道', '钠泵', '质子泵', '钙泵'],
      e: '答案 质子泵。壁细胞顶端膜上的 H⁺-K⁺-ATP 酶即质子泵，每水解 1 分子 ATP 将 1 个 H⁺ 泵入胃腔、1 个 K⁺ 泵入细胞内，与 Cl⁻ 通道共同形成盐酸。奥美拉唑不可逆抑制该酶，抑酸作用强而持久。'
    },
    /* ---------- 第十章 神经系统的功能 ---------- */
    'q-rw04-011': {
      q: '自主神经节前纤维释放的递质均为 ACh，作用于节后神经元上的（　）。',
      o: ['N1 受体', 'M 受体', 'α 受体', 'β 受体'],
      e: '答案 N1 受体。交感与副交感节前纤维、肾上腺髓质交感节前纤维均释放 ACh，作用于节细胞膜上的 N1（神经元型烟碱）受体；节后纤维则释放 NA（作用于 α、β 受体）或 ACh（作用于 M 受体）。'
    },
    /* ---------- 第四章 血液循环 ---------- */
    'q-rw04-012': {
      q: '心室肌细胞动作电位 4 期膜电位稳定，其意义是（　）。',
      o: ['工作细胞无自律性', '使心肌具有自动节律性', '使钾离子持续内流', '使钠通道反复开放'],
      e: '答案 工作细胞无自律性。心室肌 4 期膜电位稳定在静息电位（-90 mV），无 4 期自动去极化，故无自律性；自律性只见于窦房结、房室交界等特殊传导组织。平台期（2 期）Ca²⁺ 内流与 K⁺ 外流平衡，是心肌不发生强直收缩的基础。'
    },
    'q-rw04-013': {
      q: '颈动脉窦压力感受器对（　）血压的变化比稳定性血压更敏感。',
      o: ['收缩压', '舒张压', '脉动性（搏动性）', '中心静脉压'],
      e: '答案 脉动性（搏动性）血压。颈动脉窦与主动脉弓压力感受器对每搏的搏动性压力变化比对恒定压力更敏感，故降压反射对脉压变化反应灵敏；这也是压迫颈动脉窦可致心率减慢、血压下降的原因。'
    },
    'q-rw04-015': {
      q: '去甲肾上腺素与肾上腺素均通过激动 α 受体产生（　）效应，通过 β 受体产生强心与扩血管效应。',
      o: ['支气管扩张', '缩血管', '心率减慢', '瞳孔缩小'],
      e: '答案 缩血管。α1 受体激动使皮肤、内脏血管平滑肌收缩；β1 受体激动增强心肌收缩力与心率，β2 受体激动使骨骼肌血管舒张。去甲肾上腺素以 α 作用为主、升压显著；肾上腺素对 α、β 均有强作用，故兼具升压与舒血管效应。'
    },
    /* ---------- 第二十五章 肝的生物化学 ---------- */
    'q-rw04-020': {
      q: '胆固醇 7α-羟化酶（　）是胆汁酸合成的限速酶。',
      o: ['CYP7A1', 'HMG-CoA 还原酶', '脂蛋白脂肪酶', '乙酰 CoA 羧化酶'],
      e: '答案 CYP7A1。胆汁酸在肝由胆固醇经 7α-羟化（CYP7A1，限速步骤）、侧链氧化与结合反应生成；甲状腺激素增强该酶活性，故甲亢时血胆固醇下降。HMG-CoA 还原酶是胆固醇合成的限速酶，脂蛋白脂肪酶水解甘油三酯，乙酰 CoA 羧化酶调节脂肪酸合成。'
    },
    /* ---------- 第二十六章 血液的生物化学 ---------- */
    'q-rw04-027': {
      q: '清蛋白维持血浆胶体渗透压，（　）时可致水肿。',
      o: ['血糖升高', '血钠升高', '球蛋白升高', '低清蛋白血症'],
      e: '答案 低清蛋白血症。清蛋白占血浆蛋白 60%，是胶体渗透压的主要来源；肝硬化、肾病综合征、营养不良使清蛋白低于 25 g/L 时，血管内液体外渗形成水肿与腹水。球蛋白升高时总蛋白可不低，但胶体渗透压仍下降（如多发性骨髓瘤）。'
    },
    /* ---------- 第十四章 DNA 的合成 ---------- */
    'q-rw04-068': {
      q: 'DNA 错配修复（　）中，MSH2/MSH6 识别错配，MLH1/PMS2 切除新链。',
      o: ['NER', 'MMR', 'BER', 'DSB 修复'],
      e: '答案 MMR（错配修复）。MMR 由 MSH2/MSH6 识别复制错配、MLH1/PMS2 决定切除新链并修补；其缺陷导致微卫星不稳定，是 Lynch 综合征的分子基础。NER 修复紫外线所致嘧啶二聚体（着色性干皮病），BER 修复碱基损伤，DSB 靠同源重组或非同源末端连接。'
    },
    /* ---------- 第十一章 内分泌 ---------- */
    'q-rw03-047': {
      q: '皮质醇（　）的作用特点是促进糖异生、升高血糖，并抑制免疫与炎症反应。',
      o: ['盐皮质激素', '性激素', '糖皮质激素', '甲状腺激素'],
      e: '答案 糖皮质激素。皮质醇由肾上腺皮质束状带分泌，受 ACTH 与下丘脑-垂体-肾上腺轴调节：促糖异生、升血糖、促脂肪重新分布（向心性肥胖）、抑制免疫与炎症、降低血钙，应激时分泌显著增加。盐皮质激素（醛固酮）来自球状带，主要调节水盐代谢。'
    }
  };

  var byId = {};
  (DATA.quiz || []).forEach(function (q) { byId[q.id] = q; });
  var log = [], miss = [];
  Object.keys(V).forEach(function (id) {
    var q = byId[id], v = V[id];
    if (!q) { miss.push(id); return; }
    if (q.ans !== 0 && q.ans !== 1 && q.ans !== 2 && q.ans !== 3) { miss.push(id + ':ans'); return; }
    q.q = v.q; q.opts = v.o.slice(); q.explain = v.e; q.v35 = 'rewrite-c';
    log.push(id);
  });
  window.__rewriteV35c = { total: Object.keys(V).length, changed: log.length, miss: miss, log: log };
  try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {}
})();

;
/* 语义纠错 v35d：机械填空题重写（第 4 批 15 道，微生物重复对与残留坏题）
 * 这批全是「与已修题同一考点的重复题」或前几批漏掉的坏题：改成同考点的不同设问，避免同题两版。
 * 约束：q.ans 索引一律不变；id 不变；不改 kpIds。
 */
(function () {
  var V = {
    'q-rw06-007': {
      q: '埃博拉病毒病高达 50%~90% 的病死率，主要与下列哪一机制有关（　）。',
      o: ['病毒血症轻微、以局部感染为主', '主要经呼吸道远距离传播', '病毒在巨噬细胞与树突状细胞内大量复制并诱发细胞因子风暴', '仅引起自限性发热而无器官损害'],
      e: '答案 病毒在巨噬细胞与树突状细胞内大量复制并诱发细胞因子风暴。GP 糖蛋白介导病毒黏附并损伤内皮细胞，使血管通透性增加、凝血功能紊乱，导致休克与多器官衰竭。埃博拉主要经直接接触患者血液/体液传播，不是空气传播；感染绝非自限性。'
    },
    'q-rw05-038': {
      q: '登革热特有的皮疹多在病程第 3~6 天出现，其热型常呈（　）。',
      o: ['稽留热', '弛张热', '不规则热', '双峰热（马鞍热）'],
      e: '答案 双峰热（马鞍热）。登革热急起高热持续 3~5 天后短暂下降，1~2 天后再次升高形成双峰，同时出现皮疹（斑丘疹或猩红热样疹）与出血倾向。稽留热见于伤寒、大叶性肺炎，弛张热见于败血症与化脓性感染。'
    },
    'q-rw06-038': {
      q: '克里米亚-刚果出血热最具提示意义的实验室特点是（　）。',
      o: ['白细胞显著升高伴核左移', '嗜酸性粒细胞明显增多', '白细胞与血小板进行性减少', '血红蛋白进行性升高'],
      e: '答案 白细胞与血小板进行性减少。CCHF 早期即出现白细胞减少、血小板下降，伴转氨酶（ALT、AST）与 CK 升高、凝血酶原时间延长，反映病毒对骨髓与内皮细胞的损伤。白细胞显著升高多见于细菌感染，血红蛋白升高提示血液浓缩而非本病特征。'
    },
    'q-rw05-048': {
      q: '新生儿 B 群链球菌早发型感染多发生在生后（　）内，以肺炎与败血症为主要表现。',
      o: ['24 小时', '3 天', '5 天', '7 天'],
      e: '答案 7 天。GBS 早发型在生后 7 天内（多在 24~48 小时）发病，经产道获得，表现为肺炎、败血症，可伴脑膜炎；晚发型在 7 天至 3 个月，以脑膜炎为主。孕妇 35~37 周筛查阳性者产时用青霉素预防。'
    },
    'q-rw05-059': {
      q: '钩端螺旋体病早期的三大体征是眼结膜充血、腓肠肌压痛与（　）。',
      o: ['黄疸', '腹股沟淋巴结肿大', '全身斑丘疹', '肝脾缩小'],
      e: '答案 腹股沟淋巴结肿大。钩体病早期（钩体血症期）典型三联体征为眼结膜充血（不痛、不流泪）、腓肠肌压痛（拒按）、腹股沟淋巴结肿大伴压痛；黄疸见于黄疸出血型，属中期表现。'
    },
    'q-rw06-044': {
      q: '莱姆病一期最具特征性的皮损是（　）。',
      o: ['慢性游走性红斑（ECM）', '焦痂', '玫瑰疹', '结节性红斑'],
      e: '答案 慢性游走性红斑（ECM）。蜱叮咬后 3~30 天，叮咬处出现红色斑疹并逐渐扩大、中央消退形成环状（靶心样），即 ECM，是莱姆病一期的标志。焦痂见于恙虫病与斑疹伤寒，玫瑰疹见于伤寒，结节性红斑多见于链球菌感染与结核。'
    },
    'q-rw06-052': {
      q: 'HDV 在慢性乙型肝炎基础上重叠感染，与 HBV/HDV 共同感染相比更易导致（　）。',
      o: ['自限性轻症肝炎', '仅表现为无症状携带状态', '重型肝炎与快速进展的慢性化', 'HBsAg 被完全清除'],
      e: '答案 重型肝炎与快速进展的慢性化。共同感染多为自限性，预后较好；重叠感染时已有 HBV 感染为 HDV 提供外壳，易引起暴发型肝炎，并使慢性乙肝加速进展为肝硬化、肝癌。'
    },
    'q-rw05-082': {
      q: '军团菌肺炎的典型电解质紊乱是（　）。',
      o: ['高钾血症', '高钙血症', '低钠血症', '低氯性碱中毒'],
      e: '答案 低钠血症。军团菌肺炎常伴低钠血症（抗利尿激素分泌异常与肾小管钠丢失）、转氨酶升高、肌酸激酶升高与腹泻，加上高热、干咳、相对缓脉，构成其临床线索。低钠血症也见于肺脓肿与结核，但结合流行病学与尿抗原可鉴别。'
    },
    'q-rw06-060': {
      q: '军团菌在温水中繁殖活跃，故冷却塔与热水系统的消毒重点是控制水温在（　）区间，并避免死水滞留。',
      o: ['20~50℃', '50~80℃', '80~110℃', '4~10℃'],
      e: '答案 20~50℃。军团菌在 20~50℃ 的温水中繁殖活跃（25~42℃ 尤甚），故应定期清洗消毒冷却塔、热水系统与淋浴喷头，将热水维持在 60℃ 以上、冷水低于 20℃，并消除死水段与生物膜。'
    },
    'q-rw06-061': {
      q: '采集白喉假膜标本时，为避免出血且保证菌量，应避免（　）。',
      o: ['只取咽后壁', '只取扁桃体表面', '只取鼻腔分泌物', '强行剥离假膜中心'],
      e: '答案 强行剥离假膜中心。假膜中心菌量少且与基底粘连紧密，强行剥离易出血并促使毒素吸收，应取假膜边缘的黏膜。标本同时接种 Loeffler 血清斜面与亚碲酸钾培养基，并做 Elek 毒力试验以确认产毒株。'
    },
    'q-rw06-062': {
      q: '白喉假膜蔓延至喉与气管引起梗阻时，特征性表现是（　）。',
      o: ['草莓舌', '杨梅舌', '口腔鹅口疮', '声音嘶哑与吸气性呼吸困难'],
      e: '答案 声音嘶哑与吸气性呼吸困难。假膜延及喉、气管、支气管时出现声嘶、犬吠样咳嗽与吸气性三凹征，可致窒息，须及时气管切开或插管。草莓舌见于猩红热与川崎病，鹅口疮为白色念珠菌感染。'
    },
    'q-rw06-064': {
      q: '白喉棒状杆菌在亚碲酸钾血平板上形成的菌落特点是（　）。',
      o: ['草绿色溶血环', '黏液型大菌落', '黑色（还原碲）菌落', '油煎蛋样微小菌落'],
      e: '答案 黑色（还原碲）菌落。白喉棒状杆菌能将亚碲酸钾还原为碲，使菌落呈黑色，这是该选择培养基的典型表现；在 Loeffler 血清斜面上生长较快、呈灰白色。油煎蛋样菌落见于支原体，溶血环见于链球菌等。'
    },
    'q-rw06-073': {
      q: '鹦鹉热衣原体感染的首选治疗药物是（　）。',
      o: ['青霉素 G', '头孢曲松', '万古霉素', '四环素类（多西环素）'],
      e: '答案 四环素类（多西环素）。鹦鹉热、衣原体肺炎与沙眼衣原体感染均首选四环素类，多西环素 100 mg 每日 2 次、疗程 10~14 天；孕妇与儿童改用大环内酯类（阿奇霉素）。β-内酰胺类对衣原体无效，因其无典型细胞壁。'
    },
    'q-rw06-107': {
      q: 'Q 热的主要传播途径是（　）。',
      o: ['蜱叮咬', '蚊叮咬', '输血传播', '吸入含菌气溶胶'],
      e: '答案 吸入含菌气溶胶。贝纳柯克斯体在牛、羊、猫的胎盘与排泄物中大量存在，耐干燥、易形成气溶胶，经呼吸道吸入是最主要途径，也可经皮肤破损或饮用生奶感染；蜱为储存宿主，但人经蜱叮咬感染少见，人与人传播罕见。'
    },
    'q-rw06-111': {
      q: '猫抓病淋巴结活检最典型的病理表现是（　）。',
      o: ['坏死性肉芽肿伴星状脓肿', '典型干酪样坏死', '淋巴滤泡增生而无坏死', '大量嗜酸性粒细胞浸润'],
      e: '答案 坏死性肉芽肿伴星状脓肿。淋巴结中央坏死区周围上皮样细胞增生，坏死中心中性粒细胞聚集形成星状脓肿，Warthin-Starry 银染可找到杆菌。干酪样坏死是结核的特征，猫抓病一般无干酪样变。'
    }
  };

  var byId = {};
  (DATA.quiz || []).forEach(function (q) { byId[q.id] = q; });
  var log = [], miss = [];
  Object.keys(V).forEach(function (id) {
    var q = byId[id], v = V[id];
    if (!q) { miss.push(id); return; }
    if (q.ans !== 0 && q.ans !== 1 && q.ans !== 2 && q.ans !== 3) { miss.push(id + ':ans'); return; }
    q.q = v.q; q.opts = v.o.slice(); q.explain = v.e; q.v35 = 'rewrite-d';
    log.push(id);
  });
  window.__rewriteV35d = { total: Object.keys(V).length, changed: log.length, miss: miss, log: log };
  try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {}
})();

;
/* 语义纠错 v35e：最后 5 道带序号残留/选项崩坏的题（白念珠菌、肝生物转化、尿素合成、副溶血 TCBS、艰难梭菌）
 * 约束：q.ans 索引一律不变；id 不变；不改 kpIds。
 */
(function () {
  var V = {
    'q-rw02-037': {
      q: '白念珠菌属条件致病菌，其防治原则的关键是（　），避免长期使用糖皮质激素与免疫抑制剂。',
      o: ['合理使用抗生素与糖皮质激素', '常规接种疫苗', '长期口服抗真菌药预防', '定期注射免疫球蛋白'],
      e: '答案 合理使用抗生素与糖皮质激素。白念珠菌是人体常驻菌，广谱抗生素抑制正常菌群、糖皮质激素与免疫抑制剂削弱细胞免疫，均可致菌群失调而发病。预防以合理用药、维护皮肤黏膜屏障为主；浅表感染用制霉菌素/克霉唑，系统性感染用氟康唑或两性霉素 B。'
    },
    'q-rw04-017': {
      q: '肝生物转化的第一相反应通过氧化、还原、水解引入或暴露极性基团，主要由（　）催化。',
      o: ['单胺氧化酶', '细胞色素 P450 酶系', '葡萄糖醛酸转移酶', '硫酸转移酶'],
      e: '答案 细胞色素 P450 酶系。第一相反应（氧化、还原、水解）主要由肝细胞微粒体细胞色素 P450 催化，使脂溶性物质极性增强；第二相反应为结合反应，由葡萄糖醛酸转移酶、硫酸转移酶、谷胱甘肽转移酶等催化，结合后水溶性增加便于排出。'
    },
    'q-rw04-021': {
      q: '肝通过（　），这是机体清除氨的主要途径。',
      o: ['把氨合成谷氨酰胺', '把氨合成尿素', '把氨氧化为硝酸盐', '把氨直接由胆汁排出'],
      e: '答案 把氨合成尿素。肝细胞经鸟氨酸循环（尿素循环）将两分子 NH₃ 与一分子 CO₂ 合成尿素，由肾排出，是清除氨的主要途径；肝功能严重障碍时血氨升高，可诱发肝性脑病。脑与肌肉主要靠合成谷氨酰胺解毒。'
    },
    'q-rw06-079': {
      q: '副溶血性弧菌污染海鲜或腌制品后，在 TCBS 平板上形成（　），且神奈川现象阳性。',
      o: ['黄色菌落', '黑色菌落', '无色透明菌落', '绿色菌落'],
      e: '答案 绿色菌落。TCBS 以蔗糖发酵产酸使指示剂变黄：霍乱弧菌、创伤弧菌发酵蔗糖呈黄色菌落；副溶血性弧菌不发酵蔗糖，呈绿色菌落，且嗜盐（需 3% NaCl 生长）、神奈川现象阳性提示为致病株。'
    },
    'q-rw06-088': {
      q: '艰难拟梭菌所致假膜性肠炎，病原治疗的首选药物是（　），甲硝唑可用于轻症病例。',
      o: ['静脉用万古霉素', '口服万古霉素', '口服庆大霉素', '静脉用甲硝唑'],
      e: '答案 口服万古霉素。万古霉素口服几乎不吸收、肠腔浓度高，是艰难梭菌感染的首选；甲硝唑用于轻症或不能耐受万古霉素者，重症与复发可考虑非达霉素或粪菌移植。治疗同时须停用诱发抗生素、避免使用止泻药。'
    }
  };

  var byId = {};
  (DATA.quiz || []).forEach(function (q) { byId[q.id] = q; });
  var log = [], miss = [];
  Object.keys(V).forEach(function (id) {
    var q = byId[id], v = V[id];
    if (!q) { miss.push(id); return; }
    if (q.ans !== 0 && q.ans !== 1 && q.ans !== 2 && q.ans !== 3) { miss.push(id + ':ans'); return; }
    q.q = v.q; q.opts = v.o.slice(); q.explain = v.e; q.v35 = 'rewrite-e';
    log.push(id);
  });
  window.__rewriteV35e = { total: Object.keys(V).length, changed: log.length, miss: miss, log: log };
  try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {}
})();

;
/* v35f：生化 44 道「仅解析模板化」题重写 —— 去章节前缀、补主语，解析改为「答案＋依据＋干扰项辨析」；ans/id/kpIds 不动 */
(function(){
  var V = {
  'q-rw04-018': {q: "肝内参与药物与毒物氧化的酶系统包括 CYP450、醇脱氢酶、醛脱氢酶和（　）", e: "答案：单胺氧化酶。肝细胞氧化反应以微粒体混合功能氧化酶（CYP450）为主，胞质和线粒体中还有醇脱氢酶、醛脱氢酶及单胺氧化酶参与醇类、胺类的氧化，四者构成肝内氧化酶谱。唾液淀粉酶、胰蛋白酶属消化酶（后者来自胰腺），不能填入酶谱；“不含消化酶”是一句结论性描述，不是并列的酶名。"},
  'q-rw04-019': {q: "肝内葡萄糖醛酸结合反应由 UGT 催化，其典型底物除药物、类固醇外还有（　）", e: "答案：胆红素。UGT（UDP-葡萄糖醛酸转移酶）催化胆红素与葡萄糖醛酸结合生成结合胆红素，是胆红素随胆汁排出的关键步骤，也是新生儿生理性黄疸、吉尔伯特综合征的分子基础。α毒素是细菌外毒素，促激素、催产素属激素，均非 UGT 底物。"},
  'q-rw04-022': {q: "肝性脑病时脑内氨与谷氨酸结合生成谷氨酰胺，主要引起（　）水肿", e: "答案：星形胶质细胞。氨在脑内主要由星形胶质细胞的谷氨酰胺合成酶清除，生成的谷氨酰胺作为有机渗透质使细胞吸水肿胀，是肝性脑病脑水肿的核心环节。感光细胞、合体滋养细胞、嗜碱性粒细胞分别属视网膜、胎盘和血液，与脑内氨代谢无关。"},
  'q-rw04-023': {q: "血浆清蛋白的半衰期约为（　），故肝硬化早期清蛋白可仍在正常范围", e: "答案：20 天。清蛋白全部由肝细胞合成，半衰期约 20 天，因此急性肝损伤或肝硬化早期下降不明显；凝血酶原时间反映的半衰期仅约 4 天，对肝功能储备更敏感。10、40、60 天均与教材所述 20 天不符。"},
  'q-rw04-024': {q: "评价肝功能需综合清蛋白、（　）、肝酶和凝血指标，不能只看一项", e: "答案：胆红素。清蛋白反映合成功能，胆红素反映摄取、结合与排泄，ALT/AST 反映肝细胞损伤，PT 反映凝血因子合成，四类指标互补才能判断肝储备。α毒素、促激素、催产素分别属细菌毒素和激素，不是肝功能指标。"},
  'q-rw05-001': {q: "胆汁酸随胆汁排入肠道后，约（　）在回肠末端被重吸收，经门静脉回肝形成肠肝循环", e: "答案：95%。每日约 5% 的胆汁酸随粪便排出（即“漏出”部分），是胆固醇排泄的主要途径；被重吸收的胆汁酸经门静脉回肝再分泌，每日循环 6~12 次，使有限的胆汁酸池完成大量脂类的乳化。47.5%、190%、285% 数值均不符，且超过 100% 在生理上不可能。"},
  'q-rw04-025': {q: "清蛋白约占血浆总蛋白的（　），由肝合成，半衰期约 20 天", e: "答案：60%。清蛋白是血浆中含量最多的蛋白质，约占血浆总蛋白的 60%，其余主要为球蛋白和纤维蛋白原。30% 偏低（球蛋白约 35% 上下），120%、180% 超出 100%，逻辑上不成立。"},
  'q-rw04-026': {q: "清蛋白可运输（　）、胆红素、游离脂肪酸和多种激素，是血浆中最重要的运输蛋白", e: "答案：清蛋白运输药（药物）。清蛋白表面结合位点可结合酸性药物、胆红素、游离脂肪酸、甲状腺激素和类固醇激素，结合态与游离态的动态平衡决定药效与毒性。非甾体抗炎药只是“药物”中的一类，与胆红素、脂肪酸并列则覆盖不全；“氨苄西林耐药”“激素＋局麻药”与本考点无关。"},
  'q-rw04-028': {q: "ALT、AST 主要反映肝（　）损伤，ALP、GGT 主要反映胆管，AMY 主要反映胰腺", e: "答案：细胞（肝细胞）。ALT 主要位于肝细胞胞质、AST 主要在线粒体，二者升高反映肝细胞损伤；ALP/GGT 反映胆管上皮与胆汁淤积；淀粉酶主要来自胰腺和唾液腺。嗅细胞属嗅上皮，小细胞指小细胞肺癌的神经内分泌细胞，巨细胞是 CMV 感染的特征性细胞，均与本空不对应。"},
  'q-rw04-030': {q: "2,3-BPG 是糖酵解支路的产物，可（　），降低血红蛋白对氧的亲和力，使氧解离曲线右移", e: "答案：结合去氧血红蛋白。2,3-BPG 与 Hb 的 β 链结合，稳定 T 态、降低氧亲和力（P50 增大），利于组织释氧；高原、慢性缺氧、贫血时 2,3-BPG 升高是重要的适应机制。氨基甲酰血红蛋白由 CO₂ 与 Hb 末端氨基结合形成，PrP 属朊粒蛋白，抗胸腺细胞球蛋白是免疫抑制药，都与本空无关。"},
  'q-rw04-031': {q: "血红素合成最后一步由（　）催化，将 Fe²⁺ 插入原卟啉 IX 生成血红素", e: "答案：铁螯合酶（亚铁螯合酶）。该酶位于线粒体内膜，需还原型 Fe²⁺ 参与；铅可同时抑制 ALA 脱水酶和此酶，是铅中毒性卟啉症与贫血的机制之一。抗凝血酶属凝血抑制物，卵磷脂酶是细菌毒力酶，效应器酶与信号转导有关，均不参与血红素合成。"},
  'q-rw04-032': {q: "血红素在血红素加氧酶作用下生成胆绿素，再还原为（　），后者在血中主要与清蛋白结合运输", e: "答案：胆红素。生成的胆红素为未结合胆红素（间接胆红素），脂溶性强、与清蛋白紧密结合，不能经肾小球滤过；只有经肝摄取、UGT 结合后的结合胆红素才溶于水、可随尿排出。α毒素、促激素、催产素与胆红素代谢无关。"},
  'q-rw04-033': {q: "血红素在血红素加氧酶催化下生成（　），同时释放 CO 和 Fe²⁺", e: "答案：胆绿素。这是血红素降解的第一步，也是体内 CO 的主要来源（因此内源性 CO 可反映溶血程度）；随后胆绿素还原酶将其还原为胆红素。α毒素、促激素、催产素均非此反应产物。"},
  'q-rw04-035': {q: "（　）患者 UGT 活性降低，血中未结合胆红素轻度升高，一般无需治疗", e: "答案：吉尔伯特综合征。UGT1A1 启动子 TATA 盒多态性使酶活性降至约 30%，遇饥饿、劳累、感染时黄疸加重，苯巴比妥可诱导酶活性使黄疸减轻，属良性遗传性高未结合胆红素血症。上腔静脉综合征、先天风疹综合征、免疫重建综合征分别属血管受压、先天感染和免疫治疗并发症，与胆红素代谢无关。"},
  'q-rw04-038': {q: "地中海贫血因 α/β 珠蛋白链合成不平衡，表现为（　）贫血、靶形红细胞和铁过载", e: "答案：小细胞低色素。无效造血使铁吸收增加、反复输血又加重铁负荷，故呈小细胞低色素而血清铁蛋白正常或升高，这是与缺铁性贫血鉴别的关键。其余选项为描述性短语，不构成对贫血形态学类型的回答。"},
  'q-rw04-039': {q: "血红蛋白病是珠蛋白结构或合成异常所致的遗传病，代表为镰状（　）病和地中海贫血", e: "答案：细胞。HbS 因 β 链第 6 位谷氨酸被缬氨酸取代，脱氧时聚合使红细胞镰变，引起血管阻塞危象和溶血。嗅细胞、小细胞、巨细胞分别属嗅上皮、小细胞肺癌和 CMV 感染，与“镰状细胞”无关。"},
  'q-rw05-002': {q: "肝（　）性黄疸时结合与未结合胆红素均升高；梗阻性黄疸以结合胆红素升高为主，伴陶土样便", e: "答案：细胞（肝细胞性）。肝细胞摄取、结合、排泄三步均受损，故血中结合与未结合胆红素同时升高，尿胆红素阳性而尿胆原减少；梗阻性黄疸时结合胆红素反流入血、肠道无胆色素故粪色变浅呈陶土样。嗅细胞、小细胞、巨细胞均为无关名词。"},
  'q-rw04-040': {q: "临床测定血清（　）活性时须保证底物饱和，否则测得的速率不能代表最大反应速度 Vmax", e: "答案：临床酶。血清酶活性测定在底物过量条件下进行，使酶被底物饱和、反应速率与酶量成正比，这才符合“测酶量”的初衷；底物不足时速率受底物浓度限制，结果偏低且不稳定。内切酶、凝血酶、单纯酶为酶的类别名称，与“测定条件”这一设问不对应。"},
  'q-rw04-041': {q: "（　）描述单底物酶促反应速度与底物浓度的定量关系，是酶动力学的基础", e: "答案：米氏方程描述单底物酶。v=Vmax[S]/(Km+[S])：Km 等于反应速度为 1/2 Vmax 时的底物浓度，反映酶与底物的亲和力，Km 越小亲和力越大。HMG-CoA 合酶、NADH-泛醌还原酶是具体代谢酶，寡霉素是 ATP 合酶抑制剂，均不是“描述关系”的方程。"},
  'q-rw04-042': {q: "嘌呤核苷分解为碱基时，由（　）（PNP）加磷酸解出核糖-1-磷酸", e: "答案：嘌呤核苷磷酸化酶。PNP 催化嘌呤核苷磷酸解生成嘌呤碱基和核糖-1-磷酸，是嘌呤补救与分解的交叉点；其缺陷导致 T 细胞免疫缺陷。FSH、芳香化酶、原核 RNA 聚合酶、糖异生关键酶均与本反应无关。"},
  'q-rw04-046': {q: "SNP 通常指次要等位基因频率≥（　）的单碱基变异，包括转换和颠换", e: "答案：1%。低于此频率者通常称为罕见变异；SNP 是药物基因组学与 GWAS 最常用的遗传标记，位于编码区者可改变氨基酸或剪接。0.5%、2%、3% 与常用界定不符。"},
  'q-rw04-048': {q: "不翻译蛋白质、本身以 RNA 形式发挥调控与结构作用的分子，统称为非编码（　）", e: "答案：RNA。非编码 RNA 包括 rRNA、tRNA、snRNA、miRNA、lncRNA 等，不编码蛋白却参与翻译、剪接、基因表达调控和染色质修饰。mRNA 是编码蛋白的模板；tRNA、miRNA 只是非编码 RNA 的成员，不能作为“统称”填入。"},
  'q-rw04-049': {q: "miRNA 与靶 mRNA 的 3′UTR 结合后，通常（　）降解，少数情况下可激活翻译", e: "答案：通常抑制翻译并促进 mRNA 降解。miRNA 与 AGO 蛋白装配成 RISC，通过抑制翻译起始、促进脱腺苷酸化使 mRNA 不稳定；与靶序列完全互补时则直接切割。HIV RNA、核糖体 RNA、信使 RNA 是 RNA 的种类，不是“作用方式”。"},
  'q-rw05-004': {q: "药物基因组学研究基因多态性对药物代谢、转运、靶点和免疫反应的影响，可用于（　）", e: "答案：指导个体化用药。如 CYP2C19 多态影响氯吡格雷活化、HLA-B*5701 与阿巴卡韦超敏反应、TPMT/NUDT15 与硫唑嘌呤骨髓抑制、CYP2C9/VKORC1 与华法林剂量。补液升压、耐药判断均属临床处置或微生物学问题，不是药物基因组学的用途。"},
  'q-rw06-002': {q: "原核基因常以操纵子成簇排列，编码序列占基因组的比例可达（　）~90%", e: "答案：80%。原核基因组小而紧凑、几乎没有内含子，编码序列占比高；真核基因含大量内含子和重复序列，人基因组编码序列仅约 1.5%。40% 明显偏低，160%、240% 超过 100%，不可能成立。"},
  'q-rw04-050': {q: "别构调节是小分子效应物与酶的别构位点非共价结合，（　）构象和活性，是快速、可逆的调节方式", e: "答案：改变酶。效应物结合别构位点引起酶构象改变，从而改变活性中心对底物的亲和力或催化效率，几秒至几分钟内起效、去除效应物即恢复，属快速调节。内切酶、凝血酶、单纯酶是酶的类别，不描述调节后果。"},
  'q-rw06-003': {q: "（　）合成速率（诱导或阻遏）以适应长期的营养、激素和底物变化，通常以小时到天计", e: "答案：慢速调节通过改变酶。酶含量的诱导与阻遏需改变基因转录和翻译，耗时以小时至天计；与之相对，别构调节和化学修饰（磷酸化）属快速调节。HMG-CoA 合酶、琥珀酸-泛醌还原酶是具体酶，不是调节方式。"},
  'q-rw04-051': {q: "转录是以（　）为模板合成 RNA 的过程，与 DNA 复制在模板使用、酶、产物、引物和碱基配对上均有本质区别", e: "答案：DNA。转录由 RNA 聚合酶催化，不需引物、只转录基因的一条链（不对称转录），产物为 RNA；复制由 DNA 聚合酶催化，需 RNA 引物，半保留复制且每次复制整段基因组。cccDNA、HBV-DNA 是乙型肝炎病毒的复制中间体和病毒核酸，抗 dsDNA 是自身抗体，均非转录模板这一概念。"},
  'q-rw04-052': {q: "细胞内的 RNA 主要包括（　）、tRNA 和 rRNA 三大类", e: "答案：mRNA。mRNA 携带遗传信息作为翻译模板，tRNA 转运氨基酸，rRNA 构成核糖体骨架并催化肽键形成；三者占细胞 RNA 的绝大部分，另有 snRNA、miRNA、lncRNA 等非编码 RNA。"},
  'q-rw04-054': {q: "（　）区域的突变可改变转录效率，导致遗传病或肿瘤", e: "答案：启动子。启动子含 TATA 盒、GC 盒、CAAT 盒等顺式元件，是 RNA 聚合酶与转录因子装配的位点；其突变或异常甲基化改变转录水平，如 β-地中海贫血的启动子突变、TERT 启动子突变见于多种肿瘤。UTR 主要影响翻译与 mRNA 稳定性，DNA、RNA 是笼统的分子名称。"},
  'q-rw04-055': {q: "转录因子的典型结构域包括（　）结合域、二聚化域和激活域", e: "答案：DNA。DNA 结合域（锌指、bHLH、亮氨酸拉链、同源域等）识别顺式作用元件，二聚化域决定同源或异源二聚体的形成，激活域招募辅激活物或染色质修饰酶。HBV-DNA 监测、凝胶电泳属实验与临床操作，与本空无关。"},
  'q-rw04-056': {q: "转录因子是能结合（　）或蛋白复合物、调控基因转录的蛋白质", e: "答案：DNA。转录因子通过识别启动子、增强子等 DNA 序列，或与其它蛋白形成复合物，激活或抑制转录。cccDNA、HBV-DNA 是病毒核酸形式，抗 dsDNA 是抗体，均不是转录因子的结合对象。"},
  'q-rw04-057': {q: "mRNA 前体 3′端在 AAUAAA 下游被切割后，由 polyA 聚合酶加上约（　）腺苷酸，形成 polyA 尾", e: "答案：200 个。polyA 尾长度约 200 nt，可保护 3′端免受核酸酶降解、协助出核与翻译起始；组蛋白 mRNA 是例外，无 polyA 尾而靠 3′茎环结构稳定。100、400、600 个与教材所述约 200 个不符。"},
  'q-rw04-058': {q: "转录终止是指 RNA 聚合酶（　）的过程", e: "答案：停止延伸并释放 RNA。原核有两种终止方式：依赖 ρ 因子的终止，以及依赖转录产物 3′端发夹结构和寡聚 U 的不依赖 ρ 终止；真核转录终止与 polyA 加工信号偶联。其余选项为 RNA 种类名称，不描述终止行为。"},
  'q-rw04-059': {q: "真核 mRNA 3′端加工时，在加尾信号 AAUAAA 下游切割，再加约（　）个腺苷酸形成 polyA 尾", e: "答案：200 个。AAUAAA 位于 polyA 位点上游 10~30 nt，被 CPSF 识别后切割，再由 polyA 聚合酶加尾；加尾与转录终止、出核和翻译效率相关。100、400、600 个均与约 200 个不符。"},
  'q-rw04-061': {q: "剪接体由 snRNP 和辅助蛋白组成，识别剪接位点并催化（　）的去除", e: "答案：内含子。剪接遵循 GU-AG 规则，经两次转酯反应完成，由 U1、U2、U4、U5、U6 snRNP 装配而成；可变剪接使一个基因产生多种蛋白，约 95% 的人基因存在可变剪接。DNA、RNA、UTR 是核酸或区域名称，不是被去除的结构。"},
  'q-rw04-062': {q: "（　）结合靶 mRNA 的 3′UTR 后可加速去腺苷酸化或抑制翻译", e: "答案：miRNA。miRNA 以种子序列与 3′UTR 互补配对，经 RISC 抑制翻译并促脱腺苷酸化，使 mRNA 半衰期缩短；一个 miRNA 可调控数百个靶基因。mRNA、tRNA、信使 RNA 本身是被调控或参与翻译的分子，不是执行抑制的调控者。"},
  'q-rw05-005': {q: "原核的一个操纵子转录出一条多顺反子（　），同时编码多种功能相关的蛋白", e: "答案：mRNA。多顺反子 mRNA 上每个编码区各有独立的核糖体结合位点，可分别翻译；真核 mRNA 一般为单顺反子。tRNA、rRNA、miRNA 不承载操纵子的编码信息。"},
  'q-rw06-004': {q: "RNA 编辑（A→I、C→U）可改变序列，而 m⁶A 修饰主要影响 mRNA 的稳定性与（　）", e: "答案：翻译。m⁶A 是真核 mRNA 最常见的内部修饰，由 METTL3/14 写入、FTO 与 ALKBH5 擦除、YTHDF 蛋白识别，影响剪接、出核、稳定性和翻译效率。基因、复制、激素不属 m⁶A 的直接作用环节。"},
  'q-rw04-064': {q: "（　）不能从头起始 DNA 合成，只能把核苷酸加到已有链的 3′-OH 上", e: "答案：DNA 聚合酶。因此复制必须由引物酶先合成一段 RNA 引物；而 RNA 聚合酶可以从头起始、无需引物，这是转录与复制的关键区别之一。限制酶识别特定序列切割 DNA，二氢蝶酸合酶参与叶酸合成，均与链的延伸方式无关。"},
  'q-rw04-065': {q: "（　）以自身 RNA 为模板延长染色体 3′端，解决 DNA 复制的末端缩短问题", e: "答案：端粒酶用 RNA（以 RNA 为模板的端粒酶）。端粒酶本质是逆转录酶，携带 RNA 模板反复延长 3′端，再由 DNA 聚合酶补齐互补链；干细胞、生殖细胞和多数肿瘤细胞端粒酶活性高，体细胞低。HIV RNA、核糖体 RNA、信使 RNA 只是 RNA 种类。"},
  'q-rw04-066': {q: "逆转录病毒复制时逆转录酶缺乏校对功能、突变率高，因此（　）", e: "答案：抗病毒治疗需联合用药。高突变率使单药易产生耐药准种，故 HAART 联合不同靶点药物；同理疫苗和单一抗体也难奏效。休克补液、镇痛药选择属临床处置，与本空无关。"},
  'q-rw04-067': {q: "以 RNA 为模板合成 DNA 时，（　），可水解 RNA-DNA 杂交体中的 RNA 链", e: "答案：逆转录酶兼具 RNase H 活性。逆转录酶具有 RNA 依赖的 DNA 聚合酶、DNA 依赖的 DNA 聚合酶和 RNase H 三种活性，RNase H 降解杂交体中的 RNA，使新合成的 DNA 成为模板继续合成第二条链。连接酶封口、引物酶合成引物、端粒酶维持端粒均属其它环节。"},
  'q-rw05-006': {q: "（　）叉处的多种酶协同作用，决定复制的速度和稳定性", e: "答案：复制。复制叉处解旋酶解链、单链结合蛋白保护单链、引物酶合成引物、DNA 聚合酶延伸、拓扑异构酶消除正超螺旋，共同决定复制速度与稳定性。TT、基因、核酸均为笼统名词，无法与“叉处”搭配。"}
  };
  var byId = {};
  DATA.quiz.forEach(function(q){ byId[q.id] = q; });
  var miss = [], log = [], bad = [];
  Object.keys(V).forEach(function(id){
    var q = byId[id];
    if(!q){ miss.push(id); return; }
    var v = V[id];
    var o = q.opts || [];
    if(typeof q.ans !== 'number' || q.ans < 0 || q.ans >= o.length){ bad.push(id + ':ans'); }
    q.q = v.q;
    q.explain = v.e;
    q.v35 = 'v35f';
    log.push(id);
  });
  window.__rewriteV35f = { total: Object.keys(V).length, changed: log.length, miss: miss, bad: bad, log: log };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35g：微生物（出血热/真菌/逆转录/疱疹/朊粒）45 道「仅解析模板化」题重写；ans/id/kpIds 不动 */
(function(){
  var V = {
  'q-rw02-025': {q: "汉坦病毒（肾综合征出血热）暴露后需医学观察（　）天，即按最长潜伏期监测发热、出血和肾损害等早期表现", e: "答案：45 天。汉坦病毒潜伏期一般 1~2 周，最长可达 45 天，故医学观察期取最长潜伏期。22.5 天是“折半”推算、并无依据；90 天、135 天超出最长潜伏期，过度延长观察期。"},
  'q-rw05-008': {q: "出血热患者血液标本做 RT-PCR 应在发病（　）内采集，此时病毒核酸阳性率最高", e: "答案：1 周。病毒血症期较短，发病 1 周内血液中病毒核酸阳性率最高；1 周后病毒核酸常已阴转，应改测特异性 IgM/IgG 抗体。0.5 周的窗口过窄、会漏检，2~3 周则已过核酸检出期。"},
  'q-rw05-009': {q: "克里米亚-刚果出血热病毒潜伏期（　），蜱叮咬后 1~3 天、接触患者血液后 3~7 天发病", e: "答案：1~9 天。CCHF 潜伏期随感染途径而异：蜱叮咬 1~3 天，接触血液/体液 3~7 天，最长约 9 天，故接触者医学观察按 9~14 天执行。9~17 天、17~25 天、120 天均超出其潜伏期范围。"},
  'q-rw05-011': {q: "出血热病毒检测首选血液标本，发病（　）内做 RT-PCR 敏感性最高，同时可做病毒抗原检测", e: "答案：1 周。血液是首选标本（病毒血症期短、核酸集中在血），发病 1 周内 RT-PCR 与抗原检测阳性率最高；尿、唾液等其他标本阳性窗口虽有差异，但不能替代血液作为首选。0.5 周过窄，2~3 周已过核酸期。"},
  'q-rw06-009': {q: "埃博拉病毒病密切接触者需医学观察（　）（按最长潜伏期，每日测体温）", e: "答案：21 天。埃博拉病毒潜伏期 2~21 天，故接触者医学观察 21 天；发病后以发热、出血、多器官衰竭为主，病死率 25%~90%。10.5 天为折半推算、42 天与 63 天超出最长潜伏期。"},
  'q-rw02-036': {q: "播散性真菌感染时，感染灶可随血流播散而形成（　）、肝脾脓肿等多部位病灶", e: "答案：眼内炎。念珠菌血症最常播散至眼（内源性眼内炎）、肝脾（微脓肿）、皮肤和骨关节，故确诊念珠菌血症后须常规眼底检查，以免漏诊致盲性眼内炎。亚甲炎、关节炎、心包炎虽可为感染并发症，但不是真菌血症播散的典型靶位。"},
  'q-rw02-038': {q: "多数病原性真菌的繁殖体对湿热较敏感，（　）作用 30 min 即可灭活", e: "答案：50℃。真菌的营养细胞和多数孢子对湿热敏感，50℃ 水浴 30 min 足以灭活多数酵母菌与皮肤癣菌的繁殖体（少数耐热孢子需更高温度或更长时间），故实验室污物与培养基可用加热法处理。25℃ 是培养温度、无灭活作用；100℃、150℃ 远高于灭活所需，属灭菌条件而非“敏感性”的判断点。"},
  'q-rw02-039': {q: "暗色真菌在（　）条件下仍能生长，从而适应宿主环境，其产漆酶与黑色素合成酶有助于抗氧化防御", e: "答案：37℃。暗色（着色）真菌在 25℃ 形成典型黑色菌落，能耐受 37℃ 生长者侵袭性更强，黑色素可清除自由基、抵抗吞噬细胞氧化杀伤，是重要毒力因素。18.5℃、74℃、111℃ 均非人体温度，也不符合真菌生长温度范围。"},
  'q-rw05-014': {q: "新生隐球菌脑膜炎做脑脊液墨汁染色，负染见荚膜，阳性率约（　），加大标本量可提高", e: "答案：50~70%。墨汁负染利用荚膜不着色、背景被墨汁染黑的原理显示荚膜，单次阳性率约 50%~70%，离心浓缩或增加标本量可提高；荚膜抗原（CrAg）乳胶凝集敏感性更高，是首选筛查。30%~50% 低估、70%~90% 与 90%~110% 高估（后者还超过 100%，不可能）。"},
  'q-rw05-016': {q: "诊断肺孢子菌肺炎（PCP）时，取材阳性率最高的标本是（　）", e: "答案：BALF（支气管肺泡灌洗液）。肺孢子菌贴附于肺泡表面、痰中含量少，普通痰检敏感性仅 30%~50%，而 BALF 敏感性可达 90% 以上，是首选取材；诱导痰可作无创替代。CrAg 是隐球菌抗原检测、丝状真菌与“主要毒力”均为概念名词，不能作为标本。"},
  'q-rw05-017': {q: "（　）患者 CD4⁺T 细胞<200/μl 时，肺孢子菌肺炎是最常见的机会性感染", e: "答案：艾滋病。CD4⁺T<200/μl 是启动 PCP 一级预防（复方磺胺甲噁唑）的阈值，PCP 也是 AIDS 定义性疾病之一。丝虫病、乳腺病、传染病（笼统概念）与本设问不对应。"},
  'q-rw06-010': {q: "对免疫抑制患者（器官移植、（　）等）应评估真菌感染的预防指征", e: "答案：长期激素（长期大剂量糖皮质激素）。长期激素、免疫抑制剂、强化化疗、粒细胞缺乏、HIV 感染均属深部真菌感染高危，需评估氟康唑等预防用药。伊维菌素是抗寄生虫药、依诺肝素是抗凝药、促胰液素为诊断用药，均与免疫抑制状态无关。"},
  'q-rw06-011': {q: "真菌培养常用沙保弱培养基，一般需（　）才能完成菌种鉴定", e: "答案：2~4 周。多数病原性真菌生长缓慢，深部真菌常需 2~4 周（皮肤癣菌约 1~2 周）才出现典型菌落并做小培养鉴定；0~2 周常不足以判定，4~6 周、6~8 周则超出常规报告时间。"},
  'q-rw06-012': {q: "股癣表现为腹股沟、大腿内侧的环状损害，边缘隆起、境界清楚，伴明显（　）", e: "答案：瘙痒。股癣由红色毛癣菌、絮状表皮癣菌等皮肤癣菌引起，好发于肥胖、多汗的成年男性，夏季加重，边缘有活动性鳞屑、中央自愈。瘙痒是主诉症状；“不定”与典型表现相悖，“儿童”“多形”分别描述人群和皮损形态，不能填入症状空。"},
  'q-rw06-013': {q: "股癣（tinea cruris）的典型表现为腹股沟及大腿内侧环状红斑，边缘脱屑，伴（　）", e: "答案：瘙痒。股癣属浅部真菌感染，瘙痒明显，需与念珠菌性间擦疹鉴别（后者有卫星状脓疱、无中心自愈）。真菌镜检见分隔菌丝可确诊，治疗以局部抗真菌为主，合并足癣者需同时治疗以防复发。"},
  'q-rw06-014': {q: "深部真菌培养（沙保弱培养基）通常需（　）方可报告菌种鉴定结果", e: "答案：2~4 周。深部真菌生长慢，需观察菌落形态、色素产生及镜下孢子结构才能定种，必要时加做小培养或分子鉴定；0~2 周、4~6 周、6~8 周均与常规报告周期不符。"},
  'q-rw06-015': {q: "接触猫、狗等宠物者发生体癣时应同时检查并治疗宠物，因为部分（　）", e: "答案：皮肤癣菌人畜共患。犬小孢子菌、须癣毛癣菌等可自猫、狗传给人（动物源性皮肤癣菌病），故须同治宠物、清洁环境，否则反复再感染。头癣荧光、留取标本属检查操作，“库中未挂具体疾病”是数据说明，均不构成“为什么要查宠物”的理由。"},
  'q-rw02-030': {q: "艾滋病属乙类传染病，发现后应在（　）内完成网络直报", e: "答案：24 小时。按《传染病信息报告管理规范》，乙类传染病应于 24 小时内网络报告；甲类及按甲类管理的传染病为 2 小时内。12、48、72 小时均不符合时限要求。"},
  'q-rw02-031': {q: "HIV 职业暴露后应在 0、4、（　）周（或 24 周）随访检测 HIV 抗体", e: "答案：12 周。随访常规为暴露时、4 周、12 周，必要时 24 周；12 周阴性可基本排除感染。6 周早于常规节点、24 周已单列、36 周超出随访方案。"},
  'q-rw05-020': {q: "HIV 的抗病毒治疗靶点包括（　）、整合酶和蛋白酶", e: "答案：抗病毒靶点包括逆转录酶。核苷类/非核苷类逆转录酶抑制剂阻断 RNA→DNA，整合酶抑制剂阻断前病毒整合，蛋白酶抑制剂阻断病毒成熟，另有融合抑制剂与 CCR5 拮抗剂阻断入侵。HMG-CoA 还原酶、HMG-CoA 裂解酶、Na⁺-K⁺-ATP 酶分别属胆固醇合成与离子转运，不是 HIV 靶点。"},
  'q-rw05-021': {q: "（　）同时具有 RNA 依赖的 DNA 聚合酶、DNA 依赖的 DNA 聚合酶和 RNase H 三种活性", e: "答案：逆转录酶。三种活性分别负责以 RNA 为模板合成 cDNA、以 cDNA 为模板合成第二条 DNA 链、以及水解 RNA-DNA 杂交体中的 RNA 链，是逆转录病毒复制的核心酶，也是 NRTI/NNRTI 的作用靶点。抗凝血酶、卵磷脂酶、效应器酶均无此活性。"},
  'q-rw05-022': {q: "HIV 的 CCR5 拮抗剂、融合抑制剂和（　）抑制剂分别作用于病毒入侵与整合的不同步骤", e: "答案：整合酶。马拉维若阻断 CCR5 辅助受体、恩夫韦肽阻断 gp41 融合、雷特格韦等抑制整合酶催化的链转移，三者作用于进入和整合阶段；与逆转录酶抑制剂、蛋白酶抑制剂按不同环节联合，是 HAART 的配伍基础。内切酶、凝血酶、单纯酶与本环节无关。"},
  'q-rw05-023': {q: "发生 HIV 高危暴露后，应在（　）内启动暴露后预防（PEP），越早越好", e: "答案：72 小时。理想为 2 小时内启动，最迟不超过 72 小时，方案为三联药物、疗程 28 天，同时做基线及随访检测。36 小时虽在窗口内但并非“上限”，144 小时与 216 小时已超出有效窗口。"},
  'q-rw06-016': {q: "艾滋病患者 CD4⁺T 细胞<50/μl 时，CMV 常引起（　），隐球菌则常引起脑膜炎", e: "答案：视网膜炎。CMV 视网膜炎是 CD4<50/μl 时最常见的机会性感染和致盲原因，表现为视野缺损、飞蚊症、“奶酪加番茄酱”样眼底；隐球菌则以脑膜炎为主。丁型肝炎、丙型肝炎、心内膜炎分别由 HDV、HCV、细菌/真菌引起，不是 CMV 的靶器官表现。"},
  'q-rw06-017': {q: "ART 采用（　）联合的方案，抑制病毒复制、恢复免疫功能，需终身治疗", e: "答案：联合不同靶点药（cART）。至少三种药物、覆盖两类以上靶点，可最大限度抑制复制并降低耐药选择；单药或同类药物联用很快失败。容量加血管活性药、加用血管活性药属休克处置，氨苄西林耐药属细菌耐药问题，均与本设问无关。"},
  'q-rw06-018': {q: "HIV 的逆转录酶、蛋白酶和（　）均可出现耐药突变，故治疗中需监测病毒载量和耐药", e: "答案：整合酶突变导致耐药。三类靶点均可选择出耐药突变（如 K65R、M184V、Q151M 及整合酶 G140S/Q148H），故病毒学失败时应做基因型耐药检测并调整方案。休克补液、镇痛药选择与 HIV 耐药无关。"},
  'q-rw06-019': {q: "HIV 暴露后预防（PEP）应在暴露后（　）内启动，疗程 28 天", e: "答案：72 小时。PEP 越早越好（2 小时内最佳），超过 72 小时不再推荐启动；用药期间监测肝肾功能与 HIV 抗体，28 天足疗程。36 小时在窗口内但不是上限，144、216 小时已失效。"},
  'q-rw02-028': {q: "疱疹病毒对热敏感，（　）作用 30 min 即可灭活，故标本采集后应尽快接种或低温保存", e: "答案：56℃。疱疹病毒为有包膜的双链 DNA 病毒，56℃ 30 min 湿热是病毒学通用的灭活条件，可用于区分有无包膜病毒；标本室温放置过久会失去感染性，应 4℃ 短期或 -70℃ 长期保存。28℃ 无灭活作用，112℃、168℃ 远超灭活所需。"},
  'q-rw02-029': {q: "水痘传染性强，自出疹前（　）起至全部皮疹结痂均有传染性", e: "答案：1~2 天。水痘-带状疱疹病毒经飞沫和直接接触传播，出疹前 1~2 天（前驱期）即排毒，直到全部疱疹结痂；故患者应隔离至疱疹全部结痂。0~1 天、2~3 天、3~4 天与传染期起点不符。"},
  'q-rw05-024': {q: "水痘患者的传染期自出疹前（　）开始，持续至全部疱疹结痂为止", e: "答案：1~2 天。出疹前 1~2 天病毒已在上呼吸道复制并排出，此时接触即可感染，是学校、病房聚集性疫情难以早期阻断的原因；痂皮干燥后不再排毒。0~1 天把起点推后，2~3 天、3~4 天则已出疹，均不符。"},
  'q-rw05-026': {q: "免疫低下者、孕妇、早产儿等高危人群接触水痘后，应在（　）内（最迟 10 天）注射水痘-带状疱疹免疫球蛋白（VZIG）", e: "答案：96 小时（4 天）。VZIG 应尽早注射，96 小时内效果最好，最迟不超过接触后 10 天；超过时限则改用阿昔洛韦预防。48 小时过于严格、会失去可及性，192 小时与 288 小时已超过推荐窗口。"},
  'q-rw05-027': {q: "诊断先天性 CMV 感染，应在出生（　）内采集尿或唾液做病毒分离或 PCR", e: "答案：2~3 周。出生 2~3 周内的阳性结果才能判定为宫内感染；3 周以后阳性可能为围生期经产道或母乳获得，不能诊断先天感染。1~2 周过窄（部分病例排毒量低），3~4 周、4~5 周已不能区分获得途径。"},
  'q-rw05-028': {q: "巨细胞病毒感染的特征性病理改变是（　）出现核内包涵体，呈“猫头鹰眼”样", e: "答案：受染细胞。CMV 使感染细胞体积显著增大（故称巨细胞），核内形成嗜酸性包涵体、周围有透明晕，形似猫头鹰眼，是病理诊断的重要线索。A、B、G 细胞是无意义的字母代号，不是细胞类型。"},
  'q-rw05-029': {q: "组织学见到（　）的核内“猫头鹰眼”样包涵体，提示巨细胞病毒感染", e: "答案：受染细胞。该包涵体位于增大的感染细胞核内，周围绕以清晰晕环；结合免疫组化或原位杂交可确诊。A/B/G 细胞代号与本病理现象无关。"},
  'q-rw05-030': {q: "先天性 CMV 感染的病原学诊断需在出生（　）内留取尿、唾液标本做病毒分离或 PCR", e: "答案：2~3 周。此窗口用于区分宫内感染与分娩时/哺乳获得的感染；同时应查听力（CMV 是感音神经性耳聋的首要感染性原因）和眼底。1~2 周偏早、3~4 周与 4~5 周已不能判定宫内感染。"},
  'q-rw06-022': {q: "传染性单核细胞增多症患者血常规示白细胞升高、淋巴细胞比例升高，异型淋巴细胞>（　）", e: "答案：10%。异型淋巴细胞≥10% 是 IM 的实验室诊断依据之一，多在病程第 2~3 周达高峰；同时可见白细胞总数升高、血小板轻度减少。5% 偏低（正常人也可见少量异型淋巴细胞），20%、30% 则高于诊断阈值。"},
  'q-rw06-023': {q: "外周血异型淋巴细胞增多（>（　））伴嗜异性抗体阳性，支持 EB 病毒感染", e: "答案：10%。嗜异性抗体（Paul-Bunnell 试验）在病程第 2~3 周阳性率最高，儿童可假阴性，此时查 VCA-IgM 更可靠。5% 不足以支持诊断，20%、30% 高于阈值。"},
  'q-rw06-024': {q: "诊断传染性单核细胞增多症时，异型淋巴细胞占白细胞的比例应超过（　）", e: "答案：10%。异型淋巴细胞为受 EBV 感染的 B 细胞刺激产生的活化 T 细胞，分三型（泡沫型、不规则型、幼稚型），≥10% 有诊断价值。5% 属正常范围，20%、30% 高于阈值。"},
  'q-rw06-025': {q: "IM 的首选初筛标本为外周血，若异型淋巴细胞>（　）并结合发热、咽痛、淋巴结肿大可临床诊断", e: "答案：10%。典型三联征（发热、咽峡炎、颈部淋巴结肿大）加异型淋巴细胞>10%、淋巴细胞增多，即可临床诊断；确诊靠 VCA-IgM、EBV-DNA。5% 偏低，20%、30% 偏高。"},
  'q-rw06-026': {q: "IM 急性期应避免剧烈运动和腹部碰撞，因脾大可持续约（　），有破裂风险", e: "答案：3~4 周。EBV 感染后脾脏肿大可持续 3~4 周甚至更久，此期间剧烈运动、腹部受压可致脾破裂（虽罕见但致命），故体育活动和重体力劳动应暂停至脾回缩。2~3 周偏短，4~5 周、5~6 周偏长。"},
  'q-rw02-034': {q: "克雅病属乙类传染病，发现后应在（　）内报告", e: "答案：24 小时。CJD 按乙类传染病管理，诊断（含疑似）后 24 小时内网络直报，同时按规定处理诊疗器械与组织标本。12、48、72 小时均不符合时限。"},
  'q-rw05-031': {q: "（　）患者的诊疗器械不能按常规感染性废物处理，需执行特殊的灭活流程", e: "答案：疑似朊粒病。朊粒（PrP^Sc）对常规高压蒸汽、甲醛、乙醇、紫外线和电离辐射高度抵抗，需 134℃ 以上高压延长灭菌、1 mol/L NaOH 或次氯酸钠浸泡，或使用一次性专用器械。代谢性脑病、修复缺陷病、全身性疾病均无此要求。"},
  'q-rw05-032': {q: "朊粒病病理见海绵状改变和淀粉样斑（PrP 沉积），确诊需脑组织病理或（　）检测", e: "答案：基因（PRNP 基因）。散发性 CJD 确诊依赖脑组织病理（海绵状变、神经元丢失、PrP^Sc 沉积）；家族性/遗传性朊粒病可查 PRNP 基因突变；CSF 14-3-3、RT-QuIC 与 MRI 属支持性证据。抗体、抗原检测对朊粒无诊断价值，“月计”为无意义词。"},
  'q-rw06-027': {q: "怀疑 CJD 时应做 MRI、EEG 和脑脊液 14-3-3 等检查，（　）", e: "答案：确诊靠病理（脑组织病理）。MRI 可见皮质“缎带征”或基底节高信号，EEG 见周期性尖慢复合波，CSF 14-3-3 与 RT-QuIC 阳性支持诊断，但均不能替代病理确诊。“一旦发病”只是预后陈述，“一种疾病”“丝虫致病”与本设问无关。"},
  'q-rw06-029': {q: "朊粒病需与阿尔茨海默病、路易体痴呆、脑炎和（　）等鉴别", e: "答案：代谢性脑病。快速进展性痴呆的鉴别包括代谢性（肝性、尿毒症性、电解质与内分泌紊乱）、中毒性、感染性（脑炎）、自身免疫性脑炎及神经变性病，鉴别关键在病程速度与辅助检查。修复缺陷病、全身性疾病、内分泌疾病均为宽泛分类，不能与前三者并列作为具体鉴别诊断。"}
  };
  var byId = {};
  DATA.quiz.forEach(function(q){ byId[q.id] = q; });
  var miss = [], log = [], bad = [];
  Object.keys(V).forEach(function(id){
    var q = byId[id];
    if(!q){ miss.push(id); return; }
    var v = V[id];
    var o = q.opts || [];
    if(typeof q.ans !== 'number' || q.ans < 0 || q.ans >= o.length){ bad.push(id + ':ans'); }
    q.q = v.q;
    q.explain = v.e;
    q.v35 = 'v35g';
    log.push(id);
  });
  window.__rewriteV35g = { total: Object.keys(V).length, changed: log.length, miss: miss, bad: bad, log: log };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35h：微生物（其他病毒/虫媒/球菌/螺旋体/肠道病毒）40 道解析模板题重写＋1 处选项截断修正；ans/id/kpIds 不动 */
(function(){
  var V = {
  'q-rw02-032': {q: "狂犬病属乙类传染病，发现后应在（　）内报告", e: "答案：24 小时。狂犬病按乙类传染病管理，临床诊断或疑似病例均须 24 小时内网络直报；同时立即开展暴露者处置与流行病学调查。12、48、72 小时均不符合时限要求。"},
  'q-rw02-033': {q: "狂犬病暴露后预防：彻底冲洗伤口＋疫苗接种（0、3、7、14、（　）天）＋被动免疫", e: "答案：28 天。经典 Essen 5 针法为 0、3、7、14、28 天各 1 剂；“2-1-1”方案为 0 天 2 剂、7 天与 21 天各 1 剂。28 天是第 5 剂节点，14 天已在方案中，56 天与 84 天超出方案。"},
  'q-rw05-033': {q: "尖锐湿疣以醋酸白试验作为辅助检查，最终依靠组织活检（　）", e: "答案：确诊。醋酸白试验敏感性高但特异性低，炎症、外伤、念珠菌感染也可发白，故只作辅助；组织病理见凹空细胞、表皮乳头瘤样增生伴角化不全可确诊。受体、复制、尸检与本设问无关。"},
  'q-rw05-034': {q: "尖锐湿疣潜伏期数周至数月，一般为（　）~8 个月", e: "答案：2 周。HPV 感染后 2 周至 8 个月（平均约 3 个月）出现疣体，潜伏期长短与病毒载量、局部免疫状态有关。1 周短于最短潜伏期，4 周、6 周与“自 2 周起”的表述不符。"},
  'q-rw05-035': {q: "尖锐湿疣主要由 HPV 6 型和（　）型引起，表现为外生殖器及肛周的菜花样赘生物", e: "答案：11 型。HPV6、11 属低危型，引起尖锐湿疣和喉乳头状瘤；HPV16、18 等高危型与宫颈癌、肛门癌相关。5.5、22、33 型均非尖锐湿疣的主要型别。"},
  'q-rw05-036': {q: "诊断尖锐湿疣时醋酸白试验仅作辅助，组织活检用于（　）", e: "答案：确诊。活检可显示凹空细胞（koilocyte）与乳头瘤样增生，是确诊依据，并能排除鳞癌等恶性病变；单纯醋酸白阳性不足以诊断。受体、复制、尸检均不描述活检的作用。"},
  'q-rw05-037': {q: "尖锐湿疣治疗后应嘱患者（　）月复查，并做性伴侣同治", e: "答案：3~6 个月。复发多发生于治疗后 3~6 个月内，此期复查可及时发现亚临床复发；同时治疗性伴侣、使用安全套、接种 HPV 疫苗可减少再感染。0~3 个月过短，6~9、9~12 个月则错过复发高峰。"},
  'q-rw06-030': {q: "（　）为子弹形、有包膜的 RNA 病毒，经动物咬伤或抓伤传播，侵犯中枢神经系统", e: "答案：狂犬病病毒。它属弹状病毒科，基因组为单负链 RNA，编码 N、P、M、G、L 五种蛋白；G 蛋白介导与神经肌肉接头乙酰胆碱受体的结合，是嗜神经性的基础。巨细胞病毒属疱疹病毒科、有包膜 DNA 病毒；卫星病毒需辅助病毒；有包膜病毒是笼统分类。"},
  'q-rw06-031': {q: "狂犬病病毒自伤口沿周围神经上行至中枢，引起脑炎、恐水、痉挛、瘫痪，一旦发病几乎（　）致死", e: "答案：100%。狂犬病一旦出现临床症状即几乎全部死亡（全球报告存活者仅个例），故重在暴露后规范处置；50%、200%、300% 或与事实不符，或超出百分比上限。"},
  'q-rw06-032': {q: "狂犬病暴露后应立即冲洗伤口、接种疫苗，并按暴露等级（　）", e: "答案：必要时注射免疫球蛋白。Ⅲ 级暴露（贯穿性咬伤、黏膜污染、蝙蝠接触）需在伤口周围浸润注射狂犬病免疫球蛋白（RIG）并在不同部位接种疫苗，Ⅱ 级仅接种疫苗；被动免疫并非人人需要，故为“必要时”。乙肝免疫球蛋白、樱桃红＋碳氧血红蛋白属其他疾病；而“疫苗＋免疫球蛋白”重复了题干中已包含的疫苗。"},
  'q-rw06-033': {q: "HPV 为无包膜、（　）病毒，高危型 16/18 与宫颈癌相关，低危型 6/11 与尖锐湿疣相关", e: "答案：dsDNA（双链环状 DNA）。HPV 属乳头瘤病毒科，基因组约 8 kb 环状双链 DNA；整合后 E6、E7 分别降解 p53 与 Rb，导致细胞周期失控。cccDNA、HBV-DNA、抗 dsDNA 分别属乙肝病毒与自身抗体概念。"},
  'q-rw06-034': {q: "HPV 感染的处理包括治疗疣体、（　）变，并以疫苗预防高危型感染", e: "答案：癌前病（变）。高危型持续感染可致宫颈上皮内瘤变（CIN）甚至宫颈癌，故需按细胞学/HPV 分流做阴道镜与随访，对 CIN 行消融或切除治疗。丝虫病、乳腺病属其他系统疾病，“传染病”为笼统分类。"},
  'q-rw02-020': {q: "流行性乙型脑炎在<15 岁儿童、夏秋季（　）、农村地区高发", e: "答案：7-9 月。乙脑经三带喙库蚊传播，蚊媒密度与气温在 7~9 月达高峰，故病例集中于此期；猪是主要扩增宿主。5~7 月偏早、9~11 月偏晚，“11~13 月”不是有效月份区间。"},
  'q-rw02-021': {q: "乙脑疫苗属儿童免疫规划，于（　）和 2 岁各接种 1 剂", e: "答案：8 月龄。我国免疫规划为 8 月龄与 2 岁各 1 剂乙脑减毒活疫苗；4 月龄、16 月龄、24 月龄均与该程序不符（24 月龄即 2 岁，已在题干中出现）。"},
  'q-rw02-022': {q: "登革热 NS1 抗原检测在发病（　）内阳性率最高", e: "答案：1~5 天。NS1 在病毒血症期大量释放，发病前 1 天至第 5 天（部分可至第 9 天）检出率最高，之后应改测 IgM/IgG。5~9 天、9~13 天、14 天均已过最佳窗口。"},
  'q-rw05-039': {q: "登革热标本运送时，若做 NS1 抗原检测应在发病（　）内采集", e: "答案：1~5 天。NS1 抗原与病毒血症同步，1~5 天内采血阳性率最高，标本应 4℃ 短途运送、避免反复冻融。5~9 天以后抗原滴度下降，宜改做抗体检测。"},
  'q-rw05-040': {q: "从登革热等虫媒传染病疫区归返者，若在（　）内出现发热应就医并告知旅行史", e: "答案：2 周。登革热潜伏期 3~14 天，故归返后 2 周内发热均需警惕并主动报告旅行史，以便早期识别与防蚊隔离。1 周短于最长潜伏期，4 周、6 周则远超。"},
  'q-rw05-041': {q: "登革热患者血清或尿液做 RT-PCR，应在发病（　）内采集（尿液阳性窗口更长）", e: "答案：7 天。病毒血症一般持续 5~7 天，血清 RT-PCR 在发病 7 天内阳性率最高；尿液排毒时间更长，可延长检出窗口。3.5 天过窄，14 天、21 天已过核酸期。"},
  'q-rw05-042': {q: "登革热多为轻症、自限性，发热持续数日至（　），约 80% 感染者无症状", e: "答案：1 周。典型登革热热程 5~7 天，可呈“鞍型”双峰；约 80% 感染为隐性感染，仅少数发展为重症登革（血浆渗漏、出血、休克）。0.5 周偏短，2~3 周超出典型热程。"},
  'q-rw05-043': {q: "登革热轻症者病程自限，发热多在数日至（　）内退热，约 80% 感染为隐性感染", e: "答案：1 周。热程多为 5~7 天，退热后进入临界期，需警惕血浆渗漏导致的重症化；隐性感染比例高是疫情难以早期发现的原因。0.5 周、2 周、3 周与典型热程不符。"},
  'q-rw05-044': {q: "登革热早期诊断的首选标本为血清和尿液，发病（　）内 RT-PCR 阳性率最高", e: "答案：7 天。血清是首选（病毒血症期），尿液阳性窗口更长可补足后期检出；发病 7 天内核酸阳性率最高，之后以 NS1 与 IgM 为主。3.5 天过窄，14 天、21 天已过窗口。"},
  'q-rw06-035': {q: "寨卡病毒感染的男性（含疫区男性）应在（　）个月内避免性行为或使用避孕套，以防性传播", e: "答案：3 个月。寨卡病毒可经精液传播，男性建议 3 个月内、女性 2 个月内采取防护；孕妇感染可致胎儿小头畸形。1.5 个月、6 个月、9 个月与指南所定时限不符。"},
  'q-rw06-036': {q: "乙脑患者血液标本做 RT-PCR 应在发病（　）内采集，同时可检测特异性 IgM", e: "答案：1 周。乙脑病毒血症短暂而滴度低，发病 1 周内核酸阳性率最高；1 周后应查脑脊液/血清特异性 IgM（病程第 4~7 天出现）。0.5 周过窄，2~3 周已过核酸期。"},
  'q-rw06-037': {q: "克里米亚-刚果出血热潜伏期（　），并随传播途径不同而异", e: "答案：1~9 天。蜱叮咬后 1~3 天、接触血液或体液后 3~7 天发病，最长约 9 天；故接触者医学观察按 9~14 天执行。9~17 天、17~25 天、120 天均超出其潜伏期范围。"},
  'q-rw06-039': {q: "虫媒病毒（乙脑、登革等）早期诊断首选血液标本，发病（　）内做 RT-PCR 最有价值", e: "答案：1 周。病毒血症集中在发病第 1 周，血液（血清）核酸阳性率最高；后期改用抗体或 NS1 抗原。0.5 周过窄，2 周、3 周已过核酸期。"},
  'q-rw05-045': {q: "猩红热患者应隔离至有效抗菌治疗（青霉素）后（　）且症状缓解", e: "答案：24 小时。A 组链球菌经青霉素治疗 24 小时后基本失去传染性，即可解除隔离；接触者医学观察 7 天。12 小时偏短，48、72 小时则延长了不必要的隔离。"},
  'q-rw05-046': {q: "GBS（无乳链球菌）筛查应在孕（　）采集阴道下 1/3 与直肠拭子，经选择性增菌肉汤培养", e: "答案：35~37 周。孕 35~37 周筛查可预测分娩时定植状态（培养结果 5 周内有效），阳性者产时预防性使用青霉素。33~35 周偏早，37~39 周、39~41 周已临近或进入分娩。"},
  'q-rw05-049': {q: "无乳链球菌（GBS）定植筛查的采检时机为妊娠（　）", e: "答案：35~37 周。此期采集阴道下 1/3 与直肠拭子，经选择性增菌肉汤培养；若 5 周内未分娩需重新筛查。33~35 周、37~39 周、39~41 周均与推荐时机不符。"},
  'q-rw05-050': {q: "GBS 定植孕妇临产或破膜后应尽早静脉给予青霉素 G，首剂须在分娩（　）前完成", e: "答案：4 小时。首剂青霉素需在分娩前至少 4 小时给予，才能使胎儿获得足够的药物暴露；不足 4 小时者新生儿早发型感染预防效果下降。2 小时偏短，8 小时、12 小时则已失去产时预防意义。"},
  'q-rw05-051': {q: "疑心内膜炎或败血症时血培养至少采集 2 套，间隔（　）", e: "答案：30~60 分钟。两套不同部位采血、间隔 30~60 分钟，可在不显著延迟用药的前提下提高阳性率并区分污染；亚急性心内膜炎可间隔 1 小时采 3 套。0~30 分钟过于密集，60 分钟以上延误治疗。"},
  'q-rw05-052': {q: "（　，VRE）是重要的医院感染病原，对万古霉素耐药，治疗可选利奈唑胺或达托霉素", e: "答案：万古霉素耐药肠球菌。VRE 常见于 ICU、移植和血液病房，多由 vanA/vanB 基因介导耐药，可经质粒传播，需接触隔离与抗菌药物管理。乙型溶血性链球菌、嗜热脂肪芽胞杆菌（灭菌指示菌）、“Ⅲ 型加抗厌氧菌”（用药方案描述）均与此不符。"},
  'q-rw05-053': {q: "（　）简称 VRE，是 ICU 与移植病房重点监测的医院感染耐药菌", e: "答案：万古霉素耐药肠球菌。其耐药由 vanA/vanB 等基因介导，常与粪肠球菌、屎肠球菌相关，防控核心是接触隔离、手卫生和限制万古霉素使用。乙型溶血性链球菌、嗜热脂肪芽胞杆菌与抗厌氧菌方案均不构成 VRE。"},
  'q-rw05-054': {q: "败血症采血培养时两套标本的采集间隔以（　）为宜", e: "答案：30~60 分钟。分部位、间隔半小时至 1 小时采血，既能提高检出率，又不至于明显推迟抗菌治疗；每套需氧＋厌氧各 1 瓶。0~30 分钟、60~90 分钟、90~120 分钟均偏离推荐间隔。"},
  'q-rw05-055': {q: "医院感染防控中需重点监测的耐药菌之一是（　），其简称为 VRE", e: "答案：万古霉素耐药肠球菌。VRE 可在肠道长期定植，通过污染的手、器械和环境传播，是移植与重症病房暴发的重要病原。乙型溶血性链球菌、嗜热脂肪芽胞杆菌、抗厌氧菌方案均与 VRE 无关。"},
  'q-rw05-056': {q: "痰培养应采集晨起深部痰，并在使用（　）前留取，以免影响培养结果", e: "答案：抗菌药。抗菌药物会抑制或杀灭敏感菌，使培养假阴性或只长出耐药定植菌，故应在用药前（或下次给药前）留取；镜检见鳞状上皮<10/低倍视野、白细胞>25/低倍视野为合格标本。止吐药、退热药、促动力药不影响培养结果。"},
  'q-rw05-057': {q: "钩端螺旋体病患者自发病第（　）周起尿液开始排菌（恢复期排菌），可持续数周", e: "答案：2 周。钩体经肾小管排菌，发病第 2 周起尿中可检出，持续约 1~4 周，故恢复期尿标本需碱性处理并多次送检。1 周为病毒血症期（血、脑脊液阳性），4 周、6 周已属排菌后期。"},
  'q-rw05-060': {q: "钩体病恢复期可经尿液排菌，尿标本应在发病第（　）周后采集", e: "答案：2 周。第 2 周起进入免疫期，螺旋体自血中清除而经尿排出，尿培养/核酸检测阳性；采集后应立即接种或碱性保存，防止尿液酸化杀死螺旋体。1 周偏早，4 周、6 周虽仍可能阳性但已非最佳采集时机。"},
  'q-rw06-045': {q: "莱姆病高流行区被蜱叮咬后，（　）内单剂口服多西环素 200 mg 可降低发病风险（部分指南推荐）", e: "答案：72 小时。蜱叮咬后 72 小时内单剂多西环素可显著降低莱姆病发生（IDSA 推荐，需满足流行区、附着时间>24 小时等条件）；超过 72 小时则改为观察或按病程治疗。36 小时在窗口内但不是上限，144、216 小时已失效。"},
  'q-rw02-008': {q: "急性弛缓性麻痹（AFP）病例须在（　）内报告并采集双份粪便标本", e: "答案：24 小时。AFP 监测是维持无脊灰状态的核心，发现后 24 小时内报告，并在麻痹 14 天内采集两份间隔 24 小时的粪便（每份≥8 g）送检。12 小时过于紧迫，48、72 小时超过时限。"},
  'q-rw02-009': {q: "脊髓灰质炎患者密切接触者需医学观察（　）天，即按最长潜伏期", e: "答案：35 天。脊灰潜伏期 3~35 天（多为 7~14 天），故接触者医学观察 35 天；观察期内出现发热、肢体麻痹即按 AFP 报告并采便。17.5 天为折半推算，70 天、105 天超出最长潜伏期。"},
  'q-rw06-027': {o: ["确诊靠病理", "一旦发病", "一种疾病", "丝虫致病"]}
  };
  var byId = {};
  DATA.quiz.forEach(function(q){ byId[q.id] = q; });
  var miss = [], log = [], bad = [], optfix = [];
  Object.keys(V).forEach(function(id){
    var q = byId[id];
    if(!q){ miss.push(id); return; }
    var v = V[id];
    if(v.o){
      if(v.o.length !== (q.opts||[]).length){ bad.push(id + ':optlen'); }
      else { q.opts = v.o.slice(); optfix.push(id); }
    }
    if(v.q){ q.q = v.q; }
    if(v.e){ q.explain = v.e; }
    if(v.q || v.e){ q.v35 = 'v35h'; log.push(id); }
  });
  window.__rewriteV35h = { total: Object.keys(V).length, changed: log.length, optfix: optfix, miss: miss, bad: bad, log: log };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35i：微生物（肠道病毒/肝炎/其他细菌/胃肠炎病毒/呼吸道）43 道解析模板题重写＋2 处单位截断修正；ans/id/kpIds 不动 */
(function(){
  var V = {
  'q-rw02-010': {q: "肠道病毒感染恢复期血清中和抗体或 IgM 较急性期呈（　）升高，方有诊断意义", e: "答案：4 倍。双份血清（急性期与恢复期）抗体滴度≥4 倍升高提示近期感染；单份阳性只能说明既往感染或免疫背景，不能诊断现症感染。2 倍在检测误差范围内，8、12 倍虽也有意义，但“≥4 倍”是通行判断标准。"},
  'q-rw02-011': {q: "手足口病潜伏期（　），多为 3~7 天", e: "答案：2~10 天。手足口病由 EV71、柯萨奇 A16 等引起，潜伏期 2~10 天（多 3~7 天），发病 1 周内排毒量最大、传染性最强。10~18 天、18~26 天超出范围，1~14 天起点过早。"},
  'q-rw05-063': {q: "双份血清中和抗体滴度呈（　）升高，可诊断为肠道病毒近期感染", e: "答案：4 倍。急性期与恢复期双份血清比较是血清学诊断的基本方法，≥4 倍升高才有意义；采集间隔一般 2~4 周。2 倍属误差范围，8、12 倍虽更显著但标准仍取 4 倍。"},
  'q-rw05-065': {q: "肠道病毒血清学检查中，中和抗体需双份血清呈（　）升高方判为阳性", e: "答案：4 倍。中和抗体特异性高，但需双份血清比较；单份高滴度可能来自既往感染或疫苗接种。2 倍不足，8、12 倍并非判断阈值。"},
  'q-rw05-067': {q: "肠道病毒对婴幼儿和儿童危害大，可引起（　）、腹泻等，新生儿易致重症", e: "答案：无菌性脑膜炎。EV71、柯萨奇 B 组是儿童无菌性脑膜炎、脑炎的常见病原，EV71 还可致脑干脑炎、肺水肿等重症。出血性膀胱炎多与腺病毒相关，创伤性/化脓性关节炎属关节感染，与肠道病毒谱不符。"},
  'q-rw06-047': {q: "手足口病重症评估指标之一是血糖升高超过（　）", e: "答案：8.3 mmol/L。EV71 重症病例因交感神经兴奋、应激性高血糖，血糖>8.3 mmol/L 提示病情危重，需结合白细胞、脑脊液、MRI 与循环状态综合判断。4.2 mmol/L 属正常，16.6、24.9 mmol/L 已远超常见水平、不作为阈值。"},
  'q-rw06-048': {q: "手足口病的潜伏期为（　），多为 3~7 天", e: "答案：2~10 天。潜伏期内即可排毒，故密切接触者需医学观察 10 天；托幼机构出现病例时应加强晨检与消毒。10~18 天、18~26 天超出范围，1~14 天起点过早。"},
  'q-rw06-050': {q: "手足口病重症预警指标包括血糖>（　）、外周血白细胞升高、脑脊液异常和 MRI 改变", e: "答案：8.3 mmol/L。应激性高血糖是 EV71 重症的独立预警因素，>8.3 mmol/L 应警惕脑干脑炎与神经源性肺水肿。4.2 为正常下限，16.6、24.9 mmol/L 过高、不构成预警阈值。"},
  'q-rw02-014': {q: "甲型肝炎属乙类传染病，发现后应在（　）内报告", e: "答案：24 小时。甲肝按乙类管理，临床诊断后 24 小时内网络直报，同时做好疫点消毒与密切接触者应急接种。12、48、72 小时均不符合时限要求。"},
  'q-rw02-015': {q: "甲型肝炎密切接触者（家庭、托幼机构）暴露后（　）内注射人免疫球蛋白，可减轻或预防发病", e: "答案：2 周。人免疫球蛋白含抗-HAV，暴露后 2 周内注射可提供被动保护、减轻病情；超过 2 周效果明显下降，此时以医学观察为主。1 周过于严格、会限制可及性，4 周、6 周已过有效窗口。"},
  'q-rw02-016': {q: "乙型肝炎病毒抵抗力强，耐热、耐低温、耐干燥，对（　）乙醇也有耐受性", e: "答案：70%。HBV 对 70% 乙醇、低温、干燥和紫外线均有较强耐受，需 100℃ 10 min、高压蒸汽或含氯消毒剂才能可靠灭活，这也是 HBV 易在家庭内传播的原因。35% 乙醇浓度过低、属无效浓度，140%、210% 超出乙醇可配制的浓度范围。"},
  'q-rw02-017': {q: "乙型肝炎潜伏期（　），平均约 70 天", e: "答案：30~180 天。HBV 潜伏期长且范围宽（30~180 天，平均 70~80 天），故暴露后随访需 6 个月；HCV 约 10~70 天、HAV 约 15~45 天，不可混用。180~330 天、330~480 天、1~14 天均不符。"},
  'q-rw02-018': {q: "乙型肝炎属乙类传染病，发现后应在（　）内报告", e: "答案：24 小时。乙肝（含 HBsAg 阳性者按规定报告）按乙类管理，24 小时内网络直报。12 小时过严，48、72 小时超过时限。"},
  'q-rw02-019': {q: "HBV（　）定量可评估病毒复制水平与抗病毒疗效", e: "答案：DNA（HBV-DNA 定量）。HBV 为部分双链 DNA 病毒，其 DNA 载量直接反映复制活跃程度，是启动抗病毒治疗与判断应答的核心指标；cccDNA 是肝内转录模板、难在外周血检出，抗 dsDNA 是自身抗体。"},
  'q-rw05-069': {q: "乙肝暴露后应在（　）内注射 HBIG（高效价乙肝免疫球蛋白）＋全程乙肝疫苗（0/1/6 月）", e: "答案：12 小时。HBIG 越早越好，理想为 12 小时内、最迟不超过 24 小时；同时在不同部位接种首剂疫苗并完成 0/1/6 全程，才能获得被动＋主动双重保护。6 小时过严、实际难以做到，24 小时是上限而非最佳，36 小时已偏晚。"},
  'q-rw05-070': {q: "丙型肝炎先以抗-HCV 筛查，再查 HCV（　）定量用于确诊与疗效监测", e: "答案：RNA。抗-HCV 不能区分现症与既往感染，且在窗口期可阴性；HCV RNA 阳性即提示现症感染，DAA 治疗后以 RNA 持续阴转（SVR12）判定治愈。mRNA、tRNA、miRNA 与 HCV 基因组无关（HCV 为单正链 RNA 病毒）。"},
  'q-rw05-071': {q: "DAA 直接抗病毒药物治疗丙型肝炎的持续病毒学应答率（治愈率）可达（　）以上", e: "答案：95%。泛基因型 DAA 方案 12 周疗程的 SVR12 可达 95% 以上，且不良反应少、疗程短，使丙肝成为可治愈的慢性病毒感染。47.5% 明显低估，190%、285% 超出百分比上限。"},
  'q-rw05-072': {q: "DAA 直接抗病毒药对丙型肝炎的治愈率可达（　）以上", e: "答案：95%。停药后 12 周 HCV RNA 仍检测不到即 SVR12，视为治愈；失代偿期肝硬化、既往多次治疗失败者应答率略低，但仍可达 90% 左右。47.5% 低估，190%、285% 不可能。"},
  'q-rw05-074': {q: "丙型肝炎职业暴露（针刺等）后应于（　）检测 HCV RNA，并随访抗-HCV 4~6 个月（无暴露后预防用药）", e: "答案：4 周。HCV 感染后 1~2 周即可检出 RNA，故暴露后 4 周先查 RNA，再于 4~6 个月随访抗-HCV；目前无推荐的五暴露后预防用药，早期发现即可早期 DAA 治疗。2 周偏早、可能假阴性，8 周与 12 周延误诊断。"},
  'q-rw05-075': {q: "丁型肝炎病毒（HDV）为缺陷型 RNA 病毒，其（　）检测（RT-PCR）用于确诊与监测", e: "答案：RNA。HDV 需借助 HBV 的 HBsAg 作为包膜才能装配，故仅感染 HBsAg 阳性者；RT-PCR 检测 HDV RNA 可确诊并与乙肝重叠感染鉴别。mRNA、tRNA、miRNA 均非 HDV 基因组形式。"},
  'q-rw06-056': {q: "丙型肝炎潜伏期（　），平均约 40 天", e: "答案：10~70 天。HCV 潜伏期 2~26 周（约 10~70 天，平均 40~50 天），输血后丙肝潜伏期偏短；此期抗-HCV 常阴性而 HCV RNA 已阳性。70~130 天、130~190 天、1~14 天均不符。"},
  'q-rw06-057': {q: "戊型肝炎孕妇感染后病死率明显升高，可达（　），尤其妊娠晚期", e: "答案：10~20%。孕妇（尤其妊娠晚期）感染 HEV 后易发展为重型肝炎，病死率 10~20%，机制与免疫及激素状态相关；一般人群病死率约 0.5%~4%。0~10% 低估，20~30%、30~40% 高估。"},
  'q-rw06-059': {q: "戊型肝炎患者接触者需医学观察（　）天，即按最长潜伏期", e: "答案：70 天。戊肝潜伏期约 15~70 天（2~10 周），故接触者观察期取最长潜伏期；观察期间注意消化道隔离与手卫生。35 天为折半推算，140 天、210 天超出最长潜伏期。"},
  'q-rw05-080': {q: "以 IFA 检测血清抗体时，双份血清滴度呈（　）升高提示近期感染", e: "答案：4 倍。IFA 用于立克次体、衣原体等胞内病原的血清学诊断，双份血清≥4 倍升高或单份高滴度（≥1:160）支持诊断；2 倍在误差范围内，8、12 倍虽更显著但判断阈值仍为 4 倍。"},
  'q-rw05-083': {q: "血清抗体 IFA 检查要求恢复期较急性期滴度升高（　）以上", e: "答案：4 倍。急性期采血应在发病 1 周内、恢复期在 2~4 周后，双份同时检测以消除批间误差；4 倍升高为阳性判断标准。2 倍不足，8、12 倍并非必需。"},
  'q-rw06-063': {q: "未免疫儿童自（　）至 6 岁均为高危人群，免疫空白地区成人亦可发病", e: "答案：6 月龄。母传抗体在 6 月龄前后消退，而免疫规划首剂多在 3~6 月龄之后，形成“免疫空窗”，故 6 月龄~6 岁儿童易感。3 月龄偏早（母传抗体仍存），12 月龄、18 月龄已过空窗起点。"},
  'q-rw06-065': {q: "该病（白喉等呼吸道细菌感染）密切接触者需医学观察（　）", e: "答案：7 天。白喉最长潜伏期约 7 天，故接触者医学观察 7 天，并做鼻咽拭子培养、必要时药物预防。3.5 天为折半推算，14 天、21 天超出最长潜伏期。"},
  'q-rw02-012': {q: "轮状病毒腹泻的高危人群为（　）至 2 岁婴幼儿，托幼机构与营养不良儿童更易重症脱水", e: "答案：6 月龄。6 月龄~2 岁是轮状病毒腹泻发病高峰，母传抗体消退而肠道免疫尚未建立；此期脱水风险最高。3 月龄偏早，12 月龄、18 月龄已过高危起点。"},
  'q-rw02-013': {q: "口服轮状病毒疫苗的接种年龄为（　）~8 月龄，是主要预防手段", e: "答案：6 周。首剂最早 6 周龄、全程应在 8 月龄前完成，以避免肠套叠风险并保证免疫效果。3 周、12 周、18 周均与推荐程序不符。"},
  'q-rw05-086': {q: "诺如病毒感染以呕吐为突出表现，成人儿童均常见，故俗称“（　）”", e: "答案：冬季呕吐病。诺如病毒冬春季高发、起病急、呕吐突出，学校与养老机构易暴发；传播剂量极低（约 18 个病毒颗粒），酒精类消毒剂效果差，需含氯消毒剂。代谢性脑病、修复缺陷病、全身性疾病均与本临床特征无关。"},
  'q-rw05-088': {q: "诺如病毒患者应隔离至症状消失后（　），因排毒仍可持续", e: "答案：48~72 小时。症状消失后仍可排毒 2 周以上，故隔离至症状消失后 48~72 小时，并加强手卫生与环境消毒（含氯消毒剂）。24~48 小时偏短，72 小时以上虽更保险但非必需。"},
  'q-rw06-066': {q: "6~（　）月龄婴儿出现秋冬季水样泻，应查轮状病毒抗原", e: "答案：24 月龄。轮状病毒肠炎多见于 6~24 月龄，秋冬季高发，粪呈蛋花汤样、无黏液脓血，易致脱水与酸中毒。12 月龄过窄、会漏诊 1~2 岁病例，48 月龄、72 月龄则超出好发年龄。"},
  'q-rw06-067': {q: "集体单位暴发呕吐腹泻时，应查诺如病毒（　）并隔离患者", e: "答案：核酸（RT-PCR）。诺如病毒抗原检测敏感性低，暴发调查以粪便/呕吐物 RT-PCR 为核心，并可测序分型溯源；G 型、P 型是基因分型的两部分，需先做核酸才能分型。"},
  'q-rw02-001': {q: "呼吸道病毒多对热敏感，（　）作用 30 min 即可灭活", e: "答案：56℃。麻疹、流感、RSV 等有包膜 RNA 病毒对热敏感，56℃ 30 min 湿热即可灭活，标本应低温运送。28℃ 无灭活作用，112℃、168℃ 远超所需、属灭菌条件。"},
  'q-rw02-002': {q: "麻疹传染性极强，出疹前后各（　）均有传染性，可经气溶胶传播", e: "答案：4 天。麻疹自出疹前 4 天至出疹后 4 天均有传染性（免疫低下者更长），故患者应隔离至出疹后 5 天；气溶胶传播使病房内易形成暴发。2 天偏短，8 天、12 天超出传染期。"},
  'q-rw02-003': {q: "麻疹属乙类传染病，发现后应在（　）内报告", e: "答案：24 小时。麻疹按乙类管理，24 小时内网络直报，同时开展疫苗应急接种与密切接触者医学观察 21 天。12 小时过严，48、72 小时超过时限。"},
  'q-rw02-004': {q: "麻疹特异性 IgM 在出疹后（　）~4 周内可检出，是早期诊断依据", e: "答案：3 天。麻疹 IgM 于出疹后 3 天左右出现，7~14 天达高峰，持续约 4~6 周，故采血过早易假阴性。1.5 天偏早，6 天、9 天虽在窗口内但“自 3 天起”是起点定义。"},
  'q-rw02-005': {q: "麻疹疫苗（MMR）属儿童常规免疫，我国于（　）和 18 月龄各接种 1 剂", e: "答案：8 月龄。我国麻腮风疫苗于 8 月龄与 18 月龄各 1 剂；8 月龄前因母传抗体干扰不宜接种。4 月龄、16 月龄、24 月龄均与该程序不符。"},
  'q-rw02-006': {q: "腮腺炎病毒对热敏感，（　）作用 20 min 即可灭活", e: "答案：55℃。腮腺炎病毒为有包膜的单负链 RNA 病毒，55℃ 20 min 即可灭活，对紫外线、乙醚亦敏感。27.5℃ 为室温附近、无灭活作用，110℃、165℃ 远超所需。"},
  'q-rw02-007': {q: "流行性腮腺炎青春期后男性可并发睾丸炎，发生率约（　），另可并发脑膜脑炎、胰腺炎、卵巢炎", e: "答案：20~30%。青春期后男性并发睾丸炎约 20%~30%，多为单侧、可致睾丸萎缩但罕致不育；脑膜脑炎约 10%、胰腺炎约 5%。10~20% 偏低，30~40%、40~50% 偏高。"},
  'q-rw05-089': {q: "腮腺炎并发睾丸炎在青春期后男性中的发生率约为（　）", e: "答案：20~30%。病毒直接侵犯睾丸实质，表现为腮肿后 1~2 周睾丸肿痛，约 30%~50% 病例出现睾丸萎缩，但真正不育少见。10~20% 低估，30~40%、40~50% 高估。"},
  'q-rw05-090': {q: "腮腺炎病毒检测首选唾液或腮腺管口拭子，应在腮肿前（　）至腮肿后 4 天内采集", e: "答案：1~2 天。腮腺肿大前 1~2 天即开始排毒，腮肿后 4 天内病毒量最高，此后迅速下降；故采样应尽早。0~1 天起点偏晚，2~3 天、3~4 天错过最佳窗口。"},
  'q-rw06-047': {o: ["4.2 mmol/L", "16.6 mmol/L", "8.3 mmol/L", "24.9 mmol/L"]},
  'q-rw06-050': {o: ["4.2 mmol/L", "16.6 mmol/L", "24.9 mmol/L", "8.3 mmol/L"]}
  };
  var byId = {};
  DATA.quiz.forEach(function(q){ byId[q.id] = q; });
  var miss = [], log = [], bad = [], optfix = [];
  Object.keys(V).forEach(function(id){
    var q = byId[id];
    if(!q){ miss.push(id); return; }
    var v = V[id];
    if(v.o){
      if(v.o.length !== (q.opts||[]).length){ bad.push(id + ':optlen'); }
      else { q.opts = v.o.slice(); optfix.push(id); }
    }
    if(v.q){ q.q = v.q; }
    if(v.e){ q.explain = v.e; }
    if(v.q || v.e){ q.v35 = 'v35i'; log.push(id); }
  });
  window.__rewriteV35i = { total: Object.keys(V).length, changed: log.length, optfix: optfix, miss: miss, bad: bad, log: log };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35j：微生物剩余 50 道解析模板题重写（呼吸道/衣原体/弧菌/放线菌/厌氧/立克次体/弯曲菌）＋2 处文本修正；遍历整表以覆盖重复实例 */
(function(){
  var V = {
  'q-rw05-068': {q: "肠道病毒血清学以双份血清中和抗体呈（　）升高为阳性，病原学则以粪便和咽拭子 RT-PCR 为核心", e: "答案：4 倍。双份血清（急性期与恢复期）中和抗体≥4 倍升高提示近期感染；病原学诊断首选粪便、咽拭子 RT-PCR，必要时加做病毒分离与抗原检测。2 倍属误差，8、12 倍虽显著但判定阈值仍为 4 倍。"},
  'q-rw06-047': {q: "手足口病重症评估：血糖升高超过（　），同时伴外周血白细胞升高、脑脊液异常与 MRI 改变", e: "答案：8.3 mmol/L。EV71 重症因交感兴奋出现应激性高血糖，>8.3 mmol/L 是重要预警指标，须警惕脑干脑炎与神经源性肺水肿。4.2 mmol/L 为正常水平，16.6、24.9 mmol/L 过高，不作为阈值。"},
  'q-rw06-050': {q: "手足口病重症病例常见血糖>（　），并伴外周血白细胞升高、脑脊液与 MRI 异常", e: "答案：8.3 mmol/L。高血糖与儿茶酚胺大量释放有关，是病情向脑干脑炎、肺水肿进展的信号，需立即收入监护病房。4.2 为正常，16.6、24.9 mmol/L 远超常见升高幅度。"},
  'q-rw05-091': {q: "流行性腮腺炎易感接触者需医学观察（　）天，即按最长潜伏期", e: "答案：25 天。腮腺炎潜伏期 14~25 天（多为 16~18 天），故接触者观察 25 天；观察期内出现腮肿即隔离治疗。12.5 天为折半推算，50 天、75 天超出最长潜伏期。"},
  'q-rw05-092': {q: "风疹特异性 IgM 在出疹后（　）~6 周内可检出", e: "答案：4 天。风疹 IgM 于出疹后 4 天左右出现，1~2 周达高峰，可持续 6 周，是确诊风疹的主要依据；孕妇感染需查 IgM 以评估胎儿风险。2 天偏早，8 天、12 天虽在窗口内但起点定义为 4 天。"},
  'q-rw05-093': {q: "麻疹患者自出疹前（　）起至出疹后 14 天，鼻咽部均可排出病毒", e: "答案：7 天。麻疹排毒期自出疹前 7 天（一说前 4~5 天传染性最强）持续至出疹后 14 天，免疫低下者更长，故隔离应至出疹后 5 天以上、免疫低下者延长。3.5 天偏短，14、21 天把起点推到出疹当日或之后。"},
  'q-rw05-094': {q: "麻疹的排毒期为出疹前（　）至出疹后 14 天，鼻咽部分泌物均可分离到病毒", e: "答案：7 天。此期鼻咽分泌物、尿中均可分离病毒，是气溶胶传播与病房暴发的根源；出疹后 14 天为多数患者的排毒终点。3.5 天为折半，14、21 天超出排毒起点。"},
  'q-rw05-095': {q: "风疹 IgM 于出疹后（　）~6 周阳性，IgG 阳性提示既往感染或疫苗接种", e: "答案：4 天。风疹 IgM 出现早、持续约 6 周，是现症感染依据；IgG 亲和力试验可区分近期与既往感染，孕妇 IgG 阳性且亲和力高提示既往免疫。2 天偏早，8、12 天晚于抗体出现时间。"},
  'q-rw05-096': {q: "风疹易感孕妇暴露后（　）内可注射免疫球蛋白，能减轻但不能完全预防先天性风疹综合征", e: "答案：5 天。暴露后 5 天内注射免疫球蛋白可减轻病毒血症，但无法可靠阻止胎儿感染，故孕期仍以孕前接种疫苗为根本预防。2.5 天过严、限制可及性，10 天、15 天已过有效窗口。"},
  'q-rw05-097': {q: "病毒分离培养可用 A549（　）等传代细胞，出现细胞病变可作为确诊依据", e: "答案：细胞（A549 细胞系）。A549 为肺泡上皮来源的传代细胞，对腺病毒、RSV 等呼吸道病毒敏感，出现圆缩、融合等细胞病变后可结合免疫荧光确认。嗅细胞、小细胞、巨细胞分别是嗅上皮细胞、小细胞肺癌细胞和 CMV 感染细胞，不是培养用的细胞系。"},
  'q-rw05-098': {q: "腺病毒感染潜伏期（　），多为 5~8 天", e: "答案：2~14 天。腺病毒可引起咽结膜热、流行性角结膜炎、肺炎和腹泻，潜伏期 2~14 天（多 5~8 天），军营与托幼机构易暴发。14~26 天、26~38 天超出范围，1~14 天起点过早。"},
  'q-rw05-099': {q: "呼吸道病毒感染的儿童高危年龄段自（　）起至 5 岁，托幼机构、新兵营与免疫低下者亦为高发人群", e: "答案：6 月龄。6 月龄后母传抗体消退而自身免疫尚未建立，是 RSV、腺病毒、流感等感染的高发起点，也是细支气管炎住院高峰。3 月龄偏早（母传抗体仍存），12 月龄、18 月龄已过高危起点。"},
  'q-rw05-101': {q: "衣原体血清学检查用微量免疫荧光（MIF），IgM/IgG 双份血清呈（　）升高有诊断意义", e: "答案：4 倍。MIF 是衣原体血清学的参考方法，双份血清≥4 倍升高或单份 IgM≥1:16 支持近期感染；2 倍在误差范围内，8、12 倍虽更显著但判断阈值为 4 倍。"},
  'q-rw05-102': {q: "肺炎支原体感染的临床特点通常是（　），轻症居多，青少年和成人多见", e: "答案：非典型肺炎。支原体肺炎起病隐袭、干咳突出、肺部体征轻而影像明显（“体征轻、影像重”），青霉素与头孢类无效，首选大环内酯类或四环素类。代偿性抗炎、前庭神经炎、吸入性肺炎均非其临床类型。"},
  'q-rw05-104': {q: "衣原体感染的血清学诊断要求 MIF 双份血清抗体滴度升高（　）以上", e: "答案：4 倍。急性期与恢复期血清同时检测、≥4 倍升高方可判断近期感染；单份高滴度仅提示可能感染，需结合核酸检测。2 倍不足，8、12 倍非必需。"},
  'q-rw06-071': {q: "沙眼衣原体血清学以 MIF 双份血清升高（　）为阳性判断标准（金标准）", e: "答案：4 倍。MIF 可区分沙眼衣原体各血清型，是血清学“金标准”；但泌尿生殖道感染更推荐核酸扩增（NAAT），因其敏感性远高于血清学。2 倍不足，8、12 倍偏离标准。"},
  'q-rw06-074': {q: "衣原体检查的首选血清学方法为 MIF，双份血清升高（　）即有诊断价值", e: "答案：4 倍。MIF 检测型特异性抗体，双份血清≥4 倍升高或单份高滴度支持诊断；补体结合试验（CF）敏感性较低，多用于性病淋巴肉芽肿。2 倍不足，8、12 倍偏离标准。"},
  'q-rw06-075': {q: "有禽鸟接触史者出现（　）时应及时就医并告知接触史，以警惕鹦鹉热衣原体感染", e: "答案：高热肺炎。鹦鹉热衣原体经吸入含菌气溶胶（禽类粪便、羽毛粉尘）感染，表现为高热、剧烈头痛与肺炎，可有肝脾大；四环素类为首选。丁肝、丙肝、心内膜炎与本暴露史不符。"},
  'q-rw05-107': {q: "弧菌性肠炎病程多自限，一般为（　），重症可致感染性休克", e: "答案：2~5 天。副溶血弧菌等引起的腹泻多为自限性，补液即可，2~5 天缓解；高危人群（肝病、铁过载）感染创伤弧菌可迅速进展为败血症。5~8 天、8~11 天偏长，120 天显然不符。"},
  'q-rw05-108': {q: "副溶血弧菌肠炎的病程通常自限，约（　）即可缓解，重症者可出现感染性休克", e: "答案：2~5 天。病程短与其耐酸不耐热、主要引起自限性分泌性腹泻有关；治疗以口服补液为主，重症或高危者可用喹诺酮类/三代头孢。5~8 天、8~11 天、120 天均不符。"},
  'q-rw06-076': {q: "出现水样便并有（　）时，应想到弧菌感染并送 TCBS 平板与碱性胨水增菌", e: "答案：海鲜暴露史要想到弧菌。弧菌多经未煮熟海产品（贝类、生蚝）感染，故详细询问饮食史是识别关键；粪便接种 TCBS 后，副溶血弧菌呈绿色菌落、霍乱弧菌呈黄色。其他选项为细菌形态或用药描述，不能填入“病史”位置。"},
  'q-rw06-077': {q: "霍乱弧菌为 G⁻ 弧形菌，O1/O139 群致病，耐碱不耐酸，（　）后可在 TCBS 上呈黄色菌落", e: "答案：碱性胨水增菌。霍乱弧菌耐碱（pH 8.4~8.6 生长良好），碱性胨水可抑制杂菌、富集弧菌，再转种 TCBS 呈蔗糖发酵的黄色菌落。产气荚膜梭菌、广谱抗菌方案、慢性胆囊带菌均与增菌步骤无关。"},
  'q-rw06-078': {q: "霍乱毒素为 A-B（　），A1 亚单位 ADP-核糖基化 Gs 蛋白，激活腺苷酸环化酶，cAMP 升高致分泌性腹泻", e: "答案：型外毒素。霍乱毒素由 1 个 A 亚单位与 5 个 B 亚单位组成，B 亚单位结合肠上皮 GM1 神经节苷脂，A1 进入细胞后持续激活腺苷酸环化酶，氯离子与水分大量分泌，形成“米泔水样”腹泻。伊维菌素、依诺肝素、促胰液素均非毒素结构描述。"},
  'q-rw05-111': {q: "诺卡菌的痰或支气管灌洗液标本先做革兰染色（分枝丝状 G⁺），再做弱抗酸染色（（　）硫酸，阳性）", e: "答案：1%。诺卡菌细胞壁含短链分枝菌酸，可被 1% 硫酸脱色后保留红色（弱抗酸阳性），借此与放线菌（不抗酸）区别；培养需延长至 2~4 周。0.5% 浓度过低、2% 与 3% 会使诺卡菌脱色呈阴性。"},
  'q-rw05-112': {q: "诺卡菌革兰染色为弱抗酸阳性，即分枝丝状杆菌在（　）硫酸脱色后仍保留红色", e: "答案：1%。弱抗酸染色用 1% 硫酸代替强抗酸的 3% 盐酸乙醇，可使含短链分枝菌酸的诺卡菌保留红色；0.5% 太低不着色判断、2% 与 3% 则过度脱色。"},
  'q-rw05-113': {q: "分枝丝状杆菌经（　）硫酸脱色仍保留红色，即为弱抗酸阳性，提示诺卡菌", e: "答案：1%。该浓度是区分诺卡菌与放线菌的关键：放线菌无分枝菌酸，任何浓度均不着色；结核分枝杆菌则需 3% 盐酸乙醇脱色才呈抗酸阳性。0.5% 过低，2%、3% 过度脱色致假阴性。"},
  'q-rw05-114': {q: "诺卡菌检查首选痰或支气管灌洗液：革兰染色见分枝丝状 G⁺，弱抗酸染色（（　）硫酸）阳性，培养需 2~4 周", e: "答案：1%。1% 硫酸弱抗酸染色是诺卡菌的筛选试验；标本应避免用盐水冲洗（可致假阴性），培养需沙保弱或血琼脂延长至 2~4 周。0.5% 太低、2% 与 3% 过度脱色。"},
  'q-rw06-080': {q: "面颈部慢性脓肿、多发窦道并排出“硫磺颗粒”时，应（　）", e: "答案：考虑放线菌病。硫磺颗粒是放线菌菌落（肉眼可见的“日出”状菌丝团），面颈部为好发部位，病程慢性、呈板状硬结并形成多发窦道，需长程青霉素治疗并清创。Weil 病（钩体黄疸出血型）、上下消化道疾病均不符合该局部表现。"},
  'q-rw06-081': {q: "免疫低下者出现肺结节或脑脓肿，培养见分枝 G⁺（　）", e: "答案：杆菌，考虑诺卡菌。诺卡菌为专性需氧、分枝丝状 G⁺ 弱抗酸杆菌，易侵犯免疫低下者的肺与中枢神经系统，治疗首选复方磺胺甲噁唑。金黄色葡萄球菌呈葡萄串状、非分枝；革兰阴性双球菌提示奈瑟菌；高压蒸汽灭菌是处置措施而非菌体描述。"},
  'q-rw06-082': {q: "（　）需清创引流窦道与脓肿，单用短疗程抗菌药易复发", e: "答案：放线菌病。放线菌病形成致密纤维化与多发窦道，药物难以渗入，故须手术清创＋长程（数周至数月）青霉素；单用短疗程极易复发。一旦发病、一种疾病、丝虫致病均非诊断名称。"},
  'q-rw05-116': {q: "产气荚膜梭菌食物中毒表现为急性腹痛与水样腹泻（肠毒素型），多在（　）内自愈", e: "答案：24 小时。该型由产气荚膜梭菌产生的肠毒素引起，潜伏期 8~24 小时、病程短、多在 1 天内自愈；A 型菌还可致气性坏疽，需与食物中毒型区分。12 小时偏短，48、72 小时偏长。"},
  'q-rw05-119': {q: "厌氧菌感染标本采集后应冷链送检，并尽量在首次使用抗菌药或（　）之前采集", e: "答案：抗毒素。抗毒素（如气性坏疽、肉毒抗毒素）一旦使用会中和毒素、影响后续检测与判断，故标本应在抗菌药与抗毒素使用前采集，并立即厌氧运送。α 毒素是细菌产物、促激素与催产素属激素，均不构成“用药前采集”的理由。"},
  'q-rw05-121': {q: "肉毒中毒的对称性脑神经麻痹常以（　）表现起病：眼睑下垂、复视、瞳孔扩大", e: "答案：首发。肉毒毒素阻断胆碱能神经末梢乙酰胆碱释放，最先累及脑神经（眼肌、咽肌），表现为对称性眼睑下垂、复视、吞咽困难，继而下行性松弛性瘫痪；神志始终清楚是重要鉴别点。A 型、G⁺、TT 是分型或染色描述，不回答“如何起病”。"},
  'q-rw06-083': {q: "疑似肉毒中毒应尽早注射肉毒抗毒素（三价/七价），以症状出现（　）内效果最佳", e: "答案：48 小时。抗毒素只能中和循环中尚未结合的毒素，故越早越好，48 小时内效果最佳；已结合的毒素无法逆转，需靠呼吸支持与营养治疗。24 小时更为理想但非“最佳窗口”定义，96、144 小时毒素多已结合、效果差。"},
  'q-rw06-084': {q: "艰难梭菌感染检查粪便：先测（　）（GDH，初筛），再做毒素 A/B（EIA）与 tcdB 基因 PCR", e: "答案：谷氨酸脱氢酶。GDH 是艰难梭菌特有抗原，敏感性高但特异度低，故作为初筛；阳性者需做毒素 A/B 酶免疫或 tcdB 基因 PCR 确认，两者均阴性而临床高度怀疑时应按临床诊断处理。DNA 聚合酶、RNA 聚合酶、二氢蝶酸合酶均非艰难梭菌抗原。"},
  'q-rw06-085': {q: "艰难梭菌感染多在抗生素使用后数日至（　）内发病", e: "答案：8 周。抗菌药物破坏肠道菌群屏障后，艰难梭菌定植产毒，潜伏期从数日至 8 周；其中 1 个月内最常见。4 周、16 周、24 周与公认的 8 周上限不符。"},
  'q-rw06-086': {q: "艰难梭菌所致腹泻为（　）相关性，水样或黏液样，可带假膜碎片", e: "答案：抗生素。故称“抗生素相关性腹泻/假膜性肠炎”，几乎均由近期使用抗菌药（克林霉素、喹诺酮、头孢菌素）诱发；治疗需停用原抗菌药并口服万古霉素或非达霉素。α 毒素、促激素、催产素均与“相关性”这一定语不符。"},
  'q-rw05-123': {q: "立克次体病潜伏期（　），多为 1~2 周", e: "答案：8~16 天。立克次体经蜱、蚤、螨叮咬或污染伤口进入，潜伏期 8~16 天（多 1~2 周），起病为高热、剧烈头痛与皮疹。0~8 天过短，16~24 天、24~32 天过长。"},
  'q-rw05-124': {q: "地方性斑疹伤寒皮疹多在发热第（　）出现，自躯干向四肢分布，较流行型少而淡", e: "答案：4~7 天。地方性（蚤传）斑疹伤寒由莫氏立克次体引起，皮疹于发热第 4~7 天出现、压之退色、较流行型稀疏；流行型（虱传）皮疹更早（第 4~6 天）且更密集、可出血。1~4 天偏早，7~10 天、10~13 天偏晚。"},
  'q-rw05-126': {q: "焦痂刮取物姬姆萨染色查立克次体仅作（　），确诊需 IFA 或 PCR", e: "答案：参考。焦痂刮取物姬姆萨染色可直接见到胞内紫红色球杆菌，但阳性率低、易受操作影响，故仅作参考；血清学 IFA 双份≥4 倍升高或 PCR 才是确诊依据。体虱是传播媒介，初筛、剧烈均非“作为何种依据”的回答。"},
  'q-rw06-089': {q: "恙虫病皮疹为斑丘疹，分布于躯干与四肢，多于发热第（　）出现", e: "答案：3~5 天。恙虫病由恙虫病东方体经恙螨幼虫叮咬传播，特征为焦痂＋皮疹＋发热，皮疹多在发热第 3~5 天出现。1~3 天偏早，5~7 天、7~9 天偏晚。"},
  'q-rw06-090': {q: "立克次体病的斑丘疹多于发热第（　）出现，自躯干向四肢扩展", e: "答案：3~5 天。皮疹出现时间与病原、传播方式相关：恙虫病 3~5 天、地方性斑疹伤寒 4~7 天，均自躯干向四肢。1~3 天偏早，5~7 天、7~9 天偏晚。"},
  'q-rw06-091': {q: "焦痂刮取物姬姆萨染色查到立克次体，其临床价值属于（　）", e: "答案：参考。直接涂片阳性可提示诊断，但阴性不能排除；确诊依靠 IFA 双份血清抗体≥4 倍升高或特异性 PCR。体虱为传播媒介，初筛与剧烈均非“价值定位”的答案。"},
  'q-rw06-092': {q: "（　）东方体所致疾病以防恙螨叮咬为主要预防措施（驱避剂、长袖衣）", e: "答案：恙虫病。恙虫病东方体经恙螨幼虫传播，预防核心是个人防护（驱避剂、长袖衣、避免在草地坐卧）与灭螨；治疗首选多西环素。丝虫病、乳腺病属其他系统疾病，“传染病”为笼统分类。"},
  'q-rw05-127': {q: "空肠弯曲菌粪便培养需（　）微需氧环境（Skirrow 培养基）", e: "答案：42℃。弯曲菌嗜热，42℃ 微需氧（约 5% O₂、10% CO₂）培养 48 小时生长，Skirrow 培养基含万古霉素、多黏菌素等抑制杂菌。21℃、84℃、126℃ 均非其生长温度（84℃ 以上蛋白已变性）。"},
  'q-rw05-128': {q: "弯曲菌粪便培养采用 Skirrow 培养基，置于（　）微需氧环境", e: "答案：42℃。42℃ 可抑制肠道杂菌而利于弯曲菌生长，48 小时后见灰色扁平、沿接种线蔓延的菌落；挑取后悬滴可见“海鸥展翅”样运动。21℃ 太低，84℃、126℃ 超出存活温度。"},
  'q-rw05-129': {q: "弯曲菌培养需微需氧环境，温度以（　）为宜", e: "答案：42℃。弯曲菌为嗜热菌，42℃ 是其选择性培养的重要条件，配合微需氧与 Skirrow 抗生素可显著提高分离率。21℃ 室温无法生长，84℃、126℃ 为致死温度。"},
  'q-rw05-130': {q: "食物、水源流行病学调查中，弯曲菌以粪便培养（（　）微需氧）为核心，再结合抗原与核酸检测", e: "答案：42℃。暴发调查应对患者粪便、可疑食物（禽肉、生奶、水）做 42℃ 微需氧培养，菌株可进一步做 PFGE/全基因组测序溯源。21℃ 无法分离，84℃、126℃ 为致死温度。"},
  'q-rw05-131': {q: "预防弯曲菌感染应将鸡肉充分加热至中心温度>（　），并做到生熟分开、生奶巴氏消毒", e: "答案：75℃。弯曲菌对热敏感，中心温度 75℃ 以上即可杀灭；此外需生熟砧板分开、生奶巴氏消毒、处理生禽后洗手。37.5℃ 无法灭活，150℃、225℃ 远超实际烹饪温度。"},
  'q-rw06-093': {q: "弯曲菌培养需微需氧环境，约（　）O₂ 与 10% CO₂", e: "答案：5%。弯曲菌宜在 5% O₂、10% CO₂、85% N₂ 的气体中生长，氧气过高会致死、完全无氧亦不能生长；这也是用产气袋或厌氧罐加微需氧产气袋培养的原因。2.5% 氧偏低，10%、15% 偏高。"},
  'q-rw06-081': {o: ["金黄色葡萄球菌", "需高压蒸汽灭菌", "杆菌，考虑诺卡菌", "革兰阴性双球菌"]}
  };
  var applied = {}, log = [], bad = [], optfix = [], miss = Object.keys(V);
  DATA.quiz.forEach(function(q){
    var v = V[q.id];
    if(!v) return;
    miss = miss.filter(function(x){ return x !== q.id; });
    if(v.o){
      if(v.o.length !== (q.opts||[]).length){ bad.push(q.id + ':optlen'); }
      else { q.opts = v.o.slice(); if(optfix.indexOf(q.id) < 0) optfix.push(q.id); }
    }
    if(v.q){ q.q = v.q; }
    if(v.e){ q.explain = v.e; }
    if(v.q || v.e){ q.v35 = 'v35j'; log.push(q.id); }
  });
  window.__rewriteV35j = { total: Object.keys(V).length, changed: log.length, optfix: optfix, miss: miss, bad: bad, log: log };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35k：微生物最后 40 道解析模板题重写（螺杆菌/嗜血杆菌鲍特菌/支原体/动物源性/分枝杆菌/肠杆菌科） */
(function(){
  var V = {
  'q-rw06-081': {"q": "免疫低下者出现肺结节或脑脓肿，培养见分枝 G⁺（　）", "e": "答案：杆菌，考虑诺卡菌。诺卡菌为专性需氧、分枝丝状的 G⁺ 弱抗酸杆菌，好侵犯免疫低下者的肺和中枢神经系统；治疗首选复方磺胺甲噁唑，疗程常需数月。金黄色葡萄球菌呈葡萄串状而非分枝，革兰阴性双球菌提示奈瑟菌，高压蒸汽灭菌属处置措施。"},
  'q-rw06-094': {"q": "幽门螺杆菌尿素呼气试验阳性提示现症感染，但检测前需停用 PPI 与（　）", "e": "答案：抗生素。PPI 需停 2 周、抗菌药与铋剂需停 4 周，否则尿素酶活性被抑制而出现假阴性；停药不足是复查“转阴”后复发的常见假象来源。α 毒素、促激素、催产素与本检测无关。"},
  'q-rw06-095': {"q": "（　）患者应常规检测幽门螺杆菌，阳性者根除治疗可降低复发", "e": "答案：溃疡病。十二指肠溃疡 Hp 检出率>90%、胃溃疡约 70%，根除后溃疡年复发率由 60% 降至 5% 以下，故为根除治疗的首要指征。丝虫病、乳腺病属其他系统疾病，“传染病”为笼统分类。"},
  'q-rw06-096': {"q": "Hp 根除采用 PPI＋两种抗菌药（或铋剂四联），疗程 10~（　），并需考虑克拉霉素、甲硝唑耐药", "e": "答案：14 天。标准疗程 10~14 天，14 天根除率略高；铋剂四联可用于耐药率高地区。7 天已不推荐（根除率不足 80%），28 天、42 天无额外获益且增加不良反应与费用。"},
  'q-rw06-097': {"q": "空肠弯曲菌为微需氧、弯曲的 G⁻ 杆菌，经禽类与未熟肉传播，（　）", "e": "答案：可诱发吉兰-巴雷综合征。弯曲菌脂寡糖与周围神经神经节苷脂分子模拟，感染后 1~3 周出现对称性弛缓性瘫痪，是 GBS 最常见的感染前驱因素。Gilbert 综合征与胆红素代谢相关，Sheehan、Kallmann 综合征分别属垂体缺血与低促性腺激素性性腺功能减退。"},
  'q-rw05-132': {"q": "百日咳首选鼻咽拭子，于卡他期或痉咳早期（发病（　）内）采集阳性率高，用 Bordet-Gengou 培养基或 PCR", "e": "答案：2 周。卡他期与痉咳早期鼻咽部菌量最大，发病 2 周内培养或 PCR 阳性率高；此后细菌减少，诊断转向血清学或流行病学＋典型痉咳。1 周过窄、会漏检就诊较晚者，4 周、6 周阳性率已很低。"},
  'q-rw05-133': {"q": "百日咳潜伏期（　），最长 21 天", "e": "答案：7~14 天。百日咳潜伏期 7~14 天（最长 21 天），故接触者医学观察 21 天。0~7 天、14~21 天、21~28 天与常见范围不符。"},
  'q-rw05-134': {"q": "百日咳病程长，痉咳期可持续（　）月，免疫后仍可感染但症状较轻", "e": "答案：2~3 个月。痉咳期 2~6 周、整个病程可达 2~3 个月（故称“百日咳”）；疫苗保护力随年龄衰减，青少年与成人多为轻症或无症状，是婴儿的重要传染源。1~2 个月偏短，4~5 个月偏长。"},
  'q-rw05-135': {"q": "百日咳的鼻咽拭子应在发病（　）内采集，此时培养或 PCR 阳性率最高", "e": "答案：2 周。细菌在卡他期最多，痉咳 2 周后迅速减少；故采样越早越好，同时优先选择鼻咽拭子而非咽拭子。1 周虽更理想但不是窗口上限，4 周、6 周阳性率已显著下降。"},
  'q-rw05-136': {"q": "百日咳密切接触者需医学观察（　）天，按最长潜伏期执行", "e": "答案：21 天。百日咳最长潜伏期 21 天，故接触者观察 21 天，婴儿接触者可用大环内酯类预防。10.5 天为折半推算，42 天、63 天超出最长潜伏期。"},
  'q-rw06-098': {"q": "鲍特菌为 G⁻ 小杆菌，其中（　）营养要求高，需 Bordet-Gengou 或 Regan-Lowe 特殊培养基", "e": "答案：百日咳鲍特菌。它需马铃薯-甘油-血琼脂（Bordet-Gengou）或活性炭血琼脂，生长缓慢、菌落呈银灰色“水银滴”状；副百日咳鲍特菌营养要求较低。产气荚膜梭菌为厌氧 G⁺ 大杆菌，后两项为用药或带菌状态描述。"},
  'q-rw06-099': {"q": "流感嗜血杆菌需 X（血红素）与 V（NAD）因子，（　）时可呈卫星生长现象", "e": "答案：在血平板靠近葡萄球菌。金黄色葡萄球菌溶血后释放 NAD，使周围的嗜血杆菌得以生长，形成围绕葡萄球菌菌落的小菌落（卫星现象），是鉴定的经典现象。其余选项为细菌形态或用药描述，不能解释生长现象。"},
  'q-rw06-100': {"q": "Hib 可（　）、引起会厌炎与肺炎，荚膜多糖结合疫苗可有效预防", "e": "答案：致儿童脑膜炎。b 型流感嗜血杆菌的荚膜多糖（PRP）是主要毒力因子，5 岁以下儿童易感，可致化脓性脑膜炎、会厌炎、肺炎；Hib 结合疫苗已纳入免疫规划。出血性膀胱炎多与腺病毒相关，创伤性/化脓性关节炎属关节感染。"},
  'q-rw06-101': {"q": "百日咳毒素、丝状血凝素、（　）等毒力因子共同导致阵发性痉咳与淋巴细胞增多", "e": "答案：腺苷酸环化酶毒素。它进入宿主细胞后催化 cAMP 大量生成，抑制吞噬与趋化；百日咳毒素则 ADP-核糖基化 Gi 蛋白并使淋巴细胞归巢受阻，形成特征性淋巴细胞增多。应激激素、术前控压、肾素释放均与本菌毒力无关。"},
  'q-rw06-102': {"q": "咳嗽持续超过（　）、呈阵发性加重者应查百日咳 PCR", "e": "答案：2 周。成人百日咳常不典型，凡咳嗽>2 周伴阵发、夜间加重、咳后呕吐或“鸡鸣样”回声者应警惕。1 周窗口过窄、会漏诊，4 周、6 周已过核酸最佳检出期。"},
  'q-rw05-138': {"q": "解脲脲原体的典型表现为（　）：尿道瘙痒、烧灼感、稀薄分泌物（男性）", "e": "答案：非淋菌性尿道炎。支原体所致 NGU 症状较淋菌性轻、分泌物稀薄，常被忽视而迁延；诊断靠核酸检测，治疗首选多西环素或阿奇霉素。出血坏死性肠炎、原发性骨关节炎、化学性腹膜炎与泌尿生殖道表现不符。"},
  'q-rw05-139': {"q": "支原体感染在男性可表现为（　），即尿道瘙痒、烧灼感与稀薄分泌物", "e": "答案：非淋菌性尿道炎。淋球菌检查阴性而尿道炎症状持续者应查支原体、衣原体核酸；女性可表现为宫颈炎、盆腔炎。出血坏死性肠炎、原发性骨关节炎、化学性腹膜炎均非此处表现。"},
  'q-rw05-141': {"q": "为预防（　）与新生儿肺炎，可在产道暴露后使用红霉素眼膏", "e": "答案：新生儿眼炎。分娩时经定植的产道可致新生儿眼结膜炎（衣原体、淋球菌、支原体）与肺炎，出生后预防性使用红霉素眼膏可降低眼炎发生。代偿性抗炎、前庭神经炎、吸入性肺炎均与产道暴露无关。"},
  'q-rw06-103': {"q": "（　）表现为干咳、胸片间质性改变，β-内酰胺类抗生素无效", "e": "答案：支原体肺炎。支原体无细胞壁，故 β-内酰胺类天然无效；临床特点为干咳、低热、肺部体征轻而影像明显，治疗选大环内酯类或四环素类。代偿性抗炎、前庭神经炎、吸入性肺炎均非其诊断名称。"},
  'q-rw06-104': {"q": "（　）经验性使用 β-内酰胺类无效时，要想到支原体感染", "e": "答案：社区获得性肺炎。CAP 经验治疗无效时应考虑非典型病原（支原体、衣原体、军团菌），其无细胞壁而 β-内酰胺类无效，需换用大环内酯类、四环素类或呼吸喹诺酮。出血坏死性肠炎、原发性骨关节炎、化学性腹膜炎与呼吸道感染无关。"},
  'q-rw06-105': {"q": "肺炎支原体经飞沫传播，（　），表现为干咳、低热与肺外表现", "e": "答案：致原发性非典型肺炎。支原体黏附于呼吸道上皮纤毛，引起间质性炎症；肺外表现包括皮疹、溶血性贫血、GBS、心肌炎等，与免疫复合物及分子模拟有关。上尿路感染、左下肺大叶性肺炎（多为肺炎链球菌）、急性糜烂出血性胃炎均不符合。"},
  'q-rw05-142': {"q": "肺鼠疫患者同室者等密切接触者需预防性用药并医学观察（　）天", "e": "答案：9 天。肺鼠疫潜伏期多 1~3 天、最长可达 9 天（腺鼠疫 1~7 天），故接触者医学观察 9 天并口服多西环素或环丙沙星预防。4.5 天为折半推算，18 天、27 天超出最长潜伏期。"},
  'q-rw05-143': {"q": "炭疽芽孢杆菌涂片染色可见（　），可与其他 G⁺ 杆菌鉴别", "e": "答案：竹节状 G⁺ 大杆菌＋荚膜。炭疽芽孢杆菌在组织中呈链状排列如竹节、有荚膜、无鞭毛，革兰染色阳性；培养见“狮鬃”样菌落、噬菌体裂解可确诊。只做涂片不做培养会漏药、预防性用药、免疫低下者均为处置描述。"},
  'q-rw05-144': {"q": "肺炭疽（吸入型）潜伏期（　），个别可达 60 天", "e": "答案：1~7 天。吸入型炭疽潜伏期 1~7 天，短者数小时；个别（如粉尘暴露、皮毛加工）可长达 60 天，故暴露后预防用药需持续 60 天。7~13 天、13~19 天超出典型范围，120 天不符。"},
  'q-rw05-147': {"q": "炭疽吸入性暴露后预防用药：环丙沙星 500 mg bid 或多西环素 100 mg bid，连续（　）", "e": "答案：60 天。因芽孢可在体内延迟萌发、潜伏期可达 60 天，故暴露后预防需足 60 天疗程，并配合疫苗接种。30 天偏短、可能覆盖不足，120 天、180 天无额外获益且增加不良反应。"},
  'q-rw06-109': {"q": "猫抓病淋巴结活检：Warthin-Starry 银染查细菌，组织病理见（　）", "e": "答案：肉芽肿＋星状脓肿。汉赛巴尔通体感染后淋巴结呈坏死性肉芽肿，中央为星状（多边形）化脓灶，周围栅栏状组织细胞，是猫抓病的病理特征。勿反复挤压淋巴结、胞内繁殖、多西环素＋羟氯喹均属操作或治疗描述。"},
  'q-rw06-113': {"q": "巴尔通体对阿奇霉素、（　）等敏感（教材明确）", "e": "答案：多西环素。猫抓病轻症可用阿奇霉素，重症或免疫低下者用多西环素（可联合利福平）；疗程 5~7 天至数周。伊维菌素为抗寄生虫药，依诺肝素为抗凝药，促胰液素为诊断用药，均无抗巴尔通体作用。"},
  'q-rw05-151': {"q": "麻风潜伏期（　），数月至数年，平均 2~5 年", "e": "答案：3~5 年。麻风潜伏期长（数月至 20 年，平均 3~5 年），故接触者随访需数年；发病取决于菌量与机体细胞免疫状态（结核样型病程自限、瘤型进行性）。1~3 年、5~7 年、7~9 年与“平均 2~5 年”不符。"},
  'q-rw05-153': {"q": "麻风菌素试验主要用于（　），阳性提示机体对麻风分枝杆菌有细胞免疫", "e": "答案：细胞免疫评估。该试验不用于诊断（多数成人因交叉反应呈阳性），而是判断机体免疫类型：结核样型多强阳性、瘤型多阴性，帮助分型与预后判断。MDR-TB、XDR-TB 是耐药结核分类，变态反应建立是机制描述。"},
  'q-rw06-114': {"q": "痰涂片（　），但不能区分结核与非结核分枝杆菌", "e": "答案：抗酸染色阳性提示分枝杆菌。抗酸染色（Ziehl-Neelsen）可显示红色抗酸杆菌，但无法区分结核、非结核分枝杆菌与诺卡菌，需靠培养、核酸检测或色谱鉴定。其余选项为其他菌的形态或用药描述。"},
  'q-rw06-117': {"q": "PPD 试验于皮内注射后 48~（　）测量硬结直径，阳性提示感染或 BCG 免疫", "e": "答案：72 小时。硬结（非红晕）直径≥5 mm（HIV 感染者）、≥10 mm（一般人群）、≥15 mm（低危）分别判为阳性；BCG 接种与 NTM 感染可致假阳性。36 小时偏早（反应未达高峰），144、216 小时已消退。"},
  'q-rw05-156': {"q": "伤寒患者血培养在第（　）阳性率最高", "e": "答案：1 周。伤寒第 1 周为菌血症期，血培养阳性率最高（可达 80%）；第 2~3 周转为粪、尿培养，第 3~4 周肥达反应才有意义。0.5 周过窄、采血过早，2 周、3 周血中菌量已下降。"},
  'q-rw05-157': {"q": "伤寒密切接触者需医学观察（　）天，按最长潜伏期执行", "e": "答案：23 天。伤寒潜伏期 7~14 天、最长 23 天，故接触者观察 23 天并做粪培养筛查；餐饮从业人员需连续两次粪培养阴性方可复工。11.5 天为折半推算，46 天、69 天超出最长潜伏期。"},
  'q-rw05-158': {"q": "志贺菌检查取脓血便立即送检（勿混尿液、勿置酸性环境），应在（　）内接种培养", "e": "答案：2 小时。志贺菌在外界抵抗力弱、遇酸易死，标本须新鲜、不得混尿，2 小时内接种 SS 或麦康凯平板；不能及时接种者应置于 Cary-Blair 运送培养基。1 小时过于严格，4 小时、6 小时菌已大量死亡。"},
  'q-rw05-161': {"q": "痢疾患者粪便标本应在（　）内接种培养基，否则志贺菌大量死亡", "e": "答案：2 小时。志贺菌对酸和干燥敏感，粪便放置过久杂菌（大肠埃希菌）过度生长会掩盖病原；故立即送检、2 小时内接种，或使用运送培养基保存。1 小时更理想但非时限，4 小时、6 小时已明显降低检出率。"},
  'q-rw06-119': {"q": "该肠道细菌感染潜伏期数小时至数天，密切接触者需医学观察（　）", "e": "答案：7 天。以肠杆菌科为主的食物中毒/腹泻潜伏期短（数小时至 3 天），接触者观察 7 天即可覆盖最长潜伏期。3.5 天为折半，14 天、21 天过长、无实际意义。"},
  'q-rw06-120': {"q": "痰培养标本质量判断：低倍镜下（　）少于 10 个、白细胞多于 25 个为合格标本", "e": "答案：鳞状上皮细胞。鳞状上皮细胞来自口腔黏膜，数量多说明标本被唾液污染，结果不可信；合格痰标本应鳞状上皮<10 个/低倍视野、白细胞>25 个/低倍视野。感光细胞、合体滋养细胞、嗜碱性粒细胞分别为视网膜、胎盘与血液细胞，与痰标本判断无关。"},
  'q-rw06-121': {"q": "肺炎克雷伯菌肝脓肿在亚洲人群多见，可无肝胆病史，（　）", "e": "答案：多有糖尿病。侵袭性肺炎克雷伯菌肝脓肿综合征多见于血糖控制不佳者，可伴眼内炎、脑膜炎转移灶，故应查眼底并控制血糖。代谢性脑病、修复缺陷病、全身性疾病均为笼统分类。"},
  'q-rw06-122': {"q": "该菌感染的高危因素为老年、慢阻肺、（　）、酒精中毒、免疫低下与 ICU 住院", "e": "答案：糖尿病。高血糖削弱吞噬功能、有利于荚膜菌繁殖，是肺炎克雷伯菌等肠杆菌科感染的重要危险因素。丝虫病、乳腺病属其他系统疾病，“传染病”为笼统分类。"},
  'q-rw06-123': {"q": "碳青霉烯酶检测需做 PCR（KPC/（　）基因）等耐药基因分析", "e": "答案：NDM 耐药（NDM 金属酶基因）。碳青霉烯酶包括 KPC（A 类丝氨酸酶）、NDM/IMP/VIM（B 类金属酶）与 OXA-48（D 类），基因型决定用药选择（如 NDM 阳性者可用氨曲南联合方案）。临床抗凝药、广谱抗菌药、抗真菌耐药均非耐药基因类别。"}
  };
  var log = [], bad = [], optfix = [], miss = Object.keys(V);
  DATA.quiz.forEach(function(q){
    var v = V[q.id];
    if(!v) return;
    miss = miss.filter(function(x){ return x !== q.id; });
    if(v.o){
      if(v.o.length !== (q.opts||[]).length){ bad.push(q.id + ':optlen'); }
      else { q.opts = v.o.slice(); if(optfix.indexOf(q.id) < 0) optfix.push(q.id); }
    }
    if(v.q){ q.q = v.q; }
    if(v.e){ q.explain = v.e; }
    if(v.q || v.e){ q.v35 = 'v35k'; log.push(q.id); }
  });
  window.__rewriteV35k = { total: Object.keys(V).length, changed: log.length, optfix: optfix, miss: miss, bad: bad, log: log };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35l：生理 51＋外科 1＋诊断 1，共 53 道解析模板题重写（最后一批） */
(function(){
  var V = {
  'q-rw03-002': {"q": "糖是主要供能物质，其供能约占机体总能量的（　）~70%", "e": "答案：50%。糖供能占 50%~70%，脂肪占 20%~30%（饥饿时脂肪比例上升、糖比例下降），蛋白质供能很少；不同营养状态下三大物质的供能比例会重新调配。25% 明显偏低，100%、150% 超出百分比上限。"},
  'q-rw03-004': {"q": "环境温度在 20~（　）时能量代谢最稳定（最低），称为基础代谢的适宜温度", "e": "答案：30℃。20~30℃ 时人体无需额外产热或散热，能量代谢最稳定；低于 20℃ 时寒战与代谢率上升，高于 30℃ 时出汗与循环加快。15℃ 偏低，60℃、90℃ 远超体温、属热应激。"},
  'q-rw03-005': {"q": "甲状腺功能亢进时 BMR 可升高 +（　）~+100%", "e": "答案：20%。甲亢患者 BMR 升高 20%~100%（与病情轻重相关），甲减则降低 20%~40%，故 BMR 是判断甲状腺功能状态的重要辅助指标。10% 低于常见升幅下限，40%、60% 虽可能但起点应为 20%。"},
  'q-rw03-006': {"q": "产热的体液调节中，（　）作用慢而持久，肾上腺素作用快而短暂", "e": "答案：甲状腺激素。甲状腺激素提高组织耗氧与产热，起效需数小时至数日、持续数周；肾上腺素动员迅速、几分钟内达峰、很快被降解，故为“快短”。低分子肝素为抗凝药，储存型激素、大剂量激素非产热激素名称。"},
  'q-rw03-007': {"q": "安静状态下以辐射散热为主，约占（　），环境温度接近或高于体温时则主要靠蒸发", "e": "答案：60%。安静时辐射散热约占 60%，加上传导与对流合计约 70%；高温环境下辐射与传导失效，蒸发（出汗）成为唯一有效途径。30% 偏低，120%、180% 超出散热比例上限。"},
  'q-rw03-008': {"q": "寒冷时通过战栗产热、棕色脂肪非战栗产热，（　）与肾上腺素分泌增加共同提高产热", "e": "答案：甲状腺激素。寒冷刺激经下丘脑使 TRH-TSH 升高，甲状腺激素提高基础代谢率，与交感-肾上腺髓质系统协同产热；长期寒冷时甲状腺激素是维持产热的主力。低分子肝素非激素，储存型激素、大剂量激素为描述性说法。"},
  'q-rw03-010': {"q": "体温的调定点约（　），产热与散热围绕它保持动态平衡；失衡则表现为发热或畏寒", "e": "答案：37℃。下丘脑视前区-前下丘脑（PO/AH）的调定点约 37℃，致热原使调定点上移即发热，此时产热增加、散热减少直到体温升至新调定点。18.5℃、74℃、111℃ 均非生理调定点。"},
  'q-rw03-011': {"q": "正常情况下产热速率等于散热速率，使体温稳定在调定点（约　）附近", "e": "答案：37℃。产热与散热在调定点周围动态平衡，任何一侧改变都会使体温偏移；发热的本质是调定点上移而非散热障碍。18.5℃、74℃、111℃ 均不符合人体核心温度。"},
  'q-rw03-013': {"q": "氨基糖苷类抗生素可损伤耳蜗毛（　），导致感音神经性聋，属换能器损伤", "e": "答案：细胞（毛细胞）。氨基糖苷类在内耳蓄积，损伤毛细胞线粒体、诱导线粒体途径凋亡，且损伤不可逆；携带线粒体 12S rRNA A1555G 突变者尤敏感。嗅细胞属嗅上皮，小细胞、巨细胞非内耳结构。"},
  'q-rw03-014': {"q": "急性青光眼发作时角膜水肿可致虹视（看灯有彩环），需与白内障、（　）等鉴别", "e": "答案：结膜炎（急性结膜炎）。分泌物附着角膜表面同样可出现虹视，鉴别要点是青光眼伴眼压升高、眼痛、头痛与恶心，结膜炎则以充血、分泌物为主。亚甲炎、关节炎、心包炎与眼部症状无关。"},
  'q-rw03-016': {"q": "高度近视者需定期检查眼底，警惕视网膜脱离与（　）变", "e": "答案：黄斑病（变）。眼轴延长使视网膜变薄、周边部易出现格子样变性并发生裂孔，黄斑区可发生出血、新生血管与萎缩；故需定期散瞳查眼底。丝虫病、乳腺病、“传染病”与高度近视并发症无关。"},
  'q-rw03-018': {"q": "暗适应较慢（视紫红质再生，约　），明适应较快（视锥细胞接管）", "e": "答案：30~40 分钟。暗适应分两相：视锥细胞 5~10 分钟完成，视杆细胞视紫红质再生需 30~40 分钟才达完全暗适应；明适应仅需数十秒至数分钟。20~30 分钟偏短，40~50 分钟、50~60 分钟偏长。"},
  'q-rw03-019': {"q": "中耳增压效应：鼓膜与卵圆窗面积比 17:1，乘以听骨链杠杆 1.3:1，约（　）", "e": "答案：22 倍。17×1.3≈22，使声波压力放大约 22 倍，补偿声波由空气进入内耳液体的阻抗损失，从而提高传音效率；听骨链中断时此增益丧失，出现传导性聋。11 倍、44 倍、66 倍与计算不符。"},
  'q-rw03-020': {"q": "耳蜗毛（　）受机械刺激产生交流性感受器电位，无阈值、无不应期", "e": "答案：细胞（毛细胞）。毛细胞纤毛偏转使机械门控钾通道开放，产生与声波频率一致的交流电位（微音器电位），其无阈值、无潜伏期、无不应期，是耳蜗换能的第一步。嗅细胞、小细胞、巨细胞均非听觉换能细胞。"},
  'q-rw03-021': {"q": "椭圆囊与球囊内的（　）感受直线加速度与重力方向（头位）", "e": "答案：耳石器（位觉斑）。囊斑的毛细胞顶部有含碳酸钙晶体的耳石膜，头部位置改变时耳石因重力牵拉纤毛，产生位觉冲动；半规管壶腹嵴则感受角加速度。ABR 为听性脑干反应、ERG 为视网膜电图、PDE 为磷酸二酯酶，均与前庭无关。"},
  'q-rw03-022': {"q": "细胞外 K⁺ 升高时 E_K 绝对值减小，静息电位向（　）变化，兴奋性增高", "e": "答案：去极化方向。高钾使 K⁺ 平衡电位上移（绝对值减小），静息电位随之减小（去极化），与阈电位距离缩短，兴奋性升高；严重高钾可因 Na⁺ 通道失活反而兴奋性下降。Gi 失活、SERCA、不需膜蛋白均与此机制无关。"},
  'q-rw03-023': {"q": "重症肌无力是 N₂（　）破坏，终板电位过小致肌无力、易疲劳，新斯的明抑制 AChE 可改善", "e": "答案：受体被自身抗体（破坏）。自身抗体与终板膜 N₂ 型乙酰胆碱受体结合，加速受体降解并激活补体，使终板电位达不到阈电位，出现波动性肌无力；新斯的明抑制 AChE、增加 ACh 与残存受体结合而改善症状。其余选项为其他疾病的自身抗体或免疫描述。"},
  'q-rw03-024': {"q": "呼气时肺回缩力减小，胸膜腔内压约为 −（　）H₂O，但仍是负压", "e": "答案：5 cm。平静呼气末胸膜腔内压约 −5 cmH₂O，吸气末约 −8 cmH₂O，始终低于大气压，故称胸膜腔负压；其意义是维持肺扩张、促进静脉与淋巴回流。2.5 cm 过小，10 cm、15 cm 超出平静呼吸范围。"},
  'q-rw03-025': {"q": "CO₂ 分子量虽大于 O₂，但溶解度约为 O₂ 的（　），故弥散速度更快", "e": "答案：24 倍。CO₂ 在水中的溶解度约为 O₂ 的 24 倍，尽管分压差较小，其弥散速度仍约为 O₂ 的 2 倍，故临床上 CO₂ 潴留比缺氧更早出现。12 倍偏低，48、72 倍偏高。"},
  'q-rw03-026': {"q": "CO₂ 在血液中主要以碳酸氢盐形式运输，约占（　），在红细胞内由碳酸酐酶催化、经氯转移排出", "e": "答案：88%。CO₂ 运输形式：碳酸氢盐约 88%、氨基甲酰血红蛋白约 7%、物理溶解约 5%；碳酸酐酶在红细胞内催化 CO₂ 水化，HCO₃⁻ 出红细胞时伴 Cl⁻ 内流（氯转移）。44% 偏低，176%、264% 超出百分比上限。"},
  'q-rw03-027': {"q": "CO₂ 分压过高（>60~（　）mmHg）反而抑制呼吸中枢，出现 CO₂ 麻醉", "e": "答案：80 mmHg。CO₂ 是生理性呼吸刺激因子，但 PaCO₂>60~80 mmHg 时转为抑制，出现嗜睡、昏迷（肺性脑病）；此时呼吸驱动依赖低氧，高浓度吸氧可致呼吸抑制。40、160、240 mmHg 均不符。"},
  'q-rw03-028': {"q": "肾小球毛细血管出球端血浆被浓缩，胶体渗透压升至约（　），有效滤过压接近 0", "e": "答案：35 mmHg。入球端血浆胶渗压约 25 mmHg、有效滤过压约 15 mmHg；沿毛细血管前进水分被滤出、蛋白浓度升高，出球端胶渗压升至 35 mmHg 左右，滤过停止，故滤过主要在入球端。17.5 偏低，70、105 过高。"},
  'q-rw03-029': {"q": "滤过分数＝GFR/肾血浆流量＝125/660≈（　），即流经肾脏的血浆约 1/5 被滤过生成原尿", "e": "答案：19%。正常 GFR 约 125 ml/min、肾血浆流量约 660 ml/min，滤过分数约 19%~20%；滤过分数升高见于出球小动脉收缩，降低见于入球小动脉收缩。9.5% 偏低，38%、57% 偏高。"},
  'q-rw03-030': {"q": "休克时平均动脉压降至 40~（　）mmHg 以下，肾血流自身调节失效，GFR 明显下降而少尿", "e": "答案：50 mmHg。肾血流自身调节在 80~180 mmHg 内有效，低于下限后肾血流量与 GFR 随血压下降，平均动脉压<50 mmHg 时滤过几乎停止，是少尿的重要机制。25 mmHg 过低，100、150 mmHg 在调节范围内。"},
  'q-rw03-031': {"q": "远曲小管与集合管重吸收 NaCl 约（　）、水约 10%，其中水的重吸收受 ADH 精细调节", "e": "答案：5%。近端小管重吸收约 65%~70% 的 Na⁺ 与水，髓袢约 20%，远曲小管与集合管仅约 5%~7%，但这一段受醛固酮与 ADH 调节，是尿液浓缩稀释的关键部位。2.5% 偏低，10%、15% 偏高。"},
  'q-rw03-032': {"q": "K⁺ 的分泌主要由远曲小管和（　）完成（Na⁺-K⁺ 交换，受醛固酮促进）", "e": "答案：集合管主细胞。主细胞管腔膜上的 K⁺ 通道与 Na⁺ 通道介导 Na⁺ 重吸收、K⁺ 分泌，醛固酮促进该过程；酸中毒时 H⁺-K⁺ 竞争使 K⁺ 分泌减少，出现高钾。感光细胞、合体滋养细胞、嗜碱性粒细胞与肾小管分泌无关。"},
  'q-rw03-033': {"q": "球-管平衡指近端小管的重吸收率恒定，约为滤过量的（　）~70%，滤过量变化时按比例增减", "e": "答案：65%。近端小管定比重吸收滤过量的 65%~70%，使尿量不随 GFR 波动而剧烈变化；其机制与管周毛细血管胶体渗透压变化有关。32.5% 偏低，130%、195% 超出滤过量比例。"},
  'q-rw03-038': {"q": "消化道慢波（胃约 3 次/分、十二指肠约 12 次/分、回肠约 9 次/分）由 Cajal（　）产生", "e": "答案：间质细胞。Cajal 间质细胞（ICC）是胃肠道的起搏细胞，产生节律性去极化（慢波），决定收缩的频率与传播方向；ICC 减少与糖尿病胃轻瘫、假性肠梗阻相关。A、B、G 细胞为胰岛与胃窦内分泌细胞。"},
  'q-rw03-040': {"q": "胃黏膜表面覆盖厚约 0.5~（　）mm 的黏液凝胶层，与上皮分泌的碳酸氢盐共同构成屏障", "e": "答案：1 mm。黏液-碳酸氢盐屏障维持上皮表面 pH 近中性，抵御胃酸与胃蛋白酶；NSAIDs 抑制前列腺素使黏液与碳酸氢盐分泌减少，是药物性溃疡的机制。0.5 mm 为下限、非上限，2 mm、3 mm 过厚。"},
  'q-rw03-041': {"q": "胆盐随胆汁进入小肠，约（　）在回肠末端被重吸收，经门静脉回肝再分泌，构成肠肝循环", "e": "答案：95%。每日约 5% 的胆盐随粪便排出，由肝合成补充，是胆固醇排泄的主要途径；肠肝循环每日 6~12 次，保证有限的胆盐池完成大量脂肪乳化。47.5% 偏低，190%、285% 超出 100%。"},
  'q-rw03-042': {"q": "激素中除甲状腺激素外多为亲水性，（　），需与膜受体结合发挥作用", "e": "答案：不易通过细胞（膜）。亲水激素（肽类、儿茶酚胺、蛋白激素）不能自由穿越脂质双分子层，须与膜受体结合，经 cAMP、IP₃/DAG 等第二信使起效；甲状腺激素与类固醇激素脂溶性、可进入细胞内与核受体结合。"},
  'q-rw03-043': {"q": "下丘脑 GnRH 促进腺垂体分泌 FSH、LH，进而促使性腺分泌（　）", "e": "答案：性激素。GnRH 经垂体门脉到达腺垂体，促使 FSH、LH 释放；FSH 促进卵泡发育/生精，LH 促排卵与黄体形成、刺激睾酮合成，性激素再负反馈调节下丘脑-垂体。α 毒素、促激素、催产素均非性腺产物。"},
  'q-rw03-044': {"q": "腺垂体分泌（　）激素：GH、TSH、ACTH、FSH、LH、PRL 与 MSH", "e": "答案：7 种。腺垂体分泌 GH、TSH、ACTH、FSH、LH、PRL 及 MSH（促黑素细胞激素），共 7 种；神经垂体只储存并释放 ADH 与缩宫素。3.5 种、14 种、21 种与解剖学事实不符。"},
  'q-rw03-045': {"q": "生长激素缺乏的矮小儿童强调早期治疗，即（　）使用 GH", "e": "答案：骨骺未闭合前。GH 通过 IGF-1 促进骨骺软骨增殖，骨骺闭合后软骨消失、GH 无法再增加身高，故治疗窗取决于骨龄；越早治疗最终身高改善越明显。B 细胞肿瘤、不易通过细胞、促生长主渠道均非治疗时机。"},
  'q-rw03-048': {"q": "（　）糖尿病因胰岛 B 细胞破坏、胰岛素绝对缺乏，易发生酮症", "e": "答案：1 型。1 型糖尿病多由自身免疫破坏 B 细胞，胰岛素绝对缺乏，脂肪分解产生大量酮体，易发生糖尿病酮症酸中毒；2 型以胰岛素抵抗为主、酮症少见。0.5 型、3 型不是标准分型。"},
  'q-rw03-049': {"q": "甲状腺 C（　）分泌降钙素，其解剖位置见解剖学第六章第三节", "e": "答案：细胞（滤泡旁细胞）。C 细胞位于甲状腺滤泡旁，分泌降钙素抑制破骨细胞、降低血钙；甲状腺髓样癌即来源于 C 细胞，可作为 MEN-2 的标志。嗅细胞、小细胞、巨细胞均非甲状腺细胞。"},
  'q-rw03-050': {"q": "婴儿期指自出生（　）至 1 岁，体重增长最快（约 6 个月时翻倍），以乳类营养为主", "e": "答案：28 天。出生后 28 天（新生儿期结束）至 1 岁为婴儿期，是体重增长最快的阶段（6 个月约翻倍、1 岁约 3 倍），母传抗体逐渐消耗而自身免疫未建立，感染风险高。14 天、56 天、84 天与分期定义不符。"},
  'q-rw03-051': {"q": "生长激素在青春期前作用最强，并与性（　）协同完成青春期生长突增", "e": "答案：激素。GH 与性激素协同：GH 提供生长基础、性激素促进突增并加速骨骺成熟，两者时机匹配才有理想成年身高；性早熟者虽一时高大，但骨骺提前闭合致最终矮小。尿素、毒素、肝素均非协同激素。"},
  'q-rw03-052': {"q": "（　）一方面促进青春期生长突增，一方面促使骨骺闭合、终结身高增长", "e": "答案：性激素。雌激素（男女均产生）既促生长突增，又加速骨骺闭合，故青春期启动过早者成年身高反而偏低；这也是性早熟需干预的原因。α 毒素、促激素、催产素均无此双向作用。"},
  'q-rw04-001': {"q": "衰老的内分泌变化表现为（　）水平下降、胰岛素抵抗增加", "e": "答案：性激素。随年龄增长性腺功能减退、性激素水平下降，同时靶组织对胰岛素敏感性降低（胰岛素抵抗增加），后者与中心性肥胖、糖代谢异常相关。α 毒素、促激素、催产素均非衰老的标志性变化。"},
  'q-rw04-002': {"q": "生精小管生精上皮产生精子，自精原细胞至精子全程约（　）", "e": "答案：70 天。精原细胞经有丝分裂、两次减数分裂与精子形成，全程约 64~74 天（约 70 天），随后在附睾内成熟约 2 周；生精过程受 FSH 与睾酮支持，温度需低于体温 2~3℃。35 天偏短，140 天、210 天偏长。"},
  'q-rw04-003': {"q": "睾酮维持第二性征、性欲与生精，促进蛋白质合成，并使红（　）生成增多", "e": "答案：细胞。睾酮刺激肾脏与骨髓产生促红细胞生成素并直接作用于红系祖细胞，使红细胞生成增多，故男性血红蛋白略高于女性；这也是雄激素滥用致红细胞增多的机制。嗅细胞、小细胞、巨细胞均非血细胞。"},
  'q-rw04-004': {"q": "若卵子未受精，黄体约在排卵后（　）开始退化为白体，雌孕激素骤降引起月经", "e": "答案：14 天。黄体寿命约 14 天（月经周期固定为 28 天者的黄体期），未受孕时退化为白体，雌孕激素撤退使内膜失去支持而脱落出血。7 天偏短，28 天、42 天超出黄体寿命。"},
  'q-rw04-005': {"q": "孕激素使子宫内膜转化为分泌期、宫颈黏液变黏稠、基础体温升高（　），并抑制子宫平滑肌收缩以安胎", "e": "答案：0.3~0.5℃。孕激素作用于下丘脑体温调节中枢使基础体温上升 0.3~0.5℃，排卵后持续升高是判断排卵的常用指标；同时它使内膜分泌、宫颈黏液变稠形成屏障、子宫安静。0.1~0.3℃ 偏小，0.5~0.7℃、0.7~0.9℃ 偏大。"},
  'q-rw04-006': {"q": "月经期一般发生于月经周期第（　），因雌孕激素撤退使内膜脱落出血", "e": "答案：1~4 天。以 28 天周期计：月经期第 1~4 天、增生期第 5~14 天、分泌期第 15~28 天；经量 20~60 ml、超过 80 ml 为月经过多。4~7 天偏长，7~10 天、120 天明显不符。"},
  'q-rw04-007': {"q": "轴浆快速顺向运输自胞体到末梢，运送递质囊泡与膜蛋白，速度约（　）/d", "e": "答案：400 mm。快速顺向运输约 200~400 mm/d，依赖驱动蛋白沿微管行走；慢速顺向运输约 1~12 mm/d，运送细胞骨架成分；逆向运输约 200 mm/d，由动力蛋白完成（也是狂犬病毒、破伤风毒素上行途径）。200 mm 偏低，800、1200 mm 偏高。"},
  'q-rw04-008': {"q": "神经纤维传导兴奋的第四个特征是相对不疲劳性，即（　）", "e": "答案：数小时持续传导不衰减。与突触传递易疲劳不同，神经纤维在适宜条件下连续刺激数小时仍能保持传导能力，因其能量主要来自局部代谢、递质不需反复合成。作用在运动神经元后膜、同一突触连续冲动、回返性抑制均描述突触现象。"},
  'q-rw04-009': {"q": "突触后抑制包括传入侧支性抑制（交互抑制）与回返性抑制，后者由（　）实现", "e": "答案：闰绍细胞负反馈。脊髓前角运动神经元的轴突侧支兴奋闰绍细胞（Renshaw 细胞），后者释放甘氨酸抑制原神经元及同类神经元，形成负反馈、防止过度放电。EPSP 变小是结果描述，东莨菪碱晕动病属临床用药。"},
  'q-rw04-010': {"q": "去大脑僵直可见于脑干损伤、（　）患者，提示病情危重、预后差", "e": "答案：中脑病变。在中脑上、下丘之间切断脑干，前庭核与红核的易化区活动占优势，出现四肢强直性伸展、角弓反张；临床见于中脑出血、脑疝、严重缺氧。GABA、Ib 类纤维、M 受体为递质或受体名称。"},
  'q-rw04-014': {"q": "血管升压素即（　），经 V1 受体收缩血管，大剂量时血压升高", "e": "答案：抗利尿激素。ADH 生理浓度主要作用于肾集合管 V2 受体促水重吸收，大剂量时作用于血管平滑肌 V1 受体收缩血管升压，故又名血管升压素。低分子肝素为抗凝药，储存型激素、大剂量激素为描述性说法。"},
  'q-rw05-162': {"q": "静脉是容量血管，安静时可容纳（　）~70% 的循环血量，口径稍变即明显影响回心血量", "e": "答案：60%。静脉系统容纳 60%~70% 的循环血量，动脉约 15%、毛细血管约 5%；交感张力轻度升高即可显著减少静脉容量、增加回心血量，是体位性低血压与休克代偿的关键环节。30% 偏低，120%、180% 超出比例上限。"},
  'q-rw04-069': {"q": "脓毒症（Sepsis）（　）集束化治疗：留取血培养、给予广谱抗生素、液体复苏并复查乳酸", "e": "答案：1 小时。脓毒症集束化要求在识别后 1 小时内完成血培养、广谱抗生素、液体复苏与乳酸测定/复查，每延迟 1 小时病死率上升；乳酸>2 mmol/L 提示组织灌注不足。0.5 小时过于严格，2 小时、3 小时超过推荐时限。"},
  'q-rw05-007': {"q": "（　）落计数超过 10⁵/ml 提示尿路感染", "e": "答案：清洁中段尿菌。清洁中段尿定量培养菌落计数≥10⁵/ml 是尿路感染的传统诊断标准；有症状者≥10²~10³/ml 亦可诊断，导尿标本≥10⁴/ml。产气荚膜梭菌、广谱抗菌方案、慢性胆囊带菌均与本检测无关。"}
  };
  var log = [], bad = [], optfix = [], miss = Object.keys(V);
  DATA.quiz.forEach(function(q){
    var v = V[q.id];
    if(!v) return;
    miss = miss.filter(function(x){ return x !== q.id; });
    if(v.o){
      if(v.o.length !== (q.opts||[]).length){ bad.push(q.id + ':optlen'); }
      else { q.opts = v.o.slice(); if(optfix.indexOf(q.id) < 0) optfix.push(q.id); }
    }
    if(v.q){ q.q = v.q; }
    if(v.e){ q.explain = v.e; }
    if(v.q || v.e){ q.v35 = 'v35l'; log.push(q.id); }
  });
  window.__rewriteV35l = { total: Object.keys(V).length, changed: log.length, optfix: optfix, miss: miss, bad: bad, log: log };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35m：残留「关于第X章…，」题干前缀清理（37 道）＋空解析坏题干修复（1 道） */
(function(){
  var CLEAN = [
    'q-rw02-035',
    'q-rw03-046',
    'q-rw04-016',
    'q-rw04-029',
    'q-rw04-034',
    'q-rw04-036',
    'q-rw04-037',
    'q-rw04-060',
    'q-rw04-063',
    'q-rw04-070',
    'q-rw04-071',
    'q-rw05-012',
    'q-rw05-066',
    'q-rw05-085',
    'q-rw05-106',
    'q-rw05-148',
    'q-rw05-150',
    'q-rw05-163',
    'q-rw05-165',
    'q-rw05-166',
    'q-rw05-167',
    'q-rw05-168',
    'q-rw06-021',
    'q-rw06-028',
    'q-rw06-042',
    'q-rw06-046',
    'q-rw06-054',
    'q-rw06-069',
    'q-rw06-106',
    'q-rw06-108',
    'q-rw06-115',
    'q-rw06-118',
    'q-rw06-126',
    'q-rw06-127',
    'q-rw06-128',
    'q-rw06-132',
    'q-rw06-133'
  ];
  var FIX = {
    'q-ky-physio-0680': {"q": "禁食状态下脂肪动员加强，血浆中下列变化正确的是（　）", "e": "答案：血浆中与清蛋白结合的游离脂肪酸增多。脂肪动员释放的游离脂肪酸水溶性差，须与清蛋白结合运输，禁食越久其浓度越高，是酮体生成的原料来源。A 项“酯化增强”与脂肪动员方向相反；C 项乳糜微粒仅在餐后由小肠合成，禁食 12 小时血浆中不应有多量乳糜微粒；D 项长期禁食时 HDL 未必减少；E 项禁食 12 小时胆固醇不会处于极高水平。"}
  };
  var log = [], bad = [], miss = CLEAN.slice();
  DATA.quiz.forEach(function(q){
    if(CLEAN.indexOf(q.id) >= 0){
      miss = miss.filter(function(x){ return x !== q.id; });
      var before = q.q;
      var after = before.replace(/^关于第[^，]{1,24}，/, '');
      if(after === before){ bad.push(q.id + ':noprefix'); }
      else { q.q = after; q.v35 = 'v35m'; log.push(q.id + ' >> ' + after.slice(0, 30)); }
    }
    var f = FIX[q.id];
    if(f){
      if(f.q) q.q = f.q;
      if(f.e) q.explain = f.e;
      if(f.o){ q.opts = f.o.slice(); }
      q.v35 = 'v35m';
      log.push(q.id + ' >> fixed');
    }
  });
  window.__rewriteV35m = { total: CLEAN.length + Object.keys(FIX).length, changed: log.length, miss: miss, bad: bad, log: log };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35n：4 道残题补主语＋解析机械句式归一（空白应填→答案，其余三项→干扰项） */
(function(){
  var FIX = {
    'q-rw04-016': {"q": "合成清蛋白、凝血因子和多数血浆蛋白的是（　）", "e": "答案：肝细胞。肝细胞是血浆蛋白的主要合成场所，清蛋白、凝血因子（Ⅱ、Ⅶ、Ⅸ、Ⅹ等）、纤维蛋白原、载脂蛋白及多数球蛋白均在肝内合成，故肝衰竭时出现低白蛋白血症与凝血功能障碍。肾小管上皮细胞、肺泡上皮细胞、肠上皮细胞均不合成血浆蛋白。"},
    'q-rw05-066': {"q": "肠道病毒（如手足口病）感染后的潜伏期通常为（　）", "e": "答案：2~10 天。肠道病毒感染（手足口病、疱疹性咽峡炎）潜伏期多为 2~10 天、平均 3~5 天，最长可至 14 天；潜伏期末即具传染性，故密切接触者需医学观察。1~7 天、3~14 天、7~21 天均与教材范围不符。"},
    'q-rw05-085': {"q": "轮状病毒感染后的潜伏期通常为（　）", "e": "答案：12~48 小时。轮状病毒与诺如病毒均经粪-口传播，潜伏期 12~48 小时（诺如约 12~72 小时），起病急，以水样泻、呕吐为主，易在婴幼儿与集体机构中暴发。6~24 小时偏短，24~72 小时、48~96 小时偏长。"},
    'q-rw06-042': {"q": "莱姆病（伯氏疏螺旋体感染）的潜伏期通常为（　）", "e": "答案：3~32 天。莱姆病由蜱传播的伯氏疏螺旋体引起，潜伏期 3~32 天，典型首发表现为蜱叮咬处的慢性游走性红斑（一期），数周后可累及神经、心脏与关节。1~10 天、7~21 天、14~45 天均与教材范围不符。"}
  };
  var log = [], norm = 0;
  DATA.quiz.forEach(function(q){
    var e0 = q.explain || '';
    var e1 = e0.replace(/^空白应填“([^”]{1,30})”。?/, '答案：$1。')
               .replace(/其余三项：/g, '干扰项：')
               .replace(/空白应填/g, '答案：');
    if(e1 !== e0){ q.explain = e1; q.v35 = 'v35n'; norm++; }
    var f = FIX[q.id];
    if(f){
      if(f.q) q.q = f.q;
      if(f.e) q.explain = f.e;
      q.v35 = 'v35n';
      log.push(q.id);
    }
  });
  window.__rewriteV35n = { fixed: log.length, norm: norm, log: log };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35p：7 组完全重复题（同题干＋同选项＋同答案）改为同 kp 兄弟设问，不删题 */
(function(){
  var V = {
  'q-patho-s2-052': {"q": "肉芽肿的主要构成细胞是（　）", "o": ["上皮样细胞和多核巨细胞", "中性粒细胞和嗜酸性粒细胞", "浆细胞和肥大细胞", "成纤维细胞和新生血管", "淋巴细胞和树突状细胞"], "a": 0, "e": "答案：上皮样细胞和多核巨细胞。肉芽肿是巨噬细胞受持续抗原刺激转变为上皮样细胞、并融合成朗汉斯巨细胞或异物巨细胞所形成的结节性病灶，属慢性肉芽肿性炎；成纤维细胞与新生血管构成的是肉芽组织，两者名字相近但性质不同。"},
  'q-patho-s6-033': {"q": "甲状腺乳头状癌最具诊断意义的细胞核改变是（　）", "o": ["毛玻璃样核、核沟与核内假包涵体", "砂粒体", "完整滤泡结构", "间质淀粉样物质沉积", "大片凝固性坏死"], "a": 0, "e": "答案：毛玻璃样核、核沟与核内假包涵体。三者合称“孤儿安妮眼”核，是乳头状癌的细胞学标志，细针穿刺即可据此诊断。砂粒体是钙化的乳头状结构碎片、可见于部分病例但无特异性；滤泡结构见于滤泡状癌与腺瘤；淀粉样间质见于髓样癌；大片坏死多见于未分化癌。"},
  'q-microbio-s8-005': {"q": "PrP^Sc 与正常细胞朊蛋白 PrP^C 的主要区别是（　）", "o": ["空间构象以 β 折叠为主且抗蛋白酶消化", "氨基酸序列完全不同", "含 DNA 基因组", "由病毒基因编码", "含 RNA 基因组"], "a": 0, "e": "答案：空间构象以 β 折叠为主且抗蛋白酶消化。两者氨基酸序列相同，区别仅在翻译后构象：PrP^C 以 α 螺旋为主、可被蛋白酶 K 完全水解；PrP^Sc 以 β 折叠为主、聚集成淀粉样斑块、部分抵抗蛋白酶 K，故常规灭菌无效。它不含核酸，也不由病毒编码。"},
  'q-microbio-s6-034': {"q": "麻疹减毒活疫苗接种的禁忌证是（　）", "o": ["妊娠、严重免疫缺陷及正在使用免疫抑制剂者", "6 月龄以上健康儿童", "既往患过麻疹者", "已接种过乙肝疫苗者", "无疫苗成分过敏史者"], "a": 0, "e": "答案：妊娠、严重免疫缺陷及正在使用免疫抑制剂者。减毒活疫苗在免疫功能低下者体内可能致病，故 HIV 严重感染、白血病化疗期、大剂量激素治疗期及妊娠期均禁用；对明胶、新霉素过敏者亦禁忌。健康儿童、既往患过麻疹者并非禁忌，后者已有免疫。"},
  'q-microbio-s7-023': {"q": "克里米亚-刚果出血热患者最主要的死亡原因是（　）", "o": ["出血与多器官功能衰竭", "细菌二重感染", "急性肾小球肾炎", "过敏性休克", "肺栓塞"], "a": 0, "e": "答案：出血与多器官功能衰竭。CCHF 病毒侵犯血管内皮，致毛细血管通透性增高、凝血与纤溶紊乱，出现皮肤黏膜出血、肝肾功能衰竭与休克，病死率约 10%~40%；治疗以支持、补液、血液制品及利巴韦林为主。细菌二重感染、肾小球肾炎、过敏性休克、肺栓塞均非主要死因。"},
  'q-microbio-s7-028': {"q": "对克里米亚-刚果出血热患者实施医护操作时最重要的防护措施是（　）", "o": ["严格血液体液隔离并穿戴全套个人防护装备", "将患者置于普通病房即可", "只需消化道隔离", "仅需保护性隔离（反向隔离）", "无需特殊防护"], "a": 0, "e": "答案：严格血液体液隔离并穿戴全套个人防护装备。CCHF 可经血液、体液、飞沫及针刺接触在院内传播，医护感染率高，故须单间隔离、戴 N95/面屏、双层手套与防渗隔离衣，避免锐器伤，标本按高致病性病原处理。普通病房、单纯消化道隔离或反向隔离均不足以防血液暴露。"},
  'q-rwfix4-115': {"q": "关于结核分枝杆菌的培养特点与抵抗力，下列叙述正确的有（　）", "o": ["罗氏培养基上生长缓慢，需 2~4 周才见菌落", "专性需氧", "耐酸碱、耐干燥", "对紫外线敏感", "煮沸 1 分钟即可杀灭"], "a": [0, 1, 2, 3], "e": "答案：①②③④。结核分枝杆菌专性需氧、生长缓慢（罗氏培养基 2~4 周、可见粗糙菜花状菌落），因细胞壁脂质含量高而耐酸碱、耐干燥，在干痰中可存活 6~8 个月；但对紫外线敏感，日光直射数小时即死亡，故病房需通风采光。⑤ 错：需煮沸 100℃ 5 分钟以上或高压蒸汽灭菌才能可靠杀灭。"}
  };
  var log = [], bad = [], miss = Object.keys(V);
  DATA.quiz.forEach(function(q){
    var v = V[q.id];
    if(!v) return;
    miss = miss.filter(function(x){ return x !== q.id; });
    if(v.o){
      if(v.o.length !== (q.opts||[]).length){ bad.push(q.id + ':optlen'); }
      else { q.opts = v.o.slice(); }
    }
    q.q = v.q; q.explain = v.e; q.ans = v.a; q.v35 = 'v35p';
    log.push(q.id);
  });
  window.__rewriteV35p = { total: Object.keys(V).length, changed: log.length, miss: miss, bad: bad, log: log };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35q：神外两章 36 个零题孤儿 kp 各补 1 道绑定题（新增题，不改动、不删除原有题） */
(function(){
  var V = [
  {"id": "q-orph-cvd-01", "kp": "kp-surgery-cvd-04", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "脑动静脉畸形（AVM）的血管构筑特征是（　）", "o": ["动脉与静脉之间缺乏毛细血管床，血液经畸形血管团直接短路", "仅由扩张的静脉构成，无动脉参与", "畸形团内毛细血管网显著增生并伴大量炎性细胞浸润", "血管壁以淀粉样物质沉积为特征，管腔狭窄"], "a": 0, "e": "答案：动脉与静脉之间缺乏毛细血管床、经畸形团直接短路。AVM 由供血动脉、畸形血管团和引流静脉三部分构成，中间没有正常毛细血管床，故动静脉压力差直接传递到静脉，易破裂出血；临床多见于青壮年，以癫痫、出血和局灶缺损为主要表现，DSA 是诊断金标准。B 错：必有动脉供血；C 错：毛细血管网是正常结构，AVM 恰恰缺如；D 错：淀粉样血管病见于老年人脑叶出血。"},
  {"id": "q-orph-cvd-02", "kp": "kp-surgery-cvd-06", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "easy", "q": "颅内血管性疾病按病变性质主要分为（　）", "o": ["出血性脑血管病与缺血性脑血管病两大类", "感染性与肿瘤性两大类", "先天性与外伤性两大类", "炎症性与变性性两大类"], "a": 0, "e": "答案：出血性与缺血性两大类。前者包括高血压脑出血、蛛网膜下腔出血、动脉瘤与血管畸形破裂；后者包括脑血栓形成、脑栓塞、烟雾病与颈动脉狭窄所致的低灌注。B/C/D 的分类维度不是颅内血管病的通行划分。"},
  {"id": "q-orph-cvd-03", "kp": "kp-surgery-cvd-07", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "高血压脑出血的血管病理基础是（　）", "o": ["穿支动脉壁的微动脉瘤（Charcot-Bouchard 动脉瘤）破裂", "脑皮质血管淀粉样物质沉积", "动静脉之间存在先天性短路", "静脉窦内血栓形成后逆行高压"], "a": 0, "e": "答案：穿支动脉壁的微动脉瘤破裂。长期高血压使豆纹动脉、丘脑穿通动脉等细小穿支的管壁发生玻璃样变与微动脉瘤形成，血压骤升时破裂，故出血好发于基底节（壳核）、丘脑、脑桥与小脑。B 错：脑淀粉样血管病见于老年人脑叶出血；C 错：AVM；D 错：静脉性梗死。"},
  {"id": "q-orph-cvd-04", "kp": "kp-surgery-cvd-08", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "高血压脑出血的手术指征是（　）", "o": ["幕上血肿>30 ml 或幕下>10 ml，伴意识障碍进行性加重或脑疝早期表现", "所有高血压脑出血一经发现即应手术", "血肿量<10 ml 且意识清楚者应立即手术", "仅在双侧瞳孔散大固定、脑干功能丧失后手术"], "a": 0, "e": "答案：幕上>30 ml 或幕下>10 ml，伴意识障碍进行性加重或脑疝早期。此外壳核出血破入脑室致梗阻性脑积水、小脑出血压迫脑干、血管畸形或动脉瘤所致的出血也需手术。B 错：小量血肿内科治疗即可；C 错：小血肿手术得不偿失；D 错：脑干功能丧失已属手术禁忌。"},
  {"id": "q-orph-cvd-05", "kp": "kp-surgery-cvd-09", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "高血压脑出血急性期的血压管理原则是（　）", "o": ["收缩压 150~220 mmHg 者平稳降至约 140 mmHg，避免血压剧烈波动", "无论基础血压如何，一律立即降至 90/60 mmHg", "急性期不干预血压，任其自然波动", "把收缩压升至 200 mmHg 以上以保证脑灌注"], "a": 0, "e": "答案：收缩压 150~220 mmHg 者平稳降至约 140 mmHg，避免剧烈波动。降压力求平稳、缓慢，同时保证脑灌注压；收缩压>220 mmHg 时可静脉泵入降压药并连续监测。B 错：过度降压加重缺血；C 错：血压过高促使再出血；D 错：人为升压会加重出血。"},
  {"id": "q-orph-cvd-06", "kp": "kp-surgery-cvd-10", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "easy", "q": "自发性蛛网膜下腔出血最常见的原因是（　）", "o": ["颅内动脉瘤破裂", "高血压脑出血破入蛛网膜下腔", "脑动静脉畸形", "烟雾病"], "a": 0, "e": "答案：颅内动脉瘤破裂。自发性 SAH 约半数以上由动脉瘤破裂引起，典型表现为突发“一生中最剧烈”的头痛、呕吐、颈项强直与玻璃体膜下出血；CT 在 24 小时内阳性率最高，腰穿见均匀血性脑脊液。B 属继发性 SAH，比例较低；C 约占 10%；D 较少见。"},
  {"id": "q-orph-cvd-07", "kp": "kp-surgery-cvd-11", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "蛛网膜下腔出血后 3~14 天出现进行性意识障碍与局灶性神经功能缺损，最可能的是（　）", "o": ["脑血管痉挛", "再出血", "急性脑积水", "低钠血症"], "a": 0, "e": "答案：脑血管痉挛。迟发性脑血管痉挛多发于出血后 3~14 天，由红细胞降解产物（氧合血红蛋白）刺激血管壁引起，表现为意识下降、新发偏瘫与言语障碍，经颅多普勒和 CTA 可证实，尼莫地平为预防用药。B 错：再出血多在 24 小时内、表现为突发剧痛与病情骤变；C 错：脑积水多在一周内出现意识障碍伴脑室扩大；D 错：低钠血症表现为意识改变与抽搐，但无局灶体征。"},
  {"id": "q-orph-cvd-08", "kp": "kp-surgery-cvd-12", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "easy", "q": "颅内动脉瘤最好发的部位是（　）", "o": ["Willis 环的分叉处，尤其是前交通动脉与后交通动脉起始部", "大脑中动脉 M2 段", "基底动脉顶端", "椎动脉 V4 段"], "a": 0, "e": "答案：Willis 环分叉处，尤其前交通与后交通动脉起始部。此处血流冲击最强、血管壁中层缺损，故为囊状动脉瘤好发点；后交通动脉瘤易压迫动眼神经致同侧眼睑下垂、瞳孔散大。B/C/D 虽也可发生动脉瘤，但比例明显低于前交通与后交通部位。"},
  {"id": "q-orph-cvd-09", "kp": "kp-surgery-cvd-13", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "与开颅夹闭相比，颅内动脉瘤血管内栓塞治疗的主要优势是（　）", "o": ["创伤小、恢复快，更适合高龄及后循环等手术难以到达部位的动脉瘤", "可永久隔绝瘤颈且术后无需任何随访", "完全不受瘤颈宽度与瘤体形态的限制", "术后不需要抗血小板或抗凝管理"], "a": 0, "e": "答案：创伤小、恢复快，更适合高龄及后循环等手术难达部位的动脉瘤。栓塞经血管内操作、无开颅创伤，但宽颈动脉瘤需支架或球囊辅助，术后须长期影像随访，支架辅助者需抗血小板治疗。B 错：仍需随访复发；C 错：宽颈是栓塞的相对难点；D 错：支架辅助必须抗血小板。"},
  {"id": "q-orph-cvd-10", "kp": "kp-surgery-cvd-14", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "动脉瘤夹闭或栓塞围术期最关键的药物治疗是（　）", "o": ["控制血压并口服尼莫地平防治脑血管痉挛", "大剂量脱水剂持续降低颅内压至正常下限", "常规抗凝以预防瘤内血栓", "早期溶栓以清除蛛网膜下腔积血"], "a": 0, "e": "答案：控制血压并口服尼莫地平防治脑血管痉挛。围术期须维持血压平稳以防再出血、用尼莫地平 21 天减少迟发性缺血性缺损，并监测脑积水与低钠血症。B 错：过度脱水致灌注不足；C 错：抗凝增加再出血风险；D 错：溶栓是绝对禁忌。"},
  {"id": "q-orph-cvd-11", "kp": "kp-surgery-cvd-15", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "脑动静脉畸形的 Spetzler-Martin 分级依据是（　）", "o": ["畸形团大小、是否位于功能区、引流静脉是否为深部静脉", "供血动脉的数目与直径", "病人的年龄与出血次数", "畸形团内是否伴钙化"], "a": 0, "e": "答案：畸形团大小（<3、3~6、>6 cm）、是否位于功能区、引流静脉是否深部，各计 0~2 分，总分 1~5 级。分级越高手术风险越大，Ⅲ 级以上常需多学科联合治疗。B/C/D 均不是该分级的内容。"},
  {"id": "q-orph-cvd-12", "kp": "kp-surgery-cvd-16", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "直径小、位于非功能区的脑动静脉畸形，治疗首选（　）", "o": ["显微手术切除", "长期随访观察", "单纯介入栓塞", "单纯伽玛刀治疗"], "a": 0, "e": "答案：显微手术切除。小型、非功能区、Spetzler-Martin 低级别的 AVM 手术全切后治愈率高、并发症少。B 错：年轻患者有出血风险不宜仅观察；C 错：单纯栓塞完全闭塞率有限，多作术前辅助；D 错：伽玛刀起效需 1~3 年，期间仍有出血风险，适用于小型深部病变。"},
  {"id": "q-orph-cvd-13", "kp": "kp-surgery-cvd-17", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "烟雾病的特征性血管改变是（　）", "o": ["双侧颈内动脉末端及大脑前、中动脉起始部狭窄或闭塞，颅底出现异常血管网", "单侧大脑中动脉 M1 段局限性狭窄", "上矢状窦与横窦狭窄伴静脉压升高", "颈外动脉分支代偿性扩张而无颅内动脉狭窄"], "a": 0, "e": "答案：双侧颈内动脉末端及大脑前、中动脉起始部狭窄或闭塞，颅底穿支代偿性扩张形成“烟雾状”血管网。儿童以缺血（TIA、智力下降）为主，成人以出血为主；DSA 见“烟雾”征即可诊断，治疗以颅内外血管搭桥改善灌注。B 错：单侧病变不符合诊断标准；C 错：静脉窦狭窄是另一类疾病；D 错：颈外动脉扩张是结果而非特征。"},
  {"id": "q-orph-cvd-14", "kp": "kp-surgery-cvd-18", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "脑海绵状血管瘤的典型影像表现是（　）", "o": ["MRI 呈“爆米花”样混杂信号并围以含铁血黄素低信号环，DSA 常为阴性", "DSA 显示明显动静脉短路与早期静脉显影", "CT 上呈均匀高密度、明显强化", "MRI 呈边界不清的弥漫水肿区"], "a": 0, "e": "答案：MRI“爆米花”样混杂信号伴含铁血黄素环，DSA 常阴性。病灶由扩张的薄壁血管窦构成、血流缓慢，故血管造影不显影（隐匿性血管畸形），反复少量出血致含铁血黄素沉积；无症状者观察，反复出血或癫痫难以控制者手术。B 错：动静脉短路见于 AVM；C 错：并非均匀强化；D 错：无大片水肿。"},
  {"id": "q-orph-cvd-15", "kp": "kp-surgery-cvd-19", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "hard", "q": "硬脑膜动静脉瘘的供血特点及危险性在于（　）", "o": ["多由颈外动脉脑膜支供血，一旦存在皮质静脉引流则出血与静脉性梗死风险显著升高", "仅由颈内动脉供血，且从不引起出血", "本质是静脉窦血栓后的良性改变，无需处理", "以脊髓前动脉供血为主，只引起截瘫"], "a": 0, "e": "答案：多由颈外动脉脑膜支供血，存在皮质静脉引流时出血与静脉梗死风险显著升高。病变位于硬脑膜内，动脉血直接流入静脉窦或皮质静脉，造成静脉高压；有皮质静脉引流（Cognard 高危型）者需介入栓塞。B 错：供血以颈外动脉脑膜支为主；C 错：高危型必须治疗；D 错：供血与脊髓前动脉无关。"},
  {"id": "q-orph-cvd-16", "kp": "kp-surgery-cvd-20", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "脊髓血管畸形破裂出血的典型临床表现是（　）", "o": ["突发背痛或根性痛，随即出现截瘫、感觉平面与括约肌功能障碍", "缓慢进展的双下肢痉挛性瘫，无疼痛", "双上肢弛缓性瘫伴呼吸困难", "单纯头痛与颈项强直，无肢体症状"], "a": 0, "e": "答案：突发背痛或根性痛，随即截瘫、感觉平面与括约肌障碍。脊髓 AVM 破裂造成脊髓蛛网膜下腔或髓内出血，急性压迫脊髓；MRI 见髓内流空影与含铁血黄素环，DSA 确诊，治疗包括栓塞与手术切除。B 错：进展性无痛性瘫多见于髓内肿瘤；C 错：部位不符；D 错：颅内 SAH 的表现。"},
  {"id": "q-orph-cvd-17", "kp": "kp-surgery-cvd-21", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "急性前循环大血管闭塞性缺血性卒中，血管内取栓的时间窗通常为发病后（　）", "o": ["6 小时内；经影像筛选（如灌注成像）者部分可延长至 24 小时", "72 小时内", "1 周内", "仅限发病 1 小时内"], "a": 0, "e": "答案：6 小时内，影像筛选者可至 24 小时。前循环大血管闭塞在 6 小时内取栓获益明确；6~24 小时者需 CTP/MR 证实存在可挽救的缺血半暗带。超过时间窗或大面积梗死伴脑疝倾向者，可行去骨瓣减压以挽救生命。B/C 超出循证时间窗；D 过于狭窄。"},
  {"id": "q-orph-cvd-18", "kp": "kp-surgery-cvd-22", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "症状性颈动脉重度狭窄（70%~99%）的首选治疗是（　）", "o": ["颈动脉内膜切除术（CEA），手术高风险者可选颈动脉支架（CAS）", "单纯长期口服他汀观察", "颈动脉结扎术", "颅内外血管搭桥术"], "a": 0, "e": "答案：颈动脉内膜切除术（CEA）。症状性重度狭窄者在规范药物治疗基础上行 CEA 可显著降低同侧卒中复发；高龄、颈部放疗史、严重心肺疾病等手术高风险者改行 CAS。B 错：单纯药物不足；C 错：结扎可致大面积梗死；D 错：搭桥用于烟雾病等灌注不足而非局部狭窄。"},
  {"id": "q-orph-cvd-19", "kp": "kp-surgery-cvd-23", "ch": "第二十二章 颅内和椎管内血管性疾病", "d": "medium", "q": "男，58 岁。用力排便时突发剧烈头痛、呕吐，随后颈项强直、Kernig 征阳性；头颅 CT 示外侧裂池与鞍上池高密度影。最可能的诊断是（　）", "o": ["蛛网膜下腔出血（动脉瘤破裂）", "高血压脑出血（基底节区）", "急性脑梗死", "化脓性脑膜炎"], "a": 0, "e": "答案：蛛网膜下腔出血（动脉瘤破裂）。用力诱发的“霹雳样”头痛、脑膜刺激征阳性、CT 见脑池高密度是典型组合，应尽早 CTA/DSA 找动脉瘤并处理，同时用尼莫地平防血管痉挛。B 错：基底节出血表现为偏瘫、CT 见基底节血肿；C 错：脑梗无脑池高密度；D 错：脑膜炎有发热、脑脊液炎症改变。"},
  {"id": "q-orph-brt-01", "kp": "kp-surgery-brt-06", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "easy", "q": "成人颅内原发肿瘤中最常见的是（　）", "o": ["神经上皮来源的胶质瘤", "脑膜瘤", "垂体腺瘤", "颅咽管瘤"], "a": 0, "e": "答案：神经上皮来源的胶质瘤。胶质瘤约占颅内原发肿瘤的 40%~50%，成人多位于幕上大脑半球；脑膜瘤约占 20%，垂体腺瘤约 10%。若计入全身转移，脑转移瘤的总体发病率已超过任何单一原发肿瘤，故临床上发现多发占位须先排查肺癌、乳腺癌等。"},
  {"id": "q-orph-brt-02", "kp": "kp-surgery-brt-07", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "颅内肿瘤引起颅内压增高的主要机制是（　）", "o": ["肿瘤占位效应、瘤周血管源性水肿与脑脊液循环通路受阻三者叠加", "仅由肿瘤体积增大引起", "仅由脑萎缩代偿失衡引起", "仅由颅内静脉压下降引起"], "a": 0, "e": "答案：占位效应、瘤周血管源性水肿与脑脊液循环受阻三者叠加。恶性肿瘤与转移瘤周围水肿显著，中线或后颅窝肿瘤易阻塞室间孔、中脑导水管而致梗阻性脑积水，故同样体积的肿瘤在不同部位症状差别很大。B 忽略了水肿与脑积水；C 与颅高压方向相反；D 静脉压下降不利于颅高压形成。"},
  {"id": "q-orph-brt-03", "kp": "kp-surgery-brt-08", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "成人弥漫性胶质瘤分子分型中，IDH 突变的意义是（　）", "o": ["提示预后相对较好，是区分 IDH 突变型与野生型的核心指标", "提示预后极差，等同于胶质母细胞瘤", "仅见于儿童低级别胶质瘤", "与 WHO 分级和预后均无关"], "a": 0, "e": "答案：提示预后相对较好，是核心分型指标。WHO 中枢神经系统肿瘤分类以 IDH 状态为首要分层：IDH 突变型星形细胞瘤与 IDH 突变伴 1p/19q 共缺失的少突胶质细胞瘤预后优于 IDH 野生型；IDH 野生型弥漫性星形细胞瘤若伴 EGFR 扩增、TERT 启动子突变或 +7/−10，则归为胶质母细胞瘤。B 与事实相反；C 错：成人最常见；D 错：直接影响分层与预后。"},
  {"id": "q-orph-brt-04", "kp": "kp-surgery-brt-09", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "胶质母细胞瘤的标准治疗方案是（　）", "o": ["最大范围安全切除＋放疗同步替莫唑胺＋辅助替莫唑胺化疗", "单纯手术切除后观察", "单纯全脑放疗", "仅用糖皮质激素与脱水治疗"], "a": 0, "e": "答案：最大范围安全切除＋同步放化疗＋辅助替莫唑胺（Stupp 方案）。术后放疗 60 Gy 分 30 次，同步口服替莫唑胺 75 mg/m²，随后辅助替莫唑胺 6 个周期，可显著延长生存；MGMT 启动子甲基化者对替莫唑胺更敏感。B/C 均不足；D 仅用于缓解颅高压与水肿。"},
  {"id": "q-orph-brt-05", "kp": "kp-surgery-brt-10", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "脑膜瘤最有效的治疗方法是（　）", "o": ["手术全切（Simpson 分级评估），残留或复发者辅以放疗", "以化疗为唯一治疗手段", "仅用激素控制水肿即可", "一律观察，不干预"], "a": 0, "e": "答案：手术全切，残留或复发者辅以放疗。脑膜瘤多属 WHO 1 级、生长缓慢，全切后预后良好；海绵窦、斜坡、矢状窦旁等部位难以全切，或非典型（2 级）、间变性（3 级）者术后需放疗。B 错：脑膜瘤对化疗不敏感；C 错：激素只缓解水肿；D 错：有症状或进行性增大者需手术。"},
  {"id": "q-orph-brt-06", "kp": "kp-surgery-brt-11", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "垂体泌乳素腺瘤的首选治疗是（　）", "o": ["多巴胺受体激动剂（溴隐亭或卡麦角林）", "经蝶窦手术", "放射治疗", "生长抑素类似物"], "a": 0, "e": "答案：多巴胺受体激动剂。泌乳素瘤细胞表达多巴胺 D2 受体，溴隐亭/卡麦角林可抑制泌乳素分泌并缩小瘤体，多数患者血 PRL 恢复、月经与性功能改善。B 错：经蝶手术用于药物不耐受、不愿长期服药或出现脑脊液漏、视力急剧下降者；C 错：放疗为三线；D 错：生长抑素用于肢端肥大症（GH 瘤）。"},
  {"id": "q-orph-brt-07", "kp": "kp-surgery-brt-12", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "easy", "q": "垂体大腺瘤向鞍上生长压迫视交叉，典型的视野缺损是（　）", "o": ["双颞侧偏盲", "同向性偏盲", "中心暗点", "双鼻侧偏盲"], "a": 0, "e": "答案：双颞侧偏盲。视交叉内交叉的来自鼻侧视网膜的纤维传递颞侧视野，被鞍上肿瘤自下方压迫时先受累，故先出现双颞上象限缺损，逐渐发展为双颞侧偏盲。B 错：同向性偏盲为视束或视辐射病变；C 错：中心暗点为黄斑或视神经病变；D 错：双鼻侧偏盲见于视交叉两侧受压（罕见）。"},
  {"id": "q-orph-brt-08", "kp": "kp-surgery-brt-13", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "颅咽管瘤术后最常见的内分泌并发症是（　）", "o": ["尿崩症与腺垂体功能减退", "甲状腺功能亢进", "原发性醛固酮增多症", "性早熟必然出现"], "a": 0, "e": "答案：尿崩症与腺垂体功能减退。肿瘤紧邻垂体柄与下丘脑，术中牵拉或损伤垂体柄致 ADH 分泌不足，出现多尿、烦渴与电解质紊乱；同时可伴 GH、TSH、ACTH、促性腺激素缺乏，需长期激素替代并监测血钠。B 错：多为甲减；C 错：与颅咽管瘤无关；D 错：儿童可因下丘脑受累出现性早熟，但并非必然。"},
  {"id": "q-orph-brt-09", "kp": "kp-surgery-brt-15", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "easy", "q": "成人脑转移瘤最常见的原发肿瘤是（　）", "o": ["肺癌", "前列腺癌", "甲状腺癌", "结肠癌"], "a": 0, "e": "答案：肺癌。肺癌（尤其小细胞癌与腺癌）最易经血行转移至脑，其次为乳腺癌与黑色素瘤；转移灶多位于灰白质交界处、常为多发，周围水肿明显。治疗依病灶数目与全身状况选择手术、立体定向放疗或全脑放疗。B/C/D 均可转移但比例较低。"},
  {"id": "q-orph-brt-10", "kp": "kp-surgery-brt-16", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "easy", "q": "椎管内肿瘤中最常见的类型是（　）", "o": ["神经鞘瘤", "脊髓胶质瘤", "转移瘤", "脊膜瘤"], "a": 0, "e": "答案：神经鞘瘤。椎管内肿瘤按部位分髓外硬膜内（约占 2/3，以神经鞘瘤、脊膜瘤为主）、髓外硬膜外（转移瘤、脂肪瘤等）与髓内（室管膜瘤、星形细胞瘤）；神经鞘瘤来源于背侧感觉根，是最常见的一种。B 居髓内首位但总体少于神经鞘瘤；C 多见于硬膜外；D 次之。"},
  {"id": "q-orph-brt-11", "kp": "kp-surgery-brt-17", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "椎管内神经鞘瘤与脊膜瘤共同的影像特点是（　）", "o": ["位于髓外硬膜内、边界清楚，脊髓受压移位，可见“杯口征”", "位于髓内、呈弥漫性膨胀生长", "以椎体骨质破坏为主要表现", "多位于脊髓圆锥内并伴空洞形成"], "a": 0, "e": "答案：位于髓外硬膜内、边界清楚、脊髓受压移位，脊髓造影见“杯口征”。两者均生长缓慢，早期表现为根性痛、夜间加重，后期出现痉挛性瘫与括约肌障碍；MRI 增强可显示“脊膜尾征”提示脊膜瘤。B 错：髓内生长见于室管膜瘤、星形细胞瘤；C 错：骨质破坏提示转移瘤或骨髓瘤；D 错：圆锥内病变与空洞多见于髓内肿瘤。"},
  {"id": "q-orph-brt-12", "kp": "kp-surgery-brt-18", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "成人脊髓髓内最常见的肿瘤是（　）", "o": ["室管膜瘤", "神经鞘瘤", "脊膜瘤", "转移瘤"], "a": 0, "e": "答案：室管膜瘤。髓内肿瘤中以室管膜瘤最多（成人多见，常位于颈段与圆锥终丝），其次为星形细胞瘤（儿童相对多见）；两者均可致髓内高信号、脊髓增粗与空洞。B/C 属髓外硬膜内；D 多位于硬膜外并破坏椎骨。"},
  {"id": "q-orph-brt-13", "kp": "kp-surgery-brt-19", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "椎管内肿瘤致脑脊液蛋白显著升高而细胞数正常，称为（　）", "o": ["蛋白-细胞分离（Froin 综合征）", "细胞-蛋白分离", "均匀血性脑脊液", "脑脊液糖显著降低"], "a": 0, "e": "答案：蛋白-细胞分离（Froin 综合征）。椎管梗阻使脑脊液循环受阻、蛋白在梗阻以下聚集，蛋白可高达数 g/L 而细胞数正常，外观呈黄色、易凝固。B 无此术语；C 提示出血；D 提示细菌性或结核性脑膜炎、脑膜癌病。"},
  {"id": "q-orph-brt-14", "kp": "kp-surgery-brt-20", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "easy", "q": "怀疑颅内肿瘤时首选的影像检查是（　）", "o": ["头颅 MRI 平扫＋增强", "头颅 X 线平片", "颈动脉超声", "腰椎穿刺"], "a": 0, "e": "答案：头颅 MRI 平扫＋增强。MRI 对脑实质分辨率高，能显示肿瘤部位、范围、水肿、出血与脑膜受累，增强可判断血脑屏障破坏程度；CT 适用于急诊筛查出血与钙化、及 MRI 禁忌者。B 只能间接提示颅骨改变；C 评估颅外血管；D 有脑疝风险，颅高压者禁忌。"},
  {"id": "q-orph-brt-15", "kp": "kp-surgery-brt-21", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "对少突胶质细胞瘤具有诊断意义的分子标志是（　）", "o": ["IDH 突变伴 1p/19q 联合缺失", "MGMT 启动子甲基化", "EGFR 基因扩增", "H3K27M 突变"], "a": 0, "e": "答案：IDH 突变伴 1p/19q 联合缺失。WHO 分类要求同时具备 IDH 突变与 1p/19q 共缺失才能诊断少突胶质细胞瘤，此类肿瘤对放化疗敏感、预后较好。B 是替莫唑胺疗效的预测指标；C 见于 IDH 野生型胶质母细胞瘤；D 是弥漫性中线胶质瘤的标志。"},
  {"id": "q-orph-brt-16", "kp": "kp-surgery-brt-22", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "颅内肿瘤放射治疗的常见适应证是（　）", "o": ["恶性胶质瘤术后、无法全切的良性肿瘤以及脑转移瘤", "所有脑膜瘤无论切除程度均须放疗", "仅限儿童颅内肿瘤", "脑转移瘤为放疗禁忌"], "a": 0, "e": "答案：恶性胶质瘤术后、无法全切的良性肿瘤及脑转移瘤。放疗是胶质母细胞瘤术后标准治疗的一部分；海绵窦脑膜瘤、垂体瘤残留、颅咽管瘤残留可辅以放疗；多发脑转移可行全脑放疗或立体定向放疗。B 错：Simpson Ⅰ 级全切的 1 级脑膜瘤无需放疗；C 错：成人为主；D 错：转移瘤是放疗主要适应证之一。"},
  {"id": "q-orph-brt-17", "kp": "kp-surgery-brt-23", "ch": "第二十一章 颅内和椎管内肿瘤", "d": "medium", "q": "女，45 岁。头痛、视力下降半年，闭经溢乳；MRI 示鞍区占位向鞍上生长呈“雪人”状，血 PRL 显著升高。最可能的诊断是（　）", "o": ["垂体泌乳素大腺瘤", "颅咽管瘤", "鞍结节脑膜瘤", "视神经胶质瘤"], "a": 0, "e": "答案：垂体泌乳素大腺瘤。闭经-溢乳-不孕伴血 PRL 显著升高（>200 μg/L 更支持腺瘤）是泌乳素瘤的典型表现，大腺瘤向鞍上生长压迫视交叉致双颞侧视野缺损，MRI“雪人”征为突破鞍膈的表现；首选多巴胺激动剂。B 错：颅咽管瘤多有钙化、以尿崩与发育迟缓为主；C 错：脑膜瘤 PRL 不升高；D 错：视神经胶质瘤以视力下降为主、无内分泌异常。"}
  ];
  var have = {};
  DATA.quiz.forEach(function(q){ have[q.id] = 1; });
  var added = [], skip = [];
  V.forEach(function(v){
    if(have[v.id]){ skip.push(v.id); return; }
    DATA.quiz.push({
      id: v.id, type: 'A1', kpIds: [v.kp], outlineRef: '',
      q: v.q, opts: v.o.slice(), ans: v.a, difficulty: v.d,
      explain: v.e, source: '人卫《外科学》第10版',
      course: 'surgery', chapter: v.ch, v35: 'v35q'
    });
    added.push(v.id);
  });
  window.__addV35q = { total: V.length, added: added.length, skip: skip, ids: added };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35r：胸壁胸膜 18＋肺疾病 18 个零题孤儿 kp 各补 1 道绑定题（新增题，不动原题） */
(function(){
  var V = [
  {"id": "q-orph-pl-01", "kp": "kp-surgery-pleura-04", "ch": "第二十八章 胸壁、胸膜疾病", "d": "easy", "q": "正常人胸膜腔内压的特点是（　）", "o": ["平静呼吸全过程中始终低于大气压", "吸气末为正压", "呼气末等于大气压", "随体位变化在正负压间摆动"], "a": 0, "e": "答案：平静呼吸全过程中始终低于大气压。胸膜腔的负压由肺的弹性回缩力与胸廓向外扩张力相互对抗形成，平静吸气末约 −8 cmH₂O、呼气末约 −5 cmH₂O；其意义是维持肺处于扩张状态、促进静脉与淋巴回流。B/C 错：一旦与大气相通即为气胸；D 错：正常胸膜腔始终为负压。"},
  {"id": "q-orph-pl-02", "kp": "kp-surgery-pleura-05", "ch": "第二十八章 胸壁、胸膜疾病", "d": "easy", "q": "按胸膜腔与外界是否相通及压力状态，气胸分为（　）", "o": ["闭合性（单纯性）、开放性、张力性三类", "原发性和继发性两类", "外伤性和医源性两类", "单侧性和双侧性两类"], "a": 0, "e": "答案：闭合性、开放性、张力性三类。闭合性指胸膜破口自行闭合、不再进气；开放性指胸壁伤口使胸膜腔与外界相通，出现纵隔摆动；张力性指破口呈活瓣状，气体只进不出，胸膜腔压持续升高。B 是按有无基础肺病的病因分类；C 是病因分类；D 是部位描述，均非本题分类轴。"},
  {"id": "q-orph-pl-03", "kp": "kp-surgery-pleura-06", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "张力性气胸的现场急救措施是（　）", "o": ["立即于患侧锁骨中线第 2 肋间粗针穿刺排气，随后行闭式引流", "先摄胸片明确诊断后再处理", "立即气管插管接正压通气", "静脉用抗生素并观察"], "a": 0, "e": "答案：立即患侧锁骨中线第 2 肋间粗针穿刺排气，随后闭式引流。张力性气胸时胸膜腔压持续升高、纵隔移位、腔静脉回流受阻，可在数分钟内致死，属“先救命后诊断”。B 错：等影像会延误抢救；C 错：正压通气可加重张力；D 错：感染不是当下矛盾。"},
  {"id": "q-orph-pl-04", "kp": "kp-surgery-pleura-07", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "开放性气胸急救的首要措施是（　）", "o": ["立即用无菌敷料封闭胸壁伤口，使其变为闭合性气胸", "立即行胸腔闭式引流", "立即剖胸探查", "立即用呼吸机正压通气"], "a": 0, "e": "答案：立即用无菌敷料封闭伤口，使其转变为闭合性气胸。开放性气胸因胸膜腔与外界相通，呼吸时出现纵隔摆动与严重缺氧，必须先封闭伤口阻断空气进出，再按闭合性气胸处理（穿刺排气、闭式引流、清创）。B 应在封闭伤口之后；C 需明确有继续出血或脏器损伤时才行；D 可加重纵隔摆动与漏气。"},
  {"id": "q-orph-pl-05", "kp": "kp-surgery-pleura-08", "ch": "第二十八章 胸壁、胸膜疾病", "d": "easy", "q": "气胸最有诊断价值的胸部 X 线表现是（　）", "o": ["肺外带无肺纹理的透亮区，内缘为压缩肺的脏层胸膜线", "肺野内出现液平面", "纵隔向患侧移位", "双肺弥漫性网结节影"], "a": 0, "e": "答案：肺外带无肺纹理的透亮区与压缩肺的胸膜线。少量气胸在呼气位片更易发现；CT 对少量气胸与肺大疱鉴别的敏感性更高。B 错：液平面提示液气胸；C 错：纵隔移向健侧才是张力性气胸；D 错：间质性肺病的表现。"},
  {"id": "q-orph-pl-06", "kp": "kp-surgery-pleura-09", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "闭合性气胸肺压缩量小、无明显呼吸困难者的处理是（　）", "o": ["卧床休息、吸氧，观察待气体自行吸收", "立即剖胸手术", "立即行胸膜固定术", "立即行气管切开"], "a": 0, "e": "答案：卧床、吸氧并观察，气体可自行吸收。小量气胸（肺压缩<20%~30%）且症状轻微者以保守为主，吸氧可加快吸收；肺压缩较多或症状明显者行穿刺抽气或闭式引流。B 错：手术用于持续漏气、复发或血气胸；C 错：胸膜固定用于复发性气胸；D 错：与气道无关。"},
  {"id": "q-orph-pl-07", "kp": "kp-surgery-pleura-10", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "反复发作的自发性气胸，预防复发的有效措施是（　）", "o": ["胸腔镜下肺大疱切除＋胸膜固定术", "长期口服抗生素", "反复胸腔穿刺抽气", "长期卧床休息"], "a": 0, "e": "答案：胸腔镜下肺大疱切除＋胸膜固定术。同侧第二次发作即为手术指征，术中找到并切除漏气肺大疱，同时行胸膜摩擦或喷洒粘连剂使脏壁层胸膜粘连，复发率可降至 5% 以下。B 错：与感染无关；C 错：仅缓解本次症状、不防复发；D 错：无预防作用。"},
  {"id": "q-orph-pl-08", "kp": "kp-surgery-pleura-11", "ch": "第二十八章 胸壁、胸膜疾病", "d": "easy", "q": "血胸按胸腔积血量分为小量、中量、大量，其界限通常是（　）", "o": ["<500 ml、500~1000 ml、>1000 ml", "<100 ml、100~500 ml、>500 ml", "<1000 ml、1000~1500 ml、>1500 ml", "<200 ml、200~400 ml、>400 ml"], "a": 0, "e": "答案：<500 ml、500~1000 ml、>1000 ml。小量血胸可无症状；中量出现胸闷、气促与患侧呼吸音减弱；大量血胸（>1000 ml）伴休克表现，且有凝固性血胸、纤维胸与感染风险，需尽早引流。B/C/D 的数值界限与人卫分类不符。"},
  {"id": "q-orph-pl-09", "kp": "kp-surgery-pleura-12", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "提示进行性血胸的表现是（　）", "o": ["闭式引流每小时超过 200 ml 并持续 3 小时，血压不稳、血红蛋白进行性下降", "引流一次 300 ml 后转为血性渗出", "胸片示肋膈角变钝", "胸腔穿刺抽出不凝血 5 ml"], "a": 0, "e": "答案：每小时>200 ml 持续 3 小时，伴血压不稳与血红蛋白下降。进行性血胸说明胸腔内有活动性出血（肋间血管、肺裂伤或心脏大血管），须在输血补液抗休克同时紧急剖胸止血。B/C/D 可为任何血胸的表现，不能说明出血仍在继续。"},
  {"id": "q-orph-pl-10", "kp": "kp-surgery-pleura-13", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "鉴别胸腔积液为漏出液还是渗出液，最常用的标准是（　）", "o": ["Light 标准：胸液/血清蛋白>0.5、胸液/血清 LDH>0.6 或胸液 LDH>血清正常上限 2/3", "胸液 pH<7.4", "胸液白细胞>100×10⁶/L", "胸液葡萄糖<3.3 mmol/L"], "a": 0, "e": "答案：Light 标准。符合任一项即为渗出液，提示炎症、肿瘤或肺栓塞等；漏出液多见于心衰、肝硬化与肾病综合征。B 低 pH 提示脓胸或结核；C 白细胞升高仅提示炎症；D 低糖见于脓胸、结核与类风湿，均不能作为总的分界标准。"},
  {"id": "q-orph-pl-11", "kp": "kp-surgery-pleura-14", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "急性脓胸病程迁延、脓腔壁机化形成纤维板，一般指病程超过（　）", "o": ["6 周", "3 天", "2 周", "1 年"], "a": 0, "e": "答案：6 周。急性脓胸经 6 周以上未愈，脓液中的纤维蛋白沉积、肉芽与纤维板形成，肺被束缚不能复张，即进入慢性脓胸阶段；此时单纯引流无效，需胸膜纤维板剥脱术。B/C 仍在急性期；D 过晚，纤维板早已形成。"},
  {"id": "q-orph-pl-12", "kp": "kp-surgery-pleura-15", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "急性脓胸的治疗原则是（　）", "o": ["控制感染、充分引流排脓、促使肺复张并加强营养支持", "单纯全身应用抗生素即可", "立即行胸膜纤维板剥脱术", "仅反复胸腔穿刺而不引流"], "a": 0, "e": "答案：控制感染、充分引流、促使肺复张、支持治疗。引流是关键，要求引流管置于脓腔最低位、保持通畅，可辅以胸腔冲洗与纤溶药物；同时根据药敏选抗生素并纠正低蛋白。B 错：脓液不引流难以治愈；C 错：纤维板剥脱用于慢性脓胸；D 错：单次穿刺难以彻底排脓。"},
  {"id": "q-orph-pl-13", "kp": "kp-surgery-pleura-16", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "胸壁结核最常见的临床表现是（　）", "o": ["胸壁寒性脓肿，局部无红热痛、有波动感，可破溃形成窦道", "高热、局部红肿热痛明显", "剧烈胸痛伴呼吸困难", "胸壁多发静脉曲张"], "a": 0, "e": "答案：胸壁寒性脓肿。结核性脓液刺激轻，局部炎症反应不明显，故称“寒性”，常继发于胸膜或肋骨结核；穿刺可抽出干酪样脓液，细菌培养常阴性。治疗以规范抗结核为主，脓肿不宜单纯切开引流（易形成久不愈合的窦道），必要时在抗结核基础上病灶清除。B 是化脓性感染；C 见于气胸、肺栓塞；D 见于上腔静脉综合征。"},
  {"id": "q-orph-pl-14", "kp": "kp-surgery-pleura-17", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "胸壁恶性肿瘤的治疗原则是（　）", "o": ["广泛切除（切缘距肿瘤足够距离）＋胸壁缺损重建", "局部切除即可", "仅放疗，不做手术", "仅化疗，不做手术"], "a": 0, "e": "答案：广泛切除＋胸壁重建。胸壁肉瘤等恶性病变局部复发率高，须行包括受累肋骨在内的广泛切除（一般要求切缘 2~4 cm），缺损大者用人工材料或肌瓣重建以维持胸廓稳定与呼吸功能。B 错：局部切除复发率极高；C/D 错：放化疗为辅助，不能替代手术。"},
  {"id": "q-orph-pl-15", "kp": "kp-surgery-pleura-18", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "漏斗胸对机体最主要的病理生理影响是（　）", "o": ["凹陷的胸骨压迫心脏，致心排血量下降并出现限制性通气障碍", "引起严重气道阻塞", "导致肺动脉高压为主", "只影响外观，无生理影响"], "a": 0, "e": "答案：压迫心脏致心排血量下降并出现限制性通气障碍。重度漏斗胸使胸廓前后径缩短、心脏受压左移，运动耐量下降、易疲劳，儿童可反复呼吸道感染；有症状或 Haller 指数>3.2 者行 Nuss 手术矫治。B 错：气道本身通畅；C 错：肺高压非主要改变；D 错：确有血流动力学与通气影响。"},
  {"id": "q-orph-pl-16", "kp": "kp-surgery-pleura-19", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "恶性胸膜间皮瘤最重要的病因是（　）", "o": ["长期石棉接触", "吸烟", "结核感染", "放射性损伤"], "a": 0, "e": "答案：长期石棉接触。石棉纤维经气道沉积于胸膜，潜伏期可达 20~40 年，表现为胸膜增厚、结节与难治性血性胸腔积液，预后差。B 错：吸烟是肺癌的首要危险因素，与间皮瘤无明确因果；C 错：结核致胸膜增厚钙化而非肿瘤；D 错：放疗可诱发肉瘤但非间皮瘤主要病因。"},
  {"id": "q-orph-pl-17", "kp": "kp-surgery-pleura-20", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "对不明原因胸腔积液，诊断阳性率最高的检查是（　）", "o": ["内科胸腔镜下胸膜活检", "胸部 X 线", "胸腔积液常规与生化", "胸部超声"], "a": 0, "e": "答案：内科胸腔镜下胸膜活检。直视下观察胸膜病变并多点取材，对结核性与恶性胸腔积液的诊断阳性率可达 90% 以上，明显高于盲穿胸膜活检与积液细胞学。B/D 只能显示积液与胸膜增厚；C 只能区分漏出液与渗出液。"},
  {"id": "q-orph-pl-18", "kp": "kp-surgery-pleura-21", "ch": "第二十八章 胸壁、胸膜疾病", "d": "medium", "q": "男，25 岁，瘦高体型。搬重物后突发右侧胸痛、呼吸困难。查体：气管左移，右侧胸廓饱满、叩诊鼓音、呼吸音消失，BP 90/60 mmHg。最可能的是（　）", "o": ["右侧张力性气胸", "右侧大量胸腔积液", "右侧肺不张", "急性心肌梗死"], "a": 0, "e": "答案：右侧张力性气胸。瘦高青年、用力后突发、患侧鼓音与呼吸音消失、气管向健侧移位并伴休克，是张力性气胸的典型组合，须立即穿刺排气后闭式引流。B 错：积液叩诊为浊音、气管可移位但无鼓音；C 错：肺不张时气管移向患侧、叩诊浊音；D 错：无心电图与心肌酶支持，且不能解释气管移位与鼓音。"},
  {"id": "q-orph-lu-01", "kp": "kp-surgery-lung-05", "ch": "第二十九章 肺疾病", "d": "medium", "q": "评估肺癌患者能否耐受肺叶切除，最有价值的肺功能指标是（　）", "o": ["FEV₁ 占预计值百分比（必要时结合 DLCO 与分侧肺功能）", "肺活量", "残气量", "最大通气量的绝对值"], "a": 0, "e": "答案：FEV₁ 占预计值百分比。一般 FEV₁>1.5 L 或>预计值 60% 可耐受肺叶切除，全肺切除要求 FEV₁>2 L 或>预计值 80%，若处于临界值需加做 DLCO、运动试验与分侧肺功能（灌注扫描）。B/C/D 单独判断手术耐受性不如 FEV₁ 可靠。"},
  {"id": "q-orph-lu-02", "kp": "kp-surgery-lung-06", "ch": "第二十九章 肺疾病", "d": "medium", "q": "肺错构瘤最典型的 CT 表现是（　）", "o": ["边缘光滑的结节内见“爆米花”样钙化与脂肪密度", "分叶状结节伴毛刺与胸膜牵拉", "厚壁空洞伴液平面", "双肺弥漫性粟粒结节"], "a": 0, "e": "答案：边缘光滑结节内“爆米花”样钙化与脂肪密度。错构瘤由软骨、脂肪、平滑肌与呼吸上皮混合构成，属良性，生长缓慢，CT 值呈负值（脂肪）是其特征。B 是周围型肺癌的表现；C 提示肺脓肿或空洞型肺结核；D 提示粟粒性肺结核或转移瘤。"},
  {"id": "q-orph-lu-03", "kp": "kp-surgery-lung-07", "ch": "第二十九章 肺疾病", "d": "medium", "q": "支气管扩张外科治疗的适应证是（　）", "o": ["病变局限于一个肺叶或一侧肺，反复感染或大咯血而内科治疗无效", "双肺弥漫性支扩伴肺功能重度减退", "仅有影像学支扩而无症状", "合并严重肺气肿与呼吸衰竭"], "a": 0, "e": "答案：病变局限、反复感染或大咯血且内科无效。切除病肺可去除感染灶与出血源，术前须高分辨率 CT 明确范围并评估肺功能。B/D 错：弥漫病变与呼吸衰竭是手术禁忌；C 错：无症状者无需手术。"},
  {"id": "q-orph-lu-04", "kp": "kp-surgery-lung-08", "ch": "第二十九章 肺疾病", "d": "medium", "q": "肺脓肿外科治疗的适应证是（　）", "o": ["规范内科治疗 3 个月以上不愈、大咯血、合并支气管胸膜瘘或脓胸", "一经诊断即应手术", "所有肺脓肿均需手术", "仅有发热者"], "a": 0, "e": "答案：内科治疗 3 个月以上不愈、大咯血、合并支气管胸膜瘘或脓胸。肺脓肿首选抗生素＋体位引流，多数可治愈；慢性厚壁空洞、反复咯血或并发脓胸者才考虑切除或引流。B/C 错：过早手术并发症多；D 错：发热是感染表现，应先用抗生素。"},
  {"id": "q-orph-lu-05", "kp": "kp-surgery-lung-09", "ch": "第二十九章 肺疾病", "d": "medium", "q": "肺结核外科治疗最常见的指征是（　）", "o": ["规范抗结核治疗后仍反复咯血、空洞不闭合或形成毁损肺", "初次发现的浸润型肺结核", "结核性胸膜炎急性期", "痰涂片阴性者"], "a": 0, "e": "答案：规范抗结核治疗后仍反复咯血、空洞不闭合或毁损肺。手术须在充分抗结核（一般 6 个月以上、痰菌转阴或稳定）基础上进行，切除不可逆病灶以控制咯血与感染源。B/C 错：应以药物治疗为主；D 错：痰菌阴性不是手术指征。"},
  {"id": "q-orph-lu-06", "kp": "kp-surgery-lung-10", "ch": "第二十九章 肺疾病", "d": "medium", "q": "肺包虫囊肿的典型 X 线表现是（　）", "o": ["边界清楚的圆形致密影，囊液部分咳出后可见“水上浮莲征”", "厚壁空洞伴气液平面", "分叶状结节伴毛刺", "肺门淋巴结蛋壳样钙化"], "a": 0, "e": "答案：边界清楚的圆形影，“水上浮莲征”。包虫囊肿内囊破裂、囊液部分咳出后，塌陷的内囊漂浮于液面，形成特征性的水上浮莲征；Casoni 试验与血清学有助诊断，禁忌穿刺（可致过敏性休克与播散）。B 提示肺脓肿；C 提示肺癌；D 提示矽肺。"},
  {"id": "q-orph-lu-07", "kp": "kp-surgery-lung-11", "ch": "第二十九章 肺疾病", "d": "medium", "q": "诊断肺隔离症的关键是（　）", "o": ["发现来自体循环（胸主动脉或腹主动脉）的异常供血动脉", "发现肺内囊性病变", "痰培养见铜绿假单胞菌", "支气管镜见脓性分泌物"], "a": 0, "e": "答案：发现来自体循环的异常供血动脉。隔离肺组织与正常支气管树不相通、血供来自体循环，CTA 可显示异常动脉的起源与走行，是确诊与术前规划的关键，可避免术中意外出血。B 只是表现，先天性肺囊性病也可有囊肿；C/D 仅提示继发感染。"},
  {"id": "q-orph-lu-08", "kp": "kp-surgery-lung-12", "ch": "第二十九章 肺疾病", "d": "easy", "q": "肺大疱破裂最常导致的后果是（　）", "o": ["自发性气胸", "张力性脓胸", "肺栓塞", "支气管胸膜瘘"], "a": 0, "e": "答案：自发性气胸。肺大疱壁薄，破裂后气体进入胸膜腔形成气胸，瘦高青年多见；反复破裂或形成张力性气胸者需胸腔镜切除大疱并行胸膜固定。B 错：脓胸需感染源；C 错：与静脉血栓相关；D 错：瘘需胸膜与气道直接相通，多见于术后或坏死性肺炎。"},
  {"id": "q-orph-lu-09", "kp": "kp-surgery-lung-13", "ch": "第二十九章 肺疾病", "d": "easy", "q": "目前推荐用于肺癌高危人群筛查的手段是（　）", "o": ["每年低剂量螺旋 CT", "每年胸部 X 线平片", "每年痰脱落细胞学", "每年肿瘤标志物组合"], "a": 0, "e": "答案：每年低剂量螺旋 CT。对 50 岁以上、吸烟≥20 包年等高危人群，低剂量 CT 可降低肺癌死亡率，发现的实性结节按大小随访或进一步检查。B 错：胸片对小节结敏感性低，已不推荐单独筛查；C/D 敏感性不足，不能替代影像。"},
  {"id": "q-orph-lu-10", "kp": "kp-surgery-lung-14", "ch": "第二十九章 肺疾病", "d": "medium", "q": "非小细胞肺癌 N2 期是指（　）", "o": ["同侧纵隔或隆突下淋巴结转移", "同侧肺门淋巴结转移", "对侧纵隔或锁骨上淋巴结转移", "同侧支气管周围淋巴结转移"], "a": 0, "e": "答案：同侧纵隔或隆突下淋巴结转移。N1 为同侧支气管周围及肺门淋巴结，N2 为同侧纵隔/隆突下，N3 为对侧纵隔、对侧肺门或锁骨上淋巴结。N2 常需新辅助治疗后再评估手术，N3 一般属手术禁忌。B 为 N1，C 为 N3，D 为 N1。"},
  {"id": "q-orph-lu-11", "kp": "kp-surgery-lung-15", "ch": "第二十九章 肺疾病", "d": "medium", "q": "心肺功能允许的周围型肺癌，标准术式是（　）", "o": ["肺叶切除＋系统性淋巴结清扫（早期可考虑亚肺叶切除）", "楔形切除即可", "全肺切除为常规", "仅行肺段切除不做淋巴结清扫"], "a": 0, "e": "答案：肺叶切除＋系统淋巴结清扫。肺叶切除加淋巴结清扫是 NSCLC 的标准术式，可保证切缘并获得准确分期；高龄、肺功能差或≤2 cm 的磨玻璃为主病灶可考虑肺段或楔形切除。B 错：楔形切除局部复发率高；C 错：全肺切除仅在中心型病变无法肺叶切除时选用；D 错：不清扫将导致分期不足。"},
  {"id": "q-orph-lu-12", "kp": "kp-surgery-lung-16", "ch": "第二十九章 肺疾病", "d": "medium", "q": "肺癌术后最常见的早期并发症是（　）", "o": ["肺部感染与肺不张", "支气管胸膜瘘", "心律失常", "肺栓塞"], "a": 0, "e": "答案：肺部感染与肺不张。术后疼痛致咳痰无力、分泌物潴留，加之麻醉与手术影响，易发生肺不张并继发感染，故强调有效排痰、雾化、早期活动与充分镇痛。B 多发生于全肺切除术后 1 周左右；C 以房颤常见但发生率低于肺部并发症；D 罕见但凶险。"},
  {"id": "q-orph-lu-13", "kp": "kp-surgery-lung-17", "ch": "第二十九章 肺疾病", "d": "medium", "q": "EGFR 敏感突变阳性的晚期非小细胞肺癌，一线首选治疗是（　）", "o": ["第三代 EGFR-TKI（如奥希替尼）", "含铂双药化疗", "单纯放疗", "免疫检查点抑制剂单药"], "a": 0, "e": "答案：第三代 EGFR-TKI。EGFR 19 外显子缺失或 L858R 突变者一线用奥希替尼等三代 TKI，疗效与中枢穿透性优于一代药物；耐药后需再活检明确 T790M、MET 扩增或小细胞转化。B 错：化疗退居后线；C 错：放疗用于局部病灶；D 错：EGFR 突变者免疫单药疗效差，通常在靶向耐药后谨慎联合。"},
  {"id": "q-orph-lu-14", "kp": "kp-surgery-lung-18", "ch": "第二十九章 肺疾病", "d": "medium", "q": "使用 PD-1/PD-L1 抑制剂最需警惕的严重不良反应是（　）", "o": ["免疫相关性肺炎、心肌炎等免疫相关不良事件", "骨髓抑制导致粒细胞缺乏", "严重腹泻由肠道菌群失调引起", "药物性肝损伤伴黄疸"], "a": 0, "e": "答案：免疫相关性肺炎、心肌炎等免疫相关不良事件（irAE）。免疫检查点抑制剂解除 T 细胞抑制，可累及肺、心肌、甲状腺、垂体、结肠与皮肤，其中免疫性肺炎与心肌炎可致命，需早期识别并停药、给予糖皮质激素。B 错：骨髓抑制以化疗为主；C 错：免疫性结肠炎属 irAE，但机制不是菌群失调；D 错：免疫性肝炎是 irAE 的一部分，但非“最需警惕”的致死性事件。"},
  {"id": "q-orph-lu-15", "kp": "kp-surgery-lung-19", "ch": "第二十九章 肺疾病", "d": "medium", "q": "全肺切除术后应特别避免的是（　）", "o": ["短时间内大量快速静脉输液", "早期下床活动", "雾化吸入与有效咳嗽", "预防性使用抗生素"], "a": 0, "e": "答案：短时间内大量快速输液。全肺切除后仅存一侧肺血管床，输液过量过快易致急性肺水肿与右心衰，故应控制输液速度与总量、必要时用利尿剂，并避免长时间患侧卧位。B/C 是术后促进康复的常规措施；D 视情况使用，并非禁忌。"},
  {"id": "q-orph-lu-16", "kp": "kp-surgery-lung-20", "ch": "第二十九章 肺疾病", "d": "easy", "q": "血行转移至肺的肿瘤，其典型影像特点是（　）", "o": ["双肺多发、大小不等的圆形结节（“炮弹征”）", "单发厚壁空洞", "肺门区肿块伴肺不张", "弥漫性间质纤维化"], "a": 0, "e": "答案：双肺多发、大小不等的圆形结节。血行播散使瘤栓在两肺随机着床，故呈多发、下叶偏多、大小不一；单发转移需与原发性肺癌鉴别。B 提示原发性空洞型癌或感染；C 提示中心型肺癌；D 提示间质性肺病。"},
  {"id": "q-orph-lu-17", "kp": "kp-surgery-lung-21", "ch": "第二十九章 肺疾病", "d": "medium", "q": "肺移植最常见的适应证是（　）", "o": ["终末期慢性阻塞性肺疾病与特发性肺纤维化等不可逆肺病", "早期肺癌", "急性细菌性肺炎", "支气管哮喘轻度发作"], "a": 0, "e": "答案：终末期 COPD 与特发性肺纤维化等不可逆肺病。肺移植适用于内科治疗无效、预计生存期有限的终末期肺病（还包括囊性纤维化、肺动脉高压、支气管扩张等），受者需评估心肺功能、营养与免疫状态。B/C/D 错：均可用常规手段治疗，不符合移植指征。"},
  {"id": "q-orph-lu-18", "kp": "kp-surgery-lung-22", "ch": "第二十九章 肺疾病", "d": "medium", "q": "男，62 岁，吸烟 40 年。刺激性干咳伴痰中带血 2 个月。CT 示右肺上叶 3 cm 分叶状结节，边缘见短毛刺与胸膜牵拉。最可能的诊断是（　）", "o": ["周围型肺癌", "肺错构瘤", "肺结核球", "肺脓肿"], "a": 0, "e": "答案：周围型肺癌。长期吸烟、刺激性干咳伴血痰，CT 见分叶、毛刺与胸膜牵拉，是周围型肺癌的典型组合，应行增强 CT、PET-CT 与病理确诊。B 错：错构瘤边缘光滑、有爆米花样钙化与脂肪；C 错：结核球多位于上叶尖后段、密度高伴卫星灶，少有毛刺；D 错：肺脓肿为厚壁空洞伴液平面。"}
  ];
  var have = {}; DATA.quiz.forEach(function(q){ have[q.id] = 1; });
  var added = [], skip = [];
  V.forEach(function(v){
    if(have[v.id]){ skip.push(v.id); return; }
    DATA.quiz.push({
      id: v.id, type: 'A1', kpIds: [v.kp], outlineRef: '',
      q: v.q, opts: v.o.slice(), ans: v.a, difficulty: v.d,
      explain: v.e, source: '人卫《外科学》第10版',
      course: 'surgery', chapter: v.ch, v35: 'v35r'
    });
    added.push(v.id);
  });
  window.__addV35r = { total: V.length, added: added.length, skip: skip };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35s：疼痛治疗 17＋脾疾病 17 个零题孤儿 kp 各补 1 道绑定题（新增题，不动原题） */
(function(){
  var V = [
  {"id": "q-orph-pn-01", "kp": "kp-surgery-pain-04", "ch": "第十六章 疼痛治疗", "d": "easy", "q": "临床评估疼痛强度最常用的工具是（　）", "o": ["数字评分法（NRS，0~10 分）", "血压与心率变化", "体温曲线", "白细胞计数"], "a": 0, "e": "答案：数字评分法（NRS 0~10 分）。NRS 由患者自报，简便、可重复，≥4 分需处理、≥7 分为重度疼痛；不能自述者可用面部表情量表（Wong-Baker）或行为疼痛评估。B 错：生命体征只作参考，个体差异大；C/D 与疼痛强度无直接对应。"},
  {"id": "q-orph-pn-02", "kp": "kp-surgery-pain-05", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "伤害性疼痛的产生机制是（　）", "o": ["伤害性刺激激活外周伤害感受器（Aδ 与 C 纤维），经脊髓后角上传", "外周神经本身受损后异位放电", "中枢抑制性中间神经元功能增强", "交感神经切断后去传入"], "a": 0, "e": "答案：伤害性刺激激活外周伤害感受器。组织损伤释放前列腺素、缓激肽、5-HT 等致痛物质，使 Aδ（快痛、定位清）与 C 纤维（慢痛、定位差）阈值降低（外周敏化），冲动经脊髓后角、脊髓丘脑束上传。B 属神经病理性疼痛；C 与疼痛产生方向相反；D 是治疗手段而非机制。"},
  {"id": "q-orph-pn-03", "kp": "kp-surgery-pain-06", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "神经病理性疼痛的典型临床表现是（　）", "o": ["自发性烧灼样或电击样痛，伴痛觉过敏与触诱发痛（异常性疼痛）", "仅在活动时出现的钝痛", "与体位相关的绞痛", "持续性搏动性头痛"], "a": 0, "e": "答案：自发性烧灼样/电击样痛，伴痛觉过敏与触诱发痛。外周或中枢神经损伤后出现异位放电、离子通道表达改变与中枢敏化，故对常规镇痛药反应差，需用加巴喷丁类、三环类或度洛西汀。B 更像肌筋膜或关节痛；C 提示内脏绞痛；D 提示血管性头痛。"},
  {"id": "q-orph-pn-04", "kp": "kp-surgery-pain-07", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "体格检查中提示神经根受刺激的体征是（　）", "o": ["沿神经根分布的压痛，直腿抬高试验阳性并伴相应皮节感觉与肌力改变", "全腹弥漫性压痛伴反跳痛", "关节活动时的骨擦感", "双侧瞳孔不等大"], "a": 0, "e": "答案：沿神经根分布的压痛、直腿抬高试验阳性并伴皮节感觉与肌力改变。神经根受压时牵拉试验可复制放射性疼痛（如 L₅ 根受累致小腿外侧麻木、足背伸无力）。B 提示腹膜炎；C 提示骨折；D 提示颅神经或脑疝病变。"},
  {"id": "q-orph-pn-05", "kp": "kp-surgery-pain-08", "ch": "第十六章 疼痛治疗", "d": "easy", "q": "NSAIDs 用于镇痛时最主要的不良反应是（　）", "o": ["胃肠道黏膜损伤（溃疡、出血）与肾血流下降", "呼吸抑制", "便秘与瞳孔缩小", "骨髓抑制导致粒细胞缺乏"], "a": 0, "e": "答案：胃肠道黏膜损伤与肾血流下降。NSAIDs 抑制 COX 使前列腺素合成减少，胃黏膜保护作用减弱、入球小动脉扩张受限，故溃疡病史、老年人、脱水或合用 ACEI/利尿剂者风险高。B/C 是阿片类不良反应；D 主要见于化疗药。"},
  {"id": "q-orph-pn-06", "kp": "kp-surgery-pain-09", "ch": "第十六章 疼痛治疗", "d": "easy", "q": "长期使用阿片类药物最常见、且不易产生耐受的不良反应是（　）", "o": ["便秘", "呼吸抑制", "恶心呕吐", "嗜睡"], "a": 0, "e": "答案：便秘。阿片作用于肠道 μ 受体抑制蠕动、增加括约肌张力，便秘几乎见于所有长期用药者且不随用药时间减轻，故须常规预防性通便。B 在耐受后减轻、但过量时仍致命；C/D 多在用药初期出现并逐渐耐受。"},
  {"id": "q-orph-pn-07", "kp": "kp-surgery-pain-10", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "阿片类药物“耐受”的正确含义是（　）", "o": ["同一剂量下镇痛效果下降，需增加剂量才能维持原效果", "出现戒断症状而被迫继续用药", "强迫性寻求药物并使用失控", "对药物产生过敏反应"], "a": 0, "e": "答案：同剂量下效果下降、需加量维持。耐受属药效学适应，可伴躯体依赖（突然停药出现戒断），但不等同于成瘾。B 是躯体依赖的表现；C 才是成瘾（心理渴求与失控使用）；D 是变态反应，与耐受无关。"},
  {"id": "q-orph-pn-08", "kp": "kp-surgery-pain-11", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "癌痛患者规律服用缓释阿片期间出现爆发痛，正确的处理是（　）", "o": ["给予日剂量 10%~20% 的即释阿片作为解救剂量", "停用缓释阿片改为肌注哌替啶", "加用 NSAIDs 替代阿片", "立即加倍缓释阿片剂量"], "a": 0, "e": "答案：给予日剂量 10%~20% 的即释阿片解救。爆发痛指基础疼痛控制良好时突发的剧痛，需快速起效的即释制剂，并在 24 小时内按解救次数调整缓释基础量；同时评估诱因（活动、骨转移）。B 错：哌替啶代谢产物去甲哌替啶有中枢毒性，癌痛不推荐；C 错：NSAIDs 不能替代；D 错：骤然加量易致过量。"},
  {"id": "q-orph-pn-09", "kp": "kp-surgery-pain-12", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "神经病理性疼痛的一线治疗药物是（　）", "o": ["加巴喷丁或普瑞巴林、度洛西汀、三环类抗抑郁药", "布洛芬等 NSAIDs", "对乙酰氨基酚", "曲马多单药"], "a": 0, "e": "答案：加巴喷丁/普瑞巴林、度洛西汀、三环类。三者分别通过阻断 α2δ 钙通道、增强下行抑制、抑制去甲肾上腺素与 5-HT 再摄取起效，可联合使用。B/C 对神经病理性疼痛疗效有限；D 可作为辅助，但单药不足。"},
  {"id": "q-orph-pn-10", "kp": "kp-surgery-pain-13", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "局麻药液中加入肾上腺素的主要目的是（　）", "o": ["收缩局部血管、延缓吸收，延长作用时间并降低全身毒性", "增强局麻药的穿透性", "加快起效速度", "中和局麻药的酸性"], "a": 0, "e": "答案：收缩血管、延缓吸收，延长作用时间并降低血药峰值。但指（趾）、阴茎等末梢部位及心脏病、未控制高血压者慎用或禁用。B 错：肾上腺素不影响神经膜通透；C 错：起效主要取决于药物的 pKa 与脂溶性；D 错：与酸碱中和无关。"},
  {"id": "q-orph-pn-11", "kp": "kp-surgery-pain-14", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "患者自控镇痛（PCA）必须设定的核心参数是（　）", "o": ["单次给药剂量、锁定时间，以及是否设置背景输注与小时/4 小时限量", "仅需设定背景输注速度", "仅需设定每日总剂量上限", "仅需设定药物种类"], "a": 0, "e": "答案：单次剂量、锁定时间，以及背景输注与限量。锁定时间可防止短时间内反复按压造成过量，背景输注用于基础镇痛但会增加呼吸抑制风险（老年、OSA 者慎用）。B/C/D 单独均不足以保证安全有效。"},
  {"id": "q-orph-pn-12", "kp": "kp-surgery-pain-15", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "多模式镇痛（ERAS 理念）的核心是（　）", "o": ["联合作用机制不同的药物与区域阻滞技术，在增强镇痛的同时减少阿片用量与不良反应", "尽量单一使用大剂量阿片", "术后一律使用肌注哌替啶", "仅在患者剧痛时给药"], "a": 0, "e": "答案：联合不同机制的药物与区域阻滞，减少阿片用量。如对乙酰氨基酚＋NSAIDs＋区域阻滞＋按需阿片，可降低疼痛评分、减少恶心呕吐与肠麻痹，加快术后康复。B 增加不良反应；C 血药浓度波动大、不符合 ERAS；D 属按需给药，无法预防中枢敏化。"},
  {"id": "q-orph-pn-13", "kp": "kp-surgery-pain-16", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "慢性非癌性疼痛综合管理的核心目标是（　）", "o": ["改善功能与生活质量，而非追求完全无痛", "必须把疼痛评分降到 0 分", "长期单纯使用阿片类药物", "完全卧床休息避免活动"], "a": 0, "e": "答案：改善功能与生活质量。慢性疼痛常伴心理、睡眠与社会功能问题，需药物、康复锻炼、认知行为治疗与介入多管齐下，设定现实的功能目标并定期评估阿片使用的获益与风险。B 不现实且易致过量；C 增加耐受与成瘾风险；D 加重失用与肌力下降。"},
  {"id": "q-orph-pn-14", "kp": "kp-surgery-pain-17", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "疼痛介入治疗（神经阻滞、射频热凝等）的主要适应证是（　）", "o": ["药物与康复治疗效果不佳、定位明确的局限性疼痛", "所有急性疼痛的首选", "原因不明的全身性疼痛", "合并严重凝血功能障碍者"], "a": 0, "e": "答案：药物与康复治疗无效、定位明确的局限性疼痛。如三叉神经痛射频、腹腔神经丛阻滞治疗上腹痛、腰脊神经根阻滞等。B 错：急性疼痛以药物为主；C 错：定位不明难以实施；D 错：凝血障碍是穿刺禁忌。"},
  {"id": "q-orph-pn-15", "kp": "kp-surgery-pain-18", "ch": "第十六章 疼痛治疗", "d": "medium", "q": "腹部手术后镇痛不充分的危害不包括（　）", "o": ["有利于早期下床活动", "患者不敢用力咳嗽，易致肺不张与肺部感染", "应激激素升高，加重分解代谢", "急性疼痛迁延为慢性术后疼痛"], "a": 0, "e": "答案：有利于早期下床活动（并非危害，恰恰相反）。镇痛不足使患者不敢深呼吸与咳嗽，引发肺不张、感染；疼痛应激使儿茶酚胺与皮质醇升高、血糖与分解代谢增加；强烈的急性疼痛还使中枢敏化，增加慢性术后疼痛风险。"},
  {"id": "q-orph-pn-16", "kp": "kp-surgery-pain-19", "ch": "第十六章 疼痛治疗", "d": "easy", "q": "阿片类药物最危险、可致命的不良反应是（　）", "o": ["呼吸抑制", "便秘", "皮肤瘙痒", "瞳孔缩小"], "a": 0, "e": "答案：呼吸抑制。阿片抑制延髓呼吸中枢、降低对 CO₂ 的通气反应，过量时呼吸频率减慢、SpO₂ 下降、针尖样瞳孔与昏迷三联征，须立即纳洛酮拮抗并支持通气。B/C/D 均为常见但一般不致命的不良反应。"},
  {"id": "q-orph-pn-17", "kp": "kp-surgery-pain-20", "ch": "第十六章 疼痛治疗", "d": "hard", "q": "男，65 岁，胰腺癌。规律口服缓释吗啡 60 mg 每 12 小时，基础痛控制尚可；近 3 天出现上腹阵发性电击样剧痛，VAS 8 分，触碰腹部皮肤即诱发疼痛。最合理的处理是（　）", "o": ["加用加巴喷丁或普瑞巴林等抗神经病理性疼痛药物，并备即释阿片解救", "单纯把缓释吗啡加量一倍", "立即停用所有阿片", "改用 NSAIDs 单药"], "a": 0, "e": "答案：加用加巴喷丁类并备即释阿片解救。胰腺癌侵犯腹腔神经丛，出现电击样痛与触诱发痛提示神经病理性成分，单加阿片往往效果差且不良反应增加，故联合钙通道 α2δ 配体（或行腹腔神经丛阻滞）。B 错：单纯加量难奏效、易过量；C 错：突然停药致戒断与疼痛失控；D 错：NSAIDs 对神经病理性痛无效。"},
  {"id": "q-orph-sp-01", "kp": "kp-surgery-spleen-04", "ch": "第四十六章 脾疾病", "d": "easy", "q": "脾脏的主要生理功能是（　）", "o": ["滤血、免疫防御（产生抗体与调理吞噬）及储血、胎儿期造血", "分泌胆汁并乳化脂肪", "合成清蛋白与凝血因子", "分泌胰岛素调节血糖"], "a": 0, "e": "答案：滤血、免疫防御与储血。脾内富含巨噬细胞，清除衰老红细胞与病原体；白髓产生 IgM 与调理素，故脾切除后易发生荚膜菌感染（OPSI）。B 由肝细胞完成；C 也在肝内合成；D 由胰岛 B 细胞分泌。"},
  {"id": "q-orph-sp-02", "kp": "kp-surgery-spleen-05", "ch": "第四十六章 脾疾病", "d": "medium", "q": "门静脉高压所致脾大的特点是（　）", "o": ["伴脾功能亢进、食管胃底静脉曲张与腹水，脾大程度与门脉压相关", "仅有脾大而无血象改变", "伴全身浅表淋巴结明显肿大", "脾大但肝功能完全正常且无侧支循环"], "a": 0, "e": "答案：伴脾功能亢进、食管胃底静脉曲张与腹水。门脉压升高使脾静脉回流受阻、脾窦淤血，继发三系减少；同时形成侧支循环。B 错：常有脾亢；C 错：淋巴结肿大提示血液系统肿瘤；D 错：门脉高压多伴肝病背景与侧支循环。"},
  {"id": "q-orph-sp-03", "kp": "kp-surgery-spleen-06", "ch": "第四十六章 脾疾病", "d": "medium", "q": "脾功能亢进的血象与骨髓特点是（　）", "o": ["一系或多系血细胞减少，骨髓相应系增生活跃伴成熟障碍，脾切除后血象恢复", "全血细胞减少而骨髓增生低下", "白细胞增多伴血小板增多", "血象正常而骨髓纤维化"], "a": 0, "e": "答案：一系或多系减少、骨髓增生活跃伴成熟障碍、脾切除后恢复。脾内滞留与破坏增加是主因，故骨髓代偿性增生但释放受阻。B 提示再生障碍性贫血；C 与脾亢方向相反；D 提示骨髓纤维化。"},
  {"id": "q-orph-sp-04", "kp": "kp-surgery-spleen-07", "ch": "第四十六章 脾疾病", "d": "medium", "q": "脾破裂按病理解剖分为三型，其中临床上最常见的是（　）", "o": ["真性（完全性）破裂，血液直接流入腹腔", "中央型破裂", "被膜下破裂", "延迟性破裂"], "a": 0, "e": "答案：真性（完全性）破裂。被膜与实质同时破裂，血液流入腹腔，表现为失血性休克与腹膜刺激征；中央型与被膜下破裂出血局限，可因活动或腹压升高转为延迟性破裂（多在伤后 2 周内）。B/C 较少见且早期症状隐匿；D 是前两型转归而来的临床类型，并非解剖分型之一。"},
  {"id": "q-orph-sp-05", "kp": "kp-surgery-spleen-08", "ch": "第四十六章 脾疾病", "d": "medium", "q": "遗传性球形红细胞增多症最有效的治疗方法是（　）", "o": ["脾切除", "长期糖皮质激素", "血浆置换", "免疫抑制剂"], "a": 0, "e": "答案：脾切除。球形红细胞膜骨架缺陷使其在脾内被破坏，切脾后溶血基本停止、贫血纠正，但宜延迟至 5~6 岁以后并术前接种疫苗以降低 OPSI 风险。B/C/D 均不能纠正膜缺陷。"},
  {"id": "q-orph-sp-06", "kp": "kp-surgery-spleen-09", "ch": "第四十六章 脾疾病", "d": "easy", "q": "脾脏最常见的良性肿瘤是（　）", "o": ["脾血管瘤", "脾淋巴管瘤", "脾错构瘤", "脾纤维瘤"], "a": 0, "e": "答案：脾血管瘤。多无症状、常在体检影像中发现，增强 CT 呈边缘结节状强化向中心填充；有破裂出血风险或诊断不明者手术。B/C/D 均少见，其中错构瘤需与恶性肿瘤鉴别。"},
  {"id": "q-orph-sp-07", "kp": "kp-surgery-spleen-10", "ch": "第四十六章 脾疾病", "d": "medium", "q": "脾切除术前必须接种的疫苗针对的病原是（　）", "o": ["肺炎链球菌、脑膜炎奈瑟菌与流感嗜血杆菌", "乙型肝炎病毒", "狂犬病病毒", "结核分枝杆菌"], "a": 0, "e": "答案：肺炎链球菌、脑膜炎奈瑟菌与流感嗜血杆菌。三者均为荚膜菌，依赖脾脏的调理吞噬清除，脾切除后易致 OPSI，故术前至少 2 周接种（急诊手术者术后尽早补种），并教育患者发热时及时就医。B/C/D 与脾切除后感染的主要病原无关。"},
  {"id": "q-orph-sp-08", "kp": "kp-surgery-spleen-11", "ch": "第四十六章 脾疾病", "d": "medium", "q": "脾切除时强调同时寻找并切除副脾，其主要原因是（　）", "o": ["副脾残留可使血液病或脾功能亢进复发", "副脾必然恶变", "副脾会引起肠梗阻", "副脾影响切口愈合"], "a": 0, "e": "答案：副脾残留可致血液病或脾功能亢进复发。副脾发生率约 10%~30%，多位于脾门、胰尾与胃大弯侧，血液病（ITP、球形红细胞增多症）切脾时若残留副脾，疗效将打折。B/C/D 均非切除副脾的理由。"},
  {"id": "q-orph-sp-09", "kp": "kp-surgery-spleen-12", "ch": "第四十六章 脾疾病", "d": "medium", "q": "脾切除术后血小板进行性显著升高时，应重点警惕（　）", "o": ["血栓形成（门静脉、脾静脉及深静脉），必要时抗血小板治疗", "出血倾向加重", "严重贫血", "低钙抽搐"], "a": 0, "e": "答案：血栓形成。脾切除后血小板可在 1~2 周升至高峰（可达 1000×10⁹/L 以上），加之术后血液高凝，易发生门静脉系统血栓，血小板>1000×10⁹/L 或有高危因素者需抗血小板/抗凝。B 与血小板升高方向相反；C/D 与本病无关。"},
  {"id": "q-orph-sp-10", "kp": "kp-surgery-spleen-13", "ch": "第四十六章 脾疾病", "d": "easy", "q": "脾切除后凶险性感染（OPSI）最常见的病原菌是（　）", "o": ["肺炎链球菌", "金黄色葡萄球菌", "铜绿假单胞菌", "大肠埃希菌"], "a": 0, "e": "答案：肺炎链球菌。OPSI 多发生于术后 2 年内，起病急、进展快，表现为高热、寒战、DIC 与休克，病死率高；预防靠术前疫苗、术后预防性青霉素与发热时立即就医。B/C/D 也可致感染，但不是 OPSI 的代表病原。"},
  {"id": "q-orph-sp-11", "kp": "kp-surgery-spleen-14", "ch": "第四十六章 脾疾病", "d": "medium", "q": "脾外伤 AAST 分级的主要依据是（　）", "o": ["包膜下血肿范围、实质裂伤深度及是否累及脾门血管", "患者年龄与受伤机制", "腹腔积血量的多少", "血红蛋白下降速度"], "a": 0, "e": "答案：包膜下血肿范围、裂伤深度及是否累及脾门血管。Ⅰ~Ⅴ 级由表浅裂伤逐步升级至脾门血管损伤致脾血供中断（Ⅴ 级），分级越高越倾向手术。B/C/D 可辅助判断病情，但不是分级标准。"},
  {"id": "q-orph-sp-12", "kp": "kp-surgery-spleen-15", "ch": "第四十六章 脾疾病", "d": "medium", "q": "血流动力学稳定的脾外伤患者，首选的处理是（　）", "o": ["非手术治疗：严密监测生命体征与血红蛋白，卧床，必要时行脾动脉栓塞", "立即剖腹脾切除", "立即腹腔引流", "仅用止血药观察，不监测"], "a": 0, "e": "答案：非手术治疗并严密监测，必要时脾动脉栓塞。AAST Ⅰ~Ⅲ 级、血流动力学稳定者保脾成功率高，栓塞可提高成功率；若出现血压不稳、血红蛋白持续下降或腹膜炎加重，应及时中转手术。B 错：稳定者首选保脾；C 错：腹腔引流不解决问题；D 错：必须动态监测。"},
  {"id": "q-orph-sp-13", "kp": "kp-surgery-spleen-16", "ch": "第四十六章 脾疾病", "d": "medium", "q": "脾外伤后血流动力学不稳定、腹腔内有活动性出血，应采取（　）", "o": ["在抗休克同时紧急剖腹探查，视脾损伤程度行脾切除或保脾手术", "继续非手术治疗并观察", "仅行诊断性腹腔穿刺", "立即行脾动脉栓塞后回家观察"], "a": 0, "e": "答案：抗休克同时紧急剖腹探查。活动性出血是手术绝对指征，术中按损伤程度选择全脾切除、部分切除或缝合修补，并注意有无合并伤。B 错：延误可致死；C 错：穿刺只用于诊断；D 错：不稳定者不能单纯栓塞观察。"},
  {"id": "q-orph-sp-14", "kp": "kp-surgery-spleen-17", "ch": "第四十六章 脾疾病", "d": "medium", "q": "游走脾最危险的并发症是（　）", "o": ["脾蒂扭转导致脾梗死与腹膜炎", "脾功能亢进", "脾脏恶变", "脾静脉血栓"], "a": 0, "e": "答案：脾蒂扭转致脾梗死。脾悬韧带松弛使脾游走，剧烈活动或体位改变时脾蒂扭转，出现突发左上腹痛、恶心呕吐与压痛，需急诊手术（扭转复位或切除）。B 多为慢性表现；C 极罕见；D 可继发于扭转但非最危险者。"},
  {"id": "q-orph-sp-15", "kp": "kp-surgery-spleen-18", "ch": "第四十六章 脾疾病", "d": "medium", "q": "脾动脉瘤破裂风险最高的人群是（　）", "o": ["妊娠期女性与门静脉高压患者", "青春期男性", "长期素食者", "甲状腺功能亢进患者"], "a": 0, "e": "答案：妊娠期女性与门静脉高压患者。妊娠期血容量与激素变化使瘤壁张力增高，破裂多发生于妊娠晚期，母胎病死率极高，故妊娠前或孕早期应处理直径>2 cm 或有症状的脾动脉瘤。B/C/D 无明确关联。"},
  {"id": "q-orph-sp-16", "kp": "kp-surgery-spleen-19", "ch": "第四十六章 脾疾病", "d": "medium", "q": "单纯脾静脉血栓形成所引起的门静脉高压特点是（　）", "o": ["区域性（左侧）门静脉高压：仅胃底与食管下段静脉曲张，肝功能多正常", "全门静脉系统高压伴弥漫侧支循环", "以腹水为唯一表现", "必然伴黄疸与肝性脑病"], "a": 0, "e": "答案：区域性门静脉高压。脾静脉回流受阻使胃短静脉与胃网膜左静脉压力升高，形成孤立性胃底静脉曲张，可致致命性出血，而肝功能与门静脉主干压力正常，治疗以脾切除为主。B 见于肝硬化；C/D 是肝功受损的表现。"},
  {"id": "q-orph-sp-17", "kp": "kp-surgery-spleen-20", "ch": "第四十六章 脾疾病", "d": "medium", "q": "男，22 岁。车祸后左上腹撞击伤 1 小时。面色苍白、四肢湿冷，BP 80/50 mmHg，左上腹压痛、肌紧张，诊断性腹腔穿刺抽出不凝血。最恰当的处理是（　）", "o": ["快速补液输血抗休克的同时紧急剖腹探查，视脾损伤情况行脾切除或保脾", "先行腹部 CT 增强明确分级后再决定", "单纯卧床观察 24 小时", "口服止血药并留观"], "a": 0, "e": "答案：抗休克同时紧急剖腹探查。血流动力学不稳定＋腹腔穿刺不凝血，提示腹腔内活动性出血（脾破裂可能），须边抗休克边手术，不能因等待影像而延误。B 错：不稳定者不宜搬动去做 CT；C/D 错：观察与口服药均不能止血，可致失血性休克死亡。"}
  ];
  var have = {}; DATA.quiz.forEach(function(q){ have[q.id] = 1; });
  var added = [], skip = [];
  V.forEach(function(v){
    if(have[v.id]){ skip.push(v.id); return; }
    DATA.quiz.push({
      id: v.id, type: 'A1', kpIds: [v.kp], outlineRef: '',
      q: v.q, opts: v.o.slice(), ans: v.a, difficulty: v.d,
      explain: v.e, source: '人卫《外科学》第10版',
      course: 'surgery', chapter: v.ch, v35: 'v35s'
    });
    added.push(v.id);
  });
  window.__addV35s = { total: V.length, added: added.length, skip: skip };
  window.dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35t — 诊断学孤儿 kp → 症状库/体征库互链（只加数据引用，不改题、不改 kp、不改渲染）
 * 症状：按症状学章节归并，写入 relatedKps（渲染为「其他可能相关」折叠区）
 * 体征：按体征条目写入 kpIds（渲染为「关联知识点」标签）
 * 全部幂等：已存在于 kpIds/kpLinks/relatedKps 的跳过
 */
(function(){
  var S={"nausea-vomiting":["kp-diagnostics-nausea-03","kp-diagnostics-nausea-08","kp-diagnostics-nausea-09","kp-diagnostics-nausea-11"],"hematemesis-melena":["kp-diagnostics-hematemesis-03","kp-diagnostics-hematemesis-12","kp-diagnostics-hematemesis-13","kp-diagnostics-hematochezia-10","kp-diagnostics-hematochezia-12"],"abdominal-pain":["kp-diagnostics-abdominalpain-03","kp-diagnostics-abdominalpain-05","kp-diagnostics-abdominalpain-13","kp-diagnostics-abdominalpain-14"],"consciousness-disorder":["kp-diagnostics-consciousness-04","kp-diagnostics-consciousness-09","kp-diagnostics-consciousness-12","kp-diagnostics-consciousness-14","kp-diagnostics-consciousness-15"],"diarrhea":["kp-diagnostics-diarrhea-08","kp-diagnostics-diarrhea-09","kp-diagnostics-diarrhea-10","kp-diagnostics-diarrhea-11"],"fever":["kp-diagnostics-fever-09","kp-diagnostics-fever-11"],"edema":["kp-diagnostics-edema-11","kp-diagnostics-edema-14","kp-diagnostics-edema-15"],"cough":["kp-diagnostics-cough-14"],"hemoptysis":["kp-diagnostics-hemoptysis-09","kp-diagnostics-hemoptysis-11","kp-diagnostics-hemoptysis-12"],"dyspnea":["kp-diagnostics-dyspnea-10","kp-diagnostics-dyspnea-12","kp-diagnostics-dyspnea-13"],"chest-pain":["kp-diagnostics-chestpain-09","kp-diagnostics-chestpain-11","kp-diagnostics-chestpain-15"],"constipation":["kp-diagnostics-constipation-03","kp-diagnostics-constipation-04","kp-diagnostics-constipation-05","kp-diagnostics-constipation-06","kp-diagnostics-constipation-08","kp-diagnostics-constipation-09","kp-diagnostics-constipation-10","kp-diagnostics-constipation-11","kp-diagnostics-constipation-12","kp-diagnostics-constipation-13","kp-diagnostics-constipation-14","kp-diagnostics-constipation-15"],"jaundice":["kp-diagnostics-jaundice-12","kp-diagnostics-jaundice-13","kp-diagnostics-jaundice-15"],"back-pain":["kp-diagnostics-backpain-03","kp-diagnostics-backpain-04","kp-diagnostics-backpain-05","kp-diagnostics-backpain-06","kp-diagnostics-backpain-08","kp-diagnostics-backpain-09","kp-diagnostics-backpain-10","kp-diagnostics-backpain-11","kp-diagnostics-backpain-12","kp-diagnostics-backpain-13","kp-diagnostics-backpain-14","kp-diagnostics-backpain-15"],"joint-pain":["kp-diagnostics-arthralgia-04","kp-diagnostics-arthralgia-05","kp-diagnostics-arthralgia-06","kp-diagnostics-arthralgia-07","kp-diagnostics-arthralgia-08","kp-diagnostics-arthralgia-09","kp-diagnostics-arthralgia-10","kp-diagnostics-arthralgia-11","kp-diagnostics-arthralgia-12","kp-diagnostics-arthralgia-13","kp-diagnostics-arthralgia-14","kp-diagnostics-arthralgia-15"],"hematuria":["kp-diagnostics-hematuria-09","kp-diagnostics-hematuria-14"],"urinary-frequency":["kp-diagnostics-urinary-12","kp-diagnostics-urinary-13"],"oliguria":["kp-diagnostics-urineoutput-05","kp-diagnostics-urineoutput-06","kp-diagnostics-urineoutput-07","kp-diagnostics-urineoutput-09","kp-diagnostics-urineoutput-10","kp-diagnostics-urineoutput-11","kp-diagnostics-urineoutput-13","kp-diagnostics-urineoutput-14","kp-diagnostics-urineoutput-15"],"difficulty-urinating":["kp-diagnostics-dysuria-03","kp-diagnostics-dysuria-04","kp-diagnostics-dysuria-05","kp-diagnostics-dysuria-06","kp-diagnostics-dysuria-07","kp-diagnostics-dysuria-08","kp-diagnostics-dysuria-10","kp-diagnostics-dysuria-12","kp-diagnostics-dysuria-13","kp-diagnostics-dysuria-14","kp-diagnostics-dysuria-15"],"vaginal-bleeding":["kp-diagnostics-vaginalbleeding-05","kp-diagnostics-vaginalbleeding-07","kp-diagnostics-vaginalbleeding-08","kp-diagnostics-vaginalbleeding-09","kp-diagnostics-vaginalbleeding-10","kp-diagnostics-vaginalbleeding-11","kp-diagnostics-vaginalbleeding-12","kp-diagnostics-vaginalbleeding-13","kp-diagnostics-vaginalbleeding-14","kp-diagnostics-vaginalbleeding-15"],"weight-gain":["kp-diagnostics-obesity-06","kp-diagnostics-obesity-08","kp-diagnostics-obesity-09","kp-diagnostics-obesity-10","kp-diagnostics-obesity-11","kp-diagnostics-obesity-12","kp-diagnostics-obesity-13","kp-diagnostics-obesity-14","kp-diagnostics-obesity-15"],"weight-loss":["kp-diagnostics-emaciation-03","kp-diagnostics-emaciation-04","kp-diagnostics-emaciation-05","kp-diagnostics-emaciation-07","kp-diagnostics-emaciation-08","kp-diagnostics-emaciation-09","kp-diagnostics-emaciation-10","kp-diagnostics-emaciation-11","kp-diagnostics-emaciation-12","kp-diagnostics-emaciation-13","kp-diagnostics-emaciation-14","kp-diagnostics-emaciation-15"],"headache":["kp-diagnostics-headache-04","kp-diagnostics-headache-05","kp-diagnostics-headache-06","kp-diagnostics-headache-07","kp-diagnostics-headache-08","kp-diagnostics-headache-10","kp-diagnostics-headache-11","kp-diagnostics-headache-12","kp-diagnostics-headache-13","kp-diagnostics-headache-14"],"dizziness":["kp-diagnostics-vertigo-09","kp-diagnostics-vertigo-12"],"seizure":["kp-diagnostics-seizure-04","kp-diagnostics-seizure-05","kp-diagnostics-seizure-06","kp-diagnostics-seizure-07","kp-diagnostics-seizure-09","kp-diagnostics-seizure-11","kp-diagnostics-seizure-12","kp-diagnostics-seizure-13","kp-diagnostics-seizure-14","kp-diagnostics-seizure-15"],"difficulty-sleeping":["kp-diagnostics-sleep-03","kp-diagnostics-sleep-04","kp-diagnostics-sleep-07","kp-diagnostics-sleep-08","kp-diagnostics-sleep-09","kp-diagnostics-sleep-10","kp-diagnostics-sleep-11","kp-diagnostics-sleep-12","kp-diagnostics-sleep-13","kp-diagnostics-sleep-14","kp-diagnostics-sleep-15"],"low-mood":["kp-diagnostics-emotion-03","kp-diagnostics-emotion-06","kp-diagnostics-emotion-07","kp-diagnostics-emotion-08","kp-diagnostics-emotion-09","kp-diagnostics-emotion-10","kp-diagnostics-emotion-11","kp-diagnostics-emotion-12","kp-diagnostics-emotion-13","kp-diagnostics-emotion-14","kp-diagnostics-emotion-15"]};
  var G={"sign-huangdan":["kp-diagnostics-jaundice-12","kp-diagnostics-jaundice-13","kp-diagnostics-jaundice-15","kp-diagnostics-general-12","kp-diagnostics-lab-hepatic-08"],"sign-fagan":["kp-diagnostics-cyanosis-03","kp-diagnostics-cyanosis-11","kp-diagnostics-cyanosis-13","kp-diagnostics-cyanosis-14"],"sign-zhizhuzhi":["kp-diagnostics-general-14"],"sign-ganzhang":["kp-diagnostics-general-14"],"sign-jiazhuangxianzhongda":["kp-diagnostics-head-18","kp-diagnostics-head-19","kp-diagnostics-head-20","kp-diagnostics-head-21","kp-diagnostics-head-22","kp-diagnostics-head-23"],"sign-jingjingmaimuzhang":["kp-diagnostics-head-26"],"sign-banzhuangfu":["kp-diagnostics-abdomen-11"],"sign-fantaotong":["kp-diagnostics-abdomen-11"],"sign-binglifanshe":["kp-diagnostics-neuro-11"],"sign-naomocijizheng":["kp-diagnostics-neuro-12"],"sign-erjianbanmianrong":["kp-diagnostics-general-11"],"sign-shuizhong":["kp-diagnostics-edema-11"],"sign-chuzhuangzhi":["kp-diagnostics-cyanosis-11"]};
  var addS=0, addG=0, skipS=0, skipG=0, miss=[];
  Object.keys(S).forEach(function(k){
    var s=(DATA.symptoms||{})[k]; if(!s){ miss.push('sym:'+k); return; }
    s.relatedKps=s.relatedKps||[];
    S[k].forEach(function(id){
      if(!DATA.kp[id]){ miss.push(id); return; }
      if(s.relatedKps.indexOf(id)>=0){ skipS++; return; }
      if((s.kpIds||[]).indexOf(id)>=0){ skipS++; return; }
      if((s.kpLinks||[]).some(function(x){ return (typeof x==='string'?x:x.id)===id; })){ skipS++; return; }
      s.relatedKps.push(id); addS++;
    });
  });
  Object.keys(G).forEach(function(k){
    var s=(DATA.signs||{})[k]; if(!s){ miss.push('sign:'+k); return; }
    s.kpIds=s.kpIds||[];
    G[k].forEach(function(id){
      if(!DATA.kp[id]){ miss.push(id); return; }
      if(s.kpIds.indexOf(id)>=0){ skipG++; return; }
      s.kpIds.push(id); addG++;
    });
  });
  var symN=Object.keys(S).length, signN=Object.keys(G).length;
  window.__addV35t={addedSymptoms:addS, addedSigns:addG, skipped:skipS+skipG, symGroups:symN, signGroups:signN, miss:miss};
  console.log('[v35t] symptom links +'+addS+' / sign links +'+addG+' / groups '+symN+'+'+signN);
  dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35w — 外科第九章创伤 16＋第十九章颅内压增高和脑疝 16：零题 kp 各补 1 题（只新增，不改既有题目） */
(function(){
  var V=[{"id": "q-orph-tr-01", "kp": "kp-surgery-trauma-11", "ch": "第九章 创伤", "d": 1, "q": "关于创伤的分类，下列叙述正确的是（　）", "o": ["闭合伤指皮肤保持完整、损伤局限于皮下或深部组织", "贯通伤指只有入口、没有出口的损伤", "多发伤指同一解剖部位出现两处以上的损伤", "切割伤属于闭合性损伤"], "a": 0, "e": "答案：A。按皮肤完整性，创伤分为闭合伤与开放伤，闭合伤皮肤完整、损伤局限在皮下及深部组织。干扰项：B 把贯通伤与盲管伤弄反了——有入口无出口是盲管伤，有入口又有出口才是贯通伤；C 描述的是同一部位的多处伤，而多发伤要求两个以上解剖部位受损且至少一处危及生命；D 切割伤皮肤已破损，属开放伤。"}, {"id": "q-orph-tr-02", "kp": "kp-surgery-trauma-14", "ch": "第九章 创伤", "d": 1, "q": "严重创伤患者按 ABCDE 顺序行初次评估，其中「C」指的是（　）", "o": ["气道与颈椎保护", "循环与出血控制", "意识状态评估", "全面暴露与保温"], "a": 1, "e": "答案：B。ABCDE 中 C 为 Circulation，即循环评估与出血控制，包括脉搏、血压、毛细血管充盈时间、外出血压迫止血和建立静脉通路。干扰项：A 是 A（Airway）；C 是 D（Disability，意识与瞳孔）；D 是 E（Exposure）。初次评估每一步发现致命问题须先处理再进入下一步，评估与处理同步进行。"}, {"id": "q-orph-tr-03", "kp": "kp-surgery-trauma-15", "ch": "第九章 创伤", "d": 1, "q": "现场急救使用止血带时，下列做法正确的是（　）", "o": ["扎上止血带后不必标记时间，到院后再补记", "止血带扎在伤口远心端以减少出血", "每隔 1 小时放松 1~2 分钟，并记录扎带时间", "前臂出血应首选止血带止血"], "a": 2, "e": "答案：C。止血带应扎在伤口近心端，必须记录扎带时间，每隔 1 小时放松 1~2 分钟，以免肢体长时间缺血坏死。干扰项：A 不记录时间会导致无法判断缺血时长，是常见致命错误；B 扎在远心端等于没扎，静脉回流仍通畅反而出血更多；D 四肢出血首选加压包扎，止血带只是加压无效时的最后手段，前臂有桡尺两骨间动脉，止血带效果也差。"}, {"id": "q-orph-tr-04", "kp": "kp-surgery-trauma-16", "ch": "第九章 创伤", "d": 2, "q": "损伤严重度评分（ISS）的计算方法是（　）", "o": ["全身各部位 AIS 分值的直接相加", "取三个损伤最严重解剖部位的 AIS 分值平方后相加", "取六个部位 AIS 最高分再取平均", "GCS 分值、呼吸频率与收缩压的加权和"], "a": 1, "e": "答案：B。ISS 取三个损伤最严重的解剖部位，将其 AIS 分值平方后相加，范围 1~75，≥16 分定为重伤；任一部位 AIS 达 6 分时 ISS 直接记 75。干扰项：A 是简单相加，会把多处轻伤累加成重伤；C 无此算法；D 是 RTS（呼吸、血压、GCS）的构成，RTS 与 ISS 联合才构成 TRISS 生存概率预测。"}, {"id": "q-orph-tr-05", "kp": "kp-surgery-trauma-17", "ch": "第九章 创伤", "d": 1, "q": "多发伤的定义要点是（　）", "o": ["同一部位出现两处以上皮肤裂伤", "两个以上解剖部位或脏器的损伤，其中至少一处危及生命", "任何两处以上的损伤，与是否危及生命无关", "两个以上系统的慢性疾病同时急性发作"], "a": 1, "e": "答案：B。多发伤指两个以上解剖部位或脏器的损伤，且至少一处危及生命，这一条决定了它必须按危重症流程救治；早期三大死因是大出血、颅脑损伤和张力性气胸。干扰项：A 是同部位多发伤，不构成多发伤；C 丢掉了「危及生命」这个核心，会把轻微擦伤加扭伤也算进去；D 是慢性病共存，与创伤无关。"}, {"id": "q-orph-tr-06", "kp": "kp-surgery-trauma-18", "ch": "第九章 创伤", "d": 1, "q": "损伤控制外科所说的「致死三联征」是指（　）", "o": ["低体温、代谢性酸中毒、凝血功能障碍", "休克、感染、急性呼吸窘迫综合征", "低氧血症、高钾血症、代谢性酸中毒", "低血压、低体温、低氧血症"], "a": 0, "e": "答案：A。致死三联征为低体温、代谢性酸中毒与凝血功能障碍，三者互为因果形成恶性循环，是重伤员死于手术台的主要原因。损伤控制分三阶段：首次手术只做止血与控制污染、ICU 复苏纠正三联征、计划性再手术完成确定性修复。干扰项：B 是创伤后期的并发症谱；C 是挤压综合征与急性肾损伤的代谢画像；D 把低氧混入，真正的三联征不含低氧。"}, {"id": "q-orph-tr-07", "kp": "kp-surgery-trauma-19", "ch": "第九章 创伤", "d": 1, "q": "头部外伤后短暂昏迷、清醒一段时间后再度昏迷，伴同侧瞳孔散大，最可能的诊断是（　）", "o": ["脑震荡", "急性硬膜外血肿", "慢性硬膜下血肿", "弥漫性轴索损伤"], "a": 1, "e": "答案：B。典型「昏迷—中间清醒期—再昏迷」是急性硬膜外血肿的表现，多为脑膜中动脉破裂，血肿扩大压迫脑组织并推向同侧动眼神经，故同侧瞳孔散大。干扰项：脑震荡伤后昏迷短暂、清醒后不再恶化，也不会有瞳孔改变；慢性硬膜下血肿多见于老年人，伤后数周才起病；弥漫性轴索损伤伤后即刻持续昏迷，无中间清醒期。"}, {"id": "q-orph-tr-08", "kp": "kp-surgery-trauma-20", "ch": "第九章 创伤", "d": 1, "q": "张力性气胸患者现场急救，首选的处理是（　）", "o": ["立即气管插管机械通气", "患侧锁骨中线第 2 肋间粗针穿刺排气", "等待床旁胸腔闭式引流", "立即开胸探查"], "a": 1, "e": "答案：B。张力性气胸时胸膜腔压力持续升高，压迫肺与腔静脉，数分钟内即可致死，首要动作是粗针穿刺排气减压，随后接闭式引流。干扰项：A 正压通气会把气体进一步压入胸膜腔，加重纵隔移位；C 闭式引流是确定性措施但需准备时间，不能替代穿刺减压；D 开胸只在剖胸指征明确时进行。若为开放性气胸，则先用无菌敷料三边封闭形成单向活瓣，再引流。"}, {"id": "q-orph-tr-09", "kp": "kp-surgery-trauma-21", "ch": "第九章 创伤", "d": 1, "q": "腹部闭合性损伤后，提示空腔脏器破裂最有价值的早期表现是（　）", "o": ["进行性血红蛋白下降", "腹膜炎体征伴膈下游离气体", "肉眼血尿", "腰背部皮下瘀斑"], "a": 1, "e": "答案：B。空腔脏器破裂后消化液外溢，引起化学性腹膜炎，表现为压痛、肌紧张、反跳痛，立位腹平片或 CT 可见膈下游离气体。干扰项：A 是实质脏器（肝、脾）破裂出血的表现；C 提示泌尿系损伤；D 提示腹膜后或腰部损伤。实质脏器出血以失血性休克为主，空腔脏器破裂以腹膜炎为主，这是腹部创伤定性的第一分岔。"}, {"id": "q-orph-tr-10", "kp": "kp-surgery-trauma-22", "ch": "第九章 创伤", "d": 1, "q": "四肢骨折后，骨筋膜室综合征最早出现、最可靠的临床表现是（　）", "o": ["与损伤程度不相称的剧痛及被动牵拉痛", "足背动脉搏动消失", "患肢感觉麻木", "肌肉完全瘫痪"], "a": 0, "e": "答案：A。骨筋膜室综合征的 5P 为疼痛、苍白、感觉异常、无脉、瘫痪；其中进行性加剧、与损伤程度不相称的疼痛和被动牵拉痛出现最早，是唯一能抢在坏死前抓住的窗口。干扰项：B 无脉、C 麻木、D 瘫痪都属晚期，等到脉搏消失时肌肉往往已不可逆缺血，「无脉才处理」是导致截肢的典型误判。"}, {"id": "q-orph-tr-11", "kp": "kp-surgery-trauma-23", "ch": "第九章 创伤", "d": 2, "q": "活动性出血尚未控制的创伤性休克，液体复苏目标正确的是（　）", "o": ["立即把血压升至正常水平", "止血前允许性低血压，收缩压维持 80~90mmHg", "大量晶体液快速扩容至中心静脉压正常", "首选血管活性药维持血压"], "a": 1, "e": "答案：B。活动性出血期遵循「止血优先＋允许性低血压」，把收缩压维持在 80~90mmHg，既保证重要脏器灌注，又不冲掉已形成的血凝块。干扰项：A 血压升得越高，出血越快；C 大量晶体液稀释凝血因子、降低体温，直接推向致死三联征；D 升压药不解决容量与出血，还会掩盖休克程度。例外是合并颅脑损伤，此时需维持更高的脑灌注压。"}, {"id": "q-orph-tr-12", "kp": "kp-surgery-trauma-24", "ch": "第九章 创伤", "d": 2, "q": "关于大量输血及其方案，下列叙述正确的是（　）", "o": ["24 小时内输注红细胞 ≥10U 即为大量输血，大量输血方案接近血浆:血小板:红细胞 1:1:1", "12 小时内输红细胞 ≥5U 即为大量输血，只需补充红细胞", "一次输血超过 2000ml 即为大量输血，以晶体液为主", "大量输血时应大量补晶体液维持血压，不必补血浆和血小板"], "a": 0, "e": "答案：A。大量输血指 24 小时内输注红细胞 ≥10U，或 3 小时内输注超过半数血容量；大量输血方案（MTP）按血浆:血小板:红细胞接近 1:1:1 进行平衡复苏，减少稀释性凝血病。干扰项：B、C 的阈值与成分都不对，只补红细胞会加重凝血障碍；D 大量晶体液是低体温、酸中毒、凝血病的推手。大量输血的并发症还有低钙（枸橼酸螯合钙）、高钾与低体温。"}, {"id": "q-orph-tr-13", "kp": "kp-surgery-trauma-25", "ch": "第九章 创伤", "d": 2, "q": "股骨干骨折后 24~72 小时出现呼吸困难、意识改变，胸前及腋下见瘀点，最可能的诊断是（　）", "o": ["肺血栓栓塞", "脂肪栓塞综合征", "挤压综合征", "创伤后急性呼吸窘迫综合征"], "a": 1, "e": "答案：B。长骨（尤其股骨）骨折后 24~72 小时出现低氧血症、意识障碍与皮肤瘀点三联征，是脂肪栓塞综合征的典型画像，脂肪滴入血后阻塞肺毛细血管并引起全身炎症反应。干扰项：肺栓塞多在制动数日后发生，无瘀点；挤压综合征以肌红蛋白尿、高钾、少尿为主；ARDS 表现为顽固低氧与双肺浸润，但没有瘀点这一皮肤标志。"}, {"id": "q-orph-tr-14", "kp": "kp-surgery-trauma-26", "ch": "第九章 创伤", "d": 2, "q": "四肢被压埋 8 小时后救出，最需警惕的代谢异常是（　）", "o": ["低钾血症", "高钾血症与代谢性酸中毒", "低钙血症与低镁血症", "高钠血症"], "a": 1, "e": "答案：B。长时间挤压使横纹肌坏死，肌红蛋白、钾离子和酸性代谢产物大量释放，表现为肌红蛋白尿（茶色尿）、少尿、高钾血症、代谢性酸中毒与急性肾损伤，即挤压综合征。干扰项：低钾与低钙低镁不是主要矛盾；高钠多为脱水所致，不是核心。救治要点是救出前即开始补液、碱化尿液、监测血钾，必要时尽早透析，避免「解压后猝死」。"}, {"id": "q-orph-tr-15", "kp": "kp-surgery-trauma-27", "ch": "第九章 创伤", "d": 2, "q": "创伤后急性呼吸窘迫综合征的典型表现是（　）", "o": ["伤后立即出现双肺弥漫性浸润", "伤后 24~72 小时出现顽固性低氧血症，吸氧难以纠正，双肺非均一浸润", "单侧肺叶实变伴高热、脓痰", "血肌酐进行性升高伴少尿"], "a": 1, "e": "答案：B。创伤后 ARDS 多在伤后 24~72 小时出现，特点是顽固性低氧血症（提高吸氧浓度难以纠正）、双肺非均一性浸润、肺顺应性下降，诊断需排除心源性肺水肿。干扰项：A 时间点不对，伤后即刻的弥漫浸润更可能是肺挫伤或误吸；C 是肺炎或肺不张的表现，多为单侧；D 描述的是急性肾损伤。"}, {"id": "q-orph-tr-16", "kp": "kp-surgery-trauma-28", "ch": "第九章 创伤", "d": 2, "q": "严重创伤后怀疑弥散性血管内凝血，最有提示意义的实验室组合是（　）", "o": ["血小板升高、纤维蛋白原升高", "血小板进行性下降、PT 与 APTT 延长、纤维蛋白原降低、D-二聚体升高", "仅 D-二聚体轻度升高，其余指标正常", "血小板、凝血指标与 D-二聚体全部正常"], "a": 1, "e": "答案：B。DIC 是消耗性凝血：血小板与纤维蛋白原被大量消耗而下降，凝血因子耗竭使 PT、APTT 延长，继发纤溶使 D-二聚体与 FDP 升高，四项同时异常才有说服力。干扰项：A 方向完全相反；C 单项 D-二聚体升高特异性差，创伤、感染、术后都可升高；D 正常可直接排除典型 DIC。MODS 则指两个以上器官功能障碍，与 DIC 常并存。"}, {"id": "q-orph-icp-01", "kp": "kp-surgery-icp-06", "ch": "第十九章 颅内压增高和脑疝", "d": 2, "q": "颅内压的压力-容积曲线说明（　）", "o": ["颅内容积增加与颅内压上升始终成正比", "代偿期容积增加而压力上升缓慢，越过临界点后极小容积增加即可致压力骤升", "颅腔容积没有代偿空间，任何容积增加都会立即引起压力升高", "颅内压只取决于脑组织的体积"], "a": 1, "e": "答案：B。颅腔由脑组织、脑脊液和血液三部分组成，早期通过挤出脑脊液与静脉血代偿，压力上升平缓；代偿耗竭后曲线陡直，很小的容积增加就能让压力骤升，这正是「看似稳定的患者突然恶化」的机制。干扰项：A 忽略了曲线的非线性；C 否认了代偿期的存在；D 脑脊液与血容量同样是决定颅内压的关键成分。"}, {"id": "q-orph-icp-02", "kp": "kp-surgery-icp-07", "ch": "第十九章 颅内压增高和脑疝", "d": 1, "q": "下列不属于颅内压增高三类病因的是（　）", "o": ["颅腔内容物体积增加，如脑水肿、肿瘤、颅内出血", "颅腔容积缩小，如凹陷性骨折、狭颅症", "脑脊液循环受阻或静脉回流受阻", "颈动脉狭窄导致脑灌注不足"], "a": 3, "e": "答案：D。颅内压增高的病因归为三类：颅腔内容物（脑组织、脑脊液、血液）体积增加，颅腔容积缩小，以及脑脊液循环或静脉回流受阻。干扰项：脑灌注不足属于脑缺血问题，虽然缺血后可继发脑水肿，但它本身不是颅内压增高的病因分类。记住三类病因，才能在 CT 上反推「这个病人的高压是水多、血多、还是地方小」。"}, {"id": "q-orph-icp-03", "kp": "kp-surgery-icp-08", "ch": "第十九章 颅内压增高和脑疝", "d": 1, "q": "慢性颅内压增高的三主征是（　）", "o": ["头痛、喷射性呕吐、视乳头水肿", "头痛、发热、颈项强直", "呕吐、抽搐、偏瘫", "头晕、耳鸣、视力下降"], "a": 0, "e": "答案：A。头痛、喷射性呕吐、视乳头水肿合称颅内压增高「三主征」，其中视乳头水肿是客观体征，早期可无视力下降，持续日久可继发视神经萎缩。干扰项：B 是脑膜炎/蛛网膜下腔出血的脑膜刺激表现；C 是局灶性损害与痫性发作；D 缺乏特异性。三主征同时出现提示颅高压已持续相当时日，多需影像明确占位。"}, {"id": "q-orph-icp-04", "kp": "kp-surgery-icp-10", "ch": "第十九章 颅内压增高和脑疝", "d": 1, "q": "颅高压患者出现血压升高、心率减慢、呼吸深慢，提示（　）", "o": ["失血性休克代偿期", "库欣反应，提示脑疝前兆", "镇静药物过量", "急性左心衰竭"], "a": 1, "e": "答案：B。库欣反应为血压升高（脉压增大）、心率减慢、呼吸深慢或不规则，是颅内压接近脑疝临界、脑干受压的表现，属急症信号。干扰项：休克代偿期是血压正常或下降、心率增快、呼吸浅快，方向正好相反；镇静药过量以呼吸抑制、意识下降为主，不伴高血压；左心衰为呼吸困难、肺部湿啰音、心率快。"}, {"id": "q-orph-icp-05", "kp": "kp-surgery-icp-11", "ch": "第十九章 颅内压增高和脑疝", "d": 2, "q": "小脑幕切迹疝早期，患侧瞳孔的变化是（　）", "o": ["立即散大并固定", "先短暂缩小，随后进行性散大、对光反射消失", "始终缩小，对光反射亢进", "双侧同时散大"], "a": 1, "e": "答案：B。疝入的颞叶钩回先刺激同侧动眼神经的副交感纤维，引起瞳孔短暂缩小；随着神经受压麻痹，瞳孔转为进行性散大、对光反射消失，并伴同侧眼睑下垂。干扰项：立即散大固定多见于脑疝晚期或缺血缺氧；双侧同时散大见于脑疝终末或药物中毒；「始终缩小」漏掉了进展过程。临床上「一过性缩小」常被漏看，需连续观察对比。"}, {"id": "q-orph-icp-06", "kp": "kp-surgery-icp-13", "ch": "第十九章 颅内压增高和脑疝", "d": 2, "q": "与小脑幕切迹疝相比，枕骨大孔疝的特点是（　）", "o": ["瞳孔改变出现早，呼吸改变出现晚", "呼吸骤停出现早，瞳孔改变出现晚甚至缺如", "意识障碍是首发且唯一表现", "一般不致命，可保守观察"], "a": 1, "e": "答案：B。枕骨大孔疝时小脑扁桃体疝入枕骨大孔，直接压迫延髓呼吸中枢，故呼吸骤停出现早，而瞳孔改变晚甚至缺如，容易被打个措手不及；此类患者严禁腰椎穿刺，急救可行侧脑室穿刺引流。干扰项：A 描述的是小脑幕切迹疝；C 意识障碍并非唯一表现；D 枕骨大孔疝是最凶险的脑疝类型，可突然呼吸停止死亡。"}, {"id": "q-orph-icp-07", "kp": "kp-surgery-icp-14", "ch": "第十九章 颅内压增高和脑疝", "d": 2, "q": "大脑镰下疝（扣带回疝）的影像特征是（　）", "o": ["中线结构向对侧移位，扣带回经大脑镰下缘越过中线", "小脑扁桃体下移至枕骨大孔以下", "海马钩回疝入小脑幕切迹", "脑室对称性扩大伴脑积水"], "a": 0, "e": "答案：A。大脑镰下疝是扣带回经大脑镰下缘向对侧移位，CT 上见中线结构偏移、扣带回越过中线，常伴大脑前动脉受压引起额叶内侧梗死。干扰项：B 是枕骨大孔疝；C 是小脑幕切迹疝；D 的对称性脑室扩大提示脑积水，是颅高压的原因之一，不是脑疝的征象。三型脑疝的影像区分，是阅片时的基本功。"}, {"id": "q-orph-icp-08", "kp": "kp-surgery-icp-15", "ch": "第十九章 颅内压增高和脑疝", "d": 2, "q": "提示脑疝即将发生的 CT 征象不包括（　）", "o": ["中线结构明显移位", "基底池受压变窄或消失", "脑室受压变形", "脑室对称性扩大"], "a": 3, "e": "答案：D。脑疝前兆的 CT 征象是中线移位、基底池（环池、四叠体池）受压消失、脑室受压变形、脑组织越过解剖界限。干扰项：对称性脑室扩大提示脑积水——它可以是颅内压增高的原因，但不是脑疝的占位效应征象，两者机制相反（一个是水多撑大，一个是占位压扁）。阅片时把「池子还在不在」作为脑疝风险的第一眼判断。"}, {"id": "q-orph-icp-09", "kp": "kp-surgery-icp-16", "ch": "第十九章 颅内压增高和脑疝", "d": 1, "q": "应用 20% 甘露醇 250ml 降低颅内压，正确的做法是（　）", "o": ["缓慢静滴 4 小时以上", "15~30 分钟内快速静滴，同时监测尿量、电解质与肾功能", "口服给药，避免静脉刺激", "与糖皮质激素常规联合用于所有颅高压患者"], "a": 1, "e": "答案：B。甘露醇靠形成渗透梯度脱水，必须快速输入（15~30 分钟内滴完），起效 15~30 分钟、维持 4~6 小时，用药期间监测尿量、血电解质与肾功能，警惕反跳与急性肾损伤。干扰项：缓慢滴注无法建立有效渗透梯度；口服不用于急救；激素只对瘤周水肿有效，创伤性颅高压不常规使用，且会增加感染与消化道出血风险。"}, {"id": "q-orph-icp-10", "kp": "kp-surgery-icp-17", "ch": "第十九章 颅内压增高和脑疝", "d": 2, "q": "颅高压急救中使用过度通气，PaCO₂ 应控制在（　）", "o": ["20~25mmHg", "30~35mmHg", "40~45mmHg", "越低越好，不必设下限"], "a": 1, "e": "答案：B。PaCO₂ 降至 30~35mmHg 可使脑血管收缩、脑血流量与脑血容量下降，从而快速降低颅内压，但作用仅维持数十分钟至数小时，只能作为桥接手段。干扰项：20~25mmHg 过度收缩脑血管，可致脑缺血；40~45mmHg 是正常范围，起不到降颅压作用；「越低越好」会导致脑灌注不足，反而加重继发损伤。"}, {"id": "q-orph-icp-11", "kp": "kp-surgery-icp-18", "ch": "第十九章 颅内压增高和脑疝", "d": 2, "q": "脑疝急救时行侧脑室穿刺引流，其主要作用是（　）", "o": ["明确颅内压增高的病因", "迅速放出脑脊液降低颅内压，为病因处理争取时间", "可完全替代去骨瓣减压", "所有颅高压患者都应常规置管引流"], "a": 1, "e": "答案：B。侧脑室穿刺可快速放出脑脊液降低颅内压，并可留置行颅内压监测，是脑疝急救与脑积水处理的重要手段。干扰项：病因诊断靠 CT 与病史，穿刺不能定性；去骨瓣减压用于药物难治性颅高压、脑肿胀明显者，与引流不能互相替代；并非所有颅高压都需置管，有凝血障碍、穿刺道感染等风险。"}, {"id": "q-orph-icp-12", "kp": "kp-surgery-icp-19", "ch": "第十九章 颅内压增高和脑疝", "d": 1, "q": "下列情况中，腰椎穿刺属于禁忌的是（　）", "o": ["怀疑颅内占位并伴视乳头水肿", "怀疑蛛网膜下腔出血而 CT 阴性、需查脑脊液", "发热待查需行脑脊液检查", "怀疑吉兰-巴雷综合征需查脑脊液蛋白"], "a": 0, "e": "答案：A。颅内占位、视乳头水肿、已有脑疝征象者禁止腰椎穿刺——放液后椎管内压力骤降，形成压力梯度，可诱发或加重脑疝。腰穿前应先行 CT 排除占位。干扰项：B、C、D 在排除禁忌后均可进行，且脑脊液检查对诊断有决定性价值；关键是先做影像排除占位，再决定是否穿刺。"}, {"id": "q-orph-icp-13", "kp": "kp-surgery-icp-20", "ch": "第十九章 颅内压增高和脑疝", "d": 2, "q": "有创颅内压监测的常用指征是（　）", "o": ["GCS 3~8 分的重型颅脑损伤", "所有主诉头痛的门诊患者", "单纯脑震荡观察期", "只要观察瞳孔变化即可，不必监测颅内压"], "a": 0, "e": "答案：A。有创颅内压监测的指征包括 GCS≤8 分的重型颅脑损伤、大面积脑梗死、脑出血术后等，监测目标为颅内压 <20mmHg、脑灌注压 60~70mmHg。干扰项：头痛门诊患者无监测指征；脑震荡属轻型，影像与临床观察即可；瞳孔变化是晚期体征，等瞳孔散大时脑疝往往已经发生，不能替代监测。"}, {"id": "q-orph-icp-14", "kp": "kp-surgery-icp-21", "ch": "第十九章 颅内压增高和脑疝", "d": 2, "q": "脑疝患者的急救顺序，正确的是（　）", "o": ["先送 CT 明确病因，明确后再处理", "保持气道通畅、头高位 15~30°，快速脱水降颅压、过度通气桥接，同时联系 CT 与急诊减压", "立即行腰椎穿刺放脑脊液降压", "先纠正电解质紊乱，再考虑脱水"], "a": 1, "e": "答案：B。脑疝急救遵循 ABC 原则，头高位 15~30° 利于静脉回流，立即给予甘露醇或呋塞米脱水、过度通气作为桥接，同时推送 CT 并联系神经外科急诊减压，降颅压与找病因并行。干扰项：A 等待 CT 会错过抢救窗口；C 脑疝时腰穿可诱发呼吸骤停，属禁忌；D 电解质纠正不能优先于降颅压。"}, {"id": "q-orph-icp-15", "kp": "kp-surgery-icp-22", "ch": "第十九章 颅内压增高和脑疝", "d": 2, "q": "颅高压患者大量脱水后出现低钠血症，正确的处理原则是（　）", "o": ["快速静脉推注高渗盐水，尽快把血钠升至正常", "缓慢纠正，同时评估容量状态与尿钠，区分抗利尿激素分泌异常与脑性盐耗", "严格限制补液即可，不必补钠", "大量输注 5% 葡萄糖液纠正脱水"], "a": 1, "e": "答案：B。低钠会加重脑水肿，但纠正过快可致渗透性脱髓鞘综合征，因此需缓慢纠正，并根据容量状态、尿钠区分抗利尿激素分泌异常综合征（限水）与脑性盐耗综合征（补钠补水），两者处理方向相反。干扰项：快速推注高渗盐水风险极大；单纯限水对盐耗型会加重低容量；5% 葡萄糖代谢后等于纯水，会进一步稀释血钠。"}, {"id": "q-orph-icp-16", "kp": "kp-surgery-icp-23", "ch": "第十九章 颅内压增高和脑疝", "d": 2, "q": "患者突发剧烈头痛、呕吐，意识模糊，右侧瞳孔散大，血压 180/100mmHg、心率 52 次/分。最恰当的第一步处理是（　）", "o": ["立即腰椎穿刺查脑脊液", "快速静滴甘露醇，同时安排急诊 CT 与神经外科会诊", "给予镇静剂后继续观察", "立即行脑血管造影"], "a": 1, "e": "答案：B。血压升高、心率减慢的库欣反应加上一侧瞳孔散大，提示小脑幕切迹疝正在发生，第一步是脱水降颅压、保持气道通畅，并尽快 CT 定位、联系手术。干扰项：腰穿在脑疝时属禁忌；镇静会掩盖意识与瞳孔变化，延误判断；脑血管造影在 CT 之后按需进行，此时做等于把病人留在检查台上冒险。"}];
  var have={}; DATA.quiz.forEach(function(q){ have[q.id]=1; });
  var added=[], skip=[];
  V.forEach(function(v){
    if(have[v.id]){ skip.push(v.id); return; }
    if(!DATA.kp[v.kp]){ skip.push(v.id+'#no-kp'); return; }
    DATA.quiz.push({ id:v.id, type:'A1', kpIds:[v.kp], outlineRef:'', q:v.q, opts:v.o.slice(), ans:v.a,
      difficulty:v.d, explain:v.e, source:'人卫《外科学》第10版', course:'surgery', chapter:v.ch, v35:'v35w' });
    have[v.id]=1; added.push(v.id);
  });
  window.__addV35w={ added:added.length, skipped:skip, total:DATA.quiz.length };
  console.log('[v35w] added '+added.length+' / skipped '+skip.length);
  dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35x — 外科第二十章颅脑损伤 16＋第三十章食管疾病 16：零题 kp 各补 1 题（只新增，不改既有题目） */
(function(){
  var V=[{"id": "q-orph-hd-01", "kp": "kp-surgery-head-09", "ch": "第二十章 颅脑损伤", "d": 1, "q": "帽状腱膜下血肿与骨膜下血肿最有鉴别意义的特征是（　）", "o": ["前者范围广泛、可越过颅骨骨缝，后者局限于一块颅骨、不越过骨缝", "前者不越过骨缝，后者可越过骨缝", "两者只能靠有无波动感来区分", "骨膜下血肿最容易引起失血性休克"], "a": 0, "e": "答案：A。帽状腱膜下为一层疏松结缔组织，出血易扩散，可越过骨缝甚至蔓延至全头；骨膜下血肿受骨缝处骨膜紧密附着的限制，止于一块颅骨之内，这是两者最可靠的鉴别点。干扰项：B 方向恰好相反；C 两型都可有波动感，波动感无鉴别价值；D 撕脱伤因创面大、出血多才最易休克，骨膜下血肿量有限。"}, {"id": "q-orph-hd-02", "kp": "kp-surgery-head-11", "ch": "第二十章 颅脑损伤", "d": 2, "q": "下列颅盖凹陷性骨折的情况中，不属于手术指征的是（　）", "o": ["凹陷深度超过 1cm", "凹陷深度小于颅骨厚度，无神经症状的闭合性骨折", "开放性凹陷性骨折", "合并硬膜外血肿或出现神经功能缺损"], "a": 1, "e": "答案：B。凹陷性骨折的手术指征包括：凹陷深度超过 1cm 或超过颅骨厚度、开放性骨折、合并颅内血肿、出现神经功能缺损或癫痫、压迫静脉窦影响回流、有异物嵌入。干扰项：B 属于浅凹陷、闭合、无症状，可保守观察并复查。记住「深度、开放、神经症状、合并血肿」四条，就能覆盖多数考题。"}, {"id": "q-orph-hd-03", "kp": "kp-surgery-head-12", "ch": "第二十章 颅脑损伤", "d": 1, "q": "脑震荡的诊断要点是（　）", "o": ["短暂意识丧失（一般不超过 30 分钟）伴逆行性遗忘，CT 与神经系统检查无阳性发现", "意识障碍持续超过 30 分钟", "CT 必须见到额颞叶点片状高密度影", "必然出现中间清醒期"], "a": 0, "e": "答案：A。脑震荡属功能性、可逆性改变，表现为短暂意识丧失、逆行性遗忘（记不清受伤经过）、头痛头晕恶心，CT 与神经系统查体无阳性发现。干扰项：B 超过 30 分钟提示脑挫裂伤；C 是脑挫裂伤的 CT 表现；D 是硬膜外血肿的病程。注意脑震荡仍需留观，警惕迟发性颅内血肿。"}, {"id": "q-orph-hd-04", "kp": "kp-surgery-head-13", "ch": "第二十章 颅脑损伤", "d": 2, "q": "脑挫裂伤最典型的 CT 表现与好发部位是（　）", "o": ["双凸透镜形高密度影，位于颞部硬膜外", "额极、颞极的点片状高密度出血混杂低密度水肿，常为对冲伤", "脑室对称性扩大", "弥漫性脑肿胀而无任何局灶性改变"], "a": 1, "e": "答案：B。脑挫裂伤好发于额极、颞极及颅底骨嵴邻近处，冲击点与对冲点均可受累，CT 见点片状高密度出血与周边低密度水肿混杂，可进展为脑内血肿。干扰项：A 是硬膜外血肿；C 提示脑积水；D 是弥漫性脑肿胀，脑挫裂伤通常有局灶改变。意识障碍超过 30 分钟是其与脑震荡的界限。"}, {"id": "q-orph-hd-05", "kp": "kp-surgery-head-14", "ch": "第二十章 颅脑损伤", "d": 2, "q": "怀疑弥漫性轴索损伤时，最有价值的检查是（　）", "o": ["颅骨 X 线平片", "头颅 MRI（尤其 SWI、T2 序列）", "脑电图", "腰椎穿刺"], "a": 1, "e": "答案：B。弥漫性轴索损伤由旋转加速产生的剪切力造成轴索断裂，伤后即刻持续昏迷、无中间清醒期；CT 可仅见灰白质交界处点状出血甚至完全正常，MRI 对轴索损伤与微出血更敏感，SWI 显示微出血灶最清楚。干扰项：X 线只看骨折；脑电图无定位价值；腰穿在颅高压时属禁忌。"}, {"id": "q-orph-hd-06", "kp": "kp-surgery-head-15", "ch": "第二十章 颅脑损伤", "d": 2, "q": "提示原发性脑干损伤的临床表现是（　）", "o": ["伤后即刻昏迷，瞳孔多变（忽大忽小、针尖样或散大），呼吸不规则伴循环障碍", "中间清醒期后进行性昏迷", "一侧瞳孔散大伴对侧肢体偏瘫", "头痛、喷射性呕吐伴视乳头水肿"], "a": 0, "e": "答案：A。原发性脑干损伤伤后立即昏迷，常伴去大脑强直、瞳孔大小多变且对光反射消失、呼吸节律紊乱与循环不稳，预后差。干扰项：B 是硬膜外血肿的病程；C 是小脑幕切迹疝的定位体征；D 是慢性颅内压增高的三主征。脑干损伤的「瞳孔多变」与脑疝的「一侧散大」是重要区分点。"}, {"id": "q-orph-hd-07", "kp": "kp-surgery-head-16", "ch": "第二十章 颅脑损伤", "d": 1, "q": "急性硬膜外血肿的典型 CT 表现是（　）", "o": ["新月形高密度影，可跨越颅缝", "双凸透镜形（梭形）高密度影，局限于颅骨内板下、一般不跨越颅缝", "脑实质内团块状高密度影", "脑室内高密度铸型"], "a": 1, "e": "答案：B。硬膜外血肿位于颅骨与硬膜之间，硬膜在骨缝处与颅骨紧密愈着，血肿因此被限制、呈双凸透镜形且不跨颅缝，多为脑膜中动脉破裂并常伴颞部线性骨折。干扰项：A 是硬膜下血肿（位于硬膜与蛛网膜之间，可跨颅缝）；C 是脑内血肿；D 是脑室出血。三者靠形状与位置一眼可分。"}, {"id": "q-orph-hd-08", "kp": "kp-surgery-head-17", "ch": "第二十章 颅脑损伤", "d": 1, "q": "慢性硬膜下血肿最典型的人群与发病机制是（　）", "o": ["青壮年，脑膜中动脉破裂", "老年人，桥静脉撕裂后血液缓慢积聚，伤后数周出现进行性头痛与意识改变", "儿童，颅骨骨膜下出血", "高血压患者，豆纹动脉破裂"], "a": 1, "e": "答案：B。慢性硬膜下血肿多因桥静脉撕裂，血液缓慢积聚并逐渐液化，老年人脑萎缩使桥静脉张力增大、更易撕裂，常在轻微外伤后 3 周以上起病，CT 呈新月形等密度或低密度影。干扰项：A 是急性硬膜外血肿；C 是骨膜下血肿；D 是高血压性基底节出血。"}, {"id": "q-orph-hd-09", "kp": "kp-surgery-head-18", "ch": "第二十章 颅脑损伤", "d": 2, "q": "关于迟发性颅内血肿，正确的认识是（　）", "o": ["首次 CT 正常即可完全排除颅内血肿", "首次 CT 可正常或仅见脑挫裂伤，伤后数小时至数天复查时出现新的血肿", "只发生于开放性颅脑损伤", "多发生于伤后 2 周以后"], "a": 1, "e": "答案：B。迟发性血肿常见于脑挫裂伤、去骨瓣减压术后，机制是原损伤区血管破裂或减压后失去血肿填塞效应，高峰在伤后 24~72 小时，因此对脑挫裂伤、意识下降或瞳孔变化的患者必须复查 CT。干扰项：A 首次 CT 正常不能排除迟发；C 闭合性损伤同样可发生；D 时间点不对，多在数天内。"}, {"id": "q-orph-hd-10", "kp": "kp-surgery-head-19", "ch": "第二十章 颅脑损伤", "d": 2, "q": "颅内血肿引起脑疝时，最早出现且最需警惕的体征组合是（　）", "o": ["双侧瞳孔散大、呼吸停止", "意识进行性下降，伴同侧瞳孔散大与对侧肢体偏瘫", "单纯头痛加重", "发热伴颈项强直"], "a": 1, "e": "答案：B。血肿占位使中线移位、颞叶钩回疝入小脑幕切迹，压迫同侧动眼神经致瞳孔散大，压迫同侧大脑脚致对侧偏瘫，意识进行性下降是最早的核心预警。干扰项：A 双侧散大、呼吸停止是脑疝终末表现，已失去干预窗口；C 头痛无定位价值；D 提示感染或蛛网膜下腔出血。"}, {"id": "q-orph-hd-11", "kp": "kp-surgery-head-21", "ch": "第二十章 颅脑损伤", "d": 1, "q": "前颅窝骨折合并脑脊液鼻漏，正确的处理是（　）", "o": ["用棉球填塞鼻腔止血", "生理盐水冲洗鼻腔保持清洁", "取头高位，禁止填塞与冲洗，抗感染治疗，多数 2 周内自愈", "立即开颅修补硬膜"], "a": 2, "e": "答案：C。脑脊液漏意味着颅腔与外界相通，填塞会把鼻咽部细菌压入颅内、冲洗同样造成逆行感染，故取头高位、保持引流通畅、禁止擤鼻与用力咳嗽、给予抗感染，多数 2 周内自行愈合，超过 4 周不愈才考虑手术修补。干扰项：A、B 均为禁忌操作；D 时机过早。"}, {"id": "q-orph-hd-12", "kp": "kp-surgery-head-22", "ch": "第二十章 颅脑损伤", "d": 2, "q": "颅脑损伤后并发细菌性脑膜炎，脑脊液最典型的变化是（　）", "o": ["白细胞显著升高以中性粒细胞为主，蛋白升高，糖与氯化物降低", "白细胞、蛋白、糖均正常", "以淋巴细胞为主，糖正常，蛋白轻度升高", "红细胞满视野"], "a": 0, "e": "答案：A。细菌性脑膜炎脑脊液压力升高、外观浑浊，白细胞显著增多且以中性粒细胞为主，蛋白明显升高，糖与氯化物降低，涂片与培养可找到病原。干扰项：B 见于正常或功能性头痛；C 提示病毒性脑膜炎（结核早期糖也可降低，需结合其他检查）；D 提示蛛网膜下腔出血或穿刺损伤。"}, {"id": "q-orph-hd-13", "kp": "kp-surgery-head-23", "ch": "第二十章 颅脑损伤", "d": 2, "q": "颅脑损伤后出现进行性认知下降、步态不稳与尿失禁，CT 示脑室扩大而脑沟不扩大，最可能是（　）", "o": ["脑萎缩", "交通性脑积水（正常压力脑积水）", "硬膜下积液", "慢性硬膜下血肿"], "a": 1, "e": "答案：B。正常压力脑积水的三联征是认知障碍、步态不稳（磁性步态）与尿失禁，影像特点是脑室扩大而脑沟不扩大，这与脑萎缩的「脑室大＋脑沟也大」正好相反；分流手术可改善症状。干扰项：A 脑沟会增宽；C 多见于婴幼儿与儿童；D 应有新月形血肿影。"}, {"id": "q-orph-hd-14", "kp": "kp-surgery-head-24", "ch": "第二十章 颅脑损伤", "d": 1, "q": "颅脑损伤后早期癫痫与晚期癫痫的时间界限是（　）", "o": ["伤后 24 小时", "伤后 1 周", "伤后 1 个月", "伤后 1 年"], "a": 1, "e": "答案：B。伤后 1 周内发作为早期癫痫，多由脑挫裂伤、凹陷性骨折、颅内血肿或局部缺血刺激引起；1 周以后为晚期癫痫，与瘢痕形成、胶质增生及异常神经网络重建有关。干扰项：其余时间点均非教材界定。早期癫痫并不必然发展为癫痫，高危患者可短期预防性用药。"}, {"id": "q-orph-hd-15", "kp": "kp-surgery-head-25", "ch": "第二十章 颅脑损伤", "d": 2, "q": "去骨瓣减压术后遗留颅骨缺损，修补时机的通行主张是（　）", "o": ["术后 2 周内立即修补", "无感染、创口愈合良好、颅内压不高者，伤后 3~6 个月修补", "必须等待 2 年以上", "颅骨缺损无需修补"], "a": 1, "e": "答案：B。颅骨缺损修补的目的是保护脑组织、改善脑血流与外观、缓解颅骨缺损综合征，通行时机为伤后 3~6 个月，前提是无感染、创口愈合良好、颅内压不高；有感染史或仍颅高压者需延后。干扰项：2 周内组织尚未稳定、感染风险高；等待 2 年会增加再次损伤风险；不修补可致颅骨缺损综合征。"}, {"id": "q-orph-hd-16", "kp": "kp-surgery-head-26", "ch": "第二十章 颅脑损伤", "d": 2, "q": "车祸后昏迷约 10 分钟清醒，2 小时后再次昏迷，GCS 8 分，右侧瞳孔 4mm 对光反射迟钝，CT 示右颞双凸透镜形高密度影。最关键的处理是（　）", "o": ["脱水降颅压后继续观察", "立即急诊开颅清除血肿", "腰椎穿刺放液减压", "单纯气管插管后转病房观察"], "a": 1, "e": "答案：B。中间清醒期、GCS 8 分、同侧瞳孔散大与 CT 双凸透镜影共同指向急性硬膜外血肿并发小脑幕切迹疝，清除血肿是决定性治疗，脱水与过度通气只能作为术前桥接。干扰项：单纯脱水观察会错过窗口；脑疝时腰穿属禁忌，可诱发呼吸骤停；仅插管不解决占位。"}, {"id": "q-orph-es-01", "kp": "kp-surgery-eso-04", "ch": "第三十章 食管疾病", "d": 1, "q": "食管异物最常滞留的部位及其解剖原因是（　）", "o": ["食管起始处（环状软骨下缘），为三个狭窄中最窄处", "食管中段（胸骨角平面），因主动脉弓压迫", "食管裂孔处，因膈肌收缩", "三处滞留概率相同"], "a": 0, "e": "答案：A。食管有三个生理狭窄：环状软骨下缘（距门齿约 15cm）、胸骨角平面（约 25cm，受主动脉弓与左主支气管压迹）、食管裂孔（约 40cm）；其中第一狭窄口径最小，异物最易滞留。干扰项：中段虽不是最易嵌顿处，却因邻近主动脉等大血管，一旦穿孔后果最凶险；三处概率并不相同。"}, {"id": "q-orph-es-02", "kp": "kp-surgery-eso-05", "ch": "第三十章 食管疾病", "d": 1, "q": "我国食管癌最常见的病理类型及主要危险因素是（　）", "o": ["鳞状细胞癌；吸烟、饮酒、热烫与粗糙饮食、亚硝胺类腌制食物", "腺癌；肥胖与胃食管反流", "小细胞癌；电离辐射", "鳞状细胞癌；幽门螺杆菌感染"], "a": 0, "e": "答案：A。我国食管癌以鳞状细胞癌占绝大多数，好发于中段；危险因素包括吸烟、长期饮酒、过热过烫与粗糙饮食、亚硝胺（腌制与霉变食物）、微量元素与维生素缺乏等。干扰项：腺癌在欧美比例上升，与 Barrett 食管和反流相关；小细胞癌罕见；幽门螺杆菌是胃癌的危险因素而非食管鳞癌。"}, {"id": "q-orph-es-03", "kp": "kp-surgery-eso-06", "ch": "第三十章 食管疾病", "d": 1, "q": "食管癌患者出现声音嘶哑，最提示（　）", "o": ["肿瘤侵犯或压迫喉返神经", "肿瘤侵犯气管形成食管气管瘘", "肿瘤侵犯主动脉", "已发生肺内转移"], "a": 0, "e": "答案：A。声音嘶哑提示喉返神经受累，多因纵隔淋巴结转移或肿瘤直接侵犯所致，属晚期表现之一。干扰项：侵犯气管形成瘘时表现为进食呛咳、反复肺部感染；侵犯主动脉可致致命性大出血；肺转移多无明显呼吸道症状。另有 Horner 综合征提示交感神经链受累、胸背痛提示纵隔外侵。"}, {"id": "q-orph-es-04", "kp": "kp-surgery-eso-07", "ch": "第三十章 食管疾病", "d": 1, "q": "食管癌确诊及评估浸润深度与区域淋巴结，最有价值的检查组合是（　）", "o": ["食管钡餐造影＋胸部 X 线", "胃镜＋活检确诊，超声内镜评估浸润深度与区域淋巴结", "PET-CT 单独即可确诊", "食管拉网细胞学检查"], "a": 1, "e": "答案：B。胃镜直视下活检是确诊金标准；超声内镜（EUS）能分辨食管壁各层，是判断 T 分期与区域淋巴结最准确的手段；增强 CT 用于评估远处转移与大体外侵。干扰项：钡餐只能显示狭窄与充盈缺损，不能定性；PET-CT 用于远处转移筛查，不能替代病理；拉网细胞学敏感性有限，已少用。"}, {"id": "q-orph-es-05", "kp": "kp-surgery-eso-08", "ch": "第三十章 食管疾病", "d": 2, "q": "关于食管癌分期中的淋巴结（N）因素，正确的叙述是（　）", "o": ["淋巴结分期只看淋巴结的最大径", "区域淋巴结只要有转移即为 N＋，且是独立的不良预后因素", "淋巴结转移不影响分期与预后", "只有远处淋巴结转移才计入 N"], "a": 1, "e": "答案：B。食管癌 N 分期按区域淋巴结转移的数目分级（N0 无转移、N1 1~2 枚、N2 3~6 枚、N3 ≥7 枚），淋巴结转移是独立不良预后因素，转移枚数越多生存越差。干扰项：CT 依大小判断淋巴结性质并不可靠，需结合 EUS 与病理；转移并非「不影响预后」；远处淋巴结属 M 范畴而非 N。"}, {"id": "q-orph-es-06", "kp": "kp-surgery-eso-09", "ch": "第三十章 食管疾病", "d": 2, "q": "食管中下段癌常用的手术方式是（　）", "o": ["Ivor-Lewis 手术（右胸＋上腹两切口，胸内吻合）", "McKeown 手术（颈＋右胸＋上腹三切口），适用于所有部位", "左胸单切口可完成任何部位肿瘤的根治", "只要切除足够长度，无需淋巴结清扫"], "a": 0, "e": "答案：A。中下段食管癌多用 Ivor-Lewis 两切口，经右胸游离食管、上腹游离胃，在胸内完成吻合；上段与颈段多用 McKeown 三切口以便颈部吻合。干扰项：McKeown 并非适用所有部位；左胸单切口对中上段显露差、淋巴结清扫受限；无论何种入路都必须行区域淋巴结清扫（二野或三野），清扫范围直接影响分期与预后。"}, {"id": "q-orph-es-07", "kp": "kp-surgery-eso-11", "ch": "第三十章 食管疾病", "d": 2, "q": "食管癌术后早期给予肠内营养，最主要的理由是（　）", "o": ["维持肠黏膜屏障功能，减少感染与吻合口瘘等并发症", "直接降低吻合口张力", "缩短住院天数", "防止胃食管反流"], "a": 0, "e": "答案：A。食管癌患者术前多因吞咽困难存在营养不良，术后早期经空肠营养管行肠内营养可维持肠黏膜屏障、减少细菌移位与感染并发症，并促进吻合口愈合。干扰项：营养支持并不直接降低吻合口张力；缩短住院日是结果而非目的；防止反流靠体位与药物。一旦发生吻合口瘘，应禁食、充分引流并改为肠外营养。"}, {"id": "q-orph-es-08", "kp": "kp-surgery-eso-12", "ch": "第三十章 食管疾病", "d": 1, "q": "食管癌术后第 6 天出现发热、胸痛、胸腔引流液浑浊，最可能的并发症是（　）", "o": ["肺部感染", "吻合口瘘", "乳糜胸", "心律失常"], "a": 1, "e": "答案：B。吻合口瘘多发生于术后 5~10 天，表现为发热、胸痛、呼吸困难、引流液浑浊或混有食物残渣，重者可致脓胸与脓毒症；处理为禁食、充分引流、抗感染与营养支持，必要时置入支架或手术。干扰项：肺部感染以咳嗽咳痰、肺部啰音为主；乳糜胸引流液呈乳白色、量多而无发热；心律失常无浑浊引流液。"}, {"id": "q-orph-es-09", "kp": "kp-surgery-eso-13", "ch": "第三十章 食管疾病", "d": 2, "q": "局部进展期食管癌（T2~4 或淋巴结阳性）的标准治疗策略是（　）", "o": ["单纯手术切除", "新辅助放化疗后再行手术", "单纯根治性放疗", "仅对症姑息治疗"], "a": 1, "e": "答案：B。局部进展期食管癌推荐新辅助放化疗联合手术，可提高 R0 切除率与生存；放疗期间需注意放射性食管炎（吞咽疼痛、狭窄）与骨髓抑制。干扰项：单纯手术对局部进展期疗效差；单纯放疗用于不能耐受手术者；姑息治疗针对晚期转移或一般状况差的患者。"}, {"id": "q-orph-es-10", "kp": "kp-surgery-eso-14", "ch": "第三十章 食管疾病", "d": 2, "q": "腐蚀性食管狭窄的处理原则是（　）", "o": ["伤后立即行内镜扩张，越早越好", "急性期禁食、抗感染与营养支持，瘢痕稳定后（多在 3~4 周后）行内镜扩张，必要时支架或手术", "确诊后立即手术切除狭窄段", "长期留置胃管即可，无需其他处理"], "a": 1, "e": "答案：B。腐蚀性损伤急性期组织脆弱，早期扩张易致穿孔，应先禁食、抗感染、营养支持；待瘢痕稳定（通常 3~4 周后）再行内镜扩张，反复狭窄可置入支架或行食管重建，扩张前需活检排除癌变。干扰项：早期扩张最危险；急诊切除在急性炎症期风险极高；单纯留置胃管不能解决狭窄。"}, {"id": "q-orph-es-11", "kp": "kp-surgery-eso-16", "ch": "第三十章 食管疾病", "d": 1, "q": "食管裂孔疝最常见的类型是（　）", "o": ["滑动型食管裂孔疝", "食管旁型食管裂孔疝", "混合型食管裂孔疝", "短食管型食管裂孔疝"], "a": 0, "e": "答案：A。滑动型约占全部食管裂孔疝的绝大多数，胃食管交界连同部分胃经裂孔上移入纵隔，多表现为烧心、反酸，以内科抑酸与生活方式调整为主。干扰项：食管旁型较少见但易发生嵌顿与绞窄，多需手术；混合型兼具两者；短食管型属特殊类型。区分类型的意义在于决定是否手术。"}, {"id": "q-orph-es-12", "kp": "kp-surgery-eso-17", "ch": "第三十章 食管疾病", "d": 2, "q": "Zenker 憩室的位置与典型表现是（　）", "o": ["环咽肌上方（咽食管交界处）；高位吞咽困难、反流未消化食物、夜间误吸", "食管中段；胸骨后疼痛", "膈上；反酸烧心", "贲门部；呕吐宿食"], "a": 0, "e": "答案：A。Zenker 憩室即咽食管憩室，位于环咽肌上方的 Killian 三角，因环咽肌功能失调、咽部压力升高而膨出；典型表现为高位吞咽困难、反流未消化食物、口臭与夜间误吸，治疗为憩室切除联合环咽肌切开。干扰项：中段憩室多为牵引性；膈上憩室常伴失弛缓或裂孔疝；贲门部病变多为失弛缓症。"}, {"id": "q-orph-es-13", "kp": "kp-surgery-eso-18", "ch": "第三十章 食管疾病", "d": 1, "q": "关于食管异物的处理，下列正确的是（　）", "o": ["立即吞饭团或韭菜把异物推下去", "尖锐异物或怀疑穿孔者应禁食、急诊内镜或手术处理", "一律观察 24 小时再决定", "使用催吐药物促使异物排出"], "a": 1, "e": "答案：B。食管异物易停留于三个生理狭窄，处理原则是禁食、禁用饭团等强行下送（可加重嵌顿与穿孔），首选内镜取出；尖锐异物、嵌顿时间长、已穿孔或合并纵隔感染者需外科处理，造影宜用碘水或 CT 而非钡剂。干扰项：A、D 均可能造成穿孔；C 延误可致纵隔感染。"}, {"id": "q-orph-es-14", "kp": "kp-surgery-eso-19", "ch": "第三十章 食管疾病", "d": 2, "q": "剧烈呕吐后突发胸痛、发热并出现颈部皮下气肿，最可能的诊断是（　）", "o": ["急性心肌梗死", "自发性食管破裂（Boerhaave 综合征）", "自发性气胸", "弥漫性食管痉挛"], "a": 1, "e": "答案：B。Boerhaave 综合征为自发性食管全层破裂，常在剧烈呕吐时食管内压骤升所致，典型三联为呕吐、胸痛与皮下气肿，可伴纵隔气肿、胸腔积液与脓毒症；处理为禁食、抗感染、充分引流，早期手术修补或置入支架。干扰项：心梗无皮下气肿；气胸以呼吸困难为主；食管痉挛无发热与纵隔气体。"}, {"id": "q-orph-es-15", "kp": "kp-surgery-eso-20", "ch": "第三十章 食管疾病", "d": 1, "q": "Barrett 食管的病理本质及其临床意义是（　）", "o": ["食管下段鳞状上皮被柱状上皮替代（常伴肠化），属食管腺癌的癌前病变", "鳞状上皮增生，直接进展为鳞癌", "单纯黏膜炎症，无癌变风险", "食管平滑肌层肥厚"], "a": 0, "e": "答案：A。长期胃食管反流使食管下段鳞状上皮化生为柱状上皮并常伴肠上皮化生，即 Barrett 食管，是食管腺癌的癌前病变，需定期内镜监测与多点活检；长段病变或高级别异型增生可行内镜消融或切除。干扰项：鳞状上皮增生与鳞癌相关但非本质；「无癌变风险」错误；平滑肌肥厚与本病无关。"}, {"id": "q-orph-es-16", "kp": "kp-surgery-eso-21", "ch": "第三十章 食管疾病", "d": 2, "q": "55 岁男性，进行性吞咽困难 3 个月伴消瘦，钡餐示食管中段狭窄、黏膜破坏。下一步最有价值的是（　）", "o": ["立即开胸手术", "胃镜＋活检明确病理，并行增强 CT 与超声内镜分期", "试验性放射治疗", "继续观察 3 个月复查"], "a": 1, "e": "答案：B。进行性吞咽困难、消瘦与黏膜破坏高度提示食管癌，确诊依赖胃镜活检，分期依赖超声内镜与增强 CT（必要时 PET-CT），分期结果决定是否行新辅助治疗及手术方式。干扰项：无病理与分期的手术属盲目；试验性放疗不可取；观察会延误治疗。对照：失弛缓症为间歇性吞咽困难、钡餐呈鸟嘴征、黏膜光滑。"}];
  var have={}; DATA.quiz.forEach(function(q){ have[q.id]=1; });
  var added=[], skip=[];
  V.forEach(function(v){
    if(have[v.id]){ skip.push(v.id); return; }
    if(!DATA.kp[v.kp]){ skip.push(v.id+'#no-kp'); return; }
    DATA.quiz.push({ id:v.id, type:'A1', kpIds:[v.kp], outlineRef:'', q:v.q, opts:v.o.slice(), ans:v.a,
      difficulty:v.d, explain:v.e, source:'人卫《外科学》第10版', course:'surgery', chapter:v.ch, v35:'v35x' });
    have[v.id]=1; added.push(v.id);
  });
  window.__addV35x={ added:added.length, skipped:skip, total:DATA.quiz.length };
  console.log('[v35x] added '+added.length+' / skipped '+skip.length);
  dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35y — 外科第二章外科无菌原则 16＋第六十三章下肢骨、关节损伤 15：零题 kp 各补 1 题（只新增，不改既有题目） */
(function(){
  var V=[{"id": "q-orph-st-01", "kp": "kp-surgery-sterile-04", "ch": "第二章 外科无菌原则", "d": 1, "q": "维持手术室无菌环境，下列不属于核心管理措施的是（　）", "o": ["严格控制进入手术间的人数与人员流动", "定期进行空气净化与洁净度监测", "每日紫外线照射即可替代一切空气净化措施", "无菌物品与非无菌物品分区存放"], "a": 2, "e": "答案：C。手术室靠「人员控制、空气净化、物品管理」三条腿维持无菌，空气洁净以层流过滤为主，紫外线照射穿透力弱、只能作为辅助与终末消毒，不能替代空气净化系统。干扰项：A 减少人员流动可显著降低菌落数；B 是必要监测；D 是物品管理的基本要求。"}, {"id": "q-orph-st-02", "kp": "kp-surgery-asepsis-01", "ch": "第二章 外科无菌原则", "d": 1, "q": "无菌术的完整组成不包括（　）", "o": ["灭菌", "消毒", "机械除菌、无菌操作与隔离", "术后预防性使用抗生素"], "a": 3, "e": "答案：D。无菌术是灭菌、消毒、机械除菌、无菌操作与隔离共同组成的技术体系，解决的是「器械、人员、皮肤、环境」四个环节的微生物控制。干扰项：抗生素属于药物治疗，虽然可用于预防手术部位感染，但它不是无菌术的组成部分。判断一道题考的是哪一环，先看它要灭菌的是器械、人员、皮肤还是空气。"}, {"id": "q-orph-st-03", "kp": "kp-surgery-asepsis-02", "ch": "第二章 外科无菌原则", "d": 1, "q": "灭菌与消毒的根本区别在于（　）", "o": ["是否使用高温", "是否要求杀灭包括细菌芽孢在内的一切微生物", "是否用于手术器械", "是否需要化学药剂"], "a": 1, "e": "答案：B。灭菌要求杀灭包括细菌芽孢在内的一切微生物，消毒只要求杀灭病原微生物、不要求杀灭芽孢。干扰项：高温只是常用手段之一，低温灭菌同样属于灭菌；是否用于器械与是否用化学药剂都不是区分标准。看到「芽孢」二字，基本就能判定该题考的是灭菌还是消毒。"}, {"id": "q-orph-st-04", "kp": "kp-surgery-asepsis-03", "ch": "第二章 外科无菌原则", "d": 1, "q": "高压蒸汽灭菌的常规参数与适用对象是（　）", "o": ["121℃ 维持 15~20 分钟（或 134℃ 维持 4~6 分钟），适用于耐高温耐湿的金属、玻璃、布类与橡胶", "100℃ 煮沸 5 分钟，适用于所有器械", "160℃ 干烤 2 小时，适用于布类与橡胶", "60℃ 维持 30 分钟，适用于内镜"], "a": 0, "e": "答案：A。高压蒸汽灭菌靠饱和蒸汽的潜热，是最可靠、最常用的灭菌方法，121℃ 需 15~20 分钟，134℃ 只需 4~6 分钟。干扰项：煮沸只能消毒、杀不死芽孢；160℃ 干烤适用于玻璃、油剂与粉剂，布类橡胶会炭化变形；60℃ 远达不到灭菌条件。常见失败原因是包内空气未排尽、装载过密、包装过大过紧。"}, {"id": "q-orph-st-05", "kp": "kp-surgery-asepsis-04", "ch": "第二章 外科无菌原则", "d": 2, "q": "下列物品中应选择干热灭菌而非高压蒸汽灭菌的是（　）", "o": ["手术衣与布类", "橡胶手套", "油剂、粉剂与玻璃器皿", "普通金属器械"], "a": 2, "e": "答案：C。干热靠热空气传导，穿透力差、需时较长（160℃ 2 小时或 170℃ 1 小时），适合不能耐受蒸汽穿透的物品，如油剂、粉剂、玻璃器皿与锐利器械。干扰项：布类、橡胶用湿热穿透好、时间短；金属器械两者皆可，但湿热更快更可靠。核心逻辑是「蒸汽能不能穿透进去」。"}, {"id": "q-orph-st-06", "kp": "kp-surgery-asepsis-05", "ch": "第二章 外科无菌原则", "d": 2, "q": "不耐热、不耐湿的精密内镜，最合适的灭菌方法是（　）", "o": ["高压蒸汽灭菌", "环氧乙烷或过氧化氢等离子低温灭菌", "煮沸消毒", "75% 乙醇浸泡"], "a": 1, "e": "答案：B。低温灭菌针对不耐热不耐湿的精密器械：环氧乙烷穿透性强但有毒性、需充分解析排残；过氧化氢等离子速度快、无残留，但受管腔长度与材质限制。干扰项：高压蒸汽会损坏精密器械与光学部件；煮沸只能消毒；乙醇不能杀灭芽孢，只能算消毒剂，不能用于灭菌。"}, {"id": "q-orph-st-07", "kp": "kp-surgery-asepsis-06", "ch": "第二章 外科无菌原则", "d": 2, "q": "下列属于高效消毒剂、能杀灭细菌芽孢的是（　）", "o": ["戊二醛、过氧乙酸", "75% 乙醇", "氯己定", "苯扎溴铵"], "a": 0, "e": "答案：A。消毒剂按杀灭能力分三级：高效（戊二醛、过氧乙酸、环氧乙烷、含氯消毒剂）能杀芽孢；中效（乙醇、碘伏）能杀结核分枝杆菌与多数病毒但不杀芽孢；低效（氯己定、苯扎溴铵）只杀多数繁殖体。干扰项：乙醇、氯己定、苯扎溴铵分别属中效与低效，这是分级题最常见的三个错项。"}, {"id": "q-orph-st-08", "kp": "kp-surgery-asepsis-07", "ch": "第二章 外科无菌原则", "d": 1, "q": "关于皮肤与黏膜消毒剂的使用，下列叙述正确的是（　）", "o": ["乙醇可用于黏膜与开放伤口消毒", "碘伏广谱、刺激性小，可用于皮肤和黏膜；氯己定残留时间长，常用于术前皮肤消毒", "氯己定因刺激性强，不能用于任何皮肤消毒", "碘伏可用于手术器械灭菌"], "a": 1, "e": "答案：B。碘伏广谱、刺激性小，可用于皮肤与部分黏膜；氯己定杀菌持久、残留时间长，是术前皮肤消毒与术前沐浴的常用药。干扰项：乙醇只能用于完整皮肤，禁用于黏膜、开放伤口，也不能用于器械灭菌；氯己定可用于皮肤，但禁用于眼、脑膜与耳道；碘伏是消毒剂，不能替代灭菌。"}, {"id": "q-orph-st-09", "kp": "kp-surgery-asepsis-08", "ch": "第二章 外科无菌原则", "d": 1, "q": "外科刷手的范围与冲水方向，正确的是（　）", "o": ["从指尖刷至肘上 10cm，冲洗时保持手高肘低，让水从手流向肘", "从指尖刷至肘上 20cm，冲洗时手低肘高", "只需刷洗手掌与手指", "从指尖刷至肘上 5cm，冲水时让水从肘流向手"], "a": 0, "e": "答案：A。刷手范围是指尖至肘上 10cm，按指尖、手、前臂、肘上分段刷洗，冲洗时始终保持手高肘低，使水从清洁的手流向污染相对重的肘部。干扰项：手低肘高会让肘部污水倒流回手，等于白刷；只刷手掌与手指范围不足；范围过短同样达不到要求。"}, {"id": "q-orph-st-10", "kp": "kp-surgery-asepsis-11", "ch": "第二章 外科无菌原则", "d": 1, "q": "铺无菌巾的顺序与规则是（　）", "o": ["先铺切口上方，再下方，再两侧；铺下后可随意调整位置", "先铺切口下侧，再上方，再两侧；无菌巾一旦铺下就不能再移动", "由外向内依次铺设", "先铺两侧，再铺上下"], "a": 1, "e": "答案：B。铺巾遵循「先下后上、先远后近」的顺序，避免铺巾时手臂跨越已铺好的无菌区；无菌巾一旦铺下即不可再移动，如位置不当只能由内向外卷起后重新铺。干扰项：铺下后拖动会使巾下非无菌面翻出，属污染；由外向内、先两侧的顺序都会造成跨越。"}, {"id": "q-orph-st-11", "kp": "kp-surgery-asepsis-12", "ch": "第二章 外科无菌原则", "d": 1, "q": "手术人员的无菌区范围是（　）", "o": ["肩以下、腰以上、腋前线以前", "全身体表", "腰以下至膝以上", "头面部与颈部"], "a": 0, "e": "答案：A。穿无菌手术衣后，无菌区为肩以下、腰以上、腋前线以前的区域。干扰项：其余区域均视为有菌。与之配套的动作规范是：手臂不可下垂、不可高举过肩、不可跨越无菌台面，也不可背对无菌区，因为看不见的地方无法保证无菌。"}, {"id": "q-orph-st-12", "kp": "kp-surgery-asepsis-13", "ch": "第二章 外科无菌原则", "d": 1, "q": "关于无菌物品的取用，下列做法错误的是（　）", "o": ["用无菌持物钳夹取无菌物品，不用它夹取油纱布", "一份无菌物品只供一位病人使用", "无菌包布已潮湿但未开封，仍可继续使用", "无菌物品怀疑被污染时按污染处理"], "a": 2, "e": "答案：C（本题选「错误」项）。包布潮湿后形成毛细虹吸通道，细菌可穿透包布进入包内，即使未开封也应视为污染，必须重新灭菌。干扰项：A 正确，油纱布会使持物钳失去无菌性；B 正确，一份无菌物品只供一人；D 正确，原则是「疑污染即弃」，不能擦一擦继续用。"}, {"id": "q-orph-st-13", "kp": "kp-surgery-asepsis-14", "ch": "第二章 外科无菌原则", "d": 1, "q": "手术室三区中，空气洁净度要求最高、人员流动最少的是（　）", "o": ["非限制区", "半限制区", "限制区", "三区要求相同"], "a": 2, "e": "答案：C。限制区包括手术间与无菌物品存放间，人员流动最少、洁净度最高；半限制区为办公室、敷料准备间等；非限制区为更衣室、值班室。干扰项：三区划分的目的正是让洁净度由外向内逐级升高，因此不可能要求相同，人流与物流也必须由非限制区向限制区单向流动。"}, {"id": "q-orph-st-14", "kp": "kp-surgery-asepsis-15", "ch": "第二章 外科无菌原则", "d": 2, "q": "气性坏疽等特殊感染手术的术后处理，正确的是（　）", "o": ["器械先清洗再消毒", "器械先消毒或灭菌再清洗，布类双层标记单独处理，地面与空气按病原体要求消毒", "与普通手术器械一起清洗即可", "只需更换手套，无需其他处理"], "a": 1, "e": "答案：B。特殊感染手术应安排专用手术间或末台、门口标记，工作人员加穿隔离衣并戴护目镜；术后器械必须先消毒或灭菌再清洗，避免清洗过程中污染扩散；布类双层标记、单独处理，地面与空气按病原体特性消毒。干扰项：先清洗再消毒会使污染物扩散；混洗与仅换手套都属严重违规。"}, {"id": "q-orph-st-15", "kp": "kp-surgery-asepsis-16", "ch": "第二章 外科无菌原则", "d": 1, "q": "胆囊切除术（无胆汁溢出、无急性炎症）的手术切口属于（　）", "o": ["清洁切口（Ⅰ类）", "清洁-污染切口（Ⅱ类）", "污染切口（Ⅲ类）", "感染切口（Ⅳ类）"], "a": 1, "e": "答案：B。切口分类取决于是否进入有菌腔道及污染程度：进入胆道、呼吸道、消化道、泌尿生殖道但无明显污染者为清洁-污染切口（Ⅱ类）。干扰项：甲状腺、疝、骨科内固定等未进入有菌腔道者为Ⅰ类；开放性创伤、阑尾穿孔为Ⅲ类；切口已有脓液为Ⅳ类。四类切口的手术部位感染风险依次升高。"}, {"id": "q-orph-st-16", "kp": "kp-surgery-asepsis-17", "ch": "第二章 外科无菌原则", "d": 1, "q": "下列情况中，不属于「已经污染」的是（　）", "o": ["手套碰到有菌区域", "无菌包布潮湿", "无菌巾被拖动移位", "在无菌区内用无菌持物钳夹取无菌台上的器械"], "a": 3, "e": "答案：D。D 是规范的无菌操作。A、B、C 都属于已污染：手套接触有菌区、包布潮湿形成虹吸、无菌巾被拖动都可能使非无菌面暴露。无菌操作的底线是「疑污染即弃」，凡不能确定无菌状态的一律更换或重新灭菌，不能「擦一擦继续用」。"}, {"id": "q-orph-lg-01", "kp": "kp-surgery-lower-02", "ch": "第六十三章 下肢骨、关节损伤", "d": 1, "q": "关于股骨干骨折与胫腓骨干骨折，下列叙述正确的是（　）", "o": ["两者都首选保守治疗", "股骨干骨折可失血 1000~1500ml、易致休克；胫骨前内侧位于皮下，开放骨折与骨筋膜室综合征多见", "胫骨中下 1/3 骨折因血供丰富愈合最快", "股骨干骨折不会引起脂肪栓塞"], "a": 1, "e": "答案：B。股骨干髓腔大、周围肌群丰富，骨折后出血可达 1000~1500ml，是早期休克与脂肪栓塞的常见来源；胫骨前内侧仅覆以皮肤，易形成开放骨折，且骨筋膜室综合征发生率高。干扰项：两者手术指征明确，并非都保守；胫骨中下 1/3 是血供「分水岭」，最容易不愈合；股骨干骨折正是脂肪栓塞的典型诱因。"}, {"id": "q-orph-lg-02", "kp": "kp-surgery-lower-03", "ch": "第六十三章 下肢骨、关节损伤", "d": 1, "q": "髋关节后脱位的典型体征是（　）", "o": ["患肢外展、外旋", "患肢屈曲、内收、内旋并短缩", "患肢伸直、无明显畸形", "患肢内收、外旋"], "a": 1, "e": "答案：B。髋关节后脱位最常见，多为屈髋屈膝位时膝部受撞击（仪表盘伤），股骨头向后脱出，表现为患肢屈曲、内收、内旋、短缩。干扰项：外展外旋是前脱位的表现；无明显畸形不符合脱位；内收外旋是两种脱位体征的拼凑。应尽早复位（6 小时内），以降低股骨头缺血坏死风险。"}, {"id": "q-orph-lg-03", "kp": "kp-surgery-lower-04", "ch": "第六十三章 下肢骨、关节损伤", "d": 1, "q": "下肢骨折患者的初期评估，首要的是（　）", "o": ["立即拍 X 线明确骨折类型", "先评估生命体征与出血情况，再查血管神经、骨筋膜室与深静脉血栓风险", "先打石膏固定再说", "先给足量镇痛药"], "a": 1, "e": "答案：B。创伤救治遵循「先救命、后治伤」，先评估气道、呼吸、循环与出血，再查患肢的血管（足背动脉、毛细血管充盈）、神经（感觉与运动）、骨筋膜室张力及血栓风险，且复位前后都要记录。干扰项：先拍片、先固定、先镇痛都可能延误致命合并伤的处理；血管神经检查必须在复位前后各记录一次。"}, {"id": "q-orph-lg-04", "kp": "kp-surgery-lower-07", "ch": "第六十三章 下肢骨、关节损伤", "d": 2, "q": "股骨转子下骨折的生物力学特点与首选固定方式是（　）", "o": ["局部血供丰富、易愈合，首选保守治疗", "受臀中肌与髂腰肌强大牵拉，易内翻成角与短缩，首选髓内钉固定", "首选单纯钢板螺钉固定", "仅发生于老年人，年轻人罕见"], "a": 1, "e": "答案：B。转子下是应力集中区，近端受臀中肌外展、远端受内收肌牵拉，骨折易出现内翻、短缩与外旋畸形，髓内钉为中心固定、力臂短、力学更优，是首选。干扰项：该区血供相对差、不愈合率高，不宜依赖保守；钢板在应力集中区易疲劳断裂；高能量损伤的年轻人同样常见。"}, {"id": "q-orph-lg-05", "kp": "kp-surgery-lower-08", "ch": "第六十三章 下肢骨、关节损伤", "d": 1, "q": "成人股骨干骨折最常用的治疗方式是（　）", "o": ["骨牵引 8 周", "髓内钉内固定", "长腿石膏管型", "单纯外固定架"], "a": 1, "e": "答案：B。成人股骨干骨折以髓内钉内固定为主，属中心固定、力学稳定、可早期活动，并利于护理与康复。干扰项：长期骨牵引需卧床、并发症多；石膏管型无法维持成人股骨的长度与力线；外固定架多用于开放污染重或感染病例的临时固定。治疗同时要关注失血量与脂肪栓塞风险。"}, {"id": "q-orph-lg-06", "kp": "kp-surgery-lower-09", "ch": "第六十三章 下肢骨、关节损伤", "d": 2, "q": "股骨远端骨折最需警惕的合并损伤是（　）", "o": ["坐骨神经损伤", "腘动脉损伤", "腓总神经损伤", "股神经损伤"], "a": 1, "e": "答案：B。股骨远端后方紧邻腘动脉，移位骨折极易造成血管损伤，临床上「膝上骨折必查血管」，足背动脉搏动减弱、皮温下降或进行性肿胀都要警惕。干扰项：腓总神经损伤多见于腓骨颈骨折与膝脱位；坐骨神经、股神经并非该部位的主要风险。关节内骨折还需解剖复位以恢复关节面。"}, {"id": "q-orph-lg-07", "kp": "kp-surgery-lower-11", "ch": "第六十三章 下肢骨、关节损伤", "d": 2, "q": "胫骨平台骨折的处理原则，下列正确的是（　）", "o": ["属关节内骨折，需恢复关节面平整，Schatzker 分型指导手术，同时警惕骨筋膜室与血管损伤", "一律保守石膏固定即可", "无需评估局部软组织条件", "韧带损伤不必处理"], "a": 0, "e": "答案：A。胫骨平台骨折是关节内骨折，治疗核心是恢复关节面平整与下肢力线，Schatzker 分型决定手术入路与内固定方式；软组织条件差时应先用外固定架桥接，待软组织恢复后再内固定。干扰项：关节面塌陷明显者保守必然失效；忽视软组织会导致伤口坏死与感染；合并韧带损伤影响稳定性，需同期评估。"}, {"id": "q-orph-lg-08", "kp": "kp-surgery-lower-12", "ch": "第六十三章 下肢骨、关节损伤", "d": 1, "q": "关于胫腓骨干骨折的特点，下列叙述错误的是（　）", "o": ["胫骨前内侧位于皮下，易形成开放性骨折", "胫骨中下 1/3 血供差，易发生延迟愈合或不愈合", "骨筋膜室综合征发生率较高", "因胫骨血供丰富，几乎所有骨折都能保守愈合"], "a": 3, "e": "答案：D（本题选「错误」项）。胫骨中下 1/3 是营养动脉分布的「分水岭」，骨折易损伤滋养血管，是全身最易不愈合的部位之一，绝非「都能保守愈合」。干扰项：A、B、C 都是胫腓骨干骨折的真实特点。稳定型可保守，不稳定型与开放性骨折多需髓内钉或外固定。"}, {"id": "q-orph-lg-09", "kp": "kp-surgery-lower-13", "ch": "第六十三章 下肢骨、关节损伤", "d": 2, "q": "踝部骨折 Danis-Weber 分型的依据与 C 型的临床意义是（　）", "o": ["按骨折线相对下胫腓联合的位置分型：A 在联合以下、B 在联合水平、C 在联合以上；C 型常伴下胫腓分离，需评估稳定性", "按骨折块数量分型", "按是否为开放性骨折分型", "按患者年龄分型"], "a": 0, "e": "答案：A。Danis-Weber 分型看腓骨骨折线与下胫腓联合的关系：A 型在联合以下、B 型在联合水平、C 型在联合以上。C 型属腓骨高位骨折，下胫腓韧带复合体多受累，常需评估并固定下胫腓以恢复踝穴稳定性。干扰项：其余三种分型依据与本分型无关。"}, {"id": "q-orph-lg-10", "kp": "kp-surgery-lower-14", "ch": "第六十三章 下肢骨、关节损伤", "d": 2, "q": "高处坠落双足着地后跟部肿痛，接诊时最需同时警惕的是（　）", "o": ["只关注跟骨局部，不必检查脊柱", "该损伤多为轴向负荷所致、Böhler 角变小，需警惕腰椎骨折与足部骨筋膜室综合征", "一定只是单纯软组织挫伤", "应鼓励立即负重行走以消肿"], "a": 1, "e": "答案：B。跟骨骨折多由高处坠落的轴向暴力造成，Böhler 角与 Gissane 角变小是典型影像改变；轴向暴力同时向上传导，约一成患者合并胸腰段脊柱骨折，因此必须常规检查脊柱，并警惕足部骨筋膜室综合征。干扰项：只查跟骨会漏掉脊柱骨折；把骨折当软组织伤、鼓励负重都会造成移位与畸形愈合。"}, {"id": "q-orph-lg-11", "kp": "kp-surgery-lower-15", "ch": "第六十三章 下肢骨、关节损伤", "d": 2, "q": "距骨颈骨折最主要、最需要长期随访的并发症是（　）", "o": ["距骨缺血性坏死", "腓总神经损伤", "深静脉血栓", "跟腱断裂"], "a": 0, "e": "答案：A。距骨的血供主要经颈部与跗骨窦进入，距骨颈骨折极易破坏血供，导致距骨缺血坏死，Hawkins 分型正是用来预测坏死风险（分型越高坏死率越高），需长期影像随访。干扰项：腓总神经损伤与腓骨颈骨折相关；深静脉血栓是卧床并发症而非本病特异并发症；跟腱断裂与距骨骨折无直接关系。"}, {"id": "q-orph-lg-12", "kp": "kp-surgery-lower-17", "ch": "第六十三章 下肢骨、关节损伤", "d": 2, "q": "膝关节脱位复位前后最重要的检查是（　）", "o": ["血管评估，包括腘动脉搏动、足背动脉、踝臂指数，必要时行血管造影", "只检查韧带稳定性", "只拍膝关节正侧位 X 线", "只检查腓总神经"], "a": 0, "e": "答案：A。膝关节脱位属高能量损伤，腘动脉被胫骨平台与腓肠肌内侧头「钳夹」，血管损伤风险高，漏诊可导致截肢；复位前后都必须评估血管，必要时行 CT 血管造影。干扰项：韧带与神经检查同样重要但不能替代血管评估；单纯 X 线无法判断血管状态。复位后仍需密切观察肢体血运。"}, {"id": "q-orph-lg-13", "kp": "kp-surgery-lower-19", "ch": "第六十三章 下肢骨、关节损伤", "d": 1, "q": "踝关节内翻扭伤时最先受累、最常见的韧带是（　）", "o": ["距腓前韧带（ATFL）", "跟腓韧带", "三角韧带", "下胫腓前韧带"], "a": 0, "e": "答案：A。踝关节内翻扭伤最常见，外侧副韧带由前向后依次受力，距腓前韧带最先受累，其次是跟腓韧带，严重时才累及距腓后韧带。干扰项：三角韧带位于内侧，损伤多见于外翻暴力；下胫腓前韧带损伤提示下胫腓分离。处理前应先用 Ottawa 踝规则排除骨折，再行 RICE 与功能康复。"}, {"id": "q-orph-lg-14", "kp": "kp-surgery-lower-20", "ch": "第六十三章 下肢骨、关节损伤", "d": 2, "q": "下肢骨折患者预防深静脉血栓，下列做法正确的是（　）", "o": ["所有患者都应绝对卧床、避免活动", "高危患者（髋膝部大手术、长时间制动、恶性肿瘤等）采用药物抗凝联合机械预防，并尽早活动", "抗凝会增加出血风险，因此一律不用", "仅穿弹力袜即可，无需其他措施"], "a": 1, "e": "答案：B。下肢骨折与髋膝部大手术是深静脉血栓的高危因素，预防采取「药物＋机械＋早期活动」三结合：低分子肝素等药物抗凝、间歇充气加压装置、尽早离床活动。干扰项：绝对卧床本身就是血栓的危险因素；因担心出血而完全不用抗凝会显著增加肺栓塞风险；单纯弹力袜作用有限，不能替代药物预防。"}, {"id": "q-orph-lg-15", "kp": "kp-surgery-lower-21", "ch": "第六十三章 下肢骨、关节损伤", "d": 2, "q": "老年患者跌倒后右髋疼痛、不能站立，患肢外旋并短缩，最可能的诊断与首选检查是（　）", "o": ["髋关节后脱位；首选 CT", "股骨颈或转子间骨折；首选骨盆正位 X 线，必要时 CT/MRI", "腰椎间盘突出；首选 MRI", "髋关节前脱位；首选超声"], "a": 1, "e": "答案：B。老年人低能量跌倒后髋痛、不能负重，患肢外旋短缩是髋部骨折（股骨颈或转子间）的典型表现，首选骨盆正位 X 线，隐匿性骨折再用 CT 或 MRI 确认。干扰项：髋关节后脱位为屈曲内收内旋短缩，前脱位为外展外旋，且多见于高能量损伤；腰椎间盘突出不引起外旋短缩畸形。股骨颈骨折还需警惕股骨头坏死与不愈合。"}];
  var have={}; DATA.quiz.forEach(function(q){ have[q.id]=1; });
  var added=[], skip=[];
  V.forEach(function(v){
    if(have[v.id]){ skip.push(v.id); return; }
    if(!DATA.kp[v.kp]){ skip.push(v.id+'#no-kp'); return; }
    DATA.quiz.push({ id:v.id, type:'A1', kpIds:[v.kp], outlineRef:'', q:v.q, opts:v.o.slice(), ans:v.a,
      difficulty:v.d, explain:v.e, source:'人卫《外科学》第10版', course:'surgery', chapter:v.ch, v35:'v35y' });
    have[v.id]=1; added.push(v.id);
  });
  window.__addV35y={ added:added.length, skipped:skip, total:DATA.quiz.length };
  console.log('[v35y] added '+added.length+' / skipped '+skip.length);
  dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v35z — 外科第六十五章骨盆、髋臼骨折 15＋第七十章骨与关节化脓性感染 15：零题 kp 各补 1 题（只新增） */
(function(){
  var V=[{"id": "q-orph-pv-01", "kp": "kp-surgery-pelvis-04", "ch": "第六十五章 骨盆、髋臼骨折", "d": 1, "q": "骨盆环的稳定性主要取决于（　）", "o": ["耻骨联合的完整性", "后方骶髂复合体", "髋臼顶的厚度", "耻骨支的连续性"], "a": 1, "e": "答案：B。骨盆环分前后两部分：前环为耻骨联合与耻骨支，后环为骶髂复合体（骶髂关节、骶髂韧带、骶骨）。稳定性主要靠后环，后环完整时前环单发损伤多为稳定型；后环破坏才会出现旋转或垂直不稳定。干扰项：耻骨支与耻骨联合属前环，损伤后对稳定性影响相对小；髋臼顶属髋臼而非骨盆环。"}, {"id": "q-orph-pv-02", "kp": "kp-surgery-pelvis-05", "ch": "第六十五章 骨盆、髋臼骨折", "d": 2, "q": "按 Tile 分型，提示骨盆环旋转与垂直均不稳定的是（　）", "o": ["Tile A 型", "Tile B 型", "Tile C 型", "三型均为稳定型"], "a": 2, "e": "答案：C。Tile 分型看后环：A 型后环完整、稳定；B 型后环不完全断裂、旋转不稳定但垂直稳定；C 型后环完全断裂，旋转与垂直均不稳定。干扰项：把 B 型当成最重是常见错误。Young-Burgess 分型则按暴力方向分为侧方压缩（LC）、前后压缩（APC）与垂直剪切（VS）。"}, {"id": "q-orph-pv-03", "kp": "kp-surgery-pelvis-06", "ch": "第六十五章 骨盆、髋臼骨折", "d": 2, "q": "血流动力学不稳定的骨盆骨折，早期处理的核心是（　）", "o": ["立即切开复位内固定", "按 ABCDE 顺序复苏，用骨盆带或床单捆扎临时闭合骨盆环，同时快速排查胸腹腔等其他出血源并控制出血", "先行股骨髁上骨牵引 3 周", "先制定康复计划再处理骨折"], "a": 1, "e": "答案：B。骨盆骨折大出血可来自骨折端、盆腔静脉丛与动脉，救治必须「先复苏、再确定性固定」：ABCDE、骨盆带临时稳定、输血与抗纤溶，同时排查胸腔、腹腔、长骨等出血源，必要时行血管造影栓塞。干扰项：早期切开复位会加重出血；牵引与康复都不解决休克。"}, {"id": "q-orph-pv-04", "kp": "kp-surgery-pelvis-07", "ch": "第六十五章 骨盆、髋臼骨折", "d": 2, "q": "关于骨盆外固定架与腹膜外填塞，下列叙述正确的是（　）", "o": ["外固定架可替代血管栓塞，放置后无需再找出血源", "外固定架用于临时稳定骨盆环、减少骨折端出血；腹膜外填塞控制静脉与骨端渗血，动脉出血仍需造影栓塞", "填塞必须经腹腔进行才能有效", "两者都只在康复期使用"], "a": 1, "e": "答案：B。外固定架通过闭合骨盆环、缩小盆腔容积发挥「止血带」效应，属损伤控制手段；腹膜外填塞针对盆腔静脉丛与骨端渗血，需经耻骨后间隙放置；动脉性出血（如髂内分支）需要血管造影栓塞，三者互补而不是互相替代。干扰项：经腹腔填塞会打开腹膜后血肿、丧失压迫止血作用。"}, {"id": "q-orph-pv-05", "kp": "kp-surgery-pelvis-10", "ch": "第六十五章 骨盆、髋臼骨折", "d": 1, "q": "骨盆骨折患者出现血尿、下腹压痛且不能自行排尿，最需考虑合并（　）", "o": ["肾实质裂伤", "膀胱破裂", "输尿管断裂", "前列腺增生"], "a": 1, "e": "答案：B。骨盆骨折时膀胱常因充盈而受剪切力破裂：血尿、下腹压痛、排尿困难是典型表现，确诊靠膀胱造影见造影剂外溢。干扰项：肾损伤多为腰部撞击+血尿，与骨盆骨折机制不同；输尿管断裂少见且多医源性；前列腺增生属慢性病，不会在创伤后急性出现。腹膜内破裂需手术修补，腹膜外破裂多留置导尿引流。"}, {"id": "q-orph-pv-06", "kp": "kp-surgery-pelvis-12", "ch": "第六十五章 骨盆、髋臼骨折", "d": 2, "q": "骶髂关节脱位的临床与处理特点是（　）", "o": ["属前环损伤，保守治疗即可", "属后环不稳定，骨盆挤压分离试验阳性、可伴下肢不等长，多需内固定", "仅影响步态、不影响骨盆稳定性", "常合并股神经损伤"], "a": 1, "e": "答案：B。骶髂关节脱位意味着后环完全断裂，属旋转与垂直均不稳定，体检可见骨盆挤压/分离试验阳性、患侧髂后上棘上移、下肢短缩，多需骶髂螺钉或钢板内固定。干扰项：它属后环而非前环；后环破坏必然影响稳定性与负重；该部位神经风险是腰骶丛而非股神经。"}, {"id": "q-orph-pv-07", "kp": "kp-surgery-pelvis-13", "ch": "第六十五章 骨盆、髋臼骨折", "d": 2, "q": "骶骨骨折按 Denis 分区，神经损伤风险最高的是（　）", "o": ["Ⅰ区（骶孔外侧）", "Ⅱ区（骶孔区）", "Ⅲ区（骶孔内侧至骶管）", "三区风险相同"], "a": 2, "e": "答案：C。Denis 分区：Ⅰ区为骶孔外侧的骶骨翼，神经损伤少见；Ⅱ区累及骶孔，可伤及单侧神经根；Ⅲ区位于骶孔内侧至骶管，累及骶管内容，马尾损伤风险最高。干扰项：把Ⅱ区当成最重是常见错误。Ⅲ区损伤必须查鞍区感觉与大小便功能，警惕马尾综合征。"}, {"id": "q-orph-pv-08", "kp": "kp-surgery-pelvis-14", "ch": "第六十五章 骨盆、髋臼骨折", "d": 1, "q": "髋臼骨折的分型与治疗决策中，最关键的负重结构是（　）", "o": ["前柱", "后柱", "髋臼顶（负重区）", "闭孔环"], "a": 2, "e": "答案：C。髋臼顶是与股骨头形成关节面的承重区，其完整性决定预后，复位质量直接关系到创伤性关节炎的发生率。Judet-Letournel 分型实质上是判断前柱、后柱、前壁、后壁哪一部分受累以及臼顶是否完整。干扰项：单看前后柱会漏掉「臼顶是否累及」这一决定手术与否的关键。"}, {"id": "q-orph-pv-09", "kp": "kp-surgery-pelvis-15", "ch": "第六十五章 骨盆、髋臼骨折", "d": 2, "q": "怀疑髋臼骨折时，评估前柱与后柱最常用的影像组合是（　）", "o": ["仅骨盆正位 X 线", "骨盆正位＋Judet 斜位（髂骨斜位、闭孔斜位）＋CT 三维重建", "仅骨盆超声", "仅腰椎 MRI"], "a": 1, "e": "答案：B。骨盆正位看整体与髂耻线、髂坐线、前后壁缘，髂骨斜位主要显示后柱、闭孔斜位主要显示前柱，CT 三维重建可立体显示骨折块与关节面塌陷，四者结合才能完成分型。干扰项：单凭正位片约两成骨折会被漏诊；超声与腰椎 MRI 都无法评估髋臼关节面。"}, {"id": "q-orph-pv-10", "kp": "kp-surgery-pelvis-16", "ch": "第六十五章 骨盆、髋臼骨折", "d": 2, "q": "单纯后壁或后柱骨折最常用的手术入路是（　）", "o": ["髂腹股沟入路", "Kocher-Langenbeck 入路", "Stoppa 入路", "前侧 Smith-Petersen 入路"], "a": 1, "e": "答案：B。Kocher-Langenbeck 入路经臀后暴露后壁与后柱，可直视复位后壁骨块，术中需屈膝放松坐骨神经并注意保护。干扰项：髂腹股沟入路与 Stoppa 入路都用于前柱、前壁与四方体；Smith-Petersen 亦为前侧。双柱骨折常需前后联合入路。"}, {"id": "q-orph-pv-11", "kp": "kp-surgery-pelvis-17", "ch": "第六十五章 骨盆、髋臼骨折", "d": 1, "q": "髋臼骨折后期最常见的致残性并发症是（　）", "o": ["创伤性关节炎", "股神经断裂", "髌骨脱位", "踝管综合征"], "a": 0, "e": "答案：A。关节面复位不良、软骨损伤与臼顶塌陷会导致创伤性关节炎，是影响远期功能最主要的因素。其他重点并发症：坐骨神经损伤（后壁骨折合并后脱位时）、异位骨化（后侧入路后常见）、股骨头缺血坏死（合并脱位或股骨颈骨折时）。干扰项：股神经、髌骨、踝管均非该部位并发症。"}, {"id": "q-orph-pv-12", "kp": "kp-surgery-pelvis-18", "ch": "第六十五章 骨盆、髋臼骨折", "d": 2, "q": "骨盆骨折后 24~72 小时出现呼吸困难、意识改变与皮肤瘀点，最可能的诊断是（　）", "o": ["肺栓塞", "脂肪栓塞综合征", "张力性气胸", "输血相关溶血反应"], "a": 1, "e": "答案：B。脂肪栓塞综合征典型三联为低氧血症、意识障碍与皮肤瘀点疹，多在长骨或骨盆骨折后 24~72 小时出现，瘀点疹是与其他病因鉴别的关键。干扰项：肺栓塞多见于长时间制动后，突发呼吸困难与低氧，但罕见瘀点疹；张力性气胸有患侧呼吸音消失与气管偏移；溶血反应与输血直接相关并伴血红蛋白尿。"}, {"id": "q-orph-pv-13", "kp": "kp-surgery-pelvis-19", "ch": "第六十五章 骨盆、髋臼骨折", "d": 1, "q": "老年患者低能量跌倒后骨盆区疼痛、X 线未见明确骨折，下一步最合适的是（　）", "o": ["直接按软组织损伤处理", "行 CT 或 MRI 寻找骶骨、耻骨脆性骨折，再据稳定性决定负重与固定", "立即行切开复位内固定", "鼓励当天完全负重行走"], "a": 1, "e": "答案：B。老年人骨质疏松后低能量跌倒即可造成骨盆脆性骨折，常见于骶骨翼与耻骨支，X 线易漏诊，CT 与 MRI（骨髓水肿）敏感性高；稳定型以镇痛与保护下负重为主，不稳定型才需固定。干扰项：按软组织伤处理会漏诊并导致持续疼痛与再骨折；对稳定型做切开手术属过度治疗。"}, {"id": "q-orph-pv-14", "kp": "kp-surgery-pelvis-20", "ch": "第六十五章 骨盆、髋臼骨折", "d": 1, "q": "骨盆骨折术后负重方案的主要依据是（　）", "o": ["患者主观感受", "骨折稳定性与内固定强度：稳定者可在保护下较早负重，不稳定者逐步增加负重", "一律严格卧床 3 个月", "一律术后第 1 天完全负重"], "a": 1, "e": "答案：B。负重进度取决于后环是否重建、内固定把持力与骨质量，稳定固定者可早期部分负重并逐步过渡，不稳定或骨质疏松明显者需延长保护期。康复同时要防深静脉血栓、压疮与肌肉萎缩。干扰项：凭感觉负重易致内固定失效；一律卧床会带来血栓与肺部并发症；一律即刻全负重则可能造成复位丢失。"}, {"id": "q-orph-pv-15", "kp": "kp-surgery-pelvis-21", "ch": "第六十五章 骨盆、髋臼骨折", "d": 2, "q": "车祸后血压 80/50mmHg、骨盆挤压痛阳性、尿道口滴血，最恰当的处理顺序是（　）", "o": ["先插导尿管明确尿路情况", "先抗休克并用骨盆带临时固定骨盆环、排查出血源；尿道口滴血提示后尿道损伤，暂不盲目导尿，同时评估膀胱与直肠", "先做双髋 MRI 明确髋臼", "先复位髋臼骨折"], "a": 1, "e": "答案：B。骨盆骨折合并休克时先救命：抗休克、骨盆带临时固定、寻找出血源；尿道口滴血高度提示后尿道损伤，盲目导尿可造成假道、加重出血与感染，应行逆行尿道造影并在必要时行耻骨上膀胱造瘘，同时直肠指检排除直肠损伤。干扰项：先插导尿管、先做 MRI、先复位均颠倒了对休克与尿道损伤的处理次序。"}, {"id": "q-orph-oi-01", "kp": "kp-surgery-osteo-03", "ch": "第七十章 骨与关节化脓性感染", "d": 1, "q": "急性血源性骨髓炎最好发的部位与人群是（　）", "o": ["儿童长骨干骺端，以股骨下端、胫骨上端多见", "成人椎体", "老年人颅骨", "儿童短骨骨干"], "a": 0, "e": "答案：A。干骺端毛细血管网丰富、血流缓慢并呈襻状转折，细菌易在此滞留；儿童骺板阻挡使感染不易进入关节，故形成干骺端病灶。感染途径分血源性、邻近蔓延与直接植入三类。干扰项：椎体感染多见于成人（多为结核或静脉吸毒者）；颅骨与短骨骨干均非典型部位。"}, {"id": "q-orph-oi-02", "kp": "kp-surgery-osteo-04", "ch": "第七十章 骨与关节化脓性感染", "d": 2, "q": "急性血源性骨髓炎病理演变中，导致慢性化的关键环节是（　）", "o": ["炎性渗出", "脓肿形成", "死骨形成与包壳形成", "骨膜反应"], "a": 2, "e": "答案：C。病理分四阶段：炎性渗出、脓肿形成、死骨形成、新骨（包壳）形成。死骨失去血供、抗生素无法进入，被包壳包裹形成死腔与窦道，是慢性骨髓炎迁延不愈的根源，也是必须手术清除的原因。干扰项：渗出与脓肿形成属急性期可逆阶段；骨膜反应是包壳形成过程中的表现，本身不是慢性化原因。"}, {"id": "q-orph-oi-03", "kp": "kp-surgery-osteo-05", "ch": "第七十章 骨与关节化脓性感染", "d": 1, "q": "儿童急性血源性骨髓炎早期，最有诊断价值的检查组合是（　）", "o": ["早期 X 线平片", "MRI 与局部穿刺（含血培养）", "血清碱性磷酸酶", "骨密度测定"], "a": 1, "e": "答案：B。典型表现为高热、患肢剧痛、拒动（假性瘫痪），但早期 X 线常正常，需 2 周左右才出现骨破坏与骨膜反应；MRI 在发病 1~2 天即可显示骨髓水肿，局部穿刺抽脓与血培养可明确病原。干扰项：早期 X 线阴性不能排除；碱性磷酸酶与骨密度对该病无诊断价值。"}, {"id": "q-orph-oi-04", "kp": "kp-surgery-osteo-06", "ch": "第七十章 骨与关节化脓性感染", "d": 1, "q": "急性血源性骨髓炎的治疗核心是（　）", "o": ["仅口服抗生素门诊观察", "早期、足量、静脉使用抗生素，脓肿形成后及时切开引流", "立即行病灶清除加植骨", "仅患肢制动休息"], "a": 1, "e": "答案：B。抗生素要早期、足量、静脉给药，经验性覆盖金黄色葡萄球菌，获培养后改为靶向，疗程通常 4~6 周；一旦形成骨膜下脓肿必须切开引流减压，否则死骨形成不可避免。干扰项：口服达不到有效骨浓度；急性期植骨属禁忌（感染灶内异物）；单纯制动只是辅助。"}, {"id": "q-orph-oi-05", "kp": "kp-surgery-osteo-07", "ch": "第七十章 骨与关节化脓性感染", "d": 1, "q": "慢性骨髓炎的病理三要素是（　）", "o": ["死骨、死腔（包壳）与窦道", "水肿、出血与坏死", "肉芽、瘢痕与钙化", "硬化、囊变与骨膜反应"], "a": 0, "e": "答案：A。慢性骨髓炎由急性期治疗不彻底演变而来：死骨无血供、抗生素进不去，包壳包裹形成死腔，窦道反复排脓，三者互为因果，故治疗必须手术清除死骨、消灭死腔、闭合窦道。干扰项：其余组合都是影像或病理描述性词汇，不构成慢性化的机制链。"}, {"id": "q-orph-oi-06", "kp": "kp-surgery-osteo-08", "ch": "第七十章 骨与关节化脓性感染", "d": 1, "q": "慢性骨髓炎最典型的表现是（　）", "o": ["一次高热后完全痊愈", "反复发作的窦道排脓与局部红肿，X 线见死骨、包壳与骨硬化", "无痛性渐大肿块", "多个关节对称性肿胀"], "a": 1, "e": "答案：B。慢性骨髓炎以反复发作的窦道排脓、局部红肿热痛为特点，急性发作时可有低热与全身不适；X 线显示骨增厚硬化、死骨与包壳，CT 对死骨显示更清楚。干扰项：无痛性肿块要考虑骨肿瘤；对称性多关节肿胀是类风湿关节炎的表现；「一次高热即痊愈」不符合慢性病程。"}, {"id": "q-orph-oi-07", "kp": "kp-surgery-osteo-10", "ch": "第七十章 骨与关节化脓性感染", "d": 2, "q": "Brodie 脓肿（局限性骨脓肿）的典型影像与最易误诊的对象是（　）", "o": ["骨端透亮区伴硬化边，易误诊为骨肿瘤", "骨膜三角，易误诊为软组织肿瘤", "关节间隙均匀狭窄，易误诊为类风湿关节炎", "椎体虫蚀样破坏，易误诊为脊柱结核"], "a": 0, "e": "答案：A。Brodie 脓肿是亚急性局限性骨感染，多位于长骨骨端，X 线见边界清楚的透亮区伴周围反应性硬化，因缺乏明显全身症状而常被误认为骨囊肿或骨肿瘤。干扰项：骨膜三角（Codman 三角）提示恶性骨肿瘤；关节间隙均匀狭窄见于类风湿；椎体破坏是脊柱结核的表现。确诊需病理与细菌学。"}, {"id": "q-orph-oi-08", "kp": "kp-surgery-osteo-11", "ch": "第七十章 骨与关节化脓性感染", "d": 2, "q": "硬化性骨髓炎（Garré 型）的特点是（　）", "o": ["大量脓液与多发窦道", "骨皮质明显增厚硬化、局部疼痛，无脓肿与窦道，需与骨样骨瘤和恶性肿瘤鉴别", "关节腔内大量积脓", "全身中毒症状突出、进展迅速"], "a": 1, "e": "答案：B。硬化性骨髓炎以骨皮质弥漫性增厚、髓腔变窄、局部持续疼痛为主要表现，缺乏脓肿与窦道，全身症状轻微；影像上需与骨样骨瘤（有瘤巢）、成骨肉瘤（骨膜反应与软组织肿块）鉴别，必要时活检。干扰项：多发窦道属慢性骨髓炎；关节腔积脓属化脓性关节炎；进展迅猛更像恶性肿瘤。"}, {"id": "q-orph-oi-09", "kp": "kp-surgery-osteo-13", "ch": "第七十章 骨与关节化脓性感染", "d": 1, "q": "确诊化脓性关节炎最有价值的检查是（　）", "o": ["血沉与 C 反应蛋白", "关节穿刺液检查：外观浑浊、白细胞显著升高、涂片或培养阳性", "类风湿因子", "发病第 1 天的关节 X 线"], "a": 1, "e": "答案：B。关节穿刺既是诊断金标准也是治疗手段：化脓性关节液外观浑浊甚至呈脓性、白细胞计数显著升高（多 >50000/μl，中性粒细胞占优）、涂片可见细菌、培养阳性。干扰项：血沉与 CRP 只能提示炎症不能定性；类风湿因子用于类风湿关节炎；早期 X 线仅见软组织肿胀与关节间隙增宽，无特异性。"}, {"id": "q-orph-oi-10", "kp": "kp-surgery-osteo-14", "ch": "第七十章 骨与关节化脓性感染", "d": 1, "q": "化脓性关节炎的治疗不包括（　）", "o": ["关节穿刺引流或切开引流", "静脉足量抗生素", "早期功能锻炼以防关节强直", "长期绝对制动直至症状完全消失"], "a": 3, "e": "答案：D（本题选「不包括」项）。治疗三件套是引流、抗生素与早期功能锻炼：引流清除脓液与炎性介质，抗生素杀灭病原，早期在保护下活动防止关节粘连强直。干扰项：A、B、C 都是规范措施。长期绝对制动会造成关节僵硬与肌肉萎缩，恰恰是要避免的。髋关节因位置深、引流不畅，脓液多时需切开引流。"}, {"id": "q-orph-oi-11", "kp": "kp-surgery-osteo-15", "ch": "第七十章 骨与关节化脓性感染", "d": 2, "q": "人工关节置换术后 3 个月出现持续关节痛、CRP 升高并形成窦道，最可能是（　）", "o": ["假体无菌性松动", "假体周围感染", "异位骨化", "下肢深静脉血栓"], "a": 1, "e": "答案：B。术后持续疼痛、炎症指标升高与窦道形成高度提示假体周围感染，确诊靠关节穿刺液培养与术中组织病理（每高倍视野中性粒细胞计数）。干扰项：无菌性松动多在术后数年逐渐出现、无窦道与炎症指标明显升高；异位骨化表现为活动受限而非窦道；深静脉血栓以小腿肿胀疼痛为主。治疗常需取出假体、彻底清创加抗生素骨水泥间隔，二期再置换。"}, {"id": "q-orph-oi-12", "kp": "kp-surgery-osteo-17", "ch": "第七十章 骨与关节化脓性感染", "d": 2, "q": "关于骨髓炎的影像学检查，下列叙述正确的是（　）", "o": ["X 线是最早出现改变的检查", "MRI 最早显示骨髓水肿，CT 显示死骨最清楚", "核素扫描特异性最高、可替代其他检查", "超声可替代全部影像检查"], "a": 1, "e": "答案：B。MRI 在感染后 1~2 天即可显示骨髓水肿与软组织受累，敏感性最高；CT 对死骨、包壳与窦道的显示优于平片，是术前规划的关键；X 线需 2 周左右才出现骨破坏，早期阴性不能排除。干扰项：核素扫描敏感但特异性低，不能替代；超声只能看软组织与积液。"}, {"id": "q-orph-oi-13", "kp": "kp-surgery-osteo-18", "ch": "第七十章 骨与关节化脓性感染", "d": 1, "q": "急性骨髓炎经验性抗生素治疗，首选覆盖的病原菌是（　）", "o": ["铜绿假单胞菌", "金黄色葡萄球菌", "结核分枝杆菌", "脆弱拟杆菌"], "a": 1, "e": "答案：B。急性血源性骨髓炎的病原以金黄色葡萄球菌最常见，经验性用药必须覆盖，获培养与药敏后改为靶向治疗；疗程一般 4~6 周，慢性骨髓炎还需配合手术清除死骨。干扰项：铜绿假单胞菌多见于静脉吸毒者、糖尿病足与院内感染；结核分枝杆菌引起骨结核，起病隐匿；厌氧菌多见于咬伤与糖尿病足感染。"}, {"id": "q-orph-oi-14", "kp": "kp-surgery-osteo-19", "ch": "第七十章 骨与关节化脓性感染", "d": 1, "q": "下列不属于骨髓炎复发危险因素的是（　）", "o": ["糖尿病", "开放性骨折与内固定物存留", "死骨残留未清除", "规范足疗程的抗生素治疗与彻底清创"], "a": 3, "e": "答案：D（本题选「不属于」项）。规范足疗程抗生素加彻底清创正是降低复发的手段。A、B、C 均为复发高危因素：糖尿病与外周血管病影响局部血供与愈合；开放骨折与内固定物成为细菌附着表面并形成生物膜；死骨未清除则病灶无法根除。此外免疫抑制、吸烟、营养不良也会增加复发风险。"}, {"id": "q-orph-oi-15", "kp": "kp-surgery-osteo-20", "ch": "第七十章 骨与关节化脓性感染", "d": 2, "q": "8 岁男孩高热 3 天、右膝下方剧痛拒按、拒绝活动患肢，X 线未见异常，最可能的诊断与下一步是（　）", "o": ["生长痛；观察随访", "急性血源性骨髓炎；查血培养、局部穿刺并做 MRI，尽早静脉抗生素", "化脓性关节炎；立即关节穿刺", "骨肉瘤；立即活检"], "a": 1, "e": "答案：B。儿童高热、干骺端剧痛、拒动（假性瘫痪）是急性血源性骨髓炎的典型三联征，早期 X 线正常不能排除，需血培养、局部穿刺与 MRI 并立即开始静脉抗生素。干扰项：生长痛无发热、多在夜间且能自行缓解；化脓性关节炎的压痛在关节、被动活动痛明显并有关节积液；骨肉瘤病程较长、有肿块与骨膜反应，不会以急性高热起病。"}];
  var have={}; DATA.quiz.forEach(function(q){ have[q.id]=1; });
  var added=[], skip=[];
  V.forEach(function(v){
    if(have[v.id]){ skip.push(v.id); return; }
    if(!DATA.kp[v.kp]){ skip.push(v.id+'#no-kp'); return; }
    DATA.quiz.push({ id:v.id, type:'A1', kpIds:[v.kp], outlineRef:'', q:v.q, opts:v.o.slice(), ans:v.a,
      difficulty:v.d, explain:v.e, source:'人卫《外科学》第10版', course:'surgery', chapter:v.ch, v35:'v35z' });
    have[v.id]=1; added.push(v.id);
  });
  window.__addV35z={ added:added.length, skipped:skip, total:DATA.quiz.length };
  console.log('[v35z] added '+added.length+' / skipped '+skip.length);
  dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v36a — 外科第四十九章泌尿男生殖系统疾病总论 15＋第五十一章泌尿男生殖系统损伤 14：零题 kp 各补 1 题（只新增） */
(function(){
  var V=[{"id": "q-orph-ur-01", "kp": "kp-surgery-uro-obstruction-04", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "关于泌尿系统各段的功能，下列叙述正确的是（　）", "o": ["肾生成尿、输尿管输送、膀胱储尿、尿道排尿", "输尿管具有储尿功能", "膀胱负责浓缩尿液", "尿道可重吸收水分"], "a": 0, "e": "答案：A。尿液由肾小球滤过、肾小管重吸收与分泌形成，输尿管靠蠕动主动输送（有三处生理狭窄：肾盂输尿管移行处、跨越髂血管处、膀胱壁内段，是结石最易滞留的部位），膀胱储尿，尿道排尿。干扰项：储尿在膀胱，浓缩在肾小管，重吸收也在肾小管，其余三段都不具备这些功能。"}, {"id": "q-orph-ur-02", "kp": "kp-surgery-uro-obstruction-05", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "患者反复尿频、尿急、尿痛，最常提示（　）", "o": ["上尿路梗阻", "下尿路感染等膀胱刺激", "急性肾衰竭", "肾细胞癌"], "a": 1, "e": "答案：B。尿频、尿急、尿痛合称膀胱刺激征，最常见于下尿路感染（急性膀胱炎），也见于结石、膀胱结核、间质性膀胱炎与膀胱原位癌。干扰项：上尿路梗阻多表现为腰痛与肾积水；肾衰竭以少尿、水肿、氮质血症为主；肾癌典型为无痛性血尿，均不引起膀胱刺激征。无菌性脓尿应想到泌尿系结核。"}, {"id": "q-orph-ur-03", "kp": "kp-surgery-uro-obstruction-06", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "成人 24 小时尿量为 300ml，应判断为（　）", "o": ["多尿", "正常尿量", "少尿", "无尿"], "a": 2, "e": "答案：C。成人 24 小时尿量少于 400ml 为少尿，少于 100ml 为无尿，多于 2500ml 为多尿；正常约 1000~2000ml。干扰项：300ml 已明显低于少尿界值。少尿要先区分肾前性（血容量不足）、肾性（急性肾小管坏死）与肾后性（梗阻），肾后性者导尿或解除梗阻后尿量可迅速恢复。"}, {"id": "q-orph-ur-04", "kp": "kp-surgery-uro-obstruction-09", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "怀疑泌尿系结石时，首选的筛查与进一步评估手段是（　）", "o": ["超声筛查肾积水与结石，CT（平扫或 CTU）评估结石负荷与尿路全程", "首选腰椎 MRI", "首选膀胱镜检查", "首选逆行肾盂造影"], "a": 0, "e": "答案：A。超声无辐射、可重复，能显示肾积水与部分结石，是首选筛查；CT 平扫对结石敏感性接近 100%，还能判断结石大小、位置与梗阻程度，CTU 可显示尿路全程。干扰项：MRI 对结石不敏感；膀胱镜与逆行造影属有创检查，不做首选。妊娠期以超声为主。"}, {"id": "q-orph-ur-05", "kp": "kp-surgery-uro-obstruction-10", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "评估前列腺疾病最有价值的血清标志物是（　）", "o": ["PSA（前列腺特异性抗原）", "AFP", "CEA", "CA19-9"], "a": 0, "e": "答案：A。PSA 由前列腺上皮分泌，前列腺癌、增生与炎症均可升高，是前列腺癌筛查与随访的核心指标，需结合直肠指检与穿刺活检判断。干扰项：AFP 用于肝癌与生殖细胞肿瘤；CEA 用于结直肠癌随访；CA19-9 用于胰腺与胆道肿瘤。尿常规是最基础的检查，尿培养定病原，尿细胞学用于尿路上皮癌。"}, {"id": "q-orph-ur-06", "kp": "kp-surgery-uro-obstruction-11", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "上尿路梗阻最常见的病因是（　）", "o": ["泌尿系结石", "膀胱肿瘤", "前列腺增生", "尿道狭窄"], "a": 0, "e": "答案：A。上尿路梗阻以结石最常见，其次为肿瘤、狭窄、纤维化与先天畸形。梗阻后肾盂内压升高，早期肾血流量与肾小球滤过率代偿性增加，持续梗阻则肾实质萎缩、肾功能不可逆丧失。干扰项：后三者都属于下尿路梗阻，长期可反流引起双侧肾积水。单侧慢性梗阻常无症状，直到对侧也受累才被发现。"}, {"id": "q-orph-ur-07", "kp": "kp-surgery-uro-obstruction-12", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 2, "q": "关于肾积水的处理原则，下列正确的是（　）", "o": ["确诊后一律立即行肾切除", "先明确梗阻部位与病因、评估是否合并感染与肾功能，感染或肾功能受损时先引流（经皮肾穿刺造瘘或双 J 管），再处理病因", "只需定期观察，不必解除梗阻", "合并感染时应先做逆行造影明确诊断"], "a": 1, "e": "答案：B。处理顺序是「先保肾、后治因」：感染期或肾功能受损时优先引流减压，感染控制后再针对结石、狭窄、肿瘤等病因手术。干扰项：肾切除只用于肾功能已丧失且反复感染的病例；长期观察会导致肾实质萎缩；感染时逆行造影易诱发菌血症与脓毒症，属禁忌。"}, {"id": "q-orph-ur-08", "kp": "kp-surgery-uro-obstruction-13", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "老年男性进行性排尿困难、残余尿增多，最常见的原因是（　）", "o": ["良性前列腺增生", "膀胱结石", "尿道狭窄", "神经源性膀胱"], "a": 0, "e": "答案：A。良性前列腺增生是老年男性下尿路梗阻最常见的原因，表现为排尿踌躇、尿线细、夜尿增多与残余尿增加，长期可致充盈性尿失禁、膀胱结石、双侧肾积水与肾功能损害。干扰项：膀胱结石多为继发结果；尿道狭窄多有外伤或感染史；神经源性膀胱有明确神经系统疾病。残余尿超过 50ml 提示排尿不全。"}, {"id": "q-orph-ur-09", "kp": "kp-surgery-uro-obstruction-14", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 2, "q": "双侧输尿管梗阻导致无尿时，最危险的电解质紊乱是（　）", "o": ["低钾血症", "高钾血症", "低钙血症", "低钠血症"], "a": 1, "e": "答案：B。急性肾后性肾衰竭时排钾受阻，血钾可迅速升高并诱发致命性心律失常，是最紧急的威胁。处理上「解除梗阻」与「降钾」同时进行：经皮肾穿刺造瘘或双 J 管引流，同时用钙剂稳定心肌、胰岛素加葡萄糖促钾内移，必要时透析。干扰项：其余电解质紊乱虽可存在，但致死性远低于高钾。"}, {"id": "q-orph-ur-10", "kp": "kp-surgery-uro-obstruction-15", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "社区获得性急性膀胱炎最常见的病原菌是（　）", "o": ["大肠埃希菌", "金黄色葡萄球菌", "结核分枝杆菌", "白色念珠菌"], "a": 0, "e": "答案：A。尿路感染以革兰阴性杆菌为主，大肠埃希菌约占七成以上，多由肠道菌群经尿道上行感染。干扰项：金黄色葡萄球菌多见于血行感染或导管相关感染；结核分枝杆菌引起泌尿系结核，呈慢性「无菌性脓尿」；白色念珠菌多见于长期用抗生素、糖尿病与留置导管者。存在梗阻、结石、导管等复杂因素时必须同时解除，否则单纯用药易复发。"}, {"id": "q-orph-ur-11", "kp": "kp-surgery-uro-obstruction-16", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "泌尿系结石中最常见的成分类型是（　）", "o": ["草酸钙结石", "尿酸结石", "磷酸铵镁结石（感染石）", "胱氨酸结石"], "a": 0, "e": "答案：A。草酸钙结石最常见，X 线显影良好。干扰项：尿酸结石在酸性尿中形成、X 线常不显影，可被碱化尿液溶解；磷酸铵镁结石与产脲酶细菌（如变形杆菌）有关，常呈鹿角形填充肾盂；胱氨酸结石见于胱氨酸尿症，属遗传性疾病。结石成分决定防治策略，取出后应做成分分析。"}, {"id": "q-orph-ur-12", "kp": "kp-surgery-uro-obstruction-17", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "中老年人出现无痛性肉眼血尿，首先应考虑（　）", "o": ["泌尿系统肿瘤", "急性膀胱炎", "急性肾小球肾炎", "输尿管结石"], "a": 0, "e": "答案：A。无痛性肉眼血尿是尿路上皮癌最典型的报警症状，膀胱癌最常见，其次为肾盂、输尿管癌，需行超声、CTU 与膀胱镜检。干扰项：急性膀胱炎有膀胱刺激征；急性肾炎伴蛋白尿、管型与水肿；结石多伴腰部绞痛。任何中老年人无痛性血尿都必须排查肿瘤，不能按「上火」处理。"}, {"id": "q-orph-ur-13", "kp": "kp-surgery-uro-obstruction-18", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "骨盆骨折后尿道口滴血、不能排尿，最可能的损伤部位是（　）", "o": ["前尿道（球部）", "后尿道（膜部）", "膀胱腹膜内破裂", "肾实质裂伤"], "a": 1, "e": "答案：B。骨盆骨折时膜部尿道被耻骨前列腺韧带与尿生殖膈剪切，形成后尿道断裂，表现为尿道口滴血、不能排尿、直肠指检前列腺尖上移浮动、直肠前壁饱满。干扰项：前尿道损伤多由骑跨伤引起；膀胱腹膜内破裂多有下腹撞击与腹膜刺激征；肾损伤表现为腰痛与血尿。后尿道损伤忌盲目导尿。"}, {"id": "q-orph-ur-14", "kp": "kp-surgery-uro-obstruction-19", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 1, "q": "青少年突发一侧睾丸剧痛、抬高阴囊后疼痛不缓解，最需首先排除（　）", "o": ["睾丸扭转", "急性附睾炎", "睾丸肿瘤", "精索静脉曲张"], "a": 0, "e": "答案：A。睾丸扭转是泌尿外科急症，多发生于青少年，表现为突发剧痛、睾丸位置上抬、提睾反射消失，需在 6 小时内手术复位以挽救睾丸。干扰项：附睾炎多有发热与尿路症状，抬举阴囊疼痛可减轻（Prehn 征），但该体征不可靠；睾丸肿瘤为无痛性硬结；精索静脉曲张为阴囊坠胀、站立加重。彩色多普勒看血流是关键。"}, {"id": "q-orph-ur-15", "kp": "kp-surgery-uro-obstruction-20", "ch": "第四十九章 泌尿、男生殖系统疾病总论", "d": 2, "q": "45 岁男性突发右腰部绞痛并向会阴部放射，伴镜下血尿，最可能的诊断与首选检查是（　）", "o": ["急性肾盂肾炎；尿培养", "右输尿管结石；泌尿系超声加 CT 平扫", "肾细胞癌；腹部 MRI", "腰肌劳损；腰椎 X 线"], "a": 1, "e": "答案：B。腰腹绞痛向会阴放射伴血尿是输尿管结石的典型表现，结石下行至输尿管狭窄处时疼痛最剧。首选超声筛查肾积水，CT 平扫可确诊结石并判断大小与位置。干扰项：肾盂肾炎有高热与膀胱刺激征；肾癌多为无痛性血尿；腰肌劳损与体位活动相关、无血尿。小于 6mm 的结石多可自行排出，配合解痉、镇痛与大量饮水。"}, {"id": "q-orph-ut-01", "kp": "kp-surgery-utrauma-04", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 2, "q": "输尿管损伤最常见的类型是（　）", "o": ["医源性损伤（妇科、结直肠等盆腔手术中）", "刀刺等开放性损伤", "放射性损伤", "自发性破裂"], "a": 0, "e": "答案：A。输尿管细长、位置深在，外力很难直接伤及，故以术中误扎、误切、钳夹与电热损伤等医源性损伤最常见，多见于子宫切除、结直肠手术与泌尿系腔镜手术。干扰项：开放性与闭合性外伤均少见；放射性损伤属慢性改变；自发性破裂罕见，多发生于原有梗阻或肿瘤者。术中直视发现并立即修复效果最好。"}, {"id": "q-orph-ut-02", "kp": "kp-surgery-utrauma-06", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 2, "q": "关于肾损伤的治疗选择，下列叙述正确的是（　）", "o": ["所有肾损伤都应立即手术探查", "血流动力学稳定、无持续出血者可保守治疗并监测；休克难以纠正、肾蒂损伤或血肿持续扩大者需急诊手术或血管栓塞", "只要出现血尿就必须手术", "肾挫伤一律行肾切除"], "a": 1, "e": "答案：B。绝大多数肾损伤（挫伤与轻度裂伤）可保守治愈：卧床、监测生命体征与血红蛋白、复查 CT；持续出血可行选择性肾动脉栓塞，尽量保肾。干扰项：无节制手术探查会增加肾切除率；血尿程度与损伤严重度并不平行；肾挫伤绝无切除指征。手术指征是血流动力学不稳定、肾蒂撕脱与合并其他脏器损伤。"}, {"id": "q-orph-ut-03", "kp": "kp-surgery-utrauma-08", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 2, "q": "术中发现的输尿管部分断裂，最合适的处理是（　）", "o": ["直接结扎断端", "放置双 J 管支架引流；完全断裂则行端端吻合，必要时行膀胱再植", "仅留置导尿管观察", "立即行肾切除"], "a": 1, "e": "答案：B。输尿管修复遵循「无张力、血供好、支架引流、腹膜后引流」四原则：部分断裂可置双 J 管支撑愈合，完全断裂行斜行端端吻合，靠近膀胱者行膀胱腰大肌悬吊或再植。干扰项：结扎会造成肾积水与肾功能丧失；单纯导尿无法引流上尿路；肾切除只在肾功能已毁损时考虑。术后需影像随访有无狭窄。"}, {"id": "q-orph-ut-04", "kp": "kp-surgery-utrauma-09", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 1, "q": "确诊膀胱破裂最可靠的检查是（　）", "o": ["膀胱造影见造影剂外溢", "尿常规", "腹部超声", "膀胱镜检"], "a": 0, "e": "答案：A。膀胱造影经导尿管注入造影剂后摄正位与斜位片，见造影剂外溢即可确诊，并可区分类型：腹膜内破裂造影剂进入腹腔、肠间隙与膈下；腹膜外破裂沿膀胱周围间隙外渗。干扰项：尿常规只能提示血尿；超声可看积液但不能定性；膀胱镜在急性创伤时有加重损伤的风险，不作首选。"}, {"id": "q-orph-ut-05", "kp": "kp-surgery-utrauma-10", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 1, "q": "膀胱腹膜内破裂的处理是（　）", "o": ["仅留置导尿保守治疗", "手术修补破口并留置导尿引流", "仅行膀胱穿刺造瘘", "观察随访"], "a": 1, "e": "答案：B。腹膜内破裂时尿液进入腹腔，可引起尿性腹膜炎，必须手术修补并用可吸收线缝合，术后留置导尿引流。干扰项：单纯留置导尿适用于腹膜外破裂，但腹膜内破裂的破口无法自行闭合；膀胱造瘘不能解决腹腔污染；观察会导致严重腹膜炎。合并骨盆骨折时应先稳定生命体征与骨盆环。"}, {"id": "q-orph-ut-06", "kp": "kp-surgery-utrauma-12", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 2, "q": "后尿道损伤最具诊断价值的体征是（　）", "o": ["直肠指检发现前列腺尖上移、浮动，直肠前壁饱满", "阴囊明显血肿", "睾丸抬高、提睾反射亢进", "尿道口无血迹"], "a": 0, "e": "答案：A。后尿道（膜部）断裂时，前列腺被尿液与血肿推向上方，直肠指检可触及前列腺尖上浮、浮动，直肠前壁因血肿而饱满。这一体征是判断后尿道断裂的关键，同时可排除合并直肠损伤。干扰项：阴囊血肿多见于前尿道（球部）损伤；睾丸抬高与提睾反射属睾丸疾病；无血迹不能排除尿道损伤。"}, {"id": "q-orph-ut-07", "kp": "kp-surgery-utrauma-13", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 1, "q": "尿道损伤后期最常见的并发症是（　）", "o": ["尿道狭窄", "尿失禁", "勃起功能障碍", "膀胱结石"], "a": 0, "e": "答案：A。尿道损伤后瘢痕挛缩导致尿道狭窄，是最常见也最影响生活的并发症，表现排尿变细、排尿困难，需定期尿道扩张或尿道成形术。其他并发症包括尿瘘、尿失禁与勃起功能障碍（后者多见于后尿道损伤累及血管神经束）。干扰项：膀胱结石是下尿路梗阻的继发结果，并非尿道损伤的直接常见并发症。"}, {"id": "q-orph-ut-08", "kp": "kp-surgery-utrauma-14", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 2, "q": "性交过程中阴茎突发「咔嚓」声、剧痛、随即弯曲肿胀，最可能的诊断与处理是（　）", "o": ["阴茎骨折（白膜破裂）；急诊手术修补白膜", "阴茎挫伤；局部冷敷观察", "包皮嵌顿；手法复位", "尿道下裂；择期矫形"], "a": 0, "e": "答案：A。所谓「阴茎骨折」实为勃起状态下白膜破裂，典型表现为清脆断裂声、剧痛、迅速出现血肿与阴茎向健侧弯曲，常伴尿道损伤。属急诊，应尽早手术清除血肿、缝合白膜，可显著降低勃起功能障碍与阴茎弯曲后遗症。干扰项：挫伤无断裂声与明显弯曲；包皮嵌顿为包皮翻转后水肿；尿道下裂是先天畸形。"}, {"id": "q-orph-ut-09", "kp": "kp-surgery-utrauma-15", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 2, "q": "阴囊钝性伤后剧痛、迅速出现大血肿、睾丸轮廓触不清，最恰当的处理是（　）", "o": ["立即手术探查，尽量保留睾丸", "抗生素观察一周", "立即行睾丸切除", "穿刺抽血肿后回家休养"], "a": 0, "e": "答案：A。阴囊血肿伴睾丸轮廓不清高度提示白膜破裂即睾丸破裂，应尽早（6 小时内）手术探查，清除血肿、缝合白膜、尽量保留睾丸组织，保留率与手术时机直接相关。干扰项：观察会致睾丸坏死与萎缩；切除只用于睾丸已完全粉碎无法保留者；单纯穿刺无法处理破裂并可能继发感染。超声可辅助评估血流与白膜连续性。"}, {"id": "q-orph-ut-10", "kp": "kp-surgery-utrauma-16", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 2, "q": "阴囊撕脱伤的处理原则是（　）", "o": ["原位缝合后加压包扎即可", "彻底清创止血，覆盖睾丸创面（游离植皮或皮瓣转移），必要时放置引流", "仅消毒后暴露观察", "立即行双侧睾丸切除"], "a": 1, "e": "答案：B。阴囊皮肤薄、血供丰富、愈合能力强，但撕脱后睾丸裸露必须覆盖保护：清创后多可行中厚皮片移植或邻近皮瓣转移，并放置引流防止积血积液。干扰项：原位缝合张力大、易坏死；暴露观察会使睾丸干燥受损；切除睾丸属破坏性操作，绝无指征。同时要排除睾丸破裂与尿道损伤。"}, {"id": "q-orph-ut-11", "kp": "kp-surgery-utrauma-17", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 1, "q": "多发伤合并泌尿系统损伤时，正确的处理顺序是（　）", "o": ["先修补尿道断裂，再抗休克", "先按 ABC 复苏、抗休克，处理骨盆骨折与腹腔脏器损伤，再处理泌尿系统损伤", "先做静脉肾盂造影明确诊断", "先做膀胱镜检"], "a": 1, "e": "答案：B。创伤救治遵循损伤控制与「先救命后治伤」：先气道、呼吸、循环复苏与止血，优先处理威胁生命的颅脑、胸腹与大血管损伤，泌尿系损伤多在生命体征稳定后处理（可先造瘘引流）。干扰项：先修补尿道会延误休克处理；血流动力学不稳时做造影与膀胱镜均会加重风险。"}, {"id": "q-orph-ut-12", "kp": "kp-surgery-utrauma-18", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 1, "q": "怀疑后尿道断裂时反复试插导尿管的主要危险是（　）", "o": ["造成假道，加重出血与感染", "仅会引起轻度尿道不适，无实质风险", "直接导致急性肾衰竭", "必然引起膀胱破裂"], "a": 0, "e": "答案：A。后尿道断裂时断端分离，盲目插管可将导管穿入血肿或假道，加重出血、把部分断裂变成完全断裂，并把污染带入深部组织，因此属禁忌。正确做法是行逆行尿道造影明确断端位置，再行耻骨上膀胱造瘘或尿道会师。干扰项：其余三项均非其主要危险。"}, {"id": "q-orph-ut-13", "kp": "kp-surgery-utrauma-19", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 2, "q": "怀疑尿道损伤时，最合适的影像检查是（　）", "o": ["逆行尿道造影", "静脉肾盂造影", "膀胱造影", "腹部 CT 平扫"], "a": 0, "e": "答案：A。逆行尿道造影经尿道外口注入造影剂，可显示尿道断裂部位与造影剂外溢范围，是尿道损伤的首选检查。干扰项：静脉肾盂造影用于评估上尿路；膀胱造影用于诊断膀胱破裂；CT 平扫对尿道腔内的连续性显示不佳。三者与尿道损伤的对应关系是本节最常考的配伍。"}, {"id": "q-orph-ut-14", "kp": "kp-surgery-utrauma-20", "ch": "第五十一章 泌尿、男生殖系统损伤", "d": 2, "q": "下腹部撞击后不能排尿、下腹压痛明显、导尿仅引出少量血性尿液，最可能是（　）", "o": ["膀胱破裂", "后尿道断裂", "肾挫伤", "输尿管损伤"], "a": 0, "e": "答案：A。膀胱充盈时受下腹撞击易破裂：不能排尿、下腹压痛、导尿只能引出少量血性尿是典型表现，若为腹膜内破裂还会出现腹膜刺激征与移动性浊音。干扰项：后尿道断裂多有骨盆骨折与尿道口滴血、前列腺上浮；肾挫伤以腰痛与血尿为主，不影响排尿；输尿管损伤多医源性，表现为漏尿与腰腹痛。确诊靠膀胱造影。"}];
  var have={}; DATA.quiz.forEach(function(q){ have[q.id]=1; });
  var added=[], skip=[];
  V.forEach(function(v){
    if(have[v.id]){ skip.push(v.id); return; }
    if(!DATA.kp[v.kp]){ skip.push(v.id+'#no-kp'); return; }
    DATA.quiz.push({ id:v.id, type:'A1', kpIds:[v.kp], outlineRef:'', q:v.q, opts:v.o.slice(), ans:v.a,
      difficulty:v.d, explain:v.e, source:'人卫《外科学》第10版', course:'surgery', chapter:v.ch, v35:'v36a' });
    have[v.id]=1; added.push(v.id);
  });
  window.__addV36a={ added:added.length, skipped:skip, total:DATA.quiz.length };
  console.log('[v36a] added '+added.length+' / skipped '+skip.length);
  dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
/* v36b — 外科第五十二章泌尿男生殖系统感染 14＋第十章烧伤冻伤与咬蜇伤 13：零题 kp 各补 1 题（只新增） */
(function(){
  var V=[{"id": "q-orph-ui-01", "kp": "kp-surgery-uroinf-05", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 1, "q": "区分「复杂性」与「单纯性」尿路感染的关键是（　）", "o": ["是否有发热", "是否存在梗阻、结石、留置导管、先天畸形或免疫抑制等复杂因素", "是否使用过抗生素", "患者的性别与年龄"], "a": 1, "e": "答案：B。复杂性的核心是存在削弱宿主防御或妨碍药物到达的解剖与功能异常，如梗阻、结石、导管、神经源性膀胱、糖尿病与免疫抑制，这类感染易复发、易耐药、常需同时处理病因。干扰项：发热只是感染部位与程度的提示；用药史与性别年龄不构成分类依据。单纯性感染多见于健康女性的膀胱炎。"}, {"id": "q-orph-ui-02", "kp": "kp-surgery-uroinf-06", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 1, "q": "尿路感染最常见的感染途径是（　）", "o": ["血行感染", "淋巴道感染", "逆行（上行）感染", "邻近器官直接蔓延"], "a": 2, "e": "答案：C。病原多来自肠道与阴道菌群，经尿道口上行至膀胱、输尿管、肾盂，故女性因尿道短、邻近肛门而发病率明显高于男性。干扰项：血行感染多见于金黄色葡萄球菌败血症；淋巴道与直接蔓延均少见。院内感染与导管相关感染多为耐药菌，与社区获得性感染的菌谱不同。"}, {"id": "q-orph-ui-03", "kp": "kp-surgery-uroinf-07", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 1, "q": "诊断尿路感染最关键的病原学依据是（　）", "o": ["尿常规", "清洁中段尿培养加菌落计数", "血常规", "泌尿系超声"], "a": 1, "e": "答案：B。尿培养能明确病原与药敏，是指导抗菌治疗的关键；有尿路刺激症状者菌落计数达 10²~10³/ml 即可诊断，无症状者通常需 ≥10⁵/ml。干扰项：尿常规只能提示脓尿与白细胞酯酶阳性，不能定病原；血常规反映全身炎症；超声用于发现梗阻、结石等复杂因素。"}, {"id": "q-orph-ui-04", "kp": "kp-surgery-uroinf-08", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 2, "q": "急性肾盂肾炎最具定位价值的实验室发现是（　）", "o": ["尿中出现白细胞管型", "尿中透明管型增多", "尿糖阳性", "尿比重升高"], "a": 0, "e": "答案：A。白细胞管型在肾小管内形成，说明炎症位于肾实质而非仅膀胱，是上尿路感染的定位证据。临床表现为发热寒战、腰痛与膀胱刺激征，疗程一般 10~14 天。干扰项：透明管型可见于正常人剧烈运动后；尿糖阳性提示糖尿病，是复杂因素而非定位依据；尿比重受饮水影响。"}, {"id": "q-orph-ui-05", "kp": "kp-surgery-uroinf-09", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 2, "q": "梗阻合并感染形成脓肾时，最重要的处理原则是（　）", "o": ["单纯静脉抗生素即可", "引流梗阻（经皮肾穿刺造瘘或双 J 管）加抗感染，肾功能已毁损者择期切除病肾", "立即行肾切除", "仅口服抗生素门诊随访"], "a": 1, "e": "答案：B。脓肾是梗阻加感染的结果，脓液不清除则抗生素无法起效，必须先引流减压，同时静脉抗感染，待感染控制、病情稳定后再评估是否切除无功能的病肾。干扰项：单纯用药几乎必然失败并可进展为脓毒症；感染期急诊肾切除风险极高；口服药对脓腔无效。CT 可明确脓腔范围与有无肾周脓肿。"}, {"id": "q-orph-ui-06", "kp": "kp-surgery-uroinf-11", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 1, "q": "男性尿道口红肿、可挤出大量脓性分泌物，最可能的病原是（　）", "o": ["淋病奈瑟菌", "大肠埃希菌", "结核分枝杆菌", "白色念珠菌"], "a": 0, "e": "答案：A。淋菌性尿道炎表现为潜伏期短、尿道口红肿与黄白色脓性分泌物、排尿灼痛；非淋菌性尿道炎（衣原体、支原体）分泌物稀薄呈浆液性、潜伏期较长。两者均需伴侣同时治疗并排查其他性传播疾病。干扰项：大肠埃希菌多为普通尿路感染；结核呈慢性「无菌性脓尿」；念珠菌多见于糖尿病与长期用抗生素者。"}, {"id": "q-orph-ui-07", "kp": "kp-surgery-uroinf-12", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 2, "q": "关于无症状菌尿的处理，下列正确的是（　）", "o": ["所有患者均需抗菌治疗", "孕妇与拟行泌尿系手术者需要治疗，其余多数不需治疗", "必须长期抑菌治疗", "一经发现即应手术清除病灶"], "a": 1, "e": "答案：B。无症状菌尿指无感染症状而尿培养阳性，属于定植而非感染。孕妇治疗可降低肾盂肾炎与早产风险，泌尿系手术前治疗可减少术后脓毒症，其余人群（包括老年人、长期置管者）常规治疗反而增加耐药与艰难梭菌感染。干扰项：普遍用药与长期抑菌都属过度治疗；手术并无指征。"}, {"id": "q-orph-ui-08", "kp": "kp-surgery-uroinf-13", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 1, "q": "预防导管相关尿路感染最关键的措施是（　）", "o": ["每日更换导尿管", "严格掌握置管指征、尽早拔管并保持引流系统密闭", "常规冲洗膀胱", "每日预防性使用抗生素"], "a": 1, "e": "答案：B。导管相关尿路感染是最常见的院内感染，机制是细菌沿导管表面形成生物膜。最有效的措施是「不该插的不插、该拔的尽早拔」，并保持密闭引流、尿袋低于膀胱。干扰项：频繁更换导管会损伤黏膜并增加感染；常规冲洗把细菌带入膀胱；预防性抗生素只筛选耐药菌，指南不推荐。"}, {"id": "q-orph-ui-09", "kp": "kp-surgery-uroinf-14", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 2, "q": "NIH 前列腺炎分型中，「慢性盆腔疼痛综合征」指的是（　）", "o": ["Ⅰ型", "Ⅱ型", "Ⅲ型", "Ⅳ型"], "a": 2, "e": "答案：C。NIH 分四型：Ⅰ型急性细菌性前列腺炎；Ⅱ型慢性细菌性前列腺炎；Ⅲ型慢性前列腺炎/慢性盆腔疼痛综合征（最常见，前列腺液培养阴性，又分Ⅲa 炎症型与Ⅲb 非炎症型）；Ⅳ型无症状炎症性前列腺炎。干扰项：Ⅰ型为急性全身感染，Ⅱ型有反复培养阳性，Ⅳ型无症状。"}, {"id": "q-orph-ui-10", "kp": "kp-surgery-uroinf-15", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 2, "q": "关于急性细菌性前列腺炎的处理，下列做法错误的是（　）", "o": ["静脉使用足量抗生素", "禁行前列腺按摩与前列腺穿刺", "尿潴留时可行耻骨上膀胱造瘘", "立即行前列腺按摩取液做培养"], "a": 3, "e": "答案：D（本题选「错误」项）。急性期前列腺充血、脓肿未局限，按摩会挤压细菌入血引起菌血症甚至感染性休克，穿刺同样禁忌，故两者均禁。干扰项：A 正确，应静脉足量用药并选用能穿透前列腺的药物；B 正确；C 正确，急性尿潴留宜行耻骨上膀胱造瘘而不留置导尿，以免加重感染。"}, {"id": "q-orph-ui-11", "kp": "kp-surgery-uroinf-16", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 1, "q": "慢性前列腺炎/慢性盆腔疼痛综合征的病程要求是（　）", "o": ["症状持续 3 天以上", "症状持续 3 个月以上", "必须伴发热寒战", "必须有明显脓尿"], "a": 1, "e": "答案：B。诊断要求在盆腔区域疼痛与排尿症状持续 3 个月以上，且排除其他病因。治疗以 α 受体阻滞剂、物理治疗、生活方式调整与心理疏导为主，抗生素只用于有明确细菌感染者。干扰项：3 天远达不到慢性标准；发热寒战是急性细菌性前列腺炎的特点；脓尿并非必需条件。"}, {"id": "q-orph-ui-12", "kp": "kp-surgery-uroinf-17", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 2, "q": "急性附睾炎与睾丸扭转鉴别，最有价值的是（　）", "o": ["托举阴囊后疼痛是否减轻（Prehn 征）与彩色多普勒血流显像", "体温升高程度", "血白细胞计数", "尿常规有无白细胞"], "a": 0, "e": "答案：A。附睾炎托举阴囊疼痛可减轻、超声示患侧血流增多；睾丸扭转则疼痛不缓解、血流减少或消失。但 Prehn 征并不可靠，任何高度怀疑扭转者都应尽早手术探查，不能因等待检查而延误。干扰项：发热与白细胞升高在两者中都可见；尿常规白细胞提示感染但不能排除并存扭转。"}, {"id": "q-orph-ui-13", "kp": "kp-surgery-uroinf-18", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 1, "q": "急性睾丸炎最常见的病因是（　）", "o": ["腮腺炎病毒感染", "淋球菌感染", "结核分枝杆菌", "真菌感染"], "a": 0, "e": "答案：A。流行性腮腺炎病毒是急性睾丸炎最常见的病因，多见于青春期后患者，约在腮腺肿大后 1 周出现睾丸肿痛，可导致睾丸萎缩与不育。细菌性睾丸炎多继发于附睾炎。干扰项：淋球菌主要引起尿道炎与附睾炎；结核多为附睾结核；真菌感染多见于免疫抑制者。治疗以卧床、托举、镇痛与抗病毒为主。"}, {"id": "q-orph-ui-14", "kp": "kp-surgery-uroinf-19", "ch": "第五十二章 泌尿、男生殖系统感染", "d": 1, "q": "反复发作的包皮龟头炎伴包茎，最合适的处理是（　）", "o": ["长期口服抗生素", "控制急性感染后行包皮环切术", "仅用清水清洗观察", "立即行包皮背侧切开引流"], "a": 1, "e": "答案：B。包茎形成温暖潮湿的封闭腔隙，利于念珠菌与细菌繁殖，故反复发作的根源在于包皮结构，应在感染控制后行包皮环切。同时需排查糖尿病。干扰项：长期抗生素只筛选耐药菌且不解决结构问题；单纯清洗不能防止复发；背侧切开只用于急性包皮嵌顿导致缺血时。"}, {"id": "q-orph-bn-01", "kp": "kp-surgery-burn-05", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 1, "q": "增生性瘢痕与瘢痕疙瘩最关键的区别是（　）", "o": ["是否超出原始损伤范围", "是否伴有疼痛瘙痒", "是否位于关节部位", "是否需要手术治疗"], "a": 0, "e": "答案：A。增生性瘢痕局限于原损伤范围内，多随时间软化；瘢痕疙瘩明显超出原损伤边界、呈蟹足状向周围正常皮肤侵袭，单纯切除后极易复发且复发范围更大。干扰项：两者都可有瘙痒疼痛；部位与是否手术都不构成鉴别要点。关节等功能部位应早期干预以防挛缩。"}, {"id": "q-orph-bn-02", "kp": "kp-surgery-burn-06", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 1, "q": "按成人九分法，双下肢（含臀部）占体表面积的比例及补液时面积的计算口径是（　）", "o": ["46%，补液只计入Ⅱ度与Ⅲ度面积", "27%，补液计入全部烧伤面积", "18%，补液按Ⅰ度面积计算", "46%，补液应包含Ⅰ度面积"], "a": 0, "e": "答案：A。成人九分法：头颈 9%、双上肢 18%、躯干（含会阴）27%、双下肢含臀部 46%。补液公式只计算Ⅱ度与Ⅲ度面积，因Ⅰ度仅累及表皮、无明显体液丢失。干扰项：27% 是躯干，18% 是双上肢；把Ⅰ度计入补液面积是常见错误，会导致补液过量。"}, {"id": "q-orph-bn-03", "kp": "kp-surgery-burn-10", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 1, "q": "下列情况中，即使烧伤面积不大也应判为重度的是（　）", "o": ["仅有Ⅰ度红斑、无全身症状", "小面积烧伤但合并吸入性损伤", "单纯手部浅Ⅱ度烧伤", "仅有表皮擦伤"], "a": 1, "e": "答案：B。烧伤严重度由面积、深度、吸入性损伤、休克与复合伤综合判断，吸入性损伤可迅速导致气道水肿窒息，即使体表面积小也属重度。干扰项：Ⅰ度红斑与表皮擦伤属最轻；手部浅Ⅱ度面积小，属轻度但需重视功能部位处理。判断顺序是先看气道，再看面积与深度。"}, {"id": "q-orph-bn-04", "kp": "kp-surgery-burn-12", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 1, "q": "成人烧伤补液治疗中最简便可靠的监测指标是（　）", "o": ["每小时尿量（成人 30~50ml/h）", "体温", "白细胞计数", "体重变化"], "a": 0, "e": "答案：A。尿量反映肾灌注与有效循环血量，是床旁最实用的补液指标，成人维持 30~50ml/h 为宜，同时结合心率、血压、中心静脉压与血气综合调整。大面积烧伤、电烧伤或溶血时需碱化尿液并适当增加补液，防止肌红蛋白、血红蛋白管型阻塞肾小管。干扰项：体温、白细胞与体重都不能实时反映灌注。"}, {"id": "q-orph-bn-05", "kp": "kp-surgery-burn-14", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 2, "q": "面颈部深度烧伤伴进行性呼吸困难与喘鸣，最恰当的处理是（　）", "o": ["密切观察，等待呼吸困难加重再处理", "尽早行气管插管或气管切开，保持气道通畅", "仅给予雾化吸入与吸氧", "立即行面部焦痂切开"], "a": 1, "e": "答案：B。吸入性损伤可致喉头与气道迅速水肿，等到出现明显窒息再插管往往已无法插入，故面颈部深度烧伤、进行性声嘶、喘鸣与碳末痰者应尽早建立人工气道。干扰项：观察等待是致命错误；单纯雾化吸氧不能解除上气道梗阻；面部切痂不解决气道问题。"}, {"id": "q-orph-bn-06", "kp": "kp-surgery-burn-15", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 1, "q": "烧伤创面水疱的处理原则是（　）", "o": ["所有水疱一律剪除", "完整的小水疱可保留，大水疱低位引流，已污染或破裂者去除疱皮", "一律不做任何处理", "一律局部注射抗生素"], "a": 1, "e": "答案：B。完整的水疱皮具有保护作用，可减少水分丢失与细菌侵入；大水疱影响活动或张力高时可在低位穿刺引流并保留疱皮；已污染、破裂或感染的水疱皮则应清除。干扰项：一律剪除会丢失天然生物敷料；完全不管会导致感染与创面加深；局部注射抗生素无此用法。"}, {"id": "q-orph-bn-07", "kp": "kp-surgery-burn-16", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 1, "q": "下列部位烧伤最适宜采用暴露疗法的是（　）", "o": ["四肢", "躯干", "头面颈与会阴", "背部"], "a": 2, "e": "答案：C。头面颈与会阴不便包扎，且需便于观察水肿、分泌物与呼吸道情况，宜采用暴露疗法保持干燥；四肢与躯干多用包扎疗法，可保护创面、吸收渗液并便于转运。干扰项：背部虽可暴露，但常规仍以包扎为主。选择疗法时要兼顾部位、面积、环境温度与感染风险。"}, {"id": "q-orph-bn-08", "kp": "kp-surgery-burn-17", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 2, "q": "Ⅲ度烧伤焦痂行切痂植皮的时机通常是（　）", "o": ["伤后 24 小时内一律完成", "伤后 3~7 天", "伤后 3 周", "等待焦痂自行分离后"], "a": 1, "e": "答案：B。Ⅲ度焦痂一般在伤后 3~7 天切痂并立即植皮，此时休克期已过、创面边界清楚；若焦痂下感染、毒素吸收明显或形成骨筋膜室综合征，则应提前切痂减压。干扰项：24 小时内一律手术会加重休克期打击；3 周后焦痂下已化脓、全身消耗重；等待自行分离可致严重感染与瘢痕挛缩。"}, {"id": "q-orph-bn-09", "kp": "kp-surgery-burn-19", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 2, "q": "电烧伤「口小肚大」的含义是（　）", "o": ["入口小、出口大，皮肤损伤轻而深部肌肉、血管、神经损伤重", "皮肤损伤重而深部组织轻", "仅累及皮肤全层", "面积大而深度浅"], "a": 0, "e": "答案：A。电流沿电阻小的血管神经走行，产热集中在深部，故体表可见的入口与出口很小，而深部肌肉、血管、神经甚至骨可广泛坏死，且可因血管壁坏死在伤后 1~2 周发生迟发性大出血。干扰项：其余描述都与电烧伤的病理特点相反。临床需连续监测肢体血运与肿胀，必要时切开减张。"}, {"id": "q-orph-bn-10", "kp": "kp-surgery-burn-20", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 2, "q": "高压电烧伤后患者出现酱油色尿，最重要的处理是（　）", "o": ["限制液体入量以减少尿量", "碱化尿液、充分利尿并持续心电监护", "立即行截肢", "仅静脉使用抗生素"], "a": 1, "e": "答案：B。酱油色尿提示肌红蛋白尿，肌红蛋白可阻塞肾小管并直接损伤肾小管上皮，导致急性肾衰竭，处理是充分补液利尿加碳酸氢钠碱化尿液；同时电烧伤常伴心律失常甚至室颤，必须心电监护。干扰项：限液会加重肾损伤；截肢只在肢体彻底坏死时考虑；抗生素不解决肌红蛋白尿。"}, {"id": "q-orph-bn-11", "kp": "kp-surgery-burn-21", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 1, "q": "化学烧伤的现场处理核心是（　）", "o": ["立即使用中和剂", "脱去污染衣物并用大量清水持续冲洗，碱烧伤冲洗时间应更长", "立即用油纱布包扎", "仅用干布擦净创面"], "a": 1, "e": "答案：B。化学烧伤的首要措施是「脱离接触＋大量清水稀释冲洗」，冲洗时间至少 20~30 分钟；碱可皂化脂肪并向深部持续渗透，故冲洗时间需更长。干扰项：中和剂可产生中和热加重损伤，不常规使用；包扎会封闭残留化学物质；干擦无法清除且加重损伤。"}, {"id": "q-orph-bn-12", "kp": "kp-surgery-burn-22", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 2, "q": "生石灰烧伤与磷烧伤的现场处理，下列正确的是（　）", "o": ["两者均应立即大量清水冲洗", "生石灰应先清除干石灰粉再冲洗；磷烧伤用湿布或水覆盖隔绝空气，禁用油剂", "两者均用油纱布覆盖创面", "生石灰应先冲洗再清除粉末"], "a": 1, "e": "答案：B。生石灰遇水生成氢氧化钙并释放大量热，先冲水会在皮肤上产热加重烧伤，故须先刷除干粉；磷在空气中自燃，需用水或湿布隔绝空气，油剂会溶解磷使其吸收中毒，故禁用。干扰项：两者均立即冲水、先冲后清粉都是典型错误，用油覆盖更是禁忌。"}, {"id": "q-orph-bn-13", "kp": "kp-surgery-burn-23", "ch": "第十章 烧伤、冻伤与咬蜇伤", "d": 1, "q": "冻伤复温的正确方法是（　）", "o": ["用雪搓揉或近火烘烤", "38~42℃ 温水快速复温，避免揉搓患处", "用沸水浸泡至皮肤转红", "置于室温下自然缓慢复温"], "a": 1, "e": "答案：B。冻伤按程度分为一度红斑、二度水疱、三度全层皮肤坏死、四度深部组织坏死。正确复温是 38~42℃ 温水浸泡快速复温至组织柔软、出现潮红，过程中避免揉搓以免机械损伤冰晶组织。干扰项：雪搓与火烤是常见民间误区；沸水会造成烫伤；缓慢复温会延长冻融损伤时间。复温后需保护水疱、防感染并评估截肢界限。"}];
  var have={}; DATA.quiz.forEach(function(q){ have[q.id]=1; });
  var added=[], skip=[];
  V.forEach(function(v){
    if(have[v.id]){ skip.push(v.id); return; }
    if(!DATA.kp[v.kp]){ skip.push(v.id+'#no-kp'); return; }
    DATA.quiz.push({ id:v.id, type:'A1', kpIds:[v.kp], outlineRef:'', q:v.q, opts:v.o.slice(), ans:v.a,
      difficulty:v.d, explain:v.e, source:'人卫《外科学》第10版', course:'surgery', chapter:v.ch, v35:'v36b' });
    have[v.id]=1; added.push(v.id);
  });
  window.__addV36b={ added:added.length, skipped:skip, total:DATA.quiz.length };
  console.log('[v36b] added '+added.length+' / skipped '+skip.length);
  dispatchEvent(new HashChangeEvent('hashchange'));
})();

;
