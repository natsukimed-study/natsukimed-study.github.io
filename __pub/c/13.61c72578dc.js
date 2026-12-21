/* 把定制知识框架图合并进自动生成的占位 mind（`<课程id>-chN`），
   使课程总览页 / 章内页 / 导图页各渲染路径都显示同一张定制图。
   占位 mind 继承定制 mind 的 tree 与 title；章对象 ch.mind 指向占位 id；定制 mind 移除。
   可重复调用：已合并过的章会被跳过。 */
(function () {
  if (typeof DATA === 'undefined' || !DATA.minds || !DATA.courses) return;
  function merge() {
    var log = [];
    DATA.courses.forEach(function (c) {
      var re = new RegExp('^' + String(c.id).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '-ch\\d+$', 'i');
      (c.chapters || []).forEach(function (ch) {
        if (!ch || !ch.name) return;
        var ph = DATA.minds.filter(function (m) { return m.course === c.id && m.chapter === ch.name && re.test(m.id); })[0];
        var cu = DATA.minds.filter(function (m) {
          return m.course === c.id && m.chapter === ch.name && m.tree && (!ph || m.id !== ph.id);
        })[0];
        if (!ph || !cu) return;
        ph.tree = cu.tree;
        if (cu.title) ph.title = cu.title;
        if (!ph.color && cu.color) ph.color = cu.color;
        ch.mind = ph.id;
        DATA.minds = DATA.minds.filter(function (m) { return m.id !== cu.id; });
        log.push(c.id + '/' + ch.name + ' ' + cu.id + ' → ' + ph.id);
      });
    });
    window.__mindReuseResult = (window.__mindReuseResult || []).concat(log);
    try { console.log('[mindMerge] ' + log.length + ' 章已合并'); } catch (e) {}
    try {
      if (/^#\/(course|mind)/.test(location.hash || '')) window.dispatchEvent(new Event('hashchange'));
    } catch (e) {}
    return log.length;
  }
  window.__mindMerge = merge;
  merge();
  /* 补丁脚本是同步追加的，load 事件在所有脚本执行完之后才触发，
     因此在 load 时再合并一次，可自动接管之后新增的任何课程补丁。 */
  window.addEventListener('load', function () { merge(); });
})();

;
/* v912：修正神经病学框架图的挂接——mind 标题与章名不一致导致取不到 kp，
   退化为静态分支（无 data-kp、无点击）；此处按章名回写标题、清缓存并重渲染，
   同时修正第一章「供血」分支名，消除「其他要点」。仅作用于 neurology。 */
(function () {
  'use strict';
  if (window.__mindTitleFix) return;
  window.__mindTitleFix = 1;

  function baseOf(t) {
    return String(t || '').replace(/\s*[·・]\s*(知识框架|框架导图)\s*$/, '').trim();
  }

  function fix() {
    try {
      if (typeof DATA === 'undefined' || !DATA || !DATA.courses) return;
      var changed = [];
      DATA.courses.forEach(function (c) {
        if (c.id !== 'neurology') return;
        (c.chapters || []).forEach(function (ch) {
          if (!ch.mind) return;
          var m = (DATA.minds || []).filter(function (x) { return x.id === ch.mind; })[0];
          if (!m) return;
          if (baseOf(m.title) !== ch.name) {
            m.title = ch.name + ' · 知识框架';
            m.chapter = ch.name;
            changed.push(m.id);
          }
        });
      });
      (DATA.minds || []).forEach(function (m) {
        if (m.id === 'neu-ch1' && m.tree && m.tree.children) {
          m.tree.children.forEach(function (c) { if (c && c.name === '供血') c.name = '供应'; });
        }
        if (m.id === 'neu-ch2' && m.tree && m.tree.children) {
          m.tree.children.forEach(function (c) { if (c && c.name === '共济失调') c.name = '小脑'; });
        }
      });
      if (window.__v263G) {
        changed.forEach(function (id) { delete window.__v263G[id]; });
      }
      var w = document.querySelector('.course-wrap') || document.body;
      Array.prototype.forEach.call(w.querySelectorAll('.map-box'), function (box) {
        if (!box.dataset || !box.dataset.mid) return;
        if (changed.indexOf(box.dataset.mid) >= 0) { try { delete box.dataset.dxv; } catch (e) {} }
      });
      if (window.__dmDx2Sweep) window.__dmDx2Sweep();
    } catch (e) {}
  }

  [0, 200, 600, 1200, 2400, 4000, 6000, 9000].forEach(function (d) { setTimeout(fix, d); });
  window.addEventListener('hashchange', function () { setTimeout(fix, 60); setTimeout(fix, 400); });
  document.addEventListener('DOMContentLoaded', function () { setTimeout(fix, 0); });
})();

;
(function () {
  if (typeof DATA === 'undefined' || !DATA.kp || !DATA.courses) return;
  if (window.__radRestructured) return;
  var _c = DATA.courses.filter(function (x) { return x.id === 'radiology'; })[0];
  if (!_c) return;

  var CH = [
    '第一章影像诊断学总论',
    '第二章中枢神经系统',
    '第三章头颈部',
    '第四章呼吸系统',
    '第五章循环系统',
    '第六章乳腺',
    '第七章消化系统与腹膜腔',
    '第八章泌尿生殖系统与腹膜后间隙',
    '第九章骨骼与肌肉系统',
    '第十章儿科影像诊断学',
    '第十一章传染性疾病',
    '第十二章介入放射学总论',
    '第十三章血管疾病的介入治疗',
    '第十四章非血管疾病的介入治疗',
    '第十五章良性及恶性肿瘤的介入治疗'
  ];
  var GROUPS = { 0: '第一篇 影像诊断学', 11: '第二篇 介入放射学' };

  var MAP = {};
  var i, s;
  for (i = 1; i <= 8; i++) { s = (i < 10 ? '0' + i : '' + i); MAP['kp-rad-ch0-' + s] = [0, s]; MAP['kp-rad-ch1-' + s] = [1, s]; }
  for (i = 1; i <= 7; i++) { MAP['kp-rad-ch2-0' + i] = [3, '0' + i]; }
  MAP['kp-rad-ch2-08'] = [4, '01'];
  for (i = 1; i <= 6; i++) { MAP['kp-rad-ch3-0' + i] = [6, '0' + i]; }
  MAP['kp-rad-ch3-07'] = [7, '01'];
  MAP['kp-rad-ch3-08'] = [7, '02'];
  for (i = 1; i <= 8; i++) { MAP['kp-rad-ch4-0' + i] = [8, '0' + i]; }
  MAP['kp-rad-ch5-01'] = [11, '01']; MAP['kp-rad-ch5-08'] = [11, '02'];
  MAP['kp-rad-ch5-02'] = [12, '01']; MAP['kp-rad-ch5-03'] = [12, '02']; MAP['kp-rad-ch5-07'] = [12, '03'];
  MAP['kp-rad-ch5-06'] = [13, '01'];
  MAP['kp-rad-ch5-04'] = [14, '01']; MAP['kp-rad-ch5-05'] = [14, '02'];

  // 1) 迁移知识点
  Object.keys(DATA.kp).forEach(function (id) {
    if (!/^kp-rad-ch[0-5]-\d\d$/.test(id)) return;
    var m = MAP[id];
    var k = DATA.kp[id];
    if (!m) { delete DATA.kp[id]; return; }
    delete DATA.kp[id];
    var nid = 'kp-rad2-ch' + m[0] + '-' + m[1];
    k.id = nid;
    k.chapter = CH[m[0]];
    DATA.kp[nid] = k;
  });

  // 2) 迁移题目
  DATA.quiz.forEach(function (q) {
    if (!/^q-rad-ch[0-5]-\d\d$/.test(q.id)) return;
    var oldKp = (q.kpIds || [])[0];
    var m = MAP[oldKp];
    if (!m) return;
    q.kpIds = ['kp-rad2-ch' + m[0] + '-' + m[1]];
    q.chapter = CH[m[0]];
    q.id = 'q-rad2-ch' + m[0] + '-' + m[1] + '-' + q.id.slice(-2);
  });
  // 清理旧题（旧脚本重复注入的）
  DATA.quiz = DATA.quiz.filter(function (q) { return !/^q-rad-ch[0-5]-\d\d$/.test(q.id); });

  // 3) 重建章节
  var chs = [];
  for (i = 0; i < CH.length; i++) {
    if (GROUPS[i]) chs.push({ group: true, name: GROUPS[i] });
    chs.push({ name: CH[i], items: [], mind: 'radx-' + i });
  }
  _c.chapters = chs;
  var byName = {};
  chs.forEach(function (x) { if (!x.group) byName[x.name] = x; });
  Object.keys(DATA.kp).forEach(function (id) {
    var k = DATA.kp[id];
    if (k.course !== 'radiology') return;
    if (!/^kp-rad2-ch\d+-/.test(id)) return;
    var ch = byName[k.chapter];
    if (ch) ch.items.push(id);
  });
  chs.forEach(function (x) { if (x.items) x.items.sort(); });

  // 4) 清理旧框架图
  DATA.minds = DATA.minds.filter(function (m) { return !(m.course === 'radiology'); });

  window.__radRestructured = { chaps: CH.length, kp: Object.keys(DATA.kp).filter(function (k) { return k.indexOf('kp-rad2-') === 0; }).length };
})();

;
(function () {
  if (typeof DATA === 'undefined' || !DATA.minds) return;
  if (window.__rad2Mind3) return;
  var CH = '第四章呼吸系统';
  DATA.minds = DATA.minds.filter(function (m) { return m.id !== 'radx-3'; });
  DATA.minds.push({
    id: 'radx-3', course: 'radiology', chapter: CH, title: CH + ' · 知识框架',
    tree: { name: '呼吸系统', children: [
      { name: '胸部正常 X 线与 CT 表现', children: [
        { name: '胸廓', value: '肋骨走行' },
        { name: '肺野', value: '纹理分布' },
        { name: '纵隔', value: '分区划分' },
        { name: '膈肌', value: '肋膈角锐利' }
      ] },
      { name: '肺实变与磨玻璃影', children: [
        { name: '实变', value: '血管被遮蔽' },
        { name: '磨玻璃', value: '血管可见' },
        { name: '空气支气管征', value: '实变' },
        { name: '意义', value: '渗出的程度' }
      ] },
      { name: '肺结节与肿块的良恶性征象', children: [
        { name: '恶性', value: '分叶毛刺' },
        { name: '良性', value: '边缘光滑钙化' },
        { name: '胸膜凹陷', value: '恶性' },
        { name: '倍增时间', value: '生长速度' }
      ] },
      { name: '胸腔积液与气胸的影像', children: [
        { name: '积液', value: '肋膈角变钝' },
        { name: '气胸', value: '肺压缩边' },
        { name: '液气胸', value: '气液平面' },
        { name: '包裹', value: '胸膜增厚' }
      ] },
      { name: '继发型肺结核的影像分型', children: [
        { name: '浸润型', value: '上叶尖后段' },
        { name: '纤维空洞', value: '厚壁空洞' },
        { name: '结核球', value: '球形伴卫星灶' },
        { name: '多态性', value: '新旧并存' }
      ] },
      { name: '肺癌的影像表现与分型', children: [
        { name: '中央型', value: '肺门肿块' },
        { name: '周围型', value: '分叶毛刺' },
        { name: '横 S 征', value: '右上叶不张' },
        { name: '转移', value: '肺门纵隔淋巴' }
      ] },
      { name: '纵隔分区与常见纵隔肿瘤', children: [
        { name: '前纵隔', value: '胸腺瘤畸胎瘤' },
        { name: '中纵隔', value: '淋巴瘤囊肿' },
        { name: '后纵隔', value: '神经源性肿瘤' },
        { name: '定位', value: '分区缩小范围' }
      ] },
      { name: '支气管扩张症的影像表现', children: [
        { name: '轨道征', value: '柱状扩张' },
        { name: '印戒征', value: '腔径大于血管' },
        { name: '囊状', value: '葡萄串样' },
        { name: '黏液栓', value: '指套样' }
      ] }
    ] }
  });
  window.__rad2Mind3 = true;
})();

;
(function () {
  if (typeof DATA === 'undefined' || !DATA.minds) return;
  if (window.__rad2Mind4) return;
  var CH = '第五章循环系统';
  DATA.minds = DATA.minds.filter(function (m) { return m.id !== 'radx-4'; });
  DATA.minds.push({
    id: 'radx-4', course: 'radiology', chapter: CH, title: CH + ' · 知识框架',
    tree: { name: '循环系统', children: [
      { name: '心脏大血管的影像评估', children: [
        { name: '心影', value: '大小与轮廓' },
        { name: '超声', value: '结构与运动' },
        { name: 'CTA', value: '冠脉与主动脉' },
        { name: '肺血', value: '分流方向' }
      ] },
      { name: '冠心病的影像诊断', children: [
        { name: '冠脉 CTA', value: '狭窄斑块' },
        { name: '灌注', value: '缺血区' },
        { name: '延迟强化', value: '梗死范围' },
        { name: '室壁瘤', value: '膨出反常' }
      ] },
      { name: '心脏瓣膜病的影像表现', children: [
        { name: '二尖瓣狭窄', value: '左房增大淤血' },
        { name: '主动脉瓣病变', value: '左室肥厚' },
        { name: '超声', value: '瓣口面积压差' },
        { name: '赘生物', value: '心内膜炎' }
      ] },
      { name: '原发性心肌病的影像', children: [
        { name: '扩张型', value: '腔大壁薄' },
        { name: '肥厚型', value: '室间隔非对称' },
        { name: '限制型', value: '双房增大' },
        { name: 'MRI', value: '纤维化分层' }
      ] },
      { name: '先天性心脏病的影像', children: [
        { name: '房缺室缺', value: '肺血增多' },
        { name: '法洛四联症', value: '靴形心肺血少' },
        { name: '动脉导管未闭', value: '左房左室大' },
        { name: '判断', value: '肺血多少' }
      ] },
      { name: '心包病变的影像', children: [
        { name: '心包积液', value: '烧瓶状' },
        { name: '缩窄性', value: '增厚钙化' },
        { name: '心包囊肿', value: '右心膈角' },
        { name: '填塞', value: '腔静脉增宽' }
      ] },
      { name: '主动脉疾病（夹层与动脉瘤）', children: [
        { name: '夹层', value: '内膜片双腔' },
        { name: '动脉瘤', value: '局限性扩张' },
        { name: '分支', value: '脏器缺血' },
        { name: '首选', value: 'CTA' }
      ] },
      { name: '肺动脉血栓栓塞的影像', children: [
        { name: '直接', value: '充盈缺损' },
        { name: '轨道征', value: '血栓贴壁' },
        { name: '右心', value: '右室增大' },
        { name: '肺梗死', value: '楔形实变' }
      ] }
    ] }
  });
  window.__rad2Mind4 = true;
})();

;
(function () {
  if (typeof DATA === 'undefined' || !DATA.minds) return;
  if (window.__rad2Mind0) return;
  var CH = '第一章影像诊断学总论';
  DATA.minds = DATA.minds.filter(function (m) { return m.id !== 'radx-0'; });
  DATA.minds.push({
    id: 'radx-0', course: 'radiology', chapter: CH, title: CH + ' · 知识框架',
    tree: { name: '影像诊断学总论', children: [
      { name: 'X线的产生与成像特性', children: [
        { name: '穿透', value: '成像基础' },
        { name: '荧光', value: '透视' },
        { name: '感光', value: '摄影' },
        { name: '电离', value: '辐射损害' }
      ] },
      { name: 'CT 的成像原理与窗技术', children: [
        { name: 'CT 值', value: '吸收系数' },
        { name: '水', value: '0 HU' },
        { name: '窗宽', value: '显示范围' },
        { name: '窗位', value: '范围中点' }
      ] },
      { name: 'CT 的分辨力与增强扫描', children: [
        { name: '密度分辨力', value: '高' },
        { name: '空间分辨力', value: '低于平片' },
        { name: '时相', value: '动静脉延迟' },
        { name: '价值', value: '显示血供' }
      ] },
      { name: 'MRI 的成像原理与常用序列', children: [
        { name: '质子', value: '进动弛豫' },
        { name: 'T1', value: '解剖脂肪' },
        { name: 'T2', value: '水肿液体' },
        { name: 'DWI', value: '扩散受限' }
      ] },
      { name: '超声成像的特点与局限', children: [
        { name: '优势', value: '无辐射实时' },
        { name: '擅长', value: '液体实质' },
        { name: '受限', value: '气体骨骼' },
        { name: '多普勒', value: '血流' }
      ] },
      { name: '影像检查方法的选择原则', children: [
        { name: '急症外伤', value: 'X 线或 CT' },
        { name: '脑脊髓', value: 'MRI' },
        { name: '肺', value: 'X 线与 CT' },
        { name: '腹部实质', value: '超声增强 CT' }
      ] },
      { name: '对比剂的使用与不良反应处理', children: [
        { name: '轻度', value: '观察对症' },
        { name: '中度', value: '抗过敏补液' },
        { name: '重度', value: '肾上腺素' },
        { name: '预防', value: '肾功与水化' }
      ] },
      { name: '影像诊断的观察与描述方法', children: [
        { name: '定位', value: '位置大小' },
        { name: '形态', value: '边缘分叶毛刺' },
        { name: '密度', value: '钙化囊变' },
        { name: '强化', value: '均匀与否' }
      ] }
    ] }
  });
  window.__rad2Mind0 = true;
})();

;
(function () {
  if (typeof DATA === 'undefined' || !DATA.minds) return;
  if (window.__rad2Mind1) return;
  var CH = '第二章中枢神经系统';
  DATA.minds = DATA.minds.filter(function (m) { return m.id !== 'radx-1'; });
  DATA.minds.push({
    id: 'radx-1', course: 'radiology', chapter: CH, title: CH + ' · 知识框架',
    tree: { name: '中枢神经系统', children: [
      { name: '颅脑 CT 与 MRI 的正常表现', children: [
        { name: '脑实质', value: '灰白质对比' },
        { name: '脑室', value: '脑脊液信号' },
        { name: '中线', value: '居中无移位' },
        { name: '脊髓', value: 'T2 高信号' }
      ] },
      { name: '硬膜外与硬膜下血肿的鉴别', children: [
        { name: '硬膜外', value: '双凸透镜形' },
        { name: '硬膜下', value: '新月形' },
        { name: '跨颅缝', value: '硬膜下可跨' },
        { name: '合并骨折', value: '硬膜外常见' }
      ] },
      { name: '脑挫裂伤与弥漫性轴索损伤', children: [
        { name: '挫裂伤', value: '皮层混杂密度' },
        { name: '轴索损伤', value: '脑白质多发点' },
        { name: '部位', value: '胼胝体脑干' },
        { name: '临床', value: '伤后昏迷深' }
      ] },
      { name: '脑出血与脑梗死的影像鉴别', children: [
        { name: '出血', value: '高密度' },
        { name: '梗死', value: '低密度' },
        { name: '超早期', value: 'DWI 高信号' },
        { name: '范围', value: '血管分布区' }
      ] },
      { name: '颅内肿瘤的影像特征', children: [
        { name: '定位', value: '脑内脑外' },
        { name: '水肿', value: '血管源性指压' },
        { name: '强化', value: '血脑屏障破坏' },
        { name: '常见', value: '胶质瘤脑膜瘤转移' }
      ] },
      { name: '脑脓肿与颅内感染的影像', children: [
        { name: '脓肿', value: '环形强化' },
        { name: 'DWI', value: '脓腔高信号' },
        { name: '水肿', value: '周围大片' },
        { name: '鉴别', value: '转移瘤胶质瘤' }
      ] },
      { name: '椎间盘突出与脊髓损伤', children: [
        { name: '突出', value: '局限性后突' },
        { name: '压迫', value: '硬膜囊受压' },
        { name: '脊髓损伤', value: 'T2 高信号' },
        { name: '首选', value: 'MRI' }
      ] },
      { name: '中枢影像的定位与定性思路', children: [
        { name: '定位', value: '脑内脑外幕上幕下' },
        { name: '年龄', value: '儿童成人不同' },
        { name: '强化', value: '判断血供' },
        { name: '结合', value: '病史与实验室' }
      ] }
    ] }
  });
  window.__rad2Mind1 = true;
})();

;
(function () {
  if (typeof DATA === 'undefined' || !DATA.minds) return;
  if (window.__rad2Mind8) return;
  var CH = '第九章骨骼与肌肉系统';
  DATA.minds = DATA.minds.filter(function (m) { return m.id !== 'radx-8'; });
  DATA.minds.push({
    id: 'radx-8', course: 'radiology', chapter: CH, title: CH + ' · 知识框架',
    tree: { name: '骨骼与肌肉系统', children: [
      { name: '骨骼基本病变的影像表现', children: [
        { name: '骨质疏松', value: '透亮度增高' },
        { name: '骨质破坏', value: '低密度缺损' },
        { name: '骨膜反应', value: '葱皮放射状' },
        { name: '钙化', value: '高密度' }
      ] },
      { name: '骨折的影像判断与常见类型', children: [
        { name: 'Colles 骨折', value: '桡骨远端向背' },
        { name: '股骨颈骨折', value: '老年人跌倒' },
        { name: '青枝骨折', value: '儿童皮质皱褶' },
        { name: '骺离骨折', value: '儿童骺板' }
      ] },
      { name: '骨肿瘤良恶性的影像鉴别', children: [
        { name: '移行带', value: '窄良性宽恶性' },
        { name: '骨膜反应', value: '恶性明显' },
        { name: '皮质破坏', value: '恶性' },
        { name: '软组织肿块', value: '恶性' }
      ] },
      { name: '骨软骨瘤与骨巨细胞瘤', children: [
        { name: '骨软骨瘤', value: '背离关节骨性突起' },
        { name: '骨巨细胞瘤', value: '长骨骨端偏心' },
        { name: '皂泡样', value: '骨巨细胞瘤' },
        { name: '年龄', value: '青少年与中年' }
      ] },
      { name: '骨肉瘤的影像表现', children: [
        { name: '好发', value: '青少年股骨远端' },
        { name: '肿瘤骨', value: '云絮状' },
        { name: 'Codman 三角', value: '骨膜掀起' },
        { name: '日光放射', value: '针状骨膜' }
      ] },
      { name: '化脓性骨髓炎的影像', children: [
        { name: '急性', value: '软组织肿胀' },
        { name: '慢性', value: '死骨与窦道' },
        { name: '骨膜反应', value: '明显' },
        { name: '部位', value: '长骨干骺端' }
      ] },
      { name: '骨关节结核的影像', children: [
        { name: '脊柱', value: '椎间隙变窄' },
        { name: '骨质', value: '破坏为主' },
        { name: '冷脓肿', value: '椎旁梭形' },
        { name: '关节', value: '边缘侵蚀' }
      ] },
      { name: '退行性关节病与炎性关节病的鉴别', children: [
        { name: '退变', value: '关节间隙内侧变窄' },
        { name: '类风湿', value: '对称边缘侵蚀' },
        { name: '强直', value: '竹节脊柱' },
        { name: '骨质疏松', value: '炎性明显' }
      ] }
    ] }
  });
  window.__rad2Mind8 = true;
})();

;
/* 微生物库补充：按人卫《医学微生物学》第10版目录，补齐临床常见、原库缺失的细菌/病毒/真菌
   字段与既有条目保持一致；冲突 id 跳过，保留先加载者。 */
(function(){
  if(typeof DATA==='undefined'||!DATA.microbes){ console.warn('[microbes-extra] DATA.microbes 未就绪，批次未合并'); return; }
  var items={

  /* ============ 细菌（9 种） ============ */
  'staph-saprophyticus': {
    id:'staph-saprophyticus', name:'腐生葡萄球菌', en:'Staphylococcus saprophyticus', aliases:['腐生葡葡球菌'],
    category:'细菌', subcategory:'G⁺球菌', gram:'+', shape:'球菌', arrangement:'葡萄串状',
    specialStructure:['凝固酶阴性','无芽胞','无鞭毛'],
    culture:'血平板生长，多为 α 溶血或不溶血；凝固酶阴性；新生霉素耐药（与表皮葡萄球菌鉴别的要点），耐盐可在 7.5% NaCl 培养基生长',
    antigen:'细胞壁磷壁酸、荚膜多糖',
    virulence:['菌毛/黏附素：黏附泌尿道上皮细胞','溶血素与脂磷壁酸：损伤黏膜上皮','凝固酶阴性，毒力较金黄色葡萄球菌弱'],
    pathogenesis:'肠道及会阴正常菌群→青年女性性生活后上行感染膀胱→急性单纯性膀胱炎；凝固酶阴性葡萄球菌中较常见的尿路致病菌',
    diseases:[],
    transmission:'接触传播；自身菌群上行（会阴→尿道）',
    riskGroups:'育龄女性（性生活后急性膀胱炎）；留置尿路导管者',
    immunity:'无持久型特异免疫，可反复感染',
    lab:['清洁中段尿培养（菌落计数达尿路感染标准）','涂片 G⁺ 葡萄串状球菌','凝固酶试验阴性','新生霉素药敏试验（耐药提示本菌）'],
    drugs:['呋喃妥因','头孢氨苄'],
    resistance:'对青霉素多耐药；按药敏选药，避免经验性长期用药',
    prevention:['性生活后排尿','外阴清洁，避免滥用洗液','尿路器械操作规范'],
    disinfection:'对湿热及常用消毒剂敏感',
    bsl:2, tags:['G⁺球菌','凝固酶阴性','尿路感染','新生霉素耐药'], mnemonic:'',
    source:'医学微生物学（第10版）第九章 球菌——葡萄球菌属'
  , symptoms:{'local':['尿频、尿急、尿痛','下腹部不适','尿液浑浊'],'systemic':['多无发热或仅有低热'],'characteristic':['多见于育龄女性性生活后发生的急性膀胱炎','一般无明显全身毒血症状']},
    incubation:'1~3 天',
    specimen:['清洁中段尿：抗菌治疗前采集，送检尿培养+药敏'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与大肠埃希菌膀胱炎鉴别：大肠埃希菌为尿路感染最常见病原，无新生霉素耐药特点','与表皮葡萄球菌鉴别：表皮葡萄球菌多为导管相关或污染，新生霉素敏感','与真菌感染鉴别：尿沉渣见孢子/假菌丝']
  },

  'enterococcus-faecium': {
    id:'enterococcus-faecium', name:'屎肠球菌', en:'Enterococcus faecium', aliases:['肠球菌'],
    category:'细菌', subcategory:'G⁺球菌', gram:'+', shape:'球菌', arrangement:'成双或短链状',
    specialStructure:['无芽胞','部分有荚膜','青霉素结合蛋白（PBP）改变'],
    culture:'血平板 α 溶血或不溶血；6.5% NaCl 肉汤生长；胆汁七叶苷试验阳性；对头孢菌素天然耐药',
    antigen:'细胞壁多糖（血清分型）、黏附素',
    virulence:['黏附素：定植泌尿道与肠黏膜','PBP 与细胞壁结构：天然耐头孢菌素及多种β内酰胺类','生物膜形成：利于导管相关定植','部分菌株耐万古霉素（VRE）'],
    pathogenesis:'肠道正常菌群→免疫屏障破损或留置装置条件下移行→医院获得性尿路感染、腹腔盆腔感染、伤口感染、菌血症，重者心内膜炎',
    diseases:[],
    transmission:'医院内接触传播；自身肠道菌群移位',
    riskGroups:'ICU 患者、留置中心静脉导管/尿管、长期广谱抗生素、免疫低下者',
    immunity:'以黏膜屏障与固有免疫为主，无持久型特异免疫',
    lab:['血/尿/脓液培养','涂片 G⁺ 成双或短链球菌','胆汁七叶苷阳性、6.5% NaCl 生长','药敏筛查万古霉素耐药（VRE）'],
    drugs:['利奈唑胺'],
    resistance:'天然耐头孢菌素；耐万古霉素株（VRE）为医院感染防控重点，可选利奈唑胺、达托霉素等',
    prevention:['手卫生与接触隔离（VRE）','减少不必要的广谱抗生素','导管相关感染防控'],
    disinfection:'对湿热、含氯消毒剂敏感；耐干燥，环境可残存',
    bsl:2, tags:['G⁺球菌','VRE','医院感染','多重耐药'], mnemonic:'',
    source:'医学微生物学（第10版）第九章 球菌——肠球菌属'
  , symptoms:{'local':['伤口/尿路导管部位分泌物增多','尿路感染症状'],'systemic':['发热、寒战（菌血症时）','乏力、全身不适'],'characteristic':['多为医院获得性感染，常在长期住院或抗生素暴露后出现','可伴导管相关感染灶']},
    incubation:'不定（条件致病菌，与宿主因素相关）',
    specimen:['血培养：寒战高热时双瓶双侧采血','尿液/脓液/导管尖端：按感染部位采集送检'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与粪肠球菌鉴别：二者均为肠球菌，需菌种鉴定与药敏区分，屎肠球菌耐药性通常更强','与表皮葡萄球菌鉴别：凝固酶阴性、导管相关，胆汁七叶苷/耐盐试验可区分']
  },

  'proteus-mirabilis': {
    id:'proteus-mirabilis', name:'奇异变形杆菌', en:'Proteus mirabilis', aliases:['变形杆菌'],
    category:'细菌', subcategory:'G⁻杆菌', gram:'−', shape:'杆菌（多形性）', arrangement:'单个或成对，周鞭毛运动活泼',
    specialStructure:['周鞭毛','无芽胞','有菌毛'],
    culture:'血平板呈特征性迁徙生长（波纹状薄膜铺满平板）；尿素酶强阳性；硫化氢阳性；乳糖不发酵（麦康凯无色菌落）',
    antigen:'O 抗原（血清分型）、H 抗原（鞭毛）',
    virulence:['尿素酶：分解尿素产氨，使尿液碱化，促进磷酸镁铵（鸟粪石）形成','菌毛：黏附尿路上皮','溶血素与内毒素：损伤组织、诱发炎症'],
    pathogenesis:'肠道正常菌群→上行尿路感染，碱性尿诱发结石；也可致伤口感染、食物中毒，免疫低下者可菌血症',
    diseases:[],
    transmission:'粪口/接触；自身菌群上行尿路',
    riskGroups:'尿路结石、留置尿管、肠道屏障破损者',
    immunity:'无持久型特异免疫',
    lab:['尿/脓液培养','迁徙生长现象','尿素酶试验强阳性','硫化氢阳性、乳糖不发酵'],
    drugs:['氨苄西林','头孢曲松'],
    resistance:'部分产超广谱β内酰胺酶（ESBL），需按药敏选药',
    prevention:['尿路引流通畅、及时处理结石','手卫生与器械消毒','饮食卫生（食物中毒时）'],
    disinfection:'对湿热及常用消毒剂敏感',
    bsl:2, tags:['G⁻杆菌','迁徙生长','尿素酶','尿路结石'], mnemonic:'',
    source:'医学微生物学（第10版）第九章 肠杆菌科——其他菌属'
  , symptoms:{'local':['尿频尿急尿痛','下腹痛','尿液浑浊或碱性沉淀'],'systemic':['发热（上尿路感染/菌血症时）'],'characteristic':['常与尿路结石、碱性尿并存','血平板迁徙生长是鉴定标志']},
    incubation:'数小时至数日（食物中毒型较短）',
    specimen:['清洁中段尿或导尿标本：培养+药敏','伤口分泌物/可疑食物：食物中毒时送检'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与克雷伯菌鉴别：克雷伯菌无迁徙生长、尿素酶阳性但硫化氢阴性','与普通变形杆菌鉴别：本菌吲哚阴性，普通变形杆菌吲哚阳性','与泌尿系结核鉴别：慢性顽固刺激症状、晨尿找抗酸杆菌']
  },

  'salmonella-paratyphi': {
    id:'salmonella-paratyphi', name:'副伤寒沙门菌', en:'Salmonella Paratyphi', aliases:['副伤寒甲/乙/丙沙门菌'],
    category:'细菌', subcategory:'G⁻杆菌', gram:'−', shape:'杆菌', arrangement:'单个，周鞭毛',
    specialStructure:['周鞭毛','无芽胞','Vi 抗原（毒力抗原）'],
    culture:'SS/麦康凯平板形成无色透明菌落；乳糖不发酵；硫化氢多阴性或不定；需胆汁培养基促进生长',
    antigen:'O 抗原（菌体）、H 抗原（鞭毛，分型）、Vi 抗原',
    virulence:['侵袭力：侵入小肠黏膜上皮及巨噬细胞内繁殖','内毒素：致发热、全身中毒症状','Vi 抗原：抗吞噬、遮蔽 O 抗原'],
    pathogenesis:'经口摄入→小肠黏膜侵入→淋巴组织繁殖→菌血症→副伤寒（持续发热、相对缓脉、消化道症状），表现轻于典型伤寒',
    diseases:[],
    transmission:'粪-口传播：污染的水、食物、手；慢性带菌者为传染源',
    riskGroups:'饮食不洁、流行区旅居、托幼与集体食堂人群',
    immunity:'病后获得较稳固的细胞免疫与型特异体液免疫',
    lab:['血培养（早期阳性率高）','骨髓培养（阳性率高）','粪便培养（病程后期/恢复期）','肥达反应（O/H 抗体滴度动态观察）'],
    drugs:['头孢曲松','左氧氟沙星'],
    resistance:'按药敏选药；部分菌株对氯霉素、喹诺酮耐药',
    prevention:['饮水与食物卫生、粪便管理','炊食人员定期筛查带菌者','便后洗手'],
    disinfection:'60℃ 20min 可杀灭；对含氯消毒剂敏感',
    bsl:2, tags:['G⁻杆菌','肠热症','粪口传播','沙门菌'], mnemonic:'',
    source:'医学微生物学（第10版）第九章 肠杆菌科——沙门菌属'
  , symptoms:{'local':['食欲减退、腹胀、便秘或腹泻','右下腹痛'],'systemic':['持续发热（阶梯上升后稽留）','乏力、头痛','相对缓脉、脾大'],'characteristic':['起病较伤寒急、病情较轻，热程较短','玫瑰疹少见或缺如','肠出血、肠穿孔并发症少于伤寒']},
    incubation:'1~10 天（多为 3~10 天）',
    specimen:['血培养：发病早期、抗菌治疗前采集','骨髓培养：阴性疑似病例','粪便/尿培养：病程第 2 周后及恢复期','血清：双份血清肥达反应动态比较'],
    notifiable:'乙类传染病（副伤寒），发现后 24 小时内报告',
    postExposure:['密切接触者医学观察','饮食接触者必要时粪便培养筛查','不推荐常规预防性用药'],
    differential:['与伤寒沙门菌鉴别：临床与生化相近，靠血清分型/培养鉴定','与细菌性痢疾鉴别：痢疾起病急、里急后重、脓血便、粪培养志贺菌','与斑疹伤寒鉴别：有虱/蚤媒介、外斐反应阳性']
  },

  'vibrio-vulnificus': {
    id:'vibrio-vulnificus', name:'创伤弧菌', en:'Vibrio vulnificus', aliases:['海洋弧菌'],
    category:'细菌', subcategory:'G⁻杆菌', gram:'−', shape:'杆菌（直或微弯）', arrangement:'单个，极端单鞭毛',
    specialStructure:['荚膜','极端单鞭毛','无芽胞'],
    culture:'嗜盐，需在含 2%~4% NaCl 培养基生长；TCBS 平板形成绿色菌落；氧化酶阳性，发酵乳糖',
    antigen:'O 抗原、荚膜多糖',
    virulence:['溶细胞毒素（VvhA 等）：破坏细胞膜致组织坏死与溶血','荚膜：抗吞噬','铁摄取系统：在高铁负荷者致病力显著增强','多糖荚膜与生物膜'],
    pathogenesis:'生食污染贝类（牡蛎等）→原发性败血症；开放性伤口接触海水/海产品→伤口感染，迅速发展为坏死性筋膜炎；慢性肝病者病死率高',
    diseases:[],
    transmission:'经口（生海鲜）；伤口接触海水/海产品；血行',
    riskGroups:'慢性肝病（肝硬化、酒精性肝病）、血色病、免疫低下、长期嗜酒者',
    immunity:'以体液免疫与补体调理为主，抗体对荚膜型特异',
    lab:['伤口分泌物/血液培养','TCBS 平板绿色菌落','嗜盐生长、氧化酶阳性','创面组织病理与药敏'],
    drugs:['多西环素','头孢他啶'],
    resistance:'按药敏联合用药；重症须尽早外科清创',
    prevention:['不生食贝类，海产品彻底煮熟','肝病/免疫低下者避免接触海水与处理生海鲜','伤口接触海水后及时冲洗消毒'],
    disinfection:'对热敏感；淡水环境不易长期存活',
    bsl:2, tags:['G⁻杆菌','嗜盐','海产感染','坏死性筋膜炎'], mnemonic:'',
    source:'医学微生物学（第10版）第十章 弧菌属'
  , symptoms:{'local':['伤口红肿剧痛、水疱、皮肤发黑坏死','患肢进行性肿胀'],'systemic':['高热寒战、低血压休克','恶心呕吐、腹痛'],'characteristic':['有生食牡蛎等海鲜或海水伤口接触史','肝病患者可在短时间内出现原发性败血症和坏疽样改变']},
    incubation:'伤口感染数小时至 2 天；经口败血症多为 1~4 天',
    specimen:['伤口分泌物：深部组织取材（避免表面污染）','血培养：寒战高热时双侧双瓶','可疑食物/海水：流行病学调查送检'],
    notifiable:'非法定（按突发感染事件处置）',
    postExposure:[],
    differential:['与产气荚膜梭菌肌坏死鉴别：后者有外伤/产气、肌肉坏死，涂片见 G⁺ 粗大梭菌','与普通蜂窝织炎鉴别：进展快、全身中毒重、有海产接触史','与铜绿假单胞菌感染鉴别：培养氧化酶/嗜盐与菌落颜色区分']
  },

  'bacteroides-fragilis': {
    id:'bacteroides-fragilis', name:'脆弱拟杆菌', en:'Bacteroides fragilis', aliases:['类杆菌'],
    category:'细菌', subcategory:'厌氧菌', gram:'−', shape:'杆菌（多形性球杆状）', arrangement:'单个或成对',
    specialStructure:['无芽胞','无鞭毛','多糖荚膜'],
    culture:'厌氧血平板生长；耐 20% 胆汁；触酶阳性；胆汁七叶苷阳性；结肠正常厌氧菌群',
    antigen:'荚膜多糖（致病与脓肿形成关键）、LPS',
    virulence:['荚膜：抗吞噬并诱发脓肿包膜形成','内毒素（LPS）：毒性较肠杆菌科弱','蛋白酶、神经氨酸酶：降解组织成分','与需氧菌混合感染协同致病'],
    pathogenesis:'结肠正常菌群；肠壁屏障破损（穿孔、手术、炎症）后逸出→腹腔/盆腔脓肿、肝脓肿、败血症；常与大肠埃希菌等混合感染',
    diseases:[],
    transmission:'以内源性感染为主（自身菌群移位）；术后污染',
    riskGroups:'腹部外伤/手术、消化道穿孔、盆腔感染、免疫低下者',
    immunity:'以吞噬与补体调理为主，无持久型特异免疫',
    lab:['脓液/腹水厌氧培养','涂片 G⁻ 多形性短杆菌','胆汁耐受与生化鉴定','脓液常有恶臭'],
    drugs:['甲硝唑'],
    resistance:'部分菌株产 β 内酰胺酶；克林霉素耐药株增多，按药敏选药',
    prevention:['腹部手术规范无菌操作','及时处理消化道穿孔','腹腔引流充分'],
    disinfection:'对氧敏感，体外存活力弱；对热与消毒剂敏感',
    bsl:2, tags:['厌氧菌','无芽胞','腹腔脓肿','内源性感染'], mnemonic:'',
    source:'医学微生物学（第10版）第十二章 厌氧性细菌——无芽胞厌氧菌'
  , symptoms:{'local':['腹痛、腹胀、局部压痛反跳痛','盆腔/附件区压痛'],'systemic':['发热、寒战','乏力、食欲差'],'characteristic':['脓液或引流液常有恶臭','多为腹腔/盆腔混合感染，单纯培养阳性需结合部位判断']},
    incubation:'不定（多在屏障破损后数日内出现）',
    specimen:['脓肿脓液：严格厌氧容器送检，避免空气暴露','腹水/腹腔引流液：厌氧培养+需氧培养同时送检'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与大肠埃希菌腹腔感染鉴别：需氧菌为主、无恶臭；厌氧菌培养阳性支持本菌','与结核性腹膜炎鉴别：慢性病程、腹水淋巴细胞为主、找抗酸杆菌','与放线菌病鉴别：脓液见硫磺样颗粒、革兰阳性分枝菌丝']
  },

  'listeria-monocytogenes': {
    id:'listeria-monocytogenes', name:'单核细胞增生李斯特菌', en:'Listeria monocytogenes', aliases:['李斯特菌'],
    category:'细菌', subcategory:'G⁺杆菌', gram:'+', shape:'短杆菌', arrangement:'成对或短链状',
    specialStructure:['周鞭毛（20~25℃ 动力活泼，37℃ 减弱）','无芽胞','内吞逃逸相关蛋白'],
    culture:'血平板见狭窄 β 溶血环；4℃ 可冷增菌；触酶阳性；发酵葡萄糖；伞状动力',
    antigen:'菌体 O 抗原与鞭毛 H 抗原（分型）；内化素、李斯特溶素 O',
    virulence:['李斯特溶素 O（LLO）：裂解吞噬体膜，使细菌逸入胞质','内化素：侵袭上皮细胞与肝细胞','ActA 蛋白：介导胞内肌动蛋白运动与细胞间播散','胞内寄生，逃避体液免疫'],
    pathogenesis:'经口摄入冷藏即食食品/生乳/软奶酪→小肠侵袭→血行播散→穿过胎盘或血脑屏障；孕妇可致流产/早产，新生儿败血症脑膜炎，成人脑膜炎/败血症',
    diseases:[],
    transmission:'食源性（冷藏熟食、乳制品、生肉蔬菜）；母婴垂直传播；接触感染动物',
    riskGroups:'孕妇、新生儿、老年人、肿瘤化疗/免疫抑制、器官移植者',
    immunity:'以细胞免疫（巨噬细胞、T 细胞）为主要防线；体液免疫作用有限',
    lab:['血/脑脊液/胎便/新生儿咽拭子培养','冷增菌培养','涂片 G⁺ 短小杆菌','分子鉴定与血清分型'],
    drugs:['氨苄西林','庆大霉素'],
    resistance:'对头孢菌素天然耐药；重症联合用药，按药敏调整',
    prevention:['孕妇与免疫低下者避免生乳、软奶酪、未彻底加热的冷藏熟食','冰箱生熟分开、定期清洁','食物彻底加热'],
    disinfection:'耐冷（冰箱内可繁殖），对热敏感；60℃ 以上可灭活',
    bsl:2, tags:['G⁺杆菌','胞内寄生','食源性','母婴传播'], mnemonic:'',
    source:'医学微生物学（第10版）第十六章 其他细菌——李斯特菌属'
  , symptoms:{'local':['孕期：类似流感样不适、腰痛'],'systemic':['发热、寒战、肌痛','新生儿：拒奶、嗜睡、惊厥','成人：头痛颈强、意识改变（脑膜炎）'],'characteristic':['孕妇感染可表现较轻但可致流产、死胎、早产','4℃ 冰箱内仍能繁殖，是冷藏食品相关病原菌的代表','胞内寄生，头孢无效']},
    incubation:'30 天内（多为 1~3 周）',
    specimen:['血培养：疑似败血症/脑膜炎时','脑脊液：脑膜炎送检培养与涂片','胎盘、羊水、新生儿分泌物：母婴传播病例','可疑食物：流行病学调查培养'],
    notifiable:'非法定（食物中毒按事件报告）',
    postExposure:['孕妇暴露后出现发热等症状及时就诊评估','新生儿出生后密切观察'],
    differential:['与沙门菌胃肠炎鉴别：沙门菌以腹泻为主、较少累及中枢与胎盘','与脑膜炎奈瑟菌鉴别：流脑起病急、皮肤瘀点、脑脊液涂片 G⁻ 双球菌','与弓形虫/巨细胞病毒宫内感染鉴别：病原学与血清学区分']
  },

  'mycoplasma-hominis': {
    id:'mycoplasma-hominis', name:'人型支原体', en:'Mycoplasma hominis', aliases:[],
    category:'细菌', subcategory:'支原体', gram:'—', shape:'多形性（球形/杆形/丝状）', arrangement:'单个或成丛',
    specialStructure:['无细胞壁','含胆固醇的细胞膜','顶端黏附结构','不能合成肽聚糖'],
    culture:'含胆固醇与精氨酸的支原体培养基；生长较慢；尿素酶阴性（与解脲脲原体鉴别），精氨酸水解阳性',
    antigen:'细胞膜脂蛋白（血清分型）',
    virulence:['顶端结构黏附泌尿生殖道上皮','代谢产物与酶类损伤黏膜上皮','过氧化氢/超氧化物损伤宿主细胞','干扰受精与胚胎着床'],
    pathogenesis:'泌尿生殖道定植；上行引起宫颈炎、盆腔炎、产后感染与产后发热；免疫低下者偶可致产后败血症、关节感染',
    diseases:[],
    transmission:'性接触传播；分娩时垂直传播；医源性接触',
    riskGroups:'性活跃人群、产后/流产后女性、免疫低下者',
    immunity:'黏膜局部 SIgA 与细胞免疫；无持久型特异免疫',
    lab:['核酸扩增试验（首选，灵敏度高）','支原体培养（精氨酸水解阳性）','血清学抗体辅助'],
    drugs:['多西环素','克林霉素'],
    resistance:'因无细胞壁，对青霉素、头孢等β内酰胺类天然耐药；按药敏选药',
    prevention:['安全性行为','产后与流产后卫生护理','性伴同治'],
    disinfection:'对干燥、热及常用消毒剂敏感；体外抵抗力弱',
    bsl:2, tags:['支原体','泌尿生殖道','无细胞壁','盆腔炎'], mnemonic:'',
    source:'医学微生物学（第10版）第十八章 支原体——主要致病性支原体'
  , symptoms:{'local':['女性：宫颈炎、宫颈充血、分泌物增多','盆腔炎时下腹痛、附件区压痛','男性多为隐性定植或轻微尿道炎'],'systemic':['产后发热、乏力','偶见产后败血症'],'characteristic':['症状常与衣原体、脲原体感染混合存在','无细胞壁，β内酰胺类治疗无效']},
    incubation:'1~3 周（不定）',
    specimen:['宫颈/尿道拭子：取材上皮细胞，置支原体保存液','产后血液：疑似败血症时培养/核酸'],
    notifiable:'非法定',
    postExposure:['性伴侣同治与复查','孕期感染需产科与感染科评估'],
    differential:['与沙眼衣原体泌尿生殖道感染鉴别：症状相近，靠核酸扩增分型区分','与解脲脲原体鉴别：脲原体尿素酶阳性、培养分解尿素','与淋病奈瑟菌鉴别：涂片见 G⁻ 双球菌、脓性分泌物']
  },

  'stenotrophomonas-maltophilia': {
    id:'stenotrophomonas-maltophilia', name:'嗜麦芽窄食单胞菌', en:'Stenotrophomonas maltophilia', aliases:['嗜麦芽假单胞菌'],
    category:'细菌', subcategory:'G⁻杆菌', gram:'−', shape:'杆菌', arrangement:'单个，极生多根鞭毛',
    specialStructure:['无芽胞','菌毛','可形成生物膜'],
    culture:'血平板/麦康凯平板生长，产不扩散的淡黄或灰绿色色素；氧化酶阴性；赖氨酸脱羧酶阳性；液化明胶',
    antigen:'外膜蛋白、脂多糖',
    virulence:['黏附素与菌毛：定植导管与呼吸道黏膜','蛋白酶、弹性蛋白酶：降解组织与蛋白','生物膜：抵抗抗生素与吞噬','多重耐药外排系统'],
    pathogenesis:'条件致病，医院获得性感染：呼吸机相关性肺炎、导管相关菌血症、伤口与泌尿道感染；常出现于长期使用碳青霉烯类之后',
    diseases:[],
    transmission:'医院环境（水、管路、器械）与接触传播；患者自身定植',
    riskGroups:'ICU、机械通气、留置中心静脉导管、长期广谱抗生素（尤其碳青霉烯）、免疫低下者',
    immunity:'固有免疫为主；无持久型特异免疫',
    lab:['痰/血/脓液培养','氧化酶阴性、赖氨酸脱羧酶阳性等生化鉴定','药敏试验（含复方磺胺甲噁唑）'],
    drugs:['复方磺胺甲噁唑'],
    resistance:'天然耐碳青霉烯类及多数β内酰胺类；可选复方磺胺甲噁唑、替卡西林-克拉维酸、左氧氟沙星等，须按药敏',
    prevention:['手卫生与器械消毒','减少不必要的广谱抗生素与留置导管','呼吸机与导管相关感染集束化防控'],
    disinfection:'对含氯消毒剂与湿热敏感；水体环境中可长期残存',
    bsl:2, tags:['G⁻杆菌','医院感染','多重耐药','条件致病'], mnemonic:'',
    source:'医学微生物学（第10版）第十六章 其他细菌——窄食单胞菌属'
  , symptoms:{'local':['肺部感染：咳痰、呼吸困难加重','导管部位红肿渗液'],'systemic':['发热、寒战（菌血症时）','意识改变（重症）'],'characteristic':['几乎均为医院获得性、多重耐药背景下出现','长期碳青霉烯暴露后需警惕本菌定植与感染']},
    incubation:'不定（条件致病菌）',
    specimen:['合格痰标本或支气管吸引物：肺部感染','血培养：菌血症时双侧双瓶','导管尖端：疑似导管相关感染时'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与铜绿假单胞菌鉴别：铜绿氧化酶阳性、产蓝绿色素、有荧光素；本菌氧化酶阴性','与鲍曼不动杆菌鉴别：不动杆菌氧化酶阴性但无动力，生化与药敏谱不同','定植与感染需结合临床（体温、脓痰、影像与白细胞）判断']
  },

  /* ============ 病毒（8 种） ============ */
  'rhinovirus': {
    id:'rhinovirus', name:'鼻病毒', en:'Rhinovirus', aliases:['人鼻病毒'],
    category:'病毒', subcategory:'RNA病毒', gram:'—', shape:'二十面体球形病毒', arrangement:'无包膜、单股正链 RNA',
    specialStructure:['无包膜','小 RNA 病毒科','100 多个血清型'],
    culture:'人胚肾或二倍体细胞培养；不耐酸，pH 3~5 即失活',
    antigen:'衣壳蛋白 VP1~VP4（型别多，交叉免疫弱）',
    virulence:['结合细胞间黏附分子 ICAM-1 吸附呼吸道上皮','蛋白酶切割衣壳完成脱壳','诱导上皮炎症与黏液分泌'],
    pathogenesis:'上呼吸道定植→鼻、咽上皮细胞损伤与炎症反应→普通感冒；可诱发哮喘、慢性支气管炎急性加重',
    diseases:[],
    transmission:'飞沫传播；手接触污染物后触摸鼻/眼',
    riskGroups:'儿童、托幼/学校集体环境、过敏体质者',
    immunity:'型别众多，型别特异中和抗体，无交叉持久免疫，一生可反复感冒',
    lab:['鼻咽拭子 RT-PCR（临床常用）','病毒分离（科研/鉴别）'],
    drugs:[],
    resistance:'对酸不耐受；对热、干燥及常用消毒剂较敏感',
    prevention:['手卫生、避免揉鼻揉眼','感冒季节少去密闭拥挤场所','居室通风'],
    disinfection:'56℃ 30min 灭活；乙醇、含氯消毒剂可杀灭',
    bsl:2, tags:['RNA病毒','普通感冒','小RNA病毒科','上呼吸道'], mnemonic:'',
    source:'医学微生物学（第10版）第二十五章 呼吸道病毒——其他呼吸道病毒'
  , symptoms:{'local':['鼻塞、流清水涕、喷嚏','咽部不适、轻微咳嗽'],'systemic':['多无发热或低热','乏力较轻'],'characteristic':['以鼻卡他症状为主，全身症状轻','起病急、病程约 1 周，咳嗽可迁延']},
    incubation:'1~2 天（多为 24~48 小时）',
    specimen:['鼻咽拭子：发病早期采集，置病毒保存液送检 PCR'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与流感病毒鉴别：流感高热、全身肌痛显著，鼻病毒以鼻塞流涕为主','与过敏性鼻炎鉴别：无发热、反复阵发性喷嚏清水涕、嗜酸粒细胞与过敏原阳性','与新冠/呼吸道合胞病毒鉴别：病原学核酸检测区分']
  },

  'parainfluenza-virus': {
    id:'parainfluenza-virus', name:'副流感病毒', en:'Parainfluenza virus', aliases:['副黏病毒'],
    category:'病毒', subcategory:'RNA病毒', gram:'—', shape:'球形有包膜病毒', arrangement:'有包膜、单股负链不分节段 RNA',
    specialStructure:['包膜 HN 糖蛋白（血凝/神经氨酸酶）','F 融合蛋白','副黏病毒科'],
    culture:'原代猴肾或 LLC-MK2 等细胞培养；可致血细胞吸附',
    antigen:'HN 蛋白与 F 蛋白（分型依据）',
    virulence:['F 蛋白：融合病毒包膜与细胞膜，并促成细胞融合（合胞体）','HN 蛋白：吸附唾液酸受体、促病毒释放','上皮细胞坏死脱落与气道炎症'],
    pathogenesis:'婴幼儿呼吸道感染：喉气管支气管炎（哮吼，犬吠样咳嗽、吸气性喘鸣）、毛细支气管炎、肺炎；成人多为上呼吸道感染',
    diseases:[],
    transmission:'飞沫与密切接触传播',
    riskGroups:'6 个月~3 岁婴幼儿；免疫低下者重症风险高',
    immunity:'黏膜 SIgA 与中和抗体；型别间交叉保护弱，可再感染',
    lab:['鼻咽拭子 RT-PCR','病毒抗原快速检测','病毒分离（细胞培养）'],
    drugs:[],
    resistance:'对热、干燥及常用消毒剂敏感；包膜病毒对脂溶剂敏感',
    prevention:['婴幼儿避免接触呼吸道感染者','手卫生与通风','重症哮吼及时就医'],
    disinfection:'56℃ 30min 灭活；乙醇、含氯消毒剂有效',
    bsl:2, tags:['RNA病毒','副黏病毒','婴幼儿','哮吼'], mnemonic:'',
    source:'医学微生物学（第10版）第二十五章 呼吸道病毒——副黏病毒'
  , symptoms:{'local':['犬吠样咳嗽、声音嘶哑','吸气性喘鸣、三凹征','鼻塞流涕'],'systemic':['低热或中度发热','喂养困难、烦躁（婴幼儿）'],'characteristic':['婴幼儿哮吼为特征表现（喉气管支气管炎）','重症可出现吸气性呼吸困难与喉梗阻']},
    incubation:'2~6 天',    specimen:['鼻咽拭子：发病早期采集，PCR/抗原检测'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与呼吸道合胞病毒毛细支气管炎鉴别：RSV 以喘息、喘憋为主，听诊细湿啰音/哮鸣音，病原学区分','与白喉鉴别：白喉假膜坚韧、全身中毒重，涂片见 G⁺ 棒状杆菌','与会厌炎鉴别：会厌炎流涎、吞咽困难、体位前倾，需紧急气道处理']
  },

  'astrovirus': {
    id:'astrovirus', name:'星状病毒', en:'Astrovirus', aliases:[],
    category:'病毒', subcategory:'RNA病毒', gram:'—', shape:'球形无包膜病毒', arrangement:'无包膜、单股正链 RNA',
    specialStructure:['电镜下衣壳表面呈五星/六角星状','星状病毒科'],
    culture:'人胚肾/二倍体细胞培养（部分毒株需传代适应）',
    antigen:'衣壳蛋白（血清型分型）',
    virulence:['衣壳蛋白结合肠道上皮受体','上皮细胞损伤致吸收障碍与分泌性腹泻'],
    pathogenesis:'粪-口途径进入小肠→小肠绒毛上皮损伤→渗透性与分泌性腹泻；多见于婴幼儿及免疫低下者',
    diseases:[],
    transmission:'粪-口传播；污染食物、水及密切接触',
    riskGroups:'婴幼儿、养老院人群、免疫低下者',
    immunity:'型特异抗体与黏膜免疫；可再感染',
    lab:['粪便 RNA 检测（首选）','粪便抗原检测','电镜观察星状颗粒'],
    drugs:[],
    resistance:'对外界环境抵抗力较强，耐酸耐脂溶剂；对热与含氯消毒剂敏感',
    prevention:['手卫生与粪便管理','食物、饮水煮熟煮沸','托幼机构暴发时隔离消毒'],
    disinfection:'煮沸与含氯消毒剂可灭活',
    bsl:2, tags:['RNA病毒','婴幼儿腹泻','粪口传播'], mnemonic:'',
    source:'医学微生物学（第10版）第二十七章 急性胃肠炎病毒'
  , symptoms:{'local':['腹泻（水样便）','恶心、呕吐、腹痛'],'systemic':['低热或无发热','脱水（重者）'],'characteristic':['临床表现与轮状病毒、诺如病毒相近，多为自限性','婴幼儿秋冬季腹泻病原之一']},
    incubation:'1~4 天',
    specimen:['发病早期粪便标本：送检核酸/抗原检测'],
    notifiable:'非法定（暴发疫情按突发公共卫生事件管理）',
    postExposure:[],
    differential:['与轮状病毒鉴别：轮状病毒腹泻量更大、常伴发热呕吐，电泳图谱/核酸区分','与诺如病毒鉴别：诺如呕吐更突出、暴发于聚餐与机构，核酸区分','与细菌性肠炎鉴别：脓血便、便白细胞/培养阳性支持细菌']
  },

  'tse-virus': {
    id:'tse-virus', name:'森林脑炎病毒', en:'Tick-borne encephalitis virus', aliases:['蜱传脑炎病毒','俄罗斯春夏脑炎病毒'],
    category:'病毒', subcategory:'RNA病毒', gram:'—', shape:'球形有包膜病毒', arrangement:'有包膜、单股正链 RNA，黄病毒科',
    specialStructure:['包膜糖蛋白 E 蛋白','二十面体核衣壳'],
    culture:'鸡胚、乳鼠及细胞培养；凝集素结合试验辅助鉴定',
    antigen:'E 蛋白（中和抗体与分型依据）、prM 蛋白',
    virulence:['E 蛋白吸附并侵入神经组织','在单核-吞噬细胞与神经细胞内复制','诱发中枢神经系统炎症与神经损伤'],
    pathogenesis:'硬蜱叮咬后病毒血症→侵入中枢神经系统→脑膜脑炎；可遗留瘫痪、失语等神经系统后遗症，亦可经生羊奶等消化道感染',
    diseases:[],
    transmission:'硬蜱（全沟硬蜱等）叮咬为主；少数经饮用未消毒羊奶；人传人罕见',
    riskGroups:'林区作业者、徒步露营者；春夏蜱活动季节；未接种疫苗人群',
    immunity:'感染后获得持久型特异中和抗体；疫苗可预防',
    lab:['血清/脑脊液特异性 IgM 与中和抗体','脑脊液病毒核酸检测','流行病学蜱咬史与林区旅居史'],
    drugs:[],
    resistance:'对热、消毒剂及脂溶剂敏感；不耐酸',
    prevention:['林区接种森林脑炎疫苗','蜱暴露后检查并正确取除蜱','穿长袖长裤、驱虫剂','不饮用生羊奶'],
    disinfection:'56℃ 30min 灭活；乙醇、含氯消毒剂有效',
    bsl:3, tags:['RNA病毒','虫媒','蜱传','脑炎'], mnemonic:'',
    source:'医学微生物学（第10版）第二十九章 虫媒病毒'
  , symptoms:{'local':['蜱咬部位可无明显痕迹'],'systemic':['高热、头痛、肌痛、乏力','恶心呕吐、意识障碍','颈强直、震颤、瘫痪（神经系统受累）'],'characteristic':['有林区蜱咬史或春夏发病','双峰热：初起病毒血症期，缓解后再次发热进入脑炎期','后遗症相对多见']},
    incubation:'7~14 天（范围 4~28 天）',
    specimen:['急性期血清与恢复期双份血清查抗体','脑脊液：脑炎期送检核酸与常规','蜱虫：如可获得送鉴定'],
    notifiable:'非法定乙类管理参照（按地方传染病防控要求报告）',
    postExposure:['蜱叮咬后尽快完整取除、局部消毒','高风险暴露后就医评估是否需特异性预防','进入流行区前完成疫苗接种'],
    differential:['与流行性乙型脑炎鉴别：乙脑由库蚊传播、夏秋季、儿童多见，血清学与媒介区分','与新疆出血热/发热伴血小板减少综合征鉴别：后者有血小板与白细胞减少、出血倾向','与化脓性脑膜炎鉴别：脑脊液中性粒细胞为主、细菌培养阳性']
  },

  'sftsv': {
    id:'sftsv', name:'发热伴血小板减少综合征病毒', en:'Severe fever with thrombocytopenia syndrome virus', aliases:['SFTSV','新型布尼亚病毒'],
    category:'病毒', subcategory:'RNA病毒', gram:'—', shape:'球形有包膜病毒', arrangement:'有包膜、分节段单股负链 RNA',
    specialStructure:['布尼亚病毒目白纤病毒科','三节段基因组（L/M/S）'],
    culture:'分离培养困难，临床以核酸与抗体检测为主',
    antigen:'包膜糖蛋白（Gn/Gc）、核蛋白',
    virulence:['病毒感染单核-吞噬细胞与血管内皮细胞','抑制天然免疫应答','致血小板消耗、白细胞减少与血管渗漏'],
    pathogenesis:'蜱叮咬后病毒血症→发热、血小板与白细胞减少、消化道症状；重症出现多器官功能衰竭、出血；接触患者血液/分泌物可发生人传人',
    diseases:[],
    transmission:'长角血蜱等蜱叮咬为主；接触确诊患者血液、体液及分泌物可继发人传人',
    riskGroups:'丘陵山区农民、采茶/放牧人员；春夏季节；老年与基础病者重症风险高',
    immunity:'感染后特异性抗体形成；再次感染少见',
    lab:['血清/血标本病毒核酸检测（确诊）','血常规：血小板、白细胞进行性下降','肝酶、肌酶升高；凝血功能异常'],
    drugs:[],
    resistance:'对热、脂溶剂及常用消毒剂敏感',
    prevention:['蜱暴露后检查取蜱、穿防护服','接触患者血液体液须戴手套做好防护','流行区避免蜱孳生环境久坐'],
    disinfection:'含氯消毒剂可灭活患者血液污染物品；规范医疗废物处理',
    bsl:3, tags:['RNA病毒','蜱传','发热血小板减少','人传人'], mnemonic:'',
    source:'医学微生物学（第10版）第二十九章 虫媒病毒'
  , symptoms:{'local':['多无局部皮损'],'systemic':['高热、乏力、头痛肌肉酸痛','恶心呕吐、腹泻等消化道症状','皮肤瘀点瘀斑、牙龈出血等出血表现','重症：意识障碍、多器官衰竭'],'characteristic':['发热同时伴血小板和白细胞减少是核心线索','可有明确蜱咬史或丘陵山区暴露史','二代病例可因接触患者血液发生']},
    incubation:'5~15 天',
    specimen:['急性期血标本：核酸检测（尽早采样）','双份血清：恢复期抗体对比','血常规与凝血、肝肾功能动态监测'],
    notifiable:'国家监测传染病（按当地规定报告）',
    postExposure:['密切接触患者血液体液者医学观察','出现发热等症状及时查血与核酸'],
    differential:['与登革热鉴别：登革热有伊蚊传播、皮疹明显、骨头痛，无多器官衰竭样表现','与血小板减少性紫癜鉴别：无发热与流行病学史，血小板减少为原发免疫性','与流行性出血热（汉坦病毒）鉴别：有鼠类接触、肾损害突出、尿蛋白明显']
  },

  'hhv-6': {
    id:'hhv-6', name:'人疱疹病毒6型', en:'Human herpesvirus 6 (HHV-6)', aliases:['疱疹病毒6型'],
    category:'病毒', subcategory:'DNA病毒', gram:'—', shape:'球形有包膜病毒', arrangement:'有包膜、双链线性 DNA',
    specialStructure:['疱疹病毒科','包膜糖蛋白','分 HHV-6A 与 HHV-6B 两型（B型主要致病）'],
    culture:'外周血单核细胞培养；可致细胞融合',
    antigen:'包膜糖蛋白与核衣壳蛋白',
    virulence:['吸附并感染 CD4⁺ T 淋巴细胞及神经胶质细胞','包膜蛋白介导细胞融合','终身潜伏于单核-吞噬细胞与唾液腺'],
    pathogenesis:'原发感染多见于 6~18 月龄婴儿→幼儿急疹（高热数日后热退疹出）；病毒终身潜伏；免疫抑制/移植状态下再激活可致脑炎、骨髓抑制、皮疹',
    diseases:[],
    transmission:'唾液传播（家庭密切接触）；少数垂直传播',
    riskGroups:'6~18 个月婴儿；造血干细胞/器官移植及免疫低下者',
    immunity:'原发感染后获得终身潜伏状态；中和抗体与细胞免疫控制再激活',
    lab:['外周血/脑脊液病毒核酸 PCR','血清特异性 IgM/IgG 动态','移植患者常规监测再激活'],
    drugs:[],
    resistance:'包膜病毒，对热、脂溶剂及消毒剂敏感',
    prevention:['婴幼儿避免接触发热皮疹患者','移植中心按方案监测与预防再激活'],
    disinfection:'56℃ 30min 灭活；乙醇、含氯消毒剂有效',
    bsl:2, tags:['DNA病毒','疱疹病毒','幼儿急疹','潜伏感染'], mnemonic:'',
    source:'医学微生物学（第10版）第三十一章 疱疹病毒——新型人疱疹病毒'
  , symptoms:{'local':['皮疹为玫瑰色斑丘疹，始于躯干后蔓延面四肢'],'systemic':['突发高热 3~5 天','烦躁、轻咳、耳后淋巴结可肿大'],'characteristic':['热退疹出是幼儿急疹的典型表现','一般状况与高热程度不相称','免疫低下者再激活可累及中枢与骨髓']},
    incubation:'5~15 天（多为 9~10 天）',
    specimen:['外周血单个核细胞：PCR 检测','脑脊液：脑炎症状时送检','双份血清抗体对比'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与麻疹鉴别：麻疹出疹时仍高热、有科氏斑、呼吸道卡他重','与风疹鉴别：风疹全身症状轻、耳后淋巴结大、皮疹一日出齐','与药物疹鉴别：有用药史、无热退疹出规律，停药后渐退']
  },

  'parvovirus-b19': {
    id:'parvovirus-b19', name:'细小病毒B19', en:'Parvovirus B19', aliases:['B19病毒'],
    category:'病毒', subcategory:'DNA病毒', gram:'—', shape:'球形无包膜病毒', arrangement:'无包膜、单股线性 DNA，体积最小的 DNA 病毒',
    specialStructure:['二十面体对称衣壳','细小病毒科','需分裂活跃的细胞支持复制'],
    culture:'难常规培养；临床以核酸与血清学诊断为主',
    antigen:'衣壳蛋白 VP1/VP2',
    virulence:['靶向红系骨髓前体细胞（P 抗原受体）','抑制红细胞生成','免疫复合物介导皮疹与关节病变'],
    pathogenesis:'呼吸道传播后病毒血症→红系造血受抑：儿童传染性红斑（第五病，双颊掌掴样红斑）；溶血性贫血患者发生再生障碍危象；孕妇感染可经胎盘致胎儿水肿、流产；成人可有多关节痛',
    diseases:[],
    transmission:'呼吸道飞沫；血液制品；母婴垂直传播',
    riskGroups:'儿童、溶血性贫血/镰状细胞病患者、孕妇、免疫低下者',
    immunity:'感染后持久抗体与免疫；免疫低下者可慢性持续感染',
    lab:['血清/外周血 B19 核酸 PCR','特异性 IgM（近期感染）/IgG','孕妇查胎儿超声与羊水核酸'],
    drugs:[],
    resistance:'无包膜，对脂溶剂耐受；对热与含氯消毒剂敏感',
    prevention:['托幼机构注意手卫生与通风','孕妇避免接触传染性红斑患儿','溶血贫血患者出现贫血加重及时就诊'],
    disinfection:'煮沸与含氯消毒剂可灭活',
    bsl:2, tags:['DNA病毒','无包膜','传染性红斑','再生障碍危象'], mnemonic:'',
    source:'医学微生物学（第10版）第三十三章 其他病毒——细小 DNA 病毒'
  , symptoms:{'local':['双颊对称性潮红（掌掴样红斑）','躯干四肢花边样皮疹','成人对称性小关节痛（手、腕、膝）'],'systemic':['低热、乏力、咽痛等前驱轻微症状','溶血患者贫血突然加重、网织红细胞下降'],'characteristic':['传染性红斑皮疹在发热后出现、可因日晒加重','孕妇感染需警惕胎儿水肿与流产','骨髓红系受抑是贫血危象的机制']},
    incubation:'4~14 天（多为 1 周左右）',
    specimen:['血清/咽拭子：核酸 PCR','IgM/IgG 双份血清','孕妇：羊水/胎儿超声评估'],
    notifiable:'非法定',
    postExposure:['孕妇暴露后产检随访并检测抗体','溶血贫血患者出现面色苍白加重及时查网织红细胞'],
    differential:['与风疹鉴别：风疹耳后淋巴结大、皮疹一日内出齐、IgM 区分','与药物疹/荨麻疹鉴别：无流行病学史、皮疹瘙痒、用药史明确','与系统性红斑狼疮鉴别：多系统受累、自身抗体阳性，B19 可诱发类似关节症状']
  },

  'htlv-1': {
    id:'htlv-1', name:'人类嗜T细胞病毒Ⅰ型', en:'Human T-lymphotropic virus type 1', aliases:['HTLV-Ⅰ'],
    category:'病毒', subcategory:'RNA病毒', gram:'—', shape:'球形有包膜病毒', arrangement:'有包膜、单股正链 RNA，逆转录病毒科',
    specialStructure:['逆转录酶','前病毒 DNA 整合入宿主基因组','gag/pol/env 基因及 Tax 调节基因'],
    culture:'难以常规培养；诊断靠抗体与前病毒核酸检测',
    antigen:'包膜 env 蛋白、核心 gag 蛋白',
    virulence:['Tax 蛋白激活 T 细胞增殖与细胞因子网络','前病毒整合致 T 细胞克隆性扩增','持续潜伏感染，多数终身携带不发病'],
    pathogenesis:'终身携带；部分感染者多年后发展为成人 T 淋巴细胞白血病/淋巴瘤（ATL），或热带痉挛性下肢轻瘫（HAM/TSP，慢性神经退行性病变）',
    diseases:[],
    transmission:'母乳喂养（最重要）、性接触、输血及血制品、共用注射器',
    riskGroups:'流行区居民（日本西南部、加勒比、非洲、南美等）；性伴及母婴接触者',
    immunity:'细胞免疫控制病毒携带状态；免疫下降后疾病风险增加',
    lab:['血清抗体筛查（ELISA/明胶颗粒）','前病毒 DNA PCR 确证与载量','外周血异型淋巴细胞与克隆分析'],
    drugs:[],
    resistance:'包膜病毒，对热、脂溶剂及常用消毒剂敏感',
    prevention:['流行区母婴阻断：避免母乳喂养','献血员筛查 HTLV 抗体','安全行为、不共用针具'],
    disinfection:'含氯消毒剂与加热可灭活',
    bsl:2, tags:['RNA病毒','逆转录','肿瘤相关','潜伏感染'], mnemonic:'',
    source:'医学微生物学（第10版）第三十二章 逆转录病毒'
  , symptoms:{'local':['ATL：皮肤浸润结节/红斑、淋巴结肿大'],'systemic':['发热、乏力、消瘦、肝脾大','HAM/TSP：下肢痉挛性无力、麻木、大小便障碍，缓慢进展'],'characteristic':['绝大多数感染者长期无症状携带','发病潜伏期可达数十年','疾病类型与免疫及病毒载量相关']},
    incubation:'潜伏期长（数年至数十年）',
    specimen:['全血：血清抗体筛查','前病毒 DNA PCR 确证','外周血涂片与流式免疫分型（疑似 ATL）'],
    notifiable:'非法定（血源筛查管理）',
    postExposure:['抗体阳性母亲避免哺乳','密切接触者筛查抗体','献血与器官捐献前检测'],
    differential:['与 HIV 鉴别：HIV 进行性免疫缺陷、CD4 下降；HTLV-1 多为携带或 T 细胞肿瘤/神经病变','与其他 T 细胞淋巴瘤鉴别：靠前病毒 PCR 与流行病学史','与多发性硬化鉴别：HAM/TSP 有金字塔样下肢瘫痪、血清 HTLV-1 阳性']
  },

  /* ============ 真菌（4 种） ============ */
  'aspergillus-fumigatus': {
    id:'aspergillus-fumigatus', name:'烟曲霉', en:'Aspergillus fumigatus', aliases:['曲霉'],
    category:'真菌', subcategory:'机会性真菌', gram:'—', shape:'丝状真菌（分隔菌丝）', arrangement:'菌丝呈 45° 锐角分叉，分生孢子头烟绿色',
    specialStructure:['分隔菌丝','顶囊与分生孢子串','孢子细小易入肺泡'],
    culture:'沙保弱培养基 25~37℃ 快速生长，初为白色绒毛状，后转烟绿色粉末状；镜下见顶囊、小梗与分生孢子串',
    antigen:'半乳甘露聚糖（GM 试验抗原）、β-葡聚糖、致敏蛋白',
    virulence:['细小分生孢子可直达肺泡','分泌蛋白酶、胶霉毒素等损伤组织','生物膜形成，抵抗吞噬与药物','菌丝侵袭血管致梗死与坏死'],
    pathogenesis:'吸入孢子后：免疫正常者可形成肺空洞内曲霉球或过敏性支气管肺曲霉病（哮喘/支扩背景）；中性粒细胞缺乏或长期激素/免疫抑制者发生侵袭性肺曲霉病，并可血行播散至脑、皮肤等',
    diseases:[],
    transmission:'呼吸道吸入环境中分生孢子（土壤、腐败物、空调通风）',
    riskGroups:'中性粒细胞缺乏、血液肿瘤化疗、器官移植、长期糖皮质激素、结构性肺病（支扩/结核空洞）',
    immunity:'以中性粒细胞吞噬与细胞免疫为主要防线',
    lab:['痰/组织镜检：分隔、45° 分叉菌丝','GM 试验（半乳甘露聚糖，侵袭性感染筛查）','G 试验（β-葡聚糖）','真菌培养与胸部影像（结节、空洞、晕征）'],
    drugs:['伏立康唑'],
    resistance:'部分菌株对唑类耐药；按药敏与感染类型选药',
    prevention:['高危人群避免霉变环境与粉尘吸入','病房通风过滤、避免建筑扬尘','及时控制中性粒细胞缺乏与基础肺病'],
    disinfection:'对湿热与常用消毒剂敏感；孢子在环境中持久存在',
    bsl:2, tags:['机会性真菌','丝状菌','45°分叉','曲霉球','侵袭性肺曲霉'], mnemonic:'',
    source:'医学微生物学（第10版）第三十六章 主要病原性真菌——深部感染真菌'
  , symptoms:{'local':['慢性咳嗽、咳痰、反复咯血','喘息、胸闷（ABPA 时）'],'systemic':['发热（侵袭性感染）','消瘦、盗汗（慢性/播散性）'],'characteristic':['免疫低下者可出现胸痛、呼吸困难与咯血','影像可见空洞内团块（曲霉球）或结节伴晕征','痰栓与嗜酸性粒细胞升高见于 ABPA']},
    incubation:'不定（条件致病，与宿主免疫状态相关）',
    specimen:['合格痰标本：涂片+培养','支气管肺泡灌洗液：GM 与镜检','组织活检：侵袭性病变确诊','血标本：GM/G 试验'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与白念珠菌鉴别：念珠菌为酵母样/假菌丝，培养见芽生孢子','与毛霉鉴别：毛霉菌丝宽大无隔、直角分支，糖尿病酮症背景多见','与肺结核鉴别：慢性空洞需靠痰找抗酸杆菌与影像动态区分']
  },

  'mucor-rhizopus': {
    id:'mucor-rhizopus', name:'毛霉（根霉属）', en:'Mucor / Rhizopus', aliases:['接合菌','黑霉'],
    category:'真菌', subcategory:'机会性真菌', gram:'—', shape:'接合菌（宽大菌丝）', arrangement:'菌丝无隔、不规则直角分支，孢囊孢子黑色',
    specialStructure:['无隔宽大菌丝','假根与匍匐菌丝（根霉）','孢子囊'],
    culture:'沙保弱培养基快速生长，初白色棉絮状，后转灰黑色；镜下宽大无隔菌丝、孢子囊与假根',
    antigen:'菌丝成分；临床多依据组织病理快速判断',
    virulence:['孢子发芽后直接侵犯血管壁','形成血栓致组织缺血坏死','毛霉毒素与酶类破坏组织','在高糖、酸性环境中生长旺盛'],
    pathogenesis:'鼻脑型最典型：糖尿病酮症酸中毒患者鼻塞、黑痂、面部肿胀，可累及眶尖与颅内；亦可发生肺、胃肠道、皮肤毛霉病；免疫低下、烧伤、去铁胺治疗者易感',
    diseases:[],
    transmission:'吸入环境孢子；伤口/黏膜接触；食入污染食物',
    riskGroups:'糖尿病酮症酸中毒、中性粒细胞缺乏、长期激素/免疫抑制、大面积烧伤、胃肠术后',
    immunity:'中性粒细胞与细胞免疫为主要防线；酸性高糖环境利于其繁殖',
    lab:['组织病理：宽大无隔、直角分支菌丝（早期诊断关键）','真菌培养（注意标本需新鲜）','血糖、酮体与免疫状态评估'],
    drugs:['两性霉素B'],
    resistance:'对多数唑类不敏感；须尽早联合外科清创与基础病纠正',
    prevention:['严格控制糖尿病与酮症酸中毒','避免霉变环境接触','免疫低下者皮肤黏膜保护'],
    disinfection:'孢子在环境中抵抗力较强；加热与含氯消毒剂可灭活污染物',
    bsl:2, tags:['机会性真菌','接合菌','无隔菌丝','鼻脑毛霉病'], mnemonic:'',
    source:'医学微生物学（第10版）第三十六章 主要病原性真菌——深部感染真菌'
  , symptoms:{'local':['鼻塞、鼻腔黑褐色坏死痂块','面部/眼眶肿胀、疼痛','腭部坏死穿孔'],'systemic':['发热、头痛、意识改变','重症迅速进展为败血症'],'characteristic':['糖尿病酮症酸中毒背景下出现鼻面部坏死须高度警惕','菌丝侵入血管致黑色坏死与梗死','进展迅猛，须尽早清创+抗真菌']},
    incubation:'数小时至数天（暴发性）',
    specimen:['鼻腔/面部坏死组织：活检送病理与培养','痰液/灌洗液：肺部受累时','血糖酮体与血气：基础状态评估'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与烟曲霉鉴别：曲霉有隔、45°分叉；毛霉宽大无隔、直角分支','与细菌性鼻窦炎鉴别：无黑色坏死痂块、影像与病理可区分','与鼻型 NK/T 细胞淋巴瘤鉴别：病理免疫组化可鉴别']
  },

  'malassezia': {
    id:'malassezia', name:'马拉色菌', en:'Malassezia', aliases:['糠秕马拉色菌','嗜脂酵母'],
    category:'真菌', subcategory:'浅部真菌', gram:'—', shape:'酵母菌（卵形/球形孢子）', arrangement:'散在孢子，常伴短粗菌丝',
    specialStructure:['嗜脂性（依赖皮脂生长）','厚壁芽生孢子'],
    culture:'需在沙保弱培养基中加入橄榄油或菜油（Dixon 琼脂）方能生长；菌落奶油色、酵母样',
    antigen:'细胞壁脂质与甘露聚糖，可诱发皮肤过敏',
    virulence:['嗜脂定植皮脂丰富区','脂酶分解皮脂产生刺激物','酵母-菌丝转换参与致病','过度增殖破坏角质层屏障'],
    pathogenesis:'体表正常嗜脂菌群；皮脂分泌旺盛、多汗或长期使用糖皮质激素/油脂后过度增殖→花斑癣（色素异常斑伴糠秕屑）、马拉色菌毛囊炎；与脂溢性皮炎、头皮屑相关',
    diseases:[],
    transmission:'体表共生菌群，条件致病；可经接触传播',
    riskGroups:'青壮年多汗、皮脂溢出、长期外用激素/油膏、穿不透气衣物者',
    immunity:'皮肤屏障与局部免疫；易复发',
    lab:['皮损鳞屑 10% KOH 镜检：孢子+短菌丝（面圈状）','真菌培养需加油脂','伍德灯：花斑癣呈黄褐色荧光'],
    drugs:['酮康唑','二硫化硒'],
    resistance:'一般对抗真菌药敏感；复发与皮脂环境相关',
    prevention:['保持皮肤干爽、出汗后及时清洗','避免油腻护肤品与长期外用激素','衣物被褥勤洗晒'],
    disinfection:'衣物热水清洗暴晒；对常用抗真菌与消毒剂敏感',
    bsl:1, tags:['浅部真菌','嗜脂','花斑癣','毛囊炎'], mnemonic:'',
    source:'医学微生物学（第10版）第三十六章 主要病原性真菌——浅部感染真菌'
  , symptoms:{'local':['胸背颈部色素加深或减退斑，表面细糠秕状鳞屑','毛囊性丘疹、脓疱（毛囊炎，胸背上部）','头皮油腻、鳞屑、瘙痒（脂溢性皮炎相关）'],'systemic':['多无全身症状'],'characteristic':['夏季多汗加重、冬季减轻','斑片无明显炎症与自觉症状（花斑癣）','毛囊炎丘疹形态较一致、瘙痒明显']},
    incubation:'不定（条件致病）',
    specimen:['皮损鳞屑或毛囊内容物：KOH 涂片镜检','培养需接种含油脂培养基'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与白癜风鉴别：白癜风为完全色素脱失、边界锐利、无鳞屑，伍德灯亮白色','与痤疮鉴别：痤疮有粉刺、炎症丘疹与结节，培养无嗜脂酵母','与皮肤癣菌（体癣）鉴别：体癣环形边缘活跃、KOH 见分支菌丝']
  },

  'sporothrix-schenckii': {
    id:'sporothrix-schenckii', name:'申克孢子丝菌', en:'Sporothrix schenckii', aliases:['孢子丝菌'],
    category:'真菌', subcategory:'深部真菌', gram:'—', shape:'双相型真菌', arrangement:'室温菌丝相（菱形分生孢子梅花样排列）；组织内酵母相（雪茄形小体）',
    specialStructure:['双相型转换','厚壁孢子','分生孢子梗'],
    culture:'沙保弱培养基初为白色酵母样菌落，逐渐变褐黑色、皱褶；镜下见分生孢子梗与梅花样分生孢子',
    antigen:'酵母相细胞壁抗原；皮试与血清学辅助',
    virulence:['外伤接种后在皮下与淋巴管繁殖','酵母相刺激肉芽肿性炎症','可沿淋巴管扩散形成结节链'],
    pathogenesis:'植物/土壤经皮肤外伤（玫瑰刺、泥炭、木屑）接种→固定型皮肤孢子丝菌病；或沿淋巴管走行形成串珠状结节与溃疡（淋巴管型）；免疫低下者可播散至黏膜、骨与内脏',
    diseases:[],
    transmission:'外伤接触污染土壤、植物、腐木；无人传人',
    riskGroups:'园艺工人、农民、林业及户外作业者；皮肤破损者',
    immunity:'细胞免疫为主，形成肉芽肿包裹局限病灶',
    lab:['脓液/组织培养（双相型鉴定）','组织病理见肉芽肿与雪茄形小体','血清抗体辅助','外伤与植物接触史'],
    drugs:['碘化钾','伊曲康唑'],
    resistance:'按疗程用药；耐药少见，重症需调整方案',
    prevention:['户外劳作戴手套、避免植物刺伤','伤口及时清洗消毒','流行区皮肤破损后观察结节变化'],
    disinfection:'对湿热与消毒剂敏感；环境孢子广泛存在',
    bsl:2, tags:['深部真菌','双相型','皮下感染','淋巴管型'], mnemonic:'',
    source:'医学微生物学（第10版）第三十六章 主要病原性真菌——皮下组织感染真菌'
  , symptoms:{'local':['外伤处初发小结节，暗红无痛','沿淋巴管向近端成串出现结节、软化破溃成溃疡','面部可呈固定型斑块'],'systemic':['多无发热或低热','播散型可累及关节、黏膜与内脏'],'characteristic':['有植物/土壤刺伤史','结节沿淋巴管排列呈串珠状是淋巴管型特征','慢性肉芽肿性病程']},
    incubation:'1~12 周（多为 2~4 周）',
    specimen:['结节/溃疡脓液：无菌取材送培养','皮损组织活检：病理+培养','必要时血清抗体检测'],
    notifiable:'非法定',
    postExposure:[],
    differential:['与皮肤结核/疣状皮肤结核鉴别：病理结核样肉芽肿、找抗酸杆菌','与着色真菌病鉴别：后者皮损疣状斑块、暗褐色厚壁孢子','与诺卡菌病鉴别：诺卡菌为 G⁺ 分枝细丝、弱抗酸，抗结核/磺胺有效']
  }

  };
  var added=0, skipped=0;
  Object.keys(items).forEach(function(id){
    if(DATA.microbes[id]){ console.warn('[microbes-extra] 冲突，保留先加载者：'+id); skipped++; return; }
    DATA.microbes[id]=items[id]; added++;
  });
  console.info('[microbes-extra] 新增 '+added+' 种，跳过 '+skipped+' 种');
})();

;
/* 寄生虫库补充：按人卫《人体寄生虫学》第10版目录，补齐临床常见、原库缺失的蠕虫/原虫/节肢动物
   字段与既有条目保持一致；冲突 id 跳过，保留先加载者。 */
(function(){
  if(typeof DATA==='undefined'||!DATA.parasites){ console.warn('[parasites-extra] DATA.parasites 未就绪，批次未合并'); return; }
  var items={

  /* ============ 线虫（1 种） ============ */
  'angiostrongylus-cantonensis': {
    "id": "angiostrongylus-cantonensis",
    "name": "广州管圆线虫",
    "commonName": "广州管圆线虫",
    "en": "Angiostrongylus cantonensis",
    "aliases": ["广州肺线虫"],
    "category": "线虫",
    "subcategory": "组织线虫",
    "hostType": "生物源性（人非正常宿主）",
    "morphology": "成虫细线状、乳白色，头端钝圆；雄虫尾端有交合伞，雌虫子宫内充满虫卵。",
    "eggMorphology": "椭圆形，内含幼虫；人体中枢内少见虫卵，多为幼虫移行。",
    "lifeCycle": "终宿主为鼠类，成虫寄生于肺动脉；虫卵随血流至肺，孵出幼虫后沿呼吸道至消化道、随粪排出；中间宿主为福寿螺、褐云玛瑙螺等螺类，幼虫在螺体内发育至第3期感染期幼虫；人误食含幼虫的螺类或被污染的生菜、虾蛙等转续宿主而感染，幼虫侵入中枢神经系统，不能发育为成虫。",
    "infectiveStage": "第3期幼虫（感染期幼虫）",
    "infectionRoute": "经口（生食/半生食螺类、被污染的蔬菜或转续宿主）",
    "site": "中枢神经系统（脑实质、脑膜、脑脊液）",
    "definitiveHost": "鼠类（终宿主）；人非正常宿主",
    "intermediateHost": ["福寿螺、褐云玛瑙螺等淡水/陆生螺类"],
    "reservoirHost": "鼠类",
    "paratenicHost": "虾、蟹、蛙、蟾蜍等",
    "pathogenesis": "第3期幼虫在脑内移行，机械损伤并诱发嗜酸性粒细胞性炎症、肉芽肿与脑膜脑炎；幼虫死亡后反应尤为剧烈。",
    "clinicalFeatures": [
      "剧烈头痛（最常见、最突出）",
      "颈强直、恶心呕吐、畏光",
      "皮肤感觉异常、麻木或刺痛",
      "脑神经受累、视力障碍，重者嗜睡、昏迷",
      "外周血及脑脊液嗜酸性粒细胞明显升高"
    ],
    "ectopic": ["眼前房、眼底（偶见异位寄生）"],
    "diagnosis": [
      "生食螺类/陆生软体动物史 + 嗜酸性粒细胞增多性脑膜炎表现",
      "脑脊液检查：压力升高、嗜酸性粒细胞为主",
      "血清特异性抗体检测",
      "脑脊液/眼内幼虫检出可确诊（少见）"
    ],
    "labFindings": "外周血与脑脊液嗜酸性粒细胞升高；脑脊液压力增高；影像学可见脑膜强化或脑实质病灶；血清抗体阳性支持诊断。",
    "drugs": ["阿苯达唑", "甲苯咪唑"],
    "prevention": [
      "不生食或半生食螺类、虾蛙",
      "螺类彻底煮熟，生菜洗净、沸水焯烫",
      "粪便无害化处理，防鼠",
      "流行区饮食卫生宣教"
    ],
    "epidemiology": "热带、亚热带多见；我国南方及台湾地区有散发病例，与生食福寿螺等习惯相关。",
    "resistance": "幼虫对热敏感，彻底煮熟可灭活；腌制、醉渍不能可靠杀死幼虫。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [],
    "tags": ["食源性", "嗜酸性粒细胞增多性脑膜炎", "福寿螺", "幼虫移行症"],
    "mnemonic": "鼠是终主螺中间，三期幼虫入脑间；生食螺类头痛剧，嗜酸升高脑膜炎。",
    "source": "人体寄生虫学（第10版）第十五章 线虫——广州管圆线虫",
    "lifeCycleRows": [
      {"stage": "成虫寄生", "host": "鼠类（终宿主）", "site": "肺动脉", "infective": "成虫"},
      {"stage": "虫卵排出", "host": "鼠类", "site": "肺→消化道→粪便", "infective": "虫卵/幼虫"},
      {"stage": "螺体内发育", "host": "螺类（中间宿主）", "site": "螺组织", "infective": "第3期幼虫（感染期）"},
      {"stage": "经口感染", "host": "人（非正常宿主）", "site": "消化道", "infective": "第3期幼虫"},
      {"stage": "幼虫移行", "host": "人", "site": "中枢神经系统", "infective": "幼虫（致病阶段）"}
    ]
  },

  /* ============ 吸虫（1 种） ============ */
  "fasciola-hepatica": {
    "id": "fasciola-hepatica",
    "name": "肝片形吸虫",
    "commonName": "肝片吸虫",
    "en": "Fasciola hepatica",
    "aliases": ["肝蛭"],
    "category": "吸虫",
    "subcategory": "肝胆吸虫",
    "hostType": "生物源性",
    "morphology": "成虫叶片状、扁平，前端有锥状头锥，肩部明显；口、腹吸盘相距较近，睾丸树枝状分支。",
    "eggMorphology": "椭圆形、黄褐色，一端有小盖，卵内为一个卵细胞与多个卵黄细胞。",
    "lifeCycle": "成虫寄生于肝胆管；虫卵随胆汁入肠、随粪排出，在水中孵出毛蚴，侵入椎实螺（第一中间宿主），经胞蚴、雷蚴发育为尾蚴；尾蚴逸出后在水生植物表面形成囊蚴；人或牛羊食入附着囊蚴的水生植物或饮入含囊蚴的水，童虫穿过肠壁、腹腔、肝包膜进入胆管发育为成虫。",
    "infectiveStage": "囊蚴",
    "infectionRoute": "经口（食入含囊蚴的水生植物或饮水）",
    "site": "肝胆管（成虫）；腹腔、肝实质（童虫移行期）",
    "definitiveHost": "人、牛、羊等草食哺乳动物",
    "intermediateHost": ["椎实螺（第一中间宿主）"],
    "reservoirHost": "牛、羊等家畜",
    "paratenicHost": "无",
    "pathogenesis": "童虫在腹腔与肝实质移行造成机械损伤和出血；成虫寄生于胆管，刺激胆管上皮增生、胆管炎与胆结石，长期感染可致肝纤维化。",
    "clinicalFeatures": [
      "急性期：右上腹痛、发热、肝大、荨麻疹等童虫移行反应",
      "慢性期：胆管炎表现、黄疸、胆绞痛",
      "贫血、消瘦、乏力",
      "嗜酸性粒细胞升高"
    ],
    "ectopic": ["腹壁、肺、皮下等异位寄生（少见）"],
    "diagnosis": [
      "粪便或十二指肠引流液查虫卵",
      "血清抗体检测（急性期粪卵阴性时辅助）",
      "影像学：胆管扩张、肝实质损伤灶",
      "有生食水生植物或牧区接触史"
    ],
    "labFindings": "粪检可见椭圆形黄褐色虫卵；急性期嗜酸性粒细胞升高；可有肝功能异常。",
    "drugs": ["三氯苯达唑", "吡喹酮（疗效次于三氯苯达唑）"],
    "prevention": [
      "不生食水生植物（如水芹菜），不饮生水",
      "牛羊粪便无害化处理",
      "流行区普查普治，灭螺",
      "牧区饮水管理"
    ],
    "epidemiology": "牛羊牧区多见，呈地方性流行；与生食水生植物及饮用生水有关。",
    "resistance": "囊蚴对热敏感，煮熟可灭活；在潮湿环境中可短期存活。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [],
    "tags": ["肝胆吸虫", "囊蚴", "椎实螺", "胆管炎"],
    "mnemonic": "叶片头锥肩明显，虫卵黄褐一端盖；椎实螺为中间主，囊蚴附菜入胆管。",
    "source": "人体寄生虫学（第10版）第十三章 吸虫——肝片形吸虫",
    "lifeCycleRows": [
      {"stage": "成虫寄生", "host": "人/牛羊（终宿主）", "site": "肝胆管", "infective": "成虫"},
      {"stage": "虫卵排出", "host": "终宿主", "site": "胆管→肠道→粪便", "infective": "虫卵"},
      {"stage": "螺体内发育", "host": "椎实螺（第一中间宿主）", "site": "螺体", "infective": "尾蚴"},
      {"stage": "成囊", "host": "水生植物/水", "site": "植物表面", "infective": "囊蚴（感染期）"},
      {"stage": "经口感染", "host": "人", "site": "十二指肠", "infective": "囊蚴"},
      {"stage": "移行至胆管", "host": "人", "site": "腹腔→肝→胆管", "infective": "童虫/成虫"}
    ]
  },

  /* ============ 绦虫（1 种） ============ */
  "hymenolepis-nana": {
    "id": "hymenolepis-nana",
    "name": "微小膜壳绦虫",
    "commonName": "短膜壳绦虫",
    "en": "Hymenolepis nana",
    "aliases": ["短小绦虫"],
    "category": "绦虫",
    "subcategory": "膜壳绦虫",
    "hostType": "土源性（可无中间宿主）",
    "morphology": "成虫细小，长数厘米；头节有顶突和小钩，链节短宽；孕节子宫呈袋状。",
    "eggMorphology": "虫卵圆形、透明膜薄，内含六钩蚴，两极各有一根丝状物伸出。",
    "lifeCycle": "虫卵随粪排出；人误食虫卵后，六钩蚴孵出钻入肠绒毛发育为似囊尾蚴，再返回肠腔发育为成虫；整个过程可在同一宿主体内完成，亦可经蚤类等中间宿主；存在自体内重复感染，虫荷可不断加重。",
    "infectiveStage": "虫卵（亦可似囊尾蚴经中间宿主传播）",
    "infectionRoute": "经口（误食虫卵；儿童接触污染物品）",
    "site": "小肠（成虫）；肠绒毛（似囊尾蚴）",
    "definitiveHost": "人（及鼠类）",
    "intermediateHost": ["可无中间宿主；蚤类等可为中间宿主"],
    "reservoirHost": "鼠类",
    "paratenicHost": "无",
    "pathogenesis": "头节与小钩吸附损伤肠黏膜；虫体夺取营养、分泌代谢物刺激肠道；重度感染致肠炎、贫血与发育障碍。",
    "clinicalFeatures": [
      "轻度感染多无症状",
      "腹痛、腹泻或便秘、食欲减退",
      "恶心、腹胀、乏力",
      "重度感染：贫血、消瘦、儿童营养不良",
      "少数可有皮肤瘙痒或过敏表现"
    ],
    "ectopic": [],
    "diagnosis": [
      "粪便直接涂片或饱和盐水漂浮法查虫卵（首选）",
      "粪便中检出孕节或成虫",
      "结合儿童腹部不适与卫生习惯"
    ],
    "labFindings": "粪检可见圆形透明虫卵、内含六钩蚴；重度感染可有轻度贫血、嗜酸性粒细胞升高。",
    "drugs": ["吡喹酮（首选）", "阿苯达唑"],
    "prevention": [
      "饭前便后洗手，注意个人卫生",
      "勤洗勤换内衣被褥，消灭衣物蚤类",
      "粪便无害化处理，防鼠",
      "流行区集体驱虫治疗"
    ],
    "epidemiology": "世界性分布，儿童感染率较高；温暖潮湿、卫生条件差地区多见。",
    "resistance": "虫卵对外界有一定抵抗力；对热与干燥敏感。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [],
    "tags": ["绦虫", "儿童", "自体内重复感染", "可无中间宿主"],
    "mnemonic": "细小绦虫头节钩，虫卵圆形六钩蚴；无中间主可自染，吡喹酮驱儿童防。",
    "source": "人体寄生虫学（第10版）第十四章 绦虫——微小膜壳绦虫",
    "lifeCycleRows": [
      {"stage": "虫卵排出", "host": "人/鼠（终宿主）", "site": "小肠→粪便", "infective": "虫卵"},
      {"stage": "误食感染", "host": "人", "site": "十二指肠", "infective": "虫卵（感染期）"},
      {"stage": "肠绒毛发育", "host": "人", "site": "小肠绒毛", "infective": "似囊尾蚴"},
      {"stage": "成虫寄生", "host": "人", "site": "小肠腔", "infective": "成虫（致病阶段）"}
    ]
  },

  /* ============ 原虫（1 种） ============ */
  "balantidium-coli": {
    "id": "balantidium-coli",
    "name": "结肠小袋纤毛虫",
    "commonName": "小袋纤毛虫",
    "en": "Balantidium coli",
    "aliases": ["结肠纤毛虫"],
    "category": "原虫",
    "subcategory": "纤毛虫",
    "hostType": "土源性/猪源性",
    "morphology": "滋养体为人体最大的寄生原虫，椭圆形，体表布满纤毛，内有一个大肾形核和一个小核；包囊球形、囊壁厚。",
    "eggMorphology": "包囊球形、淡黄或透明，囊壁双层，内含滋养体结构。",
    "lifeCycle": "包囊随粪便排出；人误食被包囊污染的食物或水，在小肠脱囊为滋养体，移行至结肠寄生，以横二分裂繁殖；腹泻时排出滋养体，成形粪便中多为包囊。猪是重要保虫宿主。",
    "infectiveStage": "包囊",
    "infectionRoute": "经口（粪-口；接触猪或污染食物水）",
    "site": "结肠（滋养体）",
    "definitiveHost": "人；猪为主要保虫宿主",
    "intermediateHost": [],
    "reservoirHost": "猪",
    "paratenicHost": "无",
    "pathogenesis": "滋养体分泌透明质酸酶并借助纤毛运动侵入肠黏膜，形成类似阿米巴痢疾的溃疡；继发细菌感染时症状加重，偶可肠外播散。",
    "clinicalFeatures": [
      "无症状带虫（多见）",
      "腹泻、腹痛、黏液便",
      "慢性反复腹泻、消瘦乏力",
      "重症：痢疾样黏液脓血便、里急后重",
      "偶见阑尾炎、肠外脓肿"
    ],
    "ectopic": ["阑尾、泌尿生殖道（少见）"],
    "diagnosis": [
      "粪便涂片查滋养体（腹泻便）或包囊（成形便）",
      "必要时乙状结肠镜取活检",
      "结合猪接触史与慢性腹泻史"
    ],
    "labFindings": "新鲜粪便可见活动滋养体或包囊；重症便镜检可见白细胞、红细胞；嗜酸性粒细胞可轻度升高。",
    "drugs": ["甲硝唑", "四环素"],
    "prevention": [
      "粪便无害化处理，不随地排便",
      "猪与人畜粪便分开管理",
      "饭前便后洗手，生食蔬果洗净",
      "接触猪后清洁皮肤"
    ],
    "epidemiology": "散发流行，猪饲养者及卫生条件差地区多见；滋养体在外界存活时间短，包囊抵抗力较强。",
    "resistance": "包囊对潮湿环境有一定抵抗力；对热、干燥及常用消毒剂敏感。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [],
    "tags": ["原虫", "纤毛虫", "猪源性", "痢疾样腹泻"],
    "mnemonic": "最大寄生原虫是小袋，周身纤毛大肾核；包囊经口入结肠，溃疡腹泻甲硝唑。",
    "source": "人体寄生虫学（第10版）第十二章 纤毛虫——结肠小袋纤毛虫",
    "lifeCycleRows": [
      {"stage": "包囊排出", "host": "人/猪", "site": "结肠→粪便", "infective": "包囊"},
      {"stage": "经口感染", "host": "人", "site": "消化道", "infective": "包囊（感染期）"},
      {"stage": "脱囊繁殖", "host": "人", "site": "结肠", "infective": "滋养体（致病阶段）"}
    ]
  },

  /* ============ 节肢动物（5 种） ============ */
  "phlebotomus": {
    "id": "phlebotomus",
    "name": "白蛉",
    "commonName": "白蛉",
    "en": "Phlebotomus / Lutzomyia",
    "aliases": ["毛蛉"],
    "category": "节肢动物",
    "subcategory": "昆虫",
    "hostType": "媒介节肢动物",
    "morphology": "成虫细小、多毛，灰黄色，驼背状，停息时两翅竖立，足细长；幼虫孳生于土壤、墙角缝隙与畜舍。",
    "eggMorphology": "卵小，纺锤形，产于潮湿土壤缝隙（待核）。",
    "lifeCycle": "卵→幼虫→蛹→成虫，幼虫以土壤有机质为食；雌蛉吸血，雄蛉吸食植物汁液；生活史受气温影响。",
    "infectiveStage": "雌蛉（吸血）",
    "infectionRoute": "经白蛉叮咬（传播利什曼原虫）",
    "site": "体表吸血；病原体在白蛉体内发育",
    "definitiveHost": "无（媒介节肢动物）",
    "intermediateHost": [],
    "reservoirHost": "人及犬等（利什曼原虫宿主）",
    "paratenicHost": "无",
    "pathogenesis": "叮咬致局部皮炎瘙痒；是杜氏利什曼原虫（黑热病）的主要传播媒介，亦可传播白蛉热等。",
    "clinicalFeatures": [
      "叮咬局部小红丘疹、瘙痒",
      "黑热病表现：长期不规则发热、脾大、贫血、全血细胞减少",
      "白蛉热：发热、头痛、肌痛（病毒病）"
    ],
    "ectopic": [],
    "diagnosis": [
      "叮咬史与疫区旅居史",
      "按疑似病原做利什曼原虫检查/血清学",
      "室内外白蛉及幼虫孳生地调查"
    ],
    "labFindings": "叮咬局部皮炎；黑热病病原或抗体阳性（视所传疾病）。",
    "drugs": ["无针对白蛉本身的特效药；黑热病病原治疗用葡萄糖酸锑钠等"],
    "prevention": [
      "居室装纱窗、蚊帐，夜间避免暴露皮肤",
      "畜舍与居住环境清理、清除幼虫孳生地",
      "杀虫剂室内滞留喷洒灭蛉",
      "流行区普查普治黑热病、管理病犬"
    ],
    "epidemiology": "黄土高原、西北等黑热病流行区多见；活动季节与气温相关。",
    "resistance": "幼虫孳生于疏松土壤；杀虫剂与环境清理可降低密度。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [],
    "tags": ["媒介昆虫", "黑热病", "吸血", "利什曼原虫"],
    "mnemonic": "细小多毛驼背蛉，翅竖足长吸血忙；黑热病由它传播，纱窗灭蛉管病犬。",
    "source": "人体寄生虫学（第10版）第十八章 昆虫纲——白蛉",
    "lifeCycleRows": [
      {"stage": "卵", "host": "环境", "site": "土壤缝隙", "infective": "卵"},
      {"stage": "幼虫/蛹", "host": "环境", "site": "土壤有机质", "infective": "幼虫/蛹"},
      {"stage": "成虫吸血", "host": "人/动物", "site": "体表", "infective": "雌蛉（媒介）"}
    ]
  },

  "fleas": {
    "id": "fleas",
    "name": "蚤",
    "commonName": "跳蚤",
    "en": "Siphonaptera",
    "aliases": ["跳蚤"],
    "category": "节肢动物",
    "subcategory": "昆虫",
    "hostType": "媒介/体表寄生节肢动物",
    "morphology": "成虫体侧扁、无翅，体表鬃毛与棘刺，足粗壮善跳跃；体表寄生于哺乳动物和鸟类体表。",
    "eggMorphology": "卵白色椭圆形，多产于宿主毛发或巢穴缝隙。",
    "lifeCycle": "卵→幼虫→蛹→成虫；幼虫孳生于地面、窝巢灰尘中，成虫吸血后产卵；羽化后可长期待机吸血。",
    "infectiveStage": "成虫（吸血）",
    "infectionRoute": "经蚤叮咬；蚤粪或接触污染伤口",
    "site": "体表吸血；病原体在蚤前胃或体内",
    "definitiveHost": "无（媒介节肢动物）",
    "intermediateHost": [],
    "reservoirHost": "鼠类、家畜等",
    "paratenicHost": "犬复孔绦虫中间宿主",
    "pathogenesis": "叮咬致过敏性丘疹、剧痒；是鼠疫耶尔森菌（鼠疫）、莫氏立克次体（鼠型斑疹伤寒）的传播媒介，亦为犬复孔绦虫中间宿主。",
    "clinicalFeatures": [
      "腰腹、小腿等处成串红色丘疹，剧痒",
      "鼠疫：高热、淋巴结肿痛、出血倾向",
      "鼠型斑疹伤寒：发热、皮疹、头痛"
    ],
    "ectopic": [],
    "diagnosis": [
      "查见蚤或蚤粪、宠物/鼠类接触史",
      "按疑似病原做鼠疫/斑疹伤寒检测",
      "居室与宠物环境检查"
    ],
    "labFindings": "叮咬皮炎；所传疾病有相应病原学/血清学阳性结果。",
    "drugs": ["无针对蚤本身的特效药；媒介传播疾病按相应病原治疗"],
    "prevention": [
      "宠物定期除蚤驱虫",
      "环境吸尘、清洗被褥，清除鼠类巢穴",
      "灭鼠与杀虫剂滞留喷洒",
      "接触啮齿动物后检查体表"
    ],
    "epidemiology": "鼠蚤与人类疾病关系最密切；群居、卫生条件差及养宠环境易滋生。",
    "resistance": "蛹期可在环境中长期待机；环境用药需结合清洁与宠物管理。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [],
    "tags": ["媒介昆虫", "鼠疫", "鼠型斑疹伤寒", "犬复孔绦虫"],
    "mnemonic": "体侧扁、善跳跃，鼠蚤传播鼠疫热；宠物除蚤环境清，灭鼠才能断媒介。",
    "source": "人体寄生虫学（第10版）第十八章 昆虫纲——蚤",
    "lifeCycleRows": [
      {"stage": "卵", "host": "宿主巢穴/地面", "site": "毛发或缝隙", "infective": "卵"},
      {"stage": "幼虫/蛹", "host": "环境", "site": "灰尘、窝巢", "infective": "幼虫/蛹"},
      {"stage": "成虫吸血", "host": "人/鼠/犬", "site": "体表", "infective": "成虫（媒介）"}
    ]
  },

  "pediculus-humanus": {
    "id": "pediculus-humanus",
    "name": "人虱",
    "commonName": "体虱/头虱",
    "en": "Pediculus humanus",
    "aliases": ["虱", "耻阴虱"],
    "category": "节肢动物",
    "subcategory": "昆虫",
    "hostType": "体表寄生/媒介节肢动物",
    "morphology": "背腹扁平、无翅，足为抓握足，牢固抓握毛发或衣缝；虱卵（虮子）黏附于毛发或织物纤维上。分头虱、体虱，耻阴虱体宽短、寄生于阴毛区。",
    "eggMorphology": "虮子椭圆形、灰白色，黏附牢固，不易脱落。",
    "lifeCycle": "卵→若虫→成虫，全程在人体或衣物上完成；若虫蜕皮数次发育为成虫，成虫终生吸血。",
    "infectiveStage": "成虫/若虫（吸血）",
    "infectionRoute": "直接接触；共用衣物、被褥、梳子等间接传播",
    "site": "体表毛发/衣缝吸血",
    "definitiveHost": "人（专性体表寄生）",
    "intermediateHost": [],
    "reservoirHost": "无",
    "paratenicHost": "无",
    "pathogenesis": "叮咬致丘疹、剧痒和抓挠继发感染；体虱是普氏立克次体（流行性斑疹伤寒）、回归热疏螺旋体（回归热）及战壕热的传播媒介。",
    "clinicalFeatures": [
      "头皮/躯干/阴部瘙痒，抓痕、血痂",
      "查见活动虱或黏附牢固的虮子",
      "流行性斑疹伤寒：发热、皮疹、头痛、神经症状",
      "回归热：周期性高热与退热交替"
    ],
    "ectopic": [],
    "diagnosis": [
      "毛发/衣缝查见虱或虮子即可确诊",
      "发热皮疹患者结合虱寄生与流行病学史",
      "按疑似病原查立克次体/螺旋体"
    ],
    "labFindings": "体表查见虱卵与成虫；所传疾病有相应血清学/病原结果。",
    "drugs": ["百部酊/除虫菊酯类灭虱；媒介疾病按病原治疗"],
    "prevention": [
      "勤洗发、勤换衣被，保持个人卫生",
      "不共用衣帽、梳子、被褥",
      "衣物热水烫洗或密闭处理灭虱卵",
      "流行时避免人群密切接触"
    ],
    "epidemiology": "卫生条件差、群居、战争或灾荒环境下体虱与流行性斑疹伤寒多见；头虱与耻阴虱经密切接触传播。",
    "resistance": "虱卵对一般喷雾抵抗力较强，需高温烫洗或专用灭虱剂处理。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [],
    "tags": ["媒介昆虫", "流行性斑疹伤寒", "虱病", "回归热"],
    "mnemonic": "扁平抓足牢附毛，虮子黏附不易掉；体虱传斑疹伤寒，勤洗烫衣断传播。",
    "source": "人体寄生虫学（第10版）第十八章 昆虫纲——虱",
    "lifeCycleRows": [
      {"stage": "卵（虮子）", "host": "人", "site": "毛发/衣缝", "infective": "卵"},
      {"stage": "若虫", "host": "人", "site": "体表", "infective": "若虫"},
      {"stage": "成虫吸血", "host": "人", "site": "体表", "infective": "成虫（致病/媒介阶段）"}
    ]
  },

  "demodex": {
    "id": "demodex",
    "name": "蠕形螨",
    "commonName": "毛囊蠕形螨/皮脂蠕形螨",
    "en": "Demodex",
    "aliases": ["毛囊虫"],
    "category": "节肢动物",
    "subcategory": "螨",
    "hostType": "体表寄生节肢动物",
    "morphology": "虫体蠕虫状狭长，前部为短颚体与四对短足，后部细长环纹；寄生于毛囊或皮脂腺内。",
    "eggMorphology": "虫卵梭形，产于毛囊/皮脂腺内（待核）。",
    "lifeCycle": "卵→幼虫→若虫→成虫，全部发育于毛囊或皮脂腺内；以皮脂和角质为食，常长期带虫而无症状。",
    "infectiveStage": "成虫/若虫（接触传播）",
    "infectionRoute": "密切接触；共用毛巾、化妆品等",
    "site": "面部毛囊、皮脂腺（鼻、颊、前额、睑缘）",
    "definitiveHost": "人（专性寄生）",
    "intermediateHost": [],
    "reservoirHost": "无",
    "paratenicHost": "无",
    "pathogenesis": "多数人携带不致病；虫体过度增殖及其代谢产物刺激，与玫瑰痤疮（酒渣鼻）、睑缘炎、毛囊炎及脂溢性皮炎加重相关。",
    "clinicalFeatures": [
      "面部皮肤潮红、油腻、丘疹脓疱",
      "鼻翼/颊部毛细血管扩张、毛孔粗大",
      "睑缘痒、异物感、睫毛脱落（蠕形螨睑缘炎）",
      "多数携带者无明显症状"
    ],
    "ectopic": ["外耳道、头皮（少见）"],
    "diagnosis": [
      "挤压皮脂或拔取睫毛镜检查见蠕形螨",
      "结合面部潮红丘疹与睑缘表现",
      "排除其他皮炎与玫瑰痤疮鉴别诊断"
    ],
    "labFindings": "皮脂/睫毛压片镜检见狭长蠕形螨；数量增多提示相关炎症。",
    "drugs": ["甲硝唑（外用/口服）", "硫磺软膏"],
    "prevention": [
      "面部清洁，避免油腻护肤品堵塞毛孔",
      "不共用毛巾、化妆工具",
      "控油保湿，减少辛辣刺激与酗酒",
      "睑缘炎注意眼部卫生"
    ],
    "epidemiology": "成人面部带虫率高，皮脂分泌旺盛者数量多；夏秋、高温多汗环境加重。",
    "resistance": "虫体对皮肤外用杀螨药敏感；皮脂环境利于其持续繁殖。",
    "bsl": 1,
    "diseases": [],
    "kpIds": [],
    "tags": ["螨", "毛囊", "面部", "玫瑰痤疮"],
    "mnemonic": "狭长蠕虫四对足，毛囊皮脂腺里住；多数带虫不发病，潮红丘疹查螨虫。",
    "source": "人体寄生虫学（第10版）第十九章 蛛形纲——蠕形螨",
    "lifeCycleRows": [
      {"stage": "卵", "host": "人", "site": "毛囊/皮脂腺", "infective": "卵"},
      {"stage": "幼虫/若虫", "host": "人", "site": "毛囊/皮脂腺", "infective": "幼虫/若虫"},
      {"stage": "成虫", "host": "人", "site": "毛囊/皮脂腺", "infective": "成虫（致病阶段）"}
    ]
  },

  "dust-mite": {
    "id": "dust-mite",
    "name": "尘螨",
    "commonName": "屋尘螨/粉尘螨",
    "en": "Dermatophagoides",
    "aliases": ["室尘螨"],
    "category": "节肢动物",
    "subcategory": "螨",
    "hostType": "自由生活螨（变应原来源）",
    "morphology": "微小乳白色八足螨，体表具横纹；不吸血，以皮屑、毛发等有机物为食。",
    "eggMorphology": "卵乳白色、椭圆形，产于床品与灰尘中。",
    "lifeCycle": "卵→幼虫→若虫→成虫，在温暖潮湿的床褥、枕头、地毯、布艺家具中完成发育；虫体、排泄物、蜕皮及尸体均为强变应原。",
    "infectiveStage": "变应原（虫体碎片与排泄物）",
    "infectionRoute": "吸入含尘螨变应原的尘埃；接触皮肤",
    "site": "呼吸道、皮肤（过敏靶器官）；螨孳生于居家织物",
    "definitiveHost": "无（自由生活）",
    "intermediateHost": [],
    "reservoirHost": "无",
    "paratenicHost": "无",
    "pathogenesis": "尘螨变应原吸入后诱发Ⅰ型超敏反应，是过敏性哮喘、过敏性鼻炎、特应性皮炎及慢性荨麻疹的重要诱因。",
    "clinicalFeatures": [
      "反复打喷嚏、流清涕、鼻塞（过敏性鼻炎）",
      "喘息、咳嗽、胸闷、夜间或晨起加重（哮喘）",
      "皮肤瘙痒、湿疹样皮疹（特应性皮炎）",
      "晨起卧床时症状明显，整理床铺时加重"
    ],
    "ectopic": [],
    "diagnosis": [
      "典型过敏症状 + 居家床品暴露史",
      "尘螨特异性 IgE 检测或皮肤点刺试验",
      "血常规嗜酸性粒细胞可升高"
    ],
    "labFindings": "尘螨特异性 IgE 阳性；部分患者嗜酸性粒细胞升高；肺功能/呼出气一氧化氮辅助评估哮喘。",
    "drugs": ["无杀螨特效治疗药物；过敏发作按抗组胺、吸入激素等对症处理"],
    "prevention": [
      "防螨床罩、枕套，床品 55℃ 以上热水勤洗",
      "保持室内干燥通风，降低湿度",
      "减少地毯、布艺沙发、毛绒玩具",
      "定期吸尘，避免晾晒后拍打被褥"
    ],
    "epidemiology": "温暖潮湿地区及密集卧室环境孳生最多；哮喘与鼻炎患儿家中尘螨负荷常偏高。",
    "resistance": "尘螨耐低温但不耐高温与干燥；变应原可在灰尘中存留较久。",
    "bsl": 1,
    "diseases": [],
    "kpIds": [],
    "tags": ["螨", "变应原", "哮喘", "过敏性鼻炎"],
    "mnemonic": "八足小螨住床褥，皮屑为食不吸血；尸体粪便是变应原，咳喘皮炎除湿除螨。",
    "source": "人体寄生虫学（第10版）第十九章 蛛形纲——尘螨",
    "lifeCycleRows": [
      {"stage": "卵", "host": "环境", "site": "床品/灰尘", "infective": "卵"},
      {"stage": "幼虫/若虫", "host": "环境", "site": "织物缝隙", "infective": "幼虫/若虫"},
      {"stage": "成虫与变应原", "host": "环境", "site": "床褥、枕头、地毯", "infective": "虫体碎片/排泄物（致敏阶段）"}
    ]
  }

  };
  var added=0, skipped=0;
  Object.keys(items).forEach(function(id){
    if(DATA.parasites[id]){ console.warn('[parasites-extra] 冲突，保留先加载者：'+id); skipped++; return; }
    DATA.parasites[id]=items[id]; added++;
  });
  console.info('[parasites-extra] 新增 '+added+' 种，跳过 '+skipped+' 种');
})();

;
/* 医学寄生虫学：9 章框架导图（章→节→知识点，依平台 216 条知识点章节/小节自动聚合） */
(function () {
  var ADD = [{"id":"parasitology-ch0","course":"parasitology","title":"总论 · 框架导图","tree":{"name":"总论","children":[{"sec":"第一节","name":"第一节 寄生关系、宿主类型与生活史","children":[{"name":"寄生关系谱系：共栖、互利共生与寄生"},{"name":"宿主类型：终宿主、中间宿主、保虫宿主、转续宿主"},{"name":"生活史与感染阶段：一条虫的“路线图”"}]},{"sec":"第二节","name":"第二节 感染途径","children":[{"name":"感染途径总览：经口、经皮肤、媒介叮咬与其他"},{"name":"经口感染：虫卵、包囊与囊蚴的三条入口"},{"name":"经皮肤感染：丝状蚴与尾蚴两条“钻皮”路线"},{"name":"媒介叮咬、输血、移植、胎盘与性接触：非常规入口"}]},{"sec":"第三节","name":"第三节 致病机制与感染特点","children":[{"name":"寄生虫致病四大机制：掠夺、机械、毒性过敏与免疫病理"},{"name":"带虫者、慢性感染、隐性感染与多寄生现象"},{"name":"幼虫移行症与异位寄生：虫走到“不该去的地方”"}]},{"sec":"第四节","name":"第四节 寄生虫抗原与免疫","children":[{"name":"寄生虫抗原与免疫应答：消除性免疫与非消除性免疫"},{"name":"免疫逃避五种方式：变异、伪装、抑制、胞内与隔离"},{"name":"寄生虫病中的Ⅰ~Ⅳ型超敏反应"}]},{"sec":"第五节","name":"第五节 流行与防治","children":[{"name":"流行三环节与自然社会因素"},{"name":"防治三原则与机会性致病"}]}]}},{"id":"parasitology-ch1","course":"parasitology","title":"第二章 医学原虫概论与叶足虫 · 框架导图","tree":{"name":"第二章 医学原虫概论与叶足虫","children":[{"sec":"第一节","name":"第一节 医学原虫概论","children":[{"name":"医学原虫的形态：滋养体与包囊"},{"name":"原虫的生殖方式：二分裂、裂体增殖与配子生殖"},{"name":"医学原虫的分类与致病部位"},{"name":"原虫感染的免疫特点：以细胞免疫为主"},{"name":"原虫的实验诊断总览：病原学为首选"},{"name":"原虫感染的防治与机会性致病"}]},{"sec":"第二节","name":"第二节 溶组织内阿米巴","children":[{"name":"溶组织内阿米巴形态：大滋养体、小滋养体与四核包囊"},{"name":"溶组织内阿米巴生活史：包囊经口、滋养体致病"},{"name":"溶组织内阿米巴致病机制：黏附、穿孔与吞噬"},{"name":"肠阿米巴病表现：果酱样便与烧瓶样溃疡"},{"name":"肠外阿米巴病：肝脓肿、肺与脑脓肿"},{"name":"溶组织内阿米巴诊断：粪检为首选，血清学与影像辅助"},{"name":"溶组织内阿米巴鉴别：非致病阿米巴与细菌性痢疾"},{"name":"溶组织内阿米巴流行与防治：包囊携带者是关键"}]},{"sec":"第三节","name":"第三节 结肠内阿米巴","children":[{"name":"结肠内阿米巴形态与生活史：八核包囊的共栖者"},{"name":"结肠内阿米巴的鉴别诊断意义"},{"name":"结肠内阿米巴的处理：不治疗，重卫生"}]},{"sec":"第四节","name":"第四节 福氏耐格里阿米巴","children":[{"name":"福氏耐格里阿米巴形态与生活史：淡水中的自由生活阿米巴"},{"name":"福氏耐格里阿米巴致病：原发性阿米巴脑膜脑炎"},{"name":"福氏耐格里阿米巴诊断：脑脊液涂片与分子检测"},{"name":"福氏耐格里阿米巴防治：两性霉素 B 为核心，重在避免淡水入鼻"}]},{"sec":"第五节","name":"第五节 棘阿米巴","children":[{"name":"棘阿米巴形态与生活史：耐干燥的包囊"},{"name":"棘阿米巴致病：角膜炎与肉芽肿性脑炎"},{"name":"棘阿米巴诊断与防治：共聚焦显微镜 + 阳离子消毒剂"}]}]}},{"id":"parasitology-ch2","course":"parasitology","title":"第三章 鞭毛虫 · 框架导图","tree":{"name":"第三章 鞭毛虫","children":[{"sec":"第一节","name":"第一节 蓝氏贾第鞭毛虫","children":[{"name":"蓝氏贾第鞭毛虫形态：梨形双核滋养体与四核包囊"},{"name":"蓝氏贾第鞭毛虫生活史：包囊经口、滋养体吸附十二指肠"},{"name":"蓝氏贾第鞭毛虫致病：吸盘吸附与微绒毛损伤"},{"name":"蓝氏贾第鞭毛虫临床表现：腹泻、脂肪泻与腹胀"},{"name":"蓝氏贾第鞭毛虫诊断：粪检包囊为首选"},{"name":"蓝氏贾第鞭毛虫流行与防治：耐氯包囊与甲硝唑治疗"}]},{"sec":"第二节","name":"第二节 阴道毛滴虫","children":[{"name":"阴道毛滴虫形态：只有滋养体、有波动膜"},{"name":"阴道毛滴虫生活史与感染方式：性接触与间接接触"},{"name":"阴道毛滴虫致病：pH 升高与阴道炎"},{"name":"阴道毛滴虫临床表现：黄绿色泡沫状白带"},{"name":"阴道毛滴虫诊断与防治：湿片首选、甲硝唑伴侣同治"}]},{"sec":"第三节","name":"第三节 杜氏利什曼原虫","children":[{"name":"杜氏利什曼原虫形态：无鞭毛体与前鞭毛体"},{"name":"杜氏利什曼原虫生活史：白蛉叮咬、巨噬细胞内繁殖"},{"name":"杜氏利什曼原虫致病：内脏利什曼病（黑热病）"},{"name":"利什曼病的三种临床类型"},{"name":"杜氏利什曼原虫诊断：骨髓涂片与 rk39 快诊"},{"name":"杜氏利什曼原虫流行与防治：白蛉防制与两性霉素 B"}]},{"sec":"第四节","name":"第四节 布氏锥虫","children":[{"name":"布氏锥虫形态与生活史：采采蝇传播的锥鞭毛体"},{"name":"布氏锥虫致病与临床：下疳、血淋巴期与睡眠病"},{"name":"布氏锥虫诊断与防治：血片、脑脊液与分期用药"}]}]}},{"id":"parasitology-ch3","course":"parasitology","title":"第四章 孢子虫 · 框架导图","tree":{"name":"第四章 孢子虫","children":[{"sec":"第一节","name":"第一节 疟原虫","children":[{"name":"四种人疟原虫的形态鉴别：环状体、配子体与点彩"},{"name":"疟原虫生活史总览：人是中间宿主、蚊是终宿主"},{"name":"红细胞外期与休眠子：间日疟、卵形疟复发的根源"},{"name":"红内期裂体增殖：发作周期的来源"},{"name":"配子体形成与蚊体内发育：传播的关键环节"},{"name":"疟疾贫血与脾肿大：红细胞破坏与脾功能亢进"},{"name":"典型疟疾发作：寒战、高热、大汗的三期经过"},{"name":"恶性疟凶险型：脑型疟与多器官损害"},{"name":"疟疾并发症：黑尿热、疟疾肾病与脾破裂"},{"name":"疟疾诊断：厚薄血片镜检为首选"},{"name":"疟疾的免疫与分子诊断：RDT、抗体与 PCR"},{"name":"疟疾治疗：青蒿素联合疗法与氯喹"},{"name":"疟原虫耐药与疟疾预防"},{"name":"疟疾流行环节与我国消除现状"}]},{"sec":"第二节","name":"第二节 刚地弓形虫","children":[{"name":"刚地弓形虫的三相形态：滋养体、包囊与卵囊"},{"name":"刚地弓形虫生活史：猫为终宿主、人及其他动物为中间宿主"},{"name":"弓形虫致病：先天性感染与获得性感染"},{"name":"弓形虫诊断：血清学 IgG/IgM 与亲和力试验"},{"name":"弓形虫治疗：乙胺嘧啶联合磺胺嘧啶"},{"name":"弓形虫流行与防治：猫粪、生肉与孕妇筛查"}]},{"sec":"第三节","name":"第三节 隐孢子虫","children":[{"name":"隐孢子虫形态与生活史：卵囊经口、人兽共患"},{"name":"隐孢子虫致病与临床：水样腹泻，免疫低下者迁延"},{"name":"隐孢子虫诊断：改良抗酸染色为首选"},{"name":"隐孢子虫防治：硝唑尼特与免疫重建"}]},{"sec":"第四节","name":"第四节 贝氏等孢球虫","children":[{"name":"贝氏等孢球虫形态与生活史：大卵囊、胞内寄生"},{"name":"贝氏等孢球虫致病与临床：慢性腹泻与嗜酸粒细胞增多"},{"name":"贝氏等孢球虫诊断：改良抗酸染色与紫外荧光"},{"name":"贝氏等孢球虫防治：复方磺胺甲噁唑首选"}]}]}},{"id":"parasitology-ch4","course":"parasitology","title":"第五章 吸虫 · 框架导图","tree":{"name":"第五章 吸虫","children":[{"sec":"第一节","name":"第一节 华支睾吸虫","children":[{"name":"华支睾吸虫形态：葵花籽形成虫与芝麻形虫卵"},{"name":"华支睾吸虫生活史：淡水螺为第一、淡水鱼虾为第二中间宿主"},{"name":"华支睾吸虫致病：胆管炎、胆结石与胆管癌"},{"name":"华支睾吸虫病临床表现：从无症状到胆道梗阻"},{"name":"华支睾吸虫诊断：粪检虫卵为首选"},{"name":"华支睾吸虫流行与防治：吡喹酮与不生食淡水鱼"}]},{"sec":"第二节","name":"第二节 卫氏并殖吸虫","children":[{"name":"卫氏并殖吸虫形态：咖啡豆形成虫与金黄色大卵"},{"name":"卫氏并殖吸虫生活史：螺为第一、蟹与蝲蛄为第二中间宿主"},{"name":"卫氏并殖吸虫致病：童虫移行损害与肺内虫囊"},{"name":"卫氏并殖吸虫诊断：痰检虫卵为首选"},{"name":"卫氏并殖吸虫流行与防治：吡喹酮与不生食蟹"}]},{"sec":"第三节","name":"第三节 斯氏狸殖吸虫","children":[{"name":"斯氏狸殖吸虫：人是非正常宿主，虫体多不成熟"},{"name":"斯氏狸殖吸虫致病：幼虫移行症与皮下结节"},{"name":"斯氏狸殖吸虫诊断与治疗：血清学 + 活检，吡喹酮"}]},{"sec":"第四节","name":"第四节 日本血吸虫","children":[{"name":"日本血吸虫形态：雌雄合抱与无侧棘虫卵"},{"name":"日本血吸虫生活史：唯一中间宿主是钉螺"},{"name":"日本血吸虫致病核心：虫卵肉芽肿"},{"name":"急性血吸虫病：发热、皮炎与嗜酸粒细胞增多"},{"name":"慢性与晚期血吸虫病：肝纤维化与门脉高压"},{"name":"日本血吸虫异位损害：脑与肺"},{"name":"日本血吸虫诊断：粪检与孵化法为首选"},{"name":"日本血吸虫流行与防治：吡喹酮与钉螺控制"}]},{"sec":"第五节","name":"第五节 布氏姜片虫","children":[{"name":"布氏姜片虫形态：人体最大的吸虫"},{"name":"布氏姜片虫生活史：扁卷螺与水生植物"},{"name":"布氏姜片虫致病与临床：机械损伤与中毒症状"},{"name":"布氏姜片虫诊断与防治：粪检虫卵 + 吡喹酮"}]}]}},{"id":"parasitology-ch5","course":"parasitology","title":"第六章 绦虫 · 框架导图","tree":{"name":"第六章 绦虫","children":[{"sec":"第一节","name":"第一节 链状带绦虫","children":[{"name":"链状带绦虫形态：头节小钩与七至十三支孕节"},{"name":"链状带绦虫生活史：猪为中间宿主，人可兼作终宿主与中间宿主"},{"name":"链状带绦虫致病：成虫症状轻、囊尾蚴病危害大"},{"name":"链状带绦虫诊断：孕节与虫卵，囊虫靠影像与血清学"},{"name":"链状带绦虫治疗与预防：吡喹酮、槟榔南瓜子与不生食猪肉"},{"name":"猪带绦虫与牛带绦虫鉴别：头节、孕节与囊虫风险"}]},{"sec":"第二节","name":"第二节 肥胖带绦虫","children":[{"name":"肥胖带绦虫形态：无小钩头节与十五至三十支孕节"},{"name":"肥胖带绦虫生活史：牛为中间宿主，人仅作终宿主"},{"name":"肥胖带绦虫临床表现与诊断：症状轻、靠孕节定种"},{"name":"肥胖带绦虫流行特点：牧区与生食牛肉习惯"}]},{"sec":"第三节","name":"第三节 细粒棘球绦虫","children":[{"name":"细粒棘球绦虫：犬为终宿主、羊与人为中间宿主"},{"name":"细粒棘球蚴病：肝肺囊性占位与压迫症状"},{"name":"细粒棘球蚴病诊断：超声 + 血清学，禁穿刺"},{"name":"细粒棘球蚴病治疗：手术、PAIR 与阿苯达唑"},{"name":"细粒棘球绦虫流行与防治：犬的管理是关键"}]},{"sec":"第四节","name":"第四节 多房棘球绦虫","children":[{"name":"多房棘球绦虫：狐与犬为终宿主，鼠为中间宿主"},{"name":"泡球蚴病：浸润性肝占位，似肝癌"},{"name":"泡球蚴病诊断与治疗：血清学 + 长期阿苯达唑"}]},{"sec":"第五节","name":"第五节 微小膜壳绦虫","children":[{"name":"微小膜壳绦虫：无需中间宿主、可自身感染"},{"name":"微小膜壳绦虫致病与诊断：儿童腹泻、粪检虫卵"},{"name":"微小膜壳绦虫流行与防治：卫生与重复治疗"}]},{"sec":"第六节","name":"第六节 曼氏迭宫绦虫","children":[{"name":"曼氏迭宫绦虫：裂头蚴经蛙蛇与剑水蚤传递"},{"name":"裂头蚴病：皮下游走性结节、眼与脑损害"},{"name":"裂头蚴病诊断与治疗：活检取虫 + 手术"}]}]}},{"id":"parasitology-ch6","course":"parasitology","title":"第七章 线虫 · 框架导图","tree":{"name":"第七章 线虫","children":[{"sec":"第一节","name":"第一节 似蚓蛔线虫","children":[{"name":"蛔虫形态：大型圆柱状成虫与蛔虫卵"},{"name":"蛔虫生活史：感染性虫卵经口、幼虫经肺移行"},{"name":"蛔虫致病：幼虫肺移行与成虫夺营养、钻孔"},{"name":"蛔虫并发症：胆道蛔虫、肠梗阻与胰腺炎"},{"name":"蛔虫诊断：粪检虫卵为首选"},{"name":"蛔虫流行与防治：阿苯达唑与改水改厕"}]},{"sec":"第二节","name":"第二节 毛首鞭形线虫","children":[{"name":"鞭虫形态与生活史：鞭状成虫、腰鼓形虫卵经口感染"},{"name":"鞭虫致病：肠黏膜损伤与轻度贫血"},{"name":"鞭虫诊断：粪检虫卵为主"},{"name":"鞭虫防治：甲苯达唑与卫生改善"}]},{"sec":"第三节","name":"第三节 蠕形住肠线虫","children":[{"name":"蛲虫形态与生活史：感染性虫卵经口或吸入后吞入"},{"name":"蛲虫致病：肛周瘙痒与异位损害"},{"name":"蛲虫诊断：透明胶带法（肛拭）为首选"},{"name":"蛲虫防治：阿苯达唑全家同治、重复疗程"}]},{"sec":"第四节","name":"第四节 钩虫","children":[{"name":"钩虫形态：十二指肠钩虫与美洲钩虫的鉴别"},{"name":"钩虫生活史：丝状蚴经皮肤感染"},{"name":"钩虫致病：钩蚴性皮炎与缺铁性贫血"},{"name":"钩虫性贫血临床特点与异食癖"},{"name":"钩虫诊断：饱和盐水漂浮法查虫卵"},{"name":"钩虫防治：阿苯达唑 + 补铁 + 穿鞋下田"}]},{"sec":"第五节","name":"第五节 粪类圆线虫","children":[{"name":"粪类圆线虫生活史：丝状蚴经皮肤与自身感染"},{"name":"粪类圆线虫致病：慢性腹泻与播散性感染"},{"name":"粪类圆线虫诊断：粪检幼虫而非虫卵"},{"name":"粪类圆线虫防治：伊维菌素为首选"}]},{"sec":"第六节","name":"第六节 旋毛虫","children":[{"name":"旋毛虫生活史：同一宿主兼终宿主与中间宿主"},{"name":"旋毛虫致病：幼虫移行致眼睑水肿与肌痛"},{"name":"旋毛虫诊断：血清学 + 肌肉活检"},{"name":"旋毛虫防治：阿苯达唑与肉类彻底加热"}]},{"sec":"第七节","name":"第七节 丝虫","children":[{"name":"丝虫形态与生活史：蚊叮咬传播的微丝蚴"},{"name":"丝虫致病：淋巴管炎、象皮肿与鞘膜积液"},{"name":"丝虫诊断：夜间血片查微丝蚴"},{"name":"丝虫防治：乙胺嗪与群体服药"}]},{"sec":"第八节","name":"第八节 结膜吸吮线虫","children":[{"name":"结膜吸吮线虫形态与生活史：结膜囊内的眼线虫"},{"name":"结膜吸吮线虫感染期与感染方式：L3 经蝇舐吸眼部"},{"name":"结膜吸吮线虫致病与临床：异物感、流泪与结膜炎症"},{"name":"结膜吸吮线虫诊断：翻转眼睑找虫体"},{"name":"结膜吸吮线虫防治：取出虫体、防蝇与犬猫管理"}]}]}},{"id":"parasitology-ch7","course":"parasitology","title":"第八章 医学节肢动物 · 框架导图","tree":{"name":"第八章 医学节肢动物","children":[{"sec":"第一节","name":"第一节 蜱","children":[{"name":"硬蜱形态：盾板与长口器"},{"name":"软蜱形态与生活史：无盾板、多次吸血"},{"name":"蜱的直接损害：蜱瘫痪与过敏"},{"name":"蜱媒疾病：莱姆病、森林脑炎与 Q 热"},{"name":"蜱叮咬处理与防护"}]},{"sec":"第二节","name":"第二节 恙螨","children":[{"name":"恙螨形态与生活史：仅幼虫寄生"},{"name":"恙螨致病：恙虫病与恙螨性皮炎"},{"name":"恙虫病诊断与防治：焦痂 + 多西环素"}]},{"sec":"第三节","name":"第三节 疥螨","children":[{"name":"疥螨形态与生活史：皮肤隧道内的寄生"},{"name":"疥疮临床：夜间剧痒与隧道"},{"name":"疥疮诊断与治疗：镜检找螨、氯菊酯外用"}]},{"sec":"第四节","name":"第四节 蠕形螨","children":[{"name":"蠕形螨形态与生活史：毛囊皮脂腺内寄生"},{"name":"蠕形螨致病：酒渣鼻样皮炎与睑缘炎"},{"name":"蠕形螨诊断与治疗：镜检 + 甲硝唑外用"}]},{"sec":"第五节","name":"第五节 蚊","children":[{"name":"蚊的生活史与传病：按蚊、库蚊、伊蚊"},{"name":"蚊的防治：清除孳生地 + 防叮咬"}]},{"sec":"第六节","name":"第六节 蝇","children":[{"name":"蝇的生活史与传病：机械携带与蝇蛆病"},{"name":"蝇的防治：垃圾与粪便管理"}]},{"sec":"第七节","name":"第七节 白蛉","children":[{"name":"白蛉生活史与传病：利什曼病媒介"},{"name":"白蛉防治：滞留喷洒与防叮咬"}]},{"sec":"第八节","name":"第八节 蚤","children":[{"name":"蚤的生活史与传病：鼠疫与斑疹伤寒"},{"name":"蚤的防治：灭鼠与宠物驱蚤"}]},{"sec":"第九节","name":"第九节 虱","children":[{"name":"虱的生活史与传病：流行性斑疹伤寒与回归热"},{"name":"虱的防治：衣物灭虱与个人卫生"}]}]}},{"id":"parasitology-ch8","course":"parasitology","title":"第九章 寄生虫病的诊断与防治 · 框架导图","tree":{"name":"第九章 寄生虫病的诊断与防治","children":[{"sec":"第一节","name":"第一节 病原学检查","children":[{"name":"粪便涂片与浓集法：寄生虫病诊断的第一线"},{"name":"虫卵定量与加藤法：评估感染度"},{"name":"肛拭与透明胶带法：蛲虫与带绦虫诊断"},{"name":"血涂片查疟原虫与微丝蚴：采血时机决定阳性率"},{"name":"骨髓、淋巴结穿刺与组织活检的适用范围"},{"name":"毛蚴孵化法与直肠黏膜活检：血吸虫诊断"}]},{"sec":"第二节","name":"第二节 免疫诊断、分子诊断与影像内镜","children":[{"name":"免疫诊断：抗体、抗原与快速试纸"},{"name":"分子诊断：PCR、qPCR 与 LAMP"},{"name":"影像与内镜在寄生虫病中的应用"}]},{"sec":"第三节","name":"第三节 抗寄生虫药物","children":[{"name":"抗寄生虫药总论：按虫种选药与用药原则"},{"name":"甲硝唑与替硝唑：原虫感染首选"},{"name":"氯喹与伯氨喹：疟疾治疗与抗复发"},{"name":"青蒿素类与 ACT：恶性疟首选方案"},{"name":"吡喹酮：吸虫与绦虫的广谱首选"},{"name":"阿苯达唑与甲苯达唑：肠道线虫与组织期寄生虫"},{"name":"伊维菌素：粪类圆线虫与疥疮首选"}]},{"sec":"第四节","name":"第四节 输血相关寄生虫病与综合防治","children":[{"name":"输血相关寄生虫病：疟疾、巴贝虫与恰加斯病"},{"name":"寄生虫病综合防治：控制传染源、切断传播、保护易感者"}]}]}}];
  if (typeof DATA === 'undefined') return;
  ADD.forEach(function (m) {
    if (!DATA.minds.some(function (x) { return x.id === m.id; })) DATA.minds.push(m);
  });
})();

;
/* story-doc-index.js —— 人文纪实目录层（只存元数据，正文按需加载）
 * 由 doc2story.js / doc2bio.js / doc2anat.js / doc2micro.js / doc2phys.js / doc2surg.js 生成，勿手改。
 * 当前收录：免疫学 16 篇 + 生物化学 20 篇 + 系统解剖学 24 篇 + 医学微生物学 12 篇 + 生理学 14 篇 + 外科学 42 篇 = 128 篇
 */
(function(){ window.DOC_INDEX = [{"id":"doc-anat-01","course":"anatomy","courseName":"系统解剖学","ord":1,"no":"第 1 篇","noShort":"","title":"第一刀","subtitle":"把一个人，摆成一个姿势","seriesTag":"第一篇　绪论 · 解剖学姿势与方位术语","brief":"这一篇讲第一课。 微观是：一个姿势。 身体直立，面向前方，两眼平视正前方，两足并拢，足尖向前，双上肢下垂于躯干的两侧，掌心向前。 这就是“解剖学姿势”。 它看起来毫无必要。 因为没","kw":"这一篇讲第一课。 微观是：一个姿势。 身体直立，面向前方，两眼平视正前方，两足并拢，足尖向前，双上肢下垂于躯干的两侧，掌心向前。 这就是“解剖学姿势”。 它看起来毫无必要。 因为没人是这样站着的。 我们站着的时候，手掌朝内；躺着的时候，手掌朝天；坐着的时候，腿是弯的。 而这个姿势，是一个“从来没有人保持过的姿势”。 为什么要有它？ 因为如果没有它，“上面”和“下面”就没有意义。 因为如果没有它，“左边”和“右边”会随着人翻身而改变。 因为如果没有它，两个医生说的是同一句话，指的却是两个地方。 所以解剖学的第一课，不是“认识器官”。 是“统一语言”。 宏观是：一间解剖室。 地下二层。 四张解剖台，四个小组，十六个人。 每张台上，盖着一块白布。 布下面，是一个人。 他们要在这一年里，把这个人“拆开”，再“装回去”。 而第一刀，不是“切”。 是“摆”。 把一个人，摆成一个他从来没有摆过的姿势。 第一章 早上七点四十 地下二层 四个人的第一次 四张台子 掀布 那双手 孙老师的第一句话 第二章 微观：一个没人保持过的姿势 六句话 为什么“掌心向前” 为什么“足尖向前” “即使倒置” 一个姿势的“历史” 第三章 微观：三条轴，三个面 三条轴 三个面 CT 和 MRI 的“三个面” 那件最容易错的事：左右 一句口诀 插页：一个姿势，八组词 八组方位术语（教材原文） 最容易错的一对：内/外 ≠ 内侧/外侧 三条轴、三个面 影像与“面” 【摸自己】十个定位 变异与畸形（教材原文） 第四章 微观剧场：把他摆正 那只手 为什么“转不动” 脚和头 林筱的问题 第一刀 第五章 五个人 孙德海：他说了三十一年同一句话 林筱：她从小就听“手术” 王浩：他怕 陈嘉：她画 庄师傅：他每天第一个到 第六章 心理：三种“第一次” “不好意思” 王浩的“不敢” 陈嘉的“本子” 那份“同意书” 第七章 【三毫米】：左和右 这一章为什么放在第一篇 CT 的“左” 为什么 CT 是“从脚往头看” 那个被“拦住”的案例 那个没被“拦住”的案例 三个“防错”的动作 第八章 第一次“找到” 第三周，那根“白线” 找的过程 “书上的”和“台上的” 学期末 那十七处不同 三月，家属来了 第九章 沟通：三句最难说的话 第一句：“我不会疼，但他会被记住” 第二句：“他‘来’了，我们才能‘学’” 第三句：“你回去问你爸，‘往上’是‘往头’还是‘往天花板’” 家属问的那个问题 第十章 如果换个老师 如果第一节课，直接“切” 如果没讲“他是老师” 如果没人说“书上和台上不一样” 如果没讲“左右” 四个“如果”，按成本排 第十一章 这一刀，值不值 账 “手”这件事 那个“姿势”的价格 学期末，陈嘉的那一页 第十二章 这些人为什么这样 王浩 林筱 陈嘉 孙德海 庄德明 第十三章 读完这一篇，你需要掌握的内容 解剖学姿势（六句，必背） 八组方位术语 三条轴、三个面 影像的“面”与“左右” 变异与畸形 解剖学的分科 【摸自己】十个定位 三句话 医学史：那个“不信”的人 1543 年，一本书 在这之前，解剖是“念书” 维萨里“下来”了 那些“肌肉人”为什么站着 代价 时间线 这一篇医学史要说的那一句话 附录：教材依据与撰写口径 教材依据（逐字引用部分） 教材外内容（按通行标准撰写） 一个诚实的提醒 孙德海 庄师傅 林筱 王浩","chapters":[{"id":"c01","title":"第一章 早上七点四十","kind":"story"},{"id":"c02","title":"第二章 微观：一个没人保持过的姿势","kind":"story"},{"id":"c03","title":"第三章 微观：三条轴，三个面","kind":"story"},{"id":"c04","title":"插页：一个姿势，八组词","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：把他摆正","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：三种“第一次”","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：左和右","kind":"story"},{"id":"c09","title":"第八章 第一次“找到”","kind":"story"},{"id":"c10","title":"第九章 沟通：三句最难说的话","kind":"story"},{"id":"c11","title":"第十章 如果换个老师","kind":"story"},{"id":"c12","title":"第十一章 这一刀，值不值","kind":"story"},{"id":"c13","title":"第十二章 这些人为什么这样","kind":"story"},{"id":"c14","title":"第十三章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"医学史：那个“不信”的人","kind":"history"},{"id":"c16","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":16,"hasChecklist":true,"kb":103},{"id":"doc-anat-02","course":"anatomy","courseName":"系统解剖学","ord":2,"no":"第 2 篇","noShort":"","title":"206 块","subtitle":"把一箱骨头，数成一个人","seriesTag":"第二篇　第一章运动系统 · 骨的数目与构造","brief":"十月的第二个星期二，孙德海把一只灰绿色的塑料箱推到四个人面前。 箱子有鞋盒那么大，比鞋盒沉得多。他两手抱起来放下的时候，里面发出一声闷响，不是金属，也不是木头，是那种又干又硬、彼此","kw":"十月的第二个星期二，孙德海把一只灰绿色的塑料箱推到四个人面前。 箱子有鞋盒那么大，比鞋盒沉得多。他两手抱起来放下的时候，里面发出一声闷响，不是金属，也不是木头，是那种又干又硬、彼此摩擦的声音。 他说： “这是 4 号。你们把它拼起来。” “拼完了，数一遍。” “数清楚了，再来找我。” 第一篇讲的是“一个姿势”。 这一篇讲的是：一个数字。 教材第一页第一句话，几乎就是这个数字—— “成人有 206 块骨，其中 6 块听小骨属于感觉器。” 这句话看起来只是一个事实。但它其实是一句很滑的话，因为它省略了两个关键问题： 第一，这 206 块，是谁的 206 块？ 第二，为什么是 206，而不是 200，也不是 210？ 四个人把 4 号箱里的骨头拼完，数出来的数字是——207。 从那天起，那个数字就成了他们四个人心里的一根刺。 第一章 一箱 开箱 庄师傅的本子 挡车工 三句话 第一块 箱底 那天下午的最后一个动作 第二章 微观：206 是怎么数出来的 那个“6”为什么要单独拎出来 数错的四个地方 形态：四类，加一类 含气骨：名字里藏着一个警告 骺：那个会消失的东西 回到那个 207 第三章 微观：切开一块骨头 第一层：骨膜 第二层：骨质 扁骨的两块板 第三层：骨髓 血管：三套系统 神经：骨折为什么那么疼 一个下午的锯 插页：一块骨头的说明书 A　从外到内：三层 B　从软到硬：两种成分 C　从“两块”到“一块”：两种发生 D　骨表面的那些词 E　【摸自己】二十六个点 第四章 微观剧场：拼一具 分堆 脊柱：二十四节，三种人 肋：十二对，左右怎么分 腕骨：一袋石子 十月十六日：206 十月二十三日：207 争论 “算不算，取决于你怎么定义一块” 孙德海的 208 第五章 五个人 王浩：爷爷的那条腿 陈嘉：那个鼓包 赵明：三个数字 林筱：她爸的那台手术 孙德海：他自己的册子 第六章 心理：最想让它等于 206 四种“想让它对” “让它等于 206” 为什么要花一个月数骨头 那一小块骨头，最后放在哪 第七章 【三毫米】：那两三毫米 一条缝，几毫米 骺板里的四层 它也是你身上最脆弱的地方 骨桥 一个数字 期限 第八章 【那个名字】：芝麻 一个希腊词 一颗西瓜大的芝麻 它到底干什么 解剖学里两套名字在打架 另一颗芝麻：豌豆骨 名字的代价 第九章 长上 四步 谁在长 四个“长不上”的地方 王浩的爷爷 那两厘米是什么 塑形：孩子的特权 那年冬天，王浩回家 第十章 沟通：三句“会长上” 赵明：第一个举手 王浩：说得太保守 林筱：问了一个问题 模板 一个真实的例子 最后一句 第十一章 这一块，值多少钱 四种骨 价钱 骨库：一块骨头怎么变成“材料” 那一个问题 “废物”和“材料”之间 一个补充：那间屋子里的 4 号 医学史：把一块骨头种进鸡冠里的人 农家最小的那个孩子 哥哥的解剖学校 那个问题 那只鸡 他到底证明了什么 他的收藏 时间线 他追的是什么 第十二章 读完这一篇，你需要掌握的内容 五个数字 五类骨 三层 两种成分 两个过程 长骨的七个词 血供三系统 骨折愈合四期 三个“不一样” 三句话 自测：五个判断题 最后一句 附录：教材依据与撰写口径 教材原文（逐字引用部分） 教材之外的内容（通行标准／临床共识，本篇已作标注说明） 医学史部分 虚构部分声明 体例说明 林筱 王浩 陈嘉","chapters":[{"id":"c01","title":"第一章 一箱","kind":"story"},{"id":"c02","title":"第二章 微观：206 是怎么数出来的","kind":"story"},{"id":"c03","title":"第三章 微观：切开一块骨头","kind":"story"},{"id":"c04","title":"插页：一块骨头的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：拼一具","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：最想让它等于 206","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：那两三毫米","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：芝麻","kind":"story"},{"id":"c10","title":"第九章 长上","kind":"story"},{"id":"c11","title":"第十章 沟通：三句“会长上”","kind":"story"},{"id":"c12","title":"第十一章 这一块，值多少钱","kind":"story"},{"id":"c13","title":"医学史：把一块骨头种进鸡冠里的人","kind":"history"},{"id":"c14","title":"第十二章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":true,"kb":133},{"id":"doc-anat-03","course":"anatomy","courseName":"系统解剖学","ord":3,"no":"第 3 篇","noShort":"","title":"那根断过的骨头","subtitle":"人体所有的“连”，都是在“稳”和“动”之间谈成的一笔交易","seriesTag":"第三篇　第一章运动系统 · 骨连结与颈干角","brief":"寒假回来的第一个星期一，王浩走进解剖室，手里夹着一个牛皮纸袋。 袋子上写着“皖北县医院 影像科”。 他把袋子放在孙德海桌上，说： “老师，我把我爷爷的片子带回来了。” 孙德海把片子","kw":"寒假回来的第一个星期一，王浩走进解剖室，手里夹着一个牛皮纸袋。 袋子上写着“皖北县医院 影像科”。 他把袋子放在孙德海桌上，说： “老师，我把我爷爷的片子带回来了。” 孙德海把片子抽出来，对着窗户看了一会儿。 窗外下雪，光很白，片子上的骨头黑得很清楚。 他看了很久，然后说了一句： “你知道你爷爷这条腿，坏的不是一根骨头吧。” 第一篇讲“一个姿势”。 第二篇讲“一个数字”。 这一篇讲“一个连接”。 书上把这件事叫“骨连结”：两百零六块骨头，怎么连成一个能站、能走、能拿东西的整体。 但“连”这个字，在人体上是一个非常贵的字。 因为人体的“连”，必须在两件事之间谈成—— 要稳，还是要动。 颅骨要最稳，所以用“缝”把几块骨焊死，一点都不能动； 椎体之间要一点动，所以用椎间盘垫着，能压、能扭、能缓冲； 肩关节要最大幅度动，所以它的窝浅得只能包住股骨头的三分之一，代价是它最容易脱位； 髋关节要承重，所以它的窝深，包住大半，代价是它动不了那么开。 每一个关节，都是一次妥协的结果。 这一篇，讲的是一次失败的妥协—— 一根断过的骨头，在一个错误的位置上长上了，然后它把自己连着的所有东西，都拖下了水。 第一章 一张片子 这张片子怎么来的 怎么看一张骨盆正位片 那张片子上的东西 孙德海没说结论 那天下午，四个人在食堂 第二章 微观：三种“连” 第一种：纤维连结 第二种：软骨连结 那个垫子：椎间盘 耻骨联合：那个会“开”的连结 第三种：骨性结合 三种“连”，一条谱 第三章 微观：一个关节里有什么 定义 零件一：关节面 零件二：关节囊 零件三：关节腔 配件 一个关节的“账” 插页：一个关节的说明书 A　一条谱：三种连 B　三个零件 C　六个配件 D　能怎么动：五种基本运动 E　【摸自己】十条关节线 F　一句话总表 第四章 微观剧场：颈干角 四个人的沉默 四根筷子 拉不住会怎么样 为什么角会变小 一个更早的问题：这个角是哪来的 片子上的第二件事 那张片子上的四个诊断 一件事 第五章 五个人 王浩：第二次电话 林筱：她爸的三种答案 陈嘉：三个数 赵明：他奶奶的腰 孙德海：他父亲 第六章 心理：妥协 三个人的困惑 妥协不是退让 那次没做的手术 那一页的空白 第七章 【三毫米】：那层软骨 有多厚 它没有血 它不会疼 它不会长回来 磨损的四步 一个可以算的账 那三毫米的账 第八章 【那个名字】：关节 两个字 英文只说了一半 一个名字的代价 一个词的年纪 第九章 稳与不稳 教材里的四句话 一句话：最薄的地方，最先坏 踝：为什么总是“崴脚” 一条谱 一条统计 最后一句话 第十章 一根骨头断过，坏了多少关节 第一环：短 第二环：骨盆 第三环：腰 第四环：对侧膝 第五环：步态 第六环：不动 一个圈 链子可以在任何一环打断 王浩的那个问题 第十一章 沟通：三句最难说的话 第一种：医生式 第二种：恐吓式 第三种：商量式 为什么“还给他”这么难 那个电话 最后一句 医学史：兄弟俩 一个说“不能”的人 他怎么走到这一步 那篇论文讲了什么 他的弟弟来了 兄弟为什么翻脸 两笔遗产 那一句“不能”，撑起了什么 时间线 那句话 第十二章 读完这一篇，你需要掌握的内容 三种连 关节三要素 六个配件 五种运动 关节分类 稳与不稳：四个“最薄” 颈干角 软骨的三个“无” 代偿链六环 三句话 自测：五道题 最后一句 ","chapters":[{"id":"c01","title":"第一章 一张片子","kind":"story"},{"id":"c02","title":"第二章 微观：三种“连”","kind":"story"},{"id":"c03","title":"第三章 微观：一个关节里有什么","kind":"story"},{"id":"c04","title":"插页：一个关节的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：颈干角","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：妥协","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：那层软骨","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：关节","kind":"story"},{"id":"c10","title":"第九章 稳与不稳","kind":"story"},{"id":"c11","title":"第十章 一根骨头断过，坏了多少关节","kind":"story"},{"id":"c12","title":"第十一章 沟通：三句最难说的话","kind":"story"},{"id":"c13","title":"医学史：兄弟俩","kind":"history"},{"id":"c14","title":"第十二章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":true,"kb":130},{"id":"doc-anat-04","course":"anatomy","courseName":"系统解剖学","ord":4,"no":"第 4 篇","noShort":"","title":"膝盖里那两道交叉","subtitle":"人体最不稳定的关节，靠四根绳子站着","seriesTag":"第四篇　第一章运动系统 · 膝关节与交叉韧带","brief":"四月的一个星期六，陈嘉去看她高中同学打球。 大学体育馆，木地板，灯很亮。 她同学叫周芷，十九岁，大二，一米七二，打小前锋。 第三节还剩下四分钟，周芷抢一个前场篮板。 她跳起来，两只","kw":"四月的一个星期六，陈嘉去看她高中同学打球。 大学体育馆，木地板，灯很亮。 她同学叫周芷，十九岁，大二，一米七二，打小前锋。 第三节还剩下四分钟，周芷抢一个前场篮板。 她跳起来，两只手抓住球，落地的时候右脚踩在别人的脚背上。 “啪。” 这个声音，陈嘉在观众席上听见了。 不是“咔”，不是“咚”，是“啪”——像一根很紧的橡皮筋，被人一下扯断。 周芷倒在地上，两只手抱着右膝，脸埋在膝盖里。 第一篇讲姿势。 第二篇讲数目。 第三篇讲“连”。 这一篇讲“稳”。 人体的所有关节里，膝关节是最不稳定的一个。 它的骨头，几乎“搭不起来”： 上面是两个球（股骨内、外侧髁）； 下面是一个几乎平的平台（胫骨内、外侧髁）； 前面浮着一块籽骨（髌骨）。 你把两个球放在一个平板上，它们会滚下来。 所以膝盖不是靠骨头站稳的。 它是靠“绳子”站住的。 四根主要的绳子： 绳子 位置 拉什么 髌韧带 前面 股四头肌 → 胫骨粗隆（伸膝） 胫侧副韧带 内侧 防膝外翻 腓侧副韧带 外侧 防膝内翻 前、后交叉韧带 关节正中 防胫骨前移、后移 这一篇的主角，是那两根在关节中央交叉的。 它们叫“前交叉”和“后交叉”。 它们断的时候，会发出“啪”的一声。 而这一声之后，一个十九岁的人的膝盖，就开始了一场倒计时。 第一章 那一声 第三节 她笑了 十分钟后 校医院 “有点松” 她第一次听见“前交叉”这三个字 第二章 微观：一个搭不起来的关节 教材怎么说的 三个“不稳” 所以它靠什么站住 一个“不划算”的设计 一个“进化”的账单 第三章 微观：四条绳子 第一根：髌韧带 第二根：胫侧副韧带 第三根：腓侧副韧带 第四、第五根：交叉韧带 它们拉什么 一个姿势，两个敌人 插页：一个膝盖的说明书 A　三块骨：为什么“搭不起来” B　五根绳子 C　两块垫子 D　滑膜：全身最“舍得”的一层 E　能怎么动 F　【摸自己】十个点 G　三个查体（名词先记住，第四章讲） 第四章 微观剧场：三个查体 先看 再摸 第一个查体：Lachman “软终点” 第二个查体：前抽屉 第三个查体：轴移 另外两个查体 “片子正常” 陈嘉的手 第五章 五个人 陈嘉：那一秒钟 周芷：我怕的不是疼 周芷她妈 王浩：两种“没接好” 林筱：必须手术吗 孙德海：他漏诊的那一例 赵明：自己给自己做不出来 第六章 心理：为什么“不敢跳” “打软腿”的三种原因 怕，是对的 有用的怕，和没用的怕 修的是韧带，不是恐惧 一个数字 周芷那句话 第七章 【三毫米】：红区与白区 一条“血线” 血意味着什么 所以只有两种手术 切掉一块，代价是多少 周芷的那一块 那三毫米 第八章 【那个名字】：前和后 一个让人糊涂的名字 按“起点”命名 问题：另一端呢 名字选了“一端” 临床怎么办 一个更大的问题 第九章 断了一条，会连累什么 第一环：胫骨往前跑 第二环：半月板被“挤” 第三环：软骨被“剪” 一个数字 倒计时的三根指针 周芷的那台手术 半年后 第十章 沟通：三句“还能不能打球” 第一种：安慰式 第二种：数字式 第三种：说条件 为什么不能说“九个月” 如果换个老师 周芷的那个问题 医学史：给膝盖造一条绳子的人 一个“没法治”的病 一个布里斯托尔的外科医生 那条阔筋膜 当时的人怎么看他 后来的人 时间线 他想的不是“断了” 第十一章 读完这一篇，你需要掌握的内容 三块骨，为什么“","chapters":[{"id":"c01","title":"第一章 那一声","kind":"story"},{"id":"c02","title":"第二章 微观：一个搭不起来的关节","kind":"story"},{"id":"c03","title":"第三章 微观：四条绳子","kind":"story"},{"id":"c04","title":"插页：一个膝盖的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：三个查体","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么“不敢跳”","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：红区与白区","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：前和后","kind":"story"},{"id":"c10","title":"第九章 断了一条，会连累什么","kind":"story"},{"id":"c11","title":"第十章 沟通：三句“还能不能打球”","kind":"story"},{"id":"c12","title":"医学史：给膝盖造一条绳子的人","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":115},{"id":"doc-anat-05","course":"anatomy","courseName":"系统解剖学","ord":5,"no":"第 5 篇","noShort":"","title":"背上那块板","subtitle":"一根针要穿过几层，才能到那片水里","seriesTag":"第五篇　第九章神经系统 · 脊髓被膜与腰穿","brief":"十一月的一个下午，神经内科病房走廊。 一个五十多岁的女人，拦住了推着治疗车的护士。 “你们要给他抽脊髓？” 护士说： “是腰穿，抽一点脑脊液。” “抽脊髓会变傻的！” “我们村里有","kw":"十一月的一个下午，神经内科病房走廊。 一个五十多岁的女人，拦住了推着治疗车的护士。 “你们要给他抽脊髓？” 护士说： “是腰穿，抽一点脑脊液。” “抽脊髓会变傻的！” “我们村里有个人，抽完就傻了！” “你们不能抽！” 她的儿子站在病房门口，二十二岁，发热、头痛一周，脖子发硬。医生怀疑是病毒性脑膜炎，需要脑脊液化验。 孙德海带着四个人，站在走廊的另一头，看着这一幕。 他没有上前。 他跟四个人说： “你们看着。” “这就是这一篇要讲的东西。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲“连”。 第四篇讲“稳”。 这一篇讲“进去”。 一根针，从后背扎进去，要穿过什么，才能到那片水里？ 答案在教材里，只有一句话： “腰椎棘突宽短呈板状，水平伸向后方。各棘突的间隙较宽，临床上可于此进行腰椎穿刺术。” “呈板状”——这三个字，是这一篇的标题。 腰椎的棘突，不是一根一根的“刺”，是一块一块的“板”。 它们平着往后伸，一块压着一块，中间留着缝。 所以你能从缝里进去。 而胸椎的棘突是“叠瓦状”的——斜着往下压，一块盖住一块。 所以胸椎扎不进去。 “同样的骨头，长成两种样子，就决定了两种命运。” 第一章 那块板 那个病人 走廊上的那句话 赵明去了 李医生 病人自己说了话 孙德海的话 那天晚上的作业 第二章 微观：七层 第一层：皮肤 第二层：浅筋膜 第三层：深筋膜 第四层：肌层 第五、六层：棘上韧带、棘间韧带 第七层：黄韧带 七层之外 那条“最短的路” 第三章 微观：背上那些肌和膜 第一层：斜方肌 第二层：背阔肌 第三层：肩胛提肌、菱形肌 第四层：竖脊肌 那块“板”：胸腰筋膜 一个“筒” 三个“三角” 插页：一条穿刺路径的说明书 A　七层（正中入路） B　四次“感觉转换” C　定位：怎么找到 L3-4 D　为什么是 L3-4 E　椎管里的三层膜 F　【摸自己】背上十个标志 G　一句话总表 第四章 微观剧场：三次落空 核对 摆体位 定位 消毒、铺巾、麻醉 进针 第一次落空 “三次落空” “腿麻了一下” 测压、留标本 拔针 玻璃外面 那张图 第五章 五个人 林筱：三管 王浩：那块压疮 陈嘉：图是直的，人是斜的 赵明：马尾是“浮”着的 孙德海：他第一次腰穿 第六章 心理：为什么“抽脊髓会变傻” 三个误解 为什么这个误解这么顽固 不要“纠正”，要“给一个更好的说法” 历史上有过“真的” 一句道歉 第七章 【三毫米】：黄韧带 它在哪 多厚 为什么是“黄”的 它干什么 它也会“坏” 同一扇门，两种命运 第八章 【那个名字】：马尾 一条“尾巴” 这个比喻有多准 为什么这个名字是“礼物” 但它也是“警报” 名字里的“分寸” 第九章 为什么是 L3-4 一个“相对”的过程 为什么这很重要 为什么偏偏是 L3-4 新生儿是例外 一个“安全窗”的代价 第十章 沟通：三句“会不会瘫” 第一句：会不会瘫 第二句：会不会傻 第三句：会不会留后遗症 一个原则 如果换个老师 那个母亲后来做的事 医学史：那根针 一个“不该动”的地方 奎因克 他面对的是什么 从“治”到“查” 麻醉：另一个故事 那段“黑历史” 把“痛”降下来 时间线 一百三十年 第十一章 读完这一篇，你需要掌握的内容 七层（正中入路） 四次“手感” 定位三步 为什么是 L3-4 三层膜与两个腔 腰椎棘突 vs 胸椎棘突 背肌五块 胸腰筋膜 ","chapters":[{"id":"c01","title":"第一章 那块板","kind":"story"},{"id":"c02","title":"第二章 微观：七层","kind":"story"},{"id":"c03","title":"第三章 微观：背上那些肌和膜","kind":"story"},{"id":"c04","title":"插页：一条穿刺路径的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：三次落空","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么“抽脊髓会变傻”","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：黄韧带","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：马尾","kind":"story"},{"id":"c10","title":"第九章 为什么是 L3-4","kind":"story"},{"id":"c11","title":"第十章 沟通：三句“会不会瘫”","kind":"story"},{"id":"c12","title":"医学史：那根针","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":124},{"id":"doc-anat-06","course":"anatomy","courseName":"系统解剖学","ord":6,"no":"第 6 篇","noShort":"","title":"九米","subtitle":"一条从嘴里通到外面的路","seriesTag":"第六篇　第二章消化系统 · 食管与胃","brief":"周师傅今年五十八，河南林州人，在北京做木工。 他第一次觉得“不对”，是三个月前。 在工地食堂吃米饭，一口下去，咽到胸口，停了一下。 就一下。 他喝了一口水，顺下去了。 他没说话。 ","kw":"周师傅今年五十八，河南林州人，在北京做木工。 他第一次觉得“不对”，是三个月前。 在工地食堂吃米饭，一口下去，咽到胸口，停了一下。 就一下。 他喝了一口水，顺下去了。 他没说话。 第一篇讲姿势。 第二篇讲数目。 第三篇讲“连”。 第四篇讲“稳”。 第五篇讲“进去”。 这一篇讲“一路”。 从嘴到肛门，一条管子，大约九米。 食管 25 厘米，小肠 5 到 7 米，大肠 1.5 米。 食物走完这条路，要一天到三天。 而这条路，是人体上唯一一条“两头都通到外面”的路。 这句话，听起来像废话。 但它改变了整个医学对“身体”的理解。 消化管的内腔，在解剖学上，属于“体外”。 你吃下去的东西，一直到被“吸收”进肠壁之前，都不算“进了身体”。 它在你身体里，但不在你“里面”。 它走的那条路，是一条“穿在身体里的隧道”。 这一篇讲的，就是这条隧道的三段路，和它最窄的那三个地方。 第一章 噎 那四个字 医生问了一句 他哥 为什么不去查 老李 诊室里的那三分钟 走廊上 下午两点 第二章 微观：九米 一条“两头通外面”的路 “体外” 这个“体外”，有多重要 四层 九米，两百平方米 那条“线”画错了 第三章 微观：跟着一口米饭走一趟 口腔：第一站 咽：一个“岔路口” 食管：三个“卡口” 贲门：一道“线” 胃：一个“袋子” 胃壁：三层肌 为什么胃不消化自己 十二指肠：一个“C” 小肠：五到七米 Peyer 斑 大肠：三个“身份证” 阑尾：一根“蚯蚓” 直肠：并不直 肛管：一条“齿状线” 插页：九米的说明书 A　九米怎么算 B　壁的四层 C　食管的三个狭窄 D　胃 E　小肠 F　大肠 G　【摸自己】消化管的体表投影 H　一句话总表 第四章 微观剧场：那根管子 术前 麻药 进镜 “空”的管子 二十五厘米 碘染 继续往里 十二指肠 退镜 走廊上 第五章 五个人 王浩：两个“没早查” 陈嘉：一根九米的绳子 林筱：为什么一发现就是晚期 赵明：活的 孙德海：他第一次做胃镜 第六章 心理：为什么“咽不下”这么难说 为什么三个月才来 为什么“不去查” “命”和“病” 林州 医学的第一步 他问了一句 第七章 【三毫米】：没有浆膜的那一层 五层 病变到哪儿了 第五层 什么叫“没有浆膜” 对比：胃癌的“两条路” 那三毫米的账 为什么“早”这么难 第八章 【那个名字】：十二个手指 一个奇怪的数 没有尺子的时候 “十二”准不准 但“十二”没被改掉 那些“不准”的名字 一个名字的“寿命” 第九章 一条管子里的“别人” 一个“群落” 它们干什么 免疫：国境线上的兵 抗生素的代价 把“别人”请回来 态度的转变 那一句 第十章 沟通：三句“能不能治好” 第一句：能治好吗 第二句：要花多少钱 第三句：以后还能吃饭吗 第四个问题 那个“签”字 医学史：那个胃上的洞 一声枪响 一个军医 一个“窗口” 一个“不自由”的人 一段“伦理”的争议 后来的圣马丁 时间线 九米，两百年 第十一章 读完这一篇，你需要掌握的内容 九米 四层壁 食管三个狭窄 胃 小肠 大肠 McBurney 点 没有浆膜 “体外”与菌群 三句话 自测：五道题 最后一句 附录：教材依据与撰写口径 教材原文（逐字引用或直接转述） 教材之外的通行内容（临床共识，本篇已标注使用） 医学史部分 虚构部分声明 体例说明 王浩 陈嘉 林筱 赵明 孙德海 周师傅 李","chapters":[{"id":"c01","title":"第一章 噎","kind":"story"},{"id":"c02","title":"第二章 微观：九米","kind":"story"},{"id":"c03","title":"第三章 微观：跟着一口米饭走一趟","kind":"story"},{"id":"c04","title":"插页：九米的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：那根管子","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么“咽不下”这么难说","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：没有浆膜的那一层","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：十二个手指","kind":"story"},{"id":"c10","title":"第九章 一条管子里的“别人”","kind":"story"},{"id":"c11","title":"第十章 沟通：三句“能不能治好”","kind":"story"},{"id":"c12","title":"医学史：那个胃上的洞","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":129},{"id":"doc-anat-07","course":"anatomy","courseName":"系统解剖学","ord":7,"no":"第 7 篇","noShort":"","title":"不说话的器官","subtitle":"肝疼的时候，已经晚了","seriesTag":"第七篇　第二章消化系统 · 肝与胆囊","brief":"刘慧兰，五十二岁，超市理货员。 她是被“疼”醒的。 凌晨两点，右上腹，一阵“绞”。 不是“闷”，是“绞”——像有人用一只手，攥住了她的肝，然后“拧”。 疼往右肩、右后背“窜”。 她","kw":"刘慧兰，五十二岁，超市理货员。 她是被“疼”醒的。 凌晨两点，右上腹，一阵“绞”。 不是“闷”，是“绞”——像有人用一只手，攥住了她的肝，然后“拧”。 疼往右肩、右后背“窜”。 她蜷在床上，出了一身汗。 她丈夫说：“去医院。” 她说：“等天亮。” 她忍到四点。 四点十分，她吐了。 吐完，还是疼。 第一篇讲姿势。 第二篇讲数目。 第三篇讲“连”。 第四篇讲“稳”。 第五篇讲“进去”。 第六篇讲“一路”。 这一篇讲“沉默”。 人体上有一个器官，它坏了，你“感觉”不到。 它叫肝。 为什么感觉不到？ 因为肝的“实质”里，没有痛觉神经。 肝只有外面那一层“包膜”，有神经。 所以—— 肝里面长了一个三厘米的东西，你“什么都不知道”。 等到包膜被“撑”起来，你才“疼”。 而那时候，它已经“很大”了。 这一篇，讲的就是这个“沉默”，和一次“被吵醒”。 第一章 那一阵疼 她忍了 四点十分 急诊的那几个动作 为什么“吸气会疼” 为什么是“右肩” B 超 “顺便” 那句话 走廊上 第二章 微观：肝在哪儿 它在哪儿 上界：三点连线 下界：一条“肋弓” 它“压”着谁 那个“脓肿” 两个面，一个“H” 三个“肝门” 八个段 第三章 微观：为什么它不说话 第一个理由：没有痛觉 第二个理由：没有“动作” 第三个理由：有“储备” 三个理由，一个结果 对比：胆囊为什么会“喊” 孙德海的那句话 插页：肝与胆的说明书 A　肝的位置：三条线 B　两面、四缘、四叶 C　三个肝门 D　八段：为什么这么分 E　胆囊 F　肝外胆道与胆汁的路 G　【摸自己】肝胆的体表定位 H　一句话总表 第四章 微观剧场：那台腹腔镜 摆位置 打气 四个孔 找那个“三角” “安全视野” 夹、切、剥 那个“结节” 关腹 第五章 五个人 陈嘉：画不出来 林筱：怎么“早” 王浩：两个“疼” 赵明：不像游戏了 张主任：那一台 第六章 心理：为什么“没感觉”最危险 “我身体一直很好” “感觉”是怎么来的 “乐观偏差” 那 70% 她的那句话 孙德海的那句话 第七章 【三毫米】：肝包膜 两层 多厚 神经在哪儿 一个“手术”的例子 肝的“血” 那一到两毫米 第八章 【那个名字】：Calot 三角 一个“三角” 那个人 一个“误会” 名字的“价值” 它也是“雷区” Mirizzi 一个“安全”的办法 名字的“另一面” 第九章 一条路：胆汁的三条路 胆汁是什么 第一条路：不吃饭的时候 第二条路：吃饭的时候 第三条路：切掉胆囊以后 三个“卡口”，三种“病” 那条路的“尽头” 那条路的“意义” 第十章 沟通：三句“要不要切” 第一句：肝能长回来吗 第二句：要不要化疗 第三句：还能上班吗 她妹妹的那句话 那个“值不值” 医学史：那粒“陌生”的东西 一个“奇怪”的问题 收集“血” 一九六五年 它是什么 一粒“东西”的力量 那个“沉默”的连接 时间线 一句话 第十一章 读完这一篇，你需要掌握的内容 肝的位置 两面、四叶 三个肝门 八段与肝裂 胆囊 肝外胆道 胆汁的两条路 三个卡口，三种病 三个“不说话”的理由 肝包膜 三句话 自测：五道题 最后一句 附录：教材依据与撰写口径 教材原文（逐字引用或直接转述） 教材之外的通行内容（临床共识，本篇已标注使用） 医学史部分 虚构部分声明 体例说明 陈嘉 林筱 王浩 赵明 孙德海 刘慧兰 张主任","chapters":[{"id":"c01","title":"第一章 那一阵疼","kind":"story"},{"id":"c02","title":"第二章 微观：肝在哪儿","kind":"story"},{"id":"c03","title":"第三章 微观：为什么它不说话","kind":"story"},{"id":"c04","title":"插页：肝与胆的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：那台腹腔镜","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么“没感觉”最危险","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：肝包膜","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：Calot 三角","kind":"story"},{"id":"c10","title":"第九章 一条路：胆汁的三条路","kind":"story"},{"id":"c11","title":"第十章 沟通：三句“要不要切”","kind":"story"},{"id":"c12","title":"医学史：那粒“陌生”的东西","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":118},{"id":"doc-anat-08","course":"anatomy","courseName":"系统解剖学","ord":8,"no":"第 8 篇","noShort":"","title":"一口气走的路","subtitle":"从鼻子到肺泡，二十三级分支","seriesTag":"第八篇　第三章呼吸系统 · 气管与肺","brief":"豆豆三岁两个月，男孩。 他一边跑，一边吃花生。 奶奶在后面追：“别跑！吃完再跑！” 他回头笑了一下。 然后，他呛了。 第一篇讲姿势。 第二篇讲数目。 第三篇讲“连”。 第四篇讲“稳","kw":"豆豆三岁两个月，男孩。 他一边跑，一边吃花生。 奶奶在后面追：“别跑！吃完再跑！” 他回头笑了一下。 然后，他呛了。 第一篇讲姿势。 第二篇讲数目。 第三篇讲“连”。 第四篇讲“稳”。 第五篇讲“进去”。 第六篇讲“一路”。 第七篇讲“沉默”。 这一篇讲“岔路”。 一口气，从鼻子进去，到肺泡，要走一条“二十三级分支”的路。 每一级，都“分叉”。 分叉的地方，就有“选择”。 而人体的“选择”，不是“随机”的。 它有一条规定： 越“直”的路，越“容易”走。 所以，一颗花生米，从气管掉下来，它不会“拐弯”。 它直着走。 它掉进了右边。 第一章 那颗花生 那三分钟 “没事了” 第二天 第五天 第七天 六天 那句问话 听诊 胸片上的两件事 九天 第二章 微观：一条路 两个“半” 喉：一道“活瓣” 喉腔的三段，和一个“最窄” 气管：为什么是“C”形 气管切开，切在哪儿 隆嵴 左右不一样 “八比二” 第三章 微观：肺和那层膜 一尖、一底、三面、三缘 肺门与肺根 右三左二 肺段 胸膜：两层 胸膜腔：负压 肋膈隐窝 两条“界” 膈 插页：一口气的说明书 A　上下呼吸道 B　喉：四块软骨，三段腔 C　气管 D　左右主支气管：一切“不对称”的源头 E　肺 F　胸膜 G　两条“界” H　膈的三个裂孔 I　【摸自己】呼吸系统的体表标志 J　一句话总表 第四章 微观剧场：那根镜子 为什么要全麻 过声门 气管 右主支气管 “一夹就碎” 一块一块 肉芽 各段 退 第五章 五个人 赵明：不像隧道 陈嘉：画不下去 林筱：左边怎么办 王浩：两个方向 周医生：她取过什么 第六章 心理：为什么“好了”最危险 “看见”的错觉 “不哭就好了” 那个“安静期” “肺炎”的思维 一个数 她问的那句话 第七章 【三毫米】：一张膜 六层 为什么这么薄 什么会让它变厚 表面活性物质 一把“尺” 第八章 【那个名字】：龙骨 一个拉丁词 船底那条梁 从里面看 三个名字，一个东西 名字的“视角” 一个“警告” 第九章 两条边界 差两个肋 为什么“进不去” 积液为什么先积在那儿 穿刺：为什么扎“上缘” 气胸的“另一个点” 那个“角落” 第十章 沟通：三句“要不要做” 第一句：取不出来怎么办 第二句：全麻有没有影响 第三句：以后还会不会呛 那两个动作 奶奶的一句话 最好的治疗 医学史：抽屉里的东西 一个吞剑的人 一个手很巧的人 一个抽屉 一部法律 时间线 那个抽屉 第十一章 读完这一篇，你需要掌握的内容 上下呼吸道 喉 气管 左右主支气管 肺 胸膜与胸膜腔 肋膈隐窝 两条“界” 膈的三个裂孔 三句话 自测：五道题 最后一句 附录：教材依据与撰写口径 教材原文（逐字引用或直接转述） 教材之外的通行内容（临床共识，本篇已标注使用） 医学史部分 虚构部分声明 体例说明 赵明 陈嘉 林筱 王浩 孙德海 豆豆 豆豆奶奶 周医生","chapters":[{"id":"c01","title":"第一章 那颗花生","kind":"story"},{"id":"c02","title":"第二章 微观：一条路","kind":"story"},{"id":"c03","title":"第三章 微观：肺和那层膜","kind":"story"},{"id":"c04","title":"插页：一口气的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：那根镜子","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么“好了”最危险","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：一张膜","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：龙骨","kind":"story"},{"id":"c10","title":"第九章 两条边界","kind":"story"},{"id":"c11","title":"第十章 沟通：三句“要不要做”","kind":"story"},{"id":"c12","title":"医学史：抽屉里的东西","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":112},{"id":"doc-anat-09","course":"anatomy","courseName":"系统解剖学","ord":9,"no":"第 9 篇","noShort":"","title":"两颗豆子和一根管子","subtitle":"从腰到尿道，一条越走越窄的路","seriesTag":"第九篇　第四章泌尿系统 · 肾与输尿管","brief":"凌晨两点十分，急诊。 一个四十来岁的男人，弯着腰，一只手扶着墙，一只手按在右侧腰上。 他不是走过来的，是挪过来的。 护士问： “哪儿疼？” 他抬起头，脸是白的，额头上有汗。 “腰。","kw":"凌晨两点十分，急诊。 一个四十来岁的男人，弯着腰，一只手扶着墙，一只手按在右侧腰上。 他不是走过来的，是挪过来的。 护士问： “哪儿疼？” 他抬起头，脸是白的，额头上有汗。 “腰。” “哪边？” “右边。” “什么样的疼？” 他想了很久，说了一句话： “像有人在里面拧。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 这一篇讲窄。 人体上有两个器官，形状像豆子。 它们每天过滤一百八十升水，造出一升半尿。 尿从它们出来，要经过两条细管、一个袋子、一根管子，才能出去。 这条路，越走越窄。 最窄的地方，只有两三毫米。 所以，一颗六毫米的石头，走到那里，就过不去了。 它卡住。 然后，人会疼得在地上打滚。 第一章 那一阵疼 两点十分 “我拉不出” 急诊 那个“姿势” 叩 尿 B 超 他媳妇 那“一根管子” 止痛 第二章 微观：两颗豆子 三个数 左右不一样高 它们的“边界” 肾区 三层“衣服” 切开 一套“漏斗” 肾段 第三章 微观：一路往下 输尿管：三截 三个狭窄 卡住之后 “桥下流水” 膀胱 膀胱三角 一根管子：两种长度 插页：泌尿系统的说明书 A　组成 B　肾 C　输尿管 D　膀胱 E　尿道：一根管子，两种长度 F　【摸自己】泌尿系统的体表标志 G　一句话总表 第四章 微观剧场：那颗石头在哪儿 为什么用 CT 结石的“像” 三维重建 “第二个” 六毫米 三种“处理” “位置比大小重要” 第五章 五个人 林筱：为什么是那三个 王浩：那根尿管 陈嘉：越走越窄 赵明：能不能吸出来 孙德海：那颗四毫米的 第六章 心理：为什么“疼过就忘” 那颗石头 为什么会忘 一个数 医生的办法 老陈的那句话 第七章 【三毫米】：两三毫米 两到三毫米 为什么这么窄 那为什么能排出来 疼从哪儿来 一条“越走越窄”的路 第八章 【那个名字】：肾 一个字的两种意思 西医的肾 中医的肾 为什么“肾虚”查不出来 一个“翻译”的困境 不是一个词的问题 “翻译”这个词 第九章 那台机器 一捆“面条” 原理：三道 四小时，三次 还有两条路 那个“管子”的呼应 第十章 沟通：三句“要不要碎石” 第一句：能不能不处理 第二句：碎石疼不疼 第三句：花了钱还不排怎么办 一个原则 一个“计划” 老陈的选择 医学史：洗衣机零件做的人工肾 一个“没办法”的病 一个年轻的医生 香肠皮 一台“机器” 第一个病人 那个活下来的人 后来 时间线 那个“管子” 第十一章 读完这一篇，你需要掌握的内容 四个器官 肾 输尿管：三个狭窄 膀胱 尿道：两根管子 四个“三个狭窄” 结石的三个数 三句话 自测：五道题 最后一句 附录：教材依据与撰写口径 教材原文（逐字引用或直接转述） 教材之外的通行内容（临床共识，本篇已标注使用） 医学史部分 虚构部分声明 体例说明 林筱 王浩 陈嘉 赵明 孙德海 老陈 老陈媳妇","chapters":[{"id":"c01","title":"第一章 那一阵疼","kind":"story"},{"id":"c02","title":"第二章 微观：两颗豆子","kind":"story"},{"id":"c03","title":"第三章 微观：一路往下","kind":"story"},{"id":"c04","title":"插页：泌尿系统的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：那颗石头在哪儿","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么“疼过就忘”","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：两三毫米","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：肾","kind":"story"},{"id":"c10","title":"第九章 那台机器","kind":"story"},{"id":"c11","title":"第十章 沟通：三句“要不要碎石”","kind":"story"},{"id":"c12","title":"医学史：洗衣机零件做的人工肾","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":104},{"id":"doc-anat-10","course":"anatomy","courseName":"系统解剖学","ord":10,"no":"第 10 篇","noShort":"","title":"盆腔里的两个世界","subtitle":"同一个位置，两种命运","seriesTag":"第十篇　第五章生殖系统 · 盆腔与会阴","brief":"凌晨三点四十，产房。 一个二十九岁的女人，躺在产床上，两只手抓着床边的扶手。 她叫小许，第一胎。 宫口开全了。 助产士说： “下次疼的时候，你就用力。” 她点头。 疼来了。 她憋住","kw":"凌晨三点四十，产房。 一个二十九岁的女人，躺在产床上，两只手抓着床边的扶手。 她叫小许，第一胎。 宫口开全了。 助产士说： “下次疼的时候，你就用力。” 她点头。 疼来了。 她憋住气，脸涨得通红，脖子上的青筋鼓起来。 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 这一篇讲“分界”。 人的盆腔里，有三个器官，从前往后排着。 前面是膀胱，中间是生殖器官，后面是直肠。 而在“中间”那个位置—— 女人放的是子宫。 男人放的是前列腺。 同一个位置，两套结构。 一套用来“生”，一套用来“排”。 一套会“脱垂”，一套会“增生”。 这就是“两个世界”。 第一章 那一夜 一夜 凌晨三点 产房 第二产程 “头下来了” 撕裂 胎盘 缝 走廊 第二天 第二章 微观：三个世界 三个“格子” 一个“挤”的地方 “为什么会挤出病” 那个“出口” 两个“膈” “两个三角” 会阴中心腱 骨头的差别 第三章 微观：女人的那套 卵巢：两颗“小石头” 两个“带子” 输卵管：一条“路” 那个“陷阱” 子宫 子宫峡 位置：前倾前屈 四条“绳子” 阴道后穹 插页：盆腔的说明书 A　三个“世界” B　盆底：两层 C　两个三角 D　会阴中心腱 E　女性内生殖器 F　男性内生殖器 G　【摸自己】盆腔的体表标志 H　一句话总表 第四章 微观剧场：一道门 “它不是直着过去的” 三个“动作” 那道“门” 为什么要“护着” 撕裂的“四度” 侧切 “像一扇门” 第五章 五个人 赵明：我以为我会恶心 陈嘉：两张图 林筱：为什么人类这么难 王浩：一天一夜 孙德海：第一次 第六章 心理：为什么“生孩子”这么难说 第一次 三件“不说”的事 一个数 “问”的方式 她说了 第七章 【三毫米】：产科会阴 两到三厘米 会阴中心腱 三厘米，撑到十厘米 初产妇 保护的方法 那三厘米 第八章 【那个名字】：子宫 两个字 “孩子的宫殿” 另一个名字 游走的子宫 “女人的病” 名字里的“人” “谁在命名” 第九章 一个男人的盆腔 三天 直肠指诊 前列腺 “往中间长”和“往后边长” 一个数 两个“世界”的对照 第十章 沟通：三句“能不能顺产” 第一句：能不能自己生 第二句：会不会撕裂 第三句：对孩子有没有影响 一个“计划” 她选了 医学史：洗手的人 两个病房，两个数字 一个年轻人 一个同事的死 “尸体的颗粒” 漂白粉 没人信 一个人 最后 二十年以后 一句话 第十一章 读完这一篇，你需要掌握的内容 三个“世界” 盆底两层 两个三角与会阴 女性内生殖器 男性内生殖器 分娩的三个“动作” 会阴撕裂四度 三句话 自测：五道题 最后一句 附录：教材依据与撰写口径 教材原文（逐字引用或直接转述） 教材之外的通行内容（临床共识，本篇已标注使用） 医学史部分 虚构部分声明 体例说明 林筱 陈嘉 王浩 赵明 孙德海 小许 小许丈夫 老周","chapters":[{"id":"c01","title":"第一章 那一夜","kind":"story"},{"id":"c02","title":"第二章 微观：三个世界","kind":"story"},{"id":"c03","title":"第三章 微观：女人的那套","kind":"story"},{"id":"c04","title":"插页：盆腔的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：一道门","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么“生孩子”这么难说","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：产科会阴","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：子宫","kind":"story"},{"id":"c10","title":"第九章 一个男人的盆腔","kind":"story"},{"id":"c11","title":"第十章 沟通：三句“能不能顺产”","kind":"story"},{"id":"c12","title":"医学史：洗手的人","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":103},{"id":"doc-anat-11","course":"anatomy","courseName":"系统解剖学","ord":11,"no":"第 11 篇","noShort":"","title":"那层膜","subtitle":"身体里最大的一张“内衣”","seriesTag":"第十一篇　第十章腹膜 · 腹膜与腹膜腔","brief":"晚上十点二十，急诊。 一个四十五岁的男人，被两个人架着进来。 他弯着腰，两只手抱着肚子。 不是“按”，是“抱”。 像抱着一个“不能碰”的东西。 分诊护士问： “哪儿疼？” 他说： ","kw":"晚上十点二十，急诊。 一个四十五岁的男人，被两个人架着进来。 他弯着腰，两只手抱着肚子。 不是“按”，是“抱”。 像抱着一个“不能碰”的东西。 分诊护士问： “哪儿疼？” 他说： “一开始，是心口下面。” “现在……” “全是。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 这一篇讲“包裹”。 你的肚子里，有一层膜。 它覆盖在腹壁上，又“翻”过去，包住每一个器官。 它薄到零点一毫米。 它大到两平方米。 它把你腹腔里的东西，包成一个“真空”的世界。 而这一篇，讲的是“这个世界被打开”的那一夜。 第一章 那一刀 他“抱”着肚子 急诊 “板” “敲” 那张片子 签字 推走 “六个小时” 第二章 微观：一个翻过来的口袋 定义 “潜在性腔隙” 男和女，不一样 它有多大 四个“功能” 一个“无菌的房间” 第三章 微观：围裙、窗、系膜 小网膜 大网膜 网膜囊 网膜孔 系膜 插页：腹膜的说明书 A　两面，一个缝 B　男和女，不一样 C　网膜 D　网膜囊与网膜孔 E　系膜四条 F　韧带 G　三个陷凹 H　三种“位” I　【摸自己】腹部的分区与标志 J　一句话总表 第四章 微观剧场：腹腔镜下的“脏” 进镜 “烧” 找到那个洞 洗 缝 + 盖 放引流 关 第五章 五个人 王浩：那块“板” 林筱：那道“缝” 陈嘉：那个“门” 赵明：水族箱 孙德海：那顿“急饭” 第六章 心理：为什么“肚子疼”最吓人 三个“忍” “正常化” 一个数 “肚子疼”最难 那顿“最后的饭” 第七章 【三毫米】：零点一毫米 “一张纸的三十分之一” 两平方米 为什么这么薄 腹膜透析 一个病人 那零点一毫米 第八章 【那个名字】：围裙 一块布 为什么是“围裙” 但它会“走” 一个“活”的器官 另一个名字：“网” 一个“小”的 第九章 三个陷凹 三个“坑” 为什么是“最低” 两条“路” 一个“判断” 那个“坑”的意义 “种植” 一道“疤”的代价 第十章 沟通：三句“要不要开刀” 第一句：能不能不开刀 第二句：风险多大 第三句：以后会怎样 那个签字 孙德海的话 医学史：厨房桌子上的手术 一件“不可能”的事 一个乡村医生 那个病人 那一天 他被骂了 时间线 一百多年 第十一章 读完这一篇，你需要掌握的内容 两面，一道缝 男和女 小网膜 大网膜 网膜囊与网膜孔 系膜四条 三个陷凹 三种“位” 穿孔的四个“征” 三句话 自测：五道题 最后一句 附录：教材依据与撰写口径 教材原文（逐字引用或直接转述） 教材之外的通行内容（临床共识，本篇已标注使用） 医学史部分 虚构部分声明 体例说明 王浩 林筱 陈嘉 赵明 孙德海 老韩 韩妻","chapters":[{"id":"c01","title":"第一章 那一刀","kind":"story"},{"id":"c02","title":"第二章 微观：一个翻过来的口袋","kind":"story"},{"id":"c03","title":"第三章 微观：围裙、窗、系膜","kind":"story"},{"id":"c04","title":"插页：腹膜的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：腹腔镜下的“脏”","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么“肚子疼”最吓人","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：零点一毫米","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：围裙","kind":"story"},{"id":"c10","title":"第九章 三个陷凹","kind":"story"},{"id":"c11","title":"第十章 沟通：三句“要不要开刀”","kind":"story"},{"id":"c12","title":"医学史：厨房桌子上的手术","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":94},{"id":"doc-anat-12","course":"anatomy","courseName":"系统解剖学","ord":12,"no":"第 12 篇","noShort":"","title":"一颗泵，十万公里","subtitle":"三百克，一辈子不停","seriesTag":"第十二篇　第七章脉管系统 · 心脏","brief":"傍晚六点四十，建材市场。 老马五十八岁，自己有个门面，卖瓷砖。 他正在搬一箱样品。 箱子不重，二十来斤。 搬到第三箱，他停了一下。 胸口，有一块“压”。 不是“疼”，是“压”。 像","kw":"傍晚六点四十，建材市场。 老马五十八岁，自己有个门面，卖瓷砖。 他正在搬一箱样品。 箱子不重，二十来斤。 搬到第三箱，他停了一下。 胸口，有一块“压”。 不是“疼”，是“压”。 像有人搬了一块砖，放在他胸骨后面。 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 这一篇讲“泵”。 你的身体里，有一个泵。 三百克。 一天跳十万次。 一辈子跳二十五亿到三十亿次。 它把血，推到一条总长十万公里的管道里。 十万公里，绕地球两圈半。 而这个泵，只有一个拳头大。 第一章 那一压 速效救心丸 两个小时 急诊 心电图 “左肩” 那四个字 “晚不晚” 推走 门外 第二章 微观：一颗泵 一尖 一底 两面 四条沟 “不同时” 第三章 微观：四个房间，四道门 右心房 右心室 左心房 左心室 四道门 复合体 心壁三层 心包 门也会坏 插页：心脏的说明书 A　位置与重量 B　一尖、一底、两面、三缘、四沟 C　四个房间 D　四道门 E　心壁与心包 F　冠状动脉 G　心传导系 H　【摸自己】心脏的体表标志 I　一句话总表 第四章 微观剧场：那根管子 从手腕进去 造影 导丝 支架 “通了” “那根三毫米” 为什么叫“寡妇” 第五章 五个人 王浩：像看密码 陈嘉：那个 45 度 林筱：为什么是左肩 赵明：修水管 孙德海：三个“管子” 第六章 心理：为什么“忍一忍” “我以为没事” 三个“错觉” 那个“黄金时间” “我以后” 一个“时间表” 第七章 【三毫米】：三毫米的管子 三毫米 “余量” 二十分钟 为什么是“左” 那根管子的“账” 第八章 【那个名字】：王冠 一顶帽子 为什么是“王冠” 一个“狠”的比喻 另一层“冠” “名字里的角度” 第九章 十万公里 三个“圈” 三层“管” “两亿升” “不休息” 那“十万公里”的尽头 第十章 沟通：三句“要不要放支架” 第一句：支架是“通”，不是“治” 第二句：要吃多久的药 第三句：还能不能搬箱子 一句“题外话” 医学史：给自己插管子的人 一个“不许”的问题 他自己做了 他被开除了 二十七年 后来 时间线 一句话 第十一章 读完这一篇，你需要掌握的内容 位置与外形 四腔 四道门 心壁与心包 冠状动脉 传导系 心梗的“四个数” 三个“数” 三句话 自测：五道题 最后一句 附录：教材依据与撰写口径 教材原文（逐字引用或直接转述） 教材之外的通行内容（临床共识，本篇已标注使用） 医学史部分 虚构部分声明 体例说明 林筱 王浩 陈嘉 赵明 孙德海 老马 马嫂","chapters":[{"id":"c01","title":"第一章 那一压","kind":"story"},{"id":"c02","title":"第二章 微观：一颗泵","kind":"story"},{"id":"c03","title":"第三章 微观：四个房间，四道门","kind":"story"},{"id":"c04","title":"插页：心脏的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：那根管子","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么“忍一忍”","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：三毫米的管子","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：王冠","kind":"story"},{"id":"c10","title":"第九章 十万公里","kind":"story"},{"id":"c11","title":"第十章 沟通：三句“要不要放支架”","kind":"story"},{"id":"c12","title":"医学史：给自己插管子的人","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":91},{"id":"doc-anat-13","course":"anatomy","courseName":"系统解剖学","ord":13,"no":"第 13 篇","noShort":"","title":"摸得到的那条线","subtitle":"从耳前到脚背，一条能摸到的路","seriesTag":"第十三篇　第七章脉管系统 · 动脉","brief":"门诊，上午十点。 老魏六十八岁，退休钳工。 他脱了鞋，把右脚放在凳子上。 大拇趾，是黑的。 不是淤青的黑，是干的黑。 像一块烧过的木头。 他自己说： “不疼。” 孙德海蹲下去，把手","kw":"门诊，上午十点。 老魏六十八岁，退休钳工。 他脱了鞋，把右脚放在凳子上。 大拇趾，是黑的。 不是淤青的黑，是干的黑。 像一块烧过的木头。 他自己说： “不疼。” 孙德海蹲下去，把手指放在他的脚背上。 摸了摸。 又摸了摸。 然后他抬起头，对四个人说： “足背动脉，摸不到。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 这一篇讲线。 你身上有一条线，从耳前开始，一路往下。 颞浅动脉，在耳前。 颈总动脉，在喉结旁边。 肱动脉，在肘内侧。 桡动脉，在手腕。 股动脉，在大腿根。 足背动脉，在脚背上。 六七个点，你都能摸到跳。 这一篇，就从最后一个点，讲起。 第一章 那只脚 不疼 半年前 摸 CTA “为什么黑了” 那句“我以为是老了” 第二章 微观：一条主干 弓 三个“岔口” 两个“感受器” 往下 腹部的“三个不成对” 再往下 一条“线” 第三章 微观：五条摸得到的线 第一个点：颞浅动脉 第二个点：颈总动脉 颈动脉窦 第三个点：肱动脉 第四个点：桡动脉 第五个点：股动脉 第六个点：足背动脉 两个“弓” 插页：动脉的说明书 A　主动脉的三段 B　弓上三个“岔” C　颈部的两个“小体” D　上肢的一条线 E　腹部的三个不成对脏支 F　下肢的一条线 G　【摸自己】六个“搏动点” H　一句话总表 第四章 微观剧场：那根球囊 “顺流而下” “过去了” “两个支架” “为什么不是治” “脚趾怎么办” 第十四天 走廊上 第五章 五个人 王浩：那只脚 陈嘉：一条线 林筱：为什么不疼 赵明：摸自己 孙德海：“老”这个字 第六章 心理：那句“我以为” “我以为” 三层“以为” “不疼”的陷阱 魏妻的半年 那个“时间表” 他后来真的摸了 第七章 【三毫米】：两毫米的脉搏 为什么是它 “压力” 一个“数” “三个点”的意义 “手”的价值 第八章 【那个名字】：脉 一个字 中医的“脉” 两种“看” 拉丁的“脉” “脉搏”这个词 两个血压，一个数 脉搏的四件事 第九章 一根血管的一生 四个“伤” 斑块 两个“结局” “三高”与“一抽” 老魏的“账” 插页：动脉病的六张脸  第十章 沟通：三句“要不要做” 第一句：不做会怎样 第二句：能保住的概率 第三句：花多少钱 “为什么不做搭桥” 那个“签字” 医学史：一个算术题 一个“标准答案” 一个“算不出来” “不可能” 证据 他看不见“那一节” 时间线 一道题 第十一章 读完这一篇，你需要掌握的内容 主动脉的三段与三个高度 弓上三个分支 颈部的两个“小体” 上肢的五个节段 腹部的三个不成对脏支 下肢的五个节段 六个“搏动点” 两个“慢”与“快” 三句话 自测：五道题 最后一句 附录：教材依据与撰写口径 教材原文（逐字引用或直接转述） 教材之外的通行内容（临床共识，本篇已标注使用） 医学史部分 虚构部分声明 体例说明 王浩 陈嘉 林筱 赵明 孙德海 老魏 魏妻","chapters":[{"id":"c01","title":"第一章 那只脚","kind":"story"},{"id":"c02","title":"第二章 微观：一条主干","kind":"story"},{"id":"c03","title":"第三章 微观：五条摸得到的线","kind":"story"},{"id":"c04","title":"插页：动脉的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：那根球囊","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：那句“我以为”","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：两毫米的脉搏","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：脉","kind":"story"},{"id":"c10","title":"第九章 一根血管的一生","kind":"story"},{"id":"c11","title":"插页：动脉病的六张脸","kind":"insert"},{"id":"c12","title":"第十章 沟通：三句“要不要做”","kind":"story"},{"id":"c13","title":"医学史：一个算术题","kind":"history"},{"id":"c14","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":true,"kb":84},{"id":"doc-anat-14","course":"anatomy","courseName":"系统解剖学","ord":14,"no":"第 14 篇","noShort":"","title":"看不见的河","subtitle":"血怎么回去","seriesTag":"第十四篇　第七章脉管系统 · 静脉","brief":"急诊，晚上八点。 一个四十五岁的女人，坐在轮椅上，抱着自己的左腿。 那条腿，比右腿粗一圈。 从膝盖往下，一直到脚踝。 皮肤绷得发亮。 她一边喘，一边说： “我下飞机，就这样了。” ","kw":"急诊，晚上八点。 一个四十五岁的女人，坐在轮椅上，抱着自己的左腿。 那条腿，比右腿粗一圈。 从膝盖往下，一直到脚踝。 皮肤绷得发亮。 她一边喘，一边说： “我下飞机，就这样了。” “我以为，是坐久了。” 孙德海蹲下去，用手指按了一下她的小腿。 按下去，凹了一个坑。 停了三秒，才弹回来。 ““凹陷性水肿”。” 他抬头，说： “不是“坐久了”。” “是“堵”了。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 第十三篇讲线。 这一篇讲回去。 上一篇讲动脉，血出去。 这一篇讲静脉，血回来。 而回来，比出去难。 “出去，有“泵”推。” “回来，靠“什么”？” 靠三样东西： 样 作用 静脉瓣 只许“往上”，不许“往下” 肌肉泵 小腿肌肉一“挤”，血往“上”走 胸廓负压 吸气时，胸腔“吸” 三样，缺一样，血就慢。 慢了，就淤。 淤了，就凝。 第一章 那条腿 下飞机 第二天 第三天 晚八点 “为什么是左腿” D-二聚体 超声 那口气 第二章 微观：两条河 静脉的“五个不一样” 浅和深 吻合 静脉瓣 为什么四肢“多” “危险三角” 两条“隐静脉” 穿静脉 三条“堵”的路 第三章 微观：三个“关” 第一关：瓣膜 第二关：肌肉泵 第三关：胸廓负压 三关都“过”，才叫“回” 插页：静脉的说明书 A　静脉的“五个特点” B　三种静脉 C　静脉瓣 D　上腔静脉系 E　下腔静脉系 F　肝门静脉系 G　门腔吻合：四条“后路” H　【摸自己】静脉的体表标志 I　一句话总表 第四章 微观剧场：那口气 三条“线索” 为什么“坐起来” 抗凝 “大面积” 溶栓 第二天 “为什么会掉下来” 第五章 五个人 王浩：爷爷的腿 陈嘉：三张图 林筱：为什么“腿里长，肺里死” 赵明：走了一圈 孙德海：第五天 第六章 心理：为什么“不动” 三个“不动”的理由 “经济舱”这个名字 一个“数” 四件“小事” 她后来 第七章 【三毫米】：一片瓣 薄，但“单向” 站着的压力 三个“段” 第八章 【那个名字】：门 “门” 一根“特别”的静脉 “无瓣” “海蛇头” 第九章 那条看不见的河 为什么“不疼” 三个“结果” 四个“出口”的“脸色” “怎么救” “那条河” 第十章 沟通：三句“要不要防” 第一句：抗凝多久 第二句：能不能再坐飞机 第三句：会不会再犯 一个“提醒” 医学史：三个条件 一个“德国人” 一个“久坐的人” 一个“更大的名字” 一个“错” 但他做了另一件事 时间线 一句话 第十一章 读完这一篇，你需要掌握的内容 静脉的五个特点 三种静脉 静脉瓣 两条“隐静脉” 门静脉系 门腔吻合四条 DVT 与 PE 三句话 自测：五道题 最后一句 附录：教材依据与撰写口径 教材原文（逐字引用或直接转述） 教材之外的通行内容（临床共识，本篇已标注使用） 医学史部分 虚构部分声明 体例说明 林筱 王浩 陈嘉 赵明 孙德海 许姐 许姐丈夫","chapters":[{"id":"c01","title":"第一章 那条腿","kind":"story"},{"id":"c02","title":"第二章 微观：两条河","kind":"story"},{"id":"c03","title":"第三章 微观：三个“关”","kind":"story"},{"id":"c04","title":"插页：静脉的说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：那口气","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么“不动”","kind":"story"},{"id":"c08","title":"第七章 【三毫米】：一片瓣","kind":"story"},{"id":"c09","title":"第八章 【那个名字】：门","kind":"story"},{"id":"c10","title":"第九章 那条看不见的河","kind":"story"},{"id":"c11","title":"第十章 沟通：三句“要不要防”","kind":"story"},{"id":"c12","title":"医学史：三个条件","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":75},{"id":"doc-anat-15","course":"anatomy","courseName":"系统解剖学","ord":15,"no":"第 15 篇","noShort":"","title":"三个圈和一个螺旋","subtitle":"耳与眼，怎么把世界翻译成信号","seriesTag":"第十五篇　第八章感觉器 · 前庭蜗器与视器","brief":"门诊，十一月的一个下午。 一个五十八岁的女人，坐在椅子上，身子往前倾，两只手抓着扶手。 她不靠椅背。 孙德海让她往后躺，她说： “我不敢。” “我一躺，天就转。” 她姓罗，中学音乐","kw":"门诊，十一月的一个下午。 一个五十八岁的女人，坐在椅子上，身子往前倾，两只手抓着扶手。 她不靠椅背。 孙德海让她往后躺，她说： “我不敢。” “我一躺，天就转。” 她姓罗，中学音乐老师，带一个四十人的合唱团，指挥了二十六年。 十一月三日，清晨五点四十，她起床。 头刚离枕头，房间开始转。 不是模糊，不是发黑。 是转。像被人抱起来，原地甩了三圈。 她抓住床沿，趴了半分钟，好了。 她以为是起猛了。 第二天，她翻了个身，右耳朝下。 又转了。 她后来跟孙德海说，那三天她坐着睡。 沙发，三个靠垫，背后顶住墙。 因为只要一躺平，一翻身，一低头系鞋带，那个世界就又开始甩。 “我这辈子没怕过什么。” “我怕这个。” 她怕的不是晕。 她怕的是——耳朵。 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 第十三篇讲线。 第十四篇讲回去。 这一篇讲翻译。 人体里有两个器官，专门干一件事：把外面的东西，翻译成神经能听懂的话。 一个在眼眶里，把光翻译成电。 一个在颞骨里，把振动和歪斜翻译成电。 它们都很小，都埋得很深，都要坏了才知道有。 它们都不喊疼——眼睛疼是角膜在喊，耳朵疼是外耳道在喊，真正的感受器从来不喊。 “它们只做一件事：坏的时候，把世界改掉。” 改了，你还以为是世界变了。 第一章 天亮那一下 第一次，她以为是自己 三天，沙发，三个靠垫 门诊，上午十点 那张图 十点二十，那个试验 第二章 微观：三层楼 三层 第一层：墙 第二层：水管和电线 第三层：住户 一个潜在的空隙 第三章 微观：三个圈和一个螺旋 第一段：收 第二段：传 第三段：换 那个螺旋 那三个圈 插页：内耳使用说明书  第四章 微观剧场：把她转回去 先说，那粒石头是什么 为什么是右耳朝下 十秒的空白 复位：把她转回去 为什么不“倒”出来 下午，她试了 第五章 五个人 林筱 王浩 陈嘉 赵明 孙德海 第六章 心理：为什么“晕”最难受 三样东西塌了 为什么晕会吐 三天沙发，是一个“聪明的错误” 孙德海说的那句话 第七章 【三毫米】一粒沙子 那粒石头 这个尺度的清单 一个反过来的事实 罗老师那一粒 第八章 【那个名字】蜗牛 谁先看出来的 中文的“蜗” 顺带说三个名字 第九章 眼睛替她追 一个必须解决的问题 一条三个神经元的弧 慢相和快相 她为什么“看东西在转” 六条肌肉和一个小滑车 所以，是眼睛还是耳朵 第十章 沟通  医学史：他自己也晕了 在那之前，他发明了一个“笨办法” 战地医院 一九二一年：他自己身上 一九五二年：那两个名字 一九八〇年：把她转回去 时间线 落点 第十一章 读完这一篇，你需要掌握的内容 视器：三层楼 眼球内容物与屈光装置 眼副器 前庭蜗器：三段 内耳：三个圈和一个螺旋 四个必须能讲清的概念 几个必须记住的数字 三个容易错的地方 必须能画出来的三张图 附录：教材依据与撰写口径 一、教材原文依据 二、教材之外的通行临床标准 三、医学史部分 四、人物与情节 五、需要说明的一点 林筱 王浩 陈嘉 赵明 孙德海 罗老师 罗老师女儿","chapters":[{"id":"c01","title":"第一章 天亮那一下","kind":"story"},{"id":"c02","title":"第二章 微观：三层楼","kind":"story"},{"id":"c03","title":"第三章 微观：三个圈和一个螺旋","kind":"story"},{"id":"c04","title":"插页：内耳使用说明书","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：把她转回去","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么“晕”最难受","kind":"story"},{"id":"c08","title":"第七章 【三毫米】一粒沙子","kind":"story"},{"id":"c09","title":"第八章 【那个名字】蜗牛","kind":"story"},{"id":"c10","title":"第九章 眼睛替她追","kind":"story"},{"id":"c11","title":"第十章 沟通","kind":"story"},{"id":"c12","title":"医学史：他自己也晕了","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":125},{"id":"doc-anat-16","course":"anatomy","courseName":"系统解剖学","ord":16,"no":"第 16 篇","noShort":"","title":"那一团三斤的豆腐","subtitle":"脑，长什么样","seriesTag":"第十六篇　第九章神经系统 · 脑","brief":"一个干了三十年会计的人，开始算错账。 第一次，是七月。 一车 PVC 管，三百二十根，单价十四块五。 他在计算器上按了三遍。 三遍，三个数。 “爸，你这三遍都不一样。” “我知道。","kw":"一个干了三十年会计的人，开始算错账。 第一次，是七月。 一车 PVC 管，三百二十根，单价十四块五。 他在计算器上按了三遍。 三遍，三个数。 “爸，你这三遍都不一样。” “我知道。” “那你还按？” “我在看是不是计算器坏了。” 他女儿后来跟医生说，她当时就笑不出来。 因为一个会计，不会怀疑计算器。 一个会计，第一反应是怀疑自己。 第二次，是八月。 他把一笔进货的钱，记到了另一本账上。 两本账差了六千八。 他找了三个晚上，最后是他女儿找到的。 “爸，你这一列，整个看漏了。” 他坐在那里，看了很久。 然后他说了一句，他女儿当时没听懂的话： “我眼睛里，好像有一块地方……是空的。” 第三次，是九月。 他没有算错。 他把一笔已经付过的款，又付了一遍。 客户退了回来，跟他说：老陈，你最近是不是太累了。 他笑着说：老了，脑子不中用了。 他确实老了。 五十八。 但他还有一件更早的事，家里人一直没往脑子上想。 他闻不到味道。 一年半了。 去年冬天，家里煤气胶管裂了。 他老婆在厨房做饭，忽然头晕，跑出来开窗。 满屋子都是味儿。 他坐在客厅看电视，抬头问： “怎么了？” “你没闻到？” “闻到什么？” 那天晚上，全家在楼下站了一个小时。 第二天，他去了耳鼻喉科。 医生看了看鼻子，说：鼻炎，鼻甲有点大。 开了喷鼻剂，说：喷喷看。 喷了三个月，没用。 九月二十六日，他女儿带他来了神经外科门诊。 孙德海问了三个问题。 “哪只鼻子闻不到？” “……好像两边都闻不到。” “记不记得，是哪一天开始的？” “不记得。是慢慢没有的。” “你走路，有没有往一边偏？” 老陈愣住了。 “我女儿说，我老是撞左边的门框。” “她说我笨。” 孙德海在病历上写了三个字。 “嗅觉减退。” “加一条：左侧偏侧。” 然后他抬起头，说： “做个磁共振。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 第十三篇讲线。 第十四篇讲回去。 第十五篇讲翻译。 这一篇讲整体。 前十五篇，讲的都是一条路一根管一个器官。 你学会了：这根神经支配哪块肌肉，那条血管从哪里过，这个孔里走着什么。 然后你走进解剖室，托盘里放着一个脑。 你会发现，你之前学的一切，都装在这里面。 一千四百克。 三斤。 “人的全部，都在这一团上。” “你爱的人、你恨的人、你算错的账、你不敢说的话。” “都在这三斤里。” 第一章 三笔账 第二件事：那只眼睛 第三件事：走路 磁共振 第二章 微观：一颗豆腐 六块 它是怎么长成这样的 脑干：那根茎 小脑：那两个挂件 间脑：被包起来的中央 端脑：那两片盖 第三章 微观：三条沟，五块地 第一条：外侧沟 第二条：中央沟 第三条：顶枕沟 五块地 三张面 为什么要这么多沟 一张皮 插页：一张脑的“土地登记表” 一级分区（六块） 端脑的五块地（每侧各一） 三条必记的沟 三个“最” 一栏备注 第四章 微观剧场：打开 第一步：剃头 第二步：固定 第三步：画线 第四步：切 第五步：剪开硬膜 第六步：定位 第七步：进去 第八步：剥 第九步：看清楚 第十步：关 第五章 五个人 林筱 王浩 陈嘉 赵明 孙德海 第六章 心理：他不是变了，是那块地坏了 一个很残酷的事实 一个家庭的三年 那块地","chapters":[{"id":"c01","title":"第一章 三笔账","kind":"story"},{"id":"c02","title":"第二章 微观：一颗豆腐","kind":"story"},{"id":"c03","title":"第三章 微观：三条沟，五块地","kind":"story"},{"id":"c04","title":"插页：一张脑的“土地登记表”","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：打开","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：他不是变了，是那块地坏了","kind":"story"},{"id":"c08","title":"第七章 【三毫米】五毫米的一条带","kind":"story"},{"id":"c09","title":"第八章 【那个名字】脑","kind":"story"},{"id":"c10","title":"第九章 那块地归谁管","kind":"story"},{"id":"c11","title":"第十章 沟通","kind":"story"},{"id":"c12","title":"医学史：不再是 Gage 了","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":137},{"id":"doc-anat-17","course":"anatomy","courseName":"系统解剖学","ord":17,"no":"第 17 篇","noShort":"","title":"两条交叉的路","subtitle":"感觉怎么上去，运动怎么下来","seriesTag":"第十七篇　第九章神经系统 · 神经传导通路","brief":"一个开长途货车的人，吃火锅的时候，被烫出了一个泡。 他自己不知道。 是第二天洗澡，他老婆看见的。 左边脸颊，靠近下巴的地方，一个黄豆大的水泡。 “你什么时候烫的？” “烫什么？” ","kw":"一个开长途货车的人，吃火锅的时候，被烫出了一个泡。 他自己不知道。 是第二天洗澡，他老婆看见的。 左边脸颊，靠近下巴的地方，一个黄豆大的水泡。 “你什么时候烫的？” “烫什么？” 他抬手摸了一下，摸到了，愣了一下。 “这儿？” “我一点感觉都没有。” 他老婆当时没当回事。 火锅嘛，热气熏的。 但三天以后，她开始害怕了。 因为她发现，他不只是“脸不疼”。 他“半边身子不疼”。 那天晚上，她拿了一根针。 不是什么医学检查，就是一个母亲吓唬小孩的那种做法。 她在他的右手背上，轻轻扎了一下。 “疼不疼？” “疼。” 左手背。 “疼。” 右脚背。 “疼。” 左脚背。 “疼。” 然后她扎了他的右脸。 “哎哟，你干嘛！” 左脸。 没有反应。 她坐在床边，手在抖。 她说： “老吴，你这不对劲。” “你左边脸不疼，右边身子疼。” “你这……是不是中邪了？” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 第十三篇讲线。 第十四篇讲回去。 第十五篇讲翻译。 第十六篇讲整体。 这一篇讲路。 上一篇，我们把脑拆开，看它有六块，每块管什么。 这一篇，讲的是“线”。 “脑是一块一块的地。” “地下面，是一根一根的线。” “线从地里出来，往下走，走到你的脚趾。” “线从你的皮肤上来，往上走，走到那块地里。” 两条路。 一条上行，一条下行。 方向相反。 而它们在半路上，都做了一件事： 换边。 第一章 一边脸，一边身子 那根针 十月二十日，清晨 上午十一点，就近的医院 晚上七点，神经内科 第二章 微观：两条路 上行：感觉 下行：运动 两条路的全图 交叉 为什么要交叉 第三章 微观：上行那条路 第一站：门口 第二站：分岔 第二条：脊髓丘脑束（痛温觉和粗触觉） 那张脸 视觉和听觉 插页：两条路的换乘表 上行线（感觉） 下行线（运动） 六个“断点”，六种表现 一句话总结 一条备注 第四章 微观剧场：那根棉签 第一项：脸 第二项：身子 第三项：那只眼睛 第四项：那只手 第五项：那口水 第六项：眼震 七个 那张片子 第五章 五个人 林筱 王浩 陈嘉 赵明 孙德海 第六章 心理：他不敢开车了 那把钥匙 他女儿说的三个字 孙德海的做法 同病房的老太太 第七章 【三毫米】一个交叉点 三毫米：那条血管 二号尺度：那个交叉 三号尺度：那根管子 一句话 第八章 【那个名字】交叉 一个罗马的“十” 那些交叉的名字 中文的“交” 一个词的重量 第九章 六条路，六个断点 运动那条路：从上到下 感觉那条路：从下到上 一张对照表 第十章 沟通 三条禁忌 医学史：两个人吵了一辈子 十一年后，巴黎 吵架 两条路的第一个证据 另一个故事 时间线 落点 第十一章 读完这一篇，你需要掌握的内容 两条路的框架 上行：三条主要通路 1. 本体感觉（深感觉）与精细触觉 2. 痛温觉与粗触觉 3. 头面部痛温觉 特殊感觉通路 下行：锥体系 1. 皮质脊髓束 2. 皮质核束 锥体外系（简） 上运动神经元 vs 下运动神经元 六个断点 必须记住的数字 三个容易错的地方 必须能画出来的三张图 附录：教材依据与撰写口径 一、教材原文依据（逐字引用） 二、教材同名章节的标准内容（本次未逐字调取原文） 三、","chapters":[{"id":"c01","title":"第一章 一边脸，一边身子","kind":"story"},{"id":"c02","title":"第二章 微观：两条路","kind":"story"},{"id":"c03","title":"第三章 微观：上行那条路","kind":"story"},{"id":"c04","title":"插页：两条路的换乘表","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：那根棉签","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：他不敢开车了","kind":"story"},{"id":"c08","title":"第七章 【三毫米】一个交叉点","kind":"story"},{"id":"c09","title":"第八章 【那个名字】交叉","kind":"story"},{"id":"c10","title":"第九章 六条路，六个断点","kind":"story"},{"id":"c11","title":"第十章 沟通","kind":"story"},{"id":"c12","title":"医学史：两个人吵了一辈子","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":135},{"id":"doc-anat-18a","course":"anatomy","courseName":"系统解剖学","ord":18,"no":"第 18 篇（上）","noShort":"18上","title":"十二对","subtitle":"脑神经，十二条线","seriesTag":"第十八篇（上）　第九章神经系统 · 脑神经","brief":"一个开茶餐厅的广东人，右耳闷了三个月。 像坐完飞机，耳朵里憋着一口气，怎么也通不了。 他自己掏，用棉签，掏到出血。 他去小诊所，医生看了看，说： “分泌性中耳炎。” “中耳有积液，","kw":"一个开茶餐厅的广东人，右耳闷了三个月。 像坐完飞机，耳朵里憋着一口气，怎么也通不了。 他自己掏，用棉签，掏到出血。 他去小诊所，医生看了看，说： “分泌性中耳炎。” “中耳有积液，抽一下就好。” 抽了。 抽出来一点点淡黄色的水。 好了三天。 第四天，又闷。 三个月后，他躺在神经内科的检查床上。 孙德海站在他右边，拿着一个音叉。 敲一下，放在他右耳后。 问：听得见吗。 他说：听得见。 再敲一下，放在他右耳前面。 问：哪边响。 他想了很久。 “说不清。” 孙德海把音叉放下。 然后他做了一件事。 他让这个四十四岁的男人，张开嘴。 用一根压舌板，压住舌头。 说：发“啊——”。 他发：啊—— 软腭上抬。 左边抬起来了。 右边，没动。 悬雍垂被牵向左边。 “再伸舌头。” 舌头伸出来。 偏向右边。 而且，舌头的右边，比左边小。 表面有一道一道的沟，像一块干了的泥地。 孙德海直起身，看了他一会儿。 然后说了一句话。 “你这不是中耳炎。” “你脑子里，有东西压着。” 那个男人坐在床上，衣服还没穿好。 他说了一句： “医生，我上个月，右边脸开始麻。” “我以为是我睡觉压的。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 第十三篇讲线。 第十四篇讲回去。 第十五篇讲翻译。 第十六篇讲整体。 第十七篇讲路。 这一篇讲“从哪儿出去”。 你学过了：脊髓发三十一对脊神经，从椎间孔出去。 你学过了：脑有六块，每块管什么。 你学过了：感觉上行，运动下行，中途交叉。 而脑，还有另外一套“线”。 它不从椎间孔出去。 它从颅底的孔出去。 一共十二对。 “十二对。” “从你的鼻子，到你的舌头。” “从你的眼睛，到你的胃。” 它们不长，不粗，不显眼。 但它们管着你“看、闻、尝、听、笑、哭、嚼、吞、转头、伸舌”。 你的脸，是它们做的。 第一章 右耳那口气 那个诊断 九月：脸麻 九月半：重影 十月：哑 十月半：那个包 弟弟的电话 十月二十六日，神经内科 第二章 微观：十二对，十二条线 名称与顺序 位置：从前往后 性质：三种 鳃弓 七种纤维 十二对，一句话 第三章 微观：颅底那张地铁图 三个台阶 孔 颅后窝：四个出口 地铁图 插页：十二对速查卡 主表 三个数字 四个“换乘站” 四条记忆线索 一句提醒 第四章 微观剧场：从耳朵摸到舌头 I：嗅 II：视 III、IV、VI：三对眼动 V：脸 VII：脸 VIII：耳 IX、X：喉咙 XI：脖子 XII：舌头 数一遍 鼻咽镜 第五章 五个人 林筱 王浩 陈嘉 赵明 孙德海 第六章 心理：他以为是上火 确诊那天 放疗 靠记性炒菜 那个包 第七章 【三毫米】一条缝 那条缝 那些孔 那张薄纸 一句话 第八章 【那个名字】弦 希腊人的“弦” 拉丁人的“筋” 中文的“经” 一根弦，一个节 一个词的重量 第九章 五条线，一个站 第一组：眶上裂 第二组：海绵窦 第三组：桥小脑角 第四组：颈静脉孔 第五组：延髓（后组脑神经） 一张组合表 第十章 沟通 “上火” 三条 医学史：数到十二 盖伦数到七 威利斯数到十 索默林数到十二 数的是什么 那本插图 时间线 落点 第十一章 读完这一篇，你需要掌握的内容 十二对总表 三个分组 出颅孔","chapters":[{"id":"c01","title":"第一章 右耳那口气","kind":"story"},{"id":"c02","title":"第二章 微观：十二对，十二条线","kind":"story"},{"id":"c03","title":"第三章 微观：颅底那张地铁图","kind":"story"},{"id":"c04","title":"插页：十二对速查卡","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：从耳朵摸到舌头","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：他以为是上火","kind":"story"},{"id":"c08","title":"第七章 【三毫米】一条缝","kind":"story"},{"id":"c09","title":"第八章 【那个名字】弦","kind":"story"},{"id":"c10","title":"第九章 五条线，一个站","kind":"story"},{"id":"c11","title":"第十章 沟通","kind":"story"},{"id":"c12","title":"医学史：数到十二","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":132},{"id":"doc-anat-18b","course":"anatomy","courseName":"系统解剖学","ord":18,"no":"第 18 篇（下）","noShort":"18下","title":"从腰里走出来","subtitle":"三十一对线，和四个岔路口","seriesTag":"第十八篇（下）　第九章神经系统 · 脊神经与腰骶丛","brief":"一个四十三岁的女人，站在超市的货架前，搬一箱矿泉水。 二十四瓶，十二公斤。 她弯腰，抱住，往上一提。 后腰“咔”的一下。 不是响，是“错”了一下。 她站在那儿，不敢动。 过了十几秒","kw":"一个四十三岁的女人，站在超市的货架前，搬一箱矿泉水。 二十四瓶，十二公斤。 她弯腰，抱住，往上一提。 后腰“咔”的一下。 不是响，是“错”了一下。 她站在那儿，不敢动。 过了十几秒，她慢慢直起来。 有点疼，但能走。 她把这箱水搬完，下班，回家，贴了一张膏药。 三天后，她的右腿开始疼。 从屁股，到后面，到膝盖弯，到小腿外侧，到脚背。 像一根线，被人从里面拉紧。 她坐着疼，站着疼，躺着也疼。 只有一种姿势舒服：侧躺，蜷起来，像一条虾。 两个月后。 她走路开始“抬腿”。 不是正常的那种抬。 是每走一步，右脚都要往上“提”一下，才能迈出去。 像前面有一道看不见的门槛，她要跨过去。 她女儿说： “妈，你怎么走路像抬轿子？” “我脚抬不起来。” “什么叫抬不起来？” “就是……它自己不会往前伸。” 来门诊那天。 孙德海让她坐在检查床上，脱了鞋。 然后他做了一件事。 他用手，往上掰她的右脚大拇趾。 “往上翘。” 她的拇趾，纹丝不动。 “用力。” 还是没有。 他掰左脚。 左拇趾翘起来了，力气不小，把他的手指顶开了。 孙德海放下她的脚，抬头看她。 “你的脚，不是脚的事。” “是腰的事。” 她愣住了。 “我腰早就不疼了。” “我知道。” “腰不疼，不等于腰没事。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 第十三篇讲线。 第十四篇讲回去。 第十五篇讲翻译。 第十六篇讲整体。 第十七篇讲路。 第十八篇讲“从哪儿出去”。 这一篇讲“从哪儿来”。 你学过了：脑发出十二对神经，从颅底的孔出去，管你的脸。 这一篇讲：脊髓发出三十一对神经，从椎间孔出去，管你的四肢和躯干。 而它们出了椎间孔以后，不是各走各的。 它们要“换乘”。 换乘的地方，叫“丛”。 颈丛、臂丛、腰丛、骶丛。 四个岔路口。 “从这儿出去的路，会重新组合。” “C5、C6、C7、C8、T1，五条线，编成一条臂丛，然后重新分成五条新的线，去手臂的五个地方。” 这叫“丛”。 而何秀英的脚，就是从腰里“编”出来的一条线。 第一章 闪了一下 十月八日，下午三点 十一月：脚 十二月三日，门诊 那三句话 第二章 微观：三十一对，四条出路 为什么颈神经有 8 对 一根脊神经的四个头 出了椎间孔，四条路 前支的两条命运 四个岔路口 脊髓比椎管短 那张对应表 第三章 微观：四个岔路口 第一个路口：颈丛 第二个路口：臂丛 中间那段：胸神经前支 第三个路口：腰丛 第四个路口：骶丛 一张编织图 插页：腰骶丛速查卡 腰丛分支 骶丛分支 神经根定位（最实用的表） 两个最常考的对应 三个“红灯” 一句提醒 第四章 微观剧场：一根拇指，一根脚趾 第一步：视 第二步：触 第三步：动 第四步：量 第五步：反射 第六步：感觉 最后：病理征 六步走完 那张片子 第五章 五个人 林筱 王浩 陈嘉 赵明 孙德海 第六章 心理：她怕的是瘫 一个理货员的账 她为什么拖了两个月 疼痛会改变一个人 术后第一天 她女儿的话 那个膏药 第七章 【三毫米】一个椎间孔 那个孔 被压 3 毫米，会发生什么 那个 3 毫米 余量 第八章 【那个名字】坐骨 你坐在它上面 坐骨神经痛 骶骨 腰 第九章 抬不起来的那只脚 那四步 各神经根，各","chapters":[{"id":"c01","title":"第一章 闪了一下","kind":"story"},{"id":"c02","title":"第二章 微观：三十一对，四条出路","kind":"story"},{"id":"c03","title":"第三章 微观：四个岔路口","kind":"story"},{"id":"c04","title":"插页：腰骶丛速查卡","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：一根拇指，一根脚趾","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：她怕的是瘫","kind":"story"},{"id":"c08","title":"第七章 【三毫米】一个椎间孔","kind":"story"},{"id":"c09","title":"第八章 【那个名字】坐骨","kind":"story"},{"id":"c10","title":"第九章 抬不起来的那只脚","kind":"story"},{"id":"c11","title":"第十章 沟通","kind":"story"},{"id":"c12","title":"医学史：一九三四年，那块软骨","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":124},{"id":"doc-anat-19","course":"anatomy","courseName":"系统解剖学","ord":19,"no":"第 19 篇","noShort":"","title":"三层膜","subtitle":"脑膜、脑室，和那一口“水”","seriesTag":"第十九篇　第九章神经系统 · 脑膜、脑室与脑脊液","brief":"大年初二，下午四点。 一个四十六岁的女人，在自己家小卖部的仓库里，蹲下去搬一箱啤酒。 二十四瓶，玻璃的。 她的手刚碰到箱子。 后脑勺，被人打了一棍子。 这是她的原话。 “就在这儿。","kw":"大年初二，下午四点。 一个四十六岁的女人，在自己家小卖部的仓库里，蹲下去搬一箱啤酒。 二十四瓶，玻璃的。 她的手刚碰到箱子。 后脑勺，被人打了一棍子。 这是她的原话。 “就在这儿。” “从后面，就一下。” “我当时想：谁？谁打我？” 她猛地回头。 仓库里没人。 门口是卷帘门，半拉着。 外面是她老公在跟人打牌。 她扶着货架，站不起来。 头痛。 不是“胀”，不是“跳”。 是“炸”。 像有人在她脑子里，点了一个炮仗。 她蹲在那儿，大概两分钟。 然后开始吐。 吐了三次。 吐到胃里没东西了，还在干呕。 她老公听见声音，跑进来。 “怎么了？” “我头疼。” “头疼？” “我脖子也硬。” 她老公扶她，想让她抬头。 抬不动。 她的下巴，抵在胸口，抬不起来。 “你别动，我抬不动。” “我知道。我自己也抬不动。” 那天晚上，她去了县医院。 急诊医生问了几句，量了血压：168/98。 说：高血压，头痛，先降压。 输液，观察。 输了两个小时。 头痛没减轻。 她开始怕光。 急诊的日光灯，白得刺眼。 她用被子蒙住头。 她说：能不能关灯。 凌晨一点，她老公把她转到了市里。 神经外科急诊。 值班医生看了她一眼，问了一句话： “今天下午，你有没有被打了的感觉？” 她愣了一下。 “有。” “我以为有人从后面打我。” 医生在病历上写了三个字。 “雷鸣样头痛。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 第十三篇讲线。 第十四篇讲回去。 第十五篇讲翻译。 第十六篇讲整体。 第十七篇讲路。 第十八篇讲“从哪儿出去”。 第十九篇讲“从哪儿来”。 这一篇讲“包着它的东西”。 你学过了：脑有六块，每块管什么。 你学过了：神经从颅底的孔出去，从椎间孔出去。 你学过了：脑是一千四百克，软的，会跳。 但你没问过一个最基本的问题： 它“泡”在什么里面？ “泡在一口水里。” “那口水，叫脑脊液。” “装水的那个袋子，有三层膜。” “而这三层膜，是脑的房子、衣服、和命。” 第一章 后脑勺那一下 那个脖子 县医院 凌晨一点，市医院 为什么脖子会硬 CT 那个“最” 第二章 微观：三层 第一层：硬膜 硬脑膜窦 硬膜外隙 第二层：蛛网膜 第三层：软膜 三层，一句话 第三章 微观：一间房，四个门 四个腔 谁在造水 那条路 那 50 克 脑脊液还有什么用 那个“帐篷” 插页：那口水的行程 它的路线 五个堵点 三层膜的对照 三个“隙” 三个数字 一句提醒 第四章 微观剧场：那根针 那七层 三管试验 那个“黄” 为什么腰穿有风险 测压 化验 那根针之后 第五章 五个人 林筱 王浩 陈嘉 赵明 孙德海 第六章 心理：她怕的是“再来一次” 那些“不敢” 具体的“可以” 那个签字 第七章 【三毫米】一层膜 毫米：那层膜 3 毫米：那条走廊 5 毫米：那条桥 三个厚度，一句话 第八章 【那个名字】硬母亲与软母亲 第一层：硬母亲 第二层：软母亲 那个“蜘蛛” 为什么叫“母亲” 一句话 第九章 三个“血”的位置 第一个：硬膜外血肿 第二个：硬膜下血肿 第三个：蛛网膜下腔出血 第四个：脑内出血（脑出血） 一张对照表 方姐的位置 为什么是“后交通动脉” 第十章 沟通 三条 医学史：往脑子里打空气","chapters":[{"id":"c01","title":"第一章 后脑勺那一下","kind":"story"},{"id":"c02","title":"第二章 微观：三层","kind":"story"},{"id":"c03","title":"第三章 微观：一间房，四个门","kind":"story"},{"id":"c04","title":"插页：那口水的行程","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：那根针","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：她怕的是“再来一次”","kind":"story"},{"id":"c08","title":"第七章 【三毫米】一层膜","kind":"story"},{"id":"c09","title":"第八章 【那个名字】硬母亲与软母亲","kind":"story"},{"id":"c10","title":"第九章 三个“血”的位置","kind":"story"},{"id":"c11","title":"第十章 沟通","kind":"story"},{"id":"c12","title":"医学史：往脑子里打空气","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":120},{"id":"doc-anat-20","course":"anatomy","courseName":"系统解剖学","ord":20,"no":"第 20 篇","noShort":"","title":"没有管子的腺体","subtitle":"激素，怎么把一封信送到全身","seriesTag":"第二十篇　第六章内分泌系统 · 垂体与甲状腺","brief":"二〇二五年三月，一个四十六岁的男人，去眼镜店配老花镜。 他说：我看图纸，有点糊。 验光师让他坐下，看一个“小孔”。 先遮左眼。 “看得见吗？” “看得见。” 再遮右眼。 “看得见吗","kw":"二〇二五年三月，一个四十六岁的男人，去眼镜店配老花镜。 他说：我看图纸，有点糊。 验光师让他坐下，看一个“小孔”。 先遮左眼。 “看得见吗？” “看得见。” 再遮右眼。 “看得见吗？” “看得见。” 然后，验光师做了一件“多出来”的事。 他拿出一根小棍，从侧面，慢慢往中间移。 “看着我的鼻子。看到棍子，就说看到。” 从左。 “看到。” 从右。 没有声音。 棍子已经移到“中线”了。 “看到了吗？” “没有。” 再往中间。 “现在呢？” “看到了。” 验光师把棍子放下。 他抬头，看着这个男人。 “先生，你这个，不是老花。” “你去医院查一下。” 男人说： “我就是配个眼镜。” “我眼睛好得很。” “你两边，看不见。” 他愣了一下。 他抬起手，在眼前晃了晃。 “我两边……看不见？” “你平时走路，会不会撞东西？” 他想了一下。 “会。” “我老撞门框。” “我老婆说我笨。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 第十三篇讲线。 第十四篇讲回去。 第十五篇讲翻译。 第十六篇讲整体。 第十七篇讲路。 第十八篇讲“从哪儿出去”。 第十九篇讲“从哪儿来”。 第二十篇讲“包着它的东西”。 这一篇讲“没有管子的腺体”。 你学过了：肝有胆管，胰有胰管，唾液腺有导管。 它们把“东西”送到“外面”。 胆汁到肠，胰液到肠，唾液到嘴。 “那些，叫外分泌。” “有管子。” 而另一些腺体，没有管子。 它们把“东西”，直接倒进“血”里。 然后血带着它，走遍全身。 “那些，叫内分泌。” “没有管子。” 这一篇讲的，就是“没有管子”的那些腺体。 以及它们派出去的“信”。 第一章 配眼镜那天 他没去 那三个月 但在这之前，还有很多“事” 那个“看不见” 六月，神经外科 双颞侧偏盲 第二章 微观：有管子和没管子 原文 有管子的那些 没有管子的那些 还有一类 靶 一个“慢”字 第三章 微观：挂在脑子下面的那颗豌豆 两部分 前叶和后叶 前叶：六个激素 生长激素 后叶：两个激素 那个“窝” 插页：内分泌腺速查 七大腺 垂体：两个来源，两套功能 生长激素的三种结局 四个“轴” 甲状腺：唯一“摸得到”的 肾上腺：皮质三层 胰岛 一句提醒 第四章 微观剧场：那双穿不进去的鞋 那些“量” 视野 化验 MRI 诊断 第五章 五个人 林筱 王浩 陈嘉 赵明 孙德海 第六章 心理：他照镜子，看不见自己变了 那个“不更新”的自己 那双手 那个“还能不能干” 手术 第七章 【三毫米】一颗豌豆的距离 那颗豌豆 那个“上面” 那根“柄” 那句“3 毫米” 第八章 【那个名字】激素与腺 第一个：激素，本意是“我使它动” 第二个：腺，是一个“日本人造的字” 第三个：内分泌，只差一个“前缀” 第九章 一根轴 三级 负反馈 那个“表” 那张表 那根“轴”的意义 第十章 沟通 三条 医学史：一个巨人的手 在那之前 马里看到了什么 为什么是“手” 第二年 那之后 落点 第十一章 读完这一篇，你需要掌握的内容 内分泌与外分泌 七大腺 垂体：两个来源，两套功能 生长激素 垂体后叶 其他腺体 轴与负反馈 定位表（最重要） 必须记住的数字 三个容易错的地方 必须能画出来的三张图 附录：教材依","chapters":[{"id":"c01","title":"第一章 配眼镜那天","kind":"story"},{"id":"c02","title":"第二章 微观：有管子和没管子","kind":"story"},{"id":"c03","title":"第三章 微观：挂在脑子下面的那颗豌豆","kind":"story"},{"id":"c04","title":"插页：内分泌腺速查","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：那双穿不进去的鞋","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：他照镜子，看不见自己变了","kind":"story"},{"id":"c08","title":"第七章 【三毫米】一颗豌豆的距离","kind":"story"},{"id":"c09","title":"第八章 【那个名字】激素与腺","kind":"story"},{"id":"c10","title":"第九章 一根轴","kind":"story"},{"id":"c11","title":"第十章 沟通","kind":"story"},{"id":"c12","title":"医学史：一个巨人的手","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":125},{"id":"doc-anat-21","course":"anatomy","courseName":"系统解剖学","ord":21,"no":"第 21 篇","noShort":"","title":"三斤和一百四十亿","subtitle":"一个器官，怎么长出来，又怎么改自己","seriesTag":"第二十一篇　第九章神经系统 · 脑的发育与可塑性","brief":"这一篇的标题里，有一个错的数字。 一百四十亿。 它不对。 它曾经是对的。或者说，它曾经是被公认的。 二十世纪初，卡哈尔用银染法，把神经元染成黑色，然后数。 他数一小块皮质，然后乘。","kw":"这一篇的标题里，有一个错的数字。 一百四十亿。 它不对。 它曾经是对的。或者说，它曾经是被公认的。 二十世纪初，卡哈尔用银染法，把神经元染成黑色，然后数。 他数一小块皮质，然后乘。 乘出来，一百四十亿。 这个数字，写进了教科书，写了一百年。 二〇〇九年，一个巴西的神经科学家，叫埃尔库拉诺-乌泽尔，她换了一种数法。 她把脑打碎成一锅均匀的汤。 然后取几毫升，数里面有多少个细胞核。 再乘回去。 “这叫各向同性分馏法。” “它不假设每一块都一样。” “它把整个脑，真的打匀。” 数出来： 八百六十亿。 “八百六十亿。” “比一百四十亿，多了六倍。” “为什么差这么多？” 因为老的数法，有一个假设： 每一块皮质，密度一样。 “而脑子，不是每一块都一样。” “小脑的颗粒细胞，密得像芝麻。” “而大脑皮质，稀得像葡萄。” “你按皮质的密度，去估小脑，就会少算很多。” “所以一百四十亿，不是谎。” “是估。” “而估，会错。” “这一篇，讲发生，讲可塑性。” “而要讲这两件事，你得先接受一件事：” “连脑里有多少个神经元，这个数字，都在变。” “脑，不是一个固定的东西。” “它从一根管子长出来。” “它一边长，一边删。” “它长大以后，还在改。” “这一篇，讲的就是这个过程。” 而过程这个词，对小满来说，是一个判决。 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 第十三篇讲线。 第十四篇讲回去。 第十五篇讲翻译。 第十六篇讲整体。 第十七篇讲路。 第十八篇讲从哪儿出去。 第十九篇讲从哪儿来。 第二十篇讲包着它的东西。 第二十一篇讲没有管子的腺体。 这一篇讲它怎么来。 你学过了：脑有六块，脑干有三段，十二对从颅底出去，三十一对从椎间孔出去。 你学过了：它一千四百克，泡在一口水里，包在三层膜里。 但你没问过一个最根本的问题： 它是怎么长出来的？ “从一个单细胞，到一个会说话的人。” “中间只有二百八十天。” “而二百八十天里，最关键的那二十天，决定了你有没有一个完整的脑。” 第一章 他撞到的第一样东西 三岁那年 那个白 那三年 四岁，手术 但那个看得见，不是看得清 六岁，那个判决 第二章 微观：二十天 一根管子怎么来 两个日子 两种没闭上 那些掉队的细胞 三个泡 第三章 微观：从一根管，到一套房 四个名词 那条重量线 先多，再删 最后长的那一段 插页：脑的一生 胚胎期 出生后的重量 突触的两条曲线 髓鞘化的顺序 五个窗口 一句提醒 第四章 微观剧场：他看不清 的世界 那台机器 试镜 那条波 那三个诊断 为什么遮盖没用 那两年的训练 第五章 五个人 林筱 王浩 陈嘉 赵明 孙德海 第六章 心理：他不知道自己看不见 那个不能 第七章 【三毫米】三毫米的皮 那层皮 那二十天 一个对比 第八章 【那个名字】可塑 可塑 修剪 还有两个词 第九章 那些开着的窗口 五个窗口 窗口之外 康复室 第十章 沟通 三条 医学史：把猫的眼睛缝起来 他们怎么做的 那只被缝起来的眼 那个窗口 那个反过来的证明 那两个人 时间线 落点 第十一章 读完这一篇，你需要掌握的内容 神经管的形成与闭合 神经嵴 脑泡分化（教材原文） 六个术语（教材原文） 脑重曲线 突触","chapters":[{"id":"c01","title":"第一章 他撞到的第一样东西","kind":"story"},{"id":"c02","title":"第二章 微观：二十天","kind":"story"},{"id":"c03","title":"第三章 微观：从一根管，到一套房","kind":"story"},{"id":"c04","title":"插页：脑的一生","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：他看不清","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：他不知道自己看不见","kind":"story"},{"id":"c08","title":"第七章 【三毫米】三毫米的皮","kind":"story"},{"id":"c09","title":"第八章 【那个名字】可塑","kind":"story"},{"id":"c10","title":"第九章 那些开着的窗口","kind":"story"},{"id":"c11","title":"第十章 沟通","kind":"story"},{"id":"c12","title":"医学史：把猫的眼睛缝起来","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":100},{"id":"doc-anat-22","course":"anatomy","courseName":"系统解剖学","ord":22,"no":"第 22 篇","noShort":"","title":"那双手","subtitle":"把解剖图，变回一双手","seriesTag":"第二十二篇　第一章运动系统 · 体表标志","brief":"城西有一家盲人按摩院。 门脸很小，玻璃上贴着推拿、拔罐、刮痧。 里面三张床，一张帘子。 孙德海带四个学生去的时候，是下午两点。 店里没人。 一个老头坐在门口的板凳上，晒太阳。 六十","kw":"城西有一家盲人按摩院。 门脸很小，玻璃上贴着推拿、拔罐、刮痧。 里面三张床，一张帘子。 孙德海带四个学生去的时候，是下午两点。 店里没人。 一个老头坐在门口的板凳上，晒太阳。 六十来岁，穿一件洗得发白的蓝布褂子。 眼睛睁着，但看的方向不对。 孙德海走过去，蹲下。 “莫师傅。” 老头啊了一声，把手抬起来。 孙德海把手递过去。 两只手握在一起，停了大概五秒。 老头说： “老孙。” “你左边肩膀，又紧了。” 孙德海愣了一下。 “有吗？” “有。” “你右边比左边松。” “你抬起右手，比左手高一点。” 孙德海抬了一下。 确实。 右边能抬到耳朵上面。 左边抬到耳朵下就卡住了。 赵明在旁边嘶了一声。 “老师，他怎么看出来的？” 孙德海说： “他不是看出来的。” “他是摸出来的。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 第十三篇讲线。 第十四篇讲回去。 第十五篇讲翻译。 第十六篇讲整体。 第十七篇讲路。 第十八篇讲从哪儿出去。 第十九篇讲从哪儿来。 第二十篇讲包着它的东西。 第二十一篇讲没有管子的腺体。 第二十二篇讲它怎么来。 这一篇讲回到手上。 你学了二十二篇。 你知道了骨有二百零六块，肌有六百多块，神经有十二对加三十一对，血管有十万公里。 你知道了内囊五毫米，椎间孔五毫米，蛛网膜零点一毫米。 你知道了很多数字。 但当一个人坐在你面前，说我这里疼的时候—— 你的手，知道往哪儿放吗？ “解剖学有两个版本。” “一个在书上，是图。” “一个在身上，是手。” 这一篇，讲手。 第一章 一双手 三岁那年 二十岁，学按摩 二〇〇五年，孙德海第一次来 那个L4 数 第二章 微观：从头到脚 五个摸得到 头颈 胸 腹 上肢 下肢 那张图 第三章 微观：怎么摸 手要暖 从健侧开始 四层 三种手感 那个反跳痛 手会记住 那双新手 插页：体表标志速查卡 头颈 胸 腹 背 上肢 下肢 六个必须闭眼也能找到的点 一句提醒 第四章 微观剧场：他摸我 林筱 王浩 陈嘉 赵明 那双手 那个跳 那三十分钟 第五章 五个人 林筱 王浩 陈嘉 赵明 孙德海 第六章 心理：为什么手比眼睛难学 那个手的训练 第七章 【三毫米】一寸 同身寸 三毫米的差 一掌的距离 第七章之二 【摸自己】十五个动作 做完之后 第八章 【那个名字】表面 解剖，本意是切开 表面这个词 切开，是为了不切开 第九章 那些救命的点 环甲膜 颈动脉 股动脉 胸腔穿刺 腰穿 髂后上棘 剑突与心包 乳腺 下肢 那个最朴素的 第十章 沟通 最后一句 医学史：画手的那双手 为什么画家要解剖 那双手 那个蜡 二百年后 那双画手的手 时间线 落点 第十一章 读完这一篇，你需要掌握的内容 六个闭眼也要找到的标志 五个救命点 全系列核心数字总表 三个必须能说清的问题 三个容易错的地方 三个必须练的动作 一句话总结 附录：教材依据与撰写口径 一、教材依据 二、教材未涵盖、按临床通行标准补入的内容 三、医学史部分 四、人物与情节 五、需要说明的一点 林筱 王浩 陈嘉 赵明 孙德海 莫师傅 莫师傅的妻子","chapters":[{"id":"c01","title":"第一章 一双手","kind":"story"},{"id":"c02","title":"第二章 微观：从头到脚","kind":"story"},{"id":"c03","title":"第三章 微观：怎么摸","kind":"story"},{"id":"c04","title":"插页：体表标志速查卡","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：他摸我","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么手比眼睛难学","kind":"story"},{"id":"c08","title":"第七章 【三毫米】一寸","kind":"story"},{"id":"c09","title":"第七章之二 【摸自己】十五个动作","kind":"story"},{"id":"c10","title":"第八章 【那个名字】表面","kind":"story"},{"id":"c11","title":"第九章 那些救命的点","kind":"story"},{"id":"c12","title":"第十章 沟通","kind":"story"},{"id":"c13","title":"医学史：画手的那双手","kind":"history"},{"id":"c14","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":true,"kb":96},{"id":"doc-anat-23","course":"anatomy","courseName":"系统解剖学","ord":23,"no":"第 23 篇","noShort":"","title":"大体老师","subtitle":"最后一位老师，和他不说话的这一年","seriesTag":"第二十三篇　绪论 · 遗体捐献与解剖学伦理","brief":"解剖室最里面，有一间屋子。 门是铁的，上面一个牌子，写着标本库。 第一次进去的人，都会停一下。 九月，第一堂课。 孙德海站在门口，没有推门。 他转过身，看着四个学生。 “进去之前，","kw":"解剖室最里面，有一间屋子。 门是铁的，上面一个牌子，写着标本库。 第一次进去的人，都会停一下。 九月，第一堂课。 孙德海站在门口，没有推门。 他转过身，看着四个学生。 “进去之前，我说三件事。” 第一件。 “里面有十七位。” “你们以后每个星期都会见到他们。” “你们会在他们身上找肌肉、找血管、找神经。” “一年以后，你们会认识他们每一个。” 第二件。 “但他们不是标本。” “他们有位子，有编号，有的人还有名字。” “而我们，叫他们老师。” 第三件。 他停了一会儿。 “你们现在，跟我一起，鞠一个躬。” 四个学生愣住了。 门还没开。 里面是空的走廊。 他们不知道该朝哪儿鞠。 孙德海说： “朝门。” 他们朝门，鞠了三个躬。 没有音乐，没有说话。 走廊里只有空调的声音。 然后孙德海推开门。 冷气扑出来。 一股味道。 不是臭，是一种冲的味道，甜的，刺鼻的。 “福尔马林。” “你们会习惯的。” 第一篇讲姿势。 第二篇讲数目。 第三篇讲连。 第四篇讲稳。 第五篇讲进去。 第六篇讲一路。 第七篇讲沉默。 第八篇讲岔路。 第九篇讲窄。 第十篇讲分界。 第十一篇讲包裹。 第十二篇讲泵。 第十三篇讲线。 第十四篇讲回去。 第十五篇讲翻译。 第十六篇讲整体。 第十七篇讲路。 第十八篇讲从哪儿出去。 第十九篇讲从哪儿来。 第二十篇讲包着它的东西。 第二十一篇讲没有管子的腺体。 第二十二篇讲它怎么来。 第二十三篇讲回到手上。 这一篇，讲它是谁。 你学了二十三种结构。 骨、肌、神经、血管、器官。 每一个都能切开，都能标名字，都能考试。 而这一篇，讲那个人。 “因为所有的结构，都长在一个人身上。” “那个人，把自己的身体，给了你。” “他没有收钱。” “他也没有看见你。” 第一章 第十七号 一张牌子 掀开 庄师傅的规矩 那片肺 笔记本 第二章 微观：一个人怎么变成老师 灌注 那双手 摆位 那几个月 用 一块碑 第三章 微观：那些不能讲的历史 不能切 偷 杀 给 中国 现在 一句话 插页：遗体捐献的七步 第一步：登记（生前） 第二步：死亡后通知 第三步：接收 第四步：防腐固定 第五步：使用 第六步：火化 第七步：纪念 三个不能 一个常被问的问题 一句提醒 第四章 微观剧场：这一年 九月：那根绳 十月：那块硬 十一月：那次切坏 十二月：那双手 三月：那个位置 六月：告别 第五章 五个人 林筱 王浩 陈嘉 赵明 孙德海 第六章 心理：为什么有人捐，有人不捐 三个家属 周老师的女儿 那个鞠躬 一年以后 第七章 【三毫米】三毫米的界 那层皮 那根针 那个界 第八章 【那个名字】大体 大体不是大 老师是后来加的 语言先于行为 无言 第九章 三种老师 那一年，四个变化 第十章 沟通 三个不 一句话 拒绝 那个谢谢 医学史：一个二十九岁的人 他是怎么到那儿的 那本书 他改了什么 他走了 那个封面 时间线 落点 第十一章 最后一课 遗体捐献的关键事实 伦理三原则 解剖学伦理史 大体老师这个词 三个容易错的地方 这一年的四个变化 最后一句 附录：教材依据与撰写口径 一、法律与政策依据 二、遗体处理的技术流程 三、医学史部分 四、大体老师一词的来源 五、人物与情节 六、这一篇的一点说明 尾声：清明 那十七张图 孙德海的话 最后 后记  林筱 王浩 陈嘉 赵明 孙德海 庄师傅 No.17","chapters":[{"id":"c01","title":"第一章 第十七号","kind":"story"},{"id":"c02","title":"第二章 微观：一个人怎么变成老师","kind":"story"},{"id":"c03","title":"第三章 微观：那些不能讲的历史","kind":"story"},{"id":"c04","title":"插页：遗体捐献的七步","kind":"insert"},{"id":"c05","title":"第四章 微观剧场：这一年","kind":"story"},{"id":"c06","title":"第五章 五个人","kind":"story"},{"id":"c07","title":"第六章 心理：为什么有人捐，有人不捐","kind":"story"},{"id":"c08","title":"第七章 【三毫米】三毫米的界","kind":"story"},{"id":"c09","title":"第八章 【那个名字】大体","kind":"story"},{"id":"c10","title":"第九章 三种老师","kind":"story"},{"id":"c11","title":"第十章 沟通","kind":"story"},{"id":"c12","title":"医学史：一个二十九岁的人","kind":"history"},{"id":"c13","title":"第十一章 最后一课","kind":"story"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"},{"id":"c15","title":"尾声：清明","kind":"coda"},{"id":"c16","title":"后记","kind":"coda"}],"chCount":16,"hasChecklist":false,"kb":87},{"id":"doc-bio-01","course":"biochem","courseName":"生物化学","ord":1,"title":"一条蛋白质的”折叠事故”","subtitle":"一个镰状细胞男孩的疼痛之夜","seriesTag":"第一篇　蛋白质结构与功能 · 镰状细胞贫血","brief":"一个氨基酸的改变，就足以让一条蛋白质”粘”在一起，让红细胞变成”镰刀”，让一个孩子在深夜里疼得打滚。 这就是”分子病”。","kw":"一个氨基酸的改变，就足以让一条蛋白质”粘”在一起，让红细胞变成”镰刀”，让一个孩子在深夜里疼得打滚。 这就是”分子病”。 第一章 疼痛之夜 篮球赛之后 “是不是吃坏肚子？” 急诊 那张”镰刀”涂片 第二章 微观：蛋白质的四级结构 一级结构：氨基酸的”排列顺序” 二级结构：局部的”折叠花样” 三级结构：整条链的”立体造型” 四级结构：多个亚基的”组团” 第三章 微观：血红蛋白——氧气快递员 血红蛋白的”构造” 别构效应：一个”上车”，四个”开门” 为什么”单独亚基”不够用 第四章 微观剧场：一个氨基酸的”叛变”  第五章 宏观：镰状细胞贫血的”全身地图” 贫血与黄疸 疼痛危象：最痛的那一夜 脾脏与感染 其他并发症 第六章 诊断：从”镰刀”到”基因” 血涂片：最直观的”镰刀” 血红蛋白电泳：分出”HbS” 基因检测：确认”那一个字母” 遗传方式：常染色体隐性 第七章 治疗：把”镰刀”按住 急性期：补液、镇痛、找诱因 长期管理：减少”镰变” 第八章 家庭：一个”携带者”的秘密 家庭会议 妹妹的检测 学校的误解 “换个方式” 父母的”新功课” 为什么这个”坏基因”没有被淘汰？ 第九章 结局：与”镰刀”共存 一次”及时”的疼痛 篮球场边 “我不是’病人’” 小凯的”未来” 第十章 复盘：一条”氨基酸—蛋白质—红细胞”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 小凯 约瑟夫 林岚 小美 周医生","chapters":[{"id":"c01","title":"第一章 疼痛之夜","kind":"story"},{"id":"c02","title":"第二章 微观：蛋白质的四级结构","kind":"micro"},{"id":"c03","title":"第三章 微观：血红蛋白——氧气快递员","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：一个氨基酸的”叛变”","kind":"theater"},{"id":"c05","title":"第五章 宏观：镰状细胞贫血的”全身地图”","kind":"story"},{"id":"c06","title":"第六章 诊断：从”镰刀”到”基因”","kind":"dx"},{"id":"c07","title":"第七章 治疗：把”镰刀”按住","kind":"tx"},{"id":"c08","title":"第八章 家庭：一个”携带者”的秘密","kind":"story"},{"id":"c09","title":"第九章 结局：与”镰刀”共存","kind":"story"},{"id":"c10","title":"第十章 复盘：一条”氨基酸—蛋白质—红细胞”的因果链","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":31},{"id":"doc-bio-02","course":"biochem","courseName":"生物化学","ord":2,"title":"酶的第 37 号刹车","subtitle":"一个菜农的农药之夜","seriesTag":"第二篇　酶与酶促反应 · 有机磷中毒","brief":"有机磷中毒，本质是”酶的刹车”被焊死了。 胆碱酯酶被”磷酰化”之后，乙酰胆碱在突触里越积越多——瞳孔缩成针尖、口水流不停、肌肉跳个不停、呼吸越来越弱。 而解药，一个是”踩油门”（阿","kw":"有机磷中毒，本质是”酶的刹车”被焊死了。 胆碱酯酶被”磷酰化”之后，乙酰胆碱在突触里越积越多——瞳孔缩成针尖、口水流不停、肌肉跳个不停、呼吸越来越弱。 而解药，一个是”踩油门”（阿托品），一个是”拆焊点”（解磷定）。 第一章 打药那天 大棚里的”老规矩” 那天特别热 傍晚：越来越不对 村医的一眼 第二章 微观：酶——生命的”催化剂” 酶是什么？ 活性中心：酶的”工作台” 酶促反应动力学：Km 与 Vmax 抑制剂：让酶”减速”或”停摆” 第三章 微观：乙酰胆碱与胆碱酯酶 乙酰胆碱：神经的”传令兵” 胆碱酯酶：清除 ACh 的”刹车” 第四章 微观剧场：第 37 号丝氨酸的”磷酰化”  第五章 宏观：胆碱能危象的”三张脸” M 样症状：副交感”全开” N 样症状：肌肉”抖到瘫” 中枢症状：先兴奋，后”关机” 慢性中毒 第六章 诊断：一眼、一史、一化验 一眼：瞳孔 一史：接触史 一化验：胆碱酯酶活性 鉴别：别当成”中暑/胃肠炎/脑卒中” 第七章 抢救：一边”踩油门”，一边”拆焊点” 第一步：清除毒物 第二步：阿托品——“踩油门”对抗 M 样 第三步：解磷定——“拆焊点”复活 AChE 第四步：对症支持 用药原则（★） 第八章 家庭：一双没戴的手套 小韩赶回来了 “我不是舍不得钱” 韩婶的自责 小韩的决定 村里的”科普” 第九章 结局：把”刹车”修好 出院 第一次”全副武装” 换一种”打法” 半年后 第十章 复盘：一条”有机磷—酶—乙酰胆碱”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 老韩 韩婶 小韩 王大夫 李医生","chapters":[{"id":"c01","title":"第一章 打药那天","kind":"story"},{"id":"c02","title":"第二章 微观：酶——生命的”催化剂”","kind":"micro"},{"id":"c03","title":"第三章 微观：乙酰胆碱与胆碱酯酶","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：第 37 号丝氨酸的”磷酰化”","kind":"theater"},{"id":"c05","title":"第五章 宏观：胆碱能危象的”三张脸”","kind":"story"},{"id":"c06","title":"第六章 诊断：一眼、一史、一化验","kind":"dx"},{"id":"c07","title":"第七章 抢救：一边”踩油门”，一边”拆焊点”","kind":"tx"},{"id":"c08","title":"第八章 家庭：一双没戴的手套","kind":"story"},{"id":"c09","title":"第九章 结局：把”刹车”修好","kind":"story"},{"id":"c10","title":"第十章 复盘：一条”有机磷—酶—乙酰胆碱”的因果链","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":32},{"id":"doc-bio-03","course":"biochem","courseName":"生物化学","ord":3,"title":"坏血病的航海日志","subtitle":"一个年轻水手的牙龈","seriesTag":"第三篇　维生素 · 维生素 C 与坏血病","brief":"坏血病不是”古老的航海病”，它是”胶原蛋白没法成熟”的病。 而胶原，是你身体里最普遍的”钢筋”——血管、牙龈、皮肤、骨头、伤口，全靠它。","kw":"坏血病不是”古老的航海病”，它是”胶原蛋白没法成熟”的病。 而胶原，是你身体里最普遍的”钢筋”——血管、牙龈、皮肤、骨头、伤口，全靠它。 第一章 出海 第一次远航 船上的伙食 第 35 天：刷牙出血 第 47 天：不只是牙龈 第二章 微观：维生素 C——羟化酶的”辅因子” 维生素 C 是什么？ 维生素 C 的两大”工种” 缺了会怎样？ 第三章 微观：胶原蛋白——身体的”钢筋” 胶原，是身体里最普遍的”钢筋” 胶原的”成熟”，需要”上螺丝” “不结实”会怎样？ 第四章 微观剧场：没有维生素 C 的 47 天  第五章 宏观：坏血病的”航海史” 一个”古老”的病 临床表现：从牙龈到全身 为什么”牙齿先出事”？ 第六章 诊断：一问、一看、一查 一问：饮食史 一看：体征 一查：血浆维生素 C 鉴别：别只盯着”牙龈” 第七章 治疗：把”钢筋”重新焊上 补充维生素 C 吃回”新鲜” 对症与预防 一份”抗坏血病”的食物清单 第八章 船上：一船人的”维生素 C” 小周的报告 老陈的故事 船长的决定 船员的反应 第九章 结局：靠港之后 阿海的好转 “海上菜园” 回国 阿海的”航海日志” 第十章 复盘：一条”缺 C—胶原—出血”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 阿海 老陈 小周 船长","chapters":[{"id":"c01","title":"第一章 出海","kind":"story"},{"id":"c02","title":"第二章 微观：维生素 C——羟化酶的”辅因子”","kind":"micro"},{"id":"c03","title":"第三章 微观：胶原蛋白——身体的”钢筋”","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：没有维生素 C 的 47 天","kind":"theater"},{"id":"c05","title":"第五章 宏观：坏血病的”航海史”","kind":"story"},{"id":"c06","title":"第六章 诊断：一问、一看、一查","kind":"dx"},{"id":"c07","title":"第七章 治疗：把”钢筋”重新焊上","kind":"tx"},{"id":"c08","title":"第八章 船上：一船人的”维生素 C”","kind":"story"},{"id":"c09","title":"第九章 结局：靠港之后","kind":"story"},{"id":"c10","title":"第十章 复盘：一条”缺 C—胶原—出血”的因果链","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":29},{"id":"doc-bio-04","course":"biochem","courseName":"生物化学","ord":4,"title":"血糖过山车","subtitle":"一个 14 岁少年的 DKA 之夜","seriesTag":"第四篇　糖代谢 · 糖尿病酮症酸中毒","brief":"血糖不是”越甜越好”，而是”越稳越好”。当胰岛素这把”开门钥匙”丢了，糖堆在血里，细胞却饿着——身体只好烧脂肪，烧出一身”酸”。","kw":"血糖不是”越甜越好”，而是”越稳越好”。当胰岛素这把”开门钥匙”丢了，糖堆在血里，细胞却饿着——身体只好烧脂肪，烧出一身”酸”。 第一章 一个被当成”长身体”的夏天 “妈，我渴” “是不是胃肠炎？” 急诊夜：一张”Hi”的血糖单 第二章 微观：血糖的”恒温器” 血糖的”三来三去” 糖的三条”代谢大道” 糖原：肝与肌的”两个仓库” 糖异生：饥饿时的”造糖工厂” 两位”总指挥” 第三章 微观：胰岛素——那把”开门钥匙” 葡萄糖进不了门 小宇的”钥匙”丢了 第四章 微观剧场：钥匙丢了的一夜  第五章 急诊夜：一场”披着胃肠炎外衣”的危机 体征：脱水 + 酸中毒 实验室：三条线 诱因：那场”感冒” 第六章 抢救：先补液，再降糖 第一步：补液——“先把水库填上” 第二步：胰岛素——“小剂量、持续静滴” 第三步：补钾——“见尿补钾” 第四步：纠酸——“不轻易补碱” 第五步：找诱因、治根本 那一夜的后半程 第七章 确诊：一纸”终身”的诊断 “1 型糖尿病” 一个家庭的”地震” 糖尿病教育：从”打针”到”生活” “我不想让同学知道” 第七章之后：住院七天，从”抗拒”到”接手” 第一次自己打针 病友老陈 李芳的”功课” 老周的”沉默” 出院那天 第八章 半年后：学会与”糖”共存 校运会的那记三分 一次低血糖 一个家庭的”新日常” “我不是’糖人’” 一次被误解 长期管理：不是”控制一阵子”，是”控制一辈子” 第九章 复盘：一条”糖—脂—酸—水”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 小宇 李芳 老周 王医生 刘医生","chapters":[{"id":"c01","title":"第一章 一个被当成”长身体”的夏天","kind":"story"},{"id":"c02","title":"第二章 微观：血糖的”恒温器”","kind":"micro"},{"id":"c03","title":"第三章 微观：胰岛素——那把”开门钥匙”","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：钥匙丢了的一夜","kind":"theater"},{"id":"c05","title":"第五章 急诊夜：一场”披着胃肠炎外衣”的危机","kind":"story"},{"id":"c06","title":"第六章 抢救：先补液，再降糖","kind":"tx"},{"id":"c07","title":"第七章 确诊：一纸”终身”的诊断","kind":"story"},{"id":"c08","title":"第七章之后：住院七天，从”抗拒”到”接手”","kind":"story"},{"id":"c09","title":"第八章 半年后：学会与”糖”共存","kind":"story"},{"id":"c10","title":"第九章 复盘：一条”糖—脂—酸—水”的因果链","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":38},{"id":"doc-bio-05","course":"biochem","courseName":"生物化学","ord":5,"title":"血管里的”油轮”","subtitle":"一个体育老师的心梗，与一场”他汀”革命","seriesTag":"第五篇　脂质代谢 · 家族性高胆固醇血症","brief":"胆固醇不是”坏东西”，它是细胞膜和激素的原料；坏的是”运输系统”出了故障——LDL 太多、LDL 受体太少，胆固醇就”堆”在血管壁上，堆成斑块，堵成心梗。","kw":"胆固醇不是”坏东西”，它是细胞膜和激素的原料；坏的是”运输系统”出了故障——LDL 太多、LDL 受体太少，胆固醇就”堆”在血管壁上，堆成斑块，堵成心梗。 第一章 30 岁的心梗 操场上的那一跤 “不像 30 岁的心梗” “胆固醇 12.8” “这是什么病？” 第二章 微观：血脂的”运输队” 血脂不溶于水，得”打包”运输 LDL：那艘”容易搁浅”的油轮 HDL：把胆固醇”运回去” 一张”血脂化验单”怎么看 第三章 微观：胆固醇的”生产”与”回收” 胆固醇不是”坏东西” 胆固醇的”生产车间”：HMG-CoA 还原酶 胆固醇的”回收站”：LDL 受体 家族性高胆固醇血症：码头”天生就少” 第四章 微观剧场：油轮”搁浅”  第五章 宏观：一个家族的”高胆固醇” 黄色瘤与角膜环 早发冠心病 “常染色体显性”意味着什么？ 第六章 诊断：从”血脂”到”基因” 血脂：最基础的线索 家族史：FH 的”金线索” 基因检测：确认”码头”的缺陷 家族筛查：一人确诊，查一家 第七章 治疗：把”码头”修好，把”油轮”减少 生活方式：基础，但不够 他汀：把”生产开关”关小（★核心） 其他药物：联合”围堵” 治疗目标：越低越好，越早越好 第八章 医学史：从”青霉菌”到他汀 1938 年：一个”家族病”的命名 1974 年：找到”码头” 1970 年代：从”青霉菌”里找”开关” 他汀改变了什么？ “他汀”的争议 第九章 家庭：女儿的”终身”两个字 “我不吃” 医生的”故事” “我不是怕吃药，我是怕一辈子” “病友” 一年后 第十章 结局与复盘：一条”基因—LDL—斑块”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 老顾 顾嫂 小顾 顾医生","chapters":[{"id":"c01","title":"第一章 30 岁的心梗","kind":"story"},{"id":"c02","title":"第二章 微观：血脂的”运输队”","kind":"micro"},{"id":"c03","title":"第三章 微观：胆固醇的”生产”与”回收”","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：油轮”搁浅”","kind":"theater"},{"id":"c05","title":"第五章 宏观：一个家族的”高胆固醇”","kind":"story"},{"id":"c06","title":"第六章 诊断：从”血脂”到”基因”","kind":"dx"},{"id":"c07","title":"第七章 治疗：把”码头”修好，把”油轮”减少","kind":"tx"},{"id":"c08","title":"第八章 医学史：从”青霉菌”到他汀","kind":"history"},{"id":"c09","title":"第九章 家庭：女儿的”终身”两个字","kind":"story"},{"id":"c10","title":"第十章 结局与复盘：一条”基因—LDL—斑块”的因果链","kind":"story"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":34},{"id":"doc-bio-06","course":"biochem","courseName":"生物化学","ord":6,"title":"细胞的”断电”","subtitle":"一个电镀工人的夜班","seriesTag":"第六篇　生物氧化 · 氰化物中毒","brief":"氰化物不”堵气管”，它”拔插头”。 它钻进线粒体，掐住呼吸链的最后一环——电子传不下去，ATP 造不出来，细胞”断电”，人”熄火”。","kw":"氰化物不”堵气管”，它”拔插头”。 它钻进线粒体，掐住呼吸链的最后一环——电子传不下去，ATP 造不出来，细胞”断电”，人”熄火”。 第一章 夜班 “这活儿，来钱快” 镀槽与”药水” 那台”没开全”的通风机 “快！拖出去！” 第二章 微观：细胞的”发电厂” 线粒体：细胞的”发电站” 呼吸链的”四大车间” “发电量”：2.5 与 1.5 第三章 微观：ATP 合酶与”质子大坝” 氧化磷酸化：把”电”变成”ATP” 化学渗透学说：一座”质子大坝” ATP 合酶：那台”水轮机” 第四章 微观剧场：氰化物”拔掉插头”  第五章 宏观：樱桃红与苦杏仁味 中毒的”四步走” 三个”标志性”体征 为什么”死得快”？ 第六章 诊断与抢救：把”插头”重新插上 诊断：三条线索 抢救第一步：脱离毒源 抢救第二步：解毒剂——“两步走” 抢救第三步：对症支持 第七章 医学史：氰化物的”暗黑史”与 DNP 悲剧 氰化物的”暗黑史” DNP 悲剧：把”解偶联”当减肥药 解毒剂的历史 第八章 工厂：一台”没开全”的通风机 老赵的愧疚 调查 整改 工友的恐惧 第九章 结局：重新”通电” 醒来 出院 离开与留下 一年后 第十章 复盘：一条”氰化物—复合体Ⅳ—ATP”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 小勇 老赵 阿强 李医生","chapters":[{"id":"c01","title":"第一章 夜班","kind":"story"},{"id":"c02","title":"第二章 微观：细胞的”发电厂”","kind":"micro"},{"id":"c03","title":"第三章 微观：ATP 合酶与”质子大坝”","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：氰化物”拔掉插头”","kind":"theater"},{"id":"c05","title":"第五章 宏观：樱桃红与苦杏仁味","kind":"story"},{"id":"c06","title":"第六章 诊断与抢救：把”插头”重新插上","kind":"dx"},{"id":"c07","title":"第七章 医学史：氰化物的”暗黑史”与 DNP 悲剧","kind":"history"},{"id":"c08","title":"第八章 工厂：一台”没开全”的通风机","kind":"story"},{"id":"c09","title":"第九章 结局：重新”通电”","kind":"story"},{"id":"c10","title":"第十章 复盘：一条”氰化物—复合体Ⅳ—ATP”的因果链","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":29},{"id":"doc-bio-07","course":"biochem","courseName":"生物化学","ord":7,"title":"氨的越狱","subtitle":"一个厨师、一瓶酒和一场昏迷","seriesTag":"第七篇　氨基酸代谢 · 肝性脑病","brief":"蛋白质是营养，氨是毒物，肝是监狱。 当监狱停电，氨就会越狱——而它第一个报复的，是那个最精密、也最脆弱的器官：大脑。","kw":"蛋白质是营养，氨是毒物，肝是监狱。 当监狱停电，氨就会越狱——而它第一个报复的，是那个最精密、也最脆弱的器官：大脑。 第一章 最后一桌菜 “老梁的红烧肉” 五年前的那张诊断书 三年前的那场吵架 今天：一桌老客 第二章 微观：蛋白质的”拆解” 从”大块”到”零件” 氨基酸的”脱氨”：三种方式 “氨”——一个危险品 第三章 微观：氨的”运输”与”监狱” 两种”安全包装” 尿素循环：肝的”解氨监狱”（★核心） 老梁的”监狱”，年久失修 第四章 微观剧场：越狱之夜  第五章 宏观：一顿红烧肉之后的昏迷 那一夜 急诊：扑翼样震颤 肝性脑病的四期（★必背） 诱因：那”三连击” 梁晓回来了 第六章 诊断：血氨、肝功能与”排除法” 三条线索 “排除法” 第七章 抢救：把”越狱的氨”抓回去 第一步：拆诱因——“别再往监狱塞人” 第二步：降血氨——“把氨排出/转化” 第三步：调节神经递质——“把静音键松开” 第四步：人工肝与肝移植——“换一座监狱” 那一夜的监护 第八章 醒来：一句迟到三年的”对不起” 第三天，他睁开了眼 父女俩的对话 李医生的话 第九章 结局：一桌”无酒”的菜 出院 饭店交给小刘 戒酒 半年后 第十章 复盘：一条”蛋白—氨—脑”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 老梁 梁婶 梁晓 小刘 李医生","chapters":[{"id":"c01","title":"第一章 最后一桌菜","kind":"story"},{"id":"c02","title":"第二章 微观：蛋白质的”拆解”","kind":"micro"},{"id":"c03","title":"第三章 微观：氨的”运输”与”监狱”","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：越狱之夜","kind":"theater"},{"id":"c05","title":"第五章 宏观：一顿红烧肉之后的昏迷","kind":"story"},{"id":"c06","title":"第六章 诊断：血氨、肝功能与”排除法”","kind":"dx"},{"id":"c07","title":"第七章 抢救：把”越狱的氨”抓回去","kind":"tx"},{"id":"c08","title":"第八章 醒来：一句迟到三年的”对不起”","kind":"story"},{"id":"c09","title":"第九章 结局：一桌”无酒”的菜","kind":"story"},{"id":"c10","title":"第十章 复盘：一条”蛋白—氨—脑”的因果链","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":33},{"id":"doc-bio-08","course":"biochem","courseName":"生物化学","ord":8,"title":"嘌呤的复仇","subtitle":"一个烧烤摊主、一根”针”和一次转身","seriesTag":"第八篇　核苷酸代谢 · 痛风","brief":"嘌呤本身没有错，错的是”产能过剩 + 排污不畅”。 尿酸像”糖水里的糖”，浓度一高，就析出针一样的结晶——扎在关节里，也扎在肾里。","kw":"嘌呤本身没有错，错的是”产能过剩 + 排污不畅”。 尿酸像”糖水里的糖”，浓度一高，就析出针一样的结晶——扎在关节里，也扎在肾里。 第一章 马哥的烧烤摊 “重口味”的生意 第一次”针扎” 痛风石 今夜 第二章 微观：核苷酸的”合成” 核苷酸不只是”核酸的零件” 嘌呤的”从头合成”：先造 IMP 补救合成：脑和骨髓的”救命通道” 嘧啶：另一条”分流” 第三章 微观：嘌呤的”拆解”与尿酸的”脾气” 两条”拆解”路线 尿酸的”脾气”：水溶性差，爱结晶 老马的”双重打击” 第四章 微观剧场：一根”针”的诞生  第五章 宏观：半夜的大脚趾 急性痛风：一场”自限”的暴风雨 痛风石：尿酸的”石头” 肾：最沉默的”受害者” 诱因：不止是”吃” 第六章 诊断：从”血尿酸”到”那根针” 血尿酸：最常用的”线索” 关节液：金标准 鉴别：别把痛风当”扭伤/感染” 第七章 治疗：急性期”灭火”，间歇期”拆厂” 急性期：先”灭火”，不”拆厂” 间歇期/慢性期：降尿酸，才是”治本” 一个常见的”用药陷阱” 第八章 转身：一份”低嘌呤”的烧烤菜单 出院后的第一个晚上 女儿的”功课” 转型的阵痛 “过来人”的科普 第九章 结局：一根”针”的松动 半年后 生意反而好了 小雅的选择 一年后的那炉火 第十章 复盘：一条”嘌呤—尿酸—结晶”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 老马 阿珍 小雅 老顾客：一群”无串不欢”的夜猫子； 陈医生","chapters":[{"id":"c01","title":"第一章 马哥的烧烤摊","kind":"story"},{"id":"c02","title":"第二章 微观：核苷酸的”合成”","kind":"micro"},{"id":"c03","title":"第三章 微观：嘌呤的”拆解”与尿酸的”脾气”","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：一根”针”的诞生","kind":"theater"},{"id":"c05","title":"第五章 宏观：半夜的大脚趾","kind":"story"},{"id":"c06","title":"第六章 诊断：从”血尿酸”到”那根针”","kind":"dx"},{"id":"c07","title":"第七章 治疗：急性期”灭火”，间歇期”拆厂”","kind":"tx"},{"id":"c08","title":"第八章 转身：一份”低嘌呤”的烧烤菜单","kind":"story"},{"id":"c09","title":"第九章 结局：一根”针”的松动","kind":"story"},{"id":"c10","title":"第十章 复盘：一条”嘌呤—尿酸—结晶”的因果链","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":31},{"id":"doc-bio-09","course":"biochem","courseName":"生物化学","ord":9,"title":"家族里的”错字”","subtitle":"一个关于 DNA 复制、错配修复与”遗传魔咒”的故事","seriesTag":"第九篇　DNA 的合成 · 错配修复与 Lynch 综合征","brief":"一张家族系谱图","kw":"一张家族系谱图 第一章 一个家族的”诅咒” 奶奶、姑姑、父亲 陈医生的问题 第二章 微观：DNA 复制，生命最精密的”复印机” 每一次细胞分裂，都是一次”抄写” 复制机器：一支配合到毫秒的”施工队” 复制三步曲：起始、延长、终止 高保真：一场”十亿分之一”的奇迹 第三章 微观：抄错的那一个字 错配，是怎么发生的？ 第一道校对：DNA 聚合酶的”回读” 第二道校对：错配修复（MMR） 微卫星：基因组里的”复读机” 第四章 事故：MMR 基因的”先天失职” Lynch 综合征：一个”显性”的家族病 一张家族系谱图 阿岚的基因检测 第五章 微观：一个字，如何长成一个肿瘤 腺瘤—癌序列：一条走了十几年的路 MSI 通路：Lynch 综合征的”加速器” 为什么偏偏是”结肠”？ 第六章 宏观：父亲的病 症状：不是”突然”得的 诊断：从”看到”到”取到” 治疗：手术为主，综合治疗 父亲的结局 第七章 筛查：把”魔咒”变成”可管理” 阿岚的第一次肠镜 筛查”三件套” 家族里其他人 第八章 抉择：要不要孩子？ 那个失眠的夜晚 遗传咨询：把”50%“讲清楚 PGD：在”起点”之前，改一次命 阿岚的选择 第九章 结局：把”魔咒”改写成”家书” 一声啼哭 父亲的复查 家族里的”连锁反应” 阿岚的感悟 第十章 复盘：一条从”碱基”到”家族”的路 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 阿岚 老陈 姑姑 奶奶 周凯 陈医生","chapters":[{"id":"c01","title":"第一章 一个家族的”诅咒”","kind":"story"},{"id":"c02","title":"第二章 微观：DNA 复制，生命最精密的”复印机”","kind":"micro"},{"id":"c03","title":"第三章 微观：抄错的那一个字","kind":"micro"},{"id":"c04","title":"第四章 事故：MMR 基因的”先天失职”","kind":"story"},{"id":"c05","title":"第五章 微观：一个字，如何长成一个肿瘤","kind":"micro"},{"id":"c06","title":"第六章 宏观：父亲的病","kind":"story"},{"id":"c07","title":"第七章 筛查：把”魔咒”变成”可管理”","kind":"story"},{"id":"c08","title":"第八章 抉择：要不要孩子？","kind":"story"},{"id":"c09","title":"第九章 结局：把”魔咒”改写成”家书”","kind":"story"},{"id":"c10","title":"第十章 复盘：一条从”碱基”到”家族”的路","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":41},{"id":"doc-bio-10","course":"biochem","courseName":"生物化学","ord":10,"title":"DNA 的维修工","subtitle":"一个不能晒太阳的孩子","seriesTag":"第十篇　DNA 损伤与修复 · 着色性干皮病","brief":"阳光是生命的礼物，但对小满，它是一把”看不见的刀”。 正常人有一支”维修队”，替我们修掉每一次紫外线留下的伤；而小满，天生缺这支队伍。","kw":"阳光是生命的礼物，但对小满，它是一把”看不见的刀”。 正常人有一支”维修队”，替我们修掉每一次紫外线留下的伤；而小满，天生缺这支队伍。 第一章 一个”见不得光”的孩子 第一次晒太阳 雀斑 确诊 第二章 微观：DNA 每天都在受伤 DNA 不是”保险柜里的文件” 损伤一：嘧啶二聚体 损伤二：断裂与碱基修饰 第三章 微观：DNA 的”维修队” 光复活修复——“见光死”的修复 切除修复（暗修复）——“剪掉、补上、焊好”（★核心） 重组修复——“先复制，后补救” 碱基切除修复（BER）与错配修复（MMR） 电离辐射的”三档抢修” 第四章 微观剧场：一缕阳光的”刻字”  第五章 确诊：一个”常染色体隐性”的答案 基因检测 XP 是什么？ 临床表现：从皮肤到神经 “为什么是我？” 第六章 家庭：一扇永远拉着的窗帘 窗帘 防晒衣 夜行 奶奶的转变 姐姐 上学 第七章 诊断与筛查：把”癌”拦在前面 确诊手段 定期筛查：和时间赛跑 第八章 治疗与防护：给”维修队”减负 第一道防线：严格避光（最重要！） 第二道防线：定期皮肤筛查 第三道防线：肿瘤的治疗 第四道防线：遗传咨询与生育选择 心理支持：不只是”皮肤”的事 第九章 结局：与光共存 找到一所”愿意配合”的学校 一场”夜间生日会” 姐姐的”志愿” 小满的”未来” 苏敏的”科普” 第十章 复盘：一条”紫外线—二聚体—突变—癌”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 小满 苏敏 阿杰 小满的姐姐 奶奶 周医生","chapters":[{"id":"c01","title":"第一章 一个”见不得光”的孩子","kind":"story"},{"id":"c02","title":"第二章 微观：DNA 每天都在受伤","kind":"micro"},{"id":"c03","title":"第三章 微观：DNA 的”维修队”","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：一缕阳光的”刻字”","kind":"theater"},{"id":"c05","title":"第五章 确诊：一个”常染色体隐性”的答案","kind":"story"},{"id":"c06","title":"第六章 家庭：一扇永远拉着的窗帘","kind":"story"},{"id":"c07","title":"第七章 诊断与筛查：把”癌”拦在前面","kind":"dx"},{"id":"c08","title":"第八章 治疗与防护：给”维修队”减负","kind":"tx"},{"id":"c09","title":"第九章 结局：与光共存","kind":"story"},{"id":"c10","title":"第十章 复盘：一条”紫外线—二聚体—突变—癌”的因果链","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":32},{"id":"doc-bio-11","course":"biochem","courseName":"生物化学","ord":11,"title":"转录的失控","subtitle":"一个幼儿园老师的”早幼粒”风暴","seriesTag":"第十一篇　RNA 的生物合成 · 急性早幼粒细胞白血病","brief":"APL 不是”细胞长得太快”，而是”细胞长不大”。 一个染色体易位，把”分化开关”卡死了——早幼粒细胞堆在骨髓里，永远停在”童年”。 而 ATRA 要做的，是把那个开关，重新掰开。","kw":"APL 不是”细胞长得太快”，而是”细胞长不大”。 一个染色体易位，把”分化开关”卡死了——早幼粒细胞堆在骨髓里，永远停在”童年”。 而 ATRA 要做的，是把那个开关，重新掰开。 第一章 牙龈出血 “就是上火” “你是不是太累了” 急诊 “我是不是得了什么大病？” 第二章 微观：转录——基因的”抄写” 中心法则：DNA → RNA → 蛋白质 转录的”机器”：RNA 聚合酶 转录后的”加工”：加帽、加尾、剪接 转录，是基因表达的”总开关” 第三章 微观：PML-RARα——“卡住的开关” APL：一个”染色体易位”的病 正常情况下：RARα 是”分化开关” APL 时：PML-RARα 是”卡死的开关” ATRA：用”高浓度钥匙”把开关”掰开” 第四章 微观剧场：早幼粒细胞”长不大”  第五章 宏观：APL 的”三怕” 贫血：脸色苍白、乏力 出血：APL 最凶的”一怕” 感染：发热 浸润：骨痛、肝脾淋巴结 第六章 诊断：从”血”到”基因” 血常规：第一道”警报” 外周血涂片：看到”早幼粒” 骨髓：确诊的”金标准” 遗传学：找到”那一次易位” 第七章 治疗：把”开关”掰开 ATRA：诱导分化（★核心） 砷剂：降解”坏开关” 化疗与支持治疗 “上海方案”：ATRA + 砷剂 第八章 医学史：王振义与”上海方案” 在 ATRA 之前：APL 是”最凶”的白血病 王振义：换一个思路 1986 年：第一例”诱导分化” “上海方案” “改邪归正”的启示 第九章 结局：一件婚纱 治疗 缓解 婚礼 复查 第十章 复盘：一条”易位—融合蛋白—分化阻滞”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 小雨 阿杰 小雨妈 陈医生","chapters":[{"id":"c01","title":"第一章 牙龈出血","kind":"story"},{"id":"c02","title":"第二章 微观：转录——基因的”抄写”","kind":"micro"},{"id":"c03","title":"第三章 微观：PML-RARα——“卡住的开关”","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：早幼粒细胞”长不大”","kind":"theater"},{"id":"c05","title":"第五章 宏观：APL 的”三怕”","kind":"story"},{"id":"c06","title":"第六章 诊断：从”血”到”基因”","kind":"dx"},{"id":"c07","title":"第七章 治疗：把”开关”掰开","kind":"tx"},{"id":"c08","title":"第八章 医学史：王振义与”上海方案”","kind":"history"},{"id":"c09","title":"第九章 结局：一件婚纱","kind":"story"},{"id":"c10","title":"第十章 复盘：一条”易位—融合蛋白—分化阻滞”的因果链","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":29},{"id":"doc-bio-12","course":"biochem","courseName":"生物化学","ord":12,"title":"核糖体上的”间谍战”","subtitle":"一个白喉男孩与一场百年疫苗战争","seriesTag":"第十二篇　蛋白质的合成 · 白喉毒素","brief":"白喉毒素不”咬人”，它”掐断翻译”。 它钻进细胞，把 EF-2 失活，让核糖体”停摆”——蛋白质造不出来，细胞就”停工”，心肌、神经、咽喉，一个接一个”熄火”。","kw":"白喉毒素不”咬人”，它”掐断翻译”。 它钻进细胞，把 EF-2 失活，让核糖体”停摆”——蛋白质造不出来，细胞就”停工”，心肌、神经、咽喉，一个接一个”熄火”。 第一章 喉咙里的”白膜” “就是扁桃体发炎” 急诊 “白喉是什么？” 第二章 微观：翻译——把”密码”变成”蛋白质” 遗传密码：三个字母，一个氨基酸 tRNA：氨基酸的”专车” 核糖体：蛋白质的”工厂” 翻译三步：起始、延长、终止 第三章 微观：白喉毒素——“间谍”潜入 白喉棒状杆菌：一个”带病毒”的细菌 白喉毒素：一把”A-B 型”的”钥匙” A 链的”暗杀”：让 EF-2 失活 为什么”心肌”和”神经”最遭殃？ 第四章 微观剧场：核糖体”停摆”  第五章 宏观：白喉的”三关” 第一关：假膜与窒息 第二关：心肌炎 第三关：神经麻痹 毒血症：发热、乏力、肾上腺 第六章 诊断与治疗：抢在”毒素入胞”之前 诊断：临床 + 细菌学 治疗：抗毒素 + 抗生素 + 气道 预防：疫苗 + 密切接触者 第七章 医学史：一场百年的”白喉战争” 19 世纪：白喉是”儿童的噩梦” 1890 年代：抗毒素的诞生 1920 年代：类毒素疫苗 现代：DTaP 与”几乎消失” “疫苗犹豫”：一场新的战争 第八章 家庭：一张”漏掉”的接种证 妈妈的”那个帖子” “这不是你的错” 疾控的流调 “群体免疫”是什么 爸爸的沉默 第九章 结局：把”伞”撑起来 康复 补打疫苗 妈妈的”转身” 一年后 第十章 复盘：一条”毒素—EF-2—翻译停摆”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 小禾 小禾妈 小禾爸 李医生 疾控中心的流调人员。","chapters":[{"id":"c01","title":"第一章 喉咙里的”白膜”","kind":"story"},{"id":"c02","title":"第二章 微观：翻译——把”密码”变成”蛋白质”","kind":"micro"},{"id":"c03","title":"第三章 微观：白喉毒素——“间谍”潜入","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：核糖体”停摆”","kind":"theater"},{"id":"c05","title":"第五章 宏观：白喉的”三关”","kind":"story"},{"id":"c06","title":"第六章 诊断与治疗：抢在”毒素入胞”之前","kind":"dx"},{"id":"c07","title":"第七章 医学史：一场百年的”白喉战争”","kind":"history"},{"id":"c08","title":"第八章 家庭：一张”漏掉”的接种证","kind":"story"},{"id":"c09","title":"第九章 结局：把”伞”撑起来","kind":"story"},{"id":"c10","title":"第十章 复盘：一条”毒素—EF-2—翻译停摆”的因果链","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":32},{"id":"doc-bio-13","course":"biochem","courseName":"生物化学","ord":13,"title":"信号的失联","subtitle":"一场霍乱、一个水泵与 G 蛋白","seriesTag":"第十三篇　细胞信号转导 · 霍乱毒素与 G 蛋白","brief":"霍乱毒素不”杀细胞”，它”卡住油门”。 它把 G 蛋白”锁”在”开”的状态，让 cAMP 一直高——肠道细胞以为”命令”来了，拼命分泌氯离子，水跟着氯离子走——于是，人就像”开闸”","kw":"霍乱毒素不”杀细胞”，它”卡住油门”。 它把 G 蛋白”锁”在”开”的状态，让 cAMP 一直高——肠道细胞以为”命令”来了，拼命分泌氯离子，水跟着氯离子走——于是，人就像”开闸”一样，拉出米泔水样便。 第一章 一夜之间 暴雨之后 “吃坏了” 全村”拉水” 封井 第二章 微观：信号转导——细胞的”传令系统” 细胞外信号： hormones 与神经递质 G 蛋白偶联受体：七次跨膜的”天线” cAMP-PKA 通路：细胞的”第二信使” 其他通路：RTK、PLC-IP₃-DAG、钙 信号转导异常与疾病 第三章 微观：霍乱毒素——“卡住的油门” 霍乱弧菌：一个”放毒”的细菌 A 亚基：把 Gs”锁死” CFTR：被”骗开”的氯离子通道 为什么是”米泔水样”？ 第四章 微观剧场：肠道”开闸放水”  第五章 宏观：脱水、抽筋与休克 脱水：从”口渴”到”眼窝凹陷” 电解质：低钾、低钠、低氯 酸中毒与休克 “米泔水”的”三无” 第六章 治疗：一包糖盐水，救一条命 补液：最关键的一步 抗菌：辅助，不是主角 对症与支持 第七章 医学史：一个水泵与一个 G 蛋白 1854 年：John Snow 的”死亡地图” 1970 年代：G 蛋白的发现 ORS：一场”补液革命” 第八章 追踪：那口井 病例地图 井水的”秘密” 封井与改水 “源头”与”传播” 第九章 结局：把”水”管好 康复 村里的”新规矩” 阿娟的”小卖部” 一年后 第十章 复盘：一条”毒素—Gs—cAMP”的因果链 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 阿娟 阿娟丈夫 村医老黄 疾控小周 约翰·斯诺（John Snow），19 世纪英国医生——这条线，在 1854 年的伦敦。","chapters":[{"id":"c01","title":"第一章 一夜之间","kind":"story"},{"id":"c02","title":"第二章 微观：信号转导——细胞的”传令系统”","kind":"micro"},{"id":"c03","title":"第三章 微观：霍乱毒素——“卡住的油门”","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：肠道”开闸放水”","kind":"theater"},{"id":"c05","title":"第五章 宏观：脱水、抽筋与休克","kind":"story"},{"id":"c06","title":"第六章 治疗：一包糖盐水，救一条命","kind":"tx"},{"id":"c07","title":"第七章 医学史：一个水泵与一个 G 蛋白","kind":"history"},{"id":"c08","title":"第八章 追踪：那口井","kind":"story"},{"id":"c09","title":"第九章 结局：把”水”管好","kind":"story"},{"id":"c10","title":"第十章 复盘：一条”毒素—Gs—cAMP”的因果链","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":29},{"id":"doc-bio-14","course":"biochem","courseName":"生物化学","ord":14,"title":"细胞的叛变","subtitle":"一个银行柜员的”费城染色体”，与一颗叫格列卫的子弹","seriesTag":"第十四篇　癌症的分子基础 · 费城染色体与格列卫","brief":"这一篇讲两件事，一件微观，一件宏观。微观是：一个细胞，怎么学会”永远不退休”。它本来该长、该分、该老、该死。它有一套”油门”（原癌基因）和一套”刹车”（抑癌基因）。可某一天，它体内","kw":"这一篇讲两件事，一件微观，一件宏观。微观是：一个细胞，怎么学会”永远不退休”。它本来该长、该分、该老、该死。它有一套”油门”（原癌基因）和一套”刹车”（抑癌基因）。可某一天，它体内的 9 号染色体和 22 号染色体，互换了各一小段——于是它多了一个”卡死的油门”，从此只会踩，不会松。宏观是：一个人，怎么在被告知”你得了白血病”之后，继续去上班。 第一章 一张被红笔圈住的化验单 68 “炎症” 那个硬块 82 巨脾 第二章 细胞的”油门”与”刹车” 一个正常细胞的一生 油门：原癌基因 刹车：抑癌基因 二次打击：Knudson 的那道算术题 第三章 9 号和 22 号的一次”搬家” 骨穿 那个”小染色体” 费城染色体 p210：一个”新品种”的蛋白 三条下游高速 周敏问的三个问题 第四章 微观剧场：骨髓里的”加班车间” 场景设定 第一幕：车间被”塞满” 第二幕：工人越来越多，但都是”半成品” 第三幕：巨核细胞和血小板 第四幕：出笼 第五幕：脾 第六幕：体温 回到宏观 第五章 宏观：一个人的三个阶段 分期，是这个病的”天气预报” 慢性期：一个”看起来像没事”的人 高白细胞：血变”稠”了 贫血：不是”气血不足” 感染与出血：两个方向的失控 急变期：从”慢性病”到”急症” 周敏的”三个愿望” 第六章 诊断：从血常规到”分子指纹” 第一步：血常规 + 分类 第二步：骨髓 第三步：染色体核型——找那条”小 22 号” 第四步：FISH 与 RT-PCR——“分子指纹” 第五步：鉴别 周敏的报告 第七章 治疗：一颗”精准的子弹” 治疗目标：不是”杀光”，是”管住” 伊马替尼：一把”钥匙”插进”锁孔” 疗效：把”三年”变成”几十年” 副作用：那些”不致命但很烦”的事 依从性：最容易输的一仗 耐药：T315I 与”守门员” 周敏的方案 第八章 医学史：从费城的一张照片，到一颗药 1960 年，费城 1973 年，芝加哥：那不是”丢了”，是”换了” 1980 年代：找到那个”多出来的东西” 1990 年代：一个”固执”的人 1998 年：第一例 2001 年：2.5 个月 后来的事 第九章 结局：每天 8 点，一颗药 第一个月：副作用来了 第三个月：第一次”成绩单” 第十二个月：0.03% 第二年：回到柜台 第三年：结婚，和一个”不敢问的问题” 她后来做的事 老陆的最后一句话 第十章 复盘：一个”错误”，与一颗”子弹” 全过程时间轴 这一篇，你到底该记住什么？ 附录：教材原文与口径 撰写依据（知识库来源） 周敏 周敏妈 老陆 小叶 阿珍 Peter Nowell David Hungerford Janet Rowley Brian Druker","chapters":[{"id":"c01","title":"第一章 一张被红笔圈住的化验单","kind":"story"},{"id":"c02","title":"第二章 细胞的”油门”与”刹车”","kind":"story"},{"id":"c03","title":"第三章 9 号和 22 号的一次”搬家”","kind":"story"},{"id":"c04","title":"第四章 微观剧场：骨髓里的”加班车间”","kind":"theater"},{"id":"c05","title":"第五章 宏观：一个人的三个阶段","kind":"story"},{"id":"c06","title":"第六章 诊断：从血常规到”分子指纹”","kind":"dx"},{"id":"c07","title":"第七章 治疗：一颗”精准的子弹”","kind":"tx"},{"id":"c08","title":"第八章 医学史：从费城的一张照片，到一颗药","kind":"history"},{"id":"c09","title":"第九章 结局：每天 8 点，一颗药","kind":"story"},{"id":"c10","title":"第十章 复盘：一个”错误”，与一颗”子弹”","kind":"sum"},{"id":"c11","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":11,"hasChecklist":false,"kb":68},{"id":"doc-bio-15","course":"biochem","courseName":"生物化学","ord":15,"title":"紫红色的证词","subtitle":"一个检验科技师的七年，与一管在阳光下变色的尿","seriesTag":"第十五篇　血红素代谢 · 急性间歇性卟啉病","brief":"这一篇讲一个酶，和一句“你没事”。微观是：血红素合成是一条八步流水线。第三步的工人叫 PBG 脱氨酶（HMBS）。她天生只有一半的工人。平时看不出来——直到某一天，流水线被“催货”","kw":"这一篇讲一个酶，和一句“你没事”。微观是：血红素合成是一条八步流水线。第三步的工人叫 PBG 脱氨酶（HMBS）。她天生只有一半的工人。平时看不出来——直到某一天，流水线被“催货”，前两个工人拼命加班，第三步彻底堵死，上游的中间产物在血里越积越多。那些中间产物，一个叫 ALA，一个叫 PBG。它们不从尿里排出去，就留在神经里。ALA 会烧神经。宏观是：一个 26 岁的检验科技师，因为肚子疼，七年里进了七次急诊、三次手术室。所有检查都“未见异常”。于是病历上多了三个字——“考虑癔症。”她真的病了。她病在一个酶上。 但杀死她的，不只是那个酶。 第一章 第七次 “又是你” 她是懂这行的 第一刀 第二次、第三次、第四次 那三个字 精神科 凌晨四点 第二章 微观：血红素的八步流水线 先看一条“红色”的生产线 原料：三样东西 地点：两个车间来回跑 第一步：限速的那一步 第二步到第八步：八个工人 第三個工人 一个“半空”的酶 ALA：那个真正“烧神经”的东西 一个致命的“时间差” 第三章 微观剧场：一场发作的四十八小时 场景设定：T = 0 T + 0：肝脏里的“加班通知” T + 6h：细胞质里的“堵车” T + 12h：神经里的“假钥匙” T + 18h：心脏在“踩油门” T + 24h：低钠——最容易被搞错的一环 T + 36h：尿 T + 40h：她把手机递给医生 一个旁观者视角：冯建国的后来 第四章 宏观：被折叠的七年 一份“病历考古” 为什么会被“拆开” 第一次“错误的手术” 第二次“错误的手术” 被“限水”的那一次 抽搐：被当成“癫痫”的那一次 被“舍曲林”加重的那个月 一个“看不见”的病人 女儿的一句话 “我到底有没有病” 第五章 心理：被写进病历的那三个字 “癔症”这个词，是从哪儿来的 “躯体化”：一把被误用的好尺子 “病人角色”：她一直没被批准 疼痛的心理放大：真的会“越疼越疼” 抑郁：不是“想不开”，是被“关掉”了 “习得性无助”：她不再按铃了 家庭：三个人的三种应对 “病耻感”：她不敢告诉别人 弟弟：另一半答案 第六章 沟通：一句话的重量 那句话是怎么起作用的 “你没事”——医学里最危险的三句话 一次“失败”的坏消息告知 家属：一个“善意”的谎言 投诉：她写了一半，删了 共情不是“态度好” 一个反例：那个“说得很好”的医生 她开始“翻译” 第七章 诊断：阳光下的那管尿 苏晓问的第一个问题 Watson-Schwartz 试验：一个“看颜色”的古老智慧 确诊的三块拼图 为什么七年前查不出来 一个必须讲的鉴别：铅中毒 家族筛查：一个“沉默”的发现 一个“迟到”的诊断，值多少钱 第八章 治疗：血红素、糖，与一张禁忌清单 治疗的第一原则：停掉“火柴” 第二步：止痛——不要怕用阿片 第三步：10% 葡萄糖 第四步：高铁血红素——“把刹车踩下去” 第五步：低钠","chapters":[{"id":"c01","title":"第一章 第七次","kind":"story"},{"id":"c02","title":"第二章 微观：血红素的八步流水线","kind":"micro"},{"id":"c03","title":"第三章 微观剧场：一场发作的四十八小时","kind":"theater"},{"id":"c04","title":"第四章 宏观：被折叠的七年","kind":"story"},{"id":"c05","title":"第五章 心理：被写进病历的那三个字","kind":"psy"},{"id":"c06","title":"第六章 沟通：一句话的重量","kind":"talk"},{"id":"c07","title":"第七章 诊断：阳光下的那管尿","kind":"dx"},{"id":"c08","title":"第八章 治疗：血红素、糖，与一张禁忌清单","kind":"tx"},{"id":"c09","title":"第九章 医学史：疯王、吸血鬼，与一个“紫色”的词","kind":"history"},{"id":"c10","title":"第十章 结局：不是童话","kind":"story"},{"id":"c11","title":"第十一章 复盘：一条“甘氨酸—ALA—PBG”的因果链","kind":"sum"},{"id":"c12","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":12,"hasChecklist":false,"kb":134},{"id":"doc-bio-16","course":"biochem","courseName":"生物化学","ord":16,"title":"她只是不想吃饭","subtitle":"一个 19 岁舞蹈生的 38.2 公斤，与一碗要命的鸡汤面","seriesTag":"第十六篇　代谢的整合与调节 · 神经性厌食","brief":"这一篇讲一个悖论：一个人快要饿死了。 而救她的办法，是给她吃饭。 但那口饭，可能在 72 小时内杀死她。微观是：长期饥饿时，身体把磷、钾、镁从细胞里“搬空”来维持血糖。血里的浓度看","kw":"这一篇讲一个悖论：一个人快要饿死了。 而救她的办法，是给她吃饭。 但那口饭，可能在 72 小时内杀死她。微观是：长期饥饿时，身体把磷、钾、镁从细胞里“搬空”来维持血糖。血里的浓度看着还行——因为化验单只测“血里”，不测“细胞里”。一旦重新进食，胰岛素一上来，葡萄糖冲进细胞，顺手把磷、钾、镁也拖进去。血磷在几小时内掉到致命水平。没有磷，就没有 ATP。 没有 ATP，心肌不动、呼吸肌不动。这就是“再喂养综合征”（refeeding syndrome）。宏观是：一个 19 岁的舞蹈生，从 52 公斤减到 38.2 公斤。所有人——老师、同学、母亲、亲戚、甚至部分医生——都在说同一句话：“你只是不想吃饭。”她不是不想吃。 她是不敢吃。 第一章 38.2 称重 她不是“不想吃” 半年 第一次晕倒 闭经 “胃炎” 为什么是“消化科” 住院第一天 营养科会诊 一份“高危”评估 第二章 微观：磷，与那口“要命的饭” 一个只有 0.03% 的元素 磷是干什么的 ATP：三块磷酸拼起来的“电池” 糖酵解：一进来就要“用掉两个磷” 为什么是“低钾”和“低镁” 维生素 B1：那个“先打一针”的东西 一个“看不见”的缺乏 第三章 微观：一个人是怎么“撑”了两年的 饥饿不是“没得吃”，是“身体改了规则” 胰岛素下降，胰高血糖素上升 心率 46：不是“运动员心脏” 胎毛：身体在“保暖” 便秘、腹胀、早饱 水肿：一个“违和”的体征 她的“稳”，是一种假象 一句“教科书级”的话 第四章 微观剧场：那碗面之后的 72 小时 先交代一件事 T = 0：她吃了半碗面 那碗面 T + 30 min：胰岛素“开闸” T + 2 h：三件套“进细胞” T + 6 h：血磷 0.9 T + 12 h：ATP 开始“欠费” T + 24 h：呼吸肌也“欠费” T + 36 h：低磷的“全身地图” T + 48 h：那个“以为在好转”的下午 T + 60 h：凌晨三点四十 那一晚，机制是怎么“闭环”的 第五章 宏观：三年，别人眼里的她 “瘦”是有回报的 “小红书上的那个女孩” “自律”的社交货币 第一次“被夸”之后的恐惧 饭桌上的战争 亲戚的“善意” 体检：一张“没人在意”的表 她能跳，所以她“没事” “你就是不想吃饭” 一个“反向”的问题 第六章 心理：镜子 她每天照镜子，但不是为了好看 “超价观念”：那个占据全部的东西 控制：她唯一能控制的东西 完美主义：那个“99 分就是失败”的人 共病：抑郁、焦虑、强迫 自杀：她想过，也写过 “我不想死，我只是不想活成这样” 她的“规则” 第七章 沟通：她签过的每一张纸 第一张：拒绝住院 第二张：入院知情同意 第三张：家属的“不同意” 第四张：那句“你要是不吃，我们也没办法” 第五张：白露的那次谈话 第六张：护士长的那盒牛奶 沟通的三个“技术点” 那张“没签成”的纸","chapters":[{"id":"c01","title":"第一章 38.2","kind":"story"},{"id":"c02","title":"第二章 微观：磷，与那口“要命的饭”","kind":"micro"},{"id":"c03","title":"第三章 微观：一个人是怎么“撑”了两年的","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：那碗面之后的 72 小时","kind":"theater"},{"id":"c05","title":"第五章 宏观：三年，别人眼里的她","kind":"story"},{"id":"c06","title":"第六章 心理：镜子","kind":"psy"},{"id":"c07","title":"第七章 沟通：她签过的每一张纸","kind":"talk"},{"id":"c08","title":"第八章 诊断：一张“看不出病”的化验单","kind":"dx"},{"id":"c09","title":"第九章 治疗：如果做对了，会是什么样","kind":"tx"},{"id":"c10","title":"第十章 医学史：从“奇迹少女”到“再喂养”","kind":"history"},{"id":"c11","title":"第十一章 结局：第 12 天之后","kind":"story"},{"id":"c12","title":"第十二章 复盘：一段“磷—ATP—心肌”的因果链","kind":"sum"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":false,"kb":146},{"id":"doc-bio-17","course":"biochem","courseName":"生物化学","ord":17,"title":"第 47 号染色体的多一条","subtitle":"一个母亲的十三年，与一个叫“多多”的孩子","seriesTag":"第十七篇　真核基因与基因组 · 21 三体","brief":"这一篇讲一条多余的染色体，和一个被它拖垮的家。微观是：减数分裂时，第 21 号染色体没有分开。卵子多带了一条。受精后，这个孩子身上的每一个细胞，都写着 47，而不是 46。多出来的","kw":"这一篇讲一条多余的染色体，和一个被它拖垮的家。微观是：减数分裂时，第 21 号染色体没有分开。卵子多带了一条。受精后，这个孩子身上的每一个细胞，都写着 47，而不是 46。多出来的那一条，不是“一条命”，是几百个基因的剂量多了 50%。于是：心脏的墙没长全、肌肉的张力低、脑子发育慢、免疫弱、甲状腺懒。宏观是：一个 35 岁的女人，在一张“高风险”报告前，做了一个决定。十三年后，她的丈夫走了，她的女儿恨她，她自己吞了二十片药。她后来跟心理医生说：“我不后悔生下他。” “我后悔的是——没有人告诉过我，养一个这样的孩子，会把一个人变成什么样。” 第一章 孕 16 周的那张纸 1/180 “羊穿会流产” NIPT：一个“更安全”的选择 一个“拖”字 第 28 周 2013 年 1 月 17 日 名字 第二章 微观：第 47 条 46 与 47 那一次“没有分开” 为什么是“35 岁” 三种核型，三种命运 多一条，为什么会有那么多问题 那些“频率” 第三章 微观：一颗“少了一堵墙”的心脏 3 个月，一声杂音 那“一堵墙”，是怎么没长出来的 一颗“漏”的心脏 “喂养困难”：一个被低估的症状 第一次心衰 手术 第四章 微观剧场：ICU 门外的四十八小时 19:40，第一个警报 危象是怎么来的 22:15，最坏的一次 “为什么是他” 第 3 天，撤机 第五章 宏观：从产房到教室门口 一岁：不会爬 两岁：不会说话 四岁：甲状腺 六岁：那封联名信 周悦 一个“被跳过”的孩子 第六章 心理：一场不会结束的哀伤 她哭过三次 “慢性悲伤” “我恨过他” 抑郁：2024 年的那张量表 她为什么“不去死” 照护者负担：一本“看不见的账” 夫妻：两个人在“同一个战壕”，却“看不见对方” 她的“三本账” 第七章 沟通：那些“善意”的刀 产前：一句“这个账你自己算” “你为什么不查” “你是天使” “再生一个” 方明远的那句话 许医生的那个问题 “你就是不想吃饭”的另一种版本 第八章 诊断：那些“查出来”和“没查出来”的 产前筛查：三层网 产前诊断：三个“确诊”的方法 实验室：核型、FISH、CMA 多多的“诊断链” 再发风险：如果她还想生 第九章 治疗：能修的，和修不了的 心脏：一次手术，一段随访 甲状腺：一颗小药片 康复：900 次 教育：融合，还是特教 青春期：一个“没人教”的课题 那些“治不好”的部分 “喘息服务”：一个“应该有”的东西 第十章 医学史：从“蒙古样”到“21 三体” 1866：一个“种族主义”的命名 1959：一个“数清楚”的发现 1961—1965：一个词的“死亡” 1970s：从“收容所”到“家庭” 1980s—2010s：筛查的“扩张” 2017：冰岛的“接近零” 中国：一条“不同”的路径 第十一章 结局：第十三年 2025 年 12 月 9 日 11 月 27 ","chapters":[{"id":"c01","title":"第一章 孕 16 周的那张纸","kind":"story"},{"id":"c02","title":"第二章 微观：第 47 条","kind":"micro"},{"id":"c03","title":"第三章 微观：一颗“少了一堵墙”的心脏","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：ICU 门外的四十八小时","kind":"theater"},{"id":"c05","title":"第五章 宏观：从产房到教室门口","kind":"story"},{"id":"c06","title":"第六章 心理：一场不会结束的哀伤","kind":"psy"},{"id":"c07","title":"第七章 沟通：那些“善意”的刀","kind":"talk"},{"id":"c08","title":"第八章 诊断：那些“查出来”和“没查出来”的","kind":"dx"},{"id":"c09","title":"第九章 治疗：能修的，和修不了的","kind":"tx"},{"id":"c10","title":"第十章 医学史：从“蒙古样”到“21 三体”","kind":"history"},{"id":"c11","title":"第十一章 结局：第十三年","kind":"story"},{"id":"c12","title":"第十二章 复盘：一条“21 号—心内膜垫—家庭”的因果链","kind":"sum"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":false,"kb":157},{"id":"doc-bio-18","course":"biochem","courseName":"生物化学","ord":18,"title":"慢慢关掉的灯","subtitle":"一个女人、一个家族，与一段重复了四十六次的 CAG","seriesTag":"第十八篇　疾病相关基因 · CAG 重复与亨廷顿病","brief":"这一篇讲一个家族的秘密，和一段不会变短的重复。微观是：HTT 基因的第 1 外显子，有一串 CAG。正常人，这串 CAG 重复 6—35 次。36 次以上，就是致病。 40 次以上","kw":"这一篇讲一个家族的秘密，和一段不会变短的重复。微观是：HTT 基因的第 1 外显子，有一串 CAG。正常人，这串 CAG 重复 6—35 次。36 次以上，就是致病。 40 次以上，几乎必然发病。而这段重复，有一个非常恶劣的性质：它会“长大”。 父亲传给子女时，它常常变长。 变长一次，发病就早几年。这叫遗传早现。宏观是：林知秋，28 岁那年抽了一管血，拿到一个数字——46。她知道那意味着什么。因为她母亲，是 42。 因为她母亲，在她 12 岁那年，开始在客厅里跳舞。 第一章 母亲在客厅里跳舞 1998 年，那台缝纫机 更年期 跳舞 2000 年，那个词 家族 十二年 第二章 微观：一段重复了四十六次的 CAG 一个重复，为什么会致病 多了十几次，为什么就毒了 为什么只杀一种神经元 为什么“停不下来” 脑子里的三个房间 一个家族的分子史 葬礼上没人提那三个字 体细胞不稳定：为什么偏偏是脑子 为什么没有药 第三章 微观：为什么一代比一代早 一段不稳定的重复 为什么父亲更容易让它变长 知秋家的数字 父亲的年龄 36 到 39 的那一段灰 一个不能回头的数字 第四章 微观剧场：她端起一碗汤的十二秒 先看一个正常的十二秒 基底核的两条路 第 12 秒之后：那碗汤洒了 越紧张越抖的机制 为什么先掉笔 认知：那个最先被忽略的房间 精神：那个最早来、却最晚被认出的房间 早现带来的一个伦理难题 一个吞咽的夜晚 眼球：一个藏不住的体征 第五章 宏观：被误诊的二十年 母亲的病历，像一本错题集 亨廷顿病的误诊清单 知秋的确诊路 确诊那天 两代人的 12 年 第六章 心理：查，还是不查 一个 50% 的赌局 三种人 检测前的那次谈话 抽血那天 结果 告诉陈默 婚约 不生育 幸存者内疚的另一面 病史采集里的那一句 十年，没有告诉妹妹 “家族告知”的两难 妹妹的选择 第七章 沟通：怎么告诉一个家族 先说一句“你不一定要现在知道” 遗传咨询的四条底线 “你有一个突变”，还是“你会得病” 父亲的反对 “你妈最后说了什么” 病耻感：那个不能说的词 告诉伴侣的三种方式 医生那句“我们只能陪着” 一个不该说的话 第八章 诊断：一张 CAG 报告 检测是怎么做的 那四个区间 “预测性检测”的三个前提 产前诊断与“试管里挑” 影像：那个盒子 量表：把人变成分数 鉴别：还有哪些舞蹈 那张报告上的一行字 第九章 治疗：能做的只有这些 先说实话 治舞蹈：把多巴胺抽走 氘代的那一代 抗精神病药：一把双刃 抑郁与易怒 认知：没有药，只有环境 吞咽：从增稠到胃造瘘 营养：一个反常识的点 康复：不是为了好，是为了慢 “预立医疗照护计划” 新药：那条还没通的路 第十章 医学史：从舞蹈到一段重复 1518 年，斯特拉斯堡 1872 年，长岛 George Huntington 的家学 一百年，一片空白 1981 年，湖","chapters":[{"id":"c01","title":"第一章 母亲在客厅里跳舞","kind":"story"},{"id":"c02","title":"第二章 微观：一段重复了四十六次的 CAG","kind":"micro"},{"id":"c03","title":"第三章 微观：为什么一代比一代早","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：她端起一碗汤的十二秒","kind":"theater"},{"id":"c05","title":"第五章 宏观：被误诊的二十年","kind":"story"},{"id":"c06","title":"第六章 心理：查，还是不查","kind":"psy"},{"id":"c07","title":"第七章 沟通：怎么告诉一个家族","kind":"talk"},{"id":"c08","title":"第八章 诊断：一张 CAG 报告","kind":"dx"},{"id":"c09","title":"第九章 治疗：能做的只有这些","kind":"tx"},{"id":"c10","title":"第十章 医学史：从舞蹈到一段重复","kind":"history"},{"id":"c11","title":"第十一章 结局：灯","kind":"story"},{"id":"c12","title":"第十二章 复盘：一段 CAG 的因果链","kind":"sum"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":false,"kb":144},{"id":"doc-bio-20","course":"biochem","courseName":"生物化学","ord":20,"title":"一勺蜂蜜","subtitle":"一个五个月的孩子，与九十六小时的沉默","seriesTag":"第二十篇　糖与毒素 · 婴儿肉毒中毒","brief":"这一篇讲一勺蜂蜜。微观是：蜂蜜里可能有肉毒梭菌的芽孢。芽孢是细菌的休眠体，耐热、耐干、耐胃酸。成人吃进去，没事。因为成人的肠道里有几万亿细菌，早就把位置占满了，芽孢挤不进去，只能随","kw":"这一篇讲一勺蜂蜜。微观是：蜂蜜里可能有肉毒梭菌的芽孢。芽孢是细菌的休眠体，耐热、耐干、耐胃酸。成人吃进去，没事。因为成人的肠道里有几万亿细菌，早就把位置占满了，芽孢挤不进去，只能随粪便排出。但一岁以下的婴儿，肠道是空的。芽孢进去，找到一块没有竞争的土地，发芽、繁殖、产毒。毒素被吸收，进入血液，走到神经肌肉接头。在那里，它做一件事：切断“让肌肉收缩”的那道命令。宏观是：米粒，五个月，男孩。他便秘了三天。奶奶用一勺蜂蜜，冲了半碗温水，喂给他。第四天早上，他哭不出声了。 第一章 一勺蜂蜜 三天没拉 第 1 天，那一勺 第 2 天，吃奶变慢 第 3 天，眼睛睁不开 县医院 凌晨，那 20 秒 第二章 微观：一根被剪断的绳子 先看肌肉是怎么听话的 三个蛋白，一根绳 肉毒毒素：一把锌做的剪刀 为什么不疼不麻不烧 一勺有多少 微克。 第三章 微观：为什么婴儿的肠道留得住 成人的肠道，是一座满城 婴儿的肠道，是一座空城 为什么偏偏是蜂蜜 “我们小时候都这么喂的” 一条写在说明书上的禁令 第四章 微观剧场：九十六小时 T = 0：那一勺 T + 30 分钟：胃 T + 2 小时：小肠 T + 12 小时：回肠末端与结肠 T + 24 小时：产毒 T + 36 小时：吸收 T + 48 小时：剪刀落下 T + 60 小时：颅神经先倒 T + 72 小时：吞咽 T + 84 小时：膈肌 T + 96 小时：插管 第五章 宏观：被当成上火的三天 第一天：便秘 第二天：吃奶变慢 第三天上午：眼皮 第三天下午：县医院 那三分钟里，缺了什么 为什么罕见病总被漏 第四天：那个电话 那三分钟，完整还原 如果重来一次 “解释”为什么会挤掉“问” “红旗征” “知识”是怎么断的 第六章 心理：那一勺是谁喂的 PICU 门口的三个小时 “我就喂了一勺” 那场吵架 罪责是怎么分配的 两种罪 奶奶的三个月 如果我不在家 事后诸葛 第七章 沟通：问不出来的那句话 周慧怎么问出来的 非评判性提问 张宁当时为什么没说 告知坏消息 一句话的重量 医生也会被责怪 第八章 诊断：一个软孩子 软孩子的鉴别清单 肉毒的“四个钥匙” 确诊：三份标本 那六天 鉴别：三个像但不是 一个被忽略的细节 第九章 治疗：抗毒素、呼吸机，与一张清单 第一件事：呼吸 第二件事：抗毒素 那三十六个小时 第三件事：一张禁用清单 第四件事：肠道清理 第五件事：营养、护理、康复 预后：为什么多数能好 第十章 医学史：从香肠到罐头，从毒到药 botulism：一个香肠的词 1820 年代：Kerner 的猜想 1895 年：van Ermengem 分离出细菌 1920 年代：罐头与“工业标准” 1949：它怎么让人瘫 1970 年代：从毒到药 1976：婴儿肉毒中毒被命名 一条建议，与它的落地 第十一章 结局：他两岁了 脱机 出院 那笔账 离","chapters":[{"id":"c01","title":"第一章 一勺蜂蜜","kind":"story"},{"id":"c02","title":"第二章 微观：一根被剪断的绳子","kind":"micro"},{"id":"c03","title":"第三章 微观：为什么婴儿的肠道留得住","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：九十六小时","kind":"theater"},{"id":"c05","title":"第五章 宏观：被当成上火的三天","kind":"story"},{"id":"c06","title":"第六章 心理：那一勺是谁喂的","kind":"psy"},{"id":"c07","title":"第七章 沟通：问不出来的那句话","kind":"talk"},{"id":"c08","title":"第八章 诊断：一个软孩子","kind":"dx"},{"id":"c09","title":"第九章 治疗：抗毒素、呼吸机，与一张清单","kind":"tx"},{"id":"c10","title":"第十章 医学史：从香肠到罐头，从毒到药","kind":"history"},{"id":"c11","title":"第十一章 结局：他两岁了","kind":"story"},{"id":"c12","title":"第十二章 复盘：一勺蜂蜜的因果链","kind":"sum"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":false,"kb":100},{"id":"doc-bio-21","course":"biochem","courseName":"生物化学","ord":21,"title":"雪人","subtitle":"一个二十二岁的女孩，与六十毫克激素","seriesTag":"第二十一篇　激素与代谢 · 库欣综合征","brief":"这一篇讲一件事：有一种药，能救你的命，也能把你变成另一个人。 而你必须在活着和像自己之间，每天选一次。微观是：系统性红斑狼疮，是一种“自己打自己”的病。她的免疫系统，造出了一批抗体","kw":"这一篇讲一件事：有一种药，能救你的命，也能把你变成另一个人。 而你必须在活着和像自己之间，每天选一次。微观是：系统性红斑狼疮，是一种“自己打自己”的病。她的免疫系统，造出了一批抗体，专门认自己的细胞核。抗原和抗体在血里结合，形成中等大小的免疫复合物。这些复合物，随血流走到肾小球、关节、皮肤的小血管壁，沉积下来。然后激活补体，招来中性粒细胞，把血管壁啃出炎症。这就是 III 型超敏反应。医生的办法，是用糖皮质激素，把这支军队按住。宏观是：许南，22 岁，学前教育专业大三。她从 2027 年 3 月开始，脸上出现一片红。六个月后确诊。吃了两个月激素，脸圆了，背厚了，长痘了，体重涨了八公斤。她在宿舍的镜子前站了很久，说了一句话：“我像个雪人。”然后她把药停了。 第一章 三月的那片红 以为是晒伤 “过敏性皮炎” 四月：关节 四月末：头发 五月：口腔溃疡 到 38.2，每天下午。 老曹的那句话 那些数字 第二章 微观：一场“自己打自己”的战争 免疫系统的两条识别线 自己变成了敌人 免疫复合物：那个“中等大小”的东西 沉积之后：三步破坏 为什么脸红、关节痛、肾坏 抗 dsDNA：那个“95%” 为什么是女孩 第三章 微观：为什么是脸、手和肾 紫外线：那个扳机 皮肤：那一层液化 肾：那个最沉默的器官 补体：那个越用越少的东西 为什么她的血小板也低 为什么是她 第四章 微观剧场：六十毫克 那一天的处方 T + 0：一片白色的小药 T + 30 分钟：穿过细胞膜 T + 1 小时：改写转录 T + 6 小时：淋巴细胞下岗 T + 24 小时：体温下降 T + 2 周：那张脸 T + 4 周：皮肤和痘 T + 6 周：体重 T + 8 周：那句话 第五章 宏观：两个月，镜子里的人 七月的食堂 照片 周放 母亲 八月：那个百度 她自己的“减量方案” 那半个月 9 月：关节 9 月 12 日：分手 10 月：复发 第六章 心理：雪人 “身体意象”：不是“我长什么样”，是“我以为我长什么样” 雪人这个比喻 病耻感：一种不能说的羞耻 依从性：不是听话，是算账 抑郁 阿薇 那句胖点有福气 第七章 沟通：她说的好，不是同意 那三分钟的门诊 “会胖一点” “你要听话” 共同决策：那一次没做的事 一个非评判的问法 柳青的道歉 那个“第三个人” 第八章 诊断：十一条里的四条 那个十一条 她中了几条 新标准：权重 肾活检：那一根针 鉴别：三个像但不是 确诊那天她问的三个问题 第九章 治疗：金字塔，与一条不能回头的路 四层 羟氯喹：那个不起眼的药 激素：那个剂量表 免疫抑制剂：为了让激素能减下来 生物制剂：那个贵的选择 血浆置换：那个洗血的办法 预防：那些不起眼的事 不能回头的那条路 第十章 医学史：狼、蝴蝶与一条红纹 lupus：一个狼的词 19 世纪：那个蝴蝶 1872—1895：从皮肤到全身 ","chapters":[{"id":"c01","title":"第一章 三月的那片红","kind":"story"},{"id":"c02","title":"第二章 微观：一场“自己打自己”的战争","kind":"micro"},{"id":"c03","title":"第三章 微观：为什么是脸、手和肾","kind":"micro"},{"id":"c04","title":"第四章 微观剧场：六十毫克","kind":"theater"},{"id":"c05","title":"第五章 宏观：两个月，镜子里的人","kind":"story"},{"id":"c06","title":"第六章 心理：雪人","kind":"psy"},{"id":"c07","title":"第七章 沟通：她说的好，不是同意","kind":"talk"},{"id":"c08","title":"第八章 诊断：十一条里的四条","kind":"dx"},{"id":"c09","title":"第九章 治疗：金字塔，与一条不能回头的路","kind":"tx"},{"id":"c10","title":"第十章 医学史：狼、蝴蝶与一条红纹","kind":"history"},{"id":"c11","title":"第十一章 结局：雪人","kind":"story"},{"id":"c12","title":"第十二章 复盘：一场识别错误","kind":"sum"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":false,"kb":101},{"id":"doc-imm-01","course":"immunology","courseName":"医学免疫学","ord":1,"title":"那道墙","subtitle":"四厘米，七十二小时，和一个没有墙的人","seriesTag":"免疫学与医学人文故事集 · 第一篇","brief":"2024 年 7 月，一个八岁的男孩在小区里骑车，摔了一跤。右膝盖着地，在水泥地上蹭出去半米。擦伤，四厘米见方，砂石嵌在里面。他妈妈带他去社区医院，冲了，消了毒，贴了纱布。三天后，","kw":"2024 年 7 月，一个八岁的男孩在小区里骑车，摔了一跤。右膝盖着地，在水泥地上蹭出去半米。擦伤，四厘米见方，砂石嵌在里面。他妈妈带他去社区医院，冲了，消了毒，贴了纱布。三天后，那块地方红了，肿了，摸着烫，孩子说疼。又过了两天，它自己消了。这一篇讲的，就是那五天里发生的事。从一块破了的皮，到一支被叫来的军队，到一次安静的撤兵。而这件事，你的身体每天都在做，一次都没有通知你。 第一章 那道口子 七月六日，傍晚 社区医院，五点五十 那三天 七月十日，那块白板 第二章 前四小时 那堵墙有三层 到 1.2 纳米。 第一件事：堵 第二件事：报警 第三件事：那几颗组胺 第三章 微观：那堵墙的里面 不是所有墙都一样 体内的那几道 墙不能封死 谁在拆墙 第四章 第二天 一个电话 靠边，停车 走进那片红 吞，和烧 第五章 微观：那几个信号 一种很短命的分子 那三个 肝脏收到的那封信 发烧是怎么来的 第六章 第三天 换人 清场 从 M1 到 M2 那道疤 第七章 那个没有墙的人 二〇二三年十一月 一个反向的房间 两次 人造的墙 第八章 补体：那三把刀 三条路，一个终点 哪条路最老 那支针 那三个碎片 第九章 白板上的四个字 那四个字 一个字，一条机制 什么时候红变成危险 那天开的处方 第十章 一年后 那块印子 那双手 白板上那一行 那个问题 医学史：那四个字 公元一世纪，一个罗马人写的 一百年后，加了一个 那两千年，只有描述 一八六七年，青蛙的舌头 一八八二年，那只海星 补体这个名字 一千九百年 读完这一篇，你需要掌握的内容 固有免疫是什么 三道屏障 固有免疫细胞 PRR、PAMP、DAMP 补体 细胞因子与急性期反应 炎症四步 炎症 vs 感染：五条线 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《医学免疫学》第 8 版（曹雪涛主编）——固有免疫 教材外内容（临床共识、文献与医学史） 诚实说明 袁医生 小陆 亮亮 亮亮妈妈 孙师傅","chapters":[{"id":"c01","title":"第一章 那道口子","kind":"story"},{"id":"c02","title":"第二章 前四小时","kind":"story"},{"id":"c03","title":"第三章 微观：那堵墙的里面","kind":"micro"},{"id":"c04","title":"第四章 第二天","kind":"story"},{"id":"c05","title":"第五章 微观：那几个信号","kind":"micro"},{"id":"c06","title":"第六章 第三天","kind":"story"},{"id":"c07","title":"第七章 那个没有墙的人","kind":"story"},{"id":"c08","title":"第八章 补体：那三把刀","kind":"story"},{"id":"c09","title":"第九章 白板上的四个字","kind":"board"},{"id":"c10","title":"第十章 一年后","kind":"story"},{"id":"c11","title":"医学史：那四个字","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":103},{"id":"doc-imm-02","course":"immunology","courseName":"医学免疫学","ord":2,"title":"那个穿制服的","subtitle":"二十四小时，一千亿个，和一场没有伤口的发热","seriesTag":"免疫学与医学人文故事集 · 第二篇","brief":"2025 年 3 月 11 日，夜里十一点半。一个五十二岁的女人坐在自家沙发上，量了第三次体温。三十九度一。她把体温计举到灯下看了很久，好像在等那个数字自己变回去。她叫何秀兰，小学","kw":"2025 年 3 月 11 日，夜里十一点半。一个五十二岁的女人坐在自家沙发上，量了第三次体温。三十九度一。她把体温计举到灯下看了很久，好像在等那个数字自己变回去。她叫何秀兰，小学食堂的面点师，乳腺癌术后四个月，化疗第一周期后的第八天。她身上没有一处红，没有一处肿，没有一个地方疼。不咳嗽，不流鼻涕，不尿痛，不腹泻。连嗓子都不干。她女儿是护士，问了她一堆问题，最后问了一句：“妈，你身上有没有哪儿破了？”她想了两分钟，说没有。于是那天夜里，她带着三十九度一，去了急诊。抽血，一个小时出结果。白细胞 1.1，中性粒细胞 0.3。这个数字，把值班医生的表情变了。这一篇讲的，就是这三十九度一。从一个人身上消失的一支军队，到一场没有人报信的火灾，到三天以后那个数字重新爬回来。免疫学的第二课，不是怎么杀。是谁去杀。 第一章 三十九度一 三月十一日，晚上十点 三次体温 急诊，零点四十 那个数字 两点十分，第一剂 第二章 那个穿制服的 上午九点，会诊 三个数字 为什么要穿制服 制服里面装着什么 为什么只能活一天 第三章 它是怎么出门的 小陆的问题 第一步：滚 第二步：醒 第三步：粘 第四步：穿 如果这一步断了 回到 13 楼 第四章 微观：吞下去之后 下午三点，体温又上去了 抓 吞 不用氧的那一套 用氧的那一套 最狠的那一刀 如果这一刀没了 那天下午的最后一句 第五章 微观：那张网 夜里十点，检验科 他第一次看见它 吞不下去的东西 那张网是用什么做的 二〇〇四年，一次意外的发现 网也会伤到自己 她连网也撒不出来 第六章 零 三月十三日，查房 那个数是怎么来的 × 25% = 0.25。 零点二五意味着什么 为什么会掉到这个数 为什么什么也看不见 那条线 第七章 那三天的等待 十三号，全部阴性 为什么查不出来 十四号，升级 十四号下午，CT 十五号，那个数字动了 那天夜里，楼梯间 钱立群的三句话 第八章 微观：谁在报警 三月十七日，下午 第一次发现：发烧不是细菌干的 巨噬细胞：那个不走的 从那句话，到下丘脑 为什么这个烧值钱 哨兵和士兵 那张纸 第九章 一座没有兵的城怎么守 门上那张纸 第一件事：嘴 第二件事：吃 第三件事：皮肤 第四件事：人和花 那张清单 何蕊说的那句话 第十章 出院那天 三月二十日，早上九点 护士站 她问的三个问题 诊室里的那块白板 九月 笔记本上的那一行 医学史：一个不显眼的细胞 一六六五年，一个卖布的人 一八四三年，那个法国人 一八七九年，那个二十五岁的年轻人 一八八二年，墨西拿的海星 那场吵了二十年的架 一九三三年，那次多出来的氧 一九五七年，那些脓里没有细菌的孩子 二〇〇四年，那张不该存在的网 还有一件事 读完这一篇，你需要掌握的内容 中性粒细胞是什么 它的三个关键数字 它怎么从血管里出去：四步 它怎么吞 它怎么杀：两套系统 它还会撒网 粒缺与粒缺伴发","chapters":[{"id":"c01","title":"第一章 三十九度一","kind":"story"},{"id":"c02","title":"第二章 那个穿制服的","kind":"story"},{"id":"c03","title":"第三章 它是怎么出门的","kind":"story"},{"id":"c04","title":"第四章 微观：吞下去之后","kind":"micro"},{"id":"c05","title":"第五章 微观：那张网","kind":"micro"},{"id":"c06","title":"第六章 零","kind":"story"},{"id":"c07","title":"第七章 那三天的等待","kind":"story"},{"id":"c08","title":"第八章 微观：谁在报警","kind":"micro"},{"id":"c09","title":"第九章 一座没有兵的城怎么守","kind":"story"},{"id":"c10","title":"第十章 出院那天","kind":"story"},{"id":"c11","title":"医学史：一个不显眼的细胞","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":136},{"id":"doc-imm-03","course":"immunology","courseName":"医学免疫学","ord":3,"title":"认脸的人","subtitle":"六个位点，一万个克隆，和一张不属于自己的脸","seriesTag":"免疫学与医学人文故事集 · 第三篇","brief":"2025 年 5 月 13 日，早上七点。一个三十九岁的男人站在卫生间里，看着马桶。他叫郑文斌，长途货车司机，五年前得了肾病，透析三年，五天前刚换了一个肾。那五天，他每天尿两千五百","kw":"2025 年 5 月 13 日，早上七点。一个三十九岁的男人站在卫生间里，看着马桶。他叫郑文斌，长途货车司机，五年前得了肾病，透析三年，五天前刚换了一个肾。那五天，他每天尿两千五百毫升。那天早上，他尿了三百。他站在那里，没有按冲水。他想再看一会儿。他希望刚才那一眼是错的。七点二十，护士来量体温。三十八度二。八点，抽血。九点半，结果出来。肌酐 218。五天前术前是 826，术后第三天掉到 132。现在，它又上去了。移植肾区，按下去有点胀。他什么也没说，只是把手放在右下腹那个新缝的刀口上。那底下，是一个二十八岁年轻人的肾。那是个陌生人。他从来没见过他，也不知道他长什么样。但那个人的肾，现在在他身体里工作。而他的身体，正在决定要不要接受它。这一篇讲的，就是那五天之后的四十八小时。免疫学的第三课，不是怎么杀，也不是谁去杀。是——怎么认出，这不是自己。 第一章 第五天 三百毫升 那五天 九点半 六个可能 超声和浓度 ng/mL。 那根针 五月十五日，那张纸 第二章 那张身份证 会诊 那张配型单 六号染色体上的一段 身份证上写了什么 为什么几乎不可能一样 为什么只查六个 他的那个问题 第三章 读卡的人 那天傍晚 胸腺：两次考试 那把锁 那个实验 CD3，和两个检票口 那一刻 第四章 两条递交的路 两种举法 第一条路：里面的 一条流水线 第二条路：外面的 两个门，两种职责 为什么这么麻烦 移植的时候 第五章 两张脸 一个太猛的反应 直接识别：供者自己上台 胸腺没教过的那一课 那个数字 间接识别：捡碎片的人 两个时间窗 走廊上的老宋 第六章 微观：三个信号 为什么不是碰一下就开火 第一信号：认出来了 第二信号：确认这是危险 如果只有第一信号 刹车 第三信号 那一袋药 第七章 微观：那一刀 病理科的那张片子 穿孔素和颗粒酶 叫人的那些人 抗体那条线 读那张报告 那一刀，落在谁身上 第八章 三种快慢 三种快慢 第一种：几分钟 老李的那台手术 第二种：几天到两周 第三种：几年 反过来的那一种 他算哪一种 第九章 把音量拧小 一张用药单 三个环节 他克莫司：掐最上游的火 霉酚酸：断粮 激素：拉总闸 治疗窗 不吃的代价 第十章 一年后 五月，又一年 那张化验单 短途 “它算我的了吗” 白板上的第三行 那个二十八岁的人 医学史：一张身份证的三百年 一七九〇年，一个乡村医生 一九四三年，那些烧伤的飞行员 一九三六年，小鼠身上的那个基因 一九五四年，双胞胎 一九五八年，一个女人的血清 一九七四年，两只小鼠和一张诺贝尔奖 一九七二年，从挪威的土里 一个还没有答案的问题 读完这一篇，你需要掌握的内容 MHC 是什么 两类分子的分工 两条提呈途径 T 细胞怎么认 直接识别与间接识别 活化的三个信号 效应机制 三种排斥 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《医","chapters":[{"id":"c01","title":"第一章 第五天","kind":"story"},{"id":"c02","title":"第二章 那张身份证","kind":"story"},{"id":"c03","title":"第三章 读卡的人","kind":"story"},{"id":"c04","title":"第四章 两条递交的路","kind":"story"},{"id":"c05","title":"第五章 两张脸","kind":"story"},{"id":"c06","title":"第六章 微观：三个信号","kind":"micro"},{"id":"c07","title":"第七章 微观：那一刀","kind":"micro"},{"id":"c08","title":"第八章 三种快慢","kind":"story"},{"id":"c09","title":"第九章 把音量拧小","kind":"story"},{"id":"c10","title":"第十章 一年后","kind":"story"},{"id":"c11","title":"医学史：一张身份证的三百年","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":143},{"id":"doc-imm-04","course":"immunology","courseName":"医学免疫学","ord":4,"title":"两套语法","subtitle":"一次发烧，两个星期，和一份写了几百万年的合同","seriesTag":"免疫学与医学人文故事集 · 第四篇","brief":"2025 年 10 月 14 日，下午四点。一个三十四岁的男人坐在急诊留观室的床上，右手打着吊针，左手拿着手机。他在给学生家长发消息：这周的训练，先停一停。他叫陈立，中学体育老师。","kw":"2025 年 10 月 14 日，下午四点。一个三十四岁的男人坐在急诊留观室的床上，右手打着吊针，左手拿着手机。他在给学生家长发消息：这周的训练，先停一停。他叫陈立，中学体育老师。这是他两年里的第四次肺炎。前三次，他都当成自己“累着了”。这一次，他烧到三十九度六，咳出来的痰是铁锈色的。胸片：右下肺大片实变。住院第三天，呼吸科请了免疫科会诊。会诊的医生姓袁。她问了一串问题，问得很细，细到他自己都记不清。“小时候爱生病吗？”“爱。我妈说我一个月能有半个月在咳嗽。”“输过血吗？”“没有。”“家里有人这样吗？”“没有。”“最近瘦了吗？”“瘦了六斤。”问完，她合上本子，说：“抽几管血吧。”“查什么？”“查您身体里，那些字母。”这一篇讲的，就是那些字母。免疫学的第四课，不是怎么认，也不是认谁。是——认出来以后，用什么话说出来。 第一章 第四次肺炎 住院第三天 许医生的一句话 会诊 七管血 那些数字 一个一米八二的人 吴倩的翻译 第二章 五类字母 一个 Y 两只手 那个铰链 五个字母 各干什么活 挂在细胞上的那个 第三章 两套语法 那一针 毫升，打在左上臂三角肌。 两种抗原 那张对照表 TI 还分两种 把糖挂到蛋白上 两套语法 四周以后 第四章 微观：那张合同 一个淋巴结被切开 那个球 那个不来自骨髓的细胞 Tfh：搬家的那个人 合同的第一条 合同的第二条 不签会怎样 第五章 微观：暗区和明区 暗区 一台故意犯错的机器 明区：考场 三种出路 亲和成熟 为什么要打加强针 他醒了 第六章 微观：换装 为什么先是 IgM 换的是衣服 那个剪切位点 那把剪刀 谁决定换哪件 浆细胞 那袋药里的东西 第七章 第一次和第二次 两张单子 第一次的四段 第二次的五个不一样 那个孩子 为什么你不能靠疫苗 间隔 记忆的寿命 第八章 语法不通的人 那张诊断 那些感染 那个词 每四周一次 一次发烧 一个数的意义 第九章 那个男孩 走廊上的男孩 两种“没有抗体” 还有一种 一张表 那个女人 回程 第十章 一年后 十月 那个女儿 那节课 白板上的第四行 女儿的问题 那封信 医学史：一个 Y 的两百年 一八九〇年，柏林的两个人 一八九七年，那个“侧链” 一九三九年，一条带子 一九五九年，两把刀 一九七五年，不会死的细胞 一九五三年，一个八岁的男孩 另一条线 那个 Y 的今天 读完这一篇，你需要掌握的内容 抗体是什么 五类及其要点 BCR TD 与 TI T-B 协同 生发中心 类别转换 初次与再次应答 三种抗体缺陷 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《医学免疫学》第 8 版（曹雪涛主编）——抗体与 B 细胞介导的体液免疫 教材外内容（正文已标明来源性质） 与前四篇的关系 声明 袁医生 小陆 陈立 吴倩 许医生 小周 那个男孩","chapters":[{"id":"c01","title":"第一章 第四次肺炎","kind":"story"},{"id":"c02","title":"第二章 五类字母","kind":"story"},{"id":"c03","title":"第三章 两套语法","kind":"story"},{"id":"c04","title":"第四章 微观：那张合同","kind":"micro"},{"id":"c05","title":"第五章 微观：暗区和明区","kind":"micro"},{"id":"c06","title":"第六章 微观：换装","kind":"micro"},{"id":"c07","title":"第七章 第一次和第二次","kind":"story"},{"id":"c08","title":"第八章 语法不通的人","kind":"story"},{"id":"c09","title":"第九章 那个男孩","kind":"story"},{"id":"c10","title":"第十章 一年后","kind":"story"},{"id":"c11","title":"医学史：一个 Y 的两百年","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":150},{"id":"doc-imm-05","course":"immunology","courseName":"医学免疫学","ord":5,"title":"那把剪刀和那支笔","subtitle":"一把胰酶，一场没有细菌的火，和一条写在身上的线","seriesTag":"免疫学与医学人文故事集 · 第五篇","brief":"2025 年 12 月 19 日，凌晨两点十分。急诊抢救室，三号床。一个四十六岁的男人侧躺着，膝盖顶到胸口，两只手抱着上腹。他叫马长顺，出租车司机，开夜班，一天十二个小时。他不喊。","kw":"2025 年 12 月 19 日，凌晨两点十分。急诊抢救室，三号床。一个四十六岁的男人侧躺着，膝盖顶到胸口，两只手抱着上腹。他叫马长顺，出租车司机，开夜班，一天十二个小时。他不喊。他只是每隔几分钟，把身体蜷得更紧一点。护士问他哪里疼，他抬起手指了指上腹，又指了指后背。“从这儿，往后背穿。”“像什么？”“像有人在里面拧。”十二个小时前，他吃了一顿夜宵。红烧肉，两个荷包蛋，一碗米饭。他吃了二十年的夜宵，从来没出过事。那天出了。抽血，二十分钟出结果。淀粉酶 1450。脂肪酶 2100。正常上限，分别是 110 和 60。CT：胰腺肿胀，周围一片模糊的渗出；胆囊里几颗石头；胆总管 9 毫米。诊断写下来，只有七个字：急性胆源性胰腺炎。这一篇讲的就是这件事。免疫学的第五课，不是怎么认，也不是怎么说。是——当一把剪刀在自己的屋子里打开，会发生什么。 第一章 凌晨两点 那碗饭 一点二十 急诊 那些数字 三条里占了两条 为什么进 ICU 女儿来了 第二章 那把剪刀 上午十点，会诊 那把剪刀 鞘 鞘是怎么开的 那条链 那个人的四条 第三章 微观：开鞘 一个细胞的上下 一个三角形 钙 两个颗粒撞在一起 两种死法 为什么有人轻有人重 回到六号床 第四章 微观：剪开的东西 四种刀，四种伤 第一把：胰蛋白酶 第二把：脂肪酶 第三把：磷脂酶 A2 第四把：弹性蛋白酶 还有一群小的：激肽 四把刀，一个结果 第五章 一场没有细菌的火 一个问题 身体自己的“入侵信号” 那个炎症小体 级联 SIRS 为什么有人自限 一个词 第六章 微观：那支笔 那支笔 第一笔：肚子里的水 第二笔：肺上的雾 第三笔：肾 第四笔：皮肤上的字 第五笔：那些看不见的 一支笔，一张纸 第七章 ICU 的五天 第一天：液体 第二天：氧 第三天：营养 旁边那张床 第四天：一个数 第五天：转出 第八章 那把真剪刀 十二月二十日上午 那台操作 切开 那盘石头 代价 什么时候要开刀 那颗石头之外 第九章 写完之后 一月八日，那个囊肿 四个名字 那一夜 两个身份 那条线 出院那天 第十章 三个月后 三月十二日 那些改变 女儿 白板上的第五行 那碗粥 那条线 医学史：一个器官的两百年 一六五二年，一条管子 一八五六年，一个法国人 一八九六年，一个词 一九〇一年，一块石头 一九二〇年，一个意外的方向 一九九二年，一次会议 二〇〇〇年以后，两个翻转 那条线 读完这一篇，你需要掌握的内容 急性胰腺炎是什么 病因 那条链 四把刀 临床表现 诊断 分级 并发症 治疗 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《外科学》第 10 版（陈孝平、张英泽、兰平主编）——胰腺疾病·急性胰腺炎 《医学免疫学》第 8 版（曹雪涛主编）——固有免疫与炎症 教材外内容（正文已标明来源性质） 与前后篇的关系 声明 袁医生 小陆 马长","chapters":[{"id":"c01","title":"第一章 凌晨两点","kind":"story"},{"id":"c02","title":"第二章 那把剪刀","kind":"story"},{"id":"c03","title":"第三章 微观：开鞘","kind":"micro"},{"id":"c04","title":"第四章 微观：剪开的东西","kind":"micro"},{"id":"c05","title":"第五章 一场没有细菌的火","kind":"story"},{"id":"c06","title":"第六章 微观：那支笔","kind":"micro"},{"id":"c07","title":"第七章 ICU 的五天","kind":"story"},{"id":"c08","title":"第八章 那把真剪刀","kind":"story"},{"id":"c09","title":"第九章 写完之后","kind":"story"},{"id":"c10","title":"第十章 三个月后","kind":"story"},{"id":"c11","title":"医学史：一个器官的两百年","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":146},{"id":"doc-imm-06","course":"immunology","courseName":"医学免疫学","ord":6,"title":"四个字母的战争","subtitle":"一个开关，两种敌人，和一段被自己拆掉的墙","seriesTag":"免疫学与医学人文故事集 · 第六篇","brief":"2025 年 7 月 3 日，上午十点。结核病防治所，二楼，痰检室门口。一个四十九岁的女人坐在长椅上，手里捏着一个纸杯。纸杯里是她的痰。她叫范淑英，幼儿园食堂厨师，做面点。她咳了三","kw":"2025 年 7 月 3 日，上午十点。结核病防治所，二楼，痰检室门口。一个四十九岁的女人坐在长椅上，手里捏着一个纸杯。纸杯里是她的痰。她叫范淑英，幼儿园食堂厨师，做面点。她咳了三个星期。不是那种剧烈的咳，是每天下午开始的、闷闷的干咳。她低烧。夜里出汗，睡衣要换一次。她瘦了五公斤。她以为是累的。三天前，她去社区医院拍了张胸片。胸片上，右上肺有一片斑片状的影子。医生看了一眼，说：“你去结核所查一下吧。”她问：“结核？”医生说：“先查。”那天上午，她把痰吐进纸杯，交到窗口。下午三点，结果出来。“涂片抗酸杆菌，两个加号。”她不懂两个加号是什么。“就是阳性。”“阳性是什么意思？”“意思是你肺里的痰，有结核杆菌。”她坐在那儿，没有立刻说话。然后她问了一句让医生抬起头的话：“是不是因为我打了那个针？”医生把手里的笔放下。“什么针？”“治关节炎的那个。打了一年多。”“叫什么名字？”“阿达木单抗。”屋子里安静了几秒。“你打这个针之前，查过结核吗？”“查过。”“查出来什么？”“查出来……阳性。”“那你治了吗？”她没有立刻回答。她低头看着自己的手。那双手，指关节肿大，向尺侧偏着，拇指根部塌下去一块。一年前，这双手连毛巾都拧不动。现在，她能拧了。她把它们放在膝盖上。“吃了。”“吃了多久？”“一个月。”“医生让吃多久？”她抬起头。“九个月。”这一篇讲的，就是这八个月。免疫学的第六课，不是怎么认，也不是怎么说。是——当你在身体里拆掉一堵墙的时候，墙后面关着的东西，会怎么想。 第一章 拧不动的毛巾 那条毛巾 八年 那个评分 生物制剂 那张单子 阳性 那个选择 第二章 那四个字母 一个陌生的名字 名字的来历 谁在做它 两个受体 它干的六件事 一个分子，两个方向 第三章 微观：那道墙 那间牢房 细菌是怎么活下来的 Th1 的那封电报 砌墙 水泥 一个悖论 那个晚上 第四章 微观：一把刀的两面 它也是防御 同一把刀，三个病人 三种药 一个选择题 那张同意书 那句话 第五章 那张筛查单 一个斑点 为什么用这两个抗原 PPD 的老问题 两个词 三种方案 为什么是九个月 一个数 第六章 四周 第一周 第三周 那个早上 她为什么没说 五月九日 那个漏洞 那袋红枣 第七章 六月 咳嗽 那张胸片 痰 那个因果 一家人 那张卡 第八章 两种痛 四种药 橘色的尿 半个月 反弹 那个门诊 那个夜里 第九章 一年后 最后一片 那张片子 换一种打法 半年 那篇论文 她说的那句话 第十章 白板上的第六行 十月 一个更难的问题 一个反例 那条线 那本日历 下一篇 医学史：一个起错的名字 一八九一年，一个纽约的外科医生 一九七五年，那个血清 一九八四年，一个基因 一九八五年，另一个名字 一九九八年，一个转弯 二〇〇一年，警报 一个名字的代价 今天 读完这一篇，你需要掌握的内容 TNF 是什么 受体 六大效应 双重性 肉","chapters":[{"id":"c01","title":"第一章 拧不动的毛巾","kind":"story"},{"id":"c02","title":"第二章 那四个字母","kind":"story"},{"id":"c03","title":"第三章 微观：那道墙","kind":"micro"},{"id":"c04","title":"第四章 微观：一把刀的两面","kind":"micro"},{"id":"c05","title":"第五章 那张筛查单","kind":"story"},{"id":"c06","title":"第六章 四周","kind":"story"},{"id":"c07","title":"第七章 六月","kind":"story"},{"id":"c08","title":"第八章 两种痛","kind":"story"},{"id":"c09","title":"第九章 一年后","kind":"story"},{"id":"c10","title":"第十章 白板上的第六行","kind":"board"},{"id":"c11","title":"医学史：一个起错的名字","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":133},{"id":"doc-imm-07","course":"immunology","courseName":"医学免疫学","ord":7,"title":"那支队伍","subtitle":"四种性格，一条岔路，和一个不能太干净的世界","seriesTag":"免疫学与医学人文故事集 · 第七篇","brief":"2025 年 9 月 18 日，下午三点四十。幼儿园小班的加餐时间。那天发的是小饼干，一人三片。周念安，五岁半，吃了两片半。二十分钟后，他的耳朵开始痒。他用手抓。然后脖子痒，胳膊痒","kw":"2025 年 9 月 18 日，下午三点四十。幼儿园小班的加餐时间。那天发的是小饼干，一人三片。周念安，五岁半，吃了两片半。二十分钟后，他的耳朵开始痒。他用手抓。然后脖子痒，胳膊痒，肚子痒。老师看见他脸上起了一片一片的红疙瘩。“念安，你怎么了？”他张了张嘴。声音是哑的。“老师……我喘不上气。”老师把他抱起来，往医务室跑。跑到一半，他吐了。吐在老师的衣服上。医务室的保健医看了一眼他的脸，问了三句话。“吃了什么？”“饼干。”“以前过敏吗？”“花生。”“有没有带肾上腺素笔？”“书包里。”那一针，打在他的大腿外侧。0.15 毫克。十分钟后，疹子在退。二十分钟后，他能说话了。第一句话是：“老师，对不起，我吐你身上了。”这一篇讲的，就是那二十分钟。免疫学的第七课，不是怎么认，也不是怎么杀。是——一支队伍里，有四种性格的人。而这四种人，必须一直保持某种比例。 第一章 那块饼干 三点四十 二十分钟 那一针 急诊 六个小时 回家 第二章 四个孩子 一支队伍 一号：Th1 二号：Th2 三号：Th17 四号：Treg 四种人，一个比例 豆豆的队伍 第三章 微观：那道岔路 一个刚出生的 T 细胞 四条路 谁在喊 四个开关 可塑性 那条岔路 一个不能后悔的问题 第四章 微观：IgE 第一次 那两个受体 第二次 速发相与迟发相 为什么严重会休克 一个剂量的问题 那本记录 第五章 过敏进程 一份时间表 第一站：皮肤 从皮肤进去 第二站：食物 第三站：鼻炎 第四站：哮喘 能不能拦住 第六章 那张化验单 一张单子 总 IgE 皮肤点刺 组分解析 嗜酸性粒细胞 一个数不能决定一切 那张表 第七章 两个表弟 国庆 第二天 一九八九年 机制 菌群 另一个极端 那个晚上 第八章 把队伍拉回来 三个方案 那一滴 为什么能改 那把伞 冬天 另外两件事 那张新表 第九章 一年后 那杯牛奶 开学 那支笔 那幅画 妈妈说的话 第十章 白板上的第七行 十月 一个词的错误 四种人的比例 一个孩子的答案 那张画 医学史：一个“别的反应” 一九〇六年，一个儿科医生 一九一九年，另一个词 一九二一年，一管血清 一九六六年，两只兔子 一九八六年，两只小鼠 一九八九年，一万七千个孩子 一九九五年，一群“刹车”细胞 二〇一五年，一个“反常识”的试验 今天 读完这一篇，你需要掌握的内容 四种 CD4⁺T 细胞 分化的四条路（教材原文） Treg Ⅰ型超敏反应 IgE 与受体 速发相与迟发相 过敏进程 卫生假说（教材原文） 治疗 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《医学免疫学》第 8 版（曹雪涛主编）——T 细胞亚群、Ⅰ型超敏反应 教材外内容（正文已标明来源性质） 与前七篇的关系 声明 袁医生 小陆 周念安 林蔚 周涛 壮壮 韩医生","chapters":[{"id":"c01","title":"第一章 那块饼干","kind":"story"},{"id":"c02","title":"第二章 四个孩子","kind":"cast"},{"id":"c03","title":"第三章 微观：那道岔路","kind":"micro"},{"id":"c04","title":"第四章 微观：IgE","kind":"micro"},{"id":"c05","title":"第五章 过敏进程","kind":"story"},{"id":"c06","title":"第六章 那张化验单","kind":"story"},{"id":"c07","title":"第七章 两个表弟","kind":"story"},{"id":"c08","title":"第八章 把队伍拉回来","kind":"story"},{"id":"c09","title":"第九章 一年后","kind":"story"},{"id":"c10","title":"第十章 白板上的第七行","kind":"board"},{"id":"c11","title":"医学史：一个“别的反应”","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":133},{"id":"doc-imm-08","course":"immunology","courseName":"医学免疫学","ord":8,"title":"清道夫","subtitle":"一双手指，一个器官，和一条没人接的垃圾线","seriesTag":"免疫学与医学人文故事集 · 第八篇","brief":"2025 年 11 月 22 日，早上七点。重症医学科，六床。一个二十六岁的女人躺着，插着管，镇静着。护士掀开被子，做晨间护理。她把那双脚，看了一遍。然后她叫了医生。“费主任，您来","kw":"2025 年 11 月 22 日，早上七点。重症医学科，六床。一个二十六岁的女人躺着，插着管，镇静着。护士掀开被子，做晨间护理。她把那双脚，看了一遍。然后她叫了医生。“费主任，您来看。”费主任走过来。他把那只脚抬起来，对着床头的灯看。五个脚趾，三个是黑的。不是青，不是紫，是黑。像被烟熏过。“昨天什么样？”“昨天是紫的。”“什么时候变的？”“夜里。”他放下那只脚，看了另一只。另一只，两个趾头是紫的，边缘也开始转黑。他直起身。“记下来。十八点，再评估一次。”床上这个女人，叫丁晓雯。二十六岁，小学音乐老师。她入院，是三十小时前。入院时的诊断，只有六个字：肺炎链球菌败血症。而她入院前三十六小时，还在给学生排合唱。这一篇讲的，就是这三十六小时。免疫学的第八课，不是怎么认，怎么说，怎么杀。是——杀完以后，那些东西，谁收。 第一章 那道疤 四个小孔 三年前 为什么是脾 术前一天 出院 三年 十一月二十日 第二章 那个器官 一个被切掉的器官 白髓 边缘区 红髓 三个身份 那个比喻 没有检查站 第三章 微观：垃圾处理线 三种垃圾 旧零件 打架留下的 贴了标签的 第四种 一条线，三个环节 那本书 第四章 为什么是带荚膜的 那层壳 三种菌 OPSI 她漏掉了什么 两种疫苗 为什么是“几年后” 那张不存在的卡片 第五章 三十六小时 十一月二十日，晚上 凌晨四点 急诊 为什么这么快 那三个小时 下午两点 那一夜 第六章 ICU 紫癜 那天上午 第三天 她问的第一句话 那一夜她做的梦 第七章 那些变黑的地方 第八天 签字的那个晚上 手术 换药 十五天 假指 走路 回学校 那首曲子 那双鞋 第九章 那张卡片 一张卡片 推不动的地方 第一个 一年 她讲的课 闭环 第十章 白板上的第八行 十月 三层意思 一个反例 那三张纸 下一篇 那张卡片 医学史：一个被认为没用的器官 黑胆汁 一六六六年，一个意大利人 一八七〇年，一场争论 一九一六年，一个奥地利人 一九五二年，那些孩子 一九七〇年代，疫苗 一个一直没有解决的问题 那张卡片 读完这一篇，你需要掌握的内容 脾是什么 脾的结构 脾的三个功能 清除的四种对象 调理与免疫黏附 脾切除后的风险 脾切除前后的管理 DIC 与暴发性紫癜 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《医学免疫学》第 8 版（曹雪涛主编）——脾的结构与功能、调理与免疫黏附 教材外内容（正文已标明来源性质） 与前八篇的关系 声明 袁医生 小陆 丁晓雯 王秀兰 李哲 方主任 费主任 卜医生","chapters":[{"id":"c01","title":"第一章 那道疤","kind":"story"},{"id":"c02","title":"第二章 那个器官","kind":"story"},{"id":"c03","title":"第三章 微观：垃圾处理线","kind":"micro"},{"id":"c04","title":"第四章 为什么是带荚膜的","kind":"story"},{"id":"c05","title":"第五章 三十六小时","kind":"story"},{"id":"c06","title":"第六章 ICU","kind":"story"},{"id":"c07","title":"第七章 那些变黑的地方","kind":"story"},{"id":"c08","title":"第九章 那张卡片","kind":"story"},{"id":"c09","title":"第十章 白板上的第八行","kind":"board"},{"id":"c10","title":"医学史：一个被认为没用的器官","kind":"history"},{"id":"c11","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c12","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":12,"hasChecklist":true,"kb":119},{"id":"doc-imm-09","course":"immunology","courseName":"医学免疫学","ord":9,"title":"过头的","subtitle":"一张报告单，一支针，和四种太认真的反应","seriesTag":"免疫学与医学人文故事集 · 第九篇","brief":"2025 年 11 月 26 日，凌晨两点十分。新生儿科，三床。一个出生六小时的女婴，皮肤是黄的。不是一点点黄。是从脸一直黄到胸口、黄到手心。护士测了经皮胆红素：14.8 mg/d","kw":"2025 年 11 月 26 日，凌晨两点十分。新生儿科，三床。一个出生六小时的女婴，皮肤是黄的。不是一点点黄。是从脸一直黄到胸口、黄到手心。护士测了经皮胆红素：14.8 mg/dL。她叫了一声值班的文医生。文医生看了一眼，说：“抽血。查胆红素、血常规、网织红细胞、直接抗人球蛋白试验。”“叫输血科备血。”“备血？”护士愣了一下。“可能要换血。”“这么快？”“她妈是 Rh 阴性，抗体效价 1:128。”“她爸是 Rh 阳性。”“这个孩子，是第二胎。”凌晨三点，血结果回来。总胆红素 16.2 mg/dL。血红蛋白 118 g/L。网织红细胞 8.5%。直接抗人球蛋白试验：阳性。“确诊了。”文医生说。“新生儿 Rh 溶血病。”“光疗，上。”“静脉丙种球蛋白，上。”“通知输血科，准备 O 型 Rh 阴性洗涤红细胞和 AB 型血浆。”“如果胆红素再往上，就换血。”这一篇讲的，就是这件事。免疫学的第九课，不是“不够”，不是“偏了”，也不是“没人收垃圾”。是——免疫系统太认真了。认真到，它把一个人的血，当成了另一个人的入侵。 第一章 一张报告单 那张卡 果果 效价 陶主任的解释 那支针 那个文件夹 那个“如果” 第二章 四种过头 一个分类 Ⅰ型：最快 Ⅱ型：对着细胞 Ⅲ型：对着复合物 Ⅳ型：最慢 一张表 一个共同点 第三章 微观：Ⅱ型 三条路 补体：打孔 调理：咬一口 ADCC：贴上去 为什么是红细胞 两个数字 那张曲线 第四章 第一次与第二次 一个时间差 第一次 第二次 为什么是分娩时 那一次流产 效价 ABO 第五章 那支针 它长什么样 它怎么起作用 什么时候打 那几年 一个数字 她的决定 那支针的价钱 第六章 出生 剖宫产 第一次抱 六小时 那些检查 Coombs 诊断 那片蓝 第七章 微观：胆红素与大脑 一个分子的两面 两种胆红素 那道屏障 核黄疸 高危因素 换血线 那四个小时 第八章 三件旧事 那次青霉素 那次血清病 那次染发 四张面孔 为什么是她 一个词 她写的那张纸 第九章 出院 第七天 名字 那张纸 群里 一年后 那张照片 第十章 白板上的第九行 十二月 医学做的克制 一个反省 那四张面孔 下一篇 那张纸条 医学史：一支针，和一场没发生的病 一九三七年，两只兔子 一九四一年，一个产科医生 一九四五年，一个桥 一九五〇年代，换血 一九六〇年，一个想法 一九六八年，一场没有发生的病 中国 那张纸 读完这一篇，你需要掌握的内容 超敏反应的定义 四型分类与要点 Ⅱ型超敏反应 新生儿 Rh 溶血病 新生儿黄疸的危险 治疗 Ⅲ型超敏反应 Ⅳ型超敏反应 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《医学免疫学》第 8 版（曹雪涛主编）——超敏反应 教材外内容（正文已标明来源性质） 与前后篇的关系 声明 袁医生 小陆 苏敏 陈昊 果果 这个新","chapters":[{"id":"c01","title":"第一章 一张报告单","kind":"story"},{"id":"c02","title":"第二章 四种过头","kind":"story"},{"id":"c03","title":"第三章 微观：Ⅱ型","kind":"micro"},{"id":"c04","title":"第四章 第一次与第二次","kind":"story"},{"id":"c05","title":"第五章 那支针","kind":"story"},{"id":"c06","title":"第六章 出生","kind":"story"},{"id":"c07","title":"第七章 微观：胆红素与大脑","kind":"micro"},{"id":"c08","title":"第八章 三件旧事","kind":"story"},{"id":"c09","title":"第九章 出院","kind":"story"},{"id":"c10","title":"第十章 白板上的第九行","kind":"board"},{"id":"c11","title":"医学史：一支针，和一场没发生的病","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":128},{"id":"doc-imm-10","course":"immunology","courseName":"医学免疫学","ord":10,"title":"自己人","subtitle":"十三岁，一个器官，和一场认错人的战争","seriesTag":"免疫学与医学人文故事集 · 第十篇","brief":"2025 年 10 月 17 日，凌晨三点四十。急诊抢救室，五号床。一个十三岁的女孩躺着，呼吸很深，很快。她的嘴唇是干的，裂了口子。她的脸颊是红的，但手脚是凉的。她叫许一诺，初二。","kw":"2025 年 10 月 17 日，凌晨三点四十。急诊抢救室，五号床。一个十三岁的女孩躺着，呼吸很深，很快。她的嘴唇是干的，裂了口子。她的脸颊是红的，但手脚是凉的。她叫许一诺，初二。四天前，她还在上体育课。两周前，她开始特别能喝水。一天喝三四瓶，一节课下课就往厕所跑。她妈说：“你是不是上火了？”她说：“可能吧。”她开始瘦。两周，瘦了六公斤。她妈说：“你是不是在减肥？”她说：“没有。”她爸说：“长个子，抽条。”十月十六日晚上，她吐了。吐了三次。肚子疼，疼得在床上打滚。“是不是吃坏东西了？”她妈给她吃了藿香正气水。没用。半夜，她开始“喘”。不是喘不上气，是“大口大口地吸”。她妈摸她的额头，不烫。她妈摸她的手，冰的。“走，去医院。”凌晨三点二十，急诊。血糖：28.6 mmol/L。血气：pH 7.12，碳酸氢根 8 mmol/L。血酮：5.8 mmol/L。尿酮体：4+。“糖尿病酮症酸中毒。”值班医生说这五个字的时候，许一诺的妈妈没有听懂。“什么？”“糖尿病。”“她才十三岁。”“一型糖尿病，就是这个时候发病。”这一篇讲的，就是这十三岁。免疫学的第十课，不是“怎么打”，也不是“打谁”。是——为什么，它会打一个十三岁孩子身体里，一个只有一克重的器官。 第一章 一夜 两周 十六日 急诊 那五个字 为什么不能喝水 她问的为什么 第二章 一个词 那个词 三道问题 训练营 第一次考试 那个“代课老师” 一个数字 第二道防线 三层，全漏了 第三章 微观：胸腺那两次考试 一个窗口 三个结局 那个阈值 AIRE 那个比喻 她的三道 一个细节 第四章 微观：外围三道防线 巡逻 失能 过劳死 Treg 她为什么还活着 一个悖论 第五章 那个器官 一克 胰岛 胰岛炎 为什么不可逆 一个数字 那一克 第六章 微观：谁在杀 三样证据 脚印 那一刀 为什么是 β 细胞 一个思路 她的那一句 第七章 那些数字 一张血气 三个数字 酮体从哪来 为什么腹痛 那个钾 三个陷阱 那张曲线 第八章 那一夜怎么救 第一个小时 胰岛素 补钾 那一夜 走廊 早上 第九章 蜜月 出院 泵 学校 蜜月 甲状腺 一年后 第十章 白板上的第十行 十二月 为什么最难 三种治法 一个孩子的问题 下一篇 那张照片 医学史：一个被推翻了六十年的恐惧 一九〇〇年，一个词 一九〇四年，一个例外 一九五六年，两只兔子 一九五七年，三篇论文 一九七四年，胰岛 一九八〇年代，那个抗原 一九九〇年代，谁在杀 今天 读完这一篇，你需要掌握的内容 免疫耐受 T 细胞中枢耐受 AIRE B 细胞中枢耐受 外周耐受 自身免疫病的诱发因素 1 型糖尿病 DKA 的病理生理 DKA 治疗要点 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《医学免疫学》第 8 版（曹雪涛主编）——免疫耐受、自身免疫病 教材外内容（正文已标明来","chapters":[{"id":"c01","title":"第一章 一夜","kind":"story"},{"id":"c02","title":"第二章 一个词","kind":"story"},{"id":"c03","title":"第三章 微观：胸腺那两次考试","kind":"micro"},{"id":"c04","title":"第四章 微观：外围三道防线","kind":"micro"},{"id":"c05","title":"第五章 那个器官","kind":"story"},{"id":"c06","title":"第六章 微观：谁在杀","kind":"micro"},{"id":"c07","title":"第七章 那些数字","kind":"story"},{"id":"c08","title":"第八章 那一夜怎么救","kind":"story"},{"id":"c09","title":"第九章 蜜月","kind":"story"},{"id":"c10","title":"第十章 白板上的第十行","kind":"board"},{"id":"c11","title":"医学史：一个被推翻了六十年的恐惧","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":124},{"id":"doc-imm-11","course":"immunology","courseName":"医学免疫学","ord":11,"title":"那支没有子弹的枪","subtitle":"三周的咳嗽，一个数字，和一场没有枪声的仗","seriesTag":"免疫学与医学人文故事集 · 第十一篇","brief":"2025 年 12 月 3 日，上午九点。呼吸科门诊，四号诊室。一个四十来岁的男人坐在椅子上，咳。不是那种剧烈的咳。是那种“肺里没有力气”的咳。他叫罗建军，四十一岁，菜市场卤味摊主","kw":"2025 年 12 月 3 日，上午九点。呼吸科门诊，四号诊室。一个四十来岁的男人坐在椅子上，咳。不是那种剧烈的咳。是那种“肺里没有力气”的咳。他叫罗建军，四十一岁，菜市场卤味摊主。“咳多久了？”“三个星期。”“有痰吗？”“没有。”“发烧吗？”“下午有点。”“瘦了吗？”“瘦了十六斤。”医生抬起头。“十六斤？”“三个月。”“吃得下吗？”“吃得下。”“那为什么瘦？”“不知道。”医生让他上床，听肺。听筒贴上去，他吸了一口气。“再吸。”“再吸。”“好。”医生直起身。“你这个肺，吸气的时候，有口罗音。”“什么叫口罗音？”“像撕开尼龙扣的声音。”“正常肺，吸气的时候是清的。”“你这个，说明肺泡里有东西。”“什么东西？”“可能是水，可能是炎症。”“先拍个 CT。”“再抽个血。”CT 结果，中午出来。双肺弥漫性磨玻璃影，呈“铺路石”样。“这个影像，不像普通肺炎。”医生说。“要查几样东西。”“查什么？”“先查一个。”他开了一张单。上面写着四个字母。HIV。这一篇讲的，就是这四个字母。免疫学的第十一课，不是“太强”，不是“偏了”，不是“认错人”。是——那支枪，还在。但枪里，没有子弹了。 第一章 三周的咳嗽 三个星期 那张 CT 四个字母 告知 他问的第一个问题 那天下午 姐姐 第二章 那支枪 一支枪 谁在指挥 三份工作 那个数字 为什么是“机会” 那一枪 第三章 微观：那把钥匙 三个步骤 第一把钥匙 第二把钥匙 那根钉子 进去以后 那个库 一个比喻 第四章 微观：慢慢拆 四种死法 出芽 融合 旁观者 凋亡 逃逸 那个“慢” 第五章 那个数字 两个数 那十二个 那二十八万 那张表 他身上的清单 那个数字的意义 第六章 肺孢子菌 那个菌 干咳 那张片子 诊断 两种药 氧 那三周 第七章 三种药 那个盒子 三个点 为什么要三个 依从性 那张卡 第一片 第八章 反弹 第四周 什么叫 IRIS 为什么“好了反而重” 那次讨论 那几天 那句话 第九章 U=U 六个月 U=U 女儿 回摊位 那个女的 那张卡 第十章 白板上的第十一行 十二月 两种缺陷 一个悖论 三种预防 那个“不知道” 下一篇 那张照片 医学史：四十五年，从死刑到慢性病 一九八一年六月五日 那几年 一九八三年，一个病毒 一九八五年，那一批血 一九八七年，那个药 一九九六年，那个转折 二〇〇〇年以后 那两三个“治愈” 一个没有等到的东西 读完这一篇，你需要掌握的内容 免疫缺陷病的分类 HIV 的结构与进入 HIV 损伤 CD4 的机制 HIV 的免疫逃逸 临床分期 机会性感染与 CD4 阈值 肺孢子菌肺炎 ART IRIS U=U 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《医学免疫学》第 8 版（曹雪涛主编）——免疫缺陷病、HIV/AIDS 教材外内容（正文已标明来源性质） 与前后篇的关系 声","chapters":[{"id":"c01","title":"第一章 三周的咳嗽","kind":"story"},{"id":"c02","title":"第二章 那支枪","kind":"story"},{"id":"c03","title":"第三章 微观：那把钥匙","kind":"micro"},{"id":"c04","title":"第四章 微观：慢慢拆","kind":"micro"},{"id":"c05","title":"第五章 那个数字","kind":"story"},{"id":"c06","title":"第六章 肺孢子菌","kind":"story"},{"id":"c07","title":"第七章 三种药","kind":"story"},{"id":"c08","title":"第八章 反弹","kind":"story"},{"id":"c09","title":"第九章 U=U","kind":"story"},{"id":"c10","title":"第十章 白板上的第十一行","kind":"board"},{"id":"c11","title":"医学史：四十五年，从死刑到慢性病","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":118},{"id":"doc-imm-12","course":"immunology","courseName":"医学免疫学","ord":12,"title":"看不见的敌人","subtitle":"一个结节，一把刹车，和一次认错人的反攻","seriesTag":"免疫学与医学人文故事集 · 第十二篇","brief":"2025 年 4 月 8 日，上午十点。肿瘤科门诊，三号诊室。一个五十八岁的男人坐着，手里捏着一张 CT 报告。他叫邓志远，中学门卫，看了二十年大门。“右上肺，占位，2.8 厘米。","kw":"2025 年 4 月 8 日，上午十点。肿瘤科门诊，三号诊室。一个五十八岁的男人坐着，手里捏着一张 CT 报告。他叫邓志远，中学门卫，看了二十年大门。“右上肺，占位，2.8 厘米。”医生把片子调出来。屏幕上，右肺的上部，有一个白色的团块。边缘不整齐，有一点毛刺。“这个，要穿刺。”“是癌吗？”“要等病理。”“您先别急。”“我不急。”他说。他的手，在抖。四月十五日，穿刺。四月二十日，病理：肺腺癌。基因检测：EGFR 阴性，ALK 阴性。PD-L1：TPS 60%。PET-CT：右肺上叶肿块，同侧纵隔淋巴结转移。脑磁共振：未见转移。分期：ⅢB 期。“不能手术。”“那怎么办？”“放化疗，加免疫治疗。”“免疫治疗？”“对。用您自己的免疫系统，去打这个肿瘤。”邓志远愣住了。“我自己的？”“对。”“那它为什么早不打？”这一篇讲的，就是这句“为什么早不打”。免疫学的第十二课，不是“没有”，不是“认错”。是——它在那儿。免疫系统也看得见。但它就是不动手。 第一章 一个结节 那张片子 穿刺 那五个字 那个分期 谈话 门卫室 那个夜里 第二章 看不见的敌人 一个功能 三个E 那三样东西 一个比喻 他的那一个 第三章 微观：伪装 三个方向 看不见 动不了 来了也没用 第四个 一个悖论 第四章 那把刹车 一个词 那两个发现 CTLA-4 PD-1 那个诺奖 那三句话 第五章 松开 第一个周期 第一次评估 那个词 那次讨论 那两个月 九月二十六日 第六章 看见了太多 干咳 那个词 为什么是她 停 激素 第一剂 第七章 激素之后 一周 那张片子 那个问题 他怎么选 决定 出院 第八章 一年后 五月 那盘棋 那句话 第九章 那些没有名字的胜利 长尾 那些名字 一个数字 隔壁床 那天傍晚 第十章 白板上的第十二行 十二月 三个阶段 三个方向 那三种“代价” 下一篇 那盒棋 医学史：一个被否认了九十年的想法 一九〇九年，一个假说 一九五七年，一个人 一九七〇年代，那些“裸鼠” 一九九一年，一个抗原 一九九五年，那个刹车 一九九二年，另一个刹车 二〇一一年，第一个药 二〇一八年，诺贝尔奖 今天 读完这一篇，你需要掌握的内容 免疫监视与免疫编辑 肿瘤抗原 抗肿瘤免疫效应 肿瘤逃逸机制 免疫检查点 疗效特点 免疫相关不良反应（irAE） 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《医学免疫学》第 8 版（曹雪涛主编）——肿瘤免疫 教材外内容（正文已标明来源性质） 与前十一篇的关系 声明 袁医生 小陆 邓志远 陈桂英 邓琳 庄主任 老曹","chapters":[{"id":"c01","title":"第一章 一个结节","kind":"story"},{"id":"c02","title":"第二章 看不见的敌人","kind":"story"},{"id":"c03","title":"第三章 微观：伪装","kind":"micro"},{"id":"c04","title":"第四章 那把刹车","kind":"story"},{"id":"c05","title":"第五章 松开","kind":"story"},{"id":"c06","title":"第六章 看见了太多","kind":"story"},{"id":"c07","title":"第七章 激素之后","kind":"story"},{"id":"c08","title":"第八章 一年后","kind":"story"},{"id":"c09","title":"第九章 那些没有名字的胜利","kind":"story"},{"id":"c10","title":"第十章 白板上的第十二行","kind":"board"},{"id":"c11","title":"医学史：一个被否认了九十年的想法","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":102},{"id":"doc-imm-13","course":"immunology","courseName":"医学免疫学","ord":13,"title":"别人身上的","subtitle":"一次采集，三周等待，和一场从里面烧起来的火","seriesTag":"免疫学与医学人文故事集 · 第十三篇","brief":"2025 年 9 月 2 日，上午十点。血液科，层流病房外。一个十二岁的男孩坐在轮椅上，剃了头。他叫苏一鸣。他九岁那年，得了急性淋巴细胞白血病。化疗，缓解。一年后，复发。再化疗，再","kw":"2025 年 9 月 2 日，上午十点。血液科，层流病房外。一个十二岁的男孩坐在轮椅上，剃了头。他叫苏一鸣。他九岁那年，得了急性淋巴细胞白血病。化疗，缓解。一年后，复发。再化疗，再缓解。今年八月，第二次复发。“第三次了。”他爸爸说。“嗯。”“还有办法吗？”方主任看着那张骨髓报告。原始细胞 68%。“有。”“什么办法？”“CAR-T。”“什么？”“一种细胞治疗。”“用他自己的 T 细胞，改一改，再输回去。”“改？”“对。给它装一个导航。”“导航？”“让它能认出癌细胞。”苏一鸣抬起头。“医生。”“嗯。”“那个导航，是我的吗？”方主任愣了一下。“大部分是。”“那小部分呢？”“小部分，是别人的。”“别人身上的？”“对。”“一个抗体的一段。”“来自小鼠，或者来自人的抗体。”“我们把它装到你的细胞上。”苏一鸣想了一会儿。“那就是说，我的细胞，穿着别人的衣服，去打我的癌。”方主任笑了。“这个说法，比我们讲的准。”这一篇讲的，就是这件“借来的衣服”。免疫学的第十三课，不是“没有”，不是“认错”，不是“看不见”。是——当自己的兵不够用的时候，怎么“借”。 第一章 第三次 那张报告 三次 那三个字 那个解释 风险 那个问题 那个晚上 第二章 借来的 三种借 借“认” 借“细胞” 借“工具” 代价 那个词 第三章 微观：那辆车 一辆车 车头 车身 发动机 涡轮 那个信号 实体瘤 第四章 采集 那根管子 三个小时 那个数字 送走 那三周 那个盒子 第五章 清淋 为什么先“清空” 那个方案 那三天 一个风险 那个夜 第六章 回输 复温 回输 那半个小时 第一夜 那个本子 那句话 第七章 风暴 第五天 什么叫 CRS 那条链 那个分级 那支药 那一夜之后 第八章 沉默 不说话 那个词 什么叫 ICANS 那个分级 激素 那三天 那个问题 第九章 一年后 第二十八天 B 细胞没了 那个泵 复学 那个乐高 一年后 第十章 白板上的第十三行 十二月 到处都是借 三种借 那个代价 下一篇 那颗棋 医学史：二十八年，和一个小女孩 一九八九年，一个想法 九十年代，第一代 二〇〇〇年代，加了涡轮 二〇一一年，三例 二〇一二年，艾米莉 二〇一七年，第一个药 二〇二一年，中国 那个“一级” 读完这一篇，你需要掌握的内容 过继细胞治疗 CAR 的结构 为什么选 CD19 治疗流程 CRS ICANS 其他毒性 疗效与定位 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《医学免疫学》第 8 版（曹雪涛主编）——肿瘤免疫治疗 教材外内容（正文已标明来源性质） 与前十二篇的关系 声明 袁医生 小陆 苏一鸣 苏建国 何丽 方主任 程医生","chapters":[{"id":"c01","title":"第一章 第三次","kind":"story"},{"id":"c02","title":"第二章 借来的","kind":"story"},{"id":"c03","title":"第三章 微观：那辆车","kind":"micro"},{"id":"c04","title":"第四章 采集","kind":"story"},{"id":"c05","title":"第五章 清淋","kind":"story"},{"id":"c06","title":"第六章 回输","kind":"story"},{"id":"c07","title":"第七章 风暴","kind":"story"},{"id":"c08","title":"第八章 沉默","kind":"story"},{"id":"c09","title":"第九章 一年后","kind":"story"},{"id":"c10","title":"第十章 白板上的第十三行","kind":"board"},{"id":"c11","title":"医学史：二十八年，和一个小女孩","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":100},{"id":"doc-imm-14","course":"immunology","courseName":"医学免疫学","ord":14,"title":"教会它","subtitle":"一张接种证，一道墙，和一场没有发生的感染","seriesTag":"免疫学与医学人文故事集 · 第十四篇","brief":"2025 年 11 月 20 日，晚上八点。一个女人的手机响了。是幼儿园家长群。“各位家长，接疾控通知，我园一名幼儿确诊麻疹，现决定中二班停课二十一天。”她坐在沙发上，看了三遍。然","kw":"2025 年 11 月 20 日，晚上八点。一个女人的手机响了。是幼儿园家长群。“各位家长，接疾控通知，我园一名幼儿确诊麻疹，现决定中二班停课二十一天。”她坐在沙发上，看了三遍。然后她站起来，去拿本子。本子是绿色的，叫“儿童预防接种证”。她有两个。一本是女儿的，叫周予宁，一岁半。上面密密麻麻，一排一排的勾。另一本是儿子的，叫周予安，五岁。上面有很多“空”。“麻腮风”，空。“水痘”，空。“甲肝”，空。“乙脑”，空。不是“漏了”。是“不能打”。周予安，三岁那年，确诊急性淋巴细胞白血病。化疗两年，现在在“维持期”。“免疫缺陷的人，不能接种减毒活疫苗。”这句话，她记了两年。她翻到最后一页。上面有一行小字，是血液科方主任写的：“化疗结束、停药后 6～12 个月，评估后补种。”她把本子合上。“妈。”儿子在卧室里叫她。“来了。”她走过去。“妈，我明天能去幼儿园吗？”“不能。”“为什么？”“因为……有小朋友生病了。”“什么病？”“麻疹。”“那我打过针吗？”她愣了一下。“没有。”“为什么？”“因为你在打仗。”“什么仗？”“身体里的仗。”这一篇讲的，就是这两本接种证。免疫学的第十四课，不是“打”，不是“认”，不是“借”。是——提前教。在敌人来之前，先让它认一遍。 第一章 那张接种证 两本证 麻疹 那道墙 那三个词 他的抗体 那一针 那个夜里 第二章 教它认 教 一次演练 记忆 为什么提前 那个成本 一道题 第三章 几种教法 三代 灭活 减毒 类毒素 亚单位与结合 核酸 佐剂 第四章 他不能打 那条禁忌 为什么 能打什么 效果差 家里人 那个干扰 第五章 那道墙 墙 那个算法 那个孩子 一个数字 为什么有人不打 那句话 第六章 那二十一天 第一天 第五天 第六天 第十四天 第二十一天 那个统计 第七章 环状接种 妹妹 父母 那个环 那个群 那个数字 第八章 补种 那一天 那个顺序 第一针 那个抗体 那个本子 第九章 一年后 开学 那次分享 那个男孩 第十章 白板上的第十五行 十二月 那句话 那个“墙” 下一篇 医学史：从牛痘到 mRNA 一七九六年，一个乡村医生 一八八五年，一个男孩 二十世纪，那些“大疫苗” 一九九八年，那篇论文 二〇二〇年，一年 那个“账” 读完这一篇，你需要掌握的内容 疫苗的定义与原理 疫苗的种类 减毒活疫苗的禁忌（本篇重点） 被动免疫 群体免疫 环状接种（cocooning） 佐剂 疫苗安全与 AEFI 必记数字 五个误区 一句话 附录：教材原文与口径 撰写依据（知识库来源） 《医学免疫学》第 8 版（曹雪涛主编）——疫苗与免疫预防 教材外内容（正文已标明来源性质） 与前十三篇的关系 声明 袁医生 小陆 周予安 沈静 周斌 周予宁 曲医生 方主任","chapters":[{"id":"c01","title":"第一章 那张接种证","kind":"story"},{"id":"c02","title":"第二章 教它认","kind":"story"},{"id":"c03","title":"第三章 几种教法","kind":"story"},{"id":"c04","title":"第四章 他不能打","kind":"story"},{"id":"c05","title":"第五章 那道墙","kind":"story"},{"id":"c06","title":"第六章 那二十一天","kind":"story"},{"id":"c07","title":"第七章 环状接种","kind":"story"},{"id":"c08","title":"第八章 补种","kind":"story"},{"id":"c09","title":"第九章 一年后","kind":"story"},{"id":"c10","title":"第十章 白板上的第十五行","kind":"board"},{"id":"c11","title":"医学史：从牛痘到 mRNA","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":91},{"id":"doc-imm-15","course":"immunology","courseName":"医学免疫学","ord":15,"title":"放出那只狗","subtitle":"一条腰，一串水疱，和一个被唤醒的旧住客","seriesTag":"免疫学与医学人文故事集 · 第十五篇","brief":"2025 年 10 月 25 日，早上六点，蒋玉兰在床上醒了。右侧腰背有一阵“烧”——不是疼，是烧，像有人拿一块热毛巾贴在她腰上。她翻了个身。翻身的时候，那股烧变成了一阵扎。她坐起","kw":"2025 年 10 月 25 日，早上六点，蒋玉兰在床上醒了。右侧腰背有一阵“烧”——不是疼，是烧，像有人拿一块热毛巾贴在她腰上。她翻了个身。翻身的时候，那股烧变成了一阵扎。她坐起来，摸了摸。皮肤是好的，没有红，没有包。“闪着了？”她五十六岁，退休纺织工，现在帮女儿带外孙。外孙两岁，刚出完水痘。上周孩子烧了三天，出了一身疱。她抱了七天，夜里起来三四次。她想，可能是累的。她贴了一张膏药。第二天，烧变成疼。第三天，疼得睡不着。她去小区门口的推拿店，按了一次。按完更疼。第四天，她去拔罐。拔完，腰上出现一片紫黑的圆印。第五天早上，她洗澡的时候，看见那些圆印中间，有一串小水疱。像一串小米粒，沿着一条线，从后腰往前面走。她用手摸了一下。疼。不是皮肤的疼，是里面的疼。像有电。这一篇讲的，就是这一串水疱。免疫学的第十五课，不是打，不是认，不是教。是——身体里住着一个东西，它已经住了五十多年，它一直睡着，现在，它醒了。 第一章 那条腰 早上六点 一张膏药 四十分钟 第五天 皮肤科 不是传，是醒 第二章 养在身体里的东西 不是传，是醒 那条路 为什么看不见 为什么醒了 一个词 那只狗 第三章 微观：那个神经节 一个几毫米的东西 那张地图 醒来的五步 疼在哪里 那个比例 三个字 第四章 三种狗 一只狗 第一只：HSV-1 第二只：HSV-2 第三只：VZV 第四只：EBV 共同点 第五章 先痛后疹 那五天 为什么疼了五天 出疹以后 那些假象 一个教训 一个没出疹的人 第六章 七十二小时 那个窗口 为什么是七十二 三种药 不只抗病毒 局部 那个问题 第七章 那条神经 痂掉了 那个定义 那种疼 两个敏化 疼痛科 那个问题 老陈 第八章 半年 三个月 六个月 那片皮肤 她的变化 第九章 那支疫苗 一张海报 两种 谁来打 那两针 一个不打的人 第十章 白板上的第十六行 一年后 看管 四种醒法 怎么办 第十六行 那片皮肤 医学史：一条腰带，和一次两千年的误会 那个词 一七六七年，一个英国医生 一八八八年，一个匈牙利人 一九五〇年代，一个培养瓶 一九七〇年代，神经节 一九七七年，一个药 二〇〇六年，一支疫苗 那个两千年 读完这一篇你需要掌握的内容 VZV 是一种“会睡觉”的病毒 为什么沿一条线，不过中线 先痛后疹 七十二小时 带状疱疹后神经痛（PHN） 那四只“狗” 什么时候会“醒” 疫苗 一句话总纲 附录：教材原文与口径 撰写依据（知识库来源） 教材原文（《医学免疫学》第 8 版） 关于潜伏感染的定义 关于 VZV 的潜伏部位与再激活 关于抗病毒免疫的效应机制 关于疱疹病毒的潜伏部位 关于病毒与核小体 教材外内容（已在正文中逐处标明） 皮节体表定位（T4 平乳头、T10 平脐）——出自《系统解剖学》与临床查体常规。 前驱期疼痛比例（约半数以上，出疹前 1～5 天）——出自皮肤病学与疼痛医学","chapters":[{"id":"c01","title":"第一章 那条腰","kind":"story"},{"id":"c02","title":"第二章 养在身体里的东西","kind":"story"},{"id":"c03","title":"第三章 微观：那个神经节","kind":"micro"},{"id":"c04","title":"第四章 三种狗","kind":"cast"},{"id":"c05","title":"第五章 先痛后疹","kind":"story"},{"id":"c06","title":"第六章 七十二小时","kind":"story"},{"id":"c07","title":"第七章 那条神经","kind":"story"},{"id":"c08","title":"第八章 半年","kind":"story"},{"id":"c09","title":"第九章 那支疫苗","kind":"story"},{"id":"c10","title":"第十章 白板上的第十六行","kind":"board"},{"id":"c11","title":"医学史：一条腰带，和一次两千年的误会","kind":"history"},{"id":"c12","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":102},{"id":"doc-imm-16","course":"immunology","courseName":"医学免疫学","ord":16,"title":"老了以后","subtitle":"一个邮递员，一支没起作用的疫苗，和一间慢慢变小的房子","seriesTag":"免疫学与医学人文故事集 · 第十六篇","brief":"2027 年 11 月 20 日，赵德海在社区医院打了一针流感疫苗。他七十九岁，退休邮递员，送了四十一年信。他记得全城一千多个门牌号，记得哪家的狗会咬人，记得哪条巷子下雨天积水。他","kw":"2027 年 11 月 20 日，赵德海在社区医院打了一针流感疫苗。他七十九岁，退休邮递员，送了四十一年信。他记得全城一千多个门牌号，记得哪家的狗会咬人，记得哪条巷子下雨天积水。他不记得的是：孙子的生日，上个月吃的什么药，以及，为什么打了针还会病。2028 年 1 月 8 日，他在急诊。发烧三天，干咳，从卧室走到卫生间要歇一次。拍片：双肺下叶斑片影。诊断：流感继发细菌性肺炎。住院第九天，小陆给他抽了一管血，查流感抗体。滴度 1:8。小陆拿着报告站在床边，不知道怎么开口。袁医生替她开口了。她说：赵师傅，这一针，在您身上，没完全起作用。这一篇讲的，就是这句话。不是针的问题，不是药的问题，是一个人身体里那间房子，住了七十九年，屋子慢慢变小了——小到装不下新来的客人，只装得下旧住客。免疫学的第十六课，讲的是它自己的时间。前面十五篇讲的都是免疫系统怎么打、怎么认、怎么记、怎么出错。这一篇讲：它会老。而它老的方式，和你想的不一样。它不是变弱了。它是变窄了。 第一章 那封信 一千三百个门牌 每年一针 一月八日 十二床 女儿的话 那管血 第二章 微观：一个器官的黄昏 她在纸上画了一间屋子 这所学校在拆 屋子里还很满 满的屋子，窄的门 不是变弱，是变窄 一件反过来的事 第三章 兵还是那些兵 小陆的问题 从针眼到抗体 生发中心里的那场考试 几个数 “为什么不能多打几针” 第四章 那把火 一个说不通的地方 没有敌人的火 四个点火的人 烧到哪里 为什么“提高免疫力”这条路是错的 第五章 一半的人 妹妹来了 两张单子 “自己人”是怎么认出来的 抗体阳性，不等于有病 一个更大的问题 第六章 睡着的那些 去年三月的那条带子 这次不是狗，是门 为什么老了容易醒 数字 还有哪些在睡 一个绕回来的事 第七章 监视的人打了个盹 一个电话 走廊里的两个人 小陆的疑问 三场戏 老了以后得的癌，和年轻时不一样 手术那天 第八章 两针 那张单子 流感：为什么每年都要打 肺炎：那个多糖和结合的区别 带状疱疹：两针 一张表 社区活动室 第九章 他还能做的事 一个问题 第一件：动 第二件：吃 第三件：睡 第四件：戒 第五件：控 第六件：人 不要做的事 那张纸 第十章 白板上的第十七行 二〇二九年春 十六行 为什么是“慢” 两个“慢”不一样 一封信 还有一封 医学史：一间会拆的房子 一九六一，一个极限 一九六九，一本书 一九六〇年代，那个被切掉的器官 一九八〇年代，一个词 二〇〇〇年，一把暗火 二〇一〇年代，拆房子的人 二〇二〇年，一场考试 那句“老了以后” 读完这一篇你需要掌握的内容 免疫衰老不是“变弱”，是“变窄” 那间会拆的房子：胸腺 为什么疫苗在老年人身上效果差 炎性衰老：那把没有敌人的火 认错人：自身抗体 睡着的那些：潜伏病毒再激活 监视的人打了个盹：肿瘤 老年人的疫苗清单 附录：教材原文与口径 教材","chapters":[{"id":"c01","title":"第一章 那封信","kind":"story"},{"id":"c02","title":"第二章 微观：一个器官的黄昏","kind":"micro"},{"id":"c03","title":"第三章 兵还是那些兵","kind":"story"},{"id":"c04","title":"第四章 那把火","kind":"story"},{"id":"c05","title":"第五章 一半的人","kind":"story"},{"id":"c06","title":"第六章 睡着的那些","kind":"story"},{"id":"c07","title":"第七章 监视的人打了个盹","kind":"story"},{"id":"c08","title":"第八章 两针","kind":"story"},{"id":"c09","title":"第九章 他还能做的事","kind":"story"},{"id":"c10","title":"第十章 白板上的第十七行","kind":"board"},{"id":"c11","title":"医学史：一间会拆的房子","kind":"history"},{"id":"c12","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材原文与口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":128},{"id":"doc-mic-01","course":"microbio","courseName":"医学微生物学","ord":1,"no":"第 1 篇","noShort":"","title":"一场葬礼之后的三十天","subtitle":"三天，一百二十个人，和一屋子没开的窗","seriesTag":"第一篇　第二十六章呼吸道病毒 · 流感与抗原漂移","brief":"2023 年 12 月 8 日，一位八十二岁的老人在家里去世。 丧事办了三天。 来了大约一百二十个人。 那三天，是一年里最冷的三天。灵堂设在堂屋，门是开的，但窗是关的。 因为怕老人","kw":"2023 年 12 月 8 日，一位八十二岁的老人在家里去世。 丧事办了三天。 来了大约一百二十个人。 那三天，是一年里最冷的三天。灵堂设在堂屋，门是开的，但窗是关的。 因为怕老人受风。 屋里烧着一个煤炉。守灵的人围着炉子坐，夜里三点，有人开始咳。 没有人当回事。 冬天，谁不咳？ 三十天后，这一百二十个人里，有十一个人发过烧。 两个人住进了县医院的重症病房。 一个人没有回来。 这一篇讲的，就是那三天、那三十天，和一个在 1918 年也发生过同样事情的世界。 第一章 十二月的那三天 十二月八日，早上六点二十 一百二十个人是怎么来的 那间堂屋 六十桌 凌晨三点，那两声咳 第二章 三十天后 十二月十二日，早上 那不是感冒 一个接一个 十二月二十五日，那三个字母 第三章 微观：八段 那颗东西的样子 八本小册子 活页 抄错 第四章 那把钥匙，和那把剪刀 HA：钥匙 两种受体，两个地方 NA：剪刀 那把被钝掉的剪刀 第五章 漂移与转换 为什么每年都要打 猪的那两个受体 一九五七，一九六八 存款和换语言 第六章 一九一八 那个春天，很轻 那个秋天，不轻了 为什么是年轻人 五千万 一百零五年，两种距离 第七章 那个不能只吃退烧药的人 十二月二十日，血氧八十八 十二月二十二日，那张 CT 两种肺炎 那三件不能做的事 第八章 一年前的那次会议 二月，日内瓦 那张网 为什么必须赌 押错的那一年 第九章 那扇窗 一间屋子的呼吸 如果那三天开了窗 不能做的三件事 那年冬天之后的那个冬天 第十章 三十天里的两个人 十二月二十九日 十二月二十二日到一月四日 三个人，一张纸 那十一分之一 第十一章 一年以后 九月，那家社区卫生服务中心 三个问题 那个村子 那三扇窗 医学史：那一年的病毒被复活 那个词的意思 一九三三年，雪貂 一九七七年，那个重来的东西 一九九七年，那个抽屉 一九九七年，那个村子 二〇〇五年，那篇论文 要不要把它叫醒 读完这一篇，你需要掌握的内容 病毒 HA 与 NA 受体与宿主 两种变异 临床 什么时候必须去医院 治疗 诊断 预防 必记数字 五个误区 一句话 附录：教材依据与撰写口径  陈老太 陈建国 王秀兰 陈小雨 李长福 张老太 孙医生 马医生 周教授","chapters":[{"id":"c01","title":"第一章 十二月的那三天","kind":"story"},{"id":"c02","title":"第二章 三十天后","kind":"story"},{"id":"c03","title":"第三章 微观：八段","kind":"story"},{"id":"c04","title":"第四章 那把钥匙，和那把剪刀","kind":"story"},{"id":"c05","title":"第五章 漂移与转换","kind":"story"},{"id":"c06","title":"第六章 一九一八","kind":"story"},{"id":"c07","title":"第七章 那个不能只吃退烧药的人","kind":"story"},{"id":"c08","title":"第八章 一年前的那次会议","kind":"story"},{"id":"c09","title":"第九章 那扇窗","kind":"story"},{"id":"c10","title":"第十章 三十天里的两个人","kind":"story"},{"id":"c11","title":"第十一章 一年以后","kind":"story"},{"id":"c12","title":"医学史：那一年的病毒被复活","kind":"history"},{"id":"c13","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":113},{"id":"doc-mic-02","course":"microbio","courseName":"医学微生物学","ord":2,"no":"第 2 篇","noShort":"","title":"门把手上的三天","subtitle":"一个不动的杆菌，一间没有窗的病房，和六十三个日夜","seriesTag":"第二篇　第二十二章其他细菌 · 鲍曼不动杆菌与生物被膜","brief":"2024 年 1 月 8 日，一个 68 岁的老人，因为慢阻肺急性加重，被送进了 ICU。 插管，上呼吸机。 第五天，他开始发烧。痰变多，变黄，片子右肺出现了新的影子。 痰培养，报","kw":"2024 年 1 月 8 日，一个 68 岁的老人，因为慢阻肺急性加重，被送进了 ICU。 插管，上呼吸机。 第五天，他开始发烧。痰变多，变黄，片子右肺出现了新的影子。 痰培养，报出一个名字： 鲍曼不动杆菌。 而这个菌，对碳青霉烯类耐药。 碳青霉烯，是临床上最强的一类抗生素之一。 它耐药。 这一篇讲的，是这个菌从哪里来。 答案不在他身上。 答案在：一根门把手，一个床栏，一台监护仪的按钮，和一个护工的手。 第一章 那间没有窗的病房 一月八日，凌晨四点 那根管子 那间病房 第五天 第二章 那道痰 第一天，先猜 一月十六日，报告 那道痰，算不算数 那个名字 第三章 微观：为什么杀不死 三道门 那层膜 那条管子的内壁 为什么是 ICU 另一个菌，另一种绿 第四章 那个门把手 第四例 采样的那一个小时 结果 三天 第五章 周阿姨的手 周桂芳 那五个时刻 她为什么不洗 那个下午 第六章 那十四天 换药 那个抑制剂，自己也能打 七十二小时 那十四天 第七章 隔离的代价 那张贴在门口的纸 一个护士，四个病人 下午三点的家属 一个矛盾 定植的人 第八章 谁的责任 陆强的那个问题 三个层次 那本账 一个不指责任何人的结论 第九章 第六十三天 三月十日 他记得的那个蓝帽子 带氧回家 第十章 一年后的那扇门 那扇门 周桂芳 十一月 那把椅子 那张床 医学史：一九五二年，那个丹麦的夏天 那个夏天 那个麻醉医生 一千五百个学生 一间屋子的诞生 七十年后 一枚硬币 读完这一篇，你需要掌握的内容 两个菌，一张对照表 鲍曼不动杆菌：为什么是院内之王 生物被膜 HAP / VAP 痰培养的门槛 治疗 院感防控 必记数字 五个误区 一句话 附录：教材依据与撰写口径  陆师傅 陆强 曹主任 小吕 田医生 周桂芳","chapters":[{"id":"c01","title":"第一章 那间没有窗的病房","kind":"story"},{"id":"c02","title":"第二章 那道痰","kind":"story"},{"id":"c03","title":"第三章 微观：为什么杀不死","kind":"story"},{"id":"c04","title":"第四章 那个门把手","kind":"story"},{"id":"c05","title":"第五章 周阿姨的手","kind":"story"},{"id":"c06","title":"第六章 那十四天","kind":"story"},{"id":"c07","title":"第七章 隔离的代价","kind":"story"},{"id":"c08","title":"第八章 谁的责任","kind":"story"},{"id":"c09","title":"第九章 第六十三天","kind":"story"},{"id":"c10","title":"第十章 一年后的那扇门","kind":"story"},{"id":"c11","title":"医学史：一九五二年，那个丹麦的夏天","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":102},{"id":"doc-mic-03","course":"microbio","courseName":"医学微生物学","ord":3,"no":"第 3 篇","noShort":"","title":"一根钉子和一间产房","subtitle":"八天，和一条往上爬的路","seriesTag":"第三篇　第十三章厌氧性细菌 · 破伤风与芽胞","brief":"这一篇讲一个不会跑、不会钻、不会放毒的东西，怎么杀死一个人。 微观是：一趟逆行的旅程。 破伤风梭菌只在伤口那个小地方繁殖。 它不进血，不去肺，不去脑。 它只造一样东西——破伤风痉挛","kw":"这一篇讲一个不会跑、不会钻、不会放毒的东西，怎么杀死一个人。 微观是：一趟逆行的旅程。 破伤风梭菌只在伤口那个小地方繁殖。 它不进血，不去肺，不去脑。 它只造一样东西——破伤风痉挛毒素。 那个毒素，从运动神经的末梢进去，然后沿着神经，一路往回爬。 —— 每小时，三到十三毫米。 —— 从脚底到脊髓，八十厘米。 —— 要走四天。 —— 到了以后，它做一件事： —— 把“刹车”拆了。 宏观是：周小军，15 岁，初三毕业的暑假。 他在舅舅家新房的工地上，踩到一块旧木板，木板上有一根钉子。 钉子穿透鞋底，扎进脚心，大概一厘米。 他没有说。 —— 不是不怕。 —— 是怕挨骂。 第八天，他的嘴张不开了。 第一章 那根钉子 2024 年 8 月 6 日，下午三点 他没有说 那块木板上有什么 第二章 微观：一个等了很多年的芽胞 那根鼓槌 那个洞的条件 发芽 第三章 微观：那趟逆行的旅程 那个分子，有两截 那趟路走了多久 它拆的是什么 他一直是清醒的 还有一套系统被拆了 第四章 微观：为什么先紧的是嘴 那个顺序 那张脸 那张弓 那一杯水 那些数字 第五章 宏观：八天 第一天到第三天 第四天：那个“胀” 第五天：那口馒头 第六天：那张脸 第七天：那张弓 那天上午 那两个问题 第六章 微观剧场：那间暗房 那间屋子 那根管子 那些药 那只手 那五个字 走廊上的哭声 第七章 四个人 周小军：我怕挨骂 张凤兰：别给我添事 张建国：男子汉，这点伤算啥 李维：先看嘴 第八章 走廊上的另一家人 那个孩子 为什么是灶灰 那五天 刘婶 第九天 第九章 心理：那句“我不敢说” 一个十五岁男孩的经济学 “他是负担”这个翻译 ICU 里那些他听得见的话 舅舅的那一针 父亲 第十章 诊断：七十秒 不用等化验的病 那几个必须排掉的 什么决定生死 他那一份 第十一章 治疗：三件事，和一件做不到的事 第一步：把那个洞端了 第二步：中和游离毒素，和一件它做不到的事 第三步：控制痉挛，这不是治，是扛 第四步：那根管子 抗生素：不是主角 营养：一天三千大卡 那件做不到的事 出院以后，还要打针 第十二章 结局：第二十八天 拔管那天 他记得每一天 出院 舅舅的那块磁铁 那个村里 2025 年 3 月，他回学校了 2026 年夏天 第十三章 复盘：一条链子，和那七天 那条链子 为什么这个病至今还在 如果身边有这种事 三个“不” 最后 医学史：从“拉紧”，到一针类毒素 那个希腊词 1884 年，那些泥土 1889 年，北里柴三郎 1890 年，和第一届诺贝尔奖 1924 年，把毒变成疫苗 二战：那一针的分量 中国的“四六风” 一条钉子，一撮灰 附录：教材依据与撰写口径  周小军 张凤兰 周大勇 张建国 李维 赵姐 小满（新生儿） 刘婶","chapters":[{"id":"c01","title":"第一章 那根钉子","kind":"story"},{"id":"c02","title":"第二章 微观：一个等了很多年的芽胞","kind":"story"},{"id":"c03","title":"第三章 微观：那趟逆行的旅程","kind":"story"},{"id":"c04","title":"第四章 微观：为什么先紧的是嘴","kind":"story"},{"id":"c05","title":"第五章 宏观：八天","kind":"story"},{"id":"c06","title":"第六章 微观剧场：那间暗房","kind":"story"},{"id":"c07","title":"第七章 四个人","kind":"story"},{"id":"c08","title":"第八章 走廊上的另一家人","kind":"story"},{"id":"c09","title":"第九章 心理：那句“我不敢说”","kind":"story"},{"id":"c10","title":"第十章 诊断：七十秒","kind":"story"},{"id":"c11","title":"第十一章 治疗：三件事，和一件做不到的事","kind":"story"},{"id":"c12","title":"第十二章 结局：第二十八天","kind":"story"},{"id":"c13","title":"第十三章 复盘：一条链子，和那七天","kind":"story"},{"id":"c14","title":"医学史：从“拉紧”，到一针类毒素","kind":"history"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":false,"kb":116},{"id":"doc-mic-04","course":"microbio","courseName":"医学微生物学","ord":4,"no":"第 4 篇","noShort":"","title":"半年后的那口痰","subtitle":"一个二十二岁的打工者，和六个月","seriesTag":"第四篇　第十四章分枝杆菌属 · 结核与六个月疗程","brief":"这一篇讲一场必须打满六个月的仗，和一场在第二个月就宣布胜利的撤军。 微观是：一个不会跑、只会赖的杆菌。 它没有鞭毛，不会动；没有芽胞，不会睡死；没有内毒素，没有外毒素，没有侵袭性酶","kw":"这一篇讲一场必须打满六个月的仗，和一场在第二个月就宣布胜利的撤军。 微观是：一个不会跑、只会赖的杆菌。 它没有鞭毛，不会动；没有芽胞，不会睡死；没有内毒素，没有外毒素，没有侵袭性酶。 —— 它什么武器都没有。 —— 它只有一件事：它能在你的巨噬细胞里住下来。 —— 而且它长得极慢，代时十八到二十四个小时。 —— 大肠杆菌二十分钟一代。它一天才一代。 —— 慢，是它的护甲。 宏观是：杨立成，22 岁，服装厂后道工，八人间宿舍。 2023 年 6 月确诊，吃药。 8 月，他觉得好了。 9 月 12 日，他停药。 2024 年 1 月 11 日，他在洗手池里咳出一口带血丝的痰。 —— 从停药到那天，一共一百二十二天。 第一章 一百二十二天 2024 年 1 月 11 日，晚上十点四十 第九十二天 为什么不吃 那一百二十二天里，发生了什么 第二章 微观：那个不会跑的东西 先看它长什么样 它抓住颜色的方式 那层蜡 慢，是它的护甲 它住在你的细胞里 它不靠毒素 第三章 微观：一场打了三个月的围城 那座城 那场指挥 免疫和损伤，是同时发生的 那为什么“两个月就好了” 那四群菌，和四把钥匙 第四章 微观：六个月，和一把筛子 那六个月的算术 那把筛子 两种耐药 那意味着什么 那六个月，到底在买什么 第五章 宏观：两年 第一次（2023 年 3 月到 9 月） 那四个月的药 第二次（2024 年 1 月到 2025 年 9 月） 那些被卷进来的人 第七章 四个人 杨立成：我的身体，我做主 老李：抽烟咳的 宋慧兰：她见过太多第 92 天 杜小满：她骑着电动车 第八章 心理：一个没感觉的病，换一个每天有感觉的难受 “我好了”，是最强的停药信号 副作用：他每天要签的一笔交易 羞耻 一个打工者的身体经济学 那个“不告诉家里” 第九章 沟通：把“六个月”说成一个日子 第一次谈话，她没说“六个月” 为什么是一个日子 第二次谈话 小杜的那四十分钟 那本册子 医生能做什么，不能做什么 第十章 诊断：一句问话，和三份痰 那个定义，只有六个字 要回答的四个问题 痰，要送三份 片子上的那个位置 PPD 和 IGRA：两个都会被误解的检查 他那一份 那张片子上的三个洞 第十一章 治疗：五条规矩，和十八个月 那五条规矩 四种药，四种难受 第二个月末，那个卡点 十八个月的那套方案 利奈唑胺的代价 DOTS：为什么不把药发回家 那间宿舍 预防：卡介苗管什么，不管什么 第十二章 结局：那扇窗 2025 年 9 月 12 日 回厂 老李 他爸 小杜 那扇窗 2026 年春节 第十三章 复盘：一条链子，和那个“第 92 天” 那条链子 为什么“第 92 天”这么普遍 如果你身边有这样的人 三个“不” 最后 医学史：从“十痨九死”到六个月 比人类更老的病 1882 年 3 月 24 日，晚上 1890 年，那次失败 1908 到 1921，二百三十代 1944 年，土壤里的东西 1952 年，三个实验室，同一年 1960 年代，那六个月 1990 年代：DOTS 2006 年，南非的那间病房 2012 之后 附录：教材依据与撰写口径  杨立成 老李 宋慧兰 杜小满 杨守田 周小娟","chapters":[{"id":"c01","title":"第一章 一百二十二天","kind":"story"},{"id":"c02","title":"第二章 微观：那个不会跑的东西","kind":"story"},{"id":"c03","title":"第三章 微观：一场打了三个月的围城","kind":"story"},{"id":"c04","title":"第四章 微观：六个月，和一把筛子","kind":"story"},{"id":"c05","title":"第五章 宏观：两年","kind":"story"},{"id":"c06","title":"第七章 四个人","kind":"story"},{"id":"c07","title":"第八章 心理：一个没感觉的病，换一个每天有感觉的难受","kind":"story"},{"id":"c08","title":"第九章 沟通：把“六个月”说成一个日子","kind":"story"},{"id":"c09","title":"第十章 诊断：一句问话，和三份痰","kind":"story"},{"id":"c10","title":"第十一章 治疗：五条规矩，和十八个月","kind":"story"},{"id":"c11","title":"第十二章 结局：那扇窗","kind":"story"},{"id":"c12","title":"第十三章 复盘：一条链子，和那个“第 92 天”","kind":"story"},{"id":"c13","title":"医学史：从“十痨九死”到六个月","kind":"history"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":false,"kb":117},{"id":"doc-mic-05","course":"microbio","courseName":"医学微生物学","ord":5,"no":"第 5 篇","noShort":"","title":"那个不肯愈合的伤口","subtitle":"一条鱼鳍划的，和一条腿换的","seriesTag":"第五篇　第十一章弧菌属 · 创伤弧菌","brief":"这一篇讲一个细菌，怎么在一个人身上住下来。 微观是：金黄色葡萄球菌的装备清单。 它有凝固酶，能把血浆变成一层 fibrin 壳，把自己裹起来，让白细胞抓不住。 它有 SPA，能把抗","kw":"这一篇讲一个细菌，怎么在一个人身上住下来。 微观是：金黄色葡萄球菌的装备清单。 它有凝固酶，能把血浆变成一层 fibrin 壳，把自己裹起来，让白细胞抓不住。 它有 SPA，能把抗体的 Fc 段反过来抱住，让抗体变成“没有手柄的刀”。 它有 PVL，专门杀白细胞。 它有生物被膜，能把一个伤口变成一座城。 —— 而它最厉害的一招，不是这些。 —— 是它会让那个地方，不疼。 宏观是：吴德明，58 岁，菜市场卖鱼的。 糖尿病十年，血糖 11，不吃药，说“人不能太娇气”。 左脚大拇趾边上一个口子，被鲈鱼背鳍划的。 两个月后，那条腿没了。 第一章 鱼鳞划的那一下 2024 年 7 月 18 日，早上六点四十 不疼 那个“没事” 那道口子的九十个日夜 第二章 微观：一个细菌的装备清单 那个球 它本来就在你身上 第一件装备：凝固酶 第二件装备：SPA，那个把抗体反过来抱住的东西 第三件装备：杀白细胞素 那一整套的酶 它为什么可怕 第三章 微观：一座城 它不走了 城是怎么盖的 抗生素为什么进不去 白细胞也进不去 那座城建到了骨头上 第四章 微观：那把换掉的锁 β-内酰胺，本来是最好用的一把钥匙 第一层抵抗：一个酶 人类的应对：换一把更硬的钥匙 第二层抵抗：换一个靶 一个必须说清楚的误会 耐药是怎么传开的 那份报告 第五章 宏观：不疼的那只脚 疼，是一套系统 那套系统，被糖泡坏了 第二条锁链：血 第三条锁链：糖 三条锁链交汇的地方 疼痛是穷人最后的保险 第六章 微观剧场：那根探针 2024 年 10 月 9 日，下午三点 10 月 11 日，县医院，创面修复科门诊 那根探针 那几个数字 她问的第一句话 那个“不疼”的解释 第七章 四个人 吴德明：不疼就是没事 张桂芳：她其实看过 吴晓：她只在电话里问 顾晓楠：第一次，也是唯一一次 陆敏：她不哄人 第八章 心理：他为什么不肯住院 不是不怕，是算不过来 钱这件事，得说准 那只脚，他不让人看 女儿的愧疚 张桂芳：她一輩子没拧过他 老赵：另一个结局 第九章 沟通：保命，还是保腿 那次谈话的顺序 她讲的第一件事 她讲的第二件事 那间屋子里的四个人 那张“自动出院” 十八天 签字的是女儿 醒来之后 第十章 诊断：一只脚要回答的四个问题 第一个问题：有多深 第二个问题：有没有感染，有多重 第三个问题：血运够不够 第四个问题：是什么菌 他那一份评估 那个“为什么没早查” 第十一章 治疗：四根柱子，和一根断掉的 四根柱子 清创：为什么“切得越狠越好” 抗感染：为什么是万古霉素 血运：那根断掉的柱子 减压：他做不到的那件事 血糖：为什么住院反而更难控 截肢平面：为什么是小腿 做完手术，不等于治好了 第十二章 结局：一只脚和一双眼睛 2025 年 4 月，第一次站起来 摊位 那双袜子 他成了教材 剩下的那只脚 最后 第十三章 复盘：一条链子，和五个“本来可以” 那条链子 这个病为什么这么难被看见 如果家里有糖尿病人 三个“不” 最后 医学史：从一串葡萄，到一座城 1878 年，显微镜下的那串葡萄 1884 年，金色 1944 年，那个酶 1959 和 1961：两年 1950 年代，那堆“密西西比的泥” 1978 年，那层膜 2002 年，那面越来越薄的盾 中国的一个注脚 附录：教材依据与撰写口径  吴德明 张桂芳 吴晓 顾晓楠 陆敏 老赵","chapters":[{"id":"c01","title":"第一章 鱼鳞划的那一下","kind":"story"},{"id":"c02","title":"第二章 微观：一个细菌的装备清单","kind":"story"},{"id":"c03","title":"第三章 微观：一座城","kind":"story"},{"id":"c04","title":"第四章 微观：那把换掉的锁","kind":"story"},{"id":"c05","title":"第五章 宏观：不疼的那只脚","kind":"story"},{"id":"c06","title":"第六章 微观剧场：那根探针","kind":"story"},{"id":"c07","title":"第七章 四个人","kind":"story"},{"id":"c08","title":"第八章 心理：他为什么不肯住院","kind":"story"},{"id":"c09","title":"第九章 沟通：保命，还是保腿","kind":"story"},{"id":"c10","title":"第十章 诊断：一只脚要回答的四个问题","kind":"story"},{"id":"c11","title":"第十一章 治疗：四根柱子，和一根断掉的","kind":"story"},{"id":"c12","title":"第十二章 结局：一只脚和一双眼睛","kind":"story"},{"id":"c13","title":"第十三章 复盘：一条链子，和五个“本来可以”","kind":"story"},{"id":"c14","title":"医学史：从一串葡萄，到一座城","kind":"history"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":false,"kb":112},{"id":"doc-mic-06","course":"microbio","courseName":"医学微生物学","ord":6,"no":"第 6 篇","noShort":"","title":"那个不肯吃饭的孩子","subtitle":"一张饭桌，三代人，和一杯细菌","seriesTag":"第六篇　第十二章螺杆菌属和弯曲菌属 · 幽门螺杆菌","brief":"这一篇讲一个七岁的男孩不肯吃饭。 他瘦。他一顿饭要吃一个小时。他要看动画片才肯张嘴。他上午吃饼干，下午喝酸奶，晚上睡前还有一杯奶。 他从来没有真正饿过。 他妈妈不这么想。 他妈妈在","kw":"这一篇讲一个七岁的男孩不肯吃饭。 他瘦。他一顿饭要吃一个小时。他要看动画片才肯张嘴。他上午吃饼干，下午喝酸奶，晚上睡前还有一杯奶。 他从来没有真正饿过。 他妈妈不这么想。 他妈妈在家长群里看到三个字：幽门螺杆菌。 那三个字，让一个母亲在一夜之间找到了答案。 “原来是细菌。不是我没带好。” 于是她带孩子去查，查出来是阳性。她要求根除。 医生说：不用。 她说：为什么不用？ 这一篇，就是那个为什么不用。 而在她跟医生争这件事的同一段时间里，这个家里还有另一个人，胃也不舒服。 那个人，从来没有说过。 第一章 那张饭桌 一顿饭，六十分钟 那张时刻表 奶奶为什么追 冯燕的那张曲线 第二章 那个词 三月十六日，上午九点 那个吹气的检查 十一点四十，那张报告 那三个理由 第三章 微观：一棵会造雾的草 那片海 那几根鞭毛 那团氨云 那扇门，和那场打不完的架 第四章 那个不肯开药的人 那不叫没病 不开药的 如果一定要治，那么 走廊上 第五章 奶奶的三个月 有点不舒服 她为什么不说 那条松了的裤腰 三月二十五日到四月七日 第六章 那根管子 五月六日，厨房 那两张单子 五月七日，那根管子 五月十三日，那张纸 第七章 微观：那两个基因 为什么是她 第一层：菌不一样 第二层：人不一样 第三层：那口锅 第八章 十四天 两张报告，并排放 那块肉怎么拿掉 第一次十四天 那张桌子 第一次失败，第二次成功 第九章 那张桌子 中国的那一半人 嚼碎了喂 一张图：谁该治 除了吃药 第十章 一个孩子到底该不该查 指南上是怎么写的 为什么不长肉不算 那六天药，做了什么 一个医生的不作为 第十一章 三个月后的那碗饭 那张新时刻表 那七天 这不是饿孩子 奶奶的那碗 那张桌子 医学史：那一杯细菌 在很长一段时间里，胃是无菌的 1979 年，一张切片 1982 年，那第 34 片培养皿 1984 年，他自己喝下去 那十年，没有人信 一个模式 读完这一篇，你需要掌握的内容 这个菌是什么 它怎么在 pH 1.5 的胃里活下来 毒力基因 它会造成什么病 怎么查 谁该治（根除指征） 怎么治 怎么复查 儿童的特殊性 胃癌的报警症状 必记数字 五个误区 一句话 附录：教材依据与撰写口径  冯燕 焦糖 赵桂芝 焦磊 林医生 贾医生 沃伦和 Marshall","chapters":[{"id":"c01","title":"第一章 那张饭桌","kind":"story"},{"id":"c02","title":"第二章 那个词","kind":"story"},{"id":"c03","title":"第三章 微观：一棵会造雾的草","kind":"story"},{"id":"c04","title":"第四章 那个不肯开药的人","kind":"story"},{"id":"c05","title":"第五章 奶奶的三个月","kind":"story"},{"id":"c06","title":"第六章 那根管子","kind":"story"},{"id":"c07","title":"第七章 微观：那两个基因","kind":"story"},{"id":"c08","title":"第八章 十四天","kind":"story"},{"id":"c09","title":"第九章 那张桌子","kind":"story"},{"id":"c10","title":"第十章 一个孩子到底该不该查","kind":"story"},{"id":"c11","title":"第十一章 三个月后的那碗饭","kind":"story"},{"id":"c12","title":"医学史：那一杯细菌","kind":"history"},{"id":"c13","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":116},{"id":"doc-mic-07","course":"microbio","courseName":"医学微生物学","ord":7,"no":"第 7 篇","noShort":"","title":"霉雨季的那口气","subtitle":"一栋楼，两个租客，和两种住在空气里的东西","seriesTag":"第七篇　第三十七章主要病原性真菌 · 曲霉与隐球菌","brief":"H 市，老城区，一栋六层的旧楼。 一楼，两间出租屋，101 和 102。 六月的霉雨季，墙根开始返潮，墙纸上浮出一片一片灰绿色的斑点。 101 住着一个 58 岁的男人，糖尿病十年","kw":"H 市，老城区，一栋六层的旧楼。 一楼，两间出租屋，101 和 102。 六月的霉雨季，墙根开始返潮，墙纸上浮出一片一片灰绿色的斑点。 101 住着一个 58 岁的男人，糖尿病十年。 102 住着一个 26 岁的外卖骑手。 那一年夏天，两个人都病了。 一个咳了三个月，最后咯血两百毫升。 一个头痛了两个星期，被当成感冒治了两轮。 一个的病在肺里，一个的病在脑子里。 而它们的来源，是同一件事： 他们吸进去的，那口气。 第一章 那栋楼 一九九八年的楼 一〇一 一〇二 霉雨季 第二章 老周的咳嗽 六月十五日 七月八日，社区医院 七月十二日，那口血 那张 CT 第三章 微观：一根会分叉的丝 它不是细菌 那根丝 两三微米，意味着什么 它什么时候会赢 那口血的来路 第四章 小林的头痛 六月二十八日 七月八日，那两盒药 七月十五日，那次眼前一黑 那根手指 七月十六日，那管水 第五章 微观：一个穿斗篷的圆 那个圆 那件斗篷 它怎么进的脑 它不拆房子，它挤房子 那层黑 第六章 两张片子 老周的那张 小林的那张 影像看的是什么 第七章 为什么是他们 老周的条件 小林的条件 那栋楼 条件致病这四个字 第八章 那两套药 老周：伏立康唑 小林：两性霉素 B 为什么这么难 那六到十二个月 第九章 那口霉味 那栋楼，后来 那些霉，是怎么长的 能做什么 不必恐慌，但要当真 第十章 一年后的那个夏天 三月，复查 十月，那台手术之后 那栋楼，下一个霉雨季 那口气 医学史：一直待在后台的那一类 一八四二年，那个病例 那个没有药的时代 那三个制造真菌病人的技术 一九八〇年代，那场另一场流行 九〇年代，那些终于好用一点的药 二〇二二年，第一份名单 我们自己造的房子 读完这一篇，你需要掌握的内容 真菌的两个前提 曲霉（Aspergillus） 隐球菌（Cryptococcus） 两张脸：破坏型 vs 占位型 环境与预防 必记数字 五个误区 一句话 附录：教材依据与撰写口径  老周 小林 周嫂 徐医生 邹医生 李主任 楼上 601 的老陈","chapters":[{"id":"c01","title":"第一章 那栋楼","kind":"story"},{"id":"c02","title":"第二章 老周的咳嗽","kind":"story"},{"id":"c03","title":"第三章 微观：一根会分叉的丝","kind":"story"},{"id":"c04","title":"第四章 小林的头痛","kind":"story"},{"id":"c05","title":"第五章 微观：一个穿斗篷的圆","kind":"story"},{"id":"c06","title":"第六章 两张片子","kind":"story"},{"id":"c07","title":"第七章 为什么是他们","kind":"story"},{"id":"c08","title":"第八章 那两套药","kind":"story"},{"id":"c09","title":"第九章 那口霉味","kind":"story"},{"id":"c10","title":"第十章 一年后的那个夏天","kind":"story"},{"id":"c11","title":"医学史：一直待在后台的那一类","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":101},{"id":"doc-mic-08","course":"microbio","courseName":"医学微生物学","ord":8,"no":"第 8 篇","noShort":"","title":"看不见的那一半","subtitle":"三个人，三种时间，和一个可以提前做完的故事","seriesTag":"第八篇　第三十四章其他病毒 · HPV 与宫颈癌疫苗","brief":"2024 年 9 月，一个 42 岁的母亲，带着 13 岁的女儿，去社区卫生服务中心打了一针。 HPV 疫苗。 排队排了四十分钟。 女儿说疼，她说忍一下。 那天她做了一件很对的事。","kw":"2024 年 9 月，一个 42 岁的母亲，带着 13 岁的女儿，去社区卫生服务中心打了一针。 HPV 疫苗。 排队排了四十分钟。 女儿说疼，她说忍一下。 那天她做了一件很对的事。 一个月后，单位体检。 她自己的那张报告上，有一行字： HPV16 阳性；TCT：ASC-US。 她五年没做过筛查。 这一篇讲的，就是这两件事之间的距离。 她替女儿想到了十年以后。 她没有替自己想到今天。 第一章 十三岁的那一针 九月七日，上午 她查了三个月 那一针 回家的路上 第二章 她自己的那张单子 九月二十八日，体检 五年 十月八日，那两张报告 我没有乱来 第三章 微观：一个没有外衣的球 那个球 八个基因 它从哪儿进 它不杀细胞 第四章 那两个基因 p53：那个质检员 Rb：那道闸门 那两把剪刀 为什么 16 型最凶 第五章 那一次断裂 从感染，到癌 那一次断裂 E2 走了之后 一把小刷子，对着十年 第六章 看不见的那一半 三层看不见 八成 那些数字 另一半机会 第七章 她的那张报告 十月十五日，那台机器 十月二十二日，那张病理 十一月五日，LEEP 术后 第八章 外婆的那一年 何秀兰的那三个月 ⅡB 期 那四十五天 她那一代 第九章 三道防线 第一道：那个空壳 第二道：那把刷子 第三道：那把电刀 缺口 第十章 那些说法 周念的那个问题 四条 那些担心是真的 她算的那笔账 第十一章 二〇二九年 那四年 二〇二九年，那个十八岁的人 何秀兰 没有结局 医学史：从一本死亡登记，到一支疫苗 一八四二年，那个医生 那漫长的一百年 那个坚持的人 二〇〇八年的那个奖 那支疫苗的二十多年 二〇二〇年，那个目标 读完这一篇，你需要掌握的内容 病毒 E6 与 E7 整合 自然史 型别 所致疾病 筛查 癌前病变的处理 疫苗 必记数字 五个误区 一句话 附录：教材依据与撰写口径  周敏 周念 何秀英 何秀兰 陈医生 接种门诊的小刘","chapters":[{"id":"c01","title":"第一章 十三岁的那一针","kind":"story"},{"id":"c02","title":"第二章 她自己的那张单子","kind":"story"},{"id":"c03","title":"第三章 微观：一个没有外衣的球","kind":"story"},{"id":"c04","title":"第四章 那两个基因","kind":"story"},{"id":"c05","title":"第五章 那一次断裂","kind":"story"},{"id":"c06","title":"第六章 看不见的那一半","kind":"story"},{"id":"c07","title":"第七章 她的那张报告","kind":"story"},{"id":"c08","title":"第八章 外婆的那一年","kind":"story"},{"id":"c09","title":"第九章 三道防线","kind":"story"},{"id":"c10","title":"第十章 那些说法","kind":"story"},{"id":"c11","title":"第十一章 二〇二九年","kind":"story"},{"id":"c12","title":"医学史：从一本死亡登记，到一支疫苗","kind":"history"},{"id":"c13","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":101},{"id":"doc-mic-09","course":"microbio","courseName":"医学微生物学","ord":9,"no":"第 9 篇","noShort":"","title":"潜伏在神经节里","subtitle":"六十年，一条腰带，和一个疼了三年的人","seriesTag":"第九篇　第三十二章疱疹病毒 · HSV 潜伏与再激活","brief":"1962 年夏天，一个九岁的女孩出了一身水痘。 村里的孩子都在出。大人说，早出早好，出过就不得了。 她躺在凉席上，母亲用紫药水给她涂，涂得满脸满身都是紫点子。七天，痂掉了。 那件事","kw":"1962 年夏天，一个九岁的女孩出了一身水痘。 村里的孩子都在出。大人说，早出早好，出过就不得了。 她躺在凉席上，母亲用紫药水给她涂，涂得满脸满身都是紫点子。七天，痂掉了。 那件事，在她记忆里只占了一个夏天。 2021 年 3 月，她六十八岁。 右胸、右背，一条带子，开始疼。 三天后，那条带子上出了一串水疱。 医生看了一眼，说：带状疱疹。 她问：我怎么会得这个？ 医生说：你小时候得过水痘吧。 那一刻，1962 年那个夏天，回来了。 这一篇讲的，就是这中间的五十九年。 一个病毒，从她的皮肤进了她的神经，在脊椎旁边的一个黄豆大的东西里，住了五十九年。 它不说话，不复制，不被发现。 然后在某一天，它醒了。 第一章 那条腰带 三月二日，夜里三点 心内科，那三张正常的单子 三月五日，镜子里的那几个红点 皮肤科，第四天 第二章 一九六二年，那场水花 那个夏天 凑痘 七天 你小时候得过水痘吧 第三章 微观：一个只带三件行李的旅客 那两条血 逆着走 一个环，和一卷线 为什么一支军队找不到一个睡着的敌人 第四章 六十年后，那扇门开了 那几年 巡逻松了 醒了 为什么是这一条 第五章 七十二小时 那个窗口是怎么来的 那十天 那两周 痂掉了 第六章 疹子好了，疼没走 四月二十五日 那种疼 被改掉的生活 这个我治不了 第七章 微观：被烧过的那条线 那条线 那一场火 串线 为什么老年人更疼 第八章 那句你怎么还疼 一个周末的中午 为什么这句话那么疼 那个本子 医保卡 第九章 那些药 为什么不是止痛片 加巴喷丁：它不止痛，它让神经安静 阿米替林：一个抗抑郁药，怎么治疼 贴剂，和一柜子药 第十章 那根针 疼痛科 那根针是什么 她拖了两年 十一月十六日，上午十点 第十一章 一个五岁的孩子和一个三十四岁的女人 豆豆的嘴 第一次，和后面每一次 为什么差别这么大 两个答案，和一个疫苗 医学史：那条腰带的名字 两个字，两千多年 那个传说 一八七五年，那个接种实验 一八八八年，那个观察 一九五三年，那个培养瓶 一九七四年，那个男孩 一个名字 读完这一篇，你需要掌握的内容 病毒 潜伏感染 带状疱疹的发生过程 临床三大特征 特殊类型 治疗：那个 72 小时 疼痛的两个阶段 PHN 的用药逻辑 传染性与预防 鉴别（前驱期最容易被误诊） 必记数字 五个误区 一句话 附录：教材依据与撰写口径  朱桂英 李静 李伟 豆豆 何医生 郭医生 秦医生","chapters":[{"id":"c01","title":"第一章 那条腰带","kind":"story"},{"id":"c02","title":"第二章 一九六二年，那场水花","kind":"story"},{"id":"c03","title":"第三章 微观：一个只带三件行李的旅客","kind":"story"},{"id":"c04","title":"第四章 六十年后，那扇门开了","kind":"story"},{"id":"c05","title":"第五章 七十二小时","kind":"story"},{"id":"c06","title":"第六章 疹子好了，疼没走","kind":"story"},{"id":"c07","title":"第七章 微观：被烧过的那条线","kind":"story"},{"id":"c08","title":"第八章 那句你怎么还疼","kind":"story"},{"id":"c09","title":"第九章 那些药","kind":"story"},{"id":"c10","title":"第十章 那根针","kind":"story"},{"id":"c11","title":"第十一章 一个五岁的孩子和一个三十四岁的女人","kind":"story"},{"id":"c12","title":"医学史：那条腰带的名字","kind":"history"},{"id":"c13","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":114},{"id":"doc-mic-10","course":"microbio","courseName":"医学微生物学","ord":10,"no":"第 10 篇","noShort":"","title":"针尖上的那一滴","subtitle":"三十秒，二十八天，和六个月","seriesTag":"第十篇　第二十九章肝炎病毒 · 乙型肝炎","brief":"2024 年 3 月 11 日，夜里十一点四十。 一个二十六岁的护士，在拔一根留置针的时候，针头从病人手背上弹起来，扎进了她左手食指的指腹。 出血了。 她把手指放到水龙头下冲，然后","kw":"2024 年 3 月 11 日，夜里十一点四十。 一个二十六岁的护士，在拔一根留置针的时候，针头从病人手背上弹起来，扎进了她左手食指的指腹。 出血了。 她把手指放到水龙头下冲，然后做了一件几乎所有护士都会做的事： 她挤了挤。 这个动作，在最新的规范里，是不建议的。 然后她抬头，看了看那个病人。 四十二岁，男，货车司机。入院诊断：发热待查。 她不知道他有艾滋病。 而他，也不知道自己有。 这一篇讲的，就是那三十秒、二十八天，和六个月。 第一章 那根针 夜班，三十二床 二十三点四十 那三十秒 三十二床是谁 第二章 那张化验单 零点二十 抽血 那四个小时 早上八点半，那通电话 第三章 微观：一滴血里有多少 一微升 一毫升里有什么 三个数字 为什么乙肝最危险 第四章 那 28 天 九点四十，第一片 为什么是七十二小时 那二十八天 第九天，她想停 她没跟家里说 第五章 为什么乙肝比艾滋更危险 她那张抗体单 如果没有抗体 刘敏，二〇〇九年 她现在 第六章 微观：它是怎么进来的 它的样子 双钥匙 抄写，和插进去 七十二小时，抢的是什么 第七章 六个月 那张随访表 窗口期 四月九日，第一次 五月，六月 八月二十七日 第八章 那个病人 三月十三日，确证 他怎么会得 他问的那一句 他的治疗 第九章 为什么不能靠问 那个问题 标准预防 三件具体的事 我戴了手套 第十章 那根针后来 科室改了什么 她改了三个动作 她讲的那一课 二〇二五年三月 那个锐器盒 医学史：把每个人都当成可能的 那根针，是怎么来的 三次浪潮 第一例，医务人员 普遍预防：一个反直觉的决定 一九九〇年，那第一片药 一条最便宜的原则 读完这一篇，你需要掌握的内容 三种血源性病原体：风险对比 HBV（乙型肝炎病毒） HCV（丙型肝炎病毒） HIV（人类免疫缺陷病毒） 职业暴露的局部处理（五步） 随访检测 标准预防与锐器伤防护 必记数字 五个误区 一句话 附录：教材依据与撰写口径  苏晴 张姐 老陈 邹医生 蒋师傅 刘敏","chapters":[{"id":"c01","title":"第一章 那根针","kind":"story"},{"id":"c02","title":"第二章 那张化验单","kind":"story"},{"id":"c03","title":"第三章 微观：一滴血里有多少","kind":"story"},{"id":"c04","title":"第四章 那 28 天","kind":"story"},{"id":"c05","title":"第五章 为什么乙肝比艾滋更危险","kind":"story"},{"id":"c06","title":"第六章 微观：它是怎么进来的","kind":"story"},{"id":"c07","title":"第七章 六个月","kind":"story"},{"id":"c08","title":"第八章 那个病人","kind":"story"},{"id":"c09","title":"第九章 为什么不能靠问","kind":"story"},{"id":"c10","title":"第十章 那根针后来","kind":"story"},{"id":"c11","title":"医学史：把每个人都当成可能的","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":102},{"id":"doc-mic-11","course":"microbio","courseName":"医学微生物学","ord":11,"no":"第 11 篇","noShort":"","title":"那只没拴的狗","subtitle":"四十五天，和一支已经打完的疫苗","seriesTag":"第十一篇　第三十四章其他病毒 · 狂犬病","brief":"这一篇讲的不是“没打疫苗的人死了”。 这一篇讲的是一个打完了全部五针疫苗的孩子，还是死了。 五针，一针不少。第 0 天、第 3 天、第 7 天、第 14 天、第 28 天。 每一针","kw":"这一篇讲的不是“没打疫苗的人死了”。 这一篇讲的是一个打完了全部五针疫苗的孩子，还是死了。 五针，一针不少。第 0 天、第 3 天、第 7 天、第 14 天、第 28 天。 每一针都打进了他的三角肌。 每一次，他妈妈都骑着电动车，带他走十一公里。 而他还是死了。 这一篇要回答的，就是这个问题：为什么？ 答案里有一个东西叫狂犬病免疫球蛋白。 它一针一千多块。它按体重算。它必须打在伤口周围。 它不在那个卫生院的冰箱里。 第一章 那条没拴的狗 那条狗，已经不正常三天了 一个两厘米的牙印 李长顺做的三件事 第二章 一个牙印 为什么是手 那十五分钟 那张分级表 第三章 微观：一趟只往一个方向开的车 那颗子弹 那把钥匙 上车 那扇关不上的门 第四章 那几百块钱 药房里的那个空位 一笔账 果果 那个应该 第五章 三十九天 那个夏天 八月五日，那条狗不见了 八月十日，那块地方痒 那三次就诊 第六章 那杯水 八月十三日，早上七点 那不是怕 县医院，上午十点四十 泡沫嘴 他一直清醒 第七章 微观：那个粉红色的东西 八月十四日，市传染病医院 内基小体 为什么是呼吸停 八月十六日，凌晨三点四十分 那个做不到的方案 那个不恐水的人 第八章 十日 十日观察法，不是等十天 如果那条狗被关到七月十二日 那一针提前了 四个如果 第九章 数字背后 那条曲线 那条 70% 的线 为什么说它是可以消除的病 那 40% 那个被忽视 第十章 那根绳子，和那张纸 那根绳子 那张纸 疾控做了什么 一年以后 医生能做什么，不能做什么 第十一章 第二十九页 那个书包 八月十日那天，他还在写 九月一日，那节班会 那个举手的孩子 剩下的三十三页 医学史：那个九岁的男孩 一八八五年七月六日 在那之前，人们处理疯狗咬伤的办法 那些干了的脊髓 十三个夜晚 那一场争论 那个门房 一九〇三年，那个粉红色的东西 九月二十八日 读完这一篇，你需要掌握的内容 三道关 暴露分级 伤口处理（顺序不能错） 疫苗程序 免疫球蛋白 十日观察法 临床表现 内基小体与病理 必记数字 五个误区 一句话 附录：教材依据与撰写口径  周小满 周德全 李秀云 李长顺 王建平 陈主任 吴科长 果果 张蕾 巴斯德","chapters":[{"id":"c01","title":"第一章 那条没拴的狗","kind":"story"},{"id":"c02","title":"第二章 一个牙印","kind":"story"},{"id":"c03","title":"第三章 微观：一趟只往一个方向开的车","kind":"story"},{"id":"c04","title":"第四章 那几百块钱","kind":"story"},{"id":"c05","title":"第五章 三十九天","kind":"story"},{"id":"c06","title":"第六章 那杯水","kind":"story"},{"id":"c07","title":"第七章 微观：那个粉红色的东西","kind":"story"},{"id":"c08","title":"第八章 十日","kind":"story"},{"id":"c09","title":"第九章 数字背后","kind":"story"},{"id":"c10","title":"第十章 那根绳子，和那张纸","kind":"story"},{"id":"c11","title":"第十一章 第二十九页","kind":"story"},{"id":"c12","title":"医学史：那个九岁的男孩","kind":"history"},{"id":"c13","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":118},{"id":"doc-mic-12","course":"microbio","courseName":"医学微生物学","ord":12,"no":"第 12 篇","noShort":"","title":"一天抗生素，一年肠道","subtitle":"十天药，三次复发，和一勺别人的菌","seriesTag":"第十二篇　第三十九章人体微生物群与疾病 · 菌群失调与粪菌移植","brief":"2023 年 9 月，一个七十二岁的人，因为一颗牙，吃了十天抗生素。 那颗牙不疼了。 然后他开始拉肚子。 一天四次。五天。八次。十一次。 他以为是吃坏了东西。停了药，喝粥，吃蒙脱石","kw":"2023 年 9 月，一个七十二岁的人，因为一颗牙，吃了十天抗生素。 那颗牙不疼了。 然后他开始拉肚子。 一天四次。五天。八次。十一次。 他以为是吃坏了东西。停了药，喝粥，吃蒙脱石散。 没用。 第八天，他住进了医院。结肠镜下，他的结肠内壁上，长出了一片一片黄色的东西。 那叫假膜。 这个病的名字，叫艰难拟梭菌感染。 而它的起因，是那十天抗生素。 这一篇讲的，是一天抗生素，一年肠道这句话，到底是什么意思。 第一章 一颗牙 那颗牙，他忍了两个星期 那张处方 那十天 第九天，第一次 第二章 第十天 社区医院，那三张单子 那三个问题 那几个必须排掉的 九月二十日，那根管子和一片黄 第三章 微观：那个时间胶囊 一九三五年，那个名字 那个东西长什么样 时间胶囊 它怎么进城 第四章 那座城被拆了 一座城 克林霉素，拆了哪一段 空出来的位置 它发芽了 第六章 假膜 那间单间 多重 那三天 隔壁那张床，和一个三十岁的人 第七章 停、补、杀 第一件事，是把药停了 第二件事，是补 第三件事，是杀 那个被护士拦下的袋子 第八章 复发 十月一日，出院 十月二十日，又来了 为什么又回来了 第二个疗程 第九章 一勺 那个词 为什么是粪 那个十六岁的男孩 十一月二十八日，上午 第三天 第十章 那瓶免洗洗手液 小何的本子 那瓶免洗洗手液，为什么不够 医院里的那几件事 最难的那件事 第十一章 一年 二〇二四年一月 三月，那次感冒 九月，一年 那句话 医学史：一碗黄龙汤 一千七百年前，那一碗 它有一个名字 一九五八年，那四例 一九七八年，那条因果 二〇〇三年，那个更狠的株 二〇一三年，那篇文章 一条被绕回来的路 读完这一篇，你需要掌握的内容 这个菌 为什么它难对付：芽胞 发病机制 三个毒素 临床 诊断 治疗 复发 粪菌移植（FMT） 院感与预防 必记数字 五个误区 一句话 附录：教材依据与撰写口径  宋志远 周慧兰 宋宁 虎子 刘医生 冯医生 小何 李悦","chapters":[{"id":"c01","title":"第一章 一颗牙","kind":"story"},{"id":"c02","title":"第二章 第十天","kind":"story"},{"id":"c03","title":"第三章 微观：那个时间胶囊","kind":"story"},{"id":"c04","title":"第四章 那座城被拆了","kind":"story"},{"id":"c05","title":"第六章 假膜","kind":"story"},{"id":"c06","title":"第七章 停、补、杀","kind":"story"},{"id":"c07","title":"第八章 复发","kind":"story"},{"id":"c08","title":"第九章 一勺","kind":"story"},{"id":"c09","title":"第十章 那瓶免洗洗手液","kind":"story"},{"id":"c10","title":"第十一章 一年","kind":"story"},{"id":"c11","title":"医学史：一碗黄龙汤","kind":"history"},{"id":"c12","title":"读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":103},{"id":"doc-phy-01","course":"physiology","courseName":"生理学","ord":1,"no":"第 1 篇","noShort":"","title":"一口气的距离","subtitle":"一个四十年的烟，一条越走越短的走廊","seriesTag":"第一篇　第五章呼吸 · 气道阻力与 V/Q 错配","brief":"这一篇讲一口气能走多远。 微观是：气道阻力。 一根管子的阻力，和半径的四次方成反比。 半径缩小一半，阻力变成十六倍。 —— 慢支，是气道变窄；肺气肿，是“弹性回缩力”消失，呼气时气","kw":"这一篇讲一口气能走多远。 微观是：气道阻力。 一根管子的阻力，和半径的四次方成反比。 半径缩小一半，阻力变成十六倍。 —— 慢支，是气道变窄；肺气肿，是“弹性回缩力”消失，呼气时气道被压瘪。 两个加在一起，呼气就出不去。 气憋在肺里，肺“越撑越大”，膈肌“越压越平”。 于是，你吸得进，呼不出。 宏观是：周德福，68 岁，退休公交司机。 抽烟四十年，每天一包半。 二十年前开始咳嗽，十年前开始气短。 他能走的距离，一年比一年短。 五百米、三百米、两百米、一百米。 最后，是“从床到厕所”。 第一章 二百米 那个距离 “我就是喘” 那包烟 那次感冒 他说的第一句话 第二章 微观：一根被堵、又被撑的管子 四次方 两种病，一个名字 那个“弹性回缩力” 等压点：那个塌陷 肺越撑越大 内源性PEEP 第三章 微观：V 和 Q 的错配 两个字母 两种错配 为什么低氧难纠，而CO₂相对好纠 慢性 CO₂ 潴留：身体的妥协 那个被误解了几十年的说法 氧解离曲线 肺性脑病 第四章 微观剧场：七十二小时 T = 0：一场感冒 T + 12 小时：气道肿了 T + 24 小时：呼吸肌疲劳 T + 48 小时：那个夜里 T + 54 小时：无创失败 第五章 宏观：二十年 那条公交线路 戒烟三次 家庭氧疗 老孙 他的世界是怎么变小的 那张肺功能 那句我不插管的来历 第六章 四个人，一口气 周德福：我不是不想活 周小云：我不是不孝 周小海：我不在场，所以我更怕 李秀珍：我也是个病人 钱主任的回答 第七章 心理：硬气的人，不会说我怕 “我不求人” 不愿出门 抑郁，那个被当成正常的东西 那个阳台 控制感 那张纸 他为什么改了主意 第八章 沟通：那张同意书 会议室的四个人 钱主任的三句话 姐弟 母亲的那个问题 那个被忽略的人 那个眨眼 那张纸 签字 预立医疗照护计划 第九章 诊断：一口气的分数 肺功能 分级 血气 影像 鉴别：三个像但不是 那个被漏掉的细节 第十章 治疗：从吸氧到插管 稳定期：五件事 急性加重：三步 有创通气：那不是失败 脱机：那九天 出院：一张长期处方 第十一章 结局：三百米 出院那天 第一周 戒烟 三百米 中考 父子 女儿的那个小组 老孙 那句谢谢 写在最后 第十二章 复盘：一口气的物理 全过程时间轴 生理学：五个必须记住的点 临床：四个关键决策 心理：三件事 沟通：预立医疗照护计划 给医学生的七条 给一个 COPD 病人和家属 医学史：从听诊器到家庭氧疗 最后一段 附录：教材依据与撰写口径  周德福 李秀珍 周小云 周小海 杨帆 钱伟 赵国强 老孙","chapters":[{"id":"c01","title":"第一章 二百米","kind":"story"},{"id":"c02","title":"第二章 微观：一根被堵、又被撑的管子","kind":"story"},{"id":"c03","title":"第三章 微观：V 和 Q 的错配","kind":"story"},{"id":"c04","title":"第四章 微观剧场：七十二小时","kind":"story"},{"id":"c05","title":"第五章 宏观：二十年","kind":"story"},{"id":"c06","title":"第六章 四个人，一口气","kind":"story"},{"id":"c07","title":"第七章 心理：硬气的人，不会说我怕","kind":"story"},{"id":"c08","title":"第八章 沟通：那张同意书","kind":"story"},{"id":"c09","title":"第九章 诊断：一口气的分数","kind":"story"},{"id":"c10","title":"第十章 治疗：从吸氧到插管","kind":"story"},{"id":"c11","title":"第十一章 结局：三百米","kind":"story"},{"id":"c12","title":"第十二章 复盘：一口气的物理","kind":"story"},{"id":"c13","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":13,"hasChecklist":false,"kb":86},{"id":"doc-phy-02","course":"physiology","courseName":"生理学","ord":2,"no":"第 2 篇","noShort":"","title":"一场没有停电的短路","subtitle":"一个电工，和他脑子里的那三十七秒","seriesTag":"第二篇　第二章细胞的基本功能 · 神经元电活动与癫痫","brief":"这一篇讲两个开关。 微观是：你的脑子里，有一千多亿个神经元。 —— 每一个，都在“开”和“关”之间跳。 —— 有的在喊“来”，有的在喊“停”。 —— 你所有的想法、动作、记忆，都是","kw":"这一篇讲两个开关。 微观是：你的脑子里，有一千多亿个神经元。 —— 每一个，都在“开”和“关”之间跳。 —— 有的在喊“来”，有的在喊“停”。 —— 你所有的想法、动作、记忆，都是这两句话的算术。 —— 而这个算术，一旦算错一次—— —— 就会“短路”。 宏观是：谢明，34 岁，装修电工。 六月十七号下午三点，他在一间没装空调的毛坯房里，从人字梯上掉了下来。 —— 三十七秒。 —— 工友说，他“抽”了。 —— 送到医院，他醒了，能说话，能走路，能自己算账。 —— 医生说“再观察一下”。 —— 他自己说“中暑”。 —— 所有人都觉得：没事了。 第一章 六月十七日，下午三点 那一下“怪味” 三十七秒 掐人中，塞筷子 醒了 急诊那三个小时 晚上 第二章 微观：一个神经元在想什么 一根线，一千亿根 那个“−70” 那一下“全或无” 电，不能自己跨过那道缝 第三章 微观：那两个开关 一万个“投票” “来”：钠进来 “停”：氯进来 那个“平衡”，不是“五五开” 那个“算术”的比喻 第四章 微观：短路 什么叫“同步” 雪崩 三条刹车 那个“骗人”的地方 第五章 微观：为什么发完就好了 那三分钟的“空白” Todd 麻痹 那个“没停电” 那个“三十七秒”的意义 第六章 微观剧场：那间脑电图室 那个帽子 那个“α” 睁眼、闭眼 闪光 那一下棘波 那行字 第七章 五个人 谢明：我就是累的 刘芳：你别抱孩子了 陈志强：我掐了人中，还塞了筷子 谢国平：别去医院丢人 吴岚：我不问“你有没有病”，我问“你怕什么” 第八章 心理：那个不能说出口的词 羊癫疯 儿子的三米 驾驶证 遗传 藏 第九章 诊断：一次发作，不等于癫痫 那个定义 先排掉“不是癫痫”的 分类 磁共振 那份诊断 第十章 治疗：那三种“刹车” 第一种：按住钠通道 第二种：加强 GABA 第三种：堵住 T 型钙通道 为什么不能突然停 血药浓度 那三年 第十一章 结局：三年 第一年 那次漏服 儿子的三米 驾照 停药？ 三年后 第十二章 沟通：怎么告诉一个人，你要吃三年药 那句最难说的话 为什么“三年”难 怎么讲“短路” 老陈问的那个问题 那句“我还能干活吗” 第十三章 复盘：三个“本来可以” 本来可以：第一次就查 本来可以：不塞那根筷子 本来可以：不“藏” 一个“数” 一个“不对劲” 第十四章 这个人为什么这样 谢明：我以为是累的 陈志强：我掐了人中，还塞了筷子 谢国平：我干了三十年，没见过这种事 第十五章 读完这篇故事，你需要掌握的内容 一个神经元怎么“算”（★ 必背） 两个开关（★ 必背） 癫痫的机制（★ 必背） 临床（★ 临床必背） 三个“容易记错”的点 医学史：四个人，和一台不会疼的机器 一　公元前 400 年：它不是“神”的 二　1873 年：一个人，从“抽”推到了“电” 三　1924 年：第一次“看见”脑子的电 四　1938 年：第一个“不让人睡着”的药 附录：教材依据与撰写口径 一　教材依据（有原文出处） 二　教材外通行标准（已标注，非教材原文） 三　人物与情节说明 四　一句话 谢明 刘芳 谢国平 陈志强 吴岚 张宇 谢小满","chapters":[{"id":"c01","title":"第一章 六月十七日，下午三点","kind":"story"},{"id":"c02","title":"第二章 微观：一个神经元在想什么","kind":"story"},{"id":"c03","title":"第三章 微观：那两个开关","kind":"story"},{"id":"c04","title":"第四章 微观：短路","kind":"story"},{"id":"c05","title":"第五章 微观：为什么发完就好了","kind":"story"},{"id":"c06","title":"第六章 微观剧场：那间脑电图室","kind":"story"},{"id":"c07","title":"第七章 五个人","kind":"story"},{"id":"c08","title":"第八章 心理：那个不能说出口的词","kind":"story"},{"id":"c09","title":"第九章 诊断：一次发作，不等于癫痫","kind":"story"},{"id":"c10","title":"第十章 治疗：那三种“刹车”","kind":"story"},{"id":"c11","title":"第十一章 结局：三年","kind":"story"},{"id":"c12","title":"第十二章 沟通：怎么告诉一个人，你要吃三年药","kind":"story"},{"id":"c13","title":"第十三章 复盘：三个“本来可以”","kind":"story"},{"id":"c14","title":"第十四章 这个人为什么这样","kind":"story"},{"id":"c15","title":"第十五章 读完这篇故事，你需要掌握的内容","kind":"checklist"},{"id":"c16","title":"医学史：四个人，和一台不会疼的机器","kind":"history"},{"id":"c17","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":17,"hasChecklist":true,"kb":140},{"id":"doc-phy-03","course":"physiology","courseName":"生理学","ord":3,"no":"第 3 篇","noShort":"","title":"一张纸上的心跳","subtitle":"一个夜班，两台泵，和一条只能单向走的路","seriesTag":"第三篇　第四章血液循环 · 心肌电生理与心动周期","brief":"这一篇讲电，怎么变成血。 微观是：一颗心肌细胞的电位，和它走过的那五个阶段。 静息时，它里面是负的，负 90 毫伏。 有人敲门，钠离子冲进来，它在 1 到 2 毫秒内翻到正 30。","kw":"这一篇讲电，怎么变成血。 微观是：一颗心肌细胞的电位，和它走过的那五个阶段。 静息时，它里面是负的，负 90 毫伏。 有人敲门，钠离子冲进来，它在 1 到 2 毫秒内翻到正 30。 然后钾出去，钙进来，两者在 0 毫伏附近拉锯一百多毫秒——这就是那个“平台”。 —— 这个平台，是心脏最聪明的一处设计。 —— 它让心肌在收缩的时候，没法被第二次兴奋。 —— 所以心脏不会抽筋。 宏观是：一个夜班。 林越，26 岁，内科规培第一年，生理学考了 61 分。 凌晨两点十七分，一个 58 岁的修车师傅被扶进急诊，心率 186。 —— 她要在十分钟里，看懂一张纸。 第一章 凌晨两点十七分 那张纸 她看见的东西 那三秒 邱明远来了 第二章 微观：一根电线 先把它当电线 静息：里面是负的 那五个阶段 那个平台，是防抽筋的 两种心肌细胞 第三章 微观：谁在打拍子 那个最快的 抢先占领 那个“压抑” 那 186 次是怎么来的 .1　那个圈 .2　为什么是“突发突止” 第四章 微观：那条最窄的路 那条路线 那个 0.15 秒 浦肯野：那个快到不讲理的 PR 间期 第五章 微观：心脏为什么不能一直抽 三个期 那个“提前的一跳” 宽的和窄的 那个“全或无” 第六章 微观剧场：一张纸上的一个心动周期 那三个波 电之后，是机械 七个时相 那两个声音 一张纸，和一次收缩 第七章 微观：那台泵的四个旋钮 那三个数 旋钮一：前负荷 旋钮二：后负荷 旋钮三：收缩能力 旋钮四：心率 第八章 宏观：修车摊的三十年 那个血压，是怎么形成的 那四个数字 谁影响谁 那个不吃药的人 那个调节系统 第九章 五个人 林越：我什么都不会 瞿建华：我不吃药 宋玉兰：我活够了 邱明远：先看间距 方姐：那个半夜推机器的人 第十章 心理：三种“我不怕” 林越的怕，是“我不配” 瞿建华的怕，是“我怕它不停” 宋玉兰的怕，是“我怕拖累” 第十一章 那五张图 读图的五步 什么叫“窦性心律” 第一张图：瞿建华 第二张图：宋玉兰 三组对照，一起记 补一张：房颤 第十二章 那三分钟 02:48，先试“迷走” 那支腺苷 那句“像有人把我放下来了” 那张药单 03:40，另一张床 那个“备用发电机” 三个月后 第十三章 结局：早上七点 交班 宋玉兰出院 瞿建华 那本笔记 第十四章 复盘：那张纸背后的三层 三层 为什么能推断 三个问题 医学的边界 第十五章 读完这篇故事，你需要掌握的内容 一句话总纲 ★ 心肌的电活动（必背） 心室肌动作电位五个时相 ★ 快反应 vs 慢反应 ★ 心肌四大特性（必背）★ 心电图正常值（必背）★ 读图五步（必须会）★ 四种心律，一张表分清（明天必考）★ 心动周期七个时相（必背）★ 泵功能的四个数（必背）★ 影响心输出量的四个旋钮 ★ 动脉血压（必背）★ 调节框架（背结构就够） 最容易错的五个点（考前再看一遍） 明天上课前，记住这三句 医学史：从一根弦，到一台发电机 1887 年，那个把心脏接到仪器上的人 1903 年，那根弦 那几块“零件”的发现 1958 年，那台只工作了几个小时的机器 一份资料的注脚 附录：教材依据与撰写口径  林越 邱明远 瞿建华 宋玉兰 方姐","chapters":[{"id":"c01","title":"第一章 凌晨两点十七分","kind":"story"},{"id":"c02","title":"第二章 微观：一根电线","kind":"story"},{"id":"c03","title":"第三章 微观：谁在打拍子","kind":"story"},{"id":"c04","title":"第四章 微观：那条最窄的路","kind":"story"},{"id":"c05","title":"第五章 微观：心脏为什么不能一直抽","kind":"story"},{"id":"c06","title":"第六章 微观剧场：一张纸上的一个心动周期","kind":"story"},{"id":"c07","title":"第七章 微观：那台泵的四个旋钮","kind":"story"},{"id":"c08","title":"第八章 宏观：修车摊的三十年","kind":"story"},{"id":"c09","title":"第九章 五个人","kind":"story"},{"id":"c10","title":"第十章 心理：三种“我不怕”","kind":"story"},{"id":"c11","title":"第十一章 那五张图","kind":"story"},{"id":"c12","title":"第十二章 那三分钟","kind":"story"},{"id":"c13","title":"第十三章 结局：早上七点","kind":"story"},{"id":"c14","title":"第十四章 复盘：那张纸背后的三层","kind":"story"},{"id":"c15","title":"第十五章 读完这篇故事，你需要掌握的内容","kind":"checklist"},{"id":"c16","title":"医学史：从一根弦，到一台发电机","kind":"history"},{"id":"c17","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":17,"hasChecklist":true,"kb":115},{"id":"doc-phy-04","course":"physiology","courseName":"生理学","ord":4,"no":"第 4 篇","noShort":"","title":"一把好刀","subtitle":"一个厨师，和他的三百万倍","seriesTag":"第四篇　第六章消化和吸收 · 胃酸与质子泵","brief":"这一篇讲一把刀，和它的鞘。 微观是：一个泵，能把氢离子浓到血浆的三百万倍。 你的胃里，pH 能低到 1。 而你的血，pH 是 7.4。 —— 中间隔了三百万倍。 —— 这个浓度差，","kw":"这一篇讲一把刀，和它的鞘。 微观是：一个泵，能把氢离子浓到血浆的三百万倍。 你的胃里，pH 能低到 1。 而你的血，pH 是 7.4。 —— 中间隔了三百万倍。 —— 这个浓度差，是靠一个泵，一个一个氢离子“扛”上去的。 —— 它叫质子泵。 —— 它烧的是 ATP。 宏观是：陶建国，56 岁，工地食堂厨师。 他每天炒两百个人的菜，尝几十次咸淡。 他的上腹，痛了两年。 —— 饿的时候痛，吃点东西就好。 —— 他以为是“胃寒”。 —— 他买了两年奥美拉唑，吃了就好，停了就犯。 —— 直到那天凌晨，他痛得在地上打滚。 第一章 凌晨三点那口酸水 他是被“烧”醒的 那半包饼干 第二章 微观：三百万倍 那个数 胃液里有什么 那台泵 那台泵有多贵 那把刀和那层鞘 那把刀什么时候会伤到自己 第三章 微观：三把钥匙，一把锁 谁在命令那个泵 那个“一把锁” .1　第一种：堵一把钥匙 .2　第二种：堵那把锁 那个“为什么” 第四章 微观：那层鞘是怎么破的 第一种破法：幽门螺杆菌 第二种破法：止痛药 第三种破法：烟和酒 那三条路，在他身上交叉了 第五章 微观：为什么“饿的时候最疼” 那个规律 .1　十二指肠溃疡：为什么饿了痛 .2　为什么半夜痛 那个“压下去一半” 那条线 第六章 微观剧场：那口尝了几十次的菜 凌晨四点 那三十口 他为什么不吃 那个实验 第七章 五个人 陶建国：我这胃，铁打的 刘玉兰：你去查查 陶小军：签字的那个 程立平：那个用比喻的人 老陈：另一个结局 第八章 心理：三个“我以为” 第一个：“铁打的” 第二个：“一吃就好” 第三个：“插管子” 那句“我不该说没事” 第九章 沟通：那把刀，和那层鞘 那场谈话 那个“套”破了 那个细菌 那个“四种药，十四天” 那句“我不能不喝” 第十章 诊断：那根管子和那口气 胃镜，为什么是“金标准” 良性还是恶性 那口气 立位腹平片 那份完整的记录 第十一章 治疗：把刀变钝，把鞘补上 第一件事：把那台泵关掉 第二件事：把那个细菌杀了 第三件事：把那层鞘补上 手术台上 第十二章 结局：那碗他自己吃的饭 出院 那十四天 他换了个活儿 老陈 一年后 食堂 第十三章 复盘：两年，和那半毫米 那条链子 为什么一个溃疡能拖两年 三个“不” 最后 第十四章 这个人为什么这样 陶建国：那个说“我这胃铁打的”的人 刘玉兰：那个劝了两年的人 程立平：那个用比喻的医生 这一篇的共同点 第十五章 读完这篇故事，你需要掌握的内容 一句话总纲 ★ 胃液的四样东西（必背）★ 盐酸是怎么分泌的（必背）★ 胃液分泌的调节（必背）★ 抑制胃酸的因素（必背）★ 胃黏膜的防御（必背）★ 鞘是怎么破的（必背）★ 消化性溃疡的临床（必背）★ 胃的运动与排空（必背）★ 胰液与胆汁（必背）★ 五个最容易错的点 三句口诀 医学史：一个洞，和一个喝细菌的人 1822 年，那个胃上的洞 那九年 1904 年，那条假饲的狗 1910 年，那六个字 1972 年，那把“钥匙” 1982 年，那个喝细菌的人 一场观念的更替 附录：教材依据与撰写口径  陶建国 刘玉兰 陶小军 程立平 老马 老陈","chapters":[{"id":"c01","title":"第一章 凌晨三点那口酸水","kind":"story"},{"id":"c02","title":"第二章 微观：三百万倍","kind":"story"},{"id":"c03","title":"第三章 微观：三把钥匙，一把锁","kind":"story"},{"id":"c04","title":"第四章 微观：那层鞘是怎么破的","kind":"story"},{"id":"c05","title":"第五章 微观：为什么“饿的时候最疼”","kind":"story"},{"id":"c06","title":"第六章 微观剧场：那口尝了几十次的菜","kind":"story"},{"id":"c07","title":"第七章 五个人","kind":"story"},{"id":"c08","title":"第八章 心理：三个“我以为”","kind":"story"},{"id":"c09","title":"第九章 沟通：那把刀，和那层鞘","kind":"story"},{"id":"c10","title":"第十章 诊断：那根管子和那口气","kind":"story"},{"id":"c11","title":"第十一章 治疗：把刀变钝，把鞘补上","kind":"story"},{"id":"c12","title":"第十二章 结局：那碗他自己吃的饭","kind":"story"},{"id":"c13","title":"第十三章 复盘：两年，和那半毫米","kind":"story"},{"id":"c14","title":"第十四章 这个人为什么这样","kind":"story"},{"id":"c15","title":"第十五章 读完这篇故事，你需要掌握的内容","kind":"checklist"},{"id":"c16","title":"医学史：一个洞，和一个喝细菌的人","kind":"history"},{"id":"c17","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":17,"hasChecklist":true,"kb":100},{"id":"doc-phy-05","course":"physiology","courseName":"生理学","ord":5,"no":"第 5 篇","noShort":"","title":"三十九度五","subtitle":"一个钢筋工的中午，与一台失灵的恒温器","seriesTag":"第五篇　第七章能量代谢与体温 · 调定点与散热","brief":"这一篇讲四个小时。 微观是：体温调节。 人的核心温度，被下丘脑的调定点锁在 37℃ 左右。 产热：基础代谢 + 肌肉活动。 散热：辐射、传导、对流、蒸发。 —— 前三样，靠温差。环","kw":"这一篇讲四个小时。 微观是：体温调节。 人的核心温度，被下丘脑的调定点锁在 37℃ 左右。 产热：基础代谢 + 肌肉活动。 散热：辐射、传导、对流、蒸发。 —— 前三样，靠温差。环境温度一旦接近或超过皮肤温度（约 35℃），辐射和对流就失效，只剩蒸发。 而蒸发的效率，取决于湿度。 湿度 65% 以上，汗出得来，蒸不掉。 —— 于是，产热还在，散热没了。 核心温度开始往上走。 走到 40℃，是热衰竭。 走到 41℃，是热射病。 41℃ 以上的蛋白，会变性。 宏观是：陈建军，52 岁，钢筋工。 7 月 15 日，39.5℃，湿度 65%。 他从早上七点干到十一点四十。 他喝了水。 他没补盐。 他没停。 第一章 十一点四十 那天早上 九点半 十点四十 藿香正气水 十一点十分 十一点四十 救护车上 第二章 微观：一台 37 度的恒温器 那个设定值 产热：两个来源 散热：四条路 蒸发：那个被湿度掐住的通道 脱水：那个恶性循环 为什么不出汗了 41℃ 之后 凝血：那场乱刀 肌肉与肾 脑：那个最脆弱的地方 为什么退烧药没用 第四章 微观剧场：黄金三十分钟 现场：十二点零八分 冰袋 救护车：十二点零二分 急诊：十二点十分 降温的“三十分钟” 那些不能做的 第一个夜里 第九天：他醒了 第五章 宏观：四个人的中午 老赵：我劝了，但没坚持 小吴：我说了，但没人听 黄志强：我也怕 陈建军：我干了三十年 四个人的不得不 第六章 心理：他为什么不停 “我干了三十年” “男人不能说不行” 钱 那个无汗期的欺骗 那个“藿香正气水” 他后来的一句话 第七章 沟通：谁该说那句停 那个电话 儿子 ICU 谈话 包工头的那句话 那句“我们也有责任” 那次工地培训 为什么宣教无效 第八章 诊断：41.2 度 诊断标准 两个亚型 那个被低估的体温 鉴别 实验室：那张全身地图 第九章 治疗：三十五分钟 降温的终点 降温的四种手段 补液 器官支持 康复：那个最慢的部分 一句“不能上架子” 第十章 医学史：从日射到热射 古代：太阳的箭 1743 年，北京 19 世纪：铁路与矿井 20 世纪：军队的研究 2003：欧洲热浪 2022：中国共识 一个词的重量 第十一章 结局：第二个夏天 赔偿 他不能再上架子 康复 儿子 工地变了 那个中午 第十二章 复盘：一个中午的物理 全过程时间轴 生理学：五个必须记住的点 病理生理：四个环节 诊断与治疗：三个要点 心理与沟通：三件事 给医学生的七条 给工友和家属 医学史 最后一段 附录：教材依据与撰写口径  陈建军 黄志强 老赵 小吴 王秀兰 陈浩 刘建国 小周","chapters":[{"id":"c01","title":"第一章 十一点四十","kind":"story"},{"id":"c02","title":"第二章 微观：一台 37 度的恒温器","kind":"story"},{"id":"c03","title":"第四章 微观剧场：黄金三十分钟","kind":"story"},{"id":"c04","title":"第五章 宏观：四个人的中午","kind":"story"},{"id":"c05","title":"第六章 心理：他为什么不停","kind":"story"},{"id":"c06","title":"第七章 沟通：谁该说那句停","kind":"story"},{"id":"c07","title":"第八章 诊断：41.2 度","kind":"story"},{"id":"c08","title":"第九章 治疗：三十五分钟","kind":"story"},{"id":"c09","title":"第十章 医学史：从日射到热射","kind":"story"},{"id":"c10","title":"第十一章 结局：第二个夏天","kind":"story"},{"id":"c11","title":"第十二章 复盘：一个中午的物理","kind":"story"},{"id":"c12","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":12,"hasChecklist":false,"kb":77},{"id":"doc-phy-06","course":"physiology","courseName":"生理学","ord":6,"no":"第 6 篇","noShort":"","title":"半夜三点的鬼压床","subtitle":"一个考研的人，和他的电池","seriesTag":"第六篇　第二章细胞的基本功能 · 静息电位与兴奋性","brief":"这一篇讲一个细胞，怎么决定“要不要动”。 微观是：静息电位，和它到阈电位的那段距离。 一个骨骼肌细胞，安静的时候，里面是负 90 毫伏。 它要动，得先有人把它推到负 55 毫伏。 ","kw":"这一篇讲一个细胞，怎么决定“要不要动”。 微观是：静息电位，和它到阈电位的那段距离。 一个骨骼肌细胞，安静的时候，里面是负 90 毫伏。 它要动，得先有人把它推到负 55 毫伏。 —— 中间那 35 毫伏，就是“兴奋性”。 —— 距离越近，越容易动。 —— 距离越远，越难动。 —— 而这段距离，是可以用“血里的钾”来调的。 宏观是：罗子健，24 岁，考研二战，一个人租房。 凌晨三点零七分，他醒了。 —— 他睁得开眼，能转眼睛，能听见自己的呼吸。 —— 但他动不了。 —— 一根手指都动不了。 —— 他第一个念头是：鬼压床。 —— 而这一次，不是。 第一章 三点零七分 他醒了 鬼压床 二十分钟 那一下 那个撞开门的人 第二章 微观：那块电池 先看一个数 这个“负”是怎么来的 那块电池的比喻 那个信号，要够大 全或无 那一下“过线”之后 第三章 微观：电池为什么会变“太负” 那个数 钾少了，电池会怎样 瘫，是从哪儿开始的 钾去哪了 .1　那个“搬家公司” 那顿火锅 第四章 微观：那颗还在跳的心 一个反常识的事实 复极被拖慢了 所以急诊医生怕的不是“不能动” 那张图上的四个变化 那个“监护仪” 第五章 微观：那台泵 98% 的钾，不在血里 那个 3 和 2 它有多费钱 那台泵，也是“搬运工” 那个和低钾有关的药 一句话 第六章 微观：从神经到肌肉的那一段 信号不是“跳”过去的 换车的三步 局部电位，和动作电位不是一回事 那个用处 第七章 宏观：一个月，九斤 那些被他“解释掉”的东西 那六句话 那三张单子 为什么是他 第八章 四个人 罗子健：我怕考不上 陈美娟：那些六十秒的语音 小周：撞门的人 范卫国：先看钾 第九章 心理：那间十二平米的房间 一个人住 报喜不报忧 “等考完再说” 那句“我不怪你” 第十章 诊断：一个“突然瘫”的年轻人 先排掉那四个 那三步 那个“治疗性诊断” 一份完整的诊断 第十一章 治疗：补钾为什么不能快 那条“慢”的规矩 那笔算不清的账 那三样药 那几条“不能做” 第十二章 结局：那场考试 12 月 20 日 成绩 后来的事 他母亲 一年后 第十三章 复盘：那道 35 毫伏的坎 那条链子 为什么这个病容易被漏 三个“不是” 最后 第十四章 读完这篇故事，你需要掌握的内容 一句话总纲 ★ 静息电位（必背）★ 动作电位（必背）★ 局部电位（必背）★ 兴奋性：那道距离（必背）★ 动作电位的传导（必背）★ 神经—骨骼肌接头（必背）★ 兴奋—收缩耦联（必背）★ 物质转运（顺带复习，第二章第一节） 信号转导（顺带复习，第二章第二节） 六个最容易错的点 三句口诀 医学史：从一块膜，到一个方程 1902 年，一个猜想 那只乌贼 1952 年，那五篇论文 1957 年，那台泵 1953 年，那个“鬼压床”的解释 那张卡片 附录：教材依据与撰写口径  罗子健 陈美娟 小周 范卫国 许青","chapters":[{"id":"c01","title":"第一章 三点零七分","kind":"story"},{"id":"c02","title":"第二章 微观：那块电池","kind":"story"},{"id":"c03","title":"第三章 微观：电池为什么会变“太负”","kind":"story"},{"id":"c04","title":"第四章 微观：那颗还在跳的心","kind":"story"},{"id":"c05","title":"第五章 微观：那台泵","kind":"story"},{"id":"c06","title":"第六章 微观：从神经到肌肉的那一段","kind":"story"},{"id":"c07","title":"第七章 宏观：一个月，九斤","kind":"story"},{"id":"c08","title":"第八章 四个人","kind":"story"},{"id":"c09","title":"第九章 心理：那间十二平米的房间","kind":"story"},{"id":"c10","title":"第十章 诊断：一个“突然瘫”的年轻人","kind":"story"},{"id":"c11","title":"第十一章 治疗：补钾为什么不能快","kind":"story"},{"id":"c12","title":"第十二章 结局：那场考试","kind":"story"},{"id":"c13","title":"第十三章 复盘：那道 35 毫伏的坎","kind":"story"},{"id":"c14","title":"第十四章 读完这篇故事，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"医学史：从一块膜，到一个方程","kind":"history"},{"id":"c16","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":16,"hasChecklist":true,"kb":99},{"id":"doc-phy-07","course":"physiology","courseName":"生理学","ord":7,"no":"第 7 篇","noShort":"","title":"快进的人生","subtitle":"一个瘦了十二斤的老人，和一台一直开着的发动机","seriesTag":"第七篇　第七章能量代谢与体温 · 甲亢与氧热价","brief":"这一篇讲一个人身体里的“火”，是怎么烧旺的。 微观是：三样东西的热价、氧热价、呼吸商。 同样吃一口饭，烧出来的热量不一样。 糖，一克 17.2 千焦。 脂肪，一克 39.8 千焦。","kw":"这一篇讲一个人身体里的“火”，是怎么烧旺的。 微观是：三样东西的热价、氧热价、呼吸商。 同样吃一口饭，烧出来的热量不一样。 糖，一克 17.2 千焦。 脂肪，一克 39.8 千焦。 —— 脂肪是糖的两倍多。 —— 而同样消耗一升氧气，糖能放出 21.1 千焦，脂肪只有 19.6。 —— 这些数字，是“能量代谢”的底层。 宏观是：周慧兰，68 岁，退休小学教师。 半年，瘦了十二斤。 —— 她吃得多。 —— 她怕热。 —— 她话变少了。 —— 家里人说，她是“老了”。 —— 其实，是她的身体，一直在“快进”。 第一章 十月二号 那件毛衣 那碗面 那台风扇 那句“妈老了” 第二章 微观：三组数字 同样一口饭，热量不一样 这个数字有什么用 那台“看不见的火” 第三章 微观：那个“每分钟”的数字 基础代谢率 那两个数 还有一条 那些“不算病”的因素 第四章 微观：那台泵，怎么被踩了油门 甲状腺激素干的三件事 为什么“吃得多还瘦” 为什么“怕热” 那台泵的代价 第五章 宏观：那间病房里最薄的被子 2025 年 11 月 8 日 急诊 那套治疗 那间病房 第六章 微观剧场：那个多看了一眼的人 沈乐 那三个问题 那句话 那三张单子 为什么老人不一样 第七章 五个人 周慧兰：我这把年纪，火气大 陈静：我说了，但我走了 陈伟：妈就是老了 陈国强：耳朵背，话少 沈乐：多看了一眼 第八章 心理：一个字的重量 “老了” 那个“行” 女儿的账 那对老夫妻 那句“我这把年纪” 第九章 沟通：怎么问出一句“怕热” 那三个问题 那句“是我没想到” 怎么跟一个老人解释 那个时间表 第十章 诊断：那三个数 甲亢的诊断，先看 TSH 那个抗体 淡漠型甲亢，怎么识别 那份诊断 第十一章 治疗：先把油门松一松 那些药，怎么分工 为什么地高辛效果不好 那两周 那个不会转复的房颤 第十二章 结局：那件长袖 出院 那半年 那个夏天 陈静 陈伟 沈乐 那面墙 第十三章 复盘：那半年，和那三个问题 那条链子 为什么会被耽误半年 三个“不” 最后 第十四章 这个人为什么这样 周慧兰：那个说“我这把年纪”的人 陈静：那个“说了但走了”的人 许文清：那个“见得多”的人 这一篇的共同点 第十五章 读完这篇故事，你需要掌握的内容 一句话总纲 ★ 三组数字（必背）★ 能量代谢的测定（记原理即可） 影响能量代谢的四个因素（必背）★ 基础代谢率（必背）★ 体温（必背）★ 产热与散热（必背）★ 体温调节与“发热 vs 过热”（必背）★ 甲状腺功能亢进（必背）★ 五个最容易错的点 三句口诀 医学史：从一只豚鼠的呼吸，到一颗小白药片 1780 年代，那个被处死的人 1890 年代，那间“呼吸室” 1919 年，那两个名字 1891 年，那锅羊甲状腺 1914 年，那一颗晶体 1943 年，那颗小白药片 那个名字 附录：教材依据与撰写口径  周慧兰 陈静 陈伟 陈国强 许文清 沈乐","chapters":[{"id":"c01","title":"第一章 十月二号","kind":"story"},{"id":"c02","title":"第二章 微观：三组数字","kind":"story"},{"id":"c03","title":"第三章 微观：那个“每分钟”的数字","kind":"story"},{"id":"c04","title":"第四章 微观：那台泵，怎么被踩了油门","kind":"story"},{"id":"c05","title":"第五章 宏观：那间病房里最薄的被子","kind":"story"},{"id":"c06","title":"第六章 微观剧场：那个多看了一眼的人","kind":"story"},{"id":"c07","title":"第七章 五个人","kind":"story"},{"id":"c08","title":"第八章 心理：一个字的重量","kind":"story"},{"id":"c09","title":"第九章 沟通：怎么问出一句“怕热”","kind":"story"},{"id":"c10","title":"第十章 诊断：那三个数","kind":"story"},{"id":"c11","title":"第十一章 治疗：先把油门松一松","kind":"story"},{"id":"c12","title":"第十二章 结局：那件长袖","kind":"story"},{"id":"c13","title":"第十三章 复盘：那半年，和那三个问题","kind":"story"},{"id":"c14","title":"第十四章 这个人为什么这样","kind":"story"},{"id":"c15","title":"第十五章 读完这篇故事，你需要掌握的内容","kind":"checklist"},{"id":"c16","title":"医学史：从一只豚鼠的呼吸，到一颗小白药片","kind":"history"},{"id":"c17","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":17,"hasChecklist":true,"kb":95},{"id":"doc-phy-08","course":"physiology","courseName":"生理学","ord":8,"no":"第 8 篇","noShort":"","title":"没有奶的母亲","subtitle":"一次产后大出血，与一个被误读了两年的身体","seriesTag":"第八篇　第十一章内分泌 · 垂体前叶功能减退","brief":"这一篇讲一个器官，在一个人生最热闹的时刻，悄悄死掉了一半。 微观是：垂体。 它只有豌豆大，挂在脑子底下，靠一根细细的柄连着下丘脑。 它管着五条轴：乳腺、卵巢、甲状腺、肾上腺、生长。","kw":"这一篇讲一个器官，在一个人生最热闹的时刻，悄悄死掉了一半。 微观是：垂体。 它只有豌豆大，挂在脑子底下，靠一根细细的柄连着下丘脑。 它管着五条轴：乳腺、卵巢、甲状腺、肾上腺、生长。 而它的血供，有一个“设计缺陷”：它主要靠一套“门脉血管”供血，而这套血管，要经过一个在分娩时容易掉血压的区域。 产后大出血，血压一掉，这套血管就瘪了。 垂体前叶，在妊娠期已经增生到原来的两倍，耗氧量大。 缺血、肿胀、坏死。 —— 这叫席汉综合征。 宏观是：何秀云，29 岁，第一胎。 她生了一个 3.6 公斤的儿子。 她出了 1500 毫升血。 她被救回来了。 然后，她没有奶。 第一章 产房 3 月 2 日，凌晨两点十七分 孩子出来了 二十分钟后 那四十分钟 那个数字 输血 止住了 出院记录 第二章 微观：垂体的两根血管 一颗豌豆 那个“设计缺陷” 为什么会瘪 妊娠期：那个加倍 坏死的范围 幸存的组织 第三章 微观：五条轴，一条断 垂体前叶的“六个孩子” PRL：那个最先的信号 FSH/LH：那个“不发工资”的老板 TSH：那个慢下来的发动机 ACTH：那个最危险的缺口 一个反证：她的催产素是好的 五条轴的时间表 第四章 微观剧场：一次吸吮 场景 通路一：射乳反射（快，秒级） 通路二：泌乳（慢，分钟到小时） 何秀云的两条路 奶阵：那个她一辈子记得的感觉 通乳：那个疼得哭的过程 吸吮的另一面 第五章 宏观：没有奶的三十天 月子 汤 婆婆的经验 第四十二天 混合喂养 那句话 断了 第六章 四个人，同一件事 张桂芳：我不是恶人 李建平：我不是不爱她 何秀云：我不是不努力 陈医生：我按流程做了 四个世界，一个交点 第七章 心理：两个抑郁，一个人 那个量表 两种抑郁 甲状腺与情绪 她的抑郁，是怎么来的 躯体化的另一面 母职的压力 她没说出口的那句话 第八章 沟通：那句“你就是不想喂” 那句话，落在了哪里 她为什么没有辩解 那一句话的三种回应 陈医生漏掉的那一问 沈主任的三个问题 三个问题的逻辑 闭环断在哪 告诉婆婆 第九章 诊断：一张全低的单子 抽血 那张单子 “不适当低” MRI 鉴别：三个“别的可能” 确诊 她的第一个问题 第十章 治疗：两个药，一个顺序 先说那个顺序 她的方案 “应激剂量” 不能停 一个月后 第十一章 结局：第三年 上班 婆婆 丈夫 小满 那家店 那张传单 还有一个缺口 第十二章 复盘：一根血管，五条轴 全过程时间轴 生理学：必须记住的五件事 临床：席汉综合征的五个要点 心理：两种抑郁，一个教训 沟通：信息为什么断了 给医学生的七条 给一个没有奶的妈妈 医学史：从尸检到替代 最后一段 附录：教材依据与撰写口径  何秀云 李建平 张桂芳 小满 王护士 周医生 陈医生 沈主任 刘姐","chapters":[{"id":"c01","title":"第一章 产房","kind":"story"},{"id":"c02","title":"第二章 微观：垂体的两根血管","kind":"story"},{"id":"c03","title":"第三章 微观：五条轴，一条断","kind":"story"},{"id":"c04","title":"第四章 微观剧场：一次吸吮","kind":"story"},{"id":"c05","title":"第五章 宏观：没有奶的三十天","kind":"story"},{"id":"c06","title":"第六章 四个人，同一件事","kind":"story"},{"id":"c07","title":"第七章 心理：两个抑郁，一个人","kind":"story"},{"id":"c08","title":"第八章 沟通：那句“你就是不想喂”","kind":"story"},{"id":"c09","title":"第九章 诊断：一张全低的单子","kind":"story"},{"id":"c10","title":"第十章 治疗：两个药，一个顺序","kind":"story"},{"id":"c11","title":"第十一章 结局：第三年","kind":"story"},{"id":"c12","title":"第十二章 复盘：一根血管，五条轴","kind":"story"},{"id":"c13","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":13,"hasChecklist":false,"kb":96},{"id":"doc-phy-09","course":"physiology","courseName":"生理学","ord":9,"no":"第 9 篇","noShort":"","title":"泵的余量","subtitle":"一个七十二岁的心脏，与五次住院","seriesTag":"第九篇　第四章血液循环 · Frank-Starling 与心衰","brief":"这一篇讲余量。 微观是：Frank-Starling 定律。 心肌纤维被拉长，收缩力就增强——这是心脏的余量。 正常心脏，拉长一点，就能多泵一点。 而衰竭的心脏，曲线变平了。 再拉","kw":"这一篇讲余量。 微观是：Frank-Starling 定律。 心肌纤维被拉长，收缩力就增强——这是心脏的余量。 正常心脏，拉长一点，就能多泵一点。 而衰竭的心脏，曲线变平了。 再拉长，也泵不出更多；拉过头，反而泵得更少。 —— 这叫“泵的余量用完了”。 宏观是：吴桂英，72 岁，退休纺织厂女工。 心衰五年，住院五次。 每次都是同一套：腿肿、喘、躺不平、打利尿剂、好转、出院、再回来。 她不是不听话。 她是“不知道哪一种不听话最要命”。 第一章 三床 2024 年 3 月 4 日，凌晨两点 那一夜 白天的病房 那句“我没吃咸” 第二章 微观：那条曲线 一百多年前的那张图 衰竭的心脏：曲线被拉平 射血分数 为什么坐着能喘过来 那个余量，是怎么被用光的 第三章 微观：身体的自救，如何变成自毁 那个“以为缺水”的误会 交感神经：另一个救援队 BNP：身体的“对抗系统” BNP 的临床用法 重构：那个“越救越坏”的过程 第四章 微观剧场：一支呋塞米 四十毫克 时间曲线 为什么“越用越不管用” 怎么办：五个办法 那个干体重 那一夜之后 第五章 宏观：五年五次 那五年 那个“两周内再入院” 她的世界 那个盐 那个布洛芬 第六章 四个人 吴桂英：我不想再折腾 老周：我不能倒 周敏：我照顾别人家的妈 周强：我出钱 四个人的“同一件事” 第七章 心理：那一口咸 依从性：一个被误解的词 口欲：最后的自主 抑郁：那个“加重心衰”的东西 那个“不想拖累” 照顾者：那个更早倒下的人 第八章 沟通：装不装那个盒子 CRT 是什么 它能给什么，不能给什么 钱 那个为什么 那句“我想看孙子结婚” 签字 术前谈话 第九章 诊断：EF 32% 症状 体征 心超 BNP 分型 病因 NYHA 分级 那些容易被忽略的诱因 第十章 治疗：四根柱子，一个盒子 第一根：利尿 第二、三、四根：GDMT 那个盒子 随访：那本小册子 限盐：三克 限水 急性加重怎么办 两种老药 第十一章 结局：第三年 术后 2025 年春节 那个门诊 2026 年 10 月 2027 年 2 月 那五天 那半坛萝卜 第十二章 复盘：一条曲线，四根柱子 全过程时间轴 生理学：五个必须记住的点 病理生理：那个自救的环 临床：四个要点 依从性：这不是一个道德词 沟通：共同决策在家庭里 给医学生的七条 给一个心衰病人和家属 医学史 最后一段 那个铃 附录：教材依据与撰写口径  吴桂英 老周 周敏 周强 郑主任 小林 小陶","chapters":[{"id":"c01","title":"第一章 三床","kind":"story"},{"id":"c02","title":"第二章 微观：那条曲线","kind":"story"},{"id":"c03","title":"第三章 微观：身体的自救，如何变成自毁","kind":"story"},{"id":"c04","title":"第四章 微观剧场：一支呋塞米","kind":"story"},{"id":"c05","title":"第五章 宏观：五年五次","kind":"story"},{"id":"c06","title":"第六章 四个人","kind":"story"},{"id":"c07","title":"第七章 心理：那一口咸","kind":"story"},{"id":"c08","title":"第八章 沟通：装不装那个盒子","kind":"story"},{"id":"c09","title":"第九章 诊断：EF 32%","kind":"story"},{"id":"c10","title":"第十章 治疗：四根柱子，一个盒子","kind":"story"},{"id":"c11","title":"第十一章 结局：第三年","kind":"story"},{"id":"c12","title":"第十二章 复盘：一条曲线，四根柱子","kind":"story"},{"id":"c13","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":13,"hasChecklist":false,"kb":79},{"id":"doc-phy-10","course":"physiology","courseName":"生理学","ord":10,"no":"第 10 篇","noShort":"","title":"渴","subtitle":"一个孩子，和一个装了两升水的可乐瓶","seriesTag":"第十篇　第八章尿的生成和排出 · ADH 与 AQP2","brief":"这一篇讲水为什么留不住。 微观是：肾髓质里的那一座盐山，和一条叫 AQP2 的水渠。 肾要把尿熬浓，靠的不是“过滤得干净”，是在髓质里堆起一座渗透压的梯子——从皮质的 300，一直","kw":"这一篇讲水为什么留不住。 微观是：肾髓质里的那一座盐山，和一条叫 AQP2 的水渠。 肾要把尿熬浓，靠的不是“过滤得干净”，是在髓质里堆起一座渗透压的梯子——从皮质的 300，一直堆到内髓的 1200。 水顺着这座梯子往回走。 而让水能走的那道闸门，叫抗利尿激素。 —— 闸门一开，水回来，尿就少。 —— 闸门不开，水全走，尿就像自来水。 宏观是：陈小满，十一岁。 他一天喝九升水，尿九升尿。 他的尿比重是 1.002——那几乎就是水的比重。 他母亲量了十一年。 用一个搪瓷缸子，一张日历，一支铅笔。 —— 这本账，比任何一份化验单都早。 第一章 那个瓶子 2019 年 9 月 2 日 那天晚上 那本账 第二章 微观：那座盐山 先看两个数字 肾要留水，得先造一座山 山是怎么堆起来的 还有一组管子，专门“守山” 山堆好了，还差一道闸门 第三章 微观：一个信号，和一条水渠 一个九肽，走了一段很长的路 水渠的打开方式 这个系统有多灵敏 两种坏法 那句“最多二十升” 第四章 微观：渴，是第三套系统 先出激素，后觉渴 小满的处境 那些吃咸的代价 2018 年 12 月 17 日 第五章 宏观：十一年，六次“看见了但没看见” 第一次：八个月 第二次：两岁半 第三次：五岁，幼儿园 第四次：六岁，尿常规 第五次：七岁，那次中止的试验 第六次：八岁，那次抽搐 第六章 微观剧场：那一夜的七个钟头 2019 年 9 月 18 日，晚上十点 那台秤 这个试验在测什么 那七个钟头 五点 第七章 四个人 陈小满：我不想特殊 林秀云：我数了十一年 陈建国：我不信 陈小禾：为什么他喝多少都行 第五个人：何老师 第八章 心理：不许喝水，是一种刑罚 渴是最不讲道理的一种驱力 那个厕所 过度警觉 那句“是我给他的” 奶奶的那句话 他从不说“我渴” 第九章 沟通：把“治不好”说出口 那三句话 他为什么不哄人 那两张纸 那个电话 怎么告诉孩子本人 他说过最难的一句话 第十章 诊断：把三种“多尿”分开 第一刀：是“水利尿”还是“溶质性利尿” 第二刀：三种水利尿 还有那些“不是尿崩的尿崩” 那份基因报告 诊断书上那四行字 第十一章 治疗：为什么给一个尿多的人，吃利尿药 那张处方 那个“绕一圈”的道理 那 20% 到 30% 那几件必须一起做的事 隔壁床那个能治的孩子 一张贴在冰箱上的纸 第十二章 结局：那个水壶 2021 年 4 月，那条班规改了 2022 到 2024 2025 年 6 月，中考 2026 年 10 月，运动会 2027 年，高二，那篇作文 沈老头的那张纸 第十三章 复盘：一条链子，和七个“本来可以” 那条链子 这个病为什么这么难被发现 如果身边有这样的孩子 三个“不是” 最后一段 医学史：一个尝尿的人，和一座看不见的山 1674 年，那个用嘴做化验的人 1794 年，名字被定下来 1927 到 1954：从垂体的提取物，到试管里的九肽 1951 年，那些沙鼠的肾 1950 年代：一种“补不进去”的病 1960 年代：一个意外 1966 年：把“副作用”剪掉 1992 到 2003：从基因，到水通道 一个中国的注脚 附录：教材依据与撰写口径  陈小满 林秀云 陈建国 陈小禾 沈伯钧 周雨桐 何老师","chapters":[{"id":"c01","title":"第一章 那个瓶子","kind":"story"},{"id":"c02","title":"第二章 微观：那座盐山","kind":"story"},{"id":"c03","title":"第三章 微观：一个信号，和一条水渠","kind":"story"},{"id":"c04","title":"第四章 微观：渴，是第三套系统","kind":"story"},{"id":"c05","title":"第五章 宏观：十一年，六次“看见了但没看见”","kind":"story"},{"id":"c06","title":"第六章 微观剧场：那一夜的七个钟头","kind":"story"},{"id":"c07","title":"第七章 四个人","kind":"story"},{"id":"c08","title":"第八章 心理：不许喝水，是一种刑罚","kind":"story"},{"id":"c09","title":"第九章 沟通：把“治不好”说出口","kind":"story"},{"id":"c10","title":"第十章 诊断：把三种“多尿”分开","kind":"story"},{"id":"c11","title":"第十一章 治疗：为什么给一个尿多的人，吃利尿药","kind":"story"},{"id":"c12","title":"第十二章 结局：那个水壶","kind":"story"},{"id":"c13","title":"第十三章 复盘：一条链子，和七个“本来可以”","kind":"story"},{"id":"c14","title":"医学史：一个尝尿的人，和一座看不见的山","kind":"history"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":false,"kb":127},{"id":"doc-phy-11","course":"physiology","courseName":"生理学","ord":11,"no":"第 11 篇","noShort":"","title":"盐的味道","subtitle":"一个腌了二十年菜的人，和她的两片药","seriesTag":"第十一篇　第八章尿的生成和排出 · 醛固酮与钠重吸收","brief":"这一篇讲一勺盐，和一条“回收线”。 微观是：你的肾，每天滤出大约 25000 毫摩尔的钠。 —— 而你一天只从尿里排出 100 到 200 毫摩尔。 —— 剩下的 99%，被“收”","kw":"这一篇讲一勺盐，和一条“回收线”。 微观是：你的肾，每天滤出大约 25000 毫摩尔的钠。 —— 而你一天只从尿里排出 100 到 200 毫摩尔。 —— 剩下的 99%，被“收”回去了。 —— 收它的那个“开关”，叫“醛固酮”。 —— 一个只有几微克的小分子。 —— 它一松手，盐就跟着水，一起走掉。 —— 人就开始“干”、开始“瘪”、开始“黑”。 宏观是：韦春兰，46 岁，腌菜作坊的师傅。 她腌了二十年菜。 —— 她的舌头，是作坊的“标准”。 —— 八月开始，她“没力气”。 —— 十月，她做的菜，越来越咸。 —— 家里人说：你口重了。 —— 她说：我尝着正好。 —— 十二月，她黑了一圈。 —— 大家说：晒的。 —— 一月，她吐了三天，被抬进急诊。 —— 血压 76/48。 第一章 那坛咸菜 她的舌头 八月：没力气 九月：瘦了 十月：那坛菜 十一月：胃炎 十二月：黑了 一月九日 第二章 微观：盐在身体里，怎么走 一勺盐，进了身体 钠，是“细胞外的那一个” 钠的三件事 那条“进出账” “多吃多排，少吃少排，不吃不排” 第三章 微观：那个“回收站” 肾单位：一个“筛子”加一根“管子” 那个“开关” 一个“很贵”的开关 三个“信号”，一个“出口” 第四章 微观：当“回收站”关门 球状带是怎么“塌”的 第一条线：盐走了 第二条线：钾堆了 第三条线：糖低了 第四条线：力气没了 第五条线：黑了 那个“青铜” 第五章 微观剧场：那间急诊室 七十六 那三个数 心电图 那一针 三个小时后 第六章 五个人 韦春兰：我从小就口重 罗大勇：你就是更年期 罗娟：我其实看出来一点 李守成：我开了三十年胃药 周慧：这个病，最会“藏” 第七章 心理：那些“好听的话” 你瘦了 黑是福气 不能说没力气 一个女人的身体 那三天 第八章 诊断：那三个数，是一组 第一步：确认皮质醇低 第二步：看 ACTH 第三步：ACTH 兴奋试验 第四步：找原因 那些必须排掉的 那份诊断 第九章 治疗：两片药，和一条命 先救命：那七天 然后：那两片药 那件最要命的事：应激加量 那张卡片 第十章 结局：盐淡了 第一个月 那个黑，退得很慢 盐 那次胃肠炎 一年后 她后来做的一件事 第十一章 沟通：怎么告诉一个人，你要吃一辈子药 那句最难说的话 那个“两片半” 那个“缸漏了” 那张纸 罗大勇问的那个问题 那句“我还能腌菜吗” 第十二章 复盘：三个“本来可以” 本来可以：九月就去查 本来可以：十一月多说两句 本来可以：不把黑当晒 一个数 一个不对劲 第十三章 这个人为什么这样 韦春兰：我从小就口重 罗大勇：你就是更年期 李守成：我开了三十年胃药 周慧：我不问你哪儿不舒服 第十四章 读完这篇故事，你需要掌握的内容 钠与水的账（★ 必背） 醛固酮：那个“收盐”的开关（★ 必背） 皮质醇：那个“管糖”的（★ 必背） 识别艾迪生（★ 临床必背） 治疗与危象（★ 临床必背） 三个“容易记错”的点 医学史：从“青铜色”到“两片药” 一　1855：一个医生，和十一具尸体 二　1930：从“提取物”到“化合物 E” 三　1948：一个“能走路”的女人 四　1953：那个“另一个”激素 五　那个“藏病”的总统 附录：教材依据与撰写口径 一　教材依据（有原文出处） 二　教材外通行标准（已标注，非教材原文） 三　人物与情节说明 四　一","chapters":[{"id":"c01","title":"第一章 那坛咸菜","kind":"story"},{"id":"c02","title":"第二章 微观：盐在身体里，怎么走","kind":"story"},{"id":"c03","title":"第三章 微观：那个“回收站”","kind":"story"},{"id":"c04","title":"第四章 微观：当“回收站”关门","kind":"story"},{"id":"c05","title":"第五章 微观剧场：那间急诊室","kind":"story"},{"id":"c06","title":"第六章 五个人","kind":"story"},{"id":"c07","title":"第七章 心理：那些“好听的话”","kind":"story"},{"id":"c08","title":"第八章 诊断：那三个数，是一组","kind":"story"},{"id":"c09","title":"第九章 治疗：两片药，和一条命","kind":"story"},{"id":"c10","title":"第十章 结局：盐淡了","kind":"story"},{"id":"c11","title":"第十一章 沟通：怎么告诉一个人，你要吃一辈子药","kind":"story"},{"id":"c12","title":"第十二章 复盘：三个“本来可以”","kind":"story"},{"id":"c13","title":"第十三章 这个人为什么这样","kind":"story"},{"id":"c14","title":"第十四章 读完这篇故事，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"医学史：从“青铜色”到“两片药”","kind":"history"},{"id":"c16","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":16,"hasChecklist":true,"kb":123},{"id":"doc-phy-12","course":"physiology","courseName":"生理学","ord":12,"no":"第 12 篇","noShort":"","title":"第 12 天的和解","subtitle":"一个透析八年的老人，与一次清醒的放弃","seriesTag":"第十二篇　第八章尿的生成和排出 · 肾单位与透析","brief":"这一篇讲一个决定： 一个人，在自己还清醒的时候，决定不再被机器救下去。 然后，他等了十二天。 微观是：肾单位一个个死掉的过程。 死了三分之一，你查不出。 死了一半，肌酐开始升。 死","kw":"这一篇讲一个决定： 一个人，在自己还清醒的时候，决定不再被机器救下去。 然后，他等了十二天。 微观是：肾单位一个个死掉的过程。 死了三分之一，你查不出。 死了一半，肌酐开始升。 死了四分之三，你开始贫血、骨痛、皮肤痒。 死到九成，你只能靠机器。 机器做的事，只有两件： 把水滤掉。 把毒排掉。 它不分泌促红细胞生成素，不活化维生素 D，不调节血压，不懂你。 宏观是：陈炳坤，68 岁，退休木匠，糖尿病肾病，透析八年。 八年，每周三次，每次四小时。 1250 次。 2029 年 3 月的一个周二，他在透析机上晕了过去。 醒来后，他说了一句话： “我不透了。” 第 12 天，他死了。 第一章 第八年的那个周二 早上六点 早饭 女儿的车 扎针 四个小时 三小时二十分 醒来 那天下午 第二章 微观：一个肾，是怎么用尽的 两个一百万 代偿：那个温柔的假象 颗粒性固缩肾 肾脏的五份工作 糖尿病：那个最初的起点 八年的透析：一个数学 第三章 微观：尿毒症，是全身中毒 毒素不是一个东西 高钾：那个能让心脏停掉的东西 酸中毒：那个慢性的腐蚀 心包炎：那个听得见的声音 皮肤：那个抓破了也不解痒的地方 不宁腿：那个晚上才来的折磨 消化道：那个吃不下的地方 那张全身地图 第四章 微观剧场：一次透析，四小时 两个原理 四个小时的曲线 那个不能快的道理 透析后疲乏 干体重 第五章 宏观：八年 一个星期，是怎么过的 那个包 水 吃 药 老周 儿子 孙女 第六章 心理：他为什么不想透了 那句话的前史 抑郁：那个不被算进去的病 尊严的三次丢失 “退出透析”不是自杀 他的三个理由 那声爸 第七章 沟通：一场家庭会议 那间小会议室 陆医生先说的话 “还能多久” 兄妹 陈炳坤说话 陆医生的不劝 签字 亲戚的话 不孝这两个字 居家安宁疗护 第八章 诊断：第 5 期 分期 透析指征 充分性：Kt/V 并发症评估 你会惊讶吗 抑郁还是理性 第九章 治疗：两条路的“技术细节” 如果继续：还能怎么优化 退出之后：姑息治疗的药箱 停掉的药 饮食：解放 第 0 天到第 12 天：一条可预期的下坡 怎么知道快到了 那句我们尽力了 第十章 医学史：从旋转鼓到生死委员会 1913：一个概念 1943：那台旋转鼓 1960：那根短路 1962：那个生死委员会 1972：那个决定 那句透下去就是赢 第十一章 结局：第 12 天 第 0 天：最后一次 第 1—3 天：还好 第 4—6 天：开始难受 第 7 天：那个声音 第 8 天：转院 第 9 天：儿子 第 10—11 天：昏迷 那句话 第 12 天 遗物 之后 第十二章 复盘：一台机器，和一个人 全过程时间轴 病理生理：五个要点 透析：两个原理，三个并发症 退出透析：伦理与流程 心理与沟通：五条 给医学生的八条 给一个正在照顾透析家人的你 最后一段 附录：教材依据与撰写口径  陈炳坤 李秀英 陈志红 陈志远 吴姐 陆医生 老周","chapters":[{"id":"c01","title":"第一章 第八年的那个周二","kind":"story"},{"id":"c02","title":"第二章 微观：一个肾，是怎么用尽的","kind":"story"},{"id":"c03","title":"第三章 微观：尿毒症，是全身中毒","kind":"story"},{"id":"c04","title":"第四章 微观剧场：一次透析，四小时","kind":"story"},{"id":"c05","title":"第五章 宏观：八年","kind":"story"},{"id":"c06","title":"第六章 心理：他为什么不想透了","kind":"story"},{"id":"c07","title":"第七章 沟通：一场家庭会议","kind":"story"},{"id":"c08","title":"第八章 诊断：第 5 期","kind":"story"},{"id":"c09","title":"第九章 治疗：两条路的“技术细节”","kind":"story"},{"id":"c10","title":"第十章 医学史：从旋转鼓到生死委员会","kind":"story"},{"id":"c11","title":"第十一章 结局：第 12 天","kind":"story"},{"id":"c12","title":"第十二章 复盘：一台机器，和一个人","kind":"story"},{"id":"c13","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":13,"hasChecklist":false,"kb":101},{"id":"doc-phy-13","course":"physiology","courseName":"生理学","ord":13,"no":"第 13 篇","noShort":"","title":"血去哪儿了","subtitle":"一个没有伤口的人，和两千二百毫升","seriesTag":"第十三篇　第四章血液循环 · 微循环与休克","brief":"这一篇讲血没有流到外面的时候，人是怎么一点点空掉的。 微观是：一套只有头发丝那么细的管子，和它的三次“关门”。 血从心脏出来，走大血管，最后进到一片比头发还细的网里。 那片网，叫微","kw":"这一篇讲血没有流到外面的时候，人是怎么一点点空掉的。 微观是：一套只有头发丝那么细的管子，和它的三次“关门”。 血从心脏出来，走大血管，最后进到一片比头发还细的网里。 那片网，叫微循环。 —— 全身的血，只有二十分之一在那里。 —— 但所有的氧气、所有的营养、所有的废物交换，都在那里。 —— 而休克，就是那片网，一次一次地“关门”。 第一次，它关得很聪明，把血省给心和脑。 第二次，它关不住了，血堵在里面。 第三次，它彻底乱了。 宏观是：宋雨薇，26 岁，奶茶店店员。 早上七点，她肚子疼，以为是痛经。 下午两点，诊所说是“急性肠胃炎”，输了液。 晚上七点，她躺在急诊的推床上，血压 88/56。 —— 她身上，没有一处伤口。 —— 她的血，在肚子里。 —— 两千二百毫升。 第一章 早上七点 她以为是痛经 那两粒布洛芬 下午两点，那瓶液体 那半小时 第二章 微观：那片比头发还细的网 血走到最后，会走到哪儿 那片网，平时在干什么 交感神经：那只“总开关” 第三章 微观：三次关门 第一次：微循环收缩期（休克早期） 她那时候的样子 第二次：微循环扩张期（淤血缺氧期） 第三次：微循环衰竭期（DIC） 第四章 宏观：那张表 休克不是“血压低” 那个“脉压” 那些数字 第五章 微观：为什么血压是最后一个掉下来的 那套反射 年轻人代偿得更好 化学感受器：最后一道 所以，要看什么 第六章 微观剧场：急诊的那十九分钟 18:50 19:12 那三个问题 那条试纸 那根针 20:10，那两千二百毫升 那些“看起来正常”的东西 第七章 五个人 宋雨薇：我以为是痛经 李昊：她特别轻 王医生：那个“没往那儿想”的人 何静：先摸手 陈立：一根针 第八章 心理：三个“我以为是” 第一个：疼痛，总要有个解释 第二个：那两粒药 第三个：“我来了月经” 李昊的那个问题 醒来那句话 第九章 沟通：怎么问，怎么告诉 那三个问题 用检查代替争论 那张同意书 那句话怎么答 第十章 诊断：血在哪里 三步 那些“看不见”的地方 那个“血红蛋白 110” 那四个体征 那份诊断 第十一章 治疗：三件事，同时做 那三件事 补液：先晶体 那个“不要猛灌” 输血：那个 70 那张 CVP 表 那句“不要盲目升压” 那台手术 第十二章 结局：那张纸条 术后第一天 出院 那张纸条 三个月后 一年后 最后 第十三章 复盘：看不见的血 那条链子 为什么休克会被漏 三个“不” 最后 第十四章 这个人为什么这样 宋雨薇：那个说“忍忍就过去了”的人 王医生：那个“按经验看病”的人 李昊：那个问“是不是我害的”的人 这一篇的共同点 第十五章 读完这篇故事，你需要掌握的内容 一句话总纲 ★ 微循环（必背）★ 休克三期（必背）★ 代偿期与失代偿期（必背）★ 判断休克，看这五样（必背）★ 动脉血压（必背）★ 两套反射（必背）★ 组织液生成（必背）★ 休克治疗（必背）★ 五个最容易错的点 三句口诀 医学史：一个词，和一只老鼠的肠系膜 1743 年，那个词 1899 年，那本书 1930 年，那四类 1930—1940 年代，那只老鼠的肠系膜 1960—1970 年代，那个“不可逆” 1980—1990 年代，那些“介质” 2000 年代，那个“少灌一点” 附录：教材依据与撰写口径  宋雨薇 李昊 王医生 何静 陈立 小夏","chapters":[{"id":"c01","title":"第一章 早上七点","kind":"story"},{"id":"c02","title":"第二章 微观：那片比头发还细的网","kind":"story"},{"id":"c03","title":"第三章 微观：三次关门","kind":"story"},{"id":"c04","title":"第四章 宏观：那张表","kind":"story"},{"id":"c05","title":"第五章 微观：为什么血压是最后一个掉下来的","kind":"story"},{"id":"c06","title":"第六章 微观剧场：急诊的那十九分钟","kind":"story"},{"id":"c07","title":"第七章 五个人","kind":"story"},{"id":"c08","title":"第八章 心理：三个“我以为是”","kind":"story"},{"id":"c09","title":"第九章 沟通：怎么问，怎么告诉","kind":"story"},{"id":"c10","title":"第十章 诊断：血在哪里","kind":"story"},{"id":"c11","title":"第十一章 治疗：三件事，同时做","kind":"story"},{"id":"c12","title":"第十二章 结局：那张纸条","kind":"story"},{"id":"c13","title":"第十三章 复盘：看不见的血","kind":"story"},{"id":"c14","title":"第十四章 这个人为什么这样","kind":"story"},{"id":"c15","title":"第十五章 读完这篇故事，你需要掌握的内容","kind":"checklist"},{"id":"c16","title":"医学史：一个词，和一只老鼠的肠系膜","kind":"history"},{"id":"c17","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":17,"hasChecklist":true,"kb":104},{"id":"doc-phy-14","course":"physiology","courseName":"生理学","ord":14,"no":"第 14 篇","noShort":"","title":"那管不肯凝的血","subtitle":"三代人，一条 X 染色体","seriesTag":"第十四篇　第三章血液 · 凝血因子Ⅷ与血友病","brief":"这一篇讲血为什么凝不住。 微观是：一条瀑布，和一个加速器。 血要凝住，得走一条链：一个因子唤醒下一个，下一个再唤醒下一个，最后把可溶的纤维蛋白原，织成不溶的网。 —— 这条链上，有","kw":"这一篇讲血为什么凝不住。 微观是：一条瀑布，和一个加速器。 血要凝住，得走一条链：一个因子唤醒下一个，下一个再唤醒下一个，最后把可溶的纤维蛋白原，织成不溶的网。 —— 这条链上，有一个东西不生产“原料”。 —— 它只负责“加速”。 —— 叫因子Ⅷ。 —— 没有它，血还是能凝。 —— 只是慢。 —— 慢十倍。 —— 而这十倍，就是一个人一辈子的关节、一次拔牙、一次摔倒。 宏观是：陈一诺，4 岁，膝盖肿了三天。 —— 他没摔过。 —— 抽出来的液体，是血。 —— 而他的母亲，许静，从小“容易青”。 —— 她的哥哥，十二岁那年“摔了一跤，脑子里出血，没了”。 —— 她一直以为，那是一场意外。 第一章 那块淤青 2026 年 3 月 2 日 县医院 三天后 她自己的膝盖 第二章 微观：止血的三步 血管破了之后，身体干了三件事 那个“软栓子” 第三章 微观：那条瀑布 十三个数字 两条河，一座桥 .1　外源途径：那个“点火的” .2　内源途径：那个“放大的” .3　共同途径：那座桥 那个“一千倍” 第四章 微观：加速器坏了 不是“不凝”，是“凝得慢” 那四个百分数 为什么总是膝盖 “你不能踢球” 第五章 微观：为什么查 APTT，不查 PT 两个检查，两条路 那个“分离” 那三个人的三个数 那条没有备份的染色体 第六章 宏观：一条染色体，三代人 外公：那个“吐血”死的人 舅舅：1998 年，那个“摔死的”男孩 母亲：那个“娇气”的女孩 那个沉默 2026 年 3 月 14 日，那间诊室 第七章 微观剧场：那管血 检验科，上午九点 那个数字 那个“纠正试验” 1.2% 第八章 五个人 许静：是我给他的 陈志强：我不懂，但我扛 李桂英：说了有什么用 韩雪梅：问家族史，要问到“死” 老周：那代人的活样本 第九章 心理：三代人的沉默 沉默是一种保护，也是一种病 那句“是我给他的” 那四个字：“你不能” “玻璃人” 第十章 沟通：三句话，和一本本子 那场谈话的顺序 那本“出血日记” 跟幼儿园怎么说 那句“我不怪你” 第十一章 诊断：三种出血，三个方向 出血，要看“什么时候出” 血友病 A 与血管性血友病，怎么分 那三种紫癜 基因检测 第十二章 治疗：那个算术，和两种打法 一个必须会的算术 两种打法：按需，和预防 那个“同一个药” 那支止血的“胶水” 那个最难的事：抑制物 那本账 第十三章 结局：那本日记的第一年 2026 年 5 月，第一次在家打针 那本日记 老周教的那件事 那个相框 2027 年 9 月，幼儿园大班 2028 年，六岁 第十四章 复盘：三代人，和一个名字 那条链子 为什么这个病，会被耽误三代 三个“不是” 最后 第十五章 读完这篇故事，你需要掌握的内容 一句话总纲 ★ 生理性止血三步（必背）★ 血小板（必背）★ 凝血因子（必背）★ 凝血三条途径（必背）★ 抗凝与纤溶（必背）★ 四个实验室检查（必背）★ 三种出血，三个方向（必背）★ 血友病 A（必背）★ 血友病 A 与血管性血友病（vWD）的鉴别 ★ 五个最容易错的点 三句口诀 医学史：从犹太法典，到一支重组因子 公元二世纪，一条最早的规定 1828 年，那个名字 1937 年，那个“球蛋白” 1952 年，那个十岁的男孩 1964 年，那袋冷沉淀 1980 年代，那场灾难 1992 年，那一支重组的 维","chapters":[{"id":"c01","title":"第一章 那块淤青","kind":"story"},{"id":"c02","title":"第二章 微观：止血的三步","kind":"story"},{"id":"c03","title":"第三章 微观：那条瀑布","kind":"story"},{"id":"c04","title":"第四章 微观：加速器坏了","kind":"story"},{"id":"c05","title":"第五章 微观：为什么查 APTT，不查 PT","kind":"story"},{"id":"c06","title":"第六章 宏观：一条染色体，三代人","kind":"story"},{"id":"c07","title":"第七章 微观剧场：那管血","kind":"story"},{"id":"c08","title":"第八章 五个人","kind":"story"},{"id":"c09","title":"第九章 心理：三代人的沉默","kind":"story"},{"id":"c10","title":"第十章 沟通：三句话，和一本本子","kind":"story"},{"id":"c11","title":"第十一章 诊断：三种出血，三个方向","kind":"story"},{"id":"c12","title":"第十二章 治疗：那个算术，和两种打法","kind":"story"},{"id":"c13","title":"第十三章 结局：那本日记的第一年","kind":"story"},{"id":"c14","title":"第十四章 复盘：三代人，和一个名字","kind":"story"},{"id":"c15","title":"第十五章 读完这篇故事，你需要掌握的内容","kind":"checklist"},{"id":"c16","title":"医学史：从犹太法典，到一支重组因子","kind":"history"},{"id":"c17","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":17,"hasChecklist":true,"kb":109},{"id":"doc-sur-01","course":"surgery","courseName":"外科学","ord":1,"no":"第 1 篇","noShort":"","title":"那道门","subtitle":"一个夜班，三个病人，只有一双手","seriesTag":"第 1 篇　第九章 创伤","brief":"市三院，急诊科。 夜里十一点零二分。 一个六十八岁的男人，被儿子扶进来。 他一只手按着胸口，一只手扶着墙。 脸上全是汗。 不是热的那种汗。是冷的那种。 十一点零七分。 一辆摩托撞在","kw":"市三院，急诊科。 夜里十一点零二分。 一个六十八岁的男人，被儿子扶进来。 他一只手按着胸口，一只手扶着墙。 脸上全是汗。 不是热的那种汗。是冷的那种。 十一点零七分。 一辆摩托撞在护栏上。 一个二十五岁的女孩，被抬进来。 她躺在担架上，眼睛睁着。 很安静。 非常安静。 十一点十一分。 一个女人抱着一个三岁的男孩冲进来。 男孩在哭。 哭得很响。 整个走廊都听得见。 十一点十四分。 一个四十多岁的男人，被两个朋友架进来。 额头上破了点皮，流了一点血。 他在喊。 “医生！医生！我要死了！” 十一点十五分。 急诊大厅里，四个人。 一个医生。 两个护士。 三张抢救床，空着一张。 这是外科的第一篇。 前面二十四种，讲的是认识。 生理学讲正常怎么运转。 诊断学讲从症状推到病。 解剖学讲东西在哪儿。 而外科，讲决定。 切，还是不切。 今天切，还是明天切。 先救谁。 而所有这些决定，都要从一道门开始。 一个人被推进来，第一个看见他的人，要在几十秒内，决定三件事： 他危不危险。 他该去哪儿。 他排第几个。 “这道门，叫分诊。” “而分诊的本质，不是谁最重。” “是谁最可能被救活。” 这两句话，听起来像同一件事。 其实不是。 因为最重的那个人，可能已经救不回来了。 而最能救活的那个人，可能正在安静地流干血。 第一章 十一点零二分 十一点零二分 那块石头 四分钟 但本院没有导管室 那一车药 那五分钟 第二章 十一点零七分 安静 三秒钟的判断 那个肩膀 那一针 那个决定 那句我要死了 那两个小时 第三章 微观：那道门 那个词 两套规则 那个三十秒 为什么响不等于急 那个安静 插页：那道门上的四张卡 红色 · 立即 黄色 · 紧急 绿色 · 非紧急 黑色 · 无法救治 五项快速评估（30 秒） 战时与平时 一个反直觉的提醒 第四章 微观：三个字母 A：气道 B：呼吸 C：循环 D 和 E 第五章 微观剧场：那一夜 那个醉汉 手术室 那一刀 那三十分钟 第六章 五个人 赵明 沈医生 老韩 小丁 周主任 第七章 心理：谁先谁后 一个不写在指南里的问题 那个偏差 家属的视角 那个不能同时救 那间办公室 第八章 【三厘米】两个三厘米 第一个三厘米 第二个三厘米 差别在哪儿 那个看不见 一句外科的话 第九章 【那个名字】分诊 那个分 那个诊 一个词的重量 第十章 门里门外 不是什么都能治 那个送 那个治不了 那扇门 第十一章 沟通 对最响的 对最安静的 三条 医学史：那辆马车 那个二十六岁的医生 那张卡片 那个年代怎么看他 六十场战役 他死的时候 时间线 落点 第十二章 读完这一篇，你需要掌握的内容 分诊：两套规则 30 秒五项评估 ABCDE 死亡三角 转诊的两个要点 必须记住的数字 三个容易错的地方 三个必须练的动作 一句话总结 附录：教材依据与撰写口径 一、指南与共识依据（可查证） 二、教材与临床通行标准 三、医学史部分 四、人物与情节 五、需要说明的一点 赵明 沈医生 老韩 小丁 周主任 陈师傅 小雅 豆豆 喝醉的男人","chapters":[{"id":"c01","title":"第一章 十一点零二分","kind":"story"},{"id":"c02","title":"第二章 十一点零七分","kind":"story"},{"id":"c03","title":"第三章 微观：那道门","kind":"story"},{"id":"c04","title":"插页：那道门上的四张卡","kind":"insert"},{"id":"c05","title":"第四章 微观：三个字母","kind":"story"},{"id":"c06","title":"第五章 微观剧场：那一夜","kind":"story"},{"id":"c07","title":"第六章 五个人","kind":"story"},{"id":"c08","title":"第七章 心理：谁先谁后","kind":"story"},{"id":"c09","title":"第八章 【三厘米】两个三厘米","kind":"story"},{"id":"c10","title":"第九章 【那个名字】分诊","kind":"story"},{"id":"c11","title":"第十章 门里门外","kind":"story"},{"id":"c12","title":"第十一章 沟通","kind":"story"},{"id":"c13","title":"医学史：那辆马车","kind":"history"},{"id":"c14","title":"第十二章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":true,"kb":96},{"id":"doc-sur-02","course":"surgery","courseName":"外科学","ord":2,"no":"第 2 篇","noShort":"","title":"不烧的肚子","subtitle":"三天，一条阑尾，和一个不出声的老人","seriesTag":"第 2 篇　第四十章 阑尾疾病","brief":"市三院，门诊三楼，外科诊室。 下午四点二十。 一个七十二岁的老太太，被女儿扶进来。 她弯着腰。 一只手按着右下腹，一只手扶着女儿的胳膊。 走路很慢，一步一步。 她坐下的时候，没有立","kw":"市三院，门诊三楼，外科诊室。 下午四点二十。 一个七十二岁的老太太，被女儿扶进来。 她弯着腰。 一只手按着右下腹，一只手扶着女儿的胳膊。 走路很慢，一步一步。 她坐下的时候，没有立刻说话。 她先把外套的扣子解开，把手放在肚子上。 然后才抬头。 “大夫，我肚子疼了三天。” 体温：37.8。 白细胞：11.2。 她女儿说： “她一直说没事，是老胃病。” “今天下午疼得直不起腰，我才把她拉来。” 外科医生林筱，二十八岁，普外第三年。 她让老太太躺下，把被子拉到手推车那一头。 然后把手放上去。 她按了三个地方。 第一个地方，老太太说“有点”。 第二个地方，老太太不说话。 第三个地方，她的腿自己缩了一下。 林筱把手拿开。 老太太松了一口气。 林筱又把手放回去。 老太太吸了一口气，没有出声。 那口气，林筱听见了。 这是外科的第二篇。 第一篇讲的是门——一个人被推进来，先看谁。 这一篇讲的是门里面，第一件要做的事。 摸。 外科医生的一双手，是这套系统里最便宜、最快、也最容易被跳过的一台机器。 一个 CT 要三百块，排队两小时。 一双手不要钱，两分钟。 而这双手能摸出来的东西，有时候 CT 也说不清。 这一篇要讲的，是一个七十二岁女人的肚子。 她疼了三天。 她不烧。 她的白细胞只高了一点点。 她的肚子按下去，是软的。 按书上的标准，她不太像阑尾炎。 但她的阑尾，已经坏死了。 这一篇要回答的问题是： 为什么有些病，在老人身上不出声？ 为什么“不太像”，恰恰是最该开的时候？ 以及，当你摸到一个老人的肚子是软的，你该相信手，还是相信书？ 第一章 三天 三天前的晚上 下午三点四十 十六点二十 那三个地方 十七点整 第二章 那个不烧的体温 那三个动作 为什么反应不大 三层肚皮 为什么不烧 为什么白细胞不高 书上那段话 那本子上的四行 第三章 微观：那条盲管 一条挂在盲肠上的东西 一根没有备用的管子 为什么先疼在脐周 一条肠子里的石头 四个阶段 一个反过来的事实 三条同时变坏的路 第四章 为什么她晚来 走廊里的女儿 她为什么不说 一种被低估的疼 五个理由 数据 一句不能写在病历上的话 第五章 那张 CT 十七点四十五 怎么在 CT 上找阑尾 那一圈灰白 有没有破 为什么是 CT，不是超声 那些不像阑尾的 一个评分 第六章 要不要开 一句话的讨论 书上的那句话 那些可以不开的情况 保守治疗的那条线 风险 第七章 台上 十九点零五 那一管药 三个孔 第一眼看什么 找根部 提起来 根部 冲洗 关 标本 第八章 术后七十二小时 第一天早上 数字 术后发热的时间表 引流管 排气 病理 并发症 出院 第九章 五个人 林筱 沈医生 周主任 老韩 小丁 五个人 第十章 【三厘米】 一个不写在书上的数字 为什么要三厘米 手法 反跳痛 肌紧张 那一双手 第十一章 【那个名字】麦氏点 一个点 那个人 那三年 那个词 第十二章 门里门外 那张纸 三个答案 风险 那个问题 一个补充 术后 下一次 插页：肚子上的九个格子 为什么要分区 格子里的常客 老年急腹症的五个不典型 一张表 一个反直觉的提醒 医学史：一条被认错了名字的管子 一七三五年，一个疝 那个被认错的名字 一八八六年，一个病理学家 一八八九年，一个点和一个切口 那个“观察”的年代 一九八〇年，一个妇科医生 二〇一五年，一场挑战 那三百年 解剖：","chapters":[{"id":"c01","title":"第一章 三天","kind":"story"},{"id":"c02","title":"第二章 那个不烧的体温","kind":"story"},{"id":"c03","title":"第三章 微观：那条盲管","kind":"story"},{"id":"c04","title":"第四章 为什么她晚来","kind":"story"},{"id":"c05","title":"第五章 那张 CT","kind":"story"},{"id":"c06","title":"第六章 要不要开","kind":"story"},{"id":"c07","title":"第七章 台上","kind":"story"},{"id":"c08","title":"第八章 术后七十二小时","kind":"story"},{"id":"c09","title":"第九章 五个人","kind":"story"},{"id":"c10","title":"第十章 【三厘米】","kind":"story"},{"id":"c11","title":"第十一章 【那个名字】麦氏点","kind":"story"},{"id":"c12","title":"第十二章 门里门外","kind":"story"},{"id":"c13","title":"插页：肚子上的九个格子","kind":"insert"},{"id":"c14","title":"医学史：一条被认错了名字的管子","kind":"history"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":false,"kb":130},{"id":"doc-sur-03","course":"surgery","courseName":"外科学","ord":3,"no":"第 3 篇","noShort":"","title":"那颗卡住的石头","subtitle":"一个开饭馆的女人，一颗五年前的结石，和一条只有两毫米的管子","seriesTag":"第 3 篇　第四十四章 胆道疾病","brief":"市三院，急诊，凌晨两点十分。 一个女人被丈夫扶进来。 她弯着腰，双手抱着右上腹。 不是按着。是抱着。 像抱着一个不让孩子跑掉的东西。 她穿一件沾了油点的围裙。 头发乱着。 脸上全是","kw":"市三院，急诊，凌晨两点十分。 一个女人被丈夫扶进来。 她弯着腰，双手抱着右上腹。 不是按着。是抱着。 像抱着一个不让孩子跑掉的东西。 她穿一件沾了油点的围裙。 头发乱着。 脸上全是汗。 眼睛和皮肤，是黄的。 分诊护士看了一眼她的眼白，抬头喊： “这个黄了，优先。” 急诊外科值班的是林筱。 她走过去，看见那个女人在发抖。 不是疼得抖。 是冷得抖。 “冷？” “冷。” “多久了？” “从十二点开始。冷，抖，然后烧。” 体温：39.2。 脉搏：118。 血压：102/64。 林筱伸手，按了她的右上腹。 女人的手立刻抬起来，把林筱的手推开。 然后她自己吸了一口气，停住。 那个动作，林筱认得。 那是手比嘴快。 嘴还没说疼，手已经不让按了。 这是外科的第三篇。 第一篇讲门：先看谁。 第二篇讲肚子：那个不喊的老人。 这一篇讲一颗石头。 这颗石头，五年前就查出来了。 当时的医生说：没症状，不用管。 这句话是对的。 五年后，这句话还是对的。 但她的胆囊，已经不能留了。 这一篇要讲的，是外科里最容易被误解的一句话： “不用管。” “不用管”，不是“不用看”。 “不用管”，是“现在不用动它，但你要知道它在哪儿，什么时候会堵”。 而结石这个东西，最麻烦的不是它大。 是它会走。 它从胆囊走到胆囊管，堵住出口。 它从胆囊管掉进胆总管，堵住整条路。 它走到壶腹部，堵住胰管。 三个位置，三种病，三种处理。 这一篇要回答的是： 一颗不疼的结石，为什么可以不切？ 一颗开始疼的结石，为什么必须切？ 而当它堵住了那条只有两三毫米的管子，为什么先要“通”，再要“切”？ 第一章 凌晨两点 那个灶台 那一夜 那只手 Murphy 征 那一层薄薄的抵抗 那三句话 抽血 第二章 微观：一个袋子和一条管子 那个袋子 那条管子 三岔口 那个三角 胆汁 那颗石头怎么来的 三种石头 第三章 堵在哪，疼在哪 四个落点 胆囊炎是怎么来的 胆管炎是怎么来的 三联与五联 为什么黄 一个查体的细节 那六小时 第四章 那张超声和那管血 报告 那条双边 为什么首选超声 那管血 三个数字的分量 一管血的另一种读法 一个数字：11 毫米 第五章 先通还是先切 三条路 为什么不是第三条 那条原则 什么时候切胆囊 一个反过来的选择 那张会诊单 第六章 台上：两根管子 第一根：从嘴里进去 那一下 切开那圈肌肉 网篮 那根鼻胆管 六个小时以后 那个并发症 第二根：三个孔 那一团粘住的 那个三角 剥下来 那个袋子 第七章 术后：那管引流液 第一天 三个颜色 第二天，那点黄 病理 出院 一句话 第八章 五个人 林筱 沈医生 周主任 老韩 小丁 李医生 第九章 【三厘米】那个三角 三厘米见方 为什么不能“看一眼就夹” 三个确认 那条胆囊动脉 那个三毫米 第十章 【那个名字】墨菲 那只手 那个人 另一个名字 那个词 第十一章 门里门外 女儿赶回来 那个“先”字 五年前那句话 一个误会 那句“不开刀” 出院那天 插页：黄，是从哪儿黄的 三种黄 一张表 三联与五联 一颗石头的四个落点 一个反直觉的提醒 医学史：从一条大切口到四个小孔 很久以前，胆汁是一种性格 一八六七年，一个美国乡村医生 一八八二年，一个德国人 一九六八年，一根会弯的管子 一九八五年，一个被批评的德国人 那根管子，和那四个孔 解剖：一个袋子，一条管子，一个危险的三角 结石是怎么","chapters":[{"id":"c01","title":"第一章 凌晨两点","kind":"story"},{"id":"c02","title":"第二章 微观：一个袋子和一条管子","kind":"story"},{"id":"c03","title":"第三章 堵在哪，疼在哪","kind":"story"},{"id":"c04","title":"第四章 那张超声和那管血","kind":"story"},{"id":"c05","title":"第五章 先通还是先切","kind":"story"},{"id":"c06","title":"第六章 台上：两根管子","kind":"story"},{"id":"c07","title":"第七章 术后：那管引流液","kind":"story"},{"id":"c08","title":"第八章 五个人","kind":"story"},{"id":"c09","title":"第九章 【三厘米】那个三角","kind":"story"},{"id":"c10","title":"第十章 【那个名字】墨菲","kind":"story"},{"id":"c11","title":"第十一章 门里门外","kind":"story"},{"id":"c12","title":"插页：黄，是从哪儿黄的","kind":"insert"},{"id":"c13","title":"医学史：从一条大切口到四个小孔","kind":"history"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":false,"kb":115},{"id":"doc-sur-04","course":"surgery","courseName":"外科学","ord":4,"no":"第 4 篇","noShort":"","title":"回不去的包","subtitle":"八年疝气，一个下午，和那句“推回去就好了”","seriesTag":"第 4 篇　第三十五章 腹外疝","brief":"市三院，急诊外科，晚上八点四十。 一个六十七岁的男人，躺在推床上。 他侧着身，两条腿蜷起来，一只手按着右侧腹股沟。 额头上有汗。 他叫马德福，退休公交司机。 开了三十五年 3 路车","kw":"市三院，急诊外科，晚上八点四十。 一个六十七岁的男人，躺在推床上。 他侧着身，两条腿蜷起来，一只手按着右侧腹股沟。 额头上有汗。 他叫马德福，退休公交司机。 开了三十五年 3 路车。 他说话声音不大，但很清楚。 “大夫，我这个包，八年了。” “以前推一下就回去。” “今天推不回去了。” 林筱把帘子拉上。 她让他把裤子褪到膝盖。 右侧腹股沟，鼓起一个包。 大约拳头大。 皮肤绷着，发红。 她伸手，轻轻碰了一下。 老马“嗯”了一声，肚子绷起来。 “疼？” “疼。” “多久了？” “下午三点开始。” “五个多小时了。” 林筱把手放上去，试着往里推。 包很硬。 推不动。 像推一堵墙。 她收回手。 老马看着她。 “大夫，是不是得开刀了？” 这是外科的第四篇。 第一篇讲门，先看谁。 第二篇讲肚子，那个不喊的老人。 第三篇讲一颗石头，先通哪一段。 这一篇讲一个包。 一个包，鼓出来，又回去。 八年。 他用手推，用疝带勒，用衣服遮。 他跟所有人说：没事，不疼。 直到有一天，它不回去了。 这一篇要讲的，是外科里最“小”的一个病，和最“大”的一个道理。 疝，是小手术。 一个补片，半个小时，第二天就能下床。 但嵌顿疝，是急症。 一段肠子卡在那儿，几个小时，就可能坏死。 而这两件事之间，隔着的，往往只是一个人的一句“不碍事”。 这一篇要回答的是： 一个不疼的包，为什么要开？ 一个能推回去的包，为什么不能一直推？ 而当它推不回去的时候，为什么医生反而不让你推了？ 第一章 那个包 八年前 那个疝带 推了八年 女儿的话 一周前 那个下午 那五个小时 第二章 推不回去的那天 急诊 三个动作 听 那张片子 CT 那三个问题 为什么不推 一句话 第三章 微观：一条四厘米的通道 那个三角 七层 那条通道 两条路 为什么是右侧 诱因 那个口 第四章 卡住之后 先堵静脉 后堵动脉 三个后果 三种特殊的 为什么老人更危险 那五个小时 第五章 那双手和那张片子 一个门诊病人 一个动作的区别 那张表 几个不像疝的 急诊的打法 那张片子的三种信息 第六章 推还是不推 书上还留着这一条 手法复位怎么做 马德福为什么不行 推回去之后 术前的那一个小时 麻醉 第七章 台上 二十三点四十 找到疝囊 打开 松开那个口 判断活力 那十分钟 再确认一遍 还要看一眼腹腔 结扎疝囊 修那个口 Bassini 关 第八章 术后：第二天早上 排气 那个肿 三个并发症 出院 三个月 第九章 五个人 林筱 沈医生 周主任 老韩 小丁 马晓兰 第十章 【三厘米】三个位置 第一个两厘米 第二个四厘米 第三个三厘米 第十一章 【那个名字】疝 那个词 三个人 那一张网 第十二章 门里门外 那张同意书 一个专业的问题 老马的话 那句早知道 那副假牙 插页：五种疝，五个名字 按“能不能回去”分 三个特殊名字 危险信号 疝带为什么不好 医学史：一根带子，和两千年 很久以前 十九世纪，麻醉和无菌 一八八七年，巴西尼 一九四五年，肖尔代斯 一九八九年，李金斯坦 一九九〇年代，腹腔镜 两千年 第十三章 读完这一篇，你需要掌握的内容 腹股沟区：一块薄弱的三角 斜疝与直疝 腹外疝的四种临床类型 三个特殊类型 嵌顿疝的处理原则 台上：判断肠管活力 修补方式的选择 什么时候必须手术 术后与随访 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 ","chapters":[{"id":"c01","title":"第一章 那个包","kind":"story"},{"id":"c02","title":"第二章 推不回去的那天","kind":"story"},{"id":"c03","title":"第三章 微观：一条四厘米的通道","kind":"story"},{"id":"c04","title":"第四章 卡住之后","kind":"story"},{"id":"c05","title":"第五章 那双手和那张片子","kind":"story"},{"id":"c06","title":"第六章 推还是不推","kind":"story"},{"id":"c07","title":"第七章 台上","kind":"story"},{"id":"c08","title":"第八章 术后：第二天早上","kind":"story"},{"id":"c09","title":"第九章 五个人","kind":"story"},{"id":"c10","title":"第十章 【三厘米】三个位置","kind":"story"},{"id":"c11","title":"第十一章 【那个名字】疝","kind":"story"},{"id":"c12","title":"第十二章 门里门外","kind":"story"},{"id":"c13","title":"插页：五种疝，五个名字","kind":"insert"},{"id":"c14","title":"医学史：一根带子，和两千年","kind":"history"},{"id":"c15","title":"第十三章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c16","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":16,"hasChecklist":true,"kb":101},{"id":"doc-sur-05","course":"surgery","courseName":"外科学","ord":5,"no":"第 5 篇","noShort":"","title":"切多少","subtitle":"一个不疼的硬块，两个手术，和那句“切干净才安心”","seriesTag":"第 5 篇　第二十六章 乳房疾病","brief":"市三院，乳腺外科门诊，上午十点二十。 一个四十六岁的女人，坐在诊室门口。 她手里捏着一张超声单。 捏了很久，纸角软了。 叫号。 她进去，坐下。 林筱问： “怎么不舒服？” 她把手放","kw":"市三院，乳腺外科门诊，上午十点二十。 一个四十六岁的女人，坐在诊室门口。 她手里捏着一张超声单。 捏了很久，纸角软了。 叫号。 她进去，坐下。 林筱问： “怎么不舒服？” 她把手放在右胸外侧。 “这儿，有个硬块。” “什么时候发现的？” “三个月前。” “为什么现在才来？” 她没有回答。 她低下头，看着那张超声单。 这是外科的第五篇。 第一篇讲门，先看谁。 第二篇讲肚子，那个不喊的老人。 第三篇讲石头，先通哪一段。 第四篇讲包，推不回去的那天。 这一篇讲一个硬块。 乳腺癌，是女性最常见的恶性肿瘤。 也是外科里，最让人害怕的一个词。 因为它在乳房上。 乳房不只是器官。 它是身体，是性别，是镜子，是别人看你的方式，是你自己看自己的方式。 所以“切多少”，在别的病上是一个技术问题。 在乳腺癌上，是一个人的问题。 这一篇要讲的，是一个四十六岁的女人。 她母亲五十二岁死于乳腺癌。 她摸到硬块三个月，不敢查。 查出来以后，她跟医生说： “切干净点，全切。” 而医生要说的是另一句话： “切得多，不等于更安全。” 第一章 洗澡的时候 三个月前 她母亲 为什么不去 这三个月 女儿的话 门诊 第二章 那三张单子 视诊 触诊 超声 钼靶 为什么不能直接切 那根针 那三天 第三章 微观：一棵树 那棵树 那层韧带 三条路 那为什么算“全身病” 那张病理 分期 第四章 切多少 两种手术 书上的话 那句话 为什么还要放疗 不能保乳的情况 腋窝怎么办 那天下午 第五章 她母亲的影子 二十年前 三个不一样 家族史 基因检测的两面 多学科讨论 她的条件 第六章 台上 那一针 九点 切口 找那个东西 缝线 那二十分钟 腋窝 放那几个小东西 关 标本 第七章 术后 石蜡病理 多基因检测 放疗 内分泌治疗 那间屋子 复查 第八章 五个人 林筱 周主任 沈医生 老韩 王姐 陈建国 第九章 【三厘米】那个边 一个边 三厘米的来处 为什么当场要看 那个数字 那个“墨” 第十章 【那个名字】库珀 那层膜 那个“根治” 那一场试验 第十一章 门里门外 怎么跟女儿说 学校 镜子 放疗 一年后 那句话 插页：三个数字，一张表 第一个数字：40 第二个数字：BI-RADS 第三个数字：5 一张随访表 危险信号 一个提醒 医学史：从“切得越多”到“切得越准” 一八九四年，那一刀 那个问题 一九七〇年代，一场试验 一九九〇年代，那一枚淋巴结 一九九八年，那个靶向药 今天 第十二章 读完这一篇，你需要掌握的内容 临床表现：那个不疼的硬块 高危因素 诊断：三张单子 分期与分型 手术方式 保乳与全切：生存等效 切缘 术后治疗 随访 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 10 版，第二十六章 乳房疾病） 临床通行标准（教材外，已在正文中说明） 医学史部分（教材外，公开医学史与文献） 人物与情节 需要说明的一点 唐丽华 陈建国 唐小雨 林筱 周主任 沈医生 王姐 老韩","chapters":[{"id":"c01","title":"第一章 洗澡的时候","kind":"story"},{"id":"c02","title":"第二章 那三张单子","kind":"story"},{"id":"c03","title":"第三章 微观：一棵树","kind":"story"},{"id":"c04","title":"第四章 切多少","kind":"story"},{"id":"c05","title":"第五章 她母亲的影子","kind":"story"},{"id":"c06","title":"第六章 台上","kind":"story"},{"id":"c07","title":"第七章 术后","kind":"story"},{"id":"c08","title":"第八章 五个人","kind":"story"},{"id":"c09","title":"第九章 【三厘米】那个边","kind":"story"},{"id":"c10","title":"第十章 【那个名字】库珀","kind":"story"},{"id":"c11","title":"第十一章 门里门外","kind":"story"},{"id":"c12","title":"插页：三个数字，一张表","kind":"insert"},{"id":"c13","title":"医学史：从“切得越多”到“切得越准”","kind":"history"},{"id":"c14","title":"第十二章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":true,"kb":99},{"id":"doc-sur-06","course":"surgery","courseName":"外科学","ord":6,"no":"第 6 篇","noShort":"","title":"零点九厘米","subtitle":"一颗黄豆大的癌，和一场关于“要不要动它”的争论","seriesTag":"第 6 篇　第二十五章 颈部疾病","brief":"市三院，甲状腺外科门诊，下午两点。 一个三十九岁的女人，坐在诊室外面。 她手里拿着一份体检报告。 报告上有一行字被红笔圈了起来。 叫号。 她进去，把报告放在桌上。 “大夫，我这个，","kw":"市三院，甲状腺外科门诊，下午两点。 一个三十九岁的女人，坐在诊室外面。 她手里拿着一份体检报告。 报告上有一行字被红笔圈了起来。 叫号。 她进去，把报告放在桌上。 “大夫，我这个，是不是癌？” 林筱拿起报告。 甲状腺超声：右叶中部，低回声结节，0.9 厘米。 边界不规则，内见点状强回声。 纵横比大于 1。 TI-RADS 5 类。 下面还有一行。 “建议细针穿刺活检。” 林筱抬头看她。 她很瘦，穿着银行的工装，胸前别着工牌。 手指绞在一起。 “你先坐。” “我们一步一步来。” 这是外科的第六篇。 第一篇讲门，先看谁。 第二篇讲肚子，那个不喊的老人。 第三篇讲石头，先通哪一段。 第四篇讲包，推不回去的那天。 第五篇讲硬块，切多少。 这一篇讲一颗很小的东西。 零点九厘米。 比一颗黄豆大一点。 它是癌。 但它可能是你身上，最不着急的一个癌。 这一篇要讲的，是一个很现代的问题。 过去的医学，问题是“查不出来”。 现在的医学，问题是“查出来太多”。 高分辨率超声，能把甲状腺里两三毫米的东西都看见。 于是，很多人被查出一个自己一辈子都不会知道的“癌”。 然后，被切掉整个甲状腺。 然后，一辈子吃药。 然后，声音可能变哑，手脚可能发麻。 而那个癌，可能一辈子都不会长大。 这一篇要回答的是： 一个 0.9 厘米的癌，要不要切？ 切多少？全切，还是切一半？ 以及，当一个人说“切干净我安心”，医生该怎么说“不用切那么多”？ 第一章 一张体检单 那个红圈 三天 门诊 那根针 结果 第二章 那颗黄豆 那一句话 书上的四种 为什么叫“懒癌” 但“懒”不是“不咬人” 一个国家的教训 看什么情况 第三章 微观：一只蝴蝶 那只蝴蝶 两根动脉 两条神经 四颗小豆 那个韧带 那几平方厘米 第四章 切多少 她要全切 书上的七条 书上的六条 那半个腺体 那七个字 中央区 观察这一条路 第五章 姑姑的脖子 那个疤 那半年 那次抽筋 那些药 她不后悔 那个决定 那句话 第六章 台上 八点半 那条线 上极 找那根神经 那四颗豆 那个韧带 峡部 中央区 冰冻 关 第七章 术后 第一天 那两只手 那一片药 复查 那道疤 五个人 第八章 【三厘米】三个一厘米 第一个一厘米 第二个一厘米 第三个一厘米 三个一厘米 第九章 【那个名字】甲状腺 那个盾 那个瑞士人 那个代价 第十章 门里门外 那通电话 那个抽屉 那台柜台 那场讲座 那句话 插页：一张表，三个问题 查出结节，先看三个数 三个问题 术后六件事 一个提醒 医学史：那一刀，和那一颗药 十九世纪，那一刀 那个瑞士人 那颗药 那个“懒”的发现 三件事 第十一章 读完这一篇，你需要掌握的内容 甲状腺结节有多常见 什么时候要警惕恶性 检查顺序 甲状腺癌四种类型 切多少：全切的七条指征 切多少：腺叶切除的六个条件 中央区清扫 术后治疗 并发症 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 10 版，第二十五章 颈部疾病） 临床通行标准与文献（教材外，已在正文中说明） 医学史部分（教材外，公开医学史） 人物与情节 需要说明的一点 周慧 她丈夫老吴 她姑姑周美凤 她同事小范 林筱 周主任 沈医生 老韩 小丁","chapters":[{"id":"c01","title":"第一章 一张体检单","kind":"story"},{"id":"c02","title":"第二章 那颗黄豆","kind":"story"},{"id":"c03","title":"第三章 微观：一只蝴蝶","kind":"story"},{"id":"c04","title":"第四章 切多少","kind":"story"},{"id":"c05","title":"第五章 姑姑的脖子","kind":"story"},{"id":"c06","title":"第六章 台上","kind":"story"},{"id":"c07","title":"第七章 术后","kind":"story"},{"id":"c08","title":"第八章 【三厘米】三个一厘米","kind":"story"},{"id":"c09","title":"第九章 【那个名字】甲状腺","kind":"story"},{"id":"c10","title":"第十章 门里门外","kind":"story"},{"id":"c11","title":"插页：一张表，三个问题","kind":"insert"},{"id":"c12","title":"医学史：那一刀，和那一颗药","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":87},{"id":"doc-sur-07","course":"surgery","courseName":"外科学","ord":7,"no":"第 7 篇","noShort":"","title":"那点血","subtitle":"半年痔疮，一次肠镜，和那句“能不能不挂袋子”","seriesTag":"第 7 篇　第四十一章 结、直肠与肛管疾病","brief":"市三院，胃肠外科门诊，下午三点。 一个五十四岁的女人，坐在诊室外面。 她穿得很整齐。 头发刚烫过，卷得很服帖。 手里捏着一张纸巾。 叫号。 她进来，坐下。 林筱问： “怎么不舒服？","kw":"市三院，胃肠外科门诊，下午三点。 一个五十四岁的女人，坐在诊室外面。 她穿得很整齐。 头发刚烫过，卷得很服帖。 手里捏着一张纸巾。 叫号。 她进来，坐下。 林筱问： “怎么不舒服？” 她低头看了一下手里的纸巾。 “便血。” “多久了？” “半年。” “看过吗？” “看过。” “说是痔疮。” 她从包里拿出一个盒子。 马应龙。 用了一半。 这是外科的第八篇。 第一篇讲门，先看谁。 第二篇讲肚子，那个不喊的老人。 第三篇讲石头，先通哪一段。 第四篇讲包，推不回去的那天。 第五篇讲硬块，切多少。 第六篇讲一颗黄豆大的癌。 第七篇讲一个口袋。 这一篇，讲一根管子。 直肠。 十五厘米长。 上面接着乙状结肠，下面接着肛门。 它管着一件事：把大便存住，然后在你允许的时候，放出去。 而它得癌的时候，最早给的信号，往往只有两个字。 出血。 出血，太常见了。 十人九痔。 便血，就是痔疮。 这个推理，害了很多人。 这一篇要讲的，是一个超市店长。 她爱干净，爱跳舞，一天换两次内裤。 她最怕的一件事，是身上挂一个袋子。 而她的肿瘤，距肛缘六厘米。 六厘米，是一个很尴尬的距离。 保得住，还是保不住。 就在这几厘米之间。 第一章 那点血 半年前 三个变化 那天 门诊 那根手指 沉默 那张化验单 那天晚上 第二章 那根镜子 前一晚 那根管子 三天 三个问题 那张片子 那行字 第三章 微观：一根管子 一米五和十五 三段 一个信封 那个“TME” 四根血管 三条淋巴路 那圈肌肉 第四章 距离就是命运 一点五厘米 三种术式 那条分界 但有个代价 那个袋子 她的选择 第五章 先放疗 为什么要等 定位 二十八次 第三周 第五周 那个等待 复查 第六章 台上 那个体位 五个孔 那根血管 那个平面 那两条神经 断 接 那个袋子 关 第七章 术后 那间造口门诊 病理 三个月 那半年 三件事 一年后 第八章 五个人 林筱 周主任 沈医生 老韩 陈老师 孙丽娟 第九章 【三厘米】那几厘米 一条竖线 三个数 那两毫米 那句话 第十章 【那个名字】三个人的三个年份 一九〇八，迈尔斯 一九四八，迪克森 一九八二，希尔德 三个年份 第十一章 门里门外 女儿 老宋 那个病友 那句话 插页：三个问题，一张表 便血，先问三个问题 一句话 什么人该做肠镜 造口护理五条 LARS 五条 一个提醒 医学史：那个信封 一九〇八，那一刀 一九四八，那一接 一九八二，那层膜 那场试验 那条线 第十二章 读完这一篇，你需要掌握的内容 便血不等于痔疮 诊断 手术方式由“距离”决定 TME：全直肠系膜切除 术前新辅助放化疗 保肛的代价 预防性造口 术后辅助治疗与随访 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 10 版，第四十一章 结、直肠与肛管疾病） 临床通行标准与文献（教材外，已在正文中说明） 医学史部分（教材外，公开医学史） 人物与情节 需要说明的一点 孙丽娟 老宋 孙悦 林筱 周主任 沈医生 陈老师 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那点血","kind":"story"},{"id":"c02","title":"第二章 那根镜子","kind":"story"},{"id":"c03","title":"第三章 微观：一根管子","kind":"story"},{"id":"c04","title":"第四章 距离就是命运","kind":"story"},{"id":"c05","title":"第五章 先放疗","kind":"story"},{"id":"c06","title":"第六章 台上","kind":"story"},{"id":"c07","title":"第七章 术后","kind":"story"},{"id":"c08","title":"第八章 五个人","kind":"story"},{"id":"c09","title":"第九章 【三厘米】那几厘米","kind":"story"},{"id":"c10","title":"第十章 【那个名字】三个人的三个年份","kind":"story"},{"id":"c11","title":"第十一章 门里门外","kind":"story"},{"id":"c12","title":"插页：三个问题，一张表","kind":"insert"},{"id":"c13","title":"医学史：那个信封","kind":"history"},{"id":"c14","title":"第十二章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":true,"kb":91},{"id":"doc-sur-08","course":"surgery","courseName":"外科学","ord":8,"no":"第 8 篇","noShort":"","title":"那条堵住的河","subtitle":"十五年乙肝，一口血，和一场“改道”与“断流”的选择","seriesTag":"第 8 篇　第四十三章 门静脉高压症","brief":"市三院，急诊抢救室，凌晨一点二十。 一个五十二岁的男人，躺在抢救床上。 嘴边有血。 胸前的衣服上，一大片暗红色。 床边的地上，有一摊。 他妻子站在床尾，手里拎着一个塑料袋。 袋子里","kw":"市三院，急诊抢救室，凌晨一点二十。 一个五十二岁的男人，躺在抢救床上。 嘴边有血。 胸前的衣服上，一大片暗红色。 床边的地上，有一摊。 他妻子站在床尾，手里拎着一个塑料袋。 袋子里，是一件换下来的外套。 湿的。 红的。 护士在报数： “血压 92 比 58。” “心率 118。” “血氧 96。” “血红蛋白 78。” 急诊科医生在喊： “两条通路，快速补液。” “备血，四个单位。” “生长抑素，静推，然后泵入。” “叫消化内科，急诊内镜。” 那个男人，眼睛半睁着。 他看着天花板。 嘴唇在动。 “我……没事……” 这是外科的第九篇。 第一篇讲门，先看谁。 第二篇讲肚子，那个不喊的老人。 第三篇讲石头，先通哪一段。 第四篇讲包，推不回去的那天。 第五篇讲硬块，切多少。 第六篇讲一颗黄豆大的癌。 第七篇讲一个口袋。 第八篇讲一根管子。 这一篇，讲一条河。 门静脉。 它把肠子吸收来的血，送回肝里。 每分钟一千多毫升。 像一条河。 而肝硬化，把这条河的下游堵住了。 水流不过去，水位就涨。 涨到一定程度，水要找别的路走。 于是，它从食管下段、胃底那些细小的血管里，挤出去。 那些血管，被撑成一条一条鼓起来的“蚯蚓”。 它们叫食管胃底静脉曲张。 某一天，其中一条破了。 血，从嘴里喷出来。 这一篇要回答的是： 这口血，怎么止？ 止住以后，怎么防止它再出？ “改道”和“断流”，选哪个？ 以及，一个喝了十几年酒的人，为什么戒不掉？ 第一章 那口血 十五年 三天前 那通电话 抢救室 那袋血 林筱 那句话 第二章 那根管子 三点 那面墙 那个圈 退镜 那个备用 回到病房 第三章 微观：一条河 那条河 那个压力 四个出口 为什么第一条最容易破 三型 第四章 压力从哪来 那块肝 两个因素 四个后果 那张评分 那句话 第五章 止住以后 两种预防 两条路 但还有第三件事 三条路 那句老话 儿子的电话 第六章 改道还是断流 MDT 三条路 为什么选断流 但要说清楚 那个决定 第七章 台上 七点半 那条切口 先切脾 断流 那七厘米 那个胃 关 第八章 术后 第二天 第五天 第七天 肝性脑病 出院 三个月 一年后 第九章 五个人 林筱 周主任 沈医生 老韩 小丁 郑国强 第十章 【三厘米】那七厘米 一个距离 三组血管 那道疤 第十一章 【那个名字】门静脉 那道门 那个评分 第十二章 门里门外 那句对不起 抗病毒 那个病友 那个酒柜 那个书柜 插页：三口血，一张表 呕血，先做三件事 三腔二囊管的四个注意 Child-Pugh 评分 三种手术的代价 一个提醒 医学史：从一条狗到一根支架 一八七七，一条狗 一九四五年，那个“断” 一九六九，那根支架 那条更远的路 三条路 第十三章 读完这一篇，你需要掌握的内容 门静脉高压症是什么 四个交通支 分型与病因 临床表现 Child-Pugh 分级 急性出血的处理顺序 断流与分流的取舍 贲门周围血管离断术的要点 术后管理 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 10 版，第四十三章 门静脉高压症） 临床通行标准与文献（教材外，已在正文中说明） 医学史部分（教材外，公开医学史） 人物与情节 需要说明的一点 郑国强 李梅 郑浩 林筱 周主任 沈医生 消化内科张医生 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那口血","kind":"story"},{"id":"c02","title":"第二章 那根管子","kind":"story"},{"id":"c03","title":"第三章 微观：一条河","kind":"story"},{"id":"c04","title":"第四章 压力从哪来","kind":"story"},{"id":"c05","title":"第五章 止住以后","kind":"story"},{"id":"c06","title":"第六章 改道还是断流","kind":"story"},{"id":"c07","title":"第七章 台上","kind":"story"},{"id":"c08","title":"第八章 术后","kind":"story"},{"id":"c09","title":"第九章 五个人","kind":"story"},{"id":"c10","title":"第十章 【三厘米】那七厘米","kind":"story"},{"id":"c11","title":"第十一章 【那个名字】门静脉","kind":"story"},{"id":"c12","title":"第十二章 门里门外","kind":"story"},{"id":"c13","title":"插页：三口血，一张表","kind":"insert"},{"id":"c14","title":"医学史：从一条狗到一根支架","kind":"history"},{"id":"c15","title":"第十三章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c16","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":16,"hasChecklist":true,"kb":90},{"id":"doc-sur-09","course":"surgery","courseName":"外科学","ord":9,"no":"第 9 篇","noShort":"","title":"那个会跳的包","subtitle":"一个不疼的瘤子，五厘米八，和“开刀”或“打伞”的选择","seriesTag":"第 9 篇　第三十三章 主动脉疾病","brief":"市三院，血管外科门诊，上午十点。 一个六十八岁的男人，坐在诊室外面。 他很壮，肩膀宽，坐着的时候背挺得很直。 像当过兵，或者当过体育老师。 叫号。 他进去，坐下。 “大夫，我肚子上","kw":"市三院，血管外科门诊，上午十点。 一个六十八岁的男人，坐在诊室外面。 他很壮，肩膀宽，坐着的时候背挺得很直。 像当过兵，或者当过体育老师。 叫号。 他进去，坐下。 “大夫，我肚子上有个包。” “什么样的包？” “会跳。” “躺下，我摸一下。” 林筱把手放在他肚子上。 肚脐上方，正中，偏左一点。 摸到了。 一个东西。 大约拳头大。 有弹性。 一跳一跳。 跟着他的心跳。 她把手拿开。 那个包，还在跳。 这是外科的第十篇。 第一篇讲门，先看谁。 第二篇讲肚子，那个不喊的老人。 第三篇讲石头，先通哪一段。 第四篇讲包，推不回去的那天。 第五篇讲硬块，切多少。 第六篇讲一颗黄豆大的癌。 第七篇讲一个口袋。 第八篇讲一根管子。 第九篇讲一条河。 这一篇，讲一根水管。 主动脉。 人体最粗的一根动脉。 从心脏出来，穿过胸腔，穿过肚子，到骨盆，分成两根，去两条腿。 肚子那一段，叫腹主动脉。 直径两厘米左右。 它老了，会扩张。 扩到正常的一点五倍以上，就叫动脉瘤。 而它破了，血会在几分钟内流满腹腔。 死亡率，百分之八十以上。 这一篇要讲的，是一个体育老师。 他肚子上有一个会跳的包。 他不疼。 他不想开刀。 这一篇要回答的是： 一个不疼的瘤子，为什么要开？ 五厘米，为什么是一个坎？ “开刀”和“打伞”，选哪个？ 以及，一个破了就死的东西，为什么可以“观察”？ 第一章 那个包 老赵 三个月前 他没去 儿子 第二章 五厘米八 那只手 CTA 那个五 那句话 第三章 微观：一根水管 那根管子 那三层 什么叫动脉瘤 为什么在肾下面 那个“颈” 那两根腿 那个“壁” 第四章 为什么会破 一个公式 那个恶性循环 为什么是五 破裂是什么样 先兆 三件事 第五章 开还是不开 那一条指征 风险评估 那个比较 王秀兰的话 那句话 第六章 开刀还是打伞 两条路 一个比喻 两种的差别 长期证据 他的条件 他选了 那个决定 第七章 台上 早上八点 两条腿 主体支架 两条腿的支架 那个漏 关 第八章 术后 第一天 那个 CTA 三个月 一年 那个对比 一年半以后 第九章 五个人 林筱 周主任 沈医生 老韩 小丁 宋长庚 第十章 【三厘米】那一点五厘米 一个门槛 第二个数 三个数 那句话 第十一章 【那个名字】动脉瘤 那个词 那个法国人 那个阿根廷人 两条路 第十二章 门里门外 老赵的影子 王秀兰 儿子 那句话 那个决定 插页：一个会跳的包，三个动作 什么时候要摸 怎么摸 三个危险信号 破裂了怎么办 术后随访 一个提醒 医学史：从结扎到支架 很久以前 一九五一，那一接 一九五二，那根管子 一九九一，那把伞 那些试验 两条路 第十三章 读完这一篇，你需要掌握的内容 什么是主动脉瘤 为什么会破 手术指征 破裂的表现 两种治疗方式 EVAR 的解剖条件 EVAR 的并发症与随访 危险因素与预防 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 10 版，第三十三章 主动脉疾病） 临床通行标准与文献（教材外，已在正文中说明） 医学史部分（教材外，公开医学史） 人物与情节 需要说明的一点 宋长庚 他妻子王秀兰 他儿子宋涛 老赵 林筱 周主任 沈医生 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那个包","kind":"story"},{"id":"c02","title":"第二章 五厘米八","kind":"story"},{"id":"c03","title":"第三章 微观：一根水管","kind":"story"},{"id":"c04","title":"第四章 为什么会破","kind":"story"},{"id":"c05","title":"第五章 开还是不开","kind":"story"},{"id":"c06","title":"第六章 开刀还是打伞","kind":"story"},{"id":"c07","title":"第七章 台上","kind":"story"},{"id":"c08","title":"第八章 术后","kind":"story"},{"id":"c09","title":"第九章 五个人","kind":"story"},{"id":"c10","title":"第十章 【三厘米】那一点五厘米","kind":"story"},{"id":"c11","title":"第十一章 【那个名字】动脉瘤","kind":"story"},{"id":"c12","title":"第十二章 门里门外","kind":"story"},{"id":"c13","title":"插页：一个会跳的包，三个动作","kind":"insert"},{"id":"c14","title":"医学史：从结扎到支架","kind":"history"},{"id":"c15","title":"第十三章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c16","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":16,"hasChecklist":true,"kb":84},{"id":"doc-sur-10","course":"surgery","courseName":"外科学","ord":10,"no":"第 10 篇","noShort":"","title":"那条凉了的腿","subtitle":"六个小时，五个 P，和一次没吃对的药","seriesTag":"第 10 篇　第三十四章 周围血管与淋巴疾病","brief":"市三院，急诊外科，晚上九点四十。 一个七十二岁的老太太，躺在推床上。 她的一条腿，伸得笔直。 另一条腿，蜷着。 她一直在喊。 “疼……疼死我了……” 她女儿在旁边，握着她的手。 医","kw":"市三院，急诊外科，晚上九点四十。 一个七十二岁的老太太，躺在推床上。 她的一条腿，伸得笔直。 另一条腿，蜷着。 她一直在喊。 “疼……疼死我了……” 她女儿在旁边，握着她的手。 医生在问： “哪条腿？” “右腿。” “什么时候开始疼的？” “五点半。” “怎么疼？” “突然的。像有人拿刀，从大腿根往下割。” 医生掀开被子。 右腿。 从大腿中段往下，是白的。 左腿，是粉的。 两条腿放在一起，颜色不一样。 护士拿来了多普勒。 探头放在足背动脉上。 没有声音。 放在胫后动脉上。 没有声音。 医生抬头。 “叫血管外科。” “急诊手术。” 这是外科的第十一篇。 第一篇讲门，先看谁。 第二篇讲肚子，那个不喊的老人。 第三篇讲石头，先通哪一段。 第四篇讲包，推不回去的那天。 第五篇讲硬块，切多少。 第六篇讲一颗黄豆大的癌。 第七篇讲一个口袋。 第八篇讲一根管子。 第九篇讲一条河。 第十篇讲一根水管。 这一篇，讲一个塞子。 一条腿，突然不流血了。 不是慢慢不流。 是突然。 像有人在水管里，塞了一个塞子。 而肌肉，等不了太久。 六到十二个小时，它就开始坏死。 坏死以后，就算你把塞子取出来，血流回去，也救不回来。 甚至更糟。 因为坏死的肌肉，会把毒素放回血里。 这一篇要回答的是： 一条突然凉了的腿，怎么判断它还剩多少时间？ “五个 P”，是哪五个？ 取栓，怎么取？ 以及，一个吃了十年抗凝药的人，为什么会突然栓塞？ 第一章 那条腿 十年 那次牙龈出血 五点半 六点 急诊 那三个问题 第二章 五个 P 那五个字 那条分界 那个分级 多普勒 CTA 为什么是栓塞，不是血栓 那句话 第三章 微观：一个塞子 那条路 为什么卡在分叉 那个塞子从哪来 三个来源 一个全身的问题 那句老话 第四章 肌肉能等多久 那条时间线 为什么神经最先坏 再灌注 一个反问 她的时间 第五章 取还是溶 三条路 为什么选取栓 那把球囊 溶栓用在哪 那个风险 那句话 第六章 台上 二十三点十分 那条切口 切开 近端 远端 造影 那条腿 第七章 术后 ICU 那条小腿 那条切口 那个脚趾 那句话 出院 六个月 第八章 五个人 林筱 周主任 沈医生 老韩 小丁 罗桂芳 第九章 【三厘米】那一掌宽 那条分界 三个分界 那一掌宽的意义 第十章 【那个名字】福格蒂 一九六三年 那个 5P 第十一章 门里门外 那句“我怕出血” 女儿 老陈 那个药盒 那句话 插页：五个 P，一个钟 一条腿突然凉了，看五个 P 用一个钟算时间 到急诊，医生会做 房颤的人，为什么要抗凝 术后的三个危险 一个提醒 医学史：那根小气球 很久以前 一九六三，那个气球 那五个字母 两条路 第十二章 读完这一篇，你需要掌握的内容 什么是动脉栓塞 栓子的来源 5P 分级与时限 诊断 治疗 术后三大危险 出院与随访 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 10 版，第三十四章 周围血管与淋巴疾病） 临床通行标准与文献（教材外，已在正文中说明） 医学史部分（教材外，公开医学史） 人物与情节 需要说明的一点 罗桂芳 她女儿罗敏 她老伴老陈 林筱 周主任 沈医生 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那条腿","kind":"story"},{"id":"c02","title":"第二章 五个 P","kind":"story"},{"id":"c03","title":"第三章 微观：一个塞子","kind":"story"},{"id":"c04","title":"第四章 肌肉能等多久","kind":"story"},{"id":"c05","title":"第五章 取还是溶","kind":"story"},{"id":"c06","title":"第六章 台上","kind":"story"},{"id":"c07","title":"第七章 术后","kind":"story"},{"id":"c08","title":"第八章 五个人","kind":"story"},{"id":"c09","title":"第九章 【三厘米】那一掌宽","kind":"story"},{"id":"c10","title":"第十章 【那个名字】福格蒂","kind":"story"},{"id":"c11","title":"第十一章 门里门外","kind":"story"},{"id":"c12","title":"插页：五个 P，一个钟","kind":"insert"},{"id":"c13","title":"医学史：那根小气球","kind":"history"},{"id":"c14","title":"第十二章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":true,"kb":78},{"id":"doc-sur-11","course":"surgery","courseName":"外科学","ord":11,"no":"第 11 篇","noShort":"","title":"先止血","subtitle":"一个骑手，一辆货车，和“先救命、后治病”的三天","seriesTag":"第 11 篇　第九章 创伤","brief":"市三院，急诊抢救室，晚上十一点零八分。 推床撞开门。 一个年轻人躺在上面。 头盔还戴着。 面罩上有血。 护士在跑，一边跑一边报： “男，二十八岁，摩托车与货车相撞！” “血压八十二","kw":"市三院，急诊抢救室，晚上十一点零八分。 推床撞开门。 一个年轻人躺在上面。 头盔还戴着。 面罩上有血。 护士在跑，一边跑一边报： “男，二十八岁，摩托车与货车相撞！” “血压八十二比五十！” “心率一百三十五！” “右侧胸腔有气！” 急诊科医生冲上去。 “剪头盔！开放两条通路！上监护！” “床旁胸片、FAST，一起做！” “通知创伤团队！” 年轻人的眼睛睁着。 他看着天花板。 嘴唇在动。 “我的……车……” 这是外科的第十二篇。 也是第一季的最后一篇。 第一篇讲门，先看谁。 第二篇讲肚子，那个不喊的老人。 第三篇讲石头，先通哪一段。 第四篇讲包，推不回去的那天。 第五篇讲硬块，切多少。 第六篇讲一颗黄豆大的癌。 第七篇讲一个口袋。 第八篇讲一根管子。 第九篇讲一条河。 第十篇讲一根水管。 第十一篇讲一个塞子。 这一篇，讲一件事。 止血。 外科的所有决定，最后都可以归结成一个问题： 现在，最该做什么。 而在创伤里，这个问题的答案，永远是同一个： 先止血。 因为，一个人身上，可以同时有五处在出血。 胸腔、腹腔、骨盆、大腿、外面。 你不知道哪一处在要他的命。 你只有一双手，一个手术间，和几分钟。 这一篇要回答的是： 血，去哪儿了？ 先开哪儿？ “损伤控制”，是什么意思？ 以及，为什么有时候，医生会故意“不把手术做完”？ 第一章 那一下 二十一点五十 现场 二十三点零八 ABC FAST 那条带子 那袋血 第二章 血去哪儿了 五个地方 那个“看不见的” 休克的分级 一个年轻人的“优势” 那条通路 那句话 第三章 那三联 三个人 那个循环 怎么打断 那台手术的目标 那个词 第四章 先开哪儿 三处都要命 骨盆怎么办 大腿怎么办 那三个分期 那句“不完美” 第五章 台上 零点十分 那一刀 脾切除 再看一遍 填塞 关 下台 那句话 第六章 ICU 的七十二小时 第一夜 那一袋血 第二天 那天晚上 第三天 第七章 二期 第四十八小时 取纱布 腿 结束 第八章 五个人 林筱 周主任 沈医生 老韩 小丁 蒋鹏 第九章 【三厘米】那一掌宽 一个距离 三个“三十分钟” 那个“一巴掌” 第十章 【那个名字】损伤控制 那个词 那三个人 那句话 第十一章 门里门外 那通电话 那句话 那个签字 那句话 后来 插页：三个三十分钟，一个三联 多发伤：先做什么 五个出血源 致命三联 三个三十分钟 损伤控制三步 一个提醒 医学史：从战场到急诊 一战 二战 一九八三，那个发现 一九九三，那个名字 从战场到急诊 第十二章 读完这一篇，你需要掌握的内容 多发伤的定义 急救顺序：ABCDE 五个出血源 失血性休克的分级 致命三联 损伤控制外科（DCS） 损伤控制复苏（DCR） 骨盆骨折出血的处理 二期手术的时机 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 10 版） 临床通行标准与文献（教材外，已在正文中说明） 医学史部分（教材外，公开医学史与文献） 人物与情节 需要说明的一点 蒋鹏 他妻子小周 他母亲 林筱 周主任 沈医生 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那一下","kind":"story"},{"id":"c02","title":"第二章 血去哪儿了","kind":"story"},{"id":"c03","title":"第三章 那三联","kind":"story"},{"id":"c04","title":"第四章 先开哪儿","kind":"story"},{"id":"c05","title":"第五章 台上","kind":"story"},{"id":"c06","title":"第六章 ICU 的七十二小时","kind":"story"},{"id":"c07","title":"第七章 二期","kind":"story"},{"id":"c08","title":"第八章 五个人","kind":"story"},{"id":"c09","title":"第九章 【三厘米】那一掌宽","kind":"story"},{"id":"c10","title":"第十章 【那个名字】损伤控制","kind":"story"},{"id":"c11","title":"第十一章 门里门外","kind":"story"},{"id":"c12","title":"插页：三个三十分钟，一个三联","kind":"insert"},{"id":"c13","title":"医学史：从战场到急诊","kind":"history"},{"id":"c14","title":"第十二章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c15","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":15,"hasChecklist":true,"kb":68},{"id":"doc-sur-12","course":"surgery","courseName":"外科学","ord":12,"no":"第 12 篇","noShort":"","title":"从哪里下刀","subtitle":"一条二十厘米的切口，七层组织，和第一次主刀的手","seriesTag":"第 12 篇　第二章 外科无菌原则","brief":"市三院，手术室，早上八点十分。 林筱站在洗手池前。 刷手，三遍。 从指尖，到肘上十厘米。 她刷得很慢。 旁边站着沈医生。 “紧张？” “紧张。” “第几次？” “第一次。” 今天是","kw":"市三院，手术室，早上八点十分。 林筱站在洗手池前。 刷手，三遍。 从指尖，到肘上十厘米。 她刷得很慢。 旁边站着沈医生。 “紧张？” “紧张。” “第几次？” “第一次。” 今天是她的第一次主刀。 不是拉钩，不是剪线，不是扶镜子。 是切开。 从皮肤，第一刀。 病人已经躺在台上了。 一个四十六岁的女人，腹部明显隆起。 像怀孕七个月。 CT 显示：腹腔巨大囊性占位，约三十厘米。 来源，可能是卵巢。 要开腹，切掉。 这是外科的第二季第一篇。 第一季十二篇，讲的是“要不要开”。 从急诊分诊，到多发伤。 从阑尾，到腹主动脉瘤。 每一篇，都在问同一个问题： 该不该动刀。 第二季，讲“怎么开”。 从第一刀，到最后一针。 从切口，到缝合。 从暴露，到关腹。 而这一切，都从一件事开始。 一条线。 在肚子上，画一条线。 然后，沿着它，切下去。 这条线，不是随便画的。 它决定了： 能不能看见病灶。 会不会切断不该断的东西。 以后会不会疝。 会不会留一条难看的疤。 这一篇要回答的是： 一条切口，怎么选？ 从皮肤到腹腔，要过几层？ 每一层，切断了什么？ 关的时候，怎么关才不会再开？ 第一章 那把刀 那个肚子 那张 CT 那一天 那条线 第一刀 那只手 那个包 第二章 三条线 四条原则 正中切口 旁正中 横切口 那些专门的 为什么是她 那句话 第三章 七层 从皮肤到腹腔 每一层 那些血管 那些神经 一个矛盾 那一层一层 第四章 切开 那把刀的握法 一刀切透 电刀 打开腹膜 探查 保护切口 第五章 关 最后一步 那一层一层 那根线 减张 那句话 第六章 术后 第七天 那三种并发症 那些原因 出院 瘢痕 疼 隔壁床 第七章 五个人 林筱 周主任 沈医生 老韩 小丁 第八章 【三厘米】那三厘米 一个边距 那个四比一 那三厘米的“安全” 第九章 【那个名字】兰格线 1861，那个维也纳人 那条线 腹白线 第十章 门里门外 那条疤 丈夫 那句话 那个实习医生 插页：七层，三条线 腹壁七层（正中切口） 三条常用线 其他 关腹六条 切口并发症 一个提醒 医学史：一条线的历史 很久以前 一八六一年，那些孔 一九〇〇年，那个横切口 那之后 那条线 第十一章 读完这一篇，你需要掌握的内容 切口选择四原则 腹壁层次（正中切口） 三种常用切口 切开要点 关腹要点 切口并发症 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 10 版） 临床通行标准与文献（教材外，已在正文中说明） 医学史部分（教材外，公开医学史） 人物与情节 需要说明的一点 林筱 许建华 她丈夫老魏 周主任 沈医生 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那把刀","kind":"story"},{"id":"c02","title":"第二章 三条线","kind":"story"},{"id":"c03","title":"第三章 七层","kind":"story"},{"id":"c04","title":"第四章 切开","kind":"story"},{"id":"c05","title":"第五章 关","kind":"story"},{"id":"c06","title":"第六章 术后","kind":"story"},{"id":"c07","title":"第七章 五个人","kind":"story"},{"id":"c08","title":"第八章 【三厘米】那三厘米","kind":"story"},{"id":"c09","title":"第九章 【那个名字】兰格线","kind":"story"},{"id":"c10","title":"第十章 门里门外","kind":"story"},{"id":"c11","title":"插页：七层，三条线","kind":"insert"},{"id":"c12","title":"医学史：一条线的历史","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":63},{"id":"doc-sur-13","course":"surgery","courseName":"外科学","ord":13,"no":"第 13 篇","noShort":"","title":"从哪边进去","subtitle":"一个嗜铬细胞瘤，三条入路，和一场血压的过山车","seriesTag":"第 13 篇　第五十六章 肾上腺外科疾病","brief":"市三院，泌尿外科门诊，上午九点。 一个四十六岁的女人，坐在诊室外面。 她脸色有点白。 手里拿着一沓检查单。 叫号。 她进去。 “怎么不舒服？” “心慌。” “什么时候？” “一阵一","kw":"市三院，泌尿外科门诊，上午九点。 一个四十六岁的女人，坐在诊室外面。 她脸色有点白。 手里拿着一沓检查单。 叫号。 她进去。 “怎么不舒服？” “心慌。” “什么时候？” “一阵一阵的。” “多久一次？” “有时候一天两次，有时候几天一次。” “发作的时候，什么感觉？” 她想了想。 “心跳得厉害。” “像要从嗓子眼里跳出来。” “头胀。” “出汗。” “出得很多，衣服湿透。” “然后，人就虚了。” “量过血压吗？” “量过。” “平时一百三。” “发作的时候，两百。” 这是外科的第二季第二篇。 第一篇讲“从哪里下刀”。 这一篇讲“从哪边进去”。 同一个病灶，可以从三个方向接近。 前面，从肚子里。 后面，从腰背。 侧面，从肋间。 开腹，还是打孔？ 经腹腔，还是经后腹腔？ 这不是“技术偏好”。 这是“解剖决定的选择”。 而这一篇的病人，还有一个额外的问题。 她身上那个瘤子，会“放东西”。 它放的是儿茶酚胺。 一种让血管收缩、心跳加快的激素。 手术中，一碰它，血压能冲到两百多。 一切断，血压又能掉到六十。 像坐过山车。 这一篇要回答的是： 一个瘤子，为什么会让人心慌出汗？ 手术前，为什么要“准备两周”？ 从哪边进去，最安全？ 以及，为什么切瘤子的时候，麻醉医生比外科医生还紧张？ 第一章 那阵心慌 半年前 更年期 那次急诊 那张 CT 门诊 那两张化验 第二章 微观：一个腺体 那个位置 左右不一样 三根动脉 一根静脉 那个空间 为什么不进肚子 那句话 第三章 它在放什么 那两种 两个受体 那个危险 为什么血容量低 那两周 那句话 第四章 从哪边进去 三条路 那个孔 那个球囊 那个对比 怎么选 她的选择 第五章 台上 八点 三个孔 那个空间 那个瘤 先夹静脉 血压 下来 那个掉 第六章 术后 ICU 一夜 那些化验 病理 出院 一个月 那句话 第七章 五个人 林筱 周主任 沈医生 老韩 小丁 方雅琴 第八章 【三厘米】那六厘米 一个门槛 三个数 那根静脉 第九章 【那个名字】肾上腺 那个名字 两个部分 那个“嗜铬” 第十章 门里门外 那半年 那句话 那个血压计 插页：三联征，两条入路 什么时候要想到嗜铬细胞瘤 术前准备（关键） 两条路 术中三个危险时刻 一个提醒 医学史：从“不能碰”到“三个孔” 很久以前 一九四九年，那个发现 一九九二年，那三个孔 今天 第十一章 读完这一篇，你需要掌握的内容 嗜铬细胞瘤的表现 诊断 术前准备（最重要） 三条入路 怎么选入路 术中三个危险时刻 右肾上腺的特殊风险 术后与随访 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 10 版，第五十六章 肾上腺外科疾病） 临床通行标准与文献（教材外，已在正文中说明） 医学史部分（教材外，公开医学史） 人物与情节 需要说明的一点 方雅琴 她丈夫老郑 林筱 周主任 沈医生 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那阵心慌","kind":"story"},{"id":"c02","title":"第二章 微观：一个腺体","kind":"story"},{"id":"c03","title":"第三章 它在放什么","kind":"story"},{"id":"c04","title":"第四章 从哪边进去","kind":"story"},{"id":"c05","title":"第五章 台上","kind":"story"},{"id":"c06","title":"第六章 术后","kind":"story"},{"id":"c07","title":"第七章 五个人","kind":"story"},{"id":"c08","title":"第八章 【三厘米】那六厘米","kind":"story"},{"id":"c09","title":"第九章 【那个名字】肾上腺","kind":"story"},{"id":"c10","title":"第十章 门里门外","kind":"story"},{"id":"c11","title":"插页：三联征，两条入路","kind":"insert"},{"id":"c12","title":"医学史：从“不能碰”到“三个孔”","kind":"history"},{"id":"c13","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c14","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":14,"hasChecklist":true,"kb":60},{"id":"doc-sur-14","course":"surgery","courseName":"外科学","ord":14,"no":"第 14 篇","noShort":"","title":"够不着的那一截","subtitle":"一个坠进胸腔的甲状腺，和外科医生怎样“看见”","seriesTag":"第 14 篇　第二十五章 颈部疾病","brief":"市三院，甲状腺外科门诊，上午十点。 一个六十二岁的女人，坐在诊室外面。 她的脖子很粗。 左侧，鼓起一个包。 从耳下，一直到锁骨。 她坐着，呼吸有点重。 说话声音低。 像被什么压着。","kw":"市三院，甲状腺外科门诊，上午十点。 一个六十二岁的女人，坐在诊室外面。 她的脖子很粗。 左侧，鼓起一个包。 从耳下，一直到锁骨。 她坐着，呼吸有点重。 说话声音低。 像被什么压着。 叫号。 她进去，坐下。 “怎么不舒服？” “喘不上气。” “什么时候？” “躺着的时候最厉害。” “多久了？” “半年。” 她把手放在脖子左侧。 “这个东西，十年了。” “以前不大。” “这两年，越长越大。” 这是外科的第二季第三篇。 第一篇讲“从哪里下刀”。 第二篇讲“从哪边进去”。 这一篇讲“看不看得见”。 外科有一句话： “看得见，才做得到。” 你看不见的地方，你不敢切。 你不敢切的地方，你就做不干净。 而“看见”，不是天生的。 它靠三样东西。 切口、牵拉、照明。 这一篇的病人，有一个东西，长在一个“够不着”的地方。 甲状腺，本来在脖子上。 她的甲状腺，坠进了胸腔。 十二厘米。 压在气管上。 气管只剩八毫米。 而外科医生，要从脖子进去，把它拿出来。 够不着。 怎么办？ 这一篇要回答的是： 什么是“暴露”？ 暴露靠什么？ 够不着的时候，怎么办？ 以及，为什么“把瘤子拿出来”之后，还有一关？ 第一章 那口气 十年 半年 门诊 那张 CT 那句话 第二章 看不见，就等于做不到 三样东西 空间 照明 牵拉 一个助手的手 那句“看不见” 第三章 怎么够到 三条路 为什么先试颈部 麻醉那一关 那个“松动” 那句话 第四章 台上 七点四十 那条切口 往下 劈 掏 气管 关 第五章 术后 ICU 声音 钙 病理 出院 三个月 第六章 五个人 林筱 周主任 沈医生 老韩 小丁 姜秀英 第七章 【三厘米】那八毫米 一个数字 一个危险 那个判断 第八章 【那个名字】胸骨后甲状腺肿 那个词 那个入口 那个名字 第九章 门里门外 坐着睡的那半年 那句话 女儿 那条疤 第十章 够不着的时候 三种“够不着” 三种应对 那个“停” 那个原则 体位 切口 牵拉 照明 无血野 胸骨后甲状腺肿：三条路 气管软化 一个提醒 医学史：从“看得见”开始 很久以前 甲状腺的那一步 胸骨劈开 那句话 第十一章 读完这一篇，你需要掌握的内容 胸骨后甲状腺肿 暴露的五要素 胸骨后甲状腺肿的三条入路 麻醉的两关 气管软化 并发症 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 10 版，第二十五章 颈部疾病） 临床通行标准与文献（教材外，已在正文中说明） 医学史部分（教材外，公开医学史） 人物与情节 需要说明的一点 姜秀英 她女儿姜敏 林筱 周主任 沈医生 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那口气","kind":"story"},{"id":"c02","title":"第二章 看不见，就等于做不到","kind":"story"},{"id":"c03","title":"第三章 怎么够到","kind":"story"},{"id":"c04","title":"第四章 台上","kind":"story"},{"id":"c05","title":"第五章 术后","kind":"story"},{"id":"c06","title":"第六章 五个人","kind":"story"},{"id":"c07","title":"第七章 【三厘米】那八毫米","kind":"story"},{"id":"c08","title":"第八章 【那个名字】胸骨后甲状腺肿","kind":"story"},{"id":"c09","title":"第九章 门里门外","kind":"story"},{"id":"c10","title":"第十章 够不着的时候","kind":"story"},{"id":"c11","title":"医学史：从“看得见”开始","kind":"history"},{"id":"c12","title":"第十一章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c13","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":13,"hasChecklist":true,"kb":52},{"id":"doc-sur-15","course":"surgery","courseName":"外科学","ord":15,"no":"第 15 篇","noShort":"","title":"术野要干","subtitle":"一把电刀，一根线，和一场不该发生的出血","seriesTag":"第 15 篇　第二章 外科无菌原则","brief":"市三院，手术室，上午十点二十。 肝右叶血管瘤切除。 已经做了两个小时。 剥离面，在渗血。 不是喷。 是渗。 一点一点，从肝的创面上，往外冒。 吸引器吸一下，清了。 几秒钟，又红了。","kw":"市三院，手术室，上午十点二十。 肝右叶血管瘤切除。 已经做了两个小时。 剥离面，在渗血。 不是喷。 是渗。 一点一点，从肝的创面上，往外冒。 吸引器吸一下，清了。 几秒钟，又红了。 主刀是周主任。 他停下手。 “吸引器。” “纱布。” 他把纱布按上去，压住。 等了一分钟。 拿开。 还是渗。 麻醉医生报： “血压 105/65。” “心率 96。” “出血量，估计八百。” 周主任抬头。 “Pringle。” 这是外科的第二季第四篇。 第一篇讲“从哪里下刀”。 第二篇讲“从哪边进去”。 第三篇讲“看不看得见”。 这一篇讲“止不止得住”。 外科有一句话： “好的外科医生，术野是干的。” 干的术野，意味着： 你看得清。 你分得开。 你知道每一步在做什么。 而湿的术野，什么都看不清。 你会慌，会乱，会切错。 止血，是外科最枯燥的部分。 一台手术，可能要止几十次血。 电凝、结扎、缝扎、夹子、纱布压迫。 每一次，几秒钟。 加起来，是整台手术的时间。 这一篇要回答的是： 血，怎么止？ 为什么有的血，止不住？ “Pringle”，是什么？ 以及，术后那个“不该有的血肿”，是怎么来的？ 第一章 那片红 两个小时 台上 那块纱布 那个动作 那三十分钟 松 第二章 五种止法 方法清单 压迫 电凝 结扎 缝合 材料 那句话 三种能量 动脉 静脉 毛细血管 为什么凝不住 那个循环 那句话 第四章 那台甲状腺 晚上九点四十 那一下 进手术室 那条经验 那句话 第五章 术后 引流 再出血 那个病人 老陈 大出血的时候 什么时候叫人来 林筱 周主任 沈医生 老韩 小丁 第七章 【三厘米】那十五分钟 一个时限 那个数字 三个“十五” 那个教训 第八章 【那个名字】普林格尔 一九〇八年 那个韧带 那句话 第九章 门里门外 那两百毫升 孟庆海 那句话 插页：五种止法，四个危险 五种止法 止血带四条 Pringle 手法 术后出血四条 颈部血肿：三个信号，三个动作 一个提醒 医学史：从烙铁到电刀 很久以前 一八七三年，那个止血带 一九〇八年，那个手指 那句话 第十章 读完这一篇，你需要掌握的内容 五种止血方法 三类血管的出血 为什么血止不住 Pringle 手法 止血带使用原则 术后出血的判断 颈部血肿 一句话总纲 附录：教材依据与撰写口径 教材原文（《外科学》第 10 版） 临床通行标准与文献（教材外，已在正文中说明） 医学史部分（教材外，公开医学史） 人物与情节 需要说明的一点 孟庆海 他妻子 周主任 沈医生 林筱 老韩 小丁 隔壁病人老陈","chapters":[{"id":"c01","title":"第一章 那片红","kind":"story"},{"id":"c02","title":"第二章 五种止法","kind":"story"},{"id":"c03","title":"第四章 那台甲状腺","kind":"story"},{"id":"c04","title":"第五章 术后","kind":"story"},{"id":"c05","title":"第七章 【三厘米】那十五分钟","kind":"story"},{"id":"c06","title":"第八章 【那个名字】普林格尔","kind":"story"},{"id":"c07","title":"第九章 门里门外","kind":"story"},{"id":"c08","title":"插页：五种止法，四个危险","kind":"insert"},{"id":"c09","title":"医学史：从烙铁到电刀","kind":"history"},{"id":"c10","title":"第十章 读完这一篇，你需要掌握的内容","kind":"checklist"},{"id":"c11","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":11,"hasChecklist":true,"kb":50},{"id":"doc-sur-16","course":"surgery","courseName":"外科学","ord":16,"no":"第 16 篇","noShort":"","title":"那根线","subtitle":"一个厨师的左手，三层缝合，和一根比头发还细的线","seriesTag":"第 16 篇　第二章 外科无菌原则","brief":"市三院，急诊外科，下午五点四十。 一个年轻人，被两个同事扶进来。 左手，用一块毛巾包着。 毛巾，已经红了。 他脸色白。 右手一直举着。 “大夫，我的手……” 护士让他躺下。 解开毛","kw":"市三院，急诊外科，下午五点四十。 一个年轻人，被两个同事扶进来。 左手，用一块毛巾包着。 毛巾，已经红了。 他脸色白。 右手一直举着。 “大夫，我的手……” 护士让他躺下。 解开毛巾。 掌侧手腕，一条横的口子。 六厘米。 皮肉翻开。 血，还在渗。 他叫罗建军，二十六岁，川菜馆厨师。 剁排骨。 刀滑了。 这是外科的第二季第五篇。 第一篇讲“从哪里下刀”。 第二篇讲“从哪边进去”。 第三篇讲“看不看得见”。 第四篇讲“止不止得住”。 这一篇讲“缝不缝得上”。 切开，是“破坏”。 缝合，是“重建”。 一个外科医生，切开的技术，一年就能学会。 缝合的技术，要练一辈子。 因为缝合，要考虑四件事。 第一，对合。两边要“对齐”。 第二，张力。不能太紧，不能太松。 第三，血供。缝太密，组织缺血。 第四，材料。用什么线，用多粗，可吸收还是不可吸收。 这一篇的病人，伤在一只“吃饭的手”上。 肌腱，断了。 神经，断了。 要一根一根，缝回去。 用一根比头发还细的线。 这一篇要回答的是： 一根肌腱，怎么缝？ 一根神经，怎么缝？ 线，有多少种？ 以及，缝完以后，手能不能“恢复”？ 第一章 那一下 五点半 那块毛巾 急诊 查体 三样 那句话 第二章 微观：一根腱 那条索 那个鞘 那个营养 那个缝合 那句话 第三章 微观：一根神经 那根线 那个“对合” 那个“慢” 那根线 那个“不一定” 第四章 缝什么线 两个维度 可吸收 不可吸收 单股与多股 那个表 那句话 第六章 那个结 一根线，一个结 三种结 那个力 那个手法 剪线 那句话 第七章 缝不缝 一个选择 三个词 那个“敞着” 战伤那条 罗建军那条 第五章 台上 七点 清创 缝腱 缝神经 皮肤 松 第八章 那台腹壁 隔壁 减张 那句 第九章 术后 三周 六周 三个月 一年 那个师傅 第十章 三种“长不好” 第一，崩开 第二，粘连 第三，瘢痕 第十一章 五个人 林筱 沈医生 老韩 小丁 周主任 第十二章 【三厘米】针距与边距 两个数 那个“三厘米” 那个最坏的“三厘米” 第十三章 【那个名字】Kessler 那个人 那台显微镜 那根线 插页四：六种常见的“缝错” 缝太密 结太紧 皮缘内翻 留死腔 剪线太短 全用一根线 插页五：手外伤术后康复时间表  第十四章 门里门外 门外 门里 那道门 插页一：缝线速查  插页二：手外伤急救四件事  插页三：拆线时间  医学史：一根线的两千年 埃及人 肠线 Lister 那一针 显微镜 合成线 那句话 读完这一篇你需要掌握的内容 缝合的四个决定 线的两个维度 皮肤缝合的两个数 拆线时间 肌腱缝合 神经缝合 显微外科的硬指标（教材） 切口裂开的三因 一句话总结 附录：教材依据与撰写口径 教材 教材之外的补充（已标注） 病例说明 声明 罗建军 他师傅老蒋 林筱 周主任 沈医生 老韩 小丁 隔壁病人","chapters":[{"id":"c01","title":"第一章 那一下","kind":"story"},{"id":"c02","title":"第二章 微观：一根腱","kind":"story"},{"id":"c03","title":"第三章 微观：一根神经","kind":"story"},{"id":"c04","title":"第四章 缝什么线","kind":"story"},{"id":"c05","title":"第六章 那个结","kind":"story"},{"id":"c06","title":"第七章 缝不缝","kind":"story"},{"id":"c07","title":"第五章 台上","kind":"story"},{"id":"c08","title":"第八章 那台腹壁","kind":"story"},{"id":"c09","title":"第九章 术后","kind":"story"},{"id":"c10","title":"第十章 三种“长不好”","kind":"story"},{"id":"c11","title":"第十一章 五个人","kind":"story"},{"id":"c12","title":"第十二章 【三厘米】针距与边距","kind":"story"},{"id":"c13","title":"第十三章 【那个名字】Kessler","kind":"story"},{"id":"c14","title":"插页四：六种常见的“缝错”","kind":"insert"},{"id":"c15","title":"插页五：手外伤术后康复时间表","kind":"insert"},{"id":"c16","title":"第十四章 门里门外","kind":"story"},{"id":"c17","title":"插页一：缝线速查","kind":"insert"},{"id":"c18","title":"插页二：手外伤急救四件事","kind":"insert"},{"id":"c19","title":"插页三：拆线时间","kind":"insert"},{"id":"c20","title":"医学史：一根线的两千年","kind":"history"},{"id":"c21","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c22","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":22,"hasChecklist":true,"kb":68},{"id":"doc-sur-17","course":"surgery","courseName":"外科学","ord":17,"no":"第 17 篇","noShort":"","title":"那一圈","subtitle":"两根肠管、一层浆膜，和外科最怕的那个“漏”","seriesTag":"第 17 篇　第二章 外科无菌原则","brief":"早上八点二十，急诊外科。 一个男人，抱着肚子，坐在轮椅上。 他老婆在后面推。 他叫郑海涛，四十七岁。 在菜市场卖水产。 昨天早上，肚子疼。 疼了一夜。 今天早上，吐了。 他老婆说：","kw":"早上八点二十，急诊外科。 一个男人，抱着肚子，坐在轮椅上。 他老婆在后面推。 他叫郑海涛，四十七岁。 在菜市场卖水产。 昨天早上，肚子疼。 疼了一夜。 今天早上，吐了。 他老婆说： “大夫，他这是胃病吧？” “他老说胃疼。” 林筱蹲下来看他。 肚子，鼓着。 像一面绷紧的鼓。 敲一下，“咚咚”响。 “几天没放屁了？” 郑海涛抬头。 “两天。” “大便呢？” “两天。” 林筱心里“咯噔”一下。 ——腹胀、呕吐、不排气不排便。 这是“肠梗阻”。 她按了按他的肚子。 疼。 但“软”。 没有“板状腹”。 “先查个片。” 这是外科第二季的第六篇。 第一篇，讲“从哪里下刀”。 第二篇，讲“从哪边进去”。 第三篇，讲“看不看得见”。 第四篇，讲“止不止得住”。 第五篇，讲“缝不缝得上”。 这一篇，讲“接不接得通”。 缝合，是把“一层皮”对上。 吻合，是把“一根管子”接成一根。 听起来，只是“换个形状”。 实际上，是“换一种活法”。 因为皮肤缝不好，是“疤”。 肠子接不好，是“漏”。 ——肠子里的东西，会漏到“不该去的地方”。 那一漏，腹腔就“脏”了。 腹膜炎、脓毒症、多器官衰竭。 外科有一句话： “吻合口漏，是外科医生的噩梦。” 这一篇要回答的是： 一根肠子，怎么切？ 怎么接？ 为什么“漏”？ 漏了以后，怎么办？ 第一章 胀 那个“胃疼” 那个片 那个CT 那句话 第二章 一堵，全身都乱 不是“一根管子堵了” 水 电解质与酸碱 肠壁 细菌 那句话 第三章 微观：一根管子四层 那四层 那句“浆膜对浆膜” 那个血 那个方向 那句话 第四章 那条黑了的 十二点 那个“拧” 三条 那十五分钟 那个“边界” 那句话 第五章 怎么切 扇形 那两把钳 那个“窄” 那三把“夹” 那个“湿” 第六章 怎么接 三种 两层还是一层 那一针 那一圈 那句话 第七章 那把钉 那个盒子 原理 好处与坏处 那个“钉”的规矩 第八章 那一圈以外 三个“以外” 张力 系膜 摆放 那句 第九章 它最怕“漏” 那个词 时间窗 四个原因 三个信号 最坏的 第十章 漏了以后 第五天 那个决定 三个选择 那个袋子 第十一章 术后 回到病房 第一件事：等排气 第二件事：吃 第三件事：动 第八天 第十二章 五个人 林筱 沈医生 周主任 老韩 小丁 第十三章 【三厘米】切缘 那三厘米 那个代价 那台台上的三厘米 那个测量 第十四章 【那个名字】Lembert 那个人 那个“翻” 那个“后来的” 那个“另一边” 第十五章 门里门外 门外 门里 那道门 插页一：三种吻合方式  插页二：吻合口漏的危险因素  插页三：术后“三个信号”  插页四：造口病人回家的五件事  医学史：把两根管子接起来 不敢开 第一个“接上” 那个人 钉 那句话 读完这一篇你需要掌握的内容 吻合的四个条件 肠管的四层 Lembert 原则 三种吻合方式 术中判断肠管生机（教材三条） 吻合口漏 短肠综合征的门槛（教材） 结肠为什么比小肠难接 术后三件事 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 郑海涛 他老婆 杜师傅 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 胀","kind":"story"},{"id":"c02","title":"第二章 一堵，全身都乱","kind":"story"},{"id":"c03","title":"第三章 微观：一根管子四层","kind":"story"},{"id":"c04","title":"第四章 那条黑了的","kind":"story"},{"id":"c05","title":"第五章 怎么切","kind":"story"},{"id":"c06","title":"第六章 怎么接","kind":"story"},{"id":"c07","title":"第七章 那把钉","kind":"story"},{"id":"c08","title":"第八章 那一圈以外","kind":"story"},{"id":"c09","title":"第九章 它最怕“漏”","kind":"story"},{"id":"c10","title":"第十章 漏了以后","kind":"story"},{"id":"c11","title":"第十一章 术后","kind":"story"},{"id":"c12","title":"第十二章 五个人","kind":"story"},{"id":"c13","title":"第十三章 【三厘米】切缘","kind":"story"},{"id":"c14","title":"第十四章 【那个名字】Lembert","kind":"story"},{"id":"c15","title":"第十五章 门里门外","kind":"story"},{"id":"c16","title":"插页一：三种吻合方式","kind":"insert"},{"id":"c17","title":"插页二：吻合口漏的危险因素","kind":"insert"},{"id":"c18","title":"插页三：术后“三个信号”","kind":"insert"},{"id":"c19","title":"插页四：造口病人回家的五件事","kind":"insert"},{"id":"c20","title":"医学史：把两根管子接起来","kind":"history"},{"id":"c21","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c22","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":22,"hasChecklist":true,"kb":81},{"id":"doc-sur-18","course":"surgery","courseName":"外科学","ord":18,"no":"第 18 篇","noShort":"","title":"往低处流","subtitle":"脓不认路，它只往下走；一根管子，和三个“最低的地方”","seriesTag":"第 18 篇　第二章 外科无菌原则","brief":"术后第九天，早上查房。 唐建明坐在床边，捧着肚子。 他额头上，有汗。 “又烧了？” 沈医生问。 “三十八度七。” 他老婆说。 “昨天下午开始的。” 唐建明，五十六岁。 仓库管理员。","kw":"术后第九天，早上查房。 唐建明坐在床边，捧着肚子。 他额头上，有汗。 “又烧了？” 沈医生问。 “三十八度七。” 他老婆说。 “昨天下午开始的。” 唐建明，五十六岁。 仓库管理员。 九天前，急性阑尾炎穿孔，急诊手术。 切了阑尾，冲了肚子，放了引流管。 术后第五天，引流管拔了。 术后第七天，出院。 术后第八天晚上，开始“烧”。 沈医生按他的肚子。 上面软。 下面软。 右边，肋缘下，按下去—— “疼。” 唐建明“躲”了一下。 “这儿疼？” “疼。” “深呼吸呢？” “更疼。” 沈医生抬头，看了林筱一眼。 “膈下。” 这是外科第二季的第七篇。 切开、进入、暴露、止血、缝合、吻合——前面六篇，讲的是“手上的活”。 这一篇，讲一根“留在身体里的东西”。 一根引流管。 它不缝，不切，不接。 它就“待在那儿”。 ——把“不该留下的东西”，引出来。 外科有一句话： “引流管是外科医生的眼睛。” 因为它会“说话”。 它流出什么颜色、多少量、什么味道。 都能告诉你，里面发生了什么。 出血、感染、瘘、胰漏、胆漏。 ——最早“报警”的，往往是那根管子。 但引流管也会“骗人”。 堵了，你说“没东西”。 歪了，你说“引流通畅”。 拔早了，脓还在里面。 拔晚了，管子成了“异物”。 这一篇要回答的是： 为什么要放引流？ 放在哪儿？ 它怎么工作？ 什么时候拔？ 第一章 退下去，又烧起来 那个“都出院了” 三个症状 那个“呃逆” 那个叩 那个片 第二章 脓不认路 那个“最低” 那个“半卧” 那句“不认路” 那三个“低处” 第三章 四种“引” 那个抽屉 纱布 烟卷 橡皮管与硅胶管 双套管 那个“规矩” 第四章 它不是吸尘器 一个误会 三条“力” 那个“死腔” 那个“逆流” 那句“眼睛” 第五章 超声下那一针 三点 五步 那“八十毫升” 那句话 第六章 那三天 三件事 固定 通畅 记录 那三天 第七章 引流液会说话 那句话 颜色 量 那个“淀粉酶” 那句话 第八章 下面那个 另一个病人 那个“指诊” 为什么“症状轻” 那个“从下面” 老陈的“三天” 第九章 什么时候拔 那个问题 三条“规矩” 拔早了 拔晚了 拔的那一下 那个“洞” 第十章 五个人 林筱 沈医生 周主任 小丁 B 超室老张 第十一章 【三厘米】侧孔 一个数字，三种用法 第一种：胸腔 第二种：腹腔 第三种：戳孔 那个“反例” 第十二章 【那个名字】烟卷 那个形状 为什么现在少用 那个“演变” 第十三章 那个从尿里出来的脓 一个怪事 肠间脓肿 那个“三个房” 那句话 第十四章 门里门外 门外 门里 那道门 插页一：引流物对照表  插页二：引流液“读法”  插页三：胸腔闭式引流（教材要点）  插页四：引流管护理十条  插页五：什么时候“开刀引”  插页六：术后发烧，先想三件事  医学史：脓要有个出口 那句话 放的办法 中国的那本书 纱布与烟卷 一根针 负压 那句“没变” 读完这一篇你需要掌握的内容 脓液的去向由“重力”和“体位”决定 三个“脓爱去”的地方 两种脓肿的临床差别 引流物与三个原则 引流的力学 经皮穿刺置管五步（教材） 拔管指征（教材） 引流液读法（高频考点） 胸腔闭式引流的三条硬指标 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 唐建","chapters":[{"id":"c01","title":"第一章 退下去，又烧起来","kind":"story"},{"id":"c02","title":"第二章 脓不认路","kind":"story"},{"id":"c03","title":"第三章 四种“引”","kind":"story"},{"id":"c04","title":"第四章 它不是吸尘器","kind":"story"},{"id":"c05","title":"第五章 超声下那一针","kind":"story"},{"id":"c06","title":"第六章 那三天","kind":"story"},{"id":"c07","title":"第七章 引流液会说话","kind":"story"},{"id":"c08","title":"第八章 下面那个","kind":"story"},{"id":"c09","title":"第九章 什么时候拔","kind":"story"},{"id":"c10","title":"第十章 五个人","kind":"story"},{"id":"c11","title":"第十一章 【三厘米】侧孔","kind":"story"},{"id":"c12","title":"第十二章 【那个名字】烟卷","kind":"story"},{"id":"c13","title":"第十三章 那个从尿里出来的脓","kind":"story"},{"id":"c14","title":"第十四章 门里门外","kind":"story"},{"id":"c15","title":"插页一：引流物对照表","kind":"insert"},{"id":"c16","title":"插页二：引流液“读法”","kind":"insert"},{"id":"c17","title":"插页三：胸腔闭式引流（教材要点）","kind":"insert"},{"id":"c18","title":"插页四：引流管护理十条","kind":"insert"},{"id":"c19","title":"插页五：什么时候“开刀引”","kind":"insert"},{"id":"c20","title":"插页六：术后发烧，先想三件事","kind":"insert"},{"id":"c21","title":"医学史：脓要有个出口","kind":"history"},{"id":"c22","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c23","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":23,"hasChecklist":true,"kb":75},{"id":"doc-sur-19","course":"surgery","courseName":"外科学","ord":19,"no":"第 19 篇","noShort":"","title":"关不上的时候","subtitle":"一层一层，从腹膜到皮肤；以及，那台关不上的腹","seriesTag":"第 19 篇　第二章 外科无菌原则","brief":"手术进行到第七个小时。 台上，一个三十九岁的女人。 急性重症胰腺炎，腹腔里煮了三天。 沈医生的手，托着一团“东西”。 那是肠管。 肿的。 像一根根“充了水”的“管子”，挤在一起，从","kw":"手术进行到第七个小时。 台上，一个三十九岁的女人。 急性重症胰腺炎，腹腔里煮了三天。 沈医生的手，托着一团“东西”。 那是肠管。 肿的。 像一根根“充了水”的“管子”，挤在一起，从切口里涌出来。 他试着把两边合起来。 拉。 ——拉不动。 两边的腱膜，隔着“十厘米”。 他抬头。 “主任，关不上。” 周主任走过来。 伸手进去，摸了摸肠管。 “肿。” “那，怎么办？” 周主任说： “不关。” 这是外科第二季的第八篇。 前面七篇，讲的是“打开”和“里面的事”。 切开、进入、暴露、止血、缝合、吻合、引流。 这一篇，讲“关上”。 关腹，是每一台开腹手术的最后一个动作。 它看起来最简单。 ——切口在那儿，缝上就行。 但它其实是“最后一道关”。 关不好，切口裂开、切口疝、感染、窦道。 关不上，腹腔高压、器官衰竭、死亡。 外科有一句话： “一台手术做得好不好，看三个地方：切缘、吻合、关腹。” 前两个，是“治病”。 后一个，是“收尾”。 收尾没做好，前面全白费。 这一篇要回答的是： 腹壁有几层？怎么关？ 为什么会“关不上”？ 关不上怎么办？ 关完了，为什么又开了？ 第一章 鼓 三天 那口气 三个坏 那个测 那个“二十六” 为什么会这么重 那次谈话 第二章 关不上的那一刻 两点 那一团 那十厘米 那句“不关” 为什么“不关” 那句话 第三章 微观：从里到外六层 那六层 那条“白线” 那个血与“神经” 为什么分层 第四章 正常关腹 那个顺序 那个“四比一” 两个最容易犯的错 那个数 第六章·续 那个“再进一次” 第三天 在 ICU 里开 那句“计划” 那半小时 那句话 第五章 那个“高压” 一条链 拆成五段 那个“圆腹” 那个阈值 第六章 那个“暂时” 那套“装置” 三个好处，三个代价 那个“计划” 第七章 第六天，关上了 那天早上 那台“关腹” 那个缝 那个“一层” 那句话 第八章 隔壁：咳嗽一声 另一个病人 那个湿 那个“处理” 那台“再缝” 那句“为什么” 第九章 为什么会疝 那道“关不严”的门 教材里的四个原因 为什么会鼓 怎么防 那句话 第十章 五个人 林筱 沈医生 周主任 老韩 小丁 第十一章 【三厘米】那条白线 一个宽度 三厘米的意义 另一个三厘米 第三个三厘米 那个薄 第十二章 【那个名字】腹直肌鞘 那个鞘 那个白 那个“输液袋” 第十三章 门里门外 门外 门里 那道门 插页一：关腹清单  插页二：腹腔高压与 ACS 的床旁流程  插页三：切口裂开——四步急救  插页四：切口疝——谁容易得  插页六：关腹用什么材料  插页五：腹腔开放病人的护理要点  医学史：把肚子关上的三百年 不敢开 缝起来 撑不住的时候 那个“袋子” 负压 那句话 读完这一篇你需要掌握的内容 腹壁六层（正中切口） 关腹的顺序与三个数 关腹最容易犯的四个错 腹腔高压与 ACS（高频） ACS 的治疗阶梯 腹腔开放的三利三弊 切口裂开（教材三条原因） 切口疝（教材要点） 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 吴敏 她丈夫 钱阿姨 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 鼓","kind":"story"},{"id":"c02","title":"第二章 关不上的那一刻","kind":"story"},{"id":"c03","title":"第三章 微观：从里到外六层","kind":"story"},{"id":"c04","title":"第四章 正常关腹","kind":"story"},{"id":"c05","title":"第六章·续 那个“再进一次”","kind":"story"},{"id":"c06","title":"第五章 那个“高压”","kind":"story"},{"id":"c07","title":"第六章 那个“暂时”","kind":"story"},{"id":"c08","title":"第七章 第六天，关上了","kind":"story"},{"id":"c09","title":"第八章 隔壁：咳嗽一声","kind":"story"},{"id":"c10","title":"第九章 为什么会疝","kind":"story"},{"id":"c11","title":"第十章 五个人","kind":"story"},{"id":"c12","title":"第十一章 【三厘米】那条白线","kind":"story"},{"id":"c13","title":"第十二章 【那个名字】腹直肌鞘","kind":"story"},{"id":"c14","title":"第十三章 门里门外","kind":"story"},{"id":"c15","title":"插页一：关腹清单","kind":"insert"},{"id":"c16","title":"插页二：腹腔高压与 ACS 的床旁流程","kind":"insert"},{"id":"c17","title":"插页三：切口裂开——四步急救","kind":"insert"},{"id":"c18","title":"插页四：切口疝——谁容易得","kind":"insert"},{"id":"c19","title":"插页六：关腹用什么材料","kind":"insert"},{"id":"c20","title":"插页五：腹腔开放病人的护理要点","kind":"insert"},{"id":"c21","title":"医学史：把肚子关上的三百年","kind":"history"},{"id":"c22","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c23","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":23,"hasChecklist":true,"kb":75},{"id":"doc-sur-20","course":"surgery","courseName":"外科学","ord":20,"no":"第 20 篇","noShort":"","title":"屏幕上","subtitle":"五个孔、一口气腹，和那只不再摸得到的手","seriesTag":"第 20 篇　第二章 外科无菌原则","brief":"早上八点四十，手术室五号间。 屏幕上，一片“粉红”。 ——那是肝脏。 肝的下面，露出一角“蓝绿”。 ——那是胆囊。 沈医生的手，在台子上。 右手持“电钩”。 左手持“抓钳”。 ——","kw":"早上八点四十，手术室五号间。 屏幕上，一片“粉红”。 ——那是肝脏。 肝的下面，露出一角“蓝绿”。 ——那是胆囊。 沈医生的手，在台子上。 右手持“电钩”。 左手持“抓钳”。 ——两只手，都不在病人肚子里。 在“肚子外面”。 屏幕上，电钩走了一下。 ——一条“白线”，裂开。 组织“分开”。 没有血。 “这就是微创。” 周主任站在旁边。 “病人肚子上，五个孔。” “最大的一厘米。” “——明天她就能下床。” 这是外科第二季的第九篇。 前面八篇，讲的都是“开腹”。 切开、进入、暴露、止血、缝合、吻合、引流、关腹。 这一篇，讲“不开腹”。 腹腔镜。 在肚子上打几个孔。 把“镜子”伸进去。 把“器械”伸进去。 ——看着“屏幕”做手术。 它把“切口”，从二十厘米，变成五个一厘米。 它把“住院”，从十天，变成三天。 它把“疤痕”，从一条“蜈蚣”，变成几个“小点”。 但它也“拿走”了东西。 ——你的手。 开腹的时候，手伸进去。 摸得到硬和软。 摸得到粘和滑。 摸得到跳和“不跳”。 腹腔镜的时候，手在“体外”。 只能看。 ——而且看的是“二维”的“屏幕”。 教材里写了一句很实在的话： “腹腔镜手术分离组织结构时，不像开腹手术那样可以用手触摸感觉组织的致密与疏松，只能借助于手术器械。” 这一篇要回答的是： 气腹是干什么的？ 屏幕上，怎么看？ 出了血，怎么止？ 以及，微创的“危险”，在哪里？ 第一章 那五个孔 那句“能不能开小口” 那张“同意书” 那四个孔 那句话 第二章 那口气 为什么吹 为什么是“二氧化碳” 那十二毫米汞柱 那“两次” 那句“看不见的代价” 第三章 吹起来以后 那个“空间” 那个“头高” 那个“假象” 第四章 那只摸不到的手 那个“二维” 那个“杠杆” 那个“训练” 那句话 第五章 那两分钟 八点五十 那个红 那三件事 那个“源头” 为什么不慌 那个“看不见”的量 那个“清单” 那台手术的收尾 第六章 取出来 那个“袋子” 那个“扩大” 那个缝 第七章·续 那个没被看见的洞 另一个病人 为什么“没看见” 那条“规矩” 那句话 第七章 那些“特有”的 那句“不等于” 气腹带来的 穿刺带来的 戳孔带来的 第八章 第六天 老周 那个包 那台“急诊” 那句话 第九章 那只“手腕” 一台“机器” 它解决了什么 它没解决什么 教材里那句 第十章 五个人 林筱 沈医生 周主任 老韩 小丁 第十一章 【三厘米】那个孔 三个尺寸 三厘米的疝 那“三个厘米”的距离 那个孔要看 第十二章 【那个名字】腹腔镜 那个“看进去”的念头 那个切 那个“一九九一” 那个“名字”的意思 第十三章 门里门外 门外 门里 那道门 插页一：戳孔怎么摆  插页二：气腹相关并发症  插页三：穿刺损伤怎么防  插页四：微创 vs 开腹  插页六：LC 的“关键安全视野”  插页五：中转开腹——什么时候必须转  医学史：从蜡烛到第四条手臂 想看一眼 第一口气 从看到做 中国那条线 第四条手臂 那句话 读完这一篇你需要掌握的内容 气腹的三个要点 气腹对生理的五个影响（教材） 镜下操作与开腹的三个差别 镜下止血的顺序 标本取出 腹腔镜的特有并发症（教材） 戳孔疝 中转开腹的六种情况 机器人 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注","chapters":[{"id":"c01","title":"第一章 那五个孔","kind":"story"},{"id":"c02","title":"第二章 那口气","kind":"story"},{"id":"c03","title":"第三章 吹起来以后","kind":"story"},{"id":"c04","title":"第四章 那只摸不到的手","kind":"story"},{"id":"c05","title":"第五章 那两分钟","kind":"story"},{"id":"c06","title":"第六章 取出来","kind":"story"},{"id":"c07","title":"第七章·续 那个没被看见的洞","kind":"story"},{"id":"c08","title":"第七章 那些“特有”的","kind":"story"},{"id":"c09","title":"第八章 第六天","kind":"story"},{"id":"c10","title":"第九章 那只“手腕”","kind":"story"},{"id":"c11","title":"第十章 五个人","kind":"story"},{"id":"c12","title":"第十一章 【三厘米】那个孔","kind":"story"},{"id":"c13","title":"第十二章 【那个名字】腹腔镜","kind":"story"},{"id":"c14","title":"第十三章 门里门外","kind":"story"},{"id":"c15","title":"插页一：戳孔怎么摆","kind":"insert"},{"id":"c16","title":"插页二：气腹相关并发症","kind":"insert"},{"id":"c17","title":"插页三：穿刺损伤怎么防","kind":"insert"},{"id":"c18","title":"插页四：微创 vs 开腹","kind":"insert"},{"id":"c19","title":"插页六：LC 的“关键安全视野”","kind":"insert"},{"id":"c20","title":"插页五：中转开腹——什么时候必须转","kind":"insert"},{"id":"c21","title":"医学史：从蜡烛到第四条手臂","kind":"history"},{"id":"c22","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c23","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":23,"hasChecklist":true,"kb":71},{"id":"doc-sur-21","course":"surgery","courseName":"外科学","ord":21,"no":"第 21 篇","noShort":"","title":"我以为","subtitle":"一台手术里有七个人，和那句最危险的话","seriesTag":"第 21 篇　第二章 外科无菌原则","brief":"早上七点四十，手术室三号间。 门开着。 里面，“叮叮当当”。 小丁在摆器械。 ——一把一把，排在台子上。 ——钳子、剪刀、持针器、拉钩。 三十几件。 她有“顺序”。 老赵在搬箱子。","kw":"早上七点四十，手术室三号间。 门开着。 里面，“叮叮当当”。 小丁在摆器械。 ——一把一把，排在台子上。 ——钳子、剪刀、持针器、拉钩。 三十几件。 她有“顺序”。 老赵在搬箱子。 ——输液、纱布、缝线。 他“清点”过一遍。 一会儿还要“清点”第二遍。 老韩在试麻醉机。 ——捏“皮球”，看“压力”。 ——听“声音”。 然后，门推开。 病人进来了。 这是外科第二季的第十篇。 前面九篇，讲的都是“技术”。 切开、进入、暴露、止血、缝合、吻合、引流、关腹、微创。 这一篇，讲人。 一台手术，不是“一个人的事”。 主刀、一助、二助、器械护士、巡回护士、麻醉医生、麻醉护士。 ——七个人。 有时更多。 他们“各干各的”。 但“成败”，在“一起”。 外科有一句话，说得很难听，但很真： “手术室里最危险的一句话，是我以为。” “我以为他过敏史是空的。” “我以为那块纱布拿出来了。” “我以为他叫的是我。” “我以为血够。” 每一个“我以为”，背后都是“没确认”。 ——而“确认”，是“团队”的事。 这一篇要回答的是： 手术室里都有谁？ 切开之前，为什么要“停一下”？ 出了事，谁说话、谁听？ 为什么数能救命？ 第一章 七个人 那间屋子 主刀 一助 器械护士 巡回护士 麻醉医生 那句话 第二章 切开之前 那“四次” 第一次 第二次 那“七件” 第三章 那句“过敏” 八点二十五 那个停 那条线 那个决定 那“三分钟” 那句话 第四章·续 那袋血 那一步“核对” 那“两遍” 那“三分钟” 那“一句” 那句话 第四章 谁去拿血 九点四十 四句话 那个“不等人说” 那“三趟” 那“十五分钟” 那句“闭环” 那句话 第五章 那个“我以为” 一件事 那“六个”、坏 那“三件”、事 那句话 第七章·续 那个没交出去的夜 夜里两点 那个漏 那“四句” 那台“再开” 那句话 第六章 数 那“四遍” 小丁的“四条” 那台“三年前” 那半年 那三条改 那句“三个人” 第七章 交出去 十二点十分 那个“SBAR” 那“五件” 第八章·续 那台“差点做错”的 一个左与一个右 那“一句” 那个停 那“三件事” 那句话 那“三秒” 第九章·续 那个我字 一句话 那两种说法 那三句 那个“不行” 那句我 那句话 第八章 五个人 老韩 小丁 老赵 林筱 周主任 第九章 【三厘米】三步之内 一个距离 三秒 三个时刻 那“三厘米” 第十章 【那个名字】Time-out 那个停 那个“清单” 那“两个数字” 中国那条 那句话 第十一章 门里门外 门外 门里 那道门 插页一：手术安全核查表（三阶段）  插页二：SBAR 交接模板  插页三：清点五规则  插页四：五种“坏沟通”与“改法”  插页六：手术室三种急症的团队分工 术中突发低血压 过敏性休克（抗生素、肌松药、乳胶） 心搏骤停 插页五：术中大出血的团队分工  医学史：从驾驶舱借来的东西 那两架飞机 CRM 那张清单 中国那条线 那句“老话” 读完这一篇你需要掌握的内容 手术室里的七个人 四次核查与七件必核项 清洁点制度 术中大出血的团队反应 闭环沟通 五种“坏沟通” SBAR 交接 Time-out 与安全核查表 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 徐国平 他女儿 ","chapters":[{"id":"c01","title":"第一章 七个人","kind":"story"},{"id":"c02","title":"第二章 切开之前","kind":"story"},{"id":"c03","title":"第三章 那句“过敏”","kind":"story"},{"id":"c04","title":"第四章·续 那袋血","kind":"story"},{"id":"c05","title":"第四章 谁去拿血","kind":"story"},{"id":"c06","title":"第五章 那个“我以为”","kind":"story"},{"id":"c07","title":"第七章·续 那个没交出去的夜","kind":"story"},{"id":"c08","title":"第六章 数","kind":"story"},{"id":"c09","title":"第七章 交出去","kind":"story"},{"id":"c10","title":"第八章·续 那台“差点做错”的","kind":"story"},{"id":"c11","title":"第九章·续 那个我字","kind":"story"},{"id":"c12","title":"第八章 五个人","kind":"story"},{"id":"c13","title":"第九章 【三厘米】三步之内","kind":"story"},{"id":"c14","title":"第十章 【那个名字】Time-out","kind":"story"},{"id":"c15","title":"第十一章 门里门外","kind":"story"},{"id":"c16","title":"插页一：手术安全核查表（三阶段）","kind":"insert"},{"id":"c17","title":"插页二：SBAR 交接模板","kind":"insert"},{"id":"c18","title":"插页三：清点五规则","kind":"insert"},{"id":"c19","title":"插页四：五种“坏沟通”与“改法”","kind":"insert"},{"id":"c20","title":"插页六：手术室三种急症的团队分工","kind":"insert"},{"id":"c21","title":"插页五：术中大出血的团队分工","kind":"insert"},{"id":"c22","title":"医学史：从驾驶舱借来的东西","kind":"history"},{"id":"c23","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c24","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":24,"hasChecklist":true,"kb":70},{"id":"doc-sur-22","course":"surgery","courseName":"外科学","ord":22,"no":"第 22 篇","noShort":"","title":"那七天","subtitle":"一台手术之后，医生做的另一半事","seriesTag":"第 22 篇　第十八章 围手术期处理","brief":"下午三点二十，麻醉复苏室。 宋玉兰睁了眼。 她看见的，是“天花板上”的灯。 ——一排，白的。 有人叫她： “宋阿姨，手术做完了。” “——能听见吗？” 她点了“一下”、头。 ——嗓","kw":"下午三点二十，麻醉复苏室。 宋玉兰睁了眼。 她看见的，是“天花板上”的灯。 ——一排，白的。 有人叫她： “宋阿姨，手术做完了。” “——能听见吗？” 她点了“一下”、头。 ——嗓子里、有东西，说不出话。 ——那是“气管导管刚拔”。 “疼吗？” 她又、点头。 这是外科第二季的第十一篇。 前面十篇，讲的都是“手术”。 切开、进入、暴露、止血、缝合、吻合、引流、关腹、微创、团队。 ——全是“台上”的事。 这一篇，讲“台下”。 ——“术后”。 很多病人以为，手术做完，就“结束”了。 ——其实，“才开始。” 接下来的七天，医生做的事，不比台上少。 ——止痛、观察、拔管、让人下床、等排气、处理发热、防血栓、拆线。 每一件，都“决定”他能不能“好好”回家。 这一篇要回答的是： 醒来之后，先“处理”什么？ 为什么疼要管？ 为什么“第二天”就要“下床”？ “发热”和“腿肿”，为什么“不能”、等？ 第一章 醒来 那个灯 拔管 那“两件”事 那个“恶心” 第二章 那三根管子 傍晚六点 那根“胃管” 那根“引流” 那根“尿管” 那句话 第三章 疼 那个评分 教材里那段 多模式 那个忍 第五章·续 早与晚 一个争论 那“四类” 那个“判断” 那句话 第四章 第二天，起来 早上七点半 那段“原文” 那“三步” 那个“最简单”的动作 那句话 第五章 排气 第三天 那段“时间表” 那句“老规矩” 那个嚼 第六章 那口痰 第三天下午 那“三件” 教材里那段 那“三招” 那句话 第七章 那条腿 第五天早上 那个“三联” 那个超 那个“最凶”的 那句话 第八章 吃，和拆线 那个“进阶” 那个“拆线” 那本“记录” 第九章·续 回家以后 门外那七天 伤口 吃 动 排便 复查 心理 警示 第九章 出院 第七天下午 那五个“条件” 那张纸 那个“复查” 第十章 五个人 林筱 沈医生 老韩 小丁 宋玉兰 第十一章 【三厘米】手放哪儿 一个动作 那“三厘米”的意思 那个“被忘记的” 第二个“三厘米” 第三个“三厘米” 那句话 第十二章 【那个名字】ERAS 一个“缩写” 那个人 教材那句 那个“误会” 第十三章 门里门外 门外 门里 那道门 插页一：术后七天，每天做什么  插页二：术后发热，按时间想  插页三：镇痛的四种路  插页四：深静脉血栓的防与识  插页五：出院的五句交代  插页六：切口分类与愈合分级  医学史：从“等排气”到“走下床” 那条老规矩 那个改 那句“两减一保” 那个“翻身” 那句“反过来” 读完这一篇你需要掌握的内容 术后处理的定位 体位（教材） 疼痛为什么必须管 术后活动（教材） 胃肠道功能恢复（教材） 术后发热 术后出血（教材） 深静脉血栓 拆线与切口记录（教材） 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 宋玉兰 她儿子 小吴 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 醒来","kind":"story"},{"id":"c02","title":"第二章 那三根管子","kind":"story"},{"id":"c03","title":"第三章 疼","kind":"story"},{"id":"c04","title":"第五章·续 早与晚","kind":"story"},{"id":"c05","title":"第四章 第二天，起来","kind":"story"},{"id":"c06","title":"第五章 排气","kind":"story"},{"id":"c07","title":"第六章 那口痰","kind":"story"},{"id":"c08","title":"第七章 那条腿","kind":"story"},{"id":"c09","title":"第八章 吃，和拆线","kind":"story"},{"id":"c10","title":"第九章·续 回家以后","kind":"story"},{"id":"c11","title":"第九章 出院","kind":"story"},{"id":"c12","title":"第十章 五个人","kind":"story"},{"id":"c13","title":"第十一章 【三厘米】手放哪儿","kind":"story"},{"id":"c14","title":"第十二章 【那个名字】ERAS","kind":"story"},{"id":"c15","title":"第十三章 门里门外","kind":"story"},{"id":"c16","title":"插页一：术后七天，每天做什么","kind":"insert"},{"id":"c17","title":"插页二：术后发热，按时间想","kind":"insert"},{"id":"c18","title":"插页三：镇痛的四种路","kind":"insert"},{"id":"c19","title":"插页四：深静脉血栓的防与识","kind":"insert"},{"id":"c20","title":"插页五：出院的五句交代","kind":"insert"},{"id":"c21","title":"插页六：切口分类与愈合分级","kind":"insert"},{"id":"c22","title":"医学史：从“等排气”到“走下床”","kind":"history"},{"id":"c23","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c24","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":24,"hasChecklist":true,"kb":68},{"id":"doc-sur-23","course":"surgery","courseName":"外科学","ord":23,"no":"第 23 篇","noShort":"","title":"敌人","subtitle":"外科医生最大的敌人，不是病，是想动手","seriesTag":"第 23 篇　第一章 绪论","brief":"周主任，五十八岁。 这个月月底，他退休。 最后一个手术日，他排了一台。 ——不大。 局麻，四十分钟。 林筱在更衣室碰到他。 “主任，最后一天，就这么一台？” 周主任扣上“扣子”。 ","kw":"周主任，五十八岁。 这个月月底，他退休。 最后一个手术日，他排了一台。 ——不大。 局麻，四十分钟。 林筱在更衣室碰到他。 “主任，最后一天，就这么一台？” 周主任扣上“扣子”。 “不小。” “——这台，比我做过的任何一台都难。” 这是外科第二季的最后一篇。 十一篇，讲了十一件事。 切口、入路、暴露、止血、缝合、吻合、引流、关腹、微创、团队、术后。 ——全是“怎么开”。 这一篇，讲“开不开”。 ——也是整季“绕回来”的地方。 第一季十二篇，讲的是“要不要开”。 第二季十一篇，讲的是“怎么开”。 但“怎么开”讲到最后，会碰到一个“更硬”的问题。 ——“能不能不开。” “能不能少开。” “能不能只开一点。” 外科有一句话，说了很多年。 ——这一季，每一篇结尾都引过。 “外科医生最大的敌人，不是病，是想动手。” 这句话，容易被“误读”。 ——不是“别动手”。 ——是“别为了动手而动手。” 这一篇要回答的是： 这台手术，该不该做？ “能做”和“该做”，差在哪儿？ 谁来决定“不做”？ 第一章 最后一台 那个“排班” 那个小 那个“最后一课” 第二章 那个 84 岁的 那天夜里 那三个“不好” 那“四个” 第一个“选择” 那个“复发” 第三章 三个方案 那张纸 第一个方案 第二个方案 第三个方案 那个选 那句话 第四章 十一个岔口 那个“岔口” 从哪里下刀 从哪边进去 够不着的那一截 术野要干 那根线 那一圈 往低处流 关不上的时候 屏幕上 我以为 那七天 那句话 第五章·续 那个签字 那支笔 那句“我怕” 那个让 那“三页” 那支笔 那句话 第七章·续 两个人 两间病房 那个“没切” 那“一句” 那个“两间” 那句话 第五章 三个问题 那张“谈话桌” 那三种话 那“三问” 那个“安静” 那个“决定” 那句话 第六章 那台小的 手术室 那“四十分钟” 那句“为什么” 那句话 第八章·续 那间办公室 那个“柜子” 那一叠 那个“留着” 那个交 第八章·再续 那个“第一台” 三个月后 那台 那句话 第七章 那之后 第二天 第六天 三个月后 第八章 最后一课 老韩 小丁 沈医生 林筱 周主任 第九章 【三厘米】够不够 那些“三厘米” 那个够 那个多 那个“距离” 那句话 第十章 【那个名字】外科 那个手 那个改 那个“中国” 那句话 第十一章 门里门外 门外 门里 那道门 插页一：手术决策三问  插页二：高危病人术前评估  插页三：三个方案对照  插页四：全季十二篇的岔口  插页六：这些人的后来  插页五：什么时候“不做”  医学史：从“敢做”到“知道不做” 那个敢 那个“能做多大” 那个“能做多小” 那个“不做” 那条“反向”的线 那句话 读完这一篇你需要掌握的内容 手术决策的三问 乙状结肠扭转（教材要点） 能做与“该做”的分界 十二个岔口（全季回顾） 外科医生与病人的距离 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 陈桂英 她三个孩子 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 最后一台","kind":"story"},{"id":"c02","title":"第二章 那个 84 岁的","kind":"story"},{"id":"c03","title":"第三章 三个方案","kind":"story"},{"id":"c04","title":"第四章 十一个岔口","kind":"story"},{"id":"c05","title":"第五章·续 那个签字","kind":"story"},{"id":"c06","title":"第七章·续 两个人","kind":"story"},{"id":"c07","title":"第五章 三个问题","kind":"story"},{"id":"c08","title":"第六章 那台小的","kind":"story"},{"id":"c09","title":"第八章·续 那间办公室","kind":"story"},{"id":"c10","title":"第八章·再续 那个“第一台”","kind":"story"},{"id":"c11","title":"第七章 那之后","kind":"story"},{"id":"c12","title":"第八章 最后一课","kind":"story"},{"id":"c13","title":"第九章 【三厘米】够不够","kind":"story"},{"id":"c14","title":"第十章 【那个名字】外科","kind":"story"},{"id":"c15","title":"第十一章 门里门外","kind":"story"},{"id":"c16","title":"插页一：手术决策三问","kind":"insert"},{"id":"c17","title":"插页二：高危病人术前评估","kind":"insert"},{"id":"c18","title":"插页三：三个方案对照","kind":"insert"},{"id":"c19","title":"插页四：全季十二篇的岔口","kind":"insert"},{"id":"c20","title":"插页六：这些人的后来","kind":"insert"},{"id":"c21","title":"插页五：什么时候“不做”","kind":"insert"},{"id":"c22","title":"医学史：从“敢做”到“知道不做”","kind":"history"},{"id":"c23","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c24","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":24,"hasChecklist":true,"kb":67},{"id":"doc-sur-24","course":"surgery","courseName":"外科学","ord":24,"no":"第 24 篇","noShort":"","title":"那六个小时","subtitle":"从“撞了一下”到“满腹是脓”，中间隔着什么","seriesTag":"第 24 篇　第三十六章 腹部损伤","brief":"下午四点二十，急诊外科。 一个男人躺在推床上。 ——手按着右下腹。 他叫韩立国，六十二岁，退休瓦工。 “什么时候开始疼的？” 他想了想。 “上午十点。” “——可能是九点。” “受","kw":"下午四点二十，急诊外科。 一个男人躺在推床上。 ——手按着右下腹。 他叫韩立国，六十二岁，退休瓦工。 “什么时候开始疼的？” 他想了想。 “上午十点。” “——可能是九点。” “受伤呢？” “也是上午。” “——十点前。” “那就是六个小时。” 他老婆在旁边急了。 “六个小时怎么了？他当时还能走。” “他能走，是因为肠子还没烂透。” 这是外科第三季的第一篇。 第三季讲“时间”。 ——不是“怎么开”，是“多快开”。 前两季，二十四篇。 第一季讲“要不要开”。 第二季讲“怎么开”。 第三季，讲“来不及”。 外科里，有些病“可以等”。 ——甲状腺结节、胆囊息肉、疝。 有些病“不能等”。 ——肠子破了、血管堵了、脾碎了。 等的代价，不是“多疼几天”。 ——是“感染扩散”，休克，死。 这一篇要回答的是： 六个小时，身体里发生了什么？ 为什么“能走”不是“没事”？ 为什么“越晚”，手术越难做？ 第一章 撞了一下 那个“车把” 那六个小时 那“三个” 那个“为什么能走” 第二章 微观：一段肠子的三层 那个“管壁” 那个菌 那个“屏障” 那句话 第三章 那个“窗口” 那个老数字 为什么是“六到八” 那个“感染时间” 那三个“结局” 那句话 第四章 腹膜的反应 那段“原文” 那个“稀释” 那个“三联” 那个“安静” 第四章·续 那个“不典型”的 三个“看不出” 那句“看人” 那个“时间”的另一种算法 第七章·续 那台晚的 第三天 那台手术 那个“术后” 那句话 第五章 台上 十七点四十 那个找 那个“大小” 那个“决定” 第六章 修，还是切 那“三条路” 那个“对照” 那句话 第七章 冲 那个“几升” 那个“不是万能” 那句话 第九章·续 那个“再看一次” 保守的六小时 那条“规矩” 那第六小时 那句话 第九章·再续 那六个小时，能省在哪儿 复盘 那三处 那句话 第八章 术后那两天 那天夜里 那“一夜” 第二天 那个警 那句话 第九章 五个人 林筱 沈医生 老韩 小丁 周主任 第十章 【三厘米】那块“分水岭” 那个“边缘” 那“三厘米” 那个“横缝” 那句话 第十一章 【那个名字】腹膜炎 那个词 那个早 那个“九成” 那句话 第十二章 门里门外 门外 门里 那道门 插页一：急腹症的“时间账”  插页二：腹膜刺激征与全身表现  插页三：肠管损伤的三条路  插页四：术后脓毒症的四个预警  插页六：腹部钝性伤的六个危险信号  插页五：伤口与腹腔污染的四个等级  医学史：从“九成”到“一成” 那个“无法” 那个“开关” 那个“九成” 那个掉 那个早 那句话 读完这一篇你需要掌握的内容 为什么“时间”是关键变量 六个小时的来历 腹膜炎的病理生理（教材） 三个结局 腹膜刺激征 肠管损伤的三条路 小肠修补的两个技术点 冲洗的边界 术后四个预警 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 韩立国 他老婆 小赵 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 撞了一下","kind":"story"},{"id":"c02","title":"第二章 微观：一段肠子的三层","kind":"story"},{"id":"c03","title":"第三章 那个“窗口”","kind":"story"},{"id":"c04","title":"第四章 腹膜的反应","kind":"story"},{"id":"c05","title":"第四章·续 那个“不典型”的","kind":"story"},{"id":"c06","title":"第七章·续 那台晚的","kind":"story"},{"id":"c07","title":"第五章 台上","kind":"story"},{"id":"c08","title":"第六章 修，还是切","kind":"story"},{"id":"c09","title":"第七章 冲","kind":"story"},{"id":"c10","title":"第九章·续 那个“再看一次”","kind":"story"},{"id":"c11","title":"第九章·再续 那六个小时，能省在哪儿","kind":"story"},{"id":"c12","title":"第八章 术后那两天","kind":"story"},{"id":"c13","title":"第九章 五个人","kind":"story"},{"id":"c14","title":"第十章 【三厘米】那块“分水岭”","kind":"story"},{"id":"c15","title":"第十一章 【那个名字】腹膜炎","kind":"story"},{"id":"c16","title":"第十二章 门里门外","kind":"story"},{"id":"c17","title":"插页一：急腹症的“时间账”","kind":"insert"},{"id":"c18","title":"插页二：腹膜刺激征与全身表现","kind":"insert"},{"id":"c19","title":"插页三：肠管损伤的三条路","kind":"insert"},{"id":"c20","title":"插页四：术后脓毒症的四个预警","kind":"insert"},{"id":"c21","title":"插页六：腹部钝性伤的六个危险信号","kind":"insert"},{"id":"c22","title":"插页五：伤口与腹腔污染的四个等级","kind":"insert"},{"id":"c23","title":"医学史：从“九成”到“一成”","kind":"history"},{"id":"c24","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c25","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":25,"hasChecklist":true,"kb":69},{"id":"doc-sur-25","course":"surgery","courseName":"外科学","ord":25,"no":"第 25 篇","noShort":"","title":"那一小时","subtitle":"脓毒症的第一个六十分钟，和它救得回来的人","seriesTag":"第 25 篇　第八章 外科感染","brief":"夜里十一点二十，急诊抢救室。 一个男人被推进来。 ——裹着“两层被子。” 他抖。 ——牙齿“打颤。” ——“床都在响。” 护士“测体温。” “三十九度六。” “血压？” “八十五，","kw":"夜里十一点二十，急诊抢救室。 一个男人被推进来。 ——裹着“两层被子。” 他抖。 ——牙齿“打颤。” ——“床都在响。” 护士“测体温。” “三十九度六。” “血压？” “八十五，五十。” “心率？” &gt; “一百二十八。” 他叫陈志远，六十八岁。 退休“邮政分拣工。” 他老婆说： “从下午就开始冷。” “——以为是感冒。” “后来他说肚子疼。” “再后来，人就糊涂了。” 这是外科第三季的第二篇。 第一篇讲“六个小时”。 ——那是“污染到感染”的时间。 这一篇讲“一个小时”。 ——这是“感染到休克”的时间。 不一样。 六个小时，是“细菌在长”。 一个小时，是“身体在崩”。 脓毒症。 ——不是“感染重”，是“身体对感染的反应失控”。 教材里写： “感染性休克是机体对宿主-微生物应答失衡的表现。” “失衡”两个字，是全部。 ——不是细菌太强，是“反应太猛”。 反应猛到“伤自己”。 这一篇要回答的是： 怎么认出脓毒症？ 第一个小时，要做哪五件事？ 为什么“打抗生素”不够，还要“引流”？ 第一章 那一夜 那两条被子 那一眼 那三句 那个“肚子” 第二章 那四条 那条“标准” 那个“为什么” 那个“新标准” 那句话 第三章·续 那个“不烧”的 另一种人 那个低 那个尿 那句话 第三章 那两种 手是凉还是热 那个“骗人”的 那句“别被骗” 第四章 那五件 那张“清单” 那“五件”的“顺序” 那一夜 那句话 第五章 那个乳酸 那个数 为什么 那个“复测” 那句话 第六章 那袋水 那个“算法” 那个“先补” 那个“过量” 第七章 那把刀 那句“配角” 那个源 那个“选择” 那句话 第九章·续 第三天还烧 那个“反复” 那“一件” 那句话 第十章·补 那个“交代” 门口 那个“不保证” 那个“签字” 那句话 第八章 隔壁那个脚 那只脚 那“三个” 那“一小时” 那台“清创” 那句话 第九章 那一小时之后 二十四小时 抗生素 那个“后账” 那句话 第十章 五个人 沈医生 林筱 老韩 小丁 周主任 第十一章 【三厘米】那根管子 那个“直径” 那“三厘米” 那“一根”的意义 第十二章 【那个名字】脓毒症 那个词 那个改 那个“不变” 第十三章 门里门外 门外 门里 那道门 插页一：SIRS 四条与床旁快速筛查  插页二：一小时集束化治疗（教材表 5-4）  插页三：暖休克与冷休克  插页四：源控制清单  插页五：经验性抗生素的四条原则  插页六：脓毒症的六个坑  插页七：胆道引流的三个选择  医学史：从“腐烂”到“反应失衡” 那个“腐烂” 那个“看不见” 那个“反应” 那些“定义” 那句“老话” 读完这一篇你需要掌握的内容 脓毒症与感染性休克的定义 SIRS 四条（中两条即可） 两型休克 一小时集束化（五条，教材表 5-4） 补液与升压的顺序 源控制（本篇核心） 乳酸怎么用 四个器官、四个数 坏死性筋膜炎的四个提示 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 陈志远 他老婆 老吴 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那一夜","kind":"story"},{"id":"c02","title":"第二章 那四条","kind":"story"},{"id":"c03","title":"第三章·续 那个“不烧”的","kind":"story"},{"id":"c04","title":"第三章 那两种","kind":"story"},{"id":"c05","title":"第四章 那五件","kind":"story"},{"id":"c06","title":"第五章 那个乳酸","kind":"story"},{"id":"c07","title":"第六章 那袋水","kind":"story"},{"id":"c08","title":"第七章 那把刀","kind":"story"},{"id":"c09","title":"第九章·续 第三天还烧","kind":"story"},{"id":"c10","title":"第十章·补 那个“交代”","kind":"story"},{"id":"c11","title":"第八章 隔壁那个脚","kind":"story"},{"id":"c12","title":"第九章 那一小时之后","kind":"story"},{"id":"c13","title":"第十章 五个人","kind":"story"},{"id":"c14","title":"第十一章 【三厘米】那根管子","kind":"story"},{"id":"c15","title":"第十二章 【那个名字】脓毒症","kind":"story"},{"id":"c16","title":"第十三章 门里门外","kind":"story"},{"id":"c17","title":"插页一：SIRS 四条与床旁快速筛查","kind":"insert"},{"id":"c18","title":"插页二：一小时集束化治疗（教材表 5-4）","kind":"insert"},{"id":"c19","title":"插页三：暖休克与冷休克","kind":"insert"},{"id":"c20","title":"插页四：源控制清单","kind":"insert"},{"id":"c21","title":"插页五：经验性抗生素的四条原则","kind":"insert"},{"id":"c22","title":"插页六：脓毒症的六个坑","kind":"insert"},{"id":"c23","title":"插页七：胆道引流的三个选择","kind":"insert"},{"id":"c24","title":"医学史：从“腐烂”到“反应失衡”","kind":"history"},{"id":"c25","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c26","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":26,"hasChecklist":true,"kb":67},{"id":"doc-sur-26","course":"surgery","courseName":"外科学","ord":26,"no":"第 26 篇","noShort":"","title":"那个等字","subtitle":"肠梗阻面前，等与不等，隔着一截肠子","seriesTag":"第 26 篇　第三十九章 小肠疾病","brief":"下午两点，急诊外科。 一个老太太躺在推床上。 ——肚子鼓着。 像一面鼓。 她叫刘桂香，七十二岁。 退休“纺织厂挡车工。” 她女儿说： “五天了。” “——没排大便。” “一开始还能","kw":"下午两点，急诊外科。 一个老太太躺在推床上。 ——肚子鼓着。 像一面鼓。 她叫刘桂香，七十二岁。 退休“纺织厂挡车工。” 她女儿说： “五天了。” “——没排大便。” “一开始还能放屁，后来也不放了。” “吃不下，一吃就吐。” “吐的什么？” “先是饭，后来是水，黄绿色。” “有没有瘦？” “这半年，瘦了十几斤。” 林筱摸她的“肚子”。 ——膨隆，紧。 ——“左下腹，能摸到一个硬的。” ——“压痛。” “肠鸣音？” 听。 ——“亢进，气过水声。” 这是外科第三季的第三篇。 第一篇，六个小时（污染到感染）。 第二篇，一个小时（感染到休克）。 这一篇，讲“几天”。 ——也讲“几个小时”。 肠梗阻。 一个胀字，背后有四种命运。 ——保守，通了。 ——手术，松解。 ——切掉一段。 ——切掉一段，人没回来。 区别在哪儿？ 在“肠子有没有坏”。 ——而坏，是几个小时的事。 所以，肠梗阻的治疗，核心是一个等字。 ——等，是对的；等太久，是错的。 教材里写得很直： “如果腹痛的间歇期不断缩短，以致成为剧烈的持续性腹痛，则应该警惕可能是绞窄性肠梗阻的表现。” “间歇期不断缩短”。 ——这五个字，是“时间”在“说话”。 这一篇要回答的是： 什么情况可以等？ 等到什么时候必须动？ “绞窄”有哪几个信号？ 第二章·续 那个吐 吐的层次 那个“粪样” 吐完的账 那个“账本” 那句话 那五天 那“三个” 那个CT 那个“肿瘤” 第二章 上面胀，下面空 那句“交界” 那个“局部” 那个“全身” 那句话 第三章 四种分法 那张“分类表” 那句“转化” 那个“为什么” 第四章 那个等字 那四条 那个“减压” 那个“条件” 那句话 第五章 那七条 那张“清单” 那“七条”的意思 那个“间歇期” 第六章 那条束带 王建国 那三段 那个“闭袢” 那台手术 第七章·续 那台“没开”的 第三个病人 那个“为什么” 那个“目标” 那句话 那个“对照” 刘桂香的路 那四天 那个“三选” 那个“理由” 第八章 那个支架 那个“管子” 那个“好处” 那个“不是万能” 第九章 术后 第十天 那“三早” 那个“再堵” 第九章·续 那个“再堵”的 两个月后 那个“粘连” 那“这次” 那句话 林筱 沈医生 老韩 小丁 周主任 第十一章 【三厘米】扩张的界 那三个数 那个“三厘米” 那句话 第十二章 【那个名字】肠梗阻 两个词 那个“老词” 那句话 第十三章 门里门外 门外 门里 那道门 插页一：肠梗阻的四种分法  插页二：绞窄性肠梗阻七条（教材）  插页三：保守治疗的四件事与四个条件  插页四：结肠梗阻的三条路  插页五：CT 上该看什么  插页六：出院后三件事  插页七：粪块性梗阻与三个“不要”  医学史：从“必死”到“可等” 那个“必死” 那根“管子” 那袋水 那个“分水岭” 那个“后来” 那句话 读完这一篇你需要掌握的内容 四大症状与体征 四种分法 局部与全身病理生理（教材） 绞窄性肠梗阻七条（教材，必须记住） 保守治疗四件事（教材） 等的四个条件 手术方式（教材） 结肠梗阻与支架 三个尺寸 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 刘桂香 她女儿 王建国 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第二章·续 那个吐","kind":"story"},{"id":"c02","title":"第二章 上面胀，下面空","kind":"story"},{"id":"c03","title":"第三章 四种分法","kind":"story"},{"id":"c04","title":"第四章 那个等字","kind":"story"},{"id":"c05","title":"第五章 那七条","kind":"story"},{"id":"c06","title":"第六章 那条束带","kind":"story"},{"id":"c07","title":"第七章·续 那台“没开”的","kind":"story"},{"id":"c08","title":"第八章 那个支架","kind":"story"},{"id":"c09","title":"第九章 术后","kind":"story"},{"id":"c10","title":"第九章·续 那个“再堵”的","kind":"story"},{"id":"c11","title":"第十一章 【三厘米】扩张的界","kind":"story"},{"id":"c12","title":"第十二章 【那个名字】肠梗阻","kind":"story"},{"id":"c13","title":"第十三章 门里门外","kind":"story"},{"id":"c14","title":"插页一：肠梗阻的四种分法","kind":"insert"},{"id":"c15","title":"插页二：绞窄性肠梗阻七条（教材）","kind":"insert"},{"id":"c16","title":"插页三：保守治疗的四件事与四个条件","kind":"insert"},{"id":"c17","title":"插页四：结肠梗阻的三条路","kind":"insert"},{"id":"c18","title":"插页五：CT 上该看什么","kind":"insert"},{"id":"c19","title":"插页六：出院后三件事","kind":"insert"},{"id":"c20","title":"插页七：粪块性梗阻与三个“不要”","kind":"insert"},{"id":"c21","title":"医学史：从“必死”到“可等”","kind":"history"},{"id":"c22","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c23","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":23,"hasChecklist":true,"kb":70},{"id":"doc-sur-27","course":"surgery","courseName":"外科学","ord":27,"no":"第 27 篇","noShort":"","title":"压着的那一段","subtitle":"骨筋膜室里，压力和时间在赛跑","seriesTag":"第 27 篇　第六十三章 下肢骨、关节损伤","brief":"凌晨一点，急诊骨科。 一个十九岁的男孩躺在推床上。 ——左小腿肿着。 ——“打着石膏。” 他叫孙浩，十九岁。 ——“在快递站分拣。” “怎么伤的？” “昨天中午，骑电动车。” “摔","kw":"凌晨一点，急诊骨科。 一个十九岁的男孩躺在推床上。 ——左小腿肿着。 ——“打着石膏。” 他叫孙浩，十九岁。 ——“在快递站分拣。” “怎么伤的？” “昨天中午，骑电动车。” “摔了。” “哪儿折了？” “小腿。” “两根骨头。” “在哪儿看的？” “县医院。” “复位，打石膏，让回家。” “几点回的家？” “下午四点。” “现在疼吗？” 他“抬头。” ——“眼睛红。” “疼。” “疼得睡不着。” “止痛片，吃了两片，不管用。” 这是外科第三季的第四篇。 前三个“时间”： ——六个小时，是“污染到感染”。 ——一个小时，是“感染到休克”。 ——几天，是“堵到坏死”。 这一个，是“几个小时到十几个小时”。 ——而它的单位，是“压力”。 骨筋膜室综合征。 ——一个“关在密闭空间里”的病。 骨头、骨间膜、肌间隔、深筋膜，围成几个“小房间”。 里面装着肌肉、神经、血管。 ——“房间”不能变大。 一旦里面肿起来，压力就往上涨。 压力一高，血管被“压扁”。 ——血进不去。 ——“缺血”。 ——“更肿”。 ——“压力更高”。 这个圈，叫“缺血-水肿-缺血的恶性循环”。 ——“它转一圈，肌肉就死一块。” 这一篇要回答的是： 怎么认出它？ 它和“动脉栓塞”有什么不同？ 为什么“切开”之后不能缝？ 第一章 那一夜 那个“石膏” 那“四个” 那“四条” 那个“脉搏” 那个测 第二章 那间屋子 那个“房间” 那“四个室” 那个涨 那句话 第二章·续 先松，后切 那一步松 怎么松 那句话 第三章 那个循环 一圈 三个程度 那个“不可逆” 第四章 那一刀 两个切口 那个“不缝” 那个看 那句话 第四章·续 那台“再清”的 第三天 那个界 那个盖 那句话 第五章 那个孩子 八岁 那只手 那个疤 那句话 第六章 术后那三天 那袋茶 那三件 那个心 那句话 第六章·续 那笔尿的账 一个量 一个红 那个透 那句话 第七章 五个人 林筱 沈医生 老韩 小丁 周主任 第八章 【三厘米】那个“三十” 两个数 为什么是“梯度” 那个“不能等” 那句话 第九章 【那个名字】Volkmann 那个人 那个“晚了” 那句话 第十章 门里门外 门外 门里 那道门 补记一 那个“为什么没认出来” 复盘 那三个“如果” 那个“为什么” 那句话 补记二 那个量的办法 一根针 那个“误差” 那句话 补记三 那两张纸 第一张 第二张 那句话 插页一：四个早期体征（教材）  插页二：与动脉栓塞怎么分  插页三：切开指征与原则  插页四：术后三防  插页五：石膏固定后必须交代的五句话  插页六：为什么“五个 P”不可靠  医学史：一条腿教会外科的事 那个“不知道” 那个“描述” 那个“测量” 那个“战争” 那句话 读完这一篇你需要掌握的内容 定义（教材） 机制 三种结局（教材） 四个早期体征（教材） 最容易犯的两个错 与急性动脉栓塞的区别 处理 术后三防 给家属的五句话 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 孙浩 他母亲 小亮 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那一夜","kind":"story"},{"id":"c02","title":"第二章 那间屋子","kind":"story"},{"id":"c03","title":"第二章·续 先松，后切","kind":"story"},{"id":"c04","title":"第三章 那个循环","kind":"story"},{"id":"c05","title":"第四章 那一刀","kind":"story"},{"id":"c06","title":"第四章·续 那台“再清”的","kind":"story"},{"id":"c07","title":"第五章 那个孩子","kind":"story"},{"id":"c08","title":"第六章 术后那三天","kind":"story"},{"id":"c09","title":"第六章·续 那笔尿的账","kind":"story"},{"id":"c10","title":"第七章 五个人","kind":"story"},{"id":"c11","title":"第八章 【三厘米】那个“三十”","kind":"story"},{"id":"c12","title":"第九章 【那个名字】Volkmann","kind":"story"},{"id":"c13","title":"第十章 门里门外","kind":"story"},{"id":"c14","title":"补记一 那个“为什么没认出来”","kind":"story"},{"id":"c15","title":"补记二 那个量的办法","kind":"story"},{"id":"c16","title":"补记三 那两张纸","kind":"story"},{"id":"c17","title":"插页一：四个早期体征（教材）","kind":"insert"},{"id":"c18","title":"插页二：与动脉栓塞怎么分","kind":"insert"},{"id":"c19","title":"插页三：切开指征与原则","kind":"insert"},{"id":"c20","title":"插页四：术后三防","kind":"insert"},{"id":"c21","title":"插页五：石膏固定后必须交代的五句话","kind":"insert"},{"id":"c22","title":"插页六：为什么“五个 P”不可靠","kind":"insert"},{"id":"c23","title":"医学史：一条腿教会外科的事","kind":"history"},{"id":"c24","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c25","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":25,"hasChecklist":true,"kb":63},{"id":"doc-sur-28","course":"surgery","courseName":"外科学","ord":28,"no":"第 28 篇","noShort":"","title":"那口气","subtitle":"从能说话到不能呼吸，只有几分钟","seriesTag":"第 28 篇　第九章 创伤","brief":"夜里十一点四十，急诊抢救室。 一个年轻人被架进来。 ——脖子上，一条毛巾。 毛巾，已经红了。 他叫赵磊，二十七岁。 在“夜市摆摊。” “怎么伤的？” 陪他来的朋友说： “吵架。” ","kw":"夜里十一点四十，急诊抢救室。 一个年轻人被架进来。 ——脖子上，一条毛巾。 毛巾，已经红了。 他叫赵磊，二十七岁。 在“夜市摆摊。” “怎么伤的？” 陪他来的朋友说： “吵架。” “——对方拿了个啤酒瓶。” “碎了。” “划到脖子。” 揭开毛巾。 ——右“侧颈部”，一条“六厘米”的口。 ——“皮肉翻开。” ——“有气泡，随呼吸冒出来。” “说句话。” 他“张嘴。” “……我……” ——声音“嘶哑，像漏气。” “吸气。” ——胸“骨上窝”，“凹进去。” ——“肋间隙”，“凹进去。” “这叫三凹征。” “——吸气的时候，整个上胸往里吸。” 监护：氧饱和，百分之九十一。 这是外科第三季的第五篇。 前面四篇的时间： ——六个小时，从污染到感染。 ——一个小时，感染到休克。 ——几天，从堵到坏死。 ——十几个小时，从肿到肌坏死。 这一篇，是“几分钟”。 气道。 ——人可以不吃饭七天，不喝水三天。 ——“不呼吸，四到六分钟，脑就开始坏。” 所以，外科的所有急里，这是最急的一个。 ——不是“血压”，不是“出血”，是气。 外科有句话： “A、B、C。” “——Airway，Breathing，Circulation。” “气道，永远第一。” 因为“出血”，你能压；“休克”，你能补。 ——“气道堵了，你什么都做不了。” 这一篇要回答的是： 什么时候“不能”插管？ 环甲膜在哪儿？为什么选那儿？ “误吸”为什么也致命？ 第一章 那一下 那半分钟 那二十五分钟 那个泡 那个声 那“三凹” 那“四个数” 第二章 那条“管子” 那条路 那三个区 那个“环甲膜” 第三章 三个堵 那张“清单” 第一类，堵 第二类，压 第三类，漏 那个“顺序” 第四章 那几分钟 一条“时间线” 那个“代偿” 那句话 第五章 为什么“不能随便插” 一个“直觉” 那个“假道” 那个血 那条“顺序” 那句话 第六章 那一刀 那个凹 那三步 那个快 那句话 第五章·续 那条难的 一个“评估” 那个“试验” 那句话 第六章·续 那个“长期”的 什么时候“切开” 那个“护理” 那句话 第七章 台上 零点二十 那个“顺序” 那个口 那句话 第八章 那个“醉酒”的 另一张床 那个“误吸” 那四步 那个“激素” 那句话 第八章·续 那个侧的 一个“姿势” 那个术 那个“术后” 那句话 第九章 术后 那根管 拔的那天 那个吃 那句话 第十章 五个人 林筱 沈医生 老韩 小丁 周主任 第十一章 【三厘米】那个凹 那个位置 那个深 那个“三厘米”的距离 那句话 第十二章 【那个名字】窒息 那个词 那个分 那个名 那句话 第十三章 门里门外 门外 门里 那道门 插页一：气道急症的四种处理（教材顺序）  插页二：什么时候“不能”盲目插管  插页三：环甲膜切开五步  插页四：误吸的四个要点  插页五：术后气道的三个观察  插页六：困难气道的四项床旁评估  医学史：两千年的一根管子 那个“最早” 那个“争论” 那个膜 那个手 那句话 读完这一篇你需要掌握的内容 A、B、C 的顺序 气道梗阻的三大类 四步气道处理（教材） 外科气道的适应证（教材） 为什么喉气管断裂不能盲目插管 环甲膜切开五步 误吸的识别与处理 颈部外伤的评估要点 术后三个观察 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材","chapters":[{"id":"c01","title":"第一章 那一下","kind":"story"},{"id":"c02","title":"第二章 那条“管子”","kind":"story"},{"id":"c03","title":"第三章 三个堵","kind":"story"},{"id":"c04","title":"第四章 那几分钟","kind":"story"},{"id":"c05","title":"第五章 为什么“不能随便插”","kind":"story"},{"id":"c06","title":"第六章 那一刀","kind":"story"},{"id":"c07","title":"第五章·续 那条难的","kind":"story"},{"id":"c08","title":"第六章·续 那个“长期”的","kind":"story"},{"id":"c09","title":"第七章 台上","kind":"story"},{"id":"c10","title":"第八章 那个“醉酒”的","kind":"story"},{"id":"c11","title":"第八章·续 那个侧的","kind":"story"},{"id":"c12","title":"第九章 术后","kind":"story"},{"id":"c13","title":"第十章 五个人","kind":"story"},{"id":"c14","title":"第十一章 【三厘米】那个凹","kind":"story"},{"id":"c15","title":"第十二章 【那个名字】窒息","kind":"story"},{"id":"c16","title":"第十三章 门里门外","kind":"story"},{"id":"c17","title":"插页一：气道急症的四种处理（教材顺序）","kind":"insert"},{"id":"c18","title":"插页二：什么时候“不能”盲目插管","kind":"insert"},{"id":"c19","title":"插页三：环甲膜切开五步","kind":"insert"},{"id":"c20","title":"插页四：误吸的四个要点","kind":"insert"},{"id":"c21","title":"插页五：术后气道的三个观察","kind":"insert"},{"id":"c22","title":"插页六：困难气道的四项床旁评估","kind":"insert"},{"id":"c23","title":"医学史：两千年的一根管子","kind":"history"},{"id":"c24","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c25","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":25,"hasChecklist":true,"kb":61},{"id":"doc-sur-29","course":"surgery","courseName":"外科学","ord":29,"no":"第 29 篇","noShort":"","title":"破的那一下","subtitle":"腹内的血，看不见","seriesTag":"第 29 篇　第四十六章 脾疾病","brief":"早上七点二十，急诊外科。 一个年轻人被平车推进来。 脸色，白。 他叫马小军，二十三岁。 在“建材市场送货。” “怎么伤的？” 陪他来的同事说： “骑电动三轮。” “——拐弯的时候，","kw":"早上七点二十，急诊外科。 一个年轻人被平车推进来。 脸色，白。 他叫马小军，二十三岁。 在“建材市场送货。” “怎么伤的？” 陪他来的同事说： “骑电动三轮。” “——拐弯的时候，翻了。” “车把顶到左边肚子。” “几点？” “六点半。” “那应该是五十分钟前。” 这是外科第三季的第六篇。 前面五篇的时间： ——六个小时，从污染到感染。 ——一个小时，感染到休克。 ——几天，从堵到坏死。 ——十几个小时，从肿到肌坏死。 ——几分钟，从有气到没气。 这一篇，是“几十分钟”。 破裂。 ——脾、肝、大血管。 它们有一个共同点： ——“血出在看不见的地方。” 外出血，你能压。 内出血，你“只能看人”。 ——看“心率”，看“血压”，看“肚子大不大”。 ——“这就是外科最古老的判断。” 这一篇要回答的是： 肚子里的血，怎么看出来？ 什么时候“不能等 CT”？ 脾，为什么“能保就保”？ 第一章 那一下 那个“拐弯” 那五十分钟 那一眼 那“三句” 那个“肚子” 那五个“字母” 第二章 看不见的血 为什么“看不见” 那“三条” 那个肩 那句话 第二章·续 那一袋血 两条通道 那个配 那个“自体” 那句话 第三章 三个破 那张“分类” 那三种 那个“突然” 那个“脏面” 第四章 那个“不能等” 一个“决定” 为什么 那条界 那句话 第五章 保，还是切 那句“原则” 为什么想保 那“四级” 那两个“选择” 那句话 第六章 台上 七点四十五 那个先 那个切 那句话 第六章·续 那台肝的 另一个脏器 那个“黑便” 那个“处理” 第七章 那个孩子 十二岁 那个稳 那个保 那个变 那句话 第八章 术后 那个高 那个苗 那句话 补记 那个“两周后”的 一个电话 那个“时间” 那句话 补记二 那个“不动”的 五天 那“四个坏” 那句话 第九章 五个人 林筱 沈医生 老韩 小丁 周主任 第十章 【三厘米】那个三 三厘米的血肿 三厘米的距离 第三个三 第十一章 【那个名字】脾 那个黑 那个“用处” 那句话 第十二章 门里门外 门外 门里 那道门 插页一：腹部钝性伤的五个“想到”  插页二：脾破裂三型与分级  插页三：什么时候“不等 CT”  插页四：保脾与切脾  插页五：切脾后的三件事  插页六：延迟性脾破裂的三个提醒  插页七：失血性休克的三条线  插页八：大量输血的四个提醒  医学史：从“黑胆汁”到“免疫器官” 那个郁 那个“可以切” 那个“命名” 那个“分级” 那句话 读完这一篇你需要掌握的内容 脾破裂三型（教材） 天津Ⅳ级分级（教材） 判断腹腔内出血的三个“免费指标” 什么时候不等 CT 治疗原则（教材） OPSI 术后两个注意 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 马小军 他同事 小舟 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那一下","kind":"story"},{"id":"c02","title":"第二章 看不见的血","kind":"story"},{"id":"c03","title":"第二章·续 那一袋血","kind":"story"},{"id":"c04","title":"第三章 三个破","kind":"story"},{"id":"c05","title":"第四章 那个“不能等”","kind":"story"},{"id":"c06","title":"第五章 保，还是切","kind":"story"},{"id":"c07","title":"第六章 台上","kind":"story"},{"id":"c08","title":"第六章·续 那台肝的","kind":"story"},{"id":"c09","title":"第七章 那个孩子","kind":"story"},{"id":"c10","title":"第八章 术后","kind":"story"},{"id":"c11","title":"补记 那个“两周后”的","kind":"story"},{"id":"c12","title":"补记二 那个“不动”的","kind":"story"},{"id":"c13","title":"第九章 五个人","kind":"story"},{"id":"c14","title":"第十章 【三厘米】那个三","kind":"story"},{"id":"c15","title":"第十一章 【那个名字】脾","kind":"story"},{"id":"c16","title":"第十二章 门里门外","kind":"story"},{"id":"c17","title":"插页一：腹部钝性伤的五个“想到”","kind":"insert"},{"id":"c18","title":"插页二：脾破裂三型与分级","kind":"insert"},{"id":"c19","title":"插页三：什么时候“不等 CT”","kind":"insert"},{"id":"c20","title":"插页四：保脾与切脾","kind":"insert"},{"id":"c21","title":"插页五：切脾后的三件事","kind":"insert"},{"id":"c22","title":"插页六：延迟性脾破裂的三个提醒","kind":"insert"},{"id":"c23","title":"插页七：失血性休克的三条线","kind":"insert"},{"id":"c24","title":"插页八：大量输血的四个提醒","kind":"insert"},{"id":"c25","title":"医学史：从“黑胆汁”到“免疫器官”","kind":"history"},{"id":"c26","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c27","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":27,"hasChecklist":true,"kb":61},{"id":"doc-sur-30","course":"surgery","courseName":"外科学","ord":30,"no":"第 30 篇","noShort":"","title":"第一个二十四小时","subtitle":"烧伤的第一个八小时，比后面十六小时更要紧","seriesTag":"第 30 篇　第十章 烧伤、冻伤与咬蜇伤","brief":"凌晨两点，急诊烧伤科。 一个男人被推进来。 ——上半身，一片“红白”。 ——皮肤剥脱的地方，露出苍白。 他叫徐建平，三十二岁。 在“饭店后厨炒菜。” “怎么伤的？” 他妻子说： “","kw":"凌晨两点，急诊烧伤科。 一个男人被推进来。 ——上半身，一片“红白”。 ——皮肤剥脱的地方，露出苍白。 他叫徐建平，三十二岁。 在“饭店后厨炒菜。” “怎么伤的？” 他妻子说： “油锅着火。” “——他去端，锅翻了。” “火上了身。” “衣服烧起来。” “多久？” “十几秒。” “——他自己扑灭的。” “几点？” “十二点半。” “那到现在，一个半小时。” 这是外科第三季的第七篇。 前面六篇的时间： ——六个小时、一个小时、几天、十几个小时、几分钟、几十分钟。 这一篇，是“二十四小时”。 但它有一个“重心”： ——“前八小时。” 教材里写得很清楚： “伤后 8 小时内补入计算失液量的一半，后 16 小时补入另一半。” 一半，在前八小时。 ——不是“平均分”。 “因为前八小时丢得最快。” “血管通透性最高。” “你不补，它就休克。” 这一篇要回答的是： 烧伤面积怎么算？ 补多少？怎么算？ 为什么“输多了”也是错？ 第一章 那一下 那十秒 那两个小时 那四个看 那个冲 第二章 那“五十” 怎么算 那个“手掌” 那“五十” 那个“深度” 第三章 那个“公式” 那段“原文” 算一遍 那个“起点” 第四章 前八小时 为什么是“一半” 那个快 那句话 第四章·续 那个“晶体与胶体” 一场“争论” 那个争 那个白 那句话 第五章 那个尿 一根尿管 那些“四个” 那一夜 那句话 第六章 输多了 那个肿 那个害 那句话 第七章 那个切 那条焦 什么时候切 那个早 第八章 那个孩子 八岁 那个“不同” 那个细 那句话 第六章·续 那个吸的 三条“提示” 那个补 那个管 那句话 第八章·续 那个电的 两个口 三件事 那句话 第九章 第五天 那个痂 那台切 那句话 第十章 五个人 林筱 沈医生 老韩 小丁 周主任 第十一章 【三厘米】那层皮 三个厚度 那个“三厘米” 那个界 那句话 第十二章 【那个名字】九分法 那个九 那个“手掌” 那句话 第十三章 门里门外 门外 门里 那道门 插页一：中国九分法（成人）  插页二：三度四分法  插页三：补液公式（教材·第三军医大学方案）  插页四：监测四指标与目标  插页五：输多了的四个害处  插页六：焦痂切开减压的指征  插页七：烧伤现场急救五步  医学史：从“涂油”到“算水” 那个油 那个“休克” 那个“公式” 那个切 那句话 读完这一篇你需要掌握的内容 面积的两种算法 三度四分法 补液公式（教材·第三军医大学） 三个最容易错的地方 监测四指标 输多了的害处 焦痂切开减压指征 吸入性损伤的三条提示 创面与康复 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 徐建平 他妻子 小杰 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那一下","kind":"story"},{"id":"c02","title":"第二章 那“五十”","kind":"story"},{"id":"c03","title":"第三章 那个“公式”","kind":"story"},{"id":"c04","title":"第四章 前八小时","kind":"story"},{"id":"c05","title":"第四章·续 那个“晶体与胶体”","kind":"story"},{"id":"c06","title":"第五章 那个尿","kind":"story"},{"id":"c07","title":"第六章 输多了","kind":"story"},{"id":"c08","title":"第七章 那个切","kind":"story"},{"id":"c09","title":"第八章 那个孩子","kind":"story"},{"id":"c10","title":"第六章·续 那个吸的","kind":"story"},{"id":"c11","title":"第八章·续 那个电的","kind":"story"},{"id":"c12","title":"第九章 第五天","kind":"story"},{"id":"c13","title":"第十章 五个人","kind":"story"},{"id":"c14","title":"第十一章 【三厘米】那层皮","kind":"story"},{"id":"c15","title":"第十二章 【那个名字】九分法","kind":"story"},{"id":"c16","title":"第十三章 门里门外","kind":"story"},{"id":"c17","title":"插页一：中国九分法（成人）","kind":"insert"},{"id":"c18","title":"插页二：三度四分法","kind":"insert"},{"id":"c19","title":"插页三：补液公式（教材·第三军医大学方案）","kind":"insert"},{"id":"c20","title":"插页四：监测四指标与目标","kind":"insert"},{"id":"c21","title":"插页五：输多了的四个害处","kind":"insert"},{"id":"c22","title":"插页六：焦痂切开减压的指征","kind":"insert"},{"id":"c23","title":"插页七：烧伤现场急救五步","kind":"insert"},{"id":"c24","title":"医学史：从“涂油”到“算水”","kind":"history"},{"id":"c25","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c26","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":26,"hasChecklist":true,"kb":59},{"id":"doc-sur-31","course":"surgery","courseName":"外科学","ord":31,"no":"第 31 篇","noShort":"","title":"那个不烧的","subtitle":"痛得要命，肚子却是软的","seriesTag":"第 31 篇　第三十九章 小肠疾病","brief":"上午九点四十，急诊外科。 一个老人蜷在“推车上。” 他叫范德明，六十八岁。 退休“中学后勤。” “哪儿疼？” 他“指了指整个肚子。” “全疼。” “疼得打滚。” “多久了？” “昨","kw":"上午九点四十，急诊外科。 一个老人蜷在“推车上。” 他叫范德明，六十八岁。 退休“中学后勤。” “哪儿疼？” 他“指了指整个肚子。” “全疼。” “疼得打滚。” “多久了？” “昨天晚上三点开始。” “六个小时。” “吃止痛药了吗？” “吃了。” “没用。” 这是外科第三季的第八篇。 前面七篇的时间，都“看得见”： ——污染，休克，坏死，缺氧，出血，失液。 这一篇，时间藏在痛里。 肠系膜缺血。 ——肠子的血，被堵了。 它的骗，在于“早期”。 ——肠子“缺血”，但“还没烂”。 ——烂之前，腹膜“没被刺激”。 ——“肚子就是软的。” 病人“疼得要命”。 ——“你一摸，觉得没那么重。” 外科有一句话，专门说这件事： “主诉与查体不相符。” “——这是外科最危险的一种腹痛。” 这一篇要回答的是： 为什么疼和软能同时出现？ 哪一种“腹痛”要“想到血管”？ “取栓”之后，为什么还要“再看一次”？ 第一章 那个“不相称” 那三条病史 那个痛 那三个轻 那个数 第二章 四条“血管” 那张“清单” 第一种：栓塞 第二种：血栓形成 第三种：静脉 第四种：非闭塞性 第一章·续 那个“房颤” 一颗“不听指挥”的心 那句“停药” 那句话 第四章·续 那个“鉴别” 一张表 那个“最后一条” 那句话 第三章 为什么软 那四层 那个“腹膜” 那个痛 那句话 第四章 那几个数 十点四十 那几个别 那个“早期” 那句话 第五章 那个取 十一点二十 那两个怕 那个取 那句话 第六章 十二小时后 二十二点 那个变 凌晨一点 那句话 第六章·续 那两小时 那“一条线” 那个疼 那个清 那句话 第九章·续 那句“交代” 门外 那句怕 那句话 第七章 台上 那三条 那两种“重建” 那个剩 那句话 第八章 那位“饱餐后腹痛”的 老周 那个“三联” 那台手术 那句话 第九章 术后 那三件 那个抗 那个吃 那句话 第十章 五个人 林筱 沈医生 老韩 小丁 周主任 第十一章 【三厘米】切到哪儿 那三厘米 第二个“三厘米” 那句话 第十二章 【那个名字】肠系膜 那个中 那个连 那句话 第十三章 门里门外 门外 门里 那道门 插页一：四种肠系膜缺血怎么分  插页二：什么样的腹痛要“先想血管”  插页三：介入还是开腹  插页四：术后三防  插页五：短肠的门槛（教材）  插页六：出院五句交代  医学史：从“肠子烂了”到“血管堵了” 那个“不知道” 那个“看见” 那个“抗凝” 那个早 那句话 读完这一篇你需要掌握的内容 这个病为什么危险（教材） 四种类型 核心临床表现：“主诉与查体不相符” 四种类型的临床差别 诊断 治疗（教材要点） 术中判断肠管生机 术后 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 范德明 他女儿 老周 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那个“不相称”","kind":"story"},{"id":"c02","title":"第二章 四条“血管”","kind":"story"},{"id":"c03","title":"第一章·续 那个“房颤”","kind":"story"},{"id":"c04","title":"第四章·续 那个“鉴别”","kind":"story"},{"id":"c05","title":"第三章 为什么软","kind":"story"},{"id":"c06","title":"第四章 那几个数","kind":"story"},{"id":"c07","title":"第五章 那个取","kind":"story"},{"id":"c08","title":"第六章 十二小时后","kind":"story"},{"id":"c09","title":"第六章·续 那两小时","kind":"story"},{"id":"c10","title":"第九章·续 那句“交代”","kind":"story"},{"id":"c11","title":"第七章 台上","kind":"story"},{"id":"c12","title":"第八章 那位“饱餐后腹痛”的","kind":"story"},{"id":"c13","title":"第九章 术后","kind":"story"},{"id":"c14","title":"第十章 五个人","kind":"story"},{"id":"c15","title":"第十一章 【三厘米】切到哪儿","kind":"story"},{"id":"c16","title":"第十二章 【那个名字】肠系膜","kind":"story"},{"id":"c17","title":"第十三章 门里门外","kind":"story"},{"id":"c18","title":"插页一：四种肠系膜缺血怎么分","kind":"insert"},{"id":"c19","title":"插页二：什么样的腹痛要“先想血管”","kind":"insert"},{"id":"c20","title":"插页三：介入还是开腹","kind":"insert"},{"id":"c21","title":"插页四：术后三防","kind":"insert"},{"id":"c22","title":"插页五：短肠的门槛（教材）","kind":"insert"},{"id":"c23","title":"插页六：出院五句交代","kind":"insert"},{"id":"c24","title":"医学史：从“肠子烂了”到“血管堵了”","kind":"history"},{"id":"c25","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c26","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":26,"hasChecklist":true,"kb":63},{"id":"doc-sur-32","course":"surgery","courseName":"外科学","ord":32,"no":"第 32 篇","noShort":"","title":"血","subtitle":"一个人吐了半盆血，止血却在另一个房间","seriesTag":"第 32 篇　第四十七章 消化道大出血的诊断与外科处理原则","brief":"晚上八点十分，急诊抢救室。 一个男人“侧躺着。” ——头朝着盆。 盆里，半盆、“暗红。” ——“里面有血块。” 他叫郭建强，四十五岁。 在“建材市场开货车。” 他妻子说： “第三次","kw":"晚上八点十分，急诊抢救室。 一个男人“侧躺着。” ——头朝着盆。 盆里，半盆、“暗红。” ——“里面有血块。” 他叫郭建强，四十五岁。 在“建材市场开货车。” 他妻子说： “第三次了。” “——前两次，吐的少。” “这次，一下子吐了半盆。” “什么颜色？” “先是红的。” “后来像咖啡渣。” 这是外科第三季的第九篇。 前面八篇，都在讲“时间”。 这一篇，讲血。 ——因为血，是“时间”的“价格。” 上消化道大出血。 ——Treitz 韧带以上的出血。 “食管、胃、十二指肠、胆道。” 它的“特点”，是“看得见”。 ——呕血，便血。 ——“你知道他在出血。” 但它的难，在“两个房间”。 ——止血，多数“不在手术室。” ——“在内镜室。” “一个人吐血，救他的可能不是外科医生。” “是一个拿着镜子的人。” 而外科医生的“位置”，是“兜底”。 ——“内镜止不住，你上。” “止住了又出，你上。” 这一篇要回答的是： 怎么判断“出了多少”？ 什么时候“该开刀”？ “三腔二囊管”是干什么的？ 第一章 那半盆 那半年 那个“半盆” 那个算 那个三 那句话 第二章 那条“韧带” 那个界 那“五种” 那个“不一样” 那句话 第一章·续 那笔账 四个“等级” 那个延 那个输 那句话 第三章 那袋血 两条通道 那个“目标” 那“三件” 那句话 第四章 两个“房间” 那个镜 那“四种” 那个止 那句话 第五章 那四条 二十三点四十 那“四条” 那个“为什么” 第六章 台上 零点四十 那个切 那个针 那句话 第七章 另一条路 老韩 那“一套” 那个“分级” 那句话 第八章 那个管 一根“三腔” 那个压 那句话 第七章·续 那条“TIPS” 一个“分流” 那“两个数” 那个选 那句话 第九章·续 那个“再出”的 三个“信号” 那“三步” 那句话 第九章 术后 那根“引流” 那个药 那个根 那句话 第十章 五个人 林筱 沈医生 老韩（麻醉） 小丁 周主任 第十一章 【三厘米】那两处贴 那“四厘米” 那个贴 那句话 第十二章 【那个名字】溃疡 那个洞 那个名 那句话 第十三章 门里门外 门外 门里 那道门 插页一：五种常见病因（教材）  插页二：出血量与休克的三条线索  插页三：止血的四步阶梯  插页四：溃疡出血的手术指征（教材四条）  插页五：两种手术方式（教材）  插页六：三腔二囊管的四条风险  插页七：出院七句交代  插页八：失血分级与输血的四个要点  医学史：从“放血”到“夹住” 那个放 那个看 那个药 那个管 那句话 读完这一篇你需要掌握的内容 定义与五种病因（教材） 两条完全不同的路径 判断出血量 内镜止血的方式 溃疡出血的手术指征（教材四条） 两种手术方式（教材） 三腔二囊管 TIPS 术后与随访 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 郭建强 他妻子 老韩 周主任 沈医生 林筱 老韩（麻醉） 小丁","chapters":[{"id":"c01","title":"第一章 那半盆","kind":"story"},{"id":"c02","title":"第二章 那条“韧带”","kind":"story"},{"id":"c03","title":"第一章·续 那笔账","kind":"story"},{"id":"c04","title":"第三章 那袋血","kind":"story"},{"id":"c05","title":"第四章 两个“房间”","kind":"story"},{"id":"c06","title":"第五章 那四条","kind":"story"},{"id":"c07","title":"第六章 台上","kind":"story"},{"id":"c08","title":"第七章 另一条路","kind":"story"},{"id":"c09","title":"第八章 那个管","kind":"story"},{"id":"c10","title":"第七章·续 那条“TIPS”","kind":"story"},{"id":"c11","title":"第九章·续 那个“再出”的","kind":"story"},{"id":"c12","title":"第九章 术后","kind":"story"},{"id":"c13","title":"第十章 五个人","kind":"story"},{"id":"c14","title":"第十一章 【三厘米】那两处贴","kind":"story"},{"id":"c15","title":"第十二章 【那个名字】溃疡","kind":"story"},{"id":"c16","title":"第十三章 门里门外","kind":"story"},{"id":"c17","title":"插页一：五种常见病因（教材）","kind":"insert"},{"id":"c18","title":"插页二：出血量与休克的三条线索","kind":"insert"},{"id":"c19","title":"插页三：止血的四步阶梯","kind":"insert"},{"id":"c20","title":"插页四：溃疡出血的手术指征（教材四条）","kind":"insert"},{"id":"c21","title":"插页五：两种手术方式（教材）","kind":"insert"},{"id":"c22","title":"插页六：三腔二囊管的四条风险","kind":"insert"},{"id":"c23","title":"插页七：出院七句交代","kind":"insert"},{"id":"c24","title":"插页八：失血分级与输血的四个要点","kind":"insert"},{"id":"c25","title":"医学史：从“放血”到“夹住”","kind":"history"},{"id":"c26","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c27","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":27,"hasChecklist":true,"kb":59},{"id":"doc-sur-33","course":"surgery","courseName":"外科学","ord":33,"no":"第 33 篇","noShort":"","title":"黄金一小时","subtitle":"那六十分钟里，先做什么，先不做什么","seriesTag":"第 33 篇　第九章 创伤","brief":"上午十点二十，急诊抢救室。 一个年轻人被推进来。 ——身上，“一层灰。” 他叫杜文涛，三十八岁。 在“工地干活。” “怎么伤的？” 工友说： “三楼掉下来。” “——落到沙堆上。”","kw":"上午十点二十，急诊抢救室。 一个年轻人被推进来。 ——身上，“一层灰。” 他叫杜文涛，三十八岁。 在“工地干活。” “怎么伤的？” 工友说： “三楼掉下来。” “——落到沙堆上。” “但中间撞了脚手架。” “多高？” “七八米。” “几点？” “十点。” “二十分钟前。” 这是外科第三季的第十篇。 前面九篇，都在讲“一个病”的时间。 这一篇，讲“一个人身上的好几个病”，时间怎么排。 多发伤。 ——“不是一个地方坏了。” “是好几个地方同时坏了。” “而你只有一双手。” 急诊有一个“顺序”，写进每一本教材： “ABCDE。” ——气道，呼吸，循环，神经，暴露。 这个顺序，不是“知识点”。 ——“是一种纪律。” “因为在慌的时候，人会乱。” “ABCDE，是让你不乱的东西。” 这一篇要回答的是： 那一个小时，怎么排？ 什么时候“不能”做确定性手术？ “允许性低血压”，是“什么意思？” 第一章 那五分钟 那个顺 那个“A” 那个“B” 那个“C” 那个“D”与“E” 那句话 第二章·续 那“五个” 五个“立刻” 那个“别忘” 那句话 第四章·续 那条腹 那个“一滩水” 那个“不凝” 那个填 那句话 第三章 那“一小时” 那个“来历” 那“两个部分” 那个“重点” 那句话 第四章 那条“骨盆” 那一箍 那个多 那“三个办法” 那句话 第五章 那个不 三联征 那“八条” 那句“简化” 第六章 台上 十一点十分 那条纱 那个关 那句话 第七章 那个“允许” 一个“反直觉” 那“比例” 那句话 第八章 那一夜 六个“小时” 第二天 那句话 第六章·续 那个输 一个“方案” 那个冷 那句话 第八章·续 那“五天” 第二次 第三次 那个“后面” 那句话 第九章·续 那句“谈话” 那个“不能保证” 那个签 那句话 第九章 五个人 林筱 沈医生 老韩 小丁 周主任 第十章 【三厘米】那条带 一个位置 那些三 那句话 第十一章 【那个名字】黄金一小时 那个金 那个改 那句话 第十二章 门里门外 门外 门里 那道门 插页一：ABCDE 五步（教材）  插页二：五个“立即致命”的胸部伤  插页三：骨盆骨折的止血三法  插页四：致死三联征  插页五：损伤控制外科八条指征（教材）  插页六：损伤控制复苏（教材）  插页七：术后六小时的“三件事”  插页八：大量输血方案要点  医学史：战争教给外科的事 那个“来不及” 那个“一小时” 那个“控制” 那个“允许” 那句话 读完这一篇你需要掌握的内容 ABCDE（教材） 黄金一小时的含义 骨盆骨折 致死三联征 损伤控制外科八条指征（教材） 损伤控制的三个动作 损伤控制复苏（教材） 术后六小时三件事 二次探查 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 杜文涛 他妻子 工友老李 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那五分钟","kind":"story"},{"id":"c02","title":"第二章·续 那“五个”","kind":"story"},{"id":"c03","title":"第四章·续 那条腹","kind":"story"},{"id":"c04","title":"第三章 那“一小时”","kind":"story"},{"id":"c05","title":"第四章 那条“骨盆”","kind":"story"},{"id":"c06","title":"第五章 那个不","kind":"story"},{"id":"c07","title":"第六章 台上","kind":"story"},{"id":"c08","title":"第七章 那个“允许”","kind":"story"},{"id":"c09","title":"第八章 那一夜","kind":"story"},{"id":"c10","title":"第六章·续 那个输","kind":"story"},{"id":"c11","title":"第八章·续 那“五天”","kind":"story"},{"id":"c12","title":"第九章·续 那句“谈话”","kind":"story"},{"id":"c13","title":"第九章 五个人","kind":"story"},{"id":"c14","title":"第十章 【三厘米】那条带","kind":"story"},{"id":"c15","title":"第十一章 【那个名字】黄金一小时","kind":"story"},{"id":"c16","title":"第十二章 门里门外","kind":"story"},{"id":"c17","title":"插页一：ABCDE 五步（教材）","kind":"insert"},{"id":"c18","title":"插页二：五个“立即致命”的胸部伤","kind":"insert"},{"id":"c19","title":"插页三：骨盆骨折的止血三法","kind":"insert"},{"id":"c20","title":"插页四：致死三联征","kind":"insert"},{"id":"c21","title":"插页五：损伤控制外科八条指征（教材）","kind":"insert"},{"id":"c22","title":"插页六：损伤控制复苏（教材）","kind":"insert"},{"id":"c23","title":"插页七：术后六小时的“三件事”","kind":"insert"},{"id":"c24","title":"插页八：大量输血方案要点","kind":"insert"},{"id":"c25","title":"医学史：战争教给外科的事","kind":"history"},{"id":"c26","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c27","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":27,"hasChecklist":true,"kb":58},{"id":"doc-sur-34","course":"surgery","courseName":"外科学","ord":34,"no":"第 34 篇","noShort":"","title":"第五天","subtitle":"术后那张时间表，每一天都有一个陷阱","seriesTag":"第 34 篇　第十八章 围手术期处理","brief":"上午八点，肝胆外科病房。 护士报了“一个数。” “五床，三十八度七。” 五床，郑国栋，五十六岁。 ——胰头癌，胰十二指肠切除。 ——“术后第五天。” 林筱“站在床边。” “昨天还好","kw":"上午八点，肝胆外科病房。 护士报了“一个数。” “五床，三十八度七。” 五床，郑国栋，五十六岁。 ——胰头癌，胰十二指肠切除。 ——“术后第五天。” 林筱“站在床边。” “昨天还好的。” 他妻子说。 “——昨天晚上开始烧。” “说冷。” “引流呢？” ——看“袋子。” ——“液体浑。” ——“比昨天多。” 这是外科第三季的第十一篇。 前面十篇，讲的是“一个病”的时间。 这一篇，讲“术后”的时间。 外科有一个“日历”。 ——不是“日子”，是“风险。” 第一天：出血，肺不张。 第二天：肺不张，误吸，尿潴留。 第三天：导管相关感染，尿路感染。 第五天：吻合口漏，胰瘘。 第七天：血栓，肺栓塞。 第十天：切口感染，腹腔脓肿。 第十四天：迟发出血。 “这个日历准吗？” “不准。” “——但它提醒你今天该看什么。” “不是等它出来再想。” 这一篇要回答的是： 为什么“第五天”最危险？ 发烧，什么时候“只是发烧”，什么时候“要动手”？ “引流液”，能告诉你什么？ 第一章 那张表 一个“日历” 那个“为什么” 那句话 第二章 前三天 第一天 第二天 第三天 那句话 第三章 第五天 那个烧 那根管 那个酶 那个判 那句话 第二章·续 那个早 四件“小事” 那个记 那句话 第三章·续 三种漏 那张表 那个分 那句话 第四章 第七天 那个起 那三个数 那个栓 那个查 那句话 第五章 第十天与第十四天 第十天 第十四天 第六章 那张“发热表” 那段“数据” 那“五问” 那句话 第四章·续 那条腿 一个量 那个摸 那个防 那句话 第五章·续 那个脓 一个“穿刺” 那句话 第六章·续 那张单 三个“被忽略” 那句话 第七章 五个人 林筱 沈医生 老韩 小丁 周主任 第八章 【三厘米】那根管 一个深 那个留 那句话 第九章 【那个名字】并发症 那个词 那个分 那句话 第十章 门里门外 门外 门里 那道门 第一章·续 那张表怎么用 五个查 那句话 第九章·续 三个别 别只看化验 别只看体温 别只看一天 那句话 第十章·补 那句“谢谢” 那个“下午” 那句话 插页一：术后并发症“日历”  插页二：术后发热的五问  插页三：什么样的发热要“动手”  插页四：胰瘘的四件处理  插页五：肺栓塞的识别与处理  插页六：出院前三句  插页七：引流液速查  插页八：拔管的三个条件  医学史：从“看运气”到“看日历” 那个“运气” 那个数 那个管 那个防 那句话 读完这一篇你需要掌握的内容 术后并发症的“日历” 为什么第五天危险 术后发热（教材） 什么时候“动手”（三条件） 吻合口漏与胰瘘 肺栓塞 感染与脓肿 迟发出血 并发症三类与三种应对 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 郑国栋 他妻子 老宋 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那张表","kind":"story"},{"id":"c02","title":"第二章 前三天","kind":"story"},{"id":"c03","title":"第三章 第五天","kind":"story"},{"id":"c04","title":"第二章·续 那个早","kind":"story"},{"id":"c05","title":"第三章·续 三种漏","kind":"story"},{"id":"c06","title":"第四章 第七天","kind":"story"},{"id":"c07","title":"第五章 第十天与第十四天","kind":"story"},{"id":"c08","title":"第六章 那张“发热表”","kind":"story"},{"id":"c09","title":"第四章·续 那条腿","kind":"story"},{"id":"c10","title":"第五章·续 那个脓","kind":"story"},{"id":"c11","title":"第六章·续 那张单","kind":"story"},{"id":"c12","title":"第七章 五个人","kind":"story"},{"id":"c13","title":"第八章 【三厘米】那根管","kind":"story"},{"id":"c14","title":"第九章 【那个名字】并发症","kind":"story"},{"id":"c15","title":"第十章 门里门外","kind":"story"},{"id":"c16","title":"第一章·续 那张表怎么用","kind":"story"},{"id":"c17","title":"第九章·续 三个别","kind":"story"},{"id":"c18","title":"第十章·补 那句“谢谢”","kind":"story"},{"id":"c19","title":"插页一：术后并发症“日历”","kind":"insert"},{"id":"c20","title":"插页二：术后发热的五问","kind":"insert"},{"id":"c21","title":"插页三：什么样的发热要“动手”","kind":"insert"},{"id":"c22","title":"插页四：胰瘘的四件处理","kind":"insert"},{"id":"c23","title":"插页五：肺栓塞的识别与处理","kind":"insert"},{"id":"c24","title":"插页六：出院前三句","kind":"insert"},{"id":"c25","title":"插页七：引流液速查","kind":"insert"},{"id":"c26","title":"插页八：拔管的三个条件","kind":"insert"},{"id":"c27","title":"医学史：从“看运气”到“看日历”","kind":"history"},{"id":"c28","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c29","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":29,"hasChecklist":true,"kb":55},{"id":"doc-sur-35","course":"surgery","courseName":"外科学","ord":35,"no":"第 35 篇","noShort":"","title":"时间与判断","subtitle":"十一把尺子，和一个不肯说“来不及”的人","seriesTag":"第 35 篇　第一章 绪论","brief":"夜班，凌晨三点。 值班室，林筱“在写交班。” 她“写了一张表。” ——“十一行。” “每一行，是这一季的一篇。” 写完，她“看了一遍。” ——“然后她明白了一件事。” 这是外科第三","kw":"夜班，凌晨三点。 值班室，林筱“在写交班。” 她“写了一张表。” ——“十一行。” “每一行，是这一季的一篇。” 写完，她“看了一遍。” ——“然后她明白了一件事。” 这是外科第三季的最后一篇。 前面十一篇，讲了十一个“来不及”。 ——但“来不及”这三个字，其实“不准确”。 不是时间不够。 ——是我们认得太晚。 时间，是“固定”的。 ——肠子坏，几小时。 ——“血栓走到肺，几分钟。” “这些，不会因为你是好医生就变。” 但认是“可变”的。 ——“你可以早一个小时想到。” “你可以早十分钟做检查。” “你可以早一句话问家属。” 这一篇要回答的是： 在这些时间里，医生能做“什么”？ 什么“能改”，什么“不能改”？ 以及，判断，到底是什么？ 第一章 十一把“尺子” 一把一把看 那把“共同”的 那句话 第二章 那一夜 二十三点二十 零点四十 两点十分 三点 第二章·续 那三个“一问” 肠系膜缺血 术后第五天 上消化道出血 那句话 第三章 那个“八十八” 五点半 那个“要求” 那个“判断” 那“一句” 那个“不做” 那句话 第四章 三件事 第一件：早一步认出 第二件：早一步动 第三件：早一步停 那句话 第五章 那把尺 一个比 那句话 第五章·续 那个钟 两种“时间” 那个记 那句话 第五章·再续 那个“签字” 那支笔 那句话 第五章·三续 那“十一个数” 那张“数表” 那句话 第四章·续 三个晚 晚一小时 晚一天 晚一周 那句话 第五章·四续 那个“标准” 一个“指标” 那句话 第六章 五个人 林筱 沈医生 老韩 小丁 周主任 第七章 【三厘米】最后一个“三厘米” 那个三 那个够 那句话 第八章 【那个名字】时间 那个词 那句话 第九章 门里门外 门外 门里 那道门 第十章 那张表的下文 半年后 那个“三问” 那句话 那个“抽屉” 附记 后来 后来 那句话 插页一：第三季十一个时间刻度  插页二：三个早  插页三：三种“浪费”  插页四：判断的定义  插页五：这一季的九个别  插页六：这一季的关键数字  插页七：全季“看见”清单  插页八：三种“刻度”  插页九：全季人物后来  医学史：从“等一等”到“来不及” 那个等 那个快 那个“数字” 那个“机制” 那句话 读完这一篇你需要掌握的内容 十一个时间刻度（全季回顾） 三个早 三种“浪费” 判断 九个别 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 林筱 周主任 沈医生 老韩 小丁 老吴","chapters":[{"id":"c01","title":"第一章 十一把“尺子”","kind":"story"},{"id":"c02","title":"第二章 那一夜","kind":"story"},{"id":"c03","title":"第二章·续 那三个“一问”","kind":"story"},{"id":"c04","title":"第三章 那个“八十八”","kind":"story"},{"id":"c05","title":"第四章 三件事","kind":"story"},{"id":"c06","title":"第五章 那把尺","kind":"story"},{"id":"c07","title":"第五章·续 那个钟","kind":"story"},{"id":"c08","title":"第五章·再续 那个“签字”","kind":"story"},{"id":"c09","title":"第五章·三续 那“十一个数”","kind":"story"},{"id":"c10","title":"第四章·续 三个晚","kind":"story"},{"id":"c11","title":"第五章·四续 那个“标准”","kind":"story"},{"id":"c12","title":"第六章 五个人","kind":"story"},{"id":"c13","title":"第七章 【三厘米】最后一个“三厘米”","kind":"story"},{"id":"c14","title":"第八章 【那个名字】时间","kind":"story"},{"id":"c15","title":"第九章 门里门外","kind":"story"},{"id":"c16","title":"第十章 那张表的下文","kind":"story"},{"id":"c17","title":"附记 后来","kind":"story"},{"id":"c18","title":"插页一：第三季十一个时间刻度","kind":"insert"},{"id":"c19","title":"插页二：三个早","kind":"insert"},{"id":"c20","title":"插页三：三种“浪费”","kind":"insert"},{"id":"c21","title":"插页四：判断的定义","kind":"insert"},{"id":"c22","title":"插页五：这一季的九个别","kind":"insert"},{"id":"c23","title":"插页六：这一季的关键数字","kind":"insert"},{"id":"c24","title":"插页七：全季“看见”清单","kind":"insert"},{"id":"c25","title":"插页八：三种“刻度”","kind":"insert"},{"id":"c26","title":"插页九：全季人物后来","kind":"insert"},{"id":"c27","title":"医学史：从“等一等”到“来不及”","kind":"history"},{"id":"c28","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c29","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":29,"hasChecklist":true,"kb":53},{"id":"doc-sur-36","course":"surgery","courseName":"外科学","ord":36,"no":"第 36 篇","noShort":"","title":"那条线","subtitle":"肝癌切缘：多切一厘米，和少切一厘米","seriesTag":"第 36 篇　第四十二章 肝疾病","brief":"上午九点，肝胆外科门诊。 一个男人走进来，手里拿着一个袋子。 ——“里面是片子。” 他叫赵德顺，五十六岁。 在小区做物业。 “怎么发现的？” “单位体检。” “——说肝上有个东西。","kw":"上午九点，肝胆外科门诊。 一个男人走进来，手里拿着一个袋子。 ——“里面是片子。” 他叫赵德顺，五十六岁。 在小区做物业。 “怎么发现的？” “单位体检。” “——说肝上有个东西。” “我没觉得不舒服。” “有肝病吗？” “有。” ——乙肝，二十多年。 “没吃抗病毒药。” 片子挂上。 ——右肝，一个圆的。 ——“五厘米。” “这叫肝癌。” 这是外科第四季的第一篇。 前三季：要不要开，怎么开，来不及。 这一季，讲边界。 边界是什么？ ——肿瘤外科的第一条。 “肿瘤切多少。” “——淋巴扫多少。” “保什么。” “这一篇，讲切多少。” ——不是多切就好。 也不是少切就好。 是切到那条线。 “那条线在哪儿？” ——“教材写了：” “一厘米。” 这一篇要回答的是： “切缘”是什么？ 为什么是一厘米？ 为什么有的人不能切？ 第一章 那个影子 那个五厘米 那个乙肝 那句话 第二章 能不能切 三个问题 那个算 那句话 第三章 那条线 那个一厘米 那个R 那个小于一厘米 那句话 第四章 那张地图 八段 那个两种 那句话 第五章 那个栓 一个分支 那个意义 那句话 第六章 台上 那个钳 那个断 那个冰 那句话 第七章 那个不能切 老钱 那三件 那条标准 那句话 第八章 术后 那两个月 那个复发 那句话 补记一 那个余量 三条线 那个体积 那句话 补记二 那条路 两种开 那句话 补记三 那个出血 三种血 术中 术后 那句话 补记四 那个复发 三个月后 那句话 补记五 那个数字 生存率 那个因素 那句话 补记六 那个谈话 三句话 那张纸 那句话 补记七 那个等 一年 第九章 五个人 林筱 沈医生 老韩 小丁 周主任 第十章 【三厘米】那条一厘米 那两个数 那句话 第十一章 【那个名字】Couinaud 那个人 那句话 第十二章 门里门外 门外 门里 那道门 插页一：肝切除的两个前提  插页二：根治性切除的四条（2016 年标准）  插页三：R0 / R1 / R2  插页四：肝切除的三种入路方式与两种范围  插页五：不能切时怎么办  插页六：术后三件事  插页七：复发后的四条路  插页八：拿到一张肝占位片子，先问四个问题  医学史：从不能碰到按段切 那个不能碰 那个分段 那个能切 那个限 那句话 读完这一篇你需要掌握的内容 能不能切：先看肝，再看瘤 根治性肝切除的四条判断（2016） R 分类 解剖性 vs 非解剖性 Pringle 阻断 不能切时 生存数据（教材） 术后 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 赵德顺 他妻子 老钱 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那个影子","kind":"story"},{"id":"c02","title":"第二章 能不能切","kind":"story"},{"id":"c03","title":"第三章 那条线","kind":"story"},{"id":"c04","title":"第四章 那张地图","kind":"story"},{"id":"c05","title":"第五章 那个栓","kind":"story"},{"id":"c06","title":"第六章 台上","kind":"story"},{"id":"c07","title":"第七章 那个不能切","kind":"story"},{"id":"c08","title":"第八章 术后","kind":"story"},{"id":"c09","title":"补记一 那个余量","kind":"story"},{"id":"c10","title":"补记二 那条路","kind":"story"},{"id":"c11","title":"补记三 那个出血","kind":"story"},{"id":"c12","title":"补记四 那个复发","kind":"story"},{"id":"c13","title":"补记五 那个数字","kind":"story"},{"id":"c14","title":"补记六 那个谈话","kind":"story"},{"id":"c15","title":"补记七 那个等","kind":"story"},{"id":"c16","title":"第九章 五个人","kind":"story"},{"id":"c17","title":"第十章 【三厘米】那条一厘米","kind":"story"},{"id":"c18","title":"第十一章 【那个名字】Couinaud","kind":"story"},{"id":"c19","title":"第十二章 门里门外","kind":"story"},{"id":"c20","title":"插页一：肝切除的两个前提","kind":"insert"},{"id":"c21","title":"插页二：根治性切除的四条（2016 年标准）","kind":"insert"},{"id":"c22","title":"插页三：R0 / R1 / R2","kind":"insert"},{"id":"c23","title":"插页四：肝切除的三种入路方式与两种范围","kind":"insert"},{"id":"c24","title":"插页五：不能切时怎么办","kind":"insert"},{"id":"c25","title":"插页六：术后三件事","kind":"insert"},{"id":"c26","title":"插页七：复发后的四条路","kind":"insert"},{"id":"c27","title":"插页八：拿到一张肝占位片子，先问四个问题","kind":"insert"},{"id":"c28","title":"医学史：从不能碰到按段切","kind":"history"},{"id":"c29","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c30","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":30,"hasChecklist":true,"kb":50},{"id":"doc-sur-37","course":"surgery","courseName":"外科学","ord":37,"no":"第 37 篇","noShort":"","title":"那条血管","subtitle":"胰腺癌：挨着，和长进去，是两件事","seriesTag":"第 37 篇　第四十五章 胰腺疾病","brief":"上午九点，肝胆胰外科门诊。 一个男人走进来，戴着一顶鸭舌帽。 “外面太阳大。” 他摘下帽子。 ——眼睛是黄的。 “上个月开始的。” “先是眼白黄，后来尿像浓茶。” “皮肤也痒。” ","kw":"上午九点，肝胆胰外科门诊。 一个男人走进来，戴着一顶鸭舌帽。 “外面太阳大。” 他摘下帽子。 ——眼睛是黄的。 “上个月开始的。” “先是眼白黄，后来尿像浓茶。” “皮肤也痒。” “体重呢？” “两个月，掉了八斤。” 他叫乔继东，五十九岁。 在县里修农机。 这是外科第四季的第二篇。 第一篇讲肝：切缘那条线。 这一篇讲胰：那条血管。 “胰腺癌，为什么难？” ——“因为它的边界，不在它自己身上。” “在哪儿？” 周主任说： “在血管上。” 这一篇要回答四件事： 胰腺癌的“可切除”，是怎么分的？ Whipple 手术，为什么切那么多？ 肿瘤挨着血管，还能不能切？ 挨着和长进去，差在哪儿？ 第一章 那个“黄” 那面镜子 那些日子 那个数字 那句话 第二章 那台机器怎么拍 那一次扫描 那张片子 那台小探头 那一条理由 第三章 四条路 那个会议室 那四条路 那个数 那三个病人 那个 T 那句话 第四章 那张解剖图 那个位置 那个钩子 那两根管子 那个血供 那个网 那句话 第五章 那一整块 那个问题 那个范围 那三条缝 那个“不掏” 那个留 那句话 第六章 那条血管 那三刀 那个切缘 那个数 那个摸 那个“能剥” 那句话 第七章 台上 第一刀 那个手 第二刀 那一段 那个冰冻 那三条缝 那根管 那句话 第八章 先化再切 那个体育老师 那个“先打” 那个四周期 那个邮递员 那个“不切” 那句话 第九章 那十天 第三天 那个定义 那本书 那几天 那个胃 第十九天 那个病理 那句话 第十章 五个人 林筱 沈医生 老韩 小丁 周主任 第十一章 【三厘米】一毫米 那两个距离 那个一毫米 那三面 那三厘米 那句话 第十二章 【那个名字】Whipple 那个问题 那个第一个 那个两步 那个顺序 那个名字 那句话 第十三章 门的两边 半年后 那个体育老师 那个邮递员 门的两边 那句话 补记一 那根管子 那个量 那个酶原 那两条路 那句话 补记二 那个壶腹 那个邻居 那四种 那个鉴别 那句话 补记三 那个数字 那句“极差” 那个范围 那句话 补记四 那次谈话 那三句话 那张纸 那句话 补记五 那个复发 九个月 那个地方 那个“等” 那句话 补记六 那个糖尿病 那个先兆 那个位置 那两种功能 那句话 插页一：胰腺癌可切性的四分类  插页二：Whipple 手术切什么、接什么  插页三：胰腺癌的三个切缘  插页四：胰腺癌 TNM 分期要点（第 8 版）  插页五：Courvoisier 征与三种黄疸  插页六：胰性疼痛  插页七：胰腺手术后的两个常见麻烦  插页八：拿到“胰头占位”，先问五个问题  医学史：从不能碰，到沿着血管切 那个禁区 那个两步 那个名字 那个顺序 那条血管 那句话 读完这一篇你需要掌握的内容 能不能切：先看血管，再看瘤 影像怎么选 Whipple 手术切什么 切缘 不能切时 术后 随访 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 乔继东 乔小军 方晓东 孙福来 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那个“黄”","kind":"story"},{"id":"c02","title":"第二章 那台机器怎么拍","kind":"story"},{"id":"c03","title":"第三章 四条路","kind":"story"},{"id":"c04","title":"第四章 那张解剖图","kind":"story"},{"id":"c05","title":"第五章 那一整块","kind":"story"},{"id":"c06","title":"第六章 那条血管","kind":"story"},{"id":"c07","title":"第七章 台上","kind":"story"},{"id":"c08","title":"第八章 先化再切","kind":"story"},{"id":"c09","title":"第九章 那十天","kind":"story"},{"id":"c10","title":"第十章 五个人","kind":"story"},{"id":"c11","title":"第十一章 【三厘米】一毫米","kind":"story"},{"id":"c12","title":"第十二章 【那个名字】Whipple","kind":"story"},{"id":"c13","title":"第十三章 门的两边","kind":"story"},{"id":"c14","title":"补记一 那根管子","kind":"story"},{"id":"c15","title":"补记二 那个壶腹","kind":"story"},{"id":"c16","title":"补记三 那个数字","kind":"story"},{"id":"c17","title":"补记四 那次谈话","kind":"story"},{"id":"c18","title":"补记五 那个复发","kind":"story"},{"id":"c19","title":"补记六 那个糖尿病","kind":"story"},{"id":"c20","title":"插页一：胰腺癌可切性的四分类","kind":"insert"},{"id":"c21","title":"插页二：Whipple 手术切什么、接什么","kind":"insert"},{"id":"c22","title":"插页三：胰腺癌的三个切缘","kind":"insert"},{"id":"c23","title":"插页四：胰腺癌 TNM 分期要点（第 8 版）","kind":"insert"},{"id":"c24","title":"插页五：Courvoisier 征与三种黄疸","kind":"insert"},{"id":"c25","title":"插页六：胰性疼痛","kind":"insert"},{"id":"c26","title":"插页七：胰腺手术后的两个常见麻烦","kind":"insert"},{"id":"c27","title":"插页八：拿到“胰头占位”，先问五个问题","kind":"insert"},{"id":"c28","title":"医学史：从不能碰，到沿着血管切","kind":"history"},{"id":"c29","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c30","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":30,"hasChecklist":true,"kb":104},{"id":"doc-sur-38","course":"surgery","courseName":"外科学","ord":38,"no":"第 38 篇","noShort":"","title":"多扫一站","subtitle":"食管癌：上下五厘米，和三野淋巴结","seriesTag":"第 38 篇　第三十章 食管疾病","brief":"上午十点，胸外科门诊。 一个男人走进来，手里端着一个保温杯。 ——他喝了一口水，呛了一下。 “咽不下去了？” “三个月了。” “一开始是干饭。” “后来面条。” “再后来，只能喝粥","kw":"上午十点，胸外科门诊。 一个男人走进来，手里端着一个保温杯。 ——他喝了一口水，呛了一下。 “咽不下去了？” “三个月了。” “一开始是干饭。” “后来面条。” “再后来，只能喝粥。” “这几天，水也得慢慢咽。” 他叫魏德山，六十二岁。 河南林州人，在家种地。 这是外科第四季的第三篇。 第一篇讲肝：切多少。 第二篇讲胰：能不能切。 这一篇讲食管：切多长，扫多远。 食管癌的手术，有两把尺子。 ——一把在上下。 “切，要离肿瘤上下五到八厘米。” ——一把在两边。 “淋巴，要扫两野，还是三野。” “扫三野，不是多切一点吗？” “——不是。” “是沿着两条暗河，往脖子、往肚子，再多走一站。” 这一篇要回答四件事： 切缘为什么要五到八厘米？ 两野和三野，差在哪儿？ 为什么有些食管癌，先放化疗再切？ 那一站淋巴结，扫了，值不值？ 第一章 那个“咽” 那三个阶段 那些年 那双手 那根镜子 那句话 第二章 那根管子有多长 那个刻度 那层壁 那四种样子 那句话 第三章 那三条路 那三条路 那条暗河 那个“跳” 那句话 第四章 那两把尺 那把上下尺 那个原因 那三种距离 那个吻合口 那句话 第五章 那几站 两野与三野 那根神经 那个账 那个数 那句话 第六章 那张分期表 那个 T 那三个数 那两条线 那三个病人 那句话 第七章 台上 第一刀 那个清扫 第二刀 第三刀 那个吻合 那个数 那句话 第八章 先放再切 那个纺织女工 那条规矩 那个二十一天 那个重评 那个颈段 那个支架 那句话 第九章 术后那几关 第五天 那个漏 那个声音 那个牛奶 那个数字 那个饭 那句话 第十章 五个人 林筱 沈医生 老韩 小丁 周主任 第十一章 【三厘米】那五到八厘米 那三把尺 那个“以上” 那个替代 那五到八厘米 那句话 第十二章 【那个名字】McKeown 那个问题 那个第一个 那两个名字 那个方向 那个名字 第十三章 走廊的两头 半年后 那个纺织女工 那个语文老师 走廊的两头 那句话 补记一 那面镜子 那个检查 那个例外 那句话 补记二 那碗粥 那个过程 那个管子 那句话 补记三 那个数字 那一个病 那个生存 那句话 补记四 那条声带 那个声音 那个风险 那句话 补记五 那口瘘 那个发热 那个位置 那句话 补记六 那个筛查 那个高发区 那句话 插页一：食管分段与距门齿  插页二：食管癌 TNM 分期（第 8 版）要点  插页三：两野 vs 三野  插页四：手术适应证与禁忌证  插页五：吻合口位置与重建  插页六：术后并发症  插页七：放疗在食管癌中的位置  插页八：吞咽困难，先问五个问题  医学史：从一根橡皮管，到三野 那个不敢碰 那根橡皮管 那个能接 那个能扫 那句话 读完这一篇你需要掌握的内容 食管分段 扩散转移 临床表现 诊断与分期 治疗选择 手术范围 放疗、化疗 并发症与数据 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 魏德山 魏强 陈秀云 丁老师 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那个“咽”","kind":"story"},{"id":"c02","title":"第二章 那根管子有多长","kind":"story"},{"id":"c03","title":"第三章 那三条路","kind":"story"},{"id":"c04","title":"第四章 那两把尺","kind":"story"},{"id":"c05","title":"第五章 那几站","kind":"story"},{"id":"c06","title":"第六章 那张分期表","kind":"story"},{"id":"c07","title":"第七章 台上","kind":"story"},{"id":"c08","title":"第八章 先放再切","kind":"story"},{"id":"c09","title":"第九章 术后那几关","kind":"story"},{"id":"c10","title":"第十章 五个人","kind":"story"},{"id":"c11","title":"第十一章 【三厘米】那五到八厘米","kind":"story"},{"id":"c12","title":"第十二章 【那个名字】McKeown","kind":"story"},{"id":"c13","title":"第十三章 走廊的两头","kind":"story"},{"id":"c14","title":"补记一 那面镜子","kind":"story"},{"id":"c15","title":"补记二 那碗粥","kind":"story"},{"id":"c16","title":"补记三 那个数字","kind":"story"},{"id":"c17","title":"补记四 那条声带","kind":"story"},{"id":"c18","title":"补记五 那口瘘","kind":"story"},{"id":"c19","title":"补记六 那个筛查","kind":"story"},{"id":"c20","title":"插页一：食管分段与距门齿","kind":"insert"},{"id":"c21","title":"插页二：食管癌 TNM 分期（第 8 版）要点","kind":"insert"},{"id":"c22","title":"插页三：两野 vs 三野","kind":"insert"},{"id":"c23","title":"插页四：手术适应证与禁忌证","kind":"insert"},{"id":"c24","title":"插页五：吻合口位置与重建","kind":"insert"},{"id":"c25","title":"插页六：术后并发症","kind":"insert"},{"id":"c26","title":"插页七：放疗在食管癌中的位置","kind":"insert"},{"id":"c27","title":"插页八：吞咽困难，先问五个问题","kind":"insert"},{"id":"c28","title":"医学史：从一根橡皮管，到三野","kind":"history"},{"id":"c29","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c30","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":30,"hasChecklist":true,"kb":102},{"id":"doc-sur-39","course":"surgery","courseName":"外科学","ord":39,"no":"第 39 篇","noShort":"","title":"那条腿","subtitle":"骨肉瘤：保肢，和那三厘米","seriesTag":"第 39 篇　第七十三章 骨肿瘤","brief":"上午九点，骨科门诊。 一个男孩走进来。 ——右腿有点跛。 后面跟着他母亲。 “哪儿疼？” “膝盖上面。” “多久了？” “三个月。” “晚上疼吗？” “疼。” “——晚上比白天厉害","kw":"上午九点，骨科门诊。 一个男孩走进来。 ——右腿有点跛。 后面跟着他母亲。 “哪儿疼？” “膝盖上面。” “多久了？” “三个月。” “晚上疼吗？” “疼。” “——晚上比白天厉害。” “疼得睡不着。” 他叫顾嘉禾，十六岁。 高二。 喜欢打篮球。 这是外科第四季的第四篇。 第一篇讲肝：切多少。 第二篇讲胰：能不能切。 第三篇讲食管：切多长，扫多远。 这一篇讲腿：保不保得住。 “骨肉瘤。” “——长在骨头里的癌。” “好发于青少年。” “好发于膝关节旁边。” 过去，这个病，几乎等于截肢。 ——把那条腿，从大腿根截掉。 现在，多数孩子可以保住腿。 ——切掉一段骨头，换一个人造假体。 “那为什么不都保？” “——因为保，有条件。” 这一篇要回答四件事： 骨肉瘤的“切缘”，为什么是三到五厘米？ 保肢的“保”，要满足什么条件？ 为什么先化疗，再开刀？ 保了腿，命还在不在？ 第一章 那个“生长痛” 那三个月 那一个区别 那双手 那个X线 那句话 第二章 那张片子 那几个检查 那张MRI 那个数字 那个管子 那个病理 第三章 那个分期 三个字母 那张表 那句话 第四章 先打的那三针 那个规矩 那个方案 那个反应 那个评估 那句话 第五章 那三到五厘米 那把尺 那四种切法 那个数 那句话 第六章 那条腿保不保 那五条 那四条 隔壁床 那句话 第七章 台上 那把骨尺 那一段骨头 那个长 那个术野 那句话 第八章 那个坏消息 那间病房 那个肺 那个数字 那句话 第九章 五个人 林筱 沈医生 老韩 小丁 周主任 第十章 【三厘米】四把尺子 那四把 那个走法 那个替代 那个代价 那三厘米 那句话 第十一章 【那个名字】Enneking 那个三角 那个分期 那个名字 那句话 第十二章 那条腿 一年后 那条走廊 第四条边界 那句话 补记一 那个“生长痛” 那两条线 那个原文 那句话 补记二 那个活检 那一针 那两种 那句话 补记三 那个肺 那个地方 那个手术 那个数 那句话 补记四 那四条路 那四个 那个选择 那句话 补记五 那条假肢 那个区别 那个练 那句话 补记六 那个要求 那一条 那个选择 那句话 插页一：骨肉瘤的临床表现与影像  插页二：Enneking 外科分期  插页三：四种手术界限  插页四：保肢适应证与禁忌证  插页五：保肢 vs 截肢  插页六：新辅助化疗  插页七：保肢后的四种重建  插页八：孩子膝盖疼，先问五个问题  医学史：从截掉，到换一截 那个只有截肢的年代 那支药 那条腿可以保了 那个能长的 那句话 读完这一篇你需要掌握的内容 骨肉瘤：谁、哪儿、什么样 活检 Enneking 分期 手术界限与切缘 保肢的适应证 新辅助化疗 重建 转移与预后 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 顾嘉禾 他母亲 田浩 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那个“生长痛”","kind":"story"},{"id":"c02","title":"第二章 那张片子","kind":"story"},{"id":"c03","title":"第三章 那个分期","kind":"story"},{"id":"c04","title":"第四章 先打的那三针","kind":"story"},{"id":"c05","title":"第五章 那三到五厘米","kind":"story"},{"id":"c06","title":"第六章 那条腿保不保","kind":"story"},{"id":"c07","title":"第七章 台上","kind":"story"},{"id":"c08","title":"第八章 那个坏消息","kind":"story"},{"id":"c09","title":"第九章 五个人","kind":"story"},{"id":"c10","title":"第十章 【三厘米】四把尺子","kind":"story"},{"id":"c11","title":"第十一章 【那个名字】Enneking","kind":"story"},{"id":"c12","title":"第十二章 那条腿","kind":"story"},{"id":"c13","title":"补记一 那个“生长痛”","kind":"story"},{"id":"c14","title":"补记二 那个活检","kind":"story"},{"id":"c15","title":"补记三 那个肺","kind":"story"},{"id":"c16","title":"补记四 那四条路","kind":"story"},{"id":"c17","title":"补记五 那条假肢","kind":"story"},{"id":"c18","title":"补记六 那个要求","kind":"story"},{"id":"c19","title":"插页一：骨肉瘤的临床表现与影像","kind":"insert"},{"id":"c20","title":"插页二：Enneking 外科分期","kind":"insert"},{"id":"c21","title":"插页三：四种手术界限","kind":"insert"},{"id":"c22","title":"插页四：保肢适应证与禁忌证","kind":"insert"},{"id":"c23","title":"插页五：保肢 vs 截肢","kind":"insert"},{"id":"c24","title":"插页六：新辅助化疗","kind":"insert"},{"id":"c25","title":"插页七：保肢后的四种重建","kind":"insert"},{"id":"c26","title":"插页八：孩子膝盖疼，先问五个问题","kind":"insert"},{"id":"c27","title":"医学史：从截掉，到换一截","kind":"history"},{"id":"c28","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c29","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":29,"hasChecklist":true,"kb":91},{"id":"doc-sur-40","course":"surgery","courseName":"外科学","ord":40,"no":"第 40 篇","noShort":"","title":"两个肾","subtitle":"肾癌：切掉一个，还是留下半个","seriesTag":"第 40 篇　第五十五章 泌尿、男生殖系统肿瘤","brief":"上午十点，泌尿外科门诊。 一个男人走进来，手里拿着一张体检单。 ——他不像病人。 能走，能吃，能干活。 “哪儿不舒服？” “没有。” “——单位体检，查出来的。” 体检单上写着一行","kw":"上午十点，泌尿外科门诊。 一个男人走进来，手里拿着一张体检单。 ——他不像病人。 能走，能吃，能干活。 “哪儿不舒服？” “没有。” “——单位体检，查出来的。” 体检单上写着一行： “左肾实性占位，建议进一步检查。” “多大？” “体检说，三厘米。” 他叫方建国，五十八岁。 退休电工。 这是外科第四季的第五篇。 第一篇讲肝：切多少。 第二篇讲胰：能不能切。 第三篇讲食管：切多长，扫多远。 第四篇讲腿：保不保。 这一篇讲肾：切一个，还是留半个。 “肾癌，不是有两个肾吗？” “——切掉一个，不是还有一个？” “对。” “但吃五谷杂粮的人，剩下的那一个，可能本来就不太好。” 这一篇要回答四件事： 什么样的肾癌，可以只切一块？ 切一块，切缘要多远？ 切掉一个肾，会怎样？ 为什么不都留一半？ 第一章 那个“意外” 那个体检 那三样 那两样别的 那个鉴别 那句话 第二章 那张片子 那一次增强 那个分期 那两件事 那个病理 那句话 第三章 两种手术 那两条路 切一块 那个适用 那三个人 那个理由 那句话 第四章 那几根血管 那个地方 那几支 那个阻断 那个计时 那句话 第五章 台上 那三个孔 那个剥离 那个切 那个缝 那句话 第六章 那一整只 那个老厨师 那个范围 那一条 那两个肾 那句话 第七章 那个不切 那个老人 那几条路 那个“先看” 那个晚期 那句话 第八章 那个复查 那个数 那几个数 那个对手 那句话 第九章 五个人 林筱 沈医生 老韩 小丁 周主任 第十章 【三厘米】那一条边 那一条边 那个“假包膜” 那个小 那一条边 那句话 第十一章 【那个名字】Grawitz 那个名字 那个错 那个分类 那个名字 那句话 第十二章 那半个肾 一年后 那个双肾的 那个一个肾的 第五条边界 那句话 补记一 那三联征 那三样 那个疼 那个肿块 那个副瘤 那一条静脉 那句话 补记二 那三把刀 那三样 那几条附加 那句话 补记三 那几个数 那些 那个活 那句话 补记四 那条癌栓 那条塞子 那句话 补记五 那个家族 那个基因 那个结节 那句话 补记六 那一个肾 那一个 那个查 那句话 插页一：肾癌 TNM 分期（第 8 版）  插页二：肾癌的临床表现  插页三：T1 期的两条路  插页四：保肾的评估  插页五：不能保时  插页六：那几个数字  插页七：随访与复查  插页八：拿到“肾占位”，先问五个问题  医学史：从一整只，到半个 那个被认错的瘤 那一整只 那一把腹腔镜 那半个肾 那句话 读完这一篇你需要掌握的内容 发现：多数是体检 诊断与分期 两种手术 保肾要点 不能切时 预后 术后随访 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 方建国 方敏 曹德明 刘敏 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那个“意外”","kind":"story"},{"id":"c02","title":"第二章 那张片子","kind":"story"},{"id":"c03","title":"第三章 两种手术","kind":"story"},{"id":"c04","title":"第四章 那几根血管","kind":"story"},{"id":"c05","title":"第五章 台上","kind":"story"},{"id":"c06","title":"第六章 那一整只","kind":"story"},{"id":"c07","title":"第七章 那个不切","kind":"story"},{"id":"c08","title":"第八章 那个复查","kind":"story"},{"id":"c09","title":"第九章 五个人","kind":"story"},{"id":"c10","title":"第十章 【三厘米】那一条边","kind":"story"},{"id":"c11","title":"第十一章 【那个名字】Grawitz","kind":"story"},{"id":"c12","title":"第十二章 那半个肾","kind":"story"},{"id":"c13","title":"补记一 那三联征","kind":"story"},{"id":"c14","title":"补记二 那三把刀","kind":"story"},{"id":"c15","title":"补记三 那几个数","kind":"story"},{"id":"c16","title":"补记四 那条癌栓","kind":"story"},{"id":"c17","title":"补记五 那个家族","kind":"story"},{"id":"c18","title":"补记六 那一个肾","kind":"story"},{"id":"c19","title":"插页一：肾癌 TNM 分期（第 8 版）","kind":"insert"},{"id":"c20","title":"插页二：肾癌的临床表现","kind":"insert"},{"id":"c21","title":"插页三：T1 期的两条路","kind":"insert"},{"id":"c22","title":"插页四：保肾的评估","kind":"insert"},{"id":"c23","title":"插页五：不能保时","kind":"insert"},{"id":"c24","title":"插页六：那几个数字","kind":"insert"},{"id":"c25","title":"插页七：随访与复查","kind":"insert"},{"id":"c26","title":"插页八：拿到“肾占位”，先问五个问题","kind":"insert"},{"id":"c27","title":"医学史：从一整只，到半个","kind":"history"},{"id":"c28","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c29","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":29,"hasChecklist":true,"kb":90},{"id":"doc-sur-41","course":"surgery","courseName":"外科学","ord":41,"no":"第 41 篇","noShort":"","title":"先不切","subtitle":"前列腺癌：什么时候，手术可以等","seriesTag":"第 41 篇　第五十五章 泌尿、男生殖系统肿瘤","brief":"上午九点，泌尿外科门诊。 一个男人走进来，手里拿着一张化验单。 戴眼镜，头发梳得整齐。 “哪里不舒服？” “没有。” “那怎么来的？” “体检。” “——这项叫 PSA，高了一点。","kw":"上午九点，泌尿外科门诊。 一个男人走进来，手里拿着一张化验单。 戴眼镜，头发梳得整齐。 “哪里不舒服？” “没有。” “那怎么来的？” “体检。” “——这项叫 PSA，高了一点。” 化验单上：PSA 6.8 ng/ml。 他叫严学文，六十八岁。 退休的中学数学老师。 这是外科第四季的第六篇。 第一篇讲肝：切多少。 第二篇讲胰：能不能切。 第三篇讲食管：切多长，扫多远。 第四篇讲腿：保不保。 第五篇讲肾：切一个，还是留半个。 这一篇讲前列腺：什么时候，先不切。 “癌，不切？” “——那等着它长？” “不是等。” “——是看着。” 前列腺癌，有一种很特别的地方。 ——有的，长得比人慢。 “你不动它，它可能一辈子不出来。” “你动了它，可能是白挨一刀。” 这一篇要回答四件事： 什么样的前列腺癌，可以先不切？ “主动监测”，到底监测什么？ 什么时候，必须转成手术？ 切，和放疗，怎么选？ 第一章 那个数字 那两个数字 那个升高 那个问诊 那个指诊 那句话 第二章 那一针 那张磁共振 那十二针 那个病理 那句话 第三章 那个评分 那个分级 那张表 那三个人 那句话 第四章 三条路 那一条原文 那个局部的 那个选择 那句话 第五章 那张同意书 那三条的代价 那个女儿 那三问 那句话 第六章 那个“监测” 那条规矩 那个“不切” 那一年 那句话 第七章 台上 那台机器 那个范围 那几步 那个吻合 那个病理 那句话 第八章 那些不能切的 那个司机 那条规矩 那个抵抗 那句话 第九章 五个人 林筱 沈医生 老韩 小丁 周主任 第十章 【三厘米】那个看不见的边 那把尺 那些阳性 那把表 那三厘米 那句话 第十一章 【那个名字】Gleason 那个人 那个看法 那个评分 那个名字 那句话 第十二章 那个“等” 两年后 那个切的 那个晚的 第六条边界 那句话 补记一 那个 PSA 那个数 那些干扰 那句话 补记二 那根针 那一步 那个数 那句话 补记三 那个“不切”的度 那两种等 那个条件 那句话 补记四 那些代价 那几条 那个放疗 那个激素 那句话 补记五 那个激素 那个雄激素 那两种去势 那个抗雄 那个抵抗 那句话 补记六 那个数字 那些数 那个异质 那句话 插页一：前列腺癌 TNM 分期（第 8 版）  插页二：Gleason 评分与危险度  插页三：三条路怎么走  插页四：主动监测（指南，教材未详）  插页五：根治性前列腺切除术  插页六：内分泌治疗  插页七：诊断流程  插页八：PSA 升高，先问五个问题  医学史：从摸不到，到不用切 那个摸不到的病 那个 PSA 那个神经 那个“不切” 那句话 读完这一篇你需要掌握的内容 PSA 诊断 Gleason 评分与分期 三条路 主动监测 手术 内分泌治疗 预后 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 严学文 他女儿 冯志强 潘志成 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那个数字","kind":"story"},{"id":"c02","title":"第二章 那一针","kind":"story"},{"id":"c03","title":"第三章 那个评分","kind":"story"},{"id":"c04","title":"第四章 三条路","kind":"story"},{"id":"c05","title":"第五章 那张同意书","kind":"story"},{"id":"c06","title":"第六章 那个“监测”","kind":"story"},{"id":"c07","title":"第七章 台上","kind":"story"},{"id":"c08","title":"第八章 那些不能切的","kind":"story"},{"id":"c09","title":"第九章 五个人","kind":"story"},{"id":"c10","title":"第十章 【三厘米】那个看不见的边","kind":"story"},{"id":"c11","title":"第十一章 【那个名字】Gleason","kind":"story"},{"id":"c12","title":"第十二章 那个“等”","kind":"story"},{"id":"c13","title":"补记一 那个 PSA","kind":"story"},{"id":"c14","title":"补记二 那根针","kind":"story"},{"id":"c15","title":"补记三 那个“不切”的度","kind":"story"},{"id":"c16","title":"补记四 那些代价","kind":"story"},{"id":"c17","title":"补记五 那个激素","kind":"story"},{"id":"c18","title":"补记六 那个数字","kind":"story"},{"id":"c19","title":"插页一：前列腺癌 TNM 分期（第 8 版）","kind":"insert"},{"id":"c20","title":"插页二：Gleason 评分与危险度","kind":"insert"},{"id":"c21","title":"插页三：三条路怎么走","kind":"insert"},{"id":"c22","title":"插页四：主动监测（指南，教材未详）","kind":"insert"},{"id":"c23","title":"插页五：根治性前列腺切除术","kind":"insert"},{"id":"c24","title":"插页六：内分泌治疗","kind":"insert"},{"id":"c25","title":"插页七：诊断流程","kind":"insert"},{"id":"c26","title":"插页八：PSA 升高，先问五个问题","kind":"insert"},{"id":"c27","title":"医学史：从摸不到，到不用切","kind":"history"},{"id":"c28","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c29","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":29,"hasChecklist":true,"kb":89},{"id":"doc-sur-42","course":"surgery","courseName":"外科学","ord":42,"no":"第 42 篇","noShort":"","title":"那一叶","subtitle":"肺癌：切一片，还是切一叶","seriesTag":"第 42 篇　第二十九章 肺疾病","brief":"上午十点，胸外科门诊。 一个女人走进来，手里拿着一张 CT 报告。 ——她不咳嗽，不抽烟。 “哪里不舒服？” “没有。” “体检发现肺里有个结节。” “多大？” “报告说，一点四厘","kw":"上午十点，胸外科门诊。 一个女人走进来，手里拿着一张 CT 报告。 ——她不咳嗽，不抽烟。 “哪里不舒服？” “没有。” “体检发现肺里有个结节。” “多大？” “报告说，一点四厘米。” “写的是磨玻璃结节。” 她叫何秀兰，五十六岁。 社区医院的护士，刚退休。 这是外科第四季的第七篇。 第一篇讲肝：切多少。 第二篇讲胰：能不能切。 第三篇讲食管：切多长，扫多远。 第四篇讲腿：保不保。 第五篇讲肾：切一个，还是留半个。 第六篇讲前列腺：什么时候先不切。 这一篇讲肺：切一叶，还是切一片。 “肺，不是分叶的吗？” “对。右肺三叶，左肺两叶。” “那一叶，有多大？” “——切掉一叶，人就少一叶。” “切一片呢？” “——只切那一小段。” “那为什么不都切一片？” “——因为切少了，容易回来。” 这一篇要回答四件事： 磨玻璃结节，切不切？ 肺，切一叶，还是切一片？ 切一片，切缘要留多远？ 淋巴结，要扫到哪儿？ 第一章 那片磨玻璃 那个体检 那个影子 那个不吸烟的 那五个字 那句话 第二章 那一个密度 那个实性 那个随访 那个检查 那句话 第三章 那一张分期 那三个字母 那个分期 那个预后 那张治疗表 那句话 第四章 切一叶，还是切一片 那句原文 那个理由 那个新证据 那些条件 那句话 第五章 那两厘米 那把尺 那个测量 那个阳性 那两厘米的故事 那句话 第六章 那几站 那三条路 那三站 那个清扫 那句话 第七章 台上 那一侧 那三个孔 那三个断 那个切 那个淋巴 那句话 第八章 不能切的那几种 那个化学老师 那本教材 那个晚期 那个小细胞 那个放疗 那句话 第九章 五个人 林筱 沈医生 老韩 小丁 周主任 第十章 【三厘米】那两厘米 那几把尺 那两厘米 那两种量法 那个百分比 那句话 第十一章 【那个名字】Graham 那个人 那一年 那条路 那个名字 那句话 第十二章 那一页 半年后 那个木工 那个化学老师 第七条边界 那句话 补记一 那个结节 那个筛 那个“变大” 那句话 补记二 那根管 那几条路 那句话 补记三 那些类型 那三种 那个基因 那个副瘤 那句话 补记四 那个肺功能 那口气 那个戒烟 那句话 补记五 那个放疗 那三个位置 那个敏感 那句话 补记六 那个数字 那个第一 那个生存 那句话 插页一：肺癌 TNM 分期（第 8 版）要点  插页二：肺结节与磨玻璃  插页三：切一叶，还是切一片  插页四：切缘那两厘米  插页五：淋巴结三站  插页六：分期治疗原则（教材表）  插页七：放疗的四个位置  插页八：发现肺结节，先问五个问题  医学史：从一整只，到一段 那个稀有病 那一刀 那个叶 那个小 那句话 读完这一篇你需要掌握的内容 发现与诊断 病理类型 TNM（第 8 版） 手术方式 切缘与淋巴结 分期治疗原则 放疗 一句话总结 附录：教材依据与撰写口径 教材（《外科学》第 10 版，人民卫生出版社） 教材之外的补充（已逐条标注） 病例说明 声明 何秀兰 她丈夫 唐国华 吴老师 周主任 沈医生 林筱 老韩 小丁","chapters":[{"id":"c01","title":"第一章 那片磨玻璃","kind":"story"},{"id":"c02","title":"第二章 那一个密度","kind":"story"},{"id":"c03","title":"第三章 那一张分期","kind":"story"},{"id":"c04","title":"第四章 切一叶，还是切一片","kind":"story"},{"id":"c05","title":"第五章 那两厘米","kind":"story"},{"id":"c06","title":"第六章 那几站","kind":"story"},{"id":"c07","title":"第七章 台上","kind":"story"},{"id":"c08","title":"第八章 不能切的那几种","kind":"story"},{"id":"c09","title":"第九章 五个人","kind":"story"},{"id":"c10","title":"第十章 【三厘米】那两厘米","kind":"story"},{"id":"c11","title":"第十一章 【那个名字】Graham","kind":"story"},{"id":"c12","title":"第十二章 那一页","kind":"story"},{"id":"c13","title":"补记一 那个结节","kind":"story"},{"id":"c14","title":"补记二 那根管","kind":"story"},{"id":"c15","title":"补记三 那些类型","kind":"story"},{"id":"c16","title":"补记四 那个肺功能","kind":"story"},{"id":"c17","title":"补记五 那个放疗","kind":"story"},{"id":"c18","title":"补记六 那个数字","kind":"story"},{"id":"c19","title":"插页一：肺癌 TNM 分期（第 8 版）要点","kind":"insert"},{"id":"c20","title":"插页二：肺结节与磨玻璃","kind":"insert"},{"id":"c21","title":"插页三：切一叶，还是切一片","kind":"insert"},{"id":"c22","title":"插页四：切缘那两厘米","kind":"insert"},{"id":"c23","title":"插页五：淋巴结三站","kind":"insert"},{"id":"c24","title":"插页六：分期治疗原则（教材表）","kind":"insert"},{"id":"c25","title":"插页七：放疗的四个位置","kind":"insert"},{"id":"c26","title":"插页八：发现肺结节，先问五个问题","kind":"insert"},{"id":"c27","title":"医学史：从一整只，到一段","kind":"history"},{"id":"c28","title":"读完这一篇你需要掌握的内容","kind":"checklist"},{"id":"c29","title":"附录：教材依据与撰写口径","kind":"appendix"}],"chCount":29,"hasChecklist":true,"kb":87}]; })();

;
/* 医学纪实 ↔ 教材知识点 绑定表（A 方案：教材章级挂靠，不做清单条目一对一）
   生成：build_kp_map.js（免疫学）/ build_kp_bio.js（生物化学）/ build_kp_anat.js（系统解剖学）/ build_kp_micro.js（医学微生物学）/ build_kp_phys.js（生理学）/ build_kp_surg.js（外科学）
   DOC_KP_MAP 键为 kp id；DOC_KP_CH 键为教材章名，kp 靠自身 chapter 字段命中（内联老 kp 也吃得到）
   免疫 16 篇 / 生化 20 篇 / 解剖 24 篇 / 微生物 12 篇 / 生理 14 篇 / 外科 42 篇；章名 115 → 115
   why 必须讲得出理由，讲不出就不写 */
window.DOC_KP_MAP = {
 "kp-immuno-ch01-s1-01": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch01-s1-02": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch01-s3-03": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch01-s1-04": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch01-s2-05": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch01-s2-06": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch01-s2-07": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch01-s2-08": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch01-s2-09": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch01-s3-10": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch01-s3-11": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch01-s4-12": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "kp-immuno-ch02-s1-01": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s1-02": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s1-03": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s2-04": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s2-05": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s3-06": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s3-07": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s3-08": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s3-09": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s4-10": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s4-11": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s4-12": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s2-13": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s4-14": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch02-s5-15": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "kp-immuno-ch03-s1-01": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s1-02": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s1-03": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s2-04": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s2-05": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s3-06": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s3-07": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s3-08": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s4-09": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s4-10": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s4-11": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s5-12": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s5-13": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch03-s5-14": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "kp-immuno-ch04-s1-01": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s2-02": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s3-03": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s4-04": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s5-05": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s6-06": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s7-07": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s8-08": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s9-09": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s10-10": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s11-11": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s12-12": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s13-13": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch04-s14-14": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "kp-immuno-ch05-s1-01": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s2-02": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s3-03": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s4-04": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s5-05": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s6-06": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s7-07": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s8-08": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s9-09": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s10-10": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s11-11": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s12-12": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s13-13": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s14-14": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s15-15": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s16-16": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s17-17": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch05-s18-18": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "kp-immuno-ch06-s1-01": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s2-02": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s3-03": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s4-04": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s5-05": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s6-06": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s7-07": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s8-08": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s9-09": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s10-10": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s11-11": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s12-12": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s13-13": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s14-14": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s15-15": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch06-s16-16": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "kp-immuno-ch07-s1-01": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s2-02": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s3-03": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s4-04": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s5-05": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s6-06": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s7-07": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s8-08": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s9-09": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s10-10": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s11-11": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s12-12": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s13-13": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s14-14": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s15-15": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s16-16": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s17-17": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch07-s18-18": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "kp-immuno-ch08-s1-01": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s2-02": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s3-03": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s4-04": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s5-05": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s6-06": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s7-07": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s8-08": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s9-09": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s10-10": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s11-11": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s12-12": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s13-13": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch08-s14-14": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "kp-immuno-ch09-s1-01": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s2-02": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s3-03": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s4-04": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s5-05": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s6-06": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s7-07": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s8-08": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s9-09": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s10-10": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s11-11": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s12-12": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s13-13": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s14-14": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s15-15": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s16-16": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s17-17": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch09-s18-18": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "kp-immuno-ch10-s1-01": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s2-02": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s3-03": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s4-04": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s5-05": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s6-06": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s7-07": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s8-08": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s9-09": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s10-10": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s11-11": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s12-12": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s13-13": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s14-14": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch10-s15-15": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "kp-immuno-ch11-s1-01": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch11-s2-02": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch11-s3-03": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch11-s4-04": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch11-s5-05": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch11-s6-06": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch11-s7-07": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch11-s8-08": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch11-s9-09": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch11-s10-10": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch11-s11-11": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch11-s12-12": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "kp-immuno-ch12-s1-01": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s2-02": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s3-03": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s4-04": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s5-05": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s6-06": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s7-07": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s8-08": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s9-09": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s10-10": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s11-11": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s12-12": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s13-13": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch12-s14-14": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "kp-immuno-ch13-s1-01": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s2-02": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s3-03": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s4-04": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s5-05": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s6-06": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s7-07": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s8-08": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s9-09": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s10-10": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s11-11": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s12-12": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s13-13": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch13-s14-14": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "kp-immuno-ch14-s1-01": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s2-02": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s3-03": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s4-04": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s5-05": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s6-06": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s7-07": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s8-08": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s9-09": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s10-10": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s11-11": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s12-12": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s13-13": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s14-14": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s15-15": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch14-s16-16": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "kp-immuno-ch15-s1-01": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s2-02": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s3-03": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s4-04": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s5-05": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s6-06": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s7-07": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s8-08": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s9-09": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s10-10": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s11-11": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s12-12": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s13-13": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch15-s14-14": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "kp-immuno-ch16-s1-01": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s2-02": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s3-03": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s4-04": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s5-05": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s6-06": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s7-07": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s8-08": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s9-09": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s10-10": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s11-11": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s12-12": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s13-13": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch16-s14-14": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "kp-immuno-ch17-s1-01": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s2-02": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s3-03": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s4-04": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s5-05": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s6-06": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s7-07": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s8-08": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s9-09": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s10-10": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s11-11": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s12-12": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s13-13": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch17-s14-14": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "kp-immuno-ch18-s1-01": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s2-02": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s3-03": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s4-04": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s5-05": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s6-06": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s7-07": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s8-08": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s9-09": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s10-10": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s11-11": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s12-12": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s13-13": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s14-14": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch18-s15-15": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "kp-immuno-ch19-s1-01": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s2-02": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s3-03": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s4-04": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s5-05": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s6-06": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s7-07": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s8-08": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s9-09": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s10-10": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s11-11": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s12-12": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch19-s13-13": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "kp-immuno-ch20-s1-01": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s2-02": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s3-03": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s4-04": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s5-05": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s6-06": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s7-07": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s8-08": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s9-09": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s10-10": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s11-11": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s12-12": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s13-13": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "kp-immuno-ch20-s14-14": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ]
};
window.DOC_KP_CH = {
 "第一章医学免疫学概论": [
  {
   "doc": "doc-imm-01",
   "ch": "c01",
   "chTitle": "第一章 那道口子",
   "why": "免疫三件事的第一次提问：墙破了、兵来了、兵撤了"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c10",
   "chTitle": "第十章 一年后",
   "why": "一句话总纲：先堵，再叫，最后才是杀"
  }
 ],
 "第二章固有免疫系统的组成": [
  {
   "doc": "doc-imm-01",
   "ch": "c02",
   "chTitle": "第二章 前四小时",
   "why": "三道屏障的现场版：物理挡、化学熏、微生物占"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c03",
   "chTitle": "第三章 微观：那堵墙的里面",
   "why": "黏膜屏障与体内屏障：血脑、血胎、血-胸腺"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c02",
   "chTitle": "第二章 那个穿制服的",
   "why": "中性粒细胞的三个数字，和颗粒里装了什么东西"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c02",
   "chTitle": "第二章 那个器官",
   "why": "脾在免疫器官里的位置：白髓、边缘区、红髓"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c05",
   "chTitle": "第五章 微观：那几个信号",
   "why": "三个促炎主力与急性期蛋白：肝脏收到的那封信"
  }
 ],
 "第三章固有免疫应答": [
  {
   "doc": "doc-imm-02",
   "ch": "c03",
   "chTitle": "第三章 它是怎么出门的",
   "why": "白细胞渗出四步：滚动、活化、黏附、穿出"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c04",
   "chTitle": "第四章 微观：吞下去之后",
   "why": "吞下去之后怎么杀：氧依赖、氧非依赖、MPO 那一刀"
  },
  {
   "doc": "doc-imm-01",
   "ch": "c06",
   "chTitle": "第六章 第三天",
   "why": "巨噬细胞清场与 M1/M2：炎症怎么收场"
  },
  {
   "doc": "doc-imm-05",
   "ch": "c05",
   "chTitle": "第五章 一场没有细菌的火",
   "why": "没有细菌的火：DAMP、炎症小体与级联放大"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c05",
   "chTitle": "第五章 微观：那张网",
   "why": "那张网：NETs 怎么撒，又怎么伤到自己"
  },
  {
   "doc": "doc-imm-08",
   "ch": "c03",
   "chTitle": "第三章 微观：垃圾处理线",
   "why": "调理吞噬与免疫黏附：一条垃圾线的三个环节"
  }
 ],
 "第四章抗原": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 与 TI 两种抗原，和那张对照表（把糖挂到蛋白上）"
  }
 ],
 "第五章抗原的加工处理和提呈": [
  {
   "doc": "doc-imm-03",
   "ch": "c02",
   "chTitle": "第二章 那张身份证",
   "why": "MHC 是什么：六号染色体上的一段、六个位点"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c04",
   "chTitle": "第四章 两条递交的路",
   "why": "内源性走 Ⅰ 类、外源性走 Ⅱ 类，两条流水线"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "同种移植时，供者那张脸被直接认出来"
  }
 ],
 "第六章T淋巴细胞": [
  {
   "doc": "doc-imm-03",
   "ch": "c03",
   "chTitle": "第三章 读卡的人",
   "why": "胸腺两次考试、CD3 的两个检票口"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c02",
   "chTitle": "第二章 四个孩子",
   "why": "四种 CD4⁺ 亚群各干什么活"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那道岔路",
   "why": "一个刚出生的 T 细胞，走哪条岔路"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一个器官的黄昏",
   "why": "胸腺那间会拆的屋子：T 细胞发育的地方"
  }
 ],
 "第七章T淋巴细胞介导的细胞免疫应答": [
  {
   "doc": "doc-imm-03",
   "ch": "c06",
   "chTitle": "第六章 微观：三个信号",
   "why": "活化的三个信号，少一个会怎样"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那一刀",
   "why": "CTL 那一刀：穿孔素与颗粒酶，落在谁身上"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "Ⅳ 型迟发超敏：染发那次，四十八小时才红"
  }
 ],
 "第八章B淋巴细胞": [
  {
   "doc": "doc-imm-04",
   "ch": "c02",
   "chTitle": "第二章 五类字母",
   "why": "抗体那五个字母，和挂在细胞上的 BCR"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c04",
   "chTitle": "第四章 微观：那张合同",
   "why": "淋巴结里，Tfh 和 B 细胞签那份合同"
  }
 ],
 "第九章B淋巴细胞和抗体介导的体液免疫应答": [
  {
   "doc": "doc-imm-04",
   "ch": "c03",
   "chTitle": "第三章 两套语法",
   "why": "TD 要 T 帮忙、TI 不用，两套语法"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c05",
   "chTitle": "第五章 微观：暗区和明区",
   "why": "暗区故意犯错、明区考试：亲和成熟"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c06",
   "chTitle": "第六章 微观：换装",
   "why": "类别转换：换的是衣服，剪的是那个位点"
  }
 ],
 "第十章免疫耐受": [
  {
   "doc": "doc-imm-10",
   "ch": "c02",
   "chTitle": "第二章 一个词",
   "why": "三道问题、训练营、第一次考试"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c03",
   "chTitle": "第三章 微观：胸腺那两次考试",
   "why": "AIRE：把全身的零件摆进胸腺"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c04",
   "chTitle": "第四章 微观：外围三道防线",
   "why": "外周耐受：失能、过劳死、Treg"
  }
 ],
 "第十一章黏膜免疫": [
  {
   "doc": "doc-imm-07",
   "ch": "c07",
   "chTitle": "第七章 两个表弟",
   "why": "菌群与黏膜：卫生假说那一节，两个表弟的比例"
  }
 ],
 "第十二章感染免疫": [
  {
   "doc": "doc-imm-06",
   "ch": "c03",
   "chTitle": "第三章 微观：那道墙",
   "why": "胞内菌怎么活下来：那间牢房与砌起来的那道墙"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c03",
   "chTitle": "第三章 微观：那个神经节",
   "why": "病毒潜伏在神经节：那张地图与醒来的五步"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c04",
   "chTitle": "第四章 微观：慢慢拆",
   "why": "HIV 的四种死法与逃逸：它为什么慢"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c06",
   "chTitle": "第六章 睡着的那些",
   "why": "老了为什么容易醒：潜伏病毒再激活"
  }
 ],
 "第十三章超敏反应": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "第十四章自身免疫病": [
  {
   "doc": "doc-imm-10",
   "ch": "c05",
   "chTitle": "第五章 那个器官",
   "why": "胰岛那一克：为什么 β 细胞的损伤不可逆"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c06",
   "chTitle": "第六章 微观：谁在杀",
   "why": "谁在杀 β 细胞：脚印、那一刀、三样证据"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c05",
   "chTitle": "第五章 一半的人",
   "why": "老了以后的自抗体：阳性不等于有病"
  },
  {
   "doc": "doc-imm-10",
   "ch": "c09",
   "chTitle": "第九章 蜜月",
   "why": "蜜月期与甲状腺：自身免疫的第二种出口"
  }
 ],
 "第十五章肿瘤免疫": [
  {
   "doc": "doc-imm-12",
   "ch": "c02",
   "chTitle": "第二章 看不见的敌人",
   "why": "三个 E 与那三样东西：监视、平衡、逃逸"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c03",
   "chTitle": "第三章 微观：伪装",
   "why": "肿瘤怎么躲：看不见、动不了、来了也没用"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c04",
   "chTitle": "第四章 那把刹车",
   "why": "CTLA-4 与 PD-1：两把刹车，两个诺奖"
  }
 ],
 "第十六章移植免疫": [
  {
   "doc": "doc-imm-03",
   "ch": "c01",
   "chTitle": "第一章 第五天",
   "why": "配型那张纸：六个位点、一万个克隆"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c05",
   "chTitle": "第五章 两张脸",
   "why": "直接识别与间接识别，两个时间窗"
  },
  {
   "doc": "doc-imm-03",
   "ch": "c08",
   "chTitle": "第八章 三种快慢",
   "why": "超急、急性、慢性：三种排斥的快慢"
  }
 ],
 "第十七章免疫缺陷病": [
  {
   "doc": "doc-imm-11",
   "ch": "c05",
   "chTitle": "第五章 那个数字",
   "why": "CD4 那个数字，与十二个机会性感染的阈值"
  },
  {
   "doc": "doc-imm-04",
   "ch": "c08",
   "chTitle": "第八章 语法不通的人",
   "why": "一种抗体缺陷：语法不通的人怎么活"
  },
  {
   "doc": "doc-imm-02",
   "ch": "c06",
   "chTitle": "第六章 零",
   "why": "粒细胞为零：一座没有兵的城怎么守"
  },
  {
   "doc": "doc-imm-11",
   "ch": "c02",
   "chTitle": "第二章 那支枪",
   "why": "那支枪：HIV 的三份工作与那个 CD4 数字"
  }
 ],
 "第十八章免疫学检测和诊断技术": [
  {
   "doc": "doc-imm-07",
   "ch": "c06",
   "chTitle": "第六章 那张化验单",
   "why": "皮肤点刺与组分解析：一张化验单到底怎么读"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c06",
   "chTitle": "第六章 出生",
   "why": "Coombs 试验：那片蓝之前的那张报告"
  }
 ],
 "第十九章疫苗与免疫预防": [
  {
   "doc": "doc-imm-14",
   "ch": "c03",
   "chTitle": "第三章 几种教法",
   "why": "几种教法：灭活、减毒、类毒素、亚单位、核酸"
  },
  {
   "doc": "doc-imm-14",
   "ch": "c05",
   "chTitle": "第五章 那道墙",
   "why": "群体免疫那道墙，和它的那个算法"
  },
  {
   "doc": "doc-imm-16",
   "ch": "c08",
   "chTitle": "第八章 两针",
   "why": "老年人那份疫苗清单：多糖与结合的区别"
  },
  {
   "doc": "doc-imm-15",
   "ch": "c09",
   "chTitle": "第九章 那支疫苗",
   "why": "那支疫苗：带状疱疹疫苗，谁来打"
  }
 ],
 "第二十章 超敏反应": [
  {
   "doc": "doc-imm-09",
   "ch": "c02",
   "chTitle": "第二章 四种过头",
   "why": "四型分类，和一个共同点：都是“太认真”"
  },
  {
   "doc": "doc-imm-07",
   "ch": "c04",
   "chTitle": "第四章 微观：IgE",
   "why": "IgE 与那两个受体：速发相与迟发相"
  },
  {
   "doc": "doc-imm-09",
   "ch": "c08",
   "chTitle": "第八章 三件旧事",
   "why": "青霉素、血清病、染发：四张面孔各属哪一型"
  }
 ],
 "第二十章免疫治疗": [
  {
   "doc": "doc-imm-13",
   "ch": "c03",
   "chTitle": "第三章 微观：那辆车",
   "why": "CAR 那辆车：车头、车身、发动机、涡轮"
  },
  {
   "doc": "doc-imm-12",
   "ch": "c05",
   "chTitle": "第五章 松开",
   "why": "松开刹车之后：第一个周期与第一次评估"
  },
  {
   "doc": "doc-imm-06",
   "ch": "c04",
   "chTitle": "第四章 微观：一把刀的两面",
   "why": "抗 TNF：同一把刀，三个病人，一个选择题"
  },
  {
   "doc": "doc-imm-13",
   "ch": "c07",
   "chTitle": "第七章 风暴",
   "why": "CRS 那条链：细胞因子级联与那个分级"
  }
 ],
 "第一章蛋白质的结构与功能": [
  {
   "doc": "doc-bio-01",
   "ch": "c02",
   "chTitle": "第二章 微观：蛋白质的四级结构",
   "why": "一级到四级：从氨基酸序列到那个“形状”"
  },
  {
   "doc": "doc-bio-01",
   "ch": "c03",
   "chTitle": "第三章 微观：血红蛋白——氧气快递员",
   "why": "血红素口袋与别构：氧合曲线为什么是 S 形"
  },
  {
   "doc": "doc-bio-01",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：一个氨基酸的”叛变”",
   "why": "谷氨酸→缬氨酸：一个残基换掉，整条链开始粘"
  }
 ],
 "第二章酶与酶促反应": [
  {
   "doc": "doc-bio-02",
   "ch": "c02",
   "chTitle": "第二章 微观：酶——生命的”催化剂”",
   "why": "活性中心、降低活化能、米氏那套数"
  },
  {
   "doc": "doc-bio-02",
   "ch": "c03",
   "chTitle": "第三章 微观：乙酰胆碱与胆碱酯酶",
   "why": "一个底物一个酶：突触里的那道“刹车”"
  },
  {
   "doc": "doc-bio-02",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：第 37 号丝氨酸的”磷酰化”",
   "why": "丝氨酸羟基被磷酰化：不可逆抑制的现场版"
  },
  {
   "doc": "doc-bio-20",
   "ch": "c02",
   "chTitle": "第二章 微观：一根被剪断的绳子",
   "why": "肉毒毒素也是酶：锌蛋白酶切 SNARE，递质放不出来"
  }
 ],
 "第三章核酸的结构与功能": [
  {
   "doc": "doc-bio-09",
   "ch": "c02",
   "chTitle": "第二章 微观：DNA 复制，生命最精密的”复印机”",
   "why": "双螺旋与碱基配对：抄错一个字，就是从这儿开始的"
  }
 ],
 "第四章糖蛋白和蛋白聚糖的结构与功能": [
  {
   "doc": "doc-bio-03",
   "ch": "c03",
   "chTitle": "第三章 微观：胶原蛋白——身体的”钢筋”",
   "why": "胶原的三螺旋与羟化：翻译后修饰决定“结实”"
  }
 ],
 "第五章水和无机元素": [
  {
   "doc": "doc-bio-16",
   "ch": "c02",
   "chTitle": "第二章 微观：磷，与那口“要命的饭”",
   "why": "磷在细胞里是 ATP 与磷脂：再喂养时它先崩"
  },
  {
   "doc": "doc-bio-04",
   "ch": "c06",
   "chTitle": "第六章 抢救：先补液，再降糖",
   "why": "脱水与电解质：补液为什么排在降糖前面"
  }
 ],
 "第六章维生素": [
  {
   "doc": "doc-bio-03",
   "ch": "c02",
   "chTitle": "第二章 微观：维生素 C——羟化酶的”辅因子”",
   "why": "辅酶/辅因子：没有它，羟化酶空转"
  },
  {
   "doc": "doc-bio-03",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：没有维生素 C 的 47 天",
   "why": "缺乏 47 天：胶原交联不上，血管先漏"
  },
  {
   "doc": "doc-bio-03",
   "ch": "c05",
   "chTitle": "第五章 宏观：坏血病的”航海史”",
   "why": "一段航海史，把“缺乏症”写成了教科书"
  }
 ],
 "第七章糖代谢": [
  {
   "doc": "doc-bio-04",
   "ch": "c02",
   "chTitle": "第二章 微观：血糖的”恒温器”",
   "why": "糖原合成/分解与糖异生：血糖的三条来路"
  },
  {
   "doc": "doc-bio-04",
   "ch": "c03",
   "chTitle": "第三章 微观：胰岛素——那把”开门钥匙”",
   "why": "GLUT4 与胰岛素：钥匙开的是“门”不是“闸”"
  },
  {
   "doc": "doc-bio-04",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：钥匙丢了的一夜",
   "why": "钥匙丢了：糖进不去、脂被烧、酮体堆起来"
  }
 ],
 "第八章脂质代谢": [
  {
   "doc": "doc-bio-05",
   "ch": "c02",
   "chTitle": "第二章 微观：血脂的”运输队”",
   "why": "乳糜微粒、VLDL、LDL、HDL：四条船"
  },
  {
   "doc": "doc-bio-05",
   "ch": "c03",
   "chTitle": "第三章 微观：胆固醇的”生产”与”回收”",
   "why": "HMG-CoA 还原酶与 LDL 受体：合成与回收"
  },
  {
   "doc": "doc-bio-05",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：油轮”搁浅”",
   "why": "LDL 受体少一条船：血里漂着，血管里沉"
  },
  {
   "doc": "doc-bio-05",
   "ch": "c08",
   "chTitle": "第八章 医学史：从”青霉菌”到他汀",
   "why": "他汀抑制的就是那个限速酶：HMG-CoA 还原酶"
  }
 ],
 "第九章氨基酸代谢": [
  {
   "doc": "doc-bio-07",
   "ch": "c02",
   "chTitle": "第二章 微观：蛋白质的”拆解”",
   "why": "脱氨基与转氨基：氨基酸怎么变成氨"
  },
  {
   "doc": "doc-bio-07",
   "ch": "c03",
   "chTitle": "第三章 微观：氨的”运输”与”监狱”",
   "why": "丙氨酸-葡萄糖循环与尿素循环：两条腿"
  },
  {
   "doc": "doc-bio-07",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：越狱之夜",
   "why": "尿素循环停摆：氨在血里越积越高"
  },
  {
   "doc": "doc-bio-07",
   "ch": "c07",
   "chTitle": "第七章 抢救：把”越狱的氨”抓回去",
   "why": "乳果糖、利福昔明、支链氨基酸：三条抓法"
  }
 ],
 "第十章生物氧化": [
  {
   "doc": "doc-bio-06",
   "ch": "c02",
   "chTitle": "第二章 微观：细胞的”发电厂”",
   "why": "三羧酸循环之后，电子往哪儿走"
  },
  {
   "doc": "doc-bio-06",
   "ch": "c03",
   "chTitle": "第三章 微观：ATP 合酶与”质子大坝”",
   "why": "化学渗透：质子势差换成 ATP"
  },
  {
   "doc": "doc-bio-06",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：氰化物”拔掉插头”",
   "why": "复合体Ⅳ被锁死：电子断了，ATP 也断了"
  },
  {
   "doc": "doc-bio-06",
   "ch": "c07",
   "chTitle": "第七章 医学史：氰化物的”暗黑史”与 DNP 悲剧",
   "why": "解偶联剂：质子漏回去，能量全变热"
  }
 ],
 "第十一章核苷酸代谢": [
  {
   "doc": "doc-bio-08",
   "ch": "c02",
   "chTitle": "第二章 微观：核苷酸的”合成”",
   "why": "从头合成与补救合成：两条造核苷酸的路"
  },
  {
   "doc": "doc-bio-08",
   "ch": "c03",
   "chTitle": "第三章 微观：嘌呤的”拆解”与尿酸的”脾气”",
   "why": "嘌呤分解到尿酸：最后两步酶在哪儿"
  },
  {
   "doc": "doc-bio-08",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：一根”针”的诞生",
   "why": "尿酸过饱和：结晶在关节里长成针"
  },
  {
   "doc": "doc-bio-08",
   "ch": "c07",
   "chTitle": "第七章 治疗：急性期”灭火”，间歇期”拆厂”",
   "why": "秋水仙碱、别嘌醇、非布司他：三种打法"
  }
 ],
 "第十二章代谢的整合与调节": [
  {
   "doc": "doc-bio-16",
   "ch": "c03",
   "chTitle": "第三章 微观：一个人是怎么“撑”了两年的",
   "why": "长期低摄入：糖异生、酮体、肌蛋白被拆"
  },
  {
   "doc": "doc-bio-16",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：那碗面之后的 72 小时",
   "why": "突然补糖：胰岛素回升，磷和钾往细胞内跑"
  },
  {
   "doc": "doc-bio-04",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：钥匙丢了的一夜",
   "why": "胰高血糖素-胰岛素比值翻转：饥饿模式的开关"
  }
 ],
 "第十三章真核基因与基因组": [
  {
   "doc": "doc-bio-17",
   "ch": "c02",
   "chTitle": "第二章 微观：第 47 条",
   "why": "21 号染色体多一条：基因组“剂量”的效应"
  },
  {
   "doc": "doc-bio-18",
   "ch": "c02",
   "chTitle": "第二章 微观：一段重复了四十六次的 CAG",
   "why": "三核苷酸重复：基因组里最容易“打滑”的地方"
  }
 ],
 "第十四章DNA的合成": [
  {
   "doc": "doc-bio-09",
   "ch": "c02",
   "chTitle": "第二章 微观：DNA 复制，生命最精密的”复印机”",
   "why": "半保留复制、复制叉、前导链与滞后链"
  },
  {
   "doc": "doc-bio-09",
   "ch": "c03",
   "chTitle": "第三章 微观：抄错的那一个字",
   "why": "错配修复：聚合酶也会打瞌睡，MMR 来校对"
  },
  {
   "doc": "doc-bio-09",
   "ch": "c04",
   "chTitle": "第四章 事故：MMR 基因的”先天失职”",
   "why": "MMR 天生少一个：错误率从千分之一到百分之一"
  }
 ],
 "第十五章RNA的生物合成": [
  {
   "doc": "doc-bio-11",
   "ch": "c02",
   "chTitle": "第二章 微观：转录——基因的”抄写”",
   "why": "启动子、RNA 聚合酶、转录因子：抄写的开关"
  },
  {
   "doc": "doc-bio-11",
   "ch": "c03",
   "chTitle": "第三章 微观：PML-RARα——“卡住的开关”",
   "why": "易位造出融合转录因子：开关卡在“关”"
  },
  {
   "doc": "doc-bio-11",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：早幼粒细胞”长不大”",
   "why": "分化被锁死：细胞停在早幼粒这一步"
  },
  {
   "doc": "doc-bio-11",
   "ch": "c07",
   "chTitle": "第七章 治疗：把”开关”掰开",
   "why": "ATRA 与砷剂：把卡住的开关重新掰开"
  }
 ],
 "第十六章蛋白质的合成": [
  {
   "doc": "doc-bio-12",
   "ch": "c02",
   "chTitle": "第二章 微观：翻译——把”密码”变成”蛋白质”",
   "why": "密码子、tRNA、核糖体：三件套"
  },
  {
   "doc": "doc-bio-12",
   "ch": "c03",
   "chTitle": "第三章 微观：白喉毒素——“间谍”潜入",
   "why": "EF-2 被 ADP-核糖基化：一个分子就能停摆"
  },
  {
   "doc": "doc-bio-12",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：核糖体”停摆”",
   "why": "翻译一停，心肌和神经先撑不住"
  }
 ],
 "第十七章基因表达调控": [
  {
   "doc": "doc-bio-11",
   "ch": "c03",
   "chTitle": "第三章 微观：PML-RARα——“卡住的开关”",
   "why": "转录因子层面的调控：一个融合蛋白改掉整段程序"
  }
 ],
 "第十八章常用的分子生物学技术": [
  {
   "doc": "doc-bio-10",
   "ch": "c07",
   "chTitle": "第七章 诊断与筛查：把”癌”拦在前面",
   "why": "测序与家系筛查：把“修不好”的基因提前看见"
  },
  {
   "doc": "doc-bio-15",
   "ch": "c07",
   "chTitle": "第七章 诊断：阳光下的那管尿",
   "why": "一个显色反应当检测：老办法也能定性"
  }
 ],
 "第二十章细胞信号转导与疾病": [
  {
   "doc": "doc-bio-13",
   "ch": "c02",
   "chTitle": "第二章 微观：信号转导——细胞的”传令系统”",
   "why": "受体-G 蛋白-效应酶：一条传令链"
  },
  {
   "doc": "doc-bio-13",
   "ch": "c03",
   "chTitle": "第三章 微观：霍乱毒素——“卡住的油门”",
   "why": "Gs 被 ADP-核糖基化：GTP 酶活性没了，油门卡死"
  },
  {
   "doc": "doc-bio-13",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：肠道”开闸放水”",
   "why": "cAMP 升高→CFTR 开→氯和水一起走"
  },
  {
   "doc": "doc-bio-14",
   "ch": "c02",
   "chTitle": "第二章 细胞的”油门”与”刹车”",
   "why": "原癌基因与抑癌基因：信号通路上的油门和刹车"
  },
  {
   "doc": "doc-bio-21",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：六十毫克",
   "why": "糖皮质激素走胞内受体，改的是基因转录"
  }
 ],
 "第二十一章DNA损伤和损伤修复": [
  {
   "doc": "doc-bio-10",
   "ch": "c02",
   "chTitle": "第二章 微观：DNA 每天都在受伤",
   "why": "紫外线、烷化、氧化：损伤的几种来源"
  },
  {
   "doc": "doc-bio-10",
   "ch": "c03",
   "chTitle": "第三章 微观：DNA 的”维修队”",
   "why": "NER、BER、MMR、DSB 修复：四支队伍"
  },
  {
   "doc": "doc-bio-10",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：一缕阳光的”刻字”",
   "why": "嘧啶二聚体：NER 修不干净就留下突变"
  }
 ],
 "第二十二章疾病相关基因": [
  {
   "doc": "doc-bio-18",
   "ch": "c02",
   "chTitle": "第二章 微观：一段重复了四十六次的 CAG",
   "why": "CAG 重复扩增：多出来的那几十个碱基"
  },
  {
   "doc": "doc-bio-18",
   "ch": "c03",
   "chTitle": "第三章 微观：为什么一代比一代早",
   "why": "遗传早现：重复越长，发病越早"
  },
  {
   "doc": "doc-bio-17",
   "ch": "c02",
   "chTitle": "第二章 微观：第 47 条",
   "why": "染色体数目异常：一类“剂量”型疾病"
  },
  {
   "doc": "doc-bio-09",
   "ch": "c04",
   "chTitle": "第四章 事故：MMR 基因的”先天失职”",
   "why": "错配修复基因的胚系突变：遗传性肿瘤"
  }
 ],
 "第二十三章癌症的分子基础": [
  {
   "doc": "doc-bio-14",
   "ch": "c03",
   "chTitle": "第三章 9 号和 22 号的一次”搬家”",
   "why": "t(9;22) 造出 BCR-ABL：一个永远开着的激酶"
  },
  {
   "doc": "doc-bio-14",
   "ch": "c07",
   "chTitle": "第七章 治疗：一颗”精准的子弹”",
   "why": "伊马替尼堵住 ATP 口袋：靶向治疗的原型"
  },
  {
   "doc": "doc-bio-09",
   "ch": "c05",
   "chTitle": "第五章 微观：一个字，如何长成一个肿瘤",
   "why": "突变累积：从腺瘤到癌的那几步"
  },
  {
   "doc": "doc-bio-11",
   "ch": "c05",
   "chTitle": "第五章 宏观：APL 的”三怕”",
   "why": "分化阻滞型白血病：为什么它怕 ATRA"
  }
 ],
 "第二十四章基因诊断和基因治疗": [
  {
   "doc": "doc-bio-17",
   "ch": "c08",
   "chTitle": "第八章 诊断：那些“查出来”和“没查出来”的",
   "why": "产前诊断：染色体核型与无创筛查的边界"
  },
  {
   "doc": "doc-bio-11",
   "ch": "c06",
   "chTitle": "第六章 诊断：从”血”到”基因”",
   "why": "从形态到分子：PML-RARα 的检测"
  }
 ],
 "第二十五章肝的生物化学": [
  {
   "doc": "doc-bio-07",
   "ch": "c05",
   "chTitle": "第五章 宏观：一顿红烧肉之后的昏迷",
   "why": "肝脏是氨的处理厂：厂停了，氨就上脑"
  },
  {
   "doc": "doc-bio-07",
   "ch": "c06",
   "chTitle": "第六章 诊断：血氨、肝功能与”排除法”",
   "why": "血氨、凝血、白蛋白：肝功能的生化三件套"
  },
  {
   "doc": "doc-bio-06",
   "ch": "c08",
   "chTitle": "第八章 工厂：一台”没开全”的通风机",
   "why": "肝的解毒与生物转化：细胞色素 P450 那一相"
  }
 ],
 "第二十六章血液的生物化学": [
  {
   "doc": "doc-bio-15",
   "ch": "c02",
   "chTitle": "第二章 微观：血红素的八步流水线",
   "why": "甘氨酸+琥珀酰 CoA→ALA→PBG→血红素：八步"
  },
  {
   "doc": "doc-bio-15",
   "ch": "c03",
   "chTitle": "第三章 微观剧场：一场发作的四十八小时",
   "why": "PBG 脱氨酶少一半：中间产物堆在神经上"
  },
  {
   "doc": "doc-bio-01",
   "ch": "c03",
   "chTitle": "第三章 微观：血红蛋白——氧气快递员",
   "why": "血红蛋白的珠蛋白与血红素：血液里最忙的蛋白"
  }
 ],
 "第二十七章其他重要器官和组织的生物化学": [
  {
   "doc": "doc-bio-16",
   "ch": "c03",
   "chTitle": "第三章 微观：一个人是怎么“撑”了两年的",
   "why": "肌肉蛋白被拆成糖：器官之间互相“借”"
  },
  {
   "doc": "doc-bio-20",
   "ch": "c03",
   "chTitle": "第三章 微观：为什么婴儿的肠道留得住",
   "why": "婴儿肠道菌群未定植：芽孢才有地方发芽"
  }
 ],
 "绪论": [
  {
   "doc": "doc-mic-12",
   "ch": "c04",
   "chTitle": "第四章 那座城被拆了",
   "why": "正常菌群被一夜清空：抗生素把“住在那里的那一半”拆掉之后，人变成了什么"
  }
 ],
 "第一章运动系统": [
  {
   "doc": "doc-anat-02",
   "ch": "c02",
   "chTitle": "第二章 微观：206 是怎么数出来的",
   "why": "206 是怎么数出来的：颅 23、躯干 51、上肢 64、下肢 62，6 块听小骨算不算"
  },
  {
   "doc": "doc-anat-02",
   "ch": "c03",
   "chTitle": "第三章 微观：切开一块骨头",
   "why": "切开一块骨头：骨膜—骨质—骨髓三层，密质、松质与骨小梁的走向"
  },
  {
   "doc": "doc-anat-02",
   "ch": "c04",
   "chTitle": "插页：一块骨头的说明书",
   "why": "一块骨头的说明书：骨干、骺、干骺端、骺线、滋养孔，名词一次认全"
  },
  {
   "doc": "doc-anat-02",
   "ch": "c09",
   "chTitle": "第八章 【那个名字】：芝麻",
   "why": "骨是活的：骺板四带、骨加长、骨痂四期——骨的生长与改建现场"
  },
  {
   "doc": "doc-anat-03",
   "ch": "c02",
   "chTitle": "第二章 微观：三种“连”",
   "why": "三种“连”：纤维连结、软骨连结、滑膜关节，稳与动的那笔交易"
  },
  {
   "doc": "doc-anat-03",
   "ch": "c03",
   "chTitle": "第三章 微观：一个关节里有什么",
   "why": "一个关节里有什么：关节面、关节囊、关节腔 + 韧带、关节盘、半月板、滑膜襞"
  },
  {
   "doc": "doc-anat-04",
   "ch": "c02",
   "chTitle": "第二章 微观：一个搭不起来的关节",
   "why": "膝关节为什么“搭不起来”：骨性结构最不稳定，全靠软组织补"
  },
  {
   "doc": "doc-anat-04",
   "ch": "c03",
   "chTitle": "第三章 微观：四条绳子",
   "why": "四条绳子：前后交叉韧带与内外侧副韧带，各管一个方向"
  },
  {
   "doc": "doc-anat-05",
   "ch": "c03",
   "chTitle": "第三章 微观：背上那些肌和膜",
   "why": "背上那些肌和膜：棘上韧带、棘间韧带、黄韧带，逐层数到椎管"
  },
  {
   "doc": "doc-anat-22",
   "ch": "c04",
   "chTitle": "插页：体表标志速查卡",
   "why": "体表标志速查卡：胸骨角平第 2 肋、肩胛下角平 T7、髂嵴平 L4，全是“摸得到”的骨性路标"
  }
 ],
 "第二章消化系统": [
  {
   "doc": "doc-anat-06",
   "ch": "c02",
   "chTitle": "第二章 微观：九米",
   "why": "九米这条管子的全长与分段：口腔到肛门的顺序，一口饭要走多久"
  },
  {
   "doc": "doc-anat-06",
   "ch": "c03",
   "chTitle": "第三章 微观：跟着一口米饭走一趟",
   "why": "跟着一口米饭走一趟：食管三个狭窄（15/25/40 cm）、胃的四部、十二指肠四部"
  },
  {
   "doc": "doc-anat-06",
   "ch": "c04",
   "chTitle": "插页：九米的说明书",
   "why": "九米的说明书：每一段的长度、位置、毗邻与最窄处"
  },
  {
   "doc": "doc-anat-07",
   "ch": "c02",
   "chTitle": "第二章 微观：肝在哪儿",
   "why": "肝在哪儿：两面、四缘、四叶，第一/第二/第三肝门各是什么"
  },
  {
   "doc": "doc-anat-07",
   "ch": "c04",
   "chTitle": "插页：肝与胆的说明书",
   "why": "肝与胆的说明书：肝门三件套、胆囊底体颈管、Calot 三角的边界"
  },
  {
   "doc": "doc-anat-07",
   "ch": "c09",
   "chTitle": "第八章 【那个名字】：Calot 三角",
   "why": "胆汁的三条路：肝管—胆囊管—胆总管，堵在哪一段疼法不一样"
  }
 ],
 "第三章呼吸系统": [
  {
   "doc": "doc-anat-08",
   "ch": "c02",
   "chTitle": "第二章 微观：一条路",
   "why": "一条路：鼻—咽—喉—气管—支气管—肺泡，二十三级分支怎么分"
  },
  {
   "doc": "doc-anat-08",
   "ch": "c03",
   "chTitle": "第三章 微观：肺和那层膜",
   "why": "肺和那层膜：肺的形态分叶、肺门排列，胸膜分脏壁两层、肋膈隐窝是最低点"
  },
  {
   "doc": "doc-anat-08",
   "ch": "c04",
   "chTitle": "插页：一口气的说明书",
   "why": "一口气的说明书：上呼吸道三处最窄、左右主支气管的角度差"
  },
  {
   "doc": "doc-anat-08",
   "ch": "c09",
   "chTitle": "第八章 【那个名字】：龙骨",
   "why": "“龙骨”这个名字：气管隆嵴为什么是支气管镜下的第一道分岔"
  }
 ],
 "第四章泌尿系统": [
  {
   "doc": "doc-anat-09",
   "ch": "c02",
   "chTitle": "第二章 微观：两颗豆子",
   "why": "两颗豆子：肾的位置（左高右低、T12—L3）、三层被膜、肾门与肾蒂排列"
  },
  {
   "doc": "doc-anat-09",
   "ch": "c03",
   "chTitle": "第三章 微观：一路往下",
   "why": "一路往下：肾盏—肾盂—输尿管三狭窄—膀胱—尿道，越走越窄"
  },
  {
   "doc": "doc-anat-09",
   "ch": "c04",
   "chTitle": "插页：泌尿系统的说明书",
   "why": "泌尿系统的说明书：肾段、副肾动脉、膀胱三角"
  },
  {
   "doc": "doc-anat-09",
   "ch": "c08",
   "chTitle": "第七章 【三毫米】：两三毫米",
   "why": "两三毫米：结石卡在输尿管最窄处时，那点直径为什么决定疼法"
  }
 ],
 "第五章生殖系统": [
  {
   "doc": "doc-anat-10",
   "ch": "c02",
   "chTitle": "第二章 微观：三个世界",
   "why": "三个世界：盆腔里的前、中、后三个隔间，男的女的各装了什么"
  },
  {
   "doc": "doc-anat-10",
   "ch": "c03",
   "chTitle": "第三章 微观：女人的那套",
   "why": "女人的那套：卵巢、输卵管四分部、子宫四对韧带与“前倾前屈”"
  },
  {
   "doc": "doc-anat-10",
   "ch": "c04",
   "chTitle": "插页：盆腔的说明书",
   "why": "盆腔的说明书：会阴的分区、产科会阴与盆底三层肌"
  },
  {
   "doc": "doc-anat-10",
   "ch": "c09",
   "chTitle": "第八章 【那个名字】：子宫",
   "why": "一个男人的盆腔：前列腺分叶与被膜、男性尿道三部三狭窄两弯曲"
  }
 ],
 "第六章内分泌系统": [
  {
   "doc": "doc-anat-20",
   "ch": "c02",
   "chTitle": "第二章 微观：有管子和没管子",
   "why": "有管子和没管子：外分泌腺有导管、内分泌腺把产物直接递进血里"
  },
  {
   "doc": "doc-anat-20",
   "ch": "c03",
   "chTitle": "第三章 微观：挂在脑子下面的那颗豌豆",
   "why": "挂在脑子下面的那颗豌豆：垂体位置、分部与垂体门脉系统"
  },
  {
   "doc": "doc-anat-20",
   "ch": "c04",
   "chTitle": "插页：内分泌腺速查",
   "why": "内分泌腺速查：甲状腺、甲状旁腺、肾上腺、胰岛、松果体、胸腺的位置与产物"
  },
  {
   "doc": "doc-anat-20",
   "ch": "c10",
   "chTitle": "第九章 一根轴",
   "why": "一根轴：下丘脑—垂体—靶腺，形态上是“挂”和“连”，功能上是一整条反馈"
  }
 ],
 "第七章脉管系统": [
  {
   "doc": "doc-anat-12",
   "ch": "c02",
   "chTitle": "第二章 微观：一颗泵",
   "why": "一颗泵：心的位置、心尖在第 5 肋间、心包两层与心包腔"
  },
  {
   "doc": "doc-anat-12",
   "ch": "c03",
   "chTitle": "第三章 微观：四个房间，四道门",
   "why": "四个房间、四道门：四腔四瓣、卵圆窝，血流只能单向"
  },
  {
   "doc": "doc-anat-12",
   "ch": "c04",
   "chTitle": "插页：心脏的说明书",
   "why": "心脏的说明书：冠脉两支、传导系统四级、四个听诊区"
  },
  {
   "doc": "doc-anat-13",
   "ch": "c02",
   "chTitle": "第二章 微观：一条主干",
   "why": "一条主干：主动脉的分段与主要分支，从升主动脉一路到腹主动脉"
  },
  {
   "doc": "doc-anat-13",
   "ch": "c03",
   "chTitle": "第三章 微观：五条摸得到的线",
   "why": "五条摸得到的线：桡、肱、股、足背、颈总——脉搏能摸到的那几处"
  },
  {
   "doc": "doc-anat-13",
   "ch": "c04",
   "chTitle": "插页：动脉的说明书",
   "why": "动脉的说明书：体表投影、压迫止血点、动脉粥样硬化的好发处"
  },
  {
   "doc": "doc-anat-14",
   "ch": "c02",
   "chTitle": "第二章 微观：两条河",
   "why": "两条河：体循环与肺循环，静脉为什么有瓣、动脉没有"
  },
  {
   "doc": "doc-anat-14",
   "ch": "c03",
   "chTitle": "第三章 微观：三个“关”",
   "why": "三个“关”：静脉瓣、肌泵、胸腔负压，血靠这三样往回流"
  }
 ],
 "第八章感觉器": [
  {
   "doc": "doc-anat-15",
   "ch": "c02",
   "chTitle": "第二章 微观：三层楼",
   "why": "三层楼：外耳—中耳—内耳，以及眼球壁三层（纤维膜、血管膜、视网膜）"
  },
  {
   "doc": "doc-anat-15",
   "ch": "c03",
   "chTitle": "第三章 微观：三个圈和一个螺旋",
   "why": "三个圈和一个螺旋：半规管、前庭、耳蜗，骨迷路与膜迷路"
  },
  {
   "doc": "doc-anat-15",
   "ch": "c04",
   "chTitle": "插页：内耳使用说明书",
   "why": "内耳使用说明书：螺旋器、位觉斑、壶腹嵴各自接什么信号"
  },
  {
   "doc": "doc-anat-15",
   "ch": "c10",
   "chTitle": "第九章 眼睛替她追",
   "why": "眼睛替她追：视器与七块眼球外肌，六个眼位怎么配出来"
  }
 ],
 "第九章神经系统": [
  {
   "doc": "doc-anat-05",
   "ch": "c02",
   "chTitle": "第二章 微观：七层",
   "why": "七层：从皮肤到蛛网膜下腔，黄韧带与硬膜、蛛网膜、蛛网膜下腔逐层点"
  },
  {
   "doc": "doc-anat-16",
   "ch": "c02",
   "chTitle": "第二章 微观：一颗豆腐",
   "why": "一颗豆腐：脑的形态、三笔账（重量、沟回、分区）"
  },
  {
   "doc": "doc-anat-16",
   "ch": "c03",
   "chTitle": "第三章 微观：三条沟，五块地",
   "why": "三条沟、五块地：大脑分叶与主要沟回，功能区各占哪块地"
  },
  {
   "doc": "doc-anat-16",
   "ch": "c04",
   "chTitle": "插页：一张脑的“土地登记表”",
   "why": "一张脑的“土地登记表”：皮质功能定位一页速查"
  },
  {
   "doc": "doc-anat-17",
   "ch": "c02",
   "chTitle": "第二章 微观：两条路",
   "why": "两条路：感觉上行、运动下行，两级神经元与交叉在哪一级"
  },
  {
   "doc": "doc-anat-17",
   "ch": "c03",
   "chTitle": "第三章 微观：上行那条路",
   "why": "上行那条路：薄束楔束—内侧丘系—丘脑—皮质，每一步换元"
  },
  {
   "doc": "doc-anat-17",
   "ch": "c04",
   "chTitle": "插页：两条路的换乘表",
   "why": "两条路的换乘表：偏瘫、偏身感觉障碍的“断点”对照"
  },
  {
   "doc": "doc-anat-18a",
   "ch": "c02",
   "chTitle": "第二章 微观：十二对，十二条线",
   "why": "十二对、十二条线：脑神经的顺序、性质与出颅孔"
  },
  {
   "doc": "doc-anat-18a",
   "ch": "c04",
   "chTitle": "插页：十二对速查卡",
   "why": "十二对速查卡：哪一对管运动、哪一对管感觉、哪一对“混合”"
  },
  {
   "doc": "doc-anat-18b",
   "ch": "c02",
   "chTitle": "第二章 微观：三十一对，四条出路",
   "why": "三十一对、四条出路：脊神经的构成与四大丛"
  },
  {
   "doc": "doc-anat-18b",
   "ch": "c03",
   "chTitle": "第三章 微观：四个岔路口",
   "why": "四个岔路口：颈、臂、腰、骶丛，各自的分支与支配"
  },
  {
   "doc": "doc-anat-19",
   "ch": "c02",
   "chTitle": "第二章 微观：三层",
   "why": "三层：硬脑膜、蛛网膜、软脑膜，以及硬膜外、硬膜下、蛛网膜下腔"
  },
  {
   "doc": "doc-anat-19",
   "ch": "c03",
   "chTitle": "第三章 微观：一间房，四个门",
   "why": "一间房、四个门：四个脑室与室间孔，脑脊液从哪儿出发"
  },
  {
   "doc": "doc-anat-19",
   "ch": "c04",
   "chTitle": "插页：那口水的行程",
   "why": "那口水的行程：侧脑室—第三脑室—第四脑室—蛛网膜下腔—上矢状窦"
  },
  {
   "doc": "doc-anat-21",
   "ch": "c02",
   "chTitle": "第二章 微观：二十天",
   "why": "二十天：神经管闭合、脑泡分化，三斤与一百四十亿是怎么来的"
  }
 ],
 "第十章腹膜": [
  {
   "doc": "doc-anat-11",
   "ch": "c02",
   "chTitle": "第二章 微观：一个翻过来的口袋",
   "why": "一个翻过来的口袋：腹膜腔是“腔”不是“腹腔”，男的女的闭合不一样"
  },
  {
   "doc": "doc-anat-11",
   "ch": "c03",
   "chTitle": "第三章 微观：围裙、窗、系膜",
   "why": "围裙、窗、系膜：大网膜、网膜孔、小肠系膜根，内位/间位/外位怎么分"
  },
  {
   "doc": "doc-anat-11",
   "ch": "c04",
   "chTitle": "插页：腹膜的说明书",
   "why": "腹膜的说明书：小网膜、肝十二指肠韧带三件宝物、网膜囊"
  },
  {
   "doc": "doc-anat-11",
   "ch": "c09",
   "chTitle": "第八章 【那个名字】：围裙",
   "why": "三个陷凹：肝肾隐窝、直肠膀胱陷凹、直肠子宫陷凹，谁是最低点"
  }
 ],
 "第一章细菌的形态与结构": [
  {
   "doc": "doc-mic-02",
   "ch": "c03",
   "chTitle": "第三章 微观：为什么杀不死",
   "why": "一个不动的球杆状杆菌：荚膜黏得住、没有鞭毛所以不会动，G－外膜与 LPS 决定了它为什么难杀"
  },
  {
   "doc": "doc-mic-03",
   "ch": "c02",
   "chTitle": "第二章 微观：一个等了很多年的芽胞",
   "why": "等了几年、几十年的那个芽胞：芽胞的结构（核心、皮层、芽胞壳）与它为什么耐热耐消毒"
  },
  {
   "doc": "doc-mic-05",
   "ch": "c02",
   "chTitle": "第二章 微观：一个细菌的装备清单",
   "why": "一个细菌的装备清单：鞭毛、荚膜、外膜、铁载体，一件一件对上结构图"
  }
 ],
 "第三章消毒灭菌与病原微生物实验室生物安全": [
  {
   "doc": "doc-mic-02",
   "ch": "c07",
   "chTitle": "第七章 隔离的代价",
   "why": "隔离的代价：为什么“擦一遍门把手”这种小事，在 ICU 里要算进院感防控的账本"
  },
  {
   "doc": "doc-mic-03",
   "ch": "c02",
   "chTitle": "第二章 微观：一个等了很多年的芽胞",
   "why": "芽胞怎么杀：湿热高压蒸汽为什么是唯一可靠的路，煮沸与酒精为什么不够"
  }
 ],
 "第六章细菌的耐药性": [
  {
   "doc": "doc-mic-02",
   "ch": "c06",
   "chTitle": "第六章 那十四天",
   "why": "那十四天：碳青霉烯耐药鲍曼不动杆菌（CRAB）还剩哪几条路，为什么老药要重新捡回来"
  },
  {
   "doc": "doc-mic-04",
   "ch": "c11",
   "chTitle": "第十二章 结局：那扇窗",
   "why": "五条规矩和十八个月：MDR-TB 的耐药机制与“不能只靠一种药”的联合化疗逻辑"
  }
 ],
 "第七章细菌的感染与免疫": [
  {
   "doc": "doc-mic-05",
   "ch": "c03",
   "chTitle": "第三章 微观：一座城",
   "why": "一座城：生物被膜的四步（黏附—聚集—成熟—播散），为什么抗生素进不去"
  },
  {
   "doc": "doc-mic-06",
   "ch": "c07",
   "chTitle": "第七章 微观：那两个基因",
   "why": "那两个基因：cagA 与 vacA，黏附、注入、空泡化，一条完整的定植与损伤链"
  }
 ],
 "第八章细菌感染的检查方法与防治原则": [
  {
   "doc": "doc-mic-03",
   "ch": "c10",
   "chTitle": "第十章 诊断：七十秒",
   "why": "七十秒：破伤风的临床诊断为什么不靠培养，靠的是伤口史加牙关紧闭"
  },
  {
   "doc": "doc-mic-03",
   "ch": "c11",
   "chTitle": "第十一章 治疗：三件事，和一件做不到的事",
   "why": "三件事和一件做不到的事：抗毒素中和游离毒素、类毒素主动免疫、清创去厌氧环境"
  },
  {
   "doc": "doc-mic-04",
   "ch": "c10",
   "chTitle": "第十一章 治疗：五条规矩，和十八个月",
   "why": "一句问话和三份痰：涂片抗酸染色、固体培养四到八周、分子检测为什么改变节奏"
  }
 ],
 "第十一章弧菌属": [
  {
   "doc": "doc-mic-05",
   "ch": "c02",
   "chTitle": "第二章 微观：一个细菌的装备清单",
   "why": "创伤弧菌的装备清单：荚膜、溶细胞素、铁获取——为什么肝病患者一口海水就致命"
  },
  {
   "doc": "doc-mic-05",
   "ch": "c03",
   "chTitle": "第三章 微观：一座城",
   "why": "一座城：坏死性筋膜炎的组织学现场，细菌沿筋膜面推进而不是沿血管走"
  },
  {
   "doc": "doc-mic-05",
   "ch": "c11",
   "chTitle": "第十一章 治疗：四根柱子，和一根断掉的",
   "why": "一只脚要回答的四个问题：海洋暴露史、伤口与全身症状的进度、培养与药敏"
  }
 ],
 "第十二章螺杆菌属和弯曲菌属": [
  {
   "doc": "doc-mic-06",
   "ch": "c03",
   "chTitle": "第三章 微观：一棵会造雾的草",
   "why": "一棵会造雾的草：尿素酶把尿素拆成氨，在自己周围圈出一片不酸的雾——弯曲、多鞭毛、微需氧"
  },
  {
   "doc": "doc-mic-06",
   "ch": "c08",
   "chTitle": "第八章 十四天",
   "why": "十四天：铋剂四联的四种药各管什么，为什么复查要在停药四周后"
  },
  {
   "doc": "doc-mic-06",
   "ch": "c09",
   "chTitle": "第九章 那张桌子",
   "why": "那张桌子：口—口与共餐传播、家庭内聚集，为什么“全家一起治”是有争议但有效的选择"
  }
 ],
 "第十三章厌氧性细菌": [
  {
   "doc": "doc-mic-03",
   "ch": "c03",
   "chTitle": "第三章 微观：那趟逆行的旅程",
   "why": "那趟逆行的旅程：破伤风痉挛毒素从运动神经末梢逆行到脊髓，每小时三到十三毫米"
  },
  {
   "doc": "doc-mic-03",
   "ch": "c04",
   "chTitle": "第四章 微观：为什么先紧的是嘴",
   "why": "为什么先紧的是嘴：毒素切断的是抑制性中间神经元，“刹车”先坏，牙关先锁"
  },
  {
   "doc": "doc-mic-12",
   "ch": "c05",
   "chTitle": "第六章 假膜",
   "why": "假膜：艰难梭菌的两把毒力工具（毒素 A 与 B），为什么它只在菌群被清空之后才发作"
  }
 ],
 "第十四章分枝杆菌属": [
  {
   "doc": "doc-mic-04",
   "ch": "c02",
   "chTitle": "第二章 微观：那个不会跑的东西",
   "why": "那个不会跑的东西：分枝杆菌的蜡质细胞壁、抗酸染色阳性、为什么“不会跑”却极难杀"
  },
  {
   "doc": "doc-mic-04",
   "ch": "c03",
   "chTitle": "第三章 微观：一场打了三个月的围城",
   "why": "一场打了三个月的围城：结核肉芽肿的形成与干酪样坏死，迟发型超敏反应的两面"
  },
  {
   "doc": "doc-mic-04",
   "ch": "c04",
   "chTitle": "第四章 微观：六个月，和一把筛子",
   "why": "六个月和一把筛子：异烟肼、利福平、吡嗪酰胺、乙胺丁醇各打哪一段，为什么必须联合长程"
  }
 ],
 "第二十二章其他细菌": [
  {
   "doc": "doc-mic-02",
   "ch": "c03",
   "chTitle": "第三章 微观：为什么杀不死",
   "why": "为什么杀不死：鲍曼不动杆菌的干燥耐受、外膜低通透性与多重外排泵"
  },
  {
   "doc": "doc-mic-02",
   "ch": "c04",
   "chTitle": "第四章 那个门把手",
   "why": "门把手上的三天：环境存活、污染源与“定植的人”，院内传播链的三道门"
  },
  {
   "doc": "doc-mic-02",
   "ch": "c05",
   "chTitle": "第五章 周阿姨的手",
   "why": "周阿姨的手：接触传播与手卫生五个时刻，为什么“没洗的那一次”决定了一条链"
  }
 ],
 "第二十三章病毒的基本性状": [
  {
   "doc": "doc-mic-08",
   "ch": "c03",
   "chTitle": "第三章 微观：一个没有外衣的球",
   "why": "一个没有外衣的球：无包膜病毒的二十面体衣壳、为什么它更耐环境、为什么疫苗做成 VLP"
  }
 ],
 "第二十四章病毒的感染与免疫": [
  {
   "doc": "doc-mic-08",
   "ch": "c06",
   "chTitle": "第六章 看不见的那一半",
   "why": "看不见的那一半：HPV 的免疫逃逸与持续感染，为什么“清不掉”才是癌变的起点"
  },
  {
   "doc": "doc-mic-11",
   "ch": "c07",
   "chTitle": "第七章 微观：那个粉红色的东西",
   "why": "那个粉红色的东西：内基小体与狂犬病的病理，病毒沿神经上行而免疫来不及"
  }
 ],
 "第二十五章病毒感染的检查方法与防治原则": [
  {
   "doc": "doc-mic-10",
   "ch": "c02",
   "chTitle": "第二章 那张化验单",
   "why": "那张化验单：乙肝五项每一项对应什么，窗口期为什么会出现“表面抗原阴性”"
  },
  {
   "doc": "doc-mic-10",
   "ch": "c09",
   "chTitle": "第九章 为什么不能靠问",
   "why": "为什么不能靠问：血源性病原体的筛查策略与职业暴露后的处置顺序"
  },
  {
   "doc": "doc-mic-01",
   "ch": "c08",
   "chTitle": "第八章 一年前的那次会议",
   "why": "一年前的那次会议：疫苗株为什么每年二月定、为什么必须提前七个月下注"
  }
 ],
 "第二十六章呼吸道病毒": [
  {
   "doc": "doc-mic-01",
   "ch": "c02",
   "chTitle": "第二章 三十天后",
   "why": "三十天后：流感样病例、咽拭子核酸、H3N2 这一季为什么重"
  },
  {
   "doc": "doc-mic-01",
   "ch": "c03",
   "chTitle": "第三章 微观：八段",
   "why": "微观：八段：正黏病毒的八个节段、HA 与 NA 的刺突比例、M2 为什么是老药的靶点"
  },
  {
   "doc": "doc-mic-01",
   "ch": "c04",
   "chTitle": "第四章 那把钥匙，和那把剪刀",
   "why": "那把钥匙和那把剪刀：HA0 裂解决定组织特异性、SA-α-2,6 与 SA-α-2,3 的分布差"
  },
  {
   "doc": "doc-mic-01",
   "ch": "c05",
   "chTitle": "第五章 漂移与转换",
   "why": "漂移与转换：点突变累积的量变与基因重排的质变，猪为什么是混合器"
  },
  {
   "doc": "doc-mic-01",
   "ch": "c10",
   "chTitle": "第十章 三十天里的两个人",
   "why": "三十天里的两个人：重症高危人群、肺炎型流感、疫苗降低的是住院与死亡而不是感染"
  }
 ],
 "第二十九章肝炎病毒": [
  {
   "doc": "doc-mic-10",
   "ch": "c03",
   "chTitle": "第三章 微观：一滴血里有多少",
   "why": "一滴血里有多少：HBV 的 Dane 颗粒、部分双链 DNA 与 cccDNA，为什么它清不掉"
  },
  {
   "doc": "doc-mic-10",
   "ch": "c04",
   "chTitle": "第四章 那 28 天",
   "why": "那 28 天：潜伏期与窗口期，为什么“针扎当天查不出来”"
  },
  {
   "doc": "doc-mic-10",
   "ch": "c06",
   "chTitle": "第六章 微观：它是怎么进来的",
   "why": "它是怎么进来的：血液、母婴、性三条路，以及“微量血”就够的剂量门槛"
  },
  {
   "doc": "doc-mic-10",
   "ch": "c07",
   "chTitle": "第七章 六个月",
   "why": "六个月：急性转慢性的时间界值，免疫耐受、免疫清除、低复制三期"
  },
  {
   "doc": "doc-mic-10",
   "ch": "c08",
   "chTitle": "第八章 那个病人",
   "why": "那个病人：抗病毒指征与随访节奏，为什么不是“查出来就吃药”"
  }
 ],
 "第三十二章疱疹病毒": [
  {
   "doc": "doc-mic-09",
   "ch": "c03",
   "chTitle": "第三章 微观：一个只带三件行李的旅客",
   "why": "一个只带三件行李的旅客：HSV 的三层结构、潜伏在神经节、只带一套“最小行李”"
  },
  {
   "doc": "doc-mic-09",
   "ch": "c04",
   "chTitle": "第四章 六十年后，那扇门开了",
   "why": "六十年后那扇门开了：再激活的诱因与“沿神经节段分布”的皮疹"
  },
  {
   "doc": "doc-mic-09",
   "ch": "c07",
   "chTitle": "第七章 微观：被烧过的那条线",
   "why": "被烧过的那条线：带状疱疹后神经痛的机制，为什么疹好了疼不走"
  },
  {
   "doc": "doc-mic-09",
   "ch": "c09",
   "chTitle": "第九章 那些药",
   "why": "那些药：阿昔洛韦为什么只对复制中的病毒有效，为什么越早越好"
  }
 ],
 "第三十四章其他病毒": [
  {
   "doc": "doc-mic-08",
   "ch": "c03",
   "chTitle": "第三章 微观：一个没有外衣的球",
   "why": "一个没有外衣的球：HPV 的无包膜二十面体、L1 衣壳蛋白与 VLP 疫苗的原理"
  },
  {
   "doc": "doc-mic-08",
   "ch": "c04",
   "chTitle": "第四章 那两个基因",
   "why": "那两个基因：E6 降解 p53、E7 失活 Rb，从感染到宫颈上皮内瘤变"
  },
  {
   "doc": "doc-mic-08",
   "ch": "c09",
   "chTitle": "第九章 三道防线",
   "why": "三道防线：疫苗、筛查、治疗，九价疫苗覆盖型别与“打之前不必查”"
  },
  {
   "doc": "doc-mic-11",
   "ch": "c03",
   "chTitle": "第三章 微观：一趟只往一个方向开的车",
   "why": "一趟只往一个方向开的车：狂犬病毒嗜神经、沿轴突向心性移动、不进血"
  },
  {
   "doc": "doc-mic-11",
   "ch": "c05",
   "chTitle": "第五章 三十九天",
   "why": "三十九天：潜伏期的长短由伤口部位与病毒量决定，为什么暴露后处置要抢时间"
  }
 ],
 "第三十六章真菌学总论": [
  {
   "doc": "doc-mic-07",
   "ch": "c09",
   "chTitle": "第九章 那口霉味",
   "why": "那口霉味：真菌的需氧、喜湿、喜温生长条件，孢子从哪里来、往哪里去"
  }
 ],
 "第三十七章主要病原性真菌": [
  {
   "doc": "doc-mic-07",
   "ch": "c03",
   "chTitle": "第三章 微观：一根会分叉的丝",
   "why": "一根会分叉的丝：曲霉的形态（分生孢子头、45 度分支的菌丝），为什么能在空洞里长成一团"
  },
  {
   "doc": "doc-mic-07",
   "ch": "c05",
   "chTitle": "第五章 微观：一个穿斗篷的圆",
   "why": "一个穿斗篷的圆：隐球菌的厚荚膜、墨汁负染与抗原检测，为什么它进的是脑"
  },
  {
   "doc": "doc-mic-07",
   "ch": "c08",
   "chTitle": "第八章 那两套药",
   "why": "那两套药：两性霉素 B 与伏立康唑各打谁，为什么疗程按月算"
  }
 ],
 "第三十八章人体微生物群的构成和功能": [
  {
   "doc": "doc-mic-12",
   "ch": "c04",
   "chTitle": "第四章 那座城被拆了",
   "why": "那座城被拆了：一天抗生素之后菌群的三层损失，定植抵抗为什么先塌"
  },
  {
   "doc": "doc-mic-12",
   "ch": "c10",
   "chTitle": "第十一章 一年",
   "why": "第十一章 一年：菌群的恢复为什么不是“原样长回来”，而是换了一套更耐药的居民"
  }
 ],
 "第三十九章人体微生物群与疾病": [
  {
   "doc": "doc-mic-12",
   "ch": "c03",
   "chTitle": "第三章 微观：那个时间胶囊",
   "why": "那个时间胶囊：菌群与宿主的三条交易（发酵、免疫训练、胆汁酸代谢）"
  },
  {
   "doc": "doc-mic-12",
   "ch": "c05",
   "chTitle": "第六章 假膜",
   "why": "假膜：假膜性肠炎的现场与诊断，毒素检测为什么比培养更重要"
  },
  {
   "doc": "doc-mic-12",
   "ch": "c08",
   "chTitle": "第九章 一勺",
   "why": "一勺：粪菌移植的适应证、路径与为什么它比抗生素更“治本”"
  }
 ],
 "第二章细胞的基本功能": [
  {
   "doc": "doc-phy-02",
   "ch": "c02",
   "chTitle": "第二章 微观：一个神经元在想什么",
   "why": "一个神经元在想什么：−70 mV 的静息电位、Na⁺/K⁺ 的跨膜梯度、动作电位的“全或无”"
  },
  {
   "doc": "doc-phy-02",
   "ch": "c03",
   "chTitle": "第三章 微观：那两个开关",
   "why": "那两个开关：钠进来是“来”、氯进来是“停”，EPSP/IPSP 的代数相加，不是五五开"
  },
  {
   "doc": "doc-phy-02",
   "ch": "c04",
   "chTitle": "第四章 微观：短路",
   "why": "短路：一群神经元同时放电的“同步化”，雪崩怎么在一秒内铺满一片皮层"
  },
  {
   "doc": "doc-phy-06",
   "ch": "c02",
   "chTitle": "第二章 微观：那块电池",
   "why": "那块电池：骨骼肌细胞 −90 mV 的静息电位，到阈电位 −55 mV 的那 35 mV 距离"
  },
  {
   "doc": "doc-phy-06",
   "ch": "c03",
   "chTitle": "第三章 微观：电池为什么会变“太负”",
   "why": "电池为什么会变“太负”：低钾时静息电位更负、离阈电位更远，人醒着却动不了"
  },
  {
   "doc": "doc-phy-06",
   "ch": "c05",
   "chTitle": "第五章 微观：那台泵",
   "why": "那台泵：Na⁺-K⁺-ATP 酶每转一圈搬 3 个钠出去、2 个钾进来，电生性泵的贡献"
  },
  {
   "doc": "doc-phy-06",
   "ch": "c13",
   "chTitle": "第十三章 复盘：那道 35 毫伏的坎",
   "why": "那道 35 毫伏的坎：兴奋性=阈电位与静息电位之差，低钾为什么让距离变远"
  }
 ],
 "第三章血液": [
  {
   "doc": "doc-phy-14",
   "ch": "c02",
   "chTitle": "第二章 微观：止血的三步",
   "why": "止血的三步：血管收缩、血小板栓、血液凝固，三步各自缺一步会怎样"
  },
  {
   "doc": "doc-phy-14",
   "ch": "c03",
   "chTitle": "第三章 微观：那条瀑布",
   "why": "那条瀑布：内源与外源两条途径、共同途径，因子一个唤醒下一个"
  },
  {
   "doc": "doc-phy-14",
   "ch": "c04",
   "chTitle": "第四章 微观：加速器坏了",
   "why": "加速器坏了：因子Ⅷ不生产原料只负责加速，缺它凝得慢而不凝不了"
  },
  {
   "doc": "doc-phy-14",
   "ch": "c05",
   "chTitle": "第五章 微观：为什么查 APTT，不查 PT",
   "why": "为什么查 APTT、不查 PT：内源途径缺因子时 APTT 延长，PT 正常"
  },
  {
   "doc": "doc-phy-14",
   "ch": "c11",
   "chTitle": "第十一章 诊断：三种出血，三个方向",
   "why": "三种出血、三个方向：皮肤黏膜渗血、关节腔出血、深部血肿各指向哪一段"
  }
 ],
 "第四章血液循环": [
  {
   "doc": "doc-phy-03",
   "ch": "c02",
   "chTitle": "第二章 微观：一根电线",
   "why": "一根电线：心室肌细胞的动作电位五个时相，0 期钠内流、2 期平台钙内流"
  },
  {
   "doc": "doc-phy-03",
   "ch": "c03",
   "chTitle": "第三章 微观：谁在打拍子",
   "why": "谁在打拍子：窦房结的自律性、慢反应细胞、传导顺序与房室延搁"
  },
  {
   "doc": "doc-phy-03",
   "ch": "c05",
   "chTitle": "第五章 微观：心脏为什么不能一直抽",
   "why": "心脏为什么不能一直抽：平台期与有效不应期，心肌不会发生强收缩"
  },
  {
   "doc": "doc-phy-03",
   "ch": "c06",
   "chTitle": "第六章 微观剧场：一张纸上的一个心动周期",
   "why": "一张纸上的一个心动周期：等容收缩、射血、等容舒张、充盈，压力和容积两条线"
  },
  {
   "doc": "doc-phy-03",
   "ch": "c07",
   "chTitle": "第七章 微观：那台泵的四个旋钮",
   "why": "那台泵的四个旋钮：前负荷、后负荷、收缩能力、心率，四个变量各拨动每搏量与心输出量"
  },
  {
   "doc": "doc-phy-09",
   "ch": "c02",
   "chTitle": "第二章 微观：那条曲线",
   "why": "那条曲线：Frank-Starling 定律，心肌纤维拉长→收缩力增强，以及衰竭心脏曲线变平"
  },
  {
   "doc": "doc-phy-09",
   "ch": "c03",
   "chTitle": "第三章 微观：身体的自救，如何变成自毁",
   "why": "自救怎么变成自毁：交感激活、水钠潴留、心室重构，代偿机制反过来加重心衰"
  },
  {
   "doc": "doc-phy-09",
   "ch": "c10",
   "chTitle": "第十章 治疗：四根柱子，一个盒子",
   "why": "四根柱子、一个盒子：利尿、扩血管、抑制 RAAS、β 阻滞剂各打在循环的哪一段"
  },
  {
   "doc": "doc-phy-13",
   "ch": "c02",
   "chTitle": "第二章 微观：那片比头发还细的网",
   "why": "那片比头发还细的网：微循环的三条通路，全身血只有二十分之一在那里"
  },
  {
   "doc": "doc-phy-13",
   "ch": "c03",
   "chTitle": "第三章 微观：三次关门",
   "why": "三次关门：休克时微循环的痉挛期、扩张期、衰竭期，血液淤在网里"
  },
  {
   "doc": "doc-phy-13",
   "ch": "c05",
   "chTitle": "第五章 微观：为什么血压是最后一个掉下来的",
   "why": "为什么血压是最后一个掉下来的：压力感受性反射、交感与 RAAS 的代偿顺序"
  }
 ],
 "第五章呼吸": [
  {
   "doc": "doc-phy-01",
   "ch": "c02",
   "chTitle": "第二章 微观：一根被堵、又被撑的管子",
   "why": "一根被堵、又被撑的管子：气道阻力与半径的四次方成反比，慢支变窄、肺气肿失去弹性回缩力"
  },
  {
   "doc": "doc-phy-01",
   "ch": "c03",
   "chTitle": "第三章 微观：V 和 Q 的错配",
   "why": "V 和 Q 的错配：通气/血流比值 0.84 的意义，两种错配为什么低氧难纠而 CO₂ 相对好纠"
  },
  {
   "doc": "doc-phy-01",
   "ch": "c09",
   "chTitle": "第九章 诊断：一口气的分数",
   "why": "一口气的分数：肺功能 FEV1/FVC、GOLD 分级，一秒率怎么读出阻塞"
  },
  {
   "doc": "doc-phy-01",
   "ch": "c10",
   "chTitle": "第十章 治疗：从吸氧到插管",
   "why": "从吸氧到插管：Ⅱ 型呼衰为什么低流量吸氧，无创通气与有创通气的分界"
  }
 ],
 "第六章消化和吸收": [
  {
   "doc": "doc-phy-04",
   "ch": "c02",
   "chTitle": "第二章 微观：三百万倍",
   "why": "三百万倍：胃壁细胞把 H⁺ 浓到血浆的三百万倍，pH 1 与 7.4 之间那道差"
  },
  {
   "doc": "doc-phy-04",
   "ch": "c03",
   "chTitle": "第三章 微观：三把钥匙，一把锁",
   "why": "三把钥匙、一把锁：胃泌素、组胺、乙酰胆碱三条通路汇到同一个质子泵"
  },
  {
   "doc": "doc-phy-04",
   "ch": "c05",
   "chTitle": "第五章 微观：为什么“饿的时候最疼”",
   "why": "为什么“饿的时候最疼”：空腹时胃酸没有食物缓冲，直接浇在溃疡面上"
  }
 ],
 "第七章能量代谢与体温": [
  {
   "doc": "doc-phy-05",
   "ch": "c02",
   "chTitle": "第二章 微观：一台 37 度的恒温器",
   "why": "一台 37 度的恒温器：下丘脑调定点、产热（基础代谢+肌肉活动）与散热（辐射、传导、对流、蒸发）"
  },
  {
   "doc": "doc-phy-05",
   "ch": "c03",
   "chTitle": "第四章 微观剧场：黄金三十分钟",
   "why": "黄金三十分钟：环境温度超过皮肤温度后只剩蒸发，湿度高时散热崩掉，热射病"
  },
  {
   "doc": "doc-phy-07",
   "ch": "c02",
   "chTitle": "第二章 微观：三组数字",
   "why": "三组数字：糖 17.2、脂肪 39.8 kJ/g 的热价，氧热价 21.1 与 19.6，呼吸商怎么算"
  },
  {
   "doc": "doc-phy-07",
   "ch": "c03",
   "chTitle": "第三章 微观：那个“每分钟”的数字",
   "why": "那个“每分钟”的数字：基础代谢率与体表面积、甲状腺激素的关系"
  }
 ],
 "第八章尿的生成和排出": [
  {
   "doc": "doc-phy-10",
   "ch": "c02",
   "chTitle": "第二章 微观：那座盐山",
   "why": "那座盐山：髓质渗透压梯度从皮质 300 堆到内髓 1200，逆流倍增怎么建起来"
  },
  {
   "doc": "doc-phy-10",
   "ch": "c03",
   "chTitle": "第三章 微观：一个信号，和一条水渠",
   "why": "一个信号、一条水渠：ADH 与集合管 AQP2，闸门开则尿少、不开则尿如水"
  },
  {
   "doc": "doc-phy-10",
   "ch": "c04",
   "chTitle": "第四章 微观：渴，是第三套系统",
   "why": "渴，是第三套系统：血浆渗透压升高→渴觉中枢，与 ADH 分工"
  },
  {
   "doc": "doc-phy-11",
   "ch": "c02",
   "chTitle": "第二章 微观：盐在身体里，怎么走",
   "why": "盐在身体里怎么走：每天滤出 25000 mmol 钠，只排出 100～200，99% 被收回去"
  },
  {
   "doc": "doc-phy-11",
   "ch": "c03",
   "chTitle": "第三章 微观：那个“回收站”",
   "why": "那个“回收站”：醛固酮作用于远曲小管与集合管，保钠排钾"
  },
  {
   "doc": "doc-phy-12",
   "ch": "c02",
   "chTitle": "第二章 微观：一个肾，是怎么用尽的",
   "why": "一个肾，是怎么用尽的：肾单位逐个死亡的过程，死到九成才需要机器"
  },
  {
   "doc": "doc-phy-12",
   "ch": "c04",
   "chTitle": "第四章 微观剧场：一次透析，四小时",
   "why": "一次透析、四小时：透析只做两件事——滤水、排毒，不代替内分泌功能"
  }
 ],
 "第十章神经系统的功能": [
  {
   "doc": "doc-phy-02",
   "ch": "c06",
   "chTitle": "第六章 微观剧场：那间脑电图室",
   "why": "那间脑电图室：α 波、睁眼抑制、闪光刺激与棘波，脑电是皮层电活动的总和"
  }
 ],
 "第十一章内分泌": [
  {
   "doc": "doc-phy-08",
   "ch": "c02",
   "chTitle": "第二章 微观：垂体的两根血管",
   "why": "垂体的两根血管：门脉系统与产后大出血时的低血压，垂体前叶为什么先死"
  },
  {
   "doc": "doc-phy-08",
   "ch": "c03",
   "chTitle": "第三章 微观：五条轴，一条断",
   "why": "五条轴、一条断：乳腺、卵巢、甲状腺、肾上腺、生长，垂体前叶功能减退的全貌"
  },
  {
   "doc": "doc-phy-08",
   "ch": "c09",
   "chTitle": "第九章 诊断：一张全低的单子",
   "why": "一张全低的单子：多种靶腺激素同时低、垂体激素也低，定位在垂体而不是靶腺"
  },
  {
   "doc": "doc-phy-07",
   "ch": "c04",
   "chTitle": "第四章 微观：那台泵，怎么被踩了油门",
   "why": "那台泵怎么被踩了油门：TSH 与甲状腺激素的负反馈，甲亢时轴被打乱"
  },
  {
   "doc": "doc-phy-07",
   "ch": "c10",
   "chTitle": "第十章 诊断：那三个数",
   "why": "那三个数：TT4、TT3、TSH 怎么读，原发性与中枢性甲亢的区别"
  },
  {
   "doc": "doc-phy-11",
   "ch": "c04",
   "chTitle": "第四章 微观：当“回收站”关门",
   "why": "当“回收站”关门：醛固酮瘤、肾素被抑制、低钾与高血压同现"
  }
 ],
 "第九章 创伤": [
  {
   "doc": "doc-sur-01",
   "ch": "c03",
   "why": "第三章 微观：那道门：那个词、两套规则、那个三十秒"
  },
  {
   "doc": "doc-sur-01",
   "ch": "c09",
   "why": "第八章 【三厘米】两个三厘米：第一个三厘米、第二个三厘米、差别在哪儿"
  },
  {
   "doc": "doc-sur-11",
   "ch": "c09",
   "why": "第九章 【三厘米】那一掌宽：一个距离、三个“三十分钟”、那个“一巴掌”"
  },
  {
   "doc": "doc-sur-28",
   "ch": "c14",
   "why": "第十一章 【三厘米】那个凹：那个位置、那个深、那个“三厘米”的距离"
  },
  {
   "doc": "doc-sur-33",
   "ch": "c14",
   "why": "第十章 【三厘米】那条带：一个位置、那些三、那句话"
  }
 ],
 "第四十章 阑尾疾病": [
  {
   "doc": "doc-sur-02",
   "ch": "c03",
   "why": "第三章 微观：那条盲管：一条挂在盲肠上的东西、一根没有备用的管子、为什么先疼在脐周"
  },
  {
   "doc": "doc-sur-02",
   "ch": "c10",
   "why": "第十章 【三厘米】：一个不写在书上的数字、为什么要三厘米、手法"
  }
 ],
 "第四十四章 胆道疾病": [
  {
   "doc": "doc-sur-03",
   "ch": "c02",
   "why": "第二章 微观：一个袋子和一条管子：那个袋子、那条管子、三岔口"
  },
  {
   "doc": "doc-sur-03",
   "ch": "c09",
   "why": "第九章 【三厘米】那个三角：三厘米见方、为什么不能“看一眼就夹”、三个确认"
  }
 ],
 "第三十五章 腹外疝": [
  {
   "doc": "doc-sur-04",
   "ch": "c03",
   "why": "第三章 微观：一条四厘米的通道：那个三角、七层、那条通道"
  },
  {
   "doc": "doc-sur-04",
   "ch": "c10",
   "why": "第十章 【三厘米】三个位置：第一个两厘米、第二个四厘米、第三个三厘米"
  }
 ],
 "第二十六章 乳房疾病": [
  {
   "doc": "doc-sur-05",
   "ch": "c03",
   "why": "第三章 微观：一棵树：那棵树、那层韧带、三条路"
  },
  {
   "doc": "doc-sur-05",
   "ch": "c09",
   "why": "第九章 【三厘米】那个边：一个边、三厘米的来处、为什么当场要看"
  }
 ],
 "第二十五章 颈部疾病": [
  {
   "doc": "doc-sur-06",
   "ch": "c03",
   "why": "第三章 微观：一只蝴蝶：那只蝴蝶、两根动脉、两条神经"
  },
  {
   "doc": "doc-sur-06",
   "ch": "c08",
   "why": "第八章 【三厘米】三个一厘米：第一个一厘米、第二个一厘米、第三个一厘米"
  },
  {
   "doc": "doc-sur-14",
   "ch": "c07",
   "why": "第七章 【三厘米】那八毫米：一个数字、一个危险、那个判断"
  }
 ],
 "第四十一章 结、直肠与肛管疾病": [
  {
   "doc": "doc-sur-07",
   "ch": "c03",
   "why": "第三章 微观：一根管子：一米五和十五、三段、一个信封"
  },
  {
   "doc": "doc-sur-07",
   "ch": "c09",
   "why": "第九章 【三厘米】那几厘米：一条竖线、三个数、那两毫米"
  }
 ],
 "第四十三章 门静脉高压症": [
  {
   "doc": "doc-sur-08",
   "ch": "c03",
   "why": "第三章 微观：一条河：那条河、那个压力、四个出口"
  },
  {
   "doc": "doc-sur-08",
   "ch": "c10",
   "why": "第十章 【三厘米】那七厘米：一个距离、三组血管、那道疤"
  }
 ],
 "第三十三章 主动脉疾病": [
  {
   "doc": "doc-sur-09",
   "ch": "c03",
   "why": "第三章 微观：一根水管：那根管子、那三层、什么叫动脉瘤"
  },
  {
   "doc": "doc-sur-09",
   "ch": "c10",
   "why": "第十章 【三厘米】那一点五厘米：一个门槛、第二个数、三个数"
  }
 ],
 "第三十四章 周围血管与淋巴疾病": [
  {
   "doc": "doc-sur-10",
   "ch": "c03",
   "why": "第三章 微观：一个塞子：那条路、为什么卡在分叉、那个塞子从哪来"
  },
  {
   "doc": "doc-sur-10",
   "ch": "c09",
   "why": "第九章 【三厘米】那一掌宽：那条分界、三个分界、那一掌宽的意义"
  }
 ],
 "第二章 外科无菌原则": [
  {
   "doc": "doc-sur-12",
   "ch": "c08",
   "why": "第八章 【三厘米】那三厘米：一个边距、那个四比一、那三厘米的“安全”"
  },
  {
   "doc": "doc-sur-15",
   "ch": "c05",
   "why": "第七章 【三厘米】那十五分钟：一个时限、那个数字、三个“十五”"
  },
  {
   "doc": "doc-sur-16",
   "ch": "c02",
   "why": "第二章 微观：一根腱：那条索、那个鞘、那个营养"
  },
  {
   "doc": "doc-sur-16",
   "ch": "c12",
   "why": "第十二章 【三厘米】针距与边距：两个数、那个“三厘米”、那个最坏的“三厘米”"
  },
  {
   "doc": "doc-sur-17",
   "ch": "c03",
   "why": "第三章 微观：一根管子四层：那四层、那句“浆膜对浆膜”、那个血"
  },
  {
   "doc": "doc-sur-17",
   "ch": "c13",
   "why": "第十三章 【三厘米】切缘：那三厘米、那个代价、那台台上的三厘米"
  },
  {
   "doc": "doc-sur-18",
   "ch": "c11",
   "why": "第十一章 【三厘米】侧孔：一个数字，三种用法、第一种：胸腔、第二种：腹腔"
  },
  {
   "doc": "doc-sur-19",
   "ch": "c03",
   "why": "第三章 微观：从里到外六层：那六层、那条“白线”、那个血与“神经”"
  },
  {
   "doc": "doc-sur-19",
   "ch": "c12",
   "why": "第十一章 【三厘米】那条白线：一个宽度、三厘米的意义、另一个三厘米"
  },
  {
   "doc": "doc-sur-20",
   "ch": "c12",
   "why": "第十一章 【三厘米】那个孔：三个尺寸、三厘米的疝、那“三个厘米”的距离"
  },
  {
   "doc": "doc-sur-21",
   "ch": "c13",
   "why": "第九章 【三厘米】三步之内：一个距离、三秒、三个时刻"
  }
 ],
 "第五十六章 肾上腺外科疾病": [
  {
   "doc": "doc-sur-13",
   "ch": "c02",
   "why": "第二章 微观：一个腺体：那个位置、左右不一样、三根动脉"
  },
  {
   "doc": "doc-sur-13",
   "ch": "c08",
   "why": "第八章 【三厘米】那六厘米：一个门槛、三个数、那根静脉"
  }
 ],
 "第十八章 围手术期处理": [
  {
   "doc": "doc-sur-22",
   "ch": "c13",
   "why": "第十一章 【三厘米】手放哪儿：一个动作、那“三厘米”的意思、那个“被忘记的”"
  },
  {
   "doc": "doc-sur-34",
   "ch": "c13",
   "why": "第八章 【三厘米】那根管：一个深、那个留、那句话"
  }
 ],
 "第一章 绪论": [
  {
   "doc": "doc-sur-23",
   "ch": "c13",
   "why": "第九章 【三厘米】够不够：那些“三厘米”、那个够、那个多"
  },
  {
   "doc": "doc-sur-35",
   "ch": "c13",
   "why": "第七章 【三厘米】最后一个“三厘米”：那个三、那个够、那句话"
  }
 ],
 "第三十六章 腹部损伤": [
  {
   "doc": "doc-sur-24",
   "ch": "c02",
   "why": "第二章 微观：一段肠子的三层：那个“管壁”、那个菌、那个“屏障”"
  },
  {
   "doc": "doc-sur-24",
   "ch": "c14",
   "why": "第十章 【三厘米】那块“分水岭”：那个“边缘”、那“三厘米”、那个“横缝”"
  }
 ],
 "第八章 外科感染": [
  {
   "doc": "doc-sur-25",
   "ch": "c14",
   "why": "第十一章 【三厘米】那根管子：那个“直径”、那“三厘米”、那“一根”的意义"
  }
 ],
 "第三十九章 小肠疾病": [
  {
   "doc": "doc-sur-26",
   "ch": "c11",
   "why": "第十一章 【三厘米】扩张的界：那三个数、那个“三厘米”、那句话"
  },
  {
   "doc": "doc-sur-31",
   "ch": "c15",
   "why": "第十一章 【三厘米】切到哪儿：那三厘米、第二个“三厘米”、那句话"
  }
 ],
 "第六十三章 下肢骨、关节损伤": [
  {
   "doc": "doc-sur-27",
   "ch": "c11",
   "why": "第八章 【三厘米】那个“三十”：两个数、为什么是“梯度”、那个“不能等”"
  }
 ],
 "第四十六章 脾疾病": [
  {
   "doc": "doc-sur-29",
   "ch": "c14",
   "why": "第十章 【三厘米】那个三：三厘米的血肿、三厘米的距离、第三个三"
  }
 ],
 "第十章 烧伤、冻伤与咬蜇伤": [
  {
   "doc": "doc-sur-30",
   "ch": "c14",
   "why": "第十一章 【三厘米】那层皮：三个厚度、那个“三厘米”、那个界"
  }
 ],
 "第四十七章 消化道大出血的诊断与外科处理原则": [
  {
   "doc": "doc-sur-32",
   "ch": "c14",
   "why": "第十一章 【三厘米】那两处贴：那“四厘米”、那个贴、那句话"
  }
 ],
 "第四十二章 肝疾病": [
  {
   "doc": "doc-sur-36",
   "ch": "c17",
   "why": "第十章 【三厘米】那条一厘米：那两个数、那句话"
  }
 ],
 "第四十五章 胰腺疾病": [
  {
   "doc": "doc-sur-37",
   "ch": "c11",
   "why": "第十一章 【三厘米】一毫米：那两个距离、那个一毫米、那三面"
  }
 ],
 "第三十章 食管疾病": [
  {
   "doc": "doc-sur-38",
   "ch": "c11",
   "why": "第十一章 【三厘米】那五到八厘米：那三把尺、那个“以上”、那个替代"
  }
 ],
 "第七十三章 骨肿瘤": [
  {
   "doc": "doc-sur-39",
   "ch": "c10",
   "why": "第十章 【三厘米】四把尺子：那四把、那个走法、那个替代"
  }
 ],
 "第五十五章 泌尿、男生殖系统肿瘤": [
  {
   "doc": "doc-sur-40",
   "ch": "c10",
   "why": "第十章 【三厘米】那一条边：那一条边、那个“假包膜”、那个小"
  },
  {
   "doc": "doc-sur-41",
   "ch": "c10",
   "why": "第十章 【三厘米】那个看不见的边：那把尺、那些阳性、那把表"
  }
 ],
 "第二十九章 肺疾病": [
  {
   "doc": "doc-sur-42",
   "ch": "c10",
   "why": "第十章 【三厘米】那两厘米：那几把尺、那两厘米、那两种量法"
  }
 ]
};

;
/* ==========================================================================
 * story-doc-v1.js —— 人文纪实（医学纪实录）渲染层 · 目录分离 + 正文按篇懒加载
 * 依赖：patch/story-doc-index.js（目录）、patch/doc/<course>/<id>.js（正文）
 * 钩子：覆盖 window.renderStories / window.renderStory，非 doc 系列回退旧实现
 * ========================================================================== */
(function () {
  if (typeof window === 'undefined') return;
  if (window.__DOC_STORY_V1__) return;
  window.__DOC_STORY_V1__ = true;

  var MAP = window.DOC_STORY_MAP = window.DOC_STORY_MAP || {};
  var LOADING = {};

  window.DOC_STORY_PUSH = function (s) {
    if (s && s.id) MAP[s.id] = s;
  };

  var KIND_NAME = {
    story: '叙事', micro: '机制', theater: '剧场', cast: '人物', psy: '心理',
    dx: '诊断', tx: '治疗', talk: '沟通', sum: '复盘', board: '白板',
    history: '医学史', checklist: '掌握清单', coda: '尾声', appendix: '附录',
    insert: '速查页', mm: '三毫米', name: '名字溯源'
  };
  var KIND_COLOR = {
    story: '#4E5969', micro: '#165DFF', theater: '#722ED1', cast: '#14C9C9', psy: '#F7BA1E',
    dx: '#00B42A', tx: '#F77234', talk: '#EB2F96', sum: '#86909C', board: '#722ED1',
    history: '#8D4EDA', checklist: '#F53F3F', coda: '#86909C', appendix: '#4E5969',
    insert: '#7B61FF', mm: '#00B42A', name: '#14C9C9'
  };

  function esc0(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function store0(k, v) { try { if (typeof store !== 'undefined') store.set(k, v); } catch (e) { } }
  function state0() { try { return STATE; } catch (e) { return null; } }
  function dataStories() {
    try { if (typeof DATA !== 'undefined' && DATA && DATA.stories) return DATA.stories; } catch (e) { }
    if (window.DATA && window.DATA.stories) return window.DATA.stories;
    return [];
  }

  function indexAll() { return window.DOC_INDEX || []; }
  function recOf(id) { var a = indexAll(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }

  /* ---------------- 知识点 ↔ 纪实 绑定表（A 方案：教材章级挂靠） ---------------- */
  function kpMap() { return window.DOC_KP_MAP || {}; }
  function kpOf(id) {
    try { if (typeof DATA !== 'undefined' && DATA && DATA.kp && DATA.kp[id]) return DATA.kp[id]; } catch (e) { }
    return null;
  }
  var __rev = null;
  function kpChMap() { return window.DOC_KP_CH || {}; }
  /* 反查索引：篇内章 → { 教材章名: {n: 该章 kp 条数, first: 第一条 kp id} } */
  function revIndex() {
    if (__rev) return __rev;
    var ch = kpChMap(), cnt = {}, first = {}, cntC = {}, firstC = {};
    try {
      if (typeof DATA !== 'undefined' && DATA && DATA.kp) {
        Object.keys(DATA.kp).forEach(function (id) {
          var k = DATA.kp[id] || {};
          var c = k.chapter;
          if (!c) return;
          cnt[c] = (cnt[c] || 0) + 1;
          if (!first[c]) first[c] = id;
          /* 同名章（“绪论”这类）跨课程会重名，按课程分开计数，避免把别的课的条数算进来 */
          var co = k.course || '';
          cntC[c] = cntC[c] || {};
          cntC[c][co] = (cntC[c][co] || 0) + 1;
          firstC[c] = firstC[c] || {};
          if (!firstC[c][co]) firstC[c][co] = id;
        });
      }
    } catch (e) { }
    var rev = {};
    Object.keys(ch).forEach(function (name) {
      (ch[name] || []).forEach(function (e) {
        var key = e.doc + '|' + e.ch;
        if (!rev[key]) rev[key] = {};
        if (!rev[key][name]) rev[key][name] = { n: cnt[name] || 0, first: first[name] || '', nC: cntC[name] || {}, fC: firstC[name] || {}, cname: name };
      });
    });
    __rev = rev;
    return rev;
  }
  /* 相关度：kp 标题里的词在 why 里出现了几次（只用来排序，不做筛选） */
  function relScore(title, why) {
    if (!title || !why) return 0;
    var t = String(title).replace(/[（）()、，,／/·\-—]/g, ''), w = String(why), s = 0;
    for (var i = 0; i < t.length - 1; i++) {
      var bi = t.substr(i, 2);
      if (w.indexOf(bi) >= 0) s++;
    }
    return s;
  }
  function chRefFoot(docId, chId) {
    var r = revIndex()[docId + '|' + chId];
    if (!r) return '';
    var rec = recOf(docId) || {};
    var co = rec.course || '';
    var keys = Object.keys(r);
    var chips = keys.map(function (name) {
      var o = r[name];
      var n = (o.nC && o.nC[co]) || o.n;
      var firstId = (o.fC && o.fC[co]) || o.first;
      var href = firstId ? ('#/kp/' + encodeURIComponent(firstId)) : ('#/course/' + encodeURIComponent(co || 'immunology'));
      return '<a class="doc-kpchip" href="' + href + '">' + esc0(name) + '<i>' + n + '</i></a>';
    });
    return '<div class="doc-kpref"><span class="doc-kpref-t">对应教材</span>' + chips.join('') + '</div>';
  }
  function storyRefFoot(docId) {
    var rev = revIndex(), agg = [];
    var rec = recOf(docId) || {};
    var co = rec.course || '';
    Object.keys(rev).forEach(function (key) {
      if (key.split('|')[0] !== docId) return;
      Object.keys(rev[key]).forEach(function (name) {
        var o = rev[key][name];
        var n = (o.nC && o.nC[co]) || o.n;
        var firstId = (o.fC && o.fC[co]) || o.first;
        var hit = null;
        for (var i = 0; i < agg.length; i++) if (agg[i].name === name) { hit = agg[i]; break; }
        if (!hit) { hit = { name: name, n: n, first: firstId, spots: 0 }; agg.push(hit); }
        hit.spots++;
      });
    });
    if (!agg.length) return '';
    return '<div class="doc-kpref"><span class="doc-kpref-t">这一篇覆盖的教材章</span>'
      + agg.map(function (o) {
        return '<a class="doc-kpchip" title="本篇有 ' + o.spots + ' 处场面" href="#/kp/' + encodeURIComponent(o.first) + '">' + esc0(o.name) + '<i>' + o.n + '</i></a>';
      }).join('') + '</div>';
  }

  function ensureDoc(id) {
    if (MAP[id]) return Promise.resolve(MAP[id]);
    if (LOADING[id]) return LOADING[id];
    var rec = recOf(id);
    if (!rec) return Promise.reject(new Error('未收录：' + id));
    LOADING[id] = new Promise(function (res, rej) {
      var sc = document.createElement('script');
      sc.src = 'patch/doc/' + rec.course + '/' + id + '.js';
      sc.onload = function () { MAP[id] ? res(MAP[id]) : rej(new Error('内容未注册：' + id)); };
      sc.onerror = function () { rej(new Error('加载失败：' + id)); };
      document.head.appendChild(sc);
    });
    return LOADING[id];
  }

  /* ---------------- 样式 ---------------- */
  function injectStyle() {
    if (document.getElementById('docStoryV1Css')) return;
    var css = ''
      + '.doc-hero{padding:4px 0 14px}'
      + '.doc-hero h1{font-size:calc(28px * var(--fs-k));font-weight:900;letter-spacing:.5px;margin:0 0 6px;color:var(--text)}'
      + '.doc-hero .sub{font-size:14px;color:var(--text3);line-height:1.9}'
      + '.doc-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px}'
      + '.doc-tab{padding:6px 14px;border-radius:999px;border:1px solid var(--line2);font-size:14px;cursor:pointer;color:var(--text2);background:var(--panel);transition:.18s}'
      + '.doc-tab:hover{color:var(--primary);border-color:var(--primary2)}'
      + '.doc-tab.on{background:var(--primary);border-color:var(--primary);color:#fff}'
      + '.doc-chips{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}'
      + '.doc-chip{padding:4px 12px;border-radius:8px;font-size:13px;cursor:pointer;background:var(--panel2);color:var(--text2);border:1px solid transparent}'
      + '.doc-chip.on{background:var(--primaryBg);border-color:var(--primary2);color:var(--primary)}'
      + '.doc-search{display:flex;gap:10px;align-items:center;margin:0 0 16px}'
      + '.doc-search input{flex:1;max-width:420px;padding:9px 14px;border-radius:10px;border:1px solid var(--line2);background:var(--panel);color:var(--text);font-size:14px;outline:none}'
      + '.doc-search input::placeholder{color:var(--text3)}'
      + '.doc-search input:focus{border-color:var(--primary)}'
      + '.doc-list{display:grid;grid-template-columns:1fr;gap:12px}'
      + '.doc-card{position:relative;display:flex;gap:16px;padding:18px 20px;background:var(--panel);border:1px solid var(--line2);border-radius:14px;cursor:pointer;transition:.2s}'
      + '.doc-card:hover{border-color:var(--primary2);box-shadow:0 8px 24px rgba(22,93,255,.14);transform:translateY(-1px)}'
      + '.doc-card-no{font-size:34px;font-weight:800;line-height:1;color:var(--primaryBg);-webkit-text-stroke:1px var(--primary2);min-width:52px;text-align:center;padding-top:2px}'
      + '.doc-card-no.muted{-webkit-text-stroke:1px var(--line2);color:var(--panel2)}'
      + '.doc-card h3{margin:0 0 4px;font-size:18px;color:var(--text)}'
      + '.doc-card-sub{font-size:13px;color:var(--text3);margin-bottom:8px}'
      + '.doc-card-brief{font-size:14px;color:var(--text2);line-height:1.85;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
      + '.doc-card-foot{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}'
      + '.doc-more{display:block;margin:18px auto 0;padding:9px 26px;border-radius:999px;border:1px solid var(--primary);color:var(--primary);background:var(--panel);cursor:pointer;font-size:14px}'
      + '.doc-head{border-bottom:1px solid var(--line2);padding-bottom:14px;margin-bottom:14px}'
      + '.doc-head .crumb{font-size:12px;color:var(--text3);margin-bottom:8px}'
      + '.doc-head h1{font-size:calc(26px * var(--fs-k));font-weight:900;margin:0 0 6px;color:var(--text)}'
      + '.doc-head .sub{font-size:14px;color:var(--text3)}'
      + '.doc-head .ops{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}'
      + '.doc-btn{padding:6px 14px;border-radius:8px;border:1px solid var(--line2);background:var(--panel);font-size:13px;cursor:pointer;color:var(--text2);text-decoration:none}'
      + '.doc-btn:hover{color:var(--primary);border-color:var(--primary2)}'
      + '.doc-btn.on{background:var(--primary);border-color:var(--primary);color:#fff}'
      + '.doc-btn.stat{cursor:default;background:var(--panel2);color:var(--text2)}'
      + '.doc-nav{display:flex;gap:6px;overflow-x:auto;padding:8px 2px 12px;margin-bottom:12px;scrollbar-width:thin}'
      + '.doc-nav a{flex:0 0 auto;padding:5px 11px;border-radius:8px;font-size:13px;background:var(--panel2);color:var(--text2);cursor:pointer;border:1px solid transparent;white-space:nowrap}'
      + '.doc-nav a.on{background:var(--primaryBg);border-color:var(--primary2);color:var(--primary);font-weight:600}'
      + '.doc-card2{background:var(--panel);border:1px solid var(--line2);border-radius:14px;padding:22px 24px;margin-bottom:16px}'
      + '.doc-card2 .hd{display:flex;align-items:center;gap:10px;margin-bottom:6px;flex-wrap:wrap}'
      + '.doc-card2 .hd h2{font-size:calc(19px * var(--fs-k));margin:0;color:var(--text)}'
      + '.doc-kind{font-size:12px;padding:2px 9px;border-radius:6px;color:#fff;white-space:nowrap}'
      + '.doc-p{font-size:calc(16.5px * var(--fs-k));line-height:2.05;margin:0 0 12px;color:var(--text)}'
      + '.doc-dlg{font-size:calc(16.5px * var(--fs-k));line-height:2.05;margin:0 0 10px;padding-left:14px;border-left:2px solid var(--primaryBg);color:var(--text)}'
      + '.doc-chain{font-size:calc(15.5px * var(--fs-k));line-height:1.95;margin:0 0 14px;padding:12px 14px;background:var(--panel2);border-radius:10px;color:var(--text2)}'
      + '.doc-book{font-size:calc(15.5px * var(--fs-k));line-height:1.95;margin:0 0 14px;padding:12px 14px;background:var(--yellowBg);border-radius:10px;color:var(--yellow)}'
      + '.doc-num{font-size:15px;line-height:1.9;margin:0 0 10px;color:var(--text3);font-variant-numeric:tabular-nums}'
      + '.doc-sec{font-size:calc(16px * var(--fs-k));margin:22px 0 10px;padding-left:10px;border-left:3px solid var(--primary);color:var(--text)}'
      + '.doc-tbl{overflow-x:auto;margin:6px 0 16px}'
      + '.doc-tbl table{border-collapse:collapse;width:100%;font-size:14.5px}'
      + '.doc-tbl th{background:var(--panel2);text-align:left;padding:9px 12px;border:1px solid var(--line2);font-weight:600;color:var(--text)}'
      + '.doc-tbl td{padding:9px 12px;border:1px solid var(--line2);line-height:1.8;color:var(--text2)}'
      + '.doc-intro .blk{margin-bottom:18px}'
      + '.doc-intro .blk>b{display:inline-block;font-size:14px;color:var(--primary);margin-bottom:8px;padding:2px 10px;border-radius:6px;background:var(--primaryBg)}'
      + '.doc-cams{display:grid;grid-template-columns:1fr 1fr;gap:14px}'
      + '.doc-cams .col{padding:12px 14px;border-radius:10px;background:var(--panel2);font-size:14.5px;line-height:1.9;color:var(--text2)}'
      + '.doc-cams .col b{display:block;margin-bottom:6px;color:var(--text)}'
      + '.doc-cast{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}'
      + '.doc-cast .c{font-size:14px;line-height:1.8;color:var(--text2);padding:10px 12px;background:var(--panel2);border:1px solid var(--line);border-radius:10px}'
      + '.doc-cast .c b{color:var(--text)}'
      + '.doc-tl-max{font-size:13.5px;color:var(--text3);margin-bottom:8px}'
      + '.doc-pager{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:18px 0 40px}'
      + '.doc-pager .mid{font-size:13px;color:var(--text3)}'
      + '.doc-prog{height:6px;border-radius:6px;background:var(--panel2);overflow:hidden;margin-top:10px}'
      + '.doc-prog i{display:block;height:100%;background:linear-gradient(90deg,var(--primary),#00B42A)}'
      + '.doc-check .doc-sec{border-left-color:var(--red)}'
      + '.doc-kpref{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:18px;padding-top:14px;border-top:1px dashed var(--line2)}'
      + '.doc-kpref-t{font-size:13px;color:var(--text3);margin-right:2px}'
      + '.doc-kpchip{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:8px;font-size:13px;background:var(--panel2);border:1px solid var(--line2);color:var(--text2);text-decoration:none}'
      + '.doc-kpchip:hover{border-color:var(--primary2);color:var(--primary)}'
      + '.doc-kpchip i{font-style:normal;font-size:12px;padding:0 6px;border-radius:6px;background:var(--primaryBg);color:var(--primary)}'
      + '.doc-kpref-sub{font-size:13px;color:var(--text3);margin:4px 0 12px;line-height:1.8}'
      + '.doc-kpref-it{padding:10px 12px;border:1px solid var(--line2);border-radius:10px;background:var(--panel2);margin-bottom:8px}'
      + '.doc-kpref-a{font-size:calc(15px * var(--fs-k));color:var(--primary);text-decoration:none;font-weight:600}'
      + '.doc-kpref-a:hover{text-decoration:underline}'
      + '.doc-kpref-why{font-size:13.5px;color:var(--text2);line-height:1.8;margin-top:4px}'
      + '.doc-kpref-more{margin-top:6px}'
      + '.doc-kpref-more summary{cursor:pointer;font-size:13px;color:var(--text3);padding:4px 0}'
      + '.doc-kpref-more summary:hover{color:var(--primary)}'
      + '.doc-empty{color:#86909C;font-size:14px;padding:20px}'
      + '@media(max-width:760px){.doc-cams{grid-template-columns:1fr}.doc-card-no{display:none}.doc-card{padding:14px 16px}.doc-p,.doc-dlg{font-size:16px;line-height:2}}'
      ;
    var st = document.createElement('style');
    st.id = 'docStoryV1Css';
    st.textContent = css;
    document.head.appendChild(st);
  }

  /* ---------------- 列表页 ---------------- */
  function pct(rec) {
    var sp = state0();
    var p = sp && sp.storyProgress ? (sp.storyProgress[rec.id] || {}) : {};
    var read = (p.read || []).length, total = rec.chCount || 1;
    return Math.round(Math.min(1, read / total) * 100);
  }

  function docCard(it) {
    return '<div class="doc-card" data-id="' + esc0(it.id) + '">'
      + '<div class="doc-card-no">' + esc0(it.noShort || String(it.ord).padStart(2, '0')) + '</div>'
      + '<div style="flex:1">'
      + '<h3>' + esc0(it.title) + '</h3>'
      + '<div class="doc-card-sub">' + esc0(it.subtitle || '') + '</div>'
      + '<div class="doc-card-brief">' + esc0(it.brief || '') + '…</div>'
      + '<div class="doc-card-foot"><span class="tag">' + esc0(it.courseName) + ' · ' + esc0(it.no || ('第 ' + it.ord + ' 篇')) + '</span>'
      + '<span class="tag">' + (it.chCount || 0) + ' 章</span>'
      + '<span class="tag">进度 ' + pct(it) + '%</span></div>'
      + '</div></div>';
  }

  function legacyCard(s) {
    var sp = state0();
    var p = sp && sp.storyProgress ? (sp.storyProgress[s.id] || {}) : {};
    var total = (s.chapters || []).length, read = (p.read || []).length;
    var pc = total ? Math.round(read / total * 100) : 0;
    var ser = (s.series === 'mechanism') ? '机制长卷' : '病例纪实';
    return '<div class="doc-card" data-id="' + esc0(s.id) + '">'
      + '<div class="doc-card-no muted">' + (total || '·') + '</div>'
      + '<div style="flex:1">'
      + '<h3>' + esc0(s.title) + '</h3>'
      + '<div class="doc-card-sub">' + esc0(s.subtitle || '') + '</div>'
      + '<div class="doc-card-brief">' + esc0(s.protagonist ? ('主角：' + s.protagonist + ' · ' + (s.event || '')) : '') + '</div>'
      + '<div class="doc-card-foot"><span class="tag">' + ser + '</span>'
      + '<span class="tag">' + total + ' 章</span><span class="tag">进度 ' + pc + '%</span></div>'
      + '</div></div>';
  }

  window.renderStories = function (root, r) {
    injectStyle();
    var legacy = dataStories();
    var docs = indexAll();
    var q = (r.query && r.query.q) || '';
    var fSeries = (r.query && r.query.s) || 'all';
    var fCourse = (r.query && r.query.c) || 'all';
    var fSys = (r.query && r.query.sys) || 'all';

    var systems = [];
    legacy.forEach(function (s) { (s.systems || []).forEach(function (x) { if (systems.indexOf(x) < 0) systems.push(x); }); });

    var courses = [];
    docs.forEach(function (d) { if (courses.map(function (x) { return x.id; }).indexOf(d.course) < 0) courses.push({ id: d.course, name: d.courseName, n: 0 }); });
    docs.forEach(function (d) { courses.forEach(function (c) { if (c.id === d.course) c.n++; }); });

    var nDoc = docs.length, nCase = legacy.filter(function (s) { return s.series !== 'mechanism'; }).length, nMech = legacy.filter(function (s) { return s.series === 'mechanism'; }).length;

    var html = '<div class="doc-hero"><h1>医学纪实</h1><div class="sub">教科书里的机制，落到一个具体的人身上 · 人文纪实 ' + nDoc + ' 篇 / 病例纪实 ' + nCase + ' 篇 / 机制长卷 ' + nMech + ' 篇</div></div>'
      + '<div class="doc-tabs">'
      + '<span class="doc-tab' + (fSeries === 'all' ? ' on' : '') + '" data-s="all">全部</span>'
      + '<span class="doc-tab' + (fSeries === 'doc' ? ' on' : '') + '" data-s="doc">人文纪实</span>'
      + '<span class="doc-tab' + (fSeries === 'case' ? ' on' : '') + '" data-s="case">病例纪实</span>'
      + '<span class="doc-tab' + (fSeries === 'mechanism' ? ' on' : '') + '" data-s="mechanism">机制长卷</span>'
      + '</div>';

    if (fSeries === 'doc' || fSeries === 'all') {
      if (courses.length) {
        html += '<div class="doc-chips"><span class="doc-chip' + (fCourse === 'all' ? ' on' : '') + '" data-c="all">全部课程</span>'
          + courses.map(function (c) { return '<span class="doc-chip' + (fCourse === c.id ? ' on' : '') + '" data-c="' + esc0(c.id) + '">' + esc0(c.name) + ' ' + c.n + '</span>'; }).join('')
          + '</div>';
      }
    }
    if ((fSeries === 'case' || fSeries === 'mechanism') && systems.length) {
      html += '<div class="doc-chips"><span class="doc-chip' + (fSys === 'all' ? ' on' : '') + '" data-sys="all">全部系统</span>'
        + systems.map(function (x) { return '<span class="doc-chip' + (fSys === x ? ' on' : '') + '" data-sys="' + esc0(x) + '">' + esc0(x) + '</span>'; }).join('')
        + '</div>';
    }

    html += '<div class="doc-search"><input id="docQ" placeholder="搜索标题 / 副标题 / 一句话摘要…" value="' + esc0(q) + '"><span style="font-size:13px;color:#86909C" id="docCount"></span></div><div class="doc-list" id="docList"></div><div id="docMoreWrap"></div>';
    root.innerHTML = html;

    var listBox = root.querySelector('#docList');
    var moreWrap = root.querySelector('#docMoreWrap');
    var countEl = root.querySelector('#docCount');
    var PAGE = 12, shown = PAGE, curList = [];

    function build() {
      var kw = q.trim().toLowerCase();
      var arr = [];
      if (fSeries === 'doc' || fSeries === 'all') {
        docs.forEach(function (d) {
          if (fCourse !== 'all' && d.course !== fCourse) return;
          if (kw && !((d.title + ' ' + (d.subtitle || '') + ' ' + (d.brief || '') + ' ' + (d.kw || '')).toLowerCase().indexOf(kw) >= 0)) return;
          arr.push({ type: 'doc', it: d, ord: d.ord });
        });
      }
      if (fSeries === 'case' || fSeries === 'all' || fSeries === 'mechanism') {
        legacy.forEach(function (s) {
          if (fSeries === 'case' && s.series === 'mechanism') return;
          if (fSeries === 'mechanism' && s.series !== 'mechanism') return;
          if (fSys !== 'all' && (s.systems || []).indexOf(fSys) < 0) return;
          if (kw && !((s.title + ' ' + (s.subtitle || '') + ' ' + (s.event || '')).toLowerCase().indexOf(kw) >= 0)) return;
          arr.push({ type: 'legacy', s: s, ord: 0 });
        });
      }
      return arr;
    }

    function paint() {
      curList = build();
      countEl.textContent = curList.length + ' 篇';
      var slice = curList.slice(0, shown);
      listBox.innerHTML = slice.length ? slice.map(function (x) { return x.type === 'doc' ? docCard(x.it) : legacyCard(x.s); }).join('') : '<div class="doc-empty">没有匹配的篇目</div>';
      moreWrap.innerHTML = (curList.length > shown) ? '<button class="doc-more" id="docMore">加载更多（还有 ' + (curList.length - shown) + ' 篇）</button>' : '';
      var mb = moreWrap.querySelector('#docMore');
      if (mb) mb.onclick = function () { shown += PAGE; paint(); };
      Array.prototype.forEach.call(listBox.querySelectorAll('.doc-card'), function (c) {
        c.onclick = function () { location.hash = '#/story/' + c.dataset.id; };
      });
    }

    Array.prototype.forEach.call(root.querySelectorAll('.doc-tab'), function (t) {
      t.onclick = function () { var nq = 's=' + t.dataset.s + (q ? '&q=' + encodeURIComponent(q) : '') + (fCourse !== 'all' && t.dataset.s === 'doc' ? '&c=' + encodeURIComponent(fCourse) : '') + (fSys !== 'all' ? '&sys=' + encodeURIComponent(fSys) : ''); location.hash = '#/stories?' + nq; };
    });
    Array.prototype.forEach.call(root.querySelectorAll('.doc-chip'), function (c) {
      c.onclick = function () {
        if (c.dataset.sys) { location.hash = '#/stories?s=' + (fSeries === 'all' ? 'case' : fSeries) + '&sys=' + encodeURIComponent(c.dataset.sys) + (q ? '&q=' + encodeURIComponent(q) : ''); return; }
        var base = 's=' + (fSeries === 'all' ? 'doc' : fSeries); location.hash = '#/stories?' + base + '&c=' + encodeURIComponent(c.dataset.c) + (q ? '&q=' + encodeURIComponent(q) : '');
      };
    });
    var inp = root.querySelector('#docQ');
    var timer = null;
    inp.oninput = function () { clearTimeout(timer); timer = setTimeout(function () { q = inp.value; shown = PAGE; paint(); }, 140); };
    paint();
  };

  /* ---------------- 详情页 ---------------- */
  function introCard(s) {
    var it = s.intro || {};
    var h = '<div class="doc-card2 doc-intro"><div class="hd"><h2>导读</h2><span class="tag">阅读前 3 分钟</span></div>';
    if (it.what) h += '<div class="blk"><b>这一篇讲什么</b>' + it.what + '</div>';
    if (it.why) h += '<div class="blk"><b>这一篇的因果</b>' + it.why + '</div>';
    var cm = it.cams || {};
    if ((cm.micro || []).length || (cm.macro || []).length) {
      h += '<div class="blk"><b>双镜头</b><div class="doc-cams">'
        + '<div class="col"><b>微观镜头</b>' + (cm.micro || []).map(function (x) { return esc0(x) + '<br>'; }).join('') + '</div>'
        + '<div class="col"><b>宏观镜头</b>' + (cm.macro || []).map(function (x) { return esc0(x) + '<br>'; }).join('') + '</div>'
        + '</div></div>';
    }
    if ((it.cast || []).length) {
      h += '<div class="blk"><b>人物表</b><div class="doc-cast">'
        + it.cast.map(function (c) { return '<div class="c"><b>' + esc0(c.name) + '</b>' + (c.desc ? '，' + esc0(c.desc) : '') + '</div>'; }).join('')
        + '</div></div>';
    }
    if ((it.timeline || []).length) {
      h += '<div class="blk"><b>时间轴</b><div class="doc-tl-max">按时间读，能看清病程是从哪一步开始拐弯的</div><div class="doc-tbl"><table><tr><th style="width:30%">时间</th><th>事件</th></tr>'
        + it.timeline.map(function (t) { return '<tr><td>' + esc0(t.at) + '</td><td>' + esc0(t.label) + '</td></tr>'; }).join('')
        + '</table></div></div>';
    }
    return h + '</div>';
  }

  function chapterHead(c) {
    var k = c.kind || 'story';
    return '<div class="hd"><span class="doc-kind" style="background:' + (KIND_COLOR[k] || '#86909C') + '">' + (KIND_NAME[k] || '叙事') + '</span><h2>' + esc0(c.title) + '</h2></div>';
  }

  function renderDoc(root, rec, s) {
    var sp = state0();
    if (sp && !sp.storyProgress) sp.storyProgress = {};
    var prog = (sp && sp.storyProgress[s.id]) || { cur: 0, read: [], mode: 'one' };
    if (!Array.isArray(prog.read)) prog.read = [];
    if (!prog.mode) prog.mode = 'one';

    var chs = s.chapters || [];
    var total = chs.length;
    var q = (rec && rec.query) || {};
    if (q.ch) {
      for (var i = 0; i < total; i++) if (chs[i].id === q.ch) { prog.cur = i; break; }
    }
    var cur = Math.max(0, Math.min(prog.cur || 0, total - 1));

    var all = (prog.mode === 'all');
    if (!all) markRead(cur);

    function save() { if (sp) { sp.storyProgress[s.id] = prog; store0('storyProgress', sp.storyProgress); } }

    function markRead(ix) {
      var c = chs[ix]; if (c && prog.read.indexOf(c.id) < 0) { prog.read.push(c.id); save(); }
    }

    var head = '<div class="doc-head"><div class="crumb"><a href="#/stories" style="color:inherit">医学纪实</a> / ' + esc0(s.courseName) + ' · ' + esc0(s.no || ('第 ' + s.ord + ' 篇')) + '</div>'
      + '<h1>' + esc0(s.title) + '</h1><div class="sub">' + esc0(s.subtitle || '') + '</div>'
      + '<div class="ops">'
      + '<button class="doc-btn' + (all ? '' : ' on') + '" id="btnOne">按章读</button>'
      + '<button class="doc-btn' + (all ? ' on' : '') + '" id="btnAll">整篇连读</button>'
      + '<a class="doc-btn" href="#/stories">← 返回纪实列表</a>'
      + '<span class="doc-btn stat">已读 ' + prog.read.length + '/' + total + '</span>'
      + '</div><div class="doc-prog"><i style="width:' + Math.round(prog.read.length / Math.max(1, total) * 100) + '%"></i></div></div>';

    var nav = '<div class="doc-nav">' + chs.map(function (c, ix) {
      return '<a data-ix="' + ix + '" class="' + (!all && ix === cur ? 'on' : '') + '">' + (ix + 1) + '. ' + esc0(c.title.replace(/^第[一二三四五六七八九十]+章[　 ]*/, '')) + '</a>';
    }).join('') + '</div>';

    var body = '';
    var hasChk = chs.some(function (c) { return c.kind === 'checklist'; });
    function footHtml(c, ix) {
      var whole = (c.kind === 'checklist') || (!hasChk && ix === total - 1);
      return whole ? storyRefFoot(s.id) : chRefFoot(s.id, c.id);
    }
    if (all) {
      body = chs.map(function (c, ix) {
        return '<div class="doc-card2' + (c.kind === 'checklist' ? ' doc-check' : '') + '" data-ix="' + ix + '">'
          + chapterHead(c) + (c.html || '') + footHtml(c, ix) + '</div>';
      }).join('');
      if ('IntersectionObserver' in window) {
        try { if (window.__docIO) window.__docIO.disconnect(); } catch (e) { }
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) markRead(+e.target.dataset.ix); });
        }, { threshold: 0.15 });
        Array.prototype.forEach.call(root.querySelectorAll('.doc-card2'), function (el) { io.observe(el); });
        window.__docIO = io;
      }
    } else {
      var c = chs[cur];
      body = '<div class="doc-card2' + (c.kind === 'checklist' ? ' doc-check' : '') + '">' + chapterHead(c) + (c.html || '')
        + footHtml(c, cur) + '</div>';
      markRead(cur);
    }

    var introHtml = (!all && cur === 0) ? introCard(s) : (all ? introCard(s) : '');

    var pager = all ? '' :
      '<div class="doc-pager"><button class="doc-btn" id="btnPrev"' + (cur === 0 ? ' disabled style="opacity:.4"' : '') + '>← 上一章</button>'
      + '<span class="mid">第 ' + (cur + 1) + ' / ' + total + ' 章</span>'
      + '<button class="doc-btn" id="btnNext"' + (cur === total - 1 ? ' disabled style="opacity:.4"' : '') + '>下一章 →</button></div>';

    root.innerHTML = head + nav + introHtml + body + pager;
    window.scrollTo(0, 0);

    Array.prototype.forEach.call(root.querySelectorAll('.doc-nav a'), function (a) {
      a.onclick = function () {
        var ix = +a.dataset.ix;
        if (all) { prog.mode = 'all'; var tgt = root.querySelector('.doc-card2[data-ix="' + ix + '"]'); if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
        prog.cur = ix; if (sp) sp.storyProgress[s.id] = prog; store0('storyProgress', sp.storyProgress);
        location.hash = '#/story/' + s.id + '?ch=' + chs[ix].id;
      };
    });
    var b1 = root.querySelector('#btnOne'); if (b1) b1.onclick = function () { prog.mode = 'one'; save(); renderDoc(root, rec, s); };
    var b2 = root.querySelector('#btnAll'); if (b2) b2.onclick = function () { prog.mode = 'all'; save(); renderDoc(root, rec, s); };
    var bp = root.querySelector('#btnPrev'); if (bp) bp.onclick = function () { if (cur > 0) { location.hash = '#/story/' + s.id + '?ch=' + chs[cur - 1].id; } };
    var bn = root.querySelector('#btnNext'); if (bn) bn.onclick = function () { if (cur < total - 1) { location.hash = '#/story/' + s.id + '?ch=' + chs[cur + 1].id; } };
  }

  var LEGACY_RENDER = window.renderStory;

  window.renderStory = function (root, r) {
    injectStyle();
    var id = r.id || r.a;
    var rec = recOf(id);
    if (!rec && !MAP[id]) { if (LEGACY_RENDER) return LEGACY_RENDER(root, r); root.innerHTML = '<div class="empty">未找到故事</div>'; return; }

    var recQ = { query: r.query || {} };
    if (MAP[id]) { renderDoc(root, recQ, MAP[id]); return; }

    root.innerHTML = '<div class="doc-card2"><div class="doc-empty">正在载入《' + esc0(rec.title) + '》…</div></div>';
    ensureDoc(id).then(function (s) {
      if (/^#\/story\//.test(location.hash || '')) renderDoc(root, recQ, s);
    }).catch(function (e) {
      root.innerHTML = '<div class="doc-card2"><div class="doc-empty">这篇正文载入失败：' + esc0(e.message) + '<br><br>请确认 patch/doc/' + esc0(rec.course) + '/' + esc0(id) + '.js 是否存在。</div></div>';
    });
  };

  /* ---------------- 课程页入口：本科纪实 ---------------- */
  var LEGACY_COURSE = window.renderCourse;
  if (typeof LEGACY_COURSE === 'function') {
    window.renderCourse = function (root, r) {
      var ret = LEGACY_COURSE.apply(this, arguments);
      injectStyle();
      try {
        var cid = r && r.a;
        var docs = indexAll().filter(function (d) { return d.course === cid; });
        if (!docs.length || !root || !root.querySelector) return ret;
        var sp = state0();
        var readN = 0;
        docs.forEach(function (d) {
          var p = sp && sp.storyProgress ? (sp.storyProgress[d.id] || {}) : {};
          if ((p.read || []).length >= (d.chCount || 1)) readN++;
        });
        var headEl = root.querySelector('.page-head') || root.firstElementChild;
        var box = document.createElement('div');
        box.className = 'doc-card2';
        box.style.cssText = 'border-left:3px solid var(--purple)';
        box.innerHTML = '<div class="hd"><span class="doc-kind" style="background:var(--purple)">人文纪实</span><h2>这门课的医学纪实（' + docs.length + ' 篇）</h2></div>'
          + '<p class="doc-p" style="font-size:15px">每篇一个真实场景，从病理机制讲到病床边：' + docs.slice(0, 4).map(function (d) { return '《' + esc0(d.title) + '》'; }).join('、')
          + ' … 共 ' + docs.length + ' 篇，已读完 ' + readN + ' 篇。</p>'
          + '<div class="doc-card-foot">' + docs.slice(0, 6).map(function (d) { return '<span class="tag">' + String(d.ord).padStart(2, '0') + ' ' + esc0(d.title) + '</span>'; }).join('') + '</div>'
          + '<div class="ops" style="margin-top:12px"><a class="doc-btn on" style="text-decoration:none" href="#/stories?s=doc&c=' + esc0(cid) + '">进入本科纪实 →</a></div>';
        if (headEl && headEl.parentNode === root && headEl.nextSibling) root.insertBefore(box, headEl.nextSibling);
        else root.appendChild(box);
      } catch (e) { }
      return ret;
    };
  }

  /* ---------------- kp 页反向：这一条在纪实里长什么样 ----------------
     平台路由调用的是主脚本内的 renderKpPage 局部函数，window 覆盖不生效，
     所以这里改用 MutationObserver 在 kp 页渲染完成后补一块（幂等，dataset 标记防重）。 */
  function kpDecor(kid) {
    var main = document.querySelector('.kp-main');
    if (!main) return;
    if (main.dataset.docKpDone === kid) return;
    var old = main.querySelector('.doc-kpblock');
    if (old) old.parentNode.removeChild(old);
    main.dataset.docKpDone = kid;
    var k = kpOf(kid);
    var ent = (kpMap()[kid] || []).slice();
    if (!ent.length && k) ent = (kpChMap()[k.chapter] || []).slice();  /* 内联老 kp 走章级兜底 */
    if (!ent.length) return;
    var title = (k && k.title) || '';
    ent.forEach(function (e) { e._s = relScore(title, e.why); });
    ent.sort(function (a, b) { return b._s - a._s; });
    var main3 = ent.slice(0, 3);
    var more = ent.slice(3);  /* 其余默认折叠，按相关度排序后让用户自己决定展开 */
    function line(e) {
      var rec = recOf(e.doc);
      var name = rec ? rec.title : e.doc;
      return '<div class="doc-kpref-it">'
        + '<a class="doc-kpref-a" href="#/story/' + encodeURIComponent(e.doc) + '?ch=' + encodeURIComponent(e.ch) + '">'
        + '《' + esc0(name) + '》· ' + esc0(e.chTitle || e.ch) + '</a>'
        + '<div class="doc-kpref-why">' + esc0(e.why) + '</div></div>';
    }
    var box = document.createElement('div');
    box.className = 'doc-card2 doc-kpblock';
    box.innerHTML = '<div class="hd"><span class="doc-kind" style="background:var(--purple)">人文纪实</span>'
      + '<h2>这一条，在纪实里长什么样</h2></div>'
      + '<div class="doc-kpref-sub">同一段教材内容，故事里是这几个具体场面。点进去直接跳到那一章。</div>'
      + main3.map(line).join('')
      + (more.length ? '<details class="doc-kpref-more"><summary>还有 ' + more.length + ' 处</summary>' + more.map(line).join('') + '</details>' : '');
    /* 放在正文正文之后、prev/next 导航之前（用户要求沉底） */
    var nav = main.querySelector('.kp-nav-bar');
    var back = main.querySelector('.kp-back');
    if (nav) main.insertBefore(box, nav);
    else if (back) main.insertBefore(box, back);
    else main.appendChild(box);
  }

  function kpHookTry() {
    try {
      var h = (location.hash || '');
      var m = h.match(/#\/kp\/([^?&#]+)/) || h.match(/#\/kp\?(?:[^#]*&)?kp=([^&#]+)/) || h.match(/#\/kp\?(?:[^#]*&)?id=([^&#]+)/);
      if (!m) return;
      kpDecor(decodeURIComponent(m[1]));
    } catch (e) { }
  }

  if ('MutationObserver' in window) {
    injectStyle();  /* kp 页也可能最先被打开，样式必须常驻 */
    var __kpTimer = null;
    var __kpMO = new MutationObserver(function () {
      if (__kpTimer) return;
      __kpTimer = setTimeout(function () { __kpTimer = null; kpHookTry(); }, 30);
    });
    __kpMO.observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener('hashchange', function () { setTimeout(kpHookTry, 60); });
    setTimeout(kpHookTry, 200);
  }
  // 目录就绪后补一次渲染（首次进入即 #/stories 时）
  setTimeout(function () {
    try { if (/^#\/(stories|story\/)/.test(location.hash || '') && typeof render === 'function') render(); } catch (e) { }
  }, 0);
})();

;
