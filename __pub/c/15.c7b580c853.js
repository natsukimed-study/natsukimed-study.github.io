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
