/* figs-physio-ch2.js — 生理学第二章3张插图挂载（人卫版生理学第10版图2-6/2-25/2-27） */
(function(){
  if(typeof DATA==='undefined'||!DATA.kp) return;
  var FIGS = {
    'kp-physio-ch2-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/physiology/ch02/fig-01.jpg',
      caption: '钠泵主动转运示意图（E1/E2构象转换）',
      w: 472, h: 226
    }],
    'kp-physio-ch2-s4-01': [{
      fig: 'fig-02',
      src: '教材/图/physiology/ch02/fig-02.jpg',
      caption: '神经-肌接头结构与兴奋传递：突触囊泡、ACh释放、N₂型ACh受体与终板电位',
      w: 791, h: 594
    }],
    'kp-physio-ch2-s4-03': [{
      fig: 'fig-03',
      src: '教材/图/physiology/ch02/fig-03.jpg',
      caption: '骨骼肌肌原纤维与肌管系统：横小管、肌质网与三联管',
      w: 591, h: 364
    }]
  };
  for(var id in FIGS){
    if(DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-anatomy-ch5.js — 解剖第五章生殖系统配图挂载
// 图源：人卫版系统解剖学第10版 PDF 图注锚定抽取
(function(){
  var FIGS = {
    'kp-anatomy-ch5-s2-01': [{
      fig: 'fig-01',
      src: '教材/图/anatomy/ch05/fig-01.jpg',
      caption: '男性盆腔矢状切面：膀胱、前列腺、尿道三部（前列腺部/膜部/海绵体部）、输精管与射精管',
      w: 1400, h: 705
    }],
    'kp-anatomy-ch5-s3-01': [{
      fig: 'fig-02',
      src: '教材/图/anatomy/ch05/fig-02.jpg',
      caption: '女性盆腔矢状切面：卵巢、输卵管、子宫（前倾前屈位）、阴道、直肠子宫陷凹与膀胱子宫陷凹',
      w: 1400, h: 732
    }],
    'kp-anatomy-ch5-s1-01': [{
      fig: 'fig-06',
      src: '教材/图/anatomy/ch05/fig-06.jpg',
      caption: '图5-3 睾丸、附睾的结构及排精径路：睾丸小叶、精曲小管、精直小管、睾丸网、输出小管、附睾头体尾、输精管',
      w: 972, h: 1312
    }],
    'kp-anatomy-ch5-s1-03': [{
      fig: 'fig-03',
      src: '教材/图/anatomy/ch05/fig-03.jpg',
      caption: '前列腺分叶（水平切面）：前叶、中叶、后叶与两侧叶，尿道穿前列腺实质',
      w: 1400, h: 447
    }],
    'kp-anatomy-ch5-s3-02': [
      {
        fig: 'fig-04',
        src: '教材/图/anatomy/ch05/fig-04.jpg',
        caption: '子宫的固定装置：阔韧带、圆韧带、主韧带、宫骶韧带与卵巢悬韧带',
        w: 1400, h: 641
      },
      {
        fig: 'fig-05',
        src: '教材/图/anatomy/ch05/fig-05.jpg',
        caption: '子宫阔韧带（纵切面）：输卵管系膜、卵巢系膜、子宫系膜、子宫圆韧带与子宫动脉',
        w: 631, h: 617
      }
    ]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) {
      DATA.kp[id].figs = FIGS[id];
    }
  }
})();

;
// figs-anatomy-ch6.js — 解剖第六章内分泌系统配图挂载
(function(){
  var FIGS = {
    'kp-anatomy-ch6-s2-01': [{
      fig: 'fig-01',
      src: '教材/图/anatomy/ch06/fig-01.jpg',
      caption: '垂体和松果体（脑矢状切面）：视交叉、漏斗、结节部、远侧部、中间部、神经部、松果体',
      w: 1400, h: 706
    }],
    'kp-anatomy-ch6-s3-01': [
      {
        fig: 'fig-02',
        src: '教材/图/anatomy/ch06/fig-02.jpg',
        caption: '甲状腺（前面观）：舌骨、甲状软骨、锥状叶、甲状腺左右叶、甲状腺峡与上下血管',
        w: 1341, h: 796
      },
      {
        fig: 'fig-04',
        src: '教材/图/anatomy/ch06/fig-04.jpg',
        caption: '甲状腺和甲状旁腺（后面观）：上甲状旁腺、下甲状旁腺、甲状腺侧叶',
        w: 909, h: 928
      }
    ],
    'kp-anatomy-ch6-s5-01': [{
      fig: 'fig-03',
      src: '教材/图/anatomy/ch06/fig-03.jpg',
      caption: '肾上腺与肾：肾上腺位置、皮质三带（球状带、束状带、网状带）与髓质结构',
      w: 805, h: 922
    }],
    'kp-anatomy-ch6-s6-01': [{
      fig: 'fig-05',
      src: '教材/图/anatomy/ch06/fig-05.jpg',
      caption: '图6-6 胸腺：胸腺位置、胸腺左右叶、纵隔、心包',
      w: 845, h: 904
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-anatomy-ch7.js — 解剖第七章脉管系统配图挂载
(function(){
  var FIGS = {
    'kp-anatomy-ch7-s1-01': [
      {
        fig: 'fig-01',
        src: '教材/图/anatomy/ch07/fig-01.jpg',
        caption: '心的外形和血管（前面观）：主动脉弓、肺动脉、左右冠状动脉、心大静脉、胸肋面与心尖',
        w: 1341, h: 796
      },
      {
        fig: 'fig-07',
        src: '教材/图/anatomy/ch07/fig-07.jpg',
        caption: '图7-9 左心房和左心室：左心耳、二尖瓣（前尖、后尖）、乳头肌、腱索、主动脉口、主动脉瓣',
        w: 1133, h: 1089
      }
    ],
    'kp-anatomy-ch7-s4-01': [{
      fig: 'fig-02',
      src: '教材/图/anatomy/ch07/fig-02.jpg',
      caption: '心传导系模式图：窦房结、结间束、房室结、房室束、左右束支与Purkinje纤维',
      w: 1400, h: 509
    }],
    'kp-anatomy-ch7-s5-01': [{
      fig: 'fig-03',
      src: '教材/图/anatomy/ch07/fig-03.jpg',
      caption: '冠状动脉的分布类型（后面观）：右优势型、均衡型、左优势型与旋支、后室间支',
      w: 1400, h: 472
    }],
    'kp-anatomy-ch7-s8-01': [
      {
        fig: 'fig-04',
        src: '教材/图/anatomy/ch07/fig-04.jpg',
        caption: '肝门静脉及其属支：脾静脉、肠系膜上静脉、肠系膜下静脉、胃左静脉、胆囊静脉与直肠上静脉',
        w: 1400, h: 706
      },
      {
        fig: 'fig-05',
        src: '教材/图/anatomy/ch07/fig-05.jpg',
        caption: '肝门静脉系与上、下腔静脉系之间的交通：食管静脉丛、直肠静脉丛、脐周静脉网与椎静脉丛',
        w: 1400, h: 759
      }
    ]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-anatomy-ch8.js — 解剖第八章感觉器配图挂载
(function(){
  var FIGS = {
    'kp-anatomy-ch8-s1-01': [
      {
        fig: 'fig-01',
        src: '教材/图/anatomy/ch08/fig-01.jpg',
        caption: '右眼球（水平切面）：角膜、眼前房、虹膜、巩膜静脉窦、视网膜、脉络膜、巩膜、晶状体、玻璃体、视神经与视盘',
        w: 1069, h: 882
      },
      {
        fig: 'fig-02',
        src: '教材/图/anatomy/ch08/fig-02.jpg',
        caption: '图8-8 右眼眶（矢状切面）：上直肌、上睑提肌、视神经、外直肌、内直肌、下直肌、眶脂体',
        w: 1300, h: 918
      }
    ],
    'kp-anatomy-ch8-s2-01': [{
      fig: 'fig-06',
      src: '教材/图/anatomy/ch08/fig-06.jpg',
      caption: '图8-6 眼底（右侧）：视神经盘、视神经中央动静脉、黄斑、中央凹',
      w: 821, h: 1401
    }],
    'kp-anatomy-ch8-s3-01': [{
      fig: 'fig-05',
      src: '教材/图/anatomy/ch08/fig-05.jpg',
      caption: '图8-5 眼球前半部后面观及虹膜角膜角：瞳孔括约肌、瞳孔开大肌、睫状突、睫状小带、睫状肌与虹膜角膜角',
      w: 1751, h: 844
    }],
    'kp-anatomy-ch8-s4-01': [{
      fig: 'fig-03',
      src: '教材/图/anatomy/ch08/fig-03.jpg',
      caption: '图8-12 泪器：泪腺、泪点、泪小管、泪囊、鼻泪管',
      w: 945, h: 618
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-anatomy-ch9.js — 解剖第九章神经系统配图挂载
(function(){
  var FIGS = {
    'kp-anatomy-ch9-s2-01': [{
      fig: 'fig-01',
      src: '教材/图/anatomy/ch09/fig-01.jpg',
      caption: '图9-12 脊髓外形：前面观、后面观与脊髓节段（颈膨大、腰骶膨大、终丝及脊神经分布）',
      w: 768, h: 1586
    }],
    'kp-anatomy-ch9-s3-01': [
      {
        fig: 'fig-02',
        src: '教材/图/anatomy/ch09/fig-02.jpg',
        caption: '脑干外形（腹侧面）：延髓锥体、橄榄、脑桥基底沟、小脑中脚及脑神经出脑部位',
        w: 1400, h: 363
      },
      {
        fig: 'fig-07',
        src: '教材/图/anatomy/ch09/fig-07.jpg',
        caption: '脑干外形（背侧面）：菱形窝、面神经丘、舌下神经三角、迷走神经三角、楔束结节与薄束结节',
        w: 1400, h: 304
      }
    ],
    'kp-anatomy-ch9-s6-01': [{
      fig: 'fig-03',
      src: '教材/图/anatomy/ch09/fig-03.jpg',
      caption: '图9-70 大脑半球外侧面：中央沟、外侧沟、中央前回、中央后回、额上中下回、颞上中下回、顶枕沟与小脑',
      w: 1290, h: 862
    }],
    'kp-anatomy-ch9-s7-01': [
      {
        fig: 'fig-04',
        src: '教材/图/anatomy/ch09/fig-04.jpg',
        caption: '内囊模式图：前肢（额桥束）、膝部（皮质核束）、后肢（皮质脊髓束、丘脑中央辐射、听辐射、视辐射）',
        w: 1294, h: 658
      },
      {
        fig: 'fig-06',
        src: '教材/图/anatomy/ch09/fig-06.jpg',
        caption: '基底核、背侧丘脑和内囊（大脑水平切面）：内囊前肢/膝/后肢、尾状核、豆状核、背侧丘脑与外囊',
        w: 1400, h: 646
      }
    ],
    'kp-anatomy-ch9-s8-01': [{
      fig: 'fig-05',
      src: '教材/图/anatomy/ch09/fig-05.jpg',
      caption: '脑室投影图：侧脑室（中央部/前角/后角/下角）、室间孔、第三脑室、中脑导水管、第四脑室与正中孔/外侧孔',
      w: 1400, h: 759
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-anatomy-ch10.js — 解剖第十章腹膜配图挂载
(function(){
  var FIGS = {
    // 腹膜腔正中矢状切面（女性）→ 腹膜分部与腹膜腔
    'kp-anatomy-ch10-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/anatomy/ch10/fig-01.jpg',
      caption: '腹膜腔正中矢状切面模式图（女性）：脏腹膜、壁腹膜、小网膜、大网膜、网膜囊、膀胱子宫陷凹、直肠子宫陷凹',
      w: 1400, h: 759
    }],
    // 腹膜与脏器的关系示意图 → 腹膜与脏器三种关系
    'kp-anatomy-ch10-s2-01': [
      {
        fig: 'fig-02',
        src: '教材/图/anatomy/ch10/fig-02.jpg',
        caption: '腹膜与脏器的关系示意图（水平切面）：腹膜内位器官（小肠）、间位器官（升/降结肠）、外位器官（肾）',
        w: 1400, h: 470
      },
      {
        fig: 'fig-06',
        src: '教材/图/anatomy/ch10/fig-06.jpg',
        caption: '腹膜图-2 腹膜与脏器的关系示意图（水平切面）：内位、间位、外位器官对比',
        w: 1310, h: 700
      }
    ],
    // 网膜孔和网膜囊 → 网膜囊位置边界
    'kp-anatomy-ch10-s5-01': [
      {
        fig: 'fig-03',
        src: '教材/图/anatomy/ch10/fig-03.jpg',
        caption: '网膜孔和网膜囊（经第1腰椎水平切面）：肝门静脉、胆总管、肝固有动脉、网膜孔、胃脾韧带、脾肾韧带',
        w: 1400, h: 494
      },
      {
        fig: 'fig-07',
        src: '教材/图/anatomy/ch10/fig-07.jpg',
        caption: '腹膜图-3 网膜：小网膜（肝胃韧带、肝十二指肠韧带）、大网膜（胃结肠韧带）',
        w: 1064, h: 912
      }
    ],
    // 腹膜形成的结构 → 韧带、网膜、陷凹
    'kp-anatomy-ch10-s3-01': [{
      fig: 'fig-08',
      src: '教材/图/anatomy/ch10/fig-08.jpg',
      caption: '腹膜图-5 腹膜形成的结构：肝胃韧带、肝十二指肠韧带、胃结肠韧带、膈脾韧带、脾肾韧带',
      w: 1344, h: 1130
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-physio-ch8.js — 生理第八章泌尿系统配图挂载
(function(){
  var FIGS = {
    'kp-physio-ch8-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/physiology/ch08/fig-01.jpg',
      caption: '肾单位示意图：肾小体（肾小球+肾小囊）、近端小管、髓袢、远端小管，及皮质肾单位与近髓肾单位位置',
      w: 1400, h: 736
    }],
    'kp-physio-ch8-s2-01': [{
      fig: 'fig-02',
      src: '教材/图/physiology/ch08/fig-02.jpg',
      caption: '图8-6 肾小球有效滤过压示意图：肾小球毛细血管血压、血浆胶体渗透压、肾小囊内压',
      w: 751, h: 940
    }],
    'kp-physio-ch8-s3-01': [{
      fig: 'fig-03',
      src: '教材/图/physiology/ch08/fig-03.jpg',
      caption: '图8-10 远曲小管和集合管重吸收NaCl、分泌K+示意图：醛固酮作用机制',
      w: 1659, h: 1452
    }],
    'kp-physio-ch8-s4-01': [
      {
        fig: 'fig-04',
        src: '教材/图/physiology/ch08/fig-04.jpg',
        caption: '图8-13 肾髓质渗透浓度梯度示意图：外髓质、内髓质渗透梯度建立机制',
        w: 598, h: 859
      },
      {
        fig: 'fig-05',
        src: '教材/图/physiology/ch08/fig-05.jpg',
        caption: '图8-15 抗利尿激素的作用机制示意图：V2受体、水通道蛋白AQP2插入管腔膜',
        w: 979, h: 850
      }
    ]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-physio-ch4.js — 生理第四章血液循环配图挂载
(function(){
  var FIGS = {
    // 心动周期与泵血过程
    'kp-physio-ch4-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/physiology/ch04/fig-01.jpg',
      caption: '图4-1 心动周期各时相中左心室压力、容积和瓣膜等变化：等容收缩期、快速射血期、减慢射血期、等容舒张期、快速充盈期、减慢充盈期',
      w: 911, h: 856
    }],
    // 心室肌细胞跨膜电位及其离子机制
    'kp-physio-ch4-s2-01': [{
      fig: 'fig-02',
      src: '教材/图/physiology/ch04/fig-02.jpg',
      caption: '图4-9 心室肌细胞跨膜电位及其离子流示意图：0期INa、1期Ito、2期ICa-L与IKr、3期IKr/IKs、4期IK1',
      w: 814, h: 856
    }],
    // 心肌的兴奋性及其周期性变化
    'kp-physio-ch4-s2-02': [{
      fig: 'fig-04',
      src: '教材/图/physiology/ch04/fig-04.jpg',
      caption: '图4-11 心室肌细胞动作电位、机械收缩曲线与兴奋性变化关系：绝对不应期、有效不应期、相对不应期、超常期',
      w: 911, h: 856
    }],
    // 心肌的自律性与正常起搏点
    'kp-physio-ch4-s2-04': [{
      fig: 'fig-03',
      src: '教材/图/physiology/ch04/fig-03.jpg',
      caption: '图4-10 窦房结P细胞4期自动去极化和动作电位发生原理：Ik衰减、If通道、ICa-T',
      w: 911, h: 856
    }],
    // 体表心电图各波与间期的意义
    'kp-physio-ch4-s2-05': [{
      fig: 'fig-05',
      src: '教材/图/physiology/ch04/fig-05.jpg',
      caption: '图4-17 正常人体心电模式图：P波、PR间期、QRS波群、ST段、T波、QT间期',
      w: 911, h: 781
    }],
    // 动脉血压的形成与影响因素
    'kp-physio-ch4-s3-01': [{
      fig: 'fig-06',
      src: '教材/图/physiology/ch04/fig-06.jpg',
      caption: '图4-22 正常人平卧位时不同血管血压的示意图：主动脉、大动脉、小动脉、微动脉、毛细血管、微静脉、静脉压力梯度',
      w: 911, h: 856
    }],
    // 微循环与组织液生成
    'kp-physio-ch4-s3-03': [{
      fig: 'fig-07',
      src: '教材/图/physiology/ch04/fig-07.jpg',
      caption: '图4-27 微循环的组成模式图：微动脉、后微动脉、毛细血管前括约肌、真毛细血管、通血毛细血管、动-静脉吻合支、微静脉',
      w: 945, h: 728
    }, {
      fig: 'fig-08',
      src: '教材/图/physiology/ch04/fig-08.jpg',
      caption: '图4-28 组织液生成与回流示意图：有效滤过压、毛细血管动脉端滤出、静脉端回流、淋巴液回流',
      w: 911, h: 856
    }],
    // 压力感受性反射（降压反射）
    'kp-physio-ch4-s4-01': [{
      fig: 'fig-09',
      src: '教材/图/physiology/ch04/fig-09.jpg',
      caption: '图4-31 正常人和高血压患者的压力感受性反射：颈动脉窦、主动脉弓压力感受器、传入神经、延髓心血管中枢、传出神经',
      w: 911, h: 856
    }],
    // 冠脉、脑与肺循环的特点
    'kp-physio-ch4-s5-01': [{
      fig: 'fig-10',
      src: '教材/图/physiology/ch04/fig-10.jpg',
      caption: '图4-33 一个心动周期中左、右冠状动脉血流变化情况：收缩期冠脉血流减少、舒张期冠脉血流增多',
      w: 911, h: 856
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-physio-ch9.js — 生理第九章感觉器官配图挂载
(function(){
  var FIGS = {
    'kp-physio-ch9-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/physiology/ch09/fig-01.jpg',
      caption: '图9-9 人右眼的水平切面示意图：角膜、虹膜、晶状体、玻璃体、视网膜、脉络膜、巩膜、视神经',
      w: 911, h: 856
    }],
    'kp-physio-ch9-s2-01': [{
      fig: 'fig-02',
      src: '教材/图/physiology/ch09/fig-02.jpg',
      caption: '图9-25 人耳的结构示意图：外耳（耳廓、外耳道）、中耳（鼓膜、听小骨）、内耳（耳蜗、前庭、半规管）',
      w: 911, h: 856
    }],
    'kp-physio-ch9-s2-02': [{
      fig: 'fig-03',
      src: '教材/图/physiology/ch09/fig-03.jpg',
      caption: '图9-26 耳蜗纵切面和耳蜗管横切面示意图：前庭阶、鼓阶、蜗管、基底膜、盖膜、毛细胞',
      w: 911, h: 856
    }],
    'kp-physio-ch9-s1-03': [{
      fig: 'fig-04',
      src: '教材/图/physiology/ch09/fig-04.jpg',
      caption: '图9-22 视觉传入通路和视皮层投射规律示意图：视网膜节细胞、视交叉、外侧膝状体、视皮层',
      w: 911, h: 856
    }],
    'kp-physio-ch9-s2-03': [
      {
        fig: 'fig-05',
        src: '教材/图/physiology/ch09/fig-05.jpg',
        caption: '图9-28 不同频率的纯音引起基底膜不同部位的位移：高频声波在蜗底、低频声波在蜗顶',
        w: 911, h: 856
      },
      {
        fig: 'fig-07',
        src: '教材/图/physiology/ch09/fig-07.jpg',
        caption: '图9-27 声波振动引起基底膜位移的模式图：行波学说、基底膜振动从蜗底向蜗顶传播',
        w: 1423, h: 951
      }
    ],
    'kp-physio-ch9-s2-04': [{
      fig: 'fig-08',
      src: '教材/图/physiology/ch09/fig-08.jpg',
      caption: '图9-32 前庭器官中毛细胞顶部纤毛受力情况与电位变化关系示意图：动纤毛、静纤毛、去极化、超极化',
      w: 1305, h: 728
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-physio-ch10.js — 生理第十章神经系统配图挂载
(function(){
  var FIGS = {
    'kp-physio-ch10-s2-01': [{
      fig: 'fig-01',
      src: '教材/图/physiology/ch10/fig-01.jpg',
      caption: '图10-6 突触的微细结构模式图：突触前膜、突触囊泡、突触间隙、突触后膜、受体',
      w: 911, h: 856
    }, {
      fig: 'fig-02',
      src: '教材/图/physiology/ch10/fig-02.jpg',
      caption: '图10-8 兴奋性突触后电位（EPSP）和抑制性突触后电位（IPSP）的产生示意图',
      w: 911, h: 798
    }],
    'kp-physio-ch10-s3-01': [{
      fig: 'fig-03',
      src: '教材/图/physiology/ch10/fig-03.jpg',
      caption: '图10-16 回返抑制的示意图：兴奋性神经元、抑制性中间神经元（闰绍细胞）、负反馈回路',
      w: 911, h: 856
    }, {
      fig: 'fig-04',
      src: '教材/图/physiology/ch10/fig-04.jpg',
      caption: '图10-17 突触前抑制和突触前易化的神经元联系方式及机制示意图',
      w: 911, h: 856
    }],
    'kp-physio-ch10-s5-01': [{
      fig: 'fig-05',
      src: '教材/图/physiology/ch10/fig-05.jpg',
      caption: '图10-21 肌梭在不同长度状态下传入神经纤维放电改变的示意图：牵张反射基础',
      w: 911, h: 856
    }],
    'kp-physio-ch10-s5-02': [{
      fig: 'fig-06',
      src: '教材/图/physiology/ch10/fig-06.jpg',
      caption: '图10-28 自主神经系统结构模式图：交感神经、副交感神经、节前纤维、节后纤维、神经节',
      w: 911, h: 856
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-physio-ch11.js — 生理第十一章内分泌配图挂载
(function(){
  var FIGS = {
    'kp-physio-ch11-s2-01': [{
      fig: 'fig-01',
      src: '教材/图/physiology/ch11/fig-01.jpg',
      caption: '图11-8 下丘脑-垂体系统与外周内分泌腺体及器官的功能联系示意图：腺垂体、神经垂体、靶腺轴',
      w: 911, h: 856
    }],
    'kp-physio-ch11-s5-01': [{
      fig: 'fig-02',
      src: '教材/图/physiology/ch11/fig-02.jpg',
      caption: '图11-14 甲状腺激素的合成与分泌：碘活化、酪氨酸碘化、偶联、甲状腺球蛋白、释放',
      w: 911, h: 856
    }],
    'kp-physio-ch11-s6-01': [{
      fig: 'fig-03',
      src: '教材/图/physiology/ch11/fig-03.jpg',
      caption: '图11-16 下丘脑-垂体-甲状腺轴及甲状腺激素分泌的调节：TRH、TSH、T3/T4负反馈',
      w: 911, h: 500
    }],
    'kp-physio-ch11-s10-01': [{
      fig: 'fig-04',
      src: '教材/图/physiology/ch11/fig-04.jpg',
      caption: '图11-19 血钙稳态的调节：甲状旁腺激素（升血钙）、降钙素（降血钙）、维生素D3（升血钙）',
      w: 911, h: 856
    }],
    'kp-physio-ch11-s9-01': [{
      fig: 'fig-05',
      src: '教材/图/physiology/ch11/fig-05.jpg',
      caption: '图11-23 葡萄糖刺激胰岛β细胞分泌胰岛素的机制：葡萄糖转运、代谢、ATP敏感钾通道、钙通道、胰岛素释放',
      w: 911, h: 856
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-physio-ch12.js — 生理第十二章生殖配图挂载
(function(){
  var FIGS = {
    'kp-physio-ch12-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/physiology/ch12/fig-01.jpg',
      caption: '图12-2 睾丸生精过程：精原细胞、初级精母细胞、次级精母细胞、精子细胞、精子',
      w: 911, h: 856
    }],
    'kp-physio-ch12-s2-01': [{
      fig: 'fig-02',
      src: '教材/图/physiology/ch12/fig-02.jpg',
      caption: '图12-4 下丘脑-垂体-睾丸轴的功能联系：GnRH、FSH、LH、睾酮、负反馈',
      w: 911, h: 755
    }],
    'kp-physio-ch12-s3-01': [{
      fig: 'fig-03',
      src: '教材/图/physiology/ch12/fig-03.jpg',
      caption: '图12-5 卵巢及各级卵泡结构示意图：原始卵泡、初级卵泡、次级卵泡、成熟卵泡、排卵、黄体',
      w: 911, h: 856
    }],
    'kp-physio-ch12-s5-01': [{
      fig: 'fig-04',
      src: '教材/图/physiology/ch12/fig-04.jpg',
      caption: '图12-8 月经周期中生殖激素、卵巢和子宫内膜变化：卵泡期、排卵期、黄体期，FSH/LH/雌激素/孕激素同步变化',
      w: 911, h: 856
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-physio-ch5.js — 生理第五章呼吸配图挂载
(function(){
  var FIGS = {
    'kp-physio-ch5-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/physiology/ch05/fig-01.jpg',
      caption: '图5-1 呼吸全过程示意图：外呼吸（肺通气+肺换气）、气体运输、内呼吸（组织换气）',
      w: 1131, h: 955
    }],
    'kp-physio-ch5-s2-01': [{
      fig: 'fig-02',
      src: '教材/图/physiology/ch05/fig-02.jpg',
      caption: '图5-7 肺容积和肺容量图解：潮气量、补吸气量、补呼气量、余气量、深吸气量、功能余气量、肺活量、肺总量',
      w: 860, h: 714
    }],
    'kp-physio-ch5-s3-01': [{
      fig: 'fig-03',
      src: '教材/图/physiology/ch05/fig-03.jpg',
      caption: '图5-11 肺换气和组织换气示意图：呼吸膜、气体分压差、扩散方向',
      w: 802, h: 1278
    }],
    'kp-physio-ch5-s4-01': [{
      fig: 'fig-04',
      src: '教材/图/physiology/ch05/fig-04.jpg',
      caption: '图5-15 影响氧解离曲线的主要因素：pH、PCO2、温度、2,3-DPG对氧解离曲线的影响',
      w: 945, h: 928
    }],
    'kp-physio-ch5-s5-01': [{
      fig: 'fig-05',
      src: '教材/图/physiology/ch05/fig-05.jpg',
      caption: '图5-20 外周化学感受器的位置（A）、颈动脉体的组织结构（B）和Ⅰ型细胞对化学因素刺激的反应（C）',
      w: 1821, h: 2078
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-physio-ch6.js — 生理第六章消化配图挂载
(function(){
  var FIGS = {
    'kp-physio-ch6-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/physiology/ch06/fig-01.jpg',
      caption: '图6-2 消化道内在神经丛与外来自主神经的关系示意图：黏膜下丛、肌间丛、交感、副交感',
      w: 1308, h: 831
    }],
    'kp-physio-ch6-s2-01': [{
      fig: 'fig-02',
      src: '教材/图/physiology/ch06/fig-02.jpg',
      caption: '图6-5 胃黏膜壁细胞分泌盐酸的基本过程模式图：H+-K+ATP酶、Cl-通道、碳酸酐酶',
      w: 1166, h: 908
    }],
    'kp-physio-ch6-s3-01': [
      {
        fig: 'fig-03',
        src: '教材/图/physiology/ch06/fig-03.jpg',
        caption: '图6-10 胃蠕动示意图：容受性舒张、蠕动、排空',
        w: 1426, h: 412
      },
      {
        fig: 'fig-04',
        src: '教材/图/physiology/ch06/fig-04.jpg',
        caption: '图6-7 消化期胃液分泌的时相及其调节：头期、胃期、肠期的分泌量与调节机制',
        w: 1564, h: 1136
      }
    ]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-physio-ch7.js — 生理第七章能量代谢与体温配图挂载
(function(){
  var FIGS = {
    'kp-physio-ch7-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/physiology/ch07/fig-01.jpg',
      caption: '图7-2 体表面积测算图：根据身高和体重查体表面积',
      w: 726, h: 921
    }],
    'kp-physio-ch7-s3-01': [{
      fig: 'fig-02',
      src: '教材/图/physiology/ch07/fig-02.jpg',
      caption: '图7-4 不同环境温度下人体体温的分布状态：核心温度、表层温度',
      w: 1148, h: 823
    }],
    'kp-physio-ch7-s4-01': [{
      fig: 'fig-03',
      src: '教材/图/physiology/ch07/fig-03.jpg',
      caption: '图7-6 下丘脑温度对肌紧张、战栗产热和蒸发散热的影响：体温调节中枢',
      w: 1148, h: 823
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-anatomy-ch1.js — 解剖第一章运动系统配图挂载
(function(){
  var FIGS = {
    'kp-anatomy-ch1-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/anatomy/ch01/fig-01.jpg',
      caption: '图1-1 全身骨骼：中轴骨（颅骨、椎骨、胸骨、肋骨）、附肢骨（上肢骨、下肢骨）',
      w: 1383, h: 949
    }],
    'kp-anatomy-ch1-s1-02': [{
      fig: 'fig-02',
      src: '教材/图/anatomy/ch01/fig-02.jpg',
      caption: '图1-3 长骨的构造：骨干、骨骺、骨密质、骨松质、骨髓腔、骨膜、关节软骨',
      w: 523, h: 1085
    }],
    'kp-anatomy-ch1-s2-01': [{
      fig: 'fig-04',
      src: '教材/图/anatomy/ch01/fig-04.jpg',
      caption: '图1-6 胸椎：椎体、椎弓、椎孔、横突肋凹、上关节突、下关节突、棘突',
      w: 1588, h: 933
    }],
    'kp-anatomy-ch1-s2-02': [{
      fig: 'fig-05',
      src: '教材/图/anatomy/ch01/fig-05.jpg',
      caption: '图1-12 骶骨和尾骨：骶骨底、岬、骶前孔、骶后孔、骶管、骶角、尾骨',
      w: 1241, h: 1826
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-anatomy-ch2.js — 解剖第二章消化系统配图挂载
(function(){
  var FIGS = {
    'kp-anatomy-ch2-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/anatomy/ch02/fig-01.jpg',
      caption: '图2-1 消化系统模式图：消化管（口腔、咽、食管、胃、小肠、大肠）、消化腺（唾液腺、肝、胰）',
      w: 1038, h: 1497
    }],
    'kp-anatomy-ch2-s2-01': [{
      fig: 'fig-02',
      src: '教材/图/anatomy/ch02/fig-02.jpg',
      caption: '图2-7 舌（背面）：舌尖、舌体、舌根、舌系带、舌下阜、舌下襞、菌状乳头、轮廓乳头、叶状乳头',
      w: 1124, h: 1046
    }],
    'kp-anatomy-ch2-s4-01': [{
      fig: 'fig-03',
      src: '教材/图/anatomy/ch02/fig-03.jpg',
      caption: '图2-18 肝（前面观）：肝左叶、肝右叶、镰状韧带、肝圆韧带、胆囊、膈面',
      w: 1374, h: 1019
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-anatomy-ch3.js — 解剖第三章呼吸系统配图挂载
(function(){
  var FIGS = {
    'kp-anatomy-ch3-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/anatomy/ch03/fig-01.jpg',
      caption: '图3-1 呼吸系统全貌：鼻、咽、喉、气管、主支气管、肺',
      w: 1351, h: 1462
    }],
    'kp-anatomy-ch3-s2-01': [{
      fig: 'fig-02',
      src: '教材/图/anatomy/ch03/fig-02.jpg',
      caption: '图3-15 喉（后正中切开）及平静呼吸、发声时的声带变化：前庭襞、声襞、声门裂',
      w: 1583, h: 1363
    }],
    'kp-anatomy-ch3-s3-01': [{
      fig: 'fig-03',
      src: '教材/图/anatomy/ch03/fig-03.jpg',
      caption: '图3-18 肺的形态：尖、底、肋面、纵隔面、心切迹、左肺小舌、肺门、肺根',
      w: 1689, h: 908
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-anatomy-ch4.js — 解剖第四章泌尿系统配图挂载
(function(){
  var FIGS = {
    'kp-anatomy-ch4-s1-01': [
      {
        fig: 'fig-01',
        src: '教材/图/anatomy/ch04/fig-01.jpg',
        caption: '图4-7 肾的结构：肾皮质、肾髓质、肾锥体、肾乳头、肾小盏、肾大盏、肾盂',
        w: 712, h: 632
      },
      {
        fig: 'fig-05',
        src: '教材/图/anatomy/ch04/fig-05.jpg',
        caption: '图4-4 肾的位置：肾脊柱、腰大肌、腰方肌、肾的毗邻关系',
        w: 1046, h: 1054
      }
    ],
    'kp-anatomy-ch4-s1-02': [{
      fig: 'fig-02',
      src: '教材/图/anatomy/ch04/fig-02.jpg',
      caption: '图4-8 肾的被膜（水平切面）：纤维囊、脂肪囊、肾筋膜',
      w: 718, h: 841
    }],
    'kp-anatomy-ch4-s1-03': [{
      fig: 'fig-03',
      src: '教材/图/anatomy/ch04/fig-03.jpg',
      caption: '图4-10 肾的血管与肾段：肾动脉、肾段动脉、肾段划分',
      w: 1594, h: 824
    }],
    'kp-anatomy-ch4-s3-01': [
      {
        fig: 'fig-04',
        src: '教材/图/anatomy/ch04/fig-04.jpg',
        caption: '图4-16 膀胱（男性盆腔正中矢状切面）：膀胱尖、膀胱体、膀胱底、膀胱颈、尿道内口、输尿管口',
        w: 1400, h: 1061
      },
      {
        fig: 'fig-06',
        src: '教材/图/anatomy/ch04/fig-06.jpg',
        caption: '图4-14 膀胱侧面观：膀胱尖、膀胱体、膀胱底、膀胱颈、耻骨联合',
        w: 1078, h: 726
      }
    ]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
/* 全库孤儿题字段回填：只补 course / chapter，幂等写入，不覆盖已有值 */
(function(){
  if (typeof DATA === "undefined" || !DATA.quiz || !DATA.kp) return;

  /* B 类：无 kpIds、无法从 kp 反推，按题干人工判定（均为泌尿系统结石题） */
  var B_MAP = {
    "q-stone-c1-01": ["surgery", "第五十四章 泌尿系统结石"],
    "q-stone-c3-01": ["surgery", "第五十四章 泌尿系统结石"],
    "q-stone-c3-02": ["surgery", "第五十四章 泌尿系统结石"],
    "q-stone-c6-01": ["surgery", "第五十四章 泌尿系统结石"],
    "q-stone-c6-02": ["surgery", "第五十四章 泌尿系统结石"],
    "q-stone-c8-02": ["surgery", "第五十四章 泌尿系统结石"],
    /* B 类第二批：无 kpIds，按题干判定章（q11 黄疸归属两可，暂不填，留人工） */
    "q1": ["internal", "第六章肺部感染性疾病"],
    "q2": ["internal", "第五章消化性溃疡"],
    "q3": ["internal", "第三章缺铁性贫血"],
    "q4": ["internal", "第三章缺铁性贫血"],
    "q5": ["anatomy", "第九章神经系统"],
    "q6": ["anatomy", "第七章脉管系统"],
    "q7": ["internal", "第二章心力衰竭"],
    "q8": ["diagnostics", "第一节 发热"],
    "q10": ["infectious", "第三章病毒性疾病"],
    "q12": ["internal", "第五章消化性溃疡"],
    "q11": ["internal", "第十八章肝外胆系结石及炎症"],
    "q13": ["pathophysio", "第十三章休克"],
    "q14": ["internal", "第六章肺部感染性疾病"],
    "q-case-t2dm-01-1": ["internal", "第八章糖尿病"],
    "q-case-t2dm-01-2": ["internal", "第八章糖尿病"],
    "q-case-t2dm-01-3": ["internal", "第八章糖尿病"],
    "q-case-t2dm-01-4": ["internal", "第八章糖尿病"],
    "q-case-t2dm-01-5": ["internal", "第八章糖尿病"],
    "q-case-t2dm-01-7": ["internal", "第八章糖尿病"]
  };

  var filledCourse = 0, filledChapter = 0;
  var noCourse = [], noChapter = [], cross = [];

  DATA.quiz.forEach(function(q){
    var kps = (q.kpIds || []).map(function(id){ return DATA.kp[id]; }).filter(Boolean);
    var m = B_MAP[q.id];
    var c = kps.length ? kps[0].course : (m ? m[0] : null);
    var ch = kps.length ? kps[0].chapter : (m ? m[1] : null);

    if (kps.length > 1) {
      var set = {};
      kps.forEach(function(k){ set[(k.course || "?") + "|" + (k.chapter || "?")] = 1; });
      if (Object.keys(set).length > 1) cross.push(q.id + " → 取 " + ch);
    }
    if (!q.course && c) { q.course = c; filledCourse++; }
    if (!q.chapter && ch) { q.chapter = ch; filledChapter++; }
    if (!q.course) noCourse.push(q.id);
    if (!q.chapter) noChapter.push(q.id);
  });

  console.log("[quiz-fields-backfill] 补 course：" + filledCourse + "，补 chapter：" + filledChapter +
    "，跨章题：" + cross.length + "，仍缺 course：" + noCourse.length + "，仍缺 chapter：" + noChapter.length);
  if (cross.length) console.log("[quiz-fields-backfill] 跨章明细：" + cross.join("；"));
  if (noCourse.length) console.log("[quiz-fields-backfill] 待人工：" + noCourse.slice(0, 20).join(","));

  /* 补丁脚本晚于首屏渲染执行，若当前正停在题/每日一练页，触发一次重渲染以使用补齐后的数据 */
  try {
    if (/^#\/(quiz|daily|mistakes|review)/.test(location.hash)) {
      window.dispatchEvent(new Event("hashchange"));
    }
  } catch (e) {}
})();

;
/* 自测练习筛选区改造（外壳层）：章节下拉 + 更多筛选 + 已选条件条
   原则：筛选逻辑与数据一行不动。原 DOM 的 .course-tab / #qzChTabs / .qz-state-row / .qz-filters
   仍是唯一状态源，新 UI 通过触发原锚点复用它，不在补丁里另存一份筛选状态。 */
(function(){
  if (typeof DATA === "undefined" || !DATA.quiz) return;

  var LS_KEY = "medstudy.qzFilter.v1";
  var SIG = "", BUILT_COURSE = null, MUTING = false;

  function qa(s){ return document.querySelector(s); }
  function qall(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function esc(s){ return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  /* ---------- 读取当前筛选（从原 DOM 反推，不复制业务状态） ---------- */
  function courseAnchor(){
    var a = qall(".course-tab a").filter(function(x){ return x.classList.contains("active"); })[0];
    return a || null;
  }
  function chapterAnchor(){
    var a = qall("#qzChTabs a").filter(function(x){ return x.classList.contains("active"); })[0];
    return a || null;
  }
  function statusAnchor(){
    var a = qall(".qz-state-row [data-st]").filter(function(x){ return x.style.fontWeight === "600"; })[0];
    return a || null;
  }
  function filterAnchor(k){
    var a = qall('.qz-filters a[data-k="' + k + '"].active')[0];
    return a || null;
  }
  function curCourse(){ var a = courseAnchor(); return a ? (a.dataset.f || "all") : "all"; }
  function curChapter(){ var a = chapterAnchor(); return a ? (a.dataset.ch || "all") : "all"; }
  function curStatus(){ var a = statusAnchor(); return a ? a.dataset.st : "all"; }
  function curFilter(k){ var a = filterAnchor(k); return a ? a.dataset.v : "all"; }

  function anchorById(list, key, val){
    for (var i = 0; i < list.length; i++){ if (list[i].dataset[key] === val) return list[i]; }
    return null;
  }

  /* ---------- 章节分组与题数（分组顺序取自 courses.chapters，不按字典序） ---------- */
  function groupMap(cid){
    var c = (typeof courseOf === "function") ? courseOf(cid) : null;
    var map = {};
    if (c && Array.isArray(c.chapters)){
      var cur = null;
      c.chapters.forEach(function(ch){
        var n = (ch && (ch.name || ch.title)) || "";
        if (/^第[一二三四五六七八九十百]+篇/.test(n)){ cur = { title: n }; }
        else if (n){ if (!cur) cur = { title: (c.name || "本章") }; map[n] = cur.title; }
      });
    }
    return map;
  }
  function chapterCounts(cid){
    var m = {};
    DATA.quiz.forEach(function(q){
      if (q.course !== cid) return;
      var ch = (typeof qChapterOf === "function" ? qChapterOf(q) : q.chapter) || "未关联";
      m[ch] = (m[ch] || 0) + 1;
    });
    return m;
  }

  /* ---------- 课程标签左右滑动 ---------- */
  function bindCourseSlide(ct, prevBtn, nextBtn){
    if (!ct) return;
    function maxScroll(){ return Math.max(0, ct.scrollWidth - ct.clientWidth); }
    function updateArrows(){
      var max = maxScroll();
      var has = max > 4;
      if (prevBtn){
        prevBtn.hidden = !has;
        prevBtn.disabled = !has || ct.scrollLeft <= 2;
      }
      if (nextBtn){
        nextBtn.hidden = !has;
        nextBtn.disabled = !has || ct.scrollLeft >= max - 2;
      }
    }
    function step(dir){
      var delta = Math.max(180, Math.round(ct.clientWidth * 0.72));
      if (ct.scrollTo) ct.scrollTo({ left: ct.scrollLeft + dir * delta, behavior: "smooth" });
      else ct.scrollLeft += dir * delta;
      setTimeout(updateArrows, 320);
    }
    function revealAnchor(a){
      if (!a) return;
      var al = a.offsetLeft, ar = al + a.offsetWidth;
      if (al < ct.scrollLeft) ct.scrollLeft = Math.max(0, al - 8);
      else if (ar > ct.scrollLeft + ct.clientWidth) ct.scrollLeft = ar - ct.clientWidth + 8;
      updateArrows();
    }
    if (prevBtn) prevBtn.onclick = function(e){ e.preventDefault(); e.stopPropagation(); step(-1); };
    if (nextBtn) nextBtn.onclick = function(e){ e.preventDefault(); e.stopPropagation(); step(1); };
    ct.addEventListener("scroll", function(){ updateArrows(); }, { passive: true });
    ct.addEventListener("click", function(e){
      var a = (e.target && e.target.closest) ? e.target.closest("a") : null;
      if (a) setTimeout(function(){ revealAnchor(a); }, 30);
    });
    /* 鼠标：按住左右拖动标签栏 */
    var down = false, moved = false, startX = 0, startL = 0;
    function onDragMove(e){
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 5){ moved = true; e.preventDefault(); ct.scrollLeft = startL - dx; }
    }
    function onDragEnd(){
      if (!down) return;
      down = false; ct.classList.remove("qzf-dragging");
      window.removeEventListener("pointermove", onDragMove);
      window.removeEventListener("pointerup", onDragEnd);
      window.removeEventListener("pointercancel", onDragEnd);
      if (moved) setTimeout(function(){ moved = false; }, 80);
      updateArrows();
    }
    ct.addEventListener("pointerdown", function(e){
      if (e.pointerType === "touch" || e.pointerType === "pen") return; /* 触屏走浏览器原生惯性滑动 */
      if (e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startL = ct.scrollLeft;
      ct.classList.add("qzf-dragging");
      window.addEventListener("pointermove", onDragMove, { passive: false });
      window.addEventListener("pointerup", onDragEnd);
      window.addEventListener("pointercancel", onDragEnd);
    });
    ct.addEventListener("click", function(e){
      if (moved){ e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    /* 鼠标滚轮在标签栏上直接转换为左右滑动 */
    ct.addEventListener("wheel", function(e){
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if (maxScroll() <= 4) return;
      e.preventDefault();
      ct.scrollLeft += e.deltaY;
      updateArrows();
    }, { passive: false });
    if (typeof ResizeObserver !== "undefined"){ try{ new ResizeObserver(updateArrows).observe(ct); }catch(_){} }
    setTimeout(updateArrows, 0);
    updateArrows();
  }

  /* ---------- 构建外壳 ---------- */
  function build(){
    var filters = qa(".qz-filters");
    if (!filters) return;
    var ct = qa(".course-tab");
    var stateRow = qa(".qz-state-row");
    var chTabs = qa("#qzChTabs");
    if (!ct || !stateRow || !chTabs) return;

    /* 清掉历史脏数据产生的空课程标签（没有 course 的题不应出现空胶囊） */
    qall(".course-tab a").forEach(function(a){
      var f = a.dataset ? a.dataset.f : "";
      if (!f || f === "undefined" || f === "null" || !String(a.textContent || "").trim()){
        if (a.parentNode) a.parentNode.removeChild(a);
      }
    });

    if (ct.classList) ct.classList.add("qzf-x");
    /* 把课程标签放进“左右按钮夹住”的滑动外壳里 */
    var row = document.createElement("div");
    row.className = "qzf-course-row";
    ct.parentNode.insertBefore(row, ct);
    var prevC = document.createElement("button");
    prevC.type = "button"; prevC.className = "qzf-scroll-btn qzf-scroll-prev";
    prevC.setAttribute("aria-label", "向左滑动课程"); prevC.title = "向左滑动课程"; prevC.innerHTML = "‹";
    var nextC = document.createElement("button");
    nextC.type = "button"; nextC.className = "qzf-scroll-btn qzf-scroll-next";
    nextC.setAttribute("aria-label", "向右滑动课程"); nextC.title = "向右滑动课程"; nextC.innerHTML = "›";
    row.appendChild(prevC); row.appendChild(ct); row.appendChild(nextC);

    var bar = document.createElement("div");
    bar.className = "qzf-bar";
    bar.innerHTML =
      '<div class="qzf-ch-wrap">' +
        '<button type="button" class="ch-select" id="qzfChBtn"><span class="lbl">选择章节 ▾</span><span class="clr" id="qzfChClr" title="清除章节" style="display:none">×</span></button>' +
      '</div>' +
      '<div class="qzf-more-wrap">' +
        '<button type="button" class="qzf-more-btn" id="qzfMoreBtn"><span class="lbl">更多筛选</span><span class="qzf-dot" id="qzfMoreDot" style="display:none"></span><span class="cnt" id="qzfMoreCnt"></span></button>' +
      '</div>';

    /* 面板放在按钮下方、按行内抽屉展开（不依赖浮层层级，移动端更稳） */
    var dock = document.createElement("div");
    dock.className = "qzf-dock";
    dock.id = "qzfDock";
    dock.innerHTML =
      '<div class="qzf-pop" id="qzfChPop" hidden>' +
        '<input type="search" class="qzf-search" id="qzfChSearch" placeholder="搜索章节名，例如 泌尿、第五十四章" autocomplete="off">' +
        '<div class="qzf-ch-list" id="qzfChList"></div>' +
      '</div>' +
      '<div class="qzf-pop qzf-more-pop" id="qzfMorePop" hidden><div id="qzfMoreBody"></div></div>';

    var stWrap = document.createElement("div");
    stWrap.className = "qzf-status";

    var chips = document.createElement("div");
    chips.className = "qzf-chips";
    chips.id = "qzfChips";
    chips.hidden = true;

    row.parentNode.insertBefore(bar, row.nextSibling);
    bar.parentNode.insertBefore(dock, bar.nextSibling);
    dock.parentNode.insertBefore(stWrap, dock.nextSibling);
    stWrap.appendChild(stateRow);
    stWrap.parentNode.insertBefore(chips, stWrap.nextSibling);
    qa("#qzfMoreBody").appendChild(filters);   /* 原筛选行整块搬进「更多筛选」面板，绑定不变 */

    bind();
    bindCourseSlide(ct, prevC, nextC);
    BUILT_COURSE = null; SIG = "";
    refresh(true);
    restore();   /* 每次进入本视图都按记忆恢复 */
  }

  /* ---------- 面板开合（行内抽屉，展开时把内容下推） ---------- */
  function openPop(pop){
    if (!pop) return;
    pop.hidden = false;
    pop.style.maxHeight = "320px";
  }
  function closePops(){
    var p1 = qa("#qzfChPop"), p2 = qa("#qzfMorePop");
    if (p1) p1.hidden = true;
    if (p2) p2.hidden = true;
  }

  function bind(){
    var btn = qa("#qzfChBtn"), pop = qa("#qzfChPop"), search = qa("#qzfChSearch");
    var moreBtn = qa("#qzfMoreBtn"), morePop = qa("#qzfMorePop"), clr = qa("#qzfChClr");
    if (btn && pop){
      btn.onclick = function(e){
        if (e.target && e.target.id === "qzfChClr") return;
        if (pop.hidden){ if (morePop) morePop.hidden = true; openPop(pop); }
        else pop.hidden = true;
        if (!pop.hidden && search){ search.value = ""; filterList(""); }
      };
      pop.onclick = function(e){ e.stopPropagation(); };
    }
    if (clr){
      clr.onclick = function(e){
        e.stopPropagation();
        var all = anchorById(qall("#qzChTabs a"), "ch", "all");
        if (all) all.click();
        pop.hidden = true;
      };
    }
    if (search){
      search.oninput = function(){ filterList(search.value); };
      search.onkeydown = function(e){ if (e.key === "Escape"){ pop.hidden = true; } };
    }
    if (moreBtn && morePop){
      moreBtn.onclick = function(e){
        e.stopPropagation();
        if (morePop.hidden){ if (pop) pop.hidden = true; openPop(morePop); }
        else morePop.hidden = true;
      };
      morePop.onclick = function(e){ e.stopPropagation(); };
    }
    /* 点击面板外收起（滚动不再关闭，面板本身就在文档流里） */
    document.addEventListener("click", function(e){
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest(".qzf-ch-wrap") || t.closest(".qzf-more-wrap") || t.closest(".qzf-dock")) return;
      closePops();
    });
    /* 章节列表点击：转成对原锚点的点击 */
    var list = qa("#qzfChList");
    if (list){
      list.onclick = function(e){
        var item = (e.target && e.target.closest) ? e.target.closest(".qzf-item") : null;
        if (!item) return;
        var ch = item.dataset.ch;
        var a = anchorById(qall("#qzChTabs a"), "ch", ch);
        if (a) a.click();
        if (pop) pop.hidden = true;
      };
    }
    /* 原控件的点击 → 刷新外壳（原处理器已先执行） */
    qa("#qzChTabs").addEventListener("click", function(){ setTimeout(function(){ refresh(); save(); }, 0); });
    qa(".qz-state-row").addEventListener("click", function(){ setTimeout(function(){ refresh(); save(); }, 0); });
    qa(".qz-filters").addEventListener("click", function(){ setTimeout(function(){ refresh(); save(); }, 0); });
    qa(".course-tab").addEventListener("click", function(){ setTimeout(function(){ BUILT_COURSE = null; refresh(); save(); }, 0); });
    var sh = qa("#btnShuffle");
    if (sh) sh.addEventListener("click", function(){ setTimeout(function(){ BUILT_COURSE = null; refresh(); save(); }, 0); });
  }

  /* ---------- 章节列表 ---------- */
  function rebuildChapterList(){
    var list = qa("#qzfChList"); if (!list) return;
    var cid = curCourse();
    var chap = curChapter();
    var counts = chapterCounts(cid);
    var gm = groupMap(cid);

    var allN = 0;
    DATA.quiz.forEach(function(q){ if (cid === "all" || q.course === cid) allN++; });

    if (cid === "all"){
      list.innerHTML = '<div class="qzf-item on" data-ch="all"><span class="n">全部章节</span><span class="c">' + allN + ' 题</span></div>' +
                       '<div class="qzf-hint">先在「学科」里选一门课，才能按章节筛选。</div>';
      return;
    }

    var anchors = qall("#qzChTabs a").filter(function(a){ return a.dataset.ch && a.dataset.ch !== "all"; });
    var byGroup = {}, order = [];
    anchors.forEach(function(a){
      var name = a.dataset.ch;
      var g = gm[name] || "其他";
      if (!byGroup[g]){ byGroup[g] = []; order.push(g); }
      byGroup[g].push(name);
    });
    /* 分组标题按 courses.chapters 中的篇顺序重排；不属于任何篇的组排最后 */
    var seq = [];
    if (typeof courseOf === "function"){
      var c = courseOf(cid);
      if (c && Array.isArray(c.chapters)) c.chapters.forEach(function(ch){ var n = (ch && (ch.name || ch.title)) || ""; if (/^第[一二三四五六七八九十百]+篇/.test(n) && order.indexOf(n) >= 0 && seq.indexOf(n) < 0) seq.push(n); });
    }
    order.forEach(function(g){ if (seq.indexOf(g) < 0) seq.push(g); });

    var html = '<div class="qzf-item' + (chap === "all" ? " on" : "") + '" data-ch="all"><span class="n">全部章节</span><span class="c">' + allN + ' 题</span></div>';
    seq.forEach(function(g){
      var names = byGroup[g];
      if (!names) return;
      html += '<details class="qzf-grp" open><summary class="qzf-grp-hd"><span class="qzf-grp-t">' + esc(g) + '</span><span class="c">' + names.length + ' 章</span></summary>';
      names.forEach(function(name){
        html += '<div class="qzf-item' + (chap === name ? " on" : "") + '" data-ch="' + esc(name) + '"><span class="n">' + esc(name) + '</span><span class="c">' + (counts[name] || 0) + ' 题</span></div>';
      });
      html += '</details>';
    });
    list.innerHTML = html;
  }

  function filterList(kw){
    var list = qa("#qzfChList"); if (!list) return;
    var q = String(kw || "").trim().toLowerCase();
    var items = qall("#qzfChList .qzf-item");
    items.forEach(function(it){
      var hit = !q || it.textContent.toLowerCase().indexOf(q) >= 0;
      it.style.display = hit ? "" : "none";
    });
    qall("#qzfChList .qzf-grp").forEach(function(g){
      var kids = Array.prototype.slice.call(g.querySelectorAll(".qzf-item"));
      var any = kids.some(function(k){ return k.style.display !== "none"; });
      g.style.display = any ? "" : "none";
      if (q && any) g.open = true;
    });
  }

  /* ---------- 刷新外壳显示 ---------- */
  function refresh(force){
    if (!qa(".qzf-bar")) return;
    var cid = curCourse(), chap = curChapter(), st = curStatus();
    var t = curFilter("type"), d = curFilter("diff"), l = curFilter("lv");
    if (cid !== BUILT_COURSE){ BUILT_COURSE = cid; rebuildChapterList(); }

    var sig = [cid, chap, st, t, d, l].join("|") + "#" + (qa("#qzCount") ? qa("#qzCount").textContent : "");
    if (!force && sig === SIG) return;
    SIG = sig;

    /* 章节按钮 */
    var btn = qa("#qzfChBtn"), clr = qa("#qzfChClr");
    if (btn){
      var ca = chapterAnchor();
      var isAll = !ca || ca.dataset.ch === "all";
      btn.querySelector(".lbl").textContent = isAll ? "选择章节 ▾" : (ca.dataset.ch + " ▾");
      btn.classList.toggle("sel", !isAll);
      if (clr) clr.style.display = isAll ? "none" : "";
      btn.title = isAll ? "选择章节" : ca.dataset.ch;
    }
    /* 列表选中态 */
    qall("#qzfChList .qzf-item").forEach(function(it){
      it.classList.toggle("on", it.dataset.ch === (ca && ca.dataset.ch ? ca.dataset.ch : "all"));
    });

    /* 更多筛选计数 */
    var n = 0; if (t !== "all") n++; if (d !== "all") n++; if (l !== "all") n++;
    var dot = qa("#qzfMoreDot"), cnt = qa("#qzfMoreCnt"), mb = qa("#qzfMoreBtn");
    if (dot) dot.style.display = n ? "" : "none";
    if (cnt) cnt.textContent = n ? (" · " + n) : "";
    if (mb) mb.classList.toggle("has", n > 0);

    /* 已选条件条 */
    var chips = qa("#qzfChips");
    if (chips){
      var defs = [];
      var co = courseAnchor();
      if (co && co.dataset.f !== "all") defs.push({ k: "course", label: co.textContent, kind: "course", val: co.dataset.f });
      if (ca && ca.dataset.ch !== "all") defs.push({ k: "chapter", label: ca.dataset.ch, kind: "chapter", val: ca.dataset.ch });
      var sa = statusAnchor();
      if (sa && sa.dataset.st !== "all") defs.push({ k: "status", label: sa.textContent.trim(), kind: "status", val: sa.dataset.st });
      [["type","题型"],["diff","难度"],["lv","等级"]].forEach(function(pair){
        var a = filterAnchor(pair[0]);
        if (a && a.dataset.v !== "all") defs.push({ k: pair[0], label: a.textContent.trim(), kind: pair[0], val: a.dataset.v });
      });
      if (!defs.length){ chips.hidden = true; chips.innerHTML = ""; }
      else{
        chips.hidden = false;
        chips.innerHTML = '<span class="qzf-lab">已选：</span><div class="qzf-chip-scroll">' +
          defs.map(function(d){ return '<span class="qzf-chip" data-kind="' + d.kind + '" data-val="' + esc(d.val) + '"><span>' + esc(d.label) + '</span><span class="x" title="移除">×</span></span>'; }).join('<span class="qzf-sep">｜</span>') +
          '</div><button type="button" class="qzf-clear" id="qzfClear">清空全部</button>';
        bindChips();
      }
    }
  }

  function bindChips(){
    var chips = qa("#qzfChips"); if (!chips) return;
    Array.prototype.slice.call(chips.querySelectorAll(".qzf-chip .x")).forEach(function(x){
      x.onclick = function(e){
        e.stopPropagation();
        var chip = x.parentNode;
        var kind = chip.dataset.kind;
        var target = null;
        if (kind === "course") target = anchorById(qall(".course-tab a"), "f", "all");
        else if (kind === "chapter") target = anchorById(qall("#qzChTabs a"), "ch", "all");
        else if (kind === "status") target = anchorById(qall(".qz-state-row [data-st]"), "st", "all");
        else target = anchorById(qall('.qz-filters a[data-k="' + kind + '"]'), "v", "all");
        if (target) target.click();
        setTimeout(function(){ refresh(true); save(); }, 0);
      };
    });
    var cl = chips.querySelector("#qzfClear");
    if (cl) cl.onclick = function(e){
      e.stopPropagation();
      [["course", ".course-tab a", "f"],
       ["chapter", "#qzChTabs a", "ch"],
       ["status", ".qz-state-row [data-st]", "st"],
       ["type", '.qz-filters a[data-k="type"]', "v"],
       ["diff", '.qz-filters a[data-k="diff"]', "v"],
       ["lv", '.qz-filters a[data-k="lv"]', "v"]].forEach(function(row){
        var a = anchorById(qall(row[1]), row[2], "all");
        if (a) a.click();
      });
      setTimeout(function(){ refresh(true); save(); }, 0);
    };
  }

  /* ---------- 底部统计文案 + 总题量挪到标题右侧 ---------- */
  function fixCount(){
    var el = document.getElementById("qzCount"); if (!el) return;
    var txt = (el.textContent || "").trim();
    var m = /^已显示\s*(\d+)\s*\/\s*(\d+)\s*题$/.exec(txt);
    if (m){ el.textContent = "已筛选 " + m[2] + " 题 · 已显示 " + m[1]; }
  }
  function fixHeadTotal(){
    /* 项目/技能/故事专属练习已在副标题给出题量，标题右侧不再叠加全站总量，避免“项目练习共13653题”的误解 */
    if (/[?&](project|skill|story)=/.test(decodeURIComponent(location.hash || ""))) return;
    var head = qa(".page-head"); if (!head) return;
    var sub = head.querySelector(".sub");
    if (sub && /^共\s*\d+\s*题\s*·\s*/.test(sub.textContent)){
      sub.textContent = sub.textContent.replace(/^共\s*\d+\s*题\s*·\s*/, "");
    }
    if (head.querySelector(".qzf-total")) return;
    var h1 = head.querySelector("h1"); if (!h1) return;
    var pill = document.createElement("span");
    pill.className = "qzf-total";
    pill.textContent = "共 " + DATA.quiz.filter(function(q){ return q.status !== 'deprecated'; }).length + " 题";
    pill.title = "全站可练习题量（已排除废弃题）";
    h1.appendChild(pill);
  }

  /* ---------- 记忆筛选 ---------- */
  /* 供主平台在跳转知识点前抓取当前筛选，返回时同步恢复（避免异步重渲染冲掉定位） */
  window.__qzfGet = function(){
    if (!qa(".qz-filters")) return null;
    return {
      course: curCourse(), chapter: curChapter(), st: curStatus(),
      type: curFilter("type"), diff: curFilter("diff"), lv: curFilter("lv")
    };
  };
  function save(){
    try{
      localStorage.setItem(LS_KEY, JSON.stringify({
        course: curCourse(), chapter: curChapter(), st: curStatus(),
        type: curFilter("type"), diff: curFilter("diff"), lv: curFilter("lv")
      }));
    }catch(e){}
  }
  function load(){
    try{ var s = localStorage.getItem(LS_KEY); return s ? JSON.parse(s) : null; }catch(e){ return null; }
  }
  function restore(){
    if (/\b(course=|chapter=)/.test(decodeURIComponent(location.hash || ""))) return;
    var s = load(); if (!s) return;
    if (s.course && s.course !== "all" && s.course !== "undefined" && s.course !== "null" && s.course !== curCourse()){
      var a = anchorById(qall(".course-tab a"), "f", s.course);
      if (a && !a.classList.contains("active")) a.click();
    }
    setTimeout(function(){
      /* 主平台返回时可能已按 quizReturn 同步恢复过筛选，这里只对仍未生效的条件补点，避免无谓重渲染 */
      if (s.chapter && s.chapter !== "all" && s.chapter !== curChapter()){
        var c = anchorById(qall("#qzChTabs a"), "ch", s.chapter);
        if (c) c.click();
      }
      if (s.st && s.st !== "all" && s.st !== curStatus()){
        var st = anchorById(qall(".qz-state-row [data-st]"), "st", s.st);
        if (st) st.click();
      }
      [["type", s.type], ["diff", s.diff], ["lv", s.lv]].forEach(function(p){
        if (p[1] && p[1] !== "all" && p[1] !== curFilter(p[0])){
          var el = anchorById(qall('.qz-filters a[data-k="' + p[0] + '"]'), "v", p[1]);
          if (el) el.click();
        }
      });
      setTimeout(function(){ refresh(true); save(); }, 30);
    }, 40);
  }

  /* ---------- CSS ---------- */
  function injectCss(){
    if (document.getElementById("qzf-style")) return;
    var st = document.createElement("style");
    st.id = "qzf-style";
    st.textContent = [
      '.qz-chapter-tab{display:none!important}',
      '.course-tab.qzf-x{flex-wrap:nowrap;overflow-x:auto;gap:6px;margin-bottom:6px;padding-bottom:1px;scrollbar-width:none;touch-action:pan-x;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}',
      '.course-tab.qzf-x::-webkit-scrollbar{display:none}',
      '.course-tab.qzf-x a{flex:0 0 auto;padding:4px 11px;border-radius:14px;font-size:12.5px}',
      '.qzf-course-row{display:flex;align-items:center;gap:6px;margin-bottom:6px;min-width:0}',
      '.qzf-course-row .course-tab.qzf-x{flex:1 1 auto;min-width:0;margin-bottom:0;padding-bottom:1px;cursor:grab}',
      '.qzf-course-row .course-tab.qzf-x.qzf-dragging{cursor:grabbing;scroll-behavior:auto;user-select:none}',
      '.qzf-scroll-btn{flex:0 0 auto;width:28px;height:28px;border-radius:50%;border:1px solid var(--line2);background:var(--panel);color:var(--text2);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:18px;line-height:1;padding:0;font-family:inherit;transition:opacity .15s,border-color .15s,color .15s,background .15s}',
      '.qzf-scroll-btn:hover{border-color:var(--primary);color:var(--primary2);background:var(--primaryBg)}',
      '.qzf-scroll-btn:active{transform:scale(.94)}',
      '.qzf-scroll-btn[disabled]{opacity:.28;cursor:default;pointer-events:none}',
      '.qzf-scroll-btn[hidden]{display:none}',
      '.qzf-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 6px}',
      '.qzf-ch-wrap,.qzf-more-wrap{position:relative}',
      '.ch-select{display:inline-flex;align-items:center;gap:6px;height:30px;max-width:100%;padding:0 11px;border:1px solid var(--line2);border-radius:15px;background:var(--panel);color:var(--text2);font-size:12.5px;cursor:pointer;font-family:inherit}',
      '.ch-select.sel{border-color:var(--primary);color:var(--primary2);background:var(--primaryBg);font-weight:600}',
      '.ch-select .lbl{max-width:210px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.ch-select .clr{margin-left:0;font-size:14px;color:var(--text3);padding:0 1px}',
      '.ch-select .clr:hover{color:var(--orange)}',
      '.qzf-more-btn{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 11px;border:1px solid var(--line2);border-radius:15px;background:var(--panel);color:var(--text2);font-size:12.5px;cursor:pointer;font-family:inherit}',
      '.qzf-more-btn.has{border-color:var(--primary);color:var(--primary2);background:var(--primaryBg);font-weight:600}',
      '.qzf-dot{width:6px;height:6px;border-radius:50%;background:var(--orange,#ff7d00);display:inline-block}',
      '.qzf-more-btn .cnt{font-size:12px}',
      '.qzf-dock{display:block}',
      '.qzf-pop{position:static;width:100%;max-height:320px;display:flex;flex-direction:column;background:var(--panel);border:1px solid var(--line);border-radius:12px;box-shadow:0 8px 18px rgba(0,0,0,.06);padding:8px;overflow:hidden;margin:2px 0 8px}',
      '.qzf-pop[hidden]{display:none}',
      '.qzf-search{height:30px;flex:0 0 auto;margin-bottom:6px;padding:0 10px;border:1px solid var(--line2);border-radius:8px;background:var(--bg2);color:var(--text);font-size:12.5px;font-family:inherit;outline:none}',
      '.qzf-search:focus{border-color:var(--primary)}',
      '.qzf-ch-list{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch}',
      '.qzf-ch-list .qzf-item{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 10px;border-radius:8px;font-size:12.5px;color:var(--text2);cursor:pointer}',
      '.qzf-ch-list .qzf-item:hover{background:var(--bg2)}',
      '.qzf-ch-list .qzf-item.on{background:var(--primaryBg);color:var(--primary2);font-weight:600}',
      '.qzf-ch-list .qzf-item .n{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.qzf-ch-list .qzf-item .c{flex:0 0 auto;font-size:11.5px;color:var(--text3)}',
      '.qzf-ch-list .qzf-item.on .c{color:var(--primary2)}',
      '.qzf-grp>summary{display:flex;align-items:center;justify-content:flex-start;gap:6px;padding:6px 8px;font-size:11.5px;color:var(--text3);cursor:pointer;user-select:none;list-style:none}',
      '.qzf-grp>summary::-webkit-details-marker{display:none}',
      '.qzf-grp>summary::before{content:"▸";color:var(--text3);font-size:10px}',
      '.qzf-grp[open]>summary::before{content:"▾"}',
      '.qzf-grp>summary .qzf-grp-t{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.qzf-grp>summary .c{flex:0 0 auto;font-size:11px;margin-left:auto}',
      '.qzf-hint{padding:8px 10px;font-size:12px;color:var(--text3);line-height:1.6}',
      '.qzf-more-pop .qz-filters{margin:0;padding:0;border:0;background:transparent;gap:8px}',
      '.qzf-more-pop .qz-frow span{width:52px}',
      '.qzf-more-pop .qz-frow a{padding:3px 10px;font-size:12px}',
      '.qzf-status{margin:0}',
      '.qzf-status .qz-state-row{margin-bottom:6px;gap:8px}',
      '.qzf-status .qz-state-row>span:first-child{font-size:12px}',
      '.qzf-status .qz-state-row [data-st]{padding:2px 9px!important;font-size:12px!important}',
      '.qzf-chips{display:flex;align-items:center;flex-wrap:nowrap;gap:6px;margin:0 0 8px;font-size:12px;color:var(--text3);overflow:hidden}',
      '.qzf-chips[hidden]{display:none}',
      '.qzf-lab{color:var(--text3);flex:0 0 auto}',
      '.qzf-chip-scroll{display:flex;align-items:center;gap:6px;flex:1 1 auto;min-width:0;overflow-x:auto;white-space:nowrap;padding-bottom:1px;scrollbar-width:none}',
      '.qzf-chip-scroll::-webkit-scrollbar{display:none}',
      '.qzf-chip{display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border:1px solid var(--line2);border-radius:11px;background:var(--bg2);color:var(--text2);font-size:12px;max-width:100%}',
      '.qzf-chip span:first-child{max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.qzf-chip .x{cursor:pointer;color:var(--text3);font-size:13px;line-height:1}',
      '.qzf-chip .x:hover{color:var(--orange)}',
      '.qzf-sep{color:var(--line2)}',
      '.qzf-clear{flex:0 0 auto;border:0;background:transparent;color:var(--primary2);font-size:12px;cursor:pointer;font-family:inherit;padding:3px 4px}',
      '.qzf-total{display:inline-block;margin-left:9px;padding:1px 8px;border:1px solid var(--line2);border-radius:9px;font-size:11.5px;color:var(--text3);font-weight:400;vertical-align:middle;white-space:nowrap}',
      '@media (max-width:640px){.qzf-ch-wrap,.qzf-more-wrap{width:100%}.ch-select,.qzf-more-btn{width:100%;justify-content:space-between}.qzf-bar{gap:6px}.qzf-chips{gap:4px}.qzf-chip span:first-child{max-width:130px}}'
    ].join("\n");
    document.head.appendChild(st);
  }

  /* ---------- 同步入口：只在本视图存在 .qz-filters 时接管 ---------- */
  function sync(){
    if (MUTING) return;
    if (!qa(".qz-filters")) return;   /* 故事/技能/其它视图：不介入 */
    injectCss();
    fixHeadTotal();
    if (!qa(".qzf-bar")) build();
    else refresh();
    fixCount();
  }

  var pending = false;
  function schedule(){
    if (pending) return;
    pending = true;
    setTimeout(function(){ pending = false; sync(); }, 60);
  }
  var mo = new MutationObserver(schedule);
  mo.observe(document.body, { childList: true, subtree: true, characterData: true });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule);
  else schedule();
})();

;
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp) return;
  var K = {
    "kp-surgery-transplant-01": {"id":"kp-surgery-transplant-01","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"总论","title":"移植分类与基本概念：自体、同系、同种与异种","order":1,"examLevel":"core","outlineRef":"","outlineRefs":[],"labIds":[],"microbeIds":[],"oneLine":"按供受者关系分自体、同系、同种异体、异种；按部位分原位与异位；器官、组织、细胞移植各有适应证。","content":"<p><strong>① 按供受者关系分类</strong>：<strong>自体移植</strong>——供受者为同一个体（自体皮片、自体骨、自体造血干细胞），<strong>无排斥</strong>；<strong>同系移植（同基因移植）</strong>——单卵双生或同种纯系动物之间，基因型相同，<strong>基本无排斥</strong>；<strong>同种异体移植</strong>——同种不同个体之间（临床绝大多数），<strong>必然发生排斥</strong>，需免疫抑制；<strong>异种移植</strong>——不同物种之间（如猪心、猪肾），尚在研究阶段，主要障碍是超急性排斥与病毒风险。</p><p><strong>② 按移植部位分类</strong>：<strong>原位移植</strong>——移植于该器官原来解剖位置（肝移植、心脏移植需先切除病器官）；<strong>异位移植（辅助移植）</strong>——移植于非原解剖部位（<strong>肾移植常规放在髂窝</strong>、胰腺移植、甲状旁腺移植），原器官多保留。<strong>原位与否决定手术入路与是否切除原器官</strong>，这是术式选择的第一问。</p><p><strong>③ 按移植物类型分类</strong>：<strong>器官移植</strong>——心、肝、肾、肺、胰腺、小肠，需血管吻合、恢复血供；<strong>组织移植</strong>——角膜、骨、软骨、皮肤、血管、筋膜，多无需血管吻合（角膜、骨）；<strong>细胞移植</strong>——造血干细胞、胰岛细胞，经输注或注射，<strong>不重建解剖结构</strong>。细胞移植免疫排斥较器官轻，但移植物存活与归巢是难点。</p><p><strong>④ 按供者状态分类</strong>：<strong>活体供者</strong>（活体供肾、活体部分肝）——器官质量好、缺血时间短、可择期，但需严格评估供者安全与伦理；<strong>尸体供者</strong>——<strong>DBD（脑死亡后器官捐献）</strong>与<strong>DCD（心脏死亡后器官捐献）</strong>，后者热缺血时间长、原发性无功能与胆道并发症风险高。我国已全面建立公民逝世后器官捐献体系。</p><p><strong>⑤ 基本概念</strong>：<strong>供者（donor）与受者（recipient）</strong>；<strong>边缘供者</strong>（高龄、有基础病、热缺血时间长）；<strong>扩大标准供者（ECD）</strong>；<strong>缺血时间</strong>（冷缺血＋热缺血）；<strong>原发性无功能（PNF）</strong>与<strong>移植物功能延迟恢复（DGF）</strong>；<strong>群体反应性抗体（PRA）</strong>与<strong>交叉配型</strong>。<strong>分类是理解排斥、配型、免疫抑制的前提</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>分类维度</th><th>类型</th><th>排斥风险</th></tr></thead><tbody><tr><td>供受者关系</td><td>自体</td><td>无</td></tr><tr><td>供受者关系</td><td>同系</td><td>基本无</td></tr><tr><td>供受者关系</td><td>同种异体</td><td>必然，需免疫抑制</td></tr><tr><td>供受者关系</td><td>异种</td><td>超急性，研究阶段</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>维度</th><th>类型</th><th>代表</th></tr></thead><tbody><tr><td>部位</td><td>原位</td><td>肝、心移植</td></tr><tr><td>部位</td><td>异位</td><td>肾移植（髂窝）</td></tr><tr><td>移植物</td><td>器官/组织/细胞</td><td>肾、角膜、造血干细胞</td></tr><tr><td>供者</td><td>活体/DBD/DCD</td><td>活体肾、脑死亡、心脏死亡</td></tr></tbody></table>","pitfalls":["把自体移植也按「同种异体」上免疫抑制，完全没必要。","忽视 DCD 供者热缺血时间长，术后 DGF 与胆道并发症风险高。","把细胞移植当器官移植，期望值错位。"],"clinical":["40 岁男性尿毒症，妹妹活体供肾，移植于右髂窝：异位、活体、同种异体移植。","55 岁男性肝硬化失代偿，DCD 供肝原位移植：术后需警惕胆道狭窄与 DGF。"],"source":"人卫《外科学》第10版","createdAt":"2026-10-01","mnemonic":"自体无排斥、同系几乎无、同种必排斥、异种最凶险；原位切原器官，异位留在髂窝。"},
    "kp-surgery-transplant-02": {"id":"kp-surgery-transplant-02","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"总论","title":"移植前受者评估与手术时机：能不能做、什么时候做","order":2,"examLevel":"core","outlineRef":"","outlineRefs":[],"labIds":["cr","bun","wbc","pt","aptt"],"microbeIds":[],"oneLine":"评估终末期器官功能、手术耐受、感染与肿瘤筛查、依从性；择期为主，急性衰竭可急诊，高危受者需脱敏或桥接。","content":"<p><strong>① 评估总则</strong>：移植不是「换个器官」这么简单，而是<strong>以终身免疫抑制换取长期生存</strong>。评估要回答四问：<strong>器官衰竭是否已到终末期、能否耐受手术与麻醉、有无移植禁忌、能否配合终身随访</strong>。需多学科团队（移植外科、器官专科、感染、麻醉、心理、伦理）共同决策。</p><p><strong>② 器官功能评估</strong>：<strong>肾</strong>——GFR 或肌酐持续升高、已进入透析、尿量与前次移植史；<strong>肝</strong>——<strong>Child-Pugh 分级与 MELD 评分</strong>、门静脉高压并发症（出血、腹水、脑病）、肝癌需按 Milan 标准评估；<strong>心</strong>——LVEF、最大氧耗、<strong>肺血管阻力（PVR >6 Wood 单位或跨肺压差 >15 mmHg 为心脏移植禁忌）</strong>、右心功能；<strong>肺</strong>——肺功能（FEV₁、DLCO）、血气、右心导管、6 分钟步行。</p><p><strong>③ 感染与肿瘤筛查</strong>：<strong>活动性感染必须先控制</strong>——结核（IGRA/胸片）、乙肝与丙肝（病毒载量、肝功能）、HIV、CMV/EBV 血清学、梅毒；<strong>感染灶清除</strong>——龋齿、鼻窦炎、皮肤感染、尿路感染、胆道感染；<strong>恶性肿瘤</strong>——近 5 年内大多视为禁忌（<strong>非黑色素瘤皮肤癌、原位癌可个体化</strong>），需肿瘤科评估复发风险；术前完成<strong>灭活疫苗接种</strong>（活疫苗在免疫抑制后禁忌）。</p><p><strong>④ 手术时机</strong>：<strong>择期为主</strong>——等待供器官期间用<strong>桥接治疗</strong>（透析、机械循环支持、人工肝、呼吸支持）；<strong>急诊情形</strong>——暴发性肝衰竭、暴发性心肌炎、急性中毒性肝衰竭可走急诊分配通道。高危受者需个体化：<strong>高 PRA</strong> 需避开相应抗原或<strong>脱敏（血浆置换＋IVIG＋利妥昔单抗）</strong>、<strong>再次移植</strong>、<strong>肥胖（BMI >35）</strong>、高龄与衰弱（frail）、糖尿病、严重冠心病需先处理。</p><p><strong>⑤ 依从性与伦理</strong>：<strong>心理与社会支持评估</strong>（抑郁、认知、家庭支持、经济与交通）；<strong>吸烟、饮酒、药物滥用</strong>术前干预；<strong>知情同意</strong>须说明终身服药、感染与肿瘤风险、移植物失功可能再移植。<strong>依从性极差是相对禁忌</strong>——不是「歧视」，而是避免「浪费器官＋害了病人」。<strong>评估不足就移植，等于把风险推给术后</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>评估维度</th><th>关键项</th><th>禁忌/警示</th></tr></thead><tbody><tr><td>器官功能</td><td>GFR、MELD、EF、FEV₁</td><td>未到终末期不必移植</td></tr><tr><td>感染</td><td>结核、乙肝、HIV、CMV</td><td>活动性感染需先控制</td></tr><tr><td>肿瘤</td><td>近 5 年恶性肿瘤</td><td>多视为禁忌</td></tr><tr><td>心肺耐受</td><td>PVR、冠脉、肺功能</td><td>不可逆肺动脉高压忌心脏移植</td></tr><tr><td>依从性</td><td>心理、社会支持</td><td>极差为相对禁忌</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>情形</th><th>处理</th></tr></thead><tbody><tr><td>等待供体</td><td>透析、MCS、人工肝桥接</td></tr><tr><td>高 PRA</td><td>避开抗原或脱敏</td></tr><tr><td>急性肝衰竭</td><td>急诊分配通道</td></tr><tr><td>可治愈感染灶</td><td>术前清除</td></tr></tbody></table>","pitfalls":["只看器官功能不看感染与肿瘤筛查，术后感染或肿瘤复发。","忽视肺血管阻力就做心脏移植，术后急性右心衰。","不做依从性评估，术后自行停药导致排斥。"],"clinical":["50 岁男性尿毒症、乙肝病毒载量高：先抗病毒至检测不到，再评估肾移植。","40 岁男性暴发性心肌炎、ECMO 支持：走急诊心脏移植评估。"],"source":"人卫《外科学》第10版 第十二章 器官、组织和细胞移植","createdAt":"2026-12-09","mnemonic":"四问：到终末期没、耐不耐受、有无禁忌、能不能随访；高 PRA 要脱敏，活动感染先控制。","rawAnchor":"","figs":[]},
    "kp-surgery-transplant-03": {"id":"kp-surgery-transplant-03","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"免疫抑制","title":"免疫抑制剂的毒性与感染风险：用多少、什么时候减","order":6,"examLevel":"frequent","outlineRef":"","outlineRefs":[],"labIds":["wbc","cr","bun","alt","ast"],"microbeIds":[],"oneLine":"CNI 肾毒性与震颤、MMF 骨髓抑制、激素致糖尿病；免疫抑制越强感染与肿瘤风险越高，需按谷值个体化。","content":"<p><strong>① 三类维持药物的毒性谱</strong>：<strong>钙调神经磷酸酶抑制剂（CNI，他克莫司、环孢素）</strong>——<strong>肾毒性</strong>（急性入球小动脉收缩、慢性间质纤维化）、<strong>高血压</strong>、<strong>震颤与周围神经症状</strong>、<strong>高钾血症、低镁</strong>、血糖升高；<strong>环孢素</strong>另有<strong>多毛、牙龈增生</strong>；<strong>霉酚酸（MMF/MPA）</strong>——<strong>骨髓抑制（白细胞、血小板下降）</strong>、胃肠道反应、腹泻；<strong>糖皮质激素</strong>——<strong>移植后糖尿病、骨质疏松、感染、消化性溃疡、精神症状</strong>；<strong>mTOR 抑制剂（西罗莫司、依维莫司）</strong>——<strong>高脂血症、蛋白尿、伤口愈合延迟、口腔溃疡、间质性肺炎</strong>。</p><p><strong>② 免疫抑制强度与感染/肿瘤</strong>：免疫抑制是<strong>「双刃剑」</strong>——强度不足 → 排斥；强度过高 → <strong>感染（CMV、PCP、真菌、结核）、PTLD、皮肤癌、Kaposi 肉瘤</strong>。总体规律：<strong>累积剂量越大、时间越长、联合用药越多，感染与肿瘤风险越高</strong>；老年、营养不良、糖尿病、肾功能不全者风险更高。</p><p><strong>③ 监测与个体化</strong>：<strong>CNI 谷值监测</strong>是核心——他克莫司维持期多 <strong>5～10 ng/ml</strong>（诱导期与高危更高，老年/感染期更低）；<strong>MMF 按白细胞调整</strong>（<3×10⁹/L 减量，<2×10⁹/L 停药）；<strong>肝肾功能、血糖、血脂、电解质、血常规</strong>定期复查；<strong>药物相互作用</strong>——唑类抗真菌药、大环内酯类、钙通道阻滞剂<strong>升高 CNI 浓度</strong>（经 CYP3A4），利福平、苯妥英<strong>降低</strong>。</p><p><strong>④ 何时减量（关键判断）</strong>：<strong>感染活动期、严重骨髓抑制、肝功能恶化、PTLD 确诊、准备妊娠</strong>时需<strong>下调免疫抑制</strong>（先减 MMF/激素，谨慎减 CNI，避免诱发排斥）；<strong>减量必须在监测下进行</strong>，因为排斥的代价可能比感染更大。<strong>「感染与排斥的平衡」是移植内科的核心技能</strong>。</p><p><strong>⑤ 长期管理</strong>：<strong>疫苗</strong>（灭活疫苗可接种，活疫苗禁忌）；<strong>防晒</strong>（皮肤癌）；<strong>戒烟</strong>；<strong>控制血压、血糖、血脂</strong>；<strong>依从性教育</strong>——自行停药是晚期移植物失功与排斥的首要原因；<strong>妊娠需计划</strong>（MMF 有致畸性，需提前换药）。</p>","tables":"<table class=\"tbl\"><thead><tr><th>药物</th><th>主要毒性</th><th>监测</th></tr></thead><tbody><tr><td>他克莫司/环孢素</td><td>肾毒性、震颤、高血压、高钾</td><td>谷值浓度、肾功</td></tr><tr><td>环孢素</td><td>多毛、牙龈增生</td><td>浓度、外观</td></tr><tr><td>MMF/MPA</td><td>骨髓抑制、腹泻</td><td>血常规</td></tr><tr><td>糖皮质激素</td><td>糖尿病、骨质疏松、感染</td><td>血糖、骨密度</td></tr><tr><td>mTOR 抑制剂</td><td>高脂、蛋白尿、伤口延迟</td><td>血脂、尿蛋白</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>情形</th><th>调整</th></tr></thead><tbody><tr><td>活动性感染</td><td>先减 MMF/激素</td></tr><tr><td>白细胞 <2×10⁹/L</td><td>停 MMF</td></tr><tr><td>PTLD</td><td>减免疫抑制＋利妥昔单抗</td></tr><tr><td>计划妊娠</td><td>停 MMF 换药</td></tr></tbody></table>","pitfalls":["只看浓度不看肾功能，CNI 肾毒性叠加慢性移植物失功。","感染期仍维持强免疫抑制，感染失控。","自行减停药物，诱发急性排斥。"],"clinical":["45 岁男性肾移植后 6 个月，他克莫司谷值 18 ng/ml、肌酐上升、手抖：CNI 过量，减量并复查。","50 岁女性移植后 CMV 肺炎，白细胞下降：减 MMF、抗病毒，慎减 CNI。"],"source":"人卫《外科学》第10版","createdAt":"2026-10-01","mnemonic":"CNI 伤肾手抖，MMF 抑骨髓，激素升血糖；感染与排斥之间找平衡。"},
    "kp-surgery-transplant-04": {"createdAt":"2026-11-09","id":"kp-surgery-transplant-04","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"免疫与配型","title":"移植免疫学基础与配型：ABO、HLA 与交叉配型三道关","order":3,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"移植成败取决于三道免疫关：ABO 血型相容（超急性排斥的主因）、HLA 配型（A/B/DR 位点、同胞间 1/4 全相合概率）、淋巴细胞毒交叉配型（供者抗原 vs 受者预存抗体）；PRA 高者需避开相应抗原并优先分配。","content":"<p><strong>① 三道关的顺序</strong>：<strong>ABO 相容</strong>是前提——ABO 不合的肾移植若不做特殊处理，移植物将遭<strong>超急性排斥</strong>（预存抗 ABO 抗体直接攻击血管内皮）；<strong>HLA 配型</strong>决定长期存活，重点看 <strong>HLA-A、B、DR</strong> 三个位点（6 个抗原），同胞间 25% 全相合、50% 半相合、25% 完全不合；<strong>交叉配型</strong>（淋巴细胞毒试验）检测受者血清中是否存在针对供者 HLA 的预存抗体，阳性为绝对禁忌（除非脱敏方案）。</p><p><strong>② PRA 与分配</strong>：群体反应性抗体（PRA）反映受者被致敏的广度（多次输血、妊娠、既往移植、感染），PRA 越高，找到合适供者越难，等待时间越长；高 PRA 者优先分配并做<strong>虚拟交叉配型</strong>。此外还有<strong>HLA 抗体筛查（单抗原微珠法）</strong>用于精确识别致敏抗原。</p><p><strong>③ 临床决策路径</strong>：术前——ABO + HLA 分型 + PRA + 交叉配型，四项齐全才能上台；若交叉配型阳性而供肾宝贵，可考虑血浆置换/IVIG 脱敏 + 强化诱导，但超急排斥风险仍高。术后——监测尿量、肌酐与他克莫司谷值，肌酐骤升先排排斥再排药物肾毒性与感染。</p><p><strong>④ 特殊人群与脱敏</strong>：高 PRA、再次移植、多次输血或妊娠致敏者，需按单抗原微珠结果避开相应 HLA；ABO 不合的活体移植须术前脱敏（血浆置换＋IVIG，必要时利妥昔单抗）并强化诱导，术后监测 DSA 与肾功能。儿童与老年受者的配型策略不同，前者等待时间短、优先分配权重高。</p><p><strong>⑤ 要点</strong>：ABO 是前提、HLA-A/B/DR 定长期、交叉配型阳性＝绝对禁忌；四项齐全才上台。</p>","tables":"<table class=\"tbl\"><tr><th>关卡</th><th>检测内容</th><th>阳性/不合的后果</th><th>处理</th></tr><tr><td>ABO 相容</td><td>供受者血型</td><td>超急性排斥（血栓形成、移植物即刻无功能）</td><td>原则上禁忌；特殊方案需脱敏</td></tr><tr><td>HLA 配型</td><td>HLA-A、B、DR 共 6 个抗原</td><td>错配越多，急性排斥与慢性失功风险越高</td><td>优先选择错配少者，同胞供者最佳</td></tr><tr><td>交叉配型</td><td>受者血清 + 供者淋巴细胞</td><td>阳性提示预存抗体，可致超急排斥</td><td>绝对禁忌，除非脱敏并强化诱导</td></tr></table><table class=\"tbl\"><tr><th>情形</th><th>临床意义</th><th>对策</th></tr><tr><td>PRA >10%</td><td>已被致敏，等待时间延长</td><td>优先分配、避开致敏抗原</td></tr><tr><td>PRA >80%</td><td>高致敏，极难配型</td><td>虚拟交叉配型、脱敏方案、配对交换</td></tr><tr><td>既往移植/多次输血/多次妊娠</td><td>致敏高危史</td><td>术前完善单抗原抗体筛查</td></tr></table>","pitfalls":["⚠️ 交叉配型阳性仍强行移植，可致术中移植物即刻无尿、发紫，属可避免的灾难。","⚠️ ABO 相容不等于“同血型”，O 型受者与 A 型供者的相容方向要按抗原抗体规则判断，不能凭直觉。","⚠️ PRA 高不等于不能移植，但必须提前做虚拟配型与脱敏计划，临时找肾会失败。"],"clinical":["肾移植术前四项缺一不可：ABO、HLA 分型、PRA、交叉配型；缺项即上台是重大流程缺陷。","术后肌酐骤升的鉴别顺序：排斥（超声 + 活检）→ 钙调抑制剂毒性（测谷值）→ 感染/梗阻。"],"mnemonic":"三关：血型、HLA、交叉配型；PRA 高者优先分配 + 虚拟配型","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-transplant-05": {"createdAt":"2026-11-09","id":"kp-surgery-transplant-05","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"排斥反应","title":"排斥反应的四型深化：时间轴、病理分级与一线处理","order":4,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"超急性（分钟至小时，预存抗体，需切除）、急性细胞性（数天至数月，T 细胞，激素冲击可逆）、急性抗体介导（数天至数年，DSA，血浆置换+IVIG）、慢性（数月至数年，血管硬化与间质纤维化，不可逆）。","content":"<p><strong>① 超急性排斥</strong>：发生在<strong>血管吻合后数分钟至 24 小时内</strong>，机制为受者<strong>预存抗体</strong>（ABO 或 HLA）攻击移植物血管内皮，表现为移植物色泽由红转紫、质地变硬、<strong>无尿</strong>。病理见毛细血管内血栓、纤维素样坏死、中性粒细胞浸润。处理：<strong>一旦发生只能切除</strong>，无法逆转，故重点在术前交叉配型。</p><p><strong>② 急性细胞性排斥</strong>：多在术后<strong>1 周至 6 个月</strong>，也可晚发；机制为受者 T 细胞识别供者抗原（直接与间接途径），病理见间质淋巴细胞浸润、肾小管炎。表现为肌酐升高、尿量减少、发热、移植物肿胀压痛。处理：<strong>大剂量激素冲击</strong>（甲泼尼龙 500～1000 mg/d×3 天），多数可逆转；激素抵抗者用抗胸腺细胞球蛋白（ATG）。</p><p><strong>③ 急性抗体介导排斥（AMR）</strong>：由<strong>新生供者特异性抗体（DSA）</strong>引起，可早可晚，病理见毛细血管襻 C4d 沉积、微血栓。处理：<strong>血浆置换 + IVIG + 利妥昔单抗</strong>，必要时硼替佐米；预后较细胞性排斥差。</p><p><strong>④ 慢性排斥（慢性移植物失功）</strong>：术后数月至数年，表现为<strong>移植肾小球病、间质纤维化、小动脉内膜增厚（“洋葱皮”样）</strong>，肌酐缓慢上升、蛋白尿、高血压。<strong>目前无有效逆转手段</strong>，处理为控制血压、蛋白尿、CNI 方案优化与避免感染。</p><p><strong>⑤ 要点</strong>：超急性只能切除、急性细胞性激素冲击、AMR 血浆置换＋IVIG、慢性无逆转；记忆轴「时间—病理—处理」三列对齐。</p>","tables":"<table class=\"tbl\"><tr><th>类型</th><th>时间</th><th>机制</th><th>关键病理</th><th>处理</th></tr><tr><td>超急性</td><td>数分钟～24 h</td><td>预存抗体（ABO/HLA）</td><td>毛细血管血栓、纤维素样坏死</td><td>切除，不可逆</td></tr><tr><td>急性细胞性</td><td>1 周～6 个月</td><td>T 细胞介导</td><td>间质淋巴细胞浸润、小管炎</td><td>激素冲击，激素抵抗用 ATG</td></tr><tr><td>急性抗体介导</td><td>数天～数年</td><td>新生 DSA</td><td>C4d 沉积、毛细血管微血栓</td><td>血浆置换 + IVIG + 利妥昔单抗</td></tr><tr><td>慢性失功</td><td>数月至数年</td><td>免疫与非免疫因素</td><td>移植肾小球病、间质纤维化、洋葱皮样动脉病变</td><td>不可逆，控制危险因素</td></tr></table><table class=\"tbl\"><tr><th>临床表现</th><th>先想到</th><th>确认手段</th></tr><tr><td>术后即刻无尿、移植物发紫</td><td>超急性排斥</td><td>术中活检/冰冻</td></tr><tr><td>术后 2 周肌酐上升 + 移植物压痛 + 发热</td><td>急性细胞性排斥</td><td>移植肾穿刺活检</td></tr><tr><td>术后数月蛋白尿 + 肌酐缓升</td><td>慢性失功或 AMR</td><td>活检 + DSA 检测</td></tr></table>","pitfalls":["⚠️ 术后即刻无尿先别急着当成“急性肾小管坏死”，看移植物颜色与术中冰冻，超急排斥必须切除。","⚠️ 肌酐升高不等于排斥：CNI 毒性、梗阻、感染都可，穿刺活检才是分型依据。","⚠️ 慢性失功不可逆，重点在早期控制血压、蛋白尿与药物依从性，而不是反复激素冲击。"],"clinical":["排斥的通用诊断路径：肌酐/尿量异常 → 移植肾超声（阻力指数、血流）→ 穿刺活检（Banff 分级）→ 按分级选激素、ATG 或血浆置换。","任何排斥处理后都要复查 DSA 与药物谷值，前者决定是否 AMR，后者查依从性。"],"mnemonic":"超急切除、细胞冲击、抗体置换、慢性控制","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-transplant-06": {"createdAt":"2026-11-09","id":"kp-surgery-transplant-06","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"免疫抑制","title":"免疫抑制方案：诱导、维持与谷值监测","order":5,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"免疫抑制分诱导（术中至术后数日：抗IL-2R、ATG、甲泼尼龙）与维持（钙调抑制剂+霉酚酸+激素三联）；他克莫司谷值目标随术后时间递减，需治疗药物监测；过度抑制的代价是感染与肿瘤。","content":"<p><strong>① 诱导治疗</strong>：用于术中至术后早期，在移植物最易受攻击的窗口压低免疫应答。<strong>抗 IL-2 受体抗体（巴利昔单抗）</strong>用于低危受者；<strong>ATG（抗胸腺细胞球蛋白）</strong>用于高致敏、再次移植、DGF 高危者；<strong>甲泼尼龙</strong>术中及术后早期静脉给药。诱导过强会显著增加感染与 PTLD 风险。</p><p><strong>② 维持治疗（三联）</strong>：<strong>钙调神经磷酸酶抑制剂（CNI）</strong>——他克莫司（首选）或环孢素，抑制 IL-2 信号通路；<strong>抗代谢药</strong>——霉酚酸酯/霉酚酸钠，或硫唑嘌呤；<strong>糖皮质激素</strong>——部分中心早期撤除或低剂量维持。近年 <strong>mTOR 抑制剂（西罗莫司/依维莫司）</strong>用于 CNI 毒性或肿瘤风险者，代价是伤口愈合延迟与蛋白尿。</p><p><strong>③ 治疗药物监测（TDM）</strong>：他克莫司谷值目标随术后时间递减——<strong>术后 1 个月内约 8～12 ng/ml，3 个月后约 6～10 ng/ml，1 年后约 4～8 ng/ml</strong>（各中心略有差异）。谷值过低 → 排斥风险，过高 → 肾毒性、震颤、血糖升高；霉酚酸主要看白细胞与胃肠道耐受，环孢素另需看血压与血脂。</p><p><strong>④ 特殊情形</strong>：CNI 毒性或肿瘤风险者换 mTOR 抑制剂；<strong>计划妊娠须提前停 MMF（致畸）换硫唑嘌呤</strong>；儿童按体重与生长调整；急性排斥先激素冲击，不轻易改动维持方案；<strong>药物相互作用</strong>——唑类抗真菌药、大环内酯类升高 CNI 浓度，利福平降低。</p><p><strong>⑤ 要点</strong>：诱导看风险（低危巴利昔、高危 ATG）、维持看三联、监测看谷值；谷值低则排斥、高则肾毒性与震颤，且随术后时间递减。任何减药都要在监测下进行，自行停药是晚期失功最常见的原因。</p>","tables":"<table class=\"tbl\"><tr><th>环节</th><th>药物</th><th>作用点</th><th>主要不良反应</th></tr><tr><td>诱导</td><td>巴利昔单抗</td><td>抗 IL-2 受体 α 链</td><td>过敏、轻度感染增加</td></tr><tr><td>诱导</td><td>ATG</td><td>清除 T 细胞</td><td>血细胞减少、CMV 激活、输注反应</td></tr><tr><td>维持</td><td>他克莫司/环孢素</td><td>抑制钙调神经磷酸酶</td><td>肾毒性、震颤、高血压、血糖升高</td></tr><tr><td>维持</td><td>霉酚酸酯</td><td>抑制次黄嘌呤单核苷酸脱氢酶</td><td>白细胞减少、腹泻、致畸</td></tr><tr><td>维持</td><td>糖皮质激素</td><td>广谱抗炎与免疫抑制</td><td>感染、糖尿病、骨质疏松、库欣</td></tr><tr><td>替代</td><td>西罗莫司/依维莫司</td><td>mTOR 抑制</td><td>伤口愈合差、蛋白尿、口腔溃疡</td></tr></table><table class=\"tbl\"><tr><th>监测项</th><th>频度</th><th>异常含义</th></tr><tr><td>他克莫司谷值</td><td>术后早期每周 2～3 次，稳定后每月</td><td>过低→排斥；过高→肾毒性/神经毒性</td></tr><tr><td>血常规</td><td>每周至每月</td><td>白细胞低→霉酚酸/CMV 感染</td></tr><tr><td>肌酐、尿蛋白</td><td>每次随访</td><td>升高→排斥、CNI 毒性、梗阻</td></tr><tr><td>血糖、血脂、血压</td><td>每次随访</td><td>CNI 与激素的代谢副作用</td></tr></table>","pitfalls":["⚠️ 患者自行减量或漏服他克莫司是晚期排斥与失功的最常见原因，随访必须问依从性。","⚠️ 谷值低不等于一定排斥、谷值高也不等于一定毒性，判断要结合肌酐、DSA 与活检。","⚠️ 霉酚酸酯有致畸性，育龄女性必须避孕并在换药前咨询。"],"clinical":["免疫抑制的平衡点：能压住排斥的最低剂量。每次调量后 3～7 天复测谷值。","出现白细胞减少先减霉酚酸酯并查 CMV，不要盲目加用集落刺激因子而忽略感染。"],"mnemonic":"诱导压窗口、维持压终身；谷值低排、谷值高毒","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-transplant-07": {"createdAt":"2026-11-09","id":"kp-surgery-transplant-07","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"感染与肿瘤","title":"移植后感染的三段时相：1 个月内、1～6 个月、6 个月后","order":7,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"术后 1 个月内以手术相关细菌/真菌与供者携带感染为主；1～6 个月是免疫抑制最深期，以 CMV、PCP、EBV/PTLD、李斯特菌等机会性感染为主；6 个月后免疫抑制减量，以社区获得性感染为主（但强化免疫抑制者仍可机会性感染）。","content":"<p><strong>① 第一段（术后 1 个月内）</strong>：感染多与手术本身相关——<strong>切口感染、腹腔/尿路感染、导管相关血流感染、肺炎</strong>；病原以<strong>革兰阴性杆菌、金黄色葡萄球菌、念珠菌</strong>为主；同时要想到<strong>供者传播的感染</strong>（细菌、结核、西尼罗病毒等），以及受者既往潜伏感染的活化。</p><p><strong>② 第二段（1～6 个月）</strong>：免疫抑制强度最高，<strong>机会性感染</strong>集中出现——<strong>CMV</strong>（发热、白细胞减少、胃肠溃疡、视网膜炎）、<strong>肺孢子菌（PCP）</strong>（干咳、低氧、双肺磨玻璃）、<strong>EBV 相关 PTLD</strong>、<strong>李斯特菌</strong>、<strong>曲霉</strong>、<strong>结核</strong>、<strong>HBV/HCV 再激活</strong>。此段是预防性用药的主战场（复方磺胺甲噁唑防 PCP、更昔洛韦/缬更昔洛韦防 CMV）。</p><p><strong>③ 第三段（6 个月后）</strong>：免疫抑制减量后，多数患者进入“社区感染”模式——<strong>社区获得性肺炎、尿路感染、流感</strong>；但若因排斥而强化免疫抑制，仍可出现机会性感染。<strong>此外疫苗应答差，需接种灭活疫苗（流感、肺炎球菌、乙肝），活疫苗一般禁忌</strong>。</p><p><strong>④ 诊断抓手</strong>：CMV 看 pp65 抗原或核酸（血浆 CMV-DNA）、PCP 靠 BAL 染色与血清 G 试验、PTLD 靠 EBV-DNA＋淋巴结活检、结核靠 IGRA 与影像；不明原因发热先做 CMV/PCP 筛查与胸部 CT，不要盲目升级抗生素。</p><p><strong>⑤ 要点</strong>：1 个月内想手术与供者、1～6 个月想机会性（PCP、CMV、曲霉、结核）、6 个月后想社区感染。</p>","tables":"<table class=\"tbl\"><tr><th>时相</th><th>主要病原</th><th>典型表现</th><th>预防/处理</th></tr><tr><td>术后 1 个月内</td><td>革兰阴性杆菌、金葡菌、念珠菌；供者携带病原</td><td>切口感染、尿路感染、肺炎、导管相关血流感染</td><td>围手术期抗生素、导管管理、供者筛查</td></tr><tr><td>1～6 个月</td><td>CMV、PCP、EBV、李斯特菌、曲霉、结核</td><td>发热、白细胞低、干咳低氧、淋巴结肿大、肝功异常</td><td>复方磺胺甲噁唑、更昔洛韦、CMV 监测</td></tr><tr><td>6 个月后</td><td>社区获得性病原；强化抑制者仍可机会性感染</td><td>肺炎、尿路感染、流感</td><td>灭活疫苗接种、按需减量</td></tr></table><table class=\"tbl\"><tr><th>高危信号</th><th>先想到</th><th>关键检查</th></tr><tr><td>发热 + 白细胞减少 + 转氨酶升高</td><td>CMV 感染</td><td>CMV DNA 定量、眼底检查</td></tr><tr><td>干咳 + 进行性低氧 + 双肺磨玻璃</td><td>PCP</td><td>胸部高分辨 CT、BAL 送检</td></tr><tr><td>淋巴结肿大 + 扁桃体增大 + 发热</td><td>PTLD</td><td>EBV DNA、淋巴结活检</td></tr></table>","pitfalls":["⚠️ 移植患者发热不能用“普通感冒”解释，免疫抑制下感染进展快且症状被掩盖（可能无高热、无白细胞升高）。","⚠️ 减量免疫抑制是治疗感染的关键一步，但必须与排斥风险权衡，擅自停药可致移植物失功。","⚠️ 活疫苗在免疫抑制患者可致播散感染，接种前必须确认疫苗类型。"],"clinical":["移植后发热的标准起点：血常规、CMV DNA、血培养、胸片/CT，再按三段时相缩小病原范围。","PCP 预防用复方磺胺甲噁唑，需监测血钾、肌酐与磺胺过敏。"],"mnemonic":"一月内手术菌、六月内机会菌、六月后社区菌","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-transplant-08": {"createdAt":"2026-11-09","id":"kp-surgery-transplant-08","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"感染与肿瘤","title":"移植后肿瘤与供者传播疾病：PTLD、皮肤癌与供者筛查","order":8,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"移植后肿瘤三类：免疫抑制相关病毒驱动（EBV→PTLD、HPV→皮肤癌/宫颈癌、HHV8→Kaposi 肉瘤）、供者传播（供者隐匿肿瘤）、受者原有肿瘤复发；处理核心是减量免疫抑制 + 抗病毒/切除。","content":"<p><strong>① PTLD（移植后淋巴增殖性疾病）</strong>：多由 <strong>EBV</strong> 驱动，发生于术后 1 年内（早期）或数年后（晚期），表现为发热、淋巴结肿大、扁桃体增大、肝脾大，可累及胃肠与中枢。<strong>处理顺序：先减量免疫抑制</strong>（部分可自行消退）→ 抗 CD20（利妥昔单抗）→ 化疗/放疗。EBV DNA 定量可用于监测与预警。</p><p><strong>② 皮肤癌与黏膜癌</strong>：<strong>HPV</strong> 相关——鳞状细胞癌、疣、宫颈癌；<strong>日光相关</strong>——基底细胞癌、鳞癌。移植受者皮肤癌风险显著高于普通人群（尤其接受 azathioprine 者），随访应<strong>每年皮肤检查</strong>，教育防晒。</p><p><strong>③ Kaposi 肉瘤</strong>：<strong>HHV8</strong> 驱动，皮肤紫红色斑块/结节，也可累及肺与胃肠；处理为减量免疫抑制 + 局部治疗/化疗。</p><p><strong>④ 供者传播与受者复发</strong>：供者筛查包括 HBV、HCV、HIV、CMV、EBV、梅毒、结核与恶性肿瘤史；<strong>活体供者须排除恶性肿瘤与可传播疾病</strong>；受者原发肝癌（HCC）移植后存在复发风险，需按米兰标准选择。</p><p><strong>⑤ 要点</strong>：PTLD 减免疫抑制＋利妥昔单抗；皮肤癌靠防晒与随访；供者筛查是阻断传播的第一道闸。</p>","tables":"<table class=\"tbl\"><tr><th>肿瘤</th><th>驱动病毒/因素</th><th>典型表现</th><th>处理要点</th></tr><tr><td>PTLD</td><td>EBV</td><td>淋巴结肿大、扁桃体增大、发热、胃肠症状</td><td>减量免疫抑制 → 利妥昔单抗 → 化疗</td></tr><tr><td>皮肤鳞癌/基底细胞癌</td><td>HPV、紫外线、azathioprine</td><td>暴露部位新发结节、溃疡</td><td>年度皮肤检查、切除、防晒</td></tr><tr><td>宫颈癌/疣</td><td>HPV</td><td>宫颈细胞学异常、生殖器疣</td><td>定期筛查、局部治疗</td></tr><tr><td>Kaposi 肉瘤</td><td>HHV8</td><td>皮肤紫红结节，可累及肺/胃肠</td><td>减量抑制、局部或系统化疗</td></tr><tr><td>供者传播肿瘤</td><td>供者隐匿肿瘤</td><td>移植后短期出现供者来源病灶</td><td>供者筛查、必要时切除移植物</td></tr></table><table class=\"tbl\"><tr><th>随访动作</th><th>频度</th><th>目的</th></tr><tr><td>皮肤全身检查</td><td>每年一次</td><td>早发现皮肤癌</td></tr><tr><td>EBV DNA 定量</td><td>高危者定期</td><td>预警 PTLD</td></tr><tr><td>宫颈细胞学 + HPV</td><td>按妇科常规</td><td>筛查 HPV 相关癌</td></tr></table>","pitfalls":["⚠️ 移植后新发淋巴结肿大不能只当“感染”，EBV DNA 与活检可区分 PTLD。","⚠️ 减量免疫抑制是 PTLD 的第一步治疗，但必须在移植团队指导下进行，避免移植物失功。","⚠️ 供者恶性肿瘤史是绝对或相对禁忌，活体供者评估不能只看肾功能。"],"clinical":["移植随访清单里要有“皮肤检查 + EBV 监测 + 肿瘤筛查”，这三项常被忽略。","azathioprine 与皮肤癌风险相关，防晒教育与药物替换（改霉酚酸/mTOR）可降低风险。"],"mnemonic":"EBV 淋巴、HPV 皮肤宫颈、HHV8 Kaposi","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-transplant-09": {"createdAt":"2026-11-09","id":"kp-surgery-transplant-09","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"供者与保存","title":"供者来源与器官分配：脑死亡、DCD 与活体供者评估","order":9,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"供者分脑死亡供者（DBD）、心脏死亡供者（DCD）与活体供者；脑死亡判定须深昏迷、脑干反射消失、无自主呼吸（呼吸暂停试验）且排除药物与低温；活体供肾须评估肾功能、蛋白尿、糖尿病、高血压与遗传性肾病。","content":"<p><strong>① 脑死亡判定</strong>：①<strong>深昏迷</strong>（GCS 3 分，无睁眼无反应）；②<strong>脑干反射消失</strong>（瞳孔对光、角膜、头眼、前庭眼、吞咽反射）；③<strong>无自主呼吸</strong>（呼吸暂停试验 PaCO₂ 升至 60 mmHg 以上仍无呼吸动作）；④<strong>排除可逆因素</strong>（镇静药、肌松药、低温、休克、电解质紊乱）；⑤必要时<strong>确认试验</strong>（脑电图、经颅多普勒、脑血管造影）。判定须由具备资质的医师按规范执行，两次检查间隔按当地规定。</p><p><strong>② DCD（心脏死亡后捐献）</strong>：撤除生命支持后循环停止，热缺血时间较长，<strong>移植肾 DGF（延迟恢复）率高于 DBD</strong>，但长期存活相近，是扩大供者池的重要途径。</p><p><strong>③ 活体供者评估</strong>：①<strong>肾功能</strong>——GFR 需足够（常用界值 GFR >80 mL/min，<strong>非教材原文</strong>，各中心标准不同）；②<strong>尿蛋白</strong>——明显蛋白尿不宜捐献；③<strong>代谢与心血管</strong>——糖尿病、未控制高血压、肥胖相对禁忌；④<strong>感染与肿瘤</strong>——活动性感染、恶性肿瘤史排除；⑤<strong>遗传性肾病</strong>——Alport 综合征、多囊肾家族史须谨慎；⑥<strong>心理与知情同意</strong>——自愿、无商业交易。</p><p><strong>④ 分配原则</strong>：按<strong>医学紧急性、配型相合度、等待时间、年龄与地理范围</strong>综合评分，禁止器官买卖。中国实行公民逝世后自愿捐献体系。</p><p><strong>⑤ 要点</strong>：脑死亡四项＋排除可逆因素；DCD 热缺血长、DGF 与胆道并发症多；活体供者安全永远第一。</p>","tables":"<table class=\"tbl\"><tr><th>供者类型</th><th>特点</th><th>移植物预后</th><th>主要限制</th></tr><tr><td>脑死亡供者（DBD）</td><td>循环稳定，热缺血时间短</td><td>最佳</td><td>需脑死亡判定与家属同意</td></tr><tr><td>心脏死亡供者（DCD）</td><td>撤除支持后循环停止</td><td>DGF 率较高，长期相近</td><td>热缺血时间控制</td></tr><tr><td>活体供者</td><td>择期手术，缺血时间极短</td><td>长期存活最好</td><td>须严格评估供者安全</td></tr></table><table class=\"tbl\"><tr><th>脑死亡四项</th><th>判定要点</th></tr><tr><td>深昏迷</td><td>GCS 3 分，对刺激无反应</td></tr><tr><td>脑干反射消失</td><td>瞳孔、角膜、头眼、前庭眼、吞咽反射均消失</td></tr><tr><td>无自主呼吸</td><td>呼吸暂停试验 PaCO₂ >60 mmHg 仍无呼吸</td></tr><tr><td>排除可逆因素</td><td>镇静药、肌松药、低温、休克、电解质紊乱</td></tr></table>","pitfalls":["⚠️ 未排除镇静药与低温就判脑死亡，是可致命的错误；呼吸暂停试验前必须确认 PaCO₂ 与体温达标。","⚠️ 活体供者评估不能只看“肾功能正常”，遗传性肾病家族史与蛋白尿同样关键。","⚠️ 器官买卖在我国属违法，任何“补偿交易”都不属于合法捐献。"],"clinical":["潜在供者维护目标：平均动脉压、尿量、体温、血糖与电解质稳定，供者稳定度直接决定移植物质量。","DCD 供肾术后要预判 DGF，延长透析支持与复查频率。"],"mnemonic":"脑死亡：深昏迷、脑干反射消失、无自主呼吸、排除可逆","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-transplant-10": {"createdAt":"2026-11-09","id":"kp-surgery-transplant-10","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"其他移植","title":"特殊类型移植：造血干细胞移植与 GVHD、胰岛与角膜移植","order":14,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"造血干细胞移植的独特并发症是移植物抗宿主病（GVHD，供者 T 细胞攻击受者），分急性（皮肤、肝、胃肠）与慢性（多器官纤维化）；胰岛移植需终身免疫抑制；角膜移植因无血管故排斥率低。","content":"<p><strong>① 造血干细胞移植（HSCT）</strong>：用于白血病、淋巴瘤、再生障碍性贫血与部分免疫缺陷病。先以<strong>预处理方案（清髓或减低强度）</strong>清除病灶与骨髓，再输注干细胞，等待<strong>植入（中性粒细胞 >0.5×10⁹/L 连续 3 天）</strong>。其独特并发症是 <strong>GVHD</strong>——供者 T 细胞把受者组织当「异物」攻击，方向与实体器官移植相反。</p><p><strong>② 急性 GVHD（移植后 100 天内）</strong>：三大靶器官——<strong>皮肤</strong>（斑丘疹，可进展为红皮病）、<strong>肝脏</strong>（胆红素与转氨酶升高）、<strong>胃肠道</strong>（腹泻、腹痛、恶心）。预防用环孢素/他克莫司＋甲氨蝶呤/霉酚酸酯；治疗一线为<strong>大剂量糖皮质激素</strong>，激素抵抗者用芦可替尼、ATG 或间充质干细胞。</p><p><strong>③ 慢性 GVHD（100 天后）</strong>：多器官<strong>纤维化样</strong>表现——皮肤硬皮病样改变、口腔干燥、干眼、肝功异常、<strong>肺闭塞性细支气管炎</strong>；治疗以激素为主，常需长期免疫抑制，是 HSCT 后远期死亡的重要原因。</p><p><strong>④ 其他特殊移植</strong>：<strong>胰岛移植</strong>——治疗 1 型糖尿病，经门静脉输注并需终身免疫抑制，主要障碍是胰岛存活率与免疫抑制副作用；<strong>角膜移植</strong>——角膜无血管、属免疫赦免部位，排斥率低，多无需全身免疫抑制；<strong>手/面部移植</strong>——复合组织移植，免疫抑制强度大、伦理争议多。</p><p><strong>⑤ 要点</strong>：GVHD 的方向是「供者 T 细胞打受者」，急性 100 天内、累及皮肤肝肠，一线大剂量激素；慢性以纤维化为主；角膜有免疫特权但仍可排斥，胰岛移植的瓶颈是存活而非手术。</p>","tables":"<table class=\"tbl\"><tr><th>类型</th><th>时间</th><th>靶器官</th><th>一线治疗</th></tr><tr><td>急性 GVHD</td><td>移植后 100 天内</td><td>皮肤、肝、胃肠道</td><td>大剂量激素</td></tr><tr><td>慢性 GVHD</td><td>100 天后</td><td>皮肤（硬皮病样）、口腔、眼、肝、肺</td><td>激素 + 长期免疫抑制</td></tr></table><table class=\"tbl\"><tr><th>移植类型</th><th>免疫抑制需求</th><th>主要障碍</th></tr><tr><td>造血干细胞移植</td><td>预处理 + GVHD 预防</td><td>GVHD、感染、复发</td></tr><tr><td>胰岛移植</td><td>终身</td><td>胰岛存活率、免疫抑制副作用</td></tr><tr><td>角膜移植</td><td>多无需全身用药</td><td>局部排斥、植片失败</td></tr><tr><td>复合组织（手/面）</td><td>强效长期</td><td>排斥、感染、伦理</td></tr></table>","pitfalls":["⚠️ GVHD 的方向是“供者攻击受者”，与实体器官排斥方向相反，别把皮疹腹泻都当成药物副作用。","⚠️ 急性 GVHD 的腹泻需与预处理毒性、CMV 肠炎鉴别，活检与病毒检测不可省。","⚠️ 角膜移植排斥率低不等于不会排斥，局部激素仍需规范使用。"],"clinical":["HSCT 后皮疹 + 胆红素升高 + 水样腹泻，三器官同时出现即按急性 GVHD 处理并活检确认。","慢性 GVHD 患者需长期随访肺功能（闭塞性细支气管炎）与口腔、眼科。"],"mnemonic":"GVHD 三靶：皮肤、肝、胃肠；急性 100 天内、慢性 100 天后","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-transplant-11": {"createdAt":"2026-12-09","id":"kp-surgery-transplant-11","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"供者与保存","title":"器官保存与缺血再灌注损伤：冷缺血时间与保存液","order":10,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"低温（0～4℃）＋UW/HTK 液减少代谢与水肿；冷缺血时间肾 ≤24 h、肝 ≤12～15 h、心 ≤4～6 h；再灌注损伤是 PNF/DGF 的主因。","content":"<p><strong>① 保存的目的与原理</strong>：离体器官<strong>无血流、无氧供</strong>，细胞靠无氧酵解维持，乳酸堆积、ATP 耗竭、钠钾泵失灵 → 细胞水肿、钙超载、溶酶体酶释放。保存的核心是<strong>「低温＋仿细胞内液」</strong>：<strong>低温（0～4℃）</strong>降低代谢率（约每降 10℃ 代谢减半）；<strong>高钾、低钠、含渗透性物质（甘露醇/乳糖酸）</strong>的保存液抑制细胞水肿与钙内流。</p><p><strong>② 保存液</strong>：<strong>UW 液（Belzer，威斯康星大学液）</strong>——含乳糖酸、棉子糖、别嘌醇、谷胱甘肽，是肝、肾、胰腺的经典选择，可保存 <strong>肝 12～15 小时、肾 24 小时、胰腺 12 小时</strong>；<strong>HTK 液（组氨酸-色氨酸-酮戊二酸）</strong>——低钾、缓冲能力强，<strong>心脏首选</strong>（可保存 4～6 小时），也可用于肝、肾；<strong>Celsior 液</strong>用于心脏。<strong>不用生理盐水或林格液长时间保存</strong>（无缓冲、无渗透保护）。</p><p><strong>③ 灌注方式</strong>：<strong>单纯低温静态保存</strong>（最常用）；<strong>机器灌注（HMP/HOPE）</strong>——持续泵入含氧保存液，可评估器官功能、延长保存时间、减少 DGF（肾、肝应用增多）；<strong>原位/离体灌注</strong>用于边缘供肝的修复与评估。</p><p><strong>④ 缺血时间与耐受</strong>：<strong>热缺血</strong>（心跳停止到冷灌注开始）——DCD 供者可达数十分钟，损伤最重；<strong>冷缺血</strong>（保存期）——<strong>肾 ≤24 h、肝 ≤12～15 h、心 ≤4～6 h、肺 ≤6～8 h</strong>。超过耐受时间，<strong>PNF（原发性无功能）与 DGF（功能延迟恢复）</strong>风险陡增；肝耐受最差的是<strong>胆道</strong>（缺血性胆管病）。</p><p><strong>⑤ 缺血再灌注损伤</strong>：恢复血流瞬间，<strong>氧自由基爆发、钙超载、炎症介质与补体激活、微血栓形成</strong> → 细胞凋亡与器官功能障碍，是 <strong>PNF/DGF、急性肾损伤、原发性移植物失功</strong>的主要原因；也是<strong>急性排斥的诱因</strong>（损伤释放抗原、上调 HLA）。保护策略：缩短缺血时间、优化保存液、<strong>缺血预处理/后处理</strong>、机器灌注、抗氧化药物。<strong>「时间就是器官」</strong>——协调员、手术室、转运的每一分钟都算在缺血时间里。</p>","tables":"<table class=\"tbl\"><thead><tr><th>器官</th><th>冷缺血上限</th><th>常用保存液</th></tr></thead><tbody><tr><td>肾</td><td>≤24 h</td><td>UW/HTK</td></tr><tr><td>肝</td><td>≤12～15 h</td><td>UW/HTK</td></tr><tr><td>胰腺</td><td>≤12 h</td><td>UW</td></tr><tr><td>心脏</td><td>≤4～6 h</td><td>HTK/Celsior</td></tr><tr><td>肺</td><td>≤6～8 h</td><td>低钾右旋糖酐</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>损伤</th><th>机制</th><th>后果</th></tr></thead><tbody><tr><td>热缺血</td><td>无氧代谢、ATP 耗竭</td><td>DCD 器官损伤重</td></tr><tr><td>冷缺血</td><td>低温代谢抑制但仍有损伤</td><td>超时致 PNF</td></tr><tr><td>再灌注</td><td>氧自由基、钙超载、炎症</td><td>DGF、急性排斥诱因</td></tr></tbody></table>","pitfalls":["用生理盐水浸泡器官「保湿」，无渗透保护致细胞水肿。","忽视冷缺血时间，超时仍移植，PNF 风险高。","只盯热缺血，忽略再灌注损伤的处理。"],"clinical":["30 岁男性脑死亡供肾，冷缺血 18 小时移植：在耐受范围内，术后监测 DGF。","50 岁男性 DCD 供肝、热缺血 25 分钟：术后胆道缺血性狭窄风险高，需密切随访。"],"mnemonic":"0～4℃、仿细胞内液；肾 24、肝 15、心 6；再灌注损伤是 PNF 的元凶。","source":"人卫《外科学》第10版 第十二章 器官、组织和细胞移植","rawAnchor":"","figs":[]},
    "kp-surgery-transplant-12": {"createdAt":"2026-12-09","id":"kp-surgery-transplant-12","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"各器官移植","title":"肾移植：适应证、术式与常见并发症","order":11,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"终末期肾病首选肾移植，移植于髂窝、髂外血管吻合、输尿管再植膀胱；并发症看血管、尿路、排斥与感染。","content":"<p><strong>① 适应证与禁忌</strong>：<strong>各种原因导致的终末期肾病（ESRD）</strong>——肾小球肾炎、糖尿病肾病、高血压肾病、多囊肾、梗阻性肾病等，<strong>肌酐持续 >800 μmol/L 或已透析</strong>，<strong>肾移植优于透析</strong>（生存质量与生存率更高）。<strong>禁忌</strong>：<strong>活动性感染、未控制的恶性肿瘤（近 2～5 年内）、严重心脑血管疾病不能耐受手术、精神疾病或依从性极差、活动性肝炎（相对）</strong>。术前需全面评估心肺功能、感染灶（结核、乙肝、HIV）、泌尿系统（前列腺、膀胱）。</p><p><strong>② 术前配型</strong>：<strong>ABO 血型相容</strong>（同输血规则）、<strong>HLA 配型（A、B、DR 位点）</strong>、<strong>淋巴细胞毒交叉配型（阳性为禁忌）</strong>、<strong>PRA 筛查</strong>（高 PRA 者需避开相应抗原、可能需脱敏）；<strong>活体供者</strong>还需评估供者肾功能、血压、糖尿病、肥胖与心理、伦理（<strong>自愿、无偿</strong>）。</p><p><strong>③ 手术</strong>：多取<strong>下腹斜切口</strong>，将供肾置于<strong>髂窝（腹膜外）</strong>，<strong>肾动脉与髂内/髂外动脉吻合、肾静脉与髂外静脉吻合</strong>，<strong>输尿管与膀胱吻合（抗反流）</strong>；原肾多不切除（多囊肾巨大、反复感染、严重血尿者才切除）。<strong>异位移植降低了手术难度，也便于术后触诊与超声检查</strong>。</p><p><strong>④ 术后并发症</strong>：<strong>血管</strong>——<strong>肾动脉/静脉血栓</strong>（术后 1 周内，突发无尿、疼痛，需急诊手术或溶栓）；<strong>尿路</strong>——<strong>尿漏</strong>（吻合口，引流液肌酐高）、<strong>输尿管狭窄</strong>（后期，肾积水、肌酐升）；<strong>排斥</strong>——超急性（术中/术后即刻无尿）、急性（少尿、肌酐升、发热、移植肾胀痛、超声阻力指数升高、穿刺确诊）、慢性（肌酐缓慢升、蛋白尿、病理血管硬化）；<strong>感染</strong>（尿路、切口、CMV、PCP）；<strong>CNI 肾毒性</strong>与<strong>移植后糖尿病</strong>；<strong>淋巴囊肿</strong>（压迫）。</p><p><strong>⑤ 疗效与随访</strong>：活体供肾 <strong>1 年存活率 >95%</strong>、尸体供肾 >90%；<strong>10 年存活约 60%～70%</strong>。<strong>随访</strong>：肌酐、CNI 谷值、尿常规、超声、感染筛查、心血管危险因素控制；<strong>依从性</strong>是长期存活的关键；<strong>移植肾失功</strong>后回到透析或再次移植。<strong>「无尿、肌酐升、移植肾痛」三件套 = 先想排斥与血管并发症</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>并发症</th><th>时间</th><th>要点</th></tr></thead><tbody><tr><td>肾血管血栓</td><td>术后 1 周内</td><td>突发无尿、疼痛，急诊手术</td></tr><tr><td>尿漏</td><td>早期</td><td>引流液肌酐高</td></tr><tr><td>急性排斥</td><td>数天～数月</td><td>少尿、肌酐升、肾胀痛</td></tr><tr><td>输尿管狭窄</td><td>后期</td><td>肾积水、肌酐升</td></tr><tr><td>CNI 肾毒性</td><td>全程</td><td>浓度高、肌酐升</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>配型三道关</th><th>意义</th></tr></thead><tbody><tr><td>ABO 血型</td><td>避免超急性排斥</td></tr><tr><td>HLA-A/B/DR</td><td>降低排斥频率</td></tr><tr><td>交叉配型</td><td>阳性禁忌</td></tr></tbody></table>","pitfalls":["术后无尿只当「输液不足」，漏掉血管血栓。","肌酐升高一律当排斥，忽略 CNI 肾毒性与输尿管狭窄。","不查依从性就给高 PRA 病人移植，术后反复排斥。"],"clinical":["35 岁女性肾移植术后第 2 天无尿、移植肾区疼痛、超声血流差：肾动脉血栓，急诊探查。","50 岁男性肾移植 3 个月，肌酐 180、他克莫司谷值 15、手抖：CNI 肾毒性，减量观察。"],"mnemonic":"髂窝、髂外血管、输尿管再植；无尿想血栓、肌酐升想排斥与毒性。","source":"人卫《外科学》第10版 第十二章 器官、组织和细胞移植","rawAnchor":"","figs":[]},
    "kp-surgery-transplant-13": {"createdAt":"2026-12-09","id":"kp-surgery-transplant-13","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"各器官移植","title":"肝移植：适应证、Milan 标准与胆道并发症","order":12,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"肝硬化失代偿、急性肝衰竭、符合 Milan 标准的肝癌是主要适应证；原位移植，术后胆道并发症最常见。","content":"<p><strong>① 适应证</strong>：<strong>肝硬化失代偿</strong>（食管胃底静脉曲张出血、顽固性腹水、肝性脑病、自发性腹膜炎、肝肾综合征）；<strong>急性/亚急性肝衰竭</strong>（病毒性、药物性、自身免疫性）；<strong>肝细胞癌</strong>——需符合 <strong>Milan 标准</strong>；<strong>代谢性肝病</strong>（Wilson 病、α1-抗胰蛋白酶缺乏、家族性淀粉样变）；<strong>胆道疾病</strong>（原发性硬化性胆管炎、先天性胆道闭锁——儿童最常见适应证）；<strong>布加综合征</strong>。</p><p><strong>② Milan 标准（肝癌移植的「门槛」）</strong>：<strong>单个肿瘤直径 ≤5 cm</strong>，或<strong>多发（≤3 个）且最大直径 ≤3 cm</strong>；<strong>无血管侵犯（大血管/门静脉癌栓）</strong>；<strong>无肝外转移</strong>。符合者移植后 5 年生存与「切除」相当；超标准者复发率高，多建议先降期（TACE/消融）再评估。<strong>还用 MELD 评分排序等待供肝</strong>（胆红素、INR、肌酐、病因）。</p><p><strong>③ 术式</strong>：<strong>经典原位肝移植</strong>——切除病肝，<strong>肝上下腔静脉、肝下下腔静脉、门静脉、肝动脉、胆管</strong>依次吻合，<strong>无肝期需静脉-静脉转流</strong>；<strong>背驮式肝移植</strong>——保留受者下腔静脉，将供肝肝静脉与受者肝静脉吻合，<strong>无需转流、血流动力学更稳</strong>；<strong>活体部分肝移植（右半肝/左半肝）</strong>——供者需评估残肝体积（>30%～35%）与胆管、血管解剖；<strong>劈离式肝移植</strong>——一个供肝给两个受者。</p><p><strong>④ 术后并发症</strong>：<strong>胆道</strong>——<strong>胆漏、胆管吻合口狭窄、缺血性胆管病</strong>（最常见、最棘手，DCD 供肝尤甚；内镜扩张/支架或再次手术）；<strong>血管</strong>——<strong>肝动脉血栓</strong>（儿童多见，可致移植物失功、胆道坏死）、门静脉血栓/狭窄；<strong>排斥</strong>——急性（转氨酶升、胆红素升、发热、肝区痛，穿刺确诊，激素冲击）、慢性（胆管消失综合征）；<strong>感染</strong>；<strong>肾功能不全</strong>（CNI 毒性、肝肾综合征）；<strong>原发性无功能</strong>。</p><p><strong>⑤ 特殊要点</strong>：肝移植受者的<strong>免疫抑制需求相对较低</strong>，部分可减量甚至撤药（「免疫耐受」研究的热点）；<strong>乙肝</strong>受者需长期<strong>核苷类抗病毒＋乙肝免疫球蛋白</strong>防再感染；<strong>肝癌</strong>受者术后需影像随访（复发多在 2 年内）。<strong>「转氨酶＋胆红素＋胆道影像」是肝移植随访的三件套</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>Milan 标准</th><th>内容</th></tr></thead><tbody><tr><td>单发</td><td>≤5 cm</td></tr><tr><td>多发</td><td>≤3 个，最大 ≤3 cm</td></tr><tr><td>血管</td><td>无大血管侵犯</td></tr><tr><td>转移</td><td>无肝外转移</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>并发症</th><th>特点</th></tr></thead><tbody><tr><td>胆道狭窄/胆漏</td><td>最常见，内镜或手术</td></tr><tr><td>肝动脉血栓</td><td>儿童多，移植物失功</td></tr><tr><td>急性排斥</td><td>酶升、胆红素升，激素冲击</td></tr><tr><td>原发性无功能</td><td>术后即刻，需再移植</td></tr></tbody></table>","pitfalls":["肝癌超 Milan 标准仍移植，术后短期复发。","把术后胆道狭窄当「排斥」反复冲激素，延误引流。","忽视 DCD 供肝的缺血性胆管病风险。"],"clinical":["50 岁男性乙肝肝硬化失代偿、MELD 22：原位肝移植，术后抗病毒＋免疫抑制。","55 岁男性肝癌单发 4.5 cm、无血管侵犯：符合 Milan 标准，可行肝移植。"],"mnemonic":"失代偿、肝衰竭、Milan（5/3/3、无侵犯无转移）；术后最怕胆道。","source":"人卫《外科学》第10版 第十二章 器官、组织和细胞移植","rawAnchor":"","figs":[]},
    "kp-surgery-transplant-14": {"createdAt":"2026-12-09","id":"kp-surgery-transplant-14","course":"surgery","chapter":"第十二章 器官、组织和细胞移植","section":"各器官移植","title":"心脏与肺移植：适应证、排斥特点与长期并发症","order":13,"examLevel":"frequent","outlineRef":"","outlineRefs":[],"oneLine":"心脏移植针对终末期心衰，1 年生存约 85%，长期看移植物血管病变；肺移植看闭塞性细支气管炎。","content":"<p><strong>① 心脏移植适应证</strong>：<strong>终末期心力衰竭</strong>——<strong>LVEF <20%、最大氧耗 <10～14 ml/(kg·min)、反复住院或依赖正性肌力药/机械循环支持</strong>；病因以<strong>扩张型心肌病、缺血性心肌病</strong>为主，也含瓣膜病晚期、先天性心脏病、暴发性心肌炎。禁忌：<strong>不可逆肺动脉高压（肺血管阻力高，移植后右心衰）、活动性感染、恶性肿瘤、严重多器官功能衰竭、依从性差</strong>。</p><p><strong>② 心脏移植手术与排斥</strong>：多采用<strong>原位移植（双腔静脉法/双心房法）</strong>，<strong>体外循环、低温停跳、供心冷缺血 ≤4～6 小时</strong>；<strong>急性排斥</strong>表现为<strong>乏力、低热、心衰加重、心律失常</strong>，确诊靠<strong>心内膜心肌活检（ISHLT 分级）</strong>；<strong>超急性排斥</strong>罕见但凶险。<strong>长期最棘手的是「心脏移植物血管病变（CAV）」</strong>——冠脉内膜弥漫性增生，表现为<strong>弥漫狭窄、无法支架</strong>，是晚期死亡与再移植的主因。</p><p><strong>③ 肺移植适应证</strong>：<strong>COPD/肺气肿、特发性肺纤维化、囊性纤维化、肺动脉高压、支气管扩张</strong>；<strong>单肺或双肺移植</strong>（双肺更常用于囊性纤维化与肺动脉高压）；术前需评估<strong>右心功能、感染（尤其曲霉、铜绿假单胞菌定植）</strong>。肺移植<strong>无需体外循环即可完成（多数）</strong>，但吻合口并发症与感染风险高。</p><p><strong>④ 肺移植的排斥与并发症</strong>：<strong>急性排斥</strong>——发热、低氧、影像浸润、活检见血管周围淋巴细胞浸润，激素冲击；<strong>慢性排斥 = 闭塞性细支气管炎综合征（BOS）</strong>——进行性气流受限（FEV₁ 下降）、CT 见气体陷闭，是<strong>远期死亡首要原因</strong>；<strong>吻合口并发症</strong>——气道狭窄、裂开；<strong>感染</strong>——细菌（铜绿假单胞菌）、真菌（曲霉）、CMV、PCP；<strong>原发性移植物功能障碍（PGD）</strong>。</p><p><strong>⑤ 长期管理</strong>：心脏移植<strong>终身免疫抑制＋冠脉随访（冠脉造影/IVUS）</strong>、控制高血压与血脂、预防 CMV（更昔洛韦）；肺移植<strong>终身免疫抑制＋肺功能（FEV₁）监测＋气道清理＋抗真菌/抗细菌预防</strong>；两者均需<strong>疫苗接种、防晒、依从性教育</strong>。<strong>「心脏看血管、肺看气道」</strong>是长期随访的记忆锚点。</p>","tables":"<table class=\"tbl\"><thead><tr><th>项目</th><th>心脏移植</th><th>肺移植</th></tr></thead><tbody><tr><td>适应证</td><td>终末期心衰</td><td>COPD、肺纤维化、CF、肺动脉高压</td></tr><tr><td>术式</td><td>原位（双腔静脉法）</td><td>单/双肺</td></tr><tr><td>急性排斥诊断</td><td>心内膜活检</td><td>肺活检</td></tr><tr><td>慢性排斥</td><td>CAV（移植物血管病变）</td><td>BOS（闭塞性细支气管炎）</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>并发症</th><th>要点</th></tr></thead><tbody><tr><td>心脏 CAV</td><td>弥漫狭窄、无法支架</td></tr><tr><td>肺 BOS</td><td>FEV₁ 进行性下降</td></tr><tr><td>肺吻合口</td><td>狭窄、裂开</td></tr><tr><td>感染</td><td>细菌、曲霉、CMV、PCP</td></tr></tbody></table>","pitfalls":["不可逆肺动脉高压病人做心脏移植，术后右心衰。","把 CAV 当普通冠心病放支架，效果差。","肺移植后只查影像不查 FEV₁，漏掉 BOS 早期。"],"clinical":["45 岁男性扩张型心肌病、EF 18%、依赖正性肌力药：评估心脏移植。","35 岁女性囊性纤维化、FEV₁ 30%：双肺移植，术后监测 BOS。"],"mnemonic":"心脏看 CAV（血管），肺看 BOS（气道）；心 1 年 85%，肺怕感染与吻合口。","source":"人卫《外科学》第10版 第十二章 器官、组织和细胞移植","rawAnchor":"","figs":[]}
  };
  Object.keys(K).forEach(function(id){ if(DATA.kp[id]) Object.assign(DATA.kp[id],K[id]); else DATA.kp[id]=K[id]; });
  console.log('[kp-surgery-transplant-ext] 全量 '+Object.keys(K).length+' 条（五段式统一）');
  try{ if(location.hash.indexOf('#/kp/')===0||location.hash.indexOf('#/course/')===0) setTimeout(function(){window.dispatchEvent(new Event('hashchange'));},0);}catch(e){}
})();

;
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp) return;
  var upd = {
    "kp-surgery-onfh-01": {"title":"股骨头的血供：为什么头下型股骨颈骨折几乎必然坏死","order":1,"section":"解剖与血供","examLevel":"core","oneLine":"股骨头主要靠旋股内侧动脉经支持带供血，圆韧带动脉供血甚微；头下型骨折切断主要血供，坏死率最高。","content":"<p><strong>① 三束血供</strong>：股骨头的血供来自<strong>旋股内侧动脉（最主要）</strong>发出的<strong>支持带动脉（上、下支持带动脉）</strong>、<strong>圆韧带动脉（股骨头凹动脉）</strong>与<strong>关节囊动脉</strong>；旋股外侧动脉也参与部分供血。支持带动脉经股骨颈基底部进入，<strong>供给股骨头 80% 以上的血运</strong>；<strong>圆韧带动脉在成人仅供应股骨头凹附近很小区域，儿童期几乎不发育</strong>——所以「有圆韧带就不会坏死」是错误认识。</p><p><strong>② 为什么头下型最危险</strong>：<strong>头下型/头颈型股骨颈骨折</strong>的骨折线紧贴股骨头，<strong>直接切断支持带动脉</strong>，主要血供中断，<strong>坏死率可达 70%～80%</strong>；<strong>经颈型</strong>骨折线偏外，仍有部分血管残留，坏死率约 30%～50%；<strong>基底型</strong>骨折线在股骨颈基底部，血供破坏最少，坏死率最低。<strong>Garden 分型</strong>（I～IV）中移位越大、坏死率越高。</p><p><strong>③ 髋臼侧与关节囊</strong>：髋臼骨折、髋关节脱位会损伤<strong>关节囊动脉与圆韧带动脉</strong>，也可致坏死（脱位后约 5%～10%）；<strong>髋臼发育不良</strong>因负重区应力异常，晚期也可继发坏死。<strong>股骨头血供「单源、末梢、无侧支」</strong>是它易坏死的解剖基础。</p><p><strong>④ 临床意义</strong>：股骨颈骨折选择术式时要考虑坏死风险——<strong>年轻、基底型/经颈型、可复位</strong>者行内固定；<strong>高龄、头下型、明显移位</strong>者可一期关节置换，避免「固定后再坏死、二次手术」。术后 <strong>2 年内定期随访（X 线、必要时 MRI）</strong>，因为坏死多在 2 年内出现。</p><p><strong>⑤ 要点</strong>：<strong>支持带动脉主导、圆韧带动脉靠不住、头下型最凶</strong>；判断坏死风险看<strong>骨折类型＋移位程度＋是否复位良好</strong>，不是看「有没有圆韧带」。记住这条解剖，才能理解为什么股骨颈骨折要「抢时间复位、精细固定」。</p>","tables":"<table class=\"tbl\"><thead><tr><th>血管</th><th>供血范围</th><th>损伤后果</th></tr></thead><tbody><tr><td>旋股内侧动脉支持带支</td><td>股骨头大部分</td><td>主要血供中断，坏死</td></tr><tr><td>圆韧带动脉</td><td>股骨头凹附近小区域</td><td>影响有限</td></tr><tr><td>关节囊动脉</td><td>关节囊附着处</td><td>脱位时受累</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>骨折类型</th><th>坏死率</th></tr></thead><tbody><tr><td>头下型</td><td>70%～80%</td></tr><tr><td>经颈型</td><td>30%～50%</td></tr><tr><td>基底型</td><td>最低</td></tr></tbody></table>","pitfalls":["以为有圆韧带动脉就不会坏死，低估头下型风险。","股骨颈骨折术后不随访，坏死拖到塌陷才发现。","把「骨折愈合」当作「股骨头安全」，忽略 2 年内坏死窗口。"],"clinical":["70 岁女性头下型股骨颈骨折、明显移位：一期全髋置换，避免固定后再坏死。","35 岁男性经颈型骨折、复位良好：内固定＋2 年随访。"],"mnemonic":"支持带动脉供八成，圆韧带只够「点」；头下 70～80、经颈 30～50、基底最少。"},
    "kp-surgery-onfh-02": {"title":"三大病因：激素、酒精与创伤","order":2,"section":"病因与机制","examLevel":"core","oneLine":"激素（累积剂量）、长期大量饮酒、股骨颈骨折/脱位是三大主因；激素性与酒精性常双侧发病，问清用药与饮酒史比看片子更重要。","content":"<p><strong>① 激素性</strong>：长期或大剂量使用<strong>糖皮质激素</strong>（系统性红斑狼疮、肾病综合征、哮喘、器官移植、SARS 治疗等）；机制与<strong>脂肪代谢紊乱、骨髓脂肪堆积、骨内压升高、微血管栓塞、成骨细胞凋亡</strong>有关。风险与<strong>累积剂量、用药时间、静脉冲击</strong>相关；<strong>停药后仍可发生</strong>，且有「剂量-反应」关系但不能给出绝对安全阈值。</p><p><strong>② 酒精性</strong>：<strong>长期大量饮酒</strong>（一般指每日酒精量较大、持续多年），机制类似——<strong>脂肪肝与骨髓脂肪化、脂栓、微循环障碍、骨细胞直接毒性</strong>。酒精性坏死常<strong>双侧</strong>，且病人常合并肝功能异常、营养不良。</p><p><strong>③ 创伤性</strong>：<strong>股骨颈骨折（尤其头下型）、髋关节脱位、髋臼骨折</strong>；血供被直接切断（见上一条）。<strong>儿童与青少年</strong>的股骨颈骨折、股骨头骨骺滑脱也属高危。</p><p><strong>④ 其他病因</strong>：<strong>减压病</strong>（潜水员、高压作业，氮气泡栓塞）、<strong>镰状细胞贫血</strong>（异常 Hb 聚合成镰刀状、微血管阻塞）、<strong>Gaucher 病</strong>、<strong>易栓症</strong>（抗磷脂抗体、蛋白 C/S 缺乏、因子 V Leiden）、<strong>放射治疗</strong>、<strong>胰腺炎、高脂血症</strong>、<strong>特发性</strong>（约 10%～20%，无明确诱因）。<strong>双侧发病比例在激素性/酒精性可达 40%～80%</strong>。</p><p><strong>⑤ 要点</strong>：问诊要具体——<strong>「用过激素没有、什么病、总量多少、什么时候停」「喝不喝酒、多少年、每天多少」「有没有股骨颈骨折或脱位」</strong>；对侧髋即使无症状也应<strong>常规 MRI 筛查</strong>（双侧率高），早发现可保髋。<strong>病因决定预后与治疗策略</strong>，不是「都一样开刀」。</p>","tables":"<table class=\"tbl\"><thead><tr><th>病因</th><th>特点</th><th>双侧率</th></tr></thead><tbody><tr><td>激素</td><td>累积剂量、停药后仍可发生</td><td>高（40%～80%）</td></tr><tr><td>酒精</td><td>长期大量、伴肝损</td><td>高</td></tr><tr><td>创伤</td><td>股骨颈骨折、脱位</td><td>低（单侧为主）</td></tr><tr><td>减压病/镰状细胞</td><td>气泡或微血管阻塞</td><td>可双侧</td></tr><tr><td>特发性</td><td>无明确诱因</td><td>不定</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>要问的问题</th><th>意义</th></tr></thead><tbody><tr><td>激素种类、总量、疗程</td><td>判断风险与病因</td></tr><tr><td>饮酒年限与量</td><td>酒精性坏死</td></tr><tr><td>骨折/脱位史</td><td>创伤性坏死</td></tr><tr><td>潜水、高压作业</td><td>减压病</td></tr></tbody></table>","pitfalls":["只问「有没有吃激素」，漏掉停药多年后的病人。","不查对侧髋，漏掉无症状的双侧坏死。","把酒精性坏死当「特发性」，不劝戒酒。"],"clinical":["38 岁女性 SLE 长期激素，右髋痛 2 个月：MRI 确诊双侧坏死，右 II 期、左 I 期。","45 岁男性饮酒 20 年，双髋痛、跛行：双侧酒精性坏死，需戒酒并评估保髋。"],"mnemonic":"激素、酒精、创伤三主因；激素酒精常双侧，问史＋对侧 MRI 是基本功。"},
    "kp-surgery-onfh-03": {"title":"发病机制：骨内高压、微循环障碍与「修复性塌陷」","order":3,"section":"病因与机制","examLevel":"core","oneLine":"缺血与脂栓致骨细胞坏死，修复过程骨质力学变弱，软骨下骨在负重下塌陷——塌陷是不可逆的分水岭。","content":"<p><strong>① 共同通路</strong>：无论激素、酒精还是创伤，最终都归到<strong>股骨头血供中断或微循环栓塞</strong>——骨髓细胞、骨细胞缺血坏死；激素/酒精还通过<strong>骨髓脂肪堆积使骨内压升高</strong>，进一步压迫微血管，形成「高压—缺血—坏死」的恶性循环。</p><p><strong>② 骨内高压与疼痛</strong>：骨髓腔内压力升高压迫毛细血管与窦状隙，<strong>静脉回流受阻、灌注下降</strong>；这解释了为什么<strong>髓芯减压能缓解早期疼痛</strong>——钻孔降低骨内压、改善引流，并可能促进血管长入。</p><p><strong>③ 坏死与修复</strong>：坏死的骨髓与骨细胞被<strong>肉芽组织与新生血管「爬行替代」</strong>；修复过程中<strong>破骨与成骨失衡</strong>，新生骨虽多但<strong>力学强度差</strong>，软骨下骨在体重负荷下逐渐<strong>变形、塌陷</strong>。塌陷后关节面不平，继发<strong>骨关节炎</strong>。</p><p><strong>④ 为什么「早发现能保、晚发现只能换」</strong>：塌陷前（Ficat I～II）以<strong>改善血供、支撑负重区</strong>为目标，保髋手术有效；<strong>一旦塌陷（III～IV）</strong>，关节面已破坏，保髋难以恢复，只能<strong>关节置换</strong>。所以机制的核心结论是：<strong>「塌陷」是治疗分界线</strong>，不是「坏死面积大小」。</p><p><strong>⑤ 要点</strong>：机制链记成<strong>「缺血/脂栓 → 骨内高压 → 细胞坏死 → 爬行替代 → 力学减弱 → 塌陷 → 骨关节炎」</strong>；每一步对应一个治疗思路（改善血供、减压、支撑、置换）。理解这条链，就不会把「止痛」当成「治好」。</p>","tables":"<table class=\"tbl\"><thead><tr><th>环节</th><th>关键</th><th>对应治疗</th></tr></thead><tbody><tr><td>缺血/脂栓</td><td>微循环阻塞</td><td>改善血供、抗凝（争议）</td></tr><tr><td>骨内高压</td><td>静脉回流受阻</td><td>髓芯减压</td></tr><tr><td>坏死</td><td>骨细胞死亡</td><td>减压＋植骨</td></tr><tr><td>修复</td><td>爬行替代、力学弱</td><td>带血管骨瓣支撑</td></tr><tr><td>塌陷</td><td>软骨下骨变形</td><td>关节置换</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>阶段</th><th>可逆性</th></tr></thead><tbody><tr><td>塌陷前</td><td>可保髋</td></tr><tr><td>塌陷后</td><td>需置换</td></tr></tbody></table>","pitfalls":["把「疼痛缓解」当成「病变停止」，延误保髋时机。","认为坏死面积小就安全，忽略塌陷预测（外侧柱/骨髓水肿）。","只针对症状治疗，不处理骨内高压与血供。"],"clinical":["30 岁男性激素性坏死 II 期、疼痛明显：髓芯减压后疼痛缓解，继续限制负重。","55 岁女性 III 期新月征、塌陷 3 mm：保髋意义有限，评估全髋置换。"],"mnemonic":"缺血高压致坏死，爬行替代力学弱，负重塌陷成骨关节炎；塌陷＝分水岭。"},
    "kp-surgery-onfh-04": {"title":"临床表现与体征：深在髋痛、内旋受限与「4」字试验","order":4,"section":"临床表现","examLevel":"core","oneLine":"髋部深在钝痛、向腹股沟或膝放射、跛行；内旋受限最早出现，「4」字试验与 Thomas 征阳性，晚期活动度全面下降。","content":"<p><strong>① 症状</strong>：<strong>髋部深在、钝性疼痛</strong>，常在<strong>腹股沟区</strong>或臀部，可向<strong>大腿前侧、膝关节</strong>放射（易被误当「膝痛」）；<strong>起病隐袭、逐渐加重</strong>，早期活动后痛、休息缓解，晚期<strong>静息痛、夜间痛</strong>；常伴<strong>跛行</strong>（疼痛性步态或短缩）。<strong>双侧受累者</strong>可先后出现，易被忽略。</p><p><strong>② 体征</strong>：<strong>髋关节内旋受限是最早、最敏感的体征</strong>（早期仅内旋较对侧差 10°～15°）；<strong>「4」字试验（Patrick 试验）阳性</strong>——屈髋外旋时髋部疼痛；<strong>Thomas 征</strong>（屈髋肌挛缩）阳性；<strong>Trendelenburg 征</strong>（臀中肌无力、跛行）；晚期<strong>外展、后伸受限</strong>，<strong>大转子叩痛</strong>、<strong>纵向叩击痛</strong>可阳性。<strong>腹股沟中点压痛</strong>提示髋关节病变而非腰椎。</p><p><strong>③ 与腰椎间盘突出鉴别</strong>：股骨头坏死的痛在<strong>腹股沟、髋外侧</strong>、内旋受限，<strong>直腿抬高试验多为阴性</strong>；腰椎间盘突出多为<strong>放射至小腿、足</strong>的神经根性痛、直腿抬高阳性。<strong>「髋痛当腰治」是常见误诊</strong>——查体时一定做髋关节内旋与「4」字试验。</p><p><strong>④ 病程与功能</strong>：早期<strong>体征轻、X 线可正常</strong>（Ficat I 期），易被当作「髋关节滑膜炎」或「肌肉拉伤」；塌陷后出现<strong>疼痛加剧、跛行明显、下肢短缩、活动度全面受限</strong>，生活能力下降（行走距离缩短、上下楼困难）。</p><p><strong>⑤ 要点</strong>：<strong>「腹股沟痛＋内旋受限＋4 字试验阳性」= 先想髋关节病变，先做 MRI</strong>，不要先按「腰」或「膝」处理；对<strong>激素/酒精史、双侧症状</strong>者，即使 X 线正常也要 MRI。</p>","tables":"<table class=\"tbl\"><thead><tr><th>体征</th><th>意义</th></tr></thead><tbody><tr><td>内旋受限</td><td>最早、最敏感</td></tr><tr><td>4 字试验</td><td>髋关节病变筛查</td></tr><tr><td>Thomas 征</td><td>屈髋肌挛缩</td></tr><tr><td>Trendelenburg 征</td><td>臀中肌无力</td></tr><tr><td>腹股沟中点压痛</td><td>定位在髋</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>鉴别</th><th>要点</th></tr></thead><tbody><tr><td>腰椎间盘突出</td><td>放射至小腿、直腿抬高阳性</td></tr><tr><td>髋关节滑膜炎</td><td>短期、可自限、MRI 无坏死</td></tr><tr><td>膝骨关节炎</td><td>痛在膝、髋活动正常</td></tr></tbody></table>","pitfalls":["把髋痛当腰椎间盘突出治，长期理疗无效。","只看 X 线正常就排除，漏掉 Ficat I 期。","忽略内旋受限这一早期体征。"],"clinical":["40 岁男性右腹股沟痛 3 个月、内旋较对侧差 15°、4 字试验阳性、X 线正常：MRI 示 I 期坏死。","55 岁男性双髋痛、跛行、外展受限：已塌陷，考虑置换。"],"mnemonic":"痛在腹股沟、向膝放射；内旋最早受限、4 字阳性；X 线正常＋高危史 → MRI。"},
    "kp-surgery-onfh-05": {"title":"影像学：MRI 的「双线征」为什么是早期金标准","order":5,"section":"影像与分期","examLevel":"core","oneLine":"X 线早期正常，MRI 最敏感（T1 低信号、T2 双线征），CT 看硬化囊变，核素扫描敏感但不特异。","content":"<p><strong>① X 线</strong>：<strong>早期（Ficat I）可完全正常</strong>——这是最容易被漏诊的阶段；随病程出现<strong>骨质疏松、斑片状硬化、囊性变、骨小梁模糊</strong>；塌陷期见<strong>软骨下骨「新月征」（crescent sign）</strong>、股骨头变扁、关节间隙变窄、骨赘形成。X 线是<strong>分期与随访的基础</strong>，但不是早期诊断工具。</p><p><strong>② MRI（金标准）</strong>：对早期坏死<strong>最敏感、最特异</strong>。典型表现——<strong>T1 加权像上低信号或带状低信号</strong>，<strong>T2 加权像上「双线征」（double-line sign）</strong>：外层高信号（肉芽组织/水肿）、内层低信号（硬化/纤维化），是<strong>坏死与修复界面的特征性表现</strong>；常伴<strong>骨髓水肿</strong>（T2 高信号）。MRI 还能评估<strong>坏死面积、部位（外侧柱是否受累）</strong>，用于<strong>塌陷预测</strong>。</p><p><strong>③ CT 与核素</strong>：<strong>CT</strong> 对<strong>硬化、囊变、皮质断裂</strong>显示清楚，可三维评估塌陷与关节面；<strong>核素骨扫描（⁹⁹ᵐTc）</strong>敏感度高但<strong>特异性差</strong>（滑膜炎、骨折、感染均可阳性），多用于筛查或怀疑多部位受累（如激素性多灶坏死）。</p><p><strong>④ 塌陷预测</strong>：MRI 上<strong>坏死面积 >30%、累及外侧柱（weight-bearing lateral pillar）、伴骨髓水肿、位于股骨头前外侧</strong>者塌陷风险高；<strong>连续 MRI 随访</strong>可动态评估。预测塌陷比「诊断坏死」更有治疗价值——决定保髋还是置换。</p><p><strong>⑤ 要点</strong>：诊断路径——<strong>X 线（分期）＋MRI（早期诊断与塌陷预测）</strong>，必要时 CT；<strong>「X 线正常但高危病史＋典型体征」必须做 MRI</strong>；双线征不是「两条线」而是<strong>坏死与修复的交界</strong>，理解这一点就不会与骨髓水肿、肿瘤混淆。</p>","tables":"<table class=\"tbl\"><thead><tr><th>检查</th><th>优势</th><th>局限</th></tr></thead><tbody><tr><td>X 线</td><td>分期、随访、便宜</td><td>早期正常</td></tr><tr><td>MRI</td><td>早期诊断金标准、塌陷预测</td><td>费用、禁忌（金属）</td></tr><tr><td>CT</td><td>硬化囊变、塌陷细节</td><td>早期不敏感</td></tr><tr><td>核素</td><td>敏感、多灶筛查</td><td>特异性差</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>MRI 征象</th><th>意义</th></tr></thead><tbody><tr><td>T1 带状低信号</td><td>坏死区</td></tr><tr><td>T2 双线征</td><td>坏死-修复界面（特异）</td></tr><tr><td>骨髓水肿</td><td>活动期、塌陷风险</td></tr><tr><td>面积 >30%、外侧柱受累</td><td>塌陷高危</td></tr></tbody></table>","pitfalls":["X 线正常就排除诊断，漏掉 Ficat I 期。","把双线征当「骨髓水肿」或「肿瘤」，不做序列区分。","只做核素不做 MRI，特异性不足难以定性。"],"clinical":["35 岁女性激素史、右髋痛、X 线正常、MRI 见 T2 双线征：I 期坏死，保髋治疗。","50 岁男性 MRI 示坏死面积 45%、累及外侧柱：塌陷高危，评估手术。"],"mnemonic":"X 线看分期、MRI 看早期；T1 低信号、T2 双线征；面积 >30%、外侧柱受累＝塌陷高危。"},
    "kp-surgery-onfh-06": {"title":"Ficat 分期与 ARCO 分型：塌陷是分水岭","order":6,"section":"影像与分期","examLevel":"core","oneLine":"Ficat I 期 X 线正常、II 期硬化囊变、III 期新月征、IV 期塌陷；III 期起保髋效果差，IV 期需置换。","content":"<p><strong>① Ficat 四期</strong>：<strong>I 期</strong>——<strong>X 线正常</strong>，MRI 或核素异常（临床上常被漏诊，是保髋的最佳窗口）；<strong>II 期</strong>——X 线见<strong>骨质疏松、斑片状硬化、囊性变、骨小梁模糊</strong>，股骨头形态仍圆；<strong>III 期</strong>——出现<strong>「新月征」（软骨下骨骨折线）</strong>或轻度塌陷，关节面不平；<strong>IV 期</strong>——<strong>明显塌陷、关节间隙变窄、继发骨关节炎</strong>。</p><p><strong>② ARCO 分期</strong>：国际骨循环研究会（ARCO）在 Ficat 基础上加入<strong>坏死面积定量（MRI）</strong>与<strong>塌陷程度（<2 mm、2～4 mm、>4 mm）</strong>，分为 0～4 期并有亚期，更利于<strong>多中心比较与治疗选择</strong>。临床常用「Ficat＋坏死面积＋外侧柱」三者综合判断。</p><p><strong>③ 分期的治疗含义</strong>：<strong>I～II 期</strong>——保髋（限制负重、髓芯减压、带血管骨瓣、截骨），目标是<strong>延缓或避免塌陷</strong>；<strong>III 期</strong>——保髋成功率明显下降，年轻病人可尝试<strong>带血管骨瓣/打压植骨</strong>，但需告知可能失败；<strong>IV 期</strong>——<strong>关节置换</strong>（全髋为主）。<strong>「III 期是保髋的黄昏」</strong>。</p><p><strong>④ 分期与塌陷预测结合</strong>：同为 II 期，<strong>坏死面积 >30%、累及外侧柱</strong>者塌陷风险高，保髋要更积极（带血管骨瓣而非单纯减压）；面积小、位于内侧者可能长期稳定，可先保守。<strong>分期是「横截面」，预测是「纵向前景」</strong>，两者要一起看。</p><p><strong>⑤ 要点</strong>：<strong>Ficat I 期只有 MRI 能发现</strong>，这是「早期诊断」的全部意义；<strong>新月征＝即将塌陷的信号</strong>；<strong>IV 期不要硬保髋</strong>。考试常考「X 线正常但已坏死」对应 I 期、以及「新月征」属 III 期。</p>","tables":"<table class=\"tbl\"><thead><tr><th>Ficat</th><th>影像</th><th>治疗</th></tr></thead><tbody><tr><td>I</td><td>X 线正常，MRI 异常</td><td>保髋最佳窗口</td></tr><tr><td>II</td><td>硬化、囊变，头形圆</td><td>保髋</td></tr><tr><td>III</td><td>新月征、轻度塌陷</td><td>保髋成功率下降</td></tr><tr><td>IV</td><td>塌陷、关节间隙窄</td><td>关节置换</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>因素</th><th>塌陷风险</th></tr></thead><tbody><tr><td>坏死面积 >30%</td><td>高</td></tr><tr><td>外侧柱受累</td><td>高</td></tr><tr><td>骨髓水肿</td><td>较高</td></tr><tr><td>内侧小面积</td><td>较低</td></tr></tbody></table>","pitfalls":["把 X 线正常当作「没病」，不做 MRI 分期。","III 期仍坚持单纯髓芯减压，延误置换。","只看分期不看面积与外侧柱，保髋选择偏差。"],"clinical":["28 岁男性 I 期： MRI 确诊，限重＋髓芯减压。","60 岁女性 IV 期、关节间隙狭窄：全髋置换。"],"mnemonic":"Ficat：一正常、二硬化、三新月、四塌陷；新月征＝快塌了。"},
    "kp-surgery-onfh-07": {"title":"鉴别诊断：髋结核、类风湿、原发骨关节炎与强直性脊柱炎","order":7,"section":"鉴别诊断","examLevel":"core","oneLine":"结合年龄、起病、单/双侧、全身症状与影像：结核有破坏与全身症状，RA 对称多关节，OA 老年负重痛，AS 青年男性伴骶髂病变。","content":"<p><strong>① 髋关节结核</strong>：多见于<strong>儿童与青年</strong>，<strong>单侧</strong>、起病较慢，伴<strong>低热、盗汗、消瘦、乏力</strong>；髋部痛、跛行、<strong>活动受限与肌肉萎缩</strong>明显；影像见<strong>骨质疏松、破坏性病灶、关节间隙变窄、死骨</strong>；<strong>结核菌素试验/IGRA、ESR、CRP</strong> 支持，<strong>穿刺或活检</strong>可确诊。<strong>抗结核治疗后手术</strong>，不要直接置换。</p><p><strong>② 类风湿关节炎</strong>：<strong>对称性、多关节</strong>受累（手、腕、膝、髋），晨僵 >1 小时，<strong>RF、抗 CCP 阳性</strong>；影像见<strong>关节间隙均匀变窄、骨质疏松、边缘性侵蚀</strong>，无典型「坏死-修复界面」；髋部受累多为<strong>双侧</strong>，伴全身免疫病表现。</p><p><strong>③ 原发性骨关节炎</strong>：<strong>老年、负重痛、晨僵短</strong>；影像见<strong>关节间隙非均匀变窄（负重区）、软骨下硬化、骨赘、软骨下囊肿</strong>，股骨头<strong>形态仍圆或有骨赘</strong>，无大片坏死信号；与 Ficat IV 期最难分——后者有<strong>明确坏死病史与 MRI 坏死区</strong>。</p><p><strong>④ 强直性脊柱炎</strong>：<strong>青年男性</strong>、炎性腰背痛（夜间痛、晨僵、活动后改善），<strong>HLA-B27 阳性</strong>，<strong>骶髂关节</strong>受累；髋关节受累常<strong>双侧</strong>、逐渐强直；影像见<strong>关节间隙变窄、骨性强直、韧带钙化</strong>。</p><p><strong>⑤ 其他需排除</strong>：<strong>髋关节一过性滑膜炎</strong>（儿童、短期、自限）、<strong>色素沉着绒毛结节性滑膜炎</strong>、<strong>髋臼发育不良继发 OA</strong>、<strong>股骨头骨骺滑脱</strong>（青少年）、<strong>肿瘤与骨髓水肿综合征</strong>。<strong>鉴别核心是三件事：单/双侧、起病方式、有无全身症状</strong>，加上 MRI 的坏死界面。</p>","tables":"<table class=\"tbl\"><thead><tr><th>疾病</th><th>关键点</th><th>影像特点</th></tr></thead><tbody><tr><td>髋结核</td><td>低热盗汗、单侧、破坏</td><td>破坏、死骨、间隙窄</td></tr><tr><td>类风湿</td><td>对称多关节、RF/CCP</td><td>均匀变窄、侵蚀</td></tr><tr><td>原发 OA</td><td>老年、负重痛</td><td>非均匀变窄、骨赘</td></tr><tr><td>强直性脊柱炎</td><td>青年男性、B27、骶髂</td><td>强直、韧带钙化</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>线索</th><th>提示</th></tr></thead><tbody><tr><td>双侧＋激素/酒精</td><td>股骨头坏死</td></tr><tr><td>单侧＋全身症状</td><td>结核、感染</td></tr><tr><td>多关节＋晨僵</td><td>类风湿</td></tr><tr><td>骶髂受累＋B27</td><td>强直性脊柱炎</td></tr></tbody></table>","pitfalls":["把髋结核当坏死直接置换，结核播散。","把双侧坏死当类风湿，只给免疫治疗。","IV 期坏死与原发 OA 不分，忽略病史与 MRI。"],"clinical":["25 岁男性单侧髋痛、低热盗汗、ESR 升高、影像破坏：髋结核，先抗结核。","65 岁女性双髋负重痛、晨僵 10 分钟、骨赘：原发 OA。"],"mnemonic":"单侧＋全身症状想结核，对称多关节想 RA，老年负重痛想 OA，青年男＋骶髂想 AS。"},
    "kp-surgery-onfh-08": {"title":"非手术治疗：限制负重是基础，但没有「神药」","order":8,"section":"治疗","examLevel":"core","oneLine":"I～II 期以限制负重、镇痛、抗骨质疏松与物理治疗为主；体外震波、高压氧为辅助，不能逆转塌陷。","content":"<p><strong>① 限制负重</strong>：<strong>双拐部分负重或免负重</strong>是保守治疗的核心，目的是<strong>减少塌陷区的应力</strong>；需持续数月到数年，依从性差是失败主因。单纯「少走路」不够，<strong>要真正用拐、控制体重</strong>。</p><p><strong>② 药物</strong>：<strong>镇痛（NSAIDs、对乙酰氨基酚）</strong>对症；<strong>抗骨质疏松药物（双膦酸盐）</strong>有延缓塌陷的报道但证据有限；<strong>扩血管/抗凝（低分子肝素、伊洛前列素）</strong>、<strong>他汀与降脂</strong>用于激素/酒精性者机制上合理，但<strong>不作为标准推荐</strong>；<strong>避免长期激素与酒精</strong>是病因治疗。</p><p><strong>③ 物理与辅助</strong>：<strong>体外冲击波</strong>——可缓解疼痛、可能促进修复，用于 I～II 期；<strong>高压氧</strong>——改善氧供，辅助；<strong>脉冲电磁场</strong>证据弱；<strong>康复训练</strong>（髋周肌力、关节活动度、步态）贯穿始终。<strong>这些是「辅助」，不能替代限制负重与手术评估</strong>。</p><p><strong>④ 保守的适用与边界</strong>：<strong>Ficat I 期、面积小、无症状或轻症状、内侧型</strong>可保守观察＋随访 MRI；<strong>II 期面积大、外侧柱受累、疼痛明显</strong>者保守效果差，应尽早<strong>保髋手术</strong>；<strong>III～IV 期不靠保守</strong>。「保守」不是「什么都不做」，而是<strong>限制负重＋定期影像随访＋及时升级治疗</strong>。</p><p><strong>⑤ 要点</strong>：非手术治疗的价值在于<strong>为早期病人争取时间、缓解症状</strong>，<strong>不能使已坏死的骨复活</strong>；随访节奏——<strong>每 3～6 个月复查 X 线，必要时 MRI</strong>；出现<strong>疼痛加重、活动度下降、影像进展</strong>即调整方案。</p>","tables":"<table class=\"tbl\"><thead><tr><th>措施</th><th>作用</th><th>证据</th></tr></thead><tbody><tr><td>限制负重（双拐）</td><td>减少塌陷应力</td><td>基础</td></tr><tr><td>镇痛药</td><td>对症</td><td>明确</td></tr><tr><td>双膦酸盐</td><td>延缓塌陷</td><td>有限</td></tr><tr><td>体外冲击波</td><td>止痛、促修复</td><td>辅助</td></tr><tr><td>高压氧</td><td>改善氧供</td><td>辅助</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>情形</th><th>策略</th></tr></thead><tbody><tr><td>I 期、面积小</td><td>保守＋随访</td></tr><tr><td>II 期、面积大/外侧柱</td><td>尽早保髋手术</td></tr><tr><td>III～IV 期</td><td>不靠保守</td></tr></tbody></table>","pitfalls":["只开止痛药不限制负重，病变继续塌陷。","给 III 期病人长期「保守观察」，错过置换时机。","把冲击波、高压氧当「治愈手段」，不做随访。"],"clinical":["32 岁女性 I 期、面积 15%：双拐限重＋冲击波，3 个月复查 MRI。","48 岁男性 II 期、外侧柱受累：保守 6 个月疼痛加重，改带血管骨瓣。"],"mnemonic":"限重是基础、镇痛是对症、冲击波高压氧是辅助；I 期可等，II 期大面积要早做。"},
    "kp-surgery-onfh-09": {"title":"保髋手术：髓芯减压、带血管骨瓣与截骨","order":9,"section":"治疗","examLevel":"core","oneLine":"塌陷前以「减压＋支撑＋改善血供」为目标：髓芯减压适合小面积，带血管骨瓣适合大面积/外侧柱，截骨改变负重区。","content":"<p><strong>① 髓芯减压</strong>：经股骨颈钻入坏死区<strong>减压并清除坏死组织</strong>，降低骨内压、促进血管长入；<strong>适应证</strong>——<strong>Ficat I～II 期、坏死面积较小（<15%～30%）、内侧或中央型</strong>；<strong>优点</strong>是微创、止痛明显；<strong>缺点</strong>是<strong>大面积/外侧柱受累者塌陷率仍高</strong>，且可能削弱力学强度（可联合植骨/支撑）。</p><p><strong>② 带血管蒂骨瓣/肌骨瓣</strong>：取<strong>股方肌骨瓣、缝匠肌骨瓣</strong>或<strong>吻合血管的游离腓骨</strong>，植入坏死区，<strong>同时提供血供与力学支撑</strong>；<strong>适应证</strong>——<strong>II 期面积较大、外侧柱受累、年轻病人</strong>；<strong>优点</strong>是保髋成功率高；<strong>缺点</strong>是技术要求高、创伤大、供区并发症。</p><p><strong>③ 截骨术</strong>：通过<strong>转子间旋转截骨</strong>把坏死区从负重区「转出去」，让健康骨承担负荷；适合<strong>坏死局限、头形尚圆</strong>的年轻病人；缺点是<strong>改变解剖、后续置换难度增加</strong>，现已少用。</p><p><strong>④ 其他</strong>：<strong>打压植骨（impaction grafting）</strong>、<strong>多孔钽棒/金属支撑</strong>、<strong>骨髓单个核细胞移植（BMAC）</strong>联合减压——均为「减压＋支撑/再生」的组合，证据在积累，<strong>不能承诺「一定不塌」</strong>。保髋的共同前提是<strong>关节面尚未塌陷</strong>。</p><p><strong>⑤ 要点</strong>：保髋选择看<strong>分期（I～II）、面积、外侧柱、年龄</strong>四个变量：<strong>小面积→减压；大面积/外侧柱→带血管骨瓣；局限且头圆→截骨（少用）</strong>。术后仍需<strong>限制负重 6～12 周</strong>并长期随访；<strong>III 期以上不推荐单纯保髋</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>术式</th><th>适应证</th><th>特点</th></tr></thead><tbody><tr><td>髓芯减压</td><td>I～II 期、小面积</td><td>微创、止痛好</td></tr><tr><td>带血管骨瓣</td><td>II 期、大面积/外侧柱</td><td>血供＋支撑</td></tr><tr><td>截骨</td><td>局限、头形圆</td><td>改变负重区，少用</td></tr><tr><td>钽棒/植骨/BMAC</td><td>减压的补充</td><td>证据积累中</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>变量</th><th>倾向</th></tr></thead><tbody><tr><td>面积小、内侧</td><td>减压</td></tr><tr><td>面积大、外侧柱</td><td>带血管骨瓣</td></tr><tr><td>已塌陷</td><td>不保髋</td></tr></tbody></table>","pitfalls":["III 期仍做单纯减压，术后很快塌陷。","大面积坏死只减压不支撑，力学不足。","保髋术后不限重、不随访，前功尽弃。"],"clinical":["30 岁男性 II 期、面积 25%、外侧柱受累：带血管股方肌骨瓣。","40 岁女性 I 期、面积 12%：髓芯减压＋植骨。"],"mnemonic":"小面积减压、大面积带血管瓣、局限头圆可截骨；塌陷了就别保。"},
    "kp-surgery-onfh-10": {"title":"关节置换：什么时候该换、换什么、能撑多久","order":10,"section":"治疗","examLevel":"core","oneLine":"III～IV 期、疼痛重、功能受限者行全髋置换；年龄与假体寿命要权衡，术后仍需随访松动与感染。","content":"<p><strong>① 手术指征</strong>：<strong>Ficat III～IV 期</strong>（塌陷、关节间隙变窄）、<strong>疼痛严重影响生活（夜间痛、行走 <200～500 m）</strong>、<strong>保守与保髋失败</strong>、<strong>年龄较大（一般 >50 岁）</strong>。年轻人若塌陷但活动需求高，可与医生讨论「保髋尝试 vs 早置换」的取舍。</p><p><strong>② 术式选择</strong>：<strong>全髋关节置换（THA）</strong>是首选——同时解决疼痛与功能，<strong>优于半髋（人工股骨头）</strong>，后者仅用于高龄、活动少、预期寿命短者（避免髋臼磨损与翻修）。<strong>表面置换（resurfacing）</strong>曾用于年轻活跃者，因金属离子与并发症问题已大幅减少。</p><p><strong>③ 年龄与假体寿命</strong>：现代 THA 假体<strong>15～20 年生存率约 90%～95%</strong>；<strong>年轻、体重大的病人磨损更快</strong>，可能面临翻修。因此对 <50 岁者要<strong>先尽力保髋</strong>，把置换「往后推」，但不能为了「不换」而让病人长期疼痛、失业、抑郁——<strong>生活质量也是指征</strong>。</p><p><strong>④ 术后与并发症</strong>：<strong>早期</strong>——<strong>脱位（体位与假体位置）、深静脉血栓、感染、神经损伤（坐骨神经）、双下肢不等长、假体周围骨折</strong>；<strong>远期</strong>——<strong>无菌性松动、磨损（骨溶解）、假体周围感染、假体断裂</strong>。预防：<strong>规范体位与康复、抗凝、预防性抗生素、控制体重、定期随访</strong>。</p><p><strong>⑤ 要点</strong>：置换不是「一换了之」——<strong>术后要随访（X 线、症状、感染迹象）</strong>，出现<strong>新发疼痛、跛行、下沉</strong>要警惕松动或感染；<strong>保髋与置换不是对立，而是按分期与年龄排序的两条路</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>情形</th><th>选择</th></tr></thead><tbody><tr><td>III～IV 期、>50 岁</td><td>全髋置换</td></tr><tr><td>高龄、活动少</td><td>半髋可考虑</td></tr><tr><td><50 岁、可保髋</td><td>先保髋</td></tr><tr><td>保髋失败</td><td>全髋</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>并发症</th><th>时间</th></tr></thead><tbody><tr><td>脱位、血栓、感染、神经损伤</td><td>早期</td></tr><tr><td>松动、骨溶解、假体感染</td><td>远期</td></tr></tbody></table>","pitfalls":["给年轻病人直接置换，未评估保髋可能。","高龄活动少者做全髋，手术风险与收益不匹配。","术后不随访，松动与感染拖到严重才处理。"],"clinical":["62 岁男性 IV 期、夜间痛、行走 100 m：全髋置换。","35 岁男性 III 期塌陷、保髋意愿强：告知风险后可尝试带血管骨瓣，失败再置换。"],"mnemonic":"三四期、五十岁以上换全髋；年轻先保髋；假体 15～20 年，术后盯松动与感染。"}
  };
  Object.keys(upd).forEach(function (id) { if (DATA.kp[id]) Object.assign(DATA.kp[id], upd[id]); });
  var add = {
    "kp-surgery-onfh-11": {"createdAt":"2026-12-09","id":"kp-surgery-onfh-11","course":"surgery","chapter":"第六十八章 股骨头坏死","section":"创伤后坏死","title":"创伤后股骨头坏死：股骨颈骨折与髋关节脱位后的随访","order":11,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"头下型股骨颈骨折坏死率最高、多在 2 年内出现；髋臼骨折/脱位后约 5%～10%；术后 2 年定期影像随访是关键。","content":"<p><strong>① 高危创伤</strong>：<strong>股骨颈骨折（头下型 > 经颈型 > 基底型）</strong>、<strong>髋关节脱位（后脱位多见）</strong>、<strong>髋臼骨折</strong>、<strong>股骨头骨折</strong>、<strong>转子间骨折（少见）</strong>；儿童与青少年的股骨颈骨折、股骨头骨骺滑脱也属高危。<strong>移位程度（Garden III～IV）越大，坏死率越高</strong>。</p><p><strong>② 时间窗</strong>：坏死多在<strong>伤后 2 年内</strong>出现（多数 1～2 年），少数可晚至 3～5 年；<strong>2 年内 X 线随访</strong>是标准做法，有症状者加做 MRI。<strong>「骨折愈合」不等于「股骨头安全」</strong>——这是最容易被病人和医生一起忽略的点。</p><p><strong>③ 处理策略</strong>：<strong>年轻、基底型/经颈型、复位满意</strong> → <strong>内固定（空心钉/动力髋）＋随访</strong>；<strong>高龄、头下型、明显移位</strong> → 可<strong>一期关节置换</strong>，避免「固定后再坏死、二次手术」；<strong>已发生坏死</strong>按 Ficat 分期处理（保髋或置换）。<strong>复位质量与时机</strong>（尽早、解剖复位）影响坏死率。</p><p><strong>④ 髋关节脱位与髋臼骨折</strong>：脱位后坏死率约 <strong>5%～10%</strong>，<strong>复位延迟（>6 小时）</strong>风险升高；髋臼骨折（尤其后壁/顶壁）可损伤关节囊动脉；处理以<strong>早期复位、稳定固定、随访</strong>为主。</p><p><strong>⑤ 要点</strong>：<strong>创伤后坏死是「可预测」的</strong>——知道哪种骨折高危、知道 2 年窗口，就能早发现、早保髋；<strong>随访要主动告知病人「可能会坏死」，不要等痛了才查</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>创伤</th><th>坏死率</th></tr></thead><tbody><tr><td>头下型股骨颈骨折</td><td>70%～80%</td></tr><tr><td>经颈型</td><td>30%～50%</td></tr><tr><td>髋关节脱位</td><td>5%～10%</td></tr><tr><td>髋臼骨折</td><td>约 5%～10%</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>情形</th><th>处理</th></tr></thead><tbody><tr><td>年轻、复位好</td><td>内固定＋2 年随访</td></tr><tr><td>高龄、移位大</td><td>一期置换</td></tr><tr><td>已坏死</td><td>按分期保髋/置换</td></tr></tbody></table>","pitfalls":["骨折愈合就「结案」，不做 2 年随访。","高龄头下型仍坚持内固定，二次手术率 high。","脱位复位太晚，坏死风险升高。"],"clinical":["68 岁女性 Garden IV 头下型：一期全髋置换。","28 岁男性经颈型、复位良好：内固定，术后每 3～6 个月复查 2 年。"],"mnemonic":"头下 70～80、经颈 30～50、脱位 5～10；2 年内随访，骨折愈合≠股骨头安全。","source":"人卫《外科学》第10版 第六十八章 股骨头坏死","rawAnchor":"","figs":[]},
    "kp-surgery-onfh-12": {"createdAt":"2026-12-09","id":"kp-surgery-onfh-12","course":"surgery","chapter":"第六十八章 股骨头坏死","section":"治疗","title":"人工全髋关节置换：入路、假体固定与康复","order":12,"examLevel":"frequent","outlineRef":"","outlineRefs":[],"oneLine":"后外侧入路最常用，骨水泥用于老年、非骨水泥用于年轻；术后防脱位、抗凝、早期活动，随访看松动与感染。","content":"<p><strong>① 入路</strong>：<strong>后外侧入路（posterolateral）</strong>最常用——显露好、操作快，但<strong>脱位风险略高</strong>（后方结构切开）；<strong>前外侧/前入路（DAA）</strong>——肌肉保留好、脱位风险低，学习曲线陡；<strong>直接外侧</strong>——臀中肌处理需谨慎。入路选择取决于<strong>术者经验、病人体型、既往手术史与假体类型</strong>。</p><p><strong>② 假体与固定</strong>：<strong>骨水泥型</strong>——即时稳定，适合<strong>老年、骨质疏松、翻修</strong>；<strong>非骨水泥（生物型）</strong>——靠骨长入，适合<strong>年轻、骨质量好</strong>；<strong>摩擦界面</strong>——陶瓷-高交联聚乙烯最常用，金属-金属已基本弃用（金属离子与骨溶解）。<strong>假体位置（外展 35°～45°、前倾 10°～20°）</strong>直接影响脱位率。</p><p><strong>③ 围手术期</strong>：<strong>预防性抗生素（术前 30～60 分钟）</strong>、<strong>抗凝（低分子肝素/阿司匹林，10～35 天）</strong>、<strong>氨甲环酸减少出血</strong>、<strong>控制血糖与贫血、戒烟</strong>；<strong>ERAS</strong>——术前宣教、优化镇痛（多模式）、术后<strong>当天或次日下地</strong>、早期康复。</p><p><strong>④ 并发症</strong>：<strong>脱位</strong>（术后早期、体位不当，避免屈髋 >90°、内收内旋交叉腿）、<strong>深静脉血栓/肺栓塞</strong>、<strong>假体周围感染</strong>（1%～2%，最可怕，需分期翻修）、<strong>神经损伤（坐骨神经/股神经）</strong>、<strong>双下肢不等长</strong>、<strong>假体周围骨折</strong>、<strong>远期松动与骨溶解</strong>。</p><p><strong>⑤ 要点</strong>：置换的「成败」一半在<strong>假体位置与固定</strong>，一半在<strong>术后管理与随访</strong>；<strong>新发疼痛＋跛行＋X 线见假体下沉或透亮线 → 想松动或感染</strong>；<strong>感染要抽血培养、关节穿刺，不要盲目用抗生素掩盖</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>项目</th><th>选择</th></tr></thead><tbody><tr><td>入路</td><td>后外侧常用；DAA 脱位少</td></tr><tr><td>固定</td><td>老年骨水泥、年轻生物型</td></tr><tr><td>界面</td><td>陶瓷-高交联聚乙烯</td></tr><tr><td>假体位置</td><td>外展 35°～45°、前倾 10°～20°</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>并发症</th><th>预防</th></tr></thead><tbody><tr><td>脱位</td><td>体位限制、假体位置</td></tr><tr><td>血栓</td><td>抗凝 10～35 天</td></tr><tr><td>感染</td><td>预防性抗生素、无菌</td></tr><tr><td>松动</td><td>随访 X 线</td></tr></tbody></table>","pitfalls":["术后不限制体位，早期脱位。","新发疼痛就按「肌肉痛」处理，漏掉感染与松动。","抗凝时间不足，出现肺栓塞。"],"clinical":["70 岁女性 THA 术后第 3 天屈髋穿袜时突发剧痛、下肢短缩外旋：假体脱位，急诊复位。","65 岁男性 THA 术后 1 年新发疼痛、X 线透亮线：评估松动/感染，穿刺培养。"],"mnemonic":"后外侧常用、老年骨水泥、年轻生物型；防脱位、抗凝、早下地；新痛先排感染与松动。","source":"人卫《外科学》第10版 第六十八章 股骨头坏死","rawAnchor":"","figs":[]}
  };
  Object.keys(add).forEach(function (id) { if (DATA.kp[id]) Object.assign(DATA.kp[id], add[id]); else DATA.kp[id] = add[id]; });
  console.log('[kp-surgery-fhn-ext] 改写 ' + Object.keys(upd).length + ' 条，新增 ' + Object.keys(add).length + ' 条');
  try { if (location.hash.indexOf('#/kp/') === 0 || location.hash.indexOf('#/course/') === 0) setTimeout(function () { window.dispatchEvent(new Event('hashchange')); }, 0); } catch (e) {}
})();

;
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp) return;
  var EXTRA = {
    "kp-surgery-msci-01": "<table class=\"tbl\"><thead><tr><th>减负荷手段</th><th>具体做法</th><th>注意</th></tr></thead><tbody><tr><td>相对制动</td><td>支具/护具/贴扎，限制诱发动作</td><td>不超过 2～4 周，避免僵硬</td></tr><tr><td>改变动作模式</td><td>调整工位、换手、改变握持与发力</td><td>比「少干活」更可持续</td></tr><tr><td>渐进负荷</td><td>训练量每周增幅 ≤10%</td><td>急性期先降后升</td></tr><tr><td>邻近关节训练</td><td>制动期间练肩/肘/腕远端与近端肌群</td><td>防止肌肉萎缩</td></tr></tbody></table>",
    "kp-surgery-msci-02": "<table class=\"tbl\"><thead><tr><th>分期</th><th>表现</th><th>处理</th></tr></thead><tbody><tr><td>Ⅰ 期</td><td>弹响、无交锁</td><td>减负荷、支具、封闭</td></tr><tr><td>Ⅱ 期</td><td>交锁、可被动伸直</td><td>封闭或手术切开</td></tr><tr><td>Ⅲ 期</td><td>不能被动伸直</td><td>尽早手术，防关节挛缩</td></tr></tbody></table>",
    "kp-surgery-msci-03": "<table class=\"tbl\"><thead><tr><th>试验</th><th>做法</th><th>意义</th></tr></thead><tbody><tr><td>Finkelstein 试验</td><td>握拳尺偏，缓慢被动</td><td>阳性＝桡骨茎突腱鞘炎</td></tr><tr><td>Eichhoff 试验</td><td>拇指屈曲握于掌心后尺偏</td><td>同义，力量更轻</td></tr><tr><td>鼻烟窝压痛</td><td>解剖鼻烟窝处按压</td><td>阳性要排除舟骨骨折</td></tr></tbody></table>",
    "kp-surgery-msci-04": "<table class=\"tbl\"><thead><tr><th>处理</th><th>复发率</th><th>适用</th></tr></thead><tbody><tr><td>观察/减少刺激</td><td>—</td><td>无症状或轻微</td></tr><tr><td>抽吸</td><td>约 50% 以上</td><td>短期减压、诊断</td></tr><tr><td>手术切除（含根部）</td><td>较低</td><td>反复发作、有症状</td></tr></tbody></table>",
    "kp-surgery-msci-05": "<table class=\"tbl\"><thead><tr><th>试验</th><th>做法</th><th>提示</th></tr></thead><tbody><tr><td>Cozen 试验</td><td>屈肘握拳、抗阻伸腕</td><td>肱骨外上髁痛</td></tr><tr><td>Mill 试验</td><td>屈肘、前臂旋前、被动屈腕</td><td>牵拉伸肌总腱</td></tr><tr><td>中指伸展试验</td><td>抗阻伸中指</td><td>诱发外上髁痛</td></tr></tbody></table>",
    "kp-surgery-msci-06": "<table class=\"tbl\"><thead><tr><th>分期</th><th>特点</th><th>时长</th></tr></thead><tbody><tr><td>疼痛期</td><td>静息痛、夜间痛，活动度渐降</td><td>数周～数月</td></tr><tr><td>僵硬期</td><td>痛减轻、活动度明显受限</td><td>数月</td></tr><tr><td>恢复期</td><td>活动度逐渐恢复</td><td>数月至 1 年以上</td></tr></tbody></table>",
    "kp-surgery-msci-07": "<table class=\"tbl\"><thead><tr><th>项目</th><th>腰肌劳损</th><th>腰椎间盘突出</th></tr></thead><tbody><tr><td>疼痛性质</td><td>酸胀、弥散</td><td>放射至小腿、足</td></tr><tr><td>神经体征</td><td>无</td><td>感觉/肌力/反射异常</td></tr><tr><td>直腿抬高</td><td>阴性</td><td>多阳性</td></tr><tr><td>影像</td><td>多正常</td><td>MRI 见突出</td></tr></tbody></table>",
    "kp-surgery-msci-08": "<table class=\"tbl\"><thead><tr><th>项目</th><th>棘上韧带</th><th>棘间韧带</th></tr></thead><tbody><tr><td>压痛位置</td><td>棘突顶点</td><td>两棘突之间</td></tr><tr><td>加重动作</td><td>屈曲、后伸均可</td><td>屈曲明显</td></tr><tr><td>影像</td><td>多正常</td><td>MRI 见高信号</td></tr></tbody></table>",
    "kp-surgery-msci-09": "<table class=\"tbl\"><thead><tr><th>药物</th><th>常用剂量</th><th>要点</th></tr></thead><tbody><tr><td>曲安奈德</td><td>10～40 mg</td><td>长效，注意血糖</td></tr><tr><td>复方倍他米松</td><td>1 ml</td><td>不宜肌腱实质内</td></tr><tr><td>利多卡因</td><td>0.5%～1%</td><td>稀释、即时镇痛</td></tr></tbody></table>",
    "kp-surgery-msci-10": "<table class=\"tbl\"><thead><tr><th>红旗征</th><th>需排除</th></tr></thead><tbody><tr><td>夜间痛、消瘦、贫血</td><td>肿瘤（原发/转移）</td></tr><tr><td>发热、局部红肿热</td><td>感染、结核</td></tr><tr><td>进行性神经功能缺失</td><td>压迫、占位</td></tr><tr><td>外伤后畸形、不能负重</td><td>骨折</td></tr><tr><td>晨僵 >30 分钟、多关节</td><td>炎性关节病</td></tr></tbody></table>"
  };
  Object.keys(EXTRA).forEach(function (id) { var k = DATA.kp[id]; if (k) { k.tables = (k.tables || '') + EXTRA[id]; } });
  var PIT = {
    "kp-surgery-msci-01": ["⚠️ 把慢性损伤当「感染」长期口服抗生素：本病是无菌性炎症，抗生素无效且掩盖红旗征。","⚠️ 只开止痛药不复诊：反复同一部位疼痛、夜间痛、体重下降必须重新影像评估，排除肿瘤与结核。","⚠️ 认为「休息就是完全不动」：长期完全制动会造成肌肉萎缩与关节僵硬，正确做法是相对制动＋邻近关节与肌群训练。","⚠️ 只处理痛点不查力学链：足、膝、髋、腰的问题会互相传导致同一处反复劳损，不找出上游环节必然复发。"]
  };
  Object.keys(PIT).forEach(function (id) { if (DATA.kp[id]) DATA.kp[id].pitfalls = PIT[id]; });
  var add = {
    "kp-surgery-msci-11": {"createdAt":"2026-12-09","id":"kp-surgery-msci-11","course":"surgery","chapter":"第六十七章 运动系统慢性损伤","section":"第十节·骨的慢性损伤","title":"疲劳骨折（应力性骨折）：X 线正常的「累断的骨头」","order":11,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"长期反复应力使骨吸收超过骨形成，出现显微骨折累积；早期 X 线可正常，MRI 最敏感，高危部位（股骨颈、胫骨前缘）需严格制动。","content":"<p><strong>① 本质</strong>：骨骼长期承受<strong>低于急性骨折阈值的反复应力</strong>，<strong>骨吸收快于骨形成</strong>，显微骨折逐步累积而成——所以叫「疲劳骨折」或「应力性骨折」，<strong>没有一次性暴力外伤</strong>。好发部位：<strong>第 2、3 跖骨（行军骨折）、胫骨、腓骨、股骨颈、距骨、跟骨</strong>。</p><p><strong>② 为什么肌肉「罢工」后骨头遭殃</strong>：肌肉疲劳后<strong>缓冲与减震能力下降</strong>，应力直接传到骨；同时反复负荷使<strong>骨重塑失衡（破骨先行、成骨滞后）</strong>。危险因素：<strong>新兵集训、跑量骤增、鞋具不当、硬地训练</strong>；<strong>女性三联征</strong>（低能量可用、月经异常/闭经、骨密度降低）、<strong>骨质疏松、长期激素</strong>；<strong>足弓异常、下肢力线不良</strong>也增加风险。</p><p><strong>③ 表现</strong>：局部<strong>隐痛、酸胀</strong>，<strong>活动后加重、休息缓解</strong>，进展可出现<strong>夜间痛、局部压痛、轻度肿胀</strong>；<strong>早期 X 线可完全正常</strong>（骨膜反应与骨痂多在 <strong>2～3 周</strong>后才出现），<strong>「X 线正常＋持续负重痛」是典型陷阱</strong>。股骨颈应力性骨折可仅表现为腹股沟痛、内旋受限。</p><p><strong>④ 诊断与鉴别</strong>：<strong>MRI 最敏感</strong>——骨髓水肿（T2 高信号）、<strong>T1 低信号线</strong>提示骨折线；<strong>核素扫描</strong>敏感但不特异；<strong>CT</strong> 可显示皮质断裂；<strong>X 线随访</strong>（2～3 周复查）。需与<strong>骨肿瘤（夜间痛、肿块、影像破坏）、骨髓炎（发热、红肿）、胫骨骨膜炎（无明确骨折线）</strong>鉴别。避免对未明确部位<strong>盲目穿刺或活检</strong>。</p><p><strong>⑤ 治疗</strong>：<strong>减负荷是核心</strong>——拐杖/支具/石膏，<strong>6～8 周</strong>，逐步恢复负重；<strong>低危部位（跖骨、腓骨）</strong>多可保守愈合；<strong>高危部位（股骨颈、胫骨前缘、舟骨）</strong>需<strong>严格免负重甚至手术（髓内钉/螺钉）</strong>，否则可能移位、坏死。预防：<strong>负荷每周增幅 ≤10%、循序渐进、合适鞋具、营养与月经管理、纠正力线</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>部位</th><th>典型人群</th><th>风险</th></tr></thead><tbody><tr><td>第 2、3 跖骨</td><td>新兵、长跑</td><td>较低，多可保守</td></tr><tr><td>胫骨/腓骨</td><td>跑者、球类</td><td>中，注意胫骨前缘</td></tr><tr><td>股骨颈</td><td>长跑、骨质疏松</td><td>高，易移位/坏死</td></tr><tr><td>舟骨、距骨</td><td>跳跃、体操</td><td>高，易不愈合</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>检查</th><th>时机与价值</th></tr></thead><tbody><tr><td>X 线</td><td>早期正常，2～3 周复查</td></tr><tr><td>MRI</td><td>最敏感，早期确诊</td></tr><tr><td>CT</td><td>显示皮质断裂</td></tr><tr><td>核素</td><td>敏感、不特异</td></tr></tbody></table>","pitfalls":["⚠️ 早期 X 线正常就诊断「肌肉拉伤」，让病人继续负重训练。","⚠️ 股骨颈应力性骨折按「髋部劳损」处理，继续跑跳导致移位。","⚠️ 忽视女性三联征与骨质疏松，只治局部不改训练与营养。"],"clinical":["20 岁新兵长途拉练后足背痛、第 3 跖骨压痛、X 线正常：MRI 确诊疲劳骨折，支具＋减负荷 6 周。","28 岁长跑者腹股沟痛、内旋受限、MRI 见股骨颈 T1 低信号线：严格免负重，必要时内固定。"],"mnemonic":"「累断」不是摔断：跖骨胫腓股骨颈，X 线晚、MRI 早；股骨颈要免负重。","source":"人卫《外科学》第10版 第六十七章 运动系统慢性损伤","rawAnchor":"","figs":[]},
    "kp-surgery-msci-12": {"createdAt":"2026-12-09","id":"kp-surgery-msci-12","course":"surgery","chapter":"第六十七章 运动系统慢性损伤","section":"第十一节·软骨的慢性损伤","title":"髌骨软骨软化症与胫骨结节骨软骨病：两种「膝前痛」","order":12,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"髌骨软骨软化症是髌股关节软骨的慢性损伤（青年、上下楼痛、研磨试验阳性）；胫骨结节骨软骨病是青少年骨骺的牵拉性损伤，多自限。","content":"<p><strong>① 髌骨软骨软化症</strong>：<strong>髌股关节软骨</strong>长期承受高压与摩擦，出现<strong>软化、裂隙、剥脱</strong>；好发于<strong>青年女性、运动爱好者、久蹲跪或频繁上下楼者</strong>；与<strong>股四头肌力量不足（尤其股内侧肌）、髌骨轨迹异常、Q 角增大、髌骨高位</strong>有关。</p><p><strong>② 表现与查体</strong>：<strong>膝前痛</strong>（髌骨后方或周围），<strong>上下楼、下蹲、久坐后起立时加重</strong>（「剧场征」），可有<strong>摩擦感、捻发音、轻度肿胀</strong>；<strong>髌骨研磨试验（压髌＋研磨）阳性</strong>、<strong>压髌痛</strong>、<strong>抗阻伸膝痛</strong>；<strong>关节积液多不明显</strong>，<strong>无交锁</strong>（与半月板损伤鉴别）。</p><p><strong>③ 胫骨结节骨软骨病（Osgood-Schlatter）</strong>：<strong>青少年（约 10～15 岁）、骨骺未闭合</strong>，股四头肌反复强力牵拉<strong>胫骨结节骨骺</strong>，出现<strong>局部疼痛、肿胀、骨性隆起</strong>；<strong>跑跳、上下楼、跪地加重</strong>，<strong>胫骨结节压痛明显</strong>；<strong>骨骺闭合后多自限</strong>，隆起可长期残留但不影响功能。</p><p><strong>④ 影像与鉴别</strong>：<strong>髌骨软骨软化症 X 线多正常</strong>（可评估髌骨位置、Q 角），<strong>MRI 见软骨信号异常、缺损、软骨下骨髓水肿</strong>；<strong>Osgood X 线侧位见胫骨结节骨骺碎裂、骨化不规则、游离骨块</strong>。鉴别：<strong>髌腱炎（痛在髌骨下极）、髌股关节不稳（有脱位史、恐惧试验阳性）、剥脱性骨软骨炎（MRI 见软骨下骨块）、骨肿瘤（夜间痛、肿块）</strong>。</p><p><strong>⑤ 治疗</strong>：两者都以<strong>保守为主</strong>——<strong>减负荷</strong>（减少蹲跪、跑跳、上下楼）、<strong>股四头肌（股内侧肌）与臀中肌训练</strong>、<strong>髌骨支具/贴扎</strong>、<strong>牵伸股四头肌与髂胫束</strong>；<strong>软骨保护剂证据有限</strong>；保守无效的<strong>局限软骨缺损</strong>可关节镜评估、软骨修复；<strong>Osgood 极少手术</strong>，仅对成人残留游离骨块引起疼痛者切除。<strong>青少年膝痛不要一律当「生长痛」</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>项目</th><th>髌骨软骨软化症</th><th>胫骨结节骨软骨病</th></tr></thead><tbody><tr><td>人群</td><td>青年女性、运动者</td><td>10～15 岁青少年</td></tr><tr><td>痛点</td><td>髌骨后方/周围</td><td>胫骨结节</td></tr><tr><td>诱因</td><td>上下楼、下蹲</td><td>跑跳、跪地</td></tr><tr><td>病程</td><td>可进展为软骨缺损</td><td>多自限</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>试验</th><th>意义</th></tr></thead><tbody><tr><td>髌骨研磨试验</td><td>髌股关节软骨损伤</td></tr><tr><td>压髌痛</td><td>髌股关节来源</td></tr><tr><td>恐惧试验</td><td>髌股关节不稳</td></tr><tr><td>胫骨结节压痛</td><td>Osgood-Schlatter</td></tr></tbody></table>","pitfalls":["⚠️ 青少年膝前痛一律当「生长痛」，不做查体与影像。","⚠️ 只练股四头肌不练臀肌与核心，髌骨轨迹仍异常。","⚠️ 把膝前痛当半月板损伤，忽略髌股关节查体。"],"clinical":["22 岁女性长跑爱好者，上下楼膝前痛、髌骨研磨试验阳性、X 线正常：髌骨软骨软化症，减负荷＋股内侧肌训练。","13 岁男孩踢球后胫骨结节隆起、压痛：Osgood-Schlatter，减少跑跳，观察至骨骺闭合。"],"mnemonic":"髌后痛＋研磨阳性＝髌骨软化；胫骨结节隆起＋青少年＝Osgood；两者都先保守、都练臀与股四头肌。","source":"人卫《外科学》第10版 第六十七章 运动系统慢性损伤","rawAnchor":"","figs":[]},
    "kp-surgery-msci-13": {"createdAt":"2026-12-09","id":"kp-surgery-msci-13","course":"surgery","chapter":"第六十七章 运动系统慢性损伤","section":"第十二节·周围神经卡压综合征","title":"腕管综合征与肘管综合征：手麻的两种「卡压」","order":13,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"腕管压迫正中神经（夜间麻醒、拇示中指麻、大鱼际萎缩）；肘管压迫尺神经（屈肘加重、小指环指麻、骨间肌萎缩）；肌电图定位，重度需手术。","content":"<p><strong>① 腕管综合征</strong>：<strong>正中神经</strong>在<strong>腕管</strong>内受压；腕管由<strong>腕横韧带（掌侧）与腕骨（背侧）</strong>围成，内有<strong>正中神经与屈肌腱</strong>，空间固定。<strong>好发</strong>：中年女性、<strong>糖尿病、甲状腺功能减退、妊娠、类风湿、淀粉样变</strong>、长期重复屈腕/振动作业；<strong>腱鞘囊肿、腕部骨折畸形</strong>也可压迫。</p><p><strong>② 表现</strong>：<strong>夜间麻醒、甩手后缓解</strong>是标志性症状；<strong>拇指、示指、中指</strong>（正中神经分布）麻木、刺痛，可向肘肩放射；<strong>大鱼际萎缩、拇指对掌无力</strong>提示<strong>重度、轴索损害</strong>；<strong>Tinel 征（腕管处叩击）、Phalen 试验（屈腕 60 秒）、腕管压迫试验</strong>阳性；<strong>肌电图/神经传导</strong>可定位与分度。</p><p><strong>③ 肘管综合征</strong>：<strong>尺神经</strong>在<strong>肘管（肱骨内上髁后方尺神经沟）</strong>受压；<strong>屈肘时加重</strong>，<strong>小指、环指尺侧及手尺侧</strong>麻木，<strong>骨间肌与小鱼际萎缩、爪形手、Froment 征</strong>（夹纸时拇指屈曲代偿）；<strong>肘部 Tinel、屈肘试验</strong>阳性；常与<strong>肘外翻、骨关节炎、长期屈肘伏案、肘部支撑压迫</strong>相关。</p><p><strong>④ 鉴别与分度</strong>：与<strong>颈椎病（C6/C7 根性，颈部体征、 Spurling 阳性）、胸廓出口综合征（Adson 试验、上肢整体麻木）、糖尿病周围神经病（对称袜套样）、腱鞘囊肿/占位压迫</strong>鉴别。<strong>轻中度</strong>可保守；<strong>重度（持续麻木、肌萎缩、肌电图明显异常、保守无效）</strong>需手术——腕管<strong>切开减压</strong>，肘管<strong>松解＋尺神经前移</strong>；<strong>晚期肌萎缩恢复差</strong>，故不宜拖延。</p><p><strong>⑤ 治疗要点</strong>：保守包括<strong>夜间中立位支具（腕管）、避免屈肘/肘部受压（肘管）、减少重复动作、治疗原发病（血糖、甲减）</strong>，可辅以<strong>局部封闭</strong>（腕管有效、肘管内注射需谨慎避免神经内注射）；<strong>手术指征要早</strong>：<strong>肌萎缩一旦出现，功能恢复有限</strong>。手麻的定位口诀：<strong>「夜间麻醒甩手好＝腕管；屈肘加重、小指麻＝肘管」</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>项目</th><th>腕管综合征</th><th>肘管综合征</th></tr></thead><tbody><tr><td>受压神经</td><td>正中神经</td><td>尺神经</td></tr><tr><td>麻木部位</td><td>拇、示、中指</td><td>小指、环指尺侧</td></tr><tr><td>加重因素</td><td>夜间、屈腕</td><td>屈肘、肘部受压</td></tr><tr><td>肌肉萎缩</td><td>大鱼际</td><td>骨间肌、小鱼际</td></tr><tr><td>手术</td><td>腕管切开</td><td>松解＋前移</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>检查</th><th>价值</th></tr></thead><tbody><tr><td>Tinel 征</td><td>定位卡压点</td></tr><tr><td>Phalen/屈腕试验</td><td>腕管筛查</td></tr><tr><td>肌电图/神经传导</td><td>确诊与分度</td></tr><tr><td>超声/MRI</td><td>神经增粗、占位</td></tr></tbody></table>","pitfalls":["⚠️ 手麻一律当「颈椎病」，忽略腕管/肘管查体与肌电图。","⚠️ 等到大鱼际或骨间肌萎缩才手术，功能恢复差。","⚠️ 肘管内直接把激素注入神经周围甚至神经内，造成不可逆损伤。"],"clinical":["52 岁女性夜间麻醒、甩手缓解、拇示中指麻木、Phalen 阳性：腕管综合征，先夜间支具＋治疗甲减。","45 岁男性长期屈肘伏案、小指麻木、骨间肌萎缩：肘管综合征，肌电图确诊后松解前移。"],"mnemonic":"夜间甩手好＝腕管（正中）；屈肘小指麻＝肘管（尺）；肌萎缩出现＝该手术了。","source":"人卫《外科学》第10版 第六十七章 运动系统慢性损伤","rawAnchor":"","figs":[]}
  };
  var n = 0;
  Object.keys(add).forEach(function (id) { if (DATA.kp[id]) Object.assign(DATA.kp[id], add[id]); else { DATA.kp[id] = add[id]; n++; } });
  console.log('[kp-surgery-msci-ext] 补表 ' + Object.keys(EXTRA).length + ' 条，新增 ' + n + ' 条');
  try { if (location.hash.indexOf('#/kp/') === 0 || location.hash.indexOf('#/course/') === 0) setTimeout(function () { window.dispatchEvent(new Event('hashchange')); }, 0); } catch (e) {}
})();

;
/* v307 内科学：按人卫第10版「篇—章」两级结构重排课程页（只加篇头与章归属，不改章名/知识点） */
(function () {
  'use strict';
  if (window.__internalPartsFix) return;
  function apply() {
    if (typeof DATA === 'undefined' || !DATA.courses) return false;
    var c = (DATA.courses || []).filter(function (x) { return x && x.id === 'internal'; })[0];
    if (!c || !c.chapters || !c.chapters.length) return false;
    if (c.chapters.some(function (x) { return x && x.group; })) { window.__internalPartsFix = 1; return true; }

    var list = c.chapters.slice();

    /* 1) 第七篇的「第一章 内分泌及代谢疾病概述」原来被放到课程末尾，移回「第二章 下丘脑疾病」之前 */
    var over = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].name === '第一章内分泌及代谢疾病概述') { over = i; break; }
    }
    if (over >= 0) {
      var moved = list.splice(over, 1)[0];
      var target = -1;
      for (var j = 0; j < list.length; j++) {
        var nm = list[j] && list[j].name || '';
        if (nm === '第二章下丘脑疾病' || nm === '第二章垂体前叶疾病') { target = j; break; }
      }
      if (target >= 0) list.splice(target, 0, moved); else list.push(moved);
    }

    /* 2) 按教材篇目插入篇头；锚点用各篇第一个已有章名，避免硬编码下标 */
    var PARTS = [
      ['第二篇 呼吸系统疾病', '第一章总论'],
      ['第三篇 循环系统疾病', '第二章心力衰竭'],
      ['第四篇 消化系统疾病', '第二章胃食管反流病'],
      ['第五篇 泌尿系统疾病', '第二章原发性肾小球疾病'],
      ['第六篇 血液系统疾病', '第二章贫血概述'],
      ['第七篇 内分泌和代谢性疾病', '第一章内分泌及代谢疾病概述'],
      ['第八篇 风湿性疾病', '第二章类风湿关节炎'],
      ['第九篇 理化因素所致疾病', '第二章中毒']
    ];
    var out = [{ group: true, name: '第一篇 绪论' }];
    var pi = 0;
    for (var n = 0; n < list.length; n++) {
      var ch = list[n];
      if (pi < PARTS.length && ch && ch.name === PARTS[pi][1]) {
        out.push({ group: true, name: PARTS[pi][0] });
        pi++;
      }
      out.push(ch);
    }
    while (pi < PARTS.length) { out.push({ group: true, name: PARTS[pi][0] }); pi++; }
    c.chapters = out;
    window.__internalPartsFix = 1;
    return true;
  }
  function refresh() {
    try {
      if (window.__bootDone && /^#\/course\/internal/.test(location.hash)) {
        setTimeout(function () { window.dispatchEvent(new Event('hashchange')); }, 0);
      }
    } catch (e) {}
  }
  if (apply()) { refresh(); return; }
  var t = 0;
  var iv = setInterval(function () {
    t++;
    if (apply()) { clearInterval(iv); refresh(); }
    else if (t > 25) { clearInterval(iv); }
  }, 120);
})();

;
/* v319 内科学：把 kp 按 kp.chapter 名称增量回绑到课程章 items（内科原有 377 条 kp 全部未绑定）
   1066 个外链脚本顺序加载耗时可观，故以「内科学 kp 总数稳定 + 绑定覆盖率达标」为结束条件。重复执行安全（按 id 去重）。 */
(function () {
  'use strict';
  function nInternal() {
    var n = 0;
    for (var k in DATA.kp) { var kp = DATA.kp[k]; if (kp && kp.course === 'internal') n++; }
    return n;
  }
  function nBound() {
    var c = (DATA.courses || []).filter(function (x) { return x && x.id === 'internal'; })[0];
    if (!c) return 0;
    var n = 0;
    for (var i = 0; i < c.chapters.length; i++) {
      var ch = c.chapters[i];
      if (ch && !ch.group && ch.items) n += ch.items.length;
    }
    return n;
  }
  function apply() {
    if (typeof DATA === 'undefined' || !DATA.kp) return 0;
    var c = (DATA.courses || []).filter(function (x) { return x && x.id === 'internal'; })[0];
    if (!c || !c.chapters || !c.chapters.length) return 0;
    var map = {}, i, j, k, m;
    for (i = 0; i < c.chapters.length; i++) {
      var ch = c.chapters[i];
      if (!ch || ch.group || !ch.name) continue;
      map[ch.name] = ch;
    }
    var want = {};
    for (k in DATA.kp) {
      var kp = DATA.kp[k];
      if (!kp || kp.course !== 'internal') continue;
      var t = map[kp.chapter];
      if (!t) continue;
      (want[t.name] = want[t.name] || []).push(kp);
    }
    var added = 0;
    for (var nm in want) {
      var arr = want[nm];
      arr.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
      var ch2 = map[nm], cur = (ch2.items || []).slice(), has = {};
      for (j = 0; j < cur.length; j++) has[cur[j]] = 1;
      for (m = 0; m < arr.length; m++) {
        var id = arr[m].id;
        if (!id || has[id]) continue;
        has[id] = 1; cur.push(id); added++;
      }
      if (added) ch2.items = cur;
    }
    return added;
  }
  function refresh() {
    try {
      if (window.__bootDone && /^#\/course\/internal/.test(location.hash)) {
        setTimeout(function () { window.dispatchEvent(new Event('hashchange')); }, 0);
      }
    } catch (e) {}
  }
  var t = 0, lastN = -1, stable = 0, iv = 0, stopped = false;
  function stop() {
    if (stopped) return;
    stopped = true;
    clearInterval(iv);
    refresh();
  }
  function tick() {
    if (stopped) return;
    t++;
    try { apply(); } catch (e) {}
    /* 所有同步补丁脚本加载完毕、平台启动完成后，数据已稳定，立即停止轮询 */
    if (window.__bootDone) { stop(); return; }
    var n = 0;
    try { n = nInternal(); } catch (e) {}
    if (n === lastN) stable++; else { stable = 0; lastN = n; }
    var b = 0;
    try { b = nBound(); } catch (e) {}
    if ((t >= 20 && stable >= 6 && n > 0 && b >= n - 10) || t >= 100) stop();
  }
  tick();
  iv = setInterval(tick, 200);
})();

;
/* v331 内科学：补建「第一篇 绪论」下的「第一章绪论」章对象（教材该篇原只有绪论一节，平台上此前 0 章） */
(function () {
  'use strict';
  if (window.__internalIntroCh) return;
  var TITLE = '第一章绪论';
  function apply() {
    if (typeof DATA === 'undefined' || !DATA.courses) return false;
    var c = (DATA.courses || []).filter(function (x) { return x && x.id === 'internal'; })[0];
    if (!c || !Array.isArray(c.chapters) || !c.chapters.length) return false;
    if (c.chapters.some(function (x) { return x && !x.group && x.name === TITLE; })) { window.__internalIntroCh = 1; return true; }
    var gi = -1;
    for (var i = 0; i < c.chapters.length; i++) {
      var nm = (c.chapters[i] && c.chapters[i].name) || '';
      if (c.chapters[i] && c.chapters[i].group && nm.indexOf('第一篇') === 0) { gi = i; break; }
    }
    if (gi < 0) return false;
    c.chapters.splice(gi + 1, 0, { name: TITLE, items: [], mind: '' });
    window.__internalIntroCh = 1;
    try {
      if (/^#\/course\/internal/.test(location.hash)) setTimeout(function () { window.dispatchEvent(new Event('hashchange')); }, 0);
    } catch (e) {}
    return true;
  }
  var tries = 0;
  (function loop() {
    tries++;
    if (apply() || tries > 80) return;
    setTimeout(loop, 250);
  })();
})();

;
/* v332 内科学：循环／消化／血液三篇补建「第一章总论」，并把 3 条篇级总览 kp 绑章（原来挂在课程级） */
(function () {
  'use strict';
  if (window.__internalOverviewBind) return;
  var MAP = [
    { part: '第三篇 循环系统疾病', ch: '第一章总论（循环系统）', kp: 'kp-internal-circulatory-overview', title: '循环系统总览：心衰、心律失常、血管病三根支柱' },
    { part: '第四篇 消化系统疾病', ch: '第一章总论（消化系统）', kp: 'kp-internal-digestive-overview', title: '消化系统总览：从反流到肝硬化，一条主线' },
    { part: '第六篇 血液系统疾病', ch: '第一章总论（血液系统）', kp: 'kp-internal-hematologic-overview', title: '血液系统总览：贫血、出血、恶性克隆三条线' }
  ];
  function apply() {
    if (typeof DATA === 'undefined' || !DATA.courses || !DATA.kp) return false;
    var c = (DATA.courses || []).filter(function (x) { return x && x.id === 'internal'; })[0];
    if (!c || !Array.isArray(c.chapters) || !c.chapters.length) return false;
    if (!c.chapters.some(function (x) { return x && x.group; })) return false;

    var done = 0;
    MAP.forEach(function (m) {
      var ch = c.chapters.filter(function (x) { return x && !x.group && x.name === m.ch; })[0];
      if (!ch) {
        var gi = -1;
        for (var i = 0; i < c.chapters.length; i++) {
          var g = c.chapters[i];
          if (g && g.group && g.name === m.part) { gi = i; break; }
        }
        if (gi < 0) return;
        ch = { name: m.ch, items: [], mind: '' };
        c.chapters.splice(gi + 1, 0, ch);
      }
      ch.items = ch.items || [];
      if (ch.items.indexOf(m.kp) < 0) ch.items.push(m.kp);
      var kp = DATA.kp[m.kp];
      if (!kp) return;                       /* kp 可能由后续脚本才注入，需继续轮询 */
      kp.chapter = m.ch;
      if (m.title) kp.title = m.title;
      kp.section = kp.section || '系统总览';
      if (kp.chapter === m.ch) done++;
    });
    if (done < MAP.length) return false;     /* 三处都绑好才算完成 */
    window.__internalOverviewBind = 1;
    try {
      if (/^#\/course\/internal/.test(location.hash)) setTimeout(function () { window.dispatchEvent(new Event('hashchange')); }, 0);
    } catch (e) {}
    return true;
  }
  var tries = 0;
  (function loop() {
    tries++;
    if (apply() || tries > 160) return;
    setTimeout(loop, 250);
  })();
})();

;
/* ===== v334 大纲节点反查 + 大纲外补充清单 =====
   目标：
   1) 考纲覆盖看板下方追加「大纲节点 → 知识点反查」，每个 2024 大纲要点可点开看由哪些 kp 覆盖，缺口要点单独标红；
   2) 追加「大纲外补充清单」，把平台自建（q-int-*）但仍无大纲条目的题目按篇/章列出，说明原因。
   只读 DATA，不改动任何既有 kp/quiz 数据。 */
(function () {
  if (typeof DATA === 'undefined' || !DATA || !DATA.kp || !Array.isArray(DATA.quiz)) return;
  if (!DATA.outline || !Array.isArray(DATA.outline.parts)) return;
  if (window.__outlineIndexApplied) return;
  window.__outlineIndexApplied = 1;

  var css = document.createElement('style');
  css.textContent =
    '.oi-toolbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}' +
    '.oi-toolbar input{flex:1;min-width:200px;height:32px;padding:0 10px;border:1px solid var(--line2);border-radius:8px;background:var(--panel);color:var(--text1);font-size:calc(14px * var(--fs-k))}' +
    '.oi-chip{cursor:pointer;font-size:calc(13px * var(--fs-k));padding:3px 10px;border-radius:11px;border:1px solid var(--line2);color:var(--text2);background:var(--panel2);user-select:none}' +
    '.oi-chip.on{background:var(--primary);border-color:var(--primary);color:#fff}' +
    '.oi-list{max-height:540px;overflow:auto;padding-right:4px}' +
    '.oi-row{padding:9px 0;border-bottom:1px dashed var(--line2)}' +
    '.oi-row:last-child{border-bottom:0}' +
    '.oi-head{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;font-size:calc(14.5px * var(--fs-k))}' +
    '.oi-it{color:var(--text3);font-size:calc(13px * var(--fs-k))}' +
    '.oi-pt{font-weight:700;color:var(--text1)}' +
    '.oi-badge{font-size:calc(12.5px * var(--fs-k));padding:1px 8px;border-radius:9px;font-weight:600;white-space:nowrap}' +
    '.oi-badge.ok{background:rgba(0,180,42,.1);color:var(--green)}' +
    '.oi-badge.gap{background:rgba(245,74,69,.1);color:var(--red)}' +
    '.oi-kps{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}' +
    '.oi-kp{font-size:calc(13px * var(--fs-k));padding:2px 8px;border-radius:8px;background:var(--panel2);border:1px solid var(--line2);color:var(--primary);text-decoration:none;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.oi-kp:hover{background:var(--primary);color:#fff}' +
    '.oi-empty{font-size:calc(13.5px * var(--fs-k));color:var(--red)}' +
    '.oi-chap{padding:9px 0;border-bottom:1px dashed var(--line2)}' +
    '.oi-chap-h{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;font-size:calc(14.5px * var(--fs-k))}' +
    '.oi-chap-h .nm{font-weight:600;color:var(--text1)}' +
    '.oi-chap-h .n{color:var(--text3);font-variant-numeric:tabular-nums;white-space:nowrap}' +
    '.oi-chap-h .why{color:var(--text3);font-size:calc(13px * var(--fs-k))}' +
    '.oi-part{font-size:calc(15px * var(--fs-k));font-weight:700;color:var(--primary);margin:14px 0 4px}' +
    '@media(max-width:700px){.oi-chap-h{gap:6px}.oi-kp{white-space:normal;word-break:break-all}}';
  document.head.appendChild(css);

  function esc2(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  function refsOf(k) {
    var out = [];
    if (!k) return out;
    if (k.outlineRef) out.push(k.outlineRef);
    if (Array.isArray(k.outlineRefs)) out.push.apply(out, k.outlineRefs);
    else if (typeof k.outlineRefs === 'string' && k.outlineRefs) out.push(k.outlineRefs);
    return out.filter(function (x, i) { return x && out.indexOf(x) === i; });
  }

  /* 大纲要点索引（仅内科学单元） */
  function buildPoints() {
    var map = {}, order = [];
    (DATA.outline.parts || []).forEach(function (p) {
      (p.units || []).forEach(function (u) {
        if (u.course !== 'internal') return;
        (u.items || []).forEach(function (it) {
          (it.points || []).forEach(function (pt) {
            if (!pt || pt.grp || !pt.id) return;
            map[pt.id] = { id: pt.id, name: pt.name || '', unit: u.name || '', item: it.name || '', part: p.name || '', chapter: it.chapter };
            order.push(pt.id);
          });
        });
      });
    });
    return { map: map, order: order };
  }

  /* 要点 → kp 反查表 */
  function buildKpMap() {
    var m = {};
    Object.keys(DATA.kp).forEach(function (id) {
      var k = DATA.kp[id];
      refsOf(k).forEach(function (r) {
        if (!m[r]) m[r] = [];
        m[r].push({ id: id, title: k.title || id, chapter: k.chapter || '', level: k.examLevel || '' });
      });
    });
    Object.keys(m).forEach(function (r) {
      m[r].sort(function (a, b) { return String(a.id) < String(b.id) ? -1 : 1; });
    });
    return m;
  }

  /* 内科学章节 → 篇 */
  function chapterMeta() {
    var c = (DATA.courses || []).filter(function (x) { return x.id === 'internal'; })[0];
    var meta = {}, part = '';
    if (!c || !c.chapters) return meta;
    c.chapters.forEach(function (ch) {
      if (ch.group) { part = ch.name; return; }
      meta[ch.name] = { part: part, name: ch.name };
    });
    return { meta: meta, course: c };
  }

  function kpLink(k) {
    return '<a class="oi-kp" href="#/kp/' + encodeURIComponent(k.id) + '" title="' + esc2((k.chapter ? k.chapter + ' · ' : '') + k.title) + '">' +
      esc2(k.title) + '</a>';
  }

  function pointsHtml() {
    var pts = buildPoints(), kpMap = buildKpMap();
    if (!pts.order.length) return '<div class="empty">大纲暂无内科学要点。</div>';
    return pts.order.map(function (id) {
      var p = pts.map[id], kps = kpMap[id] || [];
      var ok = kps.length > 0;
      var body = ok
        ? '<div class="oi-kps">' + kps.slice(0, 12).map(kpLink).join('') + (kps.length > 12 ? '<span class="oi-it">…共 ' + kps.length + ' 条</span>' : '') + '</div>'
        : '<div class="oi-empty">缺口：暂无知识点认领此要点，可在对应章补 kp 并写 outlineRef = ' + esc2(id) + '</div>';
      return '<div class="oi-row" data-st="' + (ok ? 'cov' : 'gap') + '" data-q="' + esc2((p.unit + ' ' + p.item + ' ' + p.name).toLowerCase()) + '">' +
        '<div class="oi-head"><span class="oi-it">' + esc2(p.unit) + ' / ' + esc2(p.item) + '</span>' +
        '<span class="oi-pt">' + esc2(p.name) + '</span>' +
        '<span class="oi-badge ' + (ok ? 'ok' : 'gap') + '">' + (ok ? '已覆盖 ' + kps.length + ' 条' : '未覆盖') + '</span>' +
        '<span class="oi-it">' + esc2(id) + '</span></div>' + body + '</div>';
    }).join('');
  }

  /* 大纲外补充：平台自建 q-int-* 且无 outlineRef */
  function outsideHtml() {
    var cm = chapterMeta();
    var items = DATA.quiz.filter(function (q) {
      return q && typeof q.id === 'string' && q.id.indexOf('q-int-') === 0 && !q.outlineRef;
    });
    if (!items.length) return '<div class="empty">平台自建题目均已对齐大纲。</div>';
    var byCh = {};
    items.forEach(function (q) {
      var kid = (q.kpIds || [])[0];
      var ch = (DATA.kp[kid] || {}).chapter || q.chapter || '未归章';
      if (!byCh[ch]) byCh[ch] = { n: 0, qs: [], kps: [] };
      byCh[ch].n++;
      byCh[ch].qs.push(q.id);
      var k = DATA.kp[kid];
      if (k && byCh[ch].kps.every(function (x) { return x.id !== kid; })) byCh[ch].kps.push({ id: kid, title: k.title || kid, chapter: k.chapter || '' });
    });
    var order = [];
    var seen = {};
    var c = cm.course;
    if (c && c.chapters) {
      c.chapters.forEach(function (ch) {
        if (ch.group) { order.push({ group: ch.name }); return; }
        if (byCh[ch.name]) { order.push({ name: ch.name }); seen[ch.name] = 1; }
      });
    }
    Object.keys(byCh).forEach(function (n) { if (!seen[n]) order.push({ name: n }); });

    var html = '', openPart = '', total = 0;
    order.forEach(function (row) {
      if (row.group) { return; }
      var d = byCh[row.name];
      if (!d) return;
      var part = (cm.meta[row.name] || {}).part || '';
      if (part && part !== openPart) { html += '<div class="oi-part">' + esc2(part) + '</div>'; openPart = part; }
      total += d.n;
      html += '<div class="oi-chap"><div class="oi-chap-h"><span class="nm">' + esc2(row.name) + '</span>' +
        '<span class="n">' + d.n + ' 题</span>' +
        '<span class="why">大纲无对应条目</span></div>' +
        '<div class="oi-kps">' + d.kps.slice(0, 4).map(kpLink).join('') + (d.kps.length > 4 ? '<span class="oi-it">…</span>' : '') + '</div></div>';
    });
    return '<div class="oi-it" style="margin-bottom:6px">共 ' + total + ' 题 / ' + Object.keys(byCh).length + ' 章，均为平台按人卫第10版自建、2024 版大纲未单列条目者，未强行套用考点。</div>' + html;
  }

  function csvBtn(root, id, label, build) {
    var b = root.querySelector('#' + id);
    if (!b) return;
    b.onclick = function () {
      var rows = build();
      var escCsv = function (v) { var s = String(v == null ? '' : v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
      var text = '\ufeff' + rows.map(function (r) { return r.map(escCsv).join(','); }).join('\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
      a.download = label;
      a.click();
      if (typeof toast === 'function') toast('已导出 ' + label);
    };
  }

  function append(root) {
    if (!root || root.querySelector('#oiWrap')) return;
    var ptCount = buildPoints().order.length;
    var wrap = document.createElement('div');
    wrap.id = 'oiWrap';
    wrap.innerHTML =
      '<div class="sec-title">大纲节点 → 知识点反查（内科学 ' + ptCount + ' 个要点）' +
      '<span class="more"><a href="javascript:;" id="oiCsvPt">导出反查 CSV</a></span></div>' +
      '<div class="card"><div class="oi-toolbar"><input id="oiSearch" placeholder="搜索要点 / 细目，如 食管癌、痛风、中暑">' +
      '<span class="oi-chip on" data-f="all">全部</span><span class="oi-chip" data-f="gap">仅缺口</span><span class="oi-chip" data-f="cov">仅已覆盖</span></div>' +
      '<div class="oi-list" id="oiList">' + pointsHtml() + '</div></div>' +
      '<div class="sec-title">大纲外补充清单（平台自建、2024 大纲无条目）' +
      '<span class="more"><a href="javascript:;" id="oiCsvOut">导出清单 CSV</a></span></div>' +
      '<div class="card" id="oiOutCard">' + outsideHtml() + '</div>';
    root.appendChild(wrap);

    var list = wrap.querySelector('#oiList');
    var inp = wrap.querySelector('#oiSearch');
    var filter = 'all';
    function apply() {
      var q = (inp && inp.value || '').trim().toLowerCase();
      var rows = list.querySelectorAll('.oi-row');
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        var okF = filter === 'all' || r.getAttribute('data-st') === filter;
        var okQ = !q || (r.getAttribute('data-q') || '').indexOf(q) >= 0;
        r.style.display = (okF && okQ) ? '' : 'none';
      }
    }
    if (inp) {
      inp.oninput = function () { if (inp.isComposing) return; apply(); };
      inp.addEventListener('compositionend', apply);
    }
    Array.prototype.forEach.call(wrap.querySelectorAll('.oi-chip[data-f]'), function (c) {
      c.onclick = function () {
        filter = c.getAttribute('data-f');
        Array.prototype.forEach.call(wrap.querySelectorAll('.oi-chip[data-f]'), function (x) { x.classList.remove('on'); });
        c.classList.add('on');
        apply();
      };
    });

    csvBtn(wrap, 'oiCsvPt', '大纲要点反查.csv', function () {
      var pts = buildPoints(), kpMap = buildKpMap();
      var rows = [['部分', '单元', '细目', '要点id', '要点', '状态', 'kp数', 'kp列表']];
      pts.order.forEach(function (id) {
        var p = pts.map[id], kps = kpMap[id] || [];
        rows.push([p.part, p.unit, p.item, id, p.name, kps.length ? '已覆盖' : '缺口', kps.length, kps.map(function (x) { return x.id + ' ' + x.title; }).join(';')]);
      });
      return rows;
    });
    csvBtn(wrap, 'oiCsvOut', '大纲外补充清单.csv', function () {
      var cm = chapterMeta();
      var items = DATA.quiz.filter(function (q) { return q && typeof q.id === 'string' && q.id.indexOf('q-int-') === 0 && !q.outlineRef; });
      var byCh = {};
      items.forEach(function (q) {
        var kid = (q.kpIds || [])[0];
        var ch = (DATA.kp[kid] || {}).chapter || q.chapter || '未归章';
        if (!byCh[ch]) byCh[ch] = { qs: [], kps: [] };
        byCh[ch].qs.push(q.id);
        if (kid) byCh[ch].kps.push(kid);
      });
      var rows = [['篇', '章', '题数', '题id列表', '关联kp', '说明']];
      var c = cm.course;
      (c && c.chapters || []).forEach(function (ch) {
        if (ch.group || !byCh[ch.name]) return;
        var d = byCh[ch.name];
        rows.push([(cm.meta[ch.name] || {}).part || '', ch.name, d.qs.length, d.qs.join(';'), d.kps.join(';'), '2024大纲无对应条目，按人卫第10版自建']);
      });
      return rows;
    });
  }

  var prev = window.renderCoverage;
  window.renderCoverage = function (root, r) {
    if (typeof prev === 'function') prev(root, r);
    try { append(root); } catch (e) { /* 反查板块失败不阻塞看板 */ }
  };
  /* 兜底：若当前已停在覆盖看板，重渲染一次让新板块出现 */
  try { if (location.hash.indexOf('#/coverage') === 0 && typeof window.render === 'function') window.render(); } catch (e) {}
})();

;
/* ===== v335 呼吸篇：2024 大纲缺口补齐 =====
   1) 第十二章肺动脉高压 更名为「第十二章肺动脉高压与慢性肺源性心脏病」（人卫第10版章名）；
   2) 15 个已有知识点补 outlineRef（不新造内容，只认领要点）；
   3) 7 条新 kp 覆盖 8 个真空缺口：肺心病、病毒性肺炎、NSIP、急/慢性呼衰、急性肺损伤、感染中毒症与 MODS、纵隔肿瘤；
   4) 呼吸篇末尾新增「第十八章纵隔肿瘤」（教材外大纲条目）。 */
(function () {
  if (typeof DATA === 'undefined' || !DATA || !DATA.kp || !DATA.courses) return;
  if (window.__respOutlineApplied) return;
  window.__respOutlineApplied = 1;

  var COURSE = 'internal';
  var int = (DATA.courses || []).filter(function (c) { return c.id === COURSE; })[0];
  if (!int || !int.chapters) return;

  /* ---------- 1. 章名修正 ---------- */
  var OLD_CH = '第十二章肺动脉高压';
  var NEW_CH = '第十二章肺动脉高压与慢性肺源性心脏病';
  int.chapters.forEach(function (ch) {
    if (!ch.group && ch.name === OLD_CH) ch.name = NEW_CH;
  });
  if (DATA.kp['kp-internal-pah-overview'] && DATA.kp['kp-internal-pah-overview'].chapter === OLD_CH) {
    DATA.kp['kp-internal-pah-overview'].chapter = NEW_CH;
  }

  /* ---------- 2. 已有 kp 认领大纲要点 ---------- */
  var BIND = {
    'kp-internal-pah-overview': ['p-internal-2-1'],
    'kp-internal-bronchiectasis-overview': ['p-internal-4-1'],
    'kp-internal-pna-07': ['p-internal-5-3'],
    'kp-internal-pna-06': ['p-internal-5-4'],
    'kp-internal-pna-08': ['p-internal-5-6'],
    'kp-internal-pna-09': ['p-internal-5-8'],
    'kp-internal-lungabscess-overview': ['p-internal-6-1'],
    'kp-internal-tb-overview': ['p-internal-7-1'],
    'kp-internal-ild-overview': ['p-internal-9-1'],
    'kp-internal-rf-overview': ['p-internal-11-1', 'p-internal-12-2'],
    'kp-internal-ple-02': ['p-internal-13-1'],
    'kp-internal-ple-05': ['p-internal-13-2'],
    'kp-internal-ple-06': ['p-internal-13-3'],
    'kp-internal-ple-07': ['p-internal-13-4']
  };
  Object.keys(BIND).forEach(function (id) {
    var k = DATA.kp[id];
    if (!k) return;
    var refs = BIND[id];
    if (!k.outlineRef) k.outlineRef = refs[0];
    if (refs.length > 1) {
      k.outlineRefs = (k.outlineRefs && k.outlineRefs.slice ? k.outlineRefs : []).filter(Boolean);
      refs.slice(1).forEach(function (r) { if (k.outlineRefs.indexOf(r) < 0) k.outlineRefs.push(r); });
    }
  });

  /* ---------- 3. 新增知识点 ---------- */
  var KP = [
    {
      id: 'kp-internal-corpulmonale',
      chapter: NEW_CH,
      section: '第十二章 肺动脉高压与慢性肺源性心脏病',
      title: '慢性肺源性心脏病：肺动脉高压把右心室拖垮',
      oneLine: '肺心病＝支气管-肺、胸廓或肺血管病变→肺动脉高压→右心室扩大/肥厚/衰竭，排除左心与先心病；COPD 占八成，急性加重期控感染＋低流量氧＋缓利尿＋小剂量强心。',
      source: '内科学（第10版）第三篇 第十二章 肺动脉高压与慢性肺源性心脏病',
      outlineRef: 'p-internal-2-2',
      examLevel: 'core',
      order: 1253,
      content:
        '<p class="sub">定义与病因</p><ul>' +
        '<li>定义：由支气管-肺组织、胸廓或肺血管病变引起肺血管阻力增加、肺动脉高压，进而右心室结构或功能改变，<b>必须排除左心疾病和先天性心脏病</b>。</li>' +
        '<li>COPD 最常见（约 80%～90%），其次支气管哮喘、支气管扩张、肺结核、肺间质纤维化。</li>' +
        '<li>非肺实质病因：胸廓畸形（脊柱后凸）、肺血管病（慢性血栓栓塞性肺动脉高压）、睡眠呼吸暂停、高原低氧。</li>' +
        '<li>关键节点：肺动脉高压是「因」，右心衰是「果」；没有肺动脉压升高就不能诊断肺心病。</li>' +
        '</ul>' +
        '<p class="sub">发病机制：三重打击</p><ul>' +
        '<li>肺血管阻力增加：缺氧性肺血管收缩（最重要、可逆）＋肺血管重构（内膜增厚、原位血栓）＋肺毛细血管床减少（肺气肿压迫）。</li>' +
        '<li>血容量增加：缺氧→红细胞增多、血液黏度升高；肾素-血管紧张素-醛固酮激活→水钠潴留。</li>' +
        '<li>右心负荷加重：长期压力负荷→右室肥厚→右心扩大→右心衰；右室壁薄，代偿能力差。</li>' +
        '</ul>' +
        '<p class="sub">临床表现：代偿期 vs 失代偿期</p><ul>' +
        '<li>代偿期（肺、心功能代偿）：原发病表现＋P₂＞A₂、剑突下心脏搏动、三尖瓣区收缩期杂音、颈静脉充盈。</li>' +
        '<li>失代偿期：呼吸衰竭（低氧、二氧化碳潴留）＋右心衰竭（颈静脉怒张、肝大压痛、肝颈静脉回流征阳性、下肢水肿、腹水、三尖瓣区舒张期奔马律）。</li>' +
        '<li>体征线索：剑突下搏动是右室增大的最早体征之一；P₂亢进提示肺动脉高压。</li>' +
        '</ul>' +
        '<p class="sub">检查与诊断</p><ul>' +
        '<li>X 线：右下肺动脉干扩张（横径≥15 mm）、肺动脉段凸出、右心室增大、中央肺动脉扩张而外周纤细（残根征）。</li>' +
        '<li>心电图：电轴右偏、肺型 P 波（P≥0.25 mV）、Rv1+Sv5≥1.05 mV、V1～V3 出现大 R 波、右束支传导阻滞。</li>' +
        '<li>超声心动图：右室流出道≥30 mm、右室内径≥20 mm、右室前壁厚度≥5 mm、肺动脉内径≥20 mm，并可估测肺动脉压。</li>' +
        '<li>诊断公式：原发病＋肺动脉高压证据＋右心增大/衰竭＋排除左心与先心病。</li>' +
        '</ul>' +
        '<p class="sub">治疗：急性加重期六件事</p><ul>' +
        '<li>控制感染（最常见诱因）、通畅气道、纠正缺氧与二氧化碳潴留。</li>' +
        '<li>氧疗：<b>持续低流量（1～2 L/min）</b>，目标 SpO₂ 88%～92%；高浓度吸氧会抑制呼吸中枢、加重二氧化碳潴留。</li>' +
        '<li>利尿：小剂量、缓慢、间歇（呋塞米或氢氯噻嗪＋螺内酯），警惕低钾低氯性碱中毒与血液浓缩。</li>' +
        '<li>强心：小剂量短效洋地黄（西地兰），仅用于感染控制后仍右心衰者；缺氧、低钾时易中毒。</li>' +
        '<li>扩血管：仅在少数肺动脉高压为主者谨慎使用，需避免体循环低血压。</li>' +
        '<li>抗凝：合并血栓栓塞或长期卧床者考虑，注意出血风险。</li>' +
        '</ul>',
      tables:
        '<table class="tbl"><thead><tr><th>项目</th><th>代偿期</th><th>失代偿期</th></tr></thead><tbody>' +
        '<tr><td>呼吸</td><td>活动后气促</td><td>呼吸衰竭，PaO₂＜60 mmHg 或 PaCO₂＞50 mmHg</td></tr>' +
        '<tr><td>心脏</td><td>P₂＞A₂、剑突下搏动</td><td>右心衰体征、体循环淤血</td></tr>' +
        '<tr><td>处理重点</td><td>治疗原发病、戒烟、康复</td><td>控感染、低流量氧、利尿、强心</td></tr>' +
        '</tbody></table>' +
        '<table class="tbl"><thead><tr><th>检查</th><th>肺心病提示</th></tr></thead><tbody>' +
        '<tr><td>X 线</td><td>右下肺动脉干≥15 mm、肺动脉段凸出、右室增大</td></tr>' +
        '<tr><td>心电图</td><td>电轴右偏、肺型 P 波、Rv1+Sv5≥1.05 mV</td></tr>' +
        '<tr><td>超声</td><td>右室流出道≥30 mm、右室内径≥20 mm</td></tr>' +
        '</tbody></table>',
      pitfalls: [
        '把左心衰当肺心病：左心衰有肺淤血、端坐呼吸、双肺湿啰音，超声左室增大为主。',
        '失代偿期给高浓度氧：会抑制呼吸中枢，二氧化碳潴留加重甚至肺性脑病。',
        '利尿过猛：易致低钾低氯性碱中毒、痰液黏稠、循环血量不足。',
        '洋地黄常规剂量：缺氧与低钾使心肌对洋地黄敏感，必须小剂量、短效。'
      ],
      clinical: [
        'COPD 老人感冒后气促加重、下肢水肿、颈静脉怒张，先想肺心病急性加重。',
        '血气看两件事：PaCO₂ 是否＞50 mmHg、pH 是否＜7.35，决定是否需要无创通气。',
        '查房必看：剑突下搏动、P₂、肝颈静脉回流征、下肢水肿程度。'
      ],
      mnemonic: '肺心病三句：肺病在先、肺动脉高压在中、右心衰在后；治则四字：控、氧、利、强。'
    },
    {
      id: 'kp-internal-viralpna',
      chapter: '第六章肺部感染性疾病',
      section: '第六章 肺部感染性疾病',
      title: '病毒性肺炎：干咳、磨玻璃影、抗生素无效',
      oneLine: '病毒性肺炎以流感病毒、RSV、腺病毒、新冠为主，间质性炎症、干咳少痰、双肺磨玻璃影；确诊靠抗原/核酸，流感早期用奥司他韦，不常规上抗生素。',
      source: '内科学（第10版）第三篇 第六章 肺部感染性疾病',
      outlineRef: 'p-internal-5-7',
      examLevel: 'frequent',
      order: 1254,
      content:
        '<p class="sub">病原与病理</p><ul>' +
        '<li>常见病原：流感病毒（甲/乙）、呼吸道合胞病毒、腺病毒、副流感病毒、巨细胞病毒、SARS-CoV-2。</li>' +
        '<li>病理：以<b>间质性肺炎</b>为主，肺泡壁增厚、单核细胞浸润，肺泡腔内渗出较少，故痰少。</li>' +
        '<li>高危人群：婴幼儿、老年人、孕妇、免疫抑制者、慢性心肺疾病患者。</li>' +
        '</ul>' +
        '<p class="sub">临床表现</p><ul>' +
        '<li>起病较急，发热、乏力、肌痛、头痛，随后出现<b>干咳、少痰</b>，气促与发热程度不成比例。</li>' +
        '<li>肺部体征轻：可无湿啰音，与影像不匹配（「症状重、体征轻、影像明显」）。</li>' +
        '<li>重症：呼吸窘迫、低氧血症、进展为 ARDS；巨细胞病毒肺炎见于免疫抑制者，可伴粒细胞减少。</li>' +
        '</ul>' +
        '<p class="sub">影像与实验室</p><ul>' +
        '<li>胸部 CT：双肺磨玻璃影、网格影、小叶间隔增厚，多沿支气管血管束分布；可迅速进展为实变。</li>' +
        '<li>血常规：白细胞正常或偏低，淋巴细胞减少提示病毒感染。</li>' +
        '<li>病原：核酸检测（PCR）最敏感；抗原检测快速；病毒培养用于科研。</li>' +
        '<li>降钙素原不高提示细菌合并感染可能性小，但不能完全排除。</li>' +
        '</ul>' +
        '<p class="sub">治疗与鉴别</p><ul>' +
        '<li>流感病毒：发病 48 小时内用奥司他韦（重症或高危不限 48 小时），疗程 5 天。</li>' +
        '<li>巨细胞病毒：免疫功能低下者用更昔洛韦。</li>' +
        '<li>其余以支持治疗为主：氧疗、补液、退热；<b>不常规使用抗生素</b>，除非有细菌合并感染证据。</li>' +
        '<li>与支原体肺炎鉴别：支原体多见于青壮年，刺激性干咳突出，大环内酯类有效，冷凝集试验可阳性。</li>' +
        '</ul>',
      tables:
        '<table class="tbl"><thead><tr><th>病原</th><th>临床线索</th><th>首选处理</th></tr></thead><tbody>' +
        '<tr><td>流感病毒</td><td>高热、肌痛、流行季节、聚集发病</td><td>奥司他韦（48 h 内）</td></tr>' +
        '<tr><td>RSV</td><td>婴幼儿、毛细支气管炎样表现</td><td>支持治疗</td></tr>' +
        '<tr><td>腺病毒</td><td>咽结膜热、军营暴发</td><td>支持治疗</td></tr>' +
        '<tr><td>巨细胞病毒</td><td>免疫抑制、移植后</td><td>更昔洛韦</td></tr>' +
        '</tbody></table>' +
        '<table class="tbl"><thead><tr><th>特征</th><th>病毒性</th><th>细菌性</th></tr></thead><tbody>' +
        '<tr><td>痰</td><td>少、白</td><td>多、脓性/铁锈色</td></tr>' +
        '<tr><td>白细胞</td><td>正常或降低</td><td>升高、中性粒为主</td></tr>' +
        '<tr><td>影像</td><td>磨玻璃、间质</td><td>叶段实变、支气管充气征</td></tr>' +
        '<tr><td>抗生素</td><td>无效</td><td>有效</td></tr>' +
        '</tbody></table>',
      pitfalls: [
        '一发热就上三代头孢：病毒性肺炎抗生素无效，还掩盖细菌合并感染的判断。',
        '只看胸片报告「肺炎」就按细菌治：需结合血常规、PCT、影像形态。',
        '奥司他韦超过 48 小时就不用：重症与高危人群仍应使用。',
        '把病毒性肺炎当普通感冒：出现气促、低氧要警惕重症与 ARDS。'
      ],
      clinical: [
        '流感季节高热干咳、白细胞不高、CT 双肺磨玻璃影——先想病毒性肺炎。',
        '免疫抑制患者出现低氧＋弥漫磨玻璃，查 CMV 核酸与 CMV IgM。',
        '治疗 48 小时评估：体温、氧合、影像；无改善要重新找病原。'
      ],
      mnemonic: '病毒肺炎口诀：干咳轻体征、磨玻璃间质、白细胞不高、抗生素白给、流感早奥司。'
    },
    {
      id: 'kp-internal-nsip',
      chapter: '第十章间质性肺疾病',
      section: '第十章 间质性肺疾病',
      title: 'NSIP 与 IPF：一个激素有效，一个抗纤维化',
      oneLine: 'NSIP 亚急性起病、双下肺磨玻璃＋网格影、无蜂窝，激素有效，常继发于结缔组织病；IPF 慢性进行性、UIP 型、蜂窝影，激素无效，用吡非尼酮或尼达尼布。',
      source: '内科学（第10版）第三篇 第十章 间质性肺疾病',
      outlineRef: 'p-internal-9-2',
      examLevel: 'frequent',
      order: 1255,
      content:
        '<p class="sub">位置与分类</p><ul>' +
        '<li>间质性肺疾病（ILD）分四大类：已知原因（药物、粉尘、结缔组织病）、特发性间质性肺炎（IIP）、肉芽肿性疾病（结节病）、其他。</li>' +
        '<li>IIP 中最重要的是 IPF（UIP 型）与 NSIP；NSIP 约占 IIP 的 1/4，是「激素敏感型」的代表。</li>' +
        '</ul>' +
        '<p class="sub">NSIP 的临床画像</p><ul>' +
        '<li>起病<b>亚急性</b>（数周至数月），进行性气促、干咳，女性、非吸烟者多见，年龄多 40～50 岁。</li>' +
        '<li>HRCT：双肺下叶、胸膜下为主的<b>磨玻璃影＋网格影</b>，牵拉性支气管扩张可有，<b>蜂窝影少见</b>。</li>' +
        '<li>常继发于结缔组织病（干燥综合征、RA、SLE、肌炎）、药物（胺碘酮、甲氨蝶呤）、感染后。</li>' +
        '</ul>' +
        '<p class="sub">IPF 的临床画像</p><ul>' +
        '<li><b>慢性</b>（＞3 个月，多数年），老年人、吸烟男性，杵状指、双下肺 Velcro 啰音。</li>' +
        '<li>HRCT：UIP 型——双下肺胸膜下网格影＋<b>蜂窝影</b>＋牵拉性支气管扩张，磨玻璃少。</li>' +
        '<li>肺功能：限制性通气障碍＋弥散功能降低；血气早期低氧，运动后加重。</li>' +
        '</ul>' +
        '<p class="sub">治疗与预后</p><ul>' +
        '<li>NSIP：<b>糖皮质激素</b>（泼尼松 0.5～1 mg/kg·d，4～8 周后缓慢减量），结缔组织病相关者合用小剂量免疫抑制剂（环磷酰胺、硫唑嘌呤、霉酚酸酯）。</li>' +
        '<li>IPF：<b>激素无效</b>，用抗纤维化药（吡非尼酮、尼达尼布）延缓肺功能下降；氧疗、肺康复、肺移植评估。</li>' +
        '<li>预后：NSIP 5 年生存率明显优于 IPF；IPF 中位生存 3～5 年，急性加重是主要死因。</li>' +
        '<li>共同禁忌：吸烟、粉尘暴露；所有患者建议接种流感与肺炎球菌疫苗。</li>' +
        '</ul>',
      tables:
        '<table class="tbl"><thead><tr><th>项目</th><th>NSIP</th><th>IPF</th></tr></thead><tbody>' +
        '<tr><td>起病</td><td>亚急性（周～月）</td><td>慢性（年）</td></tr>' +
        '<tr><td>HRCT</td><td>磨玻璃＋网格，蜂窝少</td><td>网格＋蜂窝＋牵拉性支扩</td></tr>' +
        '<tr><td>病理</td><td>细胞型/纤维化型 NSIP</td><td>UIP</td></tr>' +
        '<tr><td>激素</td><td>有效</td><td>无效</td></tr>' +
        '<tr><td>特异性治疗</td><td>激素±免疫抑制剂</td><td>吡非尼酮/尼达尼布</td></tr>' +
        '</tbody></table>' +
        '<table class="tbl"><thead><tr><th>继发 NSIP 常见病因</th><th>举例</th></tr></thead><tbody>' +
        '<tr><td>结缔组织病</td><td>干燥综合征、类风湿关节炎、多发性肌炎、SLE</td></tr>' +
        '<tr><td>药物</td><td>胺碘酮、甲氨蝶呤、化疗药</td></tr>' +
        '<tr><td>感染后</td><td>病毒、支原体肺炎后</td></tr>' +
        '</tbody></table>',
      pitfalls: [
        '见磨玻璃影就诊断 IPF：IPF 以网格、蜂窝为主，磨玻璃多提示 NSIP 或急性加重。',
        '给 IPF 上大剂量激素：无效且增加感染、骨质疏松风险。',
        'NSIP 激素减量过快：易复发，需 6～12 个月缓慢减停。',
        '忽略结缔组织病筛查：NSIP 患者应查 ANA、抗 CCP、肌炎抗体谱。'
      ],
      clinical: [
        '女性、亚急性气促、双下肺磨玻璃影、ANA 阳性——CTD-NSIP 可能性大。',
        '老年吸烟男性、Velcro 啰音、杵状指、蜂窝影——按 IPF 路径管理。',
        'ILD 患者突发气促加重：查 HRCT 排除急性加重、气胸、肺栓塞。'
      ],
      mnemonic: 'NSIP＝Not So Idiopathic Progressive，激素敏感；IPF＝Irreversible Progressive Fibrosis，抗纤维化。'
    },
    {
      id: 'kp-internal-rf-acutechronic',
      chapter: '第十六章呼吸衰竭与呼吸支持技术',
      section: '第十六章 呼吸衰竭与呼吸支持技术',
      title: '急性呼衰与慢性呼衰：一个抢时间，一个防高氧',
      oneLine: '急性呼衰无既往史、pH 明显降低，常见 ARDS、重症肺炎、肺栓塞，需尽快氧疗与机械通气；慢性呼衰以 COPD 为主，代偿期 pH 可正常，氧疗必须低流量，目标 SpO₂ 88%～92%。',
      source: '内科学（第10版）第三篇 第十六章 呼吸衰竭与呼吸支持技术',
      outlineRef: 'p-internal-11-2',
      outlineRefs: ['p-internal-11-3'],
      examLevel: 'core',
      order: 1256,
      content:
        '<p class="sub">定义与分型</p><ul>' +
        '<li>呼衰：海平面静息、呼吸空气时 PaO₂＜60 mmHg，伴或不伴 PaCO₂＞50 mmHg。</li>' +
        '<li>I 型（换气型）：PaO₂＜60，PaCO₂ 正常或降低，见于 ARDS、肺炎、肺栓塞、肺水肿。</li>' +
        '<li>II 型（通气型）：PaO₂＜60 且 PaCO₂＞50，见于 COPD、哮喘、神经肌肉病、胸廓畸形。</li>' +
        '</ul>' +
        '<p class="sub">急性呼吸衰竭</p><ul>' +
        '<li>无慢性呼衰基础，数小时至数天内发生；机体来不及代偿，pH 常＜7.35（失代偿性酸中毒）。</li>' +
        '<li>常见病因：重症肺炎、ARDS、肺栓塞、气胸、急性左心衰、镇静药过量、重症肌无力。</li>' +
        '<li>处理顺序：开放气道→高浓度氧→病因治疗→无创/有创通气；I 型可先高浓度氧，目标 SpO₂≥90%。</li>' +
        '<li>警惕：急性心源性肺水肿首选无创正压通气（CPAP/NIPPV）＋利尿，不是先插管。</li>' +
        '</ul>' +
        '<p class="sub">慢性呼吸衰竭</p><ul>' +
        '<li>多有慢性肺病基础（COPD 占首位），起病缓慢，肾脏代偿使 HCO₃⁻ 升高，<b>代偿期 pH 可正常</b>。</li>' +
        '<li>失代偿：pH＜7.35，提示急性加重；常由感染、痰液阻塞、镇静药诱发。</li>' +
        '<li>氧疗铁律：<b>持续低流量吸氧 1～2 L/min，目标 SpO₂ 88%～92%</b>；高浓度氧→解除低氧性肺血管收缩→通气血流比失调加重→二氧化碳潴留→肺性脑病。</li>' +
        '<li>通气支持：pH＜7.35 且 PaCO₂＞50 mmHg 优先无创正压通气；意识障碍、痰多、不能配合者气管插管。</li>' +
        '<li>呼吸兴奋剂（尼可刹米）仅用于中枢抑制为主的通气不足，COPD 常规不用。</li>' +
        '</ul>' +
        '<p class="sub">两者对比与监测</p><ul>' +
        '<li>看三个数：PaO₂、PaCO₂、pH；再看 HCO₃⁻ 判断急慢性（HCO₃⁻ 升高提示慢性代偿）。</li>' +
        '<li>急性：PaCO₂ 每升高 10 mmHg，pH 约降 0.08；慢性：PaCO₂ 升高 10 mmHg，pH 仅降约 0.03。</li>' +
        '<li>共同监测：意识、呼吸频率、SpO₂、血气、乳酸；无创通气 1～2 小时复查血气评估效果。</li>' +
        '</ul>',
      tables:
        '<table class="tbl"><thead><tr><th>项目</th><th>急性呼衰</th><th>慢性呼衰</th></tr></thead><tbody>' +
        '<tr><td>基础</td><td>多无慢性肺病</td><td>COPD 等慢性肺病</td></tr>' +
        '<tr><td>起病</td><td>数小时～数天</td><td>数周～数年，急性加重</td></tr>' +
        '<tr><td>HCO₃⁻</td><td>正常或降低</td><td>代偿性升高</td></tr>' +
        '<tr><td>pH</td><td>明显降低</td><td>代偿期可正常</td></tr>' +
        '<tr><td>氧疗</td><td>可高浓度，目标 SpO₂≥90%</td><td>低流量 1～2 L/min，目标 88%～92%</td></tr>' +
        '</tbody></table>' +
        '<table class="tbl"><thead><tr><th>血气</th><th>判断</th></tr></thead><tbody>' +
        '<tr><td>PaO₂＜60，PaCO₂ 正常/低</td><td>I 型呼衰（换气）</td></tr>' +
        '<tr><td>PaO₂＜60，PaCO₂＞50，pH＜7.35</td><td>II 型呼衰失代偿</td></tr>' +
        '<tr><td>PaO₂＜60，PaCO₂＞50，pH 正常，HCO₃⁻↑</td><td>II 型呼衰代偿</td></tr>' +
        '</tbody></table>',
      pitfalls: [
        'COPD 患者给面罩高流量氧：最经典错误，可致二氧化碳麻醉。',
        '把慢性呼衰代偿期当「不需要处理」：仍需长期家庭氧疗（每日≥15 小时）。',
        '急性呼衰一律先插管：心源性肺水肿、COPD 加重优先无创通气。',
        '只看 PaO₂ 不看 pH：决定通气支持的是 pH 与 PaCO₂ 的组合。'
      ],
      clinical: [
        'COPD 老人嗜睡、球结膜水肿、血气 pH 7.25、PaCO₂ 80：无创通气＋低流量氧，必要时插管。',
        '重症肺炎青年迅速低氧、双肺渗出：I 型呼衰，按 ARDS 肺保护通气。',
        '无创通气 1～2 小时复血气：pH 改善、PaCO₂ 下降为有效，否则升级。'
      ],
      mnemonic: '急性呼衰「快、酸、可高氧」；慢性呼衰「慢、代偿、低流量」。'
    },
    {
      id: 'kp-internal-ali',
      chapter: '第十五章急性呼吸窘迫综合征',
      section: '第十五章 急性呼吸窘迫综合征',
      title: '急性肺损伤：ARDS 的前奏，柏林定义已合并',
      oneLine: '急性肺损伤是 ARDS 的早期阶段，2012 年柏林定义取消 ALI 这一独立病名，按 PaO₂/FiO₂ 分轻中重；识别 ALI 的价值在于抢在需要插管前处理病因。',
      source: '内科学（第10版）第三篇 第十五章 急性呼吸窘迫综合征',
      outlineRef: 'p-internal-12-1',
      examLevel: 'core',
      order: 1257,
      content:
        '<p class="sub">概念的由来</p><ul>' +
        '<li>1994 年欧美共识提出 ALI/ARDS 连续谱：ALI 为 PaO₂/FiO₂≤300，ARDS 为≤200。</li>' +
        '<li>2012 年柏林定义<b>取消 ALI 这一名称</b>，统一称 ARDS，并按氧合分度：轻度 200＜P/F≤300、中度 100＜P/F≤200、重度 P/F≤100（PEEP≥5 cmH₂O）。</li>' +
        '<li>所以今天说「急性肺损伤」，多指 ARDS 的早期/轻度阶段，而不是独立疾病。</li>' +
        '</ul>' +
        '<p class="sub">病因与机制</p><ul>' +
        '<li>肺内原因（直接）：肺炎、误吸、肺挫伤、吸入有毒气体、溺水。</li>' +
        '<li>肺外原因（间接）：脓毒症、重症胰腺炎、大量输血、体外循环、多发伤。</li>' +
        '<li>核心机制：肺泡-毛细血管屏障破坏→富含蛋白的渗出液填充肺泡→<b>非心源性肺水肿</b>＋肺顺应性下降＋通气血流比失调（分流）。</li>' +
        '</ul>' +
        '<p class="sub">识别与监测</p><ul>' +
        '<li>早期：原发病后 24～72 小时内气促、呼吸频率增快、吸氧下 SpO₂ 仍下降。</li>' +
        '<li>血气：PaO₂/FiO₂ 下降是最敏感的指标；早期可伴呼吸性碱中毒，晚期混合性酸中毒。</li>' +
        '<li>影像：双肺弥漫渗出、磨玻璃影，不能完全用积液、肺叶塌陷、结节解释。</li>' +
        '<li>鉴别：心源性肺水肿（BNP 升高、有心脏病史、利尿有效）、肺栓塞、弥漫性肺泡出血。</li>' +
        '</ul>' +
        '<p class="sub">处理要点</p><ul>' +
        '<li>病因治疗第一：控感染、引流脓腔、停用致病药物、处理胰腺炎。</li>' +
        '<li>肺保护通气：潮气量 6 mL/kg（理想体重）、平台压≤30 cmH₂O、适当 PEEP、允许性高碳酸血症。</li>' +
        '<li>液体管理：限制性输液，保持负平衡（除外休克复苏期）。</li>' +
        '<li>重度：俯卧位通气每日≥12 小时；无效考虑 ECMO。</li>' +
        '</ul>',
      tables:
        '<table class="tbl"><thead><tr><th>柏林定义分度</th><th>PaO₂/FiO₂</th></tr></thead><tbody>' +
        '<tr><td>轻度</td><td>200～300</td></tr>' +
        '<tr><td>中度</td><td>100～200</td></tr>' +
        '<tr><td>重度</td><td>≤100</td></tr>' +
        '</tbody></table>' +
        '<table class="tbl"><thead><tr><th>项目</th><th>ARDS/ALI</th><th>心源性肺水肿</th></tr></thead><tbody>' +
        '<tr><td>起病</td><td>原发病后 24～72 h</td><td>夜间阵发性、端坐呼吸</td></tr>' +
        '<tr><td>痰</td><td>少、非泡沫</td><td>泡沫样粉红痰</td></tr>' +
        '<tr><td>BNP</td><td>多正常</td><td>升高</td></tr>' +
        '<tr><td>利尿</td><td>反应差</td><td>明显有效</td></tr>' +
        '</tbody></table>',
      pitfalls: [
        '把 ALI 当独立疾病写诊断：现行诊断名只有 ARDS 及分度。',
        '用 P/F＞300 排除早期 ARDS：吸氧条件下 P/F 会被人为抬高，需统一 FiO₂ 与 PEEP 条件。',
        '液体复苏后继续大量补液：ARDS 稳定期应限制液体。',
        '潮气量按实际体重给：应按理想体重 6 mL/kg。'
      ],
      clinical: [
        '脓毒症患者 24 小时后气促、P/F 250：按轻度 ARDS 处理，小潮气量通气。',
        '鉴别心源性与非心源性：BNP、超声、对利尿反应三个抓手。',
        '俯卧位要早做：中重度 ARDS 每日≥12 小时可降低病死率。'
      ],
      mnemonic: 'ALI 是旧名，柏林定义后归入 ARDS；P/F 300/200/100 划轻中重。'
    },
    {
      id: 'kp-internal-sepsismods',
      chapter: '第十五章急性呼吸窘迫综合征',
      section: '第十五章 急性呼吸窘迫综合征',
      title: '感染中毒症与 MODS：一个感染拖垮多个器官',
      oneLine: 'Sepsis＝感染＋SOFA≥2 分，脓毒性休克＝需升压药维持 MAP≥65 且乳酸＞2；MODS 是两个以上器官序贯或同时衰竭，1 小时集束化治疗是关键。',
      source: '内科学（第10版）第三篇 第十五章 急性呼吸窘迫综合征与多器官功能障碍综合征',
      outlineRef: 'p-internal-12-3',
      examLevel: 'core',
      order: 1258,
      content:
        '<p class="sub">定义（Sepsis-3）</p><ul>' +
        '<li>感染中毒症（sepsis）：宿主对感染反应失调导致的<b>危及生命的器官功能障碍</b>，即感染＋SOFA≥2 分。</li>' +
        '<li>脓毒性休克：sepsis 基础上出现循环与细胞代谢异常，<b>需血管活性药维持 MAP≥65 mmHg 且乳酸＞2 mmol/L</b>。</li>' +
        '<li>床旁筛查 qSOFA：意识改变、呼吸频率≥22 次/分、收缩压≤100 mmHg，任两项阳性需警惕。</li>' +
        '</ul>' +
        '<p class="sub">MODS 的机制</p><ul>' +
        '<li>定义：机体遭严重打击（感染、休克、创伤、胰腺炎）后，<b>两个或两个以上器官</b>序贯或同时发生功能障碍。</li>' +
        '<li>核心：全身炎症反应失控→内皮损伤、微血栓、组织缺血再灌注→细胞代谢障碍。</li>' +
        '<li>常见顺序：肺（ARDS）→循环→肾（AKI）→肝→凝血（DIC）→脑（脑病）→胃肠（麻痹、应激性溃疡）。</li>' +
        '<li>「二次打击」：早期打击后，继发感染或手术可再次诱发失控炎症。</li>' +
        '</ul>' +
        '<p class="sub">器官受累的识别</p><ul>' +
        '<li>肺：PaO₂/FiO₂ 下降、双肺渗出（ARDS）。</li>' +
        '<li>肾：少尿、肌酐升高（AKI 分期）。</li>' +
        '<li>循环：低血压、乳酸升高、需升压药。</li>' +
        '<li>肝：转氨酶、胆红素升高；凝血：血小板下降、PT 延长、D-二聚体升高。</li>' +
        '<li>脑：意识改变（谵妄、昏迷）；胃肠：胀气、肠鸣音消失、消化道出血。</li>' +
        '</ul>' +
        '<p class="sub">治疗：1 小时集束化</p><ul>' +
        '<li>测乳酸，留取血培养（抗生素前），尽早广谱抗生素（1 小时内）。</li>' +
        '<li>液体复苏：晶体液 30 mL/kg（前 3 小时），动态评估容量反应性。</li>' +
        '<li>仍低血压：去甲肾上腺素维持 MAP≥65 mmHg；必要时加血管加压素。</li>' +
        '<li>器官支持：肺保护通气、肾脏替代、输血纠正贫血、应激性溃疡预防。</li>' +
        '<li>源头控制：引流脓肿、拔除感染导管、清创，越早越好。</li>' +
        '</ul>',
      tables:
        '<table class="tbl"><thead><tr><th>概念</th><th>判定</th></tr></thead><tbody>' +
        '<tr><td>感染</td><td>明确的感染灶或高度怀疑</td></tr>' +
        '<tr><td>Sepsis</td><td>感染＋SOFA≥2</td></tr>' +
        '<tr><td>脓毒性休克</td><td>升压药维持 MAP≥65＋乳酸＞2</td></tr>' +
        '<tr><td>MODS</td><td>≥2 个器官功能障碍</td></tr>' +
        '</tbody></table>' +
        '<table class="tbl"><thead><tr><th>器官</th><th>监测指标</th></tr></thead><tbody>' +
        '<tr><td>肺</td><td>P/F 比值、呼吸频率、影像</td></tr>' +
        '<tr><td>肾</td><td>尿量、肌酐</td></tr>' +
        '<tr><td>循环</td><td>MAP、乳酸、毛细血管再充盈</td></tr>' +
        '<tr><td>凝血</td><td>血小板、PT、D-二聚体</td></tr>' +
        '<tr><td>脑</td><td>意识状态、GCS</td></tr>' +
        '</tbody></table>',
      pitfalls: [
        '等培养结果再上抗生素：脓毒性休克每延迟 1 小时，病死率上升。',
        '只补液不评估反应：过量输液加重肺水肿与 ARDS。',
        '把 MODS 当单一器官病治：必须同时评估所有器官与感染源控制。',
        'qSOFA 阴性就排除 sepsis：器官功能指标（SOFA）才是诊断依据。'
      ],
      clinical: [
        '肺炎患者血压 85/50、乳酸 4、尿少：脓毒性休克，1 小时内抗生素＋液体＋升压药。',
        '腹腔感染术后第 3 天出现少尿、低氧、血小板下降：MODS，立即引流＋器官支持。',
        '每日查 SOFA 分项：趋势比单点更有价值。'
      ],
      mnemonic: 'Sepsis 三件套：感染、SOFA≥2、乳酸；MODS 记「肺循环肾肝凝脑胃」。'
    },
    {
      id: 'kp-internal-mediastinal',
      chapter: '第十八章纵隔肿瘤',
      section: '第十八章 纵隔肿瘤',
      title: '纵隔肿瘤：按分区定位，前纵隔记住 4T',
      oneLine: '纵隔分四区（胸骨后、血管前、气管旁、脊柱旁），前纵隔以胸腺瘤、畸胎瘤、甲状腺肿、淋巴瘤为主，后纵隔多为神经源性肿瘤；治疗以手术为主。',
      source: '临床执业医师大纲（2024版）呼吸系统·纵隔肿瘤（教材外条目，参照《外科学》纵隔肿瘤）',
      outlineRef: 'p-internal-17-1',
      examLevel: 'aware',
      order: 1259,
      content:
        '<p class="sub">分区与好发肿瘤</p><ul>' +
        '<li>前纵隔（胸骨后）：胸腺瘤、畸胎瘤、甲状腺肿、淋巴瘤——英文 4T（Thymoma、Teratoma、Thyroid、Terrible lymphoma）。</li>' +
        '<li>中纵隔（气管旁、肺门）：淋巴结肿大（淋巴瘤、转移癌）、支气管囊肿、心包囊肿。</li>' +
        '<li>后纵隔（脊柱旁）：神经源性肿瘤（神经鞘瘤、神经纤维瘤、神经母细胞瘤、节细胞神经瘤）。</li>' +
        '<li>年龄线索：儿童多见畸胎瘤与神经母细胞瘤；成人前纵隔最常见胸腺瘤。</li>' +
        '</ul>' +
        '<p class="sub">临床表现</p><ul>' +
        '<li>多数无症状，体检胸片发现纵隔增宽或阴影。</li>' +
        '<li>压迫症状：胸痛、咳嗽、气促、吞咽困难、声音嘶哑（喉返神经）、膈肌麻痹（膈神经）。</li>' +
        '<li>上腔静脉综合征：头颈上肢肿胀、颈静脉怒张、前胸壁静脉曲张。</li>' +
        '<li>Horner 综合征：后纵隔肿瘤累及交感链——眼睑下垂、瞳孔缩小、面部无汗。</li>' +
        '<li>伴发疾病：胸腺瘤伴重症肌无力（约 20%～30%）、纯红再障、低丙种球蛋白血症。</li>' +
        '</ul>' +
        '<p class="sub">诊断</p><ul>' +
        '<li>胸部增强 CT 首选，判断位置、质地、与大血管关系；MRI 用于椎旁/神经源性肿瘤。</li>' +
        '<li>胸腺瘤：前纵隔实质性肿块，可有分叶、钙化；伴重症肌无力者查乙酰胆碱受体抗体。</li>' +
        '<li>畸胎瘤：含脂肪、钙化、囊性成分（混杂密度）。</li>' +
        '<li>淋巴瘤：需活检（CT 引导或纵隔镜）明确病理，不能仅凭影像。</li>' +
        '<li>神经源性肿瘤：后纵隔椎旁、边界清楚，可伴椎间孔扩大。</li>' +
        '</ul>' +
        '<p class="sub">治疗原则</p><ul>' +
        '<li>胸腺瘤：<b>完整切除</b>是首选；合并重症肌无力者术前控制肌无力，术后病理分期决定是否放疗。</li>' +
        '<li>畸胎瘤：手术切除，成熟畸胎瘤预后好。</li>' +
        '<li>淋巴瘤：以<b>化疗/放疗</b>为主，不首选手术。</li>' +
        '<li>神经源性肿瘤：手术切除，注意椎管内延伸（哑铃型）。</li>' +
        '<li>胸腺瘤禁忌：不明性质的前纵隔肿块不要盲目穿刺，警惕胸腺瘤播散与重症肌无力危象。</li>' +
        '</ul>',
      tables:
        '<table class="tbl"><thead><tr><th>分区</th><th>常见肿瘤</th></tr></thead><tbody>' +
        '<tr><td>前纵隔</td><td>胸腺瘤、畸胎瘤、甲状腺肿、淋巴瘤</td></tr>' +
        '<tr><td>中纵隔</td><td>淋巴结肿大、支气管囊肿、心包囊肿</td></tr>' +
        '<tr><td>后纵隔</td><td>神经鞘瘤、神经纤维瘤、神经母细胞瘤</td></tr>' +
        '</tbody></table>' +
        '<table class="tbl"><thead><tr><th>伴随表现</th><th>提示</th></tr></thead><tbody>' +
        '<tr><td>重症肌无力</td><td>胸腺瘤</td></tr>' +
        '<tr><td>Horner 综合征</td><td>后纵隔神经源性/交感链受累</td></tr>' +
        '<tr><td>上腔静脉综合征</td><td>纵隔肿块压迫，淋巴瘤或肺癌多见</td></tr>' +
        '</tbody></table>',
      pitfalls: [
        '把前纵隔肿块一律当胸腺瘤：需鉴别畸胎瘤、甲状腺肿、淋巴瘤。',
        '怀疑淋巴瘤还先开刀：应先活检明确病理，以化疗为主。',
        '忽略重症肌无力：胸腺瘤患者术前必须评估肌无力与危象风险。',
        '后纵隔肿瘤漏查椎管内延伸：需 MRI 评估哑铃型。'
      ],
      clinical: [
        '体检发现前纵隔肿块＋眼睑下垂、咀嚼无力：胸腺瘤合并重症肌无力。',
        '青年男性纵隔增宽＋AFP/hCG 升高：考虑生殖细胞肿瘤（畸胎瘤/精原细胞瘤）。',
        '后纵隔椎旁肿块＋背痛：MRI 看椎间孔，警惕哑铃型神经鞘瘤。'
      ],
      mnemonic: '前纵隔 4T：Thymoma、Teratoma、Thyroid、Terrible lymphoma；后纵隔＝神经。'
    }
  ];

  /* 新章：纵隔肿瘤 */
  var hasMed = int.chapters.some(function (c) { return !c.group && c.name === '第十八章纵隔肿瘤'; });
  if (!hasMed) {
    var idx = -1;
    for (var i = 0; i < int.chapters.length; i++) {
      if (int.chapters[i].group && int.chapters[i].name === '第三篇 循环系统疾病') { idx = i; break; }
    }
    if (idx > 0) int.chapters.splice(idx, 0, { name: '第十八章纵隔肿瘤', items: [], mind: '' });
  }

  /* 写入 kp 并挂章 */
  KP.forEach(function (kp) {
    DATA.kp[kp.id] = Object.assign(DATA.kp[kp.id] || {}, kp, { course: COURSE, kpKind: 'section', sourceKind: 'section', createdAt: '2026-12-10' });
    var ch = null;
    for (var j = 0; j < int.chapters.length; j++) {
      if (!int.chapters[j].group && int.chapters[j].name === kp.chapter) { ch = int.chapters[j]; break; }
    }
    if (ch) {
      if (!Array.isArray(ch.items)) ch.items = [];
      if (ch.items.indexOf(kp.id) < 0) ch.items.push(kp.id);
    }
  });
})();

;
/* ===== v336 呼吸篇大纲认领补丁（轮询版） =====
   原因：v335 注入位置早于 chapter-kp-v6.js 的章节总览 kp 注册，导致 14 个认领与章名同步未生效。
   本补丁每 250ms 轮询，直到 pah-overview 出现且章名已改，再统一写入 outlineRef/outlineRefs 并同步 kp.chapter。 */
(function () {
  if (typeof DATA === 'undefined' || !DATA || !DATA.kp || !DATA.courses) return;
  if (window.__respBindApplied) return;
  var OLD_CH = '第十二章肺动脉高压';
  var NEW_CH = '第十二章肺动脉高压与慢性肺源性心脏病';
  var BIND = {
    'kp-internal-pah-overview': ['p-internal-2-1'],
    'kp-internal-bronchiectasis-overview': ['p-internal-4-1'],
    'kp-internal-pna-07': ['p-internal-5-3'],
    'kp-internal-pna-06': ['p-internal-5-4'],
    'kp-internal-pna-08': ['p-internal-5-6'],
    'kp-internal-pna-09': ['p-internal-5-8'],
    'kp-internal-lungabscess-overview': ['p-internal-6-1'],
    'kp-internal-tb-overview': ['p-internal-7-1'],
    'kp-internal-ild-overview': ['p-internal-9-1'],
    'kp-internal-rf-overview': ['p-internal-11-1', 'p-internal-12-2'],
    'kp-internal-ple-02': ['p-internal-13-1'],
    'kp-internal-ple-05': ['p-internal-13-2'],
    'kp-internal-ple-06': ['p-internal-13-3'],
    'kp-internal-ple-07': ['p-internal-13-4']
  };
  var tries = 0;
  function ready() {
    var pah = DATA.kp['kp-internal-pah-overview'];
    if (!pah) return false;
    if (pah.chapter === OLD_CH) pah.chapter = NEW_CH;
    var left = 0;
    Object.keys(BIND).forEach(function (id) { if (!DATA.kp[id]) left++; });
    return left === 0;
  }
  function apply() {
    Object.keys(BIND).forEach(function (id) {
      var k = DATA.kp[id];
      if (!k) return;
      var refs = BIND[id];
      if (!k.outlineRef) k.outlineRef = refs[0];
      if (refs.length > 1) {
        var arr = (k.outlineRefs && k.outlineRefs.slice ? k.outlineRefs : (typeof k.outlineRefs === 'string' && k.outlineRefs ? [k.outlineRefs] : []));
        refs.slice(1).forEach(function (r) { if (arr.indexOf(r) < 0) arr.push(r); });
        k.outlineRefs = arr;
      }
    });
    /* 章名与 items 一致性兜底 */
    var int = DATA.courses.filter(function (c) { return c.id === 'internal'; })[0];
    if (int) {
      int.chapters.forEach(function (ch) {
        if (ch.group) return;
        if (ch.name === OLD_CH) ch.name = NEW_CH;
        if (ch.name === NEW_CH && (!ch.items || !ch.items.length)) ch.items = ['kp-internal-pah-overview'];
      });
    }
    window.__respBindApplied = 1;
  }
  (function loop() {
    tries++;
    var ok = false;
    try { ok = ready(); } catch (e) { ok = false; }
    if (ok) { apply(); return; }
    if (tries > 200) return;
    setTimeout(loop, 250);
  })();
})();

;
/* ===== v338 心血管系统：2024 大纲 26 个缺口全部认领 =====
   只写 outlineRef/outlineRefs，不新增 kp：
   - 心律失常 5 点 → 第三章已有的 arr-01…arr-17
   - 心脏骤停 → cardiac-arrest-overview
   - 瓣膜病 4 点 → valv-01/04/07/10 及配套条目
   - 感染性心内膜炎 2 点 → ie-overview
   - 心肌炎 2 点 → myo-01/12/13
   - 心肌病 3 点 → myo-01/02/05 及配套
   - 心包炎、心脏压塞 → pericardium-overview
   - 休克 5 点 → 外科学第五章休克（kp-surgery-shock-06/14/18/20/22），不重复建章
   - 血栓闭塞性脉管炎、单纯性下肢静脉曲张 → 外科学周围血管 kp，并修正 vv-01 的无效 ref */
(function () {
  if (typeof DATA === 'undefined' || !DATA || !DATA.kp || !DATA.courses) return;
  if (window.__cvOutlineApplied) return;

  var BIND = {
    'kp-internal-arr-01': { ref: 'p-internal-19-1' },
    'kp-internal-arr-02': { ref: 'p-internal-19-2' },
    'kp-internal-arr-03': { ref: 'p-internal-19-3', more: ['kp-internal-arr-23', 'kp-internal-arr-04'] },
    'kp-internal-arr-12': { ref: 'p-internal-19-4', more: ['kp-internal-arr-13', 'kp-internal-arr-14', 'kp-internal-arr-15'] },
    'kp-internal-arr-16': { ref: 'p-internal-19-5', more: ['kp-internal-arr-17'] },
    'kp-internal-cardiac-arrest-overview': { ref: 'p-internal-20-1' },
    'kp-internal-valv-01': { ref: 'p-internal-23-1', more: ['kp-internal-valv-02', 'kp-internal-valv-03'] },
    'kp-internal-valv-04': { ref: 'p-internal-23-2', more: ['kp-internal-valv-05', 'kp-internal-valv-06'] },
    'kp-internal-valv-07': { ref: 'p-internal-23-3', more: ['kp-internal-valv-08', 'kp-internal-valv-09'] },
    'kp-internal-valv-10': { ref: 'p-internal-23-4', more: ['kp-internal-valv-11', 'kp-internal-valv-12'] },
    'kp-internal-ie-overview': { ref: 'p-internal-24-2' },
    'kp-internal-myo-01': { ref: 'p-internal-26-1' },
    'kp-internal-myo-02': { ref: 'p-internal-26-2', more: ['kp-internal-myo-03', 'kp-internal-myo-04'] },
    'kp-internal-myo-05': { ref: 'p-internal-26-3', more: ['kp-internal-myo-06', 'kp-internal-myo-07', 'kp-internal-myo-08'] },
    'kp-internal-myo-12': { ref: 'p-internal-25-2', more: ['kp-internal-myo-13'] },
    'kp-internal-pericardium-overview': { ref: 'p-internal-28-1' },
    'kp-surgery-shock-06': { ref: 'p-internal-29-1' },
    'kp-surgery-shock-14': { ref: 'p-internal-29-2' },
    'kp-surgery-shock-18': { ref: 'p-internal-29-3' },
    'kp-surgery-shock-20': { ref: 'p-internal-29-4' },
    'kp-surgery-shock-22': { ref: 'p-internal-29-5' },
    'kp-surgery-aso-04': { ref: 'p-internal-31-2' },
    'kp-surgery-vv-01': { ref: 'p-internal-31-3' }
  };
  /* 心肌炎概述：借心肌疾病分类与诊断思路那条（myo-01 已认领心肌病分类，追加一个 ref） */
  BIND['kp-internal-myo-01'].extra = 'p-internal-25-1';
  /* 心包炎：同一总览同时认领急性心包炎与心脏压塞；感染性心内膜炎：追加临床分型 */
  BIND['kp-internal-pericardium-overview'].extra = 'p-internal-27-1';
  BIND['kp-internal-ie-overview'].extra = 'p-internal-24-1';

  var need = Object.keys(BIND);
  var tries = 0;
  function allReady() {
    for (var i = 0; i < need.length; i++) if (!DATA.kp[need[i]]) return false;
    return true;
  }
  function setRef(k, ref) {
    if (!k || !ref) return;
    if (!k.outlineRef) { k.outlineRef = ref; return; }
    if (k.outlineRef === ref) return;
    var arr = (k.outlineRefs && k.outlineRefs.slice ? k.outlineRefs : (typeof k.outlineRefs === 'string' && k.outlineRefs ? [k.outlineRefs] : []));
    if (arr.indexOf(ref) < 0) arr.push(ref);
    k.outlineRefs = arr;
  }
  function apply() {
    Object.keys(BIND).forEach(function (id) {
      var cfg = BIND[id];
      var k = DATA.kp[id];
      if (!k) return;
      setRef(k, cfg.ref);
      if (cfg.extra) setRef(k, cfg.extra);
      (cfg.more || []).forEach(function (other) {
        var o = DATA.kp[other];
        if (o) setRef(o, cfg.ref);
      });
    });
    /* 修正历史无效 ref：surgery-vv-01 原为细目 id */
    var vv = DATA.kp['kp-surgery-vv-01'];
    if (vv && vv.outlineRef && vv.outlineRef.indexOf('p-') !== 0) vv.outlineRef = 'p-internal-31-3';
    window.__cvOutlineApplied = 1;
  }
  (function loop() {
    tries++;
    var ok = false;
    try { ok = allReady(); } catch (e) { ok = false; }
    if (ok) { apply(); return; }
    if (tries > 240) return;
    setTimeout(loop, 250);
  })();
})();

;
/* ===== v339 全课程章节绑定修复 =====
   现象：除 internal 外，所有课程 ch.items 全为空，课程页显示「0 个疾病」，知识点无法在章节里展开。
   原因：ch.items 只存在于数据里，历史某次结构重建后未回填；DATA.kpListFor(course,ch.name) 仍能取到数据。
   做法：对每个课程、每个非篇头章节，若 items 为空则用 kpListFor 按 order 回填。只填空章，绝不改已有绑定。 */
(function () {
  if (typeof DATA === 'undefined' || !DATA || !DATA.kp || !DATA.courses) return;
  if (window.__allCourseBindApplied) return;
  if (typeof DATA.kpListFor !== 'function') return;

  var tries = 0;
  function apply() {
    var filled = 0, filledCh = 0;
    (DATA.courses || []).forEach(function (c) {
      if (!Array.isArray(c.chapters)) return;
      c.chapters.forEach(function (ch) {
        if (ch.group) return;
        if (ch.items && ch.items.length) return;              /* 已有绑定，一律不碰 */
        var list = DATA.kpListFor(c.id, ch.name);
        if (!list.length) return;
        ch.items = list.map(function (k) { return k.id; });
        filled += ch.items.length; filledCh++;
      });
    });
    window.__allCourseBindCount = { kp: filled, chapters: filledCh };
    window.__allCourseBindApplied = 1;
  }
  (function loop() {
    tries++;
    var n = Object.keys(DATA.kp).length;
    /* 等全部 kp 脚本加载完（内科学 592 + 外科 1313 已就位） */
    var ok = n > 5500 && !!DATA.kp['kp-internal-corpulmonale'] && !!DATA.kp['kp-surgery-stone-01'];
    if (ok) { apply(); return; }
    if (tries > 240) return;
    setTimeout(loop, 250);
  })();
})();

;
/* ===== v341 泌尿系统 25 个大纲要点认领（写 outlineRefs，指向已有 kp） =====
   2024 大纲：43-1~43-3 尿液异常 / 44-1~44-6 肾小球疾病 / 46-1~46-5 尿路感染
   47-2 附睾炎 / 48-1·48-2 结核（由 kp-surgery-urinary 新建）
   49-1~49-3 结石 / 50-5 阴茎癌 / 53-1·53-2·53-3 其他疾病 / 54-2 慢性肾脏病 */
(function () {
  var MAP = {
    'p-internal-43-1': ['kp-internal-gn-20', 'kp-internal-gn-26'],
    'p-internal-43-2': ['kp-internal-gn-21', 'kp-internal-gn-26'],
    'p-internal-43-3': ['kp-internal-gn-26', 'kp-diagnostics-lab-fluid-09'],
    'p-internal-44-1': ['kp-internal-gn-01'],
    'p-internal-44-2': ['kp-internal-gn-16'],
    'p-internal-44-3': ['kp-internal-gn-10'],
    'p-internal-44-4': ['kp-internal-gn-28'],
    'p-internal-44-5': ['kp-internal-gn-06'],
    'p-internal-44-6': ['kp-internal-gn-02'],
    'p-internal-46-1': ['kp-internal-uti-01'],
    'p-internal-46-2': ['kp-internal-uti-05'],
    'p-internal-46-3': ['kp-internal-uti-19'],
    'p-internal-46-4': ['kp-internal-uti-04'],
    'p-internal-46-5': ['kp-internal-uti-06'],
    'p-internal-47-2': ['kp-surgery-uroinf-17'],
    'p-internal-49-1': ['kp-surgery-uro-obstruction-16', 'kp-surgery-stone-01'],
    'p-internal-49-2': ['kp-surgery-stone-04', 'kp-surgery-stone-02'],
    'p-internal-49-3': ['kp-diagnostics-dysuria-06'],
    'p-internal-50-5': ['kp-surgery-uroca-19'],
    'p-internal-53-1': ['kp-surgery-ucong-10'],
    'p-internal-54-2': ['kp-internal-crf-overview', 'kp-internal-gn-22']
  };
  var NEED = [];
  Object.keys(MAP).forEach(function (p) { MAP[p].forEach(function (k) { if (NEED.indexOf(k) < 0) NEED.push(k); }); });
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (typeof DATA === 'undefined' || !DATA || !DATA.kp) { if (tries > 400) clearInterval(timer); return; }
    var waiting = NEED.filter(function (k) { return !DATA.kp[k]; });
    if (waiting.length && tries < 400) return;
    clearInterval(timer);
    var rep = { ok: [], miss: [], badKp: [] };
    Object.keys(MAP).forEach(function (pid) {
      var arr = MAP[pid];
      arr.forEach(function (kid) {
        var k = DATA.kp[kid];
        if (!k) { rep.badKp.push(kid + '@' + pid); return; }
        var refs = [];
        if (k.outlineRef) refs.push(k.outlineRef);
        if (Array.isArray(k.outlineRefs)) refs = refs.concat(k.outlineRefs);
        if (refs.indexOf(pid) < 0) refs.push(pid);
        k.outlineRefs = refs.filter(function (v, i) { return refs.indexOf(v) === i; });
        if (!k.outlineRef) k.outlineRef = pid;
      });
      rep.ok.push(pid);
    });
    /* 校验大纲点 id 真实存在 */
    var real = {};
    (DATA.outline.parts || []).forEach(function (p) {
      (p.units || []).forEach(function (u) {
        (u.items || []).forEach(function (it) {
          (it.points || []).forEach(function (pt) { if (pt && pt.id) real[pt.id] = 1; });
        });
      });
    });
    rep.miss = rep.ok.filter(function (p) { return !real[p]; });
    window.__uroClaim = rep;
  }, 250);
})();

;
/* ===== v344 血液系统 18 个大纲要点认领（写 outlineRefs） =====
   2024 大纲：55-1~55-5 贫血 / 56-1~56-3 白血病 / 57-1 MDS / 58-1~58-3 淋巴瘤
   59-1 多发性骨髓瘤 / 60-1 白细胞减少与粒缺 / 61-1~61-4 出血性疾病 */
(function () {
  var MAP = {
    'p-internal-55-1': ['kp-internal-anemia-overview'],
    'p-internal-55-2': ['kp-internal-ida-overview'],
    'p-internal-55-3': ['kp-internal-megaloblastic-overview'],
    'p-internal-55-4': ['kp-internal-aa-overview'],
    'p-internal-55-5': ['kp-internal-hemolysis-overview'],
    'p-internal-56-1': ['kp-internal-leu-01'],
    'p-internal-56-2': ['kp-internal-leu-02', 'kp-internal-leu-03'],
    'p-internal-56-3': ['kp-internal-leu-08', 'kp-internal-leu-09'],
    'p-internal-57-1': ['kp-internal-mds-overview'],
    'p-internal-58-1': ['kp-internal-lymphoma-overview'],
    'p-internal-58-2': ['kp-internal-hl'],
    'p-internal-58-3': ['kp-internal-nhl'],
    'p-internal-59-1': ['kp-internal-myeloma', 'kp-internal-myeloma-overview'],
    'p-internal-60-1': ['kp-internal-neut-01', 'kp-internal-neut-02'],
    'p-internal-61-1': ['kp-internal-bleeding-overview'],
    'p-internal-61-2': ['kp-internal-purpura-overview'],
    'p-internal-61-3': ['kp-internal-purpura-overview'],
    'p-internal-61-4': ['kp-internal-coagulopathy-overview']
  };
  var NEED = [];
  Object.keys(MAP).forEach(function (p) { MAP[p].forEach(function (k) { if (NEED.indexOf(k) < 0) NEED.push(k); }); });
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (typeof DATA === 'undefined' || !DATA || !DATA.kp) { if (tries > 400) clearInterval(timer); return; }
    var waiting = NEED.filter(function (k) { return !DATA.kp[k]; });
    if (waiting.length && tries < 400) return;
    clearInterval(timer);
    var rep = { ok: [], miss: [], badKp: [] };
    Object.keys(MAP).forEach(function (pid) {
      MAP[pid].forEach(function (kid) {
        var k = DATA.kp[kid];
        if (!k) { rep.badKp.push(kid + '@' + pid); return; }
        var refs = [];
        if (k.outlineRef) refs.push(k.outlineRef);
        if (Array.isArray(k.outlineRefs)) refs = refs.concat(k.outlineRefs);
        if (refs.indexOf(pid) < 0) refs.push(pid);
        k.outlineRefs = refs.filter(function (v, i) { return refs.indexOf(v) === i; });
        if (!k.outlineRef) k.outlineRef = pid;
      });
      rep.ok.push(pid);
    });
    var real = {};
    (DATA.outline.parts || []).forEach(function (p) {
      (p.units || []).forEach(function (u) {
        (u.items || []).forEach(function (it) {
          (it.points || []).forEach(function (pt) { if (pt && pt.id) real[pt.id] = 1; });
        });
      });
    });
    rep.miss = rep.ok.filter(function (p) { return !real[p]; });
    window.__hemaClaim = rep;
  }, 250);
})();

;
/* ===== v347 内分泌 13 个大纲要点认领（写 outlineRefs） =====
   2024 大纲：63-1/63-2 概述 / 65-3 亚甲炎·65-4 单纯性甲状腺肿·65-5 甲状腺癌
   68-1~68-4 肾上腺 / 69-2 低血糖·69-3 胰岛素瘤 / 70-3 钙代谢·70-5 代碱 */
(function () {
  var MAP = {
    'p-internal-63-1': ['kp-internal-endocrine-intro-overview'],
    'p-internal-63-2': ['kp-internal-endocrine-intro-overview', 'kp-internal-thyroid-10'],
    'p-internal-65-3': ['kp-internal-subacute-thyroiditis'],
    'p-internal-65-4': ['kp-surgery-th-02'],
    'p-internal-65-5': ['kp-surgery-th-05', 'kp-surgery-th-04'],
    'p-internal-68-1': ['kp-internal-adr-05', 'kp-internal-adr-06', 'kp-internal-adr-07'],
    'p-internal-68-2': ['kp-internal-adr-08', 'kp-internal-adr-09', 'kp-internal-adr-10'],
    'p-internal-68-3': ['kp-internal-adr-02', 'kp-internal-adr-04'],
    'p-internal-68-4': ['kp-internal-adr-11', 'kp-internal-adr-12'],
    'p-internal-69-2': ['kp-internal-hypoglycemia-overview'],
    'p-internal-69-3': ['kp-internal-hypoglycemia-overview'],
    'p-internal-70-3': ['kp-internal-parathyroid-01', 'kp-internal-parathyroid-03'],
    'p-internal-70-5': ['kp-internal-metabolic-alkalosis']
  };
  var NEED = [];
  Object.keys(MAP).forEach(function (p) { MAP[p].forEach(function (k) { if (NEED.indexOf(k) < 0) NEED.push(k); }); });
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (typeof DATA === 'undefined' || !DATA || !DATA.kp) { if (tries > 400) clearInterval(timer); return; }
    var waiting = NEED.filter(function (k) { return !DATA.kp[k]; });
    if (waiting.length && tries < 400) return;
    clearInterval(timer);
    var rep = { ok: [], miss: [], badKp: [] };
    Object.keys(MAP).forEach(function (pid) {
      MAP[pid].forEach(function (kid) {
        var k = DATA.kp[kid];
        if (!k) { rep.badKp.push(kid + '@' + pid); return; }
        var refs = [];
        if (k.outlineRef) refs.push(k.outlineRef);
        if (Array.isArray(k.outlineRefs)) refs = refs.concat(k.outlineRefs);
        if (refs.indexOf(pid) < 0) refs.push(pid);
        k.outlineRefs = refs.filter(function (v, i) { return refs.indexOf(v) === i; });
        if (!k.outlineRef) k.outlineRef = pid;
      });
      rep.ok.push(pid);
    });
    var real = {};
    (DATA.outline.parts || []).forEach(function (p) {
      (p.units || []).forEach(function (u) {
        (u.items || []).forEach(function (it) {
          (it.points || []).forEach(function (pt) { if (pt && pt.id) real[pt.id] = 1; });
        });
      });
    });
    rep.miss = rep.ok.filter(function (p) { return !real[p]; });
    window.__endoClaim = rep;
  }, 250);
})();

;
/* ===== v349 消化系统 12 个大纲要点认领（写 outlineRefs） =====
   32-1 GERD / 32-3 急性胃炎 / 32-5 功能性消化不良 / 36-3 IBS / 36-6 肠结核
   38-1~38-4 肛裂·肛周脓肿·肛瘘·痔 / 40-3 结核性腹膜炎 / 42-1~42-2 腹部损伤 */
(function () {
  var MAP = {
    'p-internal-32-1': ['kp-internal-gerd-overview'],
    'p-internal-32-3': ['kp-internal-gastritis-06'],
    'p-internal-32-5': ['kp-internal-fgid-overview'],
    'p-internal-36-3': ['kp-internal-fgid-overview', 'kp-internal-cdiarrhea-02'],
    'p-internal-36-6': ['kp-internal-tb-peritonitis-overview'],
    'p-internal-38-1': ['kp-surgery-colorectal-17'],
    'p-internal-38-2': ['kp-surgery-colorectal-15'],
    'p-internal-38-3': ['kp-surgery-colorectal-16'],
    'p-internal-38-4': ['kp-surgery-colorectal-18'],
    'p-internal-40-3': ['kp-internal-tb-peritonitis-overview'],
    'p-internal-42-1': ['kp-surgery-abdtrauma-01', 'kp-surgery-abdtrauma-02'],
    'p-internal-42-2': ['kp-surgery-abdtrauma-03', 'kp-surgery-abdtrauma-04']
  };
  var NEED = [];
  Object.keys(MAP).forEach(function (p) { MAP[p].forEach(function (k) { if (NEED.indexOf(k) < 0) NEED.push(k); }); });
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (typeof DATA === 'undefined' || !DATA || !DATA.kp) { if (tries > 400) clearInterval(timer); return; }
    var waiting = NEED.filter(function (k) { return !DATA.kp[k]; });
    if (waiting.length && tries < 400) return;
    clearInterval(timer);
    var rep = { ok: [], miss: [], badKp: [] };
    Object.keys(MAP).forEach(function (pid) {
      MAP[pid].forEach(function (kid) {
        var k = DATA.kp[kid];
        if (!k) { rep.badKp.push(kid + '@' + pid); return; }
        var refs = [];
        if (k.outlineRef) refs.push(k.outlineRef);
        if (Array.isArray(k.outlineRefs)) refs = refs.concat(k.outlineRefs);
        if (refs.indexOf(pid) < 0) refs.push(pid);
        k.outlineRefs = refs.filter(function (v, i) { return refs.indexOf(v) === i; });
        if (!k.outlineRef) k.outlineRef = pid;
      });
      rep.ok.push(pid);
    });
    var real = {};
    (DATA.outline.parts || []).forEach(function (p) {
      (p.units || []).forEach(function (u) {
        (u.items || []).forEach(function (it) {
          (it.points || []).forEach(function (pt) { if (pt && pt.id) real[pt.id] = 1; });
        });
      });
    });
    rep.miss = rep.ok.filter(function (p) { return !real[p]; });
    window.__digestClaim = rep;
  }, 250);
})();

;
/* ===== v351 风湿 5 点 + 其他 9 点认领（写 outlineRefs） =====
   风湿：71-1 总论 / 72-1 SLE / 73-1 APS / 74-1 RA / 75-1 脊柱关节炎
   其他：80-1~80-3 外科营养 / 85-1~85-6 中毒 */
(function () {
  var MAP = {
    'p-internal-71-1': ['kp-internal-rheum-intro'],
    'p-internal-72-1': ['kp-internal-sle-overview'],
    'p-internal-73-1': ['kp-internal-aps-overview'],
    'p-internal-74-1': ['kp-internal-ra-overview'],
    'p-internal-75-1': ['kp-internal-spa-overview'],
    'p-internal-80-1': ['kp-surgery-nutrition-01', 'kp-surgery-nutrition-02'],
    'p-internal-80-2': ['kp-surgery-nutrition-03', 'kp-surgery-nutrition-12'],
    'p-internal-80-3': ['kp-surgery-nutrition-03'],
    'p-internal-85-1': ['kp-internal-tox-01', 'kp-internal-tox-02'],
    'p-internal-85-2': ['kp-internal-tox-06', 'kp-internal-tox-07', 'kp-internal-tox-08', 'kp-internal-tox-09'],
    'p-internal-85-3': ['kp-internal-tox-10'],
    'p-internal-85-4': ['kp-internal-tox-11', 'kp-internal-tox-12'],
    'p-internal-85-5': ['kp-internal-tox-16'],
    'p-internal-85-6': ['kp-internal-tox-12']
  };
  var NEED = [];
  Object.keys(MAP).forEach(function (p) { MAP[p].forEach(function (k) { if (NEED.indexOf(k) < 0) NEED.push(k); }); });
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (typeof DATA === 'undefined' || !DATA || !DATA.kp) { if (tries > 400) clearInterval(timer); return; }
    var waiting = NEED.filter(function (k) { return !DATA.kp[k]; });
    if (waiting.length && tries < 400) return;
    clearInterval(timer);
    var rep = { ok: [], miss: [], badKp: [] };
    Object.keys(MAP).forEach(function (pid) {
      MAP[pid].forEach(function (kid) {
        var k = DATA.kp[kid];
        if (!k) { rep.badKp.push(kid + '@' + pid); return; }
        var refs = [];
        if (k.outlineRef) refs.push(k.outlineRef);
        if (Array.isArray(k.outlineRefs)) refs = refs.concat(k.outlineRefs);
        if (refs.indexOf(pid) < 0) refs.push(pid);
        k.outlineRefs = refs.filter(function (v, i) { return refs.indexOf(v) === i; });
        if (!k.outlineRef) k.outlineRef = pid;
      });
      rep.ok.push(pid);
    });
    var real = {};
    (DATA.outline.parts || []).forEach(function (p) {
      (p.units || []).forEach(function (u) {
        (u.items || []).forEach(function (it) {
          (it.points || []).forEach(function (pt) { if (pt && pt.id) real[pt.id] = 1; });
        });
      });
    });
    rep.miss = rep.ok.filter(function (p) { return !real[p]; });
    window.__rheumOtherClaim = rep;
  }, 250);
})();

;
(function(){
  if (typeof DATA === 'undefined' || !DATA.kp) return;
  var K = {
    "kp-surgery-icu-01": {"id":"kp-surgery-icu-01","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"血流动力学监测","title":"血流动力学监测：从血压、CVP 到 PiCCO 与容量反应性","order":1,"examLevel":"core","outlineRef":"","outlineRefs":[],"labIds":["bph","be","cr","bun"],"microbeIds":[],"oneLine":"先做临床与乳酸评估，再看动态参数：CVP 单值不可靠，SVV/PPV 与被动抬腿判断容量反应性，PiCCO 看 CO 与血管外肺水。","content":"<p><strong>① 基础监测</strong>：<strong>心率、血压（无创袖带或有创动脉置管）</strong>、<strong>尿量（>0.5 ml/(kg·h)）</strong>、意识、皮肤温度与花斑、毛细血管再充盈时间；<strong>血乳酸</strong>是组织低灌注的敏感指标（>2 mmol/L 需警惕，乳酸清除率反映复苏效果）。有创动脉压优点是可实时、可采血，<strong>是危重病人的基本配置</strong>。</p><p><strong>② 中心静脉压（CVP）</strong>：反映<strong>右心前负荷</strong>，正常 <strong>5～12 cmH₂O</strong>；受导管位置、<strong>PEEP、腹内压、右心功能、三尖瓣反流</strong>影响，<strong>单个数值不能代表容量状态</strong>；<strong>动态变化与补液试验的反应</strong>比绝对值更有意义。CVP 低多提示容量不足，CVP 高可能是容量过多、右心衰或腹压高。</p><p><strong>③ 肺动脉导管（PAC）</strong>：CVP 不足时用于<strong>复杂或不明原因的休克</strong>——测 <strong>PAWP（左心前负荷）、心输出量（CO）、混合静脉血氧饱和度（SvO₂）</strong>；PAWP 高提示左心衰或容量过负荷。属有创操作，<strong>不用于常规监测</strong>，需严格指征。</p><p><strong>④ 容量反应性与 PiCCO</strong>：<strong>SVV（每搏量变异度）、PPV（脉压变异度）</strong>在<strong>控制通气、窦性心律、无自主呼吸</strong>时可靠，>13% 提示有容量反应性；<strong>被动抬腿试验（PLR）</strong>、下腔静脉变异度可用于自主呼吸或心律失常者；<strong>ScvO₂ >70%</strong> 提示氧输送尚可；<strong>PiCCO</strong> 可测 <strong>CO、ITBV、GEDI（全心舒张末期容积）、ELWI（血管外肺水）</strong>，区分「容量不足」与「肺水肿」。</p><p><strong>⑤ 要点</strong>：顺序是<strong>临床评估 → 乳酸 → 动态参数 → 补液试验</strong>，不是「看 CVP 决定补不补」；<strong>「补了有效」才是真的有容量反应</strong>——每次补液后复评血压、尿量、乳酸与肺水，避免「越补越肿」。</p>","tables":"<table class=\"tbl\"><thead><tr><th>指标</th><th>正常/阈值</th><th>意义</th></tr></thead><tbody><tr><td>CVP</td><td>5～12 cmH₂O</td><td>右心前负荷，受 PEEP 影响</td></tr><tr><td>PAWP</td><td>6～12 mmHg</td><td>左心前负荷，>18 提示肺水肿</td></tr><tr><td>ScvO₂</td><td>>70%</td><td>氧输送与氧耗平衡</td></tr><tr><td>乳酸</td><td><2 mmol/L</td><td>组织低灌注</td></tr><tr><td>SVV/PPV</td><td>>13% 有反应</td><td>控制通气下容量反应性</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>手段</th><th>适用</th><th>局限</td></tr></thead><tbody><tr><td>CVP</td><td>基础评估</td><td>单值不可靠</td></tr><tr><td>PAC</td><td>复杂休克</td><td>有创、并发症</td></tr><tr><td>SVV/PPV</td><td>控制通气、窦性心律</td><td>自主呼吸/心律失常失效</td></tr><tr><td>PLR</td><td>自主呼吸者</td><td>需实时 CO 监测</td></tr></tbody></table>","pitfalls":["凭一次 CVP 就大量补液，忽略右心功能与 PEEP 影响。","自主呼吸病人用 SVV 判断容量，结论不可靠。","只看血压不看乳酸与尿量，组织灌注已恶化而未察觉。"],"clinical":["60 岁男性感染性休克，CVP 8、乳酸 4.5、SVV 18%：补液试验后血压升、乳酸降，继续复苏。","70 岁女性心衰合并感染，CVP 14、PAWP 22、ELWI 高：限制补液、利尿与通气支持。"],"source":"人卫《外科学》第10版","createdAt":"2026-10-01","mnemonic":"先临床加乳酸，再看动态参数；CVP 看趋势，SVV 看反应，补了有效才算有容量。"},
    "kp-surgery-icu-02": {"id":"kp-surgery-icu-02","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"呼吸支持","title":"呼吸支持：从鼻导管到无创与有创通气","order":2,"examLevel":"core","outlineRef":"","outlineRefs":[],"labIds":["bph","pao2","paco2","hco3","be","sao2"],"microbeIds":[],"oneLine":"按缺氧程度递进：鼻导管/面罩 → 高流量鼻导管 → 无创通气 → 有创通气；关键是别在无创上拖到呼吸肌疲劳。","content":"<p><strong>① 氧疗的阶梯</strong>：<strong>鼻导管（1～6 L/min，FiO₂ 约 24%～44%）</strong>、<strong>简单面罩（5～10 L/min，FiO₂ 35%～60%）</strong>、<strong>储氧面罩（FiO₂ 可达 90% 以上）</strong>、<strong>高流量鼻导管（HFNC，流量 30～60 L/min，FiO₂ 21%～100%，加温湿化）</strong>。HFNC 提供稳定氧浓度、一定 PEEP 效应与良好耐受性，是<strong>急性低氧性呼吸衰竭</strong>的重要过渡手段。</p><p><strong>② 无创通气（NPPV）</strong>：<strong>CPAP/BiPAP</strong> 的适应证——<strong>COPD 急性加重（pH ≤7.35、PaCO₂ >45 mmHg）</strong>、<strong>心源性肺水肿</strong>、<strong>免疫抑制病人的早期呼吸衰竭</strong>、术后呼吸支持、<strong>拒绝插管者</strong>的姑息支持。<strong>禁忌</strong>：意识障碍、<strong>气道保护能力差</strong>（大量分泌物、呕吐、吞咽障碍）、面部创伤/畸形、血流动力学不稳定、上消化道大出血。</p><p><strong>③ 有创通气指征</strong>：<strong>NPPV 失败或无法耐受</strong>、<strong>呼吸暂停或严重呼吸困难伴呼吸肌疲劳</strong>、<strong>需要气道保护（昏迷、误吸风险）</strong>、<strong>PaO₂/FiO₂ <150 且氧合持续恶化</strong>、<strong>需要深度镇静或手术</strong>。插管后立即设定初始参数并查血气。</p><p><strong>④ 监测指标</strong>：<strong>SpO₂ 与 PaO₂/FiO₂（P/F 比值）</strong>、<strong>PaCO₂ 与 pH</strong>、呼吸频率与潮气量、<strong>呼吸力学（平台压 Pplat <30 cmH₂O、驱动压 ≤15 cmH₂O、PEEP、顺应性）</strong>、人机同步（有无拮抗、双触发、无效触发）、<strong>ETCO₂ 波形</strong>确认插管位置。</p><p><strong>⑤ 要点</strong>：氧疗目标——一般 <strong>SpO₂ 94%～98%</strong>，<strong>COPD 88%～92%</strong>，避免长时间高浓度氧（吸收性肺不张、氧中毒）；<strong>「无创是桥，不是终点」</strong>——1～2 小时无改善（呼吸频率、pH、P/F）就该插管，拖延会增加死亡率。</p>","tables":"<table class=\"tbl\"><thead><tr><th>方式</th><th>FiO₂/流量</th><th>适用</th></tr></thead><tbody><tr><td>鼻导管</td><td>1～6 L/min</td><td>轻度低氧</td></tr><tr><td>储氧面罩</td><td>FiO₂ >90%</td><td>重度低氧急救</td></tr><tr><td>HFNC</td><td>30～60 L/min</td><td>急性低氧性呼衰</td></tr><tr><td>NPPV</td><td>CPAP/BiPAP</td><td>COPD、肺水肿</td></tr><tr><td>有创</td><td>经气管插管</td><td>NPPV 失败、需气道保护</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>情形</th><th>SpO₂ 目标</th></tr></thead><tbody><tr><td>一般危重</td><td>94%～98%</td></tr><tr><td>COPD</td><td>88%～92%</td></tr><tr><td>ARDS</td><td>88%～95%</td></tr></tbody></table>","pitfalls":["COPD 病人给高浓度氧，加重二氧化碳潴留。","无创通气拖到呼吸肌疲劳才插管，错过时机。","呕吐、意识差的病人强行无创，误吸风险高。"],"clinical":["68 岁男性 COPD 急性加重、pH 7.28、PaCO₂ 68：BiPAP 无创通气，1 小时后复查血气。","45 岁男性 ARDS、HFNC 60 L/min 下 P/F 仍 120：气管插管，肺保护性通气。"],"source":"人卫《外科学》第10版","createdAt":"2026-10-01","mnemonic":"鼻导管→面罩→HFNC→无创→有创；COPD 88～92，一般 94～98；无创是桥不是终点。"},
    "kp-surgery-icu-03": {"id":"kp-surgery-icu-03","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"心肺复苏","title":"心肺复苏：BLS 与 ACLS 的关键动作","order":4,"examLevel":"core","outlineRef":"","outlineRefs":[],"labIds":["bph","be","pao2","paco2","k"],"microbeIds":[],"oneLine":"高质量胸外按压（100～120 次/分、5～6 cm、完全回弹）是核心；VF/无脉 VT 尽早除颤，肾上腺素每 3～5 分钟 1 mg。","content":"<p><strong>① BLS 顺序</strong>：<strong>识别（无反应、无正常呼吸）→ 呼救与取 AED → 立即胸外按压</strong>。按压要点：<strong>频率 100～120 次/分、深度 5～6 cm、每次完全回弹、中断 <10 秒、按压通气比 30:2</strong>（无高级气道时）；<strong>尽早使用 AED</strong>，除颤后立即恢复按压，不做「除颤后摸脉」的停顿。</p><p><strong>② 通气与高级气道</strong>：球囊面罩给氧（30:2），<strong>气管插管后改为持续按压＋8～10 次/分通气</strong>；用 <strong>ETCO₂ 波形</strong>与波形图确认位置；<strong>避免过度通气</strong>（增加胸内压、降低静脉回流，降低生存率）。每 2 分钟（约 5 个循环）更换按压者，防止按压质量下降。</p><p><strong>③ ACLS 与心律处理</strong>：<strong>VF/无脉性 VT → 立即除颤</strong>（双相 120～200 J，单相 360 J），除颤后立即按压 2 分钟再评估；<strong>PEA/心搏停止 → 肾上腺素 1 mg 静推，每 3～5 分钟一次</strong>；<strong>难治性 VF/VT 在第二次/第三次除颤后给胺碘酮 300 mg</strong>（或利多卡因）。<strong>不要常规用碳酸氢钠、钙剂、阿托品</strong>（除特定病因）。</p><p><strong>④ 可逆病因（5H5T）</strong>：<strong>低血容量、低氧、酸中毒、低钾/高钾、低体温；张力性气胸、心包填塞、中毒、肺动脉血栓、冠脉血栓</strong>。复苏中要边按压边找病因——<strong>张力性气胸穿刺减压、填塞心包穿刺、血栓溶栓/取栓</strong>，不处理病因的按压只是延长死亡时间。</p><p><strong>⑤ 要点</strong>：<strong>按压质量 > 一切药物</strong>；除颤越早越好（每延迟 1 分钟生存率下降约 7%～10%）；<strong>监测 ETCO₂（>10 mmHg 提示按压有效）与舒张压（>20 mmHg）</strong>；ROSC 后立即进入复苏后管理（目标温度、氧合、血压）。</p>","tables":"<table class=\"tbl\"><thead><tr><th>环节</th><th>关键数值</th></tr></thead><tbody><tr><td>按压频率</td><td>100～120 次/分</td></tr><tr><td>按压深度</td><td>5～6 cm，完全回弹</td></tr><tr><td>按压中断</td><td><10 秒</td></tr><tr><td>除颤能量</td><td>双相 120～200 J</td></tr><tr><td>肾上腺素</td><td>1 mg，每 3～5 分钟</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>可逆病因</th><th>处理</th></tr></thead><tbody><tr><td>张力性气胸</td><td>针刺/胸腔闭式减压</td></tr><tr><td>心包填塞</td><td>心包穿刺引流</td></tr><tr><td>低氧/低血容量</td><td>氧合、快速补液</td></tr><tr><td>高钾/低钾</td><td>钙剂＋胰岛素葡萄糖、补钾</td></tr><tr><td>血栓</td><td>溶栓或取栓</td></tr></tbody></table>","pitfalls":["按压中断时间过长（摸脉、找药、换人），冠脉灌注骤降。","过度通气，胸内压升高、回心血量减少。","只按压不找病因，张力性气胸与填塞被漏掉。"],"clinical":["55 岁男性突发倒地、AED 提示 VF：立即除颤＋按压，2 分钟后恢复自主循环。","30 岁男性车祸后 PEA、颈静脉怒张、心音遥远：心包填塞，立即心包穿刺。"],"source":"人卫《外科学》第10版","createdAt":"2026-10-01","mnemonic":"按压 100～120、5～6 cm、中断 <10 秒；VF 先除颤、PEA 先肾上腺素；5H5T 边压边找。"},
    "kp-surgery-icu-04": {"id":"kp-surgery-icu-04","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"休克与 MODS","title":"多器官功能障碍综合征（MODS）：从 SIRS 到器官衰竭","order":6,"examLevel":"frequent","outlineRef":"","outlineRefs":[],"labIds":["bph","be","cr","bun","alt","ast","pt","aptt","plt"],"microbeIds":[],"oneLine":"感染或创伤诱发失控炎症，序贯累及肺、循环、肾、肝、脑、凝血；治疗是控制病因＋器官支持，不是「换器官」。","content":"<p><strong>① 概念</strong>：<strong>两个或两个以上器官同时或序贯发生功能障碍</strong>，发生于<strong>急性损伤（感染、创伤、休克、胰腺炎、大手术）之后</strong>，早期<strong>可逆</strong>；与慢性器官衰竭（如尿毒症、肝硬化）不同。<strong>MODS 是 ICU 死亡的首要原因</strong>。</p><p><strong>② 机制</strong>：<strong>SIRS（全身炎症反应）→ CARS（代偿性抗炎反应）→ MARS（混合拮抗反应）</strong>；核心环节包括<strong>缺血再灌注损伤、内皮与微循环障碍、微血栓形成、线粒体功能障碍（细胞「病态休眠」）、肠屏障破坏与细菌移位、神经内分泌轴失调</strong>。炎症不是「越强越好」，而是<strong>「失控」才致病</strong>。</p><p><strong>③ 器官受累顺序</strong>：<strong>肺最先</strong>（ARDS，低氧、双肺浸润）→ <strong>循环</strong>（休克、心肌抑制）→ <strong>肾</strong>（AKI，少尿、肌酐升）→ <strong>肝</strong>（黄疸、转氨酶与凝血异常）→ <strong>脑</strong>（谵妄、昏迷）→ <strong>血液</strong>（DIC，血小板降、纤维蛋白原降、D-二聚体升）→ <strong>胃肠</strong>（应激性溃疡、麻痹性肠梗阻）。</p><p><strong>④ 评分与监测</strong>：<strong>SOFA 评分</strong>（呼吸、凝血、肝、循环、神经、肾六项，各 0～4 分）——<strong>单项 ≥2 分或总分快速上升提示器官功能障碍</strong>；<strong>动态趋势比单次评分更重要</strong>；结合乳酸、尿量、血小板、胆红素、肌酐、GCS。MODS 病人需要<strong>每日 SOFA 与液体平衡复盘</strong>。</p><p><strong>⑤ 治疗原则</strong>：<strong>① 控制病因</strong>（感染灶引流、抗生素、清创、解除梗阻）是根本；<strong>② 器官支持</strong>（机械通气、血管活性药、CRRT、输血、营养）；<strong>③ 避免医源性损伤</strong>（过量液体、肾毒性药、过度镇静、VAP）；<strong>④ 早期识别与集束化治疗</strong>。<strong>没有「抗 MODS 特效药」</strong>——所有治疗都是「给器官争取恢复时间」。</p>","tables":"<table class=\"tbl\"><thead><tr><th>器官</th><th>表现</th><th>支持手段</th></tr></thead><tbody><tr><td>肺</td><td>ARDS、低氧</td><td>肺保护通气</td></tr><tr><td>循环</td><td>低血压、乳酸升</td><td>液体＋血管活性药</td></tr><tr><td>肾</td><td>少尿、肌酐升</td><td>CRRT</td></tr><tr><td>肝</td><td>黄疸、凝血差</td><td>病因治疗、支持</td></tr><tr><td>脑</td><td>谵妄、昏迷</td><td>镇静管理与病因</td></tr><tr><td>血液</td><td>DIC</td><td>成分输血</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>SOFA 项</th><th>指标</th></tr></thead><tbody><tr><td>呼吸</td><td>P/F 比值</td></tr><tr><td>凝血</td><td>血小板</td></tr><tr><td>肝</td><td>胆红素</td></tr><tr><td>循环</td><td>MAP/升压药</td></tr><tr><td>神经</td><td>GCS</td></tr><tr><td>肾</td><td>肌酐/尿量</td></tr></tbody></table>","pitfalls":["把 MODS 与慢性器官衰竭混为一谈，放弃可逆阶段的治疗。","只做器官支持不控制感染灶，器官功能持续恶化。","过量液体复苏，加重肺水肿与腹腔间隔室综合征。"],"clinical":["45 岁男性胆管结石感染性休克，术后第 3 天出现低氧、少尿、黄疸：MODS，控制感染＋CRRT＋肺保护通气。","60 岁女性重症胰腺炎第 2 周，血小板下降、D-二聚体升高：警惕 DIC，查凝血并纠正。"],"source":"人卫《外科学》第10版","createdAt":"2026-10-01","mnemonic":"两器官以上、急性可逆；肺最先、肾最常；治疗三条：控病因、撑器官、别添伤。"},
    "kp-surgery-icu-05": {"createdAt":"2026-11-09","id":"kp-surgery-icu-05","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"休克与 MODS","title":"休克的血流动力学分型与液体反应性判断","order":7,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"四型休克靠 CVP/CO/CO 指数与 SVR 区分：低血容量（CVP 低、CO 低、SVR 高）、心源性（CVP 高、CO 低、SVR 高）、分布性（CVP 低或正常、CO 高、SVR 低）、梗阻性（CVP 高、CO 低）；液体反应性用被动抬腿试验与脉压变异度判断，而非单看 CVP。","content":"<p><strong>① 四型休克的床旁组合</strong>：(1)<strong>低血容量性</strong>——失血、脱水、第三间隙丢失，<strong>CVP 低、心输出量（CO）低、外周血管阻力（SVR）代偿性升高</strong>，补液有效；(2)<strong>心源性</strong>——心梗、心肌病、严重心律失常，<strong>CVP 高、CO 低、SVR 高</strong>，补液可能加重肺水肿；(3)<strong>分布性</strong>——脓毒性、过敏性、神经源性，<strong>SVR 低、CO 早期升高或正常、CVP 可低</strong>，需去甲肾上腺素与液体复苏；(4)<strong>梗阻性</strong>——心包填塞、张力性气胸、肺栓塞，<strong>CVP 高、CO 低</strong>，需解除梗阻，补液仅作过渡。</p><p><strong>② 液体反应性</strong>：<strong>单一 CVP 不能预测补液反应</strong>（CVP 8～12 mmHg 的目标已不再作为唯一标准）。可用动态指标——<strong>被动抬腿试验（PLR）</strong>：平卧抬腿 45° 后 CO 或每搏量升高 >10% 提示有反应；<strong>脉压变异度（PPV）或每搏变异度（SVV）>13%</strong> 在窦性心律、机械通气、无自主呼吸触发时提示容量不足；<strong>下腔静脉超声</strong>变异度也可辅助。<strong>上述界值为临床常用口径，非教材原文</strong>。</p><p><strong>③ 复苏顺序</strong>：识别类型→建立通路与监测（动脉压、CVP/ScvO₂、超声）→按类型选择液体/血管活性药/解除梗阻→每 30 分钟用乳酸、尿量、毛细血管再充盈时间复评，避免“盲目灌液”。</p><p><strong>④ 床旁超声与升压药选择</strong>：不明原因的休克先做床旁超声——心包积液提示填塞、右心扩大提示肺栓塞、左室弥漫无动力提示心源性、下腔静脉塌陷提示容量不足。分布性（脓毒症）首选去甲肾上腺素维持 MAP ≥65，必要时加血管加压素；心源性在正性肌力药基础上谨慎补液。</p><p><strong>⑤ 要点</strong>：四型看 CVP、CO、SVR 组合；补液看动态反应不看单值；MAP ≥65 时去甲肾上腺素是脓毒症首选；类型不明先做床旁超声。</p>","tables":"<table class=\"tbl\"><tr><th>类型</th><th>CVP</th><th>CO</th><th>SVR</th><th>首要处理</th></tr><tr><td>低血容量性</td><td>低</td><td>低</td><td>高</td><td>快速补液/输血</td></tr><tr><td>心源性</td><td>高</td><td>低</td><td>高</td><td>正性肌力药、利尿、处理病因</td></tr><tr><td>分布性（脓毒性）</td><td>低或正常</td><td>早期高或正常</td><td>低</td><td>液体复苏 + 去甲肾上腺素</td></tr><tr><td>梗阻性</td><td>高</td><td>低</td><td>高</td><td>解除梗阻（引流/穿刺/溶栓）</td></tr></table><table class=\"tbl\"><tr><th>指标</th><th>判读</th><th>适用条件</th></tr><tr><td>被动抬腿试验</td><td>CO 或 SV 升高 >10% 提示有反应</td><td>床旁、可逆，适用范围广</td></tr><tr><td>PPV/SVV</td><td>>13% 提示容量不足</td><td>窦性心律、机械通气、无自主呼吸触发</td></tr><tr><td>下腔静脉变异度</td><td>呼吸周期内径变化明显提示有反应</td><td>超声，受右心功能影响</td></tr></table>","pitfalls":["⚠️ 用 CVP 单值决定补液会误判：CVP 受右心功能、胸腔压力与体位影响，必须结合动态指标。","⚠️ 心源性休克大量补液会加重肺水肿，先看 CVP、肺部啰音与超声。","⚠️ 梗阻性休克的关键是解除梗阻，补液与升压只是争取时间的过渡。"],"clinical":["休克分型的三件套：动脉压 + CVP/超声 + 乳酸与尿量，30 分钟内完成首次判断。","补液每次 250～500 mL 并复评，避免一次性大量灌入导致肺水肿。"],"mnemonic":"低容量低 CO、心源高 CVP、分布低 SVR、梗阻高 CVP 低 CO","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-icu-06": {"createdAt":"2026-11-09","id":"kp-surgery-icu-06","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"ICU 评分","title":"ICU 常用评分：APACHE Ⅱ、SOFA、GCS 与 RASS/CAM-ICU","order":8,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"APACHE Ⅱ 用 12 项生理指标 + 年龄 + 慢性健康评分预测病死率（>25 分提示高危）；SOFA 用于脓毒症器官功能评估（每项 0～4 分，≥2 分提示器官功能障碍）；GCS 评意识（3～15 分）；RASS 评镇静深度（目标 -2～0）；CAM-ICU 筛查谵妄。","content":"<p><strong>① APACHE Ⅱ</strong>：由 <strong>12 项急性生理指标（最差值）+ 年龄 + 慢性健康状况</strong> 组成，分值 0～71，<strong>分值越高病死风险越大</strong>（常用口径 >25 分为高危）。用于入 ICU 24 小时内评估病情严重度与群体比较，<strong>不用于单个患者的每日决策</strong>。</p><p><strong>② SOFA</strong>：评估<strong>呼吸（PaO₂/FiO₂）、凝血（血小板）、肝（胆红素）、循环（MAP/升压药）、中枢（GCS）、肾（肌酐/尿量）</strong>六项，每项 0～4 分，<strong>总分 ≥2 分提示器官功能障碍</strong>，是脓毒症诊断与病情追踪的核心工具；qSOFA 用于床旁快速筛查（意识改变、呼吸 ≥22 次/分、收缩压 ≤100 mmHg，三项中 ≥2 项阳性）。</p><p><strong>③ GCS</strong>：睁眼（1～4）+ 语言（1～5）+ 运动（1～6），<strong>3 分为最深昏迷、15 分为清醒</strong>；≤8 分提示需气道保护（插管）。<strong>RASS</strong>：从 +4（好斗）到 -5（不可唤醒），<strong>目标 -2～0</strong>（清醒安静到轻度镇静），用于滴定镇静药。<strong>CAM-ICU</strong>：四项特征（意识状态急性改变、注意力障碍、意识水平改变、思维混乱），用于机械通气患者谵妄筛查。</p><p><strong>④ 使用时机与局限</strong>：APACHE Ⅱ 取入院 24 小时最差值，用于病情严重度与群体比较，不作个体逐日决策；SOFA 逐日变化用于脓毒症识别（急性升高 ≥2 分）与疗效判断；GCS 受镇静影响，应在无镇静或记录镇静前评估；CAM-ICU 筛查谵妄前必须先定 RASS。</p><p><strong>⑤ 要点</strong>：APACHE 看群体、SOFA 看趋势、GCS 看气道、RASS 看镇静、CAM-ICU 看谵妄；评分是工具不是判决书。</p>","tables":"<table class=\"tbl\"><tr><th>评分</th><th>组成</th><th>关键界值</th><th>用途</th></tr><tr><td>APACHE Ⅱ</td><td>12 项生理 + 年龄 + 慢性健康</td><td>常用 >25 分为高危</td><td>入 ICU 24 h 病情与预后评估</td></tr><tr><td>SOFA</td><td>呼吸、凝血、肝、循环、中枢、肾六项</td><td>≥2 分提示器官功能障碍</td><td>脓毒症诊断与动态评估</td></tr><tr><td>qSOFA</td><td>意识、呼吸频率、收缩压</td><td>≥2 项阳性</td><td>床旁快速筛查</td></tr><tr><td>GCS</td><td>睁眼 + 语言 + 运动</td><td>≤8 分需气道保护</td><td>意识与神经功能</td></tr><tr><td>RASS</td><td>-5～+4</td><td>目标 -2～0</td><td>镇静深度滴定</td></tr><tr><td>CAM-ICU</td><td>四项特征</td><td>阳性即谵妄</td><td>谵妄筛查</td></tr></table><table class=\"tbl\"><tr><th>场景</th><th>推荐评分</th></tr><tr><td>脓毒症筛查</td><td>qSOFA → SOFA 确认</td></tr><tr><td>入 ICU 病情严重度</td><td>APACHE Ⅱ</td></tr><tr><td>镇静药滴定</td><td>RASS</td></tr><tr><td>谵妄筛查</td><td>CAM-ICU</td></tr></table>","pitfalls":["⚠️ APACHE Ⅱ 用入 ICU 24 小时内最差值计算，用每日最新值反复计算会失真。","⚠️ RASS 目标不是“越深越好”，-2～0 可缩短机械通气与 ICU 住院时间。","⚠️ 谵妄常被当成“年纪大、闹”，不用 CAM-ICU 筛查会漏诊并延长住院。"],"clinical":["每日查房用 SOFA + RASS + CAM-ICU 三张表，能同时追踪器官功能、镇静与谵妄。","GCS ≤8 分是插管指征之一，但需结合气道保护能力与病情趋势。"],"mnemonic":"APACHE 看预后、SOFA 看器官、GCS 看意识、RASS 看镇静、CAM 看谵妄","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-icu-07": {"createdAt":"2026-11-09","id":"kp-surgery-icu-07","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"呼吸支持","title":"机械通气参数设置与撤机：肺保护与 SAT/SBT","order":3,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"肺保护性通气：潮气量 6～8 mL/kg 理想体重、平台压 <30 cmH₂O、PEEP 5～15 cmH₂O 滴定、FiO₂ 维持 SpO₂ 88%～95%；撤机用“筛查（SAT）+ 自主呼吸试验（SBT）”两步，通过后拔管。","content":"<p><strong>① 初始参数</strong>：<strong>潮气量 6～8 mL/kg 理想体重</strong>（ARDS 用 4～6 mL/kg），<strong>平台压 ≤30 cmH₂O</strong>、<strong>驱动压（平台压 − PEEP）≤15 cmH₂O</strong> 以降低呼吸机相关肺损伤；<strong>PEEP 起始 5 cmH₂O</strong>，中重度 ARDS 需 10～15 cmH₂O 并根据氧合与血流动力学滴定；<strong>FiO₂ 从高开始逐步下调，目标 SpO₂ 88%～95%</strong>（COPD 患者 88%～92% 以防 CO₂ 潴留）；呼吸频率 12～20 次/分，吸呼比 1:1.5～2。</p><p><strong>② 通气模式</strong>：<strong>辅助/控制（A/C）</strong>用于无自主呼吸或需完全支持者；<strong>同步间歇指令（SIMV）</strong>用于撤机过渡；<strong>压力支持（PSV）</strong>用于自主呼吸存在时的撤机；<strong>CPAP/高流量</strong>用于氧合维持。人机对抗先查管道、痰堵、气胸、胃胀与疼痛，再考虑镇静。</p><p><strong>③ 撤机两步</strong>：(1)<strong>筛查（SAT，自主觉醒试验）</strong>——原发病好转、氧合稳定（PaO₂/FiO₂ >200、PEEP ≤5～8 cmH₂O）、血流动力学稳定、无持续镇静；(2)<strong>自主呼吸试验（SBT）</strong>——T 管或 PSV 5 cmH₂O 试 30～120 分钟，观察呼吸频率、SpO₂、心率、血压与主观舒适度；通过后评估气道保护能力（咳嗽力量、分泌物量）再拔管。<strong>拔管后首选经鼻高流量或无创通气预防再插管</strong>。</p><p><strong>④ 常见问题处理</strong>：人机对抗先找原因（气胸、痰栓、腹胀、触发过灵），不靠加深镇静掩盖；auto-PEEP 见于气流受限，缩短吸气时间、降频率、适当加 PEEP 对抗；氧合差可考虑肺复张、俯卧位与 PEEP 滴定；高碳酸血症增加分钟通气、减少死腔。</p><p><strong>⑤ 要点</strong>：6～8 mL/kg、Pplat ≤30、驱动压 ≤15；撤机 SAT→SBT 两步；人机对抗先找原因，别只加镇静。</p>","tables":"<table class=\"tbl\"><tr><th>参数</th><th>常用设置</th><th>目标</th></tr><tr><td>潮气量</td><td>6～8 mL/kg 理想体重（ARDS 4～6）</td><td>避免容积伤</td></tr><tr><td>平台压</td><td>≤30 cmH₂O</td><td>避免气压伤</td></tr><tr><td>驱动压</td><td>≤15 cmH₂O</td><td>降低 VILI 与病死率</td></tr><tr><td>PEEP</td><td>5～15 cmH₂O 滴定</td><td>维持肺泡开放</td></tr><tr><td>FiO₂ / SpO₂</td><td>逐步下调，SpO₂ 88%～95%</td><td>避免氧中毒；COPD 88%～92%</td></tr></table><table class=\"tbl\"><tr><th>撤机步骤</th><th>条件</th><th>失败提示</th></tr><tr><td>SAT 筛查</td><td>原发病好转、P/F >200、PEEP ≤5～8、循环稳定</td><td>躁动、心动过速、低氧</td></tr><tr><td>SBT 试验</td><td>T 管或 PSV 5 cmH₂O，30～120 分钟</td><td>呼吸频率 >35、SpO₂ <90%、心率骤升</td></tr><tr><td>拔管评估</td><td>咳嗽有力、分泌物少、无喉水肿</td><td>喘鸣、分泌物多→延迟拔管</td></tr></table>","pitfalls":["⚠️ 按实际体重给潮气量会让肥胖患者通气过度并增加肺损伤，必须用理想体重。","⚠️ COPD 患者 SpO₂ 目标 88%～92%，过高氧会加重 CO₂ 潴留。","⚠️ 撤机失败常见原因是容量负荷过重、镇痛不足、膈肌无力与痰堵，先查这四项再谈“再插管”。"],"clinical":["每日做一次 SAT/SBT 筛查，能显著缩短机械通气时间。","拔管后立即上经鼻高流量可降低再插管率，尤其高龄与心功能不全者。"],"mnemonic":"肺保护：小潮气、低平台、合适 PEEP；撤机：先 SAT、再 SBT、后拔管","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-icu-08": {"createdAt":"2026-11-09","id":"kp-surgery-icu-08","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"器官支持与内环境","title":"急性肾损伤的分期与 CRRT 指征","order":9,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"AKI 按 KDIGO 分三期：1 期肌酐升高 ≥26.5 μmol/L 或升至 1.5～1.9 倍、尿量 <0.5 mL/(kg·h) 6～12 小时；2 期 2.0～2.9 倍；3 期 ≥3 倍或 ≥353.6 μmol/L 或需肾脏替代。CRRT 指征：难治性高钾、酸中毒、肺水肿、尿毒症并发症与容量超负荷。","content":"<p><strong>① KDIGO 分期</strong>：<strong>1 期</strong>——血肌酐 48 小时内升高 ≥26.5 μmol/L（0.3 mg/dL），或 7 天内升至基线的 1.5～1.9 倍，或尿量 <0.5 mL/(kg·h) 持续 6～12 小时；<strong>2 期</strong>——肌酐 2.0～2.9 倍，或尿量 <0.5 mL/(kg·h) ≥12 小时；<strong>3 期</strong>——肌酐 ≥3 倍，或 ≥353.6 μmol/L（4.0 mg/dL），或尿量 <0.3 mL/(kg·h) ≥24 小时/无尿 ≥12 小时，或已开始肾脏替代治疗。<strong>上述数值为标准口径，但不同版本教材表述略有差异，答题以所用教材为准</strong>。</p><p><strong>② 分类与鉴别</strong>：<strong>肾前性</strong>（低灌注：失血、脱水、心衰、脓毒症早期）——补液后尿量恢复，尿钠低、尿比重高；<strong>肾性</strong>（急性肾小管坏死、间质性肾炎、肾小球肾炎、造影剂）——尿钠高、泥棕色管型；<strong>肾后性</strong>（梗阻：结石、肿瘤、前列腺、导尿受阻）——超声见肾积水，先解除梗阻。补液试验与利尿剂反应可辅助区分肾前性与肾性。</p><p><strong>③ CRRT 指征（AEIOU 记忆）</strong>：<strong>A</strong>cidosis（难治性代谢性酸中毒 pH <7.2）、<strong>E</strong>lectrolyte（难治性高钾 >6.5 mmol/L 或伴心律失常）、<strong>I</strong>ntoxication（可透析毒物）、<strong>O</strong>verload（容量超负荷致肺水肿且利尿无效）、<strong>U</strong>remia（尿毒症性脑病、心包炎、出血）。<strong>CRRT 优于间歇血透的情形：血流动力学不稳定、需要持续容量控制与清除炎症介质</strong>。</p><p><strong>④ 启动时机与剂量</strong>：除 AEIOU 外，液体过负荷、难以纠正的容量失衡、脓毒症炎症介质清除与体温控制也可启动 CRRT；剂量一般 20～25 ml/(kg·h)（脓毒症可上调），抗凝选枸橼酸或肝素，监测滤器寿命与电解质；不为「清肌酐」而过早透析。</p><p><strong>⑤ 要点</strong>：KDIGO 1-2-3 期、AEIOU 记指征；肾前性补液试验；CRRT 看液体与内环境，不单看肌酐。</p>","tables":"<table class=\"tbl\"><tr><th>分期</th><th>肌酐标准</th><th>尿量标准</th></tr><tr><td>1 期</td><td>48 h 内升高 ≥26.5 μmol/L，或 1.5～1.9 倍</td><td><0.5 mL/(kg·h) 6～12 h</td></tr><tr><td>2 期</td><td>2.0～2.9 倍</td><td><0.5 mL/(kg·h) ≥12 h</td></tr><tr><td>3 期</td><td>≥3 倍，或 ≥353.6 μmol/L，或已行替代治疗</td><td><0.3 mL/(kg·h) ≥24 h 或无尿 ≥12 h</td></tr></table><table class=\"tbl\"><tr><th>类型</th><th>线索</th><th>处理</th></tr><tr><td>肾前性</td><td>低血压、脱水、尿钠低、尿比重高</td><td>补液、改善灌注，慎用肾毒药</td></tr><tr><td>肾性</td><td>尿钠高、泥棕色管型、用药/造影史</td><td>停肾毒药、支持治疗、必要时 CRRT</td></tr><tr><td>肾后性</td><td>少尿、肾积水、排尿困难</td><td>导尿/解除梗阻</td></tr></table>","pitfalls":["⚠️ 少尿不等于肾前性，未排除梗阻就大量补液会致肺水肿；先做泌尿系超声。","⚠️ 用血清肌酐判断早期 AKI 会延迟，因为肌酐升高滞后 24～48 小时，尿量与 NGAL 更早。","⚠️ CRRT 不是“越早越好”，指征是 AEIOU，无指征的预防性上机增加出血与感染风险。"],"clinical":["AKI 处理顺序：查容量与血压 → 排除梗阻（超声）→ 停肾毒药（NSAIDs、氨基糖苷、造影剂）→ 纠电解质与酸碱 → 按 AEIOU 决定 CRRT。","脓毒症 AKI 首选 CRRT，因其血流动力学耐受性好并可精细控制容量。"],"mnemonic":"AKI 三期看肌酐与尿量；CRRT 指征 AEIOU","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-icu-09": {"createdAt":"2026-11-09","id":"kp-surgery-icu-09","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"器官支持与内环境","title":"镇痛镇静与谵妄：RASS 目标与 ABCDEF bundle","order":10,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"镇痛优先于镇静（analgosedation），镇静目标 RASS -2～0；每日唤醒与自主呼吸试验是关键；谵妄用 CAM-ICU 筛查，非药物措施（ABCDEF bundle）优先于抗精神病药。","content":"<p><strong>① 镇痛优先</strong>：ICU 患者的不适多来自疼痛、气管插管、引流管与体位，<strong>先镇痛后镇静</strong>可减少镇静药用量与机械通气时间。首选<strong>阿片类（芬太尼、瑞芬太尼、吗啡）</strong>，瑞芬太尼半衰期短、适合需频繁唤醒者；注意呼吸抑制、肠麻痹与阿片耐受。</p><p><strong>② 镇静药物</strong>：<strong>丙泊酚</strong>——起效快、可滴定，适合短期镇静与每日唤醒，注意低血压与丙泊酚输注综合征（>4 mg/(kg·h) 长时间输注、酸中毒、横纹肌溶解）；<strong>右美托咪定</strong>——α₂ 激动剂，产生“可唤醒的镇静”，适合拔管前与谵妄高危者，注意心动过缓与低血压；<strong>咪达唑仑</strong>——易蓄积、增加谵妄风险，不作首选。</p><p><strong>③ ABCDEF bundle</strong>：<strong>A</strong>ssess/treat pain（评估与处理疼痛）、<strong>B</strong>oth SAT and SBT（每日唤醒 + 自主呼吸试验）、<strong>C</strong>hoice of sedation（选择合适镇静药，优先非苯二氮䓬）、<strong>D</strong>elirium monitoring（CAM-ICU 筛查）、<strong>E</strong>arly mobility（早期活动）、<strong>F</strong>amily engagement（家属参与）。研究显示可降低谵妄、缩短机械通气与住院时间。<strong>谵妄的一线处理是非药物措施（纠正诱因、早期活动、睡眠管理、减少约束），抗精神病药仅用于躁动危及安全时短期使用</strong>。</p><p><strong>④ 谵妄的识别与处理</strong>：CAM-ICU 阳性即诊断，<strong>低活动型最易漏诊</strong>；诱因包括感染、缺氧、电解质紊乱、苯二氮卓类、疼痛、约束与睡眠剥夺；非药物措施（定向力沟通、家属陪伴、睡眠改善、早期活动、助听器/眼镜）优先，药物尽量避开苯二氮卓类，可用右美托咪定。</p><p><strong>⑤ 要点</strong>：先镇痛后镇静、RASS −2～0、每日唤醒、CAM-ICU 筛查；低活动型谵妄最易漏。</p>","tables":"<table class=\"tbl\"><tr><th>药物</th><th>特点</th><th>注意</th></tr><tr><td>芬太尼/瑞芬太尼</td><td>镇痛主力，瑞芬半衰期短</td><td>呼吸抑制、肠麻痹、耐受</td></tr><tr><td>丙泊酚</td><td>起效快、易滴定</td><td>低血压、丙泊酚输注综合征</td></tr><tr><td>右美托咪定</td><td>可唤醒镇静，适合拔管前</td><td>心动过缓、低血压</td></tr><tr><td>咪达唑仑</td><td>抗焦虑与遗忘</td><td>蓄积、增加谵妄，不作首选</td></tr></table><table class=\"tbl\"><tr><th>ABCDEF</th><th>内容</th></tr><tr><td>A</td><td>评估与处理疼痛</td></tr><tr><td>B</td><td>每日唤醒（SAT）+ 自主呼吸试验（SBT）</td></tr><tr><td>C</td><td>选择合适的镇静药（优先非苯二氮䓬）</td></tr><tr><td>D</td><td>谵妄监测（CAM-ICU）</td></tr><tr><td>E</td><td>早期活动</td></tr><tr><td>F</td><td>家属参与</td></tr></table>","pitfalls":["⚠️ 把谵妄当成“不配合”而加深镇静，会形成恶性循环，延长机械通气。","⚠️ 丙泊酚长时间大剂量输注需警惕丙泊酚输注综合征（酸中毒、心律失常、横纹肌溶解）。","⚠️ 苯二氮䓬类在 ICU 是谵妄的独立危险因素，能不用就不用。"],"clinical":["每日唤醒前先确认镇痛充分，否则唤醒会诱发躁动与自行拔管。","谵妄处理先查诱因：缺氧、感染、电解质紊乱、尿潴留、疼痛、药物、睡眠剥夺。"],"mnemonic":"先镇痛、后镇静；目标 RASS -2～0；ABCDEF 六件事","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-icu-10": {"createdAt":"2026-11-09","id":"kp-surgery-icu-10","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"器官支持与内环境","title":"重症营养、血糖管理与应激性溃疡预防","order":11,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"重症营养：24～48 小时内启动早期肠内营养，目标 25～30 kcal/(kg·d)、蛋白 1.2～2.0 g/(kg·d)；血糖控制目标 7.8～10.0 mmol/L；有高危因素者用质子泵抑制剂或 H₂ 受体拮抗剂预防应激性溃疡。","content":"<p><strong>① 营养</strong>：<strong>早期肠内营养（24～48 小时内）</strong>可维护肠黏膜屏障、减少感染；若肠内禁忌（肠梗阻、休克未稳定、消化道大出血）则用肠外营养。<strong>能量目标 25～30 kcal/(kg·d)、蛋白质 1.2～2.0 g/(kg·d)（烧伤、创伤可更高）</strong>；<strong>上述数值为常用推荐，非教材原文，具体按指南与患者耐受调整</strong>。监测<strong>再喂养综合征</strong>（低磷、低钾、低镁），高危者（长期饥饿、低 BMI）从低热量起始并补磷。</p><p><strong>② 血糖</strong>：重症患者应激性高血糖常见，<strong>目标 7.8～10.0 mmol/L</strong>（避免 <6.1 mmol/L 的严格目标，因低血糖风险高）；首选<strong>胰岛素静脉泵入</strong>并每 1～2 小时监测，稳定后延长间隔；避免血糖剧烈波动。</p><p><strong>③ 应激性溃疡预防</strong>：高危因素——<strong>机械通气 >48 小时、凝血障碍、休克、既往消化道出血、大剂量激素、颅脑损伤</strong>。预防用<strong>质子泵抑制剂（泮托拉唑、奥美拉唑）或 H₂ 受体拮抗剂</strong>，<strong>肠内营养本身即有保护作用</strong>。风险为<strong>艰难梭菌感染与医院获得性肺炎</strong>，低危者不必常规使用。</p><p><strong>④ 喂养不耐受与再喂养</strong>：胃残余量 <500 ml 可继续喂养，腹胀腹泻时减量并加促动力药；长期饥饿者启动营养要慢，警惕<strong>再喂养综合征（低磷、低钾、低镁）</strong>，先补磷并每 6～12 小时复查电解质。</p><p><strong>⑤ 要点</strong>：24～48 h 启动肠内、25～30 kcal/kg；血糖 7.8～10.0；溃疡预防看高危；再喂养先补磷。</p>","tables":"<table class=\"tbl\"><tr><th>项目</th><th>目标/做法</th><th>注意</th></tr><tr><td>启动时机</td><td>24～48 h 内早期肠内营养</td><td>肠梗阻、休克未稳定、大出血时暂缓</td></tr><tr><td>能量</td><td>25～30 kcal/(kg·d)（非教材原文）</td><td>避免过度喂养</td></tr><tr><td>蛋白质</td><td>1.2～2.0 g/(kg·d)（非教材原文）</td><td>烧伤、创伤可增加</td></tr><tr><td>血糖</td><td>7.8～10.0 mmol/L</td><td>避免 <6.1 的严格目标</td></tr><tr><td>应激性溃疡预防</td><td>PPI 或 H₂RA</td><td>仅高危者，警惕艰难梭菌与肺炎</td></tr></table><table class=\"tbl\"><tr><th>应激性溃疡高危</th><th>说明</th></tr><tr><td>机械通气 >48 h</td><td>常见指征</td></tr><tr><td>凝血障碍/抗凝</td><td>出血风险高</td></tr><tr><td>休克、大剂量激素</td><td>黏膜灌注不足</td></tr><tr><td>颅脑损伤</td><td>应激反应强</td></tr></table>","pitfalls":["⚠️ 重症患者“营养越足越好”是错的，过度喂养增加 CO₂ 产生与肝功能负担。","⚠️ 严格血糖目标（<6.1 mmol/L）会显著增加低血糖与死亡风险，不推荐。","⚠️ 低危患者常规用 PPI 预防应激性溃疡会增加艰难梭菌感染，应只用于高危者。"],"clinical":["肠内营养从小剂量（10～20 mL/h）开始，按耐受度每 4～6 小时递增并监测胃残余量。","长期饥饿患者启动营养前查磷、钾、镁，预防再喂养综合征。"],"mnemonic":"早肠内、能量 25～30、蛋白 1.2～2、血糖 7.8～10、溃疡预防只给高危","source":"人卫《外科学》第10版","rawAnchor":"","figs":[]},
    "kp-surgery-icu-11": {"createdAt":"2026-12-09","id":"kp-surgery-icu-11","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"心肺复苏","title":"复苏后治疗：目标温度管理、氧合血压与神经预后","order":5,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"ROSC 后 32～36℃ 目标温度 24 小时、避免高氧与低血压；神经预后评估至少等到 72 小时，不早期下结论。","content":"<p><strong>① 目标温度管理（TTM）</strong>：院外心脏骤停 ROSC 后仍昏迷者，<strong>32～36℃ 维持至少 24 小时</strong>（物理降温、血管内降温、避免寒战），随后缓慢复温（≤0.5℃/h）。机制是降低脑代谢、减轻再灌注损伤与兴奋性毒性；<strong>避免体温 >37.5℃</strong>（发热加重脑损伤）。</p><p><strong>② 血流动力学与氧合目标</strong>：<strong>MAP ≥65 mmHg、SBP ≥90 mmHg</strong>；<strong>避免高氧</strong>——SpO₂ <strong>94%～98%</strong>，PaO₂ 不要长期 >300 mmHg（高氧增加氧化应激与死亡率）；<strong>PaCO₂ 维持 35～45 mmHg</strong>（避免过度通气致脑血管收缩）；Hb 维持 >70～80 g/L；纠正低血糖与电解质紊乱。</p><p><strong>③ 器官支持与并发症</strong>：<strong>AKI → CRRT</strong>；<strong>ARDS → 肺保护性通气</strong>；<strong>癫痫 → 脑电监测＋抗癫痫药</strong>（非惊厥性癫痫常见，需 EEG）；<strong>谵妄与躁动 → 目标导向镇静</strong>；<strong>心肌功能障碍 → 正性肌力药</strong>（复苏后心肌顿抑可逆）；<strong>避免常规预防性抗生素与激素</strong>（无证据）。</p><p><strong>④ 神经预后评估</strong>：<strong>至少 72 小时后</strong>、在<strong>无镇静、无肌松、体温正常</strong>条件下评估——<strong>瞳孔对光反射与角膜反射消失、SSEP N20 缺失、脑电低电压/爆发抑制、NSE 显著升高、CT/MRI 弥漫缺氧性改变</strong>。任何单一指标都不足以下结论，需<strong>多模态联合</strong>；<strong>不要在心停后 24 小时就判定「脑死亡」或放弃</strong>。</p><p><strong>⑤ 要点</strong>：复苏后治疗的三根支柱是<strong>温度、氧合血压、神经评估时机</strong>；<strong>TTM＋避免高氧＋避免低血压</strong>是目前证据最确的三件事；预后判断宜晚不宜早，避免因早期误判而撤除支持。</p>","tables":"<table class=\"tbl\"><thead><tr><th>目标</th><th>数值</th></tr></thead><tbody><tr><td>目标温度</td><td>32～36℃，≥24 h</td></tr><tr><td>SpO₂</td><td>94%～98%，避免高氧</td></tr><tr><td>PaCO₂</td><td>35～45 mmHg</td></tr><tr><td>MAP</td><td>≥65 mmHg</td></tr><tr><td>预后评估时机</td><td>≥72 h，多模态</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>评估手段</th><th>不良预后提示</th></tr></thead><tbody><tr><td>瞳孔/角膜反射</td><td>72 h 后消失</td></tr><tr><td>SSEP N20</td><td>双侧缺失</td></tr><tr><td>脑电</td><td>低电压、爆发抑制</td></tr><tr><td>NSE</td><td>显著升高</td></tr><tr><td>影像</td><td>弥漫缺氧性改变</td></tr></tbody></table>","pitfalls":["ROSC 后给高浓度氧「保险」，反而增加氧化损伤。","24 小时内就判定预后不良并撤除支持。","发热不处理，加重脑损伤。"],"clinical":["50 岁男性院外心停 ROSC 后昏迷：TTM 33℃、FiO₂ 调至 SpO₂ 96%、MAP 70。","60 岁女性复苏后 72 小时瞳孔反射消失、SSEP N20 缺失、脑电低电压：多模态提示不良预后。"],"mnemonic":"32～36℃、24 小时；SpO₂ 94～98 别高氧；MAP 65；预后等 72 小时、看多模态。","source":"人卫《外科学》第10版 第十七章 重症监测治疗及复苏","rawAnchor":"","figs":[]},
    "kp-surgery-icu-12": {"createdAt":"2026-12-09","id":"kp-surgery-icu-12","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"器官支持与内环境","title":"危重病人的水电解质与酸碱紊乱：纠正速度比「纠到正常」更重要","order":12,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"低钠纠正 ≤8～10 mmol/L/24 h 防脱髓鞘，高钠 ≤10 mmol/L/24 h 防脑水肿；代酸看 AG，代碱补氯补钾。","content":"<p><strong>① 低钠血症</strong>：常见于 <strong>SIADH、利尿剂、心衰/肝硬化（稀释性）、肾上腺皮质功能不全</strong>。判断靠<strong>血浆渗透压、尿钠、尿渗透压、容量状态</strong>；<strong>有症状（抽搐、意识改变）用 3% 高渗盐水</strong>，目标<strong>纠正速度 ≤8～10 mmol/L/24 h</strong>，过快可致<strong>渗透性脱髓鞘综合征</strong>；无症状者限液为主。</p><p><strong>② 高钠血症</strong>：多见于<strong>脱水、尿崩症、大量高渗液</strong>；<strong>纠正速度 ≤10 mmol/L/24 h</strong>，过快致<strong>脑水肿、抽搐</strong>；计算自由水缺失，用低渗液（5% 葡萄糖或 0.45% 盐水）补充，同时处理病因（垂体后叶素用于尿崩）。</p><p><strong>③ 钾与钙镁</strong>：<strong>低钾</strong>——补钾（口服/静脉，速度 ≤10～20 mmol/h，需中心静脉），<strong>同时补镁</strong>（低镁致难治性低钾）；<strong>高钾</strong>——<strong>10% 葡萄糖酸钙稳定心肌</strong>、<strong>胰岛素＋葡萄糖促转移</strong>、β₂ 激动剂、<strong>透析（最有效）</strong>、停含钾药物；<strong>低钙</strong>（搐搦、QT 延长）静脉补钙；<strong>低镁</strong>与低钾、心律失常相关。</p><p><strong>④ 酸碱失衡</strong>：<strong>代酸</strong>——先算<strong>阴离子间隙（AG = Na⁺ − Cl⁻ − HCO₃⁻，正常 8～12）</strong>，AG 增高见于<strong>乳酸酸中毒、酮症、尿毒症、中毒</strong>；<strong>碳酸氢钠仅用于 pH <7.1 或合并高钾/特定中毒</strong>，不常规用；<strong>代碱</strong>——<strong>补氯（生理盐水）＋补钾</strong>，注意利尿剂与胃液丢失；<strong>呼吸性酸/碱</strong>——看通气，调整呼吸机参数与镇痛镇静。</p><p><strong>⑤ 要点</strong>：<strong>先看 AG 再看代偿公式</strong>（是否「混合性」）；<strong>纠正速度 > 绝对值</strong>——钠、渗透压、pH 都要缓慢纠正；<strong>每 4～6 小时复查血气与电解质</strong>；<strong>尿量、液体平衡与体重</strong>是判断容量与稀释性低钠的关键。</p>","tables":"<table class=\"tbl\"><thead><tr><th>紊乱</th><th>纠正上限</th><th>过快后果</th></tr></thead><tbody><tr><td>低钠</td><td>≤8～10 mmol/L/24 h</td><td>渗透性脱髓鞘</td></tr><tr><td>高钠</td><td>≤10 mmol/L/24 h</td><td>脑水肿、抽搐</td></tr><tr><td>低钾</td><td>≤10～20 mmol/h</td><td>心律失常</td></tr><tr><td>pH 纠正</td><td>缓慢，pH<7.1 才补碱</td><td>低钾、反常性酸中毒</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>类型</th><th>关键</th><th>处理</th></tr></thead><tbody><tr><td>AG 增高型代酸</td><td>乳酸、酮体、尿毒症</td><td>纠因、CRRT</td></tr><tr><td>AG 正常型代酸</td><td>腹泻、RTA、盐水过多</td><td>补碱、纠因</td></tr><tr><td>代碱</td><td>低氯、低钾</td><td>生理盐水＋补钾</td></tr><tr><td>呼酸/呼碱</td><td>通气不足/过度</td><td>调呼吸机</td></tr></tbody></table>","pitfalls":["低钠一次补太快，出现渗透性脱髓鞘。","高钾只降血清钾不查病因（肾衰、酸中毒、药物）。","代酸一律补碱，忽略病因与 pH 指征。"],"clinical":["70 岁女性术后低钠 118 mmol/L、抽搐：3% 盐水，目标 24 小时升 ≤10 mmol/L。","55 岁男性尿毒症、K⁺ 6.8、心电图 T 波高尖：钙剂＋胰岛素葡萄糖，急诊透析。"],"mnemonic":"钠慢补（低 8～10、高 10）、钾看心电图、酸看 AG；纠正速度比纠到正常更要紧。","source":"人卫《外科学》第10版 第十七章 重症监测治疗及复苏","rawAnchor":"","figs":[]},
    "kp-surgery-icu-13": {"createdAt":"2026-12-09","id":"kp-surgery-icu-13","course":"surgery","chapter":"第十七章 重症监测治疗及复苏","section":"感染控制","title":"ICU 感染控制：VAP、CRBSI 与 CAUTI 的预防集束","order":13,"examLevel":"core","outlineRef":"","outlineRefs":[],"oneLine":"ICU 感染八成与装置相关；VAP 抬床头、口腔护理、每日镇静中断，导管「每日一问还需不需要」。","content":"<p><strong>① 呼吸机相关性肺炎（VAP）</strong>：<strong>气管插管 48 小时后新发生的肺炎</strong>，机制是<strong>误吸、口咽部细菌定植、仰卧位、镇静过深、气管导管生物膜</strong>；病原以<strong>革兰阴性杆菌（铜绿假单胞菌、鲍曼不动杆菌、肺炎克雷伯菌）</strong>与 MRSA 为主。诊断：新发浸润影＋发热/白细胞升＋脓性分泌物＋氧合下降。</p><p><strong>② VAP 预防集束</strong>：<strong>床头抬高 30°～45°</strong>、<strong>每日口腔护理（氯己定）</strong>、<strong>每日镇静中断与自主呼吸试验（SAT/SBT）</strong>、<strong>声门下分泌物吸引</strong>、<strong>避免不必要的管路更换</strong>、<strong>尽早脱机拔管</strong>、<strong>严格手卫生</strong>。这些「小事」比升级抗生素更能降低 VAP。</p><p><strong>③ 导管相关血流感染（CRBSI）</strong>：<strong>中心静脉导管留置 >48 小时</strong>、穿刺点红肿、不明原因发热或脓毒症；预防——<strong>最大无菌屏障、2% 氯己定皮肤消毒、每日评估留置必要性、尽早拔管</strong>；<strong>不常规更换导管</strong>（增加感染与并发症）；怀疑 CRBSI 时<strong>成对血培养（外周＋导管）</strong>。</p><p><strong>④ 导管相关尿路感染（CAUTI）</strong>：<strong>导尿管留置 >48 小时</strong>；预防——<strong>严格留置指征、闭式引流、避免冲洗、尽早拔除</strong>；<strong>无症状菌尿一般不需治疗</strong>（除妊娠、泌尿手术前）。</p><p><strong>⑤ 多重耐药与抗菌药物管理</strong>：<strong>接触隔离、手卫生、环境清洁、器械专用</strong>；<strong>抗菌药物管理（ stewardship）</strong>——按培养与药敏降阶梯、控制疗程（VAP 一般 7 天）、避免「发热就升级」。<strong>ICU 的感染控制 80% 靠「管好管子」，20% 靠抗生素</strong>。</p>","tables":"<table class=\"tbl\"><thead><tr><th>感染</th><th>定义</th><th>预防要点</th></tr></thead><tbody><tr><td>VAP</td><td>插管 48 h 后肺炎</td><td>抬床头、口腔护理、SAT/SBT</td></tr><tr><td>CRBSI</td><td>导管 >48 h 血流感染</td><td>无菌屏障、氯己定、尽早拔管</td></tr><tr><td>CAUTI</td><td>导尿管 >48 h 尿路感染</td><td>严格指征、闭式引流、早拔</td></tr></tbody></table><table class=\"tbl\"><thead><tr><th>措施</th><th>作用</th></tr></thead><tbody><tr><td>手卫生</td><td>阻断交叉传播</td></tr><tr><td>接触隔离</td><td>多重耐药菌</td></tr><tr><td>每日评估管路</td><td>减少不必要留置</td></tr><tr><td>抗菌药物管理</td><td>降阶梯、控疗程</td></tr></tbody></table>","pitfalls":["VAP 只升级抗生素，不做抬床头与口腔护理。","无症状菌尿一律用抗生素，促成耐药。","定期「预防性更换」中心静脉导管，反而增加感染。"],"clinical":["65 岁男性插管第 5 天发热、脓性痰、右下肺新浸润：VAP，取痰培养并经验性用药，强化集束。","50 岁女性中心静脉留置 7 天、穿刺点红肿、寒战：怀疑 CRBSI，成对血培养并拔管。"],"mnemonic":"VAP 抬床头、口腔护理、每日停镇静；CRBSI 无菌＋氯己定；CAUTI 早拔管；无症状菌尿不治。","source":"人卫《外科学》第10版 第十七章 重症监测治疗及复苏","rawAnchor":"","figs":[]}
  };
  Object.keys(K).forEach(function(id){ if(DATA.kp[id]) Object.assign(DATA.kp[id],K[id]); else DATA.kp[id]=K[id]; });
  console.log('[kp-surgery-icu-ext] 全量 '+Object.keys(K).length+' 条（五段式统一）');
  try{ if(location.hash.indexOf('#/kp/')===0||location.hash.indexOf('#/course/')===0) setTimeout(function(){window.dispatchEvent(new Event('hashchange'));},0);}catch(e){}
})();

;
