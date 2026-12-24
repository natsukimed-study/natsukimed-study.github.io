/* ===== daily-theme-v1.js（50 题扩容版 v2）
   每日一练：跨学科主题串联 + 三池扩容
   - 每日 50 题：错题复习池 + 近期/薄弱池 + 全局均衡池
   - 支持综合模式 / 单科专项 / 错题强化，三种模式均按 50 题抽取
   - 错题来源扩展到每日一练错题 + 错题本/自测到期错题
   - 课程轮转均衡、同题干/同知识点去重、核心/常考加权，保留主题知识链与学科掌握度
*/
(function(){
  if (typeof window === 'undefined' || typeof DATA === 'undefined') return;

  var D_QN = 50, ANCHOR = '2026-12-19';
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

var FORMAT = 'daily-v2';
  var MODE_META = {
    mixed:   { name:'综合模式', short:'综合', targets:{ review:13, weak:17, balanced:20 }, desc:'错题复习 + 近期/薄弱 + 全局均衡' },
    course:  { name:'单科专项', short:'单科', targets:{ review:13, weak:17, balanced:20 }, desc:'选定一门课程练 50 题' },
    mistake: { name:'错题强化', short:'错题', targets:{ review:30, weak:10, balanced:10 }, desc:'30 错题 + 10 薄弱 + 10 均衡' }
  };
  var POOL_LABEL = { review:'错题复习', weak:'薄弱/近期', balanced:'全局均衡' };
  var LAYER_INDEX = { mech:0, cause:1, dx:2, tx:3, mix:4 };

  /* ---------- 基础工具 ---------- */
  function shuf(arr){
    for (var i = arr.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function stemKey(q){
    return String(q && q.q || '').replace(/\s+/g, '').slice(0, 180);
  }
  function cpKey(q){
    return String(q && q.course || '') + '|' + String(q && q.chapter || '');
  }
  function courseTitle(id){
    if (!window.__DT_COURSE_NAMES__){
      var map = {};
      (DATA.courses || []).forEach(function(c){ if (c && c.id) map[c.id] = c.name || c.id; });
      window.__DT_COURSE_NAMES__ = map;
    }
    return window.__DT_COURSE_NAMES__[id] || subjectName(id);
  }
  function activeQuizList(){
    var arr = DATA.quiz || [];
    var cache = window.__DT_ACTIVE_CACHE__;
    if (cache && cache.src === arr && cache.len === arr.length) return cache.list;
    var out = [];
    for (var i = 0; i < arr.length; i++){
      var q = arr[i];
      if (!q || q.status === 'deprecated' || !ALLOWED_TYPES[q.type] || !q.course) continue;
      if (!q.opts || !q.opts.length) continue;
      out.push(q);
    }
    window.__DT_ACTIVE_CACHE__ = { src:arr, len:arr.length, list:out };
    return out;
  }
  function getQMap(){
    var arr = DATA.quiz || [];
    var cache = window.__DT_QM_CACHE__;
    if (cache && cache.src === arr && cache.len === arr.length) return cache.map;
    var map = {};
    for (var i = 0; i < arr.length; i++){
      var q = arr[i];
      if (q && q.id != null) map[String(q.id)] = q;
    }
    window.__DT_QM_CACHE__ = { src:arr, len:arr.length, map:map };
    return map;
  }
  function getQ(id){
    return getQMap()[String(id)] || null;
  }
  function activeCourses(){
    var cnt = {};
    activeQuizList().forEach(function(q){ cnt[q.course] = (cnt[q.course] || 0) + 1; });
    var out = [], seen = {};
    (DATA.courses || []).forEach(function(c){
      if (c && c.id && cnt[c.id]){ out.push({ id:c.id, name:c.name || courseTitle(c.id), count:cnt[c.id] }); seen[c.id] = 1; }
    });
    Object.keys(cnt).forEach(function(id){ if (!seen[id]) out.push({ id:id, name:courseTitle(id), count:cnt[id] }); });
    return out;
  }
  function loadPrefs(){
    var p = null;
    try { p = JSON.parse(localStorage.getItem('medstudy.v1.dailyPrefs') || 'null'); } catch(e){}
    if (!p || typeof p !== 'object') p = {};
    if (!MODE_META[p.mode]) p.mode = 'mixed';
    p.course = p.course ? String(p.course) : '';
    return p;
  }
  function savePrefs(p){
    try { localStorage.setItem('medstudy.v1.dailyPrefs', JSON.stringify({ mode:p.mode, course:p.course || '' })); } catch(e){}
  }
  function modeName(mode){ return (MODE_META[mode] || MODE_META.mixed).name; }

  /* ---------- 主题关联度（每个主题只扫描一次，缓存放 window，避免污染 DATA） ---------- */
  function getThemeMeta(tid){
    var cache = window.__DT_THEME_META_CACHE__ = window.__DT_THEME_META_CACHE__ || {};
    if (cache[tid]) return cache[tid];
    var def = THEMES[tid] || THEMES.fever;
    var map = {};
    var qs = DATA.quiz || [];
    for (var i = 0; i < qs.length; i++){
      var q = qs[i];
      if (!q || q.id == null || q.status === 'deprecated' || !ALLOWED_TYPES[q.type] || !q.course) continue;
      var kps = (q.kpIds || []).map(function(id){ return DATA.kp[id]; }).filter(Boolean);
      var kp = kps[0] || {};
      var stem = q.q || '', kt = kp.title || '', ch = (q.chapter || '') + ' ' + (kp.chapter || ''), exp = q.explain || '';
      var score = 0;
      if (!(def.exclude && countPat(def.exclude, stem + ' ' + kt) > 0)){
        var cs = countPat(def.core, stem), ct = countPat(def.core, kt), cc = countPat(def.core, ch), ce = countPat(def.core, exp);
        var xs = countPat(def.ctx, stem), xt = countPat(def.ctx, kt), xe = countPat(def.ctx, exp);
        score = ct * 5 + cs * 4 + cc * 2 + Math.min(xs + xt, 3) * 2 + Math.min(ce + xe, 3) * 0.5 + (q.examLevel === 'core' ? 0.5 : 0);
      }
      map[String(q.id)] = { score:score, layer:layerOf(q, kp), themeHit:score >= 4 };
    }
    cache[tid] = map;
    return map;
  }

  /* ---------- 学习历史：到期错题 / 薄弱章节 / 近期章节 ---------- */
  function buildHistoryCtx(qById, date){
    var ctx = {
      recentKp14:{}, recentKp30:{},
      weakChapters:{}, weakCourses:{}, weakQ:{},
      recentChapters:{}, recentCourses:{},
      due:[], backup:[]
    };
    var cut14 = addDays(date, -14), cut30 = addDays(date, -30), cut7 = addDays(date, -7);
    var kpMap = DATA.kp || {};
    Object.keys(kpMap).forEach(function(id){
      var k = kpMap[id]; if (!k) return;
      var ct = String(k.createdAt || '');
      if (!ct) return;
      if (ct >= cut14) ctx.recentKp14[id] = 1;
      else if (ct >= cut30) ctx.recentKp30[id] = 1;
    });
    var backupMap = {};
    function bumpBackup(qid, w){ backupMap[qid] = Math.max(backupMap[qid] || 0, w); }
    function markWeak(q){
      if (!q) return;
      ctx.weakQ[String(q.id)] = 1;
      if (q.chapter) ctx.weakChapters[cpKey(q)] = 1;
      else if (q.course) ctx.weakCourses[q.course] = 1;
    }
    Object.keys(STATE.quizMarks || {}).forEach(function(qid){
      if (STATE.quizMarks[qid] !== 'unfamiliar') return;
      var q = qById[String(qid)];
      if (!q) return;
      markWeak(q);
      bumpBackup(String(qid), 4);
    });
    Object.keys(STATE.quiz || {}).forEach(function(qid){
      var rec = STATE.quiz[qid], q = qById[String(qid)];
      if (!rec || !q) return;
      if (rec.at && rec.at >= cut7 && rec.at <= date){
        if (q.chapter) ctx.recentChapters[cpKey(q)] = 1;
        else if (q.course) ctx.recentCourses[q.course] = 1;
      }
      if (rec.correct === 0 && (rec.mastered || 0) < 2){
        markWeak(q);
        if (rec.at && rec.at < date) bumpBackup(String(qid), 2);
      }
    });
    (STATE.mistakes || []).forEach(function(m){
      if (!m || !m.id) return;
      var id = String(m.id);
      if (id.indexOf('q:') !== 0) return;
      var qid = id.slice(2), q = qById[qid];
      if (!q) return;
      if (m.redone) return;
      markWeak(q);
      bumpBackup(qid, 3);
      if (m.at && m.at < date) ctx.due.push({ qid:qid, prio:2, due:String(m.at) });
    });
    Object.keys(STATE.dailyMist || {}).forEach(function(qid){
      var m = STATE.dailyMist[qid];
      if (!m || !m.next || m.next > date) return;
      if (!qById[String(qid)]) return;
      ctx.due.push({ qid:String(qid), prio:0, due:String(m.next) });
    });
    Object.keys(STATE.sched || {}).forEach(function(key){
      if (key.indexOf('q:') !== 0) return;
      var qid = key.slice(2), s = STATE.sched[key];
      if (!s || !s.due || s.due > date || !qById[qid]) return;
      ctx.due.push({ qid:qid, prio:1, due:String(s.due) });
      bumpBackup(qid, 1);
    });
    var dueMap = {};
    ctx.due.forEach(function(x){
      var cur = dueMap[x.qid];
      if (!cur || x.prio < cur.prio || (x.prio === cur.prio && x.due < cur.due)) dueMap[x.qid] = x;
    });
    ctx.due = Object.keys(dueMap).map(function(k){ return dueMap[k]; }).sort(function(a, b){
      return a.prio - b.prio || (a.due < b.due ? -1 : (a.due > b.due ? 1 : 0));
    });
    ctx.backup = Object.keys(backupMap).map(function(qid){
      return { qid:qid, weight:backupMap[qid], r:Math.random() };
    }).sort(function(a, b){ return b.weight - a.weight || a.r - b.r; });
    return ctx;
  }

  /* ---------- 组题：错题复习池 + 近期/薄弱池 + 全局均衡池 ---------- */
  function buildDailyPack(tid, date, practiceMode, courseId){
    tid = THEMES[tid] ? tid : themeForDate(date);
    practiceMode = MODE_META[practiceMode] ? practiceMode : 'mixed';
    var metaMap = getThemeMeta(tid);
    var qById = getQMap();
    var all = activeQuizList();
    if (practiceMode === 'course'){
      if (!courseId) courseId = (activeCourses()[0] || {}).id || '';
      all = all.filter(function(q){ return q.course === courseId; });
    } else {
      courseId = '';
    }
    var targets = MODE_META[practiceMode].targets;
    var emptyPlan = {
      themeId:tid, practiceMode:practiceMode, course:courseId, items:[], themeCount:0, reviewCount:0,
      poolCounts:{ review:0, weak:0, balanced:0 }, targets:targets
    };
    if (!all.length) return emptyPlan;
    var allSet = {};
    all.forEach(function(q){ allSet[String(q.id)] = 1; });
    var ctx = buildHistoryCtx(qById, date);
    var caps = practiceMode === 'mixed' ? { course:10, chapter:5, kp:3 } :
               practiceMode === 'mistake' ? { course:25, chapter:8, kp:4 } :
               { course:50, chapter:12, kp:5 };
    var typeCaps = practiceMode === 'course' ? { A1:50, A2:16, B1:12, X:10 } :
                   practiceMode === 'mistake' ? { A1:34, A2:12, B1:9, X:9 } :
                   { A1:36, A2:10, B1:8, X:8 };
    var picked = [], pickedIds = {}, usedStems = {}, courseCnt = {}, chapterCnt = {}, kpCnt = {}, typeCnt = {};
    function canPick(q, opts, pool){
      opts = opts || {};
      if (!q) return false;
      var id = String(q.id);
      if (pickedIds[id]) return false;
      if (!allSet[id]) return false;
      var st = stemKey(q);
      if (st && usedStems[st] && !opts.relaxStem) return false;
      if (!opts.relaxCaps){
        if (caps.course && (courseCnt[q.course] || 0) >= caps.course) return false;
        if (caps.chapter && (chapterCnt[cpKey(q)] || 0) >= caps.chapter) return false;
        if (caps.kp && q.kpIds && q.kpIds.length){
          for (var i = 0; i < q.kpIds.length; i++){
            if ((kpCnt[q.kpIds[i]] || 0) >= caps.kp) return false;
          }
        }
        // 错题复习池不因题型上限被拦截；薄弱/均衡池控制 A1/A2 过多并保证有 X、B1
        if (pool !== 'review' && typeCaps[q.type] && (typeCnt[q.type] || 0) >= typeCaps[q.type]) return false;
      }
      return true;
    }
    function add(q, pool, opts){
      if (!canPick(q, opts, pool)) return false;
      var id = String(q.id), st = stemKey(q);
      pickedIds[id] = 1;
      if (st) usedStems[st] = 1;
      picked.push({ q:q, pool:pool });
      courseCnt[q.course] = (courseCnt[q.course] || 0) + 1;
      chapterCnt[cpKey(q)] = (chapterCnt[cpKey(q)] || 0) + 1;
      typeCnt[q.type] = (typeCnt[q.type] || 0) + 1;
      (q.kpIds || []).forEach(function(kid){ kpCnt[kid] = (kpCnt[kid] || 0) + 1; });
      return true;
    }
    function pickList(list, count, pool, opts){
      var got = 0;
      for (var i = 0; i < list.length && got < count; i++){
        if (add(list[i], pool, opts)) got++;
      }
      return got;
    }

    /* 1) 错题复习池 */
    var reviewGot = 0;
    var dueList = ctx.due.map(function(x){ return qById[x.qid]; }).filter(function(q){ return q && allSet[String(q.id)]; });
    reviewGot += pickList(dueList, targets.review, 'review');
    if (reviewGot < targets.review){
      var backupList = ctx.backup.map(function(x){ return qById[x.qid]; }).filter(function(q){ return q && allSet[String(q.id)]; });
      reviewGot += pickList(backupList, targets.review - reviewGot, 'review');
    }

    /* 2) 收集剩余题目的分类清单（只遍历一次） */
    var lists = { recent14:[], recent30:[], weak:[], theme:[], recentCourse:[], unattemptedCore:[], unattempted:[], corefreq:[], X:[], B1:[] };
    var recMap = STATE.quiz || {};
    for (var ai = 0; ai < all.length; ai++){
      var q = all[ai], qid = String(q.id);
      if (pickedIds[qid]) continue;
      var m = metaMap[qid] || { score:0, themeHit:false };
      var kpIds = q.kpIds || [];
      var in14 = false, in30 = false;
      for (var ki = 0; ki < kpIds.length; ki++){
        if (ctx.recentKp14[kpIds[ki]]) { in14 = true; break; }
        if (ctx.recentKp30[kpIds[ki]]) in30 = true;
      }
      if (in14) lists.recent14.push(q);
      else if (in30) lists.recent30.push(q);
      if (ctx.weakQ[qid] || (q.chapter ? ctx.weakChapters[cpKey(q)] : ctx.weakCourses[q.course])) lists.weak.push(q);
      if (m.themeHit) lists.theme.push(q);
      if (q.chapter ? ctx.recentChapters[cpKey(q)] : ctx.recentCourses[q.course]) lists.recentCourse.push(q);
      var rec = recMap[qid];
      var corefreq = (q.examLevel === 'core' || q.examLevel === 'frequent');
      if (corefreq) lists.corefreq.push(q);
      if (q.type === 'X') lists.X.push(q);
      else if (q.type === 'B1') lists.B1.push(q);
      if (!rec){
        lists.unattempted.push(q);
        if (corefreq) lists.unattemptedCore.push(q);
      }
    }
    Object.keys(lists).forEach(function(k){ shuf(lists[k]); });

    /* 3) 近期 / 薄弱池：近期新增 kp 章节 + 薄弱章节 + 今日主题相关 + 最近学习章节 */
    var weakGot = 0, weakDeficit = 0;
    var weakSrc = practiceMode === 'mistake'
      ? [['recent14', 2], ['recent30', 1], ['weak', 4], ['theme', 2], ['recentCourse', 1]]
      : [['recent14', 4], ['recent30', 2], ['weak', 5], ['theme', 4], ['recentCourse', 2]];
    weakSrc.forEach(function(pair){
      var want = pair[1] + weakDeficit;
      var got = pickList(lists[pair[0]], want, 'weak');
      weakGot += got;
      weakDeficit = want - got;
    });
    var weakNeedNow = targets.weak - weakGot;
    if (weakNeedNow > 0){ var g1 = pickList(lists.unattemptedCore, weakNeedNow, 'weak'); weakGot += g1; weakNeedNow -= g1; }
    if (weakNeedNow > 0){ var g2 = pickList(lists.unattempted, weakNeedNow, 'weak'); weakGot += g2; weakNeedNow -= g2; }
    if (weakNeedNow > 0){ var g3 = pickList(lists.recentCourse, weakNeedNow, 'weak'); weakGot += g3; weakNeedNow -= g3; }
    if (weakNeedNow > 0){ var g4 = pickList(lists.corefreq, weakNeedNow, 'weak'); weakGot += g4; weakNeedNow -= g4; }

    /* 3.5) 混合题型保底：在均衡池里优先补足少量 X 型与 B1 型（若该范围有此类题） */
    var typeMin = practiceMode === 'course' ? { X:2, B1:2 } : { X:3, B1:3 };
    Object.keys(typeMin).forEach(function(tp){
      var need = typeMin[tp] - (typeCnt[tp] || 0);
      if (need > 0 && lists[tp] && lists[tp].length) pickList(lists[tp], need, 'balanced');
    });

    /* 4) 全局均衡池：按课程轮转，每门课优先“未做过 + 核心/常考 + 今日主题相关” */
    var buckets = {};
    for (var bi = 0; bi < all.length; bi++){
      var bq = all[bi], bid = String(bq.id);
      if (pickedIds[bid]) continue;
      var bm = metaMap[bid] || { themeHit:false };
      var brec = recMap[bid];
      var bcore = (bq.examLevel === 'core' || bq.examLevel === 'frequent');
      var tier = !brec ? (bm.themeHit ? 0 : (bcore ? 1 : 2)) : (bm.themeHit ? 3 : (bcore ? 4 : 5));
      if (!buckets[bq.course]) buckets[bq.course] = [];
      if (!buckets[bq.course][tier]) buckets[bq.course][tier] = [];
      buckets[bq.course][tier].push(bq);
    }
    var courseIds = Object.keys(buckets);
    shuf(courseIds);
    var bucketArr = {}, bucketPtr = {};
    courseIds.forEach(function(cid){
      var arr = [];
      for (var ti = 0; ti < 6; ti++){
        var sub = buckets[cid][ti];
        if (sub && sub.length){ shuf(sub); arr = arr.concat(sub); }
      }
      bucketArr[cid] = arr;
      bucketPtr[cid] = 0;
    });
    while (picked.length < D_QN){
      var addedRound = 0;
      for (var ci = 0; ci < courseIds.length && picked.length < D_QN; ci++){
        var cid = courseIds[ci], arr = bucketArr[cid], ptr = bucketPtr[cid];
        while (ptr < arr.length){
          var cand = arr[ptr++];
          if (add(cand, 'balanced')){ addedRound++; break; }
        }
        bucketPtr[cid] = ptr;
      }
      if (!addedRound) break;
    }

    /* 5) 兜底补足到 50 题：先放宽课程/章节/知识点上限，仍不够再放宽同题干 */
    if (picked.length < D_QN){
      var fill1 = all.filter(function(q){ return !pickedIds[String(q.id)]; });
      shuf(fill1);
      pickList(fill1, D_QN - picked.length, 'balanced', { relaxCaps:true });
    }
    if (picked.length < D_QN){
      var fill2 = all.filter(function(q){ return !pickedIds[String(q.id)]; });
      shuf(fill2);
      pickList(fill2, D_QN - picked.length, 'balanced', { relaxCaps:true, relaxStem:true });
    }

    var poolCounts = { review:0, weak:0, balanced:0 };
    picked.forEach(function(p){ poolCounts[p.pool] = (poolCounts[p.pool] || 0) + 1; });
    var items = picked.map(function(p, seq){
      var q = p.q, id = String(q.id);
      var m = metaMap[id];
      var kp = q.kpIds && q.kpIds.length ? DATA.kp[q.kpIds[0]] : null;
      var layer = (m && m.layer) || layerOf(q, kp || {});
      return {
        id:id, themeId:tid, pool:p.pool, role:p.pool === 'review' ? 'review' : 'theme',
        layer:layer, course:q.course || '', subject:subjectName(q.course || ''),
        themeHit:!!(m && m.themeHit), seq:seq
      };
    });
    items.sort(function(a, b){
      var ra = a.role === 'review' ? 1 : 0, rb = b.role === 'review' ? 1 : 0;
      if (ra !== rb) return ra - rb;
      if (!ra){
        var la = LAYER_INDEX[a.layer] != null ? LAYER_INDEX[a.layer] : 4;
        var lb = LAYER_INDEX[b.layer] != null ? LAYER_INDEX[b.layer] : 4;
        if (la !== lb) return la - lb;
      }
      return a.seq - b.seq;
    });
    items.forEach(function(x){ delete x.seq; });
    var reviewCount = poolCounts.review;
    return {
      themeId:tid, practiceMode:practiceMode, course:courseId, items:items,
      themeCount:items.length - reviewCount, reviewCount:reviewCount,
      poolCounts:poolCounts, targets:targets
    };
  }

  function newDailyState(date, themeId){
    var prefs = loadPrefs();
    var mode = MODE_META[prefs.mode] ? prefs.mode : 'mixed';
    return {
      date:date, mode:FORMAT, themeId:themeId || themeForDate(date),
      practiceMode:mode, course:mode === 'course' ? (prefs.course || '') : '',
      pack:[], pool:[], idx:0, done:0, right:0, streak:0, seconds:0, res:{}
    };
  }
  function ensureDailyState(){
    var t = todayStr();
    var d = STATE.daily;
    if (!d || d.date !== t || d.mode !== FORMAT){
      STATE.daily = newDailyState(t, themeForDate(t));
      if (!STATE.dailyMist) STATE.dailyMist = {};
      save();
    }
    d = STATE.daily;
    if (!Array.isArray(d.pack)) d.pack = [];
    if (!Array.isArray(d.pool)) d.pool = [];
    if (!d.res || typeof d.res !== 'object') d.res = {};
    if (!MODE_META[d.practiceMode]) d.practiceMode = 'mixed';
    if (!THEMES[d.themeId]) d.themeId = themeForDate(t);
    if (!STATE.dailyMist) STATE.dailyMist = {};
    return d;
  }

  function packCounts(pack){
    var counts = { mech:0, cause:0, dx:0, tx:0, mix:0, review:0, weak:0, balanced:0 };
    (pack || []).forEach(function(x){
      if (x.role === 'review') counts.review++;
      else {
        if (counts[x.layer] != null) counts[x.layer]++;
        if (counts[x.pool] != null) counts[x.pool]++;
      }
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
    return Object.keys(map).map(function(k){ return map[k]; }).sort(function(a, b){ return b.count - a.count || a.label.localeCompare(b.label); });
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

  /* ---------- 答题与结算 ---------- */
  function answerDailyV2(q, chosen, right){
    var qid = String(q.id);
    var st = STATE.quiz[qid] || { tries:0, mastered:0 };
    st.chosen = chosen; st.correct = right ? 1 : 0; st.at = todayStr(); st.tries = (st.tries || 0) + 1;
    st.streak = right ? ((st.streak || 0) + 1) : 0;
    STATE.quiz[qid] = st;
    if (right){
      if ((st.mastered || 0) < 2) st.mastered = (st.mastered || 0) + 1;
      delete STATE.dailyMist[qid];
      if (STATE.mistakes){
        var mri = STATE.mistakes.findIndex(function(x){ return x.id === 'q:' + qid; });
        if (mri >= 0){ STATE.mistakes[mri].redone = true; STATE.mistakes[mri].at = todayStr(); }
      }
    } else {
      st.mastered = 0;
      var m = STATE.dailyMist[qid] || { n:0, last:'', next:'' };
      m.n = (m.n || 0) + 1; m.last = todayStr();
      var days = [1, 3, 7][Math.min(m.n - 1, 2)] || 7;
      m.next = addDays(todayStr(), days);
      STATE.dailyMist[qid] = m;
      if (!STATE.mistakes) STATE.mistakes = [];
      var mi = STATE.mistakes.findIndex(function(x){ return x.id === 'q:' + qid; });
      if (mi < 0){
        STATE.mistakes.unshift({ id:'q:' + qid, label:q.q, at:todayStr(), kpIds:q.kpIds || [], skillId:q.skillId || '', storyId:q.storyId || '', chapterId:q.chapterId || '', errType:null, redone:false });
        if (STATE.mistakes.length > 60) STATE.mistakes.length = 60;
      } else { STATE.mistakes[mi].redone = false; STATE.mistakes[mi].at = todayStr(); }
    }
    if (typeof schedule === 'function') schedule('q:' + qid, right);
    STATE.daily.res = STATE.daily.res || {};
    STATE.daily.res[qid] = right ? 1 : 0;
    save();
    if (window.updateBadges) updateBadges();
    try { if (window.petNotify) window.petNotify(right ? 'correct' : 'wrong', { done:STATE.daily.done, total:D_QN }); } catch(e){}
  }

  function finalizeDaily(){
    var d = STATE.daily, t = todayStr();
    var total = (d && d.pack && d.pack.length) || D_QN;
    if (!d || d.done < total) return;
    if (d._finT === t) return;
    d._finT = t;
    if (d._t0){ d.seconds = Math.round((Date.now() - d._t0) / 1000); delete d._t0; }
    if (STATE.checkins && STATE.checkins.indexOf(t) < 0) STATE.checkins.push(t);
    d.streak = calcStreak();
    d._doneNotified = 1;
    save();
    if (window.updateBadges) updateBadges();
    try { if (window.petNotify) window.petNotify('dailyFinish', { done:total, total:total }); } catch(e){}
  }

  /* ---------- 开始页 ---------- */
  function renderStart(root){
    var d = STATE.daily, t = todayStr();
    var prefs = loadPrefs();
    var mode = MODE_META[d.practiceMode] ? d.practiceMode : (MODE_META[prefs.mode] ? prefs.mode : 'mixed');
    var themeId = THEMES[d.themeId] ? d.themeId : themeForDate(t);
    var theme = THEMES[themeId];
    var courseList = activeCourses();
    var courseMap = {};
    courseList.forEach(function(c){ courseMap[c.id] = c; });
    var courseId = d.course && courseMap[d.course] ? d.course : (prefs.course && courseMap[prefs.course] ? prefs.course : (courseList[0] ? courseList[0].id : ''));
    if (mode === 'course' && !courseId && courseList[0]) courseId = courseList[0].id;
    var plan = buildDailyPack(themeId, t, mode, mode === 'course' ? courseId : '');
    var counts = packCounts(plan.items);
    var pc = plan.poolCounts;
    var subjects = packSubjects(plan.items, false);
    var rc = plan.reviewCount, tc = plan.themeCount;
    var done = d.done || 0, right = d.right || 0;
    var mdef = MODE_META[mode] || MODE_META.mixed;
    var target = mdef.targets;
    var modeSub = mode === 'course' && courseMap[courseId] ? (' · 单科专项「' + courseMap[courseId].name + '」') : (' · ' + mdef.name);
    var sub = '每日 ' + D_QN + ' 题 · 今日主题「' + theme.name + '」' + modeSub;
    var chain = chainHtml(counts, null, rc > 0, rc);
    var subjHtml = subjects.slice(0, 10).map(function(s){
      return '<span class="dt-subj">' + esc(s.label) + '<i>' + s.count + '</i></span>';
    }).join('') + (subjects.length > 10 ? '<span class="dt-subj">+' + (subjects.length - 10) + ' 门</span>' : '');

    var themePickHtml = THEME_ORDER.map(function(id){
      var th = THEMES[id];
      return '<button type="button" class="dt-pick' + (id === themeId ? ' on' : '') + '" data-theme="' + id + '" style="--tc:' + th.color + '"><span class="dt-pick-ic">' + th.char + '</span><span>' + esc(th.name) + '</span></button>';
    }).join('');

    var modesHtml = ['mixed', 'course', 'mistake'].map(function(mid){
      var mm = MODE_META[mid];
      var desc = mid === 'mixed' ? '13 错题 + 17 薄弱/近期 + 20 均衡'
               : mid === 'course' ? '选定一门课程练 50 题'
               : '30 错题 + 10 薄弱 + 10 均衡';
      return '<button type="button" class="dt-mode' + (mid === mode ? ' on' : '') + '" data-mode="' + mid + '"><b>' + mm.name + '</b><small>' + desc + '</small></button>';
    }).join('');
    var courseOpts = courseList.map(function(c){
      return '<option value="' + esc(c.id) + '"' + (c.id === courseId ? ' selected' : '') + '>' + esc(c.name) + '（' + c.count + ' 题）</option>';
    }).join('');
    var courseRow = '<div class="dt-courserow' + (mode === 'course' ? ' show' : '') + '"><label for="dtCourseSel">专项课程</label><select id="dtCourseSel">' + courseOpts + '</select><span id="dtCourseCount">' + (courseMap[courseId] ? '按课程抽题 · 当前 ' + courseMap[courseId].count + ' 题' : '') + '</span></div>';

    var modeNote = mode === 'course'
      ? '所选课程内完成 50 题：错题复习优先，其次近期新增/薄弱/主题题，再由课程内均衡题补齐。'
      : (mode === 'mistake'
        ? '错题强化：30 题从错题本、自测/每日一练到期错题与历史错题中优先抽取，再用 10 题薄弱/近期和 10 题全局均衡补足。'
        : '综合模式：错题复习 + 近期/薄弱 + 全局均衡三池混合，按课程轮转并控制单课/单章节/单知识点占比。');
    var ruleHtml = '<div class="dt-rule"><b>今日题组 · ' + mdef.name + '</b>' +
      '<div><span class="dt-num">' + pc.review + '</span> 题：<b class="dt-inline-b">错题复习池</b>（每日一练到期 + 错题本/自测到期错题）' +
        (pc.review < target.review ? '<span class="dt-rule-warn">未满额，已自动补入后续池</span>' : '') + '</div>' +
      '<div><span class="dt-num">' + pc.weak + '</span> 题：<b class="dt-inline-b">近期/薄弱池</b>（近 14 天新增 kp 章节、薄弱章节、今日主题题）</div>' +
      '<div><span class="dt-num">' + pc.balanced + '</span> 题：<b class="dt-inline-b">全局均衡池</b>（' + (mode === 'course' ? '课程内' : '按课程轮转') + '，优先未做过与核心/常考）</div>' +
      '<div class="dt-rule-note">' + esc(modeNote) + ' 同题干/同知识点不堆叠；错题自动进错题本并按 1/3/7 天复习。</div></div>';

    root.innerHTML = '<div class="daily-page dt-page" style="--dt-c:' + theme.color + '">' +
      pageHeadHtml(sub) +
      '<div class="dt-hero">' +
        '<div class="dt-hero-main">' +
          '<div class="dt-eyebrow"><span class="dt-eyebrow-dot"></span>今日主题 · 跨学科串联 · 50 题扩容</div>' +
          '<div class="dt-theme-line"><span class="dt-theme-ic">' + theme.char + '</span><h2>' + esc(theme.name) + '</h2><span class="dt-theme-en">' + esc(theme.en) + '</span></div>' +
          '<p class="dt-tagline">' + esc(theme.tagline) + '</p>' +
          '<div class="dt-subjects">' + subjHtml + '</div>' +
          '<div class="dt-chain-wrap"><div class="dt-chain">' + chain + '</div>' +
            '<div class="dt-chain-note">共 ' + plan.items.length + ' 题：薄弱/近期与均衡 ' + tc + ' 题' + (rc ? ' + 错题复习 ' + rc + ' 题（放最后收尾）' : '') + ' · 覆盖 ' + subjects.length + ' 门课程</div>' +
          '</div>' +
          '<div class="dt-start-row"><button class="btn primary dt-start-btn" id="btnDailyStart" type="button">开始今日 ' + D_QN + ' 题</button><span class="dt-start-note">50 题一次练完 · 中途退出自动保存进度</span></div>' +
        '</div>' +
        '<div class="dt-hero-side">' +
          '<div class="dt-progress"><div class="dt-progress-ring">' + ringSVG(done, D_QN) + '</div><div><b>今日进度 ' + done + '/' + D_QN + '</b><span>正确率 ' + (done ? Math.round(right / done * 100) + '%' : '—') + ' · 连续 ' + calcStreak() + ' 天</span></div></div>' +
          ruleHtml +
        '</div>' +
      '</div>' +
      '<div class="dt-mode-panel">' +
        '<div class="dt-picker-hd"><b>练习模式</b><span>开始前可切换模式和主题 · 开始后自动保存，不会重置</span></div>' +
        '<div class="dt-modes">' + modesHtml + '</div>' + courseRow +
      '</div>' +
      '<div class="dt-picker"><div class="dt-picker-hd"><b>切换主题</b><span>按日期每天自动轮换 · 开始前可自选今天的主题</span></div><div class="dt-picker-list">' + themePickHtml + '</div></div>' +
      '</div>';

    var startBtn = root.querySelector('#btnDailyStart');
    if (startBtn) startBtn.onclick = function(){
      if (!plan.items.length){
        try { toast('当前范围暂无可用题目'); } catch(e){}
        return;
      }
      STATE.daily.practiceMode = mode;
      STATE.daily.course = mode === 'course' ? courseId : '';
      STATE.daily.themeId = themeId;
      STATE.daily.pack = plan.items;
      STATE.daily.pool = plan.items.map(function(x){ return String(x.id); });
      STATE.daily.planThemeCount = plan.themeCount;
      STATE.daily.planReviewCount = plan.reviewCount;
      STATE.daily.poolCounts = plan.poolCounts;
      STATE.daily.idx = 0; STATE.daily.done = 0; STATE.daily.right = 0; STATE.daily.seconds = 0; STATE.daily.res = {};
      delete STATE.daily._t0; delete STATE.daily._finT; delete STATE.daily._doneNotified;
      STATE.daily._t0 = Date.now();
      var p2 = loadPrefs(); p2.mode = mode; if (mode === 'course') p2.course = courseId; savePrefs(p2);
      save();
      nav();
    };
    root.querySelectorAll('.dt-mode').forEach(function(btn){
      btn.onclick = function(){
        var mid = btn.getAttribute('data-mode');
        if (!MODE_META[mid] || mid === mode) return;
        STATE.daily.practiceMode = mid;
        if (mid === 'course' && (!STATE.daily.course || !courseMap[STATE.daily.course])){
          STATE.daily.course = courseId || (courseList[0] ? courseList[0].id : '');
        }
        var p = loadPrefs(); p.mode = mid;
        if (mid === 'course' && STATE.daily.course) p.course = STATE.daily.course;
        savePrefs(p); save();
        nav();
      };
    });
    var sel = root.querySelector('#dtCourseSel');
    if (sel) sel.onchange = function(){
      var val = sel.value;
      STATE.daily.practiceMode = 'course'; STATE.daily.course = val;
      var p = loadPrefs(); p.mode = 'course'; p.course = val; savePrefs(p); save();
      nav();
    };
    root.querySelectorAll('.dt-pick').forEach(function(btn){
      btn.onclick = function(){
        var id = btn.getAttribute('data-theme');
        if (!THEMES[id] || id === themeId) return;
        if (STATE.daily.done > 0 && STATE.daily.pack && STATE.daily.pack.length){
          try { toast('今日已开始练习，明天会自动切换主题'); } catch(e){}
          return;
        }
        STATE.daily.themeId = id; save(); nav();
      };
    });
  }

  /* ---------- 做题页 ---------- */
  function feedbackBridgeHtml(pack, i, curItem){
    if (i + 1 >= pack.length) return '<div class="dt-bridge done">今日 ' + D_QN + ' 题完成，下面进入今日总结 →</div>';
    var nxt = pack[i + 1];
    if (curItem.role === 'review') return '';
    if (nxt.role === 'review'){
      var rc = pack.filter(function(x){ return x.role === 'review'; }).length;
      return '<div class="dt-bridge review">薄弱/均衡题完成 → 接下来是 ' + rc + ' 道错题复习收尾巩固</div>';
    }
    var nL = LAYERS[nxt.layer] || LAYERS.mix;
    if (nxt.layer !== curItem.layer){
      return '<div class="dt-bridge" style="--lc:' + nL.color + '">下一关：<b>' + nL.name + '</b> · ' + esc(nL.desc) + '</div>';
    }
    if (nxt.subject !== curItem.subject){
      return '<div class="dt-bridge" style="--lc:' + nL.color + '">下一题换学科：<b>' + esc(nxt.subject) + '</b> · ' + nL.name + '</div>';
    }
    if (nxt.pool !== curItem.pool && (nxt.pool === 'balanced' || curItem.pool === 'balanced')){
      return '<div class="dt-bridge" style="--lc:' + nL.color + '">下一题进入：<b>' + (POOL_LABEL[nxt.pool] || '题组') + '</b> · ' + esc(nxt.subject) + '</div>';
    }
    return '';
  }
  function feedbackHtml(correct, q, item, pack, i){
    var exp = q.explain ? '<div class="daily-exp">' + esc(q.explain) + '</div>' : '';
    var bridge = feedbackBridgeHtml(pack, i, item);
    if (correct){
      return '<div class="fb ok">回答正确 ✓</div><div class="daily-exp-wrap">' + exp + '</div>' + bridge;
    }
    return '<div class="fb no">回答错误 · 正确答案 ' + window.quizAnsText(q) + '</div><div class="daily-exp-wrap">' + exp +
      '<div class="daily-ops"><button class="btn sm ghost" data-act="kp" type="button">看知识点</button></div></div>' + bridge;
  }
  function poolBadgeHtml(item){
    var key = item.role === 'review' ? 'review' : (item.pool || 'balanced');
    return '<span class="dt-badge pool dt-pool-' + key + '">' + (POOL_LABEL[key] || '题组') + '</span>';
  }

  function renderQ(root, startIdx){
    var d = STATE.daily, pack = d.pack || [], t = todayStr();
    var total = pack.length || D_QN;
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
    var themeCount = d.planThemeCount != null ? d.planThemeCount : (total - counts.review);
    var reviewCount = d.planReviewCount != null ? d.planReviewCount : counts.review;
    var isReview = item.role === 'review';
    var L = isReview ? LAYERS.review : (LAYERS[item.layer] || LAYERS.mix);
    var rec = STATE.quiz[q.id];
    var reviewed = rec && rec.chosen !== undefined && rec.at === t;

    var ansCount = 0;
    for (var ac = 0; ac < pack.length; ac++){
      var av = d.res && d.res[String(pack[ac].id)];
      if (av === 1 || av === 0) ansCount++;
    }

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
    for (var s = 0; s < total; s++){
      var stepItem = pack[s];
      var stCls = 'daily-step';
      if (s === i) stCls += ' cur';
      else if (s < d.done) stCls += ' done';
      if (stepItem && stepItem.role === 'review') stCls += ' review';
      var stColor = stepItem ? (stepItem.role === 'review' ? LAYERS.review.color : (LAYERS[stepItem.layer] || LAYERS.mix).color) : 'var(--line2)';
      var stTitle = '第 ' + (s + 1) + ' 题' + (stepItem ? ' · ' + (POOL_LABEL[stepItem.role === 'review' ? 'review' : stepItem.pool] || '题组') : '');
      steps += '<button class="' + stCls + '" data-s="' + s + '" type="button" style="--st:' + stColor + '"' + ((s >= d.done || s === i) ? ' disabled' : '') + ' title="' + esc(stTitle) + '"></button>';
    }

    var nextLabel = (i + 1 >= total) ? '查看今日总结 →' : '下一题 →';
    var prevBtn = '<button class="btn ghost" id="btnDailyPrev" type="button"' + (i === 0 ? ' disabled' : '') + '>← 上一题</button>';
    var nextBtn = '<button class="btn primary" id="btnDailyNext" type="button"' + (reviewed ? '' : ' style="display:none"') + '>' + nextLabel + '</button>';

    var modeStr = modeName(d.practiceMode);
    var courseStr = d.practiceMode === 'course' && d.course ? '「' + courseTitle(d.course) + '」' : '';
    var sub = '今日主题「' + theme.name + '」 · ' + modeStr + courseStr + ' · 薄弱/均衡 ' + themeCount + ' 题' + (reviewCount ? ' + 错题复习 ' + reviewCount + ' 题' : '');
    var sessionPos = isReview
      ? '<span class="dt-session-pos review">错题复习 · 第 ' + (i - themeCount + 1) + '/' + Math.max(1, reviewCount) + ' 题</span>'
      : '<span class="dt-session-pos">第 ' + (i + 1) + '/' + Math.max(1, themeCount) + ' 题</span>';
    var session = '<div class="dt-session" style="--dt-c:' + theme.color + '">' +
      '<div class="dt-session-top"><div class="dt-session-theme"><span class="dt-theme-ic sm">' + theme.char + '</span><b>今日主题 · ' + esc(theme.name) + '</b></div>' + sessionPos + '</div>' +
      '<div class="dt-chain dt-chain-mini">' + chainHtml(counts, isReview ? 'review' : item.layer, reviewCount > 0, reviewCount) + '</div>' +
      '</div>';

    var qMeta = isReview
      ? poolBadgeHtml(item) + '<span class="dt-badge subject">' + esc(item.subject) + '</span><span class="dt-qchapter">' + esc(q.chapter || '') + '</span>'
      : '<span class="dt-badge layer" style="--lc:' + L.color + '">' + L.name + '</span>' + poolBadgeHtml(item) + '<span class="dt-badge subject">' + esc(item.subject) + '</span><span class="dt-qchapter">' + esc(q.chapter || '') + '</span>';
    var contextHtml = isReview
      ? '<div class="dt-context review"><b>错题复习</b><span>' + esc(LAYERS.review.desc) + '</span></div>'
      : '<div class="dt-context" style="--lc:' + L.color + '"><b>' + L.name + '</b><span>' + esc(L.desc) + '</span><span class="dt-pool-hint">来自 ' + (POOL_LABEL[item.pool] || '题组') + '</span></div>';

    root.innerHTML = '<div class="daily-page dt-page" style="--dt-c:' + theme.color + '">' + pageHeadHtml(sub) + session +
      '<div class="card daily-q"><div class="daily-q-hd"><span class="daily-prog">' + (i + 1) + ' / ' + total + '</span><span class="daily-done-n">已答 ' + ansCount + ' / ' + total + '</span><div class="dt-qmeta">' + qMeta + '</div></div>' +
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
      if (figBtn) figBtn.onclick = function(){ if (window.openFigModal) window.openFigModal(q, 'daily', i + 1); };
    };
    var doPrev = function(){ if (i > 0){ STATE.daily.idx = i - 1; save(); nav(); } };
    var doNext = function(){
      if (i + 1 >= total){ STATE.daily.done = total; save(); finishView(root); }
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
      setFB(feedbackHtml(!!rec.correct, q, item, pack, i));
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
      setFB(feedbackHtml(correct, q, item, pack, i));
      if (nx) nx.style.display = '';
    };

    root.querySelectorAll('.daily-opt').forEach(function(btn){
      btn.onclick = function(){
        if (answered) return;
        var k = +btn.getAttribute('data-k');
        if (q.type === 'X'){
          var at = xsel.indexOf(k);
          if (at >= 0){ xsel.splice(at, 1); btn.classList.remove('picked'); }
          else { xsel.push(k); btn.classList.add('picked'); }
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
      var chosen = xsel.slice().sort(function(a, b){ return a - b; });
      var correct = isRight(q, chosen);
      root.querySelectorAll('.daily-opt').forEach(function(o){
        var k = +o.getAttribute('data-k'); o.classList.add('locked'); o.classList.remove('picked');
        if (correct){ if (chosen.indexOf(k) >= 0) o.classList.add('right'); }
        else { if (window.quizAnsIdx(q).indexOf(k) >= 0) o.classList.add('right'); else if (chosen.indexOf(k) >= 0) o.classList.add('wrong'); }
      });
      finishAnswer(chosen, correct);
    };
  }

  /* ---------- 完成页 ---------- */
  function answerCorrectOf(item){
    var d = STATE.daily, res = d.res || {}, qid = String(item.id);
    if (res[qid] === 1 || res[qid] === 0) return res[qid];
    var st = STATE.quiz[qid];
    return st && st.correct === 1 ? 1 : 0;
  }
  function renderFinish(root){
    var d = STATE.daily, t = todayStr(), pack = d.pack || [];
    finalizeDaily();
    var total = pack.length || D_QN;
    var theme = THEMES[d.themeId] || THEMES[themeForDate(t)];
    var counts = packCounts(pack);
    var themeCount = d.planThemeCount != null ? d.planThemeCount : (total - counts.review);
    var reviewCount = d.planReviewCount != null ? d.planReviewCount : counts.review;
    var pct = total ? Math.round((d.right || 0) / total * 100) : 0;
    var themeItems = pack.filter(function(x){ return x.role !== 'review'; });
    var courseSet = {}, courseCount = 0;
    pack.forEach(function(x){ if (x.course && !courseSet[x.course]){ courseSet[x.course] = 1; courseCount++; } });
    var modeStr = modeName(d.practiceMode);
    var courseStr = d.practiceMode === 'course' && d.course ? ' · ' + courseTitle(d.course) : '';

    // 知识链（薄弱/近期 + 全局均衡题）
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

    // 学科掌握度（不含错题复习）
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
    }).sort(function(a, b){ return b.tot - a.tot; }).map(function(x){ return x.html; }).join('');

    var wrongItems = pack.filter(function(x){ return answerCorrectOf(x) === 0; });
    // 错题知识点汇总
    var kpSeen = {}, kpList = [];
    wrongItems.forEach(function(x){
      var q = getQ(x.id); if (!q) return;
      (q.kpIds || []).forEach(function(kid){
        if (kpSeen[kid] || !DATA.kp[kid]) return;
        kpSeen[kid] = 1;
        kpList.push(DATA.kp[kid]);
      });
    });
    var kpSummaryHtml = kpList.length
      ? '<div class="dt-kp-summary"><div class="dt-panel-t">今日错题知识点汇总<span>' + kpList.length + ' 个 · 点击直达复习</span></div><div class="dt-kp-tags">' +
        kpList.map(function(k){ return '<a class="dt-kp-tag" href="#/kp/' + esc(k.id) + '">' + esc(k.title || k.id) + '</a>'; }).join('') +
        '</div></div>'
      : '';

    var wItems = wrongItems.map(function(x){
      var q = getQ(x.id); if (!q) return '';
      var pkey = x.role === 'review' ? 'review' : (x.pool || 'balanced');
      var tag = (POOL_LABEL[pkey] || '题组') + ' · ' + subjectName(x.course);
      return '<div class="daily-witem dt-witem"><div class="dt-witem-hd"><span class="dt-badge pool dt-pool-' + pkey + '">' + esc(tag) + '</span></div>' +
        '<div class="daily-wq">' + esc(q.q) + '</div><div class="daily-wexp">' + esc(q.explain || '') + '</div>' +
        '<div class="daily-ops"><button class="btn sm ghost" data-wk="' + esc(x.id) + '" type="button">看知识点</button></div></div>';
    }).join('');

    root.innerHTML = '<div class="daily-page dt-page" style="--dt-c:' + theme.color + '">' +
      pageHeadHtml('每日 ' + total + ' 题 · 今日主题「' + theme.name + '」 · ' + modeStr + courseStr + ' · 错题复习 ' + reviewCount + ' + 薄弱/均衡 ' + themeCount) +
      '<div class="dt-finish">' +
        '<div class="dt-finish-hero">' +
          '<div class="dt-finish-k">今日 ' + total + ' 题完成 · ' + esc(modeStr + courseStr) + '</div>' +
          '<div class="dt-finish-title"><span class="dt-theme-ic">' + theme.char + '</span><h2>' + esc(theme.name) + '</h2><span>' + esc(theme.en) + '</span></div>' +
          '<p class="dt-tagline">' + esc(theme.tagline) + '</p>' +
          '<div class="dt-finish-stats"><div><b>' + pct + '%</b><span>正确率（' + (d.right || 0) + '/' + total + '）</span></div><div><b>' + (d.seconds || 0) + 's</b><span>用时</span></div><div><b>' + (d.streak || 0) + ' 天</b><span>连续打卡</span></div><div><b>' + courseCount + ' 门</b><span>覆盖课程</span></div></div>' +
        '</div>' +
        '<div class="dt-result-grid">' +
          '<div class="dt-panel"><div class="dt-panel-t">知识链掌握<span>薄弱/近期与全局均衡题</span></div><div class="dt-result-chain">' + layerCards + '</div></div>' +
          '<div class="dt-panel"><div class="dt-panel-t">学科掌握度<span>不含错题复习</span></div><div class="dt-subj-bars">' + subjRows + '</div></div>' +
        '</div>' +
        kpSummaryHtml +
        (wrongItems.length
          ? '<div class="dt-wrong-wrap"><div class="dt-panel-t">今日错题（' + wrongItems.length + '）</div><div class="daily-wlist">' + wItems + '</div></div>'
          : '<div class="dt-allok">全部答对，今天这 ' + total + ' 题一条知识链全部串起来了。</div>') +
        '<div class="ops dt-finish-ops"><a class="btn primary" href="#/">回首页</a><a class="btn ghost" href="#/mistakes">查看错题本</a><span class="dt-next-theme">明日主题：' + esc(THEMES[themeAfter(d.themeId)] ? THEMES[themeAfter(d.themeId)].name : '—') + '</span></div>' +
      '</div></div>';

    root.querySelectorAll('[data-wk]').forEach(function(b){
      b.onclick = function(){
        var q = getQ(b.getAttribute('data-wk'));
        if (q) gotoKpV2(q, 'daily');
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
      // 从知识点返回只消费一次定位参数，避免后续“上一题/下一题”被旧 idx 反复拉回
      try { history.replaceState(null, '', '#/daily'); } catch(e){}
    }
    var total = d.pack.length || D_QN;
    if (d.done >= total && d.date === t){ finishView(root); return; }
    if (!(d.pack && d.pack.length)){ renderStart(root); return; }
    renderQ(root, d.idx || 0);
  };

  /* 首页卡片 */
  (function wrapHomeV1(){
    var prev = window.renderHome;
    if (!prev) return;
    window.renderHome = function(root, r){
      prev(root, r);
      try {
        var olds = root.querySelectorAll('.daily-home, .dt-home');
        for (var i = 0; i < olds.length; i++) olds[i].parentNode.removeChild(olds[i]);
        var t = todayStr();
        var d = (STATE.daily && STATE.daily.date === t && STATE.daily.mode === FORMAT) ? STATE.daily : null;
        var themeId = (d && THEMES[d.themeId]) ? d.themeId : themeForDate(t);
        var theme = THEMES[themeId] || THEMES.fever;
        var done = d ? (d.done || 0) : 0;
        var right = d ? (d.right || 0) : 0;
        var total = (d && d.pack && d.pack.length) ? d.pack.length : D_QN;
        var doneFlag = done >= total;
        var nextName = THEMES[themeAfter(themeId)] ? THEMES[themeAfter(themeId)].name : '—';
        var prefs = loadPrefs();
        var mode = d && MODE_META[d.practiceMode] ? d.practiceMode : prefs.mode;
        var modeStr = modeName(mode) + (mode === 'course' && d && d.course ? '·' + courseTitle(d.course) : '');
        var card = document.createElement('div');
        card.className = 'card dt-home';
        card.style.setProperty('--dt-c', theme.color);
        card.setAttribute('role', 'link');
        card.setAttribute('tabindex', '0');
        card.onclick = function(){ location.hash = '#/daily'; };
        card.onkeydown = function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); location.hash = '#/daily'; } };
        card.innerHTML = '<div class="dt-home-ring">' + ringSVG(done, total) + '</div>' +
          '<div class="dt-home-info"><div class="dt-home-k"><span class="dt-eyebrow-dot"></span>每日一练 · 今日主题 · 50 题</div>' +
          '<div class="dt-home-title"><span class="dt-theme-ic sm">' + theme.char + '</span><b>' + esc(theme.name) + '</b><span>' + esc(theme.en) + '</span></div>' +
          '<div class="dt-home-sub">今日进度 ' + done + '/' + total + ' · 正确率 ' + (done ? Math.round(right / done * 100) + '%' : '—') + ' · 连续 ' + calcStreak() + ' 天</div>' +
          (doneFlag
            ? '<div class="daily-home-done">今日已完成 ✓ 明日主题：' + esc(nextName) + '</div>'
            : '<div class="dt-home-ops"><span class="dt-home-btn">' + (done ? '继续练习' : '开始今日 ' + total + ' 题') + ' →</span><span class="dt-home-tag">' + esc(modeStr) + '</span></div>') +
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
      '.dt-res-node{flex:1 1 88px;min-width:88px;padding:9px 7px;border-radius:11px;border:1px solid var(--line);background:var(--panel);border-top:3px solid var(--lc,var(--primary2))}',
      '.dt-res-node-hd{display:flex;align-items:center;gap:4px;margin-bottom:5px}',
      '.dt-res-dot{width:7px;height:7px;border-radius:50%;background:var(--lc,var(--primary2));flex-shrink:0}',
      '.dt-res-node-hd b,.dt-res-node-hd span{white-space:nowrap}',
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
      '.dt-mode-panel{padding:13px 16px;border-radius:15px;border:1px solid var(--line);background:var(--panel1);margin-bottom:14px}',
      '.dt-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
      '.dt-mode{display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:9px 11px;border-radius:11px;border:1px solid var(--line2);background:transparent;color:var(--text2);cursor:pointer;text-align:left;transition:all .16s ease}',
      '.dt-mode b{font-size:calc(14px * var(--fs-k));color:var(--text1);font-weight:700}',
      '.dt-mode small{font-size:calc(11.8px * var(--fs-k));color:var(--text3);line-height:1.45}',
      '.dt-mode:hover{border-color:var(--dt-c,var(--primary2))}',
      '.dt-mode.on{border-color:var(--dt-c,var(--primary2));background:color-mix(in srgb,var(--dt-c,var(--primary2)) 10%,transparent);box-shadow:0 4px 14px -8px var(--dt-c,var(--primary2))}',
      '.dt-mode.on b{color:var(--dt-c,var(--primary2))}',
      '.dt-courserow{display:none;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;font-size:calc(13px * var(--fs-k));color:var(--text2)}',
      '.dt-courserow.show{display:flex}',
      '.dt-courserow select{height:34px;padding:0 10px;border-radius:9px;border:1px solid var(--line2);background:var(--panel);color:var(--text1);font-size:calc(13.5px * var(--fs-k));max-width:260px}',
      '.dt-courserow > span{color:var(--text3);font-size:calc(12.5px * var(--fs-k))}',
      '.dt-inline-b{display:inline!important;font-size:inherit!important;margin:0!important;color:var(--text1)}',
      '.dt-rule-warn{display:inline-block;margin-left:4px;color:#e6a23c;font-size:calc(12px * var(--fs-k))}',
      '.dt-pool-hint{color:var(--text3);font-size:calc(12px * var(--fs-k))}',
      '.dt-badge.pool{font-weight:700}',
      '.dt-pool-review{color:#e66b6b;background:rgba(230,107,107,.12);border-color:rgba(230,107,107,.24)}',
      '.dt-pool-weak{color:#18a8b8;background:rgba(24,168,184,.11);border-color:rgba(24,168,184,.22)}',
      '.dt-pool-balanced{color:#5b6cb8;background:rgba(91,108,184,.11);border-color:rgba(91,108,184,.22)}',
      '.daily-page .daily-steps{display:grid;grid-template-columns:repeat(25,minmax(0,1fr));gap:3px;margin-bottom:12px}',
      '.daily-page .daily-step{width:100%;min-width:0;height:6px;border-radius:3px}',
      '.daily-page .daily-step.cur{height:6px;box-shadow:0 0 0 2px color-mix(in srgb,var(--st,var(--primary2)) 26%,transparent)}',
      '.daily-opt.picked{border-color:var(--primary);background:var(--primaryBg)}',
      '.dt-subj-bars{max-height:330px;overflow:auto;padding-right:4px}',
      '.dt-kp-summary{padding:16px;border-radius:15px;border:1px solid var(--line);background:var(--panel1);margin-bottom:14px}',
      '.dt-kp-tags{display:flex;flex-wrap:wrap;gap:7px}',
      '.dt-kp-tag{display:inline-flex;align-items:center;padding:5px 10px;border-radius:99px;border:1px solid color-mix(in srgb,var(--dt-c,var(--primary2)) 30%,var(--line2));background:color-mix(in srgb,var(--dt-c,var(--primary2)) 8%,transparent);color:var(--text1);font-size:calc(13px * var(--fs-k));line-height:1.4;text-decoration:none;transition:all .15s ease}',
      '.dt-kp-tag:hover{border-color:var(--dt-c,var(--primary2));color:var(--dt-c,var(--primary2))}',
      '@media(max-width:900px){.dt-result-grid{grid-template-columns:1fr}.dt-hero-side{flex:1 1 100%;flex-direction:row;flex-wrap:wrap}.dt-progress{flex:1 1 220px}.dt-rule{flex:1 1 280px}}',
      '@media(max-width:640px){.dt-hero{padding:16px 14px;border-radius:16px;gap:14px}.dt-theme-line h2{font-size:calc(24px * var(--fs-k))}.dt-theme-ic{width:36px;height:36px;border-radius:11px;font-size:calc(17px * var(--fs-k))}.dt-chain{gap:5px}.dt-chain-arrow{display:none}.dt-chain-node{padding:5px 7px;flex:1 1 calc(33% - 5px);justify-content:center}.dt-chain-body b{font-size:calc(12px * var(--fs-k))}.dt-chain-mini .dt-chain-node{flex:1 1 auto}.dt-result-chain{gap:7px}.dt-res-node{flex:1 1 calc(50% - 7px);min-width:0}.dt-res-arrow{display:none}.dt-res-desc{min-height:0}.daily-page .daily-q{padding:14px}.daily-page .daily-q-hd{flex-wrap:wrap}.dt-qmeta{margin-left:0;justify-content:flex-start;width:100%}.dt-qchapter{max-width:100%}.dt-finish-hero{padding:16px 14px;border-radius:16px}.dt-home{padding:14px;gap:12px}.dt-home-title b{font-size:calc(17px * var(--fs-k))}.dt-next-theme{margin-left:0;width:100%}}',
      '@media(max-width:640px){.dt-modes{grid-template-columns:1fr}.dt-mode{padding:8px 10px}.daily-page .daily-steps{gap:2px}.dt-finish-stats{gap:18px}.dt-kp-summary{padding:13px}}'
    ].join('');
    document.head.appendChild(css);
  })();

  window.__DT_DEBUG__ = {
    format: FORMAT,
    qn: D_QN,
    modes: MODE_META,
    themes: THEMES,
    layers: LAYERS,
    preview: function(tid, date, mode, course){
      date = date || todayStr();
      var p = buildDailyPack(tid, date, mode, course);
      return {
        themeId: p.themeId,
        practiceMode: p.practiceMode,
        course: p.course,
        themeCount: p.themeCount,
        reviewCount: p.reviewCount,
        poolCounts: p.poolCounts,
        targets: p.targets,
        items: p.items.map(function(x){
          var q = getQ(x.id) || {};
          return { id:x.id, role:x.role, pool:x.pool, layer:x.layer, course:x.course, subject:x.subject, themeHit:x.themeHit, q:(q.q || '').slice(0, 50), chapter:q.chapter || '' };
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
          '<span class="pt-exp-badge">难点精讲</span>' +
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
/* ===== points-deep-v2.js
   难点突破 · 15 篇机制推导式精讲（病理生理学 5 / 药理学 5 / 诊断学 5）
   - 依赖 points-explain-v1.js 提供的 __ptExpCard 卡片渲染与交互
   - 升级已有 acid-base、shock-stage 两条为逐步精讲，并新增 13 条
   - 自动补样式：公式块、对比表、示意图、移动端横向滚动
*/
(function(){
  if (typeof window === 'undefined' || typeof DATA === 'undefined') return;
  if (window.__ptDeepV2Loaded) return;
  window.__ptDeepV2Loaded = true;

  var CSS = "\n.pt-exp-step-bd .tbl-wrap{overflow-x:auto;margin:4px 0 10px;-webkit-overflow-scrolling:touch}\n.pt-exp-step-bd table.tbl{width:100%;border-collapse:collapse;font-size:calc(14px * var(--fs-k));line-height:1.6;min-width:460px}\n.pt-exp-step-bd table.tbl th,.pt-exp-step-bd table.tbl td{border:1px solid var(--line2);padding:7px 9px;text-align:left;vertical-align:top}\n.pt-exp-step-bd table.tbl th{background:var(--primaryBg);color:var(--text);font-weight:800;white-space:nowrap}\n.pt-exp-step-bd table.tbl td b{color:var(--text)}\n.pt-exp-eq{margin:6px 0 10px;padding:11px 13px;border-radius:10px;background:var(--bg2);border:1px solid var(--line);font-size:calc(15px * var(--fs-k));line-height:1.9;color:var(--text);font-weight:700;letter-spacing:.01em;overflow-wrap:anywhere}\n.pt-exp-eq small{display:block;margin-top:3px;font-size:calc(12.8px * var(--fs-k));font-weight:600;color:var(--text3);line-height:1.65}\n.pt-exp-fig{margin:4px 0 10px;padding:9px 9px 7px;border:1px solid var(--line);border-radius:11px;background:var(--panel);overflow:hidden}\n.pt-exp-fig svg{display:block;width:100%;height:auto;max-width:680px;margin:0 auto}\n.pt-exp-fig-cap{margin-top:5px;text-align:center;font-size:calc(12.5px * var(--fs-k));color:var(--text3);line-height:1.6}\n@media (max-width:720px){\n  .pt-exp-step-bd table.tbl{min-width:420px;font-size:calc(13px * var(--fs-k))}\n  .pt-exp-step-bd table.tbl th,.pt-exp-step-bd table.tbl td{padding:6px 7px}\n  .pt-exp-eq{font-size:calc(14px * var(--fs-k));padding:10px 11px}\n}\n";
  var styleEl = document.createElement('style');
  styleEl.id = 'pt-deep-v2-style';
  styleEl.textContent = CSS;
  (document.head || document.documentElement).appendChild(styleEl);

  var ITEMS = [{"id":"pp-hypokalemia-muscle-heart","course":"pathophysio","title":"低钾血症：为什么肌肉“没劲”、心脏却“乱跳”？","chapter":"第七章水、电解质代谢紊乱","section":"第二节 钾代谢紊乱","tb":"教材/教材-enhanced/病理生理学-第10版.html","kw":"低钾血症","lv":3,"tags":["低钾血症","静息电位","U波","补钾原则","钾代谢"],"body":"<p>血钾降低主要通过改变细胞膜电位和心肌电活动，引起骨骼肌、平滑肌兴奋性下降以及心律失常倾向；补钾必须遵守“口服优先、见尿补钾、缓慢稀释、监测心电”的原则。</p>","exp":{"core":"钾的核心任务是“定膜电位”。血钾低，骨骼肌和肠道平滑肌超极化、兴奋性下降，于是<b>没劲、腹胀</b>；心肌对低钾更敏感，自律性升高、传导减慢、复极延长，于是<b>容易心律失常</b>。所以低钾不是简单的“缺一点钾”，而是肌肉和心脏一起被改变。","steps":[{"kicker":"第 1 步 · 先建坐标","short":"钾在哪、谁管排","title":"先搞清楚：钾都藏在哪，谁负责把它排出去？","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">① 分布：98% 在细胞内</div>\n              <p>正常血钾 <b>3.5～5.5 mmol/L</b>。绝大多数钾在细胞内，细胞内外钾浓度差决定了静息电位，所以<b>看血钾不能只看总量，更要看分布</b>。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">② 排泄：肾是主渠道</div>\n              <p>约 90% 的钾从肾排出，肠道占约 10%。肾排钾的特点是<b>“多吃多排、少吃少排、不吃也排”</b>，所以禁食、胃肠减压、腹泻的患者很容易低钾。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-eq\">静息电位近似：<b>E<sub>K</sub> ≈ 59 × log([K⁺]<sub>内</sub> / [K⁺]<sub>外</sub>)</b><small>细胞内钾相对固定，血钾降低 → 比值变大 → 骨骼肌静息电位更负（超极化）</small></div>\n          <div class=\"pt-exp-tip\">记住这条主线：<b>血钾低 → 细胞内外浓度差变大 → 膜电位改变 → 肌肉和心脏的电活动一起出问题。</b></div>"},{"kicker":"第 2 步 · 找原因","short":"钾为什么丢","title":"低钾血症常见三条路：吃得少、丢得多、跑进细胞","html":"\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">摄入不足<span class=\"tagline\">“没进账”</span></div>\n              <p>长期禁食、厌食、静脉只补糖不补钾、消化道梗阻不能进食。肾仍然每天排钾，所以即使一点都不吃，也会持续丢钾。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">丢失过多<span class=\"tagline\">“出得多”</span></div>\n              <p>消化液丢失：<b>呕吐、腹泻、胃肠减压</b>；肾丢失：<b>排钾利尿剂（呋塞米、氢氯噻嗪）、醛固酮增多症、肾小管酸中毒、镁缺失</b>；大量出汗、大面积烧伤。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">细胞外钾转入细胞内<span class=\"tagline\">“换了房间”</span></div>\n              <p><b>碱中毒、胰岛素使用、β 受体激动剂、低钾性周期性麻痹</b>：血钾进入细胞，血钾下降，但体内总钾不一定少。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\"><b>低钾血症 ≠ 体内一定缺钾</b>：分布异常也能让血钾低。反过来，纠正碱中毒、低镁后，补钾才补得进去。</div>"},{"kicker":"第 3 步 · 骨骼肌和肠道","short":"为什么没劲、腹胀","title":"骨骼肌超极化：从“没劲”到“肠麻痹”","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">血钾降低</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">细胞内外钾比值↑</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">静息电位更负（超极化）</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">兴奋性降低</span>\n          </div>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">骨骼肌</div>\n              <p>先出现<b>下肢无力、腱反射减弱</b>，逐渐发展到躯干、上肢；严重时<b>呼吸肌麻痹</b>，需要警惕通气不足。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">平滑肌</div>\n              <p>胃肠道平滑肌兴奋性下降 → <b>腹胀、肠鸣音减弱、麻痹性肠梗阻</b>；膀胱平滑肌受累可尿潴留。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">低钾的肌无力是<b>弛缓性瘫痪</b>，补钾后可改善；如果患者突然呼吸费力，别只想到肺病，要查血钾和心电图。</div>"},{"kicker":"第 4 步 · 心脏","short":"为什么心律失常","title":"心肌对低钾更敏感：自律性升高、复极延长","html":"\n          <p>心肌和骨骼肌不一样：低钾时心肌细胞膜对 K⁺ 的通透性降低，<b>4 期自动除极加快、自律性升高</b>，同时 <b>0 期除极速度下降、传导减慢、复极延长</b>。结果是：容易早搏、心动过速，甚至室颤。</p>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">典型心电图</div>\n              <p><b>T 波低平或倒置、ST 段压低、U 波明显</b>（U 波振幅 &gt; 0.1 mV 或超过同导联 T 波）、QT/QU 间期延长。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">高危情况</div>\n              <p>合并<b>洋地黄中毒</b>、心肌缺血、心衰、低镁血症时，心律失常风险明显增加；严重低钾可致室速、室颤、心脏骤停。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">看到 <b>U 波</b> 要想到低钾；但 U 波也可见于心动过缓、左室肥厚等，要结合血钾和用药判断，不能只看一个波。</div>"},{"kicker":"第 5 步 · 肾与酸碱","short":"多尿与反常酸性尿","title":"肾浓缩功能下降 + 碱中毒倾向：低钾还会“越丢越乱”","html":"\n          <ul class=\"pt-exp-pits\">\n            <li><b>多尿、夜尿、低比重尿</b>：低钾使肾髓质集合管对 ADH 反应性下降，浓缩功能减退，严重时出现肾性尿崩样表现。</li>\n            <li><b>代谢性碱中毒倾向</b>：低钾时 H⁺ 向细胞内转移，肾小管 K⁺-Na⁺ 交换减少、H⁺-Na⁺ 交换增加，泌 H⁺ 增多，出现<b>反常性酸性尿</b>，同时加重碱中毒。</li>\n            <li><b>低镁常与低钾并存</b>：镁缺失使肾小管排钾增加，<b>不补镁，单纯补钾很难纠正</b>。顽固性低钾要查血镁。</li>\n          </ul>\n          <div class=\"pt-exp-tip\">所以低钾的治疗不是“开一瓶氯化钾”就完了：要同时处理原发病、纠正碱中毒、补镁，并反复监测血钾。</div>"},{"kicker":"第 6 步 · 治疗与自测","short":"补钾原则 + 自测","title":"补钾牢记：口服优先、见尿补钾、浓度和速度都要控","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">治原发病</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">口服补钾优先</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">见尿补钾</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">稀释慢滴 + 监测心电</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>低钾不是“缺一点”，是膜电位被改写；补钾不是“快点补”，是慢慢补、边补边看。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>口服优先</span><span>见尿补钾</span><span>浓度≤0.3%</span><span>速度别快</span><span>记得补镁</span></div>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>禁止静脉直接推注氯化钾</b>：血钾骤升可致心脏骤停。静脉补钾一般浓度不超过 <b>0.3%（约 40 mmol/L）</b>，速度不宜过快，需心电和血钾监测。</li>\n            <li><b>“见尿补钾”</b>：尿量过少时先评估肾功能和容量，以免补进去排不出导致高钾。</li>\n            <li><b>补钾不能只看血钾</b>：细胞内外平衡需要时间，血钾正常后仍可能继续向细胞内转移。</li>\n          </ul>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：为什么低钾患者不能直接静脉推注氯化钾？为什么严重低钾只补钾可能补不上来？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>①</b> 直接静推会使血钾瞬间升高，心肌兴奋性和传导性急剧改变，可导致心脏骤停；必须稀释后缓慢静脉滴注并监测。</p>\n              <p><b>②</b> 低钾常合并<b>低镁</b>、碱中毒或醛固酮增多；低镁使肾排钾增加，碱中毒使钾向细胞内转移，不纠正这些因素，补进去的钾会继续丢或转移。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">答题时别只写“会高钾”，要点是“血钾骤升→心脏骤停风险”。</p>\n            </div>\n          </div>"}],"source":"人卫《病理生理学》第10版 · 第七章 水、电解质代谢紊乱（第二节 钾代谢紊乱）"}},{"id":"acid-base","course":"pathophysio","title":"酸碱平衡紊乱——三步判断法","chapter":"第八章酸碱平衡紊乱","section":"第三节 酸碱平衡紊乱常用指标及分类","tb":"教材/教材-enhanced/病理生理学-第10版.html","kw":"酸碱平衡紊乱","lv":3,"tags":["酸碱平衡","三步判断法","代偿公式","阴离子间隙","混合性酸碱紊乱"],"body":"<p>拿到血气先看 pH 定方向，再看 PaCO₂ 与 HCO₃⁻ 谁和 pH 同向定原发，最后用预计代偿公式和 AG 判断代偿、混合性紊乱及代酸类型。</p>","exp":{"core":"酸碱判断不是背四个名字，而是按固定顺序做<b>四件事</b>：<b>看 pH 定方向 → 看谁同向定原发 → 套公式看代偿 → 算 AG 分类型</b>。顺序一乱，就会被“pH 正常”骗过去。","steps":[{"kicker":"第 1 步 · 三个主角","short":"pH、PaCO₂、HCO₃⁻","title":"先认识三个主角：谁管酸，谁管碱？","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">肺管 PaCO₂（呼吸性）</div>\n              <p>PaCO₂ 正常 <b>35～45 mmHg</b>。通气不足 → CO₂ 潴留 → 酸中毒；通气过度 → CO₂ 排出过多 → 碱中毒。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">肾管 HCO₃⁻（代谢性）</div>\n              <p>HCO₃⁻ 正常 <b>22～27 mmol/L</b>。HCO₃⁻ 丢得多或 H⁺ 潴留 → 代谢性酸中毒；HCO₃⁻ 潴留或 H⁺ 丢失 → 代谢性碱中毒。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-eq\">Henderson-Hasselbalch：<b>pH = 6.1 + log [ HCO₃⁻ / (0.03 × PaCO₂) ]</b><br><small>正常 pH 7.35～7.45；分子是“碱”，分母是“酸”，谁大谁让 pH 往哪边走。</small></div>\n          <div class=\"pt-exp-tip\">一句话：<b>PaCO₂ 是呼吸指标，HCO₃⁻ 是代谢指标，pH 是最终结果。</b></div>"},{"kicker":"第 2 步 · 看方向","short":"第一步：pH 定酸还是碱","title":"第一步：看 pH，先定“酸中毒还是碱中毒”","html":"\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">pH &lt; 7.35 → 酸血症<span class=\"tagline\">酸中毒方向</span></div>\n              <p>说明体内酸相对过多或碱相对不足。但要继续看是呼吸性还是代谢性，不能停在“酸中毒”。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">pH &gt; 7.45 → 碱血症<span class=\"tagline\">碱中毒方向</span></div>\n              <p>说明体内碱相对过多或酸相对不足，同样要继续找原发因素。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">pH 7.35～7.45 → 可能是正常，也可能被“掩盖”<span class=\"tagline\">最关键</span></div>\n              <p>可以是<b>完全代偿</b>，也可以是<b>混合性酸碱紊乱</b>互相抵消（如代酸合并呼碱）。<b>pH 正常不等于没有酸碱紊乱</b>。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">看到 pH 正常，先别松口气：立刻看 PaCO₂ 和 HCO₃⁻ 是否都在正常范围，以及二者变化方向是否相反。</div>"},{"kicker":"第 3 步 · 找原发","short":"第二步：谁同向谁原发","title":"第二步：PaCO₂ 和 HCO₃⁻，谁和 pH 同向，谁就是原发","html":"\n          <p>把 pH 的变化方向当成“箭头”，再看哪个指标跟着同方向变化：<b>和 pH 同向的指标就是原发紊乱</b>。</p>\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node hot\">HCO₃⁻↓ + pH↓</span><span class=\"pt-exp-arrow\">→</span><span class=\"pt-exp-node\">代谢性酸中毒</span>\n          </div>\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node hot\">HCO₃⁻↑ + pH↑</span><span class=\"pt-exp-arrow\">→</span><span class=\"pt-exp-node\">代谢性碱中毒</span>\n          </div>\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node hot\">PaCO₂↑ + pH↓</span><span class=\"pt-exp-arrow\">→</span><span class=\"pt-exp-node\">呼吸性酸中毒</span>\n          </div>\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node hot\">PaCO₂↓ + pH↑</span><span class=\"pt-exp-arrow\">→</span><span class=\"pt-exp-node\">呼吸性碱中毒</span>\n          </div>\n          <div class=\"pt-exp-tip\">如果 <b>pH 7.40、PaCO₂ 20、HCO₃⁻ 12</b>：pH 正常，但 PaCO₂ 和 HCO₃⁻ 都明显降低且方向相反，这提示<b>混合性紊乱</b>，不能判成“正常”。</div>"},{"kicker":"第 4 步 · 看代偿","short":"第三步：预计代偿公式","title":"第三步：套预计代偿公式，超出范围就是混合性","html":"\n          <p>单纯性酸碱紊乱时，机体代偿有“限度”和“预计范围”。实测值落在预计范围内 → 符合单纯性（或代偿）；落在范围外 → 合并另一种紊乱。</p>\n          <div class=\"pt-exp-eq\">\n            代谢性酸中毒：<b>PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2</b><small>Winter 公式，最常考</small><br>\n            代谢性碱中毒：<b>ΔPaCO₂ = 0.7 × ΔHCO₃⁻ ± 5</b><br>\n            急性呼吸性酸中毒：<b>ΔHCO₃⁻ = 0.1 × ΔPaCO₂ ± 1.5</b><br>\n            慢性呼吸性酸中毒：<b>ΔHCO₃⁻ = 0.4 × ΔPaCO₂ ± 3</b><br>\n            急性呼吸性碱中毒：<b>ΔHCO₃⁻ = 0.2 × ΔPaCO₂ ± 2.5</b><br>\n            慢性呼吸性碱中毒：<b>ΔHCO₃⁻ = 0.4 × ΔPaCO₂ ± 3</b>\n          </div>\n          <div class=\"pt-exp-tip\"><b>代偿永远不能让 pH 完全回到正常</b>（除非混合性紊乱或接近正常）。如果计算值显示“代偿过头”，要想到混合性酸碱紊乱。</div>"},{"kicker":"第 5 步 · AG","short":"第四步：AG 给代酸分型","title":"第四步：算 AG，把代谢性酸中毒分成“高 AG”和“正常 AG”","html":"\n          <div class=\"pt-exp-eq\"><b>AG = Na⁺ − (Cl⁻ + HCO₃⁻)</b><small>正常约 8～16 mmol/L（不同教材略有差异）</small></div>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">高 AG 代酸（AG &gt; 16）</div>\n              <p>“多了没测到的酸”：<b>乳酸酸中毒、酮症酸中毒、尿毒症、水杨酸/甲醇/乙二醇中毒</b>。口诀：<b>L-K-U-M</b>。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">正常 AG 高氯性代酸</div>\n              <p>“丢了碱、氯来补”：<b>腹泻、肾小管酸中毒、碳酸酐酶抑制剂、大量生理盐水</b>。血氯常升高。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\"><b>潜在 HCO₃⁻ = 实测 HCO₃⁻ + (AG − 16)</b>：如果算出来明显高于正常，提示高 AG 代酸同时合并代谢性碱中毒。低白蛋白时 AG 会被低估，需要校正。</div>"},{"kicker":"第 6 步 · 实战与自测","short":"实战例题 + 自测","title":"把四步串起来：pH 正常，也可能是混合性紊乱","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">看 pH</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">找与 pH 同向的指标</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">预计代偿公式</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">AG + 潜在 HCO₃⁻</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>先定方向，再定原发，再看代偿，最后用 AG 收尾。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>pH 定方向</span><span>同向定原发</span><span>公式抓混合</span><span>AG 分类型</span></div>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>pH 正常 ≠ 没有紊乱</b>：代偿期或混合性紊乱时 pH 可以正常。</li>\n            <li><b>BE 不是判断原发的第一步</b>：先看 pH、PaCO₂、HCO₃⁻，BE 用来辅助看代谢成分。</li>\n            <li><b>代偿公式要带 ± 范围</b>：落在范围内不等于“完全正常”，要结合临床。</li>\n          </ul>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：pH 7.40，PaCO₂ 20 mmHg，HCO₃⁻ 12 mmol/L，Na⁺ 140，Cl⁻ 110。请判断酸碱紊乱类型。</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>① 看 pH：</b>7.40 在正常范围，但不能直接判正常。</p>\n              <p><b>② 找原发：</b>HCO₃⁻ 12 明显降低，提示<b>代谢性酸中毒</b>是原发；PaCO₂ 20 降低是对代酸的呼吸代偿（方向上应该降低）。</p>\n              <p><b>③ 算代偿：</b>预计 PaCO₂ = 1.5×12 + 8 ± 2 = <b>24～28 mmHg</b>；实际 20 mmHg 低于预计下限，说明呼吸代偿“过头”了 → 合并<b>呼吸性碱中毒</b>。</p>\n              <p><b>④ 算 AG：</b>AG = 140 − (110 + 12) = <b>18</b>，升高 → 高 AG 代谢性酸中毒。</p>\n              <p><b>结论：</b>高 AG 代谢性酸中毒合并呼吸性碱中毒。别被 pH 7.40 骗了！</p>\n            </div>\n          </div>"}],"source":"人卫《病理生理学》第10版 · 第八章 酸碱平衡紊乱"}},{"id":"pp-hypoxia-cyanosis","course":"pathophysio","title":"缺氧：为什么缺氧不一定发绀，发绀也不一定缺氧？","chapter":"第十章缺氧","section":"第一节 常用的血氧指标","tb":"教材/教材-enhanced/病理生理学-第10版.html","kw":"发绀","lv":3,"tags":["缺氧","发绀","氧解离曲线","四型缺氧","氧疗"],"body":"<p>缺氧分低张性、血液性、循环性和组织性四型；发绀取决于毛细血管中去氧血红蛋白是否达到 5 g/dL，因此缺氧与发绀可以不一致。</p>","exp":{"core":"缺氧看的是<b>组织能不能拿到足够的氧</b>，发绀看的是<b>毛细血管里有没有足够多的“去氧血红蛋白”（≥5 g/dL）</b>。一个看“运输链断在哪”，一个看“紫不紫”，所以两者可以分离。","steps":[{"kicker":"第 1 步 · 氧运输链","short":"氧从空气到线粒体","title":"氧要走到线粒体，一共要过四关","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">肺通气/换气</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">血红蛋白携氧</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">血液循环运输</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">组织细胞利用</span>\n          </div>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">哪一关断了，就叫哪一型缺氧</div>\n              <p>肺和动脉血氧分压 → <b>低张性缺氧</b>；血红蛋白数量或性质 → <b>血液性缺氧</b>；循环灌注 → <b>循环性缺氧</b>；细胞内利用 → <b>组织性缺氧</b>。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">先看三个血氧指标</div>\n              <p><b>PaO₂</b>（溶解氧）、<b>血氧容量</b>（Hb 能装多少）、<b>血氧含量</b>（实际装了多少）、<b>动-静脉氧差</b>（组织用了多少）。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">记忆：<b>容量看血红蛋白，分压看肺，含量看实际，动-静脉差看组织有没有把氧用掉。</b></div>"},{"kicker":"第 2 步 · 四型对比","short":"四型缺氧的指标","title":"四型缺氧：把血氧指标排成一张表","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>类型</th><th>PaO₂</th><th>血氧容量</th><th>血氧含量</th><th>动-静脉氧差</th><th>发绀</th><th>常见原因</th></tr></thead>\n            <tbody>\n              <tr><td><b>低张性</b></td><td>↓</td><td>正常</td><td>↓</td><td>正常或↓</td><td>明显</td><td>高原、慢阻肺、肺炎、右向左分流</td></tr>\n              <tr><td><b>血液性</b></td><td>正常</td><td>↓或正常</td><td>↓</td><td>正常或↓</td><td>不明显/特殊</td><td>贫血、CO 中毒、高铁血红蛋白血症</td></tr>\n              <tr><td><b>循环性</b></td><td>正常</td><td>正常</td><td>正常</td><td>↑</td><td>可有</td><td>休克、心衰、局部缺血</td></tr>\n              <tr><td><b>组织性</b></td><td>正常</td><td>正常</td><td>正常</td><td>↓</td><td>不明显</td><td>氰化物中毒、严重炎症、线粒体病</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">看表抓关键：<b>PaO₂ 降低 → 低张性；PaO₂ 正常但血氧含量低 → 血液性；PaO₂、含量都正常但动-静脉氧差增大 → 循环性；动-静脉氧差减小 → 组织性。</b></div>"},{"kicker":"第 3 步 · 发绀机制","short":"发绀的 5 g/dL 门槛","title":"发绀不是“缺氧的同义词”：去氧血红蛋白要达到 5 g/dL","html":"\n          <p>毛细血管血液中去氧血红蛋白浓度正常约 2.6 g/dL。当它<b>达到或超过 5 g/dL</b> 时，皮肤和黏膜呈青紫色，称为发绀。</p>\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">重度贫血：缺氧但<strong>不发绀</strong></div>\n              <p>血红蛋白降到 5 g/dL 以下时，即使大部分都变成去氧血红蛋白，总量也达不到 5 g/dL，所以皮肤苍白而不发绀。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">红细胞增多：<strong>发绀但未必缺氧</strong></div>\n              <p>血红蛋白总量多，去氧血红蛋白容易超过 5 g/dL，出现发绀，但动脉血氧分压和氧含量可能正常。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">CO 中毒：<strong>樱桃红，不发绀</strong></div>\n              <p>CO 与 Hb 结合形成 HbCO，血液呈樱桃红色；CO 还使氧解离曲线左移，氧不易释放，组织缺氧严重但发绀不明显。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">高铁血红蛋白血症时血液呈巧克力色/紫绀样，普通吸氧不改善，治疗用<b>亚甲蓝</b>；CO 中毒首选<b>高浓度氧/高压氧</b>。</div>"},{"kicker":"第 4 步 · 氧解离曲线","short":"曲线左移还是右移","title":"氧解离曲线：什么时候 Hb 更“舍不得放氧”？","html":"\n          <p>氧解离曲线描述氧分压与血红蛋白氧饱和度的关系。曲线<b>右移</b>表示 Hb 与氧亲和力下降、<b>更容易放氧</b>；曲线<b>左移</b>表示亲和力升高、<b>更舍不得放氧</b>。</p>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">右移（放氧增加）</div>\n              <p><b>pH↓（酸中毒）、PaCO₂↑、温度↑、2,3-DPG↑</b>——组织代谢旺盛时的环境，正好让氧更容易释放。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">左移（放氧减少）</div>\n              <p><b>pH↑（碱中毒）、PaCO₂↓、温度↓、2,3-DPG↓</b>；CO 中毒、库存血（2,3-DPG 减少）也会左移。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">记忆：<b>“酸、热、高二氧化碳、2,3-DPG 多” → 右移 → 多放氧</b>；反过来左移。</div>"},{"kicker":"第 5 步 · 氧疗选择","short":"不同缺氧怎么给氧","title":"氧疗不是“一吸了之”：不同类型效果不同","html":"\n          <ul class=\"pt-exp-pits\">\n            <li><b>低张性缺氧：</b>吸氧最有效（提高肺泡氧分压）。但<b>慢阻肺伴 CO₂ 潴留</b>者要低流量、低浓度吸氧，避免解除低氧对呼吸中枢的驱动。</li>\n            <li><b>血液性缺氧：</b>贫血要输血/补铁；CO 中毒用高浓度氧或高压氧；高铁血红蛋白用亚甲蓝。</li>\n            <li><b>循环性缺氧：</b>关键是改善灌注（补液、强心、血管活性药），单纯吸氧效果有限。</li>\n            <li><b>组织性缺氧：</b>要解除毒物（如氰化物用羟钴胺/亚硝酸钠-硫代硫酸钠）或治疗原发病，吸氧帮助有限。</li>\n          </ul>\n          <div class=\"pt-exp-tip\">临床别把“发绀”当成唯一标准：<b>贫血、CO 中毒可以很缺氧但不紫；红细胞增多可以很紫但不缺氧。</b></div>"},{"kicker":"第 6 步 · 自测","short":"贫血缺氧为什么不发绀","title":"合上书：两道题检验是否真的懂","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">氧运输四关</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">PaO₂ / 容量 / 含量 / 动-静脉差</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">发绀 = 去氧 Hb ≥ 5 g/dL</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>缺氧看“氧到没到组织”，发绀看“血里紫不紫”，两者不是一回事。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>低张看 PaO₂</span><span>血液看容量</span><span>循环看动静脉差↑</span><span>组织看动静脉差↓</span><span>发绀 5 g/dL</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：重度贫血患者 PaO₂ 正常、SaO₂ 正常，为什么仍然缺氧？为什么可以没有发绀？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>①</b> 贫血时<b>血红蛋白数量减少</b>，血氧容量和血氧含量下降；PaO₂ 和 SaO₂ 可以正常，但每升血携带的氧总量不够，组织仍然缺氧（血液性缺氧）。</p>\n              <p><b>②</b> 发绀取决于毛细血管中去氧血红蛋白是否达到 5 g/dL。重度贫血时去氧血红蛋白总量很难达到 5 g/dL，所以皮肤苍白而不发绀。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">关键句：PaO₂ 正常不代表氧含量正常；SaO₂ 正常也不代表血红蛋白够用。</p>\n            </div>\n          </div>"}],"source":"人卫《病理生理学》第10版 · 第十章 缺氧"}},{"id":"shock-stage","course":"pathophysio","title":"休克：为什么早期血压正常，却可能已经休克？","chapter":"第十三章休克","section":"第二节 分期及发生发展机制","tb":"教材/教材-enhanced/病理生理学-第10版.html","kw":"休克","lv":3,"tags":["休克","微循环","代偿期","脉压差","乳酸"],"body":"<p>休克是有效循环血量减少、组织灌注不足和细胞代谢障碍；代偿期血压可正常，但已出现脉压差缩小、心率增快、尿少、皮肤湿冷等灌注不足表现。</p>","exp":{"core":"休克不是“血压低”的同义词，而是<b>组织灌注不足</b>。血压 = 心输出量 × 外周阻力；早期交感兴奋让外周血管收缩，把血压“撑住”，所以<b>血压正常时休克可能已经在进行</b>。","steps":[{"kicker":"第 1 步 · 本质","short":"休克看灌注不是看血压","title":"先纠正一个误区：休克的核心是“灌注不足”","html":"\n          <div class=\"pt-exp-eq\"><b>血压 ≈ 心输出量 × 外周血管阻力</b><small>血压正常，可能是心输出量下降 + 外周阻力升高“互相抵消”</small></div>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">休克的三要素</div>\n              <p><b>有效循环血量减少</b>、<b>组织灌注不足</b>、<b>细胞缺氧和代谢障碍</b>。三者形成恶性循环。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">早期预警信号</div>\n              <p>心率增快、<b>脉压差缩小</b>、尿量减少、皮肤苍白湿冷、烦躁不安、乳酸升高。这些常出现在血压下降之前。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">临床不要等“血压掉下来”才诊断休克；<b>血压正常 + 乳酸高 + 尿少 + 四肢冷</b>，就要高度警惕代偿期休克。</div>"},{"kicker":"第 2 步 · 代偿期","short":"缺血缺氧期：少灌少流","title":"第一期（代偿期）：交感兴奋，血压还能撑住","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">有效循环血量↓</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">交感-肾上腺髓质兴奋</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">皮肤、肾、腹腔血管收缩</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">心脑血供相对保留</span>\n          </div>\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">微循环：少灌少流、灌少于流</div>\n              <p>毛细血管前阻力升高，毛细血管内静水压下降，组织液回流入血（自身输液），加上肝脾储血释放（自身输血），帮助维持回心血量。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">表现：血压正常或略高，但脉压小</div>\n              <p><b>烦躁、皮肤苍白湿冷、心率快、尿少、脉压差缩小</b>；舒张压因外周收缩而升高，收缩压正常或稍低，所以脉压变小。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">代偿期是“黄金抢救窗口”：此时组织已有缺血，但器官功能尚可逆，及时补液、止血、抗感染可以阻断进展。</div>"},{"kicker":"第 3 步 · 失代偿期","short":"淤血缺氧期：多灌少流","title":"第二期（失代偿期）：酸中毒让血管“前松后紧”","html":"\n          <p>持续缺血导致乳酸酸中毒。酸中毒使<b>毛细血管前括约肌麻痹扩张</b>，而毛细血管后小静脉对酸中毒耐受较强、仍收缩，于是出现<b>“多灌少流、灌大于流”</b>，血液在毛细血管内淤滞。</p>\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">缺血缺氧</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">乳酸↑、酸中毒</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">前括约肌扩张、后阻力仍高</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">血液淤滞、回心血量↓</span>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>血压进行性下降</b>，脉细速，皮肤发绀、花斑，四肢湿冷。</li>\n            <li><b>尿量明显减少甚至无尿</b>，意识由烦躁转为淡漠、嗜睡。</li>\n            <li>毛细血管通透性增加，血浆外渗，血液浓缩、黏度升高，促进 DIC。</li>\n          </ul>\n          <div class=\"pt-exp-tip\">这一期不能只“升压”，要靠<b>扩容 + 纠正酸中毒 + 改善微循环</b>；单纯用缩血管药会把淤血加重。</div>"},{"kicker":"第 4 步 · 衰竭期","short":"难治期：微循环衰竭","title":"第三期（衰竭期）：微血管麻痹、DIC、无复流","html":"\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">微血管麻痹性扩张</div>\n              <p>血管对儿茶酚胺反应性丧失，血压顽固性下降，升压药效果差。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">DIC 与微血栓</div>\n              <p>广泛微血栓形成，消耗凝血因子和血小板；即使恢复灌注，微循环也可能“无复流”。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">多器官功能障碍（MODS）</div>\n              <p>肺、肾、肝、心、脑、肠道相继受累，死亡率高。此期治疗重点是器官支持、控制感染源和纠正凝血。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">休克分期不是“轻、中、重”三个标签，而是<b>微循环从痉挛 → 淤滞 → 麻痹</b>的连续过程。</div>"},{"kicker":"第 5 步 · 监测与治疗","short":"别只看血压","title":"临床监测：血压之外，还要看这些“灌注指标”","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">床旁指标</div>\n              <p><b>尿量</b>（目标 &gt; 30 ml/h）、<b>意识</b>、<b>皮肤温度和花斑</b>、<b>毛细血管再充盈时间</b>、<b>心率/脉压</b>。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">实验室/血流动力学</div>\n              <p><b>乳酸</b>（&gt; 2 mmol/L 提示低灌注）、<b>CVP</b>、<b>ScvO₂</b>、血气、肾功能、凝血。乳酸清除率比单次乳酸更有意义。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">病因治疗</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">扩容（晶体液为主）</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">去甲肾上腺素维持 MAP ≥ 65</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">器官支持</span>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>过敏性休克</b>首选<b>肾上腺素肌注</b>，不是先慢慢补液。</li>\n            <li><b>心源性休克</b>补液要谨慎，避免加重肺水肿；需病因再灌注和机械循环支持评估。</li>\n            <li><b>感染性休克</b>：1 小时内抗生素 + 血培养 + 液体复苏 + 必要时去甲肾上腺素，并控制感染源。</li>\n          </ul>"},{"kicker":"第 6 步 · 自测","short":"为什么脉压差会变小","title":"合上书：用一条链复述休克全过程","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">有效循环血量↓</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">代偿期：少灌少流</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">失代偿期：多灌少流、淤血</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">衰竭期：麻痹、DIC、MODS</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>血压正常不代表没休克；休克的关键是组织“灌不到、用不上氧”。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>早期：血压正常脉压小</span><span>中期：血压下降尿更少</span><span>晚期：顽固低血压 + MODS</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-btn-wrap\"><div class=\"pt-exp-quiz-q\">自测：为什么休克代偿期血压可以正常，但脉压差会缩小？</div></div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>①</b> 交感兴奋使外周小动脉收缩，<b>舒张压升高</b>；</p>\n              <p><b>②</b> 回心血量减少、心输出量下降，<b>收缩压正常或略低</b>；</p>\n              <p><b>③</b> 收缩压与舒张压的差值变小，所以<b>脉压差缩小</b>，同时伴心率增快、皮肤湿冷、尿少等灌注不足表现。</p>\n            </div>\n          </div>"}],"source":"人卫《病理生理学》第10版 · 第十三章 休克"}},{"id":"pp-fever-setpoint","course":"pathophysio","title":"发热：为什么体温上升期会寒战，退热期又大汗？","chapter":"第十一章发热","section":"第二节 发热的时相与热型","tb":"教材/教材-enhanced/病理生理学-第10版.html","kw":"发热","lv":2,"tags":["发热","体温调定点","寒战","热型","过热"],"body":"<p>发热是致热原使下丘脑体温调定点上移，机体主动调节使体温升高；上升期产热大于散热（畏寒、寒战），下降期散热大于产热（大量出汗）。</p>","exp":{"core":"发热不是“体温自己乱升”，而是<b>体温调定点被调高了</b>。机体把新的更高温度当成“正常”，于是先<b>产热、保暖</b>把体温升上去；等病因控制、调定点回落，再<b>出汗散热</b>把体温降下来。","steps":[{"kicker":"第 1 步 · 发热 vs 过热","short":"调定点上移还是没动","title":"先分清：发热是“调定点上移”，过热是“调定点没动”","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">发热（fever）</div>\n              <p>有致热原 → 体温调节中枢<b>调定点上移</b> → 机体主动产热、减少散热 → 体温升高。退热药通过下调调定点起作用。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">过热（hyperthermia）</div>\n              <p><b>调定点正常</b>，但散热障碍或产热过多（中暑、甲亢危象、恶性高热、阿托品中毒）→ 体温被动升高。解热药无效，要物理降温/治病因。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">发热激活物</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">单核/巨噬细胞</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">内生致热原 EP</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">PGE₂、cAMP</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">调定点上移</span>\n          </div>\n          <div class=\"pt-exp-tip\">常见内生致热原：<b>IL-1、IL-6、TNF-α、干扰素</b>；它们作用于下丘脑视前区-前下丘脑（POAH），通过 PGE₂ 升高调定点。</div>"},{"kicker":"第 2 步 · 上升期","short":"为什么畏寒寒战","title":"体温上升期：现体温低于新调定点，机体以为“太冷”","html":"\n          <p>调定点突然上移后，原本 37℃ 的血液现在被中枢判定为“低于目标温度”。机体启动<b>升温反应</b>：</p>\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">减少散热<span class=\"tagline\">皮肤血管收缩</span></div>\n              <p>皮肤血管收缩 → 皮肤苍白、四肢发凉；汗腺分泌减少 → 皮肤干燥；立毛肌收缩 → <b>鸡皮疙瘩</b>。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">增加产热<span class=\"tagline\">寒战</span></div>\n              <p>骨骼肌不自主节律性收缩 → <b>寒战</b>，产热明显增加；同时代谢率升高、心率呼吸加快。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">主观感觉<span class=\"tagline\">畏寒</span></div>\n              <p>皮肤温度下降刺激冷感受器，患者自觉<b>发冷、想盖被子</b>；此时体温其实正在上升。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">所以“打寒战”不是病情在降温，而是<b>体温正在往上冲</b>。此时不要急着用强效退热药掩盖病情，先测体温、找感染灶。</div>"},{"kicker":"第 3 步 · 高热持续期","short":"产热≈散热","title":"高热持续期：体温到了新调定点，产热和散热重新平衡","html":"\n          <p>体温升到新的调定点水平后，产热与散热在高水平上达到平衡：<b>皮肤血管由收缩转为扩张</b>，皮肤潮红、灼热、干燥；呼吸和心率加快；患者自觉发热、头痛、乏力。</p>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">此时的特点</div>\n              <p>体温维持在较高水平，寒战停止；如果致热原持续存在，高热可持续数天。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">常见热型</div>\n              <p><b>稽留热</b>：体温持续 39～40℃ 以上，24 小时波动 &lt; 1℃（大叶性肺炎、伤寒高热期）。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">高热持续期重点防<b>脱水和惊厥</b>（儿童），物理降温可选温水擦浴，退热药按指征使用。</div>"},{"kicker":"第 4 步 · 下降期","short":"为什么大汗淋漓","title":"体温下降期：调定点回落，机体开始“散热”","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">病因控制/退热药</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">调定点回落</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">现体温高于调定点</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">出汗、皮肤血管扩张</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">散热 &gt; 产热</span>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>大汗淋漓</b>：汗液蒸发带走大量热量，体温迅速下降；要注意补液，老年人/心功能不全者警惕虚脱和低血压。</li>\n            <li><b>骤退 vs 渐退</b>：数小时内降至正常为骤退（如大叶性肺炎）；数日内逐渐降至正常为渐退（如伤寒）。</li>\n            <li>退热期大量出汗后，体温可能低于正常，伴乏力、脉搏细弱，这就是“虚脱”。</li>\n          </ul>"},{"kicker":"第 5 步 · 热型","short":"常见热型速记","title":"热型是诊断线索，但会被抗生素/激素改变","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>热型</th><th>特点</th><th>常见疾病</th></tr></thead>\n            <tbody>\n              <tr><td><b>稽留热</b></td><td>持续 39～40℃ 以上，24h 波动 &lt; 1℃</td><td>大叶性肺炎、伤寒高热期</td></tr>\n              <tr><td><b>弛张热</b></td><td>体温 &gt; 39℃，24h 波动 &gt; 2℃，最低仍高于正常</td><td>败血症、风湿热、重症肺结核</td></tr>\n              <tr><td><b>间歇热</b></td><td>高热与无热期交替，无热期可持续 1 天至数天</td><td>疟疾、急性肾盂肾炎</td></tr>\n              <tr><td><b>波状热</b></td><td>体温逐渐升高再逐渐下降，反复如波浪</td><td>布鲁菌病</td></tr>\n              <tr><td><b>回归热</b></td><td>高热期与无热期各持续数天，交替出现</td><td>回归热、霍奇金淋巴瘤</td></tr>\n              <tr><td><b>不规则热</b></td><td>发热无规律</td><td>流感、肿瘤、感染性心内膜炎</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">老年人、免疫功能低下者感染时可能<b>不发热</b>；用了抗生素、糖皮质激素或解热药后热型也会不典型，不能只靠热型诊断。</div>"},{"kicker":"第 6 步 · 处理与自测","short":"发热不是敌人 + 自测","title":"发热处理：对因第一，退热看时机和人群","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">上升期：产热&gt;散热</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">高热期：产热≈散热</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">下降期：散热&gt;产热</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>寒战是“升温”，出汗是“降温”；发热是调定点上移，过热是调定点没动。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>上升期：畏寒、苍白、寒战</span><span>高热期：潮红、灼热、无汗</span><span>下降期：大汗、皮肤温暖</span></div>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>发热是防御反应</b>：中等程度发热可增强免疫，不要一有热就强行压到正常。</li>\n            <li><b>对因治疗优先</b>：感染要抗感染、引流；结缔组织病/肿瘤按病因处理。</li>\n            <li><b>退热指征</b>：体温 &gt; 38.5℃ 或明显不适、儿童有惊厥史、高热持续；退热药不要叠加使用，避免大汗虚脱。</li>\n            <li><b>禁用大剂量糖皮质激素退热</b>：会掩盖病情、诱发感染扩散。</li>\n          </ul>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：为什么发热上升期患者皮肤苍白、畏寒、寒战，而退热期却大汗淋漓？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>上升期：</b>调定点上移，现体温低于新调定点 → 皮肤血管收缩减少散热、立毛肌收缩；骨骼肌寒战增加产热 → 皮肤苍白、畏寒、寒战，产热 &gt; 散热。</p>\n              <p><b>退热期：</b>调定点回落，现体温高于新调定点 → 皮肤血管扩张、汗腺分泌大增 → 出汗，散热 &gt; 产热，体温下降。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">核心只有四个字：调定点上下移动。</p>\n            </div>\n          </div>"}],"source":"人卫《病理生理学》第10版 · 第十一章 发热"}},{"id":"ph-affinity-efficacy","course":"pharmacology","title":"药物效应动力学：亲和力大 ≠ 效应强，量效曲线怎么读？","chapter":"第三章药物效应动力学","section":"第二节 药物的治疗效果","tb":"教材/教材-enhanced/药理学-第10版.html","kw":"亲和力","lv":3,"tags":["亲和力","内在活性","量效曲线","效价强度","竞争性拮抗"],"body":"<p>亲和力决定药物与受体结合的难易，内在活性决定结合后能产生多大效应；效价强度看曲线左右位置，最大效应看曲线高度。</p>","exp":{"core":"药物和受体打交道分两步：<b>先结合，再激活</b>。亲和力管“能不能结合、结合多牢”，内在活性管“结合后能不能把受体打开”。所以<b>亲和力大只代表“贴得紧”，不代表“效应强”</b>。","steps":[{"kicker":"第 1 步 · 两步走","short":"结合 + 激活","title":"药物-受体相互作用：先结合，再激活","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">药物</span><span class=\"pt-exp-arrow\">＋</span>\n            <span class=\"pt-exp-node\">受体</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">结合（亲和力）</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">构象改变/激活（内在活性）</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">产生效应</span>\n          </div>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">亲和力（affinity）</div>\n              <p>药物与受体结合的亲和程度，常用 <b>K<sub>D</sub></b> 或 <b>pD₂ = −logK<sub>D</sub></b> 表示。<b>K<sub>D</sub> 越小 / pD₂ 越大，亲和力越高</b>。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">内在活性（α）</div>\n              <p>药物与受体结合后激动受体的能力，决定最大效应 <b>E<sub>max</sub></b>。<b>0 ≤ α ≤ 1</b>。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">一句话：<b>亲和力决定“结合多少”，内在活性决定“结合后干多少活”。</b></div>"},{"kicker":"第 2 步 · 三类药","short":"激动、部分激动、拮抗","title":"按内在活性分三类：完全激动、部分激动、拮抗","html":"\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">完全激动药<span class=\"tagline\">α = 1</span></div>\n              <p>亲和力高、内在活性强，能产生最大效应。例如肾上腺素激动 β 受体、吗啡激动 μ 阿片受体。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">部分激动药<span class=\"tagline\">0 &lt; α &lt; 1</span></div>\n              <p>有亲和力，但内在活性较弱，单独用时最大效应低于完全激动药；当完全激动药存在时，反而会<b>占据受体、削弱完全激动药的作用</b>（部分拮抗）。如吲哚洛尔对 β 受体。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">拮抗药<span class=\"tagline\">α = 0</span></div>\n              <p>有亲和力、无内在活性，本身不产生效应，但占据受体后阻止激动药结合。分为<b>竞争性</b>和<b>非竞争性</b>拮抗。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">部分激动药不是“弱一点的激动药”这么简单：<b>完全激动药多时它可能帮倒忙</b>，临床上要特别注意。</div>"},{"kicker":"第 3 步 · 读量效曲线","short":"效价看左右，效能看高低","title":"量效曲线：位置看效价强度，高度看最大效应","html":"\n          <p>以对数剂量为横坐标、效应为纵坐标，得到一条 S 形曲线。读图记住两句话：</p>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">效价强度（potency）</div>\n              <p>看曲线<b>左右位置</b>：达到相同效应所需剂量越小，曲线越靠左，效价强度越高（EC₅₀ 越小）。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">最大效应 / 效能（efficacy）</div>\n              <p>看曲线<b>最高点</b>：E<sub>max</sub> 越大，效能越高。它由内在活性决定，和剂量加多大无关。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-eq\">效价强度 ↑ ＝ 曲线左移（EC₅₀↓）　｜　效能 ↑ ＝ 曲线更高（E<sub>max</sub>↑）</div>\n          <div class=\"pt-exp-tip\">临床选药更看重<b>效能</b>：如果 A 药效价强但最大效应低，遇到需要强效的场合，加量也达不到 B 药的效果。</div>"},{"kicker":"第 4 步 · 拮抗类型","short":"竞争性 vs 非竞争性","title":"两条拮抗曲线：一个“右移不降高”，一个“右移又降高”","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>类型</th><th>量效曲线变化</th><th>能否被增加激动药克服</th><th>机制</th></tr></thead>\n            <tbody>\n              <tr><td><b>竞争性拮抗药</b></td><td>平行右移，<b>E<sub>max</sub> 不变</b></td><td><b>能</b>（增加激动药浓度可恢复）</td><td>与激动药争夺同一受体结合位点，可逆</td></tr>\n              <tr><td><b>非竞争性拮抗药</b></td><td>右移且 <b>E<sub>max</sub> 下降</b></td><td><b>不能</b></td><td>结合于别构位点或不可逆结合，降低激动药最大效应</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">例子：<b>阿托品</b>竞争性阻断 M 受体（增加 ACh 可克服）；<b>酚苄明</b>与 α 受体形成共价键，属非竞争性/不可逆拮抗。</div>"},{"kicker":"第 5 步 · 治疗指数","short":"TI 与安全范围","title":"治疗指数越大越安全？别把“指数”当绝对安全","html":"\n          <div class=\"pt-exp-eq\"><b>治疗指数（TI）= LD₅₀ / ED₅₀</b><small>数值越大，一般越安全</small></div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>TI 只反映半数致死与半数有效的关系</b>，不能反映个体差异和致死曲线的斜率；两条曲线平行时 TI 才有较好参考价值。</li>\n            <li><b>安全范围</b>：最小有效量与最小中毒量之间的距离；地高辛、华法林、锂盐等安全范围窄，需要治疗药物监测（TDM）。</li>\n            <li><b>效能强的药不一定更安全</b>：E<sub>max</sub> 高往往也意味着过量时风险更大。</li>\n          </ul>\n          <div class=\"pt-exp-tip\">记：<b>效价看“要多少”，效能看“最多能多强”，TI 看“离中毒有多远”。</b></div>"},{"kicker":"第 6 步 · 自测","short":"两药怎么选","title":"合上书：用效价和效能做临床选择","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">亲和力 → 结合</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">内在活性 → 效能</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">EC₅₀ → 效价</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">TI / 安全范围</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>亲和力管“贴不贴”，内在活性管“动不动”，效价管“用多少”，效能管“最多多强”。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>K_D 小 → 亲和力大</span><span>α 大 → 效能高</span><span>曲线左 → 效价强</span><span>竞争右移不降高</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：A 药 EC₅₀ 小但 E<sub>max</sub> 低，B 药 EC₅₀ 大但 E<sub>max</sub> 高。临床需要“最大效应”时选谁？需要“小剂量就起效”时选谁？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>①</b> 需要最大效应选 <b>B 药</b>：E<sub>max</sub> 高说明效能强，加大剂量可以达到更高效应。</p>\n              <p><b>②</b> 需要小剂量起效选 <b>A 药</b>：EC₅₀ 小、曲线靠左，效价强度高；但它的最大效应有限，不能靠加量突破。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">别把“效价强”当成“疗效好”，两者不是同一维度。</p>\n            </div>\n          </div>"}],"source":"人卫《药理学》第10版 · 第三章 药物效应动力学"}},{"id":"ph-pk-half-life","course":"pharmacology","title":"药动学：半衰期、清除率、表观分布容积到底怎么用？","chapter":"第二章药物代谢动力学","section":"第三节 药动学模型及其参数的计算","tb":"教材/教材-enhanced/药理学-第10版.html","kw":"半衰期","lv":3,"tags":["半衰期","表观分布容积","清除率","稳态血药浓度","负荷剂量"],"body":"<p>半衰期决定达稳态和消除的时间，表观分布容积决定负荷剂量，清除率决定维持剂量；三者把药动学参数和临床给药方案连在一起。</p>","exp":{"core":"把药动学想成“往水池里放水”：<b>Vd 是水池有多大</b>（决定要先倒多少才能到目标浓度），<b>CL 是排水口有多粗</b>（决定每分钟要补多少），<b>t½ 是水位变化一半要多久</b>（决定多久能稳定）。","steps":[{"kicker":"第 1 步 · 一级动力学","short":"恒比消除与半衰期","title":"一级动力学：药物按“固定比例”消除","html":"\n          <div class=\"pt-exp-eq\"><b>t½ = 0.693 / k</b><small>k 为消除速率常数；一级动力学下 t½ 与剂量无关</small></div>\n          <ul class=\"pt-exp-pits\">\n            <li>一次给药后，经过 <b>1 个 t½</b> 剩 50%，<b>2 个</b> 剩 25%，<b>3 个</b> 剩 12.5%，<b>5 个</b> 剩约 3%（即约 97% 已消除）。</li>\n            <li>恒速静脉滴注或规律口服，血药浓度经过 <b>约 5 个 t½</b> 达到稳态（96.9%）。</li>\n            <li>达到稳态所需时间只取决于 t½，<b>与给药剂量、给药间隔无关</b>。</li>\n          </ul>\n          <div class=\"pt-exp-tip\">所以：t½ 长的药，达稳态慢、停药后也消得慢；t½ 短的药，起效快但需要频繁给药或缓释制剂。</div>"},{"kicker":"第 2 步 · Vd","short":"表观分布容积是什么","title":"表观分布容积 Vd：不是“身体的真实水量”","html":"\n          <div class=\"pt-exp-eq\"><b>Vd = 给药剂量 D / 初始血药浓度 C₀</b><small>单位 L 或 L/kg；是“看起来分布到多大体积”</small></div>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">Vd 小</div>\n              <p>药物主要留在血浆（与血浆蛋白结合高、水溶性大），如华法林、肝素。血药浓度对剂量变化敏感。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">Vd 大</div>\n              <p>药物广泛分布到组织/脂肪（亲脂、组织亲和力高），如氯喹、地高辛、胺碘酮。血药浓度不一定高，但组织储量大。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\"><b>Vd 用来算负荷剂量</b>：想要快速达到目标浓度，先给“填满水池”的剂量；但 Vd 大不代表药在靶部位一定有效。</div>"},{"kicker":"第 3 步 · CL","short":"清除率决定维持量","title":"清除率 CL：单位时间能把多少血浆里的药清掉","html":"\n          <div class=\"pt-exp-eq\"><b>CL = k × Vd</b><small>单位 L/h 或 L/(h·kg)</small><br><b>稳态平均浓度 Css = F × 剂量 / (CL × 给药间隔 τ)</b></div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>CL 决定维持剂量</b>：CL 下降（肝功能/肾功能不全、老年人）→ 相同剂量下 Css 升高 → 需要减量或延长间隔。</li>\n            <li><b>CL 高</b>（如某些经肝酶诱导的药物）→ 血药浓度偏低，可能需要加量，但先看疗效和 TDM。</li>\n            <li>肝清除为主看肝功能/首过效应；肾清除为主按肌酐清除率调整。</li>\n          </ul>\n          <div class=\"pt-exp-tip\">口诀：<b>Vd 管负荷，CL 管维持，t½ 管时间</b>。</div>"},{"kicker":"第 4 步 · 生物利用度","short":"F 与首过效应","title":"生物利用度 F：口服到底有多少进了体循环？","html":"\n          <div class=\"pt-exp-eq\"><b>F = AUC<sub>口服</sub> / AUC<sub>静脉</sub> × 100%</b><small>反映进入体循环的分数</small></div>\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">口服</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">胃肠道吸收</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">门静脉首过消除</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">进入体循环</span>\n          </div>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">首过效应强的药</div>\n              <p>硝酸甘油、普萘洛尔、利多卡因（口服 F 低）→ 需舌下、静脉或其他途径给药。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">F 高</div>\n              <p>地西泮、磺胺类等口服吸收较完全；但食物、胃排空、肠蠕动也会影响 F。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">口服剂量换算：<b>口服剂量 = 静脉剂量 / F</b>；F 越低，口服需要越大剂量才能达到相同血药浓度。</div>"},{"kicker":"第 5 步 · 给药方案","short":"负荷量、维持量","title":"把公式放到临床：负荷剂量与维持剂量","html":"\n          <div class=\"pt-exp-eq\">\n            <b>负荷剂量 = Vd × 目标浓度 C</b><br>\n            <b>维持剂量 = CL × 目标浓度 × 给药间隔 τ</b><small>（口服还需除以 F）</small>\n          </div>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">什么时候需要负荷剂量？</div>\n              <p>半衰期长、需要迅速起效（抗菌药重症、抗心律失常、抗癫痫、洋地黄等）；但负荷剂量容易过量，需按体重/肾功能评估。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">什么时候只需维持？</div>\n              <p>t½ 短、按固定间隔给药很快达稳态，如青霉素类；或治疗窗宽、无需快速起效。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">调整剂量前先问：<b>是“没到稳态/首剂不够”（看 Vd），还是“维持量不对”（看 CL）？</b></div>"},{"kicker":"第 6 步 · 自测","short":"半衰期怎么用","title":"合上书：用一道计算题把参数串起来","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">t½ → 消除/达稳态时间</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">Vd → 负荷剂量</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">CL → 维持剂量</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">F → 口服换算</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>Vd 决定“先给多少”，CL 决定“以后给多少”，t½ 决定“多久才稳”。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>5 个 t½ 到稳态</span><span>Vd 管负荷</span><span>CL 管维持</span><span>F 管口服</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：某药 t½ = 8 h，Vd = 40 L，目标稳态血药浓度 2 mg/L。负荷剂量是多少？若患者肾功能明显下降，维持剂量应怎么调？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>① 负荷剂量：</b>Vd × 目标浓度 = 40 L × 2 mg/L = <b>80 mg</b>（静脉/生物利用度 1 时）。</p>\n              <p><b>② 维持剂量：</b>先算 k = 0.693 / 8 ≈ 0.0866 h⁻¹，CL = k × Vd ≈ 0.0866 × 40 ≈ <b>3.46 L/h</b>；维持速率 = CL × C = 3.46 × 2 ≈ <b>6.9 mg/h</b>。</p>\n              <p><b>③ 肾功能下降：</b>如果该药主要经肾清除，CL 下降 → <b>维持剂量需减少或给药间隔延长</b>，同时监测血药浓度和肾功能；负荷剂量主要看 Vd，初期不一定按比例减。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">关键区别：负荷看 Vd，维持看 CL。</p>\n            </div>\n          </div>"}],"source":"人卫《药理学》第10版 · 第二章 药物代谢动力学"}},{"id":"ph-atropine-organophosphate","course":"pharmacology","title":"传出神经系统：阿托品为什么既能救有机磷中毒，又会口干散瞳？","chapter":"第七章抗胆碱酯酶药和胆碱酯酶复活药","section":"第二节 有机磷酸酯类中毒及胆碱酯酶复活药","tb":"教材/教材-enhanced/药理学-第10版.html","kw":"阿托品","lv":3,"tags":["阿托品","有机磷中毒","M受体","胆碱酯酶复活药","阿托品化"],"body":"<p>有机磷抑制胆碱酯酶使 ACh 蓄积；阿托品竞争性阻断 M 受体，缓解 M 样症状，但不能复活胆碱酯酶、也不能解决 N 样肌颤，需要联合胆碱酯酶复活药。</p>","exp":{"core":"有机磷中毒是<b>乙酰胆碱（ACh）在全身“堆积”</b>，同时刺激 M 受体和 N 受体。阿托品的作用只有一句话：<b>把 M 受体先堵住</b>，所以它能止汗、止涎、扩瞳、加快心率；但它<b>堵不住 N 受体</b>，也不能把被抑制的胆碱酯酶救活——那要靠胆碱酯酶复活药。","steps":[{"kicker":"第 1 步 · 先搭框架","short":"M 受体和 N 受体","title":"先把传出神经的“两个受体”分清楚","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">M 受体（毒蕈碱型）</div>\n              <p>副交感节后纤维支配的效应器：<b>心脏、平滑肌、腺体、瞳孔括约肌</b>。M 兴奋 → 心率慢、支气管痉挛、胃肠蠕动、腺体分泌、瞳孔缩小。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">N 受体（烟碱型）</div>\n              <p><b>N₁</b>：神经节、肾上腺髓质；<b>N₂</b>：神经肌肉接头。N₂ 兴奋 → 骨骼肌收缩；过度兴奋 → 肌束颤动，随后麻痹。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">有机磷</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">抑制 AChE</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">ACh 堆积</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">M 样 + N 样 + 中枢</span>\n          </div>\n          <div class=\"pt-exp-tip\">正常时 AChE 迅速水解 ACh；有机磷与 AChE 结合后使其失活，ACh 不能分解，才出现全身中毒。</div>"},{"kicker":"第 2 步 · 中毒表现","short":"M 样、N 样、中枢","title":"有机磷中毒：三组症状，别只盯着“瞳孔小”","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>组别</th><th>表现</th><th>记忆</th></tr></thead>\n            <tbody>\n              <tr><td><b>M 样</b></td><td>瞳孔缩小、流涎、流泪、大汗、支气管分泌物增多/痉挛、腹痛腹泻、恶心呕吐、心动过缓、尿失禁</td><td><b>“湿、缩、慢”</b></td></tr>\n              <tr><td><b>N 样</b></td><td>肌束颤动（眼睑、面部、全身）、肌无力、呼吸肌麻痹</td><td><b>“颤、瘫”</b></td></tr>\n              <tr><td><b>中枢</b></td><td>头晕、烦躁、谵妄、抽搐、昏迷、呼吸中枢抑制</td><td>先兴奋后抑制</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">呼出气/呕吐物有<b>大蒜味</b>；全血胆碱酯酶活性下降可辅助诊断。N 样症状（肌颤、呼吸肌麻痹）是病死的主要原因之一。</div>"},{"kicker":"第 3 步 · 阿托品作用","short":"只阻断 M 受体","title":"阿托品：竞争性阻断 M 受体，能解什么、不能解什么？","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">能缓解（M 样）</div>\n              <p><b>减少腺体分泌</b>（流涎、出汗、支气管分泌物）、<b>松弛支气管平滑肌</b>、<b>解除胃肠痉挛</b>、<b>扩大瞳孔</b>、<b>加快心率</b>。所以它能防窒息、防肺水肿。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">不能解决</div>\n              <p><b>N 样肌束颤动、呼吸肌麻痹</b>（需胆碱酯酶复活药 + 机械通气）；<b>中枢症状</b>（需复活药等）；<b>不能复活 AChE</b>。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">所以中重度有机磷中毒的标准抢救是：<b>清除毒物 + 阿托品 + 胆碱酯酶复活药（氯解磷定/碘解磷定）+ 呼吸支持</b>，不是单打阿托品。</div>"},{"kicker":"第 4 步 · 阿托品化","short":"阿托品化与中毒","title":"阿托品化 vs 阿托品中毒：一字之差，方向相反","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th></th><th>阿托品化（治疗目标）</th><th>阿托品中毒（过量）</th></tr></thead>\n            <tbody>\n              <tr><td>瞳孔</td><td>扩大</td><td>明显扩大、对光反射迟钝/消失</td></tr>\n              <tr><td>腺体</td><td>口干、皮肤干燥、无汗</td><td>极度口干，但可伴高热</td></tr>\n              <tr><td>面色</td><td>面部潮红</td><td>潮红、皮肤灼热</td></tr>\n              <tr><td>心率</td><td>心率增快（约 90～100 次/分）</td><td>明显心动过速</td></tr>\n              <tr><td>肺</td><td>肺部湿啰音减少或消失</td><td>呼吸浅快/呼吸衰竭</td></tr>\n              <tr><td>精神</td><td>安静或轻度烦躁</td><td>谵妄、幻觉、惊厥、昏迷</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">用药原则：<b>早期、足量、反复、维持</b>，根据症状调整；一旦出现高热、抽搐、严重心动过速，要警惕阿托品过量并减量/停药。<b>青光眼、前列腺肥大</b>者慎用。</div>"},{"kicker":"第 5 步 · 胆碱酯酶复活药","short":"解磷定怎么用","title":"胆碱酯酶复活药：把被有机磷“占住”的酶抢回来","html":"\n          <p>氯解磷定、碘解磷定能与有机磷结合的胆碱酯酶结合，使酶恢复活性；它们对<b>N 样肌颤、呼吸肌麻痹</b>和中枢症状有效，与阿托品互补。</p>\n          <ul class=\"pt-exp-pits\">\n            <li><b>越早用越好</b>：酶“老化”后（有机磷与酶结合一段时间后）复活药疗效下降；重度中毒应尽早足量。</li>\n            <li>需要与阿托品联合，不能替代阿托品；对乐果、敌敌畏等疗效可能较差。</li>\n            <li>过量可抑制胆碱酯酶、引起神经肌肉阻滞，需按病情和酶活性调整。</li>\n          </ul>\n          <div class=\"pt-exp-tip\">记忆：<b>阿托品管“M 样”，解磷定管“N 样 + 复活酶”</b>，两个一起用才是完整解毒。</div>"},{"kicker":"第 6 步 · 自测","short":"为什么口干散瞳","title":"合上书：阿托品的“正作用”就是“副作用”","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">有机磷 → AChE↓</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">ACh↑ → M 样 + N 样</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">阿托品阻断 M</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">解磷定复活 AChE</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>阿托品把 M 受体“堵上”，所以腺体不分泌、瞳孔散大、心率加快；这些既是解毒作用，也是过量时的副作用。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>M 样：湿、缩、慢</span><span>N 样：颤、瘫</span><span>阿托品化：干、红、快</span><span>解磷定：复活酶、管肌颤</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：有机磷中毒患者出现全身肌束颤动、呼吸肌麻痹，单用阿托品够吗？为什么阿托品会让患者口干、散瞳、怕光？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>①</b> 不够。肌束颤动和呼吸肌麻痹是 <b>N 样症状</b>，阿托品只阻断 M 受体，对 N 受体无效；需要<b>胆碱酯酶复活药</b>并做好机械通气。</p>\n              <p><b>②</b> 阿托品阻断腺体 M 受体 → 唾液分泌减少 → <b>口干</b>；阻断瞳孔括约肌 M 受体 → 瞳孔散大、睫状肌麻痹 → <b>散瞳、畏光、调节麻痹</b>。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">阿托品的所有作用都能用“阻断 M 受体”解释，不需要死记。</p>\n            </div>\n          </div>"}],"source":"人卫《药理学》第10版 · 第七章 抗胆碱酯酶药和胆碱酯酶复活药"}},{"id":"ph-nitroglycerin-angina","course":"pharmacology","title":"抗心绞痛：硝酸甘油为什么舌下含服，还会头痛？β 阻滞剂为何要联用？","chapter":"第二十七章抗心绞痛药","section":"第二节 硝酸酯类","tb":"教材/教材-enhanced/药理学-第10版.html","kw":"硝酸甘油","lv":3,"tags":["硝酸甘油","心绞痛","一氧化氮","β受体阻滞剂","首过效应"],"body":"<p>硝酸甘油释放 NO 舒张血管，主要降低前负荷和心肌耗氧量；舌下含服避免首过效应；β 受体阻滞剂与硝酸酯互补，但硝酸酯禁与 PDE5 抑制剂合用。</p>","exp":{"core":"心绞痛是<b>心肌耗氧和供氧不平衡</b>。硝酸甘油的主线是<b>扩静脉 → 回心血量减少 → 前负荷下降 → 室壁张力下降 → 耗氧减少</b>；同时扩张冠脉改善缺血区供血。β 阻滞剂则<b>减慢心率、减弱收缩力</b>，两者从不同方向一起降低耗氧。","steps":[{"kicker":"第 1 步 · 心绞痛的本质","short":"耗氧三要素","title":"先看心肌耗氧由什么决定","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">耗氧三要素</div>\n              <p><b>心率</b>、<b>心肌收缩力</b>、<b>室壁张力</b>。室壁张力又与心室容积（前负荷）和血压（后负荷）有关。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">心绞痛治疗两条路</div>\n              <p><b>降低耗氧</b>（减慢心率、减弱收缩、降低前/后负荷）和<b>增加供氧</b>（扩张冠脉、延长舒张期、改善侧支循环）。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">心肌耗氧↑ 或 供氧↓</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">心肌缺血</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">心绞痛</span>\n          </div>\n          <div class=\"pt-exp-tip\">心绞痛不一定都是冠脉“堵死”，也可能是耗氧突然增加（运动、情绪激动、贫血、甲亢）。</div>"},{"kicker":"第 2 步 · 硝酸甘油机制","short":"NO → cGMP → 舒张血管","title":"硝酸甘油怎么起效：从 NO 到血管平滑肌舒张","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">硝酸甘油</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">释放 NO</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">鸟苷酸环化酶↑</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">cGMP↑</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">血管平滑肌舒张</span>\n          </div>\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">主要扩静脉容量血管<span class=\"tagline\">降前负荷</span></div>\n              <p>静脉回心血量减少 → 心室舒张末期容积减小 → 室壁张力下降 → <b>心肌耗氧明显减少</b>。这是抗心绞痛的主要机制。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">较大剂量扩动脉<span class=\"tagline\">降后负荷</span></div>\n              <p>外周小动脉扩张 → 血压下降 → 左心室后负荷降低，也减少耗氧；但剂量过大可致低血压、反射性心动过速。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">扩张心外膜冠脉和侧支<span class=\"tagline\">改善供血</span></div>\n              <p>增加缺血区血流，尤其心内膜下缺血区；但要注意“冠脉窃血”在个别情况下的可能。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">记忆：<b>硝酸甘油抗心绞痛，主要靠“扩静脉、降前负荷”，不是单纯“扩冠”。</b></div>"},{"kicker":"第 3 步 · 为什么舌下","short":"首过效应与给药途径","title":"为什么舌下含服，而不是直接吞下去？","html":"\n          <p>硝酸甘油口服后<b>首过效应很强</b>，大部分在肝脏被灭活，生物利用度很低；舌下含服经口腔黏膜吸收，直接进入体循环，避开首过效应，<b>1～3 分钟起效</b>，适合心绞痛急性发作。</p>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">舌下含服</div>\n              <p>急性发作首选；含服时取坐位，避免直立性低血压/晕厥；5 分钟不缓解可重复，连续 3 次仍不缓解要按急性心梗处理。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">长效硝酸酯</div>\n              <p>用于预防发作，需注意<b>耐药性</b>：连续用药易失效，应保证每天 8～12 小时无硝酸酯间期（如夜间停药）。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">含服后出现搏动性头痛、面部潮红，是<b>血管扩张</b>的结果，不是过敏；第一次使用要坐下，防止突然站立晕倒。</div>"},{"kicker":"第 4 步 · 头痛与反射性心动过速","short":"副作用从哪来","title":"头痛、面红、心悸：都是血管扩张的“副产品”","html":"\n          <ul class=\"pt-exp-pits\">\n            <li><b>搏动性头痛</b>：脑膜血管扩张；常见，常随用药逐渐减轻，严重时需减量。</li>\n            <li><b>面部潮红、皮肤温热</b>：皮肤血管扩张。</li>\n            <li><b>心悸、心动过速</b>：血压下降触发交感反射，心率加快，反而增加耗氧——这是硝酸酯的“不利面”，β 阻滞剂正好抵消。</li>\n            <li><b>体位性低血压、晕厥</b>：剂量过大或站立时明显；避免与降压药/酒精叠加。</li>\n            <li><b>耐受性</b>：连续给药后效应减弱，需间歇给药。</li>\n          </ul>\n          <div class=\"pt-exp-tip\">硝酸甘油不是“越用越有效”，连续静脉滴注 24 小时以上就可能产生耐受，需评估间歇或调整。</div>"},{"kicker":"第 5 步 · 联合用药与禁忌","short":"β 阻滞剂为何联用","title":"硝酸酯 + β 阻滞剂：互补，但要避开致命组合","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">联用的互补点</div>\n              <p><b>硝酸酯</b>：缩小室壁张力、降前负荷，但反射性心率↑；<b>β 阻滞剂</b>：减慢心率、减弱收缩力，并抵消反射性心动过速，还能延长舒张期增加冠脉灌注。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">β 阻滞剂禁忌</div>\n              <p><b>支气管哮喘/严重慢阻肺</b>、严重心动过缓、二度以上房室传导阻滞、急性失代偿性心衰、外周血管痉挛性疾病。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\"><b>绝对禁忌：硝酸酯类 + PDE5 抑制剂</b>（西地那非、他达拉非等）。两者都扩血管，可致严重低血压、休克甚至死亡。西地那非至少间隔 24 小时、他达拉非 48 小时以上。</div>"},{"kicker":"第 6 步 · 自测","short":"两条主线 + 自测","title":"合上书：用“耗氧-供氧”两条线复述","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">硝酸甘油 → NO</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">扩静脉 → 降前负荷</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">耗氧↓</span><span class=\"pt-exp-arrow\">＋</span>\n              <span class=\"pt-exp-node\">冠脉扩张 → 供氧↑</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>硝酸甘油主攻“前负荷”，β 阻滞剂主攻“心率”，联用互补；与 PDE5 抑制剂同用是雷区。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>舌下含服防首过</span><span>扩静脉降前负荷</span><span>头痛面红是扩张</span><span>β 阻滞剂抵消心率快</span><span>PDE5 合用绝对禁</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：为什么硝酸甘油要舌下含服？为什么常与 β 受体阻滞剂联用？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>① 舌下含服：</b>硝酸甘油口服首过效应强、F 低；舌下黏膜吸收直接进入体循环，避开肝脏首过，起效快（1～3 分钟）。</p>\n              <p><b>② 联用 β 阻滞剂：</b>硝酸酯主要降前负荷，但会反射性加快心率；β 阻滞剂减慢心率、减弱收缩力，抵消这一不利反应；β 阻滞剂使心率减慢、舒张期延长，也有利于冠脉灌注。两者从不同环节降低心肌耗氧。</p>\n            </div>\n          </div>"}],"source":"人卫《药理学》第10版 · 第二十七章 抗心绞痛药"}},{"id":"ph-beta-lactam-aminoglycoside","course":"pharmacology","title":"抗菌药：为什么 β-内酰胺类要多次给药，氨基糖苷类却可一天一次？","chapter":"第三十九章抗菌药物概论","section":"第四节 抗菌药物的合理应用","tb":"教材/教材-enhanced/药理学-第10版.html","kw":"时间依赖","lv":3,"tags":["PK/PD","β-内酰胺类","氨基糖苷类","PAE","给药方案"],"body":"<p>β-内酰胺类属时间依赖型抗菌药，疗效取决于血药浓度超过 MIC 的时间；氨基糖苷类属浓度依赖型、抗生素后效应长，可日剂量一次给药。</p>","exp":{"core":"抗菌药不是“浓度越高越好”，而是看<b>杀菌方式</b>：<b>β-内酰胺类靠“持续压住”</b>（T&gt;MIC 要够久），所以分次或延长输注；<b>氨基糖苷类靠“一锤子砸高”</b>（C<sub>max</sub>/MIC 要高）且 PAE 长，所以一天一次。","steps":[{"kicker":"第 1 步 · PK/PD 是什么","short":"浓度、时间与 MIC","title":"先懂三个量：MIC、血药浓度、时间","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">MIC（最低抑菌浓度）</div>\n              <p>抑制细菌生长所需的最低药物浓度，是药敏报告的“门槛”。血药浓度要超过 MIC 才能起效。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">PAE（抗生素后效应）</div>\n              <p>药物浓度降到 MIC 以下后，细菌生长仍被抑制的时间。氨基糖苷类、氟喹诺酮类 PAE 长；β-内酰胺类短。</p>\n            </div>\n          </div>\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>PK/PD 类型</th><th>关键指标</th><th>代表药物</th><th>给药策略</th></tr></thead>\n            <tbody>\n              <tr><td><b>时间依赖型</b></td><td><b>T &gt; MIC</b></td><td>青霉素、头孢菌素、碳青霉烯</td><td>多次给药或延长输注，保持浓度在 MIC 以上</td></tr>\n              <tr><td><b>浓度依赖型</b></td><td><b>C<sub>max</sub>/MIC、AUC/MIC</b></td><td>氨基糖苷类、氟喹诺酮类</td><td>提高峰浓度，可日剂量一次给药</td></tr>\n              <tr><td><b>时间依赖 + PAE 长</b></td><td><b>AUC/MIC</b></td><td>大环内酯类、万古霉素（AUC/MIC）</td><td>按 AUC 调整，注意 TDM</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">先看药属于哪一型，再决定“能不能一天一次”“要不要延长输注”。</div>"},{"kicker":"第 2 步 · β-内酰胺类","short":"时间依赖：T>MIC","title":"β-内酰胺类：杀菌像“持续按住”，不是“一棍子”","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">β-内酰胺类</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">结合 PBP</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">抑制细胞壁合成</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">繁殖期杀菌</span>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>时间依赖：</b>疗效主要看 <b>T &gt; MIC</b>（血药浓度高于 MIC 的时间占比）。青霉素类一般目标 &gt; 40%～50%，头孢菌素 &gt; 60%～70%，碳青霉烯类可稍低。</li>\n            <li><b>PAE 短：</b>浓度低于 MIC 后细菌很快恢复生长，所以需要 <b>q6～8h</b> 或持续/延长输注。</li>\n            <li><b>浓度过高不一定更强：</b>超过 MIC 数倍后杀菌已接近饱和，盲目加单次剂量不如增加给药频次/延长输注。</li>\n          </ul>\n          <div class=\"pt-exp-tip\">重症感染常用<b>延长输注</b>（如哌拉西林-他唑巴坦、美罗培南每次输注 3～4 小时），目的就是让 T &gt; MIC 更长。</div>"},{"kicker":"第 3 步 · 氨基糖苷类","short":"浓度依赖 + PAE 长","title":"氨基糖苷类：峰浓度越高杀菌越强，且“后劲”很长","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">浓度依赖型</div>\n              <p>杀菌速度和程度随峰浓度升高而增强，目标 <b>C<sub>max</sub>/MIC ≥ 8～10</b>；不是看“超过 MIC 多久”。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">PAE 长</div>\n              <p>浓度降下来后仍能抑制细菌数小时，所以不需要持续维持浓度。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">日剂量一次给药</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">峰浓度高 → 杀菌强</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">谷浓度低 → 肾/耳毒性↓</span>\n          </div>\n          <div class=\"pt-exp-tip\">氨基糖苷类是典型“<b>峰高谷低</b>”更安全的药；需监测肾功能和血药浓度，老年人、肾功能不全、孕妇慎用。</div>"},{"kicker":"第 4 步 · 为什么一天一次","short":"一天一次的道理","title":"为什么氨基糖苷类可以“一天一次”，而 β-内酰胺类不行？","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th></th><th>β-内酰胺类</th><th>氨基糖苷类</th></tr></thead>\n            <tbody>\n              <tr><td>杀菌特点</td><td>时间依赖</td><td>浓度依赖</td></tr>\n              <tr><td>关键指标</td><td>T &gt; MIC</td><td>C<sub>max</sub>/MIC</td></tr>\n              <tr><td>PAE</td><td>短</td><td>长</td></tr>\n              <tr><td>给药策略</td><td>q6～8h 或延长输注</td><td>日剂量一次给药</td></tr>\n              <tr><td>毒性关注</td><td>过敏、神经系统、二重感染</td><td>肾毒性、耳毒性、神经肌肉阻滞</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">一句话：<b>β-内酰胺类怕“浓度掉下去”，氨基糖苷类怕“峰不够高、谷不够低”。</b></div>"},{"kicker":"第 5 步 · 耐药与联合","short":"耐药机制与联合用药","title":"耐药不是“药没用”，是细菌拆了你的路","html":"\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">产生灭活酶</div>\n              <p>β-内酰胺酶水解 β-内酰胺环 → 细菌耐药；加酶抑制剂（克拉维酸、他唑巴坦、舒巴坦）可保护。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">靶位改变</div>\n              <p>PBP 改变（如 MRSA 的 PBP2a）使 β-内酰胺类结合不上；需换万古霉素/利奈唑胺等。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">通透性下降 / 外排泵 / 生物膜</div>\n              <p>革兰阴性菌外膜孔蛋白缺失、主动外排增加，或在导管/人工瓣膜上形成生物膜，使药物难以到达靶位。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\"><b>联合用药有指征</b>：肠球菌心内膜炎（β-内酰胺 + 氨基糖苷协同）、铜绿假单胞菌、结核等；不是所有感染都要“两大抗生素一起上”。</div>"},{"kicker":"第 6 步 · 自测","short":"给药方案的逻辑","title":"合上书：从 PK/PD 推出给药方案","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">时间依赖 → T&gt;MIC</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">β-内酰胺：多次/延长输注</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">浓度依赖 + PAE</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">氨基糖苷：日剂量一次</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>β-内酰胺类要“一直在场”，氨基糖苷类要“一次打狠”；给药方案由 PK/PD 决定，不是拍脑袋。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>时间依赖看 T&gt;MIC</span><span>浓度依赖看峰/MIC</span><span>PAE 长可拉间隔</span><span>氨基糖苷峰高谷低</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：为什么 β-内酰胺类不推荐“把一天总量一次性静滴”，而氨基糖苷类却推荐“一天总量一次给”？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>① β-内酰胺类：</b>时间依赖型，PAE 短，杀菌靠 <b>T &gt; MIC</b> 足够长；一次给完虽然峰很高，但很快降到 MIC 以下，细菌重新生长，疗效反而差。应分次或延长输注。</p>\n              <p><b>② 氨基糖苷类：</b>浓度依赖型，PAE 长；一次给足使峰浓度高、杀菌强，随后谷浓度低，减少肾小管和耳蜗蓄积，所以日剂量一次给药既有效又相对安全。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">前提：具体剂量仍需按年龄、体重、肾功能和 TDM 调整，不能机械照搬。</p>\n            </div>\n          </div>"}],"source":"人卫《药理学》第10版 · 第三十九章 抗菌药物概论（及第四十章 β-内酰胺类、第四十二章 氨基糖苷类）"}},{"id":"dx-ecg-basics","course":"diagnostics","title":"心电图基础：一张心电图到底在记什么？——5 步读图法","chapter":"第一章 心电图","section":"第一节 临床心电学的基本知识","tb":"教材/教材-enhanced/诊断学-第10版.html","kw":"心电图","lv":3,"tags":["心电图","导联","P-QRS-T","读图步骤","心肌梗死定位"],"body":"<p>心电图记录的是体表电位差随时间的变化：P 波代表心房除极，QRS 波群代表心室除极，T 波代表心室复极；读图按心律心率、P/PR、QRS、ST-T、QT 五步走。</p>","exp":{"core":"心电图不是“心脏跳动的录像”，而是<b>心脏电活动在体表的投影</b>。<b>P 波=心房除极，QRS=心室除极，T 波=心室复极</b>；不同导联只是从不同方向“看”同一颗心脏。读图不要一上来找病，先按固定五步把正常和异常分出来。","steps":[{"kicker":"第 1 步 · 先懂图纸","short":"走纸、格子与导联","title":"先看懂图纸：一格代表多少时间、多少电压？","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">横轴：时间</div>\n              <p>常规走纸 <b>25 mm/s</b>：1 小格（1 mm）= <b>0.04 s</b>；1 大格（5 mm）= <b>0.20 s</b>。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">纵轴：电压</div>\n              <p>标准增益 <b>10 mm/mV</b>：1 小格 = 0.1 mV；1 大格 = 0.5 mV。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">12 导联 = <b>6 个肢体导联</b>（I、II、III、aVR、aVL、aVF）+ <b>6 个胸导联</b>（V1～V6）。每个导联看心脏的一个方向，所以心梗要“按导联定位”。</div>"},{"kicker":"第 2 步 · 波形对应","short":"P、QRS、T 各是什么","title":"一张正常心电图：每个波对应心脏的哪一步？","html":"\n          <div class=\"pt-exp-fig\">\n            <svg viewBox=\"0 0 640 200\" role=\"img\" aria-label=\"正常心电图 P-QRS-T 波形示意图\">\n              <defs>\n                <pattern id=\"ecgG\" width=\"10\" height=\"10\" patternUnits=\"userSpaceOnUse\"><path d=\"M10 0H0V10\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\".5\" opacity=\".7\"/></pattern>\n                <pattern id=\"ecgG5\" width=\"50\" height=\"50\" patternUnits=\"userSpaceOnUse\"><rect width=\"50\" height=\"50\" fill=\"url(#ecgG)\"/><path d=\"M50 0H0V50\" fill=\"none\" stroke=\"var(--line2)\" stroke-width=\"1\" opacity=\".8\"/></pattern>\n              </defs>\n              <rect width=\"640\" height=\"200\" fill=\"url(#ecgG5)\"/>\n              <path d=\"M20 120 L75 120 C82 108 96 108 104 120 L128 120 L133 128 L140 60 L146 145 L152 120 L190 120 C204 98 224 98 238 120 L260 120 C270 112 282 112 292 120 L330 120 C340 108 354 108 362 120 L380 120 L385 128 L392 60 L398 145 L404 120 L450 120 C464 98 484 98 498 120 L520 120 C530 112 542 112 552 120 L610 120\" fill=\"none\" stroke=\"var(--primary2)\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n              <line x1=\"90\" y1=\"92\" x2=\"90\" y2=\"78\" stroke=\"var(--cyan)\" stroke-width=\"1.2\"/>\n              <text x=\"80\" y=\"70\" font-size=\"15\" font-weight=\"700\" fill=\"var(--cyan)\">P</text>\n              <line x1=\"141\" y1=\"50\" x2=\"141\" y2=\"34\" stroke=\"var(--orange)\" stroke-width=\"1.2\"/>\n              <text x=\"126\" y=\"25\" font-size=\"15\" font-weight=\"700\" fill=\"var(--orange)\">QRS</text>\n              <line x1=\"220\" y1=\"94\" x2=\"220\" y2=\"78\" stroke=\"var(--primary2)\" stroke-width=\"1.2\"/>\n              <text x=\"210\" y=\"70\" font-size=\"15\" font-weight=\"700\" fill=\"var(--primary2)\">T</text>\n              <line x1=\"75\" y1=\"158\" x2=\"141\" y2=\"158\" stroke=\"var(--text3)\" stroke-width=\"1.2\"/>\n              <line x1=\"75\" y1=\"153\" x2=\"75\" y2=\"163\" stroke=\"var(--text3)\" stroke-width=\"1.2\"/>\n              <line x1=\"141\" y1=\"153\" x2=\"141\" y2=\"163\" stroke=\"var(--text3)\" stroke-width=\"1.2\"/>\n              <text x=\"108\" y=\"179\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--text2)\">PR 间期</text>\n              <line x1=\"141\" y1=\"168\" x2=\"220\" y2=\"168\" stroke=\"var(--text3)\" stroke-width=\"1.2\"/>\n              <line x1=\"141\" y1=\"163\" x2=\"141\" y2=\"173\" stroke=\"var(--text3)\" stroke-width=\"1.2\"/>\n              <line x1=\"220\" y1=\"163\" x2=\"220\" y2=\"173\" stroke=\"var(--text3)\" stroke-width=\"1.2\"/>\n              <text x=\"180\" y=\"188\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--text2)\">QT 间期</text>\n            </svg>\n            <div class=\"pt-exp-fig-cap\">P 波 → PR 间期（房室传导）→ QRS 波群 → ST 段 → T 波 → QT 间期（心室除极+复极）；一格横 0.04 s，一格纵 0.1 mV（标准增益）</div>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>P 波</b>：心房除极。II 导联直立、aVR 倒置提示窦性 P 波。</li>\n            <li><b>PR 间期</b>：从 P 波起点到 QRS 起点，代表房室传导时间，正常 <b>0.12～0.20 s</b>（3～5 小格）。</li>\n            <li><b>QRS 波群</b>：心室除极，正常 <b>0.06～0.10 s</b>，一般不超过 0.11 s。</li>\n            <li><b>ST 段 / T 波</b>：心室缓慢/快速复极；ST 段抬高或压低、T 波倒置是缺血/损伤的重要线索。</li>\n            <li><b>QT 间期</b>：心室除极加复极的总时间，需按心率校正（QTc）。</li>\n          </ul>"},{"kicker":"第 3 步 · 五步读图","short":"固定顺序，不漏项","title":"5 步读图法：每次都按这个顺序走","html":"\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">心律 + 心率</div>\n              <p>有没有 P 波？P 波在 II 导联是否直立、aVR 是否倒置？每个 QRS 前是否都有 P？RR 是否规则？心率 = 300 ÷ 大格数（规则时）或 1500 ÷ 小格数；不规则时数 10 秒内 QRS 数 ×6。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">P 波 + PR 间期</div>\n              <p>P 波时限/振幅是否正常？PR 间期是否在 0.12～0.20 s？PR 过长→一度房室传导阻滞；PR 缩短→预激综合征等。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">QRS 波群 + 电轴</div>\n              <p>QRS 时限是否 &lt; 0.12 s？电压是否过高（左/右室肥厚）？电轴：看 I 和 aVF 的主波方向，二者都向上为正常电轴。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">4</div>\n              <div class=\"pt-exp-layer-t\">ST 段 + T 波</div>\n              <p>ST 段有无抬高/压低？T 波在以 R 波为主的导联是否直立？T 波高尖（高钾/超急性期心梗）、低平/倒置（缺血、低钾）。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">5</div>\n              <div class=\"pt-exp-layer-t\">QT 间期 + 其他</div>\n              <p>QT 是否延长（低钾、药物、先天性长 QT）；有无异常 Q 波、U 波、起搏器信号等。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">顺序固定：<b>心律 → P/PR → QRS → ST-T → QT</b>。先判断“是不是窦性、快不快”，再看传导和缺血。</div>"},{"kicker":"第 4 步 · 导联定位","short":"哪个导联看哪块心肌","title":"导联定位表：心梗到底发生在哪一壁？","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>导联</th><th>主要观察部位</th><th>常见罪犯血管</th></tr></thead>\n            <tbody>\n              <tr><td><b>II、III、aVF</b></td><td>下壁</td><td>右冠状动脉（RCA）多见，少数回旋支</td></tr>\n              <tr><td><b>V1～V3</b></td><td>前间壁</td><td>左前降支（LAD）间隔支</td></tr>\n              <tr><td><b>V3～V5</b></td><td>前壁</td><td>左前降支（LAD）</td></tr>\n              <tr><td><b>V1～V6、I、aVL</b></td><td>广泛前壁</td><td>左主干或 LAD 近端</td></tr>\n              <tr><td><b>I、aVL</b></td><td>高侧壁</td><td>左回旋支（LCX）或对角支</td></tr>\n              <tr><td><b>V7～V9</b></td><td>后壁</td><td>回旋支或右冠；V1～V2 可见镜像改变（R 波增高、ST 压低）</td></tr>\n              <tr><td><b>V3R～V5R（V4R）</b></td><td>右心室</td><td>右冠状动脉近端</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">下壁心梗要加做<b>右胸导联 V3R～V5R</b>，排查右室心梗；后壁心梗看 V7～V9，别只盯 V1～V6。</div>"},{"kicker":"第 5 步 · 常见异常速认","short":"四个高频心电图","title":"四种高频心电图：先抓特征，再谈诊断","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">房颤</div>\n              <p><b>P 波消失</b>，代之以大小不等、形态不一的 f 波；<b>RR 间期绝对不齐</b>；QRS 通常窄。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">室早</div>\n              <p>提前出现的<b>宽大畸形 QRS</b>（&gt; 0.12 s），其前无 P 波，T 波与主波方向相反，常有<b>完全性代偿间歇</b>。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">急性心梗</div>\n              <p>相应导联 <b>ST 段弓背向上抬高</b>、病理性 Q 波、T 波倒置；超急性期可先有 T 波高尖。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">高钾 / 低钾</div>\n              <p>高钾：<b>T 波高尖、基底窄</b>，严重时 QRS 增宽、正弦波；低钾：<b>U 波明显</b>、T 波低平、ST 压低。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">心电图正常不等于心脏没问题：稳定型冠心病、部分心肌病在静息心电图上可以正常，需要结合症状、心肌标志物、超声/CTA 判断。</div>"},{"kicker":"第 6 步 · 自测","short":"5 步法实战 + 自测","title":"合上书：拿到一张图，先做哪 5 件事？","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">心律心率</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">P + PR</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">QRS + 电轴</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">ST-T</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">QT</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>心电图看的是“电”，不是“肌肉”；先按五步读正常，再用导联定位异常。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>P 心房 QRS 心室</span><span>T 复极</span><span>PR 房室传导</span><span>II III aVF 下壁</span><span>V1-V3 前间壁</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：一张心电图上 P 波看不清，RR 间期绝对不齐，QRS 波群窄，最可能是什么心律失常？如果 V1～V3 导联 ST 段抬高，最可能累及哪一壁？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>①</b> P 波消失、RR 绝对不齐、QRS 窄 → <b>心房颤动</b>（需排除房扑伴不规则传导等）。</p>\n              <p><b>②</b> V1～V3 导联 ST 段抬高 → <b>前间壁</b>心肌梗死，常见罪犯血管为左前降支（LAD）间隔支。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">提示：先看节律和导联，不要只盯着一个 ST 段。</p>\n            </div>\n          </div>"}],"source":"人卫《诊断学》第10版 · 第一章 心电图（及第二章 其他常用心电学检查）"}},{"id":"dx-abo-interpretation","course":"diagnostics","title":"血气分析：拿到一张血气单，先看氧合还是先看酸碱？","chapter":"第七章 临床常用生物化学检测","section":"第四节 血气分析","tb":"教材/教材-enhanced/诊断学-第10版.html","kw":"血气分析","lv":3,"tags":["血气分析","PaO₂/FiO₂","呼吸衰竭","酸碱判断","乳酸"],"body":"<p>血气分析先确认标本，再看氧合（PaO₂、FiO₂、P/F），最后按 pH-原发-代偿-AG 的顺序判断酸碱，并结合乳酸评估组织灌注。</p>","exp":{"core":"拿到血气单，建议顺序是：<b>先确认是不是动脉血 → 先看氧合（PaO₂、FiO₂、P/F）→ 再看酸碱（pH、PaCO₂、HCO₃⁻、BE）→ 最后算 AG 和乳酸</b>。先氧后酸碱，是因为低氧本身就能说明呼吸衰竭类型，也会影响酸碱。","steps":[{"kicker":"第 1 步 · 标本","short":"先确认是不是动脉血","title":"先别急着判读：这管血是不是动脉血？","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">动脉血 vs 静脉血</div>\n              <p>动脉血 pH 7.35～7.45、PaCO₂ 35～45 mmHg、PaO₂ 80～100 mmHg；静脉血 pH 更低、PaCO₂ 更高、PaO₂ 明显更低。拿错标本，后面全错。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">常见误差</div>\n              <p><b>气泡</b>：PaCO₂ 下降、pH 上升；<b>延迟送检</b>：细胞代谢使 pH 下降、PaCO₂ 上升；<b>肝素过多</b>可稀释标本。采血后应尽快送检或冰浴。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">还要看吸氧情况：<b>FiO₂</b> 不同，PaO₂ 的解读完全不同；不记录吸氧浓度的血气，氧合判断不可靠。</div>"},{"kicker":"第 2 步 · 先看氧合","short":"PaO₂、P/F 与呼衰分型","title":"先看氧合：PaO₂ 和 PaO₂/FiO₂ 怎么读？","html":"\n          <div class=\"pt-exp-eq\"><b>氧合指数（P/F）= PaO₂ / FiO₂</b><small>正常约 400～500 mmHg；≤ 300 提示肺损伤/ARDS 可能</small></div>\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">I 型呼吸衰竭</div>\n              <p><b>PaO₂ &lt; 60 mmHg，PaCO₂ 正常或降低</b>。常见于换气障碍：肺炎、肺水肿、ARDS、肺栓塞、间质性肺病。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">II 型呼吸衰竭</div>\n              <p><b>PaO₂ &lt; 60 mmHg，同时 PaCO₂ &gt; 50 mmHg</b>。常见于通气不足：慢阻肺急性加重、呼吸肌无力、中枢抑制、气道阻塞。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">吸氧下要看 P/F</div>\n              <p>吸氧时 PaO₂ 可能“看起来正常”，但 P/F 仍低；高浓度吸氧后 PaO₂ 不升，提示分流或严重换气障碍。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">注意：<b>PaO₂ 看氧分压，SaO₂ 看血红蛋白氧饱和，PaO₂/FiO₂ 看氧合效率</b>，三者不能互相替代。</div>"},{"kicker":"第 3 步 · 再看酸碱","short":"pH → 原发 → 代偿","title":"再看酸碱：三步法与病生完全同一套逻辑","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">pH 定方向</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">PaCO₂ / HCO₃⁻ 谁同向谁原发</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">代偿公式看是否混合</span>\n          </div>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">呼吸因素看 PaCO₂</div>\n              <p>PaCO₂ ↑ → CO₂ 潴留 → 呼吸性酸中毒；PaCO₂ ↓ → CO₂ 排出过多 → 呼吸性碱中毒。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">代谢因素看 HCO₃⁻ / BE</div>\n              <p>HCO₃⁻ ↓ 或 BE 负值增大 → 代谢性酸中毒；HCO₃⁻ ↑ 或 BE 正值增大 → 代谢性碱中毒。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">记忆：<b>PaCO₂ 是“呼吸分”，HCO₃⁻ 是“代谢分”，pH 是“总分”</b>。代偿公式与病生难点一致（如代酸 Winter 公式）。</div>"},{"kicker":"第 4 步 · AG 和乳酸","short":"别漏了乳酸","title":"AG 和乳酸：判断代酸类型和组织灌注","html":"\n          <div class=\"pt-exp-eq\"><b>AG = Na⁺ − (Cl⁻ + HCO₃⁻)</b><br><b>乳酸正常 &lt; 2 mmol/L</b><small>乳酸升高提示组织低灌注/缺氧、肝功能不全或药物（二甲双胍）等</small></div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>高 AG 代酸</b>：乳酸酸中毒、酮症酸中毒、尿毒症、中毒（水杨酸、甲醇、乙二醇）。</li>\n            <li><b>正常 AG 高氯性代酸</b>：腹泻、肾小管酸中毒、碳酸酐酶抑制剂、大量生理盐水。</li>\n            <li><b>乳酸 &gt; 2 mmol/L</b> 提示组织氧供不足或清除下降；在感染/休克中，乳酸和乳酸清除率是重要监测指标。</li>\n            <li>低白蛋白时 AG 会“假性正常”，需要按白蛋白校正。</li>\n          </ul>"},{"kicker":"第 5 步 · 实战判读","short":"一张血气单一步步拆","title":"实战：把一张血气单从氧合读到乳酸","html":"\n          <div class=\"pt-exp-eq\">\n            动脉血：pH <b>7.30</b>，PaCO₂ <b>30</b> mmHg，HCO₃⁻ <b>14</b> mmol/L，PaO₂ <b>55</b> mmHg（FiO₂ 0.21），Na⁺ 138，Cl⁻ 100，乳酸 <b>6</b> mmol/L\n          </div>\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">氧合</div>\n              <p>PaO₂ 55 &lt; 60 mmHg，PaCO₂ 30 不升高 → <b>I 型呼吸衰竭</b>；P/F = 55 / 0.21 ≈ <b>262 mmHg</b>（降低）。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">酸碱原发</div>\n              <p>pH 7.30 酸血症；HCO₃⁻ 14 明显降低，与 pH 同向 → <b>代谢性酸中毒</b>为原发。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">代偿与 AG</div>\n              <p>预计 PaCO₂ = 1.5×14 + 8 ± 2 = <b>27～31</b>，实际 30，在范围内 → 呼吸代偿适当；AG = 138 − (100 + 14) = <b>24</b>，高 AG 代酸。乳酸 6 → 提示组织低灌注（休克/严重缺氧）。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">结论：<b>I 型呼吸衰竭 + 高 AG 代谢性酸中毒（乳酸酸中毒），呼吸代偿适当</b>；处理要同时找低氧和低灌注的原因。</div>"},{"kicker":"第 6 步 · 自测","short":"先氧后酸碱 + 自测","title":"合上书：血气判读的固定顺序","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">标本 + FiO₂</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">氧合（PaO₂、P/F）</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">酸碱三步</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">AG + 乳酸</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>先看“氧够不够”，再看“酸碱乱在哪”，最后用 AG 和乳酸找原因。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>PaO₂ &lt; 60 呼衰</span><span>PaCO₂ &gt; 50 II 型</span><span>P/F ≤ 300 肺损伤</span><span>乳酸 &gt; 2 想低灌注</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：血气 pH 7.45，PaCO₂ 30 mmHg，HCO₃⁻ 20 mmol/L。原发酸碱紊乱是什么？代偿大概属于急性还是慢性？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>①</b> pH 7.45 偏碱；PaCO₂ 30 降低与 pH 同向 → 原发为<b>呼吸性碱中毒</b>；HCO₃⁻ 20 是对呼碱的代谢代偿（降低）。</p>\n              <p><b>②</b> 急性呼碱预计 ΔHCO₃⁻ = 0.2 × ΔPaCO₂ ± 2.5 = 0.2×10 ± 2.5 = 2 ± 2.5，HCO₃⁻ 预计 19.5～24.5；实际 20 在范围内 → 符合<b>急性呼吸性碱中毒</b>代偿。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">如果是慢性呼碱，肾脏代偿更充分，HCO₃⁻ 会降得更低（Δ=0.4×ΔPaCO₂±3）。</p>\n            </div>\n          </div>"}],"source":"人卫《诊断学》第10版 · 第七章 临床常用生物化学检测（血气分析）"}},{"id":"dx-heart-murmur","course":"diagnostics","title":"心脏杂音：收缩期杂音不一定是二尖瓣关闭不全——五要素听诊法","chapter":"第五章 胸部检查","section":"心脏检查","tb":"教材/教材-enhanced/诊断学-第10版.html","kw":"心脏杂音","lv":3,"tags":["心脏杂音","二尖瓣关闭不全","主动脉瓣狭窄","听诊五要素","Levine 分级"],"body":"<p>心脏杂音要按部位、时相、性质、传导和强度五要素描述；同为收缩期杂音，二尖瓣关闭不全、主动脉瓣狭窄和室间隔缺损的部位、传导和性质不同。</p>","exp":{"core":"听杂音不要只问“收缩期还是舒张期”，要按<b>五要素</b>拆：<b>在哪听（部位）、什么时候（时相）、像什么（性质）、往哪传（传导）、几级（强度）</b>。同样是收缩期杂音，传导方向和部位不同，病变就不一样。","steps":[{"kicker":"第 1 步 · 杂音怎么来","short":"层流变湍流","title":"杂音的本质：血流从“层流”变成“湍流”","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">正常层流</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">流速↑ / 通道窄 / 关闭不全反流</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">湍流、漩涡 → 振动 → 杂音</span>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>瓣膜口狭窄</b>：血流通过狭窄口加速（如主动脉瓣狭窄、二尖瓣狭窄）。</li>\n            <li><b>瓣膜关闭不全</b>：血液反流（如二尖瓣关闭不全、主动脉瓣关闭不全）。</li>\n            <li><b>异常通道</b>：室间隔缺损、动脉导管未闭。</li>\n            <li><b>心腔扩大 / 血流加速 / 血液稀薄</b>：贫血、甲亢、发热时也可出现功能性杂音。</li>\n          </ul>"},{"kicker":"第 2 步 · 五要素","short":"听杂音的固定框架","title":"听诊五要素：每次都按这五项描述","html":"\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">最响部位</div>\n              <p>二尖瓣区（心尖区）、主动脉瓣区（胸骨右缘第 2 肋间）、肺动脉瓣区（胸骨左缘第 2 肋间）、主动脉瓣第二听诊区（Erb 区，胸骨左缘第 3 肋间）、三尖瓣区（胸骨下端左缘）。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">时相</div>\n              <p>收缩期、舒张期、连续性（如动脉导管未闭）。舒张期杂音多为病理性；收缩期杂音可以是生理性。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">性质</div>\n              <p>吹风样（MR）、喷射性/粗糙（AS）、隆隆样（MS）、叹气样（AR）、机器样（PDA）、乐音样（腱索断裂/感染性心内膜炎）。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">4</div>\n              <div class=\"pt-exp-layer-t\">传导</div>\n              <p>二尖瓣关闭不全→左腋下/左肩胛下；主动脉瓣狭窄→颈部；主动脉瓣关闭不全→心尖；室间隔缺损→胸骨左缘第 3～4 肋间，可伴震颤。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">5</div>\n              <div class=\"pt-exp-layer-t\">强度与形态</div>\n              <p>Levine 1～6 级：1 级很弱、需仔细听；3 级以上常伴震颤；6 级不用听诊器即可听到。形态有递增型、递减型、一贯型、递增-递减型。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">记录示例：<b>“心尖区可闻及 3/6 级全收缩期吹风样杂音，向左腋下传导，伴收缩期震颤”</b>——五要素齐全，比“收缩期杂音”有用得多。</div>"},{"kicker":"第 3 步 · 收缩期杂音","short":"MR、AS、VSD 怎么分","title":"收缩期杂音三巨头：MR、AS、VSD 对比","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>疾病</th><th>最响部位</th><th>性质</th><th>传导</th><th>其他线索</th></tr></thead>\n            <tbody>\n              <tr><td><b>二尖瓣关闭不全（MR）</b></td><td>心尖区</td><td>吹风样，全收缩期</td><td><b>向左腋下、左肩胛下</b></td><td>第一心音减弱、可伴收缩期震颤；左房左室大</td></tr>\n              <tr><td><b>主动脉瓣狭窄（AS）</b></td><td>胸骨右缘第 2 肋间</td><td>喷射性、粗糙</td><td><b>向颈部传导</b></td><td>收缩期震颤、第二心音减弱、脉压小、晕厥/心绞痛/呼吸困难</td></tr>\n              <tr><td><b>室间隔缺损（VSD）</b></td><td>胸骨左缘第 3～4 肋间</td><td>粗糙、全收缩期</td><td>可向心前区扩散</td><td>常伴明显收缩期震颤；儿童/先天性</td></tr>\n              <tr><td><b>生理性杂音</b></td><td>心尖或胸骨左缘</td><td>柔和、吹风样</td><td>不传导</td><td>儿童青少年常见、2/6 级以下、无震颤、无心脏扩大</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">同样“收缩期吹风样”，如果传导到左腋下 → 想 MR；喷射性向颈部 → 想 AS；胸骨左缘伴震颤 → 想 VSD。</div>"},{"kicker":"第 4 步 · 舒张期杂音","short":"MS 与 AR","title":"舒张期杂音：二尖瓣狭窄 vs 主动脉瓣关闭不全","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">二尖瓣狭窄（MS）</div>\n              <p>心尖区<b>舒张中晚期隆隆样</b>杂音，局限、不传导，常伴<b>舒张期震颤</b>、第一心音亢进和<b>开瓣音</b>；左侧卧位更清楚。常继发于风湿热。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">主动脉瓣关闭不全（AR）</div>\n              <p>主动脉瓣第二听诊区（Erb 区）<b>叹气样/泼水样</b>递减型舒张早期杂音，向心尖传导；坐位前倾、呼气末更清楚；可伴水冲脉、枪击音、毛细血管搏动征。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">舒张期杂音基本都是病理性的（除个别肺动脉瓣区 Graham Steell 杂音等），一旦听到要认真找病因；MS 的“隆隆样”要在心尖区、左侧卧位、用钟型胸件低压听。</div>"},{"kicker":"第 5 步 · 听诊技巧","short":"体位、呼吸与动态","title":"同一个杂音，换个姿势可能更清楚","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">胸件选择</div>\n              <p><b>钟型</b>低压：低调杂音（MS 隆隆样）；<b>膜型</b>：高调杂音（AR 叹气样、心包摩擦音）。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">体位与动作</div>\n              <p><b>左侧卧位</b>：MS 更清楚；<b>坐位前倾、呼气末</b>：AR 更清楚；<b>握拳</b>：MR、VSD、AR 增强；<b>Valsalva 动作</b>：大多数杂音减弱（HCM 可增强）。</p>\n            </div>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>呼吸影响</b>：右心杂音吸气时增强（回心血量增加），左心杂音呼气时增强。</li>\n            <li><b>强度≠严重程度</b>：MR 严重时杂音反而可能减弱（心衰、左房压升高）；AS 严重时也可因心输出量下降而杂音变轻。</li>\n            <li><b>心包摩擦音</b>：似皮革摩擦、收缩期和舒张期都有，压紧听诊器更明显，要与杂音区分。</li>\n          </ul>"},{"kicker":"第 6 步 · 自测","short":"五要素复述 + 自测","title":"合上书：用五要素“复述”一个杂音","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">部位</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">时相</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">性质</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">传导</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">强度/形态</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>同样是收缩期杂音，部位 + 传导决定你是谁；听到舒张期杂音，先当病理性处理。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>MR：心尖吹风向左腋</span><span>AS：喷射向颈伴震颤</span><span>VSD：左缘三四粗糙颤</span><span>MS：心尖隆隆限局</span><span>AR：Erb 叹气向心尖</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：①心尖区全收缩期吹风样杂音，向左腋下传导，最可能是什么？②胸骨右缘第 2 肋间喷射性杂音，向颈部传导，最可能是什么？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>①</b> 心尖区 + 全收缩期吹风样 + 向左腋下传导 → <b>二尖瓣关闭不全（MR）</b>。</p>\n              <p><b>②</b> 胸骨右缘第 2 肋间 + 喷射性粗糙 + 向颈部传导 → <b>主动脉瓣狭窄（AS）</b>，常伴收缩期震颤。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">不要只答“收缩期杂音”，要答出部位和传导方向。</p>\n            </div>\n          </div>"}],"source":"人卫《诊断学》第10版 · 第五章 胸部检查（心脏检查）"}},{"id":"dx-lung-sounds","course":"diagnostics","title":"肺部听诊：干啰音、湿啰音、哮鸣音——先把气道想成一棵树","chapter":"第五章 胸部检查","section":"肺部检查","tb":"教材/教材-enhanced/诊断学-第10版.html","kw":"湿啰音","lv":3,"tags":["肺部听诊","干啰音","湿啰音","哮鸣音","肺实变"],"body":"<p>干啰音是气道狭窄产生的乐性声音，湿啰音是吸气时气流通过气道分泌物形成的水泡音；结合语颤、叩诊和呼吸音可区分肺实变、气胸与胸腔积液。</p>","exp":{"core":"把气道想成一棵倒过来的树：<b>大支气管狭窄 → 低调鼾音；小支气管痉挛 → 高调哮鸣音（干啰音）</b>；<b>气道或肺泡里有稀薄液体 → 吸气时水泡破裂的湿啰音</b>。再结合语颤、叩诊、呼吸音，就能把实变、气胸、积液分开。","steps":[{"kicker":"第 1 步 · 正常呼吸音","short":"三种正常呼吸音","title":"先认正常：肺泡呼吸音、支气管呼吸音、支气管肺泡呼吸音","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>呼吸音</th><th>特点</th><th>正常分布</th></tr></thead>\n            <tbody>\n              <tr><td><b>肺泡呼吸音</b></td><td>柔和吹风样，吸气长、呼气短</td><td>大部分肺野（乳房下方、腋下、肩胛下区）</td></tr>\n              <tr><td><b>支气管呼吸音</b></td><td>粗糙，呼气长、吸气短，似“哈”音</td><td>喉部、胸骨上窝、背部第 6～7 颈椎附近</td></tr>\n              <tr><td><b>支气管肺泡呼吸音</b></td><td>肺泡音与支气管音的混合</td><td>胸骨两侧第 1～2 肋间、肩胛间区第 3～4 胸椎旁</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">如果在肺野听到<b>支气管呼吸音</b>（本应只有肺泡呼吸音的地方），说明肺组织实变，声音传导增强。</div>"},{"kicker":"第 2 步 · 干啰音","short":"气道狭窄的乐性音","title":"干啰音：气道窄了，气流吹出“口哨”","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">气道狭窄</span><span class=\"pt-exp-arrow\">（</span>\n            <span class=\"pt-exp-node\">痉挛 / 黏膜水肿 / 分泌物 / 肿瘤 / 异物</span><span class=\"pt-exp-arrow\">）</span>\n            <span class=\"pt-exp-node hot\">气流通过→湍流振动</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">干啰音</span>\n          </div>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">鼾音（低调）</div>\n              <p>发生在<b>大支气管</b>，音调低、响亮，像打鼾；常见于大气道分泌物或肿瘤。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">哮鸣音 / 哨笛音（高调）</div>\n              <p>发生在<b>小支气管/细支气管</b>，音调高，像哨笛；双肺弥漫哮鸣音常见于<b>支气管哮喘、慢阻肺急性加重</b>；局限哮鸣音要警惕异物或肿瘤。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">干啰音特点：<b>吸气和呼气都能听到，呼气时更明显；性质、部位和数量容易变化</b>（痉挛缓解或痰咳出后减轻）。</div>"},{"kicker":"第 3 步 · 湿啰音","short":"水泡破裂的声音","title":"湿啰音：吸气时气流穿过稀薄分泌物，“咕噜”一下","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">气道/肺泡内有稀薄分泌物</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">吸气时气流通过</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">水泡形成并破裂</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">湿啰音</span>\n          </div>\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">粗湿啰音</div>\n              <p>大气道，如支气管扩张、肺水肿；有时不用听诊器也能听到（痰鸣）。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">中湿啰音</div>\n              <p>中等支气管，见于支气管炎、肺炎。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">细湿啰音 / 捻发音</div>\n              <p>小支气管和肺泡，<b>吸气末最明显</b>；肺炎、肺淤血、肺水肿、肺纤维化。捻发音似在耳边捻头发。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">湿啰音特点：<b>吸气末明显、部位较恒定、咳嗽后不一定消失</b>；双肺底对称湿啰音常见于心衰肺水肿，局限固定湿啰音提示肺炎/支气管扩张。</div>"},{"kicker":"第 4 步 · 三大体征对比","short":"实变、气胸、积液","title":"肺实变 vs 气胸 vs 胸腔积液：一张表分清","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>体征</th><th>肺实变（肺炎）</th><th>气胸</th><th>胸腔积液</th></tr></thead>\n            <tbody>\n              <tr><td><b>语音震颤</b></td><td><b>增强</b></td><td><b>减弱/消失</b></td><td><b>减弱/消失</b></td></tr>\n              <tr><td><b>叩诊</b></td><td><b>浊音</b></td><td><b>鼓音</b></td><td><b>实音</b></td></tr>\n              <tr><td><b>呼吸音</b></td><td><b>支气管呼吸音</b></td><td><b>减弱/消失</b></td><td><b>减弱/消失</b></td></tr>\n              <tr><td><b>气管位置</b></td><td>居中</td><td>向<b>健侧</b>移位</td><td>向<b>健侧</b>移位</td></tr>\n              <tr><td><b>其他</b></td><td>可闻及湿啰音、支气管语音</td><td>患侧胸廓饱满、呼吸运动减弱</td><td>积液上方可闻及压迫性肺不张的支气管呼吸音</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">记忆：<b>实变“三者增强”（语颤、叩浊、支气管呼吸音）；气胸“鼓音+语颤呼吸音减弱”；积液“实音+语颤呼吸音减弱”，后两者气管都推向健侧。</b></div>"},{"kicker":"第 5 步 · 附加音","short":"胸膜摩擦音与语音共振","title":"别漏掉：胸膜摩擦音、支气管语音、耳语音","html":"\n          <ul class=\"pt-exp-pits\">\n            <li><b>胸膜摩擦音</b>：胸膜炎时脏层与壁层胸膜摩擦，似皮革摩擦，<b>吸气和呼气都能听到</b>，压紧胸件更明显；屏气消失。</li>\n            <li><b>支气管语音</b>：肺实变时语音传导增强，听诊“请患者说‘一、二、三’”更清楚。</li>\n            <li><b>耳语音</b>：正常耳语音听不清；肺实变时可在病变区清楚听到。</li>\n            <li><b>羊鸣音</b>：支气管语音带鼻音，似羊叫，也提示实变。</li>\n          </ul>\n          <div class=\"pt-exp-tip\">听诊要<b>双侧对称比较</b>：先听前胸再听后背，先上后下；不要只听一个点就下结论。</div>"},{"kicker":"第 6 步 · 自测","short":"啰音机制 + 自测","title":"合上书：把啰音和三大体征串起来","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">干啰音 = 气道窄</span><span class=\"pt-exp-arrow\">｜</span>\n              <span class=\"pt-exp-node hot\">湿啰音 = 气道/肺泡有液体</span><span class=\"pt-exp-arrow\">｜</span>\n              <span class=\"pt-exp-node warn\">实变：语颤↑、浊音、支气管呼吸音</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>干啰音听“窄”，湿啰音听“水”；实变三增强，气胸积液都减弱并把气管推向健侧。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>干啰音：呼气明显、易变</span><span>湿啰音：吸气末、部位恒定</span><span>实变：语颤↑浊音管样呼吸音</span><span>气胸：鼓音</span><span>积液：实音</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：①右下肺固定细湿啰音，语颤增强，叩诊浊音，可闻及支气管呼吸音——最可能是什么？②双肺底对称湿啰音，伴心脏扩大、夜间阵发性呼吸困难——最可能是什么？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>①</b> 局限固定湿啰音 + 语颤增强 + 叩诊浊音 + 支气管呼吸音 → <b>右下肺实变，最常见于肺炎</b>。</p>\n              <p><b>②</b> 双肺底对称湿啰音 + 心脏扩大 + 夜间阵发性呼吸困难 → <b>左心衰肺淤血/肺水肿</b>。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">湿啰音本身不能直接等于肺炎，必须结合分布、语颤、叩诊和病史。</p>\n            </div>\n          </div>"}],"source":"人卫《诊断学》第10版 · 第五章 胸部检查（肺部检查）"}},{"id":"dx-jaundice-bilirubin-pathway","course":"diagnostics","title":"黄疸：尿胆红素、尿胆原、粪色为什么不一样？——胆红素代谢三步法","chapter":"第十八节 黄疸","section":"第十八节 黄疸","tb":"教材/教材-enhanced/诊断学-第10版.html","kw":"黄疸","lv":3,"tags":["黄疸","胆红素代谢","尿胆红素","尿胆原","溶血性与梗阻性"],"body":"<p>按胆红素“生成—肝摄取结合—胆道排泄”三步理解：溶血性以非结合胆红素升高为主、尿胆红素阴性；梗阻性以结合胆红素升高为主、尿胆红素阳性、尿胆原减少、粪色变浅。</p>","exp":{"core":"黄疸的鉴别不用死背表格，只要抓住<b>胆红素代谢三步</b>：<b>生成 → 肝摄取结合 → 胆道排泄</b>。哪一步出问题，血里哪种胆红素升高、尿里排不排得出来、肠里有没有胆红素，就全跟着变了。","steps":[{"kicker":"第 1 步 · 代谢三步","short":"生成、结合、排泄","title":"先走一遍胆红素的一生：三步代谢","html":"\n          <div class=\"pt-exp-chain\">\n            <span class=\"pt-exp-node\">衰老红细胞破坏</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">非结合胆红素（UCB）</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node hot\">肝摄取 + 葡萄糖醛酸结合</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node\">结合胆红素（CB）</span><span class=\"pt-exp-arrow\">→</span>\n            <span class=\"pt-exp-node warn\">胆道排入肠道</span>\n          </div>\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">非结合胆红素（间接胆红素）</div>\n              <p><b>脂溶性、不溶于水</b>，与白蛋白结合运输，<b>不能经肾小球滤过</b>，所以尿里查不到。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">结合胆红素（直接胆红素）</div>\n              <p><b>水溶性</b>，可经肾小球滤过；当血中结合胆红素升高时，<b>尿胆红素阳性</b>，尿色加深如浓茶。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">肠道细菌把结合胆红素变成<b>尿胆原</b>，大部分随粪便排出（氧化成粪胆素，决定粪色），少部分经肠肝循环回肝，极少量入血经肾排出。</div>"},{"kicker":"第 2 步 · 三类黄疸","short":"溶血、肝细胞、梗阻","title":"三类黄疸：一张表看血、尿、粪的变化","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th></th><th>溶血性</th><th>肝细胞性</th><th>梗阻性</th></tr></thead>\n            <tbody>\n              <tr><td><b>血胆红素</b></td><td>非结合胆红素↑为主</td><td>结合 + 非结合均↑</td><td>结合胆红素↑为主</td></tr>\n              <tr><td><b>尿胆红素</b></td><td><b>（−）</b></td><td><b>（+）</b></td><td><b>（+）</b></td></tr>\n              <tr><td><b>尿胆原</b></td><td><b>↑</b></td><td>↑或正常</td><td><b>↓或（−）</b></td></tr>\n              <tr><td><b>粪色</b></td><td><b>加深</b></td><td>正常或变浅</td><td><b>变浅，可呈陶土色</b></td></tr>\n              <tr><td><b>尿色</b></td><td>正常/加深</td><td>加深</td><td><b>深如浓茶</b></td></tr>\n              <tr><td><b>常见线索</b></td><td>贫血、脾大、网织红↑、LDH↑</td><td>ALT/AST↑、病毒学、肝病史</td><td>ALP/GGT↑、胆管扩张、皮肤瘙痒、胆囊肿大</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">记忆：<b>溶血 → 非结合胆红素多但尿里排不出 → 尿胆红素阴性，肠道尿胆原多 → 粪色深；梗阻 → 结合胆红素反流入血 → 尿胆红素阳性，肠道没胆红素 → 尿胆原少、粪色浅。</b></div>"},{"kicker":"第 3 步 · 为什么","short":"用三步代谢解释表格","title":"把表格“推”出来，而不是背出来","html":"\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">溶血性：生成太多，肝处理不过来</div>\n              <p>红细胞大量破坏 → 非结合胆红素↑。它脂溶性、不能从尿排，所以<b>尿胆红素（−）</b>；但肝脏把尽可能多的胆红素排入肠道 → 尿胆原↑ → 粪色加深、尿胆原↑。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">肝细胞性：摄取、结合、排泄都受损</div>\n              <p>既有非结合胆红素不能被摄取/结合，也有结合胆红素从受损肝细胞反流入血 → 两种胆红素都↑；结合胆红素水溶性 → <b>尿胆红素（+）</b>；肠道尿胆原可正常或↑，但肝处理能力下降。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">梗阻性：胆道堵了，胆汁反流入血</div>\n              <p>结合胆红素不能排入肠道 → 反流入血 → <b>尿胆红素（+）</b>、尿色深；肠道里没有胆红素 → <b>尿胆原↓/（−）</b>、粪色浅或陶土色；胆汁酸反流→皮肤瘙痒、心动过缓。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">做题顺序：<b>先看尿胆红素，再看尿胆原/粪色，最后看血胆红素类型</b>，几乎不会错。</div>"},{"kicker":"第 4 步 · 实验室指标","short":"结合/非结合怎么算","title":"看化验单：总胆红素、直接、间接怎么用？","html":"\n          <div class=\"pt-exp-eq\">\n            <b>总胆红素（TBil）= 结合胆红素（DBil）+ 非结合胆红素（IBil）</b><br>\n            <small>临床常报告“直接胆红素”和“间接胆红素”，分别大致对应结合和非结合胆红素</small>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>隐性黄疸</b>：血胆红素升高但 &lt; 34.2 μmol/L（2 mg/dL），皮肤巩膜不一定看得出来。</li>\n            <li><b>以非结合升高为主</b>：溶血、Gilbert 综合征、Crigler-Najjar 综合征、新生儿生理性黄疸。</li>\n            <li><b>以结合升高为主</b>：胆道梗阻、Dubin-Johnson 综合征、Rotter 综合征、肝细胞性黄疸。</li>\n            <li><b>溶血证据</b>：网织红细胞↑、LDH↑、结合珠蛋白↓、外周血涂片见破碎红细胞。</li>\n          </ul>"},{"kicker":"第 5 步 · 伴随线索","short":"影像与其他线索","title":"除了尿三胆，还要看什么？","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">肝细胞损伤</div>\n              <p>ALT、AST 明显升高，病毒性肝炎标志物、用药史、饮酒史；肝硬化可见蜘蛛痣、肝掌、脾大、腹水。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">胆汁淤积/梗阻</div>\n              <p>ALP、GGT、总胆汁酸升高，皮肤瘙痒；<b>影像学</b>：超声看胆管扩张、结石；CT/MRCP/ERCP 明确梗阻部位和原因。</p>\n            </div>\n          </div>\n          <ul class=\"pt-exp-pits\">\n            <li><b>Courvoisier 征</b>：无痛性胆囊肿大伴黄疸，提示胰头癌等恶性远端胆道梗阻（胆囊管通畅时）。</li>\n            <li><b>假性黄疸</b>：过量胡萝卜素、米帕林等使皮肤黄染，但<b>巩膜不黄</b>、血胆红素正常。</li>\n            <li><b>新生儿黄疸</b>：要警惕胆红素脑病（核黄疸），尤其是未结合胆红素明显升高时。</li>\n          </ul>"},{"kicker":"第 6 步 · 自测","short":"尿三胆判读 + 自测","title":"合上书：用尿三胆判断黄疸类型","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">生成↑ → 溶血性</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">肝处理↓ → 肝细胞性</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">排泄堵 → 梗阻性</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>非结合胆红素不溶于水、过不了肾；结合胆红素溶于水、堵了会反流入血从尿排——尿三胆就是这么来的。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>溶血：尿胆红素−，尿胆原↑，粪色深</span><span>肝细胞：尿胆红素+，尿胆原↑/正常</span><span>梗阻：尿胆红素+，尿胆原↓/无，粪色浅</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\">\n            <div class=\"pt-exp-quiz-q\">自测：①尿色深如浓茶，尿胆红素（+），尿胆原（−），粪色变浅——最可能是什么类型黄疸？②贫血、脾大、非结合胆红素升高，尿胆红素（−），尿胆原（+）——最可能是什么？</div>\n            <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n            <div class=\"pt-exp-quiz-a\">\n              <p><b>①</b> 尿胆红素（+）+ 尿胆原减少/消失 + 粪色浅 → <b>梗阻性黄疸</b>。结合胆红素反流入血从尿排出，肠道缺乏胆红素所以尿胆原和粪色都减少。</p>\n              <p><b>②</b> 贫血 + 脾大 + 非结合胆红素↑ + 尿胆红素（−）+ 尿胆原↑ → <b>溶血性黄疸</b>。非结合胆红素不能经肾排出，但肠道尿胆原生成增多。</p>\n              <p style=\"color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px\">先看尿胆红素阴/阳，再看尿胆原和粪色，最后用血胆红素验证。</p>\n            </div>\n          </div>"}],"source":"人卫《诊断学》第10版 · 第十八节 黄疸（及第七章 临床常用生物化学检测·肝功能）"}}];

  // 修正原样板章节名（让“第六章 腹部检查”正确归入分组）
  DATA.points.forEach(function(p){
    if (p.id === 'pp-peritonitis-abdominal-breathing' && p.chapter === '第六章 腹部检查') p.chapter = '第六章 腹部检查';
  });

  var v2ids = {};
  var map = {};
  ITEMS.forEach(function(item){
    v2ids[item.id] = 1;
    var idx = -1;
    for (var i = 0; i < DATA.points.length; i++) { if (DATA.points[i].id === item.id) { idx = i; break; } }
    if (idx >= 0) {
      Object.assign(DATA.points[idx], item);
      map[item.id] = DATA.points[idx];
    } else {
      var obj = Object.assign({}, item);
      DATA.points.push(obj);
      map[item.id] = obj;
    }
  });

  // 把 v2 精讲排到前面，其余旧难点保持原顺序
  var rest = DATA.points.filter(function(p){ return !v2ids[p.id]; });
  var ordered = ITEMS.map(function(it){ return map[it.id]; }).concat(rest);
  DATA.points.length = 0;
  Array.prototype.push.apply(DATA.points, ordered);

  window.__ptDeepV2 = { count: ITEMS.length, ids: ITEMS.map(function(x){ return x.id; }) };
})();

;
/* ===== points-ecg-v3.js
   难点突破 · 诊断学第一章 心电图专题（总纲 + 7 张模块精讲卡）
   - 保留 dx-ecg-basics 作为总纲并重写，新增 7 张模块卡
   - 覆盖 24 型心电图 + 课本补缺（窦性心律不齐、房速、逸搏、心房肥大、右室肥厚、血钙）
   - 每型四段式：图上怎么认 / 数字标准 / 为什么会这样 / 易错点·鉴别，配示意图与真实心电图对照
   - 依赖 points-explain-v1.js 提供的 __ptExpCard 渲染与交互
*/
(function(){
  if (typeof window === 'undefined' || typeof DATA === 'undefined') return;
  if (window.__ptEcgV3Loaded) return;
  window.__ptEcgV3Loaded = true;

  var CSS = "\n.ecg-grip{margin:0 0 9px;padding:9px 12px;border-radius:10px;background:var(--primaryBg);border-left:3px solid var(--primary);font-size:calc(14.2px * var(--fs-k));line-height:1.7;color:var(--text2)}\n.ecg-grip b{display:inline-block;margin-right:8px;color:var(--primary2);font-weight:800}\n.ecg-figgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:10px;margin:2px 0 10px;align-items:start}\n.ecg-realcol{display:flex;flex-direction:column;gap:8px;min-width:0}\n.ecg-figbox{margin:0;padding:7px;border:1px solid var(--line);border-radius:10px;background:var(--panel);overflow:hidden}\n.ecg-figbox a{display:block;cursor:zoom-in}\n.ecg-figbox img{display:block;width:100%;height:auto;border-radius:7px;background:#fff}\n.ecg-figtag{display:inline-block;font-size:calc(11.5px * var(--fs-k));font-weight:800;color:var(--primary2);background:var(--primaryBg);border:1px solid var(--line);border-radius:999px;padding:2px 8px;margin-bottom:5px;line-height:1.5}\n.ecg-figtag.real{color:var(--orange);background:var(--orangeBg)}\n.ecg-figbox figcaption{margin-top:5px;font-size:calc(12.2px * var(--fs-k));line-height:1.55;color:var(--text3)}\n.ecg-blocks{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 9px}\n.ecg-block{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:10px 12px;min-width:0}\n.ecg-block h5{margin:0 0 5px;font-size:calc(14.2px * var(--fs-k));font-weight:800;color:var(--text);display:flex;align-items:center;gap:6px;line-height:1.5}\n.ecg-block h5 i{font-style:normal;width:19px;height:19px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:#fff;background:var(--primary);flex:none}\n.ecg-block.num h5 i{background:var(--cyan)}\n.ecg-block.why h5 i{background:var(--orange)}\n.ecg-block.pit h5 i{background:#b23a48}\n.ecg-block ul{margin:0;padding-left:1.1em}\n.ecg-block li{font-size:calc(14px * var(--fs-k));line-height:1.7;margin:0 0 4px;color:var(--text2)}\n.ecg-block p{font-size:calc(14px * var(--fs-k));line-height:1.72;margin:0 0 5px;color:var(--text2)}\n.ecg-block p:last-child{margin-bottom:0}\n.ecg-block b{color:var(--text)}\n.ecg-realnote{margin:7px 0 8px;padding:9px 12px;border-radius:10px;background:var(--bg2);border:1px dashed var(--line2);font-size:calc(13.5px * var(--fs-k));line-height:1.7;color:var(--text2)}\n.ecg-realnote ul{margin:4px 0 0;padding-left:1.15em}\n.ecg-realnote li{margin:0 0 3px}\n.ecg-src{margin:4px 0 2px;font-size:calc(12px * var(--fs-k));line-height:1.65;color:var(--text3)}\n.ecg-src a{color:var(--primary2);text-decoration:underline;text-underline-offset:2px}\n@media (max-width:720px){\n  .ecg-figgrid,.ecg-blocks{grid-template-columns:1fr}\n  .ecg-realcol{gap:7px}\n  .ecg-block{padding:9px 10px}\n}\n";
  var styleEl = document.createElement('style');
  styleEl.id = 'pt-ecg-v3-style';
  styleEl.textContent = CSS;
  (document.head || document.documentElement).appendChild(styleEl);

  var ITEMS = [{"id":"dx-ecg-basics","course":"diagnostics","title":"心电图总纲：5 步读图法 + 24 型一眼认图速查","chapter":"第一章 心电图","section":"第一节 临床心电学的基本知识；第二节 心电图的测量和正常数据","tb":"教材/教材-enhanced/诊断学-第10版.html","anchor":"ch24-01","kw":"心电图","lv":3,"tags":["心电图","读图步骤","正常值","导联定位","24型速查"],"body":"<p>心电图是心脏电活动在体表的投影。先按固定五步读正常，再用导联定位异常；本卡是总纲，后面 7 张模块卡逐一展开 24 型心电图。</p>","exp":{"core":"心电图不是“心脏跳动的录像”，而是<b>心脏电活动在体表的投影</b>：<b>P 波＝心房除极，QRS＝心室除极，T 波＝心室复极</b>；不同导联只是从不同方向“看”同一颗心脏。读图先按固定五步分出正常/异常，再进入后面 7 个模块逐型突破。","steps":[{"kicker":"第 1 步 · 先懂图纸","short":"走纸、格子与导联","title":"先看懂图纸：一格代表多少时间、多少电压？","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">横轴：时间</div>\n              <p>常规走纸 <b>25 mm/s</b>：1 小格（1 mm）＝<b>0.04 s</b>；1 大格（5 mm）＝<b>0.20 s</b>。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">纵轴：电压</div>\n              <p>标准增益 <b>10 mm/mV</b>：1 小格＝0.1 mV；1 大格＝0.5 mV。若标“半电压 5 mm/mV”，振幅读数要翻倍。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">12 导联＝<b>6 个肢体导联</b>（Ⅰ、Ⅱ、Ⅲ、aVR、aVL、aVF）＋<b>6 个胸导联</b>（V1～V6）。每个导联看心脏的一个方向，所以心梗要“按导联定位”；怀疑右室或后壁心梗还要加做 V3R～V5R 或 V7～V9。</div>"},{"kicker":"第 2 步 · 波形对应","short":"P、QRS、T 各是什么","title":"一张正常心电图：每个波对应心脏的哪一步？","html":"\n          <div class=\"pt-exp-two\">\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">P 波 + PR 间期</div>\n              <p>窦房结发电 → 心房除极形成 <b>P 波</b>；冲动在房室结“等一等”（PR 段），让心房先收缩把血挤入心室。PR 间期正常 <b>0.12～0.20 s</b>。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">QRS 波群</div>\n              <p>冲动经希氏束—束支—浦肯野纤维快速下传，双侧心室几乎同步除极 → <b>窄 QRS</b>（正常 0.06～0.10 s，&lt;0.12 s）。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">ST 段 + T 波 + QT</div>\n              <p>ST 段大致在等电位线；<b>T 波＝心室复极</b>，方向与 QRS 主波一致；QT 0.32～0.44 s，QTc 正常上限约 0.44～0.45 s。</p>\n            </div>\n            <div class=\"pt-exp-mini\">\n              <div class=\"pt-exp-mini-t\">正常心率与 P 波</div>\n              <p>成人窦性心律 <b>60～100 次/分</b>；P 波在 Ⅰ、Ⅱ、aVF、V4～V6 直立，aVR 倒置；时限 &lt;0.12 s，肢体导联振幅 &lt;0.25 mV。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">传导通路任何一个环节变慢、变宽、中断，后面的图形就会依次“变形”。读心电图，就是顺着<b>窦房结 → 心房 → 房室结 → 希-浦系统 → 心室</b>找“哪一环节出了问题”。</div>"},{"kicker":"第 3 步 · 五步读图","short":"固定顺序，不漏项","title":"5 步读图法：每次都按这个顺序走","html":"\n          <div class=\"pt-exp-layers\">\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">1</div>\n              <div class=\"pt-exp-layer-t\">心律 + 心率</div>\n              <p>有没有 P 波？P 波在 Ⅱ 导联是否直立、aVR 是否倒置？每个 QRS 前是否都有 P？RR 是否规则？心率＝300÷大格数（规则时）或 1500÷小格数；不规则时数 6 秒内 QRS 数×10。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">2</div>\n              <div class=\"pt-exp-layer-t\">P 波 + PR 间期</div>\n              <p>P 波时限/振幅是否正常（双房、右房、左房肥大）？PR 是否在 0.12～0.20 s？PR 过长→一度房室阻滞；PR 缩短＋δ 波→预激。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">3</div>\n              <div class=\"pt-exp-layer-t\">QRS 波群 + 电轴</div>\n              <p>QRS 是否 &lt;0.12 s？电压是否过高（左/右室肥厚）？电轴先看 Ⅰ 和 aVF：都向上为 0°～+90° 正常；Ⅰ 上 aVF 下再看 Ⅱ（Ⅱ 上 0°～−30°，Ⅱ 下 ≤−30° 病理性左偏）；Ⅰ 下 aVF 上为右偏。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">4</div>\n              <div class=\"pt-exp-layer-t\">ST 段 + T 波</div>\n              <p>ST 段有无抬高/压低？T 波在以 R 波为主的导联是否直立？T 波高尖（高钾/超急性期心梗）、低平/倒置（缺血、低钾）；ST 抬高要按相邻导联和定位表判断。</p>\n            </div>\n            <div class=\"pt-exp-layer\">\n              <div class=\"pt-exp-layer-n\">5</div>\n              <div class=\"pt-exp-layer-t\">QT 间期 + 其他</div>\n              <p>QT 是否延长（低钾/低镁、低钙、药物、长 QT）或缩短（高钙、洋地黄、先天性短 QT）；有无异常 Q 波、U 波、起搏器信号等。</p>\n            </div>\n          </div>\n          <div class=\"pt-exp-tip\">顺序固定：<b>心律 → P/PR → QRS/电轴 → ST-T → QT</b>。先判断“是不是窦性、快不快”，再看传导、肥厚和缺血。</div>"},{"kicker":"第 4 步 · 导联定位","short":"哪个导联看哪块心肌","title":"导联定位表：心梗到底发生在哪一壁？","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>导联</th><th>主要观察部位</th><th>常见罪犯血管</th></tr></thead>\n            <tbody>\n              <tr><td><b>Ⅱ、Ⅲ、aVF</b></td><td>下壁</td><td>右冠状动脉（RCA）多见，少数回旋支</td></tr>\n              <tr><td><b>V1～V3</b></td><td>前间壁</td><td>左前降支（LAD）间隔支</td></tr>\n              <tr><td><b>V3～V5</b></td><td>前壁</td><td>左前降支（LAD）</td></tr>\n              <tr><td><b>V1～V6、Ⅰ、aVL</b></td><td>广泛前壁</td><td>左主干或 LAD 近端</td></tr>\n              <tr><td><b>Ⅰ、aVL</b></td><td>高侧壁</td><td>左回旋支（LCX）或对角支</td></tr>\n              <tr><td><b>V7～V9</b></td><td>后壁</td><td>回旋支或右冠；V1～V2 可见镜像改变（R 波增高、ST 压低）</td></tr>\n              <tr><td><b>V3R～V5R（V4R）</b></td><td>右心室</td><td>右冠状动脉近端</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">下壁心梗要加做<b>右胸导联 V3R～V5R</b>，排查右室心梗；后壁心梗看 V7～V9，别只盯 V1～V6。</div>"},{"kicker":"第 5 步 · 24 型速查","short":"24 型一眼认图","title":"24 型一眼认图速查表：先抓一句话，再进模块看推导","html":"<div class=\"tbl-wrap\"><table class=\"tbl\">\n    <thead><tr><th>图号</th><th>诊断</th><th>一句话抓手</th></tr></thead>\n    <tbody><tr><td><b>F01</b></td><td>正常心电图</td><td>窄 QRS，PR 0.12–0.20 s，每 P 后有 QRS，T 与主波同向</td></tr><tr><td><b>F02</b></td><td>心电轴</td><td>Ⅰ、aVF 看象限：都上正常；Ⅰ上 aVF 下看 Ⅱ（Ⅱ上 0°～−30°，Ⅱ下 ≤−30°）；Ⅰ下 aVF 上右偏；都下无人区</td></tr><tr><td><b>F03</b></td><td>窦性心动过速 vs 窦性心动过缓</td><td>窦性 P + 心率 >100 / <60 次/分</td></tr><tr><td><b>F04</b></td><td>窦房阻滞 vs 窦性停搏</td><td>长 P-P 是短 P-P 整倍数 / 无倍数关系，间歇内无 P</td></tr><tr><td><b>F05</b></td><td>房性期前收缩</td><td>提前 P′ 形态不同；未下传时 P′ 藏 T 波使 T 变形，后无 QRS</td></tr><tr><td><b>F06</b></td><td>室性期前收缩与完全代偿间歇</td><td>提前、无 P、QRS 宽大畸形，T 反向，完全代偿</td></tr><tr><td><b>F07</b></td><td>心房扑动</td><td>锯齿状 F 波 250–350 次/分，无等电位线，常 2:1 → 150 次/分</td></tr><tr><td><b>F08</b></td><td>心房颤动</td><td>P 消失、f 波 350–600 次/分、R-R 绝对不齐</td></tr><tr><td><b>F09</b></td><td>阵发性室上性心动过速</td><td>窄 QRS 规整心动过速 150–250 次/分，P′ 埋 QRS</td></tr><tr><td><b>F10</b></td><td>室性心动过速</td><td>连续 ≥3 个宽 QRS（>0.12 s）、频率 140～200；房室分离可确诊，夺获/融合波支持；宽 QRS 先按 VT 处理</td></tr><tr><td><b>F11</b></td><td>一度房室传导阻滞</td><td>每 P 都有 QRS，PR >0.20 s 且固定</td></tr><tr><td><b>F12</b></td><td>二度Ⅰ型房室传导阻滞</td><td>PR 逐跳延长 → P 未下传；长 RR < 2×最短 RR</td></tr><tr><td><b>F13</b></td><td>二度Ⅱ型房室传导阻滞</td><td>PR 固定，突然 P 未下传；长 RR = 2×基础 RR</td></tr><tr><td><b>F14</b></td><td>三度房室传导阻滞</td><td>P、QRS 完全无关，房率>室率；交界性窄 QRS 40–60，室性宽 QRS 20–40</td></tr><tr><td><b>F15</b></td><td>完全性右束支传导阻滞</td><td>QRS ≥0.12 s；V1 rsR′，V6 宽钝 S</td></tr><tr><td><b>F16</b></td><td>完全性左束支传导阻滞</td><td>QRS ≥0.12 s；V1 rS/QS，V5 宽钝 R 无 q，ST-T 反向</td></tr><tr><td><b>F17</b></td><td>左前分支阻滞</td><td>电轴 ≤−45°；Ⅰ/aVL qR，Ⅱ/Ⅲ/aVF rS 且 SⅢ>SⅡ</td></tr><tr><td><b>F18</b></td><td>预激综合征</td><td>PR <0.12 s + δ 波 + QRS ≥0.12 s；A 型 V1 正，B 型 V1 负</td></tr><tr><td><b>F19</b></td><td>左心室肥厚与劳损</td><td>SV1+RV5/6 增高（教材：RV5/6>2.5；RV5+SV1>4.0 mV 男、>3.5 mV 女）；V5/V6 劳损 ST-T；确诊靠超声</td></tr><tr><td><b>F20</b></td><td>心肌缺血</td><td>ST 水平/下斜型压低 + T 波对称倒置（冠状 T）</td></tr><tr><td><b>F21</b></td><td>急性心肌梗死的四期演变</td><td>超急 T 高尖 → 急性 Q 波+弓背 ST 抬高 → 亚急性 T 深倒 → 陈旧 Q 波</td></tr><tr><td><b>F22</b></td><td>高钾血症</td><td>T 波高尖窄基底 → P 低平/PR 长/QRS 宽 → P 消失/正弦波</td></tr><tr><td><b>F23</b></td><td>低钾血症</td><td>ST 压低、T 低平、U 波增高、T-U 融合、QU 延长</td></tr><tr><td><b>F24</b></td><td>洋地黄效应</td><td>R 为主导联 ST 鱼钩样下斜压低、T 双向、QT 缩短</td></tr></tbody>\n  </table></div>\n  <div class=\"pt-exp-tip\">这 24 型分布在后面 7 张模块卡里：正常与窦性节律、期前收缩与房扑房颤、阵发性心动过速、房室传导阻滞、室内阻滞与预激、肥厚缺血与心梗、电解质与药物。每型都按“图上怎么认 → 数字标准 → 为什么 → 易错鉴别”展开，并配示意图 + 真实心电图对照。</div>"},{"kicker":"第 6 步 · 实战自测","short":"5 步法实战 + 自测","title":"合上书：拿到一张图，先做哪 5 件事？","html":"\n          <div class=\"pt-exp-final\">\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">心律心率</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">P + PR</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">QRS + 电轴</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">ST-T</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">QT</span>\n            </div>\n            <div class=\"pt-exp-final-line\">一句话：<em>心电图看的是“电”，不是“肌肉”；先按五步读正常，再用导联定位异常。</em></div>\n            <div class=\"pt-exp-mnemonic\"><span>P 心房 QRS 心室</span><span>T 复极</span><span>PR 房室传导</span><span>Ⅱ Ⅲ aVF 下壁</span><span>V1-V3 前间壁</span><span>Ⅰ+aVF 看电轴</span></div>\n          </div>\n          <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：一张心电图上 P 波看不清，RR 间期绝对不齐，QRS 波群窄，最可能是什么心律失常？如果 V1～V3 导联 ST 段抬高，最可能累及哪一壁？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> P 波消失、RR 绝对不齐、QRS 窄 → <b>心房颤动</b>（需排除房扑伴不规则传导等）。</p><p><b>②</b> V1～V3 导联 ST 段抬高 → <b>前间壁</b>心肌梗死，常见罪犯血管为左前降支（LAD）间隔支。</p><p><b>③</b> 提示：先看节律和导联，不要只盯着一个 ST 段；图表正常也不能替代临床和动态复查。</p></div></div>"}],"source":"人卫《诊断学》第10版 · 第一章 心电图（第一节、第二节、第六节、第八节）；参考《心电图核心知识框架图解》《真实心电图对照集》整理"}},{"id":"dx-ecg-m1-normal-sinus","course":"diagnostics","title":"心电图模块①：正常心电图、电轴与窦性节律","chapter":"第一章 心电图","section":"第二节 心电图的测量和正常数据；第六节 心律失常（窦性心律失常）","tb":"教材/教材-enhanced/诊断学-第10版.html","anchor":"ch24-02","kw":"心电图","lv":3,"tags":["心电图","正常心电图","心电轴","窦性心动过速","窦性心动过缓","窦房阻滞","窦性停搏","窦性心律不齐"],"body":"<p>先认正常 P-QRS-T 和间期；电轴用 Ⅰ＋aVF 看象限（Ⅰ 上 aVF 下要再看 Ⅱ）；窦速/窦缓看频率，窦房阻滞看长 P-P 是否成整倍数，窦性停搏不成倍数。</p>","exp":{"core":"先认正常 P-QRS-T 和间期；电轴用 Ⅰ＋aVF 看象限（Ⅰ 上 aVF 下要再看 Ⅱ）；窦速/窦缓看频率，窦房阻滞看长 P-P 是否成整倍数，窦性停搏不成倍数。","steps":[{"kicker":"F01 · 心电图分型","short":"正常心电图","title":"F01｜正常心电图（Ⅱ 导联）","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>窄 QRS，PR 0.12–0.20 s，每 P 后有 QRS，T 与主波同向</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F01.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F01.png\" alt=\"正常心电图（Ⅱ 导联） 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F01 正常窦性心律（示意，心率约 75 次/分）：P → QRS → T 依次出现，PR 0.16 s，QT 0.37 s。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F01-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F01-1.jpg\" alt=\"正常心电图（Ⅱ 导联） 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>真实患者单导联节律条（LITFL 示例）：P-QRS-T 顺序固定，R-R 规则</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li>先找 <b>P 波</b>：圆钝、直立，后面固定跟一个 QRS —— 每个 QRS 前都有 P，才是窦性心律。</li><li><b>P-R 段</b>回到等电位线；<b>PR 间期</b>从 P 起点量到 q 起点；<b>QT 间期</b>从 q 起点量到 T 终点。</li><li><b>q、R、S</b> 组成窄 QRS；<b>ST 段</b>在等电位线上；T 波圆钝、与 R 主波同向。</li><li>节律规整：相邻 R-R 间距 4 大格（0.80 s）→ 心率 300 ÷ 4 = 75 次/分。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>P 波：时限 &lt;0.12 s，肢体导联振幅 &lt;0.25 mV，胸导联 &lt;0.20 mV；Ⅰ、Ⅱ、aVF、V4–V6 直立，aVR 倒置。</li><li>PR 间期：<b>0.12–0.20 s</b>（3–5 小格）；QRS 时限：0.06–0.10 s（正常 &lt;0.12 s，约 2–3 小格）。</li><li>ST 段：多数导联 J 点偏移 &lt;0.1 mV（V2–V3 可略高，需结合年龄、性别）。</li><li>T 波：方向与 QRS 主波一致，振幅不低于同导联 R 波的 1/10；QT 0.32–0.44 s，QTc 正常上限约 0.44–0.45 s。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>心脏电活动按固定顺序传播：<b>窦房结</b>发电（P）→ 心房除极 → <b>房室结</b>生理性延搁（PR 段，让心房先收缩把血挤入心室）→ 希氏束–束支–浦肯野纤维快速下传，双侧心室几乎同步除极（窄 QRS）→ 心室复极（ST-T）。传导通路任何一个环节变慢、变宽、中断，后面的图形就会依次“变形”。读心电图，就是顺着这条线找“哪一环节出了问题”。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li><b>不能只看一个导联。</b>一份标准心电图有 12 个导联（外加 V7–V9、V3R–V5R 等），同一颗心在不同导联的投影方向不同；本讲义为了讲清机制，多数图只画 1–3 个代表导联。</li><li><b>走纸速度、增益必须先确认。</b>25 mm/s 改成 50 mm/s，所有时限都会“翻倍”；10 mm/mV 改成 5 mm/mV，所有振幅都会“减半”。本图全部按 25 mm/s、10 mm/mV 绘制。</li><li>心电图正常 ≠ 心脏正常：稳定型冠心病、部分心肌病静息心电图可以基本正常；必要时做动态心电图、运动负荷试验或影像学检查。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：每个窄 QRS 前都有形态一致的直立 P 波，PR 间期固定，R-R 间距规则；心率可用 300÷大格数或 6 秒内 QRS 数×10 估算。</li><li>示意图只画了一条“标准曲线”并标了 PR 0.16 s、QT 0.37 s；真实图有轻微基线漂移、T 波形态个体差异，单导联节律条看不到 12 导联电轴和胸导联 R 波递增。</li><li>注意：正常成人窦性心律频率为 60～100 次/分；呼吸性窦性心律不齐时 R-R 可轻度随呼吸波动，仍属正常。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/normal-sinus-rhythm-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Normal Sinus Rhythm ECG Library</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：正常成人窦性心律，R-R 间期 4 大格（25 mm/s），心率约多少？PR 间期正常范围是多少？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 心率 = 300 ÷ 4 = <b>75 次/分</b>。</p><p><b>②</b> PR 间期正常 <b>0.12～0.20 s</b>（3～5 小格），且每个 P 后都有 QRS。</p><p><b>③</b> 读数前先确认走纸 25 mm/s、增益 10 mm/mV。</p></div></div>"},{"kicker":"F02 · 心电图分型","short":"心电轴：一眼看 Ⅰ、aVF 导联","title":"F02｜心电轴：一眼看 Ⅰ、aVF 导联","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>Ⅰ、aVF 看象限：都上正常；Ⅰ上 aVF 下看 Ⅱ（Ⅱ上 0°～−30°，Ⅱ下 ≤−30°）；Ⅰ下 aVF 上右偏；都下无人区</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F02.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F02.png\" alt=\"心电轴：一眼看 Ⅰ、aVF 导联 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F02 心电轴目测法（Ⅰ + aVF）：正常（Ⅰ、aVF 主波均向上）；左偏（Ⅰ 向上、aVF 向下）；右偏（Ⅰ 向下、aVF 向上）。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图 1/3</span>\n        <a href=\"assets/ecg/r-F02-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F02-1.jpg\" alt=\"心电轴：一眼看 Ⅰ、aVF 导联 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>正常电轴 12 导联：Ⅰ、aVF 主波均向上</figcaption>\n      </figure>\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图 2/3</span>\n        <a href=\"assets/ecg/r-F02-2.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F02-2.jpg\" alt=\"心电轴：一眼看 Ⅰ、aVF 导联 真实心电图对照 2\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>右偏示例（右室肥厚）：Ⅰ导联主波向下、aVF 主波向上</figcaption>\n      </figure>\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图 3/3</span>\n        <a href=\"assets/ecg/r-F02-3.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F02-3.jpg\" alt=\"心电轴：一眼看 Ⅰ、aVF 导联 真实心电图对照 3\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>左偏示例（左前分支阻滞）：Ⅰ主波向上、aVF 主波向下</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li>先看 <b>Ⅰ 导联</b>和 <b>aVF 导联</b>的 QRS 主波方向（主波向上＝净正向，向下＝净负向）。</li><li><b>Ⅰ 上、aVF 上</b>：0°～+90°，<b>正常电轴</b>。</li><li><b>Ⅰ 上、aVF 下</b>：电轴偏向 0° 以后，再看 <b>Ⅱ 导联</b>——Ⅱ 主波向上为 0°～−30°（轻度左偏，可为生理性）；Ⅱ 主波向下（S＞R）才是 ≤−30° 的<b>病理性左偏</b>。</li><li><b>Ⅰ 下、aVF 上</b>：+90°～+180°，<b>右偏</b>；<b>Ⅰ、aVF 都向下</b>：−90°～−180°，电轴极度右偏（“无人区”/不确定电轴）。</li><li>左前分支阻滞的典型电轴通常 ≤−45°，还要结合 Ⅰ/aVL qR、Ⅱ/Ⅲ/aVF rS（SⅢ＞SⅡ）等形态。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>正常电轴：<b>−30°～+90°</b>；左偏：<b>−30°～−90°</b>（≤−45° 才考虑左前分支阻滞）；右偏：<b>+90°～+180°</b>；极度右偏/电轴不确定：<b>−90°～−180°</b>。</li><li>精确计算：分别测 Ⅰ、Ⅲ 导联（或 Ⅰ、aVF 导联）QRS 波群正负代数和，查表或作图求合成向量；目测法用于床旁快速判断。</li><li>Ⅰ、aVF 法是“象限粗判”，0°～−30° 与 −30° 附近必须借 Ⅱ 导联或六轴系统细分。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>心室除极的综合向量正常指向左下前方（−30°～+90°）。Ⅰ 导联正极在左臂（0°），aVF 导联正极在左腿（+90°）：综合向量落在左下方时，两个导联都记到正向波；向量偏向左上（超过 −30°）时，aVF 变负、Ⅱ 也变负，就是病理性左偏；向量偏向右下（超过 +90°）时，Ⅰ 变负、aVF 仍正，就是右偏。左偏常见于左前分支阻滞、左心室肥厚、下壁心梗；右偏常见于右心室肥厚、慢性肺病、左后分支阻滞、侧壁心梗及瘦高体型。</p><p>示意图用正常、左偏、右偏三组 Ⅰ/aVF 波形表示象限关系；真实心电图里同一个电轴异常常合并右室肥厚、左前分支阻滞等原发改变。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li><b>−30°～−90° 才算病理性左偏。</b>0°～−30° 属于轻度/生理性左偏，可见于肥胖、妊娠、横位心，别直接扣“左前分支阻滞”的帽子；必须结合 Ⅱ 导联和肢体导联形态。</li><li>电轴左偏 ≠ 左心室肥厚：还要看胸导联电压、QRS 时限和 ST-T；电轴要结合 Ⅰ、Ⅱ、aVF 综合判断。</li><li>右偏别忘了查右心导联、看有无肺气肿、先心病及左后分支阻滞（后者要求 Ⅰ、aVL 呈 rS，Ⅱ、Ⅲ、aVF 呈 qR，电轴 +90°～+180°）。</li><li>双相 QRS 时看“净方向/净面积”，不能只看某一个尖峰；Ⅰ、aVF 都向下属于电轴不确定，还要排除导联错接、右位心等。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图判读：先看 Ⅰ 和 aVF 的 QRS 净方向——两者向上＝正常（0°～+90°）；Ⅰ 向下、aVF 向上＝右偏（＞+90°）；Ⅰ 向上、aVF 向下＝左偏，需再看 Ⅱ 区分 0°～−30° 与 ≤−30°；两者都向下＝极度右偏/电轴不确定。</li><li>示意图画的是 Ⅰ、aVF 主波方向；真实图里还要读胸导联和束支形态，电轴异常常由右室肥厚、左前分支阻滞、下壁心梗等原发病造成。</li><li>三张真图分别为：正常 12 导联、合并右室肥厚（RVH）的右偏、合并左前分支阻滞（LAFB）的左偏——都不是“孤立电轴异常”，实际报告必须“电轴 + 原发异常”一起写。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/normal-sinus-rhythm-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Normal Sinus Rhythm</a> · <a href=\"https://litfl.com/right-ventricular-hypertrophy-rvh-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Right Ventricular Hypertrophy (RVH)</a> · <a href=\"https://accessemergencymedicine.mhmedical.com/content.aspx?bookId=2969&sectionId=250463127\" target=\"_blank\" rel=\"noopener\">Atlas of Emergency Medicine, 5e（McGraw Hill，经 AccessEmergencyMedicine）</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：Ⅰ 导联主波向上、aVF 主波向下，Ⅱ 导联主波向上，电轴属于什么范围？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> Ⅰ 上、aVF 下 → 电轴偏向左上，先考虑左偏；再看 Ⅱ 导联。</p><p><b>②</b> Ⅱ 主波向上 → 电轴在 0°～−30°，仍属正常电轴范围（−30°～+90°）的边缘/轻度左偏，不能直接诊断左前分支阻滞。</p><p><b>③</b> 如果 Ⅱ 主波向下（S＞R），才是 ≤−30° 的病理性左偏，再结合 Ⅰ/aVL qR、Ⅱ/Ⅲ/aVF rS 判断 LAFB。</p></div></div>"},{"kicker":"F03 · 心电图分型","short":"窦性心动过速 vs 窦性心动过缓","title":"F03｜窦性心动过速 vs 窦性心动过缓","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>窦性 P + 心率 >100 / <60 次/分</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F03.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F03.png\" alt=\"窦性心动过速 vs 窦性心动过缓 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F03 上排窦性心动过速（R-R 0.50 s，约 120 次/分）；下排窦性心动过缓（R-R 1.33 s，约 45 次/分）。两排均为窦性 P 波。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图 1/2</span>\n        <a href=\"assets/ecg/r-F03-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F03-1.jpg\" alt=\"窦性心动过速 vs 窦性心动过缓 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>窦性心动过速 12 导联（约 150 次/分）：P 波在 Ⅰ、Ⅱ 直立，P 波可贴近前一 T 波</figcaption>\n      </figure>\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图 2/2</span>\n        <a href=\"assets/ecg/r-F03-2.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F03-2.jpg\" alt=\"窦性心动过速 vs 窦性心动过缓 真实心电图对照 2\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>窦性心动过缓 12 导联（约 35～38 次/分）：P 波清楚、窄 QRS；红色箭头为原文标注</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li>两排每一个 QRS 前都有形态正常的窦性 P 波，PR 间期固定 —— 说明起搏点仍在<b>窦房结</b>。</li><li>上排 R-R 只有 2.5 大格（0.50 s）→ 心率约 120 次/分，诊断<b>窦性心动过速</b>。</li><li>下排 R-R 约 6.7 大格（1.33 s）→ 心率约 45 次/分，诊断<b>窦性心动过缓</b>。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>成人窦性心律频率：<b>60–100 次/分</b>；&gt;100 次/分为窦速，&lt;60 次/分为窦缓。</li><li>窦速时 R-R &lt;0.60 s（0.60 s 对应 100 次/分）；一般窦速上限约 150–180 次/分（年轻人运动时可更高）。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>窦房结 P 细胞有 4 期自动去极化，交感神经兴奋（运动、发热、贫血、缺氧、甲亢、疼痛、咖啡因、休克）或迷走抑制使心率加快；迷走神经张力增高（运动员、睡眠、吞咽、颅内压增高）、甲状腺功能减退、病态窦房结综合征、β 受体阻滞剂等使心率减慢。窦速多为机体代偿反应，重点找原因；窦缓要分生理性与病理性，看有无头晕、乏力、黑矇、晕厥。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li><b>窦速 ≠ 室上速。</b>窦速起止平缓、频率常随原因波动，P 波正常；室上速（如 AVNRT）突发突止、频率多 150–250 次/分、P′ 常看不见。</li><li>心动过速时 P 波可能叠在前一个 T 波上，别误判为房速或房扑；必要时给迷走刺激后再看。</li><li>“心率 45 次/分”不一定是病：运动员、深度睡眠可低至 40–50 次/分；但若伴晕厥、窦性停搏 &gt;3 s 或慢-快综合征，需警惕病态窦房结综合征。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>窦速真图来自 LITFL（约150次/分）：P 波仍为窦性（Ⅰ、Ⅱ直立、aVR倒置），但心率快时 P 波常落在前一 T 波上，容易被误认成“无 P 波/房性心动过速”。</li><li>窦缓真图来自 Cureus 病例（约35～38次/分）：P 波清楚，每个 P 后跟随窄 QRS，常伴 QT 间期相应延长。原文红色箭头只是标出 Ⅰ/Ⅱ 导联，不是病变标记。</li><li>示意图把两型各画成一条理想曲线并直接写死 150 次/分、35 次/分；真实图必须按格子数（或6秒计数）自己算，而且窦速首要处理是找原因（发热、贫血、甲亢、疼痛、缺氧、心衰等）。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/sinus-tachycardia-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Sinus Tachycardia ECG Library</a> · <a href=\"https://www.cureus.com/articles/82915\" target=\"_blank\" rel=\"noopener\">Cureus · Methylprednisolone-Induced Symptomatic Sinus Bradycardia</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：窦性 P 波，心率 55 次/分，最可能是什么？若心率 115 次/分呢？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> &lt;60 次/分 → <b>窦性心动过缓</b>；&gt;100 次/分 → <b>窦性心动过速</b>，两者前提都是窦性 P 波。</p><p><b>②</b> 窦速多为代偿反应，重点找原因（发热、贫血、甲亢、缺氧、疼痛等）；窦缓要分生理性与病理性。</p><p><b>③</b> 运动员、睡眠时 40～50 次/分可属生理；若伴晕厥、长间歇 &gt;3 s 要警惕病态窦房结综合征。</p></div></div>"},{"kicker":"F04 · 心电图分型","short":"窦房阻滞 vs 窦性停搏","title":"F04｜窦房阻滞（二度Ⅱ型） vs 窦性停搏","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>长 P-P 是短 P-P 整倍数 / 无倍数关系，间歇内无 P</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F04.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F04.png\" alt=\"窦房阻滞（二度Ⅱ型） vs 窦性停搏 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F04 上排窦房阻滞：长 P-P（1.6 s）恰为短 P-P（0.8 s）的 2 倍；下排窦性停搏：长 P-P（2.65 s）与短 P-P 无倍数关系，期间 P-QRS-T 全部消失。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图 1/2</span>\n        <a href=\"assets/ecg/r-F04-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F04-1.jpg\" alt=\"窦房阻滞（二度Ⅱ型） vs 窦性停搏 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>二度Ⅱ型窦房阻滞：长 P-P 间期 = 短 P-P 间期 ×2（蓝/绿箭头示 1760 ms = 2×880 ms）</figcaption>\n      </figure>\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图 2/2</span>\n        <a href=\"assets/ecg/r-F04-2.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F04-2.jpg\" alt=\"窦房阻滞（二度Ⅱ型） vs 窦性停搏 真实心电图对照 2\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>窦性停搏：一段约 3 秒的完全无 P 波长间歇，收缩前为窦缓 30～40 次/分</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li>看长间歇（长 P-P）里有没有 P 波：两排的间歇内都<b>没有任何 P 波</b>，提示问题出在“窦房结发电”这一级，而不是房室结。</li><li>上排：短 P-P 0.8 s，长 P-P 1.6 s = 2 × 0.8 s —— 窦房结照常放电，只是这一次冲动没传出来（<b>二度窦房阻滞，2:1 型</b>）。</li><li>下排：长 P-P 2.65 s，不是 0.8 s 的整倍数 —— 窦房结<b>干脆没发电</b>（<b>窦性停搏</b>）。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>窦房阻滞（二度Ⅱ型）：长 P-P 是短 P-P 的<b>整倍数</b>（2 倍、3 倍…）。</li><li>窦性停搏：长 P-P 与短 P-P <b>无倍数关系</b>，且停搏时间通常 &gt;1.5–2.0 s 才有临床意义；&gt;3.0 s 可致晕厥（阿-斯综合征）。</li><li>二度Ⅰ型（文氏型）窦房阻滞：P-P 逐渐缩短，最后出现一次长 P-P，长 P-P &lt; 2 × 最短 P-P。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>窦房结是心脏的“发电机”，它的冲动先激动心房形成 P 波，再经窦房交界区传出。二度Ⅱ型窦房阻滞是“冲动产出正常，出口被堵”，所以间歇是基本周期的整数倍；窦性停搏是“发电机本身停摆”，间歇与基本周期不成比例。二者的共同结果是心室长时间没有血泵出，重者脑供血不足而晕厥。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li><b>最容易混淆的是“房早未下传”。</b>如果长间歇前的 T 波形态变尖、变平或有切迹，那可能藏着一个提前出现的 P′（房早未下传），此时长间歇前的 P-P 也会“看起来变长”，但真正的机制是房早重整了窦房结。</li><li>还要与<b>二度房室阻滞</b>鉴别：房室阻滞的间歇里能看到“孤零零的 P 波”，而窦房阻滞/窦性停搏的间歇里完全没有 P。</li><li>间歇期间出现的是交界性或室性逸搏（下一讲会讲），不是窦性恢复前的“异位心律”；要看逸搏的 QRS 宽窄判断逸搏水平。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图1（窦房阻滞）关键在测量：长 P-P 恰好等于正常 P-P 的整数倍（这里是 2 倍），期间没有 P 波，是二度Ⅱ型窦房阻滞的特征。</li><li>真图2（窦性停搏）是一段约3秒的空白长间歇，期间完全没有 P 波，间歇长度不是基础 P-P 的整数倍——这是与窦房阻滞最核心的区别。</li><li>示意图把 I 型、II 型和窦性停搏排得很整齐；真实图往往只记录到一次事件，需要长节律条或 Holter 才能区分，而且长间歇后常出现交界区逸搏。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://www.cureus.com/articles/200685-unveiling-a-rare-side-effect-a-report-of-a-unique-case-of-second-degree-type-2-sinoatrial-node-exit-block-induced-by-adenosine-infusion\" target=\"_blank\" rel=\"noopener\">Cureus · Second-Degree Type 2 Sinoatrial Node Exit Block after Adenosine</a> · <a href=\"https://www.cureus.com/articles/85015\" target=\"_blank\" rel=\"noopener\">Cureus · Remdesivir-Associated Sinus Arrest in COVID-19</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：长 P-P 2.4 s，基础 P-P 0.8 s，间歇内无 P 波，最可能是什么？若长 P-P 2.7 s 与 0.8 s 无倍数关系呢？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 2.4 = 3 × 0.8，长 P-P 是基础周期的整倍数，间歇内无 P → <b>二度Ⅱ型窦房阻滞</b>。</p><p><b>②</b> 长 P-P 与基础周期无倍数关系 → <b>窦性停搏</b>。</p><p><b>③</b> 若长间歇前一个 T 波变形，要排除藏在 T 波里的<b>未下传房早</b>。</p></div></div>"},{"kicker":"课本补缺 · 窦性心律失常","short":"窦性心律不齐","title":"窦性心律不齐：P 波不变，为什么 R-R 会跟着呼吸变？","html":"\n      <div class=\"ecg-grip\"><b>一眼抓手</b>窦性 P 波不变，同一导联 P-P 间期差异＞0.12 s；呼吸性者多见于青少年，多无临床意义。</div>\n      <div class=\"ecg-blocks\">\n        <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul>\n          <li>P 波形态、方向正常（Ⅰ、Ⅱ、aVF 直立，aVR 倒置），每个 P 后都有 QRS，PR 间期恒定。</li>\n          <li>同一导联上 <b>P-P 间期忽长忽短</b>，最长与最短之差＞0.12 s；呼吸性者呈周期性：吸气缩短、呼气延长。</li>\n          <li>没有“突然提前的异位 P′”，也没有“突然长间歇内无 P 波”的表现。</li>\n        </ul></section>\n        <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul>\n          <li>同一导联 <b>P-P 间期差异＞0.12 s</b>，节律为窦性。</li>\n          <li>PR 间期 0.12～0.20 s；QRS 通常窄；心率可正常或偏慢（常与窦性心动过缓并存）。</li>\n          <li>呼吸性窦性心律不齐：青少年常见，属生理现象；若与呼吸无关或伴晕厥、长间歇，要进一步查。</li>\n        </ul></section>\n        <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5>\n          <p>窦房结受迷走神经张力影响。吸气时迷走张力降低，窦房结发放加快，P-P 缩短；呼气时迷走张力升高，发放减慢，P-P 延长。青少年迷走张力较高，这种周期性变化最明显，所以叫“呼吸性窦性心律不齐”。</p>\n        </section>\n        <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul>\n          <li><b>vs 房早</b>：房早有突然提前的 P′，形态常与窦性 P 不同，伴不完全代偿；窦性心律不齐的 P 波形态始终一致，只是 P-P 周期长短变化。</li>\n          <li><b>vs 窦房阻滞 / 窦性停搏</b>：后者是突发的长间歇（P-P 成整倍数或与基础周期无倍数关系）；窦性心律不齐是渐进、周期性变化。</li>\n          <li><b>vs 房颤</b>：房颤 P 波消失、R-R 绝对不齐；窦性心律不齐每个 QRS 前都有正常窦性 P。</li>\n        </ul></section>\n      </div>\n      <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：同一导联窦性 P 波，最长与最短 P-P 差 0.18 s，无突然长间歇，最可能是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> <b>窦性心律不齐</b>（以呼吸性可能大）。</p><p><b>②</b> 诊断依据：窦性 P 波、P-P 差异＞0.12 s，无提前 P′、无长间歇。</p><p><b>③</b> 青少年、运动员或窦性心动过缓者常见，多属生理性，不需特殊治疗。</p></div></div>"},{"kicker":"模块小结 · 综合自测","short":"模块①小结与自测","title":"把窦性心律和长间歇放在一张表里：先看 P，再看 P-P","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>类型</th><th>关键判据</th><th>最容易混</th></tr></thead>\n            <tbody>\n              <tr><td><b>正常窦性心律</b></td><td>P 波 Ⅰ/Ⅱ/aVF 直立、aVR 倒置；PR 0.12～0.20 s；60～100 次/分；窄 QRS</td><td>不能只看单导联</td></tr>\n              <tr><td><b>窦性心动过速 / 过缓</b></td><td>窦性 P 波 + 心率 &gt;100 / &lt;60 次/分</td><td>窦速 ≠ 室上速</td></tr>\n              <tr><td><b>窦性心律不齐</b></td><td>窦性 P 波，同一导联 P-P 差异 &gt;0.12 s，周期性与呼吸有关</td><td>房早（提前 P′）</td></tr>\n              <tr><td><b>二度Ⅱ型窦房阻滞</b></td><td>长 P-P 为基础 P-P 的整倍数，间歇内无 P</td><td>未下传房早、窦性停搏</td></tr>\n              <tr><td><b>窦性停搏</b></td><td>长 P-P 与基础周期无倍数关系，间歇内无 P</td><td>窦房阻滞、房室阻滞（间歇内有 P）</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">长间歇先问三句：<b>间歇里有没有 P？</b>（无 P 才考虑窦房阻滞/窦停）→ <b>长 P-P 是否成整倍数？</b>（成倍数=窦房阻滞，不成=窦停）→ <b>间歇前 T 波有没有变形？</b>（有=未下传房早）。</div>\n          <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：长间歇内无 P 波：长 P-P 2.4 s、基础 P-P 0.8 s；另一份长 P-P 2.7 s 与 0.8 s 无倍数关系。分别最可能是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 2.4＝3×0.8，成整倍数 → <b>二度Ⅱ型窦房阻滞</b>。</p><p><b>②</b> 2.7 s 与 0.8 s 无倍数关系 → <b>窦性停搏</b>。</p><p><b>③</b> 若长间歇前的 T 波变尖/变形，先排除<b>未下传房早</b>（P′ 藏在 T 波里）。</p></div></div>"}],"source":"人卫《诊断学》第10版 · 第一章 心电图（第二节 心电图的测量和正常数据；第六节 心律失常（窦性心律失常））；参考《心电图核心知识框架图解》《真实心电图对照集》整理，真实图版权归原作者/出版方，仅作教学对照"}},{"id":"dx-ecg-m2-premature-af","course":"diagnostics","title":"心电图模块②：期前收缩、心房扑动与心房颤动","chapter":"第一章 心电图","section":"第六节 心律失常（期前收缩、扑动与颤动）","tb":"教材/教材-enhanced/诊断学-第10版.html","anchor":"ch24-05","kw":"心电图","lv":3,"tags":["心电图","房性早搏","室性早搏","心房扑动","心房颤动"],"body":"<p>房早看提前 P′、代偿多不完全；室早看提前宽 QRS、无 P、完全代偿；房扑看连续锯齿状 F 波（250～350）；房颤看 P 消失、f 波（350～600）＋R-R 绝对不齐。</p>","exp":{"core":"房早看提前 P′、代偿多不完全；室早看提前宽 QRS、无 P、完全代偿；房扑看连续锯齿状 F 波（250～350）；房颤看 P 消失、f 波（350～600）＋R-R 绝对不齐。","steps":[{"kicker":"F05 · 心电图分型","short":"房性期前收缩：下传型与未下传型","title":"F05｜房性期前收缩（房早）：下传型与未下传型","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>提前 P′ 形态不同；未下传时 P′ 藏 T 波使 T 变形，后无 QRS</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F05.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F05.png\" alt=\"房性期前收缩（房早）：下传型与未下传型 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F05 上排：房早下传（第 4 跳提前出现的 P′ 形态不同于窦性 P，其后 QRS 窄，代偿不完全）；下排：房早未下传（P′ 埋在前一心搏的 T 波里使 T 波变形，其后无 QRS）。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F05-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F05-1.jpg\" alt=\"房性期前收缩（房早）：下传型与未下传型 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 真实节律条：箭头与“SA reset / RR longer”标注展示房早后窦房结被重整、形成不完全代偿间歇</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>提前出现的 P′</b>：比预期窦性 P 提前，形态与窦性 P 不同（因为起搏点不在窦房结，而在心房其他部位）。</li><li>下传型：P′ 后紧跟 QRS，QRS 形态通常与窦性一致（窄）；PR 可正常或轻度延长。</li><li>未下传型：P′ 恰好落在前一个 T 波上，使 <b>T 波变形</b>（变尖、双峰或切迹），其后<b>没有 QRS</b>。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>房早联律间期常 &lt;0.60–0.80 s（越早越容易落在心房/房室结有效不应期）。</li><li><b>不完全代偿间歇</b>：房早<b>前后两个窦性 P 波</b>的间距 ＜ 2 × 正常窦性 P-P（本图 1.67 s → 3.05 s 共 1.38 s ＜ 2 × 0.76 = 1.52 s），因为房性冲动逆传侵入了窦房结，使窦房结“重新计时”；而室早多为完全代偿。</li><li>P′ 后 PR 间期 ≥0.12 s 才有可能下传（P′ 落在房室结不应期则不能下传）。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>心房肌有异位起搏点（可来自心房肌、肺静脉口等）时，会提前发放冲动。若此时房室结已度过不应期，冲动便下传形成房早；若恰逢房室结处于绝对不应期（前一个 T 波后半段），冲动被挡住，就只剩一个变形的 T 波（未下传房早）。房早下传还可伴<b>室内差异性传导</b>（QRS 增宽，多呈右束支阻滞图形），因为右束支不应期较长。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li><b>未下传房早常被误认为“窦性停搏、窦房阻滞”甚至“二度房室阻滞”。</b>关键是把长间歇前的 T 波与正常 T 波逐个对比——找到那个“长相不一样”的 T 波，就能发现藏着的 P′。</li><li>房早伴差传 vs 室早：房早伴差传前必有提前的 P′，QRS 多为 RBBB 图形，代偿多不完全；室早无前导 P，QRS 更宽大畸形，T 波反向，代偿完全。</li><li>房早频发（&gt;5–6 次/分）、成对、多源、R-on-T 或伴房速/房颤时需处理诱因（咖啡因、烟酒、缺氧、电解质紊乱、心房扩大、甲亢）。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：提早出现的 P′ 波（形态与窦性 P 不同）后跟一个窄 QRS（正常下传），随后间歇不完全代偿——前后两个窦性 P 的间距小于 2 倍正常 P-P。</li><li>示意图把 P′ 波画得清楚又独立；真实 P′ 波常埋在前一心搏的 T 波里，先对比相邻 T 波“有没有多一个尖/变形”再找早搏 P′。</li><li>真图上的箭头和“SA reset / RR longer”是 LITFL 的教学标注：提前的房性激动侵入窦房结使其重整，所以房早前后的两个窦性 P 间距不到 2 倍正常 P-P（不完全代偿）。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/premature-atrial-complex-pac/\" target=\"_blank\" rel=\"noopener\">LITFL · Premature Atrial Complex (PAC)</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：长间歇前一个 T 波变尖变形，其后没有 QRS，最可能是什么？怎么和窦性停搏区分？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> T 波里藏着提前的异位 P′，其后无 QRS → <b>未下传房早</b>。</p><p><b>②</b> 窦性停搏/窦房阻滞时长间歇前的 T 波形态正常，间歇内找不到提前 P′。</p><p><b>③</b> 逐个对比相邻 T 波形态，是识别“藏起来的 P′”的关键。</p></div></div>"},{"kicker":"F06 · 心电图分型","short":"室性期前收缩与完全代偿间歇","title":"F06｜室性期前收缩（室早）与完全代偿间歇","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>提前、无 P、QRS 宽大畸形，T 反向，完全代偿</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F06.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F06.png\" alt=\"室性期前收缩（室早）与完全代偿间歇 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F06 室早：提前出现、无前导 P 波、QRS 宽大畸形（0.16 s）、ST-T 与主波反向；室早前后两个窦性 R 波间距恰等于 2 个窦性 R-R（完全代偿）。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F06-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F06-1.jpg\" alt=\"室性期前收缩（室早）与完全代偿间歇 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>12 导联同步记录到的单个 PVC（粉色高亮）：宽大畸形 QRS、T 波与主波反向、其前无相关 P 波</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li>一宽大畸形的 QRS <b>提前出现</b>，其前<b>没有 P 波</b>。</li><li>QRS 时限 &gt;0.12 s（本图 0.16 s），形态与窦性 QRS 完全不同；T 波与 QRS 主波方向<b>相反</b>（继发性 ST-T 改变）。</li><li>早搏后有一个较长的间歇，早搏前后的两个窦性心搏间距 = 2 个窦性 R-R 周期（<b>完全代偿间歇</b>）。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>QRS 宽大畸形：≥0.12 s；联律间期（早搏与前一窦性 QRS 的距离）通常固定（单源性）。</li><li>完全代偿：<b>联律间期 + 代偿间歇 = 2 × 窦性 R-R</b>。</li><li>频发定义：常见标准为 &gt;5 次/分（或动态心电图 &gt;1000 次/24 h 需评估）；成对室早、多形性、R-on-T、连发 3 个以上（→室速）风险更高。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>室性异位起搏点位于希氏束分叉以下，冲动不经快速传导系统，而是通过心室肌细胞间缓慢传导，所以 QRS 宽大畸形；除极方向异常导致复极方向也异常，T 波与主波反向。室早的冲动一般不能逆传穿透窦房结，窦房结按原节律继续放电，所以室早只是“插队”占了心室一次，之后要等到下一次窦性冲动才激动心室 —— 前后两个窦性心搏正好差 2 个周期。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>室早 vs 房早伴室内差异传导：后者有提前的 P′，V1 多呈 rSR′，代偿多不完全；室早无 P，QRS 更宽（&gt;0.14–0.16 s），形态“丑陋”。</li><li>室早 vs 交界性早搏：交界性早搏 QRS 多为窄的（除非伴差传），可有逆行 P′（Ⅱ、Ⅲ、aVF 倒置）出现在 QRS 前或后。</li><li>室早的危险分层看：基础心脏病（尤其心梗后、心肌病、心衰）、左室射血分数、是否多形/成对/R-on-T、有无晕厥；单纯偶发室早、心脏结构正常者多为良性。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：PVC 提前出现，QRS 宽大畸形（＞0.12 s），其前没有相关 P 波，ST-T 方向与 QRS 主波相反，其后有代偿间歇。</li><li>示意图只画了一个单导联的典型 PVC；真实病例是 12 导联同步图，可通过每个导联的极性判断起源（该例为右室游离壁起源，粉色即为 PVC 所在搏动）。</li><li>注意：12 导联上 PVC 的形态在不同导联差别极大；短条图只看到一个宽 QRS 时，要排除室内差异性传导（其前有提前的 P′ 波）。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://www.mdpi.com/1660-4601/18/18/9587\" target=\"_blank\" rel=\"noopener\">MDPI · Successful Catheter Ablation of the “R on T” Ventricular Fibrillation（Int J Environ Res Public Health 2021;18:9587）</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：提前出现宽大畸形 QRS，前无 P 波，T 波与主波反向，早搏前后窦性 R 间距恰好等于 2 个窦性 RR，诊断是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 诊断<b>室性期前收缩（室早）</b>，伴<b>完全代偿间歇</b>。</p><p><b>②</b> 房早伴室内差异性传导时，前面应有提前的 P′，代偿多不完全。</p><p><b>③</b> 成对、多形、R-on-T、连发 ≥3 个风险更高，需结合基础心脏病评估。</p></div></div>"},{"kicker":"F07 · 心电图分型","short":"心房扑动：锯齿状 F 波 + 2:1","title":"F07｜心房扑动（房扑）：锯齿状 F 波 + 2:1 传导","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>锯齿状 F 波 250–350 次/分，无等电位线，常 2:1 → 150 次/分</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F07.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F07.png\" alt=\"心房扑动（房扑）：锯齿状 F 波 + 2:1 传导 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F07 心房扑动（Ⅱ 导联）：F 波频率约 300 次/分，呈连续锯齿状、无等电位线；房室 2:1 传导，心室率约 150 次/分。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F07-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F07-1.jpg\" alt=\"心房扑动（房扑）：锯齿状 F 波 + 2:1 传导 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 真实单导联（Ⅱ导联）节律条：箭头 1、2、3 标出每 3 个 F 波仅 1 个下传心室（实测 3:1 传导）</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>正常的 P 波消失</b>，代之以连续、规则、形态一致的 <b>F 波</b>，像锯齿一样一个接一个，中间<b>没有等电位线</b>。</li><li>下壁导联（Ⅱ、Ⅲ、aVF）F 波最典型（常呈倒置锯齿），V1 导联 F 波常直立。</li><li>心室律：本图每 2 个 F 波下传 1 个 QRS（2:1 传导），所以 R-R 规则，R-R 0.40 s → 约 150 次/分。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>F 波频率：典型房扑 <b>250–350 次/分</b>（常约 300 次/分）；F-F 间距 0.20 s 对应 300 次/分。</li><li>房室传导比常见 2:1、3:1、4:1；2:1 时心室率约 150 次/分，4:1 时约 75 次/分。传导比可固定也可交替（导致心律不齐）。</li><li>若 150 次/分左右的“室上速”找不到 P 波，一定记得怀疑 2:1 房扑，用迷走刺激（颈动脉窦按摩、Valsalva）或腺苷短暂增加阻滞，F 波就露出来了。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>房扑是大折返环路在心房内（典型房扑环绕三尖瓣环）不停旋转，心房以 300 次/分左右快速除极，心电图上就表现为连续锯齿状 F 波。房室结像“闸门”一样保护心室：一般不能 1:1 下传 300 次/分，最常见的 2:1 传导使心室率 150 次/分；当房室结阻滞加重（药物、迷走张力、本身病变）就变成 3:1、4:1，心室率下降且可能变齐。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li><b>2:1 房扑最易漏诊为窦性心动过速！</b>心室率固定在 150 次/分左右，F 波可能被 QRS/T 掩盖一半，必须仔细在下壁导联和 V1 找锯齿。</li><li>房扑 vs 房颤：房扑的 F 波形态、间距规则，R-R 可齐（固定传导比）或不齐；房颤的 f 波大小形态间距都不规则，R-R <b>绝对不齐</b>。</li><li>房扑 vs 房速：房速 P′ 之间有等电位线，频率多 150–250 次/分；房扑 F 波连续无等电位线、频率 250–350 次/分。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图是 3:1 传导的房扑：F-F 约 300 次/分，每 3 个 F 波仅 1 个 QRS 下传，所以心室率约 100 次/分；单导联（Ⅱ导联）上 F 波连续、无等电位线，呈典型锯齿状。</li><li>示意图画的是最经典的 2:1 房扑（F 300 次/分、心室率 150 次/分）；两者都是房扑，只是房室传导比例不同。</li><li>真实图 F 波在 Ⅱ、Ⅲ、aVF 最清楚，V1 可呈直立小波；房室比例可固定也可变，可变时 R-R 不齐，易误诊为房颤。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/atrial-flutter-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Atrial Flutter ECG Library</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：心室率约 150 次/分、节律齐，找不到 P 波，下壁导联见连续锯齿波，最可能是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 最可能<b>心房扑动 2:1 传导</b>（F 波约 300 次/分，2 个 F 下传 1 个 QRS）。</p><p><b>②</b> 重点看 Ⅱ、Ⅲ、aVF 和 V1 找连续无等电位线的 F 波；迷走刺激/腺苷可短暂增加阻滞、暴露 F 波。</p><p><b>③</b> 不要误诊为窦性心动过速；房扑 F 波规则，房颤 f 波不规则且 RR 绝对不齐。</p></div></div>"},{"kicker":"F08 · 心电图分型","short":"心房颤动","title":"F08｜心房颤动（房颤）","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>P 消失、f 波 350–600 次/分、R-R 绝对不齐</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F08.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F08.png\" alt=\"心房颤动（房颤） 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F08 心房颤动（Ⅱ 导联）：P 波消失，代之以大小、形态、间距不规则的 f 波（350–600 次/分）；R-R 间距绝对不齐。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F08-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F08-1.jpg\" alt=\"心房颤动（房颤） 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 真实房颤节律条：P 波消失、f 波粗细不等、R-R 绝对不齐</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>P 波消失</b>，基线被细碎、不规则的 <b>f 波</b>取代（粗细和间距都变来变去，没有固定周期）。</li><li><b>R-R 间距绝对不齐</b>：相邻 R-R 忽长忽短，找不到任何规律。</li><li>QRS 形态通常窄（正常室上性下传），若伴室内差异传导、束支阻滞或预激则 QRS 可宽。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>f 波频率：<b>350–600 次/分</b>；f 波振幅 ≥0.1 mV 称粗颤，&lt;0.1 mV 称细颤。</li><li>心室率：未经治疗者常 100–160 次/分（快速心室率）；控制良好者 60–100 次/分；＜60 次/分为慢心室率房颤（警惕药物过量或房室结病变）。</li><li>三大特征口诀：<b>P 波消失、f 波出现、R-R 绝对不齐</b>；临床体征常有“三不等”：第一心音强弱不等、心律绝对不齐、脉搏短绌（脉率 &lt; 心率）。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>房颤时心房内存在多个微折返或异位兴奋灶（常起源于肺静脉口），心房以 350–600 次/分乱颤，各方向冲动杂乱叠加 → 心电图上只有不规则 f 波。房室结收到乱七八糟的冲动，处于不一的不应期，只能“能传就传、不能传就挡”，于是下传心室的节律完全随机 → R-R 绝对不齐。心房失去有效收缩，血液在心房（尤其左心耳）淤滞，极易形成血栓并脱落引起脑栓塞。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>房颤 vs 房扑：房扑 F 波规则、常呈锯齿、可成比例传导；房颤 f 波不规则、R-R 绝对不齐。二者可互相转化/并存（房颤-房扑）。</li><li>房颤伴宽 QRS 时，要鉴别<b>房颤合并预激综合征</b>（旁路前传）：R-R 极不齐且 QRS 宽大畸形、心室率可极快（＞200 次/分），属危象，禁用腺苷、维拉帕米、地高辛等减慢房室结传导的药物。</li><li>房颤 vs 多源性房速（MAT）：MAT 的 P 波虽形态多样但每个 QRS 前仍有清晰 P，且房率多 &lt;250 次/分，常见于 COPD。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图三要素：窦性 P 波消失→基线细小不规则 f 波；R-R 间期绝对不齐；QRS 多数窄（室上性下传）。</li><li>示意图用合成正弦波表现 f 波，真实房颤 f 波可细可粗（V1 常见粗 f 波，容易与房扑混淆）——判据不在于 f 波大小，而在于 R-R 是否绝对不齐。</li><li>真实房颤常伴室内差异性传导（宽 QRS）或预激，需结合既往心电图；房颤血栓风险与房扑相似。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/atrial-fibrillation-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Atrial Fibrillation ECG Library</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：P 波消失、基线见细碎不规则波、R-R 绝对不齐、QRS 窄，最可能是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 诊断<b>心房颤动</b>（P 波消失、f 波 350～600 次/分、RR 绝对不齐）。</p><p><b>②</b> 房扑 F 波规则、呈锯齿状；房颤 f 波大小形态间距都不规则。</p><p><b>③</b> 房颤伴宽 QRS 且极快、RR 绝对不齐，要想到预激伴房颤，禁用房室结阻滞剂。</p></div></div>"},{"kicker":"模块小结 · 综合自测","short":"模块②小结与自测","title":"四个高频异常放在一起：早搏看提前，扑颤看 P/F，房颤看“绝对不齐”","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>类型</th><th>一眼抓手</th><th>最容易混</th></tr></thead>\n            <tbody>\n              <tr><td><b>房早</b></td><td>提前 P′ 形态不同；下传时 QRS 窄；未下传时 P′ 藏 T 波、后无 QRS；代偿不完全</td><td>室早、窦性停搏</td></tr>\n              <tr><td><b>室早</b></td><td>提前宽大畸形 QRS，前无 P，T 波与主波反向，完全代偿</td><td>房早伴差传</td></tr>\n              <tr><td><b>房扑</b></td><td>F 波 250～350 次/分，锯齿状、无等电位线；2:1 时心室率约 150 次/分</td><td>窦速、房颤</td></tr>\n              <tr><td><b>房颤</b></td><td>P 波消失、f 波 350～600 次/分、R-R 绝对不齐，QRS 多窄</td><td>房扑、多源性房速</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">心室率约 150 次/分的“规整室上速”，一定要在 Ⅱ、Ⅲ、aVF、V1 找锯齿状 F 波，想到 <b>2:1 房扑</b>；房早未下传时一定逐个对比 T 波形态。</div>\n          <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：心室率约 150 次/分、节律齐，P 波看不清，下一步最关键的动作或检查是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 先看下壁导联（Ⅱ、Ⅲ、aVF）和 V1，找连续锯齿状 F 波，考虑<b>心房扑动 2:1 传导</b>。</p><p><b>②</b> 可做迷走刺激（颈动脉窦按摩/Valsalva）或腺苷，短暂增加房室阻滞、暴露 F 波。</p><p><b>③</b> 不要直接当窦速；房颤的特点是 RR 绝对不齐，房扑固定比例时 RR 可齐。</p></div></div>"}],"source":"人卫《诊断学》第10版 · 第一章 心电图（第六节 心律失常（期前收缩、扑动与颤动））；参考《心电图核心知识框架图解》《真实心电图对照集》整理，真实图版权归原作者/出版方，仅作教学对照"}},{"id":"dx-ecg-m3-tachycardia","course":"diagnostics","title":"心电图模块③：阵发性心动过速——窄 QRS 与宽 QRS","chapter":"第一章 心电图","section":"第六节 心律失常（异位性心动过速）","tb":"教材/教材-enhanced/诊断学-第10版.html","anchor":"ch24-05","kw":"心电图","lv":3,"tags":["心电图","阵发性室上性心动过速","AVNRT","室性心动过速","房性心动过速","宽QRS心动过速"],"body":"<p>窄 QRS 规整心动过速先想 AVNRT；P′ 形态异常、迷走不能终止想到房速；宽 QRS 心动过速不能除外室上速伴差传时，一律先按室速处理。</p>","exp":{"core":"窄 QRS 规整心动过速先想 AVNRT；P′ 形态异常、迷走不能终止想到房速；宽 QRS 心动过速不能除外室上速伴差传时，一律先按室速处理。","steps":[{"kicker":"F09 · 心电图分型","short":"阵发性室上性心动过速","title":"F09｜阵发性室上性心动过速（AVNRT）","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>窄 QRS 规整心动过速 150–250 次/分，P′ 埋 QRS</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F09.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F09.png\" alt=\"阵发性室上性心动过速（AVNRT） 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F09 房室结折返性心动过速（AVNRT）：突发突止，R-R 规整（0.33 s，约 180 次/分），QRS 窄（≤0.12 s），P′ 多埋在 QRS 内。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F09-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F09-1.jpg\" alt=\"阵发性室上性心动过速（AVNRT） 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 典型慢-快型 AVNRT：窄 QRS 心动过速，P 波多埋于 QRS 内或仅见终末假 s 波/假 r′</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li>心率很快但<b>规整</b>：本图 R-R 0.33 s → 约 180 次/分。</li><li><b>QRS 窄</b>（≤0.12 s，室上性下传），形态与窦性时一致（除非伴差传或原有束支阻滞）。</li><li><b>找不到明确的 P 波</b>：AVNRT 时心房、心室几乎同时除极，逆行 P′ 常埋在 QRS 里，或只在 V1 露出一个小 r′（伪 r′）、在下壁导联露出假 s 波。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>典型 AVNRT 频率 150–250 次/分，节律绝对规整；突发突止，可持续数秒至数小时。</li><li>折返机制：房室结存在“慢道–快道”双径路，慢道前传、快道逆传形成折返。</li><li>P′ 与 QRS 关系：RP′ ＜ P′R，RP′ 常 &lt;70 ms（P′ 埋在 QRS 内或紧贴 QRS 末端）。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>AVNRT 是成人最常见的阵发性室上速。房早等触发因素使冲动沿房室结慢道缓慢下传，然后经已恢复的快道逆行回到心房，形成稳定折返环。心室通过正常希-浦系统除极，所以 QRS 窄；逆传心房的顺序异常且与心室除极时间重叠，所以 P′ 藏在 QRS 里。刺激迷走神经（Valsalva、颈动脉窦按摩）或静脉用腺苷可阻断房室结折返环而终止发作。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>窄 QRS 规整心动过速的鉴别：AVNRT、AVRT（顺向型，有旁路参与，RP′ 较长）、房速（P′ 在 QRS 前，可见）、房扑 2:1（约 150 次/分，找 F 波）。</li><li>房速与 AVNRT 鉴别不清时，心室率 150 次/分尤其要想到 2:1 房扑；腺苷可终止 AVNRT/AVRT，房速可短暂减慢/暴露 P 波，房扑会暴露 F 波。</li><li>治疗：血流动力学稳定者先迷走刺激/腺苷；不稳定（低血压、休克、心绞痛、心衰）立即同步电复律。有预激的患者禁用房室结阻滞剂治疗窄 QRS 以外的宽 QRS 心动过速。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：心率快（常 150～250 次/分）、QRS 窄而规则；P 波通常看不到（埋在 QRS 内），或仅在 Ⅱ 导联 QRS 终末呈假 s、V1 呈假 r′。</li><li>示意图把折返环和 P 波位置用文字/箭头标出；真实图看不到折返环，需要靠“窄 QRS、极规则、P 不明显”来推断，再与房速、房扑 2:1 鉴别。</li><li>真图与示意图都强调窄 QRS；若 QRS 宽，要考虑原有束支阻滞或差异性传导，不能直接套 AVNRT。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/supraventricular-tachycardia-svt-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Supraventricular Tachycardia (SVT) ECG Library</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：突发突止的窄 QRS 规整心动过速约 180 次/分，P′ 埋于 QRS 内，最可能是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> <b>房室结折返性心动过速（AVNRT）</b>：窄 QRS、节律规整、突发突止，P′ 多埋于 QRS 或呈终末假 s/假 r′。</p><p><b>②</b> 血流动力学稳定时先试迷走刺激/腺苷；不稳定立即同步电复律。</p><p><b>③</b> 与房速、房扑 2:1、AVRT 鉴别；QRS 宽时不能直接套 AVNRT。</p></div></div>"},{"kicker":"F10 · 心电图分型","short":"室性心动过速：房室分离与心室夺获","title":"F10｜室性心动过速（VT）：房室分离与心室夺获","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>连续 ≥3 个宽 QRS（>0.12 s）、频率 140～200；房室分离可确诊，夺获/融合波支持；宽 QRS 先按 VT 处理</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F10.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F10.png\" alt=\"室性心动过速（VT）：房室分离与心室夺获 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F10 室性心动过速（Ⅱ 导联）：连续宽大畸形 QRS（0.16 s），心率约 150 次/分；中间可见 P 波自顾自出现（房室分离），并有一次提前的窄 QRS（心室夺获，前有 P 波）。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F10-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F10-1.jpg\" alt=\"室性心动过速（VT）：房室分离与心室夺获 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 单形性室速节律条：连续宽大畸形 QRS，形态基本一致，心室率快而较规则</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li>连续 3 个以上<b>宽大畸形 QRS</b>，频率快（本图 R-R 0.40 s ≈ 150 次/分），节律基本规整。</li><li>QRS ≥0.12 s（本图 0.16 s），ST-T 与主波反向。</li><li><b>房室分离</b>：P 波按自己的节律（约 90 次/分）出现，与 QRS 无固定关系，常埋在 QRS/T 里不显眼。</li><li><b>心室夺获</b>：某个窦性 P 刚好赶在心室不应期之后下传，产生一个突然变窄的正常 QRS（前面有 P 波）；若室上性与室性冲动同时激动心室，则产生<b>融合波</b>。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>VT 定义：≥3 个连续室性搏动，频率多在 <b>140～200 次/分</b>（教材口径），节律可稍不齐；&lt;100 次/分多为加速性室性自主心律。</li><li>教材判断要点：① 宽大畸形 QRS，时限通常 &gt;0.12 s；② 频率常 140～200 次/分；③ 如能发现 P 波，且 P 波频率慢于 QRS、PR 无固定关系（<b>房室分离</b>），可明确诊断；④ 偶尔出现<b>心室夺获</b>或<b>室性融合波</b>，支持 VT 诊断。</li><li>鉴别困难时可用宽 QRS 心动过速鉴别流程（如 Brugada 四步）：① 胸导联有无 RS 波？无 → 倾向 VT；② RS 间期 &gt;0.10 s → 倾向 VT；③ 有房室分离 → 倾向 VT；④ V1–V2、V5–V6 是否呈典型束支阻滞形态？符合 → 倾向 SVT 伴差传，否则倾向 VT。流程是辅助，不能替代“先按 VT 处理”的安全原则。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>室速起搏点位于希氏束分叉以下，冲动缓慢地经心室肌细胞间扩布，产生的 QRS 宽大畸形。心室以 150 次/分快速跳动时，心房仍由窦房结控制按正常节律放电，两者互不相干 —— 这就是房室分离；偶尔窦性 P 落在心室脱离不应期的窗口，就能“抢”到一次下传，形成心室夺获。室速常发生于心肌梗死瘢痕、心肌病、心肌炎、离子通道病，也可由室早 R-on-T 诱发，可迅速蜕变为室颤。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>宽 QRS 心动过速一律<b>先按室速处理</b>：尤其有器质性心脏病、心梗史、心衰者，VT 概率远大于 SVT 伴差传。</li><li>SVT 伴差传的特点：常见于既往有束支阻滞图形者，V1 呈典型 rSR′，QRS 起始方向与窦性相同，无房室分离；但单凭一条不能排除 VT。</li><li>预激伴房颤：R-R 绝对不齐、QRS 宽窄多变、极快（可＞200 次/分），别误诊为 VT，也禁用房室结阻滞剂。</li><li>处理：不稳定（低血压、休克、意识改变、胸痛、心衰）→ 立即同步电复律；稳定者可用胺碘酮/利多卡因等，并寻找并纠正诱因（缺血、电解质、缺氧）。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：连续 3 个以上宽 QRS（＞0.12 s）心动过速，同一导联 QRS 形态一致=单形性；常可见房室分离（P 波与 QRS 无关）。</li><li>示意图只强调“宽大畸形、节律齐”；真实图还可看胸前导联同向性、RS 间期、有无夺获/融合波，用于与室上速伴差传鉴别。</li><li>临床原则：宽 QRS 心动过速在不能除外室上速伴差传前，应先按室速处理。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/ventricular-tachycardia-monomorphic-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Monomorphic Ventricular Tachycardia ECG Library</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：宽 QRS 心动过速，节律基本齐，可见 P 波频率慢于 QRS 且 PR 无固定关系，诊断是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 连续宽 QRS 心动过速 + P 波频率慢于 QRS、PR 无固定关系 → <b>房室分离</b>，可明确诊断<b>室性心动过速</b>。</p><p><b>②</b> 若见到心室夺获或室性融合波，也支持 VT；但并非每个 VT 都能看到。</p><p><b>③</b> 鉴别不清时先按 VT 处理；血流动力学不稳定立即同步电复律。</p></div></div>"},{"kicker":"课本补缺 · 异位性心动过速","short":"房性心动过速","title":"房性心动过速：P′ 形态不一样，为什么迷走刺激停不下来？","html":"\n      <div class=\"ecg-grip\"><b>一眼抓手</b>连续 ≥3 个房性早搏；P′ 频率 150～250 次/分，P′ 形态与窦性不同，QRS 多窄；迷走刺激可减慢心室率但不终止。</div>\n      <div class=\"ecg-blocks\">\n        <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul>\n          <li>连续出现 ≥3 个快速、规则的 <b>P′ 波</b>，P′ 形态与窦性 P 不同（可直立、倒置或双相）。</li>\n          <li>P′-P′ 规则，频率多 <b>150～250 次/分</b>；QRS 多为窄的（除非伴室内差异性传导或原有束支阻滞）。</li>\n          <li>房室传导可呈 1:1、2:1 或文氏型；刺激迷走神经/腺苷可增加房室阻滞、减慢心室率，但通常<b>不能终止</b>房速。</li>\n        </ul></section>\n        <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul>\n          <li>连续房性早搏 ≥3 个即为房速；P′ 频率多 <b>150～250 次/分</b>，节律多规则。</li>\n          <li>QRS 时限多 &lt;0.12 s；若 QRS 宽，要考虑原有束支阻滞或差异性传导。</li>\n          <li>与窦速鉴别：窦速 P 波形态正常、起止平缓；房速 P′ 形态异常，频率更快。</li>\n        </ul></section>\n        <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5>\n          <p>房速机制包括心房自律性增高和房内折返。异位房性灶快速发放冲动，经房室结下传心室；房室结来不及全部下传时，就出现 2:1 等比例的房室阻滞。常见于器质性心脏病、缺氧、电解质紊乱、甲亢以及洋地黄中毒等。</p>\n        </section>\n        <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul>\n          <li><b>vs AVNRT</b>：AVNRT 的 P′ 多埋在 QRS 内或仅露终末假 s/假 r′，突发突止，迷走刺激/腺苷常可终止；房速 P′ 在 QRS 前、形态异常，迷走多数只减慢心室率、不终止。</li>\n          <li><b>vs 房扑</b>：房扑 F 波连续呈锯齿、无等电位线，频率 250～350 次/分；房速 P′ 之间有等电位线，频率 150～250 次/分。</li>\n          <li><b>vs 窦速</b>：窦速 P 波形态与既往窦性 P 一致，心率随病因波动、起止平缓。</li>\n        </ul></section>\n      </div>\n      <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：窄 QRS 规则心动过速，QRS 前可见形态异常的 P′，迷走刺激后心室率减慢但心动过速不终止，最可能是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 最可能<b>房性心动过速</b>：P′ 形态异常、位于 QRS 前；迷走刺激增加房室阻滞使心室率减慢，但房速不终止。</p><p><b>②</b> AVNRT/AVRT 多为折返依赖房室结，迷走刺激或腺苷常直接终止。</p><p><b>③</b> 房扑 2:1 会有 F 波，腺苷可暴露锯齿；必要时行电生理检查。</p></div></div>"},{"kicker":"模块小结 · 综合自测","short":"模块③小结与自测","title":"窄 QRS 与宽 QRS：先看血流动力学，再走鉴别流程","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>类型</th><th>关键判据</th><th>最易混</th></tr></thead>\n            <tbody>\n              <tr><td><b>AVNRT</b></td><td>窄 QRS、节律绝对规整 150～250 次/分、P′ 多埋 QRS 或终末假 s/假 r′、突发突止</td><td>房速、房扑 2:1、AVRT</td></tr>\n              <tr><td><b>房性心动过速</b></td><td>P′ 形态异常、位于 QRS 前，150～250 次/分；迷走刺激可减慢心室率但不终止</td><td>AVNRT、窦速、房扑</td></tr>\n              <tr><td><b>室性心动过速</b></td><td>宽 QRS &gt;0.12 s、频率多 140～200 次/分；房室分离可确诊，夺获/融合波支持</td><td>SVT 伴差传、预激伴房颤</td></tr>\n              <tr><td><b>宽 QRS 处理原则</b></td><td>不能除外室上速伴差传时先按室速处理；不稳定立即同步电复律</td><td>不要先纠结分型而延误复律</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">宽 QRS 心动过速的“安全第一”原则：<b>有器质性心脏病/心梗史/心衰者，VT 概率远大于 SVT 伴差传</b>。血流动力学不稳定（低血压、休克、意识改变、胸痛、心衰）→ 立即同步电复律。</div>\n          <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：宽 QRS 心动过速，既往无束支阻滞，血压 80/50 mmHg，意识模糊。第一步怎么处理？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 血流动力学不稳定 → <b>立即同步电复律</b>，不要先纠结是 VT 还是 SVT 伴差传。</p><p><b>②</b> 稳定时才进一步分析房室分离、夺获/融合波、Brugada 流程等。</p><p><b>③</b> 同时寻找并纠正诱因：缺血、电解质紊乱、缺氧、药物等。</p></div></div>"}],"source":"人卫《诊断学》第10版 · 第一章 心电图（第六节 心律失常（异位性心动过速））；参考《心电图核心知识框架图解》《真实心电图对照集》整理，真实图版权归原作者/出版方，仅作教学对照"}},{"id":"dx-ecg-m4-av-block","course":"diagnostics","title":"心电图模块④：房室传导阻滞与逸搏心律","chapter":"第一章 心电图","section":"第六节 心律失常（传导阻滞、逸搏与逸搏心律）","tb":"教材/教材-enhanced/诊断学-第10版.html","anchor":"ch24-05","kw":"心电图","lv":3,"tags":["心电图","房室传导阻滞","一度房室阻滞","文氏现象","二度房室阻滞","三度房室阻滞","逸搏心律"],"body":"<p>房室阻滞的分水岭是 PR 是否恒定、是否脱落：一度只慢不漏；二度Ⅰ型逐跳变长、长 RR＜2×最短 RR；二度Ⅱ型 PR 恒定、突然脱落；三度房室完全无关、房率＞室率；逸搏是长间歇后的被动救场。</p>","exp":{"core":"房室阻滞的分水岭是 PR 是否恒定、是否脱落：一度只慢不漏；二度Ⅰ型逐跳变长、长 RR＜2×最短 RR；二度Ⅱ型 PR 恒定、突然脱落；三度房室完全无关、房率＞室率；逸搏是长间歇后的被动救场。","steps":[{"kicker":"F11 · 心电图分型","short":"一度房室传导阻滞","title":"F11｜一度房室传导阻滞","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>每 P 都有 QRS，PR >0.20 s 且固定</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F11.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F11.png\" alt=\"一度房室传导阻滞 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F11 一度房室房室传导阻滞（Ⅱ 导联）：每个 P 后都有 QRS，PR 间期固定延长为 0.30 s。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F11-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F11-1.jpg\" alt=\"一度房室传导阻滞 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>Cureus 真实 12 导联：黑色箭头标出每个 P 波对应的 PR 段，PR 固定＞0.20 s，每个 P 后均有 QRS</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>每个 P 波后都有 QRS 波群</b>，没有脱落的心搏。</li><li><b>PR 间期延长且固定</b>：本图 PR 0.30 s（超过 5 小格），各跳 PR 一致。</li><li>P 波形态正常（窦性），QRS 通常窄（若合并束支阻滞可宽）。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>正常 PR 0.12–0.20 s；<b>PR &gt;0.20 s</b>（成人）诊断一度房室阻滞；PR 常 0.21–0.35 s，严重者可达 0.4–0.5 s。</li><li>一度房室阻滞不是“阻滞到完全传不过去”，而是每次都能传，只是“路上堵车”变慢：传导延迟最常发生在<b>房室结</b>（QRS 窄时）。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>房室结像一道有延搁作用的“收费站”：正常时冲动在此停留约 0.06–0.10 s（形成 PR 段的一部分），以便心室在收缩前得到充分充盈。迷走张力增高、房室结本身退行性变、心肌缺血（下壁心梗）、心肌炎、电解质紊乱，或使用地高辛、β 受体阻滞剂、非二氢吡啶类钙通道阻滞剂（维拉帕米、地尔硫䓬）等药物时，房室结传导变慢，PR 间期就延长。只要所有 P 都能下传，心室率通常不受太大影响，多数人无症状。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>PR 显著延长（&gt;0.30–0.40 s）时，P 波可能落在前一个 T 波上，别把 P 误认为 U 波或 T 波切迹；必要时多导联对照。</li><li>一度伴窄 QRS 多见于房室结延迟（良性）；伴宽 QRS 提示可能合并 His-Purkinje 系统病变，需结合二度/三度阻滞评估。</li><li>不要与“二度Ⅰ型”混淆：二度Ⅰ型 PR 逐跳延长直至一个 P 不下传（有 QRS 脱落）；一度是“每次都传，只是都慢”。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：每个 P 波后都跟着 QRS，PR 间期恒定延长（＞0.20 s，即＞1 大格），没有 QRS 脱漏——这是一度房室阻滞的定义。</li><li>示意图只画一条延长的 PR 并标数字；真实图的黑箭头是作者标注的 PR 间期位置，实际测量要从 P 起点量到 QRS 起点。</li><li>PR 极度延长（“marked” 一度阻滞，＞0.30 s）时 P 波可以埋在前一个 T 波里，看起来像 P 波消失，需要仔细找。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://www.cureus.com/articles/326366-multimodal-management-of-supine-hypertension-with-orthostatic-hypotension-in-an-elderly-male-patient-with-parkinsons-disease\" target=\"_blank\" rel=\"noopener\">Cureus · First-Degree AV Block after Pyridostigmine</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：每个 P 波后都有 QRS，PR 间期固定 0.28 s，诊断是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> <b>一度房室传导阻滞</b>：PR &gt;0.20 s 且固定，每个 P 都下传、无 QRS 脱落。</p><p><b>②</b> 与二度Ⅰ型鉴别：二度Ⅰ型 PR 逐跳延长并出现 P 未下传。</p><p><b>③</b> PR 显著延长时 P 可能落在前一个 T 波上，别误认为 P 波消失。</p></div></div>"},{"kicker":"F12 · 心电图分型","short":"二度Ⅰ型房室传导阻滞","title":"F12｜二度Ⅰ型房室传导阻滞（文氏现象）","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>PR 逐跳延长 → P 未下传；长 RR < 2×最短 RR</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F12.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F12.png\" alt=\"二度Ⅰ型房室传导阻滞（文氏现象） 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F12 二度Ⅰ型（文氏型）：PR 间期逐跳延长（0.20 → 0.34 → 0.44 s），随后 P₄ 后面脱落一个 QRS；长 R-R 1.44 s ＜ 2 × 最短 R-R（1.88 s）。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F12-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F12-1.jpg\" alt=\"二度Ⅰ型房室传导阻滞（文氏现象） 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 真实 12 导联（文氏型）：PR 逐搏延长，直至一个 P 波后 QRS 脱漏，QRS 成组出现</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>PR 逐跳延长</b>：P₁ 0.20 s → P₂ 0.34 s → P₃ 0.44 s，越传越慢。</li><li>随后出现一个 <b>P 波后没有 QRS</b>（P₄ 未下传），形成一次心室漏搏。</li><li>漏搏后的第一个 PR 又缩短（“恢复”），之后再次逐跳延长、再漏搏 —— 周而复始，呈<b>“群聚性搏动”</b>（2–3 跳一组）。</li><li>R-R 间期：延长→漏搏前反而逐渐缩短，漏搏形成长间歇，长 R-R &lt; 2 × 最短 R-R。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>二度Ⅰ型特征：PR 递增 → 一个 P 未下传 → 长间歇；长间歇 &lt; 2 倍最短 R-R（因为漏搏前 RR 已逐渐缩短）。</li><li>二度房室阻滞定义：部分 P 波不能下传（有 P 无 QRS）；二度Ⅰ型与Ⅱ型的根本区别是<b>PR 是否逐跳变化</b>。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>二度Ⅰ型（Wenckebach 现象）阻滞部位几乎都在<b>房室结</b>。房室结细胞有“递减传导”特性：连续快速下传的冲动使房室结相对不应期逐渐后移，每一跳都比上一跳传得更慢（PR 延长）；直到某一跳冲动落在绝对不应期，下传完全中断（QRS 脱落），房室结获得充分休息后又恢复，循环往复。因此 QRS 多为窄的，预后相对好，常见于高迷走张力、下壁心梗、药物影响、运动员。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>二度Ⅰ型 vs 二度Ⅱ型：Ⅰ型 PR 逐跳变长、QRS 多窄、阻滞在房室结，常为良性；Ⅱ型 PR 固定、QRS 多宽、阻滞在希-浦系统，易进展为三度，常需起搏器。</li><li>长间歇若 &lt; 2 倍短 RR，是Ⅰ型的典型表现；但Ⅰ型一般不进展为三度阻滞，除非合并双束支病变。</li><li>不要把“房早未下传”误判为二度阻滞：房早未下传的“未下传 P”是提前出现的异位 P′，而且之前没有 PR 逐跳延长。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：PR 间期逐搏越来越长，直到一个 P 波不能下传（QRS 脱漏），随后恢复最短 PR，循环重复；QRS 呈“成组搏动”。</li><li>示意图用箭头强调逐搏延长；真实图是 LITFL 的 5:4 传导示例，常伴 R-R 间期逐搏缩短、P-P 相对规则。</li><li>鉴别：P 波后 QRS 脱漏但 PR 恒定=二度Ⅱ型；P-P 长间歇是基本 P-P 整数倍=窦房阻滞；P 波提前且形态不同=PAC 未下传。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/av-block-2nd-degree-mobitz-i-wenckebach-phenomenon/\" target=\"_blank\" rel=\"noopener\">LITFL · AV Block 2nd Degree Mobitz I (Wenckebach)</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：PR 逐搏延长后突然一个 P 未下传，随后 PR 恢复最短，诊断是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> <b>二度Ⅰ型房室传导阻滞（文氏现象）</b>。</p><p><b>②</b> 阻滞多在房室结，QRS 多窄；长 RR &lt; 2 × 最短 RR。</p><p><b>③</b> 与二度Ⅱ型区别：后者 PR 恒定、突然脱漏；与未下传房早区别：后者提前出现异位 P′。</p></div></div>"},{"kicker":"F13 · 心电图分型","short":"二度Ⅱ型房室传导阻滞","title":"F13｜二度Ⅱ型房室传导阻滞（Mobitz Ⅱ 型）","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>PR 固定，突然 P 未下传；长 RR = 2×基础 RR</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F13.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F13.png\" alt=\"二度Ⅱ型房室传导阻滞（Mobitz Ⅱ 型） 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F13 二度Ⅱ型：PR 间期恒定（0.17 s），突然出现 P₄ 未下传（无先兆延长），长 R-R 1.72 s 恰为 2 × 基础 P-P（0.86 s）。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F13-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F13-1.jpg\" alt=\"二度Ⅱ型房室传导阻滞（Mobitz Ⅱ 型） 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 真实节律条：PR 恒定，突然出现 P 波后无 QRS（箭头示脱漏的 P 波）</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>PR 间期恒定不变</b>（本图每跳 0.17 s）。</li><li>毫无预兆地出现一个 <b>P 波后无 QRS</b>（P₄ 未下传）—— 之前没有任何 PR 延长。</li><li>长 R-R 恰等于 2 倍基础周期（1.72 s = 2 × 0.86 s）；可 2:1、3:1 固定传导，也可不定比脱落。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>PR 固定（可正常或延长），突然漏搏；长 R-R = 基础 R-R 的整倍数（常见 2 倍）。</li><li>阻滞部位多在<b>希氏束以下（His-Purkinje 系统）</b>，QRS 常宽（合并束支阻滞时），但也可以窄。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>二度Ⅱ型的病变在房室结以下的快速传导系统（希氏束、双侧束支），表现为“全或无”式传导：能传就完全正常地传（PR 固定），传不过去就直接中断，不会像房室结那样逐跳变慢。因阻滞部位低、潜在起搏点不稳定，容易突然进展为三度房室阻滞、甚至心室停搏，有头晕、黑矇、晕厥者需评估植入永久起搏器（需排除可逆原因）。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>2:1 房室阻滞是个“特殊难题”：每个 P 只隔一个下传，无法看出 PR 是否在变。若 PR 延长、QRS 窄，偏Ⅰ型；PR 正常、QRS 宽，偏Ⅱ型，最终靠电生理检查定性。</li><li>与“未下传房早”鉴别：后者在预期窦性 P 之前有一个提前的 P′；Ⅱ型的未下传 P 正好落在预期窦性 P 的时间点。</li><li>与“交界性/室性逸搏心律”鉴别：二度阻滞的心房率仍由窦房结控制、P-P 规则，只是 QRS 脱落。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：下传的 P 波 PR 间期固定不变，然后突然一个 P 波后没有 QRS（脱漏），脱漏前后 PR 没有渐进变化。</li><li>示意图把比例画成固定 3:2；真实图可呈 2:1、3:1、4:1 等固定或可变比例，关键看“PR 恒定 + 突然脱漏”。</li><li>Mobitz II 多为结下（希氏束/束支）阻滞，常伴宽 QRS，容易进展为完全性房室阻滞，临床比 Mobitz I 更危险。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/av-block-2nd-degree-mobitz-ii-hay-block/\" target=\"_blank\" rel=\"noopener\">LITFL · AV Block 2nd Degree Mobitz II (Hay Block)</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：PR 恒定 0.17 s，突然一个 P 后无 QRS，长 R-R = 2 × 基础 R-R，诊断是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 诊断<b>二度Ⅱ型房室传导阻滞（Mobitz Ⅱ 型）</b>。</p><p><b>②</b> 阻滞部位多在希氏束以下（His-Purkinje 系统），QRS 常宽，容易进展为三度阻滞。</p><p><b>③</b> 有晕厥、宽 QRS 或高度阻滞者需评估起搏器（先排除可逆原因）。</p></div></div>"},{"kicker":"F14 · 心电图分型","short":"三度房室传导阻滞","title":"F14｜三度（完全性）房室传导阻滞","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>P、QRS 完全无关，房率>室率；交界性窄 QRS 40–60，室性宽 QRS 20–40</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F14.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F14.png\" alt=\"三度（完全性）房室传导阻滞 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F14 三度房室阻滞：P 波与 QRS 完全无关（房率约 100 次/分，室率慢而规则）。上排为窄 QRS 的交界性逸搏（R-R 1.50 s，约 40 次/分）；下排为宽大畸形的室性逸搏（R-R 2.00 s，约 30 次/分）。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F14-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F14-1.jpg\" alt=\"三度（完全性）房室传导阻滞 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 真实节律条：P 波与 QRS 完全无固定关系，P 率快于 QRS 率；箭头分别标出 P 波与 QRS</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>P 波与 QRS 各行其是</b>：P-P 规则（0.60 s，房率约 100 次/分），R-R 也规则但慢得多，PR 长短完全无规律。</li><li><b>心房激动全部不能下传</b>，心室由下级起搏点“救场”：这就是<b>逸搏</b>。</li><li>上排：QRS 窄 → 起搏点在<b>交界区</b>（房室交界性逸搏，40–60 次/分）。</li><li>下排：QRS 宽大畸形、T 波反向 → 起搏点在<b>心室</b>（室性逸搏，20–40 次/分），更慢、更不稳定。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>三度房室阻滞三大特点：① P 与 QRS 完全无固定关系；② P-P 规则、R-R 规则（R-R 可因逸搏点变化而不齐）；③ 心房率 &gt; 心室率。</li><li>逸搏频率：交界性 40–60 次/分（QRS 窄）；室性 20–40 次/分（QRS 宽 ≥0.12 s）。</li><li>QRS 宽窄决定预后：窄 QRS 逸搏较稳定；宽 QRS 逸搏提示阻滞位置低、心室率过慢，容易发生停搏、室颤和晕厥。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>当房室传导通路完全中断（多见于下壁心梗、药物中毒、传导系统退行性变、先天性房室阻滞、心脏术后等），心房冲动无法到达心室，心室必须靠“备用起搏点”维持跳动。交界区起搏点频率较快、经正常传导系统激动心室，所以 QRS 窄；室性起搏点位置低、频率更慢、经心室肌缓慢扩布，所以 QRS 宽大畸形。心室率过低导致脑、肾等重要器官灌注不足，可发生阿-斯综合征（突然晕厥、抽搐甚至猝死），属于急症，应尽快植入临时或永久起搏器。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>三度房室阻滞 vs 房室分离的其他原因：加速性交界性心律/室速时也可出现房室分离（心室率快于心房率），此时不是“完全阻滞”。三度阻滞的关键是<b>心房率 &gt; 心室率</b>且传导完全中断。</li><li>完全性大动脉转位？不，先看 P-QRS 关系；还要与“高度房室阻滞（2:1、3:1）”鉴别：高度阻滞仍有部分 P 下传，发现下传的 PR 固定即可判断。</li><li>心室率 30–40 次/分、QRS 宽时，还需鉴别“高钾血症、严重酸中毒、药物（β 阻滞剂/钙拮抗剂过量）”所致的宽 QRS 心动过缓，须查电解质、血药浓度。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：P-P 规则、R-R 规则，但两者各走各的、毫无关系（房室分离），心房率＞心室率；箭头分别标出 P 与 QRS。</li><li>示意图用整齐的两条节律线表示分离；真实图 QRS 可窄（交界区逸搏，较可靠）或宽（室性逸搏，更慢更不稳），并需与“干扰性房室分离”鉴别。</li><li>临床意义：完全性房室阻滞伴晕厥/心衰/长间歇属于急症，常需临时或永久起搏。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/av-block-3rd-degree-complete-heart-block/\" target=\"_blank\" rel=\"noopener\">LITFL · AV Block 3rd Degree (Complete Heart Block)</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：P-P 规则、R-R 规则但 P 与 QRS 完全无关，房率 100 次/分、室率 35 次/分，诊断是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 诊断<b>三度（完全性）房室传导阻滞</b>：P 与 QRS 完全无关，房率 &gt; 室率。</p><p><b>②</b> 窄 QRS 多为交界性逸搏（40～60 次/分）；宽 QRS 多为室性逸搏（20～40 次/分），更慢、更不稳定。</p><p><b>③</b> 伴晕厥、心衰、长间歇属于急症，常需临时或永久起搏。</p></div></div>"},{"kicker":"课本补缺 · 逸搏与逸搏心律","short":"逸搏与逸搏心律","title":"逸搏与逸搏心律：长间歇后“迟到的救场者”","html":"\n      <div class=\"ecg-grip\"><b>一眼抓手</b>长间歇后才出现、属被动保命节律：交界性 40～60 次/分（窄 QRS），室性 20～40 次/分（宽 QRS）；连续 ≥3 个为逸搏心律。</div>\n      <div class=\"ecg-blocks\">\n        <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul>\n          <li>在长间歇（窦性停搏、窦房阻滞、房室阻滞或早搏代偿）之后，延迟出现一个（逸搏）或连续 ≥3 个（逸搏心律）QRS 波群。</li>\n          <li><b>交界性逸搏</b>：QRS 窄，频率 40～60 次/分，慢而规则；可见逆行 P′（位于 QRS 前、后或埋于 QRS 内）。</li>\n          <li><b>室性逸搏</b>：QRS 宽大畸形（≥0.12 s），频率 20～40 次/分，T 波与主波反向，更慢、更不稳定。</li>\n          <li><b>房性逸搏</b>：P′ 形态与窦性不同，频率多 50～60 次/分，较少见。</li>\n        </ul></section>\n        <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul>\n          <li>仅 1～2 个为<b>逸搏</b>；连续 ≥3 个为<b>逸搏心律</b>。</li>\n          <li>交界性逸搏心律：40～60 次/分，窄 QRS，临床最常见。</li>\n          <li>室性逸搏心律：20～40 次/分，宽 QRS；房性逸搏心律：约 50～60 次/分。</li>\n        </ul></section>\n        <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5>\n          <p>正常由窦房结（最高位起搏点）主导。当高位起搏点停摆或冲动传不下去时，低位潜在起搏点被动“接班”，发出冲动维持心室跳动——这是保护性机制。起搏点位置越低，频率越慢、QRS 越宽、越不稳定：三度房室阻滞时心室就靠交界性或室性逸搏维持。</p>\n        </section>\n        <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul>\n          <li><b>逸搏 vs 早搏</b>：逸搏是长间歇后“迟到”的被动节律；早搏是提前出现的主动节律。</li>\n          <li><b>三度房室阻滞 vs 干扰性房室分离</b>：三度阻滞心房率＞心室率、房室完全无关；加速性交界性/室性心律时心室率可快于心房率。</li>\n          <li>宽 QRS 心动过缓还要排除高钾、严重酸中毒、β 阻滞剂/钙拮抗剂过量等可逆原因。</li>\n          <li>逸搏本身是“救场”，不要盲目用药压制；三度阻滞伴宽 QRS 逸搏、晕厥或长间歇需尽快起搏。</li>\n        </ul></section>\n      </div>\n      <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：长间歇后出现连续宽 QRS 心律，频率 25 次/分，最可能是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> <b>室性逸搏心律</b>：长间歇后被动出现、连续 ≥3 个、宽 QRS、20～40 次/分。</p><p><b>②</b> 交界性逸搏心律 QRS 窄，40～60 次/分。</p><p><b>③</b> 这种心率很不稳定，要立即评估血流动力学、寻找可逆原因并准备经皮/临时起搏。</p></div></div>"},{"kicker":"模块小结 · 综合自测","short":"模块④小结与自测","title":"一张表分清一度、二度Ⅰ型、二度Ⅱ型、三度与逸搏","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>类型</th><th>PR / P-QRS 关系</th><th>关键数字或形态</th></tr></thead>\n            <tbody>\n              <tr><td><b>一度房室阻滞</b></td><td>每个 P 后都有 QRS，PR 固定延长</td><td>PR &gt;0.20 s，无脱落</td></tr>\n              <tr><td><b>二度Ⅰ型（文氏）</b></td><td>PR 逐跳延长 → 一个 P 未下传 → PR 恢复</td><td>长 RR &lt; 2×最短 RR；QRS 多窄，阻滞多在房室结</td></tr>\n              <tr><td><b>二度Ⅱ型（Mobitz Ⅱ）</b></td><td>PR 恒定，突然一个 P 未下传</td><td>长 RR＝2×基础 RR；阻滞多在希-浦系统，QRS 常宽</td></tr>\n              <tr><td><b>三度房室阻滞</b></td><td>P 与 QRS 完全无关，房率 &gt; 室率</td><td>交界性逸搏 40～60 次/分（窄 QRS）；室性逸搏 20～40 次/分（宽 QRS）</td></tr>\n              <tr><td><b>逸搏与逸搏心律</b></td><td>长间歇后才出现，被动节律</td><td>1～2 个＝逸搏；连续 ≥3 个＝逸搏心律</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">二度Ⅱ型、三度伴宽 QRS 逸搏都更容易进展为心室停搏/晕厥；有晕厥、心衰、长间歇者应尽快评估临时或永久起搏（先排除药物、高钾、缺血等可逆原因）。</div>\n          <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：一份心电图 PR 固定 0.18 s，每两个 P 有一个 P 后无 QRS（2:1），心室率约 45 次/分且 QRS 宽。最可能是什么？临床上要注意什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 最可能是<b>二度Ⅱ型房室传导阻滞（2:1 传导）</b>；PR 固定 + 突然脱落，宽 QRS 提示阻滞位置偏低。</p><p><b>②</b> 2:1 阻滞单凭一份图难分Ⅰ/Ⅱ型，但 PR 正常、QRS 宽更偏Ⅱ型；有症状者需电生理评估/起搏。</p><p><b>③</b> 警惕进展为三度阻滞、心室停搏；同时查血钾、药物史、缺血等可逆因素。</p></div></div>"}],"source":"人卫《诊断学》第10版 · 第一章 心电图（第六节 心律失常（传导阻滞、逸搏与逸搏心律））；参考《心电图核心知识框架图解》《真实心电图对照集》整理，真实图版权归原作者/出版方，仅作教学对照"}},{"id":"dx-ecg-m5-bundle-wpw","course":"diagnostics","title":"心电图模块⑤：室内传导阻滞与预激综合征","chapter":"第一章 心电图","section":"第六节 心律失常（传导阻滞、预激综合征）","tb":"教材/教材-enhanced/诊断学-第10版.html","anchor":"ch24-05","kw":"心电图","lv":3,"tags":["心电图","右束支传导阻滞","左束支传导阻滞","左前分支阻滞","预激综合征","WPW"],"body":"<p>RBBB 看 V1 兔耳 + V6 宽 S；LBBB 看 V1 深 S + V5/V6 宽 R 无 q；LAFB 看电轴显著左偏 + Ⅰ/aVL qR + 下壁 rS；WPW 看 PR 短 + δ 波 + 宽 QRS，A 型 V1 正、B 型 V1 负。</p>","exp":{"core":"RBBB 看 V1 兔耳 + V6 宽 S；LBBB 看 V1 深 S + V5/V6 宽 R 无 q；LAFB 看电轴显著左偏 + Ⅰ/aVL qR + 下壁 rS；WPW 看 PR 短 + δ 波 + 宽 QRS，A 型 V1 正、B 型 V1 负。","steps":[{"kicker":"F15 · 心电图分型","short":"完全性右束支传导阻滞","title":"F15｜完全性右束支传导阻滞（CRBBB）","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>QRS ≥0.12 s；V1 rsR′，V6 宽钝 S</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F15.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F15.png\" alt=\"完全性右束支传导阻滞（CRBBB） 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F15 完全性右束支阻滞：V1 呈 rsR′ 型（兔耳征），V6 呈宽钝 S 波（≥0.04 s），QRS 时限 0.14 s。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图 1/2</span>\n        <a href=\"assets/ecg/r-F15-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F15-1.jpg\" alt=\"完全性右束支传导阻滞（CRBBB） 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 孤立性 RBBB 12 导联：V1～V3 呈 rsR′（兔耳征），Ⅰ、aVL、V5、V6 见宽钝 S 波</figcaption>\n      </figure>\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图 2/2</span>\n        <a href=\"assets/ecg/r-F15-2.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F15-2.jpg\" alt=\"完全性右束支传导阻滞（CRBBB） 真实心电图对照 2\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 局部放大：V1 的 RSR′ 与 V6 的宽钝 S 波（图中直接标出 R、S、R′）</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>V1 导联</b>：QRS 呈 <b>rsR′（M 型）</b>，R′ 宽而高，构成“兔耳”；V1 的 T 波常倒置（继发性改变）。</li><li><b>V6 导联</b>：R 波后有一个<b>宽而粗钝的 S 波</b>（时限 ≥0.04 s，且 S 波时限 &gt; R 波时限）；Ⅰ、aVL 也可见宽 S。</li><li>QRS 总时限 <b>≥0.12 s</b>（完全性）；0.10–0.11 s 为不完全性 RBBB。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>QRS ≥0.12 s；V1 R′ 峰时间 &gt;0.05 s；V6 S 波宽 ≥0.04 s。</li><li>继发性 ST-T 改变：V1–V3 T 波倒置伴 ST 段压低，V5–V6 T 波直立 —— 这是“除极顺序异常导致复极异常”，不是缺血，不要误诊为前间壁心梗。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>正常情况下左右束支同时下传，双室同步除极，QRS 窄。右束支阻滞时，室间隔和左心室先正常除极（形成初始 r、s），右心室延迟除极的向量指向右前方，所以在面对右室的 V1 形成第二个向上的 R′，在面向左室的 V6 形成背离的宽 S 波。因为右室最后缓慢除极，复极顺序也随之改变，V1 出现 T 波倒置。常见于右室负荷过重（肺心病、肺栓塞、右室肥厚）、房间隔缺损、冠心病、心肌炎、传导系统退行性变，也可见于健康人。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>RBBB 图形容易掩盖前间壁心梗（V1–V2 的 rSR′ 可能被当成 Q 波），也可能模拟前间壁心梗；需结合 ST 段动态演变、心肌酶和临床。</li><li>V1 宽大 R 波还可见于右室肥厚、后壁心梗、A 型预激、室性心律；RBBB 的特征是“初始 r 后跟 S，再跟 R′”，且 V6 有宽钝 S。</li><li>不完全性 RBBB（QRS &lt;0.12 s）在健康年轻人中可见；新出现的完全性 RBBB 合并胸痛、呼吸困难要想到急性肺栓塞。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：QRS≥0.12 s；V1～V2 呈 rsR′/M 型（终末 R′ 高而宽）；Ⅰ、V5、V6 有宽钝 S 波；V1～V2 继发性 T 波倒置。</li><li>示意图把 V1 画成“M 形”、V6 画成“W 形（宽 S）”；真实 12 导联中 V1 的 r 常很小，终末 R′ 才是主角，V6 的 S 波宽而不一定很深。</li><li>真实图常合并左前分支阻滞（双分支阻滞），此时电轴左偏；孤立性 RBBB 电轴多正常。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/right-bundle-branch-block-rbbb-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Right Bundle Branch Block (RBBB)</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：QRS 0.14 s，V1 呈 rsR′，V6 有宽钝 S 波，诊断是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 诊断<b>完全性右束支传导阻滞（CRBBB）</b>。</p><p><b>②</b> V1 的 rsR′（兔耳）和 V6 宽钝 S 是核心；V1–V2 T 波倒置多属继发改变，不等于前间壁心梗。</p><p><b>③</b> 若合并左前分支阻滞（电轴显著左偏），就是双分支阻滞，晕厥者需评估起搏。</p></div></div>"},{"kicker":"F16 · 心电图分型","short":"完全性左束支传导阻滞","title":"F16｜完全性左束支传导阻滞（CLBBB）","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>QRS ≥0.12 s；V1 rS/QS，V5 宽钝 R 无 q，ST-T 反向</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F16.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F16.png\" alt=\"完全性左束支传导阻滞（CLBBB） 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F16 完全性左束支阻滞：V1 呈 rS/QS 型（S 波宽深），V5 呈宽大、有切迹的 R 波且无 q 波，伴继发性 ST-T 反向；QRS 0.15 s。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F16-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F16-1.jpg\" alt=\"完全性左束支传导阻滞（CLBBB） 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL LBBB 12 导联：V1～V3 深宽 S，Ⅰ、aVL、V5、V6 宽钝/切迹 R，无间隔 q 波，ST-T 反向</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>V1 导联</b>：呈 <b>rS 或 QS</b>，S 波宽而深，r 波很小；ST 段轻度抬高、T 波直立（继发改变）。</li><li><b>V5/V6 导联</b>：宽阔、<b>顶部有切迹（M 型）的 R 波</b>，<b>没有生理性 q 波</b>；ST 段下斜压低、T 波倒置（与主波反向）。</li><li>QRS 时限 ≥0.12 s（本图 0.15 s）；电轴可正常或左偏。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>QRS ≥0.12 s；V5、V6 R 峰时间 &gt;0.06 s；V5/V6 无 q 波（室间隔自左向右除极消失）。</li><li>ST-T 改变方向与 QRS 主波相反（V1 抬高、V5/V6 压低），属继发性改变；若同向（如 V5 ST 抬高）要高度警惕合并急性心梗。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>左束支阻滞时，室间隔不能从左侧先除极，而是由右室经室间隔向右→左缓慢除极，随后左心室游离壁再依次除极，整个心室除极过程漫长且方向异常：V1 面对远离的除极波形成深宽 S，V5/V6 面对缓慢靠近的除极波形成宽大、有切迹的 R 且丢失正常间隔 q 波。LBBB 极少见于完全健康人，常提示器质性心脏病：高血压、冠心病、心肌病、主动脉瓣狭窄、传导系统纤维化等。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li><b>LBBB 会掩盖或模拟心肌梗死</b>：V1–V3 的 ST 抬高可能是继发改变，也可能是急性前壁心梗。新发 LBBB 伴缺血性胸痛不能孤立地等同于 STEMI，应按急性冠脉综合征紧急评估，结合 Sgarbossa 标准和动态心电图/标志物。</li><li>LBBB vs 右室起搏心律：二者图形相似（V1 深 S、V6 宽 R），但起搏心律 QRS 前有起搏钉。</li><li>LBBB vs 左心室肥厚：LVH 的 QRS 也增高/增宽，但通常保留 V5/V6 的 q 波、QRS 多 &lt;0.12 s，且 SV1+RV5 电压明显增高。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：QRS≥0.12 s；V1 呈 QS 或 rS（深宽 S），Ⅰ、aVL、V5、V6 呈宽钝/切迹 R 波且无 q 波；ST-T 与 QRS 主波方向相反（适当 discordance）。</li><li>示意图突出 V1 深 S 和 V6 宽 R；真实图常见电轴左偏、胸导联 R 波递增不良，且 V2～V4 可有明显 ST 段抬高——这是继发改变，不能直接当急性前壁心梗。</li><li>LBBB 时左室肥厚、心梗的常规电压/Q 波标准失效；胸痛患者新发 LBBB 需按急性冠脉综合征紧急评估（孤立新发 LBBB 不再直接等同于 STEMI，需结合 Sgarbossa 标准与临床）。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/left-bundle-branch-block-lbbb-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Left Bundle Branch Block (LBBB)</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：QRS 0.15 s，V1 深宽 S，V5/V6 宽钝 R 且无 q 波，ST-T 与主波反向，诊断是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 诊断<b>完全性左束支传导阻滞（CLBBB）</b>。</p><p><b>②</b> V1–V3 ST 抬高可能是继发改变；新发 LBBB 伴胸痛不能孤立等同于 STEMI，要按急性冠脉综合征紧急评估。</p><p><b>③</b> 与右室起搏心律鉴别：起搏心律 QRS 前有起搏钉。</p></div></div>"},{"kicker":"F17 · 心电图分型","short":"左前分支阻滞","title":"F17｜左前分支阻滞（LAFB）","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>电轴 ≤−45°；Ⅰ/aVL qR，Ⅱ/Ⅲ/aVF rS 且 SⅢ>SⅡ</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F17.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F17.png\" alt=\"左前分支阻滞（LAFB） 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F17 左前分支阻滞：Ⅰ、aVL 呈 qR 型；Ⅱ、Ⅲ、aVF 呈 rS 型，SⅢ ＞ SⅡ；电轴显著左偏（≤ −45°）。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F17-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F17-1.jpg\" alt=\"左前分支阻滞（LAFB） 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>ECGBook 真实 12 导联：电轴左偏（＞-30°），Ⅰ、aVL 呈 qR，Ⅱ、Ⅲ、aVF 呈 rS（SⅢ＞SⅡ），QRS 窄</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li>肢体导联：<b>Ⅰ、aVL 呈 qR 型</b>（小 q、高 R）。</li><li>下壁导联：<b>Ⅱ、Ⅲ、aVF 呈 rS 型</b>（小 r、深 S），而且 <b>SⅢ &gt; SⅡ</b>。</li><li>电轴显著左偏：≤ −45°（至少 &lt; −30°）；QRS 时限多 &lt;0.12 s（约 0.08–0.10 s）。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>电轴 ≤ −45°（部分标准将 −45°～−90° 列为诊断必需）；aVL 的 R 波振幅 ≥ RⅠ；QRS 时限 &lt;0.12 s（除非合并束支阻滞）。</li><li>胸导联 V1–V3 常呈 rS，V4–V6 可出现较深 S 波（顺钟向转位），容易被误认为前壁缺血。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>左束支在室间隔上部发出左前分支（支配左室前上壁）和左后分支（支配左室后下壁）。左前分支细长、只有一支冠状动脉供血（前降支），容易在冠心病、高血压、心肌病、传导系统退变中受损。左前分支阻滞后，左室前上壁最后除极，除极向量指向左上方 → 电轴显著左偏，Ⅰ、aVL 朝向量方向呈 qR，Ⅱ、Ⅲ、aVF 背向量方向呈 rS（且 Ⅲ 导联与向量最相反，所以 SⅢ 最深）。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>电轴左偏 ≠ LAFB：还要看 Ⅰ、aVL 是否 qR，Ⅱ、Ⅲ、aVF 是否 rS，且 SⅢ&gt;SⅡ；单纯左偏（−30°～−45°）可能只是横位心。</li><li>LAFB vs 下壁心梗：LAFB 在Ⅱ、Ⅲ、aVF 是 rS（有初始小 r），下壁心梗是 QS 或 QR（初始向下的病理性 Q），且下壁心梗常伴 ST-T 演变。</li><li>LAFB 可掩盖下壁心梗的 Q 波（rS 中的 r 让 Q 波不典型），临床怀疑时结合心肌损伤标志物、超声和动态心电图。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：电轴显著左偏；Ⅰ、aVL 呈 qR 型，Ⅱ、Ⅲ、aVF 呈 rS 型（SⅢ＞SⅡ）；QRS 时限正常或仅轻度延长（＜0.12 s）。</li><li>示意图用箭头表示向量向左上；真实图必须排除其他导致左偏的原因：LBBB、下壁心梗（Ⅱ/Ⅲ/aVF 病理性 Q 波）、预激、左室肥厚、肺气肿等。</li><li>LAFB 本身多为良性或提示传导系统病变，但若合并 RBBB 即为双分支阻滞，晕厥患者需评估起搏指征。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://www.ecgbook.com/lafb/\" target=\"_blank\" rel=\"noopener\">ECGBook · Left Anterior Fascicular Block (LAFB)</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：电轴 −55°，Ⅰ、aVL 呈 qR，Ⅱ、Ⅲ、aVF 呈 rS 且 SⅢ＞SⅡ，QRS 0.09 s，诊断是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 诊断<b>左前分支阻滞（LAFB）</b>。</p><p><b>②</b> 关键：电轴显著左偏（≤−45°）+ Ⅰ/aVL qR + 下壁 rS（SⅢ＞SⅡ），QRS &lt;0.12 s。</p><p><b>③</b> 与下壁心梗鉴别：LAFB 下壁导联有初始小 r；下壁心梗为病理性 Q/QS 并伴演变。</p></div></div>"},{"kicker":"F18 · 心电图分型","short":"预激综合征：A 型与 B 型","title":"F18｜预激综合征（WPW）：A 型与 B 型","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>PR <0.12 s + δ 波 + QRS ≥0.12 s；A 型 V1 正，B 型 V1 负</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F18.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F18.png\" alt=\"预激综合征（WPW）：A 型与 B 型 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F18 预激综合征（V1 导联）：PR 间期缩短（<0.12 s），QRS 起始部粗钝（δ 波），QRS 总时限 ≥0.12 s；A 型 V1 主波向上，B 型 V1 主波向下。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F18-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F18-1.jpg\" alt=\"预激综合征（WPW）：A 型与 B 型 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>ECGBook 真实 WPW A 型 12 导联：PR 缩短、QRS 起始粗钝 delta 波、V1 主波向上</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>PR 间期缩短</b>：&lt;0.12 s（本图约 0.10 s），P 波后几乎立刻接 QRS。</li><li>QRS 起始部有粗钝、缓慢上升的 <b>δ 波（delta 波）</b>，使 QRS 总时限 ≥0.12 s；QRS 终末部分正常。</li><li><b>P-J 间期正常</b>（因为旁路和正常通路最终在心室汇合，整体心室除极结束时间不变）。</li><li>分型：<b>A 型</b> V1（及 V2）主波向上（δ 波向上）——旁路在左房室之间；<b>B 型</b> V1 主波向下（呈 QS 或 rS）——旁路在右房室之间。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>三联征：PR &lt;0.12 s + δ 波 + QRS ≥0.12 s；常伴继发性 ST-T 改变（与 δ 波方向相反）。</li><li>间歇性预激（有时出现有时消失）提示旁路不应期较长，猝死风险较低；但预激合并房颤时若旁路不应期短，可快速下传导致室颤。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>正常房室之间只有房室结一条通路，且房室结有“延搁”作用形成 PR 段。WPW 患者先天存在一条额外的房室旁路（Kent 束），它绕过房室结快速把心房冲动直接传给心室肌，于是部分心室肌提前被“预激”（PR 缩短、起始 δ 波）；随后冲动再经正常传导系统下传，与预激波融合形成宽 QRS，但整个心室除极结束时间与正常相同，所以 P-J 间期正常。旁路与正常通路可构成折返环，引起阵发性室上速（AVRT）。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>预激图形 vs 束支阻滞：预激 PR 短、有 δ 波；RBBB/LBBB 的 PR 正常、无 δ 波，且 QRS 形态有固定束支阻滞特征。</li><li>预激 vs 心肌梗死：A 型预激的 V1 高 R、δ 波可能模拟后壁心梗；B 型 V1 负向可模拟前间壁心梗，均需结合 PR 短、δ 波、既往图鉴别。</li><li><b>预激合并房颤/房扑是危象</b>：冲动经旁路 1:1 快速下传，QRS 宽大畸形、R-R 绝对不齐、心率可＞250 次/分，可蜕变为室颤。禁用腺苷、维拉帕米、地高辛等阻滞房室结的药物（可能反而促进旁路传导），应选用普鲁卡因胺、伊布利特或直接同步电复律。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图三特征：PR 间期＜0.12 s；QRS 起始部粗钝（delta 波）；QRS 增宽；ST-T 继发性改变与 QRS 主波相反。</li><li>V1 主波向上= A 型（左侧旁路），容易伪装成右室肥厚或前间壁心梗；V1 主波向下= B 型（右侧旁路），易伪装成 LBBB。示意图画了 delta 波机制，真实图 delta 波只在部分导联明显。</li><li>WPW 合并房颤时旁路快速前传可诱发室颤；禁用单纯房室结阻滞剂（如维拉帕米/地高辛），需按预激伴房颤处理。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://www.ecgbook.com/wpw-syndrome\" target=\"_blank\" rel=\"noopener\">ECGBook · Wolff-Parkinson-White (WPW) Syndrome</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：PR 0.09 s，QRS 起始粗钝 δ 波，QRS 0.13 s，V1 主波向上，诊断与分型是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 诊断<b>预激综合征（WPW）A 型</b>：PR 短 + δ 波 + QRS 增宽。</p><p><b>②</b> A 型 V1 主波向上（左侧旁路）；B 型 V1 主波向下（右侧旁路）。</p><p><b>③</b> 合并房颤/房扑时禁用腺苷、维拉帕米、地高辛等房室结阻滞剂，需按预激伴房颤处理。</p></div></div>"},{"kicker":"模块小结 · 综合自测","short":"模块⑤小结与自测","title":"宽 QRS 与电轴异常：束支阻滞、分支阻滞、预激怎么分","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>类型</th><th>核心图形</th><th>关键数字 / 鉴别</th></tr></thead>\n            <tbody>\n              <tr><td><b>完全性 RBBB</b></td><td>V1 呈 rsR′（兔耳），V6 宽钝 S</td><td>QRS ≥0.12 s；V1 继发 T 倒置不等于前间壁心梗</td></tr>\n              <tr><td><b>完全性 LBBB</b></td><td>V1 呈 rS/QS，V5/V6 宽钝 R 无 q，ST-T 与主波反向</td><td>QRS ≥0.12 s；新发 LBBB 伴胸痛按 ACS 评估，不孤立等同 STEMI</td></tr>\n              <tr><td><b>左前分支阻滞</b></td><td>Ⅰ、aVL 呈 qR；Ⅱ、Ⅲ、aVF 呈 rS（SⅢ＞SⅡ）</td><td>电轴 ≤−45°；QRS &lt;0.12 s；与下壁心梗鉴别看初始小 r</td></tr>\n              <tr><td><b>WPW 预激</b></td><td>PR 缩短 + δ 波 + QRS 增宽；A 型 V1 正，B 型 V1 负</td><td>PR &lt;0.12 s；合并房颤禁用房室结阻滞剂</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">RBBB + 左前分支阻滞＝双分支阻滞；RBBB + 左后分支阻滞＝双分支阻滞；双分支阻滞 + 一度房室阻滞≈三分支病变，有晕厥者需评估起搏。</div>\n          <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：V1 呈 rsR′、QRS 0.13 s、V6 宽 S，同时电轴 −50°，Ⅰ/aVL 呈 qR，Ⅱ/Ⅲ/aVF 呈 rS。诊断是什么组合？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> <b>完全性右束支传导阻滞（CRBBB）＋左前分支阻滞（LAFB）</b>，即双分支阻滞。</p><p><b>②</b> 依据：V1 rsR′ + QRS≥0.12 s 为 CRBBB；电轴≤−45° + Ⅰ/aVL qR + 下壁 rS 为 LAFB。</p><p><b>③</b> 若伴晕厥、PR 延长或间歇性三度阻滞，需评估起搏器。</p></div></div>"}],"source":"人卫《诊断学》第10版 · 第一章 心电图（第六节 心律失常（传导阻滞、预激综合征））；参考《心电图核心知识框架图解》《真实心电图对照集》整理，真实图版权归原作者/出版方，仅作教学对照"}},{"id":"dx-ecg-m6-hypertrophy-ischemia-mi","course":"diagnostics","title":"心电图模块⑥：心房/心室肥厚、心肌缺血与梗死","chapter":"第一章 心电图","section":"第三节 心房肥大和心室肥厚；第四节 心肌缺血与ST-T改变；第五节 心肌梗死","tb":"教材/教材-enhanced/诊断学-第10版.html","anchor":"ch24-03","kw":"心电图","lv":3,"tags":["心电图","心房肥大","右心室肥厚","左心室肥厚","心肌缺血","心肌梗死","STEMI"],"body":"<p>肥厚看电压、电轴和 P 波形态；心内膜下缺血看 ST 压低 + 对称 T 倒置；STEMI 看相邻导联 ST 抬高和四期演变，单次正常不能排除心梗。</p>","exp":{"core":"肥厚看电压、电轴和 P 波形态；心内膜下缺血看 ST 压低 + 对称 T 倒置；STEMI 看相邻导联 ST 抬高和四期演变，单次正常不能排除心梗。","steps":[{"kicker":"课本补缺 · 心房肥大","short":"心房肥大","title":"心房肥大：P 波是“长高”还是“变宽”？","html":"\n      <div class=\"ecg-grip\"><b>一眼抓手</b>右房肥大→P 波高尖（≥0.25 mV，肺型 P 波）；左房肥大→P 波增宽（≥0.12 s）、双峰间距≥0.04 s（二尖瓣型 P 波）。</div>\n      <div class=\"ecg-blocks\">\n        <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul>\n          <li><b>右心房肥大</b>：Ⅱ、Ⅲ、aVF 导联 P 波尖而高耸；V1 导联 P 波直立时振幅≥0.15 mV，或正负双向的算术和≥0.20 mV；P 波时限多不延长。</li>\n          <li><b>左心房肥大</b>：Ⅰ、Ⅱ、aVL 导联 P 波增宽≥0.12 s，常呈双峰，两峰间距≥0.04 s；V1 导联 P 波呈先正后负，终末负向波深宽。</li>\n          <li><b>双心房肥大</b>：P 波既增宽≥0.12 s 又增高≥0.25 mV；V1 导联 P 波高大双相。</li>\n        </ul></section>\n        <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul>\n          <li>右房：P 波振幅 <b>≥0.25 mV</b>（Ⅱ、Ⅲ、aVF 最突出）；V1 直立 P≥0.15 mV；P 波电轴右移＞75°。</li>\n          <li>左房：P 波时限 <b>≥0.12 s</b>，双峰距 <b>≥0.04 s</b>；V1 终末电势 PtfV1 绝对值 <b>≥0.04 mm·s</b>。</li>\n          <li>双房：P 波增宽≥0.12 s 且振幅≥0.25 mV，V1 高大双相。</li>\n        </ul></section>\n        <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5>\n          <p>正常右心房先除极、左心房后除极。右房肥大时除极振幅增大、时间常不明显延长，所以 P 波“长高”；左房肥大时左房最后除极时间延长、终末向量指向后方，所以 P 波“变宽、双峰”，V1 终末负向波加深加宽。</p>\n        </section>\n        <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul>\n          <li>“肺型 P 波”“二尖瓣型 P 波”并非病因特异，也可见于心房内传导阻滞、心房负荷增加、肺栓塞、心房梗死；不能仅凭 P 波直接下病因诊断。</li>\n          <li>右房肥大常见于慢性肺源性心脏病、先天性心脏病；左房肥大常见于二尖瓣病变、高血压、左心衰。确诊心房扩大需结合超声心动图。</li>\n          <li>与高钾血症的“P 波低平/消失”不同：高钾是 P 波变平，不是高尖。</li>\n        </ul></section>\n      </div>\n      <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：Ⅱ 导联 P 波时限 0.14 s、呈双峰，峰距 0.05 s，最符合哪种心房肥大？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> <b>左心房肥大</b>：P 波增宽≥0.12 s、双峰间距≥0.04 s（二尖瓣型 P 波）。</p><p><b>②</b> 右心房肥大是 P 波高尖≥0.25 mV，时限多不延长。</p><p><b>③</b> 建议结合 V1 终末负向波（PtfV1 绝对值≥0.04 mm·s）和超声心动图确认。</p></div></div>"},{"kicker":"课本补缺 · 右心室肥厚","short":"右心室肥厚","title":"右心室肥厚：为什么 V1 的 R 波突然“站起来”了？","html":"\n      <div class=\"ecg-grip\"><b>一眼抓手</b>V1 的 R/S≥1、电轴右偏≥+90°、RV1+SV5＞1.05 mV；常伴右胸导联 ST 压低/T 倒置。</div>\n      <div class=\"ecg-blocks\">\n        <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul>\n          <li><b>V1 导联</b>：R/S≥1，呈 R 型或 Rs 型；重度右室肥厚可呈 qR 型（先排除心梗）。</li>\n          <li><b>V5 导联</b>：R/S≤1，或 S 波比正常加深；<b>aVR</b> 以 R 波为主（R/q 或 R/S≥1）。</li>\n          <li>心电轴右偏≥+90°；V1、V2 可见继发性 ST 段压低、T 波倒置。</li>\n          <li>慢性肺心病常见：V1～V6 均呈 rS 型（极度顺钟向转位）、Ⅰ 导联低电压、电轴右偏，常伴肺型 P 波。</li>\n        </ul></section>\n        <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul>\n          <li>V1 导联 <b>R/S≥1</b>；V5 导联 R/S≤1。</li>\n          <li><b>RV1 + SV5 &gt;1.05 mV</b>（重症 &gt;1.2 mV）；<b>RaVR &gt;0.5 mV</b>。</li>\n          <li>心电轴右偏 <b>≥+90°</b>（重症可 &gt;+110°）；阳性指标越多，诊断可靠性越高。</li>\n        </ul></section>\n        <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5>\n          <p>正常左心室壁远厚于右心室，心室除极综合向量以左室占优势，V1 记录到 rS 型。右室长期压力或容量负荷过重（先天性心脏病、肺动脉高压、肺心病、瓣膜病）时，右室壁增厚、除极向量转向右前方，V1 的 R 波增高、电轴右偏，左胸导联 S 波加深。双侧心室肥厚时，左右向量可相互抵消，心电图可近乎正常或只表现一侧肥厚。</p>\n        </section>\n        <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul>\n          <li><b>V1 高 R 的鉴别</b>：正后壁心梗（V1–V2 高 R、ST 压低）、A 型预激（PR 短 + δ 波）、RBBB（rsR′、QRS≥0.12 s）、右位心等。</li>\n          <li>瘦高体型、年轻人可轻度电轴右偏，不能只凭电轴就诊断右室肥厚。</li>\n          <li>右室肥厚心电图灵敏度不高，阴性不能排除；确诊靠超声心动图，并寻找原发病因。</li>\n        </ul></section>\n      </div>\n      <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：V1 导联 R/S＝1.6，电轴 +110°，RV1+SV5＝1.2 mV，最符合什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 最符合<b>右心室肥厚</b>：V1 R/S≥1、电轴右偏≥+90°、RV1+SV5＞1.05 mV。</p><p><b>②</b> 需与正后壁心梗、A 型预激、RBBB、右位心鉴别。</p><p><b>③</b> 下一步做超声心动图评估右心结构和查找病因（先心病、肺动脉高压、肺心病等）。</p></div></div>"},{"kicker":"F19 · 心电图分型","short":"左心室肥厚与劳损","title":"F19｜左心室肥厚（LVH）与劳损","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>SV1+RV5/6 增高（教材：RV5/6>2.5；RV5+SV1>4.0 mV 男、>3.5 mV 女）；V5/V6 劳损 ST-T；确诊靠超声</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F19.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F19.png\" alt=\"左心室肥厚（LVH）与劳损 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F19 左心室肥厚（半电压 5 mm/mV 显示）：V1 的 S 波 ≈ 2.2 mV，V5 的 R 波 ≈ 2.8 mV，SV1+RV5 = 5.0 mV（＞3.5 mV）；V5 伴 ST 段下斜压低、T 波倒置（“劳损”改变）。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F19-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F19-1.jpg\" alt=\"左心室肥厚（LVH）与劳损 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 真实 12 导联 LVH：胸导联电压显著增高、V1～V3 深 S、V4～V6 高 R，伴 ST-T 劳损样改变</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li>左室高电压：<b>V1 深 S + V5/V6 高 R</b>；本图 SV1 2.2 mV、RV5 2.8 mV。</li><li>V5、V6 出现<b>ST 段下斜型压低 + T 波倒置</b>（不对称，下降慢、回升快），称“左室劳损/继发性 ST-T 改变”。</li><li>可伴电轴左偏、左房扩大（二尖瓣型 P 波）、QRS 时限轻度增宽。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li><b>胸导联电压</b>：RV5 或 RV6 &gt;2.5 mV；RV5 + SV1 &gt;4.0 mV（男性）或 &gt;3.5 mV（女性）。本图 2.2 + 2.8 = 5.0 mV，明显阳性。</li><li><b>肢体导联电压</b>：RⅠ &gt;1.5 mV；RaVL &gt;1.2 mV；RaVF &gt;2.0 mV；RⅠ + SⅢ &gt;2.5 mV。Cornell 标准：RaVL + SV3 &gt;2.8 mV（男）或 &gt;2.0 mV（女）。</li><li>可伴心电轴左偏、QRS 时限 0.10～0.11 s、V5/V6 下斜型 ST 压低及 T 波倒置（继发性改变）；图注“半电压 5 mm/mV”提醒读图先看增益再算电压。</li><li>仅有电压增高不能单独确诊 LVH；电压标准灵敏度较低（&lt;50%）、特异度较高，必须结合超声心动图等。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>左心室长期承受压力负荷（高血压、主动脉瓣狭窄）或容量负荷（主动脉瓣反流、二尖瓣反流）时，心肌细胞增粗、室壁增厚，除极产生的电向量增大且指向左后，所以面向左室（V5/V6）的 R 波增高、背离左室（V1）的 S 波加深。肥厚心肌的心内膜下心肌复极延迟更明显，复极向量背离左室，导致面向左室的导联 ST 段压低、T 波倒置，即“劳损”图形；这并不等同于冠状动脉狭窄所致缺血。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>胸导联电压受年龄、性别、体型影响：年轻人、瘦高者可出现“高电压”但无劳损图形，属生理性；肥胖、肺气肿可抵销电压导致假阴性。</li><li>LVH 的 ST-T 改变（不对称、下斜型）vs 心肌缺血（常对称倒置、水平型 ST 压低）：形态不同，但高血压患者常两者并存，需结合症状、心肌损伤标志物和超声心动图。</li><li>LVH 需与 <b>LBBB</b> 鉴别：LBBB 的 QRS 更宽（≥0.12 s）、V5/V6 无 q 波、R 波有切迹；LVH 的 QRS 时限一般 &lt;0.12 s、V5/V6 仍可见正常间隔 q 波。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：胸导联电压显著增高——Sokolow-Lyon 标准 SV1+RV5/6＞3.5 mV（教材按性别：RV5+SV1＞4.0 mV 男、＞3.5 mV 女），或 RaVL＞1.1 mV（教材 1.2 mV）；V1/V2 S 波深、V5/V6 R 波高。</li><li>常伴“劳损”型 ST-T：Ⅰ、aVL、V5、V6 导联 ST 段压低/T 波倒置；也可伴左房大、电轴左偏。</li><li>示意图只强调高 R/深 S 和 ST-T 反向；真实图电压高不是确诊 LVH 的唯一标准（受胸壁、年龄、性别影响），最终靠超声心动图，且 LVH 的 ST-T 改变可伪装 STEMI。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/left-ventricular-hypertrophy-lvh-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Left Ventricular Hypertrophy (LVH)</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：SV1 2.2 mV + RV5 2.8 mV = 5.0 mV，伴 V5 ST 压低、T 波倒置，最符合什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> <b>左心室肥厚伴劳损</b>：SV1+RV5＝5.0 mV，明显超过标准（RV5+SV1 男 &gt;4.0 mV、女 &gt;3.5 mV；RV5 &gt;2.5 mV）。</p><p><b>②</b> V5/V6 下斜型 ST 压低、T 倒置属继发“劳损”改变，不等于冠脉缺血。</p><p><b>③</b> 心电图电压标准只是筛查，确诊和评估结构靠超声心动图。</p></div></div>"},{"kicker":"F20 · 心电图分型","short":"心肌缺血：ST 段压低与冠状 T 波","title":"F20｜心肌缺血：ST 段压低与冠状 T 波","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>ST 水平/下斜型压低 + T 波对称倒置（冠状 T）</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F20.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F20.png\" alt=\"心肌缺血：ST 段压低与冠状 T 波 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F20 心内膜下心肌缺血（V5 导联）：ST 段水平/下斜型下移约 0.15 mV，T 波深而对称倒置（“冠状 T”）。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F20-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F20-1.jpg\" alt=\"心肌缺血：ST 段压低与冠状 T 波 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>真实 12 导联（University of Arkansas 教材图）：多导联 ST 段压低、T 波倒置，aVR 导联 ST 段抬高</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>ST 段下移</b>：J 点后 ST 段呈水平型或下斜型压低（本图约 0.15 mV，即 1.5 小格），而非上斜型（上斜型多为生理性/心动过速）。</li><li><b>T 波对称性倒置</b>：T 波两支对称、波谷尖锐，像倒置的箭头（“冠状 T”）；这与 LVH 劳损的“不对称倒置”不同。</li><li>演变：缺血发作时出现，缓解后可恢复（一过性）；若持续不恢复需警惕非 ST 段抬高型心梗（NSTEMI）。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>ST 段压低诊断标准：两个相邻导联 J 点后 0.06–0.08 s 处 ST 段水平或下斜型压低 ≥0.05–0.1 mV（0.1 mV 更有特异度）；下移越深、范围越广、伴动态演变，越支持冠心病。</li><li>T 波倒置深度常 ≥0.2–0.3 mV，且两支对称；aVR 导联 T 波倒置属正常，Ⅰ、Ⅱ、V4–V6 出现深倒置需重视。</li><li>心内膜下缺血 → ST 压低 + T 倒置；透壁性损伤 → ST 抬高（见下一图 STEMI）。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>心内膜下心肌离心腔最近、承受壁张力最大、供血血管终末，最容易缺血。缺血时心内膜下心肌复极延迟、静息膜电位降低，产生与正常复极方向相反的损伤电流，面对缺血区的导联（如 V5）就记录到 ST 段压低；缺血同时使心室复极顺序改变、复极向量背离缺血区，形成深而对称的倒置 T 波。典型临床表现为劳力性胸痛/胸闷，休息或含服硝酸甘油可缓解。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>ST 压低还可见于：左室肥厚劳损、束支阻滞、预激、洋地黄效应、低钾血症、心动过速、过度通气、脑卒中、心尖肥厚型心肌病等 —— <b>必须有病因鉴别，不能一律诊断冠心病</b>。</li><li>年轻女性 V2–V3 生理性 ST 抬高属正常变异（早复极）；不要与心梗的超急期 T 波和 ST 抬高混淆。</li><li>单次静息心电图正常不能排除心绞痛；应结合症状、动态对比、运动负荷试验、冠脉 CTA/造影、心肌损伤标志物（cTnI/cTnT）综合判断。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：多导联（Ⅰ、Ⅱ、aVL、V2～V6 等）ST 段水平/下斜型压低，伴 T 波倒置；aVR 可见镜像性 ST 抬高——提示广泛心内膜下缺血。</li><li>示意图只画了一两个导联的 ST 压低/T 倒置；真实图缺血常是“广泛、不按单一冠脉分布”，且 ST 压低不能精确定位缺血部位（不像 ST 抬高可以定位）。</li><li>临床：ST 压低 + 症状/肌钙蛋白升高属于 NSTE-ACS；aVR ST 抬高合并广泛 ST 压低还需警惕左主干/三支病变。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://uark.pressbooks.pub/ekgmanual/chapter/myocardial-infarction/\" target=\"_blank\" rel=\"noopener\">EKG Essentials: A Student Handbook (University of Arkansas Libraries) · Myocardial Ischemia and Infarction</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：V4～V6 ST 段水平型压低 0.15 mV，T 波深而对称倒置，最可能是什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> <b>心内膜下心肌缺血</b>（ST 压低 + 对称性 T 波倒置）；若伴症状/肌钙蛋白升高属于 NSTE-ACS。</p><p><b>②</b> 与 LVH 劳损（不对称下斜型 ST 压低、电压高）、洋地黄效应（勺状 ST 压低、QT 短）鉴别。</p><p><b>③</b> ST 压低不能像 ST 抬高那样精确定位血管；广泛 ST 压低 + aVR 抬高要警惕左主干/三支病变。</p></div></div>"},{"kicker":"F21 · 心电图分型","short":"急性心肌梗死的四期演变","title":"F21｜急性心肌梗死的四期演变（STEMI，以前壁为例）","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>超急 T 高尖 → 急性 Q 波+弓背 ST 抬高 → 亚急性 T 深倒 → 陈旧 Q 波</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F21.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F21.png\" alt=\"急性心肌梗死的四期演变（STEMI，以前壁为例） 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F21 急性心肌梗死（前壁 V2–V4 示意）的四期演变：超急期 → 急性期 → 亚急性期 → 陈旧期。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F21-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F21-1.jpg\" alt=\"急性心肌梗死的四期演变（STEMI，以前壁为例） 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 真实前壁 STEMI 演变期：V1～V4 出现 QS/病理性 Q 波，V2～V4 ST 段仍抬高，T 波开始倒置</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>超急期</b>（数分钟–数小时）：T 波高尖、对称（帐篷样），ST 段斜直抬高，可尚无病理性 Q 波。</li><li><b>急性期</b>（数小时–数天）：出现<b>病理性 Q 波</b>（时限 ≥0.04 s、深度 ≥1/4 R）或 QS 波；ST 段呈<b>弓背向上</b>抬高，T 波开始倒置。</li><li><b>亚急性期</b>（数天–数周）：ST 段回到基线，T 波深而对称倒置（冠状 T），病理性 Q 波持续存在。</li><li><b>陈旧期</b>（数周–数月以后）：ST-T 逐渐恢复，病理性 Q 波长期遗留（部分患者多年后 Q 波可变小或消失）。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>教材 STEMI 口径：<b>2 个或 2 个以上相邻导联 ST 段抬高</b>——V2、V3 导联男性 ≥0.2 mV、女性 ≥0.15 mV；其他导联男、女性均 ≥0.1 mV。结合缺血性胸痛、心肌损伤标志物动态变化及典型 ST-T 演变综合判断；NSTEMI 表现为 ST 段压低和/或 T 波倒置，或无明显 ST-T 改变。</li><li>对应导联定位：下壁 Ⅱ、Ⅲ、aVF；前间壁 V1～V3；前壁 V3～V5；广泛前壁 V1～V6、Ⅰ、aVL；侧壁 Ⅰ、aVL、V5～V6；正后壁 V7～V9（V1～V2 高 R、ST 压低为镜像）。</li><li>下壁心梗常在 Ⅰ、aVL 出现镜像性 ST 压低——不要误判为“同时侧壁缺血”。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>冠状动脉急性闭塞后，心肌经历“缺血 → 损伤 → 坏死 → 瘢痕修复”的过程：最早 T 波高尖（复极异常）、ST 抬高（透壁性损伤电流）；随着心肌坏死，该区域丧失除极能力，形成“电窗口”，面向坏死区的导联记录到初始向下的病理性 Q 波（综合向量背离探查电极）；坏死组织逐渐被吸收、修复，ST 回落、T 波深倒置再逐渐恢复，而纤维瘢痕长期存在，Q 波持续。时间窗越早开通血管（溶栓/急诊 PCI），挽救心肌越多。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>不是所有心梗都有典型四期，也不是 Q 波出现才算心梗：NSTEMI 可只有 ST 压低/T 倒置和肌钙蛋白升高；小面积心梗 Q 波可不明显。</li><li>病理性 Q 波还见于肥厚型心肌病、重症心肌炎、肺栓塞、室性心律、预激等，需结合临床、心肌标记物和影像学。</li><li><b>超急期高尖 T 波</b>要与高钾血症鉴别：高钾的 T 波基底窄、对称、呈帐篷状，且分布广泛、伴 P 波低平/PR 延长；心梗超急期 T 波基底较宽、局限在梗死相关导联并有对应镜像改变，且随时间演变。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图是“演变中”的前壁 STEMI：V1～V4 可见病理性 Q 波/QS 波，V2～V4 ST 段仍抬高伴 T 波倒置或双向，下壁导联可见镜像性 ST 压低。</li><li>示意图把“超急性期 T 波高尖→ST 抬高→Q 波→T 波倒置”四期画在一条线上；真实图的各期可以重叠（Q 波与 ST 抬高同时存在），且并非所有病人都会走完四期。</li><li>定位：V1～V4＝前壁（LAD）；下壁 Ⅱ/Ⅲ/aVF＝下壁（多为 RCA）；Ⅰ/aVL/V5/V6＝侧壁。单次心电图正常不能排除心梗，需要动态复查。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/anterior-myocardial-infarction-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Anterior Myocardial Infarction ECG Library</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：V2～V4 ST 段抬高 0.25 mV，V2～V4 出现 QS 波，T 波开始倒置，处于哪一期？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 属于<b>急性期</b>：病理性 Q 波/QS + ST 段弓背抬高 + T 波开始倒置。</p><p><b>②</b> 超急期只有 T 波高尖、ST 斜直抬高，尚无 Q 波；亚急性期 ST 回基线、T 深倒置。</p><p><b>③</b> 前壁导联 V2～V4 抬高需按 STEMI 紧急再灌注评估；一次正常心电图不能排除心梗。</p></div></div>"},{"kicker":"模块小结 · 综合自测","short":"模块⑥小结与自测","title":"肥厚、缺血、心梗：都在看“电压、Q 波、ST-T 的演变”","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>类型</th><th>关键抓手</th><th>最易混 / 注意点</th></tr></thead>\n            <tbody>\n              <tr><td><b>心房肥大</b></td><td>右房：P 高尖≥0.25 mV；左房：P 宽≥0.12 s、双峰距≥0.04 s、PtfV1 负向增大</td><td>也见于房内阻滞、心房负荷增加；确诊靠超声</td></tr>\n              <tr><td><b>右室肥厚</b></td><td>V1 R/S≥1、电轴右偏≥+90°、RV1+SV5＞1.05 mV，右胸导联 ST-T 改变</td><td>后壁心梗、A 型预激、RBBB、右位心</td></tr>\n              <tr><td><b>左心室肥厚</b></td><td>RV5/6＞2.5 mV；RV5+SV1＞4.0 mV（男）/＞3.5 mV（女）；Cornell 标准；V5/V6 劳损 ST-T</td><td>LBBB、生理性高电压；确诊靠超声</td></tr>\n              <tr><td><b>心内膜下缺血</b></td><td>ST 水平/下斜压低 + T 波对称倒置；aVR 可镜像抬高</td><td>LVH 劳损（不对称）、洋地黄效应（QT 短）</td></tr>\n              <tr><td><b>急性心肌梗死</b></td><td>相邻导联 ST 抬高（V2/V3 男≥0.2、女≥0.15；其他≥0.1 mV）；Q 波、T 波四期演变</td><td>心包炎（广泛抬高、PR 压低）、早期复极、高钾、室壁瘤</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">读心梗记住三件事：<b>定位看导联</b>（V1–V4 前壁、Ⅱ/Ⅲ/aVF 下壁、Ⅰ/aVL/V5–V6 侧壁）；<b>看演变</b>（超急 T 高尖 → 急性 Q 波 + 弓背 ST 抬高 → 亚急性 T 深倒 → 陈旧 Q 波）；<b>看镜像</b>（下壁梗死 Ⅰ/aVL 可压低）。</div>\n          <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：V1～V4 导联 ST 抬高，V1～V3 出现 QS 波，V2～V4 T 波倒置。最可能是什么？还要和哪些情况鉴别？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 最可能<b>急性前壁 STEMI（演变/急性期）</b>：前壁相关导联 ST 抬高 + 病理性 Q/QS + T 波倒置。</p><p><b>②</b> 鉴别：急性心包炎（广泛 ST 抬高、PR 压低、无病理性 Q）、早期复极、高钾血症、左室室壁瘤（陈旧心梗后 ST 持续抬高）。</p><p><b>③</b> 单次心电图正常不能排除心梗；需动态复查心电图和心肌损伤标志物，尽快再灌注评估。</p></div></div>"}],"source":"人卫《诊断学》第10版 · 第一章 心电图（第三节 心房肥大和心室肥厚；第四节 心肌缺血与ST-T改变；第五节 心肌梗死）；参考《心电图核心知识框架图解》《真实心电图对照集》整理，真实图版权归原作者/出版方，仅作教学对照"}},{"id":"dx-ecg-m7-electrolyte-drugs","course":"diagnostics","title":"心电图模块⑦：电解质紊乱与药物效应","chapter":"第一章 心电图","section":"第七节 电解质紊乱和药物影响","tb":"教材/教材-enhanced/诊断学-第10版.html","anchor":"ch24-06","kw":"心电图","lv":3,"tags":["心电图","高钾血症","低钾血症","洋地黄效应","高钙血症","低钙血症"],"body":"<p>高钾 T 波高尖窄基底→P 低平/QRS 增宽→正弦波；低钾 U 波增高、QU 延长；洋地黄效应是鱼钩样 ST-T + QT 缩短，不等于中毒；高钙 QT 短、低钙 QT 长。</p>","exp":{"core":"高钾 T 波高尖窄基底→P 低平/QRS 增宽→正弦波；低钾 U 波增高、QU 延长；洋地黄效应是鱼钩样 ST-T + QT 缩短，不等于中毒；高钙 QT 短、低钙 QT 长。","steps":[{"kicker":"F22 · 心电图分型","short":"高钾血症：从 T 波高尖到正弦波","title":"F22｜高钾血症：从 T 波高尖到正弦波","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>T 波高尖窄基底 → P 低平/PR 长/QRS 宽 → P 消失/正弦波</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F22.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F22.png\" alt=\"高钾血症：从 T 波高尖到正弦波 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F22 高钾血症的心电图演变（血钾 mmol/L）：K 5.8 时 T 波高尖、基底窄、对称（帐篷状）；K 7.0 时 P 波低平、PR 延长、QRS 增宽；K 8.5+ 时 P 波消失、QRS 宽大畸形，接近正弦波。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图 1/2</span>\n        <a href=\"assets/ecg/r-F22-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F22-1.jpg\" alt=\"高钾血症：从 T 波高尖到正弦波 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 真实高钾（K⁺ 7.0 mmol/L）：T 波高尖、基底变窄呈“帐篷 T”，QRS 开始增宽</figcaption>\n      </figure>\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图 2/2</span>\n        <a href=\"assets/ecg/r-F22-2.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F22-2.jpg\" alt=\"高钾血症：从 T 波高尖到正弦波 真实心电图对照 2\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>LITFL 真实重度高钾（K⁺ 9.9 mmol/L）：QRS 显著增宽并与 T 波融合，呈“正弦波”</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>最早、最常见</b>：T 波高尖、基底窄、两支对称（帐篷状），常出现在 V2–V4，也可见于肢体导联。</li><li>血钾进一步升高：<b>P 波变低平/增宽</b>、PR 间期延长、QRS 波逐渐增宽。</li><li><b>严重高钾</b>：P 波完全消失（窦室传导），QRS 极度增宽，与 T 波融合成连续的<b>正弦波（sine wave）</b>，随时可发生室颤、心室停搏。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>血钾正常 3.5–5.5 mmol/L；&gt;5.5 为高钾血症（轻度 5.5–6.0，中度 6.1–7.0，重度 &gt;7.0 mmol/L）。</li><li>心电图改变常与血钾水平平行，但个体差异大、进展快；血钾 &gt;6.5–7.0 或出现 QRS 增宽即为急症，需紧急处理。</li><li><b>处理口诀</b>：护心（葡萄糖酸钙）、转移（葡萄糖+胰岛素、碳酸氢钠）、排钾（利尿、阳离子交换树脂、透析），并停用保钾药物、含钾药物及输注。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>细胞外液钾离子浓度升高使细胞内外钾浓度差减小，静息膜电位绝对值下降（部分去极化，更接近阈电位）；同时复极 3 期钾外流加快、坡度变陡 → T 波高尖、基底变窄。当血钾继续升高，快钠通道失活、心肌传导严重受阻 → P 波变平消失、PR 延长、QRS 增宽，最终心房心室电活动融合成正弦波。高钾常见于急性/慢性肾衰竭、保钾利尿剂（螺内酯、ACEI/ARB）、低醛固酮症、大量溶血/组织坏死、代谢性酸中毒等。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>高钾的 T 波“基底窄、帐篷状、对称” vs 超急期心梗 T 波“基底宽、局限于梗死导联、伴 ST 抬高/镜像改变”；但二者可并存，需急查血钾 + 心肌标志物 + 心电图动态。</li><li>低钾、低钙、低镁也可改变 T 波形态，高钾图形不典型时勿排除；肾功能不全者出现宽 QRS 心动过缓，第一反应查血钾。</li><li>心电图正常不能排除高钾；血钾 &gt;6.0 时即使心电图“还可以”也要密切监护并准备紧急降钾。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图按血钾从轻到重：早期 T 波高尖、对称、基底窄；进一步 P 波低平/消失、PR 延长、QRS 增宽；极重度 QRS 与 T 融合成正弦波，随时室颤/心脏停搏。</li><li>示意图按血钾阶梯画成整齐的四格；真实图的两张分别对应 K⁺ 7.0（帐篷 T）和 9.9（正弦波），血钾与心电图改变并不总是平行，受钙、钠、pH、肾功能影响。</li><li>注意：高钾的“T 波高尖”要与超急性心梗 T 波、早期复极、左室肥厚鉴别；T 波窄而对称+QRS 增宽更支持高钾。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://litfl.com/hyperkalaemia-ecg-library/\" target=\"_blank\" rel=\"noopener\">LITFL · Hyperkalaemia ECG Library</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：T 波高尖、基底窄、对称，P 波低平，QRS 增宽，首先考虑什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 首先考虑<b>高钾血症</b>：T 波高尖窄基底 → P 波低平/PR 延长/QRS 增宽 → P 消失/正弦波。</p><p><b>②</b> 急查血钾、心电监护；出现 QRS 增宽等严重表现需紧急降钾（钙剂保护心肌、转移钾、排钾）。</p><p><b>③</b> 与超急期心梗 T 波鉴别：高钾 T 波基底窄、分布广；心梗 T 波基底宽、局限于梗死导联并有镜像改变。</p></div></div>"},{"kicker":"F23 · 心电图分型","short":"低钾血症：ST 压低、T 低平与 U","title":"F23｜低钾血症：ST 压低、T 低平与 U 波增高","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>ST 压低、T 低平、U 波增高、T-U 融合、QU 延长</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F23.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F23.png\" alt=\"低钾血症：ST 压低、T 低平与 U 波增高 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F23 低钾血症（V3 导联）：ST 段下移，T 波低平，U 波明显增高（U＞T/2，甚至 U＞T），T 与 U 融合，QU 间期延长。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F23-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F23-1.jpg\" alt=\"低钾血症：ST 压低、T 低平与 U 波增高 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>Cureus 真实低钾 12 导联：ST 段压低（黑箭头），V3～V5 出现明显 U 波（黑三角所示）</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li><b>ST 段下移</b>：轻度低钾即可出现 ST 段压低（多呈水平或下斜型）。</li><li><b>T 波低平、双向或倒置</b>，同时 <b>U 波增高</b>（最清楚在 V2–V4）；重者 U 波高于 T 波，T-U 融合成一个宽大的波。</li><li>出现宽大的“假性 QT 延长”，实际是 QU 间期延长。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>血钾正常 3.5–5.5 mmol/L；&lt;3.5 为低钾血症（轻度 3.0–3.5，中度 2.5–3.0，重度 &lt;2.5 mmol/L）。</li><li>典型标准：U 波振幅 ≥0.1–0.2 mV 或 U 波 ≥ T 波（或 U/T &gt;0.5）；QT（实为 QU）延长；可伴房早、室早、室上速、尖端扭转性室速（TdP）。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>低钾时钾离子外流减少，动作电位 3 期复极延缓、动作电位时程延长，浦肯野纤维复极尤其延迟，在心电图上表现为 T 波低平、增大的 U 波（浦肯野纤维复极波）和 QU 延长。同时低钾使细胞膜超极化、兴奋性降低及传导减慢，易诱发异位节律（房早、室早、室速），尤其合并洋地黄、低镁或 QT 延长时易发生尖端扭转性室速。常见原因：长期利尿剂、呕吐、腹泻、胃肠引流、醛固酮增多症、胰岛素使用、碱中毒等。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>U 波易被误认为 T 波或 P 波：要在 V2–V3 找最清楚的双峰，对比之前心电图；U 波高大时不要只量“QT” 就诊断长 QT 综合征。</li><li>低钾 vs 洋地黄效应：洋地黄常使 U 波相对明显、QT 缩短、ST 呈鱼钩样；低钾时 QT（QU）延长、T 低平、ST 下移。</li><li>低钾常合并<b>低镁</b>，单纯补钾难以纠正时记得同时补镁；治疗中要监测血钾不要“矫枉过正”成高钾。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图：T 波低平/倒置，ST 段压低，出现明显 U 波（V2～V5 最清楚），T 波与 U 波融合使 QU 间期延长，看起来像“QT 延长”。</li><li>示意图把 U 波单独画在 T 波后并放大了；真实图的 U 波常与 T 波尾融合，V2～V3 最明显，必须区分“真 QT 延长”还是“T+U 融合假性 QT 延长”。</li><li>严重低钾可诱发房性/室性早搏、室速甚至尖端扭转型室速；补钾同时要查镁。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://www.cureus.com/articles/467776\" target=\"_blank\" rel=\"noopener\">Cureus · Hypokalemia-Induced Rhabdomyolysis Following Prolonged Diarrhea</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：ST 段压低、T 波低平、V3～V5 出现明显 U 波、QU 延长，首先考虑什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 首先考虑<b>低钾血症</b>：ST 压低、T 低平、U 波增高、T-U 融合、QU 延长。</p><p><b>②</b> 不要把“T+U 融合”误量成真性 QT 延长；U 波常在 V2～V3 最清楚。</p><p><b>③</b> 低钾常合并低镁，单纯补钾难纠正时要同时补镁，并监测血钾避免补成高钾。</p></div></div>"},{"kicker":"F24 · 心电图分型","short":"洋地黄效应：鱼钩样 ST-T 改变","title":"F24｜洋地黄效应：鱼钩样 ST-T 改变","html":"\n    <div class=\"ecg-grip\"><b>一眼抓手</b>R 为主导联 ST 鱼钩样下斜压低、T 双向、QT 缩短</div>\n    <div class=\"ecg-figgrid\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag\">示意图 · 程序合成</span>\n        <a href=\"assets/ecg/s-F24.png\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/s-F24.png\" alt=\"洋地黄效应：鱼钩样 ST-T 改变 示意图\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>图 F24 洋地黄效应（V5 导联）：以 R 波为主的导联 ST 段呈下斜型压低，T 波负正双向，形似“鱼钩”，QT 间期缩短。</figcaption>\n      </figure>\n      <div class=\"ecg-realcol\">\n      <figure class=\"ecg-figbox\">\n        <span class=\"ecg-figtag real\">真实心电图</span>\n        <a href=\"assets/ecg/r-F24-1.jpg\" target=\"_blank\" rel=\"noopener\" title=\"点击查看原图\">\n          <img src=\"assets/ecg/r-F24-1.jpg\" alt=\"洋地黄效应：鱼钩样 ST-T 改变 真实心电图对照 1\" loading=\"lazy\" decoding=\"async\">\n        </a>\n        <figcaption>EMCrit/Dr Smith 真实 12 导联：弥漫性下斜型 ST 段压低，伴 QT 缩短、T 波低平（鱼钩样/勺状）</figcaption>\n      </figure></div>\n    </div>\n    <div class=\"ecg-blocks\">\n      <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul><li>在 <b>R 波为主</b>的导联（V5、V6、Ⅰ、Ⅱ 等）：ST 段从 J 点后开始下斜型压低，与负正双向的 T 波融合，形似<b>“鱼钩”</b>或“勺状/反钩”。</li><li>QT 间期<b>缩短</b>（心室复极加速），U 波相对明显。</li><li>常伴窦性心律减慢（治疗剂量作用），也可出现房室阻滞。</li></ul></section>\n      <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul><li>洋地黄效应 = 治疗剂量下出现的 ST-T 改变，提示“正在使用洋地黄”，<b>不等于中毒</b>。</li><li>洋地黄中毒的心律失常：频发室早（常呈二联律）、交界性心动过速、房速伴房室阻滞（PAT with block）、房颤心室率变慢且规则（完全房室阻滞+交界性逸搏）、心室颤动等。</li><li>常伴低钾、低镁时中毒阈值降低，需监测电解质和地高辛血药浓度（一般治疗窗 0.5–0.9 ng/mL，中毒常 &gt;2 ng/mL，但个体差异大）。</li></ul></section>\n      <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5><p>地高辛等洋地黄类药物抑制心肌细胞膜 Na⁺-K⁺-ATP 酶，使细胞内钠升高、通过 Na⁺-Ca²⁺ 交换使细胞内钙增加，增强心肌收缩力；同时增加迷走神经张力、减慢房室结传导。复极 2–3 期电位变化导致 ST 段下斜型压低、T 波双向，形成特征性“鱼钩样”改变，QT 间期缩短。中毒时电生理紊乱加重，自律性增高且传导阻滞并存。</p></section>\n      <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul><li>洋地黄效应 vs 心肌缺血：洋地黄的 ST 压低呈“勺状/鱼钩样”且 QT 缩短，缺血多为水平/下斜型伴 QT 延长、对称性 T 倒置；“鱼钩样”并非心肌缺血。</li><li>洋地黄效应 vs 低钾：低钾以 U 波增高、QU 延长为主，ST 压低较轻；但二者常并存并相互放大中毒风险。</li><li>房颤患者服用地高辛后心室率变规则，<b>不要以为“好转”</b> —— 可能是完全性房室阻滞 + 交界性逸搏，要立即做心电图并测血药浓度。</li></ul></section>\n    </div>\n    <div class=\"ecg-realnote\"><b>真实图对照：真实图多了什么、示意图省掉了什么</b><ul><li>真图为 12 导联同步记录：弥漫性 ST 段呈勺状下移（图中说明 aVR 可出现镜像抬高，易误认为心内膜下缺血），同时 QT 间期缩短、U 波明显。</li><li>示意图把单个 QRS 的 ST 段勺状改变放大；真实图是弥漫性的，波谷常与 T 波融合，看起来像“ST 段压低”，但并不是缺血或洋地黄中毒独有的表现。</li><li>关键概念：洋地黄效应（治疗量即可出现）≠ 洋地黄中毒；中毒可表现为几乎任何心律失常，常见室早二联律、房速伴房室阻滞、房室阻滞、双向性室速。</li></ul></div>\n    <div class=\"ecg-src\"><b>真实图来源（版权归原作者/出版方，仅作教学对照）：</b><a href=\"https://emcrit.org/ibcc/dig/\" target=\"_blank\" rel=\"noopener\">EMCrit IBCC · Cardiac Glycoside Poisoning（image: Dr. Smith’s ECG Blog）</a></div>\n    <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：以 R 波为主的导联 ST 段呈勺状下斜压低、T 波双向、QT 缩短，最符合什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> <b>洋地黄效应</b>：治疗量即可出现，提示正在使用洋地黄，不等于中毒。</p><p><b>②</b> 与心肌缺血鉴别：缺血多水平/下斜型 ST 压低伴对称 T 倒置、QT 延长；洋地黄呈鱼钩样且 QT 缩短。</p><p><b>③</b> 房颤患者服地高辛后心室率突然变规则，要警惕三度房室阻滞 + 交界性逸搏（洋地黄中毒）。</p></div></div>"},{"kicker":"课本补缺 · 血钙异常","short":"高钙与低钙","title":"血钙异常：为什么高钙让 QT 变短、低钙让 QT 变长？","html":"\n      <div class=\"ecg-grip\"><b>一眼抓手</b>高钙→ST 段缩短/消失、QT 缩短；低钙→ST 段明显延长、QT 延长、T 波低平或倒置。</div>\n      <div class=\"ecg-blocks\">\n        <section class=\"ecg-block rec\"><h5><i>1</i>图上怎么认</h5><ul>\n          <li><b>高血钙</b>：ST 段缩短甚至消失，T 波几乎直接接在 QRS 后，QT 间期缩短；严重时可出现窦性停搏、窦房阻滞、早搏、室速。</li>\n          <li><b>低血钙</b>：ST 段明显延长，QT 间期延长；直立 T 波变窄、低平或倒置；一般很少发生心律失常。</li>\n          <li>两者 QRS 多无明显增宽，P 波形态也通常正常；关键是看 ST 段长度和 QT。</li>\n        </ul></section>\n        <section class=\"ecg-block num\"><h5><i>2</i>数字标准</h5><ul>\n          <li>血钙以生化参考范围为准；心电图典型病例高钙 QT 可缩短（如约 0.30 s），低钙 QT 可明显延长（如约 0.46 s）。</li>\n          <li>QT 受心率影响，需换算 QTc；同时注意低钾/低镁也会影响 QT/QU。</li>\n          <li>高钙伴短 QT 还要与洋地黄效应（鱼钩样 ST 压低）鉴别；低钙长 QT 要排除药物和长 QT 综合征。</li>\n        </ul></section>\n        <section class=\"ecg-block why\"><h5><i>3</i>为什么会这样</h5>\n          <p>心肌动作电位 2 期平台期主要由钙内流维持。血钙升高使平台期缩短、动作电位时程缩短，心电图上 ST 段缩短、QT 缩短；血钙降低则平台期延长，ST 段明显延长、QT 延长。严重高钙还可影响起搏与传导，诱发心律失常。</p>\n        </section>\n        <section class=\"ecg-block pit\"><h5><i>4</i>易错点 · 鉴别</h5><ul>\n          <li>低钙的 T 波低平/倒置不要一律当心肌缺血：同时看 ST 是否延长、QT 是否延长，并查血钙、白蛋白和肾功能。</li>\n          <li>高钙短 QT 需与洋地黄效应（QT 短但伴勺状 ST 压低、T 波双向）、先天性短 QT 综合征鉴别。</li>\n          <li>低钙常合并低镁、低钾或碱中毒，纠正时需一并评估；严重高钙需按病因紧急处理。</li>\n        </ul></section>\n      </div>\n      <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：哪项电解质紊乱的典型心电图是 ST 段明显延长、QT 延长，且一般很少发生心律失常？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> <b>低钙血症</b>：ST 段明显延长、QT 延长，T 波变窄/低平或倒置。</p><p><b>②</b> 高钙血症相反：ST 缩短/消失、QT 缩短，严重时可出现心律失常。</p><p><b>③</b> 低钾主要是 ST 压低、T 低平、U 波增高和 QU 延长，要与低钙区分。</p></div></div>"},{"kicker":"模块小结 · 综合自测","short":"模块⑦小结与自测","title":"一张表分清高钾、低钾、洋地黄与血钙异常","html":"\n          <div class=\"tbl-wrap\"><table class=\"tbl\">\n            <thead><tr><th>类型</th><th>核心心电图</th><th>关键点 / 最易混</th></tr></thead>\n            <tbody>\n              <tr><td><b>高钾血症</b></td><td>T 波高尖、基底窄、对称 → P 波低平/PR 延长/QRS 增宽 → P 消失/正弦波</td><td>与超急期心梗 T 波、早期复极鉴别；严重时急症</td></tr>\n              <tr><td><b>低钾血症</b></td><td>ST 压低、T 低平、U 波增高、T-U 融合、QU 延长</td><td>与洋地黄效应、低镁鉴别；补钾同时查镁</td></tr>\n              <tr><td><b>洋地黄效应</b></td><td>R 波为主导联 ST 勺状/鱼钩样下斜压低、T 波双向、QT 缩短</td><td>治疗量即可出现 ≠ 中毒；与缺血、低钾鉴别</td></tr>\n              <tr><td><b>高钙 / 低钙</b></td><td>高钙：ST 缩短/消失、QT 缩短；低钙：ST 明显延长、QT 延长</td><td>低钙与缺血 T 波倒置、药物性长 QT 鉴别</td></tr>\n            </tbody>\n          </table></div>\n          <div class=\"pt-exp-tip\">急诊读图遇到<b>宽 QRS 心动过缓/正弦波</b>先想高钾；遇到<b>U 波 + QU 延长</b>先想低钾/低镁；遇到<b>房颤心室率突然变规则</b>且在用洋地黄，先想洋地黄中毒所致三度房室阻滞 + 交界性逸搏。</div>\n          <div class=\"pt-exp-quiz\"><div class=\"pt-exp-quiz-q\">自测：患者服地高辛，房颤，突然心室率变规则约 45 次/分，最需要警惕什么？</div><button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button><div class=\"pt-exp-quiz-a\"><p><b>①</b> 警惕<b>洋地黄中毒</b>导致完全性房室阻滞 + 交界性逸搏：房颤时 RR 本应绝对不齐，突然变规则是危险信号。</p><p><b>②</b> 立即做心电图、查血钾/血镁/肾功能和地高辛血药浓度，并评估停药、补钾镁（需医嘱）及临时起搏指征。</p><p><b>③</b> 不要把“心室率变规则”误认为房颤好转。</p></div></div>"}],"source":"人卫《诊断学》第10版 · 第一章 心电图（第七节 电解质紊乱和药物影响）；参考《心电图核心知识框架图解》《真实心电图对照集》整理，真实图版权归原作者/出版方，仅作教学对照"}}];
  var ids = {};
  ITEMS.forEach(function(it){ ids[it.id] = 1; });
  var firstIdx = -1;
  for (var i = 0; i < DATA.points.length; i++){ if (ids[DATA.points[i].id]) { firstIdx = i; break; } }
  if (firstIdx < 0) firstIdx = DATA.points.length;
  var rest = DATA.points.filter(function(p){ return !ids[p.id]; });
  DATA.points.length = 0;
  Array.prototype.push.apply(DATA.points, rest.slice(0, firstIdx));
  Array.prototype.push.apply(DATA.points, ITEMS);
  Array.prototype.push.apply(DATA.points, rest.slice(firstIdx));

  window.__ptEcgV3 = { count: ITEMS.length, ids: ITEMS.map(function(x){ return x.id; }) };
})();

;
/* ===== points-internal-v5.js
   难点突破·内科学核心难点与生物化学代谢总图（2026-12-23）
   - 升级 4 条原有内科学要点卡 + 1 条生化要点卡为 6 步逐步精讲
   - 新增 8 条内科学难点精讲：COPD/哮喘、Ⅰ/Ⅱ型呼衰、胸腔积液 Light 标准、ACS 三分法、肝硬化门脉高压、急性胰腺炎、AKI/CKD、DKA/HHS
   - 不改动原 point id / 课程 / 章节，只补充 exp；不修改原 quiz / kp 路由
*/
(function(){
  if (typeof DATA === 'undefined' || !Array.isArray(DATA.points)) return;

  var UP = {
    'heart-fail-grade': {
      lv: 3,
      tags: ['心衰', 'NYHA', 'Killip', '心功能分级'],
      body: '<p>NYHA 是按“日常活动受不受限”分的慢性心衰功能分级；Killip 是按“肺部啰音范围 + 有无心源性休克”分的急性心梗泵功能分级。两者都是 I～IV 级，但适用场景、判断依据完全不同。</p>',
      exp: {
        core: '两个分级都是 1～4 级，但 <b>NYHA 问“日常活动受不受限”</b>，用于慢性心衰；<b>Killip 听“肺里啰音 + S₃ + 休克”</b>，用于急性心肌梗死。先看场景，再选分级，混着背最容易在病例题里丢分。',
        source: '人卫《内科学》第10版 · 第三篇 第二章 心力衰竭；第三章 急性心肌梗死泵功能分级',
        steps: [
          { kicker: '第 1 步 · 先分场景', short: '慢性问活动，急性听肺', title: '为什么心功能会有两套分级？因为它们回答的不是同一个问题',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">NYHA 心功能分级</div>
                <p><b>用于：</b>慢性心力衰竭（稳定期、慢性瓣膜病等）。<br><b>依据：</b>问病史——日常活动量到多少会出现气促、乏力。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">Killip 分级</div>
                <p><b>用于：</b>急性心肌梗死（尤其是 STEMI）急性期。<br><b>依据：</b>床旁查体——肺部啰音范围、有无 S₃、有无心源性休克。</p>
              </div>
            </div>
            <div class="pt-exp-tip">还有一个 <b>ACC/AHA A～D 分期</b>：A 有心衰高危因素、B 有结构病但无症状、C 有结构病且有心衰症状、D 难治性心衰。它描述“病走到了哪一步”，不能和 NYHA 的 I～IV 级混用。</div>` },
          { kicker: '第 2 步 · NYHA 四级', short: '日常活动是尺子', title: 'NYHA I～IV 级：用“日常活动”这把尺子量症状',
            html: `
            <div class="pt-exp-layers">
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">I</div><div class="pt-exp-layer-t">活动不受限<span class="tagline">日常活动无症状</span></div><p>平常走路、上楼、做家务都不气促。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">II</div><div class="pt-exp-layer-t">日常活动轻度受限<span class="tagline">休息没事，活动就喘</span></div><p>休息时无症状，但走路、上楼等日常活动出现气促、乏力、心悸。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">III</div><div class="pt-exp-layer-t">日常活动明显受限<span class="tagline">低于日常活动就喘</span></div><p>走平路、穿衣等低于日常活动量即可出现症状，休息后可缓解。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">IV</div><div class="pt-exp-layer-t">不能从事任何体力活动<span class="tagline">静息也有症状</span></div><p>休息时即有心衰症状，活动后加重。</p></div>
            </div>
            <div class="pt-exp-tip"><b>记忆：</b>I 级“没感觉”，II 级“日常就喘”，III 级“走两步就喘”，IV 级“躺着也喘”。</div>` },
          { kicker: '第 3 步 · Killip 四级', short: '听啰音 + 看血压', title: 'Killip I～IV 级：从“肺里干不干”到“有没有休克”',
            html: `
            <div class="pt-exp-layers">
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">I</div><div class="pt-exp-layer-t">无明显心衰体征<span class="tagline">肺野清晰</span></div><p>肺部无湿啰音，无 S₃ 奔马律，血压正常。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">II</div><div class="pt-exp-layer-t">轻中度心衰<span class="tagline">啰音＜1/2 肺野</span></div><p>肺部湿啰音范围小于 1/2 肺野，或出现 S₃ 奔马律，可有轻度呼吸困难。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">III</div><div class="pt-exp-layer-t">急性肺水肿<span class="tagline">啰音＞1/2 肺野</span></div><p>双肺湿啰音超过 1/2 肺野，常伴端坐呼吸、咳粉红色泡沫痰。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">IV</div><div class="pt-exp-layer-t">心源性休克<span class="tagline">血压塌 + 低灌注</span></div><p>收缩压＜90 mmHg，伴少尿、意识改变、皮肤湿冷等周围循环衰竭表现。</p></div>
            </div>
            <div class="pt-exp-tip"><b>记忆：</b>I 级“没啰音”，II 级“啰音不到一半”，III 级“啰音过半（肺水肿）”，IV 级“休克”。</div>` },
          { kicker: '第 4 步 · 并排对比', short: '一张表看清', title: '把两套分级放在同一张表里，考场不再串',
            html: `
            <table class="tbl"><thead><tr><th>级别</th><th>NYHA（慢性心衰）</th><th>Killip（急性心梗）</th></tr></thead><tbody>
            <tr><td>I</td><td>日常活动不受限，平常活动无症状</td><td>无肺部啰音、无 S₃，无休克</td></tr>
            <tr><td>II</td><td>休息无症状，日常活动即出现症状</td><td>湿啰音＜1/2 肺野，或 S₃ 奔马律</td></tr>
            <tr><td>III</td><td>低于日常活动即出现症状</td><td>湿啰音＞1/2 肺野（急性肺水肿）</td></tr>
            <tr><td>IV</td><td>静息时即有症状</td><td>心源性休克</td></tr>
            </tbody></table>
            <div class="pt-exp-tip">看到题干里出现 <b>“急性心肌梗死”</b>，问心功能就找 Killip；看到 <b>“慢性心衰复诊 / 活动耐量”</b>，就找 NYHA。</div>` },
          { kicker: '第 5 步 · 易错点', short: '别数错半肺野', title: '四个最容易丢分的细节',
            html: `
            <ul class="pt-exp-pits">
              <li><b>Killip II 与 III 的分界是 1/2 肺野：</b>啰音不到一半是 II 级，超过一半是 III 级，不是“有没有啰音”。</li>
              <li><b>Killip IV 必须有心源性休克：</b>低血压不等于休克，要看有无低灌注（少尿、肢体湿冷、意识障碍）。</li>
              <li><b>NYHA IV 不要求“永远卧床”：</b>只要静息时存在症状，就属 IV 级；轻微活动后加重也符合。</li>
              <li><b>NYHA 分级会随治疗变化：</b>它是症状分级，治疗后可以从 III 级降为 II 级，不能当成永久残疾等级。</li>
            </ul>` },
          { kicker: '第 6 步 · 病例自测', short: '实战判断', title: '自测：急性前壁心梗，双肺啰音超过一半肺野，血压尚稳，属于几级？',
            html: `
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：男，62 岁，急性前壁心肌梗死。查体：双肺中下野可闻及湿啰音，范围超过 1/2 肺野，血压 108/68 mmHg，四肢温暖，尿量正常。其 Killip 分级为？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>答案：Killip III 级。</b>患者有急性心梗，双肺湿啰音＞1/2 肺野，符合急性肺水肿表现；但血压尚稳、无低灌注，不满足心源性休克，所以不是 IV 级。</p>
                <p><b>易错：</b>若同时出现收缩压＜90 mmHg、少尿、皮肤湿冷，则升级为 Killip IV 级。</p>
                <p style="color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px">先看“是不是急性心梗”，再数“啰音占几成肺野”，最后看“有没有休克”。</p>
              </div>
            </div>` }
        ]
      }
    },

    'lf-rf': {
      lv: 3,
      tags: ['心力衰竭', '左心衰', '右心衰', '体循环淤血', '肺淤血'],
      body: '<p>左心衰的主战场在<b>肺循环</b>：肺淤血 → 劳力性呼吸困难、端坐呼吸、夜间阵发性呼吸困难、双肺底湿啰音；右心衰的主战场在<b>体循环</b>：颈静脉怒张、肝大、肝颈静脉回流征阳性、下肢水肿。记“左喘右肿”。</p>',
      exp: {
        core: '<b>左心衰＝肺淤血</b>：喘、端坐呼吸、夜间阵发性呼吸困难、肺底湿啰音；<b>右心衰＝体循环淤血</b>：颈静脉怒张、肝大、肝颈静脉回流征阳性、下肢凹陷性水肿。一句话：<b>左喘右肿</b>。',
        source: '人卫《内科学》第10版 · 第三篇 第二章 心力衰竭（左心衰竭、右心衰竭、全心衰竭）',
        steps: [
          { kicker: '第 1 步 · 先懂血流', short: '前面堵 vs 后面淤', title: '左心衰和右心衰，本质是“血堵在哪一侧”',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">左心衰：血堵在肺</div>
                <p>左室泵血能力下降 → 左室舒张末压↑ → 左房压↑ → 肺静脉和肺毛细血管压↑ → <b>肺淤血、肺水肿</b>。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">右心衰：血堵在体循环</div>
                <p>右室排血受阻 → 右房压↑ → 上、下腔静脉压↑ → <b>体循环静脉淤血</b>，肝、胃肠、下肢、浆膜腔受累。</p>
              </div>
            </div>
            <div class="pt-exp-tip">肺毛细血管压升高先引起呼吸困难；体循环静脉压升高先引起颈静脉怒张和水肿。后面所有症状都从这两条路径推出来。</div>` },
          { kicker: '第 2 步 · 左心衰', short: '喘、端坐、夜憋醒', title: '左心衰：肺淤血的“呼吸困难全家桶”',
            html: `
            <ul class="pt-exp-pits">
              <li><b>劳力性呼吸困难：</b>最早出现的症状，活动时回心血量增加、肺淤血加重。</li>
              <li><b>端坐呼吸：</b>平卧时回心血量↑、膈肌上抬，患者被迫坐起才能减轻。</li>
              <li><b>夜间阵发性呼吸困难：</b>入睡后迷走张力↑、回心血量↑，夜间憋醒，坐起后缓解，重者咳粉红色泡沫痰（急性肺水肿）。</li>
              <li><b>体征：</b>双肺底湿啰音、心尖区舒张期奔马律（S₃）、P₂ 亢进、心脏扩大，重者可有交替脉。</li>
            </ul>
            <div class="pt-exp-tip"><b>记忆：</b>左心衰“先喘”；从“走路喘”到“躺着喘”再到“半夜憋醒”，就是肺淤血逐渐加重。</div>` },
          { kicker: '第 3 步 · 右心衰', short: '颈静脉、肝大、水肿', title: '右心衰：体循环淤血的“水肿三联”',
            html: `
            <div class="pt-exp-layers">
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">1</div><div class="pt-exp-layer-t">颈静脉怒张 + 肝颈静脉回流征阳性<span class="tagline">最容易考</span></div><p>按压右上腹肝区时颈静脉更加充盈，是右心衰和缩窄性心包炎的重要体征。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">2</div><div class="pt-exp-layer-t">肝大、压痛、腹水</div><p>肝脏淤血肿大，胃肠道淤血导致纳差、腹胀、恶心；浆膜腔漏出液可形成腹水、胸水。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">3</div><div class="pt-exp-layer-t">下肢凹陷性水肿<span class="tagline">对称、下垂部位先出现</span></div><p>从足踝开始、下午或久站后加重，休息后减轻；可伴体重增加、尿少。</p></div>
            </div>
            <div class="pt-exp-tip">右心衰时<b>肺野往往清晰</b>，因为问题在右心，不在肺循环。</div>` },
          { kicker: '第 4 步 · 全心衰', short: '为什么喘反而轻了', title: '全心衰：左心衰之后加上右心衰，呼吸困难反而可能减轻',
            html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node">左心衰</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">肺淤血：喘</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node warn">右心衰加入</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">右室排血↓，肺淤血减轻</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node hot">呼吸困难可减轻，但水肿加重</span>
            </div>
            <p>全心衰时右心排血减少，肺循环淤血反而相对减轻，患者主观上“没那么喘了”，但颈静脉怒张、肝大、下肢水肿、腹水更明显。不要误以为病情好转。</p>
            <div class="pt-exp-tip"><b>另一种情况：</b>右室心肌梗死或肺源性心脏病，以右心衰表现为主，肺野清晰，治疗上要补液而不是盲目利尿。</div>` },
          { kicker: '第 5 步 · 检查与鉴别', short: 'BNP + 超声', title: '怎么确认心衰、又怎么排除其他喘病',
            html: `
            <ul class="pt-exp-pits">
              <li><b>BNP / NT-proBNP：</b>心衰时升高；正常值阴性预测价值高，可帮助排除心衰，但房颤、肾衰、高龄也可升高。</li>
              <li><b>超声心动图：</b>看心脏结构、瓣膜和左室射血分数（LVEF），区分射血分数降低（HFrEF）与保留（HFpEF）的心衰。</li>
              <li><b>胸片：</b>肺门血管影增大、肺淤血、Kerley B 线、胸腔积液；右心衰可见心影增大。</li>
              <li><b>鉴别：</b>支气管哮喘有哮鸣音、呼气相延长；COPD 有长期吸烟史和持续气流受限；肺炎有发热、局部湿啰音和实变影。</li>
            </ul>` },
          { kicker: '第 6 步 · 病例自测', short: '左还是右', title: '自测：夜间憋醒、端坐呼吸、双肺底湿啰音，是左心衰还是右心衰？',
            html: `
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：男，68 岁，陈旧性前壁心梗。近 1 周夜间入睡后反复憋醒，需坐起 10 余分钟才缓解，双肺底可闻及湿啰音，双下肢轻度水肿。他的气促主要属于左心衰还是右心衰？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>答案：左心衰（肺淤血）为主。</b>夜间阵发性呼吸困难、端坐呼吸、双肺底湿啰音是左心衰的典型表现。双下肢轻度水肿提示可能已合并右心衰。</p>
                <p><b>思路：</b>先抓“喘+肺底湿啰音”定位左心衰，再看“下肢水肿/颈静脉”判断是否合并右心衰。若无肺淤血表现、以颈静脉怒张和肝大为主，则考虑右心衰。</p>
              </div>
            </div>` }
        ]
      }
    },

    'mi-ecg': {
      lv: 3,
      tags: ['心肌梗死', '心电图', '导联定位', '冠脉'],
      body: '<p>急性心肌梗死的心电图定位就是“看哪组导联亮灯”：V1～V3 前间壁、V1～V5 广泛前壁、Ⅱ/Ⅲ/aVF 下壁、Ⅰ/aVL/V5～V6 侧壁、V7～V9 后壁、V3R～V5R 右室。相邻两个导联 ST 段抬高是核心证据。</p>',
      exp: {
        core: '看 ST 段抬高出现在哪组导联，就是看“哪面心肌缺血”：<b>V1～V4 前壁/前间壁（LAD）</b>、<b>Ⅱ/Ⅲ/aVF 下壁（多为 RCA）</b>、<b>Ⅰ/aVL/V5～V6 侧壁（LCX/LAD）</b>、<b>V7～V9 后壁（V1～V3 镜像压低）</b>、<b>V3R～V5R 右室</b>。',
        source: '人卫《内科学》第10版 · 第三篇 第四章 动脉粥样硬化和冠状动脉粥样硬化性心脏病；《诊断学》第10版 · 心电图',
        steps: [
          { kicker: '第 1 步 · 先认导联', short: '每个导联看哪面', title: '心电图定位的本质：每个导联都是从某个角度看左心室',
            html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node">前壁：V1～V4</span><span class="pt-exp-arrow">·</span>
              <span class="pt-exp-node">侧壁：Ⅰ、aVL、V5～V6</span><span class="pt-exp-arrow">·</span>
              <span class="pt-exp-node">下壁：Ⅱ、Ⅲ、aVF</span><span class="pt-exp-arrow">·</span>
              <span class="pt-exp-node warn">后壁：V7～V9</span><span class="pt-exp-arrow">·</span>
              <span class="pt-exp-node warn">右室：V3R～V5R</span>
            </div>
            <ul class="pt-exp-pits">
              <li><b>相邻两个导联</b>出现 ST 段抬高才有定位意义；单看一个导联容易把早期复极、心包炎等误判为心梗。</li>
              <li><b>V2～V3 的抬高阈值更高</b>（按年龄、性别有差异），其余导联通常 ≥0.1 mV；不要用一个固定数值套所有导联。</li>
              <li>标准 12 导联看不到后壁和右室，怀疑时加做 <b>V7～V9、V3R～V5R</b>。</li>
            </ul>` },
          { kicker: '第 2 步 · 前壁', short: 'V1～V4，LAD', title: '前间壁 / 前壁 / 广泛前壁：看 V1 到 V6 抬高到哪一列',
            html: `
            <table class="tbl"><thead><tr><th>定位</th><th>ST 抬高导联</th><th>常见罪犯血管</th></tr></thead><tbody>
            <tr><td>前间壁</td><td>V1～V3</td><td>左前降支（LAD）间隔支</td></tr>
            <tr><td>局限前壁</td><td>V3～V5（或 V1～V4）</td><td>LAD</td></tr>
            <tr><td>广泛前壁</td><td>V1～V5（甚至 V6）、Ⅰ、aVL</td><td>LAD 近端</td></tr>
            </tbody></table>
            <div class="pt-exp-tip">若 <b>aVR 导联 ST 抬高</b>，同时多个导联广泛 ST 压低，要警惕<b>左主干或严重三支病变</b>，属于高危心电图。</div>` },
          { kicker: '第 3 步 · 下壁', short: 'Ⅱ、Ⅲ、aVF，RCA', title: '下壁心梗：Ⅱ、Ⅲ、aVF 抬高，常伴迷走症状和传导阻滞',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">看导联</div>
                <p><b>Ⅱ、Ⅲ、aVF</b> 三个下壁导联 ST 段抬高。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">找罪犯血管</div>
                <p>约 80%～90% 为<b>右冠状动脉（RCA）</b>，少数为左回旋支（LCX）。</p>
              </div>
            </div>
            <ul class="pt-exp-pits">
              <li>下壁心梗常出现<b>窦性心动过缓、房室传导阻滞</b>（房室结缺血 + 迷走张力增高）。</li>
              <li>Ⅱ、Ⅲ、aVF 在下壁，V1～V3 可能出现<b>镜像 ST 压低</b>，不要误认为前壁也缺血。</li>
              <li>下壁心梗要想到<b>右室心梗</b>，加做 V3R～V5R；右室心梗禁用硝酸酯，补液扩容量。</li>
            </ul>` },
          { kicker: '第 4 步 · 侧壁', short: 'Ⅰ、aVL、V5～V6', title: '侧壁 / 高侧壁：Ⅰ、aVL 与 V5～V6',
            html: `
            <table class="tbl"><thead><tr><th>定位</th><th>ST 抬高导联</th><th>常见罪犯血管</th></tr></thead><tbody>
            <tr><td>高侧壁</td><td>Ⅰ、aVL</td><td>LCX 或 LAD 对角支</td></tr>
            <tr><td>侧壁</td><td>V5、V6</td><td>LCX 或 LAD 对角支</td></tr>
            <tr><td>广泛侧壁</td><td>Ⅰ、aVL、V5、V6</td><td>LCX / LAD 近端</td></tr>
            </tbody></table>
            <div class="pt-exp-tip">高侧壁导联（Ⅰ、aVL）的异常有时比较细微，要结合 Ⅱ、Ⅲ、aVF 是否有镜像 ST 压低来对照看。</div>` },
          { kicker: '第 5 步 · 后壁与右室', short: '隐藏的梗死区', title: '后壁心梗看“镜像”，右室心梗要加做右胸导联',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">后壁心梗</div>
                <p>直接看 <b>V7～V9 ST 抬高</b>；标准 12 导联上表现为 <b>V1～V3 ST 压低、R 波增高、T 波高耸</b>（镜像改变）。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">右室心梗</div>
                <p>看 <b>V3R～V5R ST 抬高</b>，其中 <b>V4R</b> 最敏感；常与下壁心梗并存，表现为低血压、颈静脉怒张而肺野清晰。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>记忆：</b>V1～V3 在常规导联“掉下去”（ST 压低），别只想到前壁缺血，要回头加做 V7～V9 看后壁是不是“抬起来”。</div>` },
          { kicker: '第 6 步 · 演变与自测', short: '记住时间线', title: '心梗心电图还会“变脸”：超急性期 → 急性期 → 亚急性期 → 陈旧期',
            html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node warn">超急性期：高尖 T 波</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node hot">急性期：ST 弓背抬高</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">病理性 Q 波形成，ST 回落</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">亚急性/陈旧期：T 倒置、Q 波留存</span>
            </div>
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：患者胸痛 2 小时，心电图示 Ⅱ、Ⅲ、aVF 导联 ST 段抬高，V1～V3 导联 ST 段压低。最可能的心梗部位和罪犯血管是？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>答案：急性下壁心肌梗死，罪犯血管多为右冠状动脉（RCA）。</b>Ⅱ、Ⅲ、aVF 是下壁导联；V1～V3 的 ST 压低是下壁梗死的镜像改变，不是前壁心梗。</p>
                <p><b>下一步：</b>加做 V3R～V5R 排除右室心梗；监护心率、血压和房室传导；尽快开通梗死相关血管。</p>
              </div>
            </div>` }
        ]
      }
    },

    'anemia-class': {
      lv: 2,
      tags: ['贫血', 'MCV', '缺铁性贫血', '巨幼细胞贫血', '网织红细胞'],
      body: '<p>贫血的形态学分类只做三件事：①确认 Hb 低于标准；②看 MCV 分成小细胞、正细胞、大细胞；③看网织红细胞判断骨髓造血反应。小细胞最常见缺铁，正细胞想到急性失血/溶血/再障，大细胞想到巨幼和 MDS。</p>',
      exp: {
        core: '贫血先做三步：<b>确认 Hb 低</b> → <b>按 MCV 分小/正/大细胞</b> → <b>看网织红细胞判断骨髓是否在生血</b>。形态学分类只是入口，最终病因还要结合铁代谢、叶酸/B₁₂、溶血指标和骨髓检查。',
        source: '人卫《内科学》第10版 · 第六篇 第一章 总论、第二章 贫血概述、第三章 缺铁性贫血、第四章 巨幼细胞贫血',
        steps: [
          { kicker: '第 1 步 · 先确认贫血', short: 'Hb 低于多少', title: '第一步：用 Hb 确认贫血，并顺便记住严重程度',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">贫血诊断标准（国内）</div>
                <p>成年男性 Hb＜<b>120 g/L</b>；成年女性 Hb＜<b>110 g/L</b>；孕妇 Hb＜<b>100 g/L</b>。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">按 Hb 分度</div>
                <p>轻度＞90 g/L；中度 60～90 g/L；重度 30～59 g/L；极重度＜30 g/L。</p>
              </div>
            </div>
            <div class="pt-exp-tip">先看“是不是贫血”，再看“是不是小细胞”。如果 MCV 还没看就急着下“缺铁”的诊断，很容易漏掉地贫、慢性病贫血或 MDS。</div>` },
          { kicker: '第 2 步 · MCV 分类', short: '小、正、大三分法', title: '第二步：MCV 是形态学分类的第一把刀',
            html: `
            <table class="tbl"><thead><tr><th>类型</th><th>MCV</th><th>常见病因</th></tr></thead><tbody>
            <tr><td><b>小细胞</b></td><td>＜80 fL</td><td>缺铁性贫血、地中海贫血、慢性病贫血、铁粒幼细胞贫血</td></tr>
            <tr><td><b>正细胞</b></td><td>80～100 fL</td><td>急性失血、溶血性贫血、再生障碍性贫血、肾性贫血</td></tr>
            <tr><td><b>大细胞</b></td><td>＞100 fL</td><td>巨幼细胞贫血、骨髓增生异常综合征（MDS）、肝病、甲减、酒精</td></tr>
            </tbody></table>
            <div class="pt-exp-tip">小细胞低色素的标准是 <b>MCV＜80 fL、MCH＜27 pg、MCHC＜32%</b>。三项同向下降，首先考虑缺铁。</div>` },
          { kicker: '第 3 步 · 小细胞', short: '缺铁 vs 地贫 vs 慢病', title: '小细胞贫血三兄弟：铁蛋白和 TIBC 是分水岭',
            html: `
            <table class="tbl"><thead><tr><th>指标</th><th>缺铁性贫血</th><th>地中海贫血</th><th>慢性病贫血</th></tr></thead><tbody>
            <tr><td>血清铁蛋白</td><td><b>↓</b>（＜30 μg/L 提示缺铁）</td><td>正常或↑</td><td>正常或↑</td></tr>
            <tr><td>血清铁</td><td>↓</td><td>正常或↑</td><td>↓</td></tr>
            <tr><td>总铁结合力 TIBC</td><td><b>↑</b></td><td>正常</td><td>↓ 或正常</td></tr>
            <tr><td>转铁蛋白饱和度</td><td>↓（＜15%）</td><td>正常或↑</td><td>正常或↓</td></tr>
            </tbody></table>
            <div class="pt-exp-tip"><b>一句话：</b>缺铁是“铁库空了”（铁蛋白↓、TIBC 反而↑）；慢病贫血是“铁被锁在库里”（铁蛋白正常/↑、血清铁↓、TIBC↓）。</div>` },
          { kicker: '第 4 步 · 正细胞', short: '急性失血、溶血、再障', title: '正细胞性贫血：先看网织红细胞，再看骨髓',
            html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node">正细胞贫血</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">看网织红细胞 Ret</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node hot">Ret↑：失血 / 溶血 / 治疗后恢复</span>
              <span class="pt-exp-arrow">或</span>
              <span class="pt-exp-node warn">Ret↓：再障 / 骨髓抑制 / 肾性贫血</span>
            </div>
            <ul class="pt-exp-pits">
              <li><b>急性失血：</b>早期 Hb 可能正常（血液浓缩），补液后 Hb 才下降；网织红细胞随后升高。</li>
              <li><b>溶血：</b>Ret↑、间接胆红素↑、LDH↑、结合珠蛋白↓，尿胆原↑；血管内溶血可有血红蛋白尿。</li>
              <li><b>再生障碍性贫血：</b>三系减少、Ret↓、骨髓增生低下、脂肪化，无肝脾肿大。</li>
            </ul>` },
          { kicker: '第 5 步 · 大细胞', short: '巨幼 vs MDS', title: '大细胞性贫血：巨幼贫看“核幼浆老”，MDS 看病态造血',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">巨幼细胞贫血</div>
                <p>叶酸或维生素 B₁₂ 缺乏 → DNA 合成障碍 → 核幼浆老、骨髓巨幼变；外周血 MCV 常明显升高，中性粒分叶过多（≥5 叶）。B₁₂ 缺乏还可有<b>神经系统症状</b>（后索、侧索、周围神经）。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">MDS / 肝病 / 甲减</div>
                <p>MDS 有病态造血、原始细胞增多，常全血细胞减少；肝病、甲减、酒精多为非巨幼样大细胞，B₁₂/叶酸水平正常。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>陷阱：</b>B₁₂ 缺乏不能单用叶酸治疗——叶酸可以改善血象，却会掩盖并加重神经系统损害。</div>` },
          { kicker: '第 6 步 · 网织红与自测', short: '骨髓有没有在努力', title: '第三步：网织红细胞——判断“原料不够”还是“工厂停工”',
            html: `
            <p>网织红细胞（Ret）反映骨髓红系造血的活跃程度：<b>Ret↑</b> 说明骨髓在努力代偿（溶血、失血、缺铁/巨幼治疗后恢复期）；<b>Ret↓</b> 说明骨髓本身造血受抑或原料严重缺乏（再障、未治疗的缺铁/巨幼）。</p>
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：女，32 岁，月经量多。Hb 78 g/L，MCV 72 fL，MCH 22 pg，血清铁蛋白 8 μg/L。最可能的贫血类型是？若只补叶酸会有效吗？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>答案：缺铁性贫血。</b>小细胞低色素（MCV＜80、MCH＜27）＋铁蛋白＜30 μg/L＋月经过多病史，诊断明确。治疗应口服铁剂，Hb 恢复正常后继续补铁 3～6 个月以补足储存铁。</p>
                <p><b>为什么叶酸无效：</b>叶酸参与 DNA 合成，缺乏时引起<b>大细胞</b>巨幼贫；缺铁是血红素原料不足，补叶酸不能补铁，也不能纠正小细胞低色素。</p>
              </div>
            </div>` }
        ]
      }
    },

    'biochem-map': {
      lv: 3,
      tags: ['生物化学', '代谢整合', '乙酰CoA', '糖异生', '尿素循环'],
      body: '<p>三大营养物质通过共同的代谢枢纽连成一张网：糖、脂肪酸、生酮氨基酸都汇入<b>乙酰 CoA</b>，进入三羧酸循环供能；合成代谢用<b>NADPH</b> 和<b>核糖-5-磷酸</b>；氨基酸脱下的氨经<b>尿素循环</b>排出；一碳单位把氨基酸代谢与核苷酸合成连在一起。</p>',
      exp: {
        core: '糖、脂、蛋白质不是三本独立的账，而是一张网：<b>乙酰 CoA、丙酮酸、草酰乙酸</b>是共同枢纽；<b>NADPH + 核糖-5-磷酸</b>供应合成原料，<b>尿素循环</b>负责排氨，<b>一碳单位</b>连接氨基酸与核苷酸代谢。抓住枢纽，就能判断“能不能转、往哪转、什么时候转”。',
        source: '人卫《生物化学与分子生物学》第10版 · 第十二章 代谢的整合与调节；糖代谢、脂类代谢、氨基酸代谢相关章节',
        steps: [
          { kicker: '第 1 步 · 三大枢纽', short: '都汇到乙酰CoA', title: '三大营养物质在哪里汇合？——乙酰 CoA、丙酮酸、草酰乙酸',
            html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node">葡萄糖</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">丙酮酸</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node hot">乙酰 CoA</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">三羧酸循环 → CO₂ + 能量</span>
            </div>
            <div class="pt-exp-chain">
              <span class="pt-exp-node">脂肪酸 / 甘油三酯</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node hot">β 氧化 → 乙酰 CoA</span>
              <span class="pt-exp-arrow">·</span>
              <span class="pt-exp-node">生糖/生酮氨基酸</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node hot">乙酰 CoA 或乙酰乙酸</span>
            </div>
            <div class="pt-exp-tip">三羧酸循环既是“燃料焚烧炉”，也是“中间产物仓库”：<b>草酰乙酸</b>可以接收乙酰 CoA，也可以走糖异生生成葡萄糖；<b>α-酮戊二酸</b>可与谷氨酸互相转换。</div>` },
          { kicker: '第 2 步 · 糖变脂', short: '能量多余就囤油', title: '糖吃多了怎么变脂肪？——柠檬酸-丙酮酸循环 + NADPH',
            html: `
            <div class="pt-exp-layers">
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">1</div><div class="pt-exp-layer-t">乙酰 CoA 出线粒体</div><p>糖分解产生的乙酰 CoA 不能直接穿过线粒体膜，先与草酰乙酸合成<b>柠檬酸</b>出线粒体，在胞质由 ATP-柠檬酸裂解酶重新裂解为乙酰 CoA 和草酰乙酸。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">2</div><div class="pt-exp-layer-t">丙二酰 CoA → 脂肪酸</div><p>乙酰 CoA 羧化酶催化乙酰 CoA → 丙二酰 CoA（限速步骤），再由脂肪酸合酶反复缩合成长链脂肪酸。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">3</div><div class="pt-exp-layer-t">NADPH 从哪里来</div><p>主要由<b>磷酸戊糖途径</b>（葡萄糖-6-磷酸脱氢酶 G6PD 是限速酶）和苹果酸酶提供，供脂肪酸、胆固醇合成及维持谷胱甘肽还原态。</p></div>
            </div>` },
          { kicker: '第 3 步 · 脂变糖？', short: '脂肪酸为什么不能净合成糖', title: '脂肪酸能大量变糖吗？——不能净转，但甘油可以',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">偶数碳脂肪酸：不能净生糖</div>
                <p>β 氧化生成乙酰 CoA；丙酮酸脱氢酶复合体反应<b>不可逆</b>，乙酰 CoA 不能直接变成丙酮酸，所以偶数碳脂肪酸不能净合成葡萄糖。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">甘油：可以生糖</div>
                <p>脂肪分解出的甘油 → 3-磷酸甘油 → 磷酸二羟丙酮 → 进入糖异生，可以净生成葡萄糖。奇数碳脂肪酸还可产生少量丙酰 CoA（生糖）。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>一句话：</b>“糖能变脂肪，脂肪不能大量净变糖”。这也是饥饿时为什么必须靠糖异生（乳酸、甘油、生糖氨基酸）维持血糖。</div>` },
          { kicker: '第 4 步 · 糖异生', short: '饥饿时的保命通道', title: '糖异生：肝脏把“非糖”变成葡萄糖，绕过三个不可逆步骤',
            html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node">乳酸（肌肉→肝，Cori 循环）</span><span class="pt-exp-arrow">·</span>
              <span class="pt-exp-node">甘油</span><span class="pt-exp-arrow">·</span>
              <span class="pt-exp-node warn">生糖氨基酸（丙氨酸等）</span>
            </div>
            <p>糖异生并非糖酵解的简单逆过程，需要四个关键酶绕过三个不可逆反应：</p>
            <ul class="pt-exp-pits">
              <li><b>丙酮酸羧化酶</b>：丙酮酸 → 草酰乙酸（线粒体，需生物素）。</li>
              <li><b>磷酸烯醇式丙酮酸羧激酶（PEPCK）</b>：草酰乙酸 → PEP。</li>
              <li><b>果糖-1,6-二磷酸酶</b>：果糖-1,6-二磷酸 → 果糖-6-磷酸。</li>
              <li><b>葡萄糖-6-磷酸酶</b>：葡萄糖-6-磷酸 → 葡萄糖（主要存在于肝脏和肾脏）。</li>
            </ul>` },
          { kicker: '第 5 步 · 戊糖与氮', short: 'NADPH、核糖与尿素', title: '两位“幕后供货商”：磷酸戊糖途径与尿素循环',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">磷酸戊糖途径</div>
                <p>不产生 ATP，产生<b>核糖-5-磷酸</b>（嘌呤、嘧啶合成原料）和<b>NADPH</b>（脂肪酸、胆固醇合成；还原型谷胱甘肽维持红细胞膜稳定）。G6PD 缺乏 → 溶血性贫血。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">氨基酸脱氨与尿素循环</div>
                <p>氨基酸脱下的氨有毒，经<b>丙氨酸-葡萄糖循环</b>运送，在肝脏通过<b>尿素循环</b>合成无毒的尿素由肾排出。肝功能严重受损或尿素循环酶缺陷 → 高氨血症、肝性脑病。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>一碳单位：</b>来自丝氨酸、甘氨酸、组氨酸、色氨酸，由四氢叶酸携带，参与嘌呤、嘧啶和 dTMP 合成；维生素 B₁₂ 是蛋氨酸循环和叶酸循环的“连接扣”。</div>` },
          { kicker: '第 6 步 · 进食-饥饿与自测', short: '激素如何切换模式', title: '整合调节：同一张代谢网，在“饱食”和“饥饿”时走不同方向',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">进食 / 胰岛素占优</div>
                <p>糖原合成↑、脂肪合成↑、蛋白质合成↑；糖酵解↑、糖异生↓、脂肪动员↓。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">空腹 / 胰高血糖素占优</div>
                <p>肝糖原分解↑、糖异生↑、脂肪动员↑、酮体生成↑；糖原合成↓、脂肪合成↓。</p>
              </div>
            </div>
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：为什么“糖可以变成脂肪”，但饥饿时“脂肪不能大量净变成糖”？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>答案：</b>糖分解产生丙酮酸，丙酮酸氧化脱羧生成乙酰 CoA，这是<b>不可逆反应</b>（丙酮酸脱氢酶复合体催化），所以乙酰 CoA 不能直接变回丙酮酸。偶数碳脂肪酸 β 氧化只产生乙酰 CoA，因此不能净合成葡萄糖。</p>
                <p>脂肪分解产生的<b>甘油</b>可以生成糖异生中间产物，能净生成少量葡萄糖；饥饿时血糖主要靠肝脏糖异生（乳酸、甘油、生糖氨基酸）维持。</p>
              </div>
            </div>` }
        ]
      }
    }
  };

  Object.keys(UP).forEach(function(id){
    var p = DATA.points.find(function(x){ return x.id === id; });
    if (!p) return;
    var u = UP[id];
    p.lv = u.lv; p.tags = u.tags; p.body = u.body; p.exp = u.exp;
  });
var NEW1 = [
    {
      id: 'im-copd-asthma', course: 'internal', title: 'COPD vs 支气管哮喘：都是气流受限，怎么一眼分清？',
      chapter: '第三章慢性阻塞性肺疾病', section: '第三章 慢性阻塞性肺疾病 / 第四章 支气管哮喘',
      tb: '教材/教材-enhanced/内科学-第10版.html', kw: '慢性阻塞性肺疾病 支气管哮喘 鉴别',
      lv: 3, tags: ['COPD', '支气管哮喘', '肺功能', '气流受限'],
      body: '<p>COPD 与哮喘都表现为气流受限，但哮喘是<b>可逆性</b>气道炎症，COPD 是<b>持续、不完全可逆</b>的气流受限。鉴别靠肺功能和病史；治疗基石分别是吸入激素（哮喘）与支气管扩张剂（COPD）。</p>',
      exp: {
        core: '都是“气流受限”，但<b>哮喘可逆</b>：发作性喘息、夜间清晨重、支气管舒张试验阳性，治疗以<b>ICS（吸入糖皮质激素）</b>为基石；<b>COPD 持续且不完全可逆</b>：中老年吸烟者、慢性咳痰喘，吸入支气管扩张剂后 FEV₁/FVC＜0.70，治疗以<b>支气管扩张剂</b>为核心。',
        source: '人卫《内科学》第10版 · 第二篇 第三章 慢性阻塞性肺疾病、第四章 支气管哮喘；GOLD 2024 / GINA 2024 要点',
        steps: [
          { kicker: '第 1 步 · 本质区别', short: '可逆 vs 持续', title: '先分清：哮喘是“可逆的气道炎症”，COPD 是“持续的气流受限”',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">支气管哮喘</div>
                <p>慢性气道炎症 + 气道高反应性 → 支气管平滑肌痉挛、黏膜水肿、黏液栓；气流受限<b>可逆</b>（可自行或用支气管舒张剂缓解）。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">COPD</div>
                <p>慢性支气管炎 + 肺气肿 → 小气道重塑、肺弹性回缩力下降；吸入支气管扩张剂后 <b>FEV₁/FVC＜0.70</b>，气流受限<b>持续、不完全可逆</b>。</p>
              </div>
            </div>
            <div class="pt-exp-tip">哮喘长期控制不佳也可以出现不完全可逆气流受限；COPD 患者也可能有哮喘样可逆成分，两者重叠称为 <b>ACO（哮喘-COPD 重叠）</b>。</div>` },
          { kicker: '第 2 步 · 肺功能', short: 'FEV₁/FVC 与舒张试验', title: '肺功能是“裁判”：COPD 看舒张后 FEV₁/FVC，哮喘看可逆性',
            html: `
            <table class="tbl"><thead><tr><th>检查</th><th>COPD</th><th>支气管哮喘</th></tr></thead><tbody>
            <tr><td>诊断切点</td><td>吸入支气管扩张剂后 <b>FEV₁/FVC＜0.70</b></td><td>反复发作症状 + 可逆性气流受限证据</td></tr>
            <tr><td>支气管舒张试验</td><td>气流受限不完全可逆</td><td>FEV₁ 增加≥<b>12%</b> 且绝对值增加≥<b>200 mL</b> 为阳性</td></tr>
            <tr><td>其他证据</td><td>FEV₁ 占预计值百分比用于严重程度分级</td><td>支气管激发试验阳性，或 PEF 昼夜变异率增大</td></tr>
            </tbody></table>
            <div class="pt-exp-tip"><b>COPD 气流受限严重度（GOLD 1～4 级，按 FEV₁ 占预计值%）：</b>≥80% 为 1 级，50%～79% 为 2 级，30%～49% 为 3 级，＜30% 为 4 级。注意这是“气流受限严重度”，不是症状评分（mMRC、CAT）。</div>` },
          { kicker: '第 3 步 · 病史与体征', short: '谁在喘、什么时候喘', title: '临床线索：年龄、吸烟史、症状波动性、过敏史',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">更像 COPD</div>
                <p>中老年、长期吸烟或生物燃料接触；慢性咳嗽、咳痰、进行性气短，冬春季加重；桶状胸、呼吸音减弱、呼气延长。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">更像哮喘</div>
                <p>儿童/青少年起病，过敏性鼻炎、湿疹或家族过敏史；发作性喘息、胸闷、夜间或凌晨加重，可自行或用药后缓解；发作时双肺弥漫哮鸣音。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>注意：</b>“老慢支”不等于 COPD，必须有肺功能持续气流受限；哮喘也不一定都有过敏史，运动、冷空气、阿司匹林都可诱发。</div>` },
          { kicker: '第 4 步 · 稳定期治疗', short: 'ICS vs 支扩剂', title: '治疗基石不同：哮喘离不了 ICS，COPD 以支气管扩张剂为核心',
            html: `
            <div class="pt-exp-layers">
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">1</div><div class="pt-exp-layer-t">哮喘：ICS 是基石</div><p>所有哮喘患者都应含吸入糖皮质激素（ICS）治疗；按需使用低剂量 ICS+福莫特罗可作为轻度哮喘方案。不要长期单用短效 β₂ 激动剂（SABA）。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">2</div><div class="pt-exp-layer-t">COPD：长效支气管扩张剂</div><p>稳定期以 LAMA（长效抗胆碱能药）和/或 LABA（长效 β₂ 激动剂）为主；合并哮喘特征或血嗜酸粒细胞高时才常加 ICS，不主张单独用 ICS。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">3</div><div class="pt-exp-layer-t">氧疗与康复</div><p>COPD 长期家庭氧疗指征：PaO₂≤55 mmHg 或 SaO₂≤88%；或 PaO₂ 56～59 mmHg 合并肺动脉高压、红细胞增多、右心衰。戒烟、疫苗接种、肺康复同样重要。</p></div>
            </div>` },
          { kicker: '第 5 步 · 急性发作', short: '氧疗目标不一样', title: '急性加重期：COPD 要控制氧浓度，哮喘可给较高浓度氧',
            html: `
            <ul class="pt-exp-pits">
              <li><b>COPD 急性加重：</b>氧疗目标 <b>SpO₂ 88%～92%</b>，用鼻导管 1～2 L/min，避免高浓度吸氧解除低氧驱动而导致 CO₂ 潴留；配合短效支气管扩张剂、全身糖皮质激素、必要时抗生素。</li>
              <li><b>哮喘急性发作：</b>可给予较高浓度氧，目标 SpO₂ 93%～95%（成人/青少年通常 93%～95%）；核心是反复吸入 SABA、早期全身糖皮质激素，重者硫酸镁、无创/有创通气。</li>
              <li><b>共同点：</b>都要评估呼吸频率、心率、说话能否成句、SpO₂ 和血气；出现意识改变、沉默肺、PaCO₂ 升高提示危重。</li>
            </ul>` },
          { kicker: '第 6 步 · 病例自测', short: '一老一少', title: '自测：两位喘息患者，谁是 COPD、谁是哮喘？',
            html: `
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：① 男，62 岁，吸烟 35 包年，慢性咳嗽咳痰 10 年，活动后气短 2 年；吸入支气管扩张剂后 FEV₁/FVC＝0.62。② 女，16 岁，过敏性鼻炎，反复发作性喘息 3 年，夜间加重，支气管舒张试验 FEV₁ 增加 18% 且＞200 mL。分别诊断什么？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>① COPD：</b>中老年、重度吸烟、慢性咳痰喘，舒张后 FEV₁/FVC＜0.70 提示持续气流受限；还需看 FEV₁ 占预计值% 做严重度分级。</p>
                <p><b>② 支气管哮喘：</b>青少年起病、过敏史、发作性夜间喘息，支气管舒张试验阳性（FEV₁ 增加≥12% 且≥200 mL），提示可逆性气流受限。</p>
                <p style="color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px">关键分叉：先看肺功能是否“持续不可逆”，再看治疗是“支扩剂为主”还是“ICS 为基石”。</p>
              </div>
            </div>` }
        ]
      }
    },

    {
      id: 'im-resp-failure', course: 'internal', title: 'Ⅰ型 vs Ⅱ型呼吸衰竭：缺氧和二氧化碳潴留，氧疗为什么完全相反？',
      chapter: '第十六章呼吸衰竭与呼吸支持技术', section: '第十六章 呼吸衰竭与呼吸支持技术',
      tb: '教材/教材-enhanced/内科学-第10版.html', kw: '呼吸衰竭 Ⅰ型 Ⅱ型 氧疗',
      lv: 3, tags: ['呼吸衰竭', '血气分析', '氧疗', 'Ⅱ型呼衰'],
      body: '<p>呼吸衰竭在海平面静息吸空气时 PaO₂＜60 mmHg。只有缺氧、PaCO₂ 正常或降低是Ⅰ型（换气障碍）；缺氧同时 PaCO₂＞50 mmHg 是Ⅱ型（肺泡通气不足）。Ⅱ型要持续低流量吸氧，防止解除低氧驱动后加重 CO₂ 潴留。</p>',
      exp: {
        core: '呼吸衰竭看两条线：<b>PaO₂＜60 mmHg 是“缺氧”</b>，<b>PaCO₂＞50 mmHg 是“二氧化碳排不出去”</b>。只有缺氧＝<b>Ⅰ型</b>（换气障碍，可较高浓度氧）；缺氧＋CO₂ 潴留＝<b>Ⅱ型</b>（通气不足，持续低流量氧，目标 SpO₂ 88%～92%）。',
        source: '人卫《内科学》第10版 · 第二篇 第十六章 呼吸衰竭与呼吸支持技术',
        steps: [
          { kicker: '第 1 步 · 诊断标准', short: 'PaO₂ 60，PaCO₂ 50', title: '先背两条线：PaO₂＜60 是呼衰，PaCO₂＞50 定Ⅱ型',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">呼吸衰竭定义</div>
                <p>海平面、静息、吸空气条件下：<b>PaO₂＜60 mmHg</b>，伴或不伴 PaCO₂ 升高。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">分型</div>
                <p><b>Ⅰ型：</b>PaO₂＜60 mmHg，PaCO₂ 正常或降低。<br><b>Ⅱ型：</b>PaO₂＜60 mmHg，同时 PaCO₂＞50 mmHg。</p>
              </div>
            </div>
            <div class="pt-exp-tip">注意前提是“海平面、静息、吸空气”。如果患者正在吸氧，PaO₂ 可能被“托”到 60 mmHg 以上，不能凭一次吸氧后的血气排除呼吸衰竭。</div>` },
          { kicker: '第 2 步 · 发生机制', short: '换气 vs 通气', title: '为什么一个只有缺氧，一个还排不出 CO₂？',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">Ⅰ型：换气障碍</div>
                <p><b>V/Q 失调、弥散障碍、肺内分流</b>：肺泡有通气但气体交换不好，CO₂ 弥散能力强反而容易排出，所以 PaCO₂ 不高甚至因代偿性过度通气而降低。常见：肺炎、ARDS、肺水肿、肺栓塞。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">Ⅱ型：肺泡通气不足</div>
                <p>肺泡通气量整体下降，O₂ 进不来、CO₂ 也出不去，所以<b>缺氧与 CO₂ 潴留并存</b>。常见：COPD 急性加重、呼吸肌无力、中枢抑制、胸廓畸形。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>记忆：</b>CO₂ 的弥散能力约是 O₂ 的 20 倍，所以“弥散/换气”出问题先缺氧；“通气泵”出问题才把 CO₂ 一起憋住。</div>` },
          { kicker: '第 3 步 · 氧疗策略', short: 'Ⅰ型可高，Ⅱ型要低', title: '氧疗是分型最大的临床意义：Ⅱ型为什么不能给高浓度氧？',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">Ⅰ型呼衰</div>
                <p>可给予较高浓度氧，目标 SpO₂ 94%～98%（或按病情 94%～98%）；ARDS 需 PEEP、小潮气量通气。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">Ⅱ型呼衰（尤其 COPD）</div>
                <p><b>持续低流量吸氧：</b>鼻导管 1～2 L/min，FiO₂ 约 28%～32%，目标 <b>SpO₂ 88%～92%</b>。</p>
              </div>
            </div>
            <div class="pt-exp-chain">
              <span class="pt-exp-node warn">高浓度吸氧</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">解除低氧对外周化学感受器的驱动</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">通气进一步下降</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node hot">CO₂ 潴留加重、肺性脑病</span>
            </div>
            <div class="pt-exp-tip">这里的“低氧驱动”主要指低氧刺激颈动脉体/主动脉体外周化学感受器维持呼吸。慢性高碳酸血症患者不能随意把氧流量开大。</div>` },
          { kicker: '第 4 步 · 血气判读', short: '先看氧，再看碳，最后看 pH', title: '拿到一张血气：按“氧合 → 通气 → 酸碱”顺序读',
            html: `
            <ol style="margin:0;padding-left:20px;line-height:1.8">
              <li><b>看 PaO₂：</b>是否＜60 mmHg？吸氧条件下要结合 FiO₂ 判断，不能单看数字正常就放心。</li>
              <li><b>看 PaCO₂：</b>＞50 mmHg 为Ⅱ型；急性升高时 pH 下降（急性失代偿），慢性升高时肾脏代偿 HCO₃⁻ 升高，pH 可接近正常。</li>
              <li><b>看 pH：</b>pH＜7.35 为酸血症；Ⅱ型呼衰急性加重常为<b>呼吸性酸中毒</b>，慢性者可为代偿性呼吸性酸中毒。</li>
              <li><b>看乳酸/代谢指标：</b>组织缺氧可合并代谢性酸中毒。</li>
            </ol>
            <div class="pt-exp-tip"><b>陷阱：</b>慢性 CO₂ 潴留患者的“正常 pH”不代表没问题；一旦 pH 明显下降，提示急性失代偿，需要警惕肺性脑病。</div>` },
          { kicker: '第 5 步 · 治疗与通气', short: '什么时候上无创', title: '治疗不止给氧：保持气道、改善通气、必要时机械通气',
            html: `
            <ul class="pt-exp-pits">
              <li><b>一般治疗：</b>保持气道通畅、吸痰、控制感染、支气管扩张剂、糖皮质激素（哮喘/COPD 急性加重）、纠正电解质紊乱。</li>
              <li><b>无创正压通气（NIPPV）：</b>COPD 急性加重合并Ⅱ型呼衰，pH 7.25～7.35、PaCO₂＞45 mmHg 时优先考虑；意识清楚、能配合者适用。</li>
              <li><b>有创通气：</b>意识障碍、误吸风险高、呼吸抑制、无创通气失败或病情持续恶化时，尽早气管插管机械通气。</li>
              <li><b>ARDS：</b>小潮气量 6 mL/kg 理想体重、PEEP、限制平台压，俯卧位通气用于中重度。</li>
            </ul>` },
          { kicker: '第 6 步 · 病例自测', short: 'Ⅱ型怎么吸氧', title: '自测：PaO₂ 52、PaCO₂ 68、pH 7.30，属于哪型呼衰？氧疗怎么给？',
            html: `
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：慢阻肺急性加重患者，吸空气时血气：PaO₂ 52 mmHg，PaCO₂ 68 mmHg，pH 7.30，HCO₃⁻ 28 mmol/L。属于哪型呼吸衰竭？应如何氧疗？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>答案：Ⅱ型呼吸衰竭，急性失代偿性呼吸性酸中毒。</b>PaO₂＜60 mmHg 且 PaCO₂＞50 mmHg；pH 7.30＜7.35 提示急性失代偿。</p>
                <p><b>氧疗：</b>持续低流量吸氧（1～2 L/min，FiO₂ 28%～32%），目标 SpO₂ 88%～92%；同时给予支气管扩张剂、控制感染、必要时无创正压通气，并复查血气。</p>
                <p><b>禁忌：</b>不要因为“缺氧”就开高浓度面罩吸氧，可能导致 CO₂ 潴留加重和肺性脑病。</p>
              </div>
            </div>` }
        ]
      }
    },

    {
      id: 'im-pleural-light', course: 'internal', title: '胸腔积液：漏出液还是渗出液？Light 标准三条线',
      chapter: '第十三章胸膜疾病', section: '第十三章 胸膜疾病 · 胸腔积液',
      tb: '教材/教材-enhanced/内科学-第10版.html', kw: '胸腔积液 Light 标准 漏出液 渗出液',
      lv: 3, tags: ['胸腔积液', 'Light标准', '漏出液', '渗出液'],
      body: '<p>判断胸水性质首选 Light 标准：①胸水蛋白/血清蛋白＞0.5；②胸水 LDH/血清 LDH＞0.6；③胸水 LDH＞血清正常上限的 2/3。符合任意一条为渗出液，三条均不符合为漏出液。漏出液多见于心衰、肝硬化、肾病综合征；渗出液多见于感染、结核、肿瘤。</p>',
      exp: {
        core: '判断胸水是漏出还是渗出，<b>不靠颜色，靠 Light 标准三条线</b>：胸水/血清蛋白＞0.5、胸水/血清 LDH＞0.6、胸水 LDH＞血清正常上限 2/3。<b>符合任一条就是渗出液</b>，三条都不符合才是漏出液。',
        source: '人卫《内科学》第10版 · 第二篇 第十三章 胸膜疾病（胸腔积液）；《诊断学》第10版 · 胸部检查',
        steps: [
          { kicker: '第 1 步 · 机制', short: '压力还是通透性', title: '先懂形成机制：漏出液是“压力失衡”，渗出液是“血管漏了”',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">漏出液</div>
                <p>毛细血管静水压升高或血浆胶体渗透压降低，胸膜本身没坏：<b>心衰、肝硬化、肾病综合征、低蛋白血症</b>。常见双侧，心衰多为右侧或以右为主。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">渗出液</div>
                <p>胸膜毛细血管通透性升高或淋巴回流受阻：<b>肺炎旁积液、结核、肿瘤、肺栓塞、结缔组织病</b>。常为单侧，伴胸痛、发热或消瘦。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>不是所有“清亮”都是漏出液，也不是所有“浑浊”都是渗出液。</b>乳糜胸像牛奶，血胸是血性，脓胸是脓性——外观只能提示，定性靠 Light 标准。</div>` },
          { kicker: '第 2 步 · Light 标准', short: '三条线，任一即渗出', title: 'Light 标准：记住“0.5、0.6、2/3”',
            html: `
            <table class="tbl"><thead><tr><th>标准</th><th>公式</th><th>判读</th></tr></thead><tbody>
            <tr><td>蛋白</td><td>胸水蛋白 / 血清蛋白</td><td>＞<b>0.5</b> 为阳性</td></tr>
            <tr><td>LDH 比值</td><td>胸水 LDH / 血清 LDH</td><td>＞<b>0.6</b> 为阳性</td></tr>
            <tr><td>LDH 绝对值</td><td>胸水 LDH</td><td>＞血清正常上限的 <b>2/3</b> 为阳性</td></tr>
            </tbody></table>
            <div class="pt-exp-tip"><b>判读：</b>三条中<b>任意一条阳性</b>→渗出液；三条均阴性→漏出液。计算时注意胸水和血清要同一天、同一单位。</div>` },
          { kicker: '第 3 步 · 特殊情况', short: '心衰利尿后会变样', title: 'Light 标准也会“误判”：这些情况要特别小心',
            html: `
            <ul class="pt-exp-pits">
              <li><b>心衰患者已用利尿剂：</b>胸水被浓缩，蛋白比例可能＞0.5，Light 标准会把漏出液误判为渗出液；要结合心衰病史、BNP、超声心动图和利尿后复查。</li>
              <li><b>肺栓塞：</b>常为渗出液，但也可为漏出液或血性胸水；需结合 D-二聚体、CTPA 和下肢静脉超声。</li>
              <li><b>类肺炎旁积液：</b>渗出液；若 pH＜7.2、葡萄糖＜3.3 mmol/L、LDH＞1000 U/L，提示复杂性肺炎旁积液或脓胸，需要胸腔引流。</li>
              <li><b>结核性胸膜炎：</b>多为渗出液，淋巴细胞为主，ADA 常升高（如＞45 U/L 支持结核），但需结合影像和病原学。</li>
            </ul>` },
          { kicker: '第 4 步 · 胸水检查', short: '常规、生化、细胞学', title: '抽到胸水后送什么？按“常规 + 生化 + 细胞学 + 病原”打包',
            html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node">胸水常规（细胞计数、分类）</span><span class="pt-exp-arrow">·</span>
              <span class="pt-exp-node">蛋白、LDH、葡萄糖、pH</span><span class="pt-exp-arrow">·</span>
              <span class="pt-exp-node hot">细胞学找肿瘤细胞</span><span class="pt-exp-arrow">·</span>
              <span class="pt-exp-node">涂片/培养、ADA</span>
            </div>
            <ul class="pt-exp-pits">
              <li><b>漏出液：</b>草黄色、清亮，蛋白＜30 g/L，细胞数常＜100×10⁶/L，以间皮细胞/淋巴细胞为主。</li>
              <li><b>渗出液：</b>可浑浊，蛋白≥30 g/L，细胞数常＞500×10⁶/L；中性粒增多偏向细菌感染/脓胸，淋巴细胞增多偏向结核或肿瘤。</li>
              <li><b>恶性胸水：</b>细胞学阳性、胸膜结节、纵隔胸膜受累；一次阴性不能完全排除，必要时重复抽液或胸膜活检。</li>
            </ul>` },
          { kicker: '第 5 步 · 胸腔穿刺', short: '定位与安全', title: '胸腔穿刺：在哪进针、抽多少、沿哪进？',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">穿刺定位</div>
                <p>常用<b>腋中线第 6～7 肋间</b>或<b>肩胛线/腋后线第 7～8 肋间</b>；包裹性积液需超声定位。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">进针与抽液</div>
                <p>沿<b>下位肋骨上缘</b>进针（避开肋间血管神经束）；诊断性抽液 50～100 mL；治疗性抽液首次不超过 600～700 mL，以后每次不超过 1000 mL，避免复张性肺水肿。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>并发症：</b>气胸、出血、胸膜反应（头晕、冷汗、心悸）、复张性肺水肿、感染。术后听诊呼吸音并复查胸片。</div>` },
          { kicker: '第 6 步 · 病例自测', short: '算一算', title: '自测：胸水蛋白 35 g/L、血清蛋白 65 g/L，是漏出液还是渗出液？',
            html: `
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：患者右侧胸腔积液，胸水蛋白 35 g/L，同日血清蛋白 65 g/L；胸水 LDH 180 U/L，血清 LDH 200 U/L；血清 LDH 正常上限 250 U/L。按 Light 标准判断为？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>答案：渗出液。</b>①胸水/血清蛋白＝35/65≈0.54＞0.5，已满足一条；②胸水/血清 LDH＝180/200＝0.90＞0.6；③胸水 LDH 180＞250×2/3≈166.7。三条均符合。</p>
                <p><b>临床思路：</b>渗出液要重点排查肺炎旁积液、结核和恶性肿瘤；结合胸水细胞分类、ADA、细胞学、胸部 CT 及临床表现进一步明确病因。</p>
              </div>
            </div>` }
        ]
      }
    },

    {
      id: 'im-acs-spectrum', course: 'internal', title: '急性冠脉综合征三分法：UA、NSTEMI、STEMI 到底怎么分？',
      chapter: '第四章动脉粥样硬化和冠状动脉粥样硬化性心脏病', section: '第四章 急性冠脉综合征',
      tb: '教材/教材-enhanced/内科学-第10版.html', kw: '急性冠脉综合征 不稳定型心绞痛 非ST段抬高型心肌梗死 STEMI',
      lv: 3, tags: ['ACS', 'STEMI', 'NSTEMI', '不稳定型心绞痛', '再灌注'],
      body: '<p>急性冠脉综合征（ACS）包括不稳定型心绞痛（UA）、非 ST 段抬高型心肌梗死（NSTEMI）和 ST 段抬高型心肌梗死（STEMI）。先看心电图 ST 段：抬高→STEMI；不抬高→NSTE-ACS，再看肌钙蛋白：升高→NSTEMI，正常→UA。</p>',
      exp: {
        core: '胸痛患者<b>先看心电图 ST 段</b>：ST 段抬高→<b>STEMI</b>（要抢时间开通血管）；ST 段不抬高→<b>NSTE-ACS</b>，再看<b>肌钙蛋白 cTn</b>：升高是 <b>NSTEMI</b>，正常且临床表现符合是 <b>UA</b>。三者是同一疾病谱的不同阶段。',
        source: '人卫《内科学》第10版 · 第三篇 第四章 动脉粥样硬化和冠状动脉粥样硬化性心脏病（ACS 章节）；2023 ESC ACS 指南要点',
        steps: [
          { kicker: '第 1 步 · 病理连续谱', short: '斑块破裂→血栓', title: 'ACS 是一个连续谱：从斑块不稳定到完全闭塞',
            html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node">易损斑块破裂/糜烂</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">血小板聚集 + 凝血激活</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node warn">完全闭塞：透壁缺血</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node hot">STEMI</span>
            </div>
            <div class="pt-exp-chain">
              <span class="pt-exp-node">非完全闭塞/微血栓</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">心内膜下缺血</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node warn">NSTE-ACS（NSTEMI / UA）</span>
            </div>
            <div class="pt-exp-tip"><b>关键：</b>STEMI 与 NSTEMI 的区别不只是“ST 段高不高”，而是梗死是否透壁、是否需要立即再灌注治疗。</div>` },
          { kicker: '第 2 步 · 三分法', short: 'ST 段 + 肌钙蛋白', title: '一张表分清 UA、NSTEMI、STEMI',
            html: `
            <table class="tbl"><thead><tr><th>类型</th><th>心电图 ST 段</th><th>肌钙蛋白 cTn</th><th>核心处理</th></tr></thead><tbody>
            <tr><td><b>UA</b></td><td>ST 压低或 T 波倒置，或无变化</td><td>正常（动态复查仍阴性）</td><td>抗缺血、抗血小板、抗凝、危险分层</td></tr>
            <tr><td><b>NSTEMI</b></td><td>ST 压低或 T 波倒置，或无 ST 抬高</td><td><b>升高/动态变化</b></td><td>抗栓 + 根据危险分层 24～72h 内冠脉造影/PCI</td></tr>
            <tr><td><b>STEMI</b></td><td>相邻两导联 ST 抬高（或新发左束支阻滞）</td><td>常升高，超早期可正常</td><td><b>立即再灌注</b>：首选急诊 PCI，不能及时 PCI 则溶栓</td></tr>
            </tbody></table>
            <div class="pt-exp-tip"><b>记忆：</b>“ST 抬高是 STEMI；ST 不抬高时，肌钙蛋白高是 NSTEMI，不高是 UA”。</div>` },
          { kicker: '第 3 步 · STEMI 判读', short: '相邻导联 + 定位', title: 'STEMI 心电图：相邻两个导联 ST 抬高，别忘加做后壁/右室导联',
            html: `
            <ul class="pt-exp-pits">
              <li><b>相邻导联：</b>至少两个相邻导联 ST 段抬高；V2～V3 的抬高阈值按年龄/性别更高，其余导联通常 ≥0.1 mV。</li>
              <li><b>新发左束支传导阻滞（LBBB）</b>伴典型缺血症状，按 STEMI 同等处理（需临床判断）。</li>
              <li><b>定位：</b>V1～V4 前壁/前间壁；Ⅱ、Ⅲ、aVF 下壁；Ⅰ、aVL、V5～V6 侧壁；V7～V9 后壁；V3R～V5R 右室。</li>
              <li><b>下壁心梗</b>要加做 V3R～V5R 排除右室心梗；右室心梗禁用硝酸酯类，补液为主。</li>
            </ul>` },
          { kicker: '第 4 步 · 再灌注时间', short: '时间就是心肌', title: 'STEMI 的再灌注时间窗：PCI 首选，不能及时就溶栓',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">首选急诊 PCI</div>
                <p>有 PCI 条件的医院：从首次医疗接触到导丝通过（FMC-to-wire）目标 <b>≤90 分钟</b>；越早越好。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">不能及时 PCI → 溶栓</div>
                <p>预计从确诊到 PCI 超过 120 分钟且无溶栓禁忌：入院后 <b>30 分钟内</b>静脉溶栓；溶栓后 2～24 小时转冠脉造影。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>溶栓禁忌（速记）：</b>既往出血性卒中、6 个月内缺血性卒中、活动性出血、主动脉夹层、近期大手术/创伤、严重高血压未控制等。拿不准时宁可转 PCI，不要盲目溶栓。</div>` },
          { kicker: '第 5 步 · 药物与禁忌', short: '双抗、抗凝、他汀、硝酸酯', title: 'ACS 药物治疗：抗血小板是主线，硝酸酯不是人人都能用',
            html: `
            <ul class="pt-exp-pits">
              <li><b>抗血小板：</b>阿司匹林 + P2Y12 受体抑制剂（如替格瑞洛/氯吡格雷）双联抗血小板；STEMI 直接 PCI 术前尽早负荷。</li>
              <li><b>抗凝：</b>低分子肝素/普通肝素/磺达肝癸钠等，按指南和出血风险选择。</li>
              <li><b>他汀：</b>无论基线 LDL-C 多少，尽早启动高强度他汀；β 受体阻滞剂用于无禁忌者（心衰、低血压、休克、严重心动过缓/房室阻滞时慎用）。</li>
              <li><b>硝酸酯：</b>可缓解胸痛，但禁用于<b>右室心梗、收缩压＜90 mmHg、严重心动过缓、24～48 小时内使用 PDE5 抑制剂</b>者。</li>
            </ul>` },
          { kicker: '第 6 步 · 病例自测', short: '先看 ST 段', title: '自测：胸痛 2 小时，V1～V4 ST 抬高，首选什么治疗？',
            html: `
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：男，55 岁，持续性胸痛 2 小时，心电图示 V1～V4 导联 ST 段抬高 0.3 mV，血压 125/75 mmHg，cTn 尚未出结果。最可能的诊断和首选处理是？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>答案：急性广泛前壁 STEMI（罪犯血管多为左前降支 LAD）。</b>胸痛 + V1～V4 相邻导联 ST 抬高即可诊断，不必等肌钙蛋白结果。</p>
                <p><b>首选处理：</b>立即双联抗血小板/抗凝、他汀，并尽快<b>急诊 PCI</b>（FMC-to-wire≤90 分钟）；若不能及时 PCI 且无禁忌，30 分钟内溶栓。</p>
                <p style="color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px">先看 ST 段，再决定是“马上再灌注”还是“按 NSTE-ACS 危险分层”。</p>
              </div>
            </div>` }
        ]
      }
    }
  ];
var NEW2 = [
    {
      id: 'im-portal-htn', course: 'internal', title: '肝硬化门静脉高压：脾大、侧支循环、腹水，为什么最怕食管静脉破裂？',
      chapter: '第十五章肝硬化', section: '第十五章 肝硬化 · 门静脉高压症',
      tb: '教材/教材-enhanced/内科学-第10版.html', kw: '肝硬化 门静脉高压 侧支循环 食管胃底静脉曲张',
      lv: 3, tags: ['肝硬化', '门静脉高压', '腹水', '食管胃底静脉曲张'],
      body: '<p>肝硬化门静脉高压的三大表现是<b>脾大（脾功能亢进）、侧支循环建立、腹水</b>。侧支循环中最危险的是食管胃底静脉曲张，破裂可致致命性上消化道出血；腹水形成与门脉高压、低白蛋白血症、有效循环血量不足和淋巴液生成过多有关。</p>',
      exp: {
        core: '肝硬化门脉高压＝<b>门静脉阻力↑ + 内脏血流量↑</b>，三条主线：<b>脾大脾亢、侧支循环（食管胃底静脉曲张最危险）、腹水</b>；治疗核心是<b>降门脉压、防出血、处理腹水和并发症</b>。',
        source: '人卫《内科学》第10版 · 第四篇 第十五章 肝硬化；《外科学》第10版 · 门静脉高压症',
        steps: [
          { kicker: '第 1 步 · 压力怎么高', short: '阻力↑ + 血流↑', title: '门静脉高压的两个源头：前面阻力高，后面血流多',
            html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node">肝星状细胞活化、窦周纤维化</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node warn">肝窦阻力↑</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node hot">门静脉压↑（HVPG≥10 mmHg 为临床显著）</span>
            </div>
            <div class="pt-exp-chain">
              <span class="pt-exp-node">内脏血管扩张（NO 等）</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">门静脉血流量↑</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node">压力进一步升高</span>
            </div>
            <div class="pt-exp-tip"><b>肝静脉压力梯度 HVPG：</b>正常 1～5 mmHg；≥10 mmHg 为临床显著门脉高压；≥12 mmHg 是食管静脉曲张出血的重要阈值。HVPG 越高，出血和腹水风险越大。</div>` },
          { kicker: '第 2 步 · 三大表现', short: '脾大、侧支、腹水', title: '门静脉高压“三件套”：脾大、侧支循环、腹水',
            html: `
            <div class="pt-exp-layers">
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">1</div><div class="pt-exp-layer-t">脾大 + 脾功能亢进</div><p>脾静脉回流受阻 → 脾淤血肿大 → 血细胞在脾内滞留破坏 → 三系减少（贫血、白细胞减少、血小板减少）。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">2</div><div class="pt-exp-layer-t">侧支循环建立<span class="tagline">最危险的是食管胃底静脉</span></div><p>门静脉血经侧支回流：<b>食管胃底静脉曲张</b>（最危险）、<b>腹壁静脉曲张</b>（水母头）、<b>痔静脉扩张</b>、腹膜后静脉丛。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">3</div><div class="pt-exp-layer-t">腹水</div><p>最常见并发症，也是失代偿期最突出的表现；可由大量腹水引起腹胀、脐疝、呼吸困难。</p></div>
            </div>
            <div class="pt-exp-tip"><b>为什么食管胃底静脉最危险？</b>该处曲张静脉壁薄、受胃酸和食物摩擦、门脉压力高，破裂后出血量大且猛，易致失血性休克和肝性脑病。</div>` },
          { kicker: '第 3 步 · 腹水机制', short: '四股力量一起推', title: '腹水不是“水多了”，而是四股力量把它挤进腹腔',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">门脉高压 + 低蛋白</div>
                <p>肝窦压力升高，液体从肝窦和肠系膜毛细血管渗入腹腔；白蛋白合成↓ → 血浆胶体渗透压↓，水更容易外渗。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">有效循环血量不足</div>
                <p>内脏血管扩张 → 有效循环血量↓ → RAAS、交感神经、ADH 激活 → 肾水钠潴留，腹水越积越多。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>还有一条：</b>肝淋巴液生成过多（可超过胸导管引流能力），从肝包膜渗入腹腔。<br><b>治疗对应：</b>限钠 + 螺内酯（联合呋塞米）+ 白蛋白；顽固性腹水可放腹水补白蛋白、TIPS。</div>` },
          { kicker: '第 4 步 · 并发症', short: '出血、脑病、感染', title: '肝硬化失代偿期的四个“危险出口”',
            html: `
            <ul class="pt-exp-pits">
              <li><b>食管胃底静脉曲张破裂出血：</b>突发大量呕血、黑便、休克；是肝硬化最凶险的并发症。</li>
              <li><b>肝性脑病：</b>氨等毒性物质绕过肝脏进入脑，出现性格改变、扑翼样震颤、意识障碍甚至昏迷；消化道出血、感染、低钾、便秘常是诱因。</li>
              <li><b>自发性细菌性腹膜炎（SBP）：</b>腹水患者出现发热、腹痛、腹水增多，腹水多形核白细胞≥250×10⁶/L 即可诊断，需经验性抗生素。</li>
              <li><b>肝肾综合征（HRS）：</b>严重门脉高压导致肾血管收缩，出现少尿、肌酐升高、尿钠低，而肾脏本身无显著器质病变。</li>
            </ul>` },
          { kicker: '第 5 步 · 防治', short: '一级预防与急救', title: '从预防到急救：降门脉压、止血、防感染',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">一级预防</div>
                <p>中重度食管静脉曲张：<b>非选择性 β 受体阻滞剂</b>（普萘洛尔、卡维地洛）或<b>内镜下套扎（EVL）</b>，目的降低门脉压力和曲张静脉破裂风险。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">急性出血</div>
                <p>限制性输血（Hb 70～80 g/L）避免过度扩容；<b>生长抑素/奥曲肽</b>降门脉压；预防性抗生素；<b>EVL 或组织胶注射</b>；失败时三腔二囊管过渡、TIPS 或外科。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>为什么急性出血要用抗生素？</b>感染（尤其 SBP）会加重门脉高压和凝血障碍，是再出血和死亡的诱因；预防性抗生素能降低再出血率和病死率。</div>` },
          { kicker: '第 6 步 · 病例自测', short: '止血三联', title: '自测：肝硬化患者突发大量呕血，急救处理除了止血还缺什么？',
            html: `
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：男，58 岁，肝硬化病史。突发大量呕血约 800 mL，血压 88/56 mmHg，心率 118 次/分。除限制性输血、生长抑素和内镜止血外，还应立即注意哪两项？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>答案：预防性抗生素 + 预防肝性脑病。</b></p>
                <p>① 肝硬化消化道出血极易合并细菌感染，应尽早给予预防性抗生素（如头孢曲松等，按当地指南）；② 清除肠道积血（乳果糖/灌肠）减少氨吸收，警惕肝性脑病；同时监测血红蛋白、凝血、肾功能和电解质。</p>
                <p><b>输血原则：</b>限制性输血，目标 Hb 70～80 g/L；过度扩容会升高门静脉压力，反而诱发再出血。禁用大量生理盐水扩容。</p>
              </div>
            </div>` }
        ]
      }
    },

    {
      id: 'im-acute-pancreatitis', course: 'internal', title: '急性胰腺炎：诊断“三选二”，轻重看器官衰竭撑不撑得过 48 小时',
      chapter: '第二十章胰腺炎', section: '第二十章 胰腺炎 · 急性胰腺炎',
      tb: '教材/教材-enhanced/内科学-第10版.html', kw: '急性胰腺炎 诊断 分型 治疗',
      lv: 3, tags: ['急性胰腺炎', '胰酶', '器官衰竭', '高甘油三酯'],
      body: '<p>急性胰腺炎诊断三条中满足两条：①典型持续性上腹痛；②血淀粉酶或脂肪酶≥正常上限 3 倍；③影像学符合。分型看器官衰竭持续时间：轻症无器官衰竭和局部并发症；中重症为一过性器官衰竭或局部并发症；重症为持续性器官衰竭超过 48 小时。</p>',
      exp: {
        core: '诊断<b>“三选二”</b>：典型上腹痛、血淀粉酶/脂肪酶≥正常上限 3 倍、影像学符合；<b>分轻重看持续性器官衰竭（＞48 小时）</b>。治疗记住：早期适度液体复苏、镇痛、尽早肠内营养、不常规预防性用抗生素。',
        source: '人卫《内科学》第10版 · 第四篇 第二十章 胰腺炎；2012 Atlanta 分类及中国急性胰腺炎诊治指南',
        steps: [
          { kicker: '第 1 步 · 诊断三选二', short: '痛、酶、影像', title: '急性胰腺炎诊断：三条里满足两条就能下诊断',
            html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node">① 典型上腹痛</span><span class="pt-exp-arrow">+</span>
              <span class="pt-exp-node">② 淀粉酶/脂肪酶≥3×ULN</span><span class="pt-exp-arrow">+</span>
              <span class="pt-exp-node">③ 影像学符合</span><span class="pt-exp-arrow">→</span>
              <span class="pt-exp-node hot">满足任意 2 条即可诊断</span>
            </div>
            <ul class="pt-exp-pits">
              <li><b>腹痛特点：</b>持续性剧烈上腹痛（左上腹/中上腹），常向腰背部放射，弯腰抱膝可稍缓解；伴恶心、呕吐，吐后腹痛不减轻。</li>
              <li><b>酶学：</b>血淀粉酶或脂肪酶≥<b>正常上限 3 倍</b>；不是“高一点就能诊断”。</li>
              <li><b>影像：</b>增强 CT 是评估胰腺坏死和局部并发症的最佳手段，但早期（48～72 小时内）坏死不明显，病情需要时再复查。</li>
            </ul>` },
          { kicker: '第 2 步 · 酶学陷阱', short: '酶正常≠没胰腺炎', title: '淀粉酶正常就能排除急性胰腺炎吗？不能',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">淀粉酶</div>
                <p>起病后 6～12 小时开始升高，48 小时左右达峰，3～5 天恢复正常。就诊太晚可已经正常；高甘油三酯血症性胰腺炎淀粉酶可不高。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">脂肪酶</div>
                <p>升高更早、持续更久（8～14 天），特异性优于淀粉酶；<b>酶的高低不能用来判断病情轻重</b>。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>陷阱：</b>“酶不高”不等于“没病”，也不等于“病轻”。诊断看三条标准，严重程度看器官衰竭和局部并发症。</div>` },
          { kicker: '第 3 步 · 严重程度分型', short: '48 小时是分水岭', title: '轻症、中重症、重症：关键看“器官衰竭持续多久”',
            html: `
            <table class="tbl"><thead><tr><th>分型</th><th>器官衰竭</th><th>局部并发症</th></tr></thead><tbody>
            <tr><td><b>轻症（MAP）</b></td><td>无</td><td>无</td></tr>
            <tr><td><b>中重症（MSAP）</b></td><td>一过性（≤48 小时）</td><td>可有（胰周液体积聚、假性囊肿等）</td></tr>
            <tr><td><b>重症（SAP）</b></td><td><b>持续性（＞48 小时）</b></td><td>可有</td></tr>
            </tbody></table>
            <div class="pt-exp-tip"><b>器官衰竭怎么判断？</b>常用改良 Marshall 评分评估呼吸、循环、肾脏；出现 PaO₂/FiO₂ 下降、低血压需升压药、肌酐升高等要警惕重症。</div>` },
          { kicker: '第 4 步 · 常见病因', short: '胆石、酒精、高甘油三酯', title: '中国最常见的三个病因：胆石、酒精、高甘油三酯',
            html: `
            <div class="pt-exp-layers">
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">1</div><div class="pt-exp-layer-t">胆道疾病<span class="tagline">我国最常见</span></div><p>胆结石嵌顿/排石通过十二指肠乳头 → 胰管梗阻、胆汁反流 → 胰酶激活。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">2</div><div class="pt-exp-layer-t">酒精</div><p>长期大量饮酒 → 胰液蛋白栓、氧化应激、括约肌痉挛；常并发慢性胰腺炎。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">3</div><div class="pt-exp-layer-t">高甘油三酯血症</div><p>血清甘油三酯≥<b>11.3 mmol/L</b> 是急性胰腺炎高危；淀粉酶可不升高，治疗需降脂（胰岛素、肝素、血浆置换等）。</p></div>
            </div>
            <div class="pt-exp-tip">其他：高钙血症、ERCP 术后、药物（如噻嗪类、糖皮质激素、硫唑嘌呤）、自身免疫性胰腺炎、创伤。</div>` },
          { kicker: '第 5 步 · 治疗原则', short: '补液、镇痛、肠内营养', title: '急性胰腺炎治疗：补液不是越多越快，抗生素不是预防性用',
            html: `
            <ul class="pt-exp-pits">
              <li><b>早期液体复苏：</b>诊断后尽早（24～48 小时内）以乳酸林格液等晶体液适度复苏，动态评估心率、尿量、血压、红细胞压积；避免无限制大量快速补液导致肺水肿。</li>
              <li><b>镇痛：</b>静脉阿片类或非甾体药（按疼痛程度），控制疼痛有助于改善预后。</li>
              <li><b>营养：</b>能进食者早期经口低脂饮食；不能进食者 48～72 小时内启动肠内营养（鼻空肠/鼻胃管），不常规全肠外营养。</li>
              <li><b>抗生素：</b>不常规预防性使用；仅用于确诊或高度怀疑感染性胰腺坏死、合并胆管炎等。</li>
              <li><b>胆源性：</b>合并胆管炎或胆道梗阻者 24～48 小时内 ERCP；轻症胆源性胰腺炎同次住院行胆囊切除，预防复发。</li>
            </ul>` },
          { kicker: '第 6 步 · 病例自测', short: '分型与处理', title: '自测：饱餐后上腹痛，脂肪酶 5 倍，CT 胰腺肿胀，无器官衰竭，属于哪型？',
            html: `
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：男，45 岁，高脂饮食后持续上腹痛 12 小时，血脂肪酶为正常上限 5 倍，增强 CT 示胰腺肿大、胰周少量渗出，无呼吸、循环、肾脏衰竭。诊断和分型是？最关键的治疗是什么？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>答案：急性胰腺炎（轻症 MAP）。</b>典型腹痛 + 脂肪酶≥3×ULN 两条即可诊断；本例无器官衰竭、无明确的局部并发症（如假性囊肿、包裹性坏死等），按轻症处理。若 CT 证实存在急性胰周液体积聚等局部并发症，则应归为中重症（MSAP）。</p>
                <p><b>最关键治疗：</b>尽早适度液体复苏（乳酸林格液）、镇痛、禁食后尽早恢复低脂饮食或肠内营养；不常规使用抗生素。</p>
                <p><b>别忘病因：</b>追问饮酒史、查血脂和胆道超声，明确是否为高甘油三酯或胆源性，防止复发。</p>
              </div>
            </div>` }
        ]
      }
    },

    {
      id: 'im-aki-ckd', course: 'internal', title: '急性肾损伤 vs 慢性肾衰竭：同样是肌酐高，时间轴和贫血/钙磷决定方向',
      chapter: '第九章急性肾损伤', section: '第九章 急性肾损伤 / 第十章 慢性肾衰竭',
      tb: '教材/教材-enhanced/内科学-第10版.html', kw: '急性肾损伤 慢性肾衰竭 CKD 鉴别',
      lv: 3, tags: ['AKI', 'CKD', '肌酐', '肾性贫血', 'eGFR'],
      body: '<p>急性肾损伤（AKI）是数小时至数天内肾功能急剧下降，分肾前性、肾性、肾后性；慢性肾脏病（CKD）是肾脏结构或功能异常持续≥3 个月。CKD 常伴贫血、低钙高磷、PTH 升高、肾脏缩小；AKI 多有明确诱因，时间短，肾脏大小可正常。</p>',
      exp: {
        core: '<b>AKI 是“几天内肾小球滤过骤降”</b>：48 小时肌酐升高≥26.5 μmol/L，或 7 天内升至基线 1.5 倍，或尿量＜0.5 mL/kg/h 持续 6 小时；<b>CKD 是“≥3 个月的结构或功能异常”</b>。鉴别看时间轴、既往肌酐、贫血/钙磷/PTH 和肾脏超声大小。',
        source: '人卫《内科学》第10版 · 第五篇 第九章 急性肾损伤、第十章 慢性肾衰竭；KDIGO AKI / CKD 指南',
        steps: [
          { kicker: '第 1 步 · AKI 标准', short: '48 小时 / 7 天 / 6 小时', title: 'AKI 诊断：三个数字——26.5、1.5 倍、0.5×6',
            html: `
            <div class="pt-exp-layers">
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">1</div><div class="pt-exp-layer-t">48 小时内血肌酐升高≥26.5 μmol/L（0.3 mg/dL）</div><p>即使没有基线肌酐，只要 48 小时内升高达到这个幅度即可诊断。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">2</div><div class="pt-exp-layer-t">7 天内血肌酐升至基线值的 1.5 倍以上</div><p>需要知道既往基线肌酐；这是最常用的诊断标准。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">3</div><div class="pt-exp-layer-t">尿量＜0.5 mL/kg/h，持续 6 小时以上</div><p>即使肌酐还没升高，少尿也可诊断 AKI。</p></div>
            </div>
            <div class="pt-exp-tip"><b>AKI 分期（KDIGO）：</b>1 期 Scr 1.5～1.9 倍或升高≥26.5 μmol/L；2 期 2.0～2.9 倍；3 期≥3 倍，或 Scr≥353.6 μmol/L，或开始肾脏替代治疗。</div>` },
          { kicker: '第 2 步 · 病因三分', short: '前、肾、后', title: 'AKI 找病因：先排除肾后梗阻，再分肾前性和肾性',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">肾前性（灌注不足）</div>
                <p>低血容量（呕吐、腹泻、出血）、心衰、肝硬化、NSAIDs/ACEI/ARB 使用；肾脏本身没坏，补液/改善灌注后可恢复。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">肾后性（梗阻）</div>
                <p>结石、前列腺增生、肿瘤压迫、导尿管堵塞；<b>双肾超声</b>看有无肾盂积水，导尿/解除梗阻是关键。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>肾性：</b>急性肾小管坏死（ATN，最常见，缺血或肾毒药物）、急性间质性肾炎（药物过敏）、急进性肾小球肾炎、血管炎等。ATN 常由肾前性未及时纠正发展而来。</div>` },
          { kicker: '第 3 步 · CKD 定义与分期', short: '3 个月 + eGFR', title: 'CKD 诊断：肾脏损害持续≥3 个月，按 eGFR 和白蛋白尿分期',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">CKD 定义</div>
                <p>肾小球滤过率＜60 mL/min/1.73m²，或白蛋白尿（UACR≥30 mg/g）等肾损害的标志，持续<b>≥3 个月</b>。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">eGFR 分期（G1～G5）</div>
                <p>G1≥90；G2 60～89；G3a 45～59；G3b 30～44；G4 15～29；G5＜15（肾衰竭）。白蛋白尿：A1＜30、A2 30～300、A3＞300 mg/g。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>为什么强调 3 个月？</b>AKI 也可以肌酐很高，但时间短、可逆；只有持续≥3 个月才叫 CKD。CKD 3 期以后常出现肾性贫血、钙磷代谢紊乱和 PTH 升高。</div>` },
          { kicker: '第 4 步 · 鉴别线索', short: '贫血、钙磷、肾脏大小', title: '同样是肌酐 300，怎么一眼看出急还是慢？',
            html: `
            <table class="tbl"><thead><tr><th>线索</th><th>AKI</th><th>CKD</th></tr></thead><tbody>
            <tr><td>时间</td><td>数小时～数天，有明确诱因</td><td>数月～数年，缓慢进展</td></tr>
            <tr><td>贫血</td><td>多无（除非合并出血/溶血）</td><td>常有肾性贫血（EPO 减少）</td></tr>
            <tr><td>钙、磷、PTH</td><td>多正常</td><td>低钙、高磷、PTH 升高</td></tr>
            <tr><td>肾脏 B 超</td><td>大小正常或偏大（水肿）</td><td>常缩小、皮质变薄（糖尿病肾病、多囊肾、淀粉样变可增大或正常）</td></tr>
            </tbody></table>
            <div class="pt-exp-tip"><b>肾前性 vs ATN：</b>肾前性 BUN/Scr＞20、尿钠＜20 mmol/L、FENa＜1%、尿比重＞1.020；ATN 尿钠＞40 mmol/L、FENa＞2%、可见棕色颗粒管型。</div>` },
          { kicker: '第 5 步 · 治疗与透析指征', short: '停肾毒、纠因、透析', title: 'AKI 和 CKD 的治疗重点不同',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">AKI 治疗</div>
                <p>去除病因：补液/改善灌注、解除梗阻、停肾毒药物（NSAIDs、氨基糖苷类、造影剂等）；纠正电解质和酸碱紊乱。<b>透析指征：</b>难治性高钾、严重代谢性酸中毒、容量过负荷肺水肿、尿毒症症状/脑病/心包炎。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">CKD 治疗</div>
                <p>控制血压（ACEI/ARB 用于合并蛋白尿者）、SGLT2 抑制剂、控糖控脂；纠正贫血（铁剂、EPO）、钙磷代谢紊乱；避免肾毒药物；eGFR＜15 或尿毒症症状时考虑肾脏替代治疗。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>ACEI/ARB 的监测：</b>用药后肌酐上升超过基线 30% 需评估肾动脉狭窄/血容量不足并调整剂量；不能因为“护肾”就忽视监测血钾和肌酐。</div>` },
          { kicker: '第 6 步 · 病例自测', short: '十年糖尿病', title: '自测：糖尿病 10 年，贫血 + 低钙高磷 + 双肾缩小，是 AKI 还是 CKD？',
            html: `
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：女，62 岁，2 型糖尿病 10 年。Hb 92 g/L，血钙 2.02 mmol/L，血磷 1.78 mmol/L，PTH 180 pg/mL，血肌酐 318 μmol/L，双肾超声示双肾缩小。最可能是急性肾损伤还是慢性肾脏病？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>答案：慢性肾脏病（CKD），已到 G5 期（肾衰竭）。</b>长期糖尿病史 + 肾性贫血 + 低钙高磷 + PTH 升高 + 双肾缩小，均支持慢性病程；eGFR 明显下降（＜15 mL/min/1.73m²）。</p>
                <p><b>与 AKI 区别：</b>AKI 起病急、常有明确诱因，通常无肾性贫血和明显钙磷紊乱，肾脏大小正常；本例应评估肾脏替代治疗时机、贫血和骨矿物质代谢。</p>
              </div>
            </div>` }
        ]
      }
    },

    {
      id: 'im-dka-hhs', course: 'internal', title: 'DKA vs 高渗高血糖状态：一个看酮体 pH，一个看血糖渗透压',
      chapter: '第八章糖尿病', section: '第八章 糖尿病 · 急性并发症',
      tb: '教材/教材-enhanced/内科学-第10版.html', kw: '糖尿病酮症酸中毒 高渗高血糖状态 鉴别',
      lv: 3, tags: ['DKA', 'HHS', '糖尿病急症', '酮体', '渗透压'],
      body: '<p>DKA 与高渗高血糖状态（HHS）都是糖尿病急性高血糖危象。DKA 以<b>酮症酸中毒</b>为核心：血糖＞13.9 mmol/L、血/尿酮阳性、pH＜7.3、HCO₃⁻＜15 mmol/L；HHS 以<b>严重高血糖和高渗</b>为核心：血糖＞33.3 mmol/L、血浆渗透压＞320 mOsm/L、无明显酮症酸中毒，脱水更重、意识障碍更常见。</p>',
      exp: {
        core: '两者都是高血糖危象，分水岭在<b>有没有明显酮症酸中毒</b>：<b>DKA 血糖＞13.9、pH＜7.3、HCO₃⁻＜15、酮体阳性</b>；<b>HHS 血糖＞33.3、渗透压＞320、pH＞7.3、酮体阴性/弱阳性</b>，老年人多见、脱水更重、意识障碍更突出。',
        source: '人卫《内科学》第10版 · 第七篇 第八章 糖尿病（糖尿病酮症酸中毒、高渗高血糖综合征）',
        steps: [
          { kicker: '第 1 步 · DKA 诊断', short: '高血糖 + 酮体 + 代酸', title: 'DKA 三要素：高血糖、酮体阳性、代谢性酸中毒',
            html: `
            <div class="pt-exp-chain">
              <span class="pt-exp-node">血糖＞13.9 mmol/L</span><span class="pt-exp-arrow">+</span>
              <span class="pt-exp-node warn">血酮/尿酮阳性</span><span class="pt-exp-arrow">+</span>
              <span class="pt-exp-node hot">pH＜7.3，HCO₃⁻＜15 mmol/L</span>
            </div>
            <ul class="pt-exp-pits">
              <li><b>常见诱因：</b>感染、中断胰岛素治疗、新发 1 型糖尿病、急性心梗/脑卒中、糖皮质激素、酗酒。</li>
              <li><b>临床表现：</b>多尿、烦渴、多饮加重，恶心呕吐、腹痛，呼吸深快（Kussmaul 呼吸），呼气烂苹果味，脱水、意识障碍。</li>
              <li><b>严重度：</b>轻度 pH 7.25～7.30，中度 7.00～7.24，重度＜7.00。</li>
            </ul>` },
          { kicker: '第 2 步 · HHS 诊断', short: '更高血糖 + 更高渗透压', title: 'HHS：血糖更高、脱水更重、酮体反而不明显',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">HHS 诊断要点</div>
                <p>血糖＞<b>33.3 mmol/L</b>；血浆渗透压＞<b>320 mOsm/L</b>；pH＞7.3、HCO₃⁻＞15 mmol/L；尿酮阴性或弱阳性；常有明显意识障碍。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">谁容易得</div>
                <p>老年 2 型糖尿病患者；感染、腹泻/饮水少、使用利尿剂或糖皮质激素、严重卒中/心梗等诱因；常就诊时已严重脱水、意识模糊。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>血浆渗透压估算：</b>2×（Na⁺ + K⁺）＋血糖 + 尿素氮（均以 mmol/L 计，简化的有效渗透压常写作 2×Na⁺＋血糖）；血糖高本身也会把渗透压“顶”上去。</div>` },
          { kicker: '第 3 步 · 病理生理对比', short: '为什么一个出酮，一个不出', title: '为什么 DKA 酮体多，HHS 胰岛素还能“压住”一点脂肪分解？',
            html: `
            <div class="pt-exp-two">
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">DKA：胰岛素几乎“归零”</div>
                <p>胰岛素绝对缺乏 → 脂肪动员 → 游离脂肪酸进入肝 → β 氧化产生大量<b>乙酰乙酸、β-羟丁酸</b> → 酮症和代谢性酸中毒；高血糖导致渗透性利尿、脱水。</p>
              </div>
              <div class="pt-exp-mini">
                <div class="pt-exp-mini-t">HHS：胰岛素“少但没完全没”</div>
                <p>仍有少量胰岛素抑制脂肪分解和酮体生成，但不足以控制高血糖 → 血糖极高、严重渗透性利尿和脱水 → 血液浓缩、脑细胞脱水，出现意识障碍。</p>
              </div>
            </div>
            <div class="pt-exp-tip"><b>易混：</b>HHS 也可合并轻度酮症，DKA 也可以血糖不极高（正常血糖 DKA，尤其使用 SGLT2 抑制剂者）。抓主要矛盾，别死背单一数字。</div>` },
          { kicker: '第 4 步 · 补液与胰岛素', short: '先补液，再小剂量胰岛素', title: '治疗：补液是第一步，胰岛素要小剂量、持续静滴',
            html: `
            <div class="pt-exp-layers">
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">1</div><div class="pt-exp-layer-t">补液</div><p>首选生理盐水，根据脱水程度和心功能补液；DKA 失水可达体重 10%，HHS 可达 10%～15%。老年/心衰患者控制补液速度，避免肺水肿。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">2</div><div class="pt-exp-layer-t">胰岛素</div><p>DKA：小剂量常规胰岛素持续静滴 0.1 U/kg/h；血糖降至 13.9 mmol/L 时改用含 5% 葡萄糖溶液并继续胰岛素，直到酮体消失、酸中毒纠正。HHS 胰岛素剂量更小（0.05～0.1 U/kg/h），补液更关键。</p></div>
              <div class="pt-exp-layer"><div class="pt-exp-layer-n">3</div><div class="pt-exp-layer-t">补钾</div><p>胰岛素和补液会把钾带入细胞，血钾会下降：<b>K⁺＜3.3 mmol/L 先补钾再用胰岛素</b>；K⁺ 3.3～5.2 且有尿时同时补钾；K⁺＞5.2 暂不补。</p></div>
            </div>` },
          { kicker: '第 5 步 · 监测陷阱', short: '尿酮假象与脑水肿', title: '治疗中的四个坑：尿酮、血糖、补液速度和脑水肿',
            html: `
            <ul class="pt-exp-pits">
              <li><b>尿酮转阴慢：</b>治疗初期 β-羟丁酸逐渐氧化为乙酰乙酸，尿酮检测以乙酰乙酸为主，可能反而持续阳性；应结合血酮、阴离子间隙和碳酸氢根判断。</li>
              <li><b>血糖正常不能排除 DKA：</b>SGLT2 抑制剂相关正常血糖 DKA、饥饿性酮症、妊娠等都可能血糖不高但酮症明显，别只盯血糖。</li>
              <li><b>补液过快：</b>可诱发心衰/肺水肿，儿童和老年人还可能诱发脑水肿；需个体化、动态评估。</li>
              <li><b>不要大剂量胰岛素冲击：</b>血糖下降过快会导致渗透压骤降和脑水肿，血糖下降速度一般控制在 3～4 mmol/L/h 左右。</li>
            </ul>` },
          { kicker: '第 6 步 · 病例自测', short: '看 pH 和酮体', title: '自测：血糖 32、pH 7.25、HCO₃⁻ 12、血酮阳性，是 DKA 还是 HHS？',
            html: `
            <div class="pt-exp-quiz">
              <div class="pt-exp-quiz-q">自测：① 男，24 岁，1 型糖尿病，停胰岛素 2 天。血糖 32 mmol/L，pH 7.25，HCO₃⁻ 12 mmol/L，血酮 4.8 mmol/L。② 女，72 岁，2 型糖尿病。血糖 42 mmol/L，血浆渗透压 345 mOsm/L，pH 7.34，HCO₃⁻ 20 mmol/L，尿酮弱阳性。分别诊断什么？</div>
              <button type="button" class="pt-exp-quiz-btn" data-pt-quiz-toggle>查看参考答案</button>
              <div class="pt-exp-quiz-a">
                <p><b>① 糖尿病酮症酸中毒（DKA）：</b>血糖＞13.9、酮体强阳性、pH＜7.3、HCO₃⁻＜15，典型。治疗重点：补液 + 小剂量胰岛素静滴 + 补钾 + 去除诱因。</p>
                <p><b>② 高渗高血糖状态（HHS）：</b>血糖＞33.3、渗透压＞320、无明显酮症酸中毒（pH＞7.3、HCO₃⁻＞15、尿酮弱阳性）。治疗重点：积极补液、较小剂量胰岛素、纠正电解质和诱因。</p>
                <p style="color:var(--text3);font-size:calc(13.5px * var(--fs-k));margin-top:7px">分水岭：DKA 看“酮体 + 酸中毒”，HHS 看“血糖 + 渗透压 + 脱水”。</p>
              </div>
            </div>` }
        ]
      }
    }
  ];

  var ALL = NEW1.concat(NEW2);
  ALL.forEach(function(p){
    if (!DATA.points.some(function(x){ return x.id === p.id; })) DATA.points.push(p);
  });
})();

;
/* ===== points-new-v6.js
   难点突破 · 新课程补位篇（2026-12-24）
   - 新增 15 条逐步推导式精讲（生理 2 / 解剖 1 / 病理 2 / 微生物 1 / 外科 2 / 免疫 1 / 传染病 1 / 精神 1 / 儿科 1 / 妇产 1 / 神经 1 / 预防 1）
   - 覆盖原先 0 条目的 12 门课程；不改动任何原有条目，不涉及任何配图（无 PT_FIGS / 无图片）
   - 结构与交互沿用现有 pts 卡片：exp.core / exp.source / exp.steps（逐步推导 / 全篇阅读 / 自测 / 已掌握）
   - 内容依据：人卫第10版教材（精神病学、神经病学第9版；医学免疫学、预防医学第8版）
   - 由 _points_work/make_patch.js 从 drafts/group-A..E.js 合并生成
*/
(function(){
  if (typeof DATA === 'undefined' || !Array.isArray(DATA.points)) return;
  if (window.__ptNewV6Loaded) return;
  window.__ptNewV6Loaded = true;
  var ITEMS = [
 {
  "id": "phy-action-potential",
  "course": "physiology",
  "chapter": "第二章细胞的基本功能",
  "section": "第三节 细胞的电活动",
  "title": "静息电位与动作电位：为什么“静息靠钾、冲刺靠钠”，钠泵一停膜电位会怎样？",
  "tb": "教材/教材-enhanced/生理学-第10版.html",
  "anchor": "ch02-03",
  "kw": "静息电位 动作电位 阈电位 兴奋性",
  "lv": 3,
  "tags": [
   "静息电位",
   "动作电位",
   "阈电位",
   "钠泵",
   "兴奋性"
  ],
  "body": "<p>从静息电位为何接近 K⁺ 平衡电位，讲到阈电位、Na⁺ 通道正反馈、动作电位复极和钠泵恢复梯度，再用高钾、低钾、钠泵抑制与局麻药把机制落到临床。</p>",
  "exp": {
   "core": "静息时钾漏通道开放，K⁺ 外流形成内负外正的静息电位；钠泵的生电作用只占较小部分。刺激达到阈电位后，电压门控 Na⁺ 通道启动正反馈，产生锋电位；随后 Na⁺ 通道失活、K⁺ 外流而复极。高钾或钠泵抑制会使膜逐渐去极化，持续去极化又可能因 Na⁺ 通道失活而降低兴奋性。",
   "source": "人卫《生理学》第10版 · 第二章 细胞的基本功能 · 第三节 细胞的电活动",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "建立坐标",
     "title": "先给膜电位定坐标：静息不是“完全没电”",
     "html": "\n              <div class=\"pt-exp-two\">\n                <div class=\"pt-exp-mini\">\n                  <div class=\"pt-exp-mini-t\">静息电位</div>\n                  <p>静息状态下细胞膜两侧存在内负外正的电位差。各类细胞多为负值，范围约为 −10～−100 mV；神经细胞约 −70 mV，骨骼肌细胞约 −90 mV，平滑肌细胞约 −55 mV。</p>\n                </div>\n                <div class=\"pt-exp-mini\">\n                  <div class=\"pt-exp-mini-t\">极化及变化方向</div>\n                  <p>内负外正的状态称极化；负值增大为超极化，负值减小为去极化；去极到内正外负称反极化，再向静息电位恢复称复极化。</p>\n                </div>\n              </div>\n              <div class=\"pt-exp-tip\">看膜电位变化时，先问“离 −70 mV 更远还是更近”。<b>去极化是向零电位和正电位方向走，不是电位数值变小。</b></div>"
    },
    {
     "kicker": "第 2 步 · 机制推导",
     "short": "钾外流",
     "title": "静息电位为何接近 K⁺ 平衡电位：钾漏通道是主角",
     "html": "\n              <div class=\"pt-exp-chain\">\n                <span class=\"pt-exp-node\">胞内 K⁺ 浓度高</span><span class=\"pt-exp-arrow\">→</span>\n                <span class=\"pt-exp-node\">钾漏通道持续开放</span><span class=\"pt-exp-arrow\">→</span>\n                <span class=\"pt-exp-node\">K⁺ 外流</span><span class=\"pt-exp-arrow\">→</span>\n                <span class=\"pt-exp-node hot\">膜内变负，接近 EK</span>\n              </div>\n              <p>一般细胞的 K⁺ 平衡电位约为 −80～−100 mV，Na⁺ 平衡电位约为 +50～+70 mV。静息时膜对 K⁺ 的通透性明显高于 Na⁺，骨骼肌细胞的 K⁺、Na⁺ 通透性之比约为 20～100，因此静息电位更接近 K⁺ 平衡电位。</p>\n              <p>少量背景 Na⁺ 内流会抵消一部分 K⁺ 外流形成的负电位，所以实测值通常略小于 K⁺ 平衡电位。钠泵每分解一分子 ATP，把 3 个 Na⁺ 移出、2 个 K⁺ 移入，具有生电作用，但其贡献有限，不超过总效应的 5%；它更重要的任务是长期维持离子浓度梯度。</p>\n              <div class=\"pt-exp-tip\">钠泵不是“静息电位的唯一来源”。<b>它像维持浓度差的后勤系统，钾漏通道才是瞬时形成静息电位的主要通路。</b></div>"
    },
    {
     "kicker": "第 3 步 · 机制续推",
     "short": "钠正反馈",
     "title": "阈电位一到，Na⁺ 内流进入“越去极越开放”的正反馈",
     "html": "\n              <div class=\"pt-exp-layers\">\n                <div class=\"pt-exp-layer\">\n                  <div class=\"pt-exp-layer-n\">1</div>\n                  <div class=\"pt-exp-layer-t\">达到阈电位<span class=\"tagline\">约 −55 mV</span></div>\n                  <p>阈电位通常比静息电位小 10～20 mV；神经细胞由约 −70 mV 去极到约 −55 mV 时，电压门控 Na⁺ 通道大量开放，再生性 Na⁺ 内流启动。</p>\n                </div>\n                <div class=\"pt-exp-layer\">\n                  <div class=\"pt-exp-layer-n\">2</div>\n                  <div class=\"pt-exp-layer-t\">快速升支与锋电位<span class=\"tagline\">可接近 +30 mV</span></div>\n                  <p>Na⁺ 内流使膜迅速去极，甚至出现超射；锋电位是动作电位的主要部分和标志。</p>\n                </div>\n                <div class=\"pt-exp-layer\">\n                  <div class=\"pt-exp-layer-n\">3</div>\n                  <div class=\"pt-exp-layer-t\">失活与 K⁺ 外流<span class=\"tagline\">形成复极和后超极化</span></div>\n                  <p>Na⁺ 通道很快失活，延迟激活的电压门控 K⁺ 通道开放，K⁺ 外流增强复极；随后钠泵恢复 Na⁺、K⁺ 浓度梯度。</p>\n                </div>\n              </div>\n              <div class=\"pt-exp-tip\">动作电位具有<b>“全或无”</b>和<b>不衰减传播</b>特点：刺激未达阈电位就不产生；一旦产生，幅度主要由离子驱动力和通道状态决定，传播中幅度与波形基本不变。</div>\n              <p>阈下刺激只能引起少量 Na⁺ 内流，随后被仍在开放的 K⁺ 外流抵消，因此不能形成再生性正反馈。局部电位具有等级性、衰减性和可总和的特点，只有经时间或空间总和达到阈电位，才可能触发动作电位。</p>"
    },
    {
     "kicker": "第 4 步 · 数值判断",
     "short": "数值与周期",
     "title": "兴奋后不是立刻恢复：绝对不应期与相对不应期",
     "html": "\n              <div class=\"tbl-wrap\"><table class=\"tbl\">\n                <thead><tr><th>时期</th><th>对应电位和通道状态</th><th>兴奋性</th></tr></thead>\n                <tbody>\n                  <tr><td><b>绝对不应期</b></td><td>大致对应锋电位；Na⁺ 通道已激活或进入失活态，不能再次开放。神经细胞约 2 ms。</td><td>兴奋性为零，理论最大发放频率约每秒 500 次。</td></tr>\n                  <tr><td><b>相对不应期</b></td><td>相当于复极化晚期和后超极化期；失活通道逐渐复活，K⁺ 电导仍较高。</td><td>兴奋性由零逐渐恢复，需阈上刺激才能产生新的动作电位。</td></tr>\n                </tbody>\n              </table></div>"
    },
    {
     "kicker": "第 5 步 · 易错临床",
     "short": "易错与记忆",
     "title": "临床干扰先改变膜电位，再改变通道能不能打开",
     "html": "\n              <ul class=\"pt-exp-pits\">\n                <li><b>静息电位主要不是 Na⁺ 内流形成的：</b>静息时 K⁺ 通透性高，K⁺ 外流是主因；背景 Na⁺ 内流只使电位略偏离 K⁺ 平衡电位。</li>\n                <li><b>高钾不能简单记成“越高兴奋性越高”：</b>早期轻度去极可能更接近阈电位；严重或持续高钾使 Na⁺ 通道失活，兴奋性和传导性可下降，并可出现严重心律失常。</li>\n                <li><b>钠泵抑制不等于立刻没有电活动：</b>短期内仍可有动作电位，但离子梯度和生电作用逐步丧失，膜电位进行性去极化，最终影响兴奋产生和传导。</li>\n                <li><b>通道阻断药要分清楚：</b>河鲀毒素可阻断电压门控 Na⁺ 通道；普鲁卡因、利多卡因等局麻药也可阻断 Na⁺ 通道，使动作电位不能产生和传导。</li>\n              </ul>\n              <div class=\"pt-exp-mnemonic\"><span>静息靠钾</span><span>冲刺靠钠</span><span>钠泵补梯度</span><span>高钾先升后降</span></div>\n              <div class=\"pt-exp-tip\">遇到电解质紊乱，先判断膜电位向哪边走，再判断钠通道是“还能激活”还是“已经失活”；只看血钾数值而不看持续时间和细胞类型，容易把兴奋方向记反。</div>"
    },
    {
     "kicker": "第 6 步 · 自测",
     "short": "自测",
     "title": "自测：高钾和钠泵抑制时，膜电位与兴奋性怎样变化？",
     "html": "\n              <div class=\"pt-exp-quiz\">\n                <div class=\"pt-exp-quiz-q\">自测：① 血钾明显升高时，K⁺ 平衡电位、静息电位和兴奋性可能怎样变化？为什么严重高钾反而危险？② 钠泵被抑制后，膜电位会如何演变？</div>\n                <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n                <div class=\"pt-exp-quiz-a\">\n                  <p><b>答案：</b>① 细胞外 K⁺ 升高会使 K⁺ 平衡电位的负值减小，静息电位发生去极化。轻度去极使膜更靠近阈电位，兴奋性可能暂时升高；若去极持续且明显，电压门控 Na⁺ 通道因失活而不能再次激活，兴奋性、传导性反而降低。严重高钾可抑制心脏兴奋和收缩，并诱发传导障碍或恶性心律失常。</p>\n                  <p>② 钠泵受抑制后，3 个 Na⁺ 移出和 2 个 K⁺ 移入的主动转运减弱，细胞内外 Na⁺、K⁺ 浓度差逐渐减小，生电作用也减弱，膜电位会逐步向较正的方向变化，即缓慢去极化；后续钠通道失活时，动作电位的产生和传播也会受损。</p>\n                </div>\n              </div>"
    }
   ]
  }
 },
 {
  "id": "phy-gfr",
  "course": "physiology",
  "chapter": "第八章尿的生成和排出",
  "section": "第二节 肾小球的滤过功能",
  "title": "肾小球滤过：有效滤过压怎么算，“尿多、尿少”又该从哪一环找？",
  "tb": "教材/教材-enhanced/生理学-第10版.html",
  "anchor": "ch08-02-02",
  "kw": "肾小球滤过率 有效滤过压 滤过分数 渗透性利尿",
  "lv": 3,
  "tags": [
   "肾小球滤过率",
   "有效滤过压",
   "滤过分数",
   "渗透性利尿",
   "水利尿"
  ],
  "body": "<p>把肾小球滤过率、滤过分数和有效滤过压串成一条计算链，再解释血浆胶渗压、囊内压、滤过膜和肾血流量变化，以及盐水、清水、甘露醇三种尿量改变的不同机制。</p>",
  "exp": {
   "core": "肾小球滤过的净动力是肾小球毛细血管血压，阻力主要是血浆胶体渗透压和肾小囊内压。正常入球端有效滤过压约为 10 mmHg。血浆蛋白被稀释或胶体渗透压下降时滤过增多；结石、肿瘤等使囊内压升高时滤过减少；甘露醇等主要通过肾小管内溶质增多引起渗透性利尿，大量清水则通过降低抗利尿激素而引起水利尿。",
   "source": "人卫《生理学》第10版 · 第八章 尿的生成和排出 · 第二节 肾小球的滤过功能；肾小管和集合管物质转运及尿生成调节相关内容",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "滤过率",
     "title": "先算“滤出多少”：肾小球滤过率与滤过分数",
     "html": "\n              <div class=\"pt-exp-two\">\n                <div class=\"pt-exp-mini\">\n                  <div class=\"pt-exp-mini-t\">肾小球滤过率</div>\n                  <p>单位时间内两肾生成的超滤液量称肾小球滤过率（glomerular filtration rate，GFR）。体表面积为 1.73 m² 的个体约为 <b>125 mL/min</b>，折算后每日约 180 L。</p>\n                </div>\n                <div class=\"pt-exp-mini\">\n                  <div class=\"pt-exp-mini-t\">滤过分数</div>\n                  <p>肾小球滤过率与肾血浆流量的比值称滤过分数（filtration fraction，FF）。肾血浆流量约 660 mL/min，故 FF＝125/660×100%＝<b>19%</b>。</p>\n                </div>\n              </div>\n              <div class=\"pt-exp-tip\">超滤液除蛋白质外，葡萄糖、电解质、尿素等成分和渗透压、酸碱度均接近血浆，因此可理解为血浆的超滤液。<b>GFR 反映滤过速度，FF 反映流经肾脏的血浆中有多大比例被滤出。</b></div>"
    },
    {
     "kicker": "第 2 步 · 机制推导",
     "short": "有效滤过压",
     "title": "有效滤过压是动力减阻力，入球端约为 10 mmHg",
     "html": "\n              <div class=\"pt-exp-eq\">有效滤过压＝（肾小球毛细血管静水压＋肾小囊内液胶体渗透压）−（血浆胶体渗透压＋肾小囊内压）<small>正常时肾小囊内液蛋白极少，其胶体渗透压可近似为 0</small></div>\n              <p>正常肾小球毛细血管血压约 45 mmHg，囊内压约 10 mmHg，入球端血浆胶体渗透压约 25 mmHg，因此：</p>\n              <div class=\"pt-exp-eq\">入球端有效滤过压＝45−（25＋10）＝<b>10 mmHg</b><small>血液向出球端流动时，水被滤出、血浆蛋白浓度升高，胶体渗透压上升，有效滤过压逐渐下降</small></div>\n              <p>当滤过阻力与滤过动力相等、有效滤过压降为零时，称为滤过平衡，滤过停止。滤过平衡点越靠近出球小动脉，参与滤过的毛细血管越长、有效滤过面积越大，GFR 越高。</p>"
    },
    {
     "kicker": "第 3 步 · 机制续推",
     "short": "影响因素",
     "title": "血压、胶渗压、囊内压、滤过膜和肾血流怎样改变 GFR",
     "html": "\n              <div class=\"pt-exp-layers\">\n                <div class=\"pt-exp-layer\">\n                  <div class=\"pt-exp-layer-n\">1</div>\n                  <div class=\"pt-exp-layer-t\">毛细血管血压<span class=\"tagline\">自身调节 70～180 mmHg</span></div>\n                  <p>动脉血压在约 70～180 mmHg 范围内波动时，肾血流量和 GFR 可相对稳定；低于约 40～50 mmHg 时，GFR 可降至零。入球小动脉收缩会降低肾小球毛细血管血压，出球小动脉中度收缩可使其轻度升高。</p>\n                </div>\n                <div class=\"pt-exp-layer\">\n                  <div class=\"pt-exp-layer-n\">2</div>\n                  <div class=\"pt-exp-layer-t\">胶渗压与囊内压<span class=\"tagline\">一降一升，方向相反</span></div>\n                  <p>血浆蛋白减少使胶体渗透压下降，有效滤过压和 GFR 增加；结石、肿瘤压迫或蛋白管型等造成尿路梗阻时，囊内压升高，有效滤过压和 GFR 降低。</p>\n                </div>\n                <div class=\"pt-exp-layer\">\n                  <div class=\"pt-exp-layer-n\">3</div>\n                  <div class=\"pt-exp-layer-t\">滤过膜与肾血浆流量<span class=\"tagline\">面积、通透性和滤过平衡点</span></div>\n                  <p>滤过系数由有效通透系数和滤过面积决定。急性肾小球肾炎时有效滤过面积减少、GFR 降低；滤过膜通透性增加还可使血浆蛋白漏出，形成蛋白尿。肾血浆流量主要通过改变滤过平衡点影响 GFR。</p>\n                </div>\n              </div>"
    },
    {
     "kicker": "第 4 步 · 数值判断",
     "short": "尿多尿少",
     "title": "把“尿多、尿少、蛋白尿”对到具体环节",
     "html": "\n              <div class=\"tbl-wrap\"><table class=\"tbl\">\n                <thead><tr><th>临床或实验情况</th><th>主要变化</th><th>尿量或尿成分</th></tr></thead>\n                <tbody>\n                  <tr><td>快速大量输入生理盐水、低蛋白血症、肝功能严重受损</td><td>血浆蛋白被稀释或合成减少，胶体渗透压降低，有效滤过压升高。</td><td>GFR 可增加，尿量增多；容量增加也可能通过神经体液调节影响排尿。</td></tr>\n                  <tr><td>输尿管结石、肿瘤压迫、肾小管堵塞</td><td>尿液排出受阻，囊内压升高，有效滤过压降低。</td><td>GFR 降低，可出现少尿甚至无尿。</td></tr>\n                  <tr><td>急性肾小球肾炎</td><td>有功能的肾小球减少、滤过面积和滤过系数下降；通透性可增高。</td><td>可少尿、无尿，并可能出现蛋白尿、血尿。</td></tr>\n                  <tr><td>动脉血压显著下降或入球小动脉强烈收缩</td><td>肾小球毛细血管血压和肾血浆流量下降，滤过平衡点移向入球端。</td><td>GFR 显著降低，严重时无尿。</td></tr>\n                </tbody>\n              </table></div>\n              <p>24 小时尿量超过 <b>2.5 L</b> 为多尿，少于 <b>400 mL</b> 为少尿，不足 <b>100 mL</b> 为无尿。</p>\n              <div class=\"pt-exp-tip\">尿量只是最终结果。<b>滤过增多、肾小管重吸收减少、抗利尿激素不足或尿路梗阻，都可能表现为尿量改变，但定位完全不同。</b></div>"
    },
    {
     "kicker": "第 5 步 · 易错临床",
     "short": "易错与记忆",
     "title": "别把所有尿量变化都归给抗利尿激素：先分清滤过与重吸收",
     "html": "\n              <ul class=\"pt-exp-pits\">\n                <li><b>大量饮清水与大量输生理盐水不是同一种利尿：</b>清水主要使血浆晶体渗透压降低、抗利尿激素（antidiuretic hormone，ADH）分泌减少；等渗盐水主要是稀释血浆蛋白、改变胶体渗透压和容量状态，晶体渗透压不会像清水那样明显下降。</li>\n                <li><b>甘露醇利尿的关键常在肾小管：</b>甘露醇可经肾小球自由滤过，却不易被肾小管重吸收，使小管液溶质浓度和渗透压升高、水重吸收减少，属于渗透性利尿；此时 GFR 不一定明显升高。</li>\n                <li><b>囊内压升高不是“肾小管堵了所以滤过增多”：</b>梗阻使尿液逆行性压力升高，囊内压作为阻力增大，反而降低有效滤过压和 GFR。</li>\n                <li><b>蛋白尿不等于 GFR 升高：</b>肾小球滤过膜通透性或电荷屏障受损时，蛋白质可进入滤液；若同时有肾小球毛细血管狭窄、有效滤过面积减少，还可能合并少尿。</li>\n              </ul>\n              <div class=\"pt-exp-mnemonic\"><span>滤过看压差</span><span>胶渗降尿多</span><span>囊压升尿少</span><span>溶质留水走</span></div>\n              <div class=\"pt-exp-tip\">判断利尿机制时，先问“滤过压或滤过面积有没有变”，再问“小管液里是否留下不能重吸收的溶质”，最后才考虑 ADH 对水重吸收的调节。</div>"
    },
    {
     "kicker": "第 6 步 · 自测",
     "short": "自测",
     "title": "自测：盐水、清水和甘露醇的尿量变化有何不同？",
     "html": "\n              <div class=\"pt-exp-quiz\">\n                <div class=\"pt-exp-quiz-q\">自测：分别说明快速静脉输入大量生理盐水、大量饮用清水、静脉注射甘露醇后尿量可能如何变化，并指出主要机制。</div>\n                <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n                <div class=\"pt-exp-quiz-a\">\n                  <p><b>① 大量生理盐水：</b>血浆蛋白被稀释，血浆胶体渗透压降低，有效滤过压和 GFR 可增加；容量负荷增加还可能通过神经体液调节影响水钠排出。其主要不是血浆晶体渗透压下降所致的水利尿。</p>\n                  <p><b>② 大量饮清水：</b>血浆晶体渗透压降低，ADH 分泌减少，集合管对水的重吸收减少，尿液被稀释、尿量增加，即水利尿。</p>\n                  <p><b>③ 甘露醇：</b>甘露醇可被自由滤过但不易被重吸收，使小管液溶质浓度和渗透压升高，阻碍水的重吸收，产生渗透性利尿。其关键环节多在肾小管重吸收，而不是单纯使 GFR 升高。</p>\n                </div>\n              </div>"
    }
   ]
  }
 },
 {
  "id": "ana-internal-capsule",
  "course": "anatomy",
  "chapter": "第九章神经系统",
  "section": "端脑（内囊）",
  "title": "内囊的“三偏”定位：为什么这么小一块纤维束，损伤后偏瘫、偏身感觉障碍和偏盲一起来？",
  "tb": "教材/教材-enhanced/系统解剖学-第10版.html",
  "anchor": "ch10-02-24-01",
  "kw": "内囊 皮质脊髓束 三偏 豆纹动脉",
  "lv": 3,
  "tags": [
   "内囊",
   "三偏综合征",
   "皮质脊髓束",
   "豆纹动脉",
   "定位诊断"
  ],
  "body": "<p>从内囊的位置、前肢膝后肢的纤维排列，推导出对侧偏瘫、偏身感觉障碍和同向性偏盲；再结合豆纹动脉供血、脑干交叉瘫和脊髓半切，说明定位诊断的鉴别要点。</p>",
  "exp": {
   "core": "内囊是位于丘脑、尾状核和豆状核之间的白质板，前肢、膝和后肢密集通过运动、感觉和视觉纤维。广泛损伤时，皮质脊髓束和皮质核束受损产生对侧偏瘫，丘脑中央辐射受损产生对侧偏身感觉障碍，视辐射受损产生对侧同向性偏盲，合称“三偏”。豆纹动脉是高血压性脑出血的常见好发血管之一。",
   "source": "人卫《系统解剖学》第10版 · 第九章 神经系统 · 端脑（内囊、基底核和大脑髓质）",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "内囊位置",
     "title": "内囊是丘脑、尾状核与豆状核之间的投射纤维板",
     "html": "\n              <div class=\"pt-exp-two\">\n                <div class=\"pt-exp-mini\">\n                  <div class=\"pt-exp-mini-t\">位置与形态</div>\n                  <p>内囊是位于丘脑、尾状核和豆状核之间的白质板，由大脑皮质与皮质下各中枢之间的上、下行投射纤维组成。水平切面上呈向外开放的 V 字形。</p>\n                </div>\n                <div class=\"pt-exp-mini\">\n                  <div class=\"pt-exp-mini-t\">三个分部</div>\n                  <p>分为前肢、膝和后肢。前肢位于豆状核与尾状核之间；后肢位于豆状核与丘脑之间，又可分为豆丘部、豆状核后部和豆状核下部；膝是前、后肢之间的转角。</p>\n                </div>\n              </div>\n              <div class=\"pt-exp-tip\">理解内囊的关键不是把它看成一个孤立“小腔”，而是看成<b>大量功能不同的纤维被压缩在同一狭窄通道里</b>。因此，较大的出血或梗死常同时累及运动、感觉和视觉通路。</div>"
    },
    {
     "kicker": "第 2 步 · 机制推导",
     "short": "纤维排列",
     "title": "前肢、膝、后肢：纤维走行位置决定缺损表现",
     "html": "\n              <div class=\"tbl-wrap\"><table class=\"tbl\">\n                <thead><tr><th>分部</th><th>主要纤维</th><th>损伤后的主要意义</th></tr></thead>\n                <tbody>\n                  <tr><td><b>前肢</b></td><td>额桥束、丘脑前辐射等。</td><td>与额叶—脑桥通路及丘脑至前额叶的联系有关，不是经典“三偏”的核心纤维。</td></tr>\n                  <tr><td><b>内囊膝</b></td><td>皮质核束。</td><td>影响头面部骨骼肌的核上性支配，可出现对侧下部面肌等运动异常。</td></tr>\n                  <tr><td><b>后肢</b></td><td>豆丘部有皮质脊髓束、皮质红核束、顶桥束，以及丘脑中央辐射、丘脑后辐射；后部有视辐射、枕桥束；下部有听辐射、颞桥束等。</td><td>皮质脊髓束和皮质核束对应偏瘫，丘脑中央辐射对应偏身感觉障碍，视辐射对应同向性偏盲。</td></tr>\n                </tbody>\n              </table></div>\n              <p>丘脑中央辐射是丘脑腹后核至中央后回的纤维，传递皮肤、肌和关节的感觉；视辐射由外侧膝状体至视皮质，传导双眼对侧视野的视觉信息。因此，内囊后肢虽然不大，却同时承载多条重要通路。</p>\n              <p>听辐射和颞桥束位于豆状核下部。听觉传导通路具有双侧投射特点，所以一侧内囊损伤通常不会造成单耳完全性耳聋；若出现明确的单眼或双眼视野缺损，应更重视视辐射、视束或视交叉等视觉通路的定位。</p>"
    },
    {
     "kicker": "第 3 步 · 机制续推",
     "short": "三偏推导",
     "title": "三偏不是三条孤立症状，而是同一区域纤维同时受损",
     "html": "\n              <div class=\"pt-exp-chain\">\n                <span class=\"pt-exp-node hot\">广泛内囊损伤</span><span class=\"pt-exp-arrow\">→</span>\n                <span class=\"pt-exp-node\">皮质脊髓束、皮质核束受损</span><span class=\"pt-exp-arrow\">→</span>\n                <span class=\"pt-exp-node warn\">对侧偏瘫、下部面肌等异常</span>\n              </div>\n              <div class=\"pt-exp-layers\">\n                <div class=\"pt-exp-layer\">\n                  <div class=\"pt-exp-layer-n\">1</div>\n                  <div class=\"pt-exp-layer-t\">对侧偏瘫<span class=\"tagline\">运动通路</span></div>\n                  <p>皮质脊髓束在延髓锥体交叉后主要支配对侧脊髓前角运动神经元；皮质核束损伤还可影响对侧下部面肌等。</p>\n                </div>\n                <div class=\"pt-exp-layer\">\n                  <div class=\"pt-exp-layer-n\">2</div>\n                  <div class=\"pt-exp-layer-t\">对侧偏身感觉障碍<span class=\"tagline\">感觉通路</span></div>\n                  <p>丘脑中央辐射受损后，对侧躯体的触觉、痛温觉、本体感觉等传导受到影响。</p>\n                </div>\n                <div class=\"pt-exp-layer\">\n                  <div class=\"pt-exp-layer-n\">3</div>\n                  <div class=\"pt-exp-layer-t\">对侧同向性偏盲<span class=\"tagline\">视觉通路</span></div>\n                  <p>视辐射受损时，双眼病灶对侧半视野的视觉信息不能正常到达视皮质。例如右侧视辐射或右侧内囊后肢受损，可出现双眼左侧视野缺损。</p>\n                </div>\n              </div>\n              <div class=\"pt-exp-tip\">“同向性”是指<b>两只眼睛的同一侧视野</b>都缺损，而不是一只眼睛全盲。内囊损伤导致的是病灶对侧视野的同向性偏盲。</div>"
    },
    {
     "kicker": "第 4 步 · 临床联系",
     "short": "血供鉴别",
     "title": "豆纹动脉为什么容易成为高血压性脑出血的好发部位",
     "html": "\n              <p>大脑中动脉途经前穿质时发出细小的中央支，称豆纹动脉。它们向上穿入脑实质，供应尾状核、豆状核、内囊膝和后肢前部等结构。豆纹动脉行程呈 S 形弯曲，在高血压和动脉硬化时容易破裂，因而又称“出血动脉”。</p>\n              <div class=\"pt-exp-chain\">\n                <span class=\"pt-exp-node\">长期高血压、动脉硬化</span><span class=\"pt-exp-arrow\">→</span>\n                <span class=\"pt-exp-node hot\">豆纹动脉破裂</span><span class=\"pt-exp-arrow\">→</span>\n                <span class=\"pt-exp-node\">内囊及邻近结构受压或破坏</span><span class=\"pt-exp-arrow\">→</span>\n                <span class=\"pt-exp-node warn\">三偏等神经功能缺损</span>\n              </div>\n              <p>如果损伤范围较小，可能只表现为纯运动性偏瘫或感觉障碍；若出血累及内囊后肢的视辐射和丘脑中央辐射，三偏会更完整。优势半球病变还可能影响语言相关纤维或语言中枢的联系，从而伴失语，但失语并非经典三偏的必备组成。</p>\n              <p>因此，临床上不能只凭“偏瘫”就把病灶锁定在内囊。还需结合是否有脑神经体征、视野缺损、感觉障碍、意识改变以及头颅 CT 或 MRI：脑干病变常伴同侧脑神经受损表现，脊髓病变通常不会引起同向性偏盲，而内囊出血常表现为对侧运动、感觉和视野症状同时出现。</p>"
    },
    {
     "kicker": "第 5 步 · 易错临床",
     "short": "易错与记忆",
     "title": "定位要分清“对侧、同向、交叉瘫和脊髓半切”",
     "html": "\n              <ul class=\"pt-exp-pits\">\n                <li><b>内囊三偏是“对侧”，不是同侧：</b>右侧内囊损伤主要引起左侧肢体偏瘫、左侧偏身感觉障碍和双眼左侧同向性视野缺损。</li>\n                <li><b>同向性偏盲不是单眼失明：</b>一侧视神经损伤常造成患眼全盲；视交叉损伤常造成双眼颞侧偏盲；视束、视辐射或视皮质损伤才更符合双眼对侧视野的同向性偏盲。</li>\n                <li><b>内囊损伤不出现典型脑干交叉性瘫痪：</b>脑干病变可同时出现同侧脑神经瘫和对侧肢体瘫；内囊是大脑半球水平的运动纤维集中处，主要表现为对侧躯体运动障碍。</li>\n                <li><b>脊髓半切与内囊病变不同：</b>脊髓半切可有病灶同侧损伤平面以下的运动障碍、对侧痛温觉障碍等，一般不会产生同向性偏盲；若出现视野缺损，应优先考虑视束及以上的视觉通路病变。</li>\n              </ul>\n              <div class=\"pt-exp-mnemonic\"><span>对侧偏瘫</span><span>对侧偏感</span><span>同向偏盲</span><span>豆纹易出血</span></div>\n              <div class=\"pt-exp-tip\">定位时先看症状是否跨越运动、感觉和视觉三个系统。<b>三偏同时出现，提示病变位于内囊等高度集中的半球深部结构；只有单一症状时，不能机械地诊断为完整内囊综合征。</b></div>"
    },
    {
     "kicker": "第 6 步 · 自测",
     "short": "自测",
     "title": "自测：右侧内囊出血会出现哪些神经功能缺损？",
     "html": "\n              <div class=\"pt-exp-quiz\">\n                <div class=\"pt-exp-quiz-q\">自测：患者突发右侧内囊出血。请判断其偏瘫、感觉障碍和视野缺损分别位于哪一侧；若病灶位于优势半球，还可能出现什么表现？</div>\n                <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n                <div class=\"pt-exp-quiz-a\">\n                  <p><b>答案：</b>右侧内囊出血通常引起<b>左侧</b>偏瘫和左侧偏身感觉障碍；若累及视辐射，可出现<b>双眼左侧视野的同向性偏盲</b>，即病灶对侧同向性偏盲。</p>\n                  <p>若出血范围较大并累及优势半球（多数人为左侧半球）与语言功能有关的纤维或其联系，可能伴失语；但右侧内囊病变通常不把失语作为典型表现。定位时还要结合意识、头痛呕吐、影像学和是否有脑干交叉性体征，不能只凭偏瘫就确定出血部位。</p>\n                </div>\n              </div>"
    }
   ]
  }
 },
 {
  "id": "pat-thrombosis-embolism",
  "course": "pathology",
  "title": "血栓形成与栓塞：Virchow 三要素怎么用？为什么“静脉血栓爱跑肺、动脉血栓爱跑脑”？",
  "chapter": "第三章局部血液循环障碍",
  "section": "第三节 血栓形成",
  "tb": "教材/教材-enhanced/病理学-第10版.html",
  "anchor": "ch04-03",
  "kw": "血栓形成 栓塞 梗死 出血性梗死",
  "lv": 3,
  "tags": [
   "血栓形成",
   "Virchow三要素",
   "血栓栓塞",
   "出血性梗死",
   "梗死类型"
  ],
  "body": "<p>血栓不是血液“自己凝住”，而是内皮损伤、血流异常、血液高凝三条件共同促成；血栓脱落后成为栓子，其来源系统和血流方向决定栓塞器官。这条主线可以串起血栓类型、肺动脉与体循环栓塞、肺和肠的出血性梗死。</p>",
  "exp": {
   "core": "血栓形成的三个条件是<b>心血管内皮细胞损伤、血流状态异常、血液凝固性增加</b>，其中内皮损伤最常见、最重要。血栓分头、体、尾：白色血栓以血小板为主，混合血栓呈层状，红色血栓含大量红细胞，透明血栓主要由纤维蛋白构成，最常见于 DIC。下肢深静脉或右心来源的栓子多堵肺动脉；左心或主动脉系统来源的栓子多堵脑、脾、肾等体循环器官。肺、肠发生出血性梗死，常与严重淤血、组织疏松等条件有关。",
   "source": "人卫《病理学》第10版 · 第三章 局部血液循环障碍 第三节 血栓形成（并参见第四节栓塞、第五节梗死）",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "三条件从哪来",
     "title": "先把血栓放回“凝血与抗凝平衡被打破”的坐标系",
     "html": "\n            <p>血栓形成是指在活体的心脏和血管内，血液发生凝固，或血液中某些有形成分凝集形成固体质块的过程，所形成的固体质块称为血栓。正常完整的内皮以抗凝作用为主，血液保持液体状态；一旦内皮损伤、血流改变或凝血活性增强，平衡被打破，血小板活化和凝血过程就会启动。</p>\n            <div class=\"pt-exp-layers\">\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">1</div><div class=\"pt-exp-layer-t\">心血管内皮细胞损伤<span class=\"tagline\">最重要、最常见</span></div><p>内皮损伤后暴露内皮下胶原，激活血小板和凝血因子Ⅻ，同时释放组织因子启动外源性凝血。见于感染性心内膜炎、心肌梗死区心内膜、粥样斑块溃疡、创伤或炎症部位；缺氧、休克、败血症等还可造成广泛内皮损伤，诱发 DIC。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">2</div><div class=\"pt-exp-layer-t\">血流状态异常<span class=\"tagline\">变慢与漩涡</span></div><p>血流减慢或产生漩涡时，血小板从轴流进入边流，与内膜接触和黏附的机会增加；被激活的凝血因子和凝血酶也容易在局部达到凝血浓度。静脉瓣膜处常有漩涡，是静脉血栓的常见起始部位。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">3</div><div class=\"pt-exp-layer-t\">血液凝固性增加<span class=\"tagline\">高凝状态</span></div><p>指血小板和凝血因子增多，或纤溶系统活性降低。可见于遗传性高凝状态，如第Ⅴ因子基因突变；也可见于晚期恶性肿瘤、严重创伤、大面积烧伤、大手术、产后大失血等获得性情况。</p></div>\n            </div>\n            <div class=\"pt-exp-tip\">三个条件往往同时存在。记忆时不要只背“内皮损伤”这一项：长期卧床、术后制动造成的血流缓慢，以及肿瘤、产后造成的高凝状态，同样是临床血栓的重要推手。</div>"
    },
    {
     "kicker": "第 2 步 · 机制推导",
     "short": "凝血链怎么转",
     "title": "从胶原暴露到纤维蛋白网：血栓是怎样一步步长出来的",
     "html": "\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">内皮损伤、胶原暴露</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">血小板黏附、释放 ADP 与 TXA₂</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">凝血酶生成</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">纤维蛋白原转为纤维蛋白</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">血小板小梁网住红细胞</span>\n            </div>\n            <p>血小板黏附于内皮下胶原需要血管性血友病因子（vWF）参与，它把血小板表面的糖蛋白Ⅰb 与胶原连接起来。黏附后血小板发生释放反应，ADP 和血栓素 A₂（TXA₂）使更多血小板相互黏集；凝血酶使纤维蛋白原转变为纤维蛋白，把血小板紧紧交织，成为血栓形成的起始点。</p>\n            <p>凝血酶是血栓形成的核心成分，也是临床抗凝治疗的重要靶点。血流缓慢时，局部生成的凝血酶不易被稀释和冲走，血小板小梁之间的血液得以凝固，血栓便沿血流方向不断增大。</p>\n            <div class=\"pt-exp-tip\">可以把这条链理解为“先有血小板的临时小堆，再有纤维蛋白把它加固”。早期血小板黏集堆可逆，凝血酶和纤维蛋白形成后才趋于不可逆。</div>"
    },
    {
     "kicker": "第 3 步 · 类型与结局",
     "short": "四类血栓识别",
     "title": "白、混合、红、透明：成分、位置和结局要对应着记",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>类型</th><th>主要成分与好发部位</th><th>肉眼和镜下特点</th></tr></thead>\n              <tbody>\n                <tr><td>白色血栓</td><td>血小板及少量纤维蛋白；位于心瓣膜、心腔、动脉内，或延续性血栓的头部</td><td>灰白色小结节或赘生物，粗糙、质实、与管壁紧密黏着；又称血小板血栓或析出性血栓</td></tr>\n                <tr><td>混合血栓</td><td>血小板小梁与充满红细胞的纤维蛋白网交替；位于延续性血栓体部，心腔内、动脉瘤内者可称附壁血栓</td><td>灰白与红褐层状交替，又称层状血栓；大体粗糙、干燥、圆柱状。左心房内者可呈球状</td></tr>\n                <tr><td>红色血栓</td><td>纤维蛋白网眼内充满血细胞，红细胞比例接近正常血液；位于延续性血栓尾部，主要见于静脉</td><td>暗红色，新鲜时湿润有弹性；干燥后质脆易碎，容易脱落形成栓塞</td></tr>\n                <tr><td>透明血栓</td><td>主要由嗜酸性、均质的纤维蛋白构成；发生于微循环，主要在毛细血管，又称微血栓</td><td>只能在显微镜下观察，又称纤维蛋白性血栓，最常见于 DIC</td></tr>\n              </tbody>\n            </table></div>\n            <p>血栓的结局包括：小而新鲜的血栓可被软化、溶解、吸收；纤溶不足、存在时间较长时发生机化，血栓形成后约 1～2 天即有内皮细胞、成纤维细胞等长入，较大血栓约 2 周可完全机化，机化过程中还可能出现再通；长期存在的血栓可发生钙盐沉着，形成静脉石或动脉石。</p>"
    },
    {
     "kicker": "第 4 步 · 栓塞路径",
     "short": "栓子往哪跑",
     "title": "栓子一般顺血流走：来源系统决定第一站是肺还是脑",
     "html": "\n            <p>栓塞是循环血液中不溶于血液的异常物质随血流运行、阻塞血管腔的现象；阻塞血管的异常物质称栓子，最常见的是脱落的血栓或其节段。血栓栓塞占所有栓塞的 99% 以上。</p>\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">体静脉、右心来源 → 肺</div>\n                <p>来自体静脉系统或右心腔的栓子进入肺动脉及其分支。造成肺动脉栓塞的栓子，<b>95% 以上来自膝以上的下肢深部静脉</b>，特别是腘静脉、股静脉和髂总静脉，偶尔来自盆腔静脉或右心附壁血栓。大栓子阻塞肺动脉主干或大分支时可出现呼吸困难、发绀、休克甚至猝死。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">主动脉、左心来源 → 体循环</div>\n                <p>来自主动脉系统或左心腔的栓子随动脉血流阻塞各器官小动脉，常见于脑、脾、肾及四肢。约 <b>80% 的体循环动脉栓塞栓子来自左心腔</b>，如感染性心内膜炎赘生物、二尖瓣狭窄时左心房附壁血栓、心肌梗死区心内膜附壁血栓等。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-eq\">栓子去向 ≈ 来源血管床 ＋ 血流方向<small>门静脉系统栓子先到肝内门静脉分支；偶见经房、室间隔缺损的交叉性栓塞，以及极罕见的逆行性栓塞</small></div>\n            <p>肺有肺动脉和支气管动脉双重血供，小分支栓塞常可由侧支代偿；但若栓塞前已有严重肺淤血、微循环内压升高，支气管动脉供血受阻，就可能发生肺出血性梗死。</p>"
    },
    {
     "kicker": "第 5 步 · 易错点",
     "short": "易错点与记忆",
     "title": "五个最容易在病例题里丢分的判断细节",
     "html": "\n            <ul class=\"pt-exp-pits\">\n              <li><b>白色血栓不是“白细胞血栓”：</b>它主要由血小板和少量纤维蛋白构成；红色血栓的网眼内才充满大量红细胞。延续性血栓的头部为白色、体部为混合、尾部为红色。</li>\n              <li><b>“静脉跑肺、动脉跑脑”是一般路径而非绝对公式：</b>下肢深静脉血栓脱落多引起肺动脉栓塞；房颤、心肌梗死等造成的左心附壁血栓脱落，则易引起脑、脾、肾等体循环动脉栓塞。</li>\n              <li><b>肺梗死并非一律是出血性梗死：</b>严重淤血是肺出血性梗死的重要先决条件，再加上肺组织疏松，梗死初期间隙可容纳较多漏出的血液；若肺已有炎症实变，梗死灶反而可呈贫血性。</li>\n              <li><b>透明血栓不是“透明的红色血栓”：</b>它位于微循环，主要成分是纤维蛋白，镜下才可见，最常见于 DIC；DIC 时广泛微血栓还会消耗凝血因子，导致全身出血和休克。</li>\n              <li><b>血栓形成不等于已经发生栓塞：</b>血栓可在原位软化、机化、再通或钙化；只有血栓整体或部分脱落、随血流运行并阻塞血管，才称为栓塞。含细菌的栓子还可造成败血性梗死或脓肿。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>白头、混合体、红尾</span><span>静脉入肺、左心入脑</span><span>淤血加疏松才出血</span><span>微循环纤维蛋白看 DIC</span></div>"
    },
    {
     "kicker": "第 6 步 · 病例自测",
     "short": "临床自测",
     "title": "自测：房颤突发偏瘫、卧床后胸痛气促，栓子分别来自哪里？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：①房颤患者突然偏瘫，随后出现肾梗死；②长期卧床的术后患者突发胸痛、气促、咯血。两例的栓子最可能分别来自何处、栓塞哪里？</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>答案：</b>①最可能是<b>左心房附壁血栓脱落</b>，经体循环动脉栓塞脑、肾等器官。房颤时心房失去有效收缩、血流淤滞，容易形成左心血栓；血栓脱落后沿主动脉血流到达脑和肾。</p>\n                <p>②最可能是<b>下肢深部静脉血栓脱落</b>，经右心进入肺动脉，引起肺动脉栓塞；若患者同时存在严重肺淤血，支气管动脉侧支供血受限，可进一步形成肺出血性梗死。</p>\n                <p><b>解题顺序：</b>先判断栓子来源属于左心/主动脉系统还是体静脉/右心系统，再按血流方向确定靶器官；不要只凭“胸痛”就直接诊断肺梗死。</p>\n              </div>\n            </div>"
    }
   ]
  }
 },
 {
  "id": "pat-tumor-metastasis",
  "course": "pathology",
  "title": "肿瘤的转移路线：癌和肉瘤各走哪条路，为什么胃癌会“种”到卵巢？",
  "chapter": "第六章肿瘤",
  "section": "第四节 肿瘤的生长和扩散",
  "tb": "教材/教材-enhanced/病理学-第10版.html",
  "anchor": "ch07-04",
  "kw": "肿瘤 转移 癌 肉瘤",
  "lv": 3,
  "tags": [
   "肿瘤转移",
   "淋巴道转移",
   "血道转移",
   "种植性转移",
   "癌与肉瘤"
  ],
  "body": "<p>肿瘤扩散包括直接蔓延和转移；转移是恶性肿瘤最重要的生物学特点。癌多经淋巴道、肉瘤多经血道，但这只是常见倾向。本条目把三条转移途径、血行路线、库肯勃瘤、癌脐和原位癌串成一条判断线。</p>",
  "exp": {
   "core": "恶性肿瘤细胞从原发部位侵入淋巴管、血管或体腔，迁徙到其他部位继续生长并形成同类型肿瘤，称为<b>转移</b>。浸润和转移是良恶性鉴别的重要生物学行为依据，异型性则是镜下形态依据。癌多走淋巴道，肉瘤多走血道；血行转移最常累及肺和肝。胃肠道黏液癌可种植到卵巢，形成库肯勃瘤；原位癌未突破基底膜，通常不发生转移。",
   "source": "人卫《病理学》第10版 · 第六章 肿瘤 第四节 肿瘤的生长和扩散（并参见第七节良恶性肿瘤的区别、第八节常见肿瘤举例、第九节癌前病变和原位癌）",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "蔓延与转移",
     "title": "先分清直接蔓延和转移：瘤体是否仍与原发灶连续",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">局部侵袭与直接蔓延</div>\n                <p>瘤细胞沿组织间隙或神经束膜连续地侵袭性生长，破坏邻近组织或器官，使肿瘤体积和范围增大，称为直接蔓延。蔓延后增大的瘤体仍属于原发瘤的一部分或延续，例如晚期乳腺癌蔓延到胸壁、子宫颈癌蔓延到直肠和膀胱。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">转移</div>\n                <p>瘤细胞侵入淋巴管、血管或体腔，迁徙到其他部位继续生长，形成同样类型的肿瘤，称为转移；所形成的肿瘤称转移性肿瘤或继发肿瘤。转移是恶性肿瘤的特点，但并非所有恶性肿瘤都转移，如皮肤基底细胞癌多在局部破坏，很少转移。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-tip\">浸润性生长是转移的重要前提，但“有浸润”不等于“已经发生远处转移”。是否在原发部位之外形成继发瘤，才是判断转移的关键。</div>"
    },
    {
     "kicker": "第 2 步 · 三条转移路",
     "short": "三条转移路",
     "title": "淋巴道、血道、种植性：肿瘤细胞分别走哪条“通道”",
     "html": "\n            <div class=\"pt-exp-layers\">\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">1</div><div class=\"pt-exp-layer-t\">淋巴道转移<span class=\"tagline\">癌最常见</span></div><p>瘤细胞侵入淋巴管后随淋巴流到达局部淋巴结，先聚集于边缘窦，再累及整个淋巴结，使淋巴结肿大、变硬、融合。如乳腺外上象限的癌常先转移至同侧腋窝淋巴结。前哨淋巴结是区域淋巴引流的第一站，其阴性时其他淋巴结转移概率较低。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">2</div><div class=\"pt-exp-layer-t\">血行转移<span class=\"tagline\">肉瘤多见</span></div><p>瘤细胞多经静脉入血，也可经淋巴管间接入血。侵入体循环静脉者经右心到肺；侵入门静脉系统者首先到达肝；进入肺静脉或经肺毛细血管入肺静脉者，可经左心到达脑、骨、肾、肾上腺等器官。最常受累的脏器是肺和肝。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">3</div><div class=\"pt-exp-layer-t\">种植性转移<span class=\"tagline\">体腔播种</span></div><p>胸腹腔等体腔内器官的恶性肿瘤侵及器官表面时，瘤细胞脱落，像播种一样种植在体腔其他器官表面，形成多个转移瘤。常见于腹腔器官恶性肿瘤，如胃肠道黏液癌种植到大网膜、腹膜、盆腔器官和卵巢；常伴血性浆膜腔积液，积液细胞学可发现瘤细胞。</p></div>\n            </div>\n            <div class=\"pt-exp-tip\">转移途径不是“一条道走到黑”：同一肿瘤可同时存在淋巴道、血道和种植性转移，例如胃癌既可转移到淋巴结和肝，也可种植到卵巢。</div>"
    },
    {
     "kicker": "第 3 步 · 血行路线",
     "short": "血行路径",
     "title": "按静脉回流方向推器官：门静脉先到肝，体静脉先到肺",
     "html": "\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">门静脉系统</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">肝</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">肝静脉、下腔静脉</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">右心、肺</span>\n            </div>\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">体循环静脉</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">右心、肺</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">肺静脉、左心</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">脑、骨、肾、肾上腺</span>\n            </div>\n            <p>因此，胃肠道癌经门静脉常先发生肝转移；骨肉瘤等经体循环静脉入血的肿瘤常发生肺转移。原发肺癌或肺内转移瘤的瘤细胞若进入肺静脉，可经左心到达全身器官，脑、骨、肾及肾上腺等处的转移常出现在肺转移之后。</p>\n            <div class=\"pt-exp-eq\">脊椎静脉丛（Batson 静脉丛）通路<small>胸、腰、骨盆静脉的瘤细胞可经吻合支进入脊椎静脉丛，例如前列腺癌可转移到脊椎，进而到脑，且可不伴肺转移</small></div>\n            <p>血行转移瘤在肉眼上常为多个、散在分布、边界清楚，多靠近器官表面；位于器官表面的转移结节可因中央出血、坏死而下陷，形成所谓“癌脐”。</p>"
    },
    {
     "kicker": "第 4 步 · 癌与肉瘤",
     "short": "癌与肉瘤对比",
     "title": "癌和肉瘤的鉴别：来源、大体、镜下与转移倾向逐项对表",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>鉴别点</th><th>癌</th><th>肉瘤</th></tr></thead>\n              <tbody>\n                <tr><td>组织来源</td><td>上皮组织</td><td>间叶组织</td></tr>\n                <tr><td>发病率与年龄</td><td>发病率较高，约为肉瘤的 9 倍；多见于 40 岁以后成人</td><td>较少见；部分类型主要发生于儿童或青少年，如约 60% 的骨肉瘤发生在 25 岁以下，也有类型主要见于中老年人</td></tr>\n                <tr><td>大体特点</td><td>质较硬、色灰白</td><td>质软、色灰红、呈鱼肉状，易发生出血、坏死、囊性变</td></tr>\n                <tr><td>镜下特点</td><td>多形成癌巢，实质与间质分界清楚，纤维组织常有增生；网状纤维多见于癌巢周围</td><td>瘤细胞多弥漫分布，与间质分界不清，间质血管丰富、纤维组织少；瘤细胞间多有网状纤维</td></tr>\n                <tr><td>转移倾向</td><td>多为淋巴道转移</td><td>多为血行转移</td></tr>\n              </tbody>\n            </table></div>\n            <div class=\"pt-exp-tip\">“多为淋巴道”和“多为血道”描述的是常见倾向，不是绝对规定。癌也可发生血行转移，肉瘤也可经淋巴道转移；判断具体病例还要结合瘤种、分化程度、血管和淋巴管侵犯情况。</div>"
    },
    {
     "kicker": "第 5 步 · 易错点",
     "short": "易错与抓手",
     "title": "五个容易把“转移”判断错的细节",
     "html": "\n            <ul class=\"pt-exp-pits\">\n              <li><b>直接蔓延不是转移：</b>连续生长、仍与原发瘤相连的瘤体属于原发瘤的延续；转移灶是瘤细胞脱离原发部位后在远处形成的继发肿瘤。</li>\n              <li><b>原位癌通常不转移：</b>异型细胞已累及上皮全层，但没有突破基底膜，尚未侵入淋巴管和血管；及时发现并治疗可防止发展为浸润性癌。</li>\n              <li><b>“癌走淋巴、肉瘤走血”不是绝对通道：</b>它是基于组织来源和结构特点的常见倾向。例如晚期胃癌也可经门静脉转移到肝，不能仅凭转移途径反推肿瘤来源。</li>\n              <li><b>库肯勃瘤不一定只靠种植形成：</b>它多指胃肠道黏液癌，尤其胃印戒细胞癌转移到卵巢，表现为双侧卵巢长大、镜下见富于黏液的印戒细胞弥漫浸润；但教材明确指出，其也可通过淋巴道或血行转移形成。</li>\n              <li><b>“癌脐”不是原发癌的专属标志：</b>它是器官表面转移瘤结节中央出血、坏死并下陷形成的肉眼表现，提示转移性肿瘤；不能看到脐样凹陷就认定是原发灶。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>癌多淋巴、肉瘤多血</span><span>门脉先肝、体静脉先肺</span><span>胃癌种卵巢</span><span>原位不破膜</span></div>"
    },
    {
     "kicker": "第 6 步 · 病例自测",
     "short": "病例自测",
     "title": "自测：胃癌合并双侧卵巢包块、骨肉瘤早期肺转移，分别怎么解释？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：①中年女性有胃黏液腺癌病史，影像发现双侧卵巢增大，病理见富于黏液的印戒细胞弥漫浸润；最可能的诊断和转移方式是什么？②青少年股骨远端骨肉瘤，治疗前为什么要重点排查肺部病灶？</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>答案：</b>①首先考虑<b>库肯勃瘤（Krukenberg 瘤）</b>，即胃肠道黏液癌转移至卵巢。其常见机制是种植性转移，胃癌侵及浆膜后瘤细胞脱落、种植于卵巢；但库肯勃瘤也可经淋巴道或血行转移形成，不能仅凭“双侧卵巢受累”就断定一定是种植转移。</p>\n                <p>②骨肉瘤属于间叶组织来源的肉瘤，间质血管丰富，<b>多经血行转移</b>，肺是最常见的转移器官，因此需要胸部影像学评估。</p>\n                <p><b>答题落点：</b>看到“胃印戒细胞癌＋双侧卵巢”要想到库肯勃瘤；看到“肉瘤＋早期肺转移”要想到血行转移倾向，但都要保留“并非绝对”的表述。</p>\n              </div>\n            </div>"
    }
   ]
  }
 },
 {
  "id": "mb-gram-cellwall",
  "course": "microbio",
  "title": "革兰染色为什么一个紫一个红？从细胞壁结构看懂青霉素、溶菌酶和内毒素",
  "chapter": "第一章细菌的形态与结构",
  "section": "第二节 细菌的结构（一）细胞壁",
  "tb": "教材/教材-enhanced/医学微生物学-第10版.html",
  "anchor": "ch02-02-01-01",
  "kw": "革兰染色 肽聚糖 脂多糖 细胞壁 内毒素",
  "lv": 3,
  "tags": [
   "革兰染色",
   "肽聚糖",
   "脂多糖",
   "细胞壁",
   "内毒素"
  ],
  "body": "<p>革兰染色的紫与红，本质是细胞壁结构差异：革兰阳性菌肽聚糖厚、有磷壁酸；革兰阴性菌肽聚糖薄，外有含脂多糖的外膜。由此可以理解染色结果、青霉素和溶菌酶的作用，以及内毒素为何在细菌裂解后才释放。</p>",
  "exp": {
   "core": "革兰阳性菌细胞壁较厚（20～80 nm），肽聚糖有 15～50 层，并含大量磷壁酸；革兰阴性菌较薄（10～15 nm），肽聚糖仅 1～2 层，外膜由脂蛋白、脂质双层和脂多糖组成。结晶紫-碘复合物在阳性菌厚肽聚糖中不易被乙醇洗脱而呈紫色；阴性菌外膜被溶解、肽聚糖薄，脱色后被复红染成红色。脂多糖中的<b>脂质 A 是内毒素的主要毒性成分</b>。",
   "source": "人卫《医学微生物学》第10版 · 第一章 细菌的形态与结构 第二节 细菌的结构（细胞壁）；内毒素的生物学作用参见第八章 细菌的感染与免疫",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "肽聚糖骨架",
     "title": "先抓共有骨架：肽聚糖是两类细菌都有的“砖墙”",
     "html": "\n            <p>细胞壁位于细菌细胞最外层，包绕在细胞膜周围，是一种膜状结构。革兰阳性菌和革兰阴性菌细胞壁的共有组分是肽聚糖，又称黏肽，为细菌细胞所特有。聚糖骨架由 N-乙酰葡萄糖胺和 N-乙酰胞壁酸交替排列，经 β-1,4 糖苷键连接而成。</p>\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">革兰阳性菌：三维网络</div>\n                <p>肽聚糖由聚糖骨架、四肽侧链和五肽交联桥三部分组成。以金黄色葡萄球菌为例，四肽侧链第三位是 L-赖氨酸，它通过五个甘氨酸组成的交联桥与相邻侧链末端的 D-丙氨酸连接，形成机械强度较高的三维结构。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">革兰阴性菌：二维结构</div>\n                <p>肽聚糖由聚糖骨架和四肽侧链两部分组成，没有五肽交联桥。如大肠埃希菌四肽侧链第三位是二氨基庚二酸（DAP），它与相邻侧链末端的 D-丙氨酸直接连接，因而只形成稳定性较低的二维结构。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-tip\">“没有五肽交联桥”不等于没有肽聚糖。革兰阴性菌仍然有肽聚糖，只是层数少、结构较薄；这是后面理解染色、药物和内毒素的基础。</div>"
    },
    {
     "kicker": "第 2 步 · 结构对比",
     "short": "结构差异表",
     "title": "阳性菌的“厚墙加磷壁酸”，阴性菌的“薄墙加外膜”",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>项目</th><th>革兰阳性菌（G⁺）</th><th>革兰阴性菌（G⁻）</th></tr></thead>\n              <tbody>\n                <tr><td>厚度与强度</td><td>较厚，约 20～80 nm，较坚韧</td><td>较薄，约 10～15 nm，较疏松</td></tr>\n                <tr><td>肽聚糖</td><td>层数多，含 15～50 层；约占细胞壁干重的 50%～80%</td><td>层数少，一般 1～2 层；约占细胞壁干重的 5%～20%</td></tr>\n                <tr><td>磷壁酸</td><td>多数含大量磷壁酸，约占细胞壁干重的 50%；分壁磷壁酸和膜磷壁酸（脂磷壁酸）</td><td>无磷壁酸</td></tr>\n                <tr><td>外膜与脂多糖</td><td>无典型外膜；脂类含量较少</td><td>有外膜，约占细胞壁干重的 80%，由脂蛋白、脂质双层和脂多糖组成；脂多糖即内毒素</td></tr>\n              </tbody>\n            </table></div>\n            <p>磷壁酸是革兰阳性菌重要的表面抗原，也具有黏附素活性；革兰阴性菌的外膜则是一道特殊屏障，可阻碍溶菌酶、某些抗生素和碱性染料进入。外膜中的脂多糖由脂质 A、核心多糖和特异多糖组成，其中特异多糖即菌体抗原（O 抗原）。</p>"
    },
    {
     "kicker": "第 3 步 · 染色机制",
     "short": "染色四步",
     "title": "染色四步：乙醇脱色时，紫色能不能被“洗”掉取决于壁厚",
     "html": "\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">结晶紫初染</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">碘液媒染</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">95% 乙醇脱色</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">稀释复红复染</span>\n            </div>\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">G⁺：紫色被留住</div>\n                <p>结晶紫与碘形成结晶紫-碘复合物。革兰阳性菌肽聚糖厚、层数多，乙醇使其脱水、网孔缩小，复合物不易脱出，因此菌体保持紫色。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">G⁻：脱色后变红</div>\n                <p>乙醇可溶解革兰阴性菌外膜的脂质成分，使其通透性增加；同时其肽聚糖薄、交联少，结晶紫-碘复合物容易逸出。脱色后再用稀释复红复染，菌体呈红色。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-eq\">染色结果 ≈ 乙醇脱色时结晶紫-碘复合物能否被留在肽聚糖网内<small>革兰阳性菌等电点约为 pH 2～3，阴性菌约为 pH 4～5；前者负电荷更多，更易与带正电的结晶紫结合</small></div>\n            <div class=\"pt-exp-tip\">染色前的固定和染色时间会影响实际镜下结果，但结构差异是“阳紫阴红”的根本原因。抗酸染色则用于结核分枝杆菌等含大量脂质、普通染色不易着色的细菌。</div>"
    },
    {
     "kicker": "第 4 步 · 药物与毒素",
     "short": "药物与内毒素",
     "title": "一个拆聚糖骨架，一个断肽聚糖交联；内毒素在裂解后释放",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">溶菌酶：断 β-1,4 糖苷键</div>\n                <p>溶菌酶能裂解 N-乙酰葡萄糖胺与 N-乙酰胞壁酸之间的 β-1,4 糖苷键，破坏聚糖骨架，引起细菌裂解。革兰阴性菌的外膜可阻碍溶菌酶进入肽聚糖层，因此对溶菌酶敏感性较差。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">青霉素：抑制转肽交联</div>\n                <p>青霉素与细菌的青霉素结合蛋白结合，抑制转肽酶的转肽作用，阻碍肽聚糖交叉联结，使细胞壁缺损、屏障功能丧失，细菌肿胀、变形甚至破裂。革兰阳性菌肽聚糖厚且缺少外膜屏障，通常对青霉素更敏感。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">G⁻ 菌死亡裂解</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">LPS 释放</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">脂质 A 激活巨噬细胞等</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">IL-1、IL-6、TNF-α 等</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">发热、白细胞变化、休克、DIC</span>\n            </div>\n            <p>脂质 A 是内毒素的毒性和生物学活性的主要组分，无种属特异性；核心多糖有属特异性，特异多糖（O 抗原）有种特异性。内毒素耐热，加热 160℃ 2～4 小时才能被灭活，且不能用甲醛脱毒形成类毒素。极微量（约 1～5 ng/kg）即可引起发热；白细胞通常先减少、后增多，伤寒沙门菌感染时则可全程减少。</p>"
    },
    {
     "kicker": "第 5 步 · 易错点",
     "short": "易错与抓手",
     "title": "五个容易混淆的细胞壁与毒素概念",
     "html": "\n            <ul class=\"pt-exp-pits\">\n              <li><b>G⁻ 菌不是“没有肽聚糖”：</b>它的肽聚糖只有 1～2 层，但外侧有含脂多糖的外膜。外膜能阻挡溶菌酶和部分抗菌药物，所以不能简单记成“革兰阴性菌对青霉素一律有效或一律无效”，还要看具体菌种、青霉素结合蛋白和耐药机制。</li>\n              <li><b>磷壁酸只属于革兰阳性菌：</b>壁磷壁酸和膜磷壁酸（脂磷壁酸）是阳性菌的特殊组分；革兰阴性菌的特征性外层结构是外膜，其脂多糖才是内毒素。</li>\n              <li><b>内毒素不是活菌主动分泌的外毒素：</b>内毒素是革兰阴性菌细胞壁中的脂多糖，只有细菌死亡裂解后才被释放；其主要毒性成分是脂质 A，不同革兰阴性菌引起的毒性反应大致相似。</li>\n              <li><b>支原体不等于细菌 L 型：</b>支原体是天然无细胞壁的微生物；细菌 L 型是在溶菌酶、青霉素等因素作用下发生的后天细胞壁缺陷，革兰阳性菌形成原生质体、革兰阴性菌形成原生质球，去除诱因后部分 L 型可回复，而支原体通常不能回复为典型细菌。</li>\n              <li><b>抗酸菌的“抗酸”来自细胞壁脂质：</b>结核分枝杆菌等细胞壁含丰富脂质，普通革兰染色难以着色，需用抗酸染色鉴别；不能因为它染色结果不典型，就误认为是革兰阴性菌。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>厚紫薄红</span><span>磷壁酸在阳、外膜在阴</span><span>溶菌断糖苷、青霉断交联</span><span>内毒脂 A、裂解释放</span></div>"
    },
    {
     "kicker": "第 6 步 · 病例自测",
     "short": "临床自测",
     "title": "自测：青霉素为何对阳性菌更有效？内毒素为何能致热和休克？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：①为什么多数革兰阳性菌对青霉素更敏感，而革兰阴性菌对溶菌酶和部分青霉素类药物相对不敏感？②革兰阴性菌严重感染患者出现高热、低血压，甚至 DIC，为什么要考虑内毒素，且难以用普通加热方式去除？</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>答案：</b>①青霉素抑制转肽酶介导的肽聚糖交联，使细胞壁缺损。革兰阳性菌肽聚糖厚、层数多，且缺少外膜阻挡，药物更容易到达作用部位；革兰阴性菌肽聚糖薄，外膜还能阻碍溶菌酶及某些药物进入，因此敏感性常较低。具体疗效仍取决于菌种、青霉素结合蛋白和耐药机制。</p>\n                <p>②内毒素是革兰阴性菌细胞壁的脂多糖，细菌死亡裂解后释放，其脂质 A 可诱导 IL-1、IL-6、TNF-α 等细胞因子，引起发热、白细胞变化、微循环障碍、内毒素休克和 DIC。内毒素耐热，160℃ 2～4 小时才能被灭活，也不能经甲醛处理成为类毒素，因此污染注射液时普通灭菌操作未必能消除其致热风险。</p>\n              </div>\n            </div>"
    }
   ]
  }
 },
 {
  "id": "sur-icp",
  "course": "surgery",
  "chapter": "第十九章 颅内压增高和脑疝",
  "section": "第二节 颅内压增高、第三节 脑疝",
  "title": "颅内压增高与脑疝：为什么“吐得凶、血压反而高”，瞳孔又先变哪边？",
  "tb": "教材/教材-enhanced/外科学-第10版.html",
  "anchor": "ch19-02",
  "kw": "颅内压增高 脑疝 小脑幕切迹疝 枕骨大孔疝 Cushing反应",
  "lv": 3,
  "tags": [
   "颅内压增高",
   "脑疝",
   "Cushing反应",
   "小脑幕切迹疝",
   "枕骨大孔疝"
  ],
  "body": "<p>从颅内压正常值、容积代偿和脑疝移位方向出发，讲清头痛呕吐、血压升高伴脉搏呼吸变慢的机制，以及瞳孔、肢体瘫和呼吸骤停的定位差异与急救顺序。</p>",
  "exp": {
   "core": "颅内压增高的本质是<b>颅腔容积固定而内容物增加</b>，代偿耗尽后压力迅速上升。典型三主征是<b>头痛、呕吐、视乳头水肿</b>；急性急剧升高时可出现血压升高、脉搏和呼吸减慢的“两慢一高”。小脑幕切迹疝压迫同侧动眼神经和大脑脚，表现为<b>病侧瞳孔先缩小后散大、对侧肢体瘫</b>；枕骨大孔疝可较早出现呼吸循环紊乱，甚至在意识障碍出现前突发呼吸骤停。",
   "source": "人卫《外科学》第10版 · 第十九章 颅内压增高和脑疝（第二节 颅内压增高、第三节 脑疝）；体位处理另见第二十章颅脑损伤",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "先看正常值",
     "title": "先建立坐标系：颅内压来自哪些内容物，正常范围是多少？",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">颅腔内容物</div>\n                <p>颅内压是颅腔内脑组织、脑脊液和血液共同形成的压力。成人颅腔容积约 <b>1400～1500 mL</b>，颅缝闭合后容积基本固定。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">正常压力</div>\n                <p>成人侧卧位正常颅内压为 <b>70～200 mmH₂O</b>，约合 <b>0.7～2.0 kPa</b>；儿童为 <b>50～100 mmH₂O</b>。因此，成人持续 <b>＞200 mmH₂O（约＞2.0 kPa）</b>属于超过正常上限的数值线索，还需结合临床表现和影像检查判断。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-tip\"><b>先记住“固定容器”：</b>颅腔不是能随意扩张的袋子。脑脊液约占颅腔总容积的 10%，血液约占 2%～11%；脑组织短时间内很难被压缩，因此早期主要靠脑脊液分泌减少、吸收增加和脑血流量调节来代偿。</div>\n            <p>教材还给出两个容易出判断题的代偿限度：颅内容物体积增加超过约 <b>5%</b>，或颅腔容量缩减超过约 <b>8%～10%</b>，就可能导致颅内压增高。病变增长越慢，初期越可能通过代偿保持相对平稳；一旦失代偿，压力可能在短时间内急剧升高。</p>"
    },
    {
     "kicker": "第 2 步 · 机制推导",
     "short": "代偿为何失效",
     "title": "从“内容物增多”到“脑移位”：压力差怎样把脑组织推成脑疝？",
     "html": "\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">血肿、水肿、肿瘤、脑积水等</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">颅内容积增加</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">脑脊液与脑血流代偿</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">代偿耗尽、压力差增大</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">脑组织经生理孔道移位</span>\n            </div>\n            <p>颅内占位、脑水肿、脑脊液循环或吸收障碍、脑血流过度灌注等，都可以使颅腔内容积增加。弥漫性病变时各分腔压力较均匀，脑组织移位可能不明显；局灶性病变则先在局部形成高压，再把压力传向远处，造成脑室、脑干和中线结构移位，因此更容易形成脑疝。</p>\n            <div class=\"pt-exp-tip\"><b>为什么呕吐可以很凶？</b>头痛剧烈时可伴恶心、呕吐，呕吐可呈喷射性；这与颅内压升高刺激相关呕吐中枢有关。但喷射性呕吐本身不是脑疝的确诊证据，还必须结合意识、瞳孔、肢体活动、生命体征和影像检查。</div>\n            <p>颅内压急剧升高时，教材描述的库欣反应（Cushing reaction）是<b>心率变慢、呼吸减慢、血压升高</b>，即“两慢一高”。它多见于急性颅内压增高，慢性病例可能不明显；一旦出现，常提示病情正在向脑干受压发展。</p>"
    },
    {
     "kicker": "第 3 步 · 分型对比",
     "short": "两类脑疝",
     "title": "小脑幕切迹疝和枕骨大孔疝：瞳孔、肢体、意识和呼吸谁先异常？",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>鉴别点</th><th>小脑幕切迹疝（颞叶钩回疝）</th><th>枕骨大孔疝（小脑扁桃体疝）</th></tr></thead>\n              <tbody>\n                <tr><td>移位结构</td><td>颞叶海马回、钩回经小脑幕切迹移向幕下</td><td>小脑扁桃体及延髓经枕骨大孔被推挤向椎管</td></tr>\n                <tr><td>意识障碍</td><td>较早出现，可由嗜睡、浅昏迷发展到深昏迷</td><td>生命体征紊乱出现较早，意识障碍出现较晚</td></tr>\n                <tr><td>瞳孔与眼部</td><td>病侧动眼神经先受刺激，瞳孔可先缩小、对光反射迟钝；随后麻痹、瞳孔散大，对光反射消失，可伴上睑下垂、眼球外斜</td><td>脑干缺氧时瞳孔可忽大忽小，不能凭“瞳孔还等大”排除</td></tr>\n                <tr><td>运动与呼吸</td><td>同侧大脑脚受压，出现病变对侧肢体肌力减弱或瘫痪、病理征阳性；严重时去脑强直</td><td>延髓呼吸中枢直接受压，可早期突发呼吸骤停</td></tr>\n              </tbody>\n            </table></div>\n            <div class=\"pt-exp-tip\"><b>定位口诀的关键：</b>动眼神经和大脑脚都在小脑幕切迹附近，所以小脑幕切迹疝是“<b>同侧瞳孔异常＋对侧肢体瘫痪</b>”。如果把肢体瘫记成同侧，就会误判血肿在哪一侧。</div>\n            <p>枕骨大孔疝还常见剧烈头痛、频繁呕吐、颈项强直和强迫头位。其危险之处在于：患者可能还没有进入深度昏迷，呼吸中枢却已经受到直接压迫，因此不能以“意识尚清楚”作为安全信号。</p>"
    },
    {
     "kicker": "第 4 步 · 处理流程",
     "short": "抢救先后顺序",
     "title": "确诊后先做什么：保持气道、快速降颅压，同时尽快去除病因",
     "html": "\n            <div class=\"pt-exp-layers\">\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">1</div><div class=\"pt-exp-layer-t\">一般处理与监测<span class=\"tagline\">防止缺氧和误吸</span></div><p>留院观察，密切监测神志、瞳孔、血压、呼吸、脉搏和体温；频繁呕吐者暂禁食，昏迷或咳痰困难者及时清理气道，必要时气管切开。颅脑损伤处理中可取抬高床头 <b>15°～30°</b>，以利于颅内静脉回流。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">2</div><div class=\"pt-exp-layer-t\">药物降颅压<span class=\"tagline\">为手术争取时间</span></div><p>脑疝一旦确诊，应按颅内压增高处理原则快速输注高渗降颅压药物。教材列出的常用药物包括 <b>20% 甘露醇、呋塞米、高渗盐水</b>，也可使用 20% 人血白蛋白。本章没有统一写明甘露醇的固定毫升数和滴注分钟数，实际剂量、速度必须结合尿量、肾功能、电解质、心功能及颅内压监测决定。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">3</div><div class=\"pt-exp-layer-t\">病因治疗与手术<span class=\"tagline\">不能只靠脱水药</span></div><p>颅内血肿、肿瘤等病因明确且无禁忌时，应尽快手术切除或清除；急性脑疝应分秒必争进行紧急抢救或手术。脑积水可考虑脑室外引流或分流；严重脑水肿、大面积脑梗死等可采用去骨瓣减压等外减压手术。糖皮质激素可减轻部分脑水肿，但教材明确指出其对颅脑创伤所致脑水肿无明确疗效。</p></div>\n            </div>\n            <div class=\"pt-exp-tip\"><b>腰穿不是常规急救动作：</b>对颅内压增高患者，腰椎穿刺可能使颅腔与脊髓蛛网膜下腔压力差增大，从而诱发或加重脑疝，因此应慎重；已有明显占位、梗阻性脑积水或脑疝征象时，不能为了“取脑脊液化验”而延误影像评估和手术。</div>"
    },
    {
     "kicker": "第 5 步 · 易错点",
     "short": "易错清单",
     "title": "最容易记反的五组关系：从呕吐、瞳孔到呼吸停止",
     "html": "\n            <ul class=\"pt-exp-pits\">\n              <li><b>喷射性呕吐不等于单纯胃病：</b>它可由颅内压增高引起，但教材也强调三主征出现时间并不一致，不能等三项都齐了才考虑颅内病变。</li>\n              <li><b>瞳孔异常和肢体瘫的左右不同：</b>小脑幕切迹疝时，动眼神经受压表现多在病变同侧，而大脑脚受压导致的肢体瘫痪在病变对侧。</li>\n              <li><b>“血压高”不是高血压病那么简单：</b>急性颅内压急剧升高时的血压升高伴脉搏、呼吸减慢，是库欣反应；若同时有意识恶化、瞳孔变化或呼吸不规则，应按脑疝急症处理。</li>\n              <li><b>枕骨大孔疝可能先停呼吸：</b>其意识障碍出现较晚，而延髓呼吸中枢受损较早，不能因为患者还能回答问题就放松监护。</li>\n              <li><b>脱水药不能替代病因手术：</b>甘露醇等只能暂时降低颅内压；血肿、肿瘤或梗阻性脑积水未解除时，病情可能反复甚至迅速恶化。用药期间还要监测尿量、肾功能、电解质和容量状态。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>头痛呕吐视盘肿</span><span>两慢一高是库欣</span><span>同侧瞳孔对侧瘫</span><span>枕骨大孔先停呼吸</span></div>"
    },
    {
     "kicker": "第 6 步 · 自测",
     "short": "病例自测",
     "title": "自测：车祸后右侧瞳孔散大、左侧肢体瘫，最先怎样处理？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：车祸后患者意识逐渐变差，右侧瞳孔由缩小转为散大、对光反射消失，左侧肢体肌力下降。此时最可能是哪种脑疝？在等待头颅 CT 和手术准备期间，最先应采取哪些抢救措施？</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>答案：</b>最符合右侧颞叶钩回疝，即右侧小脑幕切迹疝。病侧动眼神经受压导致右侧瞳孔异常，同侧大脑脚受压导致对侧肢体瘫痪；意识恶化提示脑干网状上行激活系统受累。</p>\n                <p><b>抢救顺序：</b>立即保持气道通畅、吸氧并监测生命体征，避免缺氧和误吸；按教材原则快速给予高渗降颅压药物，同时紧急进行头颅影像评估、术前准备和神经外科处理。若为颅内血肿，应尽快清除血肿或采取相应减压手术。</p>\n                <p><b>不要做的事：</b>不要把喷射性呕吐仅当作胃肠道反应而继续观察；在已有明显脑疝征象时，不应把腰椎穿刺作为优先检查，以免进一步增大压力差、诱发或加重脑疝。</p>\n              </div>\n            </div>"
    }
   ]
  }
 },
 {
  "id": "sur-burn",
  "course": "surgery",
  "chapter": "第十章 烧伤、冻伤与咬蜇伤",
  "section": "第一节 热力烧伤",
  "title": "烧伤的面积、深度与第一个 24 小时补液：九分法怎么记，公式怎么算？",
  "tb": "教材/教材-enhanced/外科学-第10版.html",
  "anchor": "ch10-01",
  "kw": "烧伤面积 烧伤深度 补液公式 烧伤休克",
  "lv": 3,
  "tags": [
   "烧伤面积",
   "九分法",
   "烧伤深度",
   "补液公式",
   "烧伤休克"
  ],
  "body": "<p>先分清Ⅰ度、浅Ⅱ度、深Ⅱ度和Ⅲ度，再用中国九分法估算需要补液的Ⅱ度加Ⅲ度面积；最后按第一个24小时、前8小时和基础水分的规则完成计算。</p>",
  "exp": {
   "core": "烧伤补液面积只算<b>Ⅱ度和Ⅲ度</b>，Ⅰ度红斑不计入烧伤总面积。成人第一个24小时的计算失液量为：<b>Ⅱ度＋Ⅲ度面积（%）×体重（kg）×1.5 mL</b>，其中平衡盐溶液约1.0 mL、胶体约0.5 mL，另加基础水分约2000 mL。前8小时补计算失液量的一半，后16小时补另一半；第二个24小时的失液量通常为第一个24小时的一半，基础水分不变。",
   "source": "人卫《外科学》第10版 · 第十章 烧伤、冻伤与咬蜇伤 · 第一节 热力烧伤（面积、深度、烧伤休克与补液）",
   "steps": [
    {
     "kicker": "第 1 步 · 面积估算",
     "short": "九分法与手掌法",
     "title": "先估面积：中国九分法、手掌法和儿童校正怎么用？",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>部位</th><th>成人面积</th><th>记忆拆解</th></tr></thead>\n              <tbody>\n                <tr><td>头面颈部</td><td><b>9%</b></td><td>1 个 9%：发部、面部、颈部</td></tr>\n                <tr><td>双上肢</td><td><b>18%</b></td><td>2 个 9%：双手、双前臂、双上臂</td></tr>\n                <tr><td>躯干</td><td><b>27%</b></td><td>3 个 9%：躯干前、躯干后及会阴</td></tr>\n                <tr><td>双下肢及臀部</td><td><b>46%</b></td><td>5 个 9% 加 1%；男女臀部、足部细节按教材表区分</td></tr>\n              </tbody>\n            </table></div>\n            <p><b>手掌法：</b>患者五指并拢时，一个掌面约占自身体表面积的 <b>1%</b>，适用于小面积烧伤或补充估算。教材还指出，整只手含掌面、掌背与指缝约为 2.5%，不能把“一个掌面”和“整只手”混为一谈。</p>\n            <div class=\"pt-exp-tip\"><b>儿童要校正头和下肢：</b>小儿头大、下肢相对小。头面颈部面积约为 <b>［9＋（12−年龄）］%</b>，双下肢面积约为 <b>［46−（12−年龄）］%</b>。年龄越小，头部占比越大。</div>\n            <p>估算时应分别记录各部位面积、深度和是否存在吸入性损伤。面积用于补液公式，深度用于判断愈合方式、手术需求和创面处理；两者不能互相替代。</p>"
    },
    {
     "kicker": "第 2 步 · 深度判断",
     "short": "三度四分法",
     "title": "再判深度：水疱、痛觉、基底颜色和愈合时间分别提示什么？",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>深度</th><th>典型表现</th><th>愈合与处理倾向</th></tr></thead>\n              <tbody>\n                <tr><td>Ⅰ度</td><td>伤及表皮浅层，生发层健在；局部发红、温度增高、有烧灼感</td><td>约 3 天脱屑愈合，通常不留永久性瘢痕；<b>不计入补液面积</b></td></tr>\n                <tr><td>浅Ⅱ度</td><td>伤及生发层和真皮乳头层；红肿明显、疼痛剧烈，可形成大水疱，基底红润</td><td>约 10 天至 2 周愈合，一般不留瘢痕，但可有色素改变</td></tr>\n                <tr><td>深Ⅱ度</td><td>伤及真皮深层；水疱可较小，痛觉较迟钝，基底微红或红白相间，可见真皮血管丛淤血、栓塞</td><td>依靠残存皮肤附件修复，无感染等情况时约 3～4 周愈合，常留明显瘢痕</td></tr>\n                <tr><td>Ⅲ度</td><td>伤及皮肤全层甚至皮下组织；创面苍白、焦黄或炭化，痛觉消失，可见树枝状栓塞血管</td><td>通常需手术移植自体皮肤修复</td></tr>\n              </tbody>\n            </table></div>\n            <div class=\"pt-exp-tip\"><b>痛觉不是唯一标准：</b>浅Ⅱ度通常剧痛、痛觉敏感；深Ⅱ度感觉迟钝；Ⅲ度痛觉消失。但深度可因感染、受压、治疗和时间推移而变化，早期肉眼判断存在主观性，需要动态复查。</div>\n            <p>水疱皮是否保留也要结合污染程度和创面情况：清洁、完整的水疱可保留，污染严重的腐皮可能需要清除。深度判断直接影响早期包扎、暴露、切痂、削痂和植皮决策。</p>"
    },
    {
     "kicker": "第 3 步 · 休克机制",
     "short": "为什么要补液",
     "title": "烧伤休克为什么发生：血管渗漏使有效循环血量下降",
     "html": "\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">大面积、深度烧伤</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">炎症反应与血管通透性增加</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">血浆样液体外渗</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">有效循环血量和组织灌注不足</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">烧伤休克</span>\n            </div>\n            <p>严重烧伤后，血管内液体和小分子物质外渗，可出现心率增快、血压下降、尿量减少、血液浓缩和乳酸升高等表现。烧伤面积越大、深度越深，休克越容易发生且越重；补液不足、延迟补液、长途转运或补液不规范都可能影响复苏。</p>\n            <div class=\"pt-exp-eq\">成人第一个24小时计算失液量＝Ⅱ度＋Ⅲ度烧伤面积（%）×体重（kg）×<b>1.5 mL</b><small>其中平衡盐溶液约 1.0 mL、胶体液约 0.5 mL；晶体液与胶体液比例约为 2∶1</small></div>\n            <p>此外还需基础水分约 <b>2000 mL</b>，教材采用 5% 葡萄糖溶液。伤后前 <b>8 小时</b>输入计算失液量的一半，后 <b>16 小时</b>输入另一半；第二个24小时的晶体液和胶体液量通常为第一个24小时计算失液量的一半，基础水分量不变。</p>"
    },
    {
     "kicker": "第 4 步 · 计算与调整",
     "short": "算例和监测",
     "title": "代入例题：60 kg、40% Ⅱ度＋Ⅲ度，前8小时到底补多少？",
     "html": "\n            <div class=\"pt-exp-layers\">\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">1</div><div class=\"pt-exp-layer-t\">先算计算失液量<span class=\"tagline\">只乘Ⅱ＋Ⅲ面积</span></div><p>40×60×1.5＝<b>3600 mL</b>。其中平衡盐溶液约 2400 mL，胶体液约 1200 mL，二者比例约 2∶1。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">2</div><div class=\"pt-exp-layer-t\">再加基础水分<span class=\"tagline\">不要漏掉2000 mL</span></div><p>第一个24小时总量约为 3600＋2000＝<b>5600 mL</b>。基础水分在成人方案中的具体输注节奏应按医嘱和病情安排；教材对小儿明确要求基础量在所有补液时间段内均匀输入。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">3</div><div class=\"pt-exp-layer-t\">前8小时按失液量一半<span class=\"tagline\">不是把总量简单对半</span></div><p>前8小时应输入计算失液量的一半，即 3600÷2＝<b>1800 mL</b>。若2000 mL基础水按24小时均匀输入，则前8小时约为 667 mL，合计约 <b>2467 mL</b>；实际还要根据尿量、血压、心率、乳酸和心肺情况调整。</p></div>\n            </div>\n            <div class=\"pt-exp-tip\"><b>儿童系数与成人不同：</b>教材列出的小儿方案中，2岁以下失液量系数为 <b>2 mL/（%·kg）</b>，2岁及以上为 <b>1.75 mL/（%·kg）</b>，且该方案晶体液与胶体液比例为 1∶1；基础量按体重分段计算。公式只是起点，不能替代床旁评估。</div>\n            <p>成人尿量一般要求维持在 <b>0.5～1.0 mL/（kg·h）</b>，60 kg 者约为 <b>30～60 mL/h</b>；小儿为 <b>1.0～1.5 mL/（kg·h）</b>。每1～2小时可综合判断复苏效果，必要时按原速度的约10%～20%调整。</p>"
    },
    {
     "kicker": "第 5 步 · 易错点",
     "short": "补液常见错误",
     "title": "五个高频错误：面积、时间、基础水、尿量和输液速度",
     "html": "\n            <ul class=\"pt-exp-pits\">\n              <li><b>把Ⅰ度也算进补液面积：</b>Ⅰ度仅累及表皮浅层，教材明确其不计入烧伤总面积；补液公式中的面积是Ⅱ度和Ⅲ度面积之和。</li>\n              <li><b>只算失液量、漏掉基础水分：</b>成人还需约2000 mL的5%葡萄糖溶液作为基础水分；小儿基础量需按体重分段计算并均匀输入。</li>\n              <li><b>把第一个24小时平均分成24小时：</b>教材要求前8小时补入计算失液量的一半，后16小时补另一半；但基础水分的输入节奏需按相应方案和医嘱执行。</li>\n              <li><b>把第二个24小时也按完整公式重算：</b>第二个24小时的晶体液和胶体液通常为第一个24小时计算失液量的一半，基础水分量不变。</li>\n              <li><b>只看公式、不看复苏反应：</b>补液过慢可继续低灌注和肾损伤，过快、过多则增加心肺负荷，可能诱发或加重肺水肿、脑水肿等问题；应结合尿量、意识、心率、血压、乳酸及出入量动态调整。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>Ⅰ度不算面积</span><span>九分9、18、27、46</span><span>前八小时补一半</span><span>晶胶2∶1另加基础水</span></div>"
    },
    {
     "kicker": "第 6 步 · 自测",
     "short": "公式演算",
     "title": "自测：60 kg男性，Ⅱ度加Ⅲ度面积40%，第一个24小时如何算？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：一名60 kg男性因热力烧伤入院，Ⅱ度与Ⅲ度烧伤总面积为40%，无明显吸入性损伤。请计算第一个24小时的计算失液量、基础水分、总液体量，以及前8小时至少应优先保证的计算失液量。</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>答案：</b>计算失液量＝40×60×1.5＝<b>3600 mL</b>，其中平衡盐溶液约2400 mL、胶体约1200 mL；另加基础水分约 <b>2000 mL</b>，第一个24小时总量约 <b>5600 mL</b>。</p>\n                <p><b>时间分配：</b>前8小时补入计算失液量的一半，即 <b>1800 mL</b>；后16小时补剩余的1800 mL。若2000 mL基础水按24小时均匀输入，前8小时约667 mL，此时前8小时总入量约2467 mL。</p>\n                <p><b>临床调整：</b>上述数字是估算起点，不是机械执行的固定速度。应监测尿量、血压、心率、意识、乳酸和心肺情况；成人尿量通常目标为0.5～1.0 mL/（kg·h）。若出现尿量不足、血压下降或乳酸升高，应及时评估补液不足、出血、吸入性损伤或其他并发症。</p>\n              </div>\n            </div>"
    }
   ]
  }
 },
 {
  "id": "imm-hypersensitivity",
  "course": "immunology",
  "chapter": "第十三章超敏反应",
  "section": "第一节 Ⅰ型超敏反应～第四节 Ⅳ型超敏反应",
  "title": "四型超敏反应：为什么青霉素过敏性休克用肾上腺素，而结核菌素试验要等 48～72 小时？",
  "tb": "教材/教材-enhanced/医学免疫学-第8版.html",
  "anchor": "ch13",
  "kw": "超敏反应 Ⅰ型 Ⅱ型 Ⅲ型 Ⅳ型 分型",
  "lv": 3,
  "tags": [
   "超敏反应",
   "IgE",
   "免疫复合物",
   "迟发型超敏反应",
   "过敏性休克"
  ],
  "body": "<p>按参与抗体、补体、效应细胞和发生速度区分四型：Ⅰ型由IgE和肥大细胞介导，Ⅱ型针对细胞表面抗原，Ⅲ型由免疫复合物沉积引起，Ⅳ型由效应T细胞介导并呈迟发特点。</p>",
  "exp": {
   "core": "四型的分界是“<b>谁参与、抗原在哪、何时发生</b>”。Ⅰ型是IgE介导的速发反应，青霉素过敏性休克时肾上腺素可解除支气管痉挛并收缩血管、升高血压；Ⅱ型是IgG/IgM作用于细胞表面抗原，经补体、ADCC和调理吞噬损伤细胞；Ⅲ型是中等大小可溶性免疫复合物沉积并激活补体；Ⅳ型没有抗体主导，而由效应T细胞介导，结核菌素试验通常在 <b>48～72 小时</b>观察。",
   "source": "人卫《医学免疫学》第8版 · 第十三章 超敏反应（第一节至第四节）",
   "steps": [
    {
     "kicker": "第 1 步 · 先建框架",
     "short": "四型怎么分",
     "title": "先建立分类坐标：超敏反应不是“过敏”的同义词",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">定义</div>\n                <p>超敏反应是机体对环境抗原或自身抗原发生过度、不利于机体的免疫应答，进而引起器官功能障碍和/或组织细胞损伤。它可以表现为快速的生理功能紊乱，也可以表现为持续的炎症和组织破坏。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">分型依据</div>\n                <p>Coombs和Gell依据免疫发病机制和临床特点分为Ⅰ、Ⅱ、Ⅲ、Ⅳ型。判断时重点看：是否有抗体、抗体类别、抗原位置、是否形成免疫复合物、主要效应细胞以及反应发生速度。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">抗原再次进入</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">抗体或效应T细胞识别</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">介质释放/补体激活/细胞毒作用</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">功能紊乱或组织损伤</span>\n            </div>\n            <p>因此，“皮疹、发热、休克”等表现不能单独决定分型。例如青霉素既可能引起IgE介导的过敏性休克，也可能通过药物吸附在血细胞表面引起Ⅱ型药物性血细胞减少；关键是免疫攻击的靶点和效应机制。</p>"
    },
    {
     "kicker": "第 2 步 · Ⅰ型速发机制",
     "short": "IgE与肾上腺素",
     "title": "Ⅰ型：IgE先“标记”肥大细胞，再次接触后瞬间脱颗粒",
     "html": "\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">变应原首次进入</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">B细胞产生特异性IgE</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">IgE结合肥大细胞、嗜碱粒细胞表面FcεRⅠ</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">再次接触同一变应原并交联IgE</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">脱颗粒、释放组胺等介质</span>\n            </div>\n            <p>教材将Ⅰ型称为速发型超敏反应或过敏反应。速发相通常在再次接触变应原后<b>数秒钟内</b>发生，可持续数小时；组胺、白三烯、前列腺素D2等可使血管扩张、通透性增加、平滑肌收缩和腺体分泌增加。迟发相可在再次接触后约4～6小时发生，并有嗜酸性粒细胞、Th2细胞等参与。</p>\n            <div class=\"pt-exp-tip\"><b>为什么过敏性休克要用肾上腺素？</b>肾上腺素可解除支气管平滑肌痉挛，还可使外周毛细血管收缩、升高血压，因此在抢救过敏性休克时具有关键作用。抗组胺药主要拮抗组胺，糖皮质激素可减轻炎症反应，但不能替代休克早期的肾上腺素、气道管理、补液和其他复苏措施。</div>\n            <p>常见疾病包括药物过敏性休克、血清过敏性休克、过敏性鼻炎、过敏性哮喘、荨麻疹和特应性皮炎等。青霉素本身可作为半抗原，与体内蛋白结合后形成完全抗原；再次接触时通过IgE触发反应。</p>"
    },
    {
     "kicker": "第 3 步 · Ⅱ型与Ⅲ型对比",
     "short": "抗体和抗原位置",
     "title": "Ⅱ型和Ⅲ型都有抗体与补体，但抗原位置和损伤方式不同",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>项目</th><th>Ⅱ型：细胞毒型/溶细胞型</th><th>Ⅲ型：免疫复合物型/血管炎型</th></tr></thead>\n              <tbody>\n                <tr><td>抗原位置</td><td>细胞表面抗原、细胞外基质抗原，或吸附在细胞表面的药物半抗原</td><td>可溶性抗原与抗体形成的中等大小免疫复合物</td></tr>\n                <tr><td>主要抗体与效应</td><td>IgG、IgM；激活补体形成膜攻击复合物，或通过调理吞噬、ADCC等杀伤靶细胞</td><td>免疫复合物沉积于毛细血管基底膜后激活补体，吸引中性粒细胞、血小板等，引起血管炎和组织损伤</td></tr>\n                <tr><td>典型疾病</td><td>ABO血型不符输血反应、新生儿溶血症、自身免疫性溶血性贫血、药物性血细胞减少症等</td><td>血清病、链球菌感染后肾小球肾炎；类风湿关节炎、系统性红斑狼疮等自身免疫病也可出现免疫复合物相关损伤</td></tr>\n              </tbody>\n            </table></div>\n            <div class=\"pt-exp-tip\"><b>最容易混淆的一点：</b>Ⅱ型不是“没有补体”，Ⅲ型也不是“抗体直接溶解细胞”。二者都可能有IgG/IgM和补体参与；区别在于Ⅱ型的抗体直接结合<b>细胞或组织表面抗原</b>，而Ⅲ型是先形成可溶性免疫复合物，再沉积在血管壁、肾小球、关节滑膜等部位造成炎症。</div>\n            <p>血清病通常在初次大量注射抗毒素血清后约1～2周发生，表现为发热、皮疹、淋巴结肿大、关节肿痛和一过性蛋白尿等；链球菌感染后肾小球肾炎多在感染后约2～3周发生，其主要机制之一是循环免疫复合物沉积。</p>"
    },
    {
     "kicker": "第 4 步 · Ⅳ型迟发机制",
     "short": "T细胞和48小时",
     "title": "Ⅳ型：没有抗体主导，效应T细胞活化和招募巨噬细胞需要时间",
     "html": "\n            <div class=\"pt-exp-layers\">\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">1</div><div class=\"pt-exp-layer-t\">抗原提呈与致敏T细胞形成<span class=\"tagline\">需要细胞免疫启动</span></div><p>胞内寄生菌、病毒、寄生虫或化学物质等抗原，经抗原提呈细胞加工后，以抗原肽—MHC分子复合物形式提呈给T细胞，使特异性T细胞活化、增殖并形成效应或记忆细胞。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">2</div><div class=\"pt-exp-layer-t\">再次接触后释放细胞因子<span class=\"tagline\">Th1与CTL共同参与</span></div><p>效应Th1细胞可释放IFN-γ、TNF-α、IL-2等，激活巨噬细胞并招募单核/巨噬细胞、淋巴细胞；CD8⁺CTL可通过穿孔素、颗粒酶及FasL等机制诱导靶细胞凋亡。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">3</div><div class=\"pt-exp-layer-t\">炎症反应与临床疾病<span class=\"tagline\">通常迟发</span></div><p>Ⅳ型又称迟发型超敏反应，通常在接触变应原后24～72小时开始发病。结核菌素皮肤试验常在注射后48～72小时观察红肿、硬结；接触性皮炎、结核相关肉芽肿反应和部分移植排斥反应也属于这一类型或与其密切相关。</p></div>\n            </div>\n            <div class=\"pt-exp-tip\"><b>为什么结核菌素试验不能立刻看结果？</b>它不是IgE介导的速发风团，而是致敏T细胞再次识别抗原后，经过细胞因子释放、单核/巨噬细胞募集和局部炎症形成的过程，因此需要等待约48～72小时。</div>"
    },
    {
     "kicker": "第 5 步 · 易错点",
     "short": "四型病例归类",
     "title": "病例归类时最容易错的四组关系",
     "html": "\n            <ul class=\"pt-exp-pits\">\n              <li><b>青霉素过敏性休克是Ⅰ型，不是Ⅱ型：</b>青霉素降解产物作为半抗原与蛋白结合，刺激产生IgE；再次接触后使肥大细胞、嗜碱粒细胞脱颗粒。药物引起血细胞破坏时，才更符合Ⅱ型机制。</li>\n              <li><b>输血反应不能一概归为Ⅲ型：</b>ABO血型不符时，天然IgM与红细胞表面抗原结合并激活补体，属于Ⅱ型；反复输血导致的白细胞、血小板抗体也可引起相应输血反应。</li>\n              <li><b>血清病和链球菌感染后肾炎要区分抗原存在形式：</b>血清病是大量抗体与未排除的异种血清抗原形成免疫复合物；链球菌感染后肾小球肾炎也以免疫复合物沉积为重要机制，二者均偏向Ⅲ型。</li>\n              <li><b>结核菌素试验是Ⅳ型，不是Ⅰ型皮试：</b>其阳性表现为迟发的红肿、硬结，由致敏Th1等T细胞和巨噬细胞参与，因此观察时间为48～72小时，而不是注射后数分钟至数小时。</li>\n              <li><b>Ⅳ型不是“反应慢的过敏”这么简单：</b>它主要由T细胞介导，没有抗体作为主要效应分子；移植排斥、接触性皮炎和感染性肉芽肿都可能涉及这一机制。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>Ⅰ型IgE速发</span><span>Ⅱ型攻细胞</span><span>Ⅲ型复合物沉积</span><span>Ⅳ型T细胞等两天</span></div>"
    },
    {
     "kicker": "第 6 步 · 自测",
     "short": "四例分型",
     "title": "自测：四个典型病例分别属于哪一型？依据是什么？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：① 静脉注射青霉素后迅速出现喉头紧、喘憋、血压下降和全身风团；② ABO血型不合输血后出现寒战、腰痛、血红蛋白尿和溶血；③ 初次大量注射抗破伤风血清约1周后出现发热、皮疹、关节痛和蛋白尿；④ 结核菌素皮试后约72小时局部出现红肿、硬结。请分别判断超敏反应类型。</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>① Ⅰ型：</b>青霉素半抗原与蛋白结合后诱导IgE，再次接触时交联肥大细胞和嗜碱粒细胞表面IgE，导致脱颗粒、血管扩张、平滑肌收缩和过敏性休克；肾上腺素是抢救休克的关键药物之一。</p>\n                <p><b>② Ⅱ型：</b>受者天然抗体与供者红细胞表面血型抗原结合，激活补体并引起红细胞溶解，属于针对细胞表面抗原的细胞毒型反应。</p>\n                <p><b>③ Ⅲ型：</b>新产生的抗体与尚未排除的异种血清抗原形成中等大小可溶性免疫复合物，沉积于皮肤、关节、肾脏等部位并激活补体，引起血清病样表现。</p>\n                <p><b>④ Ⅳ型：</b>结核菌素抗原被抗原提呈细胞处理后激活致敏T细胞，Th1等释放细胞因子并募集巨噬细胞，形成迟发局部炎症；因此应在48～72小时观察硬结。</p>\n              </div>\n            </div>"
    }
   ]
  }
 },
 {
  "id": "inf-hbv",
  "course": "infectious",
  "title": "乙肝五项（两对半）：为什么“大三阳”不等于病情更重，哪种组合才说明现症感染？",
  "chapter": "第三章病毒性疾病",
  "section": "第一节 病毒性肝炎",
  "tb": "教材/教材-enhanced/传染病学-第10版.html",
  "anchor": "ch03-01",
  "kw": "乙型肝炎 乙肝五项 两对半 血清学 窗口期",
  "lv": 3,
  "tags": [
   "乙肝五项",
   "HBsAg",
   "HBeAg",
   "窗口期",
   "HBV"
  ],
  "body": "<p>乙肝五项不是“病情轻重化验单”，而是一张病毒感染与免疫反应的时间表。阳性组合只回答“是否现症感染、复制是否活跃、抗体属于哪一类”；要不要抗病毒、肝损伤多重，还要结合 HBV DNA、ALT、胆红素和临床表现。</p>",
  "exp": {
   "core": "乙肝五项中，<b>HBsAg 阳性提示现症感染</b>，<b>HBeAg 阳性多提示病毒复制活跃、传染性较强</b>；抗-HBs 是保护性抗体，抗-HBc IgM 提示急性感染或慢性肝炎急性发作，IgG 提示既往或慢性感染。“大三阳”“小三阳”是标志物组合，<b>不等于病情轻重</b>；HBV DNA 才是病毒复制和传染性的直接标志。",
   "source": "人卫《传染病学》第10版 · 第三章 第一节 病毒性肝炎（乙型肝炎病毒抗原抗体系统、流行病学、临床表现、诊断与预防）",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "五项各是什么",
     "title": "先分清：血清里能常规查到的是“两对抗原抗体”加一项核心抗体",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">乙肝五项（两对半）</div>\n                <p>① HBsAg（乙肝表面抗原）；② 抗-HBs（表面抗体）；③ HBeAg（e 抗原）；④ 抗-HBe（e 抗体）；⑤ 抗-HBc（核心抗体）。其中抗-HBc 还要再分 IgM 和 IgG 两型。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">为什么没有 HBcAg？</div>\n                <p>核心抗原 HBcAg 位于 Dane 颗粒的核心，游离在血清中的量极少，<b>一般不做临床常规检测</b>；肝组织内的 HBcAg 主要存在于受感染的肝细胞核内。所以日常说的“两对半”，其实是表面、e 两对抗原抗体，再加核心抗体这“半对”。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-tip\">先记住一句话：<b>抗原阳性多代表“病毒的成分在”，抗体阳性代表“免疫系统产生了反应”</b>；但具体是保护性反应、近期感染还是既往感染，要靠抗体类型和出现时间判断。</div>"
    },
    {
     "kicker": "第 2 步 · 出现时间",
     "short": "按时间轴排序",
     "title": "把五项放回感染时间轴：抗原先出现，IgM 较早，保护性抗体最晚",
     "html": "\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node hot\">HBsAg：最早 1～2 周，最迟 11～12 周</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">HBeAg：略晚于 HBsAg</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">抗-HBc IgM：多在感染第 1 周出现</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">HBsAg 转阴后数月</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">抗-HBs：6～12 个月达高峰</span>\n            </div>\n            <p>急性自限性感染时，HBsAg 大多持续 1～6 周，最长可达 20 周；慢性感染者和无症状携带者可持续多年甚至终身。抗-HBc IgM 多数在 6 个月内消失，抗-HBc IgG 出现较迟，却可保持多年甚至终身。</p>\n            <div class=\"pt-exp-tip\">约半数病例的抗-HBs 在 HBsAg 转阴后数月才可检出，少数人 HBsAg 转阴后始终不产生抗-HBs。<b>“抗原已消失、保护性抗体还没出现”的间隙，就是临床常说的窗口期。</b></div>"
    },
    {
     "kicker": "第 3 步 · 逐项解读",
     "short": "五个指标的意义",
     "title": "逐项看：同一阳性，在不同指标身上含义完全不同",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>指标</th><th>阳性的主要意义</th><th>容易误读之处</th></tr></thead>\n              <tbody>\n              <tr><td><b>HBsAg</b></td><td>现症感染的标志；本身只有抗原性、无传染性</td><td>阳性不等于一定有明显肝损伤，也不能单凭滴度判断轻重</td></tr>\n              <tr><td><b>抗-HBs</b></td><td>保护性抗体；见于恢复期、既往感染或乙肝疫苗接种后</td><td>阳性不是“正在感染”，而是有免疫力的表现</td></tr>\n              <tr><td><b>HBeAg</b></td><td>一般仅见于 HBsAg 阳性血清，提示高感染、高复制状态，传染性较强</td><td>阳性不等于病情一定更重；血清转换后仍可能有病毒复制</td></tr>\n              <tr><td><b>抗-HBe</b></td><td>阳转后病毒复制多处于静止状态、传染性降低</td><td>前 C 区变异时可出现“HBeAg 阴性、抗-HBe 阳性”但病毒仍复制、肝炎仍活动</td></tr>\n              <tr><td><b>抗-HBc</b></td><td>IgM 提示急性期或慢性肝炎急性发作；IgG 出现晚、持续久</td><td>高滴度 IgG 常与 HBsAg 并存提示现症感染；低滴度常与抗-HBs 并存提示既往感染</td></tr>\n              </tbody>\n            </table></div>\n            <div class=\"pt-exp-tip\">教材还指出，单一抗-HBc IgG 阳性既可能是既往感染，也可能是低水平感染，尤其高滴度时要结合 HBV DNA、HBsAg 和随访判断。</div>"
    },
    {
     "kicker": "第 4 步 · 组合判读",
     "short": "大三阳与小三阳",
     "title": "常见组合怎么读：先看 HBsAg，再看 e 系统和核心抗体分型",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">“大三阳”</div>\n                <p>HBsAg＋、HBeAg＋、抗-HBc＋。HBeAg 阳性常提示病毒复制活跃、传染性较强，但<b>不能据此判断肝损伤程度</b>。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">“小三阳”</div>\n                <p>HBsAg＋、抗-HBe＋、抗-HBc＋。多数情况下复制较低、传染性下降；但前 C 区变异株仍可复制，<b>不等于没有传染性、更不等于已经痊愈</b>。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">HBsAg 阳性</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">现症感染，查 HBV DNA 定量</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">看 ALT、胆红素、凝血与症状判断肝损伤</span>\n            </div>\n            <p>抗-HBs 单项阳性多见于疫苗接种后；HBsAg 阴性、抗-HBs 与抗-HBc IgG 阳性多提示既往感染已恢复。若 HBsAg 已转阴、抗-HBs 尚未出现而抗-HBc IgM 阳性，要想到窗口期或急性感染早期，并结合复查与 HBV DNA。</p>\n            <div class=\"pt-exp-tip\"><b>HBV DNA 是病毒复制和传染性的直接标志</b>；ALT、胆红素、凝血功能和临床表现才反映肝脏炎症与功能受损。复制活跃和病情严重是两件事。</div>"
    },
    {
     "kicker": "第 5 步 · 易错点",
     "short": "四个常见误区",
     "title": "四个最容易丢分的判断错误，以及背后的原因",
     "html": "\n            <ul class=\"pt-exp-pits\">\n              <li><b>“大三阳＝病情重”是错的：</b>大三阳只说明 HBeAg 阳性、复制和传染性通常较强；免疫耐受期可 HBV DNA 很高而 ALT 正常。病情轻重看炎症、胆红素、凝血、肝硬化和肝衰竭表现。</li>\n              <li><b>“小三阳＝不传染、已痊愈”是错的：</b>HBsAg 仍阳性就仍有感染；前 C 区变异可使 HBeAg 阴性而 HBV DNA 仍阳性。是否需要治疗要结合 HBV DNA、ALT、纤维化等。</li>\n              <li><b>抗-HBs 阳性不是现症感染：</b>它是保护性抗体，疫苗接种、既往感染恢复后都可阳性；只有同时 HBsAg 阳性时，才支持现症感染。</li>\n              <li><b>抗-HBc 阳性不能只看一个“阳”：</b>IgM 阳性更支持急性感染或慢性肝炎急性发作，IgG 阳性可表示既往或慢性感染；低滴度、高滴度和是否伴 HBsAg、抗-HBs 要一起读，IgM 还可能受类风湿因子影响出现假阳性。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>表面抗原看感染</span><span>e 抗原看复制</span><span>表面抗体是保护</span><span>核心 IgM 辨急慢</span></div>\n            <div class=\"pt-exp-tip\">慢性化的时间界限：教材把<b>慢性肝炎</b>定义为急性肝炎病程超过半年，或原有乙、丙、丁型肝炎再次活动；对 HBV 携带状态，则以超过 6 个月才算慢性携带者。</div>"
    },
    {
     "kicker": "第 6 步 · 病例自测",
     "short": "三组结果判读",
     "title": "自测：这三组“两对半”分别说明什么？还需要查什么？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：判断下列三组结果的临床意义，并说明下一步检查。① HBsAg＋、抗-HBe＋、抗-HBc＋；② HBsAg−、抗-HBs＋、其余阴性；③ HBsAg−、抗-HBs−、抗-HBc IgM＋。</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>① “小三阳”组合：</b>HBsAg 仍阳性，属于现症 HBV 感染，抗-HBe 阳性通常提示复制较低，但不能排除前 C 区变异所致的活动性复制。应查 HBV DNA、ALT、胆红素、凝血和肝脏影像，必要时评估抗病毒治疗。</p>\n                <p><b>② 抗-HBs 单项阳性：</b>若有疫苗接种史，最常见于接种后获得保护性免疫；也可见于既往感染恢复。它本身不表示现症感染，一般不需要抗病毒治疗，可结合接种史和 HBV DNA 复核。</p>\n                <p><b>③ 疑似窗口期或急性感染早期：</b>HBsAg 已转阴而抗-HBs 尚未出现时，抗-HBc IgM 可成为近期感染的线索；但低滴度 IgM 存在假阳性可能，应复查 HBsAg、抗-HBc IgM、HBV DNA 和肝功能，并询问暴露史。</p>\n                <p><b>补充：</b>乙肝主要经血液体液、母婴垂直和性接触传播；新生儿按 0、1、6 个月程序接种疫苗，HBsAg 阳性母亲的新生儿应在出生后 12 小时内尽早注射 HBIG 100 IU 并同时接种首剂疫苗。</p>\n              </div>\n            </div>"
    }
   ]
  }
 },
 {
  "id": "psy-depression-bipolar",
  "course": "psychiatry",
  "title": "抑郁发作 vs 双相障碍：为什么“三低”出现了，也不能急着只用抗抑郁药？",
  "chapter": "第八章抑郁障碍",
  "section": "第八章 抑郁障碍",
  "tb": "教材/教材-enhanced/精神病学-第9版.html",
  "anchor": "ch08",
  "kw": "抑郁发作 双相障碍 躁狂发作 抗抑郁药",
  "lv": 3,
  "tags": [
   "抑郁发作",
   "双相障碍",
   "躁狂发作",
   "抑郁障碍",
   "抗抑郁药"
  ],
  "body": "<p>抑郁发作的“三低”是情绪、思维和意志行为的抑制，但诊断还要看症状数量、持续时间和社会功能。若既往有躁狂或轻躁狂史，就要想到双相障碍；双相抑郁单用抗抑郁药可能诱发转躁，治疗主线通常是心境稳定剂。</p>",
  "exp": {
   "core": "抑郁发作以<b>心境低落、兴趣减退、快感缺失</b>为核心，可伴思维迟缓、精神运动性迟滞，症状通常持续至少 2 周并影响功能；若有躁狂（至少 1 周）或轻躁狂（至少 4 天）史，则属于<b>双相障碍</b>。双相抑郁不能照搬单相抑郁的用药方案，轻中度常以心境稳定剂为主，抗抑郁药须谨慎、短期并及时撤除。",
   "source": "人卫《精神病学》第9版 · 第八章 抑郁障碍（临床表现、诊断与鉴别诊断、治疗）；并参第七章 双相及相关障碍；抗抑郁药起效时间等药物治疗内容",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "三低与核心症状",
     "title": "“三低”和教材的三条核心症状，其实是两套概括角度",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">传统概括：“三低”</div>\n                <p><b>情绪低落、思维迟缓、意志活动减退。</b>意志活动减退在临床表现中可对应行为和言语减少、生活被动、社交回避，严重时出现精神运动性迟滞甚至亚木僵。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">第 9 版核心症状</div>\n                <p>教材把抑郁障碍的核心症状归纳为<b>心境低落、兴趣减退、快感缺失</b>；思维迟缓、自责自罪、睡眠障碍、自杀观念等属于心理或躯体症状群。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-tip\">所以答题时不要把“三低”和“三条核心症状”当成互相矛盾：前者描述患者外在的情绪、思维和行为抑制，后者强调诊断时最关键的主观体验。诊断还要结合症状条数、病程和功能损害。</div>"
    },
    {
     "kicker": "第 2 步 · 诊断要点",
     "short": "条数、病程、功能",
     "title": "抑郁发作怎么够诊断：核心症状、附加症状、至少 2 周和功能损害",
     "html": "\n            <div class=\"pt-exp-layers\">\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">1</div><div class=\"pt-exp-layer-t\">三条核心症状<span class=\"tagline\">ICD-10 口径</span></div><p>①心境低落；②兴趣和愉快感丧失；③导致劳累增加和活动减少的精力降低。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">2</div><div class=\"pt-exp-layer-t\">七条附加症状</div><p>注意力降低、自我评价和自信降低、自罪观念和无价值感、认为前途暗淡悲观、自伤或自杀观念或行为、睡眠障碍、食欲减退。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">3</div><div class=\"pt-exp-layer-t\">病程与严重程度</div><p>抑郁发作通常持续<b>至少 2 周</b>；严重程度不仅看症状数量，还看症状强度、功能损害和有无精神病性症状。出现幻觉、妄想等精神病性症状时，严重程度至少为中度。</p></div>\n            </div>\n            <div class=\"pt-exp-eq\">诊断思路：核心症状＋附加症状达到相应数量<small>且病程通常≥2 周、社会功能受损或造成明显痛苦；ICD-11 还要求没有躁狂、混合或轻躁狂发作史</small></div>"
    },
    {
     "kicker": "第 3 步 · 识别双相",
     "short": "躁狂与轻躁狂时限",
     "title": "先追问“以前是否亢奋过”：躁狂、轻躁狂和混合发作的时间门槛",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>发作类型</th><th>病程与典型表现</th><th>功能与精神病性</th></tr></thead>\n              <tbody>\n              <tr><td><b>躁狂发作</b></td><td>持续至少 <b>1 周</b>；心境高涨或易激惹，精力、活动增加，可有言语增多、思维奔逸、睡眠需要减少、冲动鲁莽</td><td>可严重损害社会功能，或出现精神病性症状</td></tr>\n              <tr><td><b>轻躁狂发作</b></td><td>持续至少 <b>4 天</b>；欣快、易激惹、活动多、话多、睡眠减少等</td><td>无精神病性症状，未达到严重功能损害</td></tr>\n              <tr><td><b>混合发作</b></td><td>在绝大多数日子（至少 <b>2 周</b>）同时或快速交替出现躁狂与抑郁症状</td><td>常使鉴别和治疗更困难，转相风险高</td></tr>\n              </tbody>\n            </table></div>\n            <p>双相Ⅰ型障碍要求有一次或多次躁狂或混合发作，可伴或不伴重性抑郁；双相Ⅱ型障碍则是至少一次抑郁发作加上一次或多次轻躁狂发作，但没有躁狂发作。</p>\n            <div class=\"pt-exp-tip\">有些患者就诊时只表现为抑郁，既往躁狂/轻躁狂可能被家属误当成“性格外向、能干”。首次发病年龄早、双相家族史、伴精神病性症状、发作频繁、睡眠和体重增加等，都提示要重点排查双相。</div>"
    },
    {
     "kicker": "第 4 步 · 用药决策",
     "short": "单相与双相用药不同",
     "title": "治疗选择：单相抑郁常用抗抑郁药，双相抑郁先稳心境",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">单相抑郁障碍</div>\n                <p>SSRIs 等新型抗抑郁药是一线选择之一；配合心理治疗。全病程分为急性期、巩固期和维持期：急性期一般 <b>8～12 周</b>，巩固期约 <b>4～9 个月</b>，维持治疗一般认为至少 <b>2～3 年</b>，反复发作或残留症状明显者建议长期维持。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">双相抑郁发作</div>\n                <p>以心境稳定剂为基础，如锂盐、丙戊酸盐等；拉莫三嗪对急性双相抑郁有较好证据。教材指出，轻至中度双相抑郁应避免使用抗抑郁药，单用心境稳定剂；重度或持续的抑郁在加用抗抑郁药、症状缓解后应尽快撤除。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node warn\">双相抑郁单用抗抑郁药</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">可能转躁、诱发混合发作或快速循环</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">需评估后联用，并尽早撤药</span>\n            </div>\n            <div class=\"pt-exp-tip\">教材引用的转躁相关比例差异较大（有报道与抗抑郁药相关的转躁率为 10%～70%），所以不能把“抑郁”直接等同于“抗抑郁药治疗”。抗抑郁疗效通常在用药后 <b>2～4 周</b>逐渐出现，初期不应因几天无效就频繁换药。</div>"
    },
    {
     "kicker": "第 5 步 · 易错与风险",
     "short": "自杀评估和 MECT",
     "title": "四个临床易错点，以及什么时候要把自杀风险放在第一位",
     "html": "\n            <ul class=\"pt-exp-pits\">\n              <li><b>抑郁不等于双相：</b>确诊双相必须有躁狂、轻躁狂或混合发作史；没有追问既往兴奋、话多、睡眠减少和冲动消费等，容易把双相抑郁按单相抑郁长期单用抗抑郁药。</li>\n              <li><b>“用药后变兴奋”不是简单的药物副作用：</b>若出现话多、精力旺盛、睡眠需要减少、冲动或快速情绪交替，要警惕转躁或混合发作，应及时评估并调整方案。</li>\n              <li><b>不要频繁换药或自行停药：</b>起效常需数周，急性期、巩固期、维持期的目标和时长不同；过早停药会增加复燃和复发风险。</li>\n              <li><b>自杀风险必须动态评估：</b>对有严重消极自杀言行、抑郁性木僵，或药物治疗无效、不能耐受的患者，改良电抽搐治疗（MECT）可较快控制自杀意念；教材提到治疗抑郁障碍一般约 8～12 次，术后仍常需药物维持。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>三低看情绪思维行为</span><span>躁狂看一周三高</span><span>轻躁狂看四天</span><span>双相先稳心境</span></div>\n            <div class=\"pt-exp-tip\">心理治疗、家庭支持和规律随访同样重要；若患者已有具体计划、准备工具或无法保证安全，应按紧急情况处理，而不是只在门诊加药观察。</div>"
    },
    {
     "kicker": "第 6 步 · 病例自测",
     "short": "既往亢奋史怎么用",
     "title": "自测：抑郁 2 周，既往曾连续 1 周亢奋话多、精力旺盛，诊断和用药方向？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：青年男性，近 2 周情绪低落、兴趣下降、早醒、注意力差，社会功能明显受损。家属补充：约半年前曾连续 1 周睡眠明显减少却精力旺盛、话多、思维奔逸、乱投资，当时未就医。目前最可能的诊断方向是什么？用药应特别避免什么？</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>答案：当前为抑郁发作，但既往有达到躁狂发作时间和症状特征的病史，应考虑双相障碍（若既往发作造成严重功能损害或有精神病性症状，多为双相Ⅰ型；若仅为 4 天以上、无严重功能损害的轻躁狂，则结合抑郁发作考虑双相Ⅱ型）。</b></p>\n                <p><b>用药方向：</b>不宜把抗抑郁药作为唯一方案长期使用；应以心境稳定剂为基础，必要时由精神科医生评估是否联合非典型抗精神病药。若为重度或持续的双相抑郁，抗抑郁药也应在严密监测下短期使用、缓解后尽快撤除，以防转躁、混合发作或快速循环。</p>\n                <p><b>安全处理：</b>立即评估自杀观念、计划和手段；若有严重消极自杀言行、抑郁性木僵或药物无效，应考虑 MECT。同时补充家族史、物质使用史和甲状腺等躯体检查，排除躯体疾病所致情绪障碍。</p>\n              </div>\n            </div>"
    }
   ]
  }
 },
 {
  "id": "ped-dehydration",
  "course": "pediatrics",
  "title": "小儿腹泻脱水：程度怎么分、补液怎么算？零基础的“三定两补”",
  "chapter": "第十章消化系统疾病",
  "section": "第七节 腹泻病",
  "tb": "教材/教材-enhanced/儿科学-第10版.html",
  "anchor": "ch10-05",
  "kw": "腹泻病 脱水程度 脱水性质 补液 补钾",
  "lv": 3,
  "tags": [
   "小儿腹泻",
   "脱水程度",
   "脱水性质",
   "补液",
   "补钾"
  ],
  "body": "<p>判断腹泻脱水要分两步：先按体重下降和体征定轻、中、重，再按血钠定等渗、低渗或高渗。补液按累积损失、生理需要、继续损失三部分计算，张力和速度随脱水性质、循环状态调整；补钾必须见尿、缓慢、稀释。</p>",
  "exp": {
   "core": "脱水程度按体重减少分为<b>轻度 3%～5%、中度 5%～10%、重度＞10%</b>；性质按血钠分为等渗 130～150、低渗＜130、高渗＞150 mmol/L。累积损失量分别约 <b>30～50、50～100、100～120 mL/kg</b>，张力依次约为 1/2、2/3、1/3～1/5 张；休克时先以等张液 20 mL/kg 在 30～60 分钟内扩容。",
   "source": "人卫《儿科学》第10版 · 第十章 第七节 腹泻病；第四章 第三节 儿童液体平衡的特点和液体疗法（脱水程度与性质、补液溶液、累积损失、生理需要与继续损失、钾钙镁治疗）",
   "steps": [
    {
     "kicker": "第 1 步 · 先定程度",
     "short": "看体重和体征",
     "title": "脱水程度：体重下降百分比与眼窝、尿量、循环一起判断",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>程度</th><th>体重减少／丢失量</th><th>关键体征</th></tr></thead>\n              <tbody>\n              <tr><td><b>轻度</b></td><td>3%～5%；约 30～50 mL/kg</td><td>精神稍差，眼窝、前囟轻度凹陷，口唇稍干、眼泪有，尿量略少，皮肤弹性基本正常，血压正常</td></tr>\n              <tr><td><b>中度</b></td><td>5%～10%；约 50～100 mL/kg</td><td>精神萎靡或烦躁，眼窝、前囟明显凹陷，口唇干燥、泪少，皮肤弹性降低，尿少；可有体位性低血压，呼吸加深加快</td></tr>\n              <tr><td><b>重度</b></td><td>＞10%；约 100～120 mL/kg</td><td>精神淡漠、嗜睡甚至昏迷，眼窝前囟深凹、无泪、黏膜极干、皮肤弹性差或出现花纹，无尿或严重少尿，血压下降、末梢循环不良</td></tr>\n              </tbody>\n            </table></div>\n            <div class=\"pt-exp-tip\">教材提醒：中度与重度体征常有重叠，单位体重液体丢失难以精确计算；严重营养不良患儿有时会把脱水程度估计过重。眼窝凹陷通常是补液后较早改善的体征之一。</div>"
    },
    {
     "kicker": "第 2 步 · 再定性质",
     "short": "血钠决定张力",
     "title": "脱水性质：同样丢水，低渗更容易休克，高渗更容易出现神经症状",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>性质</th><th>血钠与机制</th><th>临床特点</th></tr></thead>\n              <tbody>\n              <tr><td><b>等渗性</b></td><td>130～150 mmol/L；水和电解质成比例丢失，最常见</td><td>表现主要取决于细胞外液丢失量，即脱水程度；多见于急性腹泻、呕吐</td></tr>\n              <tr><td><b>低渗性</b></td><td>＜130 mmol/L；电解质丢失多于水，细胞外液低渗，水进入细胞内</td><td>细胞外液进一步减少，<b>较早出现血压下降、少尿甚至休克</b>；严重低钠可致脑细胞水肿、嗜睡、昏迷或惊厥</td></tr>\n              <tr><td><b>高渗性</b></td><td>＞150 mmol/L；水丢失多于电解质，细胞内液减少</td><td>脱水征相对较轻，但口渴、高热、烦躁明显，皮肤常温暖并有揉面感；可肌张力增高、反射活跃甚至惊厥</td></tr>\n              </tbody>\n            </table></div>\n            <div class=\"pt-exp-tip\">腹泻患儿以等渗性脱水最多见，其次为低渗性；高渗性较少见。临床上判断性质有困难时，教材建议先按等渗性脱水处理，再依据血钠和病情调整。</div>"
    },
    {
     "kicker": "第 3 步 · 三定计算",
     "short": "定量定性定速",
     "title": "第一个 24 小时的“三定”：先算累积损失，再定张力和速度",
     "html": "\n            <div class=\"pt-exp-layers\">\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">1</div><div class=\"pt-exp-layer-t\">定量：累积损失按程度给<span class=\"tagline\">另加生理需要与继续损失</span></div><p>轻度 30～50、中度 50～100、重度 100～120 mL/kg。首日总液量还要加上生理需要量和继续丢失量，不能只把累积损失当成全天总量。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">2</div><div class=\"pt-exp-layer-t\">定性：按脱水性质选张力</div><p>低渗性补 <b>2/3 张</b>含钠液，等渗性补 <b>1/2 张</b>，高渗性补 <b>1/3～1/5 张</b>；性质不明先按等渗处理。生理需要量一般用 1/4～1/5 张含钠液。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">3</div><div class=\"pt-exp-layer-t\">定速：先快后慢，休克先扩容</div><p>有循环不良或休克的重度脱水，先以等张含钠液（生理盐水或 2∶1 等张液）<b>20 mL/kg</b>，在 0.5～1 小时内输入；其余累积损失通常在 <b>8～12 小时</b>内完成。高渗脱水须缓慢降钠，每 24 小时血钠下降一般不超过 10 mmol/L，以免诱发脑水肿。</p></div>\n            </div>\n            <div class=\"pt-exp-eq\">生理需要量（100/50/20 法）：第一个 10 kg 按 100 mL/(kg·d)；11～20 kg 部分按 50 mL/(kg·d)；＞20 kg 部分按 20 mL/(kg·d)<small>也可用 4/2/1 法：前 10 kg 为 4 mL/(kg·h)，其后递减</small></div>"
    },
    {
     "kicker": "第 4 步 · 两补与次日",
     "short": "补钾补钙和继续损失",
     "title": "“两补”：见尿补钾、必要时补钙镁；第二天仍要补继续丢失",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">补钾</div>\n                <p>腹泻伴低钾时，应在循环改善、出现排尿后补钾；膀胱有潴留尿或治疗前 6 小时内曾排尿，也可视为“有尿”。静脉补钾浓度一般不超过 <b>0.3%</b>（新生儿约 0.15%～0.2%），每日总量静滴时间不少于 <b>6～8 小时</b>；重度低钾每日可给钾 4～6 mmol/kg，并动态监测血钾和心电。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">补钙、补镁</div>\n                <p>补液后出现惊厥或手足搐搦，可用 10% 葡萄糖酸钙每次 <b>1～2 mL/kg</b>、最大不超过 10 mL，用等量 5%～10% 葡萄糖稀释后缓慢静注。补钙后仍抽搐或无效，要考虑低镁，可用 25% 硫酸镁深部肌内注射。</p>\n              </div>\n            </div>\n            <p>第二个 24 小时主要补充<b>生理需要量与继续丢失量</b>，继续损失按“丢多少、补多少”原则，依据腹泻液量和电解质成分计算。能口服、无严重呕吐和休克者，可使用低渗口服补液盐（ORS）；教材所列低渗配方总渗透压约 245 mOsm/L。重度脱水、休克或无法口服者应先静脉补液。</p>\n            <div class=\"pt-exp-tip\">腹泻时仍要继续饮食，避免长时间禁食；但不能用白开水代替含电解质的补液。脱水、酸中毒纠正后血钾可能迅速下降，所以补钾时机和速度比“多补一点”更重要。</div>"
    },
    {
     "kicker": "第 5 步 · 易错点",
     "short": "五个高频错误",
     "title": "补液时最容易犯的五个错误，以及为什么",
     "html": "\n            <ul class=\"pt-exp-pits\">\n              <li><b>给脱水患儿大量喝白开水：</b>腹泻丢失的不只是水，还有钠、钾等电解质；白开水张力不足，不能纠正低钠和低渗状态，低渗性脱水时还可能加重细胞内水肿。</li>\n              <li><b>低渗脱水只补低张液：</b>低渗性脱水应补 2/3 张等含钠液；若按等渗甚至更低张液体处理，血钠下降更快，休克和脑水肿风险增加。</li>\n              <li><b>高渗脱水快速降钠：</b>高钠血症纠正过快可使水分进入脑细胞，诱发脑水肿、惊厥。应缓慢纠正，必要时使用张力较高的液体，并监测血钠。</li>\n              <li><b>无尿就静脉补钾或快速推钾：</b>肾功能未恢复时补钾可能导致高钾血症和致命性心律失常；必须见尿补钾、控制浓度和滴速，严禁静脉推注氯化钾。</li>\n              <li><b>把累积损失量当成全天总量：</b>首日还要加生理需要量和继续丢失量；第二天则以继续损失和生理需要为主。呕吐、腹泻仍在继续时，“补完第一组”不等于补液结束。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>程度看百分比</span><span>性质看血钠</span><span>定量定性定速</span><span>见尿再补钾</span></div>"
    },
    {
     "kicker": "第 6 步 · 病例自测",
     "short": "10 kg 中度等渗",
     "title": "自测：10 kg 患儿中度等渗性脱水，累积损失、张力和前 8 小时怎么算？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：患儿男，1 岁，体重 10 kg，腹泻 2 天，精神萎靡、眼窝明显凹陷、尿少，血钠 140 mmol/L。诊断为中度等渗性脱水。请计算累积损失量、液体张力；若循环尚稳定，前 8～12 小时大致如何安排？若已有休克表现又先做什么？</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>答案：</b>中度脱水的累积损失量约为 50～100 mL/kg，10 kg 即 <b>500～1000 mL</b>；等渗性脱水补 <b>1/2 张</b>含钠液。若循环稳定，这部分通常在 8～12 小时内完成；若按 8 小时匀速估算，约为 63～125 mL/h，即约 6.3～12.5 mL/(kg·h)，实际应按“先快后慢”、尿量和体征动态调整。</p>\n                <p><b>若有休克：</b>先给等张含钠液 <b>20 mL/kg＝200 mL</b>，在 30～60 分钟内输入；扩容后剩余的累积损失量（约 300～800 mL）再在 8～12 小时内完成。</p>\n                <p><b>不能漏掉的部分：</b>生理需要量按 100/50/20 法，10 kg 约为 1000 mL/d；继续丢失量按实际腹泻、呕吐量“丢多少补多少”。因此首日总液量是“累积损失＋生理需要＋继续损失”，而不是固定的 500～1000 mL。排尿后开始补钾，浓度一般不超过 0.3%，并监测血钾、尿量、心率和脱水体征；出现抽搐时按医嘱补钙、镁。</p>\n              </div>\n            </div>"
    }
   ]
  }
 },
 {
  "id": "obg-postpartum-hemorrhage",
  "course": "obgyn",
  "chapter": "分娩期并发症",
  "title": "产后出血：四大病因怎么记？为什么“胎盘娩出后一阵一阵出血”多半是宫缩乏力？",
  "section": "第十二章 分娩期并发症 产后出血",
  "tb": "",
  "anchor": "",
  "kw": "产后出血 宫缩乏力 胎盘因素 缩宫素",
  "lv": 3,
  "tags": [
   "产后出血",
   "宫缩乏力",
   "胎盘因素",
   "缩宫素",
   "失血性休克"
  ],
  "body": "<p>产后出血是胎儿娩出后24小时内的严重失血，常见四大病因是子宫收缩乏力、胎盘因素、软产道损伤和凝血功能障碍。胎盘娩出后阵发性暗红出血伴子宫软、轮廓不清，首先考虑宫缩乏力；急救要边抗休克、边按摩子宫和使用宫缩剂，同时排查胎盘、产道和凝血问题。</p>",
  "exp": {
   "core": "产后出血的四大病因是<b>宫缩乏力、胎盘因素、软产道损伤、凝血功能障碍</b>，其中宫缩乏力最常见。胎盘娩出后阵发性或持续暗红出血、有血块，且<b>子宫软、轮廓不清、宫底升高</b>，指向宫缩乏力；首选按摩子宫、排空膀胱并尽早用缩宫素等宫缩剂，同时不能忘记排查胎盘残留、产道裂伤和凝血障碍。",
   "source": "人卫《妇产科学》第10版 · 第十二章 分娩期并发症 · 产后出血",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "时间和出血量",
     "title": "先定坐标：产后出血的时间窗与出血量门槛",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">定义与门槛</div>\n                <p>产后出血指胎儿娩出后 <b>24 小时内</b>，阴道分娩者出血量达到或超过 <b>500 mL</b>、剖宫产者达到或超过 <b>1000 mL</b>。它是分娩期严重并发症，也是产科急症抢救的重点。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">时间上的邻居：晚期产后出血</div>\n                <p>分娩 <b>24 小时以后</b>至产褥期内发生的大量出血，称为晚期产后出血，常见于胎盘胎膜残留、蜕膜残留、子宫胎盘附着面感染或复旧不全等。做题时先看“24 小时”这个分界。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-tip\"><b>出血量常被肉眼低估：</b>血液可能混有羊水、被敷料吸附或积在宫腔、阴道内，仅凭“看起来不多”容易延误处理。若出现头晕、心慌、出冷汗、心率增快、血压下降等休克表现，即使估计量未到 500 mL，也应按大出血紧急处理。</div>"
    },
    {
     "kicker": "第 2 步 · 机制推导",
     "short": "血窦为什么关不住",
     "title": "为什么宫缩乏力最常见：肌纤维一松，血窦就持续开放",
     "html": "\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">胎儿及胎盘娩出</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">子宫肌纤维收缩、缩复</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">压迫肌层血窦、血栓形成</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">出血停止</span>\n            </div>\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node warn\">宫缩乏力</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node warn\">血窦不能有效关闭</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">持续或阵发性出血</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">宫腔积血、宫底升高，宫缩更差</span>\n            </div>\n            <div class=\"pt-exp-layers\">\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">1</div><div class=\"pt-exp-layer-t\">全身因素</div><p>产妇精神过度紧张、对分娩恐惧，或使用镇静剂、麻醉剂过多，以及体质虚弱、合并全身疾病等，都可能抑制子宫收缩。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">2</div><div class=\"pt-exp-layer-t\">产科因素<span class=\"tagline\">产程长、子宫被过度膨胀</span></div><p>产程延长、难产、产妇体力消耗过多；双胎、巨大儿、羊水过多、前置胎盘、胎盘早剥等也可影响肌纤维收缩和缩复。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">3</div><div class=\"pt-exp-layer-t\">子宫因素</div><p>子宫肌纤维水肿、渗血，或有子宫肌瘤、子宫畸形、剖宫产瘢痕等，使子宫收缩的“硬件”和“动力”不足。</p></div>\n            </div>\n            <div class=\"pt-exp-tip\">宫缩乏力的床旁核心是<b>子宫软、轮廓不清、宫底升高</b>；按压子宫时可有大量暗红色血液和血块排出。</div>"
    },
    {
     "kicker": "第 3 步 · 四大病因鉴别",
     "short": "看血、看宫、看胎盘",
     "title": "四大病因怎么区分：看出血时机、颜色、子宫和胎盘胎膜",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>病因</th><th>出血特点与子宫状态</th><th>关键检查线索</th></tr></thead>\n              <tbody>\n                <tr><td><b>宫缩乏力</b></td><td>胎盘娩出后阵发性或持续暗红色出血，可有血块；子宫软、轮廓不清，宫底升高；按摩后宫缩增强、出血减少，宫腔积血排出时也可短时增多。</td><td>按摩子宫、排空膀胱后出血可改善；查子宫下段及宫底高度。</td></tr>\n                <tr><td><b>胎盘因素</b></td><td>胎儿娩出后胎盘迟迟不娩出，或胎盘娩出后仍有出血；血色可偏暗红。</td><td>检查胎盘、胎膜是否完整，有无缺损；警惕胎盘滞留、粘连、植入、残留。</td></tr>\n                <tr><td><b>软产道损伤</b></td><td>胎儿娩出后立即持续流出鲜红色血液；子宫收缩良好、轮廓清楚。</td><td>检查宫颈、阴道、会阴有无裂伤，必要时检查阴道穹隆。</td></tr>\n                <tr><td><b>凝血功能障碍</b></td><td>出血不易凝固、持续渗血，可伴皮肤瘀斑、注射部位渗血、血尿或消化道出血；严重时发生弥散性血管内凝血（DIC）。</td><td>查血常规、凝血功能、纤维蛋白原等，并寻找产科原发病。</td></tr>\n              </tbody>\n            </table></div>\n            <div class=\"pt-exp-tip\">同一患者可能同时存在多种原因，例如宫缩乏力合并胎盘残留。<b>先按最危急的宫缩乏力抢救，同时逐项排查胎盘、产道和凝血。</b></div>"
    },
    {
     "kicker": "第 4 步 · 处理流程",
     "short": "先止血、再找因",
     "title": "处理顺序：呼救抗休克、按摩缩宫，再按病因手术或缝合",
     "html": "\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node warn\">立即呼救、吸氧、监护</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">建立静脉通路、补液输血</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">排空膀胱、按摩子宫</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">使用宫缩剂</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">病因处理与手术止血</span>\n            </div>\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">宫缩乏力的药物与手术升级</div>\n                <p>首选按摩子宫、排空膀胱；缩宫素常用 <b>10 U</b> 肌内注射或子宫体注射，也可按医嘱稀释后静脉滴注。效果不佳时可使用麦角新碱（高血压、心脏病等情况需谨慎或禁用）、米索前列醇等前列腺素类制剂；仍不能控制时，考虑宫腔填塞、B-Lynch 缝合、子宫动脉结扎或栓塞，必要时切除子宫。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">针对病因处理</div>\n                <p>胎盘残留或滞留可行清宫、徒手剥离；怀疑胎盘植入时不可强行剥离，应按植入性胎盘的处理流程手术。软产道裂伤应及时缝合止血。凝血功能障碍者需补充相应凝血物质、纠正休克并处理 DIC 等原发病。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-tip\">预防的关键在第三产程：积极处理第三产程、及时使用预防性宫缩剂、正确估计出血量并及早识别休克，可显著减少严重产后出血。</div>"
    },
    {
     "kicker": "第 5 步 · 易错点",
     "short": "四个真易错",
     "title": "四个最容易丢分的判断细节",
     "html": "\n            <ul class=\"pt-exp-pits\">\n              <li><b>出血量肉眼估计常偏低：</b>宫腔积血、阴道积血和敷料吸附都会让可见出血量少于实际失血量；出现心率快、血压下降、末梢湿冷时，不能等待精确计量。</li>\n              <li><b>胎盘娩出后出血不等于只有宫缩乏力：</b>胎盘胎膜残留、软产道裂伤也可在胎盘娩出后表现为出血。必须立即检查胎盘完整性，并在子宫收缩良好时仔细检查产道。</li>\n              <li><b>体征组合要对应：</b>子宫软、轮廓不清、宫底升高支持宫缩乏力；子宫硬而仍有鲜红持续出血，优先考虑软产道损伤；血液不凝、多处渗血提示凝血功能障碍。</li>\n              <li><b>膀胱充盈会干扰宫缩：</b>尿潴留可使子宫上抬、收缩变差，抢救时应及时导尿、排空膀胱，不能只反复按摩而忽视这一可纠正因素。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>软＝宫缩乏力</span><span>鲜红＝产道裂伤</span><span>不凝＝凝血障碍</span><span>缺块＝胎盘因素</span></div>"
    },
    {
     "kicker": "第 6 步 · 病例自测",
     "short": "出血病因与首选处理",
     "title": "自测：胎盘娩出后阵发暗红出血、子宫软，首选怎么处理？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：初产妇足月顺产，胎盘娩出后阴道阵发性流出暗红色血液并伴血块，查体子宫软、轮廓不清、宫底升高；血压 92/60 mmHg，心率 118 次/分。最可能的病因是什么？急救首先做什么？</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>答案：最可能是子宫收缩乏力所致产后出血，并已出现早期休克表现。</b>胎盘娩出后阵发性暗红出血、有血块，加上子宫软、轮廓不清、宫底升高，是宫缩乏力的典型组合。</p>\n                <p><b>首选处理：</b>立即呼救、建立静脉通路、补液并准备输血，同时排空膀胱、按摩子宫，并按医嘱给予缩宫素等宫缩剂；若出血不缓解，及时升级为宫腔填塞、缝合、血管结扎或栓塞等措施。</p>\n                <p><b>同时排查：</b>检查胎盘胎膜是否完整、宫颈阴道有无裂伤、血液是否凝固。不能因为“胎盘已经娩出”就排除胎盘残留或软产道损伤。</p>\n              </div>\n            </div>"
    }
   ]
  }
 },
 {
  "id": "neu-umn-lmn",
  "course": "neurology",
  "chapter": "第二章神经系统的解剖、生理及病损的定位诊断",
  "title": "上、下运动神经元瘫痪与两种面瘫：肌张力、腱反射和病理征为什么会“相反”？",
  "section": "第十节 瘫痪",
  "tb": "教材/教材-enhanced/神经病学-第9版.html",
  "anchor": "ch02-06",
  "kw": "上运动神经元 下运动神经元 瘫痪 面神经 定位诊断",
  "lv": 3,
  "tags": [
   "上运动神经元",
   "下运动神经元",
   "周围性面瘫",
   "中枢性面瘫",
   "定位诊断"
  ],
  "body": "<p>上运动神经元受损是痉挛性“硬瘫”：肌张力增高、腱反射亢进、病理反射阳性、肌萎缩轻；下运动神经元受损是弛缓性“软瘫”：肌张力低、腱反射减弱或消失、肌萎缩和肌束震颤明显。面瘫鉴别看额纹和闭眼：周围性瘫累及同侧全部面肌，中枢性瘫主要累及对侧下面部。</p>",
  "exp": {
   "core": "上运动神经元是大脑皮质运动区大锥体细胞及其轴突形成的锥体束，受损后失去高级抑制，出现<b>折刀样肌张力增高、腱反射亢进、病理征阳性</b>；下运动神经元是脊髓前角细胞、脑神经运动核及其轴突，受损后出现<b>肌张力降低、腱反射消失、明显肌萎缩和肌束震颤</b>。定位上：皮质见单瘫，内囊见“三偏”，脑干见交叉瘫，脊髓半切见 Brown-Séquard 综合征；面瘫以额纹、闭眼为分水岭。",
   "source": "人卫《神经病学》第9版 · 第二章 神经系统的解剖、生理及病损的定位诊断 · 第十节 瘫痪；面神经损伤的定位诊断",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "谁是指挥，谁是最后公路",
     "title": "先分清两条运动通路：上运动神经元与下运动神经元",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">上运动神经元（UMN）</div>\n                <p>指大脑皮质运动区的大锥体细胞及其发出的下行纤维，包括皮质脊髓束、皮质核束等。它是运动指令的“高级指挥”，正常情况下对下运动神经元起抑制和调节作用。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">下运动神经元（LMN）</div>\n                <p>指脊髓前角细胞、脑神经运动核及其轴突组成的前根、神经丛和周围神经。它是运动冲动到达骨骼肌的“最后公路”，直接支配肌肉的收缩和营养。</p>\n              </div>\n            </div>\n            <div class=\"pt-exp-tip\"><b>为什么体征会“相反”？</b>上运动神经元受损后，高级中枢的抑制解除，反射活动被释放，表现为兴奋、亢进；下运动神经元受损后，反射弧的传出部分中断，肌肉失去神经支配，表现为减弱、消失并萎缩。</div>"
    },
    {
     "kicker": "第 2 步 · 硬瘫机制",
     "short": "肌张力高、病理征阳",
     "title": "上运动神经元性瘫痪：痉挛性瘫痪的五组表现",
     "html": "\n            <div class=\"pt-exp-layers\">\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">1</div><div class=\"pt-exp-layer-t\">肌力与瘫痪分布</div><p>可表现为单瘫、偏瘫、截瘫、四肢瘫；伴脑神经麻痹时可出现交叉瘫。肢体远端（手、指、面部）受累常比近端更重。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">2</div><div class=\"pt-exp-layer-t\">肌张力增高<span class=\"tagline\">折刀现象</span></div><p>被动活动患肢时开始抵抗明显，持续牵拉到一定程度后抵抗突然消失，称为“折刀”现象；上肢可呈屈曲旋前、下肢伸直内收的特殊姿势。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">3</div><div class=\"pt-exp-layer-t\">反射改变</div><p>腱反射活跃或亢进，可出现反射扩散和阵挛；腹壁反射、提睾反射等浅反射可减退或消失。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">4</div><div class=\"pt-exp-layer-t\">病理反射与肌萎缩</div><p>Babinski 征、Oppenheim 征、Gordon 征、Chaddock 征等病理反射阳性。因下运动神经元的营养作用仍存在，通常无明显肌萎缩；长期失用可出现失用性萎缩，一般无肌束颤动。</p></div>\n            </div>\n            <div class=\"pt-exp-tip\"><b>病理反射的本质：</b>正常时锥体束抑制这些原始反射；锥体束受损后抑制解除，病理征才被释放。因此病理征阳性提示锥体束受损，但不能单独确定病灶在皮质、内囊、脑干还是脊髓。</div>"
    },
    {
     "kicker": "第 3 步 · 软瘫与对照",
     "short": "肌萎缩、肌束颤",
     "title": "下运动神经元性瘫痪：弛缓性瘫痪，并与硬瘫逐项对照",
     "html": "\n            <p>下运动神经元损害时，受损神经支配区肌力减退，肌张力减低或消失，肌肉松弛；腱反射减弱或消失，病理反射阴性；肌肉萎缩明显，可有肌束颤动。肌电图可见失神经电位，神经传导检查可异常。</p>\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>检查项目</th><th>上运动神经元性瘫痪</th><th>下运动神经元性瘫痪</th></tr></thead>\n              <tbody>\n                <tr><td>瘫痪分布</td><td>以整个肢体为主</td><td>以肌群为主</td></tr>\n                <tr><td>肌张力</td><td>增高，呈痉挛性瘫痪</td><td>降低，呈弛缓性瘫痪</td></tr>\n                <tr><td>腱反射</td><td>增强</td><td>减弱或消失</td></tr>\n                <tr><td>病理反射</td><td>阳性</td><td>阴性</td></tr>\n                <tr><td>肌萎缩</td><td>无明显萎缩，或有轻度失用性萎缩</td><td>明显萎缩</td></tr>\n                <tr><td>肌束颤动</td><td>无</td><td>可有</td></tr>\n                <tr><td>肌电图与神经传导</td><td>神经传导通常正常，针极肌电图无明显失神经电位</td><td>神经传导可异常，针极肌电图可见失神经电位</td></tr>\n              </tbody>\n            </table></div>"
    },
    {
     "kicker": "第 4 步 · 定位推导",
     "short": "单瘫、三偏、交叉、半切",
     "title": "按病灶部位推导瘫痪形式：皮质、内囊、脑干、脊髓",
     "html": "\n            <div class=\"pt-exp-layers\">\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">1</div><div class=\"pt-exp-layer-t\">皮质型：单瘫</div><p>中央前回运动区呈长条分布，局限性病变可只引起一个上肢、下肢或面部的中枢性瘫痪，称单瘫；常见于肿瘤压迫、动脉皮质支梗死等。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">2</div><div class=\"pt-exp-layer-t\">内囊型：“三偏”</div><p>内囊是锥体束、丘脑皮质束和视辐射的集中处。完全损害时出现病灶对侧偏瘫、偏身感觉障碍和偏盲，即“三偏”综合征，多见于脑出血、脑梗死。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">3</div><div class=\"pt-exp-layer-t\">脑干型：交叉性瘫痪</div><p>一侧脑干病变同时损害同侧脑神经运动核或其纤维与尚未交叉的锥体束，表现为<b>病灶侧脑神经周围性瘫痪＋对侧肢体中枢性瘫痪</b>；可依据受累脑神经判断脑干水平。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">4</div><div class=\"pt-exp-layer-t\">脊髓型：节段性瘫与半切综合征</div><p>前角或前根损害出现节段性、弛缓性瘫痪，通常无感觉障碍；皮质脊髓侧束损害出现病变水平以下同侧上运动神经元性瘫痪。脊髓半切即 Brown-Séquard 综合征：病变节段以下同侧上运动神经元瘫、深感觉和精细触觉障碍，以及对侧痛温觉障碍。</p></div>\n            </div>\n            <div class=\"pt-exp-tip\">脊髓横贯性损害急性期可因脊髓休克表现为弛缓性瘫痪、病理征阴性；休克期过后反射恢复，才逐渐转为肌张力增高、反射亢进和病理征阳性的中枢性瘫痪。</div>"
    },
    {
     "kicker": "第 5 步 · 面瘫与易错",
     "short": "额纹和闭眼是分水岭",
     "title": "两种面瘫：周围性“全脸瘫”，中枢性“下半脸瘫”",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">周围性面瘫（下运动神经元）</div>\n                <p>病变在面神经核或核以下。病灶侧额纹变浅或消失、不能皱眉，眼裂变大、眼睑闭合无力；用力闭眼时眼球向上外方转动、露出白色巩膜，即 Bell 征。同时鼻唇沟变浅、口角下垂并歪向健侧，可伴鼓腮漏气、味觉或听觉异常。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">中枢性面瘫（上运动神经元）</div>\n                <p>病变在一侧中央前回下部或皮质延髓束。仅表现为病灶对侧下面部表情肌瘫痪，如鼻唇沟变浅、口角轻度下垂；而额肌、皱眉肌和眼轮匝肌等上部面肌不受累，皱眉、皱额和闭眼动作基本正常，常见于脑血管病。</p>\n              </div>\n            </div>\n            <ul class=\"pt-exp-pits\">\n              <li><b>额纹和闭眼是分水岭：</b>同侧额纹消失、闭眼无力提示周围性面瘫；额纹存在、闭眼有力而只有鼻唇沟变浅，提示中枢性面瘫。</li>\n              <li><b>不能只凭口角歪判断类型：</b>中枢性与周围性面瘫都可出现口角歪斜，真正的区别在上部面肌是否受累，以及是否伴肢体瘫痪、病理征等锥体束体征。</li>\n              <li><b>病理征定位要结合分布：</b>Babinski 征阳性只说明锥体束受损；若同时有病灶侧脑神经瘫和对侧肢体瘫，应想到脑干交叉性瘫痪，而不是简单归为内囊病变。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>周围全脸瘫</span><span>中枢下半脸</span><span>额纹看上下</span><span>交叉在脑干</span></div>"
    },
    {
     "kicker": "第 6 步 · 病例自测",
     "short": "两组查体定性定位",
     "title": "自测：两组面瘫体征分别提示什么性质和部位？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：① 男，40 岁，晨起发现右侧额纹消失、右眼闭不拢，口角向左歪，无肢体无力。② 女，65 岁，突发左侧鼻唇沟变浅、口角略下垂，但左额纹存在、左眼能闭合，同时有左侧肢体无力。分别如何定性、定位？</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>① 右侧周围性面瘫。</b>额纹消失、闭眼无力、Bell 征样表现和口角歪向健侧，说明病变在右侧面神经核或核以下的面神经；若伴耳后疼痛、外耳道疱疹、舌前 2/3 味觉障碍或听觉过敏，还要进一步判断面神经管内、膝状神经节等具体节段。</p>\n                <p><b>② 左侧中枢性面瘫，病灶多在右侧皮质延髓束或中央前回下部。</b>上部面肌保留、仅下面部无力，并伴左侧肢体无力，符合上运动神经元损害；若同时有偏身感觉障碍、偏盲等，则需重点考虑右侧内囊或大脑半球病变，常见于脑血管病。</p>\n                <p><b>答题抓手：</b>先看额纹和闭眼，再看有无肢体瘫痪、感觉障碍和病理征；“全脸瘫”与“下半脸瘫”的定位方向不同。</p>\n              </div>\n            </div>"
    }
   ]
  }
 },
 {
  "id": "prev-screening",
  "course": "preventive",
  "chapter": "第十一章筛检",
  "title": "筛检试验的灵敏度、特异度与预测值：为什么“查出阳性”不等于“真有病”？",
  "section": "第二节 筛检的方法与原则 · 筛检项目实施计划和评价",
  "tb": "教材/教材-enhanced/预防医学-第8版.html",
  "anchor": "ch11-02-02-04",
  "kw": "筛检 灵敏度 特异度 预测值 约登指数",
  "lv": 3,
  "tags": [
   "筛检试验",
   "灵敏度",
   "特异度",
   "阳性预测值",
   "约登指数"
  ],
  "body": "<p>筛检是在表面健康人群中早期发现可疑患者，筛检阳性不等于确诊。灵敏度是患者中被检出的比例，特异度是非患者中被正确判为阴性的比例；阳性预测值则随患病率变化，低患病率人群中假阳性可能远多于真阳性，因此阳性者必须进一步做诊断试验。</p>",
  "exp": {
   "core": "四格表中，<b>灵敏度＝a/(a+c)</b>、<b>特异度＝d/(b+d)</b>，阳性预测值＝a/(a+b)、阴性预测值＝d/(c+d)。灵敏度和特异度分别在患者、非患者中计算，<b>不受患病率直接影响</b>；预测值受患病率影响，患病率越低，阳性预测值通常越低。筛检阳性只是“可疑”，必须经诊断试验确诊。",
   "source": "人卫《预防医学》第8版 · 第十一章 筛检（第二节 筛检的方法与原则；第四节 疾病筛检结果的判读及处理原则）",
   "steps": [
    {
     "kicker": "第 1 步 · 先建坐标",
     "short": "筛检≠诊断",
     "title": "先分清筛检试验与诊断试验：对象、目的和后续处理都不同",
     "html": "\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>项目</th><th>筛检试验</th><th>诊断试验</th></tr></thead>\n              <tbody>\n                <tr><td>对象</td><td>表面健康的人或无症状的患者</td><td>患者或筛检阳性者</td></tr>\n                <tr><td>目的</td><td>发现可疑患者，区分可疑者与可能无病者</td><td>区别患者与可疑有病但实际无病的人</td></tr>\n                <tr><td>要求</td><td>快速、简便，具有高灵敏度，尽可能发现所有可能患者</td><td>方法较复杂，灵敏度和特异度均较高，强调准确性</td></tr>\n                <tr><td>费用与处理</td><td>经济、廉价；阳性者须进一步用诊断试验确诊</td><td>花费一般较高；阳性者需要进一步观察和及时治疗</td></tr>\n              </tbody>\n            </table></div>\n            <div class=\"pt-exp-tip\">筛检的目标是“别漏掉可疑者”，所以初筛常优先追求高灵敏度；但筛检结果不能替代诊断，<b>阳性者应进入确诊和随访流程，而不是直接按确诊疾病治疗。</b></div>"
    },
    {
     "kicker": "第 2 步 · 四格表与公式",
     "short": "a、b、c、d怎么放",
     "title": "建立四格表：灵敏度看患者，特异度看非患者",
     "html": "\n            <p>把受检者按“是否真正患病”和“试验结果阴阳”交叉排列：<b>a</b> 为真阳性（患病且阳性），<b>b</b> 为假阳性（无病但阳性），<b>c</b> 为假阴性（患病但阴性），<b>d</b> 为真阴性（无病且阴性）。</p>\n            <div class=\"tbl-wrap\"><table class=\"tbl\">\n              <thead><tr><th>真实情况</th><th>试验阳性</th><th>试验阴性</th><th>合计</th></tr></thead>\n              <tbody>\n                <tr><td>患病</td><td>a 真阳性</td><td>c 假阴性</td><td>a+c</td></tr>\n                <tr><td>无病</td><td>b 假阳性</td><td>d 真阴性</td><td>b+d</td></tr>\n              </tbody>\n            </table></div>\n            <div class=\"pt-exp-eq\">灵敏度（真阳性率）＝a/(a+c)<br>特异度（真阴性率）＝d/(b+d)<small>假阴性率＝c/(a+c)；假阳性率＝b/(b+d)；约登指数＝灵敏度＋特异度−1；粗一致性＝(a+d)/(a+b+c+d)</small></div>\n            <div class=\"pt-exp-tip\">灵敏度的分母是全部患者，特异度的分母是全部非患者。因此二者分别描述“患者被检出的能力”和“非患者被正确排除的能力”，不能用阳性预测值的思路去理解。</div>"
    },
    {
     "kicker": "第 3 步 · 三类评价指标",
     "short": "真实性、可靠性、收益",
     "title": "筛检评价的三个方面：真实性、可靠性和收益",
     "html": "\n            <div class=\"pt-exp-layers\">\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">1</div><div class=\"pt-exp-layer-t\">真实性<span class=\"tagline\">结果是否符合实际</span></div><p>包括灵敏度、特异度、假阳性率、假阴性率、约登指数、粗一致性和似然比等。约登指数是灵敏度与特异度之和减 1，综合反映发现患者和排除非患者的能力；阳性似然比可理解为阳性结果在患者中出现的概率与在非患者中出现概率之比。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">2</div><div class=\"pt-exp-layer-t\">可靠性<span class=\"tagline\">重复测量是否稳定</span></div><p>包括变异系数、符合率和 Kappa 值等。Kappa 值用于评价不同观察者或重复检测结果之间的一致性，同时扣除了因随机机会造成的一致。</p></div>\n              <div class=\"pt-exp-layer\"><div class=\"pt-exp-layer-n\">3</div><div class=\"pt-exp-layer-t\">收益<span class=\"tagline\">筛检带来多少实际价值</span></div><p>主要包括阳性预测值、阴性预测值，以及成本效果分析、成本效益分析和成本效用分析等经济学评价。</p></div>\n            </div>\n            <div class=\"pt-exp-tip\">真实性回答“试验准不准”，可靠性回答“重复测稳不稳”，收益回答“筛检值不值得做、阳性者有多少真正患病”。三者不能互相替代。</div>"
    },
    {
     "kicker": "第 4 步 · 预测值与患病率",
     "short": "低患病率时假阳性更多",
     "title": "阳性预测值为什么随患病率变化：同一试验，不同人群结论不同",
     "html": "\n            <div class=\"pt-exp-eq\">阳性预测值 PPV＝a/(a+b)<br>阴性预测值 NPV＝d/(c+d)<small>PPV 表示试验阳性者中真正患病的比例；NPV 表示试验阴性者中真正无病的比例。</small></div>\n            <div class=\"pt-exp-chain\">\n              <span class=\"pt-exp-node\">患病率升高</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node\">患者数增多、假阳性占比相对下降</span><span class=\"pt-exp-arrow\">→</span>\n              <span class=\"pt-exp-node hot\">阳性预测值升高</span>\n            </div>\n            <p>以 1000 人为例，若患病率为 1%，则患者 10 人、非患者 990 人；灵敏度 90%、特异度 95% 时，a＝9、c＝1，b≈49.5、d≈940.5。于是 PPV＝9/(9+49.5)≈<b>15.4%</b>，NPV≈99.9%。也就是说，约 59 个阳性结果中只有约 9 个是真患者。</p>\n            <div class=\"pt-exp-tip\">同样的灵敏度和特异度，当患病率升到 10% 时，PPV 可升至约 66.7%。因此不能脱离目标人群的患病率，笼统地说“这个试验的阳性结果有多大可能是真病”。</div>"
    },
    {
     "kicker": "第 5 步 · 联合试验与易错",
     "short": "串联提特异、并联提灵敏",
     "title": "联合试验与四个最常见误区",
     "html": "\n            <div class=\"pt-exp-two\">\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">串联：全部阳性才算阳性</div>\n                <p>所有试验均为阳性才判为筛检阳性。结果是<b>特异度提高、灵敏度降低</b>，漏诊风险增加。因此初筛可先用高灵敏度方法，第二轮再用高特异度方法，例如尿糖阳性后再查餐后 2 小时血糖。</p>\n              </div>\n              <div class=\"pt-exp-mini\">\n                <div class=\"pt-exp-mini-t\">并联：任一阳性即算阳性</div>\n                <p>任意一项试验阳性即判为阳性。结果是<b>灵敏度提高、特异度降低</b>，可弥补单项方法灵敏度不足的问题，但假阳性和后续确诊成本可能增加。</p>\n              </div>\n            </div>\n            <ul class=\"pt-exp-pits\">\n              <li><b>把灵敏度等同于阳性预测值：</b>灵敏度是患者中被检出的比例，PPV 是阳性者中真正患病的比例；前者由试验性能决定，后者还受患病率影响。</li>\n              <li><b>低患病率人群盲目追求高灵敏度：</b>即使假阳性率不高，庞大的非患者基数也可能产生大量假阳性，带来焦虑、过度检查和不必要治疗；阳性者必须进入确诊流程。</li>\n              <li><b>串联、并联方向记反：</b>串联求“都阳”，特异度升高、灵敏度下降；并联求“任一阳”，灵敏度升高、特异度下降。</li>\n              <li><b>把筛检阳性当成最终诊断：</b>筛检只提供倾向性和可疑对象，确诊需要诊断试验、影像学或病理等进一步证据；异常结果还应配套随访和复查。</li>\n            </ul>\n            <div class=\"pt-exp-mnemonic\"><span>怕漏看灵敏</span><span>怕错看特异</span><span>低患病低 PPV</span><span>串联升特异</span><span>并联升灵敏</span></div>"
    },
    {
     "kicker": "第 6 步 · 病例自测",
     "short": "算四格表并解释",
     "title": "自测：一万人群的筛检结果，灵敏度、特异度和 PPV 是多少？",
     "html": "\n            <div class=\"pt-exp-quiz\">\n              <div class=\"pt-exp-quiz-q\">自测：某社区对 10000 人进行筛检，疾病患病率为 1%，试验灵敏度为 90%、特异度为 95%。请列出四格表数字，计算灵敏度、特异度和阳性预测值，并解释为什么 PPV 不高。</div>\n              <button type=\"button\" class=\"pt-exp-quiz-btn\" data-pt-quiz-toggle>查看参考答案</button>\n              <div class=\"pt-exp-quiz-a\">\n                <p><b>答案：</b>患者 100 人，其中真阳性 a＝90、假阴性 c＝10；非患者 9900 人，其中假阳性 b＝495、真阴性 d＝9405。</p>\n                <p>灵敏度＝90/100＝<b>90%</b>；特异度＝9405/9900＝<b>95%</b>；阳性预测值＝90/(90+495)＝90/585≈<b>15.4%</b>。</p>\n                <p><b>原因：</b>患病率仅 1%，绝大多数受检者没有病；虽然假阳性率只有 5%，但 9900 名非患者仍产生约 495 例假阳性，数量远多于 90 例真阳性。因此筛检阳性不能直接确诊，应进一步做诊断试验，并安排随访和复查。</p>\n              </div>\n            </div>"
    }
   ]
  }
 }
];
  ITEMS.forEach(function(p){
    if (!DATA.points.some(function(x){ return x.id === p.id; })) DATA.points.push(p);
  });
})();

;
/* ===== points-page-v4.js
   难点突破：列表改为紧凑条目，点击进入独立详情页（#/points/<id>）
   - 样式对齐课程知识点详情页：顶部面包屑 + 正文大卡 + 右侧本课程难点目录 + 上下条导航
   - 保留原 ptCard / __ptExpCard 的全部交互（逐步推导、全篇阅读、自测、标记已掌握、教材原文）
   - 不修改 DATA.points，不改动原有 quiz / kp 路由
   - 2026-12-23：进入课程时章节默认全部收起（不再自动展开首个章节），只有用户点击章节/章节筛选或返回定位时才展开
*/
(function(){
  if (window.__ptPageV4Loaded) return;
  window.__ptPageV4Loaded = true;
  var origRenderPoints = window.renderPoints;
  var origPtCard = window.ptCard;
  if (typeof origRenderPoints !== 'function' || typeof origPtCard !== 'function') return;

  /* ---------- 0. 样式 ---------- */
  var CSS = `
.pt-bd{display:flex;flex-direction:column;gap:8px}
.pt-bd .pt-row{margin-bottom:0}
.pt-row{display:flex;align-items:center;gap:11px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel);text-decoration:none;color:var(--text);transition:border-color .15s,background .15s,transform .15s}
.pt-row:hover{border-color:var(--primary);background:var(--panel2);transform:translateX(2px)}
.pt-row-no{flex:0 0 auto;min-width:27px;height:27px;padding:0 4px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;font-size:calc(12.5px * var(--fs-k));font-weight:800;color:var(--primary2);background:var(--primaryBg);border:1px solid var(--line)}
.pt-row-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.pt-row-title{font-size:calc(15.4px * var(--fs-k));font-weight:700;line-height:1.55;color:var(--text)}
.pt-row-one{font-size:calc(13.4px * var(--fs-k));line-height:1.55;color:var(--text3);display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
.pt-row-side{flex:0 0 auto;display:flex;align-items:center;gap:8px}
.pt-row-badge{font-size:calc(12px * var(--fs-k));font-weight:700;white-space:nowrap;padding:2px 8px;border-radius:999px;border:1px solid var(--line);background:var(--bg2);color:var(--text3);line-height:1.5}
.pt-row-badge.exp{color:var(--primary2);background:var(--primaryBg);border-color:var(--line2)}
.pt-row-stars{font-size:calc(12px * var(--fs-k));color:var(--orange);letter-spacing:.5px;white-space:nowrap}
.pt-row-arrow{font-size:calc(20px * var(--fs-k));line-height:1;color:var(--text3);font-weight:700}
@media(max-width:700px){
  .pt-row{align-items:flex-start;flex-wrap:wrap}
  .pt-row-side{width:100%;padding-left:38px;justify-content:flex-start}
  .pt-row-arrow{margin-left:auto}
  .pt-row-one{-webkit-line-clamp:2}
}
.pt-dp .kp-bc{margin-bottom:12px}
.pt-dp .kp-bc .pt-tb{margin-left:auto}
.pt-dp-card .pt-exp-card,.pt-dp-card .point-card{margin-bottom:0}
.pt-dp-card .pt-exp-card .pt-crumb,.pt-dp-card .point-card .pt-crumb{display:none}
.pt-dp-idx{display:inline-flex;align-items:center;white-space:nowrap;font-size:calc(12.5px * var(--fs-k));font-weight:700;color:var(--text3);background:var(--bg2);border:1px solid var(--line);border-radius:999px;padding:3px 10px;line-height:1.4}
.pt-dp-idx .kp-prog{color:var(--primary2)}
.pt-dp-card .point-card .hd .pt-dp-idx{margin-left:auto;flex:0 0 auto}
.pt-dp .kp-side{max-height:calc(100vh - 28px);overflow:auto}
.pt-dp .kp-side .kp-toc-it{font-size:calc(14px * var(--fs-k))}
.pt-dp .kp-toc-it{align-items:flex-start}
.pt-dp .kp-toc-it .t{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.45}
.pt-dp .kp-nav-btn .sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(max-width:700px){
  .pt-dp .kp-bc{flex-wrap:wrap;gap:4px 6px}
  .pt-dp .kp-bc b{min-width:0;overflow-wrap:anywhere}
  .pt-dp .kp-bc .pt-tb{flex:1 1 100%;width:100%;max-width:100%;margin-left:0;box-sizing:border-box;white-space:normal;word-break:break-word;height:auto;line-height:1.5;justify-content:flex-start;text-align:left}
}
`;
  var styleEl = document.createElement('style');
  styleEl.id = 'pt-page-v4-style';
  styleEl.textContent = CSS;
  (document.head || document.documentElement).appendChild(styleEl);

  function esc2(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function plainText(s){
    return String(s == null ? '' : s)
      .replace(/<br\s*\/?>/gi,' ')
      .replace(/<[^>]+>/g,' ')
      .replace(/&nbsp;/gi,' ')
      .replace(/&amp;/gi,'&')
      .replace(/&lt;/gi,'<').replace(/&gt;/gi,'>')
      .replace(/\s+/g,' ')
      .trim();
  }
  function pad2(v){ return String(v).padStart(2,'0'); }
  function pointChapter(p){ return (p && p.chapter && p.chapter !== '待核' && p.chapter !== '?') ? p.chapter : '未分类'; }
  function pointHref(id){ return '#/points/' + encodeURIComponent(id); }
  function readState(){
    try { return JSON.parse(sessionStorage.getItem('ptStateV4') || '{}') || {}; } catch(e){ return {}; }
  }
  function saveState(st){
    try { sessionStorage.setItem('ptStateV4', JSON.stringify({ course:st.course, chapter:st.chapter, view:st.view })); } catch(e){}
  }
  function plainStars(lv){
    lv = Math.max(0, Math.min(3, Number(lv) || 0));
    return '★'.repeat(lv) + '☆'.repeat(3 - lv);
  }

  /* ---------- 1. 列表条目（紧凑可点击） ---------- */
  function ptRow(p){
    var idx = DATA.points.filter(function(x){ return x.course === p.course; }).indexOf(p) + 1;
    var hasExp = !!(p.exp && p.exp.steps && p.exp.steps.length);
    var descSrc = hasExp ? ((p.exp && p.exp.core) || '') : (p.body || '');
    var desc = plainText(descSrc);
    if (desc.length > 92) desc = desc.slice(0, 92) + '…';
    var expBadge = hasExp
      ? '<span class="pt-row-badge exp">逐步精讲 · ' + p.exp.steps.length + ' 步</span>'
      : '<span class="pt-row-badge">要点卡</span>';
    return '<a class="pt-row" id="focus-' + esc2(p.id) + '" href="' + pointHref(p.id) + '" data-pt-open="' + esc2(p.id) + '">' +
      '<span class="pt-row-no">' + pad2(idx) + '</span>' +
      '<span class="pt-row-main">' +
        '<span class="pt-row-title">' + esc2(p.title || '') + '</span>' +
        (desc ? '<span class="pt-row-one">' + esc2(desc) + '</span>' : '') +
      '</span>' +
      '<span class="pt-row-side">' +
        expBadge +
        '<span class="pt-row-stars" aria-label="重要度">' + plainStars(p.lv) + '</span>' +
        '<span class="pt-row-arrow" aria-hidden="true">›</span>' +
      '</span>' +
    '</a>';
  }

  /* ---------- 2. 难点突破列表页（替代原 renderPoints） ---------- */
  window.renderPoints = function(root){
    var r = (typeof parseHash === 'function') ? parseHash() : { query:{} };
    var q = (r && r.query) || {};
    var courses = [];
    DATA.points.forEach(function(p){ if (courses.indexOf(p.course) < 0) courses.push(p.course); });
    var saved = readState();
    var st = {
      course: q.course || saved.course || 'all',
      chapter: (q.course ? (q.chapter || 'all') : (saved.chapter || 'all')),
      view: q.view || saved.view || 'group',
      focus: null
    };
    var restoreScroll = null;
    var pf = null;
    try { pf = sessionStorage.getItem('ptFocus'); } catch(e){}
    if (pf) {
      try { sessionStorage.removeItem('ptFocus'); } catch(e){}
      var cut = pf.indexOf('|');
      if (cut > 0) {
        st.course = pf.slice(0, cut);
        st.chapter = decodeURIComponent(pf.slice(cut + 1));
        st.focus = st.chapter;
        st.view = 'group';
      }
    } else if (!q.course) {
      try {
        var sy = sessionStorage.getItem('ptScrollV4');
        if (sy != null) { restoreScroll = Number(sy) || 0; sessionStorage.removeItem('ptScrollV4'); }
      } catch(e){}
    }
    var chsOf = function(course){
      var set = [];
      DATA.points.filter(function(p){ return p.course === course; }).forEach(function(p){ var c = pointChapter(p); if (set.indexOf(c) < 0) set.push(c); });
      return set;
    };
    if (st.view !== 'group' && st.view !== 'browse') st.view = 'group';
    if (st.course !== 'all' && courses.indexOf(st.course) < 0) st.course = 'all';
    if (st.chapter !== 'all' && (st.course === 'all' || chsOf(st.course).indexOf(st.chapter) < 0)) st.chapter = 'all';

    var filtered = function(){
      return DATA.points.filter(function(p){
        return (st.course === 'all' || p.course === st.course) && (st.chapter === 'all' || pointChapter(p) === st.chapter);
      });
    };
    var overviewHtml = function(){
      return '<div class="pt-ov-grid">' + courses.map(function(c){
        var cps = DATA.points.filter(function(p){ return p.course === c; });
        var expN = cps.filter(function(p){ return p.exp; }).length;
        var chN = chsOf(c).length;
        var cname = (typeof courseOf === 'function' && courseOf(c)) ? courseOf(c).name : c;
        var preview = cps.slice(0,3).map(function(p){ return p.title; }).join(' · ');
        return '<button type="button" class="pt-ov-card" data-ov-course="' + esc2(c) + '">' +
          '<div class="pt-ov-top"><span class="pt-ov-name">' + esc2(cname) + '</span><span class="pt-ov-num">' + cps.length + ' 条难点' + (expN ? ' · <b>' + expN + ' 篇精讲</b>' : '') + '</span></div>' +
          '<div class="pt-ov-pre">' + esc2(preview) + (cps.length > 3 ? ' …' : '') + '</div>' +
          '<div class="pt-ov-ft"><span>' + chN + ' 个章节</span><span class="pt-ov-go">进入本课程' + (expN ? '精讲' : '') + ' →</span></div>' +
        '</button>';
      }).join('') + '</div>' +
      '<div class="pt-ov-hint">共 ' + DATA.points.length + ' 条难点，其中 ' + DATA.points.filter(function(p){ return p.exp; }).length + ' 篇已升级为逐步精讲。点击课程卡片进入，再按章节展开；点任意条目进入独立页面。</div>';
    };
    var groupHtml = function(){
      if (st.course === 'all') return overviewHtml();
      var list = filtered();
      return courses.filter(function(c){ return st.course === 'all' || c === st.course; }).map(function(c){
        var cps = list.filter(function(p){ return p.course === c; });
        var chs = chsOf(c).filter(function(ch){ return st.chapter === 'all' || ch === st.chapter; });
        if (!chs.length) return '';
        var hasExp = cps.some(function(p){ return p.exp; });
        var cname = (typeof courseOf === 'function' && courseOf(c)) ? courseOf(c).name : c;
        return '<details class="pt-course" ' + ((st.course === c || (st.course === 'all' && hasExp)) ? 'open' : '') + '>' +
          '<summary><span>' + esc2(cname) + '</span><span class="pt-num">' + cps.length + ' 条</span></summary>' +
          chs.map(function(ch){
            var ps = cps.filter(function(p){ return pointChapter(p) === ch; });
            return '<details class="pt-chapter" ' + ((st.chapter === ch || st.focus === ch) ? 'open' : '') + '>' +
              '<summary><span>' + esc2(ch) + '</span><span class="pt-num">' + ps.length + ' 条</span></summary>' +
              '<div class="pt-bd">' + ps.map(ptRow).join('') + '</div>' +
            '</details>';
          }).join('') +
        '</details>';
      }).join('') || '<div class="empty">没有符合条件的难点条目</div>';
    };
    var browseHtml = function(){
      return courses.map(function(c){
        var cname = (typeof courseOf === 'function' && courseOf(c)) ? courseOf(c).name : c;
        var cps = DATA.points.filter(function(p){ return p.course === c; });
        var unc = cps.filter(function(p){ return pointChapter(p) === '未分类'; });
        var ckAll = (DATA.chKeys || []).filter(function(k){ return k.course === c; });
        var cobj = (DATA.courses || []).find(function(x){ return x.id === c; });
        var chNames = ckAll.length ? ckAll.map(function(k){ return k.chapter; }) : ((cobj && cobj.chapters) || []).map(function(x){ return x.name; });
        var rows = chNames.length ? chNames.map(function(ch){
          var n = cps.filter(function(p){ return pointChapter(p) === ch; }).length;
          if (!n) return '<div class="pt-bc-row dull"><span>' + esc2(ch) + '</span><span class="cnt">—</span></div>';
          return '<div class="pt-bc-row"><span>' + esc2(ch) + '</span><span class="cnt">' + n + ' 条难点</span><a class="tb" href="#/points" onclick="event.preventDefault();sessionStorage.setItem(\'ptFocus\',\'' + c + '|\' + encodeURIComponent(\'' + ch.replace(/'/g, "\\'") + '\'));nav()">定位 ›</a></div>';
        }).join('') : '<div class="pt-bc-row dull"><span>教材目录未收录，难点见分组视图</span></div>';
        return '<div class="pt-bc"><div class="pt-bc-hd"><span>' + esc2(cname) + '</span><span class="pt-num">' + cps.length + ' 条</span></div>' + rows +
          (unc.length ? '<div class="pt-bc-row"><span>未分类</span><span class="cnt">' + unc.length + ' 条难点</span><a class="tb" href="#/points" onclick="event.preventDefault();sessionStorage.setItem(\'ptFocus\',\'' + c + '|\' + encodeURIComponent(\'未分类\'));nav()">定位 ›</a></div>' : '') +
        '</div>';
      }).join('');
    };
    var render = function(){
      var chChips = st.course === 'all' ? [] : chsOf(st.course);
      root.innerHTML = '<div class="page-head"><div><h1>难点突破</h1><div class="sub">按课程 → 章节分组浏览，或按教材目录定位难点 · 点击条目进入独立页面</div></div></div>' +
        '<div class="seg sm pt-view"><button class="' + (st.view === 'group' ? 'active' : '') + '" data-v="group">分组浏览</button><button class="' + (st.view === 'browse' ? 'active' : '') + '" data-v="browse">按教材章节</button></div>' +
        '<div class="pt-cs-tab">' +
          '<a class="' + (st.course === 'all' ? 'active' : '') + '" data-c="all">全部<span class="n">' + DATA.points.length + '</span></a>' +
          courses.map(function(c){
            var name = (typeof courseOf === 'function' && courseOf(c)) ? courseOf(c).name : c;
            return '<a class="' + (st.course === c ? 'active' : '') + '" data-c="' + esc2(c) + '">' + esc2(name) + '<span class="n">' + DATA.points.filter(function(p){ return p.course === c; }).length + '</span></a>';
          }).join('') +
        '</div>' +
        (chChips.length ? '<div class="pt-cs-tab">' +
          '<a class="' + (st.chapter === 'all' ? 'active' : '') + '" data-ch="all">全部章节</a>' +
          chChips.map(function(ch){
            return '<a class="' + (st.chapter === ch ? 'active' : '') + '" data-ch="' + esc2(ch) + '">' + esc2(ch) + '<span class="n">' + DATA.points.filter(function(p){ return p.course === st.course && pointChapter(p) === ch; }).length + '</span></a>';
          }).join('') +
        '</div>' : '') +
        '<div id="ptList">' + (st.view === 'group' ? groupHtml() : browseHtml()) + '</div>';
      saveState(st);
      root.querySelectorAll('.seg button').forEach(function(b){ b.onclick = function(){ st.view = b.dataset.v; render(); }; });
      root.querySelectorAll('.pt-cs-tab a[data-c]').forEach(function(a){ a.onclick = function(){ st.course = a.dataset.c; st.chapter = 'all'; st.focus = null; render(); }; });
      root.querySelectorAll('.pt-cs-tab a[data-ch]').forEach(function(a){ a.onclick = function(){ st.chapter = a.dataset.ch; st.focus = null; render(); }; });
      root.querySelectorAll('[data-ov-course]').forEach(function(b){ b.onclick = function(){ st.course = b.dataset.ovCourse; st.chapter = 'all'; st.focus = null; render(); }; });
      root.querySelectorAll('[data-pt-open]').forEach(function(a){
        a.addEventListener('click', function(){
          saveState(st);
          try { sessionStorage.setItem('ptScrollV4', String(window.scrollY || 0)); } catch(e){}
        });
      });
    };
    render();
    if (st.focus) {
      var target = null;
      var cur = st.course;
      var fch = st.chapter;
      target = DATA.points.find(function(p){ return p.course === cur && pointChapter(p) === fch; });
      if (target) setTimeout(function(){ var el = document.getElementById('focus-' + target.id); if (el) el.scrollIntoView({ behavior:'smooth', block:'center' }); }, 150);
    } else if (restoreScroll != null) {
      setTimeout(function(){ window.scrollTo(0, restoreScroll); }, 60);
    }
  };

  /* ---------- 3. 难点详情页（#/points/<id>） ---------- */
  function renderPointDetail(root, id){
    var p = DATA.points.find(function(x){ return x.id === id; });
    if (!p) {
      root.innerHTML = '<div class="page-head"><div><h1>难点条目不存在</h1><div class="sub">未找到难点 ' + esc2(id) + '</div></div></div>' +
        '<div class="empty" style="padding:48px 20px;text-align:center"><p style="margin-bottom:18px;color:var(--text3)">该难点条目不存在或链接已失效。</p><a class="btn sm" href="#/points">← 返回难点突破</a></div>';
      return;
    }
    var c = (typeof courseOf === 'function') ? courseOf(p.course) : null;
    var cname = c ? c.name : (p.course || '');
    var ch = pointChapter(p);
    var list = DATA.points.filter(function(x){ return x.course === p.course; });
    var idx = list.findIndex(function(x){ return x.id === p.id; });
    var prev = idx > 0 ? list[idx - 1] : null;
    var next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
    var tocLinks = list.map(function(x, i){
      return '<a class="kp-toc-it' + (x.id === p.id ? ' cur' : '') + '" href="' + pointHref(x.id) + '" title="' + esc2(x.title || '') + '">' +
        '<span class="no">' + pad2(i + 1) + '</span><span class="t">' + esc2(x.title || '') + '</span></a>';
    }).join('');
    var navBtn = function(x, dir){
      if (x) {
        return '<a class="kp-nav-btn" href="' + pointHref(x.id) + '"><span class="lbl">' + (dir === 'prev' ? '← 上一个难点' : '下一个难点 →') + '</span><span class="sub">' + esc2(x.title || '') + '</span></a>';
      }
      return '<span class="kp-nav-btn disabled"><span class="lbl">' + (dir === 'prev' ? '← 上一个难点' : '下一个难点 →') + '</span><span class="sub">已是' + (dir === 'prev' ? '第一个' : '最后一个') + '</span></span>';
    };
    var courseHref = '#/points?course=' + encodeURIComponent(p.course || '');
    var chapterHref = '#/points?course=' + encodeURIComponent(p.course || '') + '&chapter=' + encodeURIComponent(ch);
    var tbBtn = (typeof pointTb === 'function') ? pointTb(p) : '';
    var card = origPtCard(p);
    var metaLine = '<span class="kp-prog">第 ' + (idx + 1) + ' / ' + list.length + ' 个</span>';
    root.innerHTML = '<div class="kp-page pt-dp">' +
      '<div class="kp-main">' +
        '<div class="kp-bc"><a href="#/points">难点突破</a><span>›</span><a href="' + courseHref + '">' + esc2(cname) + '</a><span>›</span><a href="' + chapterHref + '">' + esc2(ch) + '</a><span>›</span><b>' + esc2(p.title || '') + '</b>' + tbBtn + '</div>' +
        '<details class="kp-toc pt-dp-toc"><summary>本课程难点目录（' + list.length + '）</summary><div class="kp-toc-links">' + tocLinks + '</div></details>' +
        '<div class="pt-dp-card">' + card + '</div>' +
        '<div class="kp-nav-bar">' + navBtn(prev, 'prev') + navBtn(next, 'next') + '</div>' +
        '<a class="btn kp-back" href="#/points">← 返回难点突破</a>' +
      '</div>' +
      '<aside class="kp-side"><div class="kp-side-hd">本课程难点目录（' + list.length + '）</div><div class="kp-toc-links">' + tocLinks + '</div></aside>' +
    '</div>';
    // 在卡片头部补上“第 x / n 个”和定位信息（不改变原卡片结构）
    var expTop = root.querySelector('.pt-dp-card .pt-exp-top > div');
    if (expTop) {
      expTop.insertAdjacentHTML('beforeend', '<span class="pt-dp-idx">' + metaLine + '</span>');
    } else {
      var hd = root.querySelector('.pt-dp-card .point-card .hd');
      if (hd) hd.insertAdjacentHTML('beforeend', '<span class="pt-dp-idx">' + metaLine + '</span>');
    }
  }

  /* ---------- 4. 详情页路由分发 + 键盘左右切换 ---------- */
  window.renderPoints = (function(orig){
    return function(root){
      var r = (typeof parseHash === 'function') ? parseHash() : { a:'' };
      if (r && r.a) { renderPointDetail(root, r.a); return; }
      return orig.call(this, root);
    };
  })(window.renderPoints);

  function ptKeyNav(e){
    var r = (typeof parseHash === 'function') ? parseHash() : null;
    if (!r || r.view !== 'points' || !r.a) return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    var p = DATA.points.find(function(x){ return x.id === r.a; });
    if (!p) return;
    if (e.key === 'Escape') { location.hash = '#/points'; return; }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      var list = DATA.points.filter(function(x){ return x.course === p.course; });
      var i = list.findIndex(function(x){ return x.id === p.id; });
      var target = e.key === 'ArrowLeft' ? list[i - 1] : list[i + 1];
      if (target) location.hash = pointHref(target.id);
    }
  }
  if (!window.__ptKeyNavBound) {
    window.__ptKeyNavBound = true;
    document.addEventListener('keydown', ptKeyNav);
  }
})();
;
/* ===== points-figs-data-v6.js
   难点突破 · 配图数据（按难点 id 索引）
   每条：{ figs: [{ file, step, placement, alt, caption, source, tag, width, height }] }
   step 为 0 起始的步骤 index；placement 默认 end。
   仅使用已发表真实图片（教材原图/指南/综述/开放图库/专业图库）；不自制、不重绘、不 AI 生图。
   图片位于 assets/ptfigs/；来源与核对记录见 _points_fig_work/manifest_*.json。
*/
window.PT_FIGS = {
  "pp-hypokalemia-muscle-heart": {
    "figs": [
      {
        "file": "assets/ptfigs/hypokalemia-ecg.png",
        "step": 3,
        "placement": "end",
        "alt": "正常、低钾血症、高钾血症三种情况下心肌动作电位与心电图的对照图，低钾列可见明显 U 波、ST 段压低和 Q-U 间期延长",
        "caption": "细胞外液钾浓度对心肌动作电位和心电图的影响（原书图 7-5）：低钾时复极延缓、动作电位时程延长，心电图见 T 波低平、ST 段压低、U 波明显、Q-U 间期延长；高钾则复极加速、T 波高耸、Q-T 缩短。怎么看：先在低钾列找到 U 波，再把“复极变慢 → Q-U 延长”对应起来。",
        "source": "人卫《病理生理学》第10版 第七章 图7-5（PDF 第101页）",
        "tag": "教材原图",
        "width": 1406,
        "height": 798
      }
    ]
  },
  "acid-base": {
    "figs": [
      {
        "file": "assets/ptfigs/acid-base-ag.png",
        "step": 4,
        "placement": "end",
        "alt": "正常、高 AG 型代谢性酸中毒、正常 AG 型代谢性酸中毒三组阴阳离子柱图，显示高 AG 型 AG 色块增大，正常 AG 型 Cl− 色块升高而 AG 不变",
        "caption": "正常和代谢性酸中毒时阴离子间隙（原书图 8-5）：A 正常；B 中 HCO₃⁻ 减少、AG 块增大而 Cl⁻ 基本不变，对应高 AG 型代酸（乳酸、酮体、尿毒症等）；C 中 HCO₃⁻ 减少同时 Cl⁻ 升高、AG 不高，对应正常 AG（高氯性）代酸（腹泻、肾小管酸中毒等）。怎么看：HCO₃⁻ 下降后，缺口由 AG 增大还是 Cl⁻ 升高来补，就是分型依据。",
        "source": "人卫《病理生理学》第10版 第八章 图8-5（PDF 第121页）",
        "tag": "教材原图",
        "width": 1182,
        "height": 674
      }
    ]
  },
  "pp-hypoxia-cyanosis": {
    "figs": [
      {
        "file": "assets/ptfigs/hypoxia-odc.png",
        "step": 3,
        "placement": "end",
        "alt": "氧合血红蛋白解离曲线及影响因素图：H+、CO2、温度、2,3-DPG 升高时曲线右移、P50 升高，降低时左移",
        "caption": "氧合血红蛋白解离曲线及其影响因素（原书图 10-1）：横轴为氧分压，纵轴为氧饱和度，P₅₀ 是饱和度 50% 时的氧分压。H⁺↑（pH↓）、CO₂↑、温度↑、2,3-DPG↑ 时曲线右移、P₅₀↑，Hb 更容易释放氧；反之左移。怎么看：同一氧分压下，右移曲线的饱和度更低，说明组织更容易拿到氧。",
        "source": "人卫《病理生理学》第10版 第十章 图10-1（PDF 第148页）",
        "tag": "教材原图",
        "width": 1072,
        "height": 780
      }
    ]
  },
  "shock-stage": {
    "figs": [
      {
        "file": "assets/ptfigs/shock-microcirculation.jpg",
        "step": 1,
        "placement": "end",
        "alt": "休克各期微循环变化示意图：正常、缺血缺氧期、淤血缺氧期、衰竭期，显示前括约肌收缩或麻痹、血液淤滞、微血栓形成及各期 pH",
        "caption": "休克各期微循环变化（原书图 13-2）：A 正常；B 缺血缺氧期，前括约肌强烈收缩、真毛细血管关闭，少灌少流；C 淤血缺氧期，前括约肌因酸中毒扩张而微静脉仍收缩，灌大于流、血液淤滞；D 衰竭期，微血管麻痹扩张并出现广泛微血栓（DIC）。怎么看：盯住“前括约肌—微静脉”两端的收缩与麻痹，就能串起缺血 → 淤血 → 衰竭。",
        "source": "人卫《病理生理学》第10版 第十三章 图13-2（PDF 第184页）",
        "tag": "教材原图",
        "width": 1281,
        "height": 1522
      }
    ]
  },
  "pp-fever-setpoint": {
    "figs": [
      {
        "file": "assets/ptfigs/fever-setpoint.png",
        "step": 1,
        "placement": "end",
        "alt": "发热发病学示意图：发热激活物经 EP、血脑屏障 OVLT、POAH 使调定点上移，并引起皮肤血管收缩、散热减少和骨骼肌寒战、产热增加",
        "caption": "发热发病学示意图（原书图 11-2）：发热激活物 → 产 EP 细胞释放 EPs → 经血脑屏障 OVLT → 正调节中枢 POAH（PGE、cAMP 等）→ 调定点上移；随后皮肤血管收缩、散热↓，骨骼肌紧张寒战、产热↑，体温升高。怎么看：调定点上移后，原本 37℃ 的血液被误判成“太冷”，所以上升期会苍白、畏寒、寒战；负调节通路（AVP、α-MSH 等）负责限制体温过度升高。",
        "source": "人卫《病理生理学》第10版 第十一章 图11-2（PDF 第165页）",
        "tag": "教材原图",
        "width": 1265,
        "height": 834
      }
    ]
  },
  "biochem-map": {
    "figs": [
      {
        "file": "assets/ptfigs/biochem-map.png",
        "step": 0,
        "placement": "end",
        "alt": "糖、脂质、氨基酸代谢途径相互联系总图，蓝色方框标出葡萄糖-6-磷酸、丙酮酸、乙酰辅酶 A、草酰乙酸、α-酮戊二酸等枢纽中间物及其流向",
        "caption": "糖、脂质、氨基酸代谢途径的相互联系（原书图 12-1）：蓝框为枢纽中间物。先沿“葡萄糖 → 丙酮酸 → 乙酰 CoA → 三羧酸循环”走主线，再看旁路：甘油、乳酸和生糖氨基酸可经糖异生回到葡萄糖；脂肪酸 β-氧化生成乙酰 CoA，但乙酰 CoA 不能逆行变回丙酮酸，所以偶数碳脂肪酸不能净生成糖；磷酸戊糖途径提供核糖-5-磷酸，氨基酸经转氨、脱氨与三羧酸循环（α-酮戊二酸、草酰乙酸）相连。",
        "source": "人卫《生物化学与分子生物学》第10版 第十二章 图12-1（PDF 第260页）",
        "tag": "教材原图",
        "width": 1382,
        "height": 1307
      }
    ]
  },
  "ph-affinity-efficacy": {
    "figs": [
      {
        "file": "assets/ptfigs/affinity-potency-efficacy.jpg",
        "step": 2,
        "placement": "end",
        "alt": "四种利尿药的量效曲线：环戊噻嗪、氢氯噻嗪、氯噻嗪曲线靠左、最大效应约 150 mmol；呋塞米曲线靠右但最高效应超过 200 mmol",
        "caption": "各种利尿药的效价强度及最大效应比较（原书图 3-2）：曲线越靠左，达到同等效应所需剂量越小、效价强度越高；曲线峰顶越高，最大效应（效能）越大。呋塞米剂量较大（效价较低），但最大效应高于噻嗪类。",
        "source": "人卫《药理学》第10版 第三章 图3-2（PDF 第55页）",
        "tag": "教材原图",
        "width": 1560,
        "height": 1015
      },
      {
        "file": "assets/ptfigs/affinity-antagonism.jpg",
        "step": 3,
        "placement": "end",
        "alt": "两幅拮抗药量效曲线：A 为竞争性拮抗，曲线平行右移、最大效应不变；B 为非竞争性拮抗，曲线右移同时最大效应下降",
        "caption": "竞争性拮抗药与非竞争性拮抗药的量效曲线比较（原书图 3-6；E 为效应，[D] 为激动药浓度）：A 竞争性拮抗——曲线平行右移、最大效应不变，增加激动药浓度可克服；B 非竞争性拮抗——曲线右移同时峰顶降低，增加激动药也不能恢复原最大效应。",
        "source": "人卫《药理学》第10版 第三章 图3-6（PDF 第59页）",
        "tag": "教材原图",
        "width": 1560,
        "height": 491
      }
    ]
  },
  "ph-pk-half-life": {
    "figs": [
      {
        "file": "assets/ptfigs/pk-half-life.jpg",
        "step": 0,
        "placement": "end",
        "alt": "血药浓度随半衰期变化的双曲线：蓝色虚线“排泄”从 100% 按半衰期下降；黑色实线“蓄积”从 0 上升，约 5 个半衰期接近 100%",
        "caption": "药物的体内蓄积和排泄与消除半衰期的关系（原书图 2-6）：蓝色下降线为单次给药后的排泄，1 个半衰期约剩 50%、2 个约 25%；黑色上升线为固定间隔多次给药的蓄积，约 4～5 个半衰期接近稳态。达稳态时间只取决于半衰期，与剂量、给药间隔无关。",
        "source": "人卫《药理学》第10版 第二章 图2-6（PDF 第49页）",
        "tag": "教材原图",
        "width": 1560,
        "height": 926
      }
    ]
  },
  "ph-atropine-organophosphate": {
    "figs": [
      {
        "file": "assets/ptfigs/atropine-receptors.jpg",
        "step": 0,
        "placement": "end",
        "alt": "传出神经分类模式图：副交感神经支配心肌、平滑肌、腺体；汗腺由交感胆碱能纤维支配；神经节、肾上腺髓质和骨骼肌终板为 N 型受体",
        "caption": "传出神经分类模式图（原书图 5-2，ACh 为乙酰胆碱）：副交感节后纤维及汗腺等释放 ACh、作用于 M 受体；神经节、肾上腺髓质和骨骼肌运动终板为 N 型受体。有机磷使 ACh 堆积，同时激动 M、N 受体；阿托品只竞争性阻断 M 受体，所以能缓解腺体分泌、平滑肌痉挛、瞳孔缩小等 M 样症状，但不能解决肌颤、呼吸肌麻痹等 N 样症状，也不能复活胆碱酯酶。",
        "source": "人卫《药理学》第10版 第五章 图5-2（PDF 第72页）",
        "tag": "教材原图",
        "width": 1120,
        "height": 986
      }
    ]
  },
  "ph-nitroglycerin-angina": {
    "figs": [
      {
        "file": "assets/ptfigs/nitroglycerin-oxygen-demand.jpg",
        "step": 0,
        "placement": "end",
        "alt": "心肌耗氧与供氧因素框图：心肌收缩力、心率、心室壁张力决定耗氧；冠脉血流与动静脉氧分压差决定供氧；供需失衡导致心绞痛",
        "caption": "影响心肌耗氧量和供氧量的因素（原书图 27-1）：耗氧三要素是心肌收缩力、心率、心室壁张力（后者由左心室压力/后负荷和心室容积/前负荷决定）；供氧取决于冠脉血流与动静脉氧分压差。供需失衡即心绞痛。硝酸甘油主要靠扩静脉、降前负荷和室壁张力来减少耗氧，并扩张冠脉改善缺血区供血。",
        "source": "人卫《药理学》第10版 第二十七章 图27-1（PDF 第270页）",
        "tag": "教材原图",
        "width": 1560,
        "height": 687
      },
      {
        "file": "assets/ptfigs/nitroglycerin-no-cgmp.jpg",
        "step": 1,
        "placement": "end",
        "alt": "血管平滑肌舒缩调节及硝酸酯类作用机制图：硝酸酯类经谷胱甘肽转移酶生成 NO，激活鸟苷酸环化酶、升高 cGMP、减少细胞内钙，导致血管舒张",
        "caption": "血管平滑肌舒缩调节及硝酸酯类作用机制（原书图 27-3；* 为活性型，PDE 为磷酸二酯酶）：重点看右半——硝酸甘油释放 NO → 鸟苷酸环化酶活化 → cGMP↑ → 细胞内 Ca²⁺ 减少 → 血管平滑肌舒张；左半是与之对应的收缩通路，可一并对照钙通道阻滞药、β₂ 受体激动剂的作用环节。",
        "source": "人卫《药理学》第10版 第二十七章 图27-3（PDF 第273页）",
        "tag": "教材原图",
        "width": 1560,
        "height": 1164
      }
    ]
  },
  "ph-beta-lactam-aminoglycoside": {
    "figs": [
      {
        "file": "assets/ptfigs/abx-pkpd-medtrib.png",
        "step": 3,
        "placement": "end",
        "alt": "抗菌药物杀菌模式与PK/PD参数药时曲线：纵轴浓度、横轴时间，标出Cmax（峰浓度）、MIC虚线、T>MIC时间窗、AUC、Cmin（谷浓度）、PAE时段，以及浓度依赖性和时间依赖性两类指标。",
        "caption": "图：抗菌药物杀菌模式和PK/PD参数（瑞金医院药剂科供稿、壹生转载的教学示意图）。怎么看：先找MIC水平虚线，曲线在MIC以上的横向时间就是T>MIC；峰高Cmax与MIC之比Cmax/MIC、曲线下面积AUC/MIC主要对应浓度依赖性药物（如氨基糖苷类、氟喹诺酮类），峰越高杀菌越强；T>MIC对应时间依赖性药物（如β-内酰胺类），浓度超过MIC数倍后杀菌趋于饱和，关键是延长高于MIC的时间。蓝色PAE段为药物浓度降到MIC以下后细菌仍受抑制的抗生素后效应示意；氨基糖苷类PAE较长，配合较高Cmax/MIC，可支持日剂量一次给药，而β-内酰胺类PAE短，常需分次或延长输注。注意：PAE的精确时长需由细菌计数/杀菌曲线确定，不能只凭血药浓度曲线直接量出；具体靶值（如氨基糖苷类Cmax/MIC≥8～10、青霉素类%T>MIC约40%～50%、头孢菌素类约60%～70%）以正文和指南为准。",
        "source": "中国医学论坛报·壹生（医脉通，瑞金医院药剂科供稿）《抗菌药物：时间依赖性VS浓度依赖性｜基础知识》2023-10-01；https://apps.medtrib.cn/media/phone/post/app/2763980/92408c47-3eb3-497f-b25b-5ff558c65a9a.html",
        "tag": "网络图",
        "width": 988,
        "height": 538
      }
    ]
  },
  "lf-rf": {
    "figs": [
      {
        "file": "assets/ptfigs/hf-left-right-frontiers-zh.jpg",
        "step": 0,
        "placement": "end",
        "alt": "左右心衰体征与淤血部位对照人体图（中文译制版）：右侧心衰标注颈静脉怒张、肝大、腹水、水肿等，左侧心衰标注肺淤血、肺部异常呼吸音、呼吸困难和夜间阵发性呼吸困难等。",
        "caption": "图1 左、右心衰的常见症状与体征（Swiderski等，Frontiers in Pharmacology，2026，CC BY 4.0；中文译制版，基于原图译制）。右心衰以体循环静脉淤血为主，可见颈静脉怒张、肝大/腹水、胃肠淤血和下肢水肿；左心衰以肺循环淤血为主，可见肺淤血、肺部啰音、呼吸困难、端坐呼吸或夜间阵发性呼吸困难。压力传导链仍按正文理解：左室泵血下降使左房、肺静脉和肺毛细血管压升高；右室泵血下降使右房、上下腔静脉压升高。",
        "source": "Swiderski M, et al. Front Pharmacol. 2026;17:1756039, Figure 1（CC BY 4.0）；https://www.frontiersin.org/journals/pharmacology/articles/10.3389/fphar.2026.1756039/full；中文版：基于原图译制（图内英文已替换为中文，图形/结构未改）",
        "tag": "网络图",
        "width": 1119,
        "height": 956
      }
    ]
  },
  "mi-ecg": {
    "figs": [
      {
        "file": "assets/ptfigs/mi-leads-wall-coronary.jpg",
        "step": 0,
        "placement": "end",
        "alt": "心电图导联、心室壁与冠状动脉对应图：下壁、侧壁、前间壁、前壁、广泛前壁和后壁分别列出相关导联及RCA、LCX、LAD等供血动脉，右侧配心脏冠脉和导联向量示意图。",
        "caption": "图1-14 心电图导联与冠脉、心室壁的关系（王礼春、柳俊、陈旭秒主编《心电图轻松读》，人民卫生出版社，2020）。下壁Ⅱ、Ⅲ、aVF多对应RCA/LCX；侧壁Ⅰ、aVL、V5、V6多对应LCX/LAD；前间壁V1～V3、前壁V1～V4、广泛前壁V1～V6多对应LAD；后壁V7～V9对应LCX/RCA。若怀疑右室梗死，还需加做V3R～V5R，其中V4R最敏感；该右胸导联补充见于同书正文，本图表格未单列。",
        "source": "王礼春、柳俊、陈旭秒主编《心电图轻松读》第一章 图1-14（人民卫生出版社，2020）；https://aikan.qq.com/read/1041816718/9",
        "tag": "网络图",
        "width": 1460,
        "height": 1699
      }
    ]
  },
  "im-copd-asthma": {
    "figs": [
      {
        "file": "assets/ptfigs/copd-asthma-curve.png",
        "step": 1,
        "placement": "end",
        "alt": "正常、慢阻肺（肺气肿）与肺纤维化三种情况的流量-容积曲线：慢阻肺呼气支凹陷、峰值降低、肺容量增大，肺纤维化曲线整体缩小",
        "caption": "正常人、慢阻肺（肺气肿）和肺纤维化患者的典型流量-容积曲线（原书图 2-1-2）：阻塞性通气障碍（慢阻肺）呼气峰流量降低、呼气支凹陷、肺容量增大；限制性障碍（肺纤维化）曲线整体缩小。哮喘同属阻塞性气流受限，其“可逆性”要靠支气管舒张试验（FEV₁ 增加 ≥12% 且绝对值 ≥200 mL）或激发试验判断，本图不单独区分哮喘。",
        "source": "人卫《内科学》第10版 第二篇第一章 图2-1-2（书页15，PDF 索引45）",
        "tag": "教材原图",
        "width": 1113,
        "height": 961
      }
    ]
  },
  "im-acs-spectrum": {
    "figs": [
      {
        "file": "assets/ptfigs/acs-plaque-evolution.png",
        "step": 0,
        "placement": "end",
        "alt": "动脉粥样硬化从正常动脉、脂质条纹、斑块前期、粥样斑块到稳定与不稳定纤维粥样斑块、再到复合病变的横切面演变示意图",
        "caption": "动脉粥样硬化的发生和发展（原书图 3-4-2B）：从正常动脉、脂质条纹、斑块前期、粥样斑块，到稳定/不稳定的纤维粥样斑块，再到斑块破裂、出血、血栓形成的复合病变。薄纤维帽、大脂质池的不稳定斑块最易破裂；血栓完全闭塞可致 STEMI，非完全闭塞或微血栓更多表现为 NSTE-ACS。UA/NSTEMI/STEMI 的鉴别仍以正文表格为准。",
        "source": "人卫《内科学》第10版 第三篇第四章 图3-4-2B（书页230，PDF 索引260）",
        "tag": "教材原图",
        "width": 938,
        "height": 416
      }
    ]
  },
  "im-portal-htn": {
    "figs": [
      {
        "file": "assets/ptfigs/portal-collateral.png",
        "step": 1,
        "placement": "end",
        "alt": "门静脉高压侧支循环开放的腹部血管解剖线描图，标注门静脉、脾静脉、胃冠状静脉、脐静脉、EGV、Retzius 静脉和脾肾分流",
        "caption": "门静脉高压侧支循环开放（原书图 4-15-1，编号 1～7 对应图下原书图例）：1 门静脉；2 脾静脉；3 胃冠状静脉；4 脐静脉；5 EGV（食管胃底静脉曲张）；6 Retzius 静脉；7 脾肾分流。其中食管胃底静脉曲张破裂出血最凶险。",
        "source": "人卫《内科学》第10版 第四篇第十五章 图4-15-1（书页419，PDF 索引449）",
        "tag": "教材原图",
        "width": 913,
        "height": 1404
      }
    ]
  },
  "dx-abo-interpretation": {
    "figs": [
      {
        "file": "assets/ptfigs/abg-five-step-clear-safp2025-zh.jpg",
        "step": 4,
        "placement": "end",
        "alt": "动脉血气五步判读流程图（中文译制版）：先核对标本与临床信息并评估氧合，再看pH，随后判断PaCO₂和HCO₃⁻的原发紊乱与代偿，再计算AG及渗透压间隙、尿AG，最后用ΔGap排查混合性代谢性酸中毒。",
        "caption": "图2 动脉血气五步判读流程（中文译制版，基于原图译制；原文：A five-step approach to arterial blood gas interpretation）。读图顺序与本条目一致：先看氧合及FiO₂，再看pH和PaCO₂/HCO₃⁻，随后判断原发紊乱、呼吸/肾脏代偿，最后进入AG、渗透压间隙、尿AG和ΔGap分析。图中“高 AG”对应高AG代谢性酸中毒，“正常 AG”对应正常AG（高氯性）代谢性酸中毒；乳酸虽未单独画成框，但第4步已说明乳酸升高提示低灌注。",
        "source": "Habib T, et al. S Afr Fam Pract. 2025;67(1):a6058, Figure 2（CC BY 4.0）；https://pmc.ncbi.nlm.nih.gov/articles/PMC12067511/；中文版：基于原图译制（图内英文已替换为中文，流程结构/数值未改）",
        "tag": "网络图",
        "width": 1541,
        "height": 1944
      }
    ]
  },
  "dx-heart-murmur": {
    "figs": [
      {
        "file": "assets/ptfigs/murmur-mechanism.jpg",
        "step": 0,
        "placement": "end",
        "alt": "血流加速、器质性/相对性狭窄、器质性/相对性关闭不全、通道异常和漂浮物导致湍流漩涡的七幅机制示意图",
        "caption": "杂音的产生机制（原书图 3-5-32）：血流加速形成漩涡；瓣膜口器质性或相对性狭窄、器质性或相对性关闭不全、异常通道、心腔内漂浮物等，都可使层流变成湍流而产生杂音。",
        "source": "人卫《诊断学》第10版 图3-5-32（PDF 第177页）；本地图库 diagnostics/ch03/fig-06.jpg",
        "tag": "教材原图",
        "width": 1090,
        "height": 1005
      },
      {
        "file": "assets/ptfigs/murmur-timing.jpg",
        "step": 1,
        "placement": "end",
        "alt": "S1、S2 标记下 A 至 E 五种杂音波形：递增型、递减型、递增递减型（菱形）、连续型、一贯型",
        "caption": "心脏各类杂音示意图（原书图 3-5-33，S₁、S₂ 为心音时相）：A 递增型（如二尖瓣狭窄舒张中晚期隆隆样杂音）；B 递减型（如主动脉瓣关闭不全舒张早期叹气样杂音）；C 递增递减型/菱形（如主动脉瓣狭窄）；D 连续型（如动脉导管未闭，高峰在 S₂ 附近）；E 一贯型（如二尖瓣关闭不全全收缩期杂音）。",
        "source": "人卫《诊断学》第10版 图3-5-33（PDF 第178页）；本地图库 diagnostics/ch03/fig-83.jpg",
        "tag": "教材原图",
        "width": 852,
        "height": 932
      }
    ]
  },
  "dx-lung-sounds": {
    "figs": [
      {
        "file": "assets/ptfigs/lung-dry-rales.jpg",
        "step": 1,
        "placement": "end",
        "alt": "低调干啰音（鼾音）与高调干啰音（哨笛音）的呼吸波形及发生机制文字",
        "caption": "干啰音示意图（原书图 3-5-22 的干啰音两行）：低调干啰音（鼾音）音响亮、音调低、粗糙，多因气管或大支气管的分泌物/狭窄；高调干啰音（哨笛音）呈乐性尖声，多来自小支气管，呼气时较响亮。干啰音吸气和呼气均可听到，性质和部位易变、咳嗽后可减轻。",
        "source": "人卫《诊断学》第10版 图3-5-22（PDF 第161页）；本地图库 diagnostics/ch03/fig-81.jpg",
        "tag": "教材原图",
        "width": 1202,
        "height": 753
      },
      {
        "file": "assets/ptfigs/lung-wet-rales.jpg",
        "step": 2,
        "placement": "end",
        "alt": "粗、中、细湿啰音分别出现在吸气早、中、晚期的呼吸波形与水泡点示意",
        "caption": "湿啰音示意图（原书图 3-5-19）：粗湿啰音发生在吸气早期，响亮如水疱音；中湿啰音在吸气中期；细湿啰音在吸气晚期（吸气末最明显），音调高、稀疏不连续。粗/中/细分别对应大、中、小支气管及肺泡内的稀薄分泌物。",
        "source": "人卫《诊断学》第10版 图3-5-19（PDF 第160页）；本地图库 diagnostics/ch03/fig-18.jpg",
        "tag": "教材原图",
        "width": 1222,
        "height": 863
      }
    ]
  },
  "dx-jaundice-bilirubin-pathway": {
    "figs": [
      {
        "file": "assets/ptfigs/bilirubin-pathway.jpg",
        "step": 0,
        "placement": "end",
        "alt": "红细胞破坏生成非结合胆红素，经肝结合为结合胆红素，排入肠道形成尿胆原、粪胆原，少量经肾排出的代谢通路图",
        "caption": "正常胆红素代谢过程（原书图 1-7）：红细胞 → 血红蛋白 → 非结合胆红素（脂溶性，不能经肾小球滤过）→ 入肝与葡萄糖醛酸结合成结合胆红素 → 随胆汁入肠，经细菌作用形成尿胆原，大部分氧化为粪胆原排出，少量经肠肝循环、极少量经肾排出。注意：结合胆红素为水溶性，血中升高时可经肾排出形成尿胆红素；图中肾脏旁标注的是尿胆原。",
        "source": "人卫《诊断学》第10版 图1-7（PDF 第62页）；本地图库 diagnostics/ch01/fig-07.jpg",
        "tag": "教材原图",
        "width": 1154,
        "height": 976
      }
    ]
  },
  "pp-peritonitis-abdominal-breathing": {
    "figs": []
  },
  "im-dka-hhs": {
    "figs": [
      {
        "file": "assets/ptfigs/dka-hhs-ada2006-fig1-zh.jpg",
        "step": 2,
        "placement": "end",
        "alt": "ADA共识DKA与HHS发病机制图（中文译制版）：左侧为绝对胰岛素缺乏引起脂解、游离脂肪酸入肝、酮生成和酮症酸中毒；右侧为相对胰岛素缺乏、酮生成极少，高血糖经渗透性利尿、脱水和肾功能下降导致高渗；底部以括号标示DKA与HHS。",
        "caption": "图：DKA 与 HHS 的发病机制分水岭（ADA 2006 共识图1；中文译制版，基于原图译制）。左路：胰岛素绝对缺乏、拮抗激素增多→脂解与游离脂肪酸入肝→酮体生成、碱储备下降和酮症酸中毒；右路：仅为相对胰岛素缺乏，仍可抑制脂解与酮生成（图中标注“无或仅有微量酮体生成”），但高血糖引起糖尿、渗透性利尿、水和电解质丢失、脱水及肾功能下降，叠加饮水不足而形成高渗。底部括号说明 DKA 与 HHS 常是同一高血糖危象连续谱的两端，可混合存在。",
        "source": "Kitabchi AE, et al. Diabetes Care. 2006;29(12):2739-2745, Figure 1；https://doi.org/10.2337/dc06-9916；中文版：基于原图译制（图内英文已替换为中文，通路结构/符号未改）",
        "tag": "网络图",
        "width": 1502,
        "height": 1056
      }
    ]
  }
};

;
/* ===== points-figs-v6.js
   难点突破 · 配图渲染（2026-12-23）
   - 依赖 points-explain-v1.js 提供的 __ptExpCard 与主页面 ptCard
   - 数据来自 patch/points-figs-data-v6.js 的 window.PT_FIGS（按难点 id → 图列表）
   - 只负责把图插进对应步骤的末尾（或开头），不改 DATA.points，不改原有交互（逐步推导/全篇阅读/自测/已掌握）
   - 样式只走平台主题变量；图片置于白底相框内，浅色/深色都清晰；移动端自适应
*/
(function(){
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__ptFigsV6Loaded) return;
  window.__ptFigsV6Loaded = true;

  var CSS = `
.pt-fig{margin:14px 0 6px;padding:10px;border:1px solid var(--line);border-radius:12px;background:var(--bg2)}
.pt-fig:first-child{margin-top:4px}
.pt-fig-box{display:block;position:relative;background:#fff;border:1px solid var(--line);border-radius:9px;padding:8px;overflow:hidden;line-height:0;cursor:zoom-in;text-decoration:none}
.pt-fig-box:hover{border-color:var(--primary)}
.pt-fig-box img{display:block;width:auto;height:auto;max-width:100%;max-height:720px;margin:0 auto;border-radius:4px;background:#fff}
.pt-fig-box .pt-fig-zoom{position:absolute;right:9px;top:9px;display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:999px;background:rgba(15,23,42,.62);color:#fff;font-size:calc(11.5px * var(--fs-k));line-height:1.6;font-weight:600;letter-spacing:.02em;opacity:0;transition:opacity .15s;pointer-events:none}
.pt-fig-box:hover .pt-fig-zoom{opacity:1}
.pt-fig-cap{display:block;margin-top:9px;font-size:calc(13.4px * var(--fs-k));line-height:1.7;color:var(--text2);text-align:left}
.pt-fig-no{display:inline-block;margin-right:6px;padding:1px 7px;border-radius:6px;background:var(--primaryBg);color:var(--primary2);font-weight:800;font-size:calc(12.5px * var(--fs-k));line-height:1.6;vertical-align:1px}
.pt-fig-txt{color:var(--text2)}
.pt-fig-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:7px;font-size:calc(11.8px * var(--fs-k));line-height:1.6;color:var(--text3)}
.pt-fig-tag{display:inline-flex;align-items:center;padding:1px 8px;border-radius:999px;border:1px solid var(--line2);background:var(--panel);color:var(--text3);font-weight:700;white-space:nowrap}
.pt-fig-tag.t-teach{color:var(--primary2);background:var(--primaryBg)}
.pt-fig-tag.t-web{color:var(--cyan);background:var(--cyanBg)}
.pt-fig-tag.t-self{color:var(--orange);background:var(--panel)}
.pt-fig-src{min-width:0;overflow-wrap:anywhere}
.pt-fig-badge{display:inline-flex;align-items:center;gap:4px;font-size:calc(12px * var(--fs-k));font-weight:700;color:var(--primary2);background:var(--primaryBg);border:1px solid var(--line2);border-radius:999px;padding:2px 9px;line-height:1.5;white-space:nowrap}
.pt-fig-badge::before{content:'▣';font-size:calc(11px * var(--fs-k));line-height:1}
:root[data-theme="dark"] .pt-fig-box{background:#fff;border-color:#cbd5e1}
:root[data-theme="dark"] .pt-fig-box img{background:#fff}
:root[data-theme="dark"] .pt-fig-box .pt-fig-zoom{background:rgba(15,23,42,.72)}
.pt-fig-lb{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:18px 14px 14px;background:rgba(6,12,24,.9);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
.pt-fig-lb[hidden]{display:none}
.pt-fig-lb-img{display:block;max-width:94vw;max-height:80vh;width:auto;height:auto;object-fit:contain;background:#fff;border-radius:8px;box-shadow:0 18px 60px rgba(0,0,0,.45);cursor:default}
.pt-fig-lb-close{position:absolute;top:12px;right:14px;width:40px;height:40px;border:1px solid rgba(255,255,255,.35);border-radius:50%;background:rgba(15,23,42,.72);color:#fff;font-size:26px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
.pt-fig-lb-close:hover{background:rgba(37,99,235,.85);border-color:rgba(255,255,255,.7)}
.pt-fig-lb-bar{max-width:94vw;max-height:18vh;overflow:auto;color:#e2e8f0;font-size:calc(13px * var(--fs-k));line-height:1.65;text-align:center}
.pt-fig-lb-cap{margin-bottom:6px}
.pt-fig-lb-open{color:#93c5fd;text-decoration:underline;overflow-wrap:anywhere}
.pt-fig-lb-err{color:#fca5a5;margin-bottom:6px;word-break:break-all}
@media(max-width:700px){
  .pt-fig{padding:6px;margin:12px -2px 4px;border-radius:10px}
  .pt-fig-box{padding:4px;border-radius:8px}
  .pt-fig-cap{margin-top:8px;font-size:calc(13px * var(--fs-k));line-height:1.65}
  .pt-fig-meta{font-size:calc(11.5px * var(--fs-k))}
  .pt-fig-box .pt-fig-zoom{display:none}
  .pt-fig-lb{padding:54px 8px 10px}
  .pt-fig-lb-img{max-width:96vw;max-height:74vh}
  .pt-fig-lb-bar{max-width:96vw;max-height:22vh;font-size:calc(12.5px * var(--fs-k))}
}
@media print{
  .pt-fig{break-inside:avoid}
}
`;
  var styleEl = document.createElement('style');
  styleEl.id = 'pt-figs-v6-style';
  styleEl.textContent = CSS;
  (document.head || document.documentElement).appendChild(styleEl);

  function esc(s){
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function tagClass(t){
    if (t === '教材原图' || t === '教材改绘') return 'pt-fig-tag t-teach';
    if (t === '网络图' || t === '指南原图' || t === '综述原图' || t === '开放图库' || t === '期刊原图') return 'pt-fig-tag t-web';
    return 'pt-fig-tag';
  }
  function figUrl(file){
    // 统一把相对路径解析为绝对 URL：避免在 #/points/<id> 路由或子路径部署下解析错位；
    // 缩略图 src、放大图 data-full、a href 三处共用同一个 URL。
    try { return new URL(file, document.baseURI).href; }
    catch(e){ return file; }
  }
  function figHtml(f, n){
    var w = f.width ? ' width="' + Number(f.width) + '"' : '';
    var h = f.height ? ' height="' + Number(f.height) + '"' : '';
    var full = figUrl(f.file);
    return '<figure class="pt-fig" data-pt-fig="' + n + '">' +
      '<a class="pt-fig-box" href="' + esc(full) + '" data-full="' + esc(full) + '" target="_blank" rel="noopener" title="点击查看大图">' +
        '<img src="' + esc(full) + '" alt="' + esc(f.alt || f.caption || '') + '"' + w + h + ' loading="lazy" decoding="async">' +
        '<span class="pt-fig-zoom">查看大图 ↗</span>' +
      '</a>' +
      '<figcaption class="pt-fig-cap">' +
        '<span class="pt-fig-no">图 ' + n + '</span><span class="pt-fig-txt">' + esc(f.caption || '') + '</span>' +
        '<span class="pt-fig-meta">' +
          '<span class="' + tagClass(f.tag) + '">' + esc(f.tag || '配图') + '</span>' +
          (f.source ? '<span class="pt-fig-src">来源：' + esc(f.source) + '</span>' : '') +
        '</span>' +
      '</figcaption>' +
    '</figure>';
  }

  function inject(html, p, isExp){
    var cfg = window.PT_FIGS && window.PT_FIGS[p && p.id];
    if (!cfg || !cfg.figs || !cfg.figs.length) return html;
    var figs = cfg.figs;
    var tpl = document.createElement('template');
    tpl.innerHTML = html;
    var root = tpl.content;
    var host = null;
    if (isExp) host = root.querySelector('.pt-exp-body');
    if (!host) host = root.querySelector('.point-card .bd');
    if (!host) return html;
    var placed = 0;
    for (var i = 0; i < figs.length; i++) {
      var f = figs[i];
      var node = document.createElement('div');
      node.innerHTML = figHtml(f, placed + 1);
      var figEl = node.firstElementChild;
      var target = null;
      if (isExp) {
        var sec = root.querySelector('.pt-exp-step[data-step="' + Number(f.step || 0) + '"]');
        if (sec) target = sec.querySelector('.pt-exp-step-bd') || sec;
      } else {
        target = host;
      }
      if (!target) target = host;
      if (f.placement === 'start') target.insertBefore(figEl, target.firstChild);
      else target.appendChild(figEl);
      placed++;
    }
    if (!placed) return html;
    if (isExp) {
      var top = root.querySelector('.pt-exp-top > div');
      if (top) {
        var badge = document.createElement('span');
        badge.className = 'pt-fig-badge';
        badge.textContent = '本讲配图 ' + placed + ' 张';
        top.appendChild(badge);
      }
    }
    return tpl.innerHTML;
  }

  // 精讲卡（__ptExpCard）：在原有卡片 HTML 上插入图，保留全部 data-pt-* 交互标记
  var origExp = window.__ptExpCard;
  if (typeof origExp === 'function') {
    window.__ptExpCard = function(p){
      var html = origExp(p);
      try { return inject(html, p, true); } catch(e){ return html; }
    };
  }
  // 要点卡（ptCard）：只处理没有 exp 的要点卡；精讲卡在 ptCard → __ptExpCard 链路里已由上面注入，避免重复
  var origPt = window.ptCard;
  if (typeof origPt === 'function') {
    window.ptCard = function(p){
      var html = origPt(p);
      if (p && p.exp) return html;
      try { return inject(html, p, false); } catch(e){ return html; }
    };
  }
// ===== 页内 lightbox：点击缩略图直接在页面内放大，不再依赖新标签页/相对路径跳转 =====
  var lbEl = null, lbImg = null, lbCap = null, lbOpen = null, lbErr = null;
  function ensureLb(){
    if (lbEl) return lbEl;
    lbEl = document.createElement('div');
    lbEl.className = 'pt-fig-lb';
    lbEl.id = 'ptFigLb';
    lbEl.hidden = true;
    lbEl.setAttribute('role', 'dialog');
    lbEl.setAttribute('aria-modal', 'true');
    lbEl.setAttribute('aria-label', '查看大图');
    lbEl.innerHTML =
      '<button type="button" class="pt-fig-lb-close" aria-label="关闭大图">×</button>' +
      '<img class="pt-fig-lb-img" alt="">' +
      '<div class="pt-fig-lb-bar"><div class="pt-fig-lb-err" hidden></div><div class="pt-fig-lb-cap"></div>' +
      '<a class="pt-fig-lb-open" target="_blank" rel="noopener">在新窗口打开原图 ↗</a></div>';
    document.body.appendChild(lbEl);
    lbImg = lbEl.querySelector('.pt-fig-lb-img');
    lbCap = lbEl.querySelector('.pt-fig-lb-cap');
    lbOpen = lbEl.querySelector('.pt-fig-lb-open');
    lbErr = lbEl.querySelector('.pt-fig-lb-err');
    lbImg.addEventListener('error', function(){
      if (!lbImg.getAttribute('src')) return;
      lbErr.hidden = false;
      lbErr.textContent = '图片加载失败：' + lbImg.getAttribute('src');
    });
    lbImg.addEventListener('load', function(){ lbErr.hidden = true; lbErr.textContent = ''; });
    lbEl.addEventListener('click', function(e){
      if (e.target === lbEl || (e.target.closest && e.target.closest('.pt-fig-lb-close'))) closeLb();
    });
    return lbEl;
  }
  function closeLb(){
    if (!lbEl || lbEl.hidden) return;
    lbEl.hidden = true;
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    lbImg.removeAttribute('src');
  }
  function openLb(a){
    ensureLb();
    var url = a.getAttribute('data-full') || a.getAttribute('href') || '';
    try { url = new URL(url, document.baseURI).href; } catch(e){}
    var thumb = a.querySelector('img');
    var fig = a.closest ? a.closest('.pt-fig') : null;
    var cap = fig ? fig.querySelector('.pt-fig-cap') : null;
    lbErr.hidden = true; lbErr.textContent = '';
    lbImg.alt = (thumb && thumb.alt) || '';
    lbImg.src = url;
    lbOpen.href = url;
    lbCap.textContent = cap ? cap.textContent.replace(/\s+/g, ' ').trim() : '';
    lbEl.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
  }
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a.pt-fig-box') : null;
    if (!a) return;
    if (e.defaultPrevented) return;
    // 保留 Ctrl/⌘/Shift/中键“新标签页打开”的原生行为
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
    e.preventDefault();
    openLb(a);
  });
  document.addEventListener('keydown', function(e){
    if ((e.key === 'Escape' || e.keyCode === 27) && lbEl && !lbEl.hidden) {
      e.preventDefault();
      e.stopPropagation();
      closeLb();
    }
  }, true);
  window.addEventListener('hashchange', closeLb);
})();
;
