/* ===== daily-theme-v1.js
   每日一练升级：跨学科主题串联
   - 每天按日期轮换一个临床主题（8 个主题）
   - 16 道主题题按 机制→病因→诊断→治疗→综合 分层抽取，保证跨学科覆盖
   - 4 道错题间隔复习到期题放在最后收尾（到期不足时自动补主题题）
   - 结果页显示主题知识链 + 学科掌握度
*/
(function(){
  if (typeof window === 'undefined' || typeof DATA === 'undefined') return;

  var D_QN = 20, ANCHOR = '2026-12-19';
  var THEME_ORDER = ['fever','edema','hypoxia','shock','jaundice','chestpain','dyspnea','electrolyte'];
  var LAYER_ORDER = ['mech','cause','dx','tx','mix'];

  var LAYERS = {
    mech:  { name:'机制层', short:'机制', desc:'为什么会发生：生理、病理生理与生化基础', color:'#5b8cff' },
    cause: { name:'病因层', short:'病因', desc:'什么引起：病原体、免疫与危险因素', color:'#9a6bff' },
    dx:    { name:'诊断层', short:'诊断', desc:'怎么判断：症状、体征、检查与鉴别', color:'#18a8b8' },
    tx:    { name:'治疗层', short:'治疗', desc:'怎么处理：急救、补液、用药与手术', color:'#e69a2c' },
    mix:   { name:'综合层', short:'综合', desc:'临床综合应用：跨章节病例与决策', color:'#2db36f' },
    review:{ name:'收尾巩固', short:'巩固', desc:'错题间隔复习：把之前的薄弱点补齐', color:'#e66b6b' }
  };

  var SUBJECT_NAME = {
    physiology:'生理学', pathophysio:'病理生理学', pathology:'病理学', biochem:'生物化学',
    diagnostics:'诊断学', microbio:'微生物学', parasitology:'寄生虫学', immunology:'免疫学',
    internal:'内科学', surgery:'外科学', infectious:'传染病学', pediatrics:'儿科学',
    obstetrics:'妇产科学', obgyn:'妇产科学', neurology:'神经病学', psychiatry:'精神病学',
    ophthalmology:'眼科学', dermato:'皮肤性病学', ent:'耳鼻咽喉头颈外科学', radiology:'医学影像学',
    preventive:'预防医学', anatomy:'系统解剖学', pharmacology:'药理学', pharm:'药理学'
  };

  function subjectName(code){
    return SUBJECT_NAME[code] || (code ? String(code) : '综合');
  }

  var THEMES = {
    fever: {
      name:'发热', en:'Fever', char:'热', color:'#ff7a59',
      tagline:'从体温调定点与致热原出发，串联感染病原、热型鉴别与退热处理',
      core:[/发热/,/高热/,/低热/,/超高热/,/体温/,/调定点/,/致热原/,/热型/,/稽留热/,/弛张热/,/间歇热/,/波状热/,/回归热/,/寒战/,/畏寒/],
      ctx:[/解热/,/退热/,/物理降温/,/大汗/,/出汗/],
      exclude:[/冻僵/,/低体温/,/体温过低/,/中暑/,/热射病/]
    },
    edema: {
      name:'水肿', en:'Edema', char:'水', color:'#3fa9f5',
      tagline:'从 Starling 力与组织液生成出发，串联心肝肾病因、水肿鉴别与利尿处理',
      core:[/水肿/,/组织液/,/有效滤过压/,/低蛋白血症/,/静水压/,/胶体渗透压/,/淋巴回流/,/水钠潴留/,/组织间液/],
      ctx:[/醛固酮/,/抗利尿激素/,/ADH/,/第三间隙/,/凹陷性/,/钠水潴留/],
      exclude:[/视盘水肿/,/视乳头水肿/,/喉血管神经性水肿/,/遗传性血管性水肿/]
    },
    hypoxia: {
      name:'缺氧', en:'Hypoxia', char:'氧', color:'#7a8cff',
      tagline:'从氧运输与氧解离曲线出发，串联发绀、呼吸衰竭、ARDS 与氧疗决策',
      core:[/缺氧/,/低氧血症/,/低氧/,/发绀/,/紫绀/,/血氧/,/氧分压/,/氧饱和度/,/氧解离/,/一氧化碳中毒/,/高铁血红蛋白/,/窒息/,/氧疗/,/呼吸衰竭/,/呼吸支持/,/ARDS/,/急性呼吸窘迫/],
      ctx:[/氧供/,/氧耗/,/吸氧/,/机械通气/,/PaO₂/,/PaCO₂/,/SaO₂/]
    },
    shock: {
      name:'休克', en:'Shock', char:'休', color:'#ff5d6c',
      tagline:'从微循环与有效循环血量出发，串联失血、感染、过敏性休克识别与液体复苏',
      core:[/休克/,/有效循环血量/,/血压下降/,/血压骤降/,/微循环衰竭/,/失血性/,/失血/,/液体复苏/],
      ctx:[/微循环/,/血管活性/,/多巴胺/,/去甲肾上腺素/,/扩容/,/补液/,/再灌注/,/中心静脉压/,/CVP/,/尿量减少/]
    },
    jaundice: {
      name:'黄疸', en:'Jaundice', char:'黄', color:'#f2b544',
      tagline:'从胆红素代谢出发，串联溶血性、肝细胞性与梗阻性黄疸的鉴别与处理',
      core:[/黄疸/,/胆红素/,/尿胆原/,/尿胆红素/,/粪胆/,/胆道梗阻/,/梗阻性黄疸/,/肝细胞性黄疸/,/溶血性黄疸/,/新生儿黄疸/,/陶土样便/,/皮肤巩膜黄染/,/巩膜黄染/],
      ctx:[/溶血/,/胆汁淤积/,/皮肤瘙痒/,/胆红素脑病/,/光疗/]
    },
    chestpain: {
      name:'胸痛', en:'Chest pain', char:'胸', color:'#ff6b81',
      tagline:'从冠脉病理与疼痛机制出发，串联心梗、夹层、肺栓塞、气胸的快速鉴别与急救',
      core:[/胸痛/,/心绞痛/,/心肌梗死/,/急性冠脉综合征/,/心包炎/,/心包积液/,/主动脉夹层/,/肺栓塞/,/肺血栓栓塞/,/气胸/,/胸膜炎/,/硝酸甘油/,/胸骨后压榨/,/胸骨后疼痛/,/心前区疼痛/,/心前区闷痛/,/撕裂样剧痛/],
      ctx:[/冠心病/,/冠状动脉/,/冠脉/,/ST段/,/肌钙蛋白/,/心肌酶/]
    },
    dyspnea: {
      name:'呼吸困难', en:'Dyspnea', char:'呼', color:'#2fb8a6',
      tagline:'从肺通气与换气出发，串联哮喘、COPD、心衰、呼吸衰竭与呼吸支持',
      core:[/呼吸困难/,/端坐呼吸/,/气促/,/气短/,/气急/,/喘息/,/哮喘/,/COPD/,/慢阻肺/,/慢性阻塞性肺/,/呼吸衰竭/,/呼吸支持/,/ARDS/,/急性呼吸窘迫/,/肺通气/,/肺换气/,/通气\/血流/,/机械通气/,/呼吸兴奋剂/,/支气管扩张/],
      ctx:[/氧疗/,/吸氧/,/肺功能/,/PaO₂/,/PaCO₂/,/三凹征/]
    },
    electrolyte: {
      name:'电解质紊乱', en:'Electrolyte', char:'电', color:'#8a7dff',
      tagline:'从体液分布与渗透压出发，串联脱水、钾钠钙紊乱、酸碱失衡与补液原则',
      core:[/电解质/,/低钠/,/高钠/,/低钾/,/高钾/,/低钙/,/高钙/,/低镁/,/低氯/,/高氯/,/血钾/,/血钠/,/血钙/,/低渗性/,/高渗性/,/等渗性/,/等渗性脱水/,/高渗性脱水/,/低渗性脱水/,/脱水/,/酸碱平衡/,/酸中毒/,/碱中毒/,/补钾/,/补液/,/低血容量/],
      ctx:[/口渴/,/尿量减少/,/U波/,/T波高尖/,/碳酸氢钠/,/氯化钾/,/张力/,/mmol\/L/]
    }
  };

  var MECH_COURSES = { physiology:1, pathophysio:1, pathology:1, biochem:1 };
  var CAUSE_COURSES = { microbio:1, parasitology:1, immunology:1, preventive:1 };
  var TX_TITLE_RE = /治疗|用药|抢救|急救|补液|手术|切除|抗感染|抗生素|解热|退热|升压|抗休克|溶栓|介入|透析|扩容|支持治疗|处理原则|急救处理|首选处理/;
  var DX_TITLE_RE = /诊断|检查|表现|分型|鉴别|实验室|指标|心电图|影像|热型|分期|分级|标准|临床特征|体征|评分|判读|解读/;

  function layerOf(q, kp){
    var c = q.course || '';
    if (c === 'diagnostics') return 'dx';
    if (c === 'pharmacology' || c === 'pharm') return 'tx';
    if (MECH_COURSES[c]) return 'mech';
    if (CAUSE_COURSES[c]) return 'cause';
    var title = (kp && kp.title) || '', stem = q.q || '';
    if (TX_TITLE_RE.test(title)) return 'tx';
    if (DX_TITLE_RE.test(title)) return 'dx';
    if (TX_TITLE_RE.test(stem)) return 'tx';
    if (DX_TITLE_RE.test(stem)) return 'dx';
    return 'mix';
  }

  function hashStr(str){
    var h = 2166136261;
    for (var i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function seededRand(key){ return (hashStr(String(key)) % 10000) / 10000; }
  function countPat(list, text){
    if (!text || !list) return 0;
    var n = 0;
    for (var i = 0; i < list.length; i++){ if (list[i].test(text)) n++; }
    return n;
  }
  function dateDiffDays(a, b){
    var pa = String(a).split('-'), pb = String(b).split('-');
    var ta = Date.UTC(+pa[0], +pa[1] - 1, +pa[2]);
    var tb = Date.UTC(+pb[0], +pb[1] - 1, +pb[2]);
    return Math.round((ta - tb) / 864e5);
  }
  function themeForDate(date){
    var diff = dateDiffDays(date || todayStr(), ANCHOR);
    var idx = ((diff % THEME_ORDER.length) + THEME_ORDER.length) % THEME_ORDER.length;
    return THEME_ORDER[idx];
  }
  function themeAfter(tid){
    var i = THEME_ORDER.indexOf(tid);
    return THEME_ORDER[(i + 1) % THEME_ORDER.length] || THEME_ORDER[0];
  }

  var ALLOWED_TYPES = { A1:1, A2:1, B1:1, X:1 };

  function buildThemePool(tid, date){
    var def = THEMES[tid];
    if (!def) return [];
    window.__DT_POOL_CACHE = window.__DT_POOL_CACHE || {};
    var cacheKey = tid + '|' + date;
    if (window.__DT_POOL_CACHE[cacheKey]) return window.__DT_POOL_CACHE[cacheKey];
    var qs = DATA.quiz || [];
    var byKp = {};
    for (var i = 0; i < qs.length; i++){
      var q = qs[i];
      if (!q || q.status === 'deprecated' || !ALLOWED_TYPES[q.type]) continue;
      if (!q.course) continue;
      var kps = (q.kpIds || []).map(function(id){ return DATA.kp[id]; }).filter(Boolean);
      var kp = kps[0] || {};
      var stem = q.q || '', kt = kp.title || '', ch = (q.chapter || '') + ' ' + (kp.chapter || ''), exp = q.explain || '';
      if (def.exclude && countPat(def.exclude, stem + ' ' + kt) > 0) continue;
      var cs = countPat(def.core, stem), ct = countPat(def.core, kt), cc = countPat(def.core, ch), ce = countPat(def.core, exp);
      if (!cs && !ct && !cc) continue;
      var xs = countPat(def.ctx, stem), xt = countPat(def.ctx, kt), xe = countPat(def.ctx, exp);
      var score = ct * 5 + cs * 4 + cc * 2 + Math.min(xs + xt, 3) * 2 + Math.min(ce + xe, 3) * 0.5 + (q.examLevel === 'core' ? 0.5 : 0);
      if (score < 4) continue;
      var layer = layerOf(q, kp);
      var kpId = (q.kpIds || [])[0] || ('q:' + q.id);
      var rand = seededRand(tid + '|' + q.id + '|' + date);
      var cand = { id:String(q.id), q:q, kp:kp, kpId:kpId, score:score, layer:layer, course:q.course, rand:rand };
      if (!byKp[kpId] || cand.score > byKp[kpId].score || (cand.score === byKp[kpId].score && cand.rand > byKp[kpId].rand)) byKp[kpId] = cand;
    }
    var arr = Object.keys(byKp).map(function(k){ return byKp[k]; });
    window.__DT_POOL_CACHE[cacheKey] = arr;
    return arr;
  }

  function pickThemePack(tid, date, targetN){
    var def = THEMES[tid] || THEMES.fever;
    var pool = buildThemePool(tid, date);
    var minLayer = { mech:4, cause:5, dx:4, tx:5, mix:4 };
    var layerPool = { mech:[], cause:[], dx:[], tx:[], mix:[] };
    pool.forEach(function(c){
      if (!layerPool[c.layer]) layerPool[c.layer] = [];
      layerPool[c.layer].push(c);
    });
    Object.keys(layerPool).forEach(function(k){
      layerPool[k].sort(function(a,b){ return (b.score + b.rand * 2.2) - (a.score + a.rand * 2.2); });
    });
    var quotas = { mech:4, cause:3, dx:4, tx:3, mix:2 };
    var used = {}, courseCnt = {}, pickedKp = {}, picked = [];

    function pickLayer(layer, n){
      var arr = (layerPool[layer] || []).filter(function(c){ return c.score >= (minLayer[layer] || 4); });
      var got = 0, layerCourse = {}, layerCap = Math.max(1, Math.ceil(n / 2));
      for (var pass = 0; pass < 4 && got < n; pass++){
        for (var i = 0; i < arr.length && got < n; i++){
          var c = arr[i];
          if (used[c.id] || pickedKp[c.kpId]) continue;
          if ((courseCnt[c.course] || 0) >= 4) continue;
          if (pass === 0 && (layerCourse[c.course] || 0) >= layerCap) continue;
          if (pass === 1 && (layerCourse[c.course] || 0) >= layerCap + 1) continue;
          pickedKp[c.kpId] = 1; used[c.id] = 1;
          courseCnt[c.course] = (courseCnt[c.course] || 0) + 1;
          layerCourse[c.course] = (layerCourse[c.course] || 0) + 1;
          picked.push(c); got++;
        }
      }
      return got;
    }

    var deficit = 0;
    LAYER_ORDER.forEach(function(layer){
      var want = quotas[layer] + deficit;
      var got = pickLayer(layer, want);
      deficit = want - got;
    });

    var baseTarget = Math.min(targetN, 16);
    if (picked.length > baseTarget) picked = picked.slice(0, baseTarget);

    if (picked.length < targetN){
      var rest = pool.filter(function(c){ return !used[c.id] && c.score >= 4; }).sort(function(a,b){ return (b.score + b.rand * 2.2) - (a.score + a.rand * 2.2); });
      for (var j = 0; j < rest.length && picked.length < targetN; j++){
        var c2 = rest[j];
        if (used[c2.id] || pickedKp[c2.kpId]) continue;
        if ((courseCnt[c2.course] || 0) >= 5) continue;
        pickedKp[c2.kpId] = 1; used[c2.id] = 1;
        courseCnt[c2.course] = (courseCnt[c2.course] || 0) + 1;
        picked.push(c2);
      }
    }
    if (picked.length < targetN){
      var rest2 = pool.filter(function(c){ return !used[c.id] && c.score >= 3; }).sort(function(a,b){ return (b.score + b.rand * 2.2) - (a.score + a.rand * 2.2); });
      for (var k = 0; k < rest2.length && picked.length < targetN; k++){
        var c3 = rest2[k];
        if (used[c3.id] || pickedKp[c3.kpId]) continue;
        pickedKp[c3.kpId] = 1; used[c3.id] = 1;
        picked.push(c3);
      }
    }

    picked.sort(function(a,b){ return LAYER_ORDER.indexOf(a.layer) - LAYER_ORDER.indexOf(b.layer); });
    return picked.map(function(c){
      return { id:c.id, themeId:tid, layer:c.layer, course:c.course, subject:subjectName(c.course), role:'theme' };
    });
  }

  function questionTextHead(q){
    var kp = (q.kpIds || []).map(function(id){ return DATA.kp[id]; }).filter(Boolean)[0] || {};
    return (q.q || '') + ' ' + (kp.title || '');
  }

  function pickReviewItems(tid, date, limit, usedIds){
    var mist = STATE.dailyMist || {};
    var due = [];
    Object.keys(mist).forEach(function(qid){
      var m = mist[qid];
      if (!m || !m.next || m.next > date) return;
      if (usedIds[qid]) return;
      var q = null;
      for (var i = 0; i < DATA.quiz.length; i++){ if (String(DATA.quiz[i].id) === String(qid)){ q = DATA.quiz[i]; break; } }
      if (!q || q.status === 'deprecated' || !ALLOWED_TYPES[q.type]) return;
      var def = THEMES[tid] || THEMES.fever;
      var same = countPat(def.core, questionTextHead(q)) > 0;
      due.push({ q:q, qid:String(qid), same:same, next:m.next || '', rand:seededRand('review|' + tid + '|' + qid + '|' + date) });
    });
    due.sort(function(a,b){
      if (a.same !== b.same) return a.same ? -1 : 1;
      if (a.next !== b.next) return a.next < b.next ? -1 : 1;
      return b.rand - a.rand;
    });
    return due.slice(0, limit).map(function(x){
      return { id:x.qid, themeId:tid, layer:'review', course:x.q.course || '', subject:subjectName(x.q.course || ''), role:'review', sameTheme:x.same };
    });
  }

  function buildDailyPack(tid, date){
    tid = THEMES[tid] ? tid : themeForDate(date);
    var dueItems = pickReviewItems(tid, date, 4, {});
    var usedIds = {};
    dueItems.forEach(function(x){ usedIds[x.id] = 1; });
    var themeN = D_QN - dueItems.length;
    var themeItems = pickThemePack(tid, date, themeN);
    // 极端情况：主题池不足，移除与主题题重复的复习项并补主题题
    var finalTheme = themeItems.filter(function(x){ return !usedIds[x.id]; });
    var items = finalTheme.concat(dueItems);
    if (items.length < D_QN){
      var extra = pickThemePack(tid, date, themeN + (D_QN - items.length) + 4);
      var have = {};
      items.forEach(function(x){ have[x.id] = 1; });
      for (var i = 0; i < extra.length && items.length < D_QN; i++){
        if (!have[extra[i].id]){ items.push(extra[i]); have[extra[i].id] = 1; }
      }
    }
    var themeCount = items.filter(function(x){ return x.role !== 'review'; }).length;
    var reviewCount = items.filter(function(x){ return x.role === 'review'; }).length;
    return { themeId:tid, items:items.slice(0, D_QN), themeCount:themeCount, reviewCount:reviewCount };
  }

  function newDailyState(date, themeId){
    return { date:date, mode:'theme-v1', themeId:themeId || themeForDate(date), pack:[], pool:[], idx:0, done:0, right:0, streak:0, seconds:0, res:{} };
  }

  function ensureDailyState(){
    var t = todayStr();
    var d = STATE.daily;
    if (!d || d.date !== t || d.mode !== 'theme-v1' || !THEMES[d.themeId]){
      STATE.daily = newDailyState(t, themeForDate(t));
      if (!STATE.dailyMist) STATE.dailyMist = {};
      save();
    }
    if (!STATE.dailyMist) STATE.dailyMist = {};
    return STATE.daily;
  }

  var Q_MAP = null;
  function getQ(id){
    if (!Q_MAP){
      Q_MAP = {};
      (DATA.quiz || []).forEach(function(q){ Q_MAP[String(q.id)] = q; });
    }
    return Q_MAP[String(id)] || null;
  }

  function packCounts(pack){
    var counts = { mech:0, cause:0, dx:0, tx:0, mix:0, review:0 };
    (pack || []).forEach(function(x){
      if (x.role === 'review') counts.review++;
      else if (counts[x.layer] != null) counts[x.layer]++;
    });
    return counts;
  }

  function packSubjects(pack, includeReview){
    var map = {};
    (pack || []).forEach(function(x){
      if (x.role === 'review' && !includeReview) return;
      var key = x.course || 'other';
      if (!map[key]) map[key] = { code:key, label:subjectName(key), count:0 };
      map[key].count++;
    });
    return Object.keys(map).map(function(k){ return map[k]; }).sort(function(a,b){ return b.count - a.count || a.label.localeCompare(b.label); });
  }

  function chainHtml(counts, activeLayer, showReview, reviewCount){
    var nodes = [];
    var activeIdx = activeLayer && activeLayer !== 'review' ? LAYER_ORDER.indexOf(activeLayer) : (activeLayer === 'review' ? LAYER_ORDER.length : -1);
    LAYER_ORDER.forEach(function(lid, idx){
      var L = LAYERS[lid];
      var cls = 'dt-chain-node';
      if (activeLayer){
        if (activeIdx > idx) cls += ' done';
        else if (activeIdx === idx) cls += ' active';
      }
      var n = counts && counts[lid] != null ? counts[lid] : 0;
      nodes.push('<div class="' + cls + '" style="--lc:' + L.color + '" title="' + esc(L.desc) + '"><span class="dt-chain-dot"></span><span class="dt-chain-body"><b>' + L.short + '</b><span>' + (n ? n + ' 题' : '—') + '</span></span></div>');
    });
    if (showReview && (reviewCount > 0 || activeLayer === 'review')){
      var R = LAYERS.review;
      var rcls = 'dt-chain-node review' + (activeLayer === 'review' ? ' active' : '');
      nodes.push('<div class="' + rcls + '" style="--lc:' + R.color + '" title="' + esc(R.desc) + '"><span class="dt-chain-dot"></span><span class="dt-chain-body"><b>' + R.short + '</b><span>' + reviewCount + ' 题</span></span></div>');
    }
    return nodes.join('<span class="dt-chain-arrow">→</span>');
  }

  function ringSVG(done, total){
    var pct = total ? Math.round(done / total * 100) : 0;
    var r = 26, c = 2 * Math.PI * r;
    var off = c * (1 - Math.min(pct, 100) / 100);
    return '<svg class="daily-ring" viewBox="0 0 64 64" width="64" height="64"><circle class="ring-bg" cx="32" cy="32" r="' + r + '"/><circle class="ring-fg" cx="32" cy="32" r="' + r + '" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '"/><text x="32" y="37" text-anchor="middle">' + done + '/' + total + '</text></svg>';
  }

  function pageHeadHtml(sub){
    return '<div class="page-head"><div><h1>每日一练</h1><div class="sub">' + esc(sub) + '</div></div></div>';
  }

  function gotoKpV2(q, from, idx){
    var id = (q.kpIds || [])[0], k = id ? DATA.kp[id] : null;
    if (k){
      var u = '#/kp/' + k.id;
      if (from) u += '?from=' + from + (idx != null ? '&idx=' + idx : '');
      location.hash = u;
    } else {
      try { toast('该题未绑定知识点'); } catch(e){}
    }
  }

  function answerDailyV2(q, chosen, right){
    var qid = String(q.id);
    var st = STATE.quiz[qid] || { tries:0, mastered:0 };
    st.chosen = chosen; st.correct = right ? 1 : 0; st.at = todayStr(); st.tries = (st.tries || 0) + 1;
    st.streak = right ? ((st.streak || 0) + 1) : 0;
    STATE.quiz[qid] = st;
    if (right){
      if ((st.mastered || 0) < 2) st.mastered = (st.mastered || 0) + 1;
      delete STATE.dailyMist[qid];
    } else {
      st.mastered = 0;
      var m = STATE.dailyMist[qid] || { n:0, last:'', next:'' };
      m.n = (m.n || 0) + 1; m.last = todayStr();
      var days = [1,3,7][Math.min(m.n - 1, 2)] || 7;
      m.next = addDays(todayStr(), days);
      STATE.dailyMist[qid] = m;
      if (!STATE.mistakes) STATE.mistakes = [];
      var mi = STATE.mistakes.findIndex(function(x){ return x.id === 'q:' + qid; });
      if (mi < 0){
        STATE.mistakes.unshift({ id:'q:' + qid, label:q.q, at:todayStr(), kpIds:q.kpIds || [], skillId:q.skillId || '', storyId:q.storyId || '', chapterId:q.chapterId || '', errType:null, redone:false });
        if (STATE.mistakes.length > 60) STATE.mistakes.length = 60;
      } else { STATE.mistakes[mi].redone = false; STATE.mistakes[mi].at = todayStr(); }
    }
    STATE.daily.res = STATE.daily.res || {};
    STATE.daily.res[qid] = right ? 1 : 0;
    save();
    if (window.updateBadges) updateBadges();
    try { if (window.petNotify) window.petNotify(right ? 'correct' : 'wrong', { done:STATE.daily.done, total:D_QN }); } catch(e){}
  }

  function finalizeDaily(){
    var d = STATE.daily, t = todayStr();
    if (!d || d.done < D_QN) return;
    if (d._finT === t) return;
    d._finT = t;
    if (d._t0){ d.seconds = Math.round((Date.now() - d._t0) / 1000); delete d._t0; }
    if (STATE.checkins && STATE.checkins.indexOf(t) < 0) STATE.checkins.push(t);
    d.streak = calcStreak();
    d._doneNotified = 1;
    save();
    if (window.updateBadges) updateBadges();
    try { if (window.petNotify) window.petNotify('dailyFinish', { done:D_QN, total:D_QN }); } catch(e){}
  }

  function renderStart(root){
    var d = STATE.daily, t = todayStr();
    var themeId = THEMES[d.themeId] ? d.themeId : themeForDate(t);
    var theme = THEMES[themeId];
    var plan = buildDailyPack(themeId, t);
    var counts = packCounts(plan.items);
    var subjects = packSubjects(plan.items, false);
    var rc = plan.reviewCount, tc = plan.themeCount;
    var done = d.done || 0, right = d.right || 0;
    var sub = '每日 20 题 · 今日主题「' + theme.name + '」 · ' + tc + ' 道跨学科串联' + (rc ? ' + ' + rc + ' 道错题收尾' : '');
    var chain = chainHtml(counts, null, rc > 0, rc);
    var subjHtml = subjects.map(function(s){
      return '<span class="dt-subj">' + esc(s.label) + '<i>' + s.count + '</i></span>';
    }).join('');
    var pickHtml = THEME_ORDER.map(function(id){
      var th = THEMES[id];
      return '<button type="button" class="dt-pick' + (id === themeId ? ' on' : '') + '" data-theme="' + id + '" style="--tc:' + th.color + '"><span class="dt-pick-ic">' + th.char + '</span><span>' + esc(th.name) + '</span></button>';
    }).join('');
    var zeroLayers = LAYER_ORDER.filter(function(l){ return !counts[l]; }).map(function(l){ return LAYERS[l].short; });
    var chainNote = zeroLayers.length ? '<div class="dt-chain-note">' + esc(zeroLayers.join('、')) + '层暂无高关联题，已自动并入其他层，保证题组完整。</div>' : '';
    var ruleHtml = '<div class="dt-rule"><b>今日题组</b>' +
      '<div><span class="dt-num">' + tc + '</span> 题：围绕「' + esc(theme.name) + '」按机制 → 病因 → 诊断 → 治疗 → 综合，跨 ' + subjects.length + ' 门课程抽取</div>' +
      (rc > 0
        ? '<div><span class="dt-num">' + rc + '</span> 题：错题间隔复习到期题（同主题优先，放最后收尾）' + (rc < 4 ? '；不足部分已补入主题题' : '') + '</div>'
        : '<div><span class="dt-num">0</span> 题：今日暂无到期错题，20 题全部用于主题串联</div>') +
      '<div class="dt-rule-note">答完即时判分 · 错题自动进错题本 · 答错后 1/3/7 天再次出现</div></div>';

    root.innerHTML = '<div class="daily-page dt-page" style="--dt-c:' + theme.color + '">' +
      pageHeadHtml(sub) +
      '<div class="dt-hero">' +
        '<div class="dt-hero-main">' +
          '<div class="dt-eyebrow"><span class="dt-eyebrow-dot"></span>今日主题 · 跨学科串联</div>' +
          '<div class="dt-theme-line"><span class="dt-theme-ic">' + theme.char + '</span><h2>' + esc(theme.name) + '</h2><span class="dt-theme-en">' + esc(theme.en) + '</span></div>' +
          '<p class="dt-tagline">' + esc(theme.tagline) + '</p>' +
          '<div class="dt-subjects">' + subjHtml + '</div>' +
          '<div class="dt-chain-wrap"><div class="dt-chain">' + chain + '</div>' + chainNote + '</div>' +
          '<div class="dt-start-row"><button class="btn primary dt-start-btn" id="btnDailyStart" type="button">开始今日 20 题</button><span class="dt-start-note">建议按顺序完成 · 机制打底 → 临床收尾</span></div>' +
        '</div>' +
        '<div class="dt-hero-side">' +
          '<div class="dt-progress"><div class="dt-progress-ring">' + ringSVG(done, D_QN) + '</div><div><b>今日进度 ' + done + '/' + D_QN + '</b><span>正确率 ' + (done ? Math.round(right / done * 100) + '%' : '—') + ' · 连续 ' + calcStreak() + ' 天</span></div></div>' +
          ruleHtml +
        '</div>' +
      '</div>' +
      '<div class="dt-picker"><div class="dt-picker-hd"><b>切换主题</b><span>按日期每天自动轮换 · 开始前可自选今天的主题</span></div><div class="dt-picker-list">' + pickHtml + '</div></div>' +
      '</div>';

    var startBtn = root.querySelector('#btnDailyStart');
    if (startBtn) startBtn.onclick = function(){
      var p = buildDailyPack(STATE.daily.themeId, todayStr());
      STATE.daily.pack = p.items;
      STATE.daily.pool = p.items.map(function(x){ return String(x.id); });
      STATE.daily.planThemeCount = p.themeCount;
      STATE.daily.planReviewCount = p.reviewCount;
      STATE.daily.idx = 0; STATE.daily.done = 0; STATE.daily.right = 0; STATE.daily.seconds = 0; STATE.daily.res = {};
      STATE.daily._t0 = Date.now();
      save();
      nav();
    };
    root.querySelectorAll('.dt-pick').forEach(function(btn){
      btn.onclick = function(){
        var id = btn.getAttribute('data-theme');
        if (!THEMES[id] || id === STATE.daily.themeId) return;
        if (STATE.daily.done > 0 && STATE.daily.pack && STATE.daily.pack.length){
          try { toast('今日已开始练习，明天会自动切换主题'); } catch(e){}
          return;
        }
        STATE.daily = newDailyState(todayStr(), id);
        save();
        nav();
      };
    });
  }

  function feedbackBridgeHtml(pack, i, curItem){
    if (i + 1 >= pack.length) return '<div class="dt-bridge done">主题串联完成，下面进入今日总结 →</div>';
    var nxt = pack[i + 1];
    if (curItem.role === 'review') return '';
    if (nxt.role === 'review'){
      var rc = pack.filter(function(x){ return x.role === 'review'; }).length;
      return '<div class="dt-bridge review">主题串联完成 → 接下来是 ' + rc + ' 道错题收尾巩固</div>';
    }
    var nL = LAYERS[nxt.layer] || LAYERS.mix;
    if (nxt.layer !== curItem.layer){
      return '<div class="dt-bridge" style="--lc:' + nL.color + '">下一关：<b>' + nL.name + '</b> · ' + esc(nL.desc) + '</div>';
    }
    if (nxt.subject !== curItem.subject){
      return '<div class="dt-bridge" style="--lc:' + nL.color + '">下一题换学科：<b>' + esc(nxt.subject) + '</b> · ' + nL.name + '</div>';
    }
    return '';
  }

  function feedbackHtml(correct, q, item, pack, i, rec){
    var exp = q.explain ? '<div class="daily-exp">' + esc(q.explain) + '</div>' : '';
    var bridge = feedbackBridgeHtml(pack, i, item);
    if (correct){
      return '<div class="fb ok">回答正确 ✓</div><div class="daily-exp-wrap">' + exp + '</div>' + bridge;
    }
    return '<div class="fb no">回答错误 · 正确答案 ' + window.quizAnsText(q) + '</div><div class="daily-exp-wrap">' + exp +
      '<div class="daily-ops"><button class="btn sm ghost" data-act="kp" type="button">看知识点</button></div></div>' + bridge;
  }

  function renderQ(root, startIdx){
    var d = STATE.daily, pack = d.pack || [], t = todayStr();
    var i = startIdx || 0;
    var q = null, item = null;
    while (i < pack.length){
      var it = pack[i];
      var cand = it ? getQ(it.id) : null;
      if (cand && cand.status !== 'deprecated'){ q = cand; item = it; break; }
      i++;
    }
    if (!q){ finishView(root); return; }
    d.idx = i; save();

    var theme = THEMES[item.themeId] || THEMES[d.themeId] || THEMES[themeForDate(t)];
    var counts = packCounts(pack);
    var themeCount = d.planThemeCount || counts.mech + counts.cause + counts.dx + counts.tx + counts.mix;
    var reviewCount = d.planReviewCount != null ? d.planReviewCount : counts.review;
    var isReview = item.role === 'review';
    var L = isReview ? LAYERS.review : (LAYERS[item.layer] || LAYERS.mix);
    var rec = STATE.quiz[q.id];
    var reviewed = rec && rec.chosen !== undefined && rec.at === t;

    var opts = (q.opts || []).map(function(o, k){
      var cls = 'daily-opt';
      if (reviewed){
        var chosenArr = (Array.isArray(rec.chosen) ? rec.chosen : String(rec.chosen == null ? '' : rec.chosen).split(/[、,，\s]+/)).filter(function(v){ return v !== '' && v != null; }).map(function(v){
          return (typeof v === 'string' && /^[A-Za-z]$/.test(v.trim())) ? v.trim().toUpperCase().charCodeAt(0) - 65 : Number(v);
        });
        if (chosenArr.indexOf(k) >= 0) cls += (rec.correct ? ' right' : ' wrong');
        if (!rec.correct && window.quizAnsIdx(q).indexOf(k) >= 0) cls += ' right';
      }
      return '<button class="' + cls + '" data-k="' + k + '" type="button"' + (reviewed ? ' disabled' : '') + '><span class="daily-key">' + String.fromCharCode(65 + k) + '</span><span class="daily-opt-t">' + esc(expandQuizOpt(q, o)) + '</span></button>';
    }).join('');

    var steps = '';
    for (var s = 0; s < D_QN; s++){
      var stepItem = pack[s];
      var stCls = 'daily-step';
      if (s === i) stCls += ' cur';
      else if (s < d.done) stCls += ' done';
      if (stepItem && stepItem.role === 'review') stCls += ' review';
      var stColor = stepItem ? (stepItem.role === 'review' ? LAYERS.review.color : (LAYERS[stepItem.layer] || LAYERS.mix).color) : 'var(--line2)';
      steps += '<button class="' + stCls + '" data-s="' + s + '" type="button" style="--st:' + stColor + '"' + ((s >= d.done || s === i) ? ' disabled' : '') + ' title="第 ' + (s + 1) + ' 题' + (stepItem && stepItem.role === 'review' ? ' · 错题收尾' : '') + '"></button>';
    }

    var nextLabel = (i + 1 >= D_QN || i + 1 >= pack.length) ? '查看今日总结 →' : '下一题 →';
    var prevBtn = '<button class="btn ghost" id="btnDailyPrev" type="button"' + (i === 0 ? ' disabled' : '') + '>← 上一题</button>';
    var nextBtn = '<button class="btn primary" id="btnDailyNext" type="button"' + (reviewed ? '' : ' style="display:none"') + '>' + nextLabel + '</button>';

    var sub = '今日主题「' + theme.name + '」 · 主题串联 ' + themeCount + ' 题' + (reviewCount ? ' + 错题收尾 ' + reviewCount + ' 题' : '');
    var sessionPos = isReview
      ? '<span class="dt-session-pos review">收尾巩固 · 第 ' + (i - themeCount + 1) + '/' + reviewCount + ' 题</span>'
      : '<span class="dt-session-pos">第 ' + (i + 1) + '/' + Math.max(1, themeCount) + ' 题</span>';
    var session = '<div class="dt-session" style="--dt-c:' + theme.color + '">' +
      '<div class="dt-session-top"><div class="dt-session-theme"><span class="dt-theme-ic sm">' + theme.char + '</span><b>今日主题 · ' + esc(theme.name) + '</b></div>' + sessionPos + '</div>' +
      '<div class="dt-chain dt-chain-mini">' + chainHtml(counts, isReview ? 'review' : item.layer, reviewCount > 0, reviewCount) + '</div>' +
      '</div>';

    var qMeta = isReview
      ? '<span class="dt-badge review">收尾巩固</span><span class="dt-badge subject">' + esc(item.subject) + '</span><span class="dt-qchapter">' + esc(q.chapter || '') + '</span>'
      : '<span class="dt-badge layer" style="--lc:' + L.color + '">' + L.name + '</span><span class="dt-badge subject">' + esc(item.subject) + '</span><span class="dt-qchapter">' + esc(q.chapter || '') + '</span>';
    var contextHtml = isReview
      ? '<div class="dt-context review"><b>收尾巩固</b><span>' + esc(LAYERS.review.desc) + '</span></div>'
      : '<div class="dt-context" style="--lc:' + L.color + '"><b>' + L.name + '</b><span>' + esc(L.desc) + '</span></div>';

    root.innerHTML = '<div class="daily-page dt-page" style="--dt-c:' + theme.color + '">' + pageHeadHtml(sub) + session +
      '<div class="card daily-q"><div class="daily-q-hd"><span class="daily-prog">' + (i + 1) + ' / ' + D_QN + '</span><span class="daily-done-n">已答 ' + i + '</span><div class="dt-qmeta">' + qMeta + '</div></div>' +
      '<div class="daily-steps">' + steps + '</div>' + contextHtml +
      '<div class="daily-q-t">' + esc(q.q) + '</div><div class="daily-opts">' + opts + '</div>' + (q.type === 'X' && !reviewed ? '<button class="btn primary" id="btnDailyX" type="button" style="margin-top:8px">提交答案</button>' : '') +
      '<div class="daily-fb"></div><div class="ops" style="margin-top:12px">' + prevBtn + nextBtn + '</div></div></div>';

    var answered = reviewed;
    var setFB = function(html){
      var f = root.querySelector('.daily-fb');
      if (f) f.innerHTML = html;
      var kpBtn = root.querySelector('[data-act="kp"]');
      if (kpBtn) kpBtn.onclick = function(){ gotoKpV2(q, 'daily', i + 1); };
      var figBtn = root.querySelector('[data-act="fig"]');
      if (figBtn) figBtn.onclick = function(){ window.openFigModal(q, 'daily', i + 1); };
    };
    var doPrev = function(){ if (i > 0){ STATE.daily.idx = i - 1; save(); nav(); } };
    var doNext = function(){
      if (i + 1 >= D_QN || i + 1 >= pack.length){ STATE.daily.done = D_QN; save(); finishView(root); }
      else { STATE.daily.idx = i + 1; save(); nav(); }
    };
    var nx = root.querySelector('#btnDailyNext');
    if (nx) nx.onclick = doNext;
    var pv = root.querySelector('#btnDailyPrev');
    if (pv) pv.onclick = doPrev;
    root.querySelectorAll('.daily-step').forEach(function(st){
      st.onclick = function(){
        var s = +st.getAttribute('data-s');
        if (s >= STATE.daily.done || s === i) return;
        STATE.daily.idx = s; save(); nav();
      };
    });
    var keyH = function(e){
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowLeft'){ e.preventDefault(); if (i > 0) doPrev(); }
      else if (e.key === 'ArrowRight'){ e.preventDefault(); if (answered) doNext(); }
      else if (e.key === ' '){ e.preventDefault(); if (answered) doNext(); else { try { toast('请先选择一个答案'); } catch(err){} } }
    };
    if (window.__dailyKeyH) document.removeEventListener('keydown', window.__dailyKeyH);
    window.__dailyKeyH = keyH;
    document.addEventListener('keydown', window.__dailyKeyH);

    if (reviewed){
      setFB(feedbackHtml(!!rec.correct, q, item, pack, i, rec));
      return;
    }

    var xsel = [];
    var finishAnswer = function(chosenArr, correct){
      answered = true;
      var curRight = STATE.daily.right || 0;
      var chosenStr;
      if (typeof chosenArr === 'string') chosenStr = chosenArr;
      else if (Array.isArray(chosenArr)) chosenStr = chosenArr.map(function(k){ return String.fromCharCode(65 + k); }).join('、');
      else chosenStr = String.fromCharCode(65 + Number(chosenArr));
      answerDailyV2(q, chosenStr, correct);
      STATE.daily.right = correct ? curRight + 1 : curRight;
      STATE.daily.done = i + 1; STATE.daily.idx = i + 1; save();
      setFB(feedbackHtml(correct, q, item, pack, i, rec));
      nx.style.display = '';
    };

    root.querySelectorAll('.daily-opt').forEach(function(btn){
      btn.onclick = function(){
        if (answered) return;
        var k = +btn.getAttribute('data-k');
        if (q.type === 'X'){
          var at = xsel.indexOf(k);
          if (at >= 0){ xsel.splice(at, 1); btn.style.borderColor = ''; btn.style.background = ''; }
          else { xsel.push(k); btn.style.borderColor = 'var(--primary)'; btn.style.background = 'var(--primaryBg)'; }
          return;
        }
        var correct = isRight(q, k);
        root.querySelectorAll('.daily-opt').forEach(function(o){ o.classList.add('locked'); });
        btn.classList.add(correct ? 'right' : 'wrong');
        if (!correct){
          window.quizAnsIdx(q).forEach(function(x){
            var okEl = root.querySelectorAll('.daily-opt')[x];
            if (okEl) okEl.classList.add('right');
          });
        }
        finishAnswer(k, correct);
      };
    });
    var xsub = root.querySelector('#btnDailyX');
    if (xsub) xsub.onclick = function(){
      if (answered) return;
      if (xsel.length === 0){ try { toast('请至少选择一个选项'); } catch(e){} return; }
      var chosen = xsel.slice().sort(function(a,b){ return a - b; });
      var correct = isRight(q, chosen);
      root.querySelectorAll('.daily-opt').forEach(function(o){
        var k = +o.getAttribute('data-k'); o.classList.add('locked'); o.style.borderColor = ''; o.style.background = '';
        if (correct){ if (chosen.indexOf(k) >= 0) o.classList.add('right'); }
        else { if (window.quizAnsIdx(q).indexOf(k) >= 0) o.classList.add('right'); else if (chosen.indexOf(k) >= 0) o.classList.add('wrong'); }
      });
      finishAnswer(chosen, correct);
    };
  }

  function answerCorrectOf(item){
    var d = STATE.daily, res = d.res || {}, qid = String(item.id);
    if (res[qid] === 1 || res[qid] === 0) return res[qid];
    var st = STATE.quiz[qid];
    return st && st.correct === 1 ? 1 : 0;
  }

  function renderFinish(root){
    var d = STATE.daily, t = todayStr(), pack = d.pack || [];
    finalizeDaily();
    var theme = THEMES[d.themeId] || THEMES[themeForDate(t)];
    var counts = packCounts(pack);
    var themeCount = d.planThemeCount || counts.mech + counts.cause + counts.dx + counts.tx + counts.mix;
    var reviewCount = d.planReviewCount != null ? d.planReviewCount : counts.review;
    var pct = D_QN ? Math.round((d.right || 0) / D_QN * 100) : 0;
    var themeItems = pack.filter(function(x){ return x.role !== 'review'; });
    var reviewItems = pack.filter(function(x){ return x.role === 'review'; });

    // 主题知识链
    var layerCards = LAYER_ORDER.map(function(lid){
      var L = LAYERS[lid];
      var arr = themeItems.filter(function(x){ return x.layer === lid; });
      var tot = arr.length, ok = arr.filter(function(x){ return answerCorrectOf(x) === 1; }).length;
      var p = tot ? Math.round(ok / tot * 100) : 0;
      return '<div class="dt-res-node" style="--lc:' + L.color + '">' +
        '<div class="dt-res-node-hd"><span class="dt-res-dot"></span><b>' + L.name + '</b><span>' + (tot ? ok + '/' + tot : '—') + '</span></div>' +
        '<div class="dt-res-desc">' + esc(L.desc) + '</div>' +
        '<div class="dt-bar"><i style="width:' + p + '%"></i></div></div>';
    }).join('<span class="dt-res-arrow">→</span>');

    // 学科掌握度
    var subjMap = {};
    themeItems.forEach(function(x){
      var key = x.course || 'other';
      if (!subjMap[key]) subjMap[key] = { label:subjectName(key), tot:0, ok:0 };
      subjMap[key].tot++;
      if (answerCorrectOf(x) === 1) subjMap[key].ok++;
    });
    var subjRows = Object.keys(subjMap).map(function(k){
      var s = subjMap[k];
      var p = s.tot ? Math.round(s.ok / s.tot * 100) : 0;
      var cls = p >= 80 ? 'good' : (p >= 60 ? 'mid' : 'low');
      return { tot:s.tot, html:'<div class="dt-subj-row"><div class="dt-subj-row-hd"><b>' + esc(s.label) + '</b><span>' + s.ok + '/' + s.tot + ' · ' + p + '%</span></div><div class="dt-bar ' + cls + '"><i style="width:' + p + '%"></i></div></div>' };
    }).sort(function(a,b){ return b.tot - a.tot; }).map(function(x){ return x.html; }).join('');

    var wrongItems = pack.filter(function(x){ return answerCorrectOf(x) === 0; });
    var wItems = wrongItems.map(function(x){
      var q = getQ(x.id); if (!q) return '';
      var L = x.role === 'review' ? LAYERS.review : (LAYERS[x.layer] || LAYERS.mix);
      var tag = (x.role === 'review' ? '收尾巩固' : L.name) + ' · ' + subjectName(x.course);
      return '<div class="daily-witem dt-witem"><div class="dt-witem-hd"><span class="dt-badge ' + (x.role === 'review' ? 'review' : 'layer') + '"' + (x.role === 'review' ? '' : ' style="--lc:' + L.color + '"') + '>' + esc(tag) + '</span></div>' +
        '<div class="daily-wq">' + esc(q.q) + '</div><div class="daily-wexp">' + esc(q.explain || '') + '</div>' +
        '<div class="daily-ops"><button class="btn sm ghost" data-wk="' + x.id + '" type="button">看知识点</button></div></div>';
    }).join('');

    root.innerHTML = '<div class="daily-page dt-page" style="--dt-c:' + theme.color + '">' +
      pageHeadHtml('今日主题「' + theme.name + '」 · 主题串联 ' + themeCount + ' 题' + (reviewCount ? ' + 错题收尾 ' + reviewCount + ' 题' : '')) +
      '<div class="dt-finish">' +
        '<div class="dt-finish-hero">' +
          '<div class="dt-finish-k">今日主题完成</div>' +
          '<div class="dt-finish-title"><span class="dt-theme-ic">' + theme.char + '</span><h2>' + esc(theme.name) + '</h2><span>' + esc(theme.en) + '</span></div>' +
          '<p class="dt-tagline">' + esc(theme.tagline) + '</p>' +
          '<div class="dt-finish-stats"><div><b>' + pct + '%</b><span>正确率（' + (d.right || 0) + '/' + D_QN + '）</span></div><div><b>' + (d.seconds || 0) + 's</b><span>用时</span></div><div><b>' + (d.streak || 0) + ' 天</b><span>连续打卡</span></div></div>' +
        '</div>' +
        '<div class="dt-result-grid">' +
          '<div class="dt-panel"><div class="dt-panel-t">主题知识链</div><div class="dt-result-chain">' + layerCards + '</div></div>' +
          '<div class="dt-panel"><div class="dt-panel-t">学科掌握度<span>仅统计主题串联题</span></div><div class="dt-subj-bars">' + subjRows + '</div></div>' +
        '</div>' +
        (wrongItems.length
          ? '<div class="dt-wrong-wrap"><div class="dt-panel-t">今日错题（' + wrongItems.length + '）</div><div class="daily-wlist">' + wItems + '</div></div>'
          : '<div class="dt-allok">全部答对，今天这条主题知识链已经串起来了。</div>') +
        '<div class="ops dt-finish-ops"><a class="btn primary" href="#/">回首页</a><a class="btn ghost" href="#/mistakes">查看错题本</a><span class="dt-next-theme">明日主题：' + esc(THEMES[themeAfter(d.themeId)] ? THEMES[themeAfter(d.themeId)].name : '—') + '</span></div>' +
      '</div></div>';

    root.querySelectorAll('[data-wk]').forEach(function(b){
      b.onclick = function(){
        var q = getQ(b.getAttribute('data-wk'));
        if (q) gotoKpV2(q, 'daily');
      };
    });
    root.querySelectorAll('[data-wf]').forEach(function(b){
      b.onclick = function(){
        var q = getQ(b.getAttribute('data-wf'));
        if (q && window.openFigModal) window.openFigModal(q, 'daily');
      };
    });
  }

  function finishView(root){
    finalizeDaily();
    renderFinish(root);
  }

  window.renderDaily = function(root, r){
    var t = todayStr();
    var d = ensureDailyState();
    if (window.__dailyKeyH){ document.removeEventListener('keydown', window.__dailyKeyH); window.__dailyKeyH = null; }
    if (r && r.query && r.query.idx){
      var wantIdx = Number(r.query.idx) - 1;
      if (isFinite(wantIdx) && wantIdx >= 0 && d.pack && wantIdx < d.pack.length){
        if (wantIdx !== d.idx){ d.idx = wantIdx; save(); }
      }
    }
    if (d.done >= D_QN && d.date === t){ finishView(root); return; }
    if (!(d.pack && d.pack.length)){ renderStart(root); return; }
    renderQ(root, d.idx || 0);
  };

  /* 首页卡片：替换 b59 的旧每日一练卡片 */
  (function wrapHomeV1(){
    var prev = window.renderHome;
    if (!prev) return;
    window.renderHome = function(root, r){
      prev(root, r);
      try {
        var olds = root.querySelectorAll('.daily-home');
        for (var i = 0; i < olds.length; i++) olds[i].parentNode.removeChild(olds[i]);
        var t = todayStr();
        var d = (STATE.daily && STATE.daily.date === t && STATE.daily.mode === 'theme-v1') ? STATE.daily : null;
        var themeId = (d && THEMES[d.themeId]) ? d.themeId : themeForDate(t);
        var theme = THEMES[themeId] || THEMES.fever;
        var done = d ? (d.done || 0) : 0;
        var right = d ? (d.right || 0) : 0;
        var doneFlag = done >= D_QN;
        var nextName = THEMES[themeAfter(themeId)] ? THEMES[themeAfter(themeId)].name : '—';
        var card = document.createElement('div');
        card.className = 'card dt-home';
        card.style.setProperty('--dt-c', theme.color);
        card.setAttribute('role', 'link');
        card.setAttribute('tabindex', '0');
        card.onclick = function(){ location.hash = '#/daily'; };
        card.onkeydown = function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); location.hash = '#/daily'; } };
        card.innerHTML = '<div class="dt-home-ring">' + ringSVG(done, D_QN) + '</div>' +
          '<div class="dt-home-info"><div class="dt-home-k"><span class="dt-eyebrow-dot"></span>每日一练 · 今日主题</div>' +
          '<div class="dt-home-title"><span class="dt-theme-ic sm">' + theme.char + '</span><b>' + esc(theme.name) + '</b><span>' + esc(theme.en) + '</span></div>' +
          '<div class="dt-home-sub">今日进度 ' + done + '/' + D_QN + ' · 正确率 ' + (done ? Math.round(right / done * 100) + '%' : '—') + ' · 连续 ' + calcStreak() + ' 天</div>' +
          (doneFlag
            ? '<div class="daily-home-done">今日已完成 ✓ 明日主题：' + esc(nextName) + '</div>'
            : '<div class="dt-home-ops"><span class="dt-home-btn">' + (done ? '继续练习' : '开始今日 20 题') + ' →</span><span class="dt-home-tag">跨学科主题串联</span></div>') +
          '</div>';
        var anchor = root.querySelector('.hx-hero') || root.querySelector('.page-head') || root.querySelector('.hero');
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(card, anchor.nextSibling);
      } catch(e){}
    };
  })();

  /* 样式 */
  (function injectCss(){
    if (document.getElementById('daily-theme-v1-css')) return;
    var css = document.createElement('style');
    css.id = 'daily-theme-v1-css';
    css.textContent = [
      '.daily-page .daily-ring .ring-fg{stroke:var(--dt-c,var(--primary2))}',
      '.dt-page{position:relative}',
      '.dt-hero{display:flex;gap:22px;align-items:stretch;flex-wrap:wrap;position:relative;overflow:hidden;padding:22px 24px;margin-bottom:14px;border-radius:18px;border:1px solid var(--line);background:radial-gradient(120% 120% at 100% 0%,rgba(255,255,255,.12),transparent 55%),linear-gradient(145deg,var(--panel),var(--panel2));box-shadow:0 12px 36px rgba(15,23,42,.06)}',
      ':root[data-theme="dark"] .dt-hero{background:radial-gradient(120% 120% at 100% 0%,rgba(255,255,255,.06),transparent 55%),linear-gradient(145deg,rgba(35,38,46,.96),rgba(24,27,35,.9));border-color:rgba(255,255,255,.1);box-shadow:0 18px 44px rgba(0,0,0,.24)}',
      '.dt-hero::before{content:"";position:absolute;left:0;top:0;right:0;height:4px;background:linear-gradient(90deg,var(--dt-c,#5b8cff),rgba(0,0,0,0))}',
      '.dt-hero-main{flex:1 1 520px;min-width:0}',
      '.dt-hero-side{flex:0 1 310px;min-width:250px;display:flex;flex-direction:column;gap:12px}',
      '.dt-eyebrow{display:inline-flex;align-items:center;gap:7px;font-size:calc(13px * var(--fs-k));color:var(--text3);font-weight:600;letter-spacing:.4px}',
      '.dt-eyebrow-dot{width:7px;height:7px;border-radius:50%;background:var(--dt-c,var(--primary2));box-shadow:0 0 0 4px color-mix(in srgb,var(--dt-c,var(--primary2)) 18%,transparent)}',
      '.dt-theme-line{display:flex;align-items:center;gap:10px;margin:8px 0 6px;flex-wrap:wrap}',
      '.dt-theme-ic{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:13px;color:#fff;font-weight:800;font-size:calc(20px * var(--fs-k));background:linear-gradient(145deg,var(--dt-c,var(--primary2)),color-mix(in srgb,var(--dt-c,var(--primary2)) 65%,#000));box-shadow:0 8px 18px -8px var(--dt-c,var(--primary2));flex-shrink:0}',
      '.dt-theme-ic.sm{width:28px;height:28px;border-radius:9px;font-size:calc(14px * var(--fs-k));box-shadow:0 5px 12px -6px var(--dt-c,var(--primary2))}',
      '.dt-theme-line h2,.dt-finish-title h2{margin:0;font-size:calc(28px * var(--fs-k));font-weight:800;letter-spacing:.4px;color:var(--text1);line-height:1.2}',
      '.dt-theme-en,.dt-finish-title>span:last-child{font-size:calc(13px * var(--fs-k));color:var(--text3);font-weight:600;letter-spacing:.6px;text-transform:uppercase}',
      '.dt-tagline{margin:0 0 13px;font-size:calc(14.5px * var(--fs-k));line-height:1.7;color:var(--text2)}',
      '.dt-subjects{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}',
      '.dt-subj{display:inline-flex;align-items:center;gap:5px;height:25px;padding:0 9px;border-radius:99px;border:1px solid var(--line2);background:var(--panel1);font-size:calc(12.5px * var(--fs-k));color:var(--text2);font-weight:600}',
      '.dt-subj i{font-style:normal;color:var(--dt-c,var(--primary2));font-weight:700;font-variant-numeric:tabular-nums}',
      '.dt-chain-wrap{margin-bottom:16px}',
      '.dt-chain{display:flex;align-items:center;gap:7px;flex-wrap:wrap}',
      '.dt-chain-node{display:flex;align-items:center;gap:7px;padding:6px 9px;border-radius:10px;border:1px solid var(--line);background:var(--panel1);min-width:0;transition:all .18s ease}',
      '.dt-chain-dot{width:8px;height:8px;border-radius:50%;background:var(--lc,var(--primary2));box-shadow:0 0 0 3px color-mix(in srgb,var(--lc,var(--primary2)) 16%,transparent);flex-shrink:0}',
      '.dt-chain-body{display:flex;flex-direction:column;line-height:1.25}',
      '.dt-chain-body b{font-size:calc(13px * var(--fs-k));color:var(--text1);font-weight:700;white-space:nowrap}',
      '.dt-chain-body span{font-size:calc(11.5px * var(--fs-k));color:var(--text3);white-space:nowrap}',
      '.dt-chain-node.active{border-color:var(--lc,var(--primary2));background:color-mix(in srgb,var(--lc,var(--primary2)) 11%,var(--panel1));box-shadow:0 4px 14px -6px var(--lc,var(--primary2))}',
      '.dt-chain-node.active .dt-chain-body b{color:var(--lc,var(--primary2))}',
      '.dt-chain-node.done{border-color:color-mix(in srgb,var(--lc,var(--primary2)) 35%,var(--line));opacity:.78}',
      '.dt-chain-node.done .dt-chain-dot{background:var(--green,#2ac864)}',
      '.dt-chain-arrow{color:var(--text3);opacity:.6;font-size:calc(13px * var(--fs-k));flex-shrink:0}',
      '.dt-chain-note{margin-top:7px;font-size:calc(12px * var(--fs-k));color:var(--text3)}',
      '.dt-start-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}',
      '.dt-start-btn{height:42px;padding:0 22px;border-radius:11px;font-size:calc(15.5px * var(--fs-k));font-weight:700}',
      '.dt-start-note{font-size:calc(12.5px * var(--fs-k));color:var(--text3)}',
      '.dt-progress{display:flex;align-items:center;gap:12px;padding:11px 13px;border:1px solid var(--line);border-radius:13px;background:var(--panel1)}',
      '.dt-progress-ring{flex:0 0 auto}',
      '.dt-progress b{display:block;font-size:calc(14.5px * var(--fs-k));color:var(--text1)}',
      '.dt-progress span{display:block;margin-top:3px;font-size:calc(12.5px * var(--fs-k));color:var(--text3)}',
      '.dt-rule{flex:1;padding:12px 14px;border-radius:13px;border:1px solid var(--line);background:var(--panel1);font-size:calc(13px * var(--fs-k));line-height:1.75;color:var(--text2)}',
      '.dt-rule b{display:block;color:var(--text1);font-size:calc(14px * var(--fs-k));margin-bottom:4px}',
      '.dt-num{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:21px;padding:0 5px;border-radius:7px;background:color-mix(in srgb,var(--dt-c,var(--primary2)) 14%,transparent);color:var(--dt-c,var(--primary2));font-weight:800;font-variant-numeric:tabular-nums}',
      '.dt-rule-note{margin-top:5px;padding-top:6px;border-top:1px dashed var(--line2);font-size:calc(12px * var(--fs-k));color:var(--text3)}',
      '.dt-picker{padding:13px 16px;border-radius:15px;border:1px solid var(--line);background:var(--panel1);margin-bottom:18px}',
      '.dt-picker-hd{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:10px}',
      '.dt-picker-hd b{font-size:calc(14px * var(--fs-k));color:var(--text1)}',
      '.dt-picker-hd span{font-size:calc(12.5px * var(--fs-k));color:var(--text3)}',
      '.dt-picker-list{display:flex;flex-wrap:wrap;gap:7px}',
      '.dt-pick{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 11px 0 6px;border-radius:99px;border:1px solid var(--line2);background:transparent;color:var(--text2);font-size:calc(13.5px * var(--fs-k));cursor:pointer;transition:all .16s ease}',
      '.dt-pick:hover{border-color:var(--tc,var(--primary2));color:var(--tc,var(--primary2))}',
      '.dt-pick-ic{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:color-mix(in srgb,var(--tc,var(--primary2)) 14%,transparent);color:var(--tc,var(--primary2));font-size:calc(12px * var(--fs-k));font-weight:800}',
      '.dt-pick.on{border-color:transparent;background:var(--tc,var(--primary2));color:#fff;box-shadow:0 5px 14px -7px var(--tc,var(--primary2));font-weight:700}',
      '.dt-pick.on .dt-pick-ic{background:rgba(255,255,255,.22);color:#fff}',
      '.dt-session{margin-bottom:14px;padding:11px 14px;border-radius:14px;border:1px solid var(--line);background:var(--panel1)}',
      '.dt-session-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:9px}',
      '.dt-session-theme{display:flex;align-items:center;gap:7px;font-size:calc(14px * var(--fs-k));color:var(--text1)}',
      '.dt-session-pos{font-size:calc(12.5px * var(--fs-k));color:var(--text3);font-weight:600}',
      '.dt-session-pos.review{color:#e66b6b}',
      '.dt-chain-mini{gap:5px}',
      '.dt-chain-mini .dt-chain-node{padding:4px 8px}',
      '.dt-chain-mini .dt-chain-body span{display:none}',
      '.dt-chain-mini .dt-chain-body b{font-size:calc(12px * var(--fs-k))}',
      '.daily-page .daily-q{border-radius:16px;padding:18px 20px}',
      '.dt-qmeta{display:flex;align-items:center;gap:6px;margin-left:auto;min-width:0;flex-wrap:wrap;justify-content:flex-end}',
      '.dt-badge{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:7px;font-size:calc(11.8px * var(--fs-k));font-weight:700;line-height:1;white-space:nowrap;border:1px solid transparent}',
      '.dt-badge.layer{color:var(--lc,var(--primary2));background:color-mix(in srgb,var(--lc,var(--primary2)) 12%,transparent);border-color:color-mix(in srgb,var(--lc,var(--primary2)) 22%,transparent)}',
      '.dt-badge.review{color:#e66b6b;background:rgba(230,107,107,.12);border-color:rgba(230,107,107,.24)}',
      '.dt-badge.subject{color:var(--text2);background:var(--panel2);border-color:var(--line2)}',
      '.dt-qchapter{font-size:calc(12.5px * var(--fs-k));color:var(--text3);max-width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.daily-page .daily-step.done{background:var(--st,var(--green))}',
      '.daily-page .daily-step.cur{background:var(--st,var(--primary2))}',
      '.daily-page .daily-step.review.done{background:#e66b6b}',
      '.dt-context{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:2px 0 12px;padding:7px 10px;border-radius:9px;background:color-mix(in srgb,var(--lc,var(--primary2)) 8%,transparent);border-left:3px solid var(--lc,var(--primary2));font-size:calc(13px * var(--fs-k));line-height:1.5;color:var(--text2)}',
      '.dt-context b{color:var(--lc,var(--primary2));font-weight:700;white-space:nowrap}',
      '.dt-context.review{background:rgba(230,107,107,.08);border-left-color:#e66b6b}',
      '.dt-context.review b{color:#e66b6b}',
      '.dt-bridge{margin-top:12px;padding:9px 12px;border-radius:10px;border:1px dashed color-mix(in srgb,var(--lc,var(--primary2)) 40%,var(--line2));background:color-mix(in srgb,var(--lc,var(--primary2)) 7%,transparent);font-size:calc(13.5px * var(--fs-k));line-height:1.6;color:var(--text2)}',
      '.dt-bridge b{color:var(--lc,var(--primary2))}',
      '.dt-bridge.review{--lc:#e66b6b;border-color:rgba(230,107,107,.4);background:rgba(230,107,107,.07)}',
      '.dt-bridge.done{--lc:var(--green);border-color:color-mix(in srgb,var(--green) 40%,transparent);background:color-mix(in srgb,var(--green) 8%,transparent)}',
      '.dt-finish-hero{position:relative;overflow:hidden;padding:22px 24px;margin-bottom:14px;border-radius:18px;border:1px solid var(--line);background:radial-gradient(110% 120% at 100% 0%,color-mix(in srgb,var(--dt-c,var(--primary2)) 16%,transparent),transparent 55%),linear-gradient(145deg,var(--panel),var(--panel2))}',
      '.dt-finish-hero::before{content:"";position:absolute;left:0;top:0;right:0;height:4px;background:linear-gradient(90deg,var(--dt-c,var(--primary2)),transparent)}',
      '.dt-finish-k{font-size:calc(12.5px * var(--fs-k));font-weight:700;color:var(--dt-c,var(--primary2));letter-spacing:.6px;margin-bottom:8px}',
      '.dt-finish-title{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
      '.dt-finish-stats{display:flex;gap:28px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px solid var(--line)}',
      '.dt-finish-stats div{display:flex;flex-direction:column;gap:2px}',
      '.dt-finish-stats b{font-size:calc(22px * var(--fs-k));color:var(--text1);font-variant-numeric:tabular-nums;line-height:1.2}',
      '.dt-finish-stats span{font-size:calc(12.5px * var(--fs-k));color:var(--text3)}',
      '.dt-result-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:14px;margin-bottom:14px}',
      '.dt-panel{padding:16px;border-radius:15px;border:1px solid var(--line);background:var(--panel1)}',
      '.dt-panel-t{font-size:calc(15px * var(--fs-k));font-weight:800;color:var(--text1);margin-bottom:11px;display:flex;align-items:baseline;gap:8px}',
      '.dt-panel-t span{font-size:calc(12px * var(--fs-k));font-weight:500;color:var(--text3)}',
      '.dt-result-chain{display:flex;align-items:stretch;gap:5px;flex-wrap:wrap}',
      '.dt-res-node{flex:1 1 88px;min-width:88px;padding:9px 8px;border-radius:11px;border:1px solid var(--line);background:var(--panel);border-top:3px solid var(--lc,var(--primary2))}',
      '.dt-res-node-hd{display:flex;align-items:center;gap:6px;margin-bottom:5px}',
      '.dt-res-dot{width:7px;height:7px;border-radius:50%;background:var(--lc,var(--primary2));flex-shrink:0}',
      '.dt-res-node-hd b{font-size:calc(13px * var(--fs-k));color:var(--text1);font-weight:700}',
      '.dt-res-node-hd span{margin-left:auto;font-size:calc(12.5px * var(--fs-k));color:var(--text2);font-weight:700;font-variant-numeric:tabular-nums}',
      '.dt-res-desc{font-size:calc(11.5px * var(--fs-k));line-height:1.5;color:var(--text3);margin-bottom:8px;min-height:34px}',
      '.dt-bar{height:6px;border-radius:99px;background:var(--line2);overflow:hidden}',
      '.dt-bar i{display:block;height:100%;border-radius:99px;background:var(--lc,var(--primary2));transition:width .45s ease}',
      '.dt-subj-bars{display:flex;flex-direction:column;gap:10px}',
      '.dt-subj-row-hd{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:5px}',
      '.dt-subj-row-hd b{font-size:calc(13.5px * var(--fs-k));color:var(--text1);font-weight:600}',
      '.dt-subj-row-hd span{font-size:calc(12px * var(--fs-k));color:var(--text3);font-variant-numeric:tabular-nums}',
      '.dt-subj-row .dt-bar i{background:var(--dt-c,var(--primary2))}',
      '.dt-subj-row .dt-bar.good i{background:var(--green,#2ac864)}',
      '.dt-subj-row .dt-bar.mid i{background:#e6a23c}',
      '.dt-subj-row .dt-bar.low i{background:#f56c6c}',
      '.dt-res-arrow{align-self:center;color:var(--text3);opacity:.55;font-size:calc(13px * var(--fs-k));flex:0 0 auto}',
      '.dt-wrong-wrap{padding:16px;border-radius:15px;border:1px solid var(--line);background:var(--panel1);margin-bottom:14px}',
      '.dt-wrong-wrap .daily-wlist{margin-top:0}',
      '.dt-witem{padding:13px;border-radius:11px;background:var(--panel);margin-bottom:10px}',
      '.dt-witem:last-child{margin-bottom:0}',
      '.dt-witem-hd{margin-bottom:8px}',
      '.dt-allok{margin:0 0 14px;padding:13px 16px;border-radius:13px;border:1px solid color-mix(in srgb,var(--green) 30%,var(--line));background:color-mix(in srgb,var(--green) 8%,transparent);color:var(--green);font-weight:600}',
      '.dt-finish-ops{align-items:center;flex-wrap:wrap}',
      '.dt-next-theme{margin-left:auto;font-size:calc(12.5px * var(--fs-k));color:var(--text3)}',
      '.dt-home{display:flex;align-items:center;gap:16px;margin-bottom:14px;padding:16px 18px;border-radius:16px;border:1px solid var(--line);cursor:pointer;background:radial-gradient(110% 120% at 100% 0%,color-mix(in srgb,var(--dt-c,var(--primary2)) 14%,transparent),transparent 55%),var(--panel);transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}',
      '.dt-home:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--dt-c,var(--primary2)) 50%,var(--line));box-shadow:0 10px 26px -12px var(--dt-c,var(--primary2))}',
      '.dt-home-ring{flex:0 0 auto}.dt-home .daily-ring .ring-fg{stroke:var(--dt-c,var(--primary2))}',
      '.dt-home-info{flex:1;min-width:0}',
      '.dt-home-k{display:flex;align-items:center;gap:6px;font-size:calc(12.5px * var(--fs-k));color:var(--text3);font-weight:600;margin-bottom:4px}',
      '.dt-home-title{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
      '.dt-home-title b{font-size:calc(19px * var(--fs-k));color:var(--text1);font-weight:800}',
      '.dt-home-title>span:last-child{font-size:calc(12px * var(--fs-k));color:var(--text3);letter-spacing:.4px}',
      '.dt-home-sub{margin-top:5px;font-size:calc(13.5px * var(--fs-k));color:var(--text2)}',
      '.dt-home-ops{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:9px}',
      '.dt-home-btn{display:inline-flex;align-items:center;height:31px;padding:0 13px;border-radius:9px;background:var(--dt-c,var(--primary2));color:#fff;font-size:calc(13px * var(--fs-k));font-weight:700}',
      '.dt-home-tag{font-size:calc(12px * var(--fs-k));color:var(--text3)}',
      '@media(max-width:900px){.dt-result-grid{grid-template-columns:1fr}.dt-hero-side{flex:1 1 100%;flex-direction:row;flex-wrap:wrap}.dt-progress{flex:1 1 220px}.dt-rule{flex:1 1 280px}}',
      '@media(max-width:640px){.dt-hero{padding:16px 14px;border-radius:16px;gap:14px}.dt-theme-line h2{font-size:calc(24px * var(--fs-k))}.dt-theme-ic{width:36px;height:36px;border-radius:11px;font-size:calc(17px * var(--fs-k))}.dt-chain{gap:5px}.dt-chain-arrow{display:none}.dt-chain-node{padding:5px 7px;flex:1 1 calc(33% - 5px);justify-content:center}.dt-chain-body b{font-size:calc(12px * var(--fs-k))}.dt-chain-mini .dt-chain-node{flex:1 1 auto}.dt-result-chain{gap:7px}.dt-res-node{flex:1 1 calc(50% - 7px);min-width:0}.dt-res-arrow{display:none}.dt-res-desc{min-height:0}.daily-page .daily-q{padding:14px}.daily-page .daily-q-hd{flex-wrap:wrap}.dt-qmeta{margin-left:0;justify-content:flex-start;width:100%}.dt-qchapter{max-width:100%}.dt-finish-hero{padding:16px 14px;border-radius:16px}.dt-home{padding:14px;gap:12px}.dt-home-title b{font-size:calc(17px * var(--fs-k))}.dt-next-theme{margin-left:0;width:100%}}'
    ].join('');
    document.head.appendChild(css);
  })();

  window.__DT_DEBUG__ = {
    themes: THEMES,
    layers: LAYERS,
    preview: function(tid, date){
      date = date || todayStr();
      var p = buildDailyPack(tid, date);
      return {
        themeId: p.themeId,
        themeCount: p.themeCount,
        reviewCount: p.reviewCount,
        items: p.items.map(function(x){
          var q = getQ(x.id) || {};
          return { id:x.id, role:x.role, layer:x.layer, course:x.course, subject:x.subject, q:(q.q || '').slice(0, 50), chapter:q.chapter || '' };
        })
      };
    }
  };

  /* 首屏初始化已延后到全部补丁执行完毕之后，无需再额外 nav() 重渲染 */
})();
;
/* ===== points-explain-v1.js
   难点突破 · 机制推导式精讲（样板：胃肠穿孔所致急性腹膜炎为何腹式呼吸消失）
   - 只在 DATA.points 中新增 1 条结构化精讲样板，不改动旧难点条目
   - 精讲卡片支持：逐步推导 / 全篇阅读 / 合上书自测 / 已掌握标记
   - 样式只走平台现有主题变量，浅色/深色/移动端通用
*/
(function(){
  if (typeof window === 'undefined' || typeof DATA === 'undefined') return;
  if (window.__ptExplainLoaded) return;
  window.__ptExplainLoaded = true;

  /* ---------- 1. 样式 ---------- */
  var CSS = `
.pt-exp-card{position:relative;overflow:hidden;padding:0;background:var(--panel);border:1px solid var(--line2);border-radius:16px;box-shadow:0 10px 28px rgba(15,23,42,.07)}
:root[data-theme="dark"] .pt-exp-card{box-shadow:0 14px 34px rgba(0,0,0,.30)}
.pt-exp-card::before{content:'';position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,var(--primary),var(--cyan) 52%,var(--orange));opacity:.92}
.pt-exp-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:16px 20px 0}
.pt-exp-badge{display:inline-flex;align-items:center;gap:7px;font-size:calc(12.5px * var(--fs-k));font-weight:800;letter-spacing:.04em;color:var(--primary2);background:var(--primaryBg);border:1px solid var(--line2);border-radius:999px;padding:4px 11px;line-height:1.4}
.pt-exp-badge::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--cyan);box-shadow:0 0 0 3px var(--cyanBg)}
.pt-exp-lv{color:var(--orange);font-size:calc(13px * var(--fs-k));letter-spacing:1px;font-weight:700}
.pt-exp-mastered-tag{display:none;align-items:center;gap:4px;font-size:calc(12.5px * var(--fs-k));font-weight:700;color:var(--green);background:var(--greenBg);border:1px solid var(--green);border-radius:999px;padding:3px 10px;line-height:1.4}
.pt-exp-card.is-mastered .pt-exp-mastered-tag{display:inline-flex}
.pt-exp-head{padding:11px 20px 0}
.pt-exp-eyebrow{font-size:calc(12.5px * var(--fs-k));font-weight:700;letter-spacing:.10em;color:var(--text3);margin-bottom:6px}
.pt-exp-title{margin:0 0 10px;font-size:calc(22px * var(--fs-k));line-height:1.45;font-weight:800;color:var(--text);letter-spacing:.01em}
.pt-exp-card .pt-crumb{margin:0}
.pt-exp-core{position:relative;margin:14px 20px 0;padding:13px 16px 13px 18px;border-radius:12px;background:linear-gradient(135deg,var(--primaryBg),transparent 72%),var(--panel2);border:1px solid var(--line)}
.pt-exp-core::before{content:'';position:absolute;left:0;top:12px;bottom:12px;width:3px;border-radius:0 3px 3px 0;background:linear-gradient(180deg,var(--primary),var(--cyan))}
.pt-exp-core-tag{display:inline-block;margin-bottom:5px;font-size:calc(12.5px * var(--fs-k));font-weight:800;letter-spacing:.06em;color:var(--primary2)}
.pt-exp-core-txt{font-size:calc(16.5px * var(--fs-k));line-height:1.75;color:var(--text)}
.pt-exp-core-txt b{color:var(--primary2);font-weight:800}
.pt-exp-tools{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:14px 20px 0}
.pt-exp-seg{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:var(--bg2);border:1px solid var(--line)}
.pt-exp-seg button{font-family:inherit;border:0;background:transparent;color:var(--text2);font-size:calc(13.5px * var(--fs-k));font-weight:700;padding:5px 13px;border-radius:999px;cursor:pointer;transition:all .18s;line-height:1.5}
.pt-exp-seg button.active{background:var(--panel);color:var(--primary2);box-shadow:0 2px 8px rgba(15,23,42,.10)}
:root[data-theme="dark"] .pt-exp-seg button.active{box-shadow:0 2px 8px rgba(0,0,0,.30)}
.pt-exp-progress{display:flex;align-items:center;gap:9px;font-size:calc(13px * var(--fs-k));font-weight:700;color:var(--text3)}
.pt-exp-dots{display:flex;align-items:center;gap:5px}
.pt-exp-dot{width:7px;height:7px;border-radius:50%;background:var(--line2);transition:all .22s}
.pt-exp-dot.done{background:var(--primary2)}
.pt-exp-dot.cur{background:var(--cyan);box-shadow:0 0 0 3px var(--cyanBg)}
.pt-exp-body{padding:14px 20px 2px}
.pt-exp-step{position:relative;padding:0 0 13px 42px}
.pt-exp-step::before{content:'';position:absolute;left:15px;top:31px;bottom:-1px;width:1px;background:linear-gradient(var(--line2),transparent)}
.pt-exp-step:last-child::before{display:none}
.pt-exp-step.is-hidden{display:none}
.pt-exp-stepnum{position:absolute;left:0;top:0;width:31px;height:31px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:calc(12px * var(--fs-k));font-weight:800;letter-spacing:.02em;color:#fff;background:linear-gradient(135deg,var(--primary),var(--cyan));box-shadow:0 4px 12px var(--primaryBg)}
.pt-exp-step.is-hidden + .pt-exp-step .pt-exp-stepnum{opacity:.72}
.pt-exp-step-inner{background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:14px 16px}
.pt-exp-step-kicker{font-size:calc(12.5px * var(--fs-k));font-weight:800;letter-spacing:.05em;color:var(--primary2);margin-bottom:3px}
.pt-exp-step h4{margin:0 0 10px;font-size:calc(17.5px * var(--fs-k));line-height:1.45;font-weight:800;color:var(--text)}
.pt-exp-step-bd{font-size:calc(15.5px * var(--fs-k));line-height:1.78;color:var(--text2)}
.pt-exp-step-bd p{margin:0 0 8px}
.pt-exp-step-bd p:last-child{margin-bottom:0}
.pt-exp-step-bd b{color:var(--text);font-weight:800}
.pt-exp-two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 9px}
.pt-exp-mini{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:11px 12px}
.pt-exp-mini-t{font-size:calc(13px * var(--fs-k));font-weight:800;letter-spacing:.03em;color:var(--cyan);margin-bottom:5px}
.pt-exp-mini p{margin:0;font-size:calc(14.5px * var(--fs-k));line-height:1.7}
.pt-exp-chain{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:2px 0 8px}
.pt-exp-node{display:inline-flex;align-items:center;padding:5px 10px;border-radius:8px;border:1px solid var(--line2);background:var(--panel);color:var(--text);font-size:calc(13.8px * var(--fs-k));font-weight:700;line-height:1.45}
.pt-exp-node.hot{border-color:var(--primary);background:var(--primaryBg);color:var(--primary2)}
.pt-exp-node.warn{border-color:var(--orange);background:var(--orangeBg);color:var(--orange)}
.pt-exp-arrow{font-weight:800;font-size:calc(14px * var(--fs-k));color:var(--text3);opacity:.75}
.pt-exp-layers{display:flex;flex-direction:column;gap:9px;margin:2px 0 9px}
.pt-exp-layer{position:relative;background:var(--panel);border:1px solid var(--line);border-radius:11px;padding:11px 12px 11px 52px}
.pt-exp-layer-n{position:absolute;left:11px;top:11px;width:30px;height:30px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:calc(13px * var(--fs-k));font-weight:800;color:var(--primary2);background:var(--primaryBg)}
.pt-exp-layer:nth-child(2) .pt-exp-layer-n{color:var(--cyan);background:var(--cyanBg)}
.pt-exp-layer:nth-child(3) .pt-exp-layer-n{color:var(--orange);background:var(--orangeBg)}
.pt-exp-layer-t{font-size:calc(15.5px * var(--fs-k));font-weight:800;color:var(--text);margin-bottom:3px;line-height:1.5}
.pt-exp-layer-t .tagline{display:inline-block;margin-left:6px;font-size:calc(12.5px * var(--fs-k));font-weight:700;color:var(--text3)}
.pt-exp-layer p{margin:0;font-size:calc(14.6px * var(--fs-k));line-height:1.7}
.pt-exp-tip{margin-top:9px;padding:9px 12px;border-radius:9px;background:var(--primaryBg);border-left:3px solid var(--primary);font-size:calc(14px * var(--fs-k));line-height:1.7;color:var(--text2)}
.pt-exp-tip b{color:var(--primary2);font-weight:800}
.pt-exp-final{background:linear-gradient(135deg,var(--primaryBg),var(--cyanBg));border:1px solid var(--line2);border-radius:12px;padding:13px 14px}
.pt-exp-final .pt-exp-chain{margin-top:0;margin-bottom:0}
.pt-exp-final-line{margin-top:11px;padding-top:10px;border-top:1px dashed var(--line2);font-size:calc(16px * var(--fs-k));font-weight:800;line-height:1.7;color:var(--text)}
.pt-exp-final-line em{font-style:normal;color:var(--primary2)}
.pt-exp-mnemonic{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}
.pt-exp-mnemonic span{padding:3px 10px;border-radius:999px;background:var(--panel);border:1px solid var(--line2);font-size:calc(13.3px * var(--fs-k));font-weight:800;color:var(--orange)}
.pt-exp-pits{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.pt-exp-pits li{position:relative;padding-left:23px;font-size:calc(14.6px * var(--fs-k));line-height:1.72;color:var(--text2)}
.pt-exp-pits li::before{content:'!';position:absolute;left:0;top:3px;width:15px;height:15px;border-radius:50%;background:var(--orangeBg);color:var(--orange);font-size:11px;line-height:15px;text-align:center;font-weight:800}
.pt-exp-pits b{color:var(--text);font-weight:800}
.pt-exp-quiz{margin-top:12px;padding:12px 13px;border-radius:11px;background:var(--panel);border:1px dashed var(--line2)}
.pt-exp-quiz-q{font-size:calc(15px * var(--fs-k));font-weight:800;color:var(--text);line-height:1.65}
.pt-exp-quiz-btn{margin-top:9px;font-family:inherit;cursor:pointer;border:1px solid var(--primary);background:var(--primaryBg);color:var(--primary2);border-radius:8px;padding:6px 12px;font-size:calc(13.5px * var(--fs-k));font-weight:700;line-height:1.5;transition:all .16s}
.pt-exp-quiz-btn:hover{background:var(--primary);color:#fff}
.pt-exp-quiz-a{display:none;margin-top:10px;padding-top:10px;border-top:1px dashed var(--line2);font-size:calc(14.5px * var(--fs-k));line-height:1.75;color:var(--text2)}
.pt-exp-quiz-a p{margin:0 0 5px}
.pt-exp-quiz-a p:last-child{margin-bottom:0}
.pt-exp-quiz.is-open .pt-exp-quiz-a{display:block}
.pt-exp-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:6px 20px 16px}
.pt-exp-btn{font-family:inherit;cursor:pointer;border-radius:10px;padding:9px 15px;font-size:calc(14.2px * var(--fs-k));font-weight:700;line-height:1.5;transition:all .16s}
.pt-exp-btn.primary{border:0;color:#fff;background:linear-gradient(135deg,var(--primary),var(--cyan));box-shadow:0 6px 16px var(--primaryBg)}
.pt-exp-btn.primary:hover{transform:translateY(-1px);box-shadow:0 9px 22px var(--primaryBg)}
.pt-exp-btn.ghost{border:1px solid var(--line2);background:var(--panel2);color:var(--text2)}
.pt-exp-btn.ghost:hover{border-color:var(--primary);color:var(--primary2)}
.pt-exp-btn.master{margin-left:auto;border:1px solid var(--line2);background:transparent;color:var(--text3);font-weight:600}
.pt-exp-btn.master:hover{border-color:var(--green);color:var(--green)}
.pt-exp-btn.master.on{color:var(--green);border-color:var(--green);background:var(--greenBg)}
.pt-exp-btn[hidden]{display:none}
.pt-exp-foot{padding:0 20px 18px}
.pt-exp-src{font-size:calc(13px * var(--fs-k));line-height:1.65;color:var(--text3);margin-bottom:10px}
.pt-exp-foot .fb-row{margin-bottom:0}
.pt-exp-foot .pt-rel-row{margin-top:12px;padding-top:11px}
@media (max-width:720px){
  .pt-exp-top,.pt-exp-head,.pt-exp-tools,.pt-exp-actions,.pt-exp-foot{padding-left:14px;padding-right:14px}
  .pt-exp-core{margin-left:14px;margin-right:14px;padding:12px 13px 12px 15px}
  .pt-exp-body{padding:12px 10px 0}
  .pt-exp-title{font-size:calc(19px * var(--fs-k))}
  .pt-exp-step{padding:0 0 11px 0}
  .pt-exp-step::before{display:none}
  .pt-exp-stepnum{position:static;width:25px;height:25px;border-radius:8px;font-size:calc(11px * var(--fs-k));margin:0 0 6px 2px}
  .pt-exp-step-inner{padding:11px 12px}
  .pt-exp-step h4{font-size:calc(16px * var(--fs-k))}
  .pt-exp-two{grid-template-columns:1fr}
  .pt-exp-layer{padding:10px 10px 10px 48px}
  .pt-exp-layer-n{left:9px;top:10px;width:28px;height:28px}
  .pt-exp-actions{gap:6px}
  .pt-exp-btn{padding:8px 12px;font-size:calc(13.5px * var(--fs-k))}
  .pt-exp-btn.master{margin-left:0;width:100%;text-align:center}
}
`;
  var styleEl = document.createElement('style');
  styleEl.id = 'pt-exp-style';
  styleEl.textContent = CSS;
  (document.head || document.documentElement).appendChild(styleEl);

  /* ---------- 2. 样板数据 ---------- */
  var SAMPLE = {
    id: 'pp-peritonitis-abdominal-breathing',
    course: 'diagnostics',
    title: '为什么胃肠穿孔所致急性腹膜炎，会让腹式呼吸“消失”？',
    chapter: '第六章 腹部检查',
    section: '第二节 视诊 · 呼吸运动',
    tb: '教材/教材-enhanced/诊断学-第10版.html',
    anchor: 'ch10-02-02',
    kw: '腹式呼吸',
    lv: 3,
    tags: ['急性腹膜炎', '腹式呼吸', '腹膜刺激征', '胃肠穿孔', '机制推导'],
    body: '<p>胃肠穿孔后消化液进入腹腔引起急性腹膜炎，壁层腹膜受刺激产生剧痛，机体出现保护性制动、腹肌强直和腹胀，使膈肌下降受限、腹壁不能外鼓，因此腹式呼吸减弱或消失，代之以浅快的胸式呼吸。</p>',
    exp: {
      core: '本质不是膈肌或呼吸肌“坏了”，而是腹膜受刺激后，机体为了“少动就不痛”触发的<b>保护性制动</b>：<b>痛到不敢用膈肌深呼吸</b>，再加上<b>腹肌绷成“板状腹”</b>和<b>腹胀顶住膈肌</b>，腹式呼吸就被“锁”没了。',
      steps: [
        {
          kicker: '第 1 步 · 先回到正常',
          short: '正常腹式呼吸怎么完成',
          title: '肚子是怎么“呼吸”的？先看两个前提',
          html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">① 动力：膈肌升降</div>
                <p>吸气时<b>膈肌收缩、向下移动</b>，把腹腔脏器向下推，腹壁向外鼓；呼气时膈肌舒张上升，腹壁回缩。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">② 条件：腹壁柔软</div>
                <p>腹膜、腹壁有弹性，腹腔内压力正常，脏器才能跟着膈肌一起动，肚子才会一起一伏。</p>
              </div>
            </div>
            <div class="pt-exp-tip">所以：<b>腹式呼吸 ＝ 膈肌在动 ＋ 腹壁能跟着动</b>。正常成年男性、儿童以腹式呼吸为主，女性以胸式呼吸为主。</div>`
        },
        {
          kicker: '第 2 步 · 病变起点',
          short: '穿孔后腹膜发生什么',
          title: '胃肠穿孔后，腹膜里发生了什么？',
          html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node">胃肠穿孔</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">胃酸、胆汁、消化酶漏入腹腔</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">化学性腹膜炎</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">数小时后细菌繁殖</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">细菌性腹膜炎</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node hot">壁层腹膜受刺激</span>
            </div>
            <div class="pt-exp-tip"><b>壁层腹膜由躯体神经支配</b>，对痛觉敏锐、定位较准；深呼吸、咳嗽、翻身时牵拉发炎腹膜，疼痛会明显加重。内脏腹膜对牵拉、缺血敏感但定位差，壁层腹膜才是剧痛和腹膜刺激征的主要来源。</div>`
        },
        {
          kicker: '第 3 步 · 核心机制',
          short: '三层机制叠加',
          title: '三层机制叠加：痛 → 不敢动，肌紧 → 锁住，腹胀 → 顶住',
          html: `
            <div class="pt-exp-layers">
              <div class="pt-exp-layer">
                <div class="pt-exp-layer-n">1</div>
                <div class="pt-exp-layer-t">疼痛 → 保护性制动<span class="tagline">“不敢呼吸”</span></div>
                <p>深呼吸时膈肌下降，牵拉发炎的腹膜，疼痛立刻加重。机体反射性抑制膈肌活动，患者<b>呼吸变浅、变快</b>，主动改用胸式呼吸。</p>
              </div>
              <div class="pt-exp-layer">
                <div class="pt-exp-layer-n">2</div>
                <div class="pt-exp-layer-t">腹肌强直 → 腹壁被“锁住”<span class="tagline">“动不了”</span></div>
                <p>壁层腹膜受刺激后，腹肌反射性持续收缩，出现<b>腹肌紧张甚至板状腹</b>。腹壁顺应性下降，腹腔脏器不能随膈肌下降向外推腹壁，肚子自然不再起伏。</p>
              </div>
              <div class="pt-exp-layer">
                <div class="pt-exp-layer-n">3</div>
                <div class="pt-exp-layer-t">膈下刺激 + 腹胀 → 膈肌“下不去”<span class="tagline">“被顶住”</span></div>
                <p>膈下腹膜受累、膈下积液，或炎症引起麻痹性肠梗阻导致积气积液，都会让<b>腹压升高、膈肌上抬</b>，下降空间变小；膈神经（C3～C5）受刺激还可出现肩部牵涉痛。</p>
              </div>
            </div>
            <div class="pt-exp-tip">三层不是“三选一”，而是同时叠加：<b>痛 → 制动、肌紧 → 锁腹、腹胀 → 顶膈</b>，最后表现为腹式呼吸减弱或消失。</div>`
        },
        {
          kicker: '第 4 步 · 收成一条线',
          short: '推导链与一句话总结',
          title: '把整条机制压缩成一条推导链',
          html: `
            <div class="pt-exp-final">
              <div class="pt-exp-chain">
                <span class="pt-exp-node">胃肠穿孔</span><span class="pt-exp-arrow">→</span>
                <span class="pt-exp-node">消化液入腹腔</span><span class="pt-exp-arrow">→</span>
                <span class="pt-exp-node hot">急性腹膜炎</span><span class="pt-exp-arrow">→</span>
                <span class="pt-exp-node hot">壁层腹膜受刺激</span><span class="pt-exp-arrow">→</span>
                <span class="pt-exp-node warn">疼痛制动 + 腹肌强直 + 膈下刺激/腹胀</span><span class="pt-exp-arrow">→</span>
                <span class="pt-exp-node warn">膈肌下移受限、腹壁不能外鼓</span><span class="pt-exp-arrow">→</span>
                <span class="pt-exp-node hot">腹式呼吸消失 → 浅快胸式呼吸</span>
              </div>
              <div class="pt-exp-final-line">一句话：<em>不是膈肌坏了，是机体不敢让它动，腹壁也不让它动。</em></div>
              <div class="pt-exp-mnemonic"><span>痛 → 制动</span><span>肌紧 → 锁腹</span><span>腹胀 → 顶膈</span></div>
            </div>`
        },
        {
          kicker: '第 5 步 · 易错点与自测',
          short: '易错点 + 合上书自测',
          title: '别混了：腹式呼吸消失 ≠ 膈肌瘫痪',
          html: `
            <ul class="pt-exp-pits">
              <li><b>腹式呼吸消失不等于膈肌瘫痪</b>：这里主要是疼痛引起的保护性制动和腹肌强直；真性膈肌麻痹常有膈神经病变史，并可见矛盾呼吸。</li>
              <li><b>其他原因也会让腹式呼吸减弱</b>：大量腹水、巨大腹部肿块、晚期妊娠、肥胖等可因机械性压迫使腹式呼吸减弱或消失，但通常没有突发剧痛和腹膜刺激征，可结合移动性浊音等鉴别。</li>
              <li><b>板状腹不是患者故意用力</b>：是壁层腹膜受刺激后的反射性腹肌痉挛；<b>压痛、反跳痛、肌紧张</b>是腹膜刺激三联征。</li>
              <li><b>晚期要警惕危险信号</b>：若出现呼吸浅快、发绀、血压下降，提示病情向感染性休克或呼吸衰竭进展，不只是“肚子痛”。</li>
            </ul>
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：不看书，用 3 句话说清“为什么胃肠穿孔后腹式呼吸会消失”？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>①</b> 穿孔后消化液进入腹腔，引起急性腹膜炎，刺激壁层腹膜产生剧痛；</p>
                <p><b>②</b> 疼痛让膈肌反射性制动，腹肌反射性紧张把腹壁“锁住”；</p>
                <p><b>③</b> 再加上膈下刺激和腹胀顶住膈肌，膈肌下不去、腹壁鼓不起，腹式呼吸就消失了。</p>
                <p style="color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px">只答“腹膜炎导致腹肌紧张”只对了一半，别漏掉疼痛制动和膈下刺激/腹胀。</p>
              </div>
            </div>`
        }
      ],
      source: '人卫《诊断学》第10版 · 第六章 腹部检查（第二节 视诊·呼吸运动；第六节 急性腹膜炎）'
    }
  };
  if (!DATA.points.some(function(p){ return p.id === SAMPLE.id; })) DATA.points.unshift(SAMPLE);

  /* ---------- 3. 状态与卡片渲染 ---------- */
  var LSKEY = (typeof LS !== 'undefined' ? LS : 'medstudy.v1.') + 'ptExpMastered';
  var mastered = (function(){ try { return JSON.parse(localStorage.getItem(LSKEY) || '{}') || {}; } catch(e){ return {}; } })();
  var mem = {};
  function getSt(id){ if(!mem[id]) mem[id] = { mode:'step', revealed:1 }; return mem[id]; }
  function saveMastered(){ try { localStorage.setItem(LSKEY, JSON.stringify(mastered)); } catch(e){} }
  function E(s){ return (typeof esc === 'function') ? esc(s) : String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]; }); }
  function A(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function cardHtml(p){
    var ex = p.exp || {};
    var steps = ex.steps || [];
    var st = getSt(p.id);
    var n = steps.length;
    var rev = Math.max(1, Math.min(st.revealed || 1, n));
    var stepMode = st.mode !== 'all';
    var allDone = rev >= n;
    var crumb = (typeof pointCrumb === 'function') ? pointCrumb(p) : '';
    var tbBtn = (typeof pointTb === 'function') ? pointTb(p) : '';
    var rel = (typeof ptRelRow === 'function') ? ptRelRow(p) : '';
    var dots = steps.map(function(_, i){
      var done = !stepMode || i < rev;
      var cur = stepMode && i === rev - 1;
      return '<span class="pt-exp-dot' + (done ? ' done' : '') + (cur ? ' cur' : '') + '" data-dot="' + i + '"></span>';
    }).join('');
    var stepHtml = steps.map(function(s, i){
      var hidden = stepMode && i >= rev;
      return '<section class="pt-exp-step' + (hidden ? ' is-hidden' : '') + '" data-step="' + i + '" data-short="' + A(s.short || '') + '">' +
        '<div class="pt-exp-stepnum">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</div>' +
        '<div class="pt-exp-step-inner">' +
          '<div class="pt-exp-step-kicker">' + E(s.kicker || '') + '</div>' +
          '<h4>' + E(s.title || '') + '</h4>' +
          '<div class="pt-exp-step-bd">' + (s.html || '') + '</div>' +
        '</div>' +
      '</section>';
    }).join('');
    var nextShort = steps[rev] ? (steps[rev].short || '继续推导') : '';
    var countTxt = stepMode ? ('第 ' + rev + ' / ' + n + ' 步') : ('全篇 · 共 ' + n + ' 步');
    var nextHidden = (!stepMode || allDone) ? ' hidden' : '';
    var replayHidden = (!(stepMode && allDone)) ? ' hidden' : '';
    var isMastered = !!mastered[p.id];
    return '<div class="point-card pt-exp-card' + (isMastered ? ' is-mastered' : '') + '" id="focus-' + A(p.id) + '" data-pt="' + A(p.id) + '">' +
      '<div class="pt-exp-top">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
          '<span class="pt-exp-badge">难点精讲 · 样板</span>' +
          '<span class="pt-exp-mastered-tag">✓ 已掌握</span>' +
        '</div>' +
        '<span class="pt-exp-lv">' + '★'.repeat(p.lv || 0) + '☆'.repeat(Math.max(0, 3 - (p.lv || 0))) + '</span>' +
      '</div>' +
      '<div class="pt-exp-head">' +
        '<div class="pt-exp-eyebrow">一问到底 · 机制推导</div>' +
        '<h3 class="pt-exp-title">' + E(p.title || '') + '</h3>' +
        '<div class="pt-crumb">' + crumb + tbBtn + '</div>' +
      '</div>' +
      '<div class="pt-exp-core">' +
        '<div class="pt-exp-core-tag">一句话先给结论</div>' +
        '<div class="pt-exp-core-txt">' + (ex.core || '') + '</div>' +
      '</div>' +
      '<div class="pt-exp-tools">' +
        '<div class="pt-exp-seg" role="tablist">' +
          '<button type="button" class="' + (stepMode ? 'active' : '') + '" data-pt-tab="step">逐步推导</button>' +
          '<button type="button" class="' + (!stepMode ? 'active' : '') + '" data-pt-tab="all">全篇阅读</button>' +
        '</div>' +
        '<div class="pt-exp-progress"><span class="pt-exp-dots">' + dots + '</span><span data-pt-count>' + countTxt + '</span></div>' +
      '</div>' +
      '<div class="pt-exp-body">' + stepHtml + '</div>' +
      '<div class="pt-exp-actions">' +
        '<button type="button" class="pt-exp-btn primary" data-pt-act="next"' + nextHidden + '><span class="pt-exp-next-txt">下一步：' + E(nextShort) + '</span> <span>→</span></button>' +
        '<button type="button" class="pt-exp-btn ghost" data-pt-act="replay"' + replayHidden + '>从头再看</button>' +
        '<button type="button" class="pt-exp-btn master' + (isMastered ? ' on' : '') + '" data-pt-act="master">' + (isMastered ? '✓ 已掌握' : '标记已掌握') + '</button>' +
      '</div>' +
      '<div class="pt-exp-foot">' +
        '<div class="pt-exp-src">依据：' + E(ex.source || '') + '</div>' +
        '<div class="fb-row">' + (p.tags || []).map(function(t){ return '<span class="tag">' + E(t) + '</span>'; }).join('') + '</div>' +
        rel +
      '</div>' +
    '</div>';
  }
  window.__ptExpCard = cardHtml;

  /* ---------- 4. 交互（事件委托） ---------- */
  function sync(card){
    if(!card) return;
    var id = card.getAttribute('data-pt');
    var st = getSt(id);
    var steps = card.querySelectorAll('.pt-exp-step');
    var n = steps.length;
    var stepMode = st.mode !== 'all';
    var rev = Math.max(1, Math.min(st.revealed || 1, n));
    var allDone = rev >= n;
    steps.forEach(function(el, i){ el.classList.toggle('is-hidden', stepMode && i >= rev); });
    card.querySelectorAll('[data-pt-tab]').forEach(function(b){ b.classList.toggle('active', b.getAttribute('data-pt-tab') === (stepMode ? 'step' : 'all')); });
    card.querySelectorAll('.pt-exp-dot').forEach(function(d, i){
      d.classList.toggle('done', !stepMode || i < rev);
      d.classList.toggle('cur', stepMode && i === rev - 1);
    });
    var count = card.querySelector('[data-pt-count]');
    if(count) count.textContent = stepMode ? ('第 ' + rev + ' / ' + n + ' 步') : ('全篇 · 共 ' + n + ' 步');
    var next = card.querySelector('[data-pt-act="next"]');
    var replay = card.querySelector('[data-pt-act="replay"]');
    if(next){
      next.hidden = !stepMode || allDone;
      var nt = next.querySelector('.pt-exp-next-txt');
      if(nt && steps[rev]) nt.textContent = '下一步：' + (steps[rev].getAttribute('data-short') || '继续推导');
    }
    if(replay) replay.hidden = !(stepMode && allDone);
    var masterBtn = card.querySelector('[data-pt-act="master"]');
    var on = !!mastered[id];
    if(masterBtn){ masterBtn.classList.toggle('on', on); masterBtn.textContent = on ? '✓ 已掌握' : '标记已掌握'; }
    card.classList.toggle('is-mastered', on);
  }
  document.addEventListener('click', function(e){
    var el = e.target && e.target.closest ? e.target.closest('[data-pt-act],[data-pt-tab],[data-pt-quiz-toggle]') : null;
    if(!el) return;
    if(el.hasAttribute('data-pt-quiz-toggle')){
      var q = el.closest('.pt-exp-quiz');
      if(q){ var open = q.classList.toggle('is-open'); el.textContent = open ? '收起答案' : '查看参考答案'; }
      return;
    }
    var card = el.closest('.pt-exp-card');
    if(!card) return;
    var id = card.getAttribute('data-pt');
    var st = getSt(id);
    var n = card.querySelectorAll('.pt-exp-step').length;
    if(el.hasAttribute('data-pt-tab')){
      st.mode = el.getAttribute('data-pt-tab') === 'all' ? 'all' : 'step';
      sync(card);
      return;
    }
    var act = el.getAttribute('data-pt-act');
    if(act === 'next'){
      if(st.revealed < n){ st.revealed++; sync(card); var newStep = card.querySelector('.pt-exp-step[data-step="' + (st.revealed - 1) + '"]'); if(newStep && newStep.scrollIntoView) setTimeout(function(){ newStep.scrollIntoView({behavior:'smooth', block:'nearest'}); }, 30); }
    } else if(act === 'replay'){
      st.revealed = 1;
      sync(card);
      if(card.scrollIntoView) card.scrollIntoView({behavior:'smooth', block:'start'});
    } else if(act === 'master'){
      mastered[id] = !mastered[id];
      saveMastered();
      sync(card);
      if(typeof toast === 'function') toast(mastered[id] ? '已标记为掌握' : '已取消掌握标记');
    }
  });
})();
;
