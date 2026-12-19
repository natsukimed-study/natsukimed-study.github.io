/* 寄生虫库 p1：线虫 10 种 */
(function(){
/* 寄生虫库 p1：线虫 9 种（蛔虫由主库内置对象提供，本批不再重复） */
  if(!window.mergeParasiteBatch){
    window.mergeParasiteBatch=function(batch, items){
      if(typeof DATA==='undefined'||!DATA.parasites){ console.warn('[parasites] DATA.parasites 未就绪，批次 '+batch+' 未合并'); return {added:0,skipped:0}; }
      var added=0, skipped=0;
      Object.keys(items).forEach(function(id){
        if(DATA.parasites[id]){ console.warn('[parasites] 冲突，保留先加载者：'+id); skipped++; return; }
        DATA.parasites[id]=items[id]; added++;
      });
      console.info('[parasites] 批次 '+batch+'：新增 '+added+'，跳过 '+skipped);
      return {added:added,skipped:skipped};
    };
  }
  var items={
  "trichuris-trichiura": {
    "id": "trichuris-trichiura",
    "name": "毛首鞭形线虫",
    "commonName": "鞭虫",
    "en": "Trichuris trichiura",
    "aliases": [
      "鞭虫",
      "whipworm"
    ],
    "category": "线虫",
    "subcategory": "肠道线虫",
    "hostType": "土源性",
    "morphology": "成虫形似鞭子，前端细长（约占体长3/5），后端粗壮；雌虫长35~50mm，尾端钝圆；雄虫长30~45mm，尾端卷曲，交合刺1根。",
    "eggMorphology": "虫卵呈腰鼓形（长椭圆形），两端有透明盖塞，壳厚，内含1个未分裂卵细胞；粪中常见。",
    "lifeCycle": "成虫寄生于盲肠和结肠；虫卵随粪便排出，在温暖潮湿土壤中发育为感染性虫卵；人误食后，幼虫在小肠孵出，钻入肠上皮，移行至盲肠、结肠发育为成虫。无中间宿主。",
    "infectiveStage": "感染性虫卵",
    "infectionRoute": "经口（误食感染性虫卵）",
    "site": "盲肠、结肠（成虫）",
    "definitiveHost": "人",
    "intermediateHost": [],
    "reservoirHost": "人",
    "paratenicHost": "无",
    "pathogenesis": "成虫前端钻入肠黏膜，机械损伤及分泌物刺激引起肠黏膜炎症；重度感染可致慢性腹泻、缺铁性贫血和直肠脱垂。",
    "clinicalFeatures": [
      "轻度感染多无症状",
      "中度：腹痛、腹泻、黏液便",
      "重度：缺铁性贫血、营养不良、儿童直肠脱垂"
    ],
    "ectopic": [
      "阑尾（偶见，待核）"
    ],
    "diagnosis": [
      "粪便直接涂片或饱和盐水漂浮法查虫卵（首选）",
      "Kato-Katz厚涂片法用于定量和重度感染评估",
      "结肠镜偶见成虫"
    ],
    "labFindings": "粪检可见腰鼓形虫卵；重度感染可有小细胞低色素性贫血、嗜酸性粒细胞升高。",
    "drugs": [
      "阿苯达唑（首选）",
      "甲苯咪唑"
    ],
    "prevention": [
      "粪便无害化处理，不随地排便",
      "饭前便后洗手，不食未洗净蔬果",
      "重度流行区集体驱虫",
      "改善饮水与环境卫生"
    ],
    "epidemiology": "土源性线虫，热带和亚热带多见，儿童感染率高；虫卵在温暖潮湿土壤中发育。",
    "resistance": "虫卵在阴湿土壤中可存活数月；对干燥和高温敏感；一般消毒剂作用有限。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch6-s02-01",
      "kp-parasitology-ch6-s02-02",
      "kp-parasitology-ch6-s02-03",
      "kp-parasitology-ch6-s02-04"
    ],
    "tags": [
      "土源性",
      "经口",
      "感染性虫卵",
      "贫血",
      "直肠脱垂"
    ],
    "mnemonic": "鞭虫前细后粗像鞭子，虫卵腰鼓两端塞；感染性虫卵经口入，重度感染可脱肛。",
    "source": "人体寄生虫学（第10版）第十五章 线虫",
    "lifeCycleRows": [
      {
        "stage": "虫卵排出",
        "host": "人（终宿主）",
        "site": "盲肠/结肠→粪便",
        "infective": "虫卵（非感染期）"
      },
      {
        "stage": "外界发育",
        "host": "土壤",
        "site": "土壤",
        "infective": "感染性虫卵（感染期）"
      },
      {
        "stage": "经口侵入",
        "host": "人",
        "site": "口→小肠",
        "infective": "感染性虫卵"
      },
      {
        "stage": "幼虫移行",
        "host": "人",
        "site": "小肠→盲肠/结肠",
        "infective": "幼虫"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "盲肠、结肠",
        "infective": "成虫（致病阶段）"
      }
    ]
  },
  "enterobius-vermicularis": {
    "id": "enterobius-vermicularis",
    "name": "蠕形住肠线虫",
    "commonName": "蛲虫",
    "en": "Enterobius vermicularis",
    "aliases": [
      "蛲虫",
      "pinworm"
    ],
    "category": "线虫",
    "subcategory": "肠道线虫",
    "hostType": "土源性",
    "morphology": "成虫细小，乳白色；雌虫长8~13mm，尾端尖细；雄虫长2~5mm，尾端卷曲，交合刺1根。",
    "eggMorphology": "虫卵不对称椭圆形，一侧扁平、一侧隆起，壳厚，内含已发育幼虫。",
    "lifeCycle": "成虫寄生于盲肠、结肠和回肠末端；雌虫夜间爬出肛门，在肛周皮肤产卵；虫卵经口或吸入后吞入，在小肠孵出，幼虫移行至盲肠发育为成虫。无中间宿主。",
    "infectiveStage": "感染性虫卵",
    "infectionRoute": "经口（吞入感染性虫卵；也可吸入后吞入）",
    "site": "盲肠、结肠、回肠末端",
    "definitiveHost": "人",
    "intermediateHost": [],
    "reservoirHost": "人",
    "paratenicHost": "无",
    "pathogenesis": "雌虫夜间肛周产卵引起局部瘙痒；虫体机械刺激和分泌物可致肠黏膜炎症；虫体可异位侵入阑尾、阴道等。",
    "clinicalFeatures": [
      "肛周及会阴瘙痒，夜间加重",
      "睡眠不安、夜惊、磨牙",
      "轻度腹痛、食欲减退",
      "女性外阴炎、阴道炎"
    ],
    "ectopic": [
      "阑尾",
      "阴道",
      "腹膜"
    ],
    "diagnosis": [
      "透明胶带法（肛拭）查虫卵（首选）",
      "夜间肛周检虫",
      "粪便涂片检出率低，不作为首选"
    ],
    "labFindings": "肛拭胶带镜检可见虫卵；粪检虫卵阳性率低；外周血嗜酸性粒细胞多正常或轻度升高。",
    "drugs": [
      "阿苯达唑（首选）",
      "甲苯咪唑",
      "全家同治，2周后重复1次"
    ],
    "prevention": [
      "勤洗手、剪短指甲，不咬手指",
      "勤换内衣裤、床单，日光暴晒",
      "全家同时治疗",
      "托幼机构加强卫生管理"
    ],
    "epidemiology": "儿童和托幼机构多见，家庭内传播；虫卵在外界抵抗力较强。",
    "resistance": "虫卵在阴湿环境中可存活2~3周；对干燥、高温敏感。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch6-s03-01",
      "kp-parasitology-ch6-s03-02",
      "kp-parasitology-ch6-s03-03",
      "kp-parasitology-ch6-s03-04"
    ],
    "tags": [
      "土源性",
      "经口",
      "肛周瘙痒",
      "透明胶带法",
      "全家同治"
    ],
    "mnemonic": "蛲虫细小夜间产卵，肛周瘙痒睡不安；透明胶带肛拭查，全家同治防再燃。",
    "source": "人体寄生虫学（第10版）第十五章 线虫",
    "lifeCycleRows": [
      {
        "stage": "虫卵排出",
        "host": "人（终宿主）",
        "site": "肛周皮肤",
        "infective": "虫卵（非感染期）"
      },
      {
        "stage": "外界发育",
        "host": "肛周/衣物",
        "site": "肛周皮肤",
        "infective": "感染性虫卵（感染期）"
      },
      {
        "stage": "经口侵入",
        "host": "人",
        "site": "口→小肠",
        "infective": "感染性虫卵"
      },
      {
        "stage": "幼虫移行",
        "host": "人",
        "site": "小肠→盲肠",
        "infective": "幼虫"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "盲肠、结肠",
        "infective": "成虫（致病阶段）"
      }
    ]
  },
  "ancylostoma-duodenale": {
    "id": "ancylostoma-duodenale",
    "name": "十二指肠钩口线虫",
    "commonName": "十二指肠钩虫",
    "en": "Ancylostoma duodenale",
    "aliases": [
      "十二指肠钩虫",
      "Old World hookworm"
    ],
    "category": "线虫",
    "subcategory": "肠道线虫",
    "hostType": "土源性",
    "morphology": "成虫头端向背侧弯曲，口囊腹侧有2对钩齿；雌虫长10~13mm，雄虫长8~11mm，雄虫有交合伞。",
    "eggMorphology": "虫卵椭圆形，壳薄，内含2~4个细胞；随粪便排出。",
    "lifeCycle": "成虫寄生于小肠；虫卵随粪便排出，在温暖潮湿土壤中孵出杆状蚴并发育为丝状蚴；丝状蚴经皮肤钻入，经血流入肺，穿破肺泡上行至咽，被吞下后在小肠发育为成虫。无中间宿主。",
    "infectiveStage": "丝状蚴",
    "infectionRoute": "经皮肤（丝状蚴钻入皮肤）",
    "site": "小肠（十二指肠、空肠）",
    "definitiveHost": "人",
    "intermediateHost": [],
    "reservoirHost": "人",
    "paratenicHost": "无",
    "pathogenesis": "丝状蚴钻皮致钩蚴性皮炎；幼虫肺移行致肺部损伤；成虫吸血和更换咬附部位致慢性失血、缺铁性贫血。",
    "clinicalFeatures": [
      "钩蚴性皮炎：足趾间、手指间瘙痒、丘疹",
      "幼虫肺移行：咳嗽、哮喘样发作",
      "成虫：上腹隐痛、乏力、缺铁性贫血",
      "儿童：生长发育迟缓、智力受影响",
      "异食癖（重度贫血）"
    ],
    "ectopic": [],
    "diagnosis": [
      "饱和盐水漂浮法查虫卵（首选）",
      "Kato-Katz法定量",
      "粪潜血、血常规提示缺铁性贫血",
      "幼虫培养用于鉴别虫种"
    ],
    "labFindings": "粪检可见钩虫卵；小细胞低色素性贫血；嗜酸性粒细胞升高；粪潜血可阳性。",
    "drugs": [
      "阿苯达唑（首选）",
      "甲苯咪唑",
      "补铁治疗"
    ],
    "prevention": [
      "穿鞋下田，避免赤足接触污染土壤",
      "粪便无害化处理",
      "流行区定期驱虫",
      "改善个人防护与卫生"
    ],
    "epidemiology": "土源性线虫，温暖潮湿农业区多见；与赤足接触污染土壤有关。",
    "resistance": "丝状蚴在潮湿土壤中存活数周；对干燥、高温敏感。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch6-s04-01",
      "kp-parasitology-ch6-s04-02",
      "kp-parasitology-ch6-s04-03",
      "kp-parasitology-ch6-s04-04",
      "kp-parasitology-ch6-s04-05",
      "kp-parasitology-ch6-s04-06"
    ],
    "tags": [
      "土源性",
      "经皮肤",
      "丝状蚴",
      "缺铁性贫血",
      "钩蚴性皮炎"
    ],
    "mnemonic": "钩虫丝状蚴钻皮，血行肺移咽下肠；吸血致贫嗜异食，驱虫补铁穿鞋忙。",
    "source": "人体寄生虫学（第10版）第十五章 线虫",
    "lifeCycleRows": [
      {
        "stage": "虫卵排出",
        "host": "人（终宿主）",
        "site": "小肠→粪便",
        "infective": "虫卵（非感染期）"
      },
      {
        "stage": "土壤发育",
        "host": "土壤",
        "site": "温暖潮湿土壤",
        "infective": "杆状蚴→丝状蚴（感染期）"
      },
      {
        "stage": "经皮侵入",
        "host": "人",
        "site": "皮肤（足趾间/手指间）",
        "infective": "丝状蚴"
      },
      {
        "stage": "肺移行",
        "host": "人",
        "site": "血→右心→肺→咽",
        "infective": "幼虫"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "小肠",
        "infective": "成虫（致病阶段）"
      }
    ]
  },
  "necator-americanus": {
    "id": "necator-americanus",
    "name": "美洲板口线虫",
    "commonName": "美洲钩虫",
    "en": "Necator americanus",
    "aliases": [
      "美洲钩虫",
      "New World hookworm"
    ],
    "category": "线虫",
    "subcategory": "肠道线虫",
    "hostType": "土源性",
    "morphology": "成虫头端向腹侧弯曲，口囊腹侧有1对板齿；雌虫长9~11mm，雄虫长7~9mm，雄虫有交合伞。",
    "eggMorphology": "虫卵椭圆形，壳薄，内含2~4个细胞；与十二指肠钩虫卵形态相似，需幼虫培养鉴别。",
    "lifeCycle": "成虫寄生于小肠；虫卵随粪便排出，在温暖潮湿土壤中孵出杆状蚴并发育为丝状蚴；丝状蚴经皮肤钻入，经血流入肺，穿破肺泡上行至咽，被吞下后在小肠发育为成虫。无中间宿主。",
    "infectiveStage": "丝状蚴",
    "infectionRoute": "经皮肤（丝状蚴钻入皮肤）",
    "site": "小肠（十二指肠、空肠）",
    "definitiveHost": "人",
    "intermediateHost": [],
    "reservoirHost": "人",
    "paratenicHost": "无",
    "pathogenesis": "丝状蚴钻皮致钩蚴性皮炎；幼虫肺移行致肺部损伤；成虫吸血致慢性失血、缺铁性贫血；美洲钩虫吸血量一般较十二指肠钩虫少。",
    "clinicalFeatures": [
      "钩蚴性皮炎：足趾间瘙痒、丘疹",
      "幼虫肺移行：咳嗽、哮喘样发作",
      "成虫：乏力、上腹隐痛、缺铁性贫血",
      "儿童：生长发育迟缓",
      "异食癖（重度贫血）"
    ],
    "ectopic": [],
    "diagnosis": [
      "饱和盐水漂浮法查虫卵（首选）",
      "Kato-Katz法定量",
      "粪潜血、血常规提示缺铁性贫血",
      "幼虫培养用于与十二指肠钩虫鉴别"
    ],
    "labFindings": "粪检可见钩虫卵；小细胞低色素性贫血；嗜酸性粒细胞升高；粪潜血可阳性。",
    "drugs": [
      "阿苯达唑（首选）",
      "甲苯咪唑",
      "补铁治疗"
    ],
    "prevention": [
      "穿鞋下田，避免赤足接触污染土壤",
      "粪便无害化处理",
      "流行区定期驱虫",
      "改善个人防护与卫生"
    ],
    "epidemiology": "土源性线虫，热带、亚热带多见；与赤足接触污染土壤有关。",
    "resistance": "丝状蚴在潮湿土壤中存活数周；对干燥、高温敏感。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch6-s04-01",
      "kp-parasitology-ch6-s04-02",
      "kp-parasitology-ch6-s04-03",
      "kp-parasitology-ch6-s04-04",
      "kp-parasitology-ch6-s04-05",
      "kp-parasitology-ch6-s04-06"
    ],
    "tags": [
      "土源性",
      "经皮肤",
      "丝状蚴",
      "缺铁性贫血",
      "板齿"
    ],
    "mnemonic": "美洲钩虫板齿一对，头端腹弯产卵薄；丝状蚴钻皮血行肺，贫血补铁驱虫早。",
    "source": "人体寄生虫学（第10版）第十五章 线虫",
    "lifeCycleRows": [
      {
        "stage": "虫卵排出",
        "host": "人（终宿主）",
        "site": "小肠→粪便",
        "infective": "虫卵（非感染期）"
      },
      {
        "stage": "土壤发育",
        "host": "土壤",
        "site": "温暖潮湿土壤",
        "infective": "杆状蚴→丝状蚴（感染期）"
      },
      {
        "stage": "经皮侵入",
        "host": "人",
        "site": "皮肤（足趾间/手指间）",
        "infective": "丝状蚴"
      },
      {
        "stage": "肺移行",
        "host": "人",
        "site": "血→右心→肺→咽",
        "infective": "幼虫"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "小肠",
        "infective": "成虫（致病阶段）"
      }
    ]
  },
  "strongyloides-stercoralis": {
    "id": "strongyloides-stercoralis",
    "name": "粪类圆线虫",
    "commonName": "粪类圆线虫",
    "en": "Strongyloides stercoralis",
    "aliases": [
      "粪类圆线虫",
      "threadworm"
    ],
    "category": "线虫",
    "subcategory": "肠道线虫",
    "hostType": "土源性",
    "morphology": "寄生世代雌虫细小，长2~3mm，寄生于小肠黏膜；雄虫不寄生人体，营自由生活。",
    "eggMorphology": "虫卵椭圆形、壳薄，内含幼虫；在肠黏膜内已孵化，粪便中多见杆状蚴而非虫卵。",
    "lifeCycle": "寄生世代雌虫在小肠黏膜产卵，卵内幼虫孵出；杆状蚴随粪便排出，在外界可发育为丝状蚴；丝状蚴经皮肤或黏膜侵入，经血流入肺，上行至咽吞下，在小肠发育为成虫；也可肛周自身感染。无中间宿主。",
    "infectiveStage": "丝状蚴",
    "infectionRoute": "经皮肤（丝状蚴）或自身感染（肛周幼虫钻入）",
    "site": "小肠（十二指肠、空肠）",
    "definitiveHost": "人",
    "intermediateHost": [],
    "reservoirHost": "人",
    "paratenicHost": "无",
    "pathogenesis": "丝状蚴钻皮致皮炎；幼虫肺移行；成虫在小肠黏膜寄生致慢性肠炎；免疫抑制时幼虫播散至肺、脑、肝等，可致暴发性感染。",
    "clinicalFeatures": [
      "肛周、臀部一过性瘙痒、皮疹",
      "慢性腹泻、腹痛、消化不良",
      "咳嗽、哮喘样发作",
      "免疫抑制者：播散性感染、败血症、休克"
    ],
    "ectopic": [
      "肺",
      "脑",
      "肝",
      "脾（播散性感染）"
    ],
    "diagnosis": [
      "粪检幼虫（Baermann法/琼脂平板法）首选",
      "十二指肠引流液查幼虫",
      "血清学（ELISA）辅助",
      "免疫抑制治疗前筛查"
    ],
    "labFindings": "粪中查见杆状蚴；嗜酸性粒细胞升高；播散性感染时血培养可阳性。",
    "drugs": [
      "伊维菌素（首选）",
      "阿苯达唑（替代）"
    ],
    "prevention": [
      "粪便无害化处理",
      "不赤足接触污染土壤",
      "免疫抑制治疗前筛查",
      "个人卫生"
    ],
    "epidemiology": "热带、亚热带；潮湿土壤；免疫抑制者高危。",
    "resistance": "丝状蚴在潮湿土壤中存活；对干燥和高温敏感。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch6-s05-01",
      "kp-parasitology-ch6-s05-02",
      "kp-parasitology-ch6-s05-03",
      "kp-parasitology-ch6-s05-04"
    ],
    "tags": [
      "土源性",
      "经皮肤",
      "自身感染",
      "粪检幼虫",
      "免疫抑制"
    ],
    "mnemonic": "粪类圆线虫丝状蚴，钻皮自身都能入；粪检幼虫非虫卵，免疫抑制先筛查。",
    "source": "人体寄生虫学（第10版）第十五章 线虫",
    "lifeCycleRows": [
      {
        "stage": "虫卵/幼虫排出",
        "host": "人（终宿主）",
        "site": "小肠→粪便",
        "infective": "虫卵在肠内孵化，排出杆状蚴"
      },
      {
        "stage": "外界发育",
        "host": "土壤",
        "site": "潮湿土壤",
        "infective": "杆状蚴→丝状蚴（感染期）"
      },
      {
        "stage": "经皮/自身侵入",
        "host": "人",
        "site": "皮肤/肛周黏膜",
        "infective": "丝状蚴"
      },
      {
        "stage": "肺移行",
        "host": "人",
        "site": "血→右心→肺→咽",
        "infective": "幼虫"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "小肠黏膜",
        "infective": "成虫（致病阶段）"
      }
    ]
  },
  "trichinella-spiralis": {
    "id": "trichinella-spiralis",
    "name": "旋毛形线虫",
    "commonName": "旋毛虫",
    "en": "Trichinella spiralis",
    "aliases": [
      "旋毛虫",
      "trichina"
    ],
    "category": "线虫",
    "subcategory": "组织线虫",
    "hostType": "生物源性",
    "morphology": "成虫细小，雌虫长3~4mm，雄虫长1.4~1.6mm；成虫寄生于小肠黏膜；幼虫寄生于横纹肌，卷曲形成囊包。",
    "eggMorphology": "雌虫胎生，产出新生幼虫；幼虫在横纹肌内卷曲、成囊，形成囊包幼虫（不产虫卵）。",
    "lifeCycle": "人食入含囊包幼虫的猪肉等肉类；胃酸和消化酶消化囊包，幼虫在小肠释放并发育为成虫；雌虫产出新生幼虫，经淋巴和血流至横纹肌，在肌纤维内卷曲形成囊包。同一宿主兼终宿主与中间宿主。",
    "infectiveStage": "囊包幼虫",
    "infectionRoute": "经口（食入含囊包幼虫的肉类）",
    "site": "成虫寄生于小肠黏膜；幼虫寄生于横纹肌",
    "definitiveHost": "人、猪、鼠等哺乳动物",
    "intermediateHost": [
      "同一宿主（兼终宿主与中间宿主）"
    ],
    "reservoirHost": "猪、鼠等哺乳动物",
    "paratenicHost": "无",
    "pathogenesis": "幼虫移行和肌炎是核心；虫体代谢物引起全身中毒症状、眼睑水肿、肌痛；心肌、脑受累可致死。",
    "clinicalFeatures": [
      "早期：恶心、呕吐、腹痛、腹泻",
      "幼虫移行：发热、眼睑水肿、结膜充血",
      "肌炎：全身肌痛、乏力、咀嚼/吞咽困难",
      "重症：心肌炎、脑炎"
    ],
    "ectopic": [
      "心肌",
      "脑",
      "肺"
    ],
    "diagnosis": [
      "血清学（ELISA）查抗体（首选）",
      "肌肉活检查囊包幼虫（确诊）",
      "嗜酸性粒细胞升高",
      "询问生食/半生食猪肉史"
    ],
    "labFindings": "嗜酸性粒细胞明显升高；血清特异性抗体阳性；肌肉活检可见囊包幼虫。",
    "drugs": [
      "阿苯达唑（首选）",
      "糖皮质激素（重症/心肌受累辅助）"
    ],
    "prevention": [
      "猪肉彻底煮熟，中心温度达到灭活要求",
      "不生食或半生食猪肉及野生动物肉",
      "加强肉类检疫",
      "饲料管理，防止猪感染"
    ],
    "epidemiology": "与生食猪肉、野生动物肉有关；散在或暴发；猪、鼠为重要保虫宿主。",
    "resistance": "囊包幼虫需充分加热灭活；冷冻灭活效果取决于温度和时间，具体规范待核。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch6-s06-01",
      "kp-parasitology-ch6-s06-02",
      "kp-parasitology-ch6-s06-03",
      "kp-parasitology-ch6-s06-04"
    ],
    "tags": [
      "生物源性",
      "经口",
      "囊包幼虫",
      "肌痛",
      "眼睑水肿"
    ],
    "mnemonic": "旋毛虫囊包藏肉中，生食猪肉是元凶；幼虫移行肌炎痛，眼睑水肿嗜酸高。",
    "source": "人体寄生虫学（第10版）第十五章 线虫",
    "lifeCycleRows": [
      {
        "stage": "囊包幼虫入口",
        "host": "人（终宿主）",
        "site": "口→胃→小肠",
        "infective": "囊包幼虫（感染期）"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "小肠黏膜",
        "infective": "成虫（致病阶段）"
      },
      {
        "stage": "新生幼虫",
        "host": "人（中间宿主）",
        "site": "淋巴/血流",
        "infective": "新生幼虫"
      },
      {
        "stage": "肌内成囊",
        "host": "人（中间宿主）",
        "site": "横纹肌",
        "infective": "囊包幼虫"
      }
    ]
  },
  "wuchereria-bancrofti": {
    "id": "wuchereria-bancrofti",
    "name": "班氏吴策线虫",
    "commonName": "班氏丝虫",
    "en": "Wuchereria bancrofti",
    "aliases": [
      "班氏丝虫",
      "bancroftian filaria"
    ],
    "category": "线虫",
    "subcategory": "淋巴丝虫",
    "hostType": "生物源性",
    "morphology": "成虫丝线状，乳白色；雌虫长80~100mm，雄虫长40mm左右；寄生于淋巴管、淋巴结。",
    "eggMorphology": "雌虫胎生微丝蚴；微丝蚴细长，长约240~300μm，外有鞘膜，尾端尖细；血中夜现周期性。",
    "lifeCycle": "成虫寄生于淋巴系统；雌虫产出微丝蚴，微丝蚴进入血循环，夜间出现于外周血；蚊吸血时摄入微丝蚴，在蚊体内发育为感染期幼虫；蚊再叮咬人时感染期幼虫进入人体，移行至淋巴系统发育为成虫。",
    "infectiveStage": "感染期幼虫（丝状蚴）",
    "infectionRoute": "蚊虫叮咬（传播媒介：库蚊/致倦库蚊等）",
    "site": "淋巴管、淋巴结",
    "definitiveHost": "人",
    "intermediateHost": [
      "蚊（库蚊/致倦库蚊等）"
    ],
    "reservoirHost": "人",
    "paratenicHost": "无",
    "pathogenesis": "成虫阻塞淋巴管，引起淋巴管炎、淋巴结炎；反复发作致淋巴水肿、象皮肿、鞘膜积液；微丝蚴血症期可无症状。",
    "clinicalFeatures": [
      "无症状微丝蚴血症",
      "急性淋巴管炎、淋巴结炎（发热、红线）",
      "慢性淋巴水肿、象皮肿（下肢、阴囊）",
      "鞘膜积液",
      "热带肺嗜酸性粒细胞增多症（部分）"
    ],
    "ectopic": [],
    "diagnosis": [
      "夜间血片查微丝蚴（首选）",
      "乙胺嗪激发试验（血片阴性时）",
      "血清抗原/抗体检测",
      "淋巴系统超声"
    ],
    "labFindings": "夜间外周血涂片可见微丝蚴；嗜酸性粒细胞升高；抗原检测阳性。",
    "drugs": [
      "乙胺嗪（DEC，首选）",
      "阿苯达唑/伊维菌素联合（部分地区）",
      "鞘膜积液/象皮肿对症手术"
    ],
    "prevention": [
      "防蚊灭蚊",
      "流行区群体服药",
      "患者及带虫者治疗",
      "改善居住环境"
    ],
    "epidemiology": "热带、亚热带；蚊媒；夜间微丝蚴血症。",
    "resistance": "微丝蚴在血中夜现；在蚊体内发育；对外界环境抵抗力弱。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch6-s07-01",
      "kp-parasitology-ch6-s07-02",
      "kp-parasitology-ch6-s07-03",
      "kp-parasitology-ch6-s07-04"
    ],
    "tags": [
      "生物源性",
      "蚊媒",
      "微丝蚴",
      "象皮肿",
      "鞘膜积液"
    ],
    "mnemonic": "班氏丝虫淋巴住，夜间血片微丝蚴；蚊叮传播象皮肿，乙胺嗪是首选。",
    "source": "人体寄生虫学（第10版）第十五章 线虫",
    "lifeCycleRows": [
      {
        "stage": "微丝蚴血症",
        "host": "人（终宿主）",
        "site": "淋巴系统→外周血",
        "infective": "微丝蚴（非感染期）"
      },
      {
        "stage": "蚊吸血",
        "host": "蚊（中间宿主/媒介）",
        "site": "蚊胃",
        "infective": "微丝蚴"
      },
      {
        "stage": "蚊体内发育",
        "host": "蚊",
        "site": "蚊体",
        "infective": "感染期幼虫（丝状蚴）"
      },
      {
        "stage": "蚊叮咬",
        "host": "人",
        "site": "皮肤→淋巴系统",
        "infective": "感染期幼虫"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "淋巴管、淋巴结",
        "infective": "成虫（致病阶段）"
      }
    ]
  },
  "brugia-malayi": {
    "id": "brugia-malayi",
    "name": "马来布鲁线虫",
    "commonName": "马来丝虫",
    "en": "Brugia malayi",
    "aliases": [
      "马来丝虫",
      "malayan filaria"
    ],
    "category": "线虫",
    "subcategory": "淋巴丝虫",
    "hostType": "生物源性",
    "morphology": "成虫丝线状，乳白色；雌虫长50~60mm，雄虫长20~30mm；寄生于淋巴系统。",
    "eggMorphology": "雌虫胎生微丝蚴，长约180~240μm，外有鞘膜，尾端有两个尾核。",
    "lifeCycle": "成虫寄生于淋巴系统；雌虫产出微丝蚴，微丝蚴进入血循环，夜间出现于外周血；蚊吸血时摄入微丝蚴，在蚊体内发育为感染期幼虫；蚊再叮咬人时感染期幼虫进入人体，移行至淋巴系统发育为成虫。",
    "infectiveStage": "感染期幼虫（丝状蚴）",
    "infectionRoute": "蚊虫叮咬（传播媒介：按蚊/曼蚊等）",
    "site": "淋巴管、淋巴结（下肢多见）",
    "definitiveHost": "人",
    "intermediateHost": [
      "蚊（按蚊/曼蚊等）"
    ],
    "reservoirHost": "人",
    "paratenicHost": "无",
    "pathogenesis": "成虫阻塞淋巴管，引起淋巴管炎、淋巴结炎；反复发作致下肢淋巴水肿、象皮肿；部分患者出现热带肺嗜酸性粒细胞增多症。",
    "clinicalFeatures": [
      "无症状微丝蚴血症",
      "急性淋巴管炎、淋巴结炎",
      "下肢淋巴水肿、象皮肿",
      "热带肺嗜酸性粒细胞增多症"
    ],
    "ectopic": [],
    "diagnosis": [
      "夜间血片查微丝蚴（首选）",
      "血清抗原/抗体检测",
      "淋巴系统超声"
    ],
    "labFindings": "夜间外周血涂片可见微丝蚴；嗜酸性粒细胞升高；抗原检测阳性。",
    "drugs": [
      "乙胺嗪（DEC，首选）",
      "阿苯达唑/伊维菌素联合（部分地区）"
    ],
    "prevention": [
      "防蚊灭蚊",
      "流行区群体服药",
      "患者及带虫者治疗",
      "改善居住环境"
    ],
    "epidemiology": "亚洲热带、亚热带；按蚊/曼蚊媒介；夜间微丝蚴血症。",
    "resistance": "微丝蚴在血中夜现；在蚊体内发育；对外界环境抵抗力弱。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch6-s07-01",
      "kp-parasitology-ch6-s07-02",
      "kp-parasitology-ch6-s07-03",
      "kp-parasitology-ch6-s07-04"
    ],
    "tags": [
      "生物源性",
      "蚊媒",
      "微丝蚴",
      "象皮肿",
      "下肢"
    ],
    "mnemonic": "马来丝虫下肢肿，夜间血片微丝蚴；按蚊曼蚊来传播，乙胺嗪治疗早。",
    "source": "人体寄生虫学（第10版）第十五章 线虫",
    "lifeCycleRows": [
      {
        "stage": "微丝蚴血症",
        "host": "人（终宿主）",
        "site": "淋巴系统→外周血",
        "infective": "微丝蚴（非感染期）"
      },
      {
        "stage": "蚊吸血",
        "host": "蚊（中间宿主/媒介）",
        "site": "蚊胃",
        "infective": "微丝蚴"
      },
      {
        "stage": "蚊体内发育",
        "host": "蚊",
        "site": "蚊体",
        "infective": "感染期幼虫（丝状蚴）"
      },
      {
        "stage": "蚊叮咬",
        "host": "人",
        "site": "皮肤→淋巴系统",
        "infective": "感染期幼虫"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "淋巴系统",
        "infective": "成虫（致病阶段）"
      }
    ]
  },
  "thelazia-callipaeda": {
    "id": "thelazia-callipaeda",
    "name": "结膜吸吮线虫",
    "commonName": "结膜吸吮线虫",
    "en": "Thelazia callipaeda",
    "aliases": [
      "眼虫",
      "结膜吸吮线虫"
    ],
    "category": "线虫",
    "subcategory": "眼线虫",
    "hostType": "生物源性",
    "morphology": "成虫细长、乳白色，长约6~20mm；寄生于结膜囊，虫体可游动。",
    "eggMorphology": "雌虫胎生，产出幼虫；幼虫细长，随泪液被媒介蝇吞食。",
    "lifeCycle": "成虫寄生于人、犬、猫等结膜囊；雌虫产出幼虫，幼虫随眼分泌物被冈田绕眼果蝇吞食，在蝇体内发育为感染期幼虫；蝇再次接触眼部时，感染期幼虫进入结膜囊发育为成虫。",
    "infectiveStage": "感染期幼虫（L3）",
    "infectionRoute": "媒介传播（冈田绕眼果蝇接触眼部）",
    "site": "结膜囊",
    "definitiveHost": "人、犬、猫等",
    "intermediateHost": [
      "冈田绕眼果蝇"
    ],
    "reservoirHost": "犬、猫等",
    "paratenicHost": "无",
    "pathogenesis": "成虫在结膜囊内机械刺激和分泌物刺激，引起异物感、流泪、结膜充血；虫体移行可损伤角膜。",
    "clinicalFeatures": [
      "眼部异物感、瘙痒、流泪",
      "结膜充血、分泌物增多",
      "畏光、眼睑痉挛",
      "角膜损伤（少数）"
    ],
    "ectopic": [
      "角膜（偶见）",
      "前房（罕见）"
    ],
    "diagnosis": [
      "眼科裂隙灯检查发现虫体（首选）",
      "结膜囊冲洗/取出虫体鉴定",
      "询问犬猫接触史"
    ],
    "labFindings": "结膜囊内可见细长白色虫体；取出后镜检鉴定；嗜酸性粒细胞多正常或轻度升高。",
    "drugs": [
      "手术/眼科取出虫体（首选）",
      "局部抗炎滴眼液辅助"
    ],
    "prevention": [
      "防蝇、注意眼部卫生",
      "犬猫定期驱虫/检查",
      "流行区避免蝇类接触眼部"
    ],
    "epidemiology": "与犬猫接触、蝇媒有关；亚洲部分地区散在。",
    "resistance": "成虫离开宿主后存活有限；对一般消毒剂敏感（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch6-s08-01",
      "kp-parasitology-ch6-s08-02",
      "kp-parasitology-ch6-s08-03",
      "kp-parasitology-ch6-s08-04",
      "kp-parasitology-ch6-s08-05"
    ],
    "tags": [
      "生物源性",
      "果蝇媒介",
      "结膜囊",
      "眼部异物感",
      "犬猫"
    ],
    "mnemonic": "结膜吸吮线虫眼，蝇媒传播犬猫源；裂隙灯下取虫体，局部抗炎防角膜。",
    "source": "人体寄生虫学（第10版）第十五章 线虫",
    "lifeCycleRows": [
      {
        "stage": "成虫寄生",
        "host": "人、犬、猫（终宿主）",
        "site": "结膜囊",
        "infective": "成虫（致病阶段）"
      },
      {
        "stage": "幼虫排出",
        "host": "人、犬、猫",
        "site": "眼分泌物",
        "infective": "幼虫"
      },
      {
        "stage": "蝇体内发育",
        "host": "冈田绕眼果蝇（中间宿主/媒介）",
        "site": "蝇体",
        "infective": "感染期幼虫（L3）"
      },
      {
        "stage": "蝇接触眼部",
        "host": "人、犬、猫",
        "site": "结膜囊",
        "infective": "感染期幼虫"
      },
      {
        "stage": "成虫寄生",
        "host": "人、犬、猫（终宿主）",
        "site": "结膜囊",
        "infective": "成虫（致病阶段）"
      }
    ]
  }
};
  window.PARASITE_BATCHES.push({batch:'p1', items:items});
  window.mergeParasiteBatch('p1', items);
})();
;
/* 寄生虫库 p2：吸虫+绦虫 9 种 */
(function(){
  if(!window.PARASITE_BATCHES) window.PARASITE_BATCHES=[];
  if(!window.mergeParasiteBatch){
    window.mergeParasiteBatch=function(batch, items){
      if(typeof DATA==='undefined'||!DATA.parasites){ console.warn('[parasites] DATA.parasites 未就绪，批次 '+batch+' 未合并'); return {added:0,skipped:0}; }
      var added=0, skipped=0;
      Object.keys(items).forEach(function(id){
        if(DATA.parasites[id]){ console.warn('[parasites] 冲突，保留先加载者：'+id); skipped++; return; }
        DATA.parasites[id]=items[id]; added++;
      });
      console.info('[parasites] 批次 '+batch+'：新增 '+added+'，跳过 '+skipped);
      return {added:added,skipped:skipped};
    };
  }
  var items={
  "clonorchis-sinensis": {
    "id": "clonorchis-sinensis",
    "name": "华支睾吸虫",
    "commonName": "肝吸虫",
    "en": "Clonorchis sinensis",
    "aliases": [
      "肝吸虫",
      "华肝蛭"
    ],
    "category": "吸虫",
    "subcategory": "肝胆吸虫",
    "hostType": "生物源性",
    "morphology": "成虫葵花籽形，扁平，长约10~25mm、宽3~5mm；口吸盘略小于腹吸盘，睾丸分支，子宫盘曲。",
    "eggMorphology": "虫卵芝麻形，一端有盖，另一端有小突起，内含毛蚴。",
    "lifeCycle": "成虫寄生于胆管；虫卵随胆汁进入肠道、随粪便排出，在水中被淡水螺吞食，经毛蚴、胞蚴、雷蚴发育为尾蚴；尾蚴逸出后侵入淡水鱼虾形成囊蚴；人食入含囊蚴的未熟鱼虾，童虫经胆总管进入胆管发育为成虫。",
    "infectiveStage": "囊蚴",
    "infectionRoute": "经口（食入含囊蚴的未熟淡水鱼虾）",
    "site": "肝胆管（成虫）",
    "definitiveHost": "人（及猫、犬等）",
    "intermediateHost": [
      "淡水螺（第一中间宿主）",
      "淡水鱼虾（第二中间宿主）"
    ],
    "reservoirHost": "猫、犬、猪等",
    "paratenicHost": "无",
    "pathogenesis": "成虫机械刺激和代谢物引起胆管上皮增生、胆管炎、胆结石；长期感染与胆管癌相关。",
    "clinicalFeatures": [
      "多数无症状或仅有消化不良",
      "右上腹隐痛、肝区不适",
      "胆管炎：发热、黄疸、右上腹痛",
      "晚期：胆管狭窄、胆结石、胆管癌"
    ],
    "ectopic": [
      "胰管（少见）"
    ],
    "diagnosis": [
      "粪便直接涂片或沉淀集卵法查虫卵（首选）",
      "十二指肠引流液查虫卵",
      "影像学：胆管扩张、胆管壁增厚",
      "血清学/分子检测辅助"
    ],
    "labFindings": "粪检可见虫卵；嗜酸性粒细胞可升高；影像可见胆管扩张或胆管壁增厚。",
    "drugs": [
      "吡喹酮（首选）",
      "阿苯达唑（替代）"
    ],
    "prevention": [
      "不生食淡水鱼虾",
      "生熟分开",
      "粪便无害化处理",
      "流行区普查普治"
    ],
    "epidemiology": "东亚、东南亚多见，与生食淡水鱼虾习惯相关；成人感染多见。",
    "resistance": "囊蚴对热敏感，彻底煮熟可灭活；腌制、酒浸不能可靠灭活（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch4-s01-01",
      "kp-parasitology-ch4-s01-02",
      "kp-parasitology-ch4-s01-03",
      "kp-parasitology-ch4-s01-04",
      "kp-parasitology-ch4-s01-05",
      "kp-parasitology-ch4-s01-06"
    ],
    "tags": [
      "肝吸虫",
      "囊蚴",
      "淡水鱼",
      "胆管癌"
    ],
    "mnemonic": "葵花籽成虫，芝麻形虫卵；螺第一、鱼虾第二，囊蚴经口入胆管。",
    "source": "人体寄生虫学（第10版）· 吸虫",
    "lifeCycleRows": [
      {
        "stage": "虫卵排出",
        "host": "人（终宿主）",
        "site": "胆管→粪便",
        "infective": "虫卵"
      },
      {
        "stage": "水中孵化",
        "host": "水",
        "site": "水",
        "infective": "毛蚴"
      },
      {
        "stage": "螺体内发育",
        "host": "淡水螺（第一中间宿主）",
        "site": "螺体",
        "infective": "尾蚴"
      },
      {
        "stage": "鱼虾体内成囊",
        "host": "淡水鱼虾（第二中间宿主）",
        "site": "鱼虾肌肉",
        "infective": "囊蚴（感染期）"
      },
      {
        "stage": "经口感染",
        "host": "人",
        "site": "十二指肠",
        "infective": "囊蚴"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "肝胆管",
        "infective": "成虫（致病阶段）"
      }
    ]
  },
  "paragonimus-westermani": {
    "id": "paragonimus-westermani",
    "name": "卫氏并殖吸虫",
    "commonName": "肺吸虫",
    "en": "Paragonimus westermani",
    "aliases": [
      "肺吸虫",
      "卫氏肺吸虫"
    ],
    "category": "吸虫",
    "subcategory": "肺吸虫",
    "hostType": "生物源性",
    "morphology": "成虫咖啡豆形，扁平，长约7.5~12mm、宽4~6mm、厚3~5mm；体表有小棘，睾丸并列。",
    "eggMorphology": "虫卵金黄色，椭圆形，一端有盖，另一端较厚，内含卵黄细胞。",
    "lifeCycle": "成虫寄生于肺内虫囊，虫卵经痰或粪便排出；水中孵出毛蚴，侵入淡水螺，经胞蚴、雷蚴发育为尾蚴；尾蚴侵入蟹或蝲蛄形成囊蚴；人食入未熟蟹或蝲蛄后，童虫穿肠壁、腹腔、膈肌进入肺内形成虫囊。",
    "infectiveStage": "囊蚴",
    "infectionRoute": "经口（食入含囊蚴的未熟蟹或蝲蛄）",
    "site": "肺（虫囊）；童虫移行经腹腔、膈肌",
    "definitiveHost": "人（及猫、犬等）",
    "intermediateHost": [
      "淡水螺（第一中间宿主）",
      "蟹或蝲蛄（第二中间宿主）"
    ],
    "reservoirHost": "猫、犬、虎等",
    "paratenicHost": "无",
    "pathogenesis": "童虫移行造成机械损伤；肺内虫囊形成并引起周围炎症；可发生异位寄生。",
    "clinicalFeatures": [
      "咳嗽、咳痰，痰中可带血或呈铁锈色",
      "胸痛、胸腔积液",
      "腹痛、腹泻（腹腔移行）",
      "皮下结节、脑部症状（异位）"
    ],
    "ectopic": [
      "脑",
      "皮下",
      "腹腔",
      "眼"
    ],
    "diagnosis": [
      "痰或粪便查虫卵（首选；痰检阳性率较高）",
      "血清学/ELISA 辅助",
      "胸部影像：结节、囊腔、胸腔积液",
      "皮下结节活检"
    ],
    "labFindings": "痰或粪检可见虫卵；嗜酸性粒细胞升高；影像可见肺内囊性病灶。",
    "drugs": [
      "吡喹酮（首选）",
      "三氯苯达唑（替代）"
    ],
    "prevention": [
      "不生食蟹、蝲蛄",
      "生熟分开",
      "不饮生水",
      "流行区宣教"
    ],
    "epidemiology": "亚洲山区溪流地区多见，与生食蟹、蝲蛄习惯相关。",
    "resistance": "囊蚴对热敏感，煮熟可灭活；酒腌不能可靠灭活（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch4-s02-01",
      "kp-parasitology-ch4-s02-02",
      "kp-parasitology-ch4-s02-03",
      "kp-parasitology-ch4-s02-04",
      "kp-parasitology-ch4-s02-05"
    ],
    "tags": [
      "肺吸虫",
      "囊蚴",
      "蟹",
      "蝲蛄"
    ],
    "mnemonic": "咖啡豆成虫，金黄大卵；螺第一、蟹第二，囊蚴经口入肺。",
    "source": "人体寄生虫学（第10版）· 吸虫",
    "lifeCycleRows": [
      {
        "stage": "虫卵排出",
        "host": "人/保虫宿主",
        "site": "肺虫囊→痰/粪",
        "infective": "虫卵"
      },
      {
        "stage": "水中孵化",
        "host": "水",
        "site": "水",
        "infective": "毛蚴"
      },
      {
        "stage": "螺体内发育",
        "host": "淡水螺（第一中间宿主）",
        "site": "螺体",
        "infective": "尾蚴"
      },
      {
        "stage": "蟹/蝲蛄成囊",
        "host": "蟹或蝲蛄（第二中间宿主）",
        "site": "肌肉/鳃",
        "infective": "囊蚴（感染期）"
      },
      {
        "stage": "经口感染",
        "host": "人",
        "site": "肠道→腹腔",
        "infective": "囊蚴"
      },
      {
        "stage": "肺内寄生",
        "host": "人（终宿主）",
        "site": "肺虫囊",
        "infective": "成虫（致病阶段）"
      }
    ]
  },
  "pagumogonimus-skrajbini": {
    "id": "pagumogonimus-skrajbini",
    "name": "斯氏狸殖吸虫",
    "commonName": "斯氏肺吸虫",
    "en": "Pagumogonimus skrjabini",
    "aliases": [
      "斯氏并殖吸虫"
    ],
    "category": "吸虫",
    "subcategory": "肺吸虫",
    "hostType": "生物源性",
    "morphology": "成虫与卫氏并殖吸虫相似，体形略窄长；人是非正常宿主，虫体多不能成熟。",
    "eggMorphology": "虫卵与卫氏并殖吸虫相似，金黄色、有盖（待核）。",
    "lifeCycle": "终宿主为猫、犬等食肉动物；虫卵随粪便排出，淡水螺为第一中间宿主，蟹或蝲蛄为第二中间宿主；人食入含囊蚴的蟹或蝲蛄后，童虫在组织内移行，多不发育为成虫。",
    "infectiveStage": "囊蚴",
    "infectionRoute": "经口（食入含囊蚴的未熟蟹或蝲蛄）",
    "site": "皮下、肌肉、眼、脑（童虫移行）；肺（少见）",
    "definitiveHost": "猫科动物（猫、豹等；人非正常宿主）",
    "intermediateHost": [
      "淡水螺（第一中间宿主）",
      "蟹或蝲蛄（第二中间宿主）"
    ],
    "reservoirHost": "猫科动物等",
    "paratenicHost": "无",
    "pathogenesis": "童虫移行引起幼虫移行症；皮下结节、眼与脑损害；人非正常宿主，虫体多不成熟。",
    "clinicalFeatures": [
      "游走性皮下结节",
      "眼睑肿胀、眼球突出",
      "癫痫、头痛（脑部）",
      "发热、嗜酸性粒细胞增多"
    ],
    "ectopic": [
      "皮下",
      "眼",
      "脑",
      "肌肉"
    ],
    "diagnosis": [
      "皮下结节活检/虫体鉴定（首选）",
      "血清学辅助",
      "影像学定位",
      "粪检虫卵阳性率低（因人非正常宿主）"
    ],
    "labFindings": "嗜酸性粒细胞显著升高；活检可见童虫；粪检虫卵多为阴性。",
    "drugs": [
      "吡喹酮",
      "手术取虫（皮下/眼）"
    ],
    "prevention": [
      "不生食蟹、蝲蛄",
      "不饮生水",
      "流行区筛查"
    ],
    "epidemiology": "中国南方山区多见，因人食生蟹或蝲蛄感染。",
    "resistance": "囊蚴对热敏感；彻底煮熟可灭活。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch4-s03-01",
      "kp-parasitology-ch4-s03-02",
      "kp-parasitology-ch4-s03-03"
    ],
    "tags": [
      "幼虫移行症",
      "皮下结节",
      "蟹",
      "蝲蛄"
    ],
    "mnemonic": "人非正常宿主，虫多不成熟；皮下游走结节，活检见童虫。",
    "source": "人体寄生虫学（第10版）· 吸虫",
    "lifeCycleRows": [
      {
        "stage": "虫卵排出",
        "host": "终宿主（猫、犬等）",
        "site": "小肠→粪便",
        "infective": "虫卵"
      },
      {
        "stage": "水中孵化",
        "host": "水",
        "site": "水",
        "infective": "毛蚴"
      },
      {
        "stage": "螺体内发育",
        "host": "淡水螺（第一中间宿主）",
        "site": "螺体",
        "infective": "尾蚴"
      },
      {
        "stage": "蟹/蝲蛄成囊",
        "host": "蟹或蝲蛄（第二中间宿主）",
        "site": "肌肉/鳃",
        "infective": "囊蚴（感染期）"
      },
      {
        "stage": "人误食",
        "host": "人（非正常宿主）",
        "site": "肠道→组织",
        "infective": "囊蚴"
      },
      {
        "stage": "童虫移行",
        "host": "人（非正常宿主）",
        "site": "皮下/眼/脑",
        "infective": "童虫（致病阶段）"
      }
    ]
  },
  "fasciolopsis-buski": {
    "id": "fasciolopsis-buski",
    "name": "布氏姜片虫",
    "commonName": "姜片虫",
    "en": "Fasciolopsis buski",
    "aliases": [
      "姜片虫"
    ],
    "category": "吸虫",
    "subcategory": "肠道吸虫",
    "hostType": "生物源性",
    "morphology": "成虫姜片状，粉红色，长约20~75mm、宽8~20mm、厚2~3mm；腹吸盘大，位于体前部。",
    "eggMorphology": "虫卵椭圆形，一端有盖，内含卵黄细胞；与肝片形吸虫卵相似（待核）。",
    "lifeCycle": "成虫寄生于小肠；虫卵随粪便排出，水中孵出毛蚴，侵入扁卷螺，经胞蚴、雷蚴发育为尾蚴；尾蚴逸出后在水生植物（菱角、荸荠、茭白）上形成囊蚴；人生食附着囊蚴的水生植物而感染。",
    "infectiveStage": "囊蚴",
    "infectionRoute": "经口（生食附着囊蚴的水生植物）",
    "site": "小肠（十二指肠、空肠）",
    "definitiveHost": "人（及猪等）",
    "intermediateHost": [
      "扁卷螺（唯一中间宿主）"
    ],
    "reservoirHost": "猪",
    "paratenicHost": "无",
    "pathogenesis": "成虫机械损伤、覆盖肠黏膜；代谢物毒性；吸收障碍和营养不良。",
    "clinicalFeatures": [
      "腹痛、腹泻、恶心",
      "食欲不振、消瘦、水肿",
      "大量感染：肠梗阻",
      "儿童生长发育迟缓"
    ],
    "ectopic": [],
    "diagnosis": [
      "粪便查虫卵（首选）",
      "虫卵定量评估感染度",
      "血常规：嗜酸性粒细胞升高",
      "内镜可见虫体（少见）"
    ],
    "labFindings": "粪检可见虫卵；嗜酸性粒细胞升高；可有低蛋白血症。",
    "drugs": [
      "吡喹酮（首选）",
      "阿苯达唑（替代）"
    ],
    "prevention": [
      "不生食菱角、荸荠、茭白",
      "开水烫洗",
      "粪便管理",
      "灭扁卷螺"
    ],
    "epidemiology": "亚洲水生植物种植区多见，儿童感染较多。",
    "resistance": "囊蚴对热敏感；彻底煮熟或开水烫洗可灭活。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch4-s05-01",
      "kp-parasitology-ch4-s05-02",
      "kp-parasitology-ch4-s05-03",
      "kp-parasitology-ch4-s05-04"
    ],
    "tags": [
      "姜片虫",
      "扁卷螺",
      "水生植物",
      "囊蚴"
    ],
    "mnemonic": "人体最大吸虫，姜片状；扁卷螺唯一，囊蚴贴水生植物。",
    "source": "人体寄生虫学（第10版）· 吸虫",
    "lifeCycleRows": [
      {
        "stage": "虫卵排出",
        "host": "人/猪",
        "site": "小肠→粪便",
        "infective": "虫卵"
      },
      {
        "stage": "水中孵化",
        "host": "水",
        "site": "水",
        "infective": "毛蚴"
      },
      {
        "stage": "螺体内发育",
        "host": "扁卷螺（唯一中间宿主）",
        "site": "螺体",
        "infective": "尾蚴"
      },
      {
        "stage": "水生植物成囊",
        "host": "水生植物（菱角、荸荠、茭白）",
        "site": "植物表面",
        "infective": "囊蚴（感染期）"
      },
      {
        "stage": "经口感染",
        "host": "人",
        "site": "小肠",
        "infective": "囊蚴"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "小肠",
        "infective": "成虫（致病阶段）"
      }
    ]
  },
  "taenia-solium": {
    "id": "taenia-solium",
    "name": "链状带绦虫",
    "commonName": "猪带绦虫",
    "en": "Taenia solium",
    "aliases": [
      "猪带绦虫",
      "猪肉绦虫"
    ],
    "category": "绦虫",
    "subcategory": "带绦虫",
    "hostType": "生物源性",
    "morphology": "成虫乳白色，长约2~4m；头节有4个吸盘和顶突小钩；孕节子宫侧支7~13支。",
    "eggMorphology": "虫卵圆形，壳厚，内含六钩蚴；与牛带绦虫卵难以区分。",
    "lifeCycle": "成虫寄生于人小肠；孕节或虫卵随粪便排出，猪吞食虫卵后，六钩蚴在肌肉形成囊尾蚴；人食入含囊尾蚴的猪肉后，囊尾蚴在小肠发育为成虫。人误食虫卵可形成囊尾蚴病。",
    "infectiveStage": "囊尾蚴（食肉感染）；虫卵（误食致囊尾蚴病）",
    "infectionRoute": "经口（食入含囊尾蚴的猪肉；或误食虫卵）",
    "site": "小肠（成虫）；皮下、肌肉、脑、眼（囊尾蚴）",
    "definitiveHost": "人（终宿主）",
    "intermediateHost": [
      "猪（中间宿主）",
      "人（偶然中间宿主）"
    ],
    "reservoirHost": "人（患者及带虫者）",
    "paratenicHost": "无",
    "pathogenesis": "成虫吸盘/小钩吸附、掠夺营养；囊尾蚴引起组织压迫和炎症，脑囊尾蚴病可致癫痫。",
    "clinicalFeatures": [
      "排节片、肛周不适",
      "腹痛、消化不良",
      "皮下结节（囊尾蚴）",
      "癫痫、颅内压增高（脑囊尾蚴病）"
    ],
    "ectopic": [
      "皮下",
      "肌肉",
      "脑",
      "眼"
    ],
    "diagnosis": [
      "孕节/虫卵检查（首选；孕节定种）",
      "脑囊尾蚴病：MRI/CT + 血清学",
      "皮下结节活检",
      "眼囊尾蚴病：眼底/超声"
    ],
    "labFindings": "粪检可见虫卵或孕节；囊尾蚴病血清学阳性；影像可见囊性病灶。",
    "drugs": [
      "吡喹酮（成虫）",
      "阿苯达唑（囊尾蚴病，需联合抗炎/降颅压）",
      "槟榔+南瓜子（传统驱绦虫）"
    ],
    "prevention": [
      "不生食猪肉",
      "肉类检疫",
      "饭前便后洗手",
      "患者规范驱虫，防止自体感染"
    ],
    "epidemiology": "全球分布，生猪养殖区多见；与生食猪肉和卫生条件相关。",
    "resistance": "囊尾蚴对热敏感，彻底煮熟可灭活；冷冻灭活条件待核。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch5-s01-01",
      "kp-parasitology-ch5-s01-02",
      "kp-parasitology-ch5-s01-03",
      "kp-parasitology-ch5-s01-04",
      "kp-parasitology-ch5-s01-05",
      "kp-parasitology-ch5-s01-06"
    ],
    "tags": [
      "猪带绦虫",
      "囊尾蚴",
      "脑囊尾蚴",
      "猪肉"
    ],
    "mnemonic": "头节有钩，孕节7~13支；猪为中间宿主，人可成虫也可囊尾蚴。",
    "source": "人体寄生虫学（第10版）· 绦虫",
    "lifeCycleRows": [
      {
        "stage": "成虫产卵/孕节排出",
        "host": "人（终宿主）",
        "site": "小肠→粪便",
        "infective": "虫卵/孕节"
      },
      {
        "stage": "猪吞食虫卵",
        "host": "猪（中间宿主）",
        "site": "肌肉",
        "infective": "囊尾蚴"
      },
      {
        "stage": "人食入猪肉",
        "host": "人",
        "site": "小肠",
        "infective": "囊尾蚴（感染期）"
      },
      {
        "stage": "人误食虫卵",
        "host": "人",
        "site": "皮下/脑/眼",
        "infective": "虫卵（致囊尾蚴病）"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "小肠",
        "infective": "成虫（致病阶段）"
      },
      {
        "stage": "囊尾蚴寄生",
        "host": "人（偶然中间宿主）",
        "site": "组织",
        "infective": "囊尾蚴（致病阶段）"
      }
    ]
  },
  "taenia-saginata": {
    "id": "taenia-saginata",
    "name": "肥胖带绦虫",
    "commonName": "牛带绦虫",
    "en": "Taenia saginata",
    "aliases": [
      "牛带绦虫",
      "牛肉绦虫"
    ],
    "category": "绦虫",
    "subcategory": "带绦虫",
    "hostType": "生物源性",
    "morphology": "成虫长4~8m；头节无顶突和小钩；孕节子宫侧支15~30支。",
    "eggMorphology": "虫卵与猪带绦虫卵相似，难以区分。",
    "lifeCycle": "成虫寄生于人小肠；虫卵随粪便排出，牛吞食后形成囊尾蚴；人食入含囊尾蚴的牛肉后感染。人不是中间宿主。",
    "infectiveStage": "囊尾蚴",
    "infectionRoute": "经口（食入含囊尾蚴的牛肉）",
    "site": "小肠",
    "definitiveHost": "人（终宿主）",
    "intermediateHost": [
      "牛（中间宿主）"
    ],
    "reservoirHost": "人（患者及带虫者）",
    "paratenicHost": "无",
    "pathogenesis": "成虫吸附、掠夺营养；症状通常较轻。",
    "clinicalFeatures": [
      "排节片",
      "腹痛、恶心",
      "体重下降",
      "肛周不适"
    ],
    "ectopic": [],
    "diagnosis": [
      "孕节检查定种（首选）",
      "粪检虫卵",
      "肛拭"
    ],
    "labFindings": "粪检可见虫卵或孕节；嗜酸性粒细胞多正常。",
    "drugs": [
      "吡喹酮",
      "氯硝柳胺（替代）"
    ],
    "prevention": [
      "不生食牛肉",
      "肉类检疫",
      "粪便管理"
    ],
    "epidemiology": "牧区多见，与生食牛肉习惯相关。",
    "resistance": "囊尾蚴对热敏感；冷冻灭活条件待核。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch5-s02-01",
      "kp-parasitology-ch5-s02-02",
      "kp-parasitology-ch5-s02-03",
      "kp-parasitology-ch5-s02-04"
    ],
    "tags": [
      "牛带绦虫",
      "囊尾蚴",
      "牛肉"
    ],
    "mnemonic": "头节无钩，孕节15~30支；牛为中间宿主，人不患囊尾蚴病。",
    "source": "人体寄生虫学（第10版）· 绦虫",
    "lifeCycleRows": [
      {
        "stage": "成虫产卵/孕节排出",
        "host": "人（终宿主）",
        "site": "小肠→粪便",
        "infective": "虫卵/孕节"
      },
      {
        "stage": "牛吞食虫卵",
        "host": "牛（中间宿主）",
        "site": "肌肉",
        "infective": "囊尾蚴"
      },
      {
        "stage": "人食入牛肉",
        "host": "人",
        "site": "小肠",
        "infective": "囊尾蚴（感染期）"
      },
      {
        "stage": "成虫寄生",
        "host": "人（终宿主）",
        "site": "小肠",
        "infective": "成虫（致病阶段）"
      },
      {
        "stage": "孕节排出",
        "host": "人（终宿主）",
        "site": "粪便",
        "infective": "孕节"
      }
    ]
  },
  "echinococcus-granulosus": {
    "id": "echinococcus-granulosus",
    "name": "细粒棘球绦虫",
    "commonName": "棘球蚴",
    "en": "Echinococcus granulosus",
    "aliases": [
      "囊型棘球蚴",
      "细粒棘球绦虫"
    ],
    "category": "绦虫",
    "subcategory": "棘球绦虫",
    "hostType": "生物源性",
    "morphology": "成虫短小，长约3~6mm，头节有吸盘和顶突小钩，通常3节；幼虫为棘球蚴，呈囊状。",
    "eggMorphology": "虫卵与带绦虫卵相似，内含六钩蚴。",
    "lifeCycle": "成虫寄生于犬等终宿主小肠；虫卵随粪便排出，被羊、牛等中间宿主吞食后形成棘球蚴；人误食虫卵成为偶然中间宿主，棘球蚴在肝、肺等缓慢生长。",
    "infectiveStage": "虫卵",
    "infectionRoute": "经口（接触犬或摄入被虫卵污染的食物/水）",
    "site": "肝、肺、脑、骨等（棘球蚴）",
    "definitiveHost": "犬（终宿主）",
    "intermediateHost": [
      "羊、牛等（中间宿主）",
      "人（偶然中间宿主）"
    ],
    "reservoirHost": "犬、羊、牛等",
    "paratenicHost": "无",
    "pathogenesis": "棘球蚴囊性扩张、压迫周围组织；破裂可致过敏性休克或播散。",
    "clinicalFeatures": [
      "早期多无症状",
      "右上腹包块、肝区不适",
      "咳嗽、胸痛（肺棘球蚴）",
      "破裂：过敏反应、休克"
    ],
    "ectopic": [
      "肝",
      "肺",
      "脑",
      "骨",
      "肾"
    ],
    "diagnosis": [
      "超声（首选）",
      "CT/MRI 定位",
      "血清学（ELISA/免疫印迹）",
      "禁止穿刺，防囊液外溢"
    ],
    "labFindings": "嗜酸性粒细胞可升高；血清学阳性；影像可见囊性占位。",
    "drugs": [
      "阿苯达唑（术前/术后/不能手术）",
      "手术切除",
      "PAIR（超声引导下穿刺-抽液-注射-再抽吸）"
    ],
    "prevention": [
      "犬定期驱虫",
      "不接触犬粪",
      "饭前洗手",
      "牧区卫生"
    ],
    "epidemiology": "牧区多见，犬-羊循环为主，人偶然感染。",
    "resistance": "虫卵对干燥敏感，对热敏感（待核）；一般消毒剂作用有限。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch5-s03-01",
      "kp-parasitology-ch5-s03-02",
      "kp-parasitology-ch5-s03-03",
      "kp-parasitology-ch5-s03-04",
      "kp-parasitology-ch5-s03-05"
    ],
    "tags": [
      "棘球蚴",
      "犬",
      "羊",
      "肝"
    ],
    "mnemonic": "犬终宿主，羊中间，人偶然；肝肺囊性占位，禁穿刺。",
    "source": "人体寄生虫学（第10版）· 绦虫",
    "lifeCycleRows": [
      {
        "stage": "成虫产卵",
        "host": "犬（终宿主）",
        "site": "小肠→粪便",
        "infective": "虫卵"
      },
      {
        "stage": "中间宿主吞食",
        "host": "羊、牛等（中间宿主）",
        "site": "组织",
        "infective": "棘球蚴"
      },
      {
        "stage": "人误食虫卵",
        "host": "人（偶然中间宿主）",
        "site": "肝/肺",
        "infective": "虫卵（感染期）"
      },
      {
        "stage": "棘球蚴生长",
        "host": "人",
        "site": "肝/肺/骨",
        "infective": "棘球蚴（致病阶段）"
      },
      {
        "stage": "犬吞食",
        "host": "犬（终宿主）",
        "site": "小肠",
        "infective": "棘球蚴→成虫"
      }
    ]
  },
  "echinococcus-multilocularis": {
    "id": "echinococcus-multilocularis",
    "name": "多房棘球绦虫",
    "commonName": "泡球蚴",
    "en": "Echinococcus multilocularis",
    "aliases": [
      "多房棘球蚴",
      "泡球蚴"
    ],
    "category": "绦虫",
    "subcategory": "棘球绦虫",
    "hostType": "生物源性",
    "morphology": "成虫短小，长约2~4mm；幼虫为泡球蚴，呈多房囊泡，浸润性生长。",
    "eggMorphology": "虫卵与细粒棘球绦虫卵相似。",
    "lifeCycle": "成虫寄生于狐、犬等终宿主小肠；虫卵随粪便排出，鼠类中间宿主吞食后形成泡球蚴；人误食虫卵成为偶然中间宿主，泡球蚴在肝内浸润生长。",
    "infectiveStage": "虫卵",
    "infectionRoute": "经口（接触狐犬或摄入被虫卵污染的食物/水）",
    "site": "肝（泡球蚴），可转移至肺、脑",
    "definitiveHost": "狐、犬等（终宿主）",
    "intermediateHost": [
      "鼠类（中间宿主）",
      "人（偶然中间宿主）"
    ],
    "reservoirHost": "狐、犬、鼠",
    "paratenicHost": "无",
    "pathogenesis": "泡球蚴浸润性生长，破坏肝组织，类似肝癌；可发生转移。",
    "clinicalFeatures": [
      "右上腹包块、肝区痛",
      "黄疸、门脉高压",
      "消瘦、肝功能损害",
      "肺/脑转移症状"
    ],
    "ectopic": [
      "肝",
      "肺",
      "脑"
    ],
    "diagnosis": [
      "超声/CT/MRI（首选影像）",
      "血清学",
      "活检风险高，禁穿刺",
      "分子检测"
    ],
    "labFindings": "嗜酸性粒细胞可升高；影像可见浸润性病灶；血清学阳性。",
    "drugs": [
      "阿苯达唑长期治疗",
      "手术切除",
      "肝移植（晚期）"
    ],
    "prevention": [
      "灭狐犬、鼠",
      "不接触野生动物",
      "卫生宣教"
    ],
    "epidemiology": "北半球寒带和牧区多见，狐-鼠循环为主。",
    "resistance": "虫卵对热敏感；对干燥敏感（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch5-s04-01",
      "kp-parasitology-ch5-s04-02",
      "kp-parasitology-ch5-s04-03"
    ],
    "tags": [
      "泡球蚴",
      "狐",
      "鼠",
      "肝"
    ],
    "mnemonic": "狐犬终宿主，鼠中间，人偶然；泡球蚴浸润似肝癌。",
    "source": "人体寄生虫学（第10版）· 绦虫",
    "lifeCycleRows": [
      {
        "stage": "成虫产卵",
        "host": "狐、犬（终宿主）",
        "site": "小肠→粪便",
        "infective": "虫卵"
      },
      {
        "stage": "鼠吞食虫卵",
        "host": "鼠类（中间宿主）",
        "site": "肝",
        "infective": "泡球蚴"
      },
      {
        "stage": "人误食虫卵",
        "host": "人（偶然中间宿主）",
        "site": "肝",
        "infective": "虫卵（感染期）"
      },
      {
        "stage": "泡球蚴生长",
        "host": "人",
        "site": "肝/肺/脑",
        "infective": "泡球蚴（致病阶段）"
      },
      {
        "stage": "狐犬吞食",
        "host": "狐、犬（终宿主）",
        "site": "小肠",
        "infective": "泡球蚴→成虫"
      }
    ]
  },
  "spirometra-mansoni": {
    "id": "spirometra-mansoni",
    "name": "曼氏迭宫绦虫",
    "commonName": "裂头蚴",
    "en": "Spirometra mansoni",
    "aliases": [
      "孟氏裂头绦虫",
      "裂头蚴"
    ],
    "category": "绦虫",
    "subcategory": "迭宫绦虫",
    "hostType": "生物源性",
    "morphology": "成虫长可达60~100cm，头节呈矛头状，有吸槽；幼虫为裂头蚴，白色带状。",
    "eggMorphology": "虫卵椭圆形，一端有盖，另一端有突起（待核）。",
    "lifeCycle": "成虫寄生于猫、犬等终宿主小肠；虫卵入水孵出钩球蚴，被剑水蚤吞食发育为原尾蚴；蛙、蛇等吞食剑水蚤后形成裂头蚴；人食入含裂头蚴的蛙蛇肉、饮含剑水蚤的水或局部敷贴生蛙肉而感染，裂头蚴在组织内移行。",
    "infectiveStage": "裂头蚴",
    "infectionRoute": "经口（生食蛙、蛇肉；饮生水）；皮肤接触（民间敷贴）",
    "site": "皮下、眼、脑、口腔",
    "definitiveHost": "猫、犬等食肉动物",
    "intermediateHost": [
      "剑水蚤（第一中间宿主）",
      "蛙、蛇（第二中间宿主）"
    ],
    "reservoirHost": "猫、犬等",
    "paratenicHost": "蛙、蛇、猪等（转续宿主）",
    "pathogenesis": "裂头蚴移行形成游走性皮下结节；可累及眼、脑。",
    "clinicalFeatures": [
      "游走性皮下结节",
      "眼睑肿胀、眼球突出",
      "癫痫、头痛（脑裂头蚴病）",
      "口腔/颊部肿块"
    ],
    "ectopic": [
      "皮下",
      "眼",
      "脑",
      "口腔"
    ],
    "diagnosis": [
      "皮下结节活检/虫体鉴定（首选）",
      "血清学",
      "影像学定位",
      "询问生食蛙蛇或敷贴史"
    ],
    "labFindings": "嗜酸性粒细胞可升高；活检可见裂头蚴。",
    "drugs": [
      "手术取虫（首选）",
      "吡喹酮（辅助，待核）"
    ],
    "prevention": [
      "不食生蛙蛇肉",
      "不饮生水",
      "不用生蛙肉敷贴",
      "猫犬驱虫"
    ],
    "epidemiology": "亚洲多见，与食蛙蛇习惯或民间敷贴相关。",
    "resistance": "裂头蚴对热敏感，煮熟可灭活；酒醋不能可靠灭活（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch5-s06-01",
      "kp-parasitology-ch5-s06-02",
      "kp-parasitology-ch5-s06-03"
    ],
    "tags": [
      "裂头蚴",
      "蛙",
      "蛇",
      "剑水蚤"
    ],
    "mnemonic": "剑水蚤第一，蛙蛇第二；裂头蚴游走，皮下眼脑。",
    "source": "人体寄生虫学（第10版）· 绦虫",
    "lifeCycleRows": [
      {
        "stage": "成虫产卵",
        "host": "猫、犬（终宿主）",
        "site": "小肠→粪便",
        "infective": "虫卵"
      },
      {
        "stage": "水中孵化",
        "host": "水",
        "site": "水",
        "infective": "钩球蚴"
      },
      {
        "stage": "剑水蚤体内",
        "host": "剑水蚤（第一中间宿主）",
        "site": "体腔",
        "infective": "原尾蚴"
      },
      {
        "stage": "蛙蛇体内",
        "host": "蛙、蛇（第二中间宿主）",
        "site": "肌肉",
        "infective": "裂头蚴（感染期）"
      },
      {
        "stage": "人感染",
        "host": "人（偶然宿主）",
        "site": "皮下/眼/脑",
        "infective": "裂头蚴"
      },
      {
        "stage": "成虫寄生",
        "host": "猫、犬（终宿主）",
        "site": "小肠",
        "infective": "成虫（致病阶段）"
      }
    ]
  }
};
  window.PARASITE_BATCHES.push({batch:'p2', items:items});
  window.mergeParasiteBatch('p2', items);
})();

;
/* 寄生虫库 p3：原虫 7 种 */
(function(){
  if(!window.PARASITE_BATCHES) window.PARASITE_BATCHES=[];
  if(!window.mergeParasiteBatch){
    window.mergeParasiteBatch=function(batch, items){
      if(typeof DATA==='undefined'||!DATA.parasites){ console.warn('[parasites] DATA.parasites 未就绪，批次 '+batch+' 未合并'); return {added:0,skipped:0}; }
      var added=0, skipped=0;
      Object.keys(items).forEach(function(id){
        if(DATA.parasites[id]){ console.warn('[parasites] 冲突，保留先加载者：'+id); skipped++; return; }
        DATA.parasites[id]=items[id]; added++;
      });
      console.info('[parasites] 批次 '+batch+'：新增 '+added+'，跳过 '+skipped);
      return {added:added,skipped:skipped};
    };
  }
  var items={
  "entamoeba-coli": {
    "id": "entamoeba-coli",
    "name": "结肠内阿米巴",
    "commonName": "结肠内阿米巴",
    "en": "Entamoeba coli",
    "aliases": [
      "结肠阿米巴"
    ],
    "category": "原虫",
    "subcategory": "叶足虫（阿米巴）",
    "hostType": "土源性",
    "morphology": "滋养体较大，直径约20~50μm，内含细菌和食物泡；包囊圆形，成熟包囊八核（待核）。",
    "eggMorphology": "包囊圆形，八核；碘染可见糖原块。",
    "lifeCycle": "包囊经口进入结肠，脱囊为滋养体，二分裂繁殖；部分滋养体形成包囊随粪便排出；不侵入组织。",
    "infectiveStage": "成熟包囊（八核）",
    "infectionRoute": "经口（污染食物/水）",
    "site": "结肠腔",
    "definitiveHost": "人",
    "intermediateHost": [],
    "reservoirHost": "人",
    "paratenicHost": "无",
    "pathogenesis": "非致病共栖，不侵入肠壁；主要意义是与溶组织内阿米巴鉴别。",
    "clinicalFeatures": [
      "无症状",
      "可有轻度腹泻（非特异）",
      "不引起阿米巴痢疾或肝脓肿"
    ],
    "ectopic": [],
    "diagnosis": [
      "粪检包囊/滋养体（首选）",
      "碘染/铁苏木素染色鉴别",
      "与溶组织内阿米巴鉴别（核数、是否吞噬红细胞）"
    ],
    "labFindings": "粪检可见八核包囊；不吞噬红细胞。",
    "drugs": [
      "一般不需治疗",
      "卫生宣教"
    ],
    "prevention": [
      "饮水卫生",
      "饭前便后洗手",
      "粪便管理"
    ],
    "epidemiology": "全球分布，卫生条件较差地区多见。",
    "resistance": "包囊对干燥敏感，对含氯消毒剂抵抗力较强（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch1-s03-01",
      "kp-parasitology-ch1-s03-02",
      "kp-parasitology-ch1-s03-03"
    ],
    "tags": [
      "非致病",
      "八核包囊",
      "鉴别"
    ],
    "mnemonic": "八核包囊，结肠共栖；不侵组织，重点在鉴别。",
    "source": "人体寄生虫学（第10版）· 医学原虫",
    "lifeCycleRows": [
      {
        "stage": "包囊排出",
        "host": "人（终宿主）",
        "site": "结肠→粪便",
        "infective": "包囊"
      },
      {
        "stage": "经口感染",
        "host": "人",
        "site": "口→胃",
        "infective": "包囊（感染期）"
      },
      {
        "stage": "结肠脱囊",
        "host": "人",
        "site": "结肠",
        "infective": "滋养体"
      },
      {
        "stage": "二分裂繁殖",
        "host": "人",
        "site": "结肠腔",
        "infective": "滋养体"
      },
      {
        "stage": "形成包囊",
        "host": "人",
        "site": "结肠",
        "infective": "包囊"
      }
    ]
  },
  "naegleria-fowleri": {
    "id": "naegleria-fowleri",
    "name": "福氏耐格里阿米巴",
    "commonName": "福氏耐格里阿米巴",
    "en": "Naegleria fowleri",
    "aliases": [
      "食脑阿米巴"
    ],
    "category": "原虫",
    "subcategory": "叶足虫（阿米巴）",
    "hostType": "自由生活（水源性）",
    "morphology": "滋养体有阿米巴型和鞭毛型两种形态；包囊圆形，单核。",
    "eggMorphology": "包囊圆形，单核；无虫卵。",
    "lifeCycle": "自由生活在淡水、土壤；人在污染水中游泳或洗鼻，滋养体经鼻黏膜沿嗅神经入脑，引起原发性阿米巴脑膜脑炎。",
    "infectiveStage": "滋养体",
    "infectionRoute": "经鼻（吸入或冲洗污染淡水）",
    "site": "脑膜、脑",
    "definitiveHost": "无（自由生活阿米巴；人偶然感染）",
    "intermediateHost": [],
    "reservoirHost": "淡水、土壤（环境）",
    "paratenicHost": "无",
    "pathogenesis": "滋养体沿嗅神经侵入脑，引起坏死性出血性脑膜脑炎；进展迅速。",
    "clinicalFeatures": [
      "暴发性头痛、发热",
      "恶心、呕吐、颈强直",
      "意识障碍、癫痫",
      "多在数日内死亡"
    ],
    "ectopic": [],
    "diagnosis": [
      "脑脊液涂片/培养（首选，急）",
      "PCR/分子检测",
      "影像学辅助",
      "询问淡水接触史"
    ],
    "labFindings": "脑脊液可见滋养体；中性粒细胞增多；PCR 可阳性。",
    "drugs": [
      "两性霉素B（核心）",
      "米替福新/氟康唑等联合（待核）"
    ],
    "prevention": [
      "避免在温暖淡水游泳、潜水",
      "不用生水洗鼻",
      "饮水消毒"
    ],
    "epidemiology": "全球温暖淡水地区，夏季多见，儿童和青年多见。",
    "resistance": "包囊对干燥敏感；对氯抵抗力较强（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch1-s04-01",
      "kp-parasitology-ch1-s04-02",
      "kp-parasitology-ch1-s04-03",
      "kp-parasitology-ch1-s04-04"
    ],
    "tags": [
      "食脑阿米巴",
      "经鼻",
      "淡水",
      "PAM"
    ],
    "mnemonic": "淡水入鼻，沿嗅神经入脑；暴发性 PAM，脑脊液找滋养体。",
    "source": "人体寄生虫学（第10版）· 医学原虫",
    "lifeCycleRows": [
      {
        "stage": "环境滋养体",
        "host": "淡水/土壤",
        "site": "水体/土壤",
        "infective": "滋养体"
      },
      {
        "stage": "经鼻感染",
        "host": "人",
        "site": "鼻腔黏膜",
        "infective": "滋养体（感染期）"
      },
      {
        "stage": "沿嗅神经移行",
        "host": "人",
        "site": "嗅神经",
        "infective": "滋养体"
      },
      {
        "stage": "脑内繁殖",
        "host": "人",
        "site": "脑膜/脑",
        "infective": "滋养体（致病阶段）"
      },
      {
        "stage": "引起 PAM",
        "host": "人",
        "site": "脑",
        "infective": "坏死性出血性脑膜脑炎"
      }
    ]
  },
  "giardia-lamblia": {
    "id": "giardia-lamblia",
    "name": "蓝氏贾第鞭毛虫",
    "commonName": "贾第虫",
    "en": "Giardia lamblia",
    "aliases": [
      "蓝氏贾第虫",
      "Giardia duodenalis"
    ],
    "category": "原虫",
    "subcategory": "鞭毛虫",
    "hostType": "土源性",
    "morphology": "滋养体梨形，双核，腹面吸盘，4对鞭毛；包囊椭圆形，四核。",
    "eggMorphology": "包囊椭圆形，四核；无虫卵。",
    "lifeCycle": "包囊经口进入小肠，脱囊为滋养体，吸附于十二指肠和空肠；部分滋养体形成包囊随粪便排出。",
    "infectiveStage": "成熟包囊（四核）",
    "infectionRoute": "经口（污染水/食物）",
    "site": "十二指肠、空肠",
    "definitiveHost": "人（及动物）",
    "intermediateHost": [],
    "reservoirHost": "人、动物",
    "paratenicHost": "无",
    "pathogenesis": "吸盘吸附微绒毛，损伤刷状缘；脂肪吸收障碍，引起腹泻。",
    "clinicalFeatures": [
      "水样腹泻、脂肪泻",
      "腹胀、恶心",
      "体重下降",
      "免疫低下者迁延"
    ],
    "ectopic": [],
    "diagnosis": [
      "粪检包囊/滋养体（首选）",
      "粪便抗原检测",
      "十二指肠引流/活检（疑难）"
    ],
    "labFindings": "粪检可见包囊；粪便抗原阳性；可有脂肪泻。",
    "drugs": [
      "甲硝唑（首选）",
      "替硝唑",
      "巴龙霉素（孕妇，待核）"
    ],
    "prevention": [
      "饮水卫生",
      "不饮生水、不食未洗食物",
      "粪便管理"
    ],
    "epidemiology": "全球分布，水源性传播多见，儿童和旅行者常见。",
    "resistance": "包囊对氯抵抗力较强；煮沸可灭活（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch2-s01-01",
      "kp-parasitology-ch2-s01-02",
      "kp-parasitology-ch2-s01-03",
      "kp-parasitology-ch2-s01-04",
      "kp-parasitology-ch2-s01-05",
      "kp-parasitology-ch2-s01-06"
    ],
    "tags": [
      "贾第虫",
      "四核包囊",
      "脂肪泻",
      "水源"
    ],
    "mnemonic": "梨形双核带吸盘，四核包囊经口传；吸附十二指肠，脂肪泻。",
    "source": "人体寄生虫学（第10版）· 医学原虫",
    "lifeCycleRows": [
      {
        "stage": "包囊排出",
        "host": "人/动物",
        "site": "小肠→粪便",
        "infective": "包囊"
      },
      {
        "stage": "经口感染",
        "host": "人",
        "site": "口→胃",
        "infective": "包囊（感染期）"
      },
      {
        "stage": "小肠脱囊",
        "host": "人",
        "site": "十二指肠",
        "infective": "滋养体"
      },
      {
        "stage": "吸附繁殖",
        "host": "人",
        "site": "十二指肠/空肠",
        "infective": "滋养体（致病阶段）"
      },
      {
        "stage": "形成包囊",
        "host": "人",
        "site": "小肠",
        "infective": "包囊"
      }
    ]
  },
  "trichomonas-vaginalis": {
    "id": "trichomonas-vaginalis",
    "name": "阴道毛滴虫",
    "commonName": "滴虫",
    "en": "Trichomonas vaginalis",
    "aliases": [
      "阴道滴虫"
    ],
    "category": "原虫",
    "subcategory": "鞭毛虫",
    "hostType": "人际传播",
    "morphology": "滋养体梨形或椭圆形，有波动膜和前鞭毛；无包囊。",
    "eggMorphology": "无包囊，仅见滋养体。",
    "lifeCycle": "滋养体寄生于女性阴道、尿道和男性尿道、前列腺；通过性接触或间接接触传播；不形成包囊。",
    "infectiveStage": "滋养体",
    "infectionRoute": "性接触；间接接触（共用浴具/泳衣）",
    "site": "阴道、尿道、前列腺",
    "definitiveHost": "人",
    "intermediateHost": [],
    "reservoirHost": "患者及带虫者",
    "paratenicHost": "无",
    "pathogenesis": "阴道 pH 升高，黏膜炎症；男性多无症状带虫。",
    "clinicalFeatures": [
      "黄绿色泡沫状白带",
      "外阴瘙痒、灼痛",
      "尿频尿痛",
      "男性无症状或尿道炎"
    ],
    "ectopic": [],
    "diagnosis": [
      "阴道分泌物湿片（首选）",
      "培养/核酸扩增",
      "性伴侣同治"
    ],
    "labFindings": "湿片可见活动滋养体；阴道 pH 升高；白细胞增多。",
    "drugs": [
      "甲硝唑（首选）",
      "替硝唑",
      "性伴侣同治"
    ],
    "prevention": [
      "安全性行为",
      "不共用浴具",
      "规范治疗"
    ],
    "epidemiology": "全球分布，性传播为主，女性多见。",
    "resistance": "滋养体对干燥和热敏感；甲硝唑耐药待核。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch2-s02-01",
      "kp-parasitology-ch2-s02-02",
      "kp-parasitology-ch2-s02-03",
      "kp-parasitology-ch2-s02-04",
      "kp-parasitology-ch2-s02-05"
    ],
    "tags": [
      "滴虫",
      "性传播",
      "泡沫状白带",
      "甲硝唑"
    ],
    "mnemonic": "只滋养体无包囊，波动膜；黄绿泡沫白带，伴侣同治。",
    "source": "人体寄生虫学（第10版）· 医学原虫",
    "lifeCycleRows": [
      {
        "stage": "滋养体存在",
        "host": "人",
        "site": "阴道/尿道",
        "infective": "滋养体"
      },
      {
        "stage": "性接触传播",
        "host": "人",
        "site": "黏膜",
        "infective": "滋养体（感染期）"
      },
      {
        "stage": "尿道/前列腺寄生",
        "host": "男性",
        "site": "尿道/前列腺",
        "infective": "滋养体"
      },
      {
        "stage": "阴道寄生",
        "host": "女性",
        "site": "阴道",
        "infective": "滋养体（致病阶段）"
      },
      {
        "stage": "无包囊阶段",
        "host": "人",
        "site": "黏膜",
        "infective": "滋养体"
      }
    ]
  },
  "leishmania-donovani": {
    "id": "leishmania-donovani",
    "name": "杜氏利什曼原虫",
    "commonName": "黑热病病原",
    "en": "Leishmania donovani",
    "aliases": [
      "利什曼原虫"
    ],
    "category": "原虫",
    "subcategory": "鞭毛虫",
    "hostType": "生物源性（白蛉传播）",
    "morphology": "无鞭毛体（利杜体）在巨噬细胞内，椭圆形；前鞭毛体在白蛉体内，有鞭毛。",
    "eggMorphology": "无虫卵；无鞭毛体/前鞭毛体。",
    "lifeCycle": "白蛉叮咬患者或犬等储存宿主，吸入无鞭毛体；在白蛉体内发育为前鞭毛体；再叮咬人时，前鞭毛体进入巨噬细胞，转变为无鞭毛体并繁殖；肝、脾、骨髓、淋巴结受累。",
    "infectiveStage": "前鞭毛体",
    "infectionRoute": "经白蛉叮咬",
    "site": "巨噬细胞（肝、脾、骨髓、淋巴结）",
    "definitiveHost": "人及犬等哺乳动物",
    "intermediateHost": [],
    "reservoirHost": "犬、患者及带虫者",
    "paratenicHost": "无",
    "pathogenesis": "巨噬细胞内繁殖，引起肝脾肿大、骨髓抑制和免疫抑制。",
    "clinicalFeatures": [
      "长期不规则发热",
      "脾大、肝大",
      "贫血、白细胞/血小板减少",
      "消瘦、皮肤色素沉着（黑热病）"
    ],
    "ectopic": [],
    "diagnosis": [
      "骨髓涂片查无鞭毛体（首选）",
      "淋巴结/脾穿刺（谨慎）",
      "rk39 快速诊断",
      "血清学/PCR"
    ],
    "labFindings": "全血细胞减少；骨髓可见利杜体；rk39 阳性。",
    "drugs": [
      "脂质体两性霉素B（首选）",
      "五价锑剂（待核/部分地区）",
      "米替福新"
    ],
    "prevention": [
      "防白蛉叮咬",
      "犬的管理",
      "病例治疗"
    ],
    "epidemiology": "亚洲、非洲、南美部分地区，白蛉媒介，犬可作储存宿主。",
    "resistance": "前鞭毛体对热敏感；防制白蛉是重点。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch2-s03-01",
      "kp-parasitology-ch2-s03-02",
      "kp-parasitology-ch2-s03-03",
      "kp-parasitology-ch2-s03-04",
      "kp-parasitology-ch2-s03-05",
      "kp-parasitology-ch2-s03-06"
    ],
    "tags": [
      "黑热病",
      "白蛉",
      "巨噬细胞",
      "rk39"
    ],
    "mnemonic": "白蛉传播，巨噬细胞内；肝脾大、全血细胞少，骨髓找利杜体。",
    "source": "人体寄生虫学（第10版）· 医学原虫",
    "lifeCycleRows": [
      {
        "stage": "无鞭毛体",
        "host": "患者/犬",
        "site": "巨噬细胞",
        "infective": "无鞭毛体"
      },
      {
        "stage": "白蛉吸血",
        "host": "白蛉（媒介）",
        "site": "白蛉胃",
        "infective": "无鞭毛体"
      },
      {
        "stage": "白蛉体内发育",
        "host": "白蛉",
        "site": "白蛉胃/唾液腺",
        "infective": "前鞭毛体（感染期）"
      },
      {
        "stage": "叮咬感染",
        "host": "人",
        "site": "皮肤→巨噬细胞",
        "infective": "前鞭毛体"
      },
      {
        "stage": "巨噬细胞内繁殖",
        "host": "人",
        "site": "肝/脾/骨髓",
        "infective": "无鞭毛体（致病阶段）"
      }
    ]
  },
  "toxoplasma-gondii": {
    "id": "toxoplasma-gondii",
    "name": "刚地弓形虫",
    "commonName": "弓形虫",
    "en": "Toxoplasma gondii",
    "aliases": [
      "弓形体"
    ],
    "category": "原虫",
    "subcategory": "孢子虫",
    "hostType": "生物源性（猫科终宿主）",
    "morphology": "速殖子新月形；包囊内含缓殖子；卵囊圆形，含2个孢子囊。",
    "eggMorphology": "卵囊圆形，随猫粪排出，含2个孢子囊（待核）。",
    "lifeCycle": "猫科动物为终宿主，吞食包囊或卵囊后在肠上皮进行有性繁殖并排出卵囊；人及多种动物为中间宿主，吞食卵囊或包囊后，速殖子在细胞内繁殖并形成组织包囊。",
    "infectiveStage": "卵囊（猫粪）；包囊（生肉）",
    "infectionRoute": "经口（卵囊/包囊）；胎盘；输血/移植（少见）",
    "site": "全身有核细胞（脑、眼、淋巴结、肌肉）",
    "definitiveHost": "猫科动物",
    "intermediateHost": [
      "人及其他温血动物"
    ],
    "reservoirHost": "猫、鼠、猪、羊等",
    "paratenicHost": "无",
    "pathogenesis": "细胞内寄生并形成组织包囊；先天感染可致脑和眼损害；免疫抑制者可发生脑炎。",
    "clinicalFeatures": [
      "多数为隐性感染",
      "淋巴结肿大、发热",
      "先天弓形虫病：脑积水、视网膜脉络膜炎",
      "免疫抑制：脑炎、肺炎"
    ],
    "ectopic": [
      "脑",
      "眼",
      "淋巴结",
      "肌肉"
    ],
    "diagnosis": [
      "血清学 IgG/IgM/亲和力（首选）",
      "PCR",
      "影像（脑/眼）",
      "孕妇/免疫抑制者筛查"
    ],
    "labFindings": "IgM/IgG 阳性；PCR 阳性；影像可见环形强化病灶。",
    "drugs": [
      "乙胺嘧啶+磺胺嘧啶+亚叶酸钙",
      "螺旋霉素（孕妇）",
      "免疫抑制者维持治疗"
    ],
    "prevention": [
      "不食生肉",
      "猫粪处理",
      "孕妇避免接触猫粪",
      "输血筛查"
    ],
    "epidemiology": "全球分布，猫科动物为终宿主，生肉和猫粪是主要来源。",
    "resistance": "卵囊对干燥和热敏感；包囊冷冻灭活条件待核。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch3-s02-01",
      "kp-parasitology-ch3-s02-02",
      "kp-parasitology-ch3-s02-03",
      "kp-parasitology-ch3-s02-04",
      "kp-parasitology-ch3-s02-05",
      "kp-parasitology-ch3-s02-06"
    ],
    "tags": [
      "弓形虫",
      "猫",
      "生肉",
      "先天感染"
    ],
    "mnemonic": "猫终宿主，人中间；卵囊猫粪、包囊生肉，孕妇当心。",
    "source": "人体寄生虫学（第10版）· 医学原虫",
    "lifeCycleRows": [
      {
        "stage": "卵囊/包囊",
        "host": "猫粪/生肉",
        "site": "环境/肉类",
        "infective": "卵囊/包囊"
      },
      {
        "stage": "经口感染",
        "host": "人/动物",
        "site": "口→肠",
        "infective": "卵囊/包囊（感染期）"
      },
      {
        "stage": "肠上皮繁殖",
        "host": "中间宿主",
        "site": "肠上皮",
        "infective": "速殖子"
      },
      {
        "stage": "组织包囊",
        "host": "人/动物",
        "site": "脑/眼/肌肉",
        "infective": "包囊（致病阶段）"
      },
      {
        "stage": "猫科有性繁殖",
        "host": "猫科动物（终宿主）",
        "site": "猫肠上皮",
        "infective": "卵囊"
      }
    ]
  },
  "cryptosporidium-spp": {
    "id": "cryptosporidium-spp",
    "name": "隐孢子虫",
    "commonName": "隐孢子虫",
    "en": "Cryptosporidium spp.",
    "aliases": [
      "隐孢子虫属"
    ],
    "category": "原虫",
    "subcategory": "孢子虫",
    "hostType": "土源性（卵囊经口）",
    "morphology": "卵囊圆形，内含4个裸露子孢子；滋养体和裂殖体附着于肠上皮刷状缘。",
    "eggMorphology": "卵囊圆形，改良抗酸染色呈红色。",
    "lifeCycle": "卵囊经口进入小肠，子孢子脱囊侵入上皮细胞刷状缘，进行裂体增殖和有性繁殖，形成卵囊随粪便排出；卵囊排出时已具感染性。",
    "infectiveStage": "卵囊",
    "infectionRoute": "经口（污染水/食物；人畜共患）",
    "site": "小肠上皮细胞刷状缘",
    "definitiveHost": "人及多种动物",
    "intermediateHost": [],
    "reservoirHost": "人、牛等",
    "paratenicHost": "无",
    "pathogenesis": "微绒毛损伤，吸收障碍，水样腹泻；免疫低下者迁延。",
    "clinicalFeatures": [
      "水样腹泻、腹痛",
      "恶心、呕吐",
      "免疫正常者多为自限性",
      "AIDS/免疫抑制者严重迁延"
    ],
    "ectopic": [],
    "diagnosis": [
      "改良抗酸染色查卵囊（首选）",
      "粪便抗原/PCR",
      "免疫抑制者多次粪检"
    ],
    "labFindings": "改良抗酸染色阳性；PCR 阳性；水样便。",
    "drugs": [
      "硝唑尼特（免疫正常者）",
      "免疫重建/抗逆转录病毒（AIDS）",
      "补液支持"
    ],
    "prevention": [
      "饮水卫生",
      "不饮生水",
      "牛粪管理",
      "手卫生"
    ],
    "epidemiology": "全球分布，水源性和人畜共患，儿童及免疫低下者多见。",
    "resistance": "卵囊对含氯消毒剂抵抗力强；煮沸可灭活（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch3-s03-01",
      "kp-parasitology-ch3-s03-02",
      "kp-parasitology-ch3-s03-03",
      "kp-parasitology-ch3-s03-04"
    ],
    "tags": [
      "隐孢子虫",
      "卵囊",
      "水源",
      "AIDS"
    ],
    "mnemonic": "卵囊经口，刷状缘寄生；改良抗酸红，水样腹泻。",
    "source": "人体寄生虫学（第10版）· 医学原虫",
    "lifeCycleRows": [
      {
        "stage": "卵囊排出",
        "host": "人/动物",
        "site": "小肠→粪便",
        "infective": "卵囊（感染期）"
      },
      {
        "stage": "经口感染",
        "host": "人",
        "site": "口→肠",
        "infective": "卵囊"
      },
      {
        "stage": "肠上皮侵入",
        "host": "人",
        "site": "小肠刷状缘",
        "infective": "子孢子"
      },
      {
        "stage": "裂体增殖",
        "host": "人",
        "site": "肠上皮",
        "infective": "滋养体/裂殖体"
      },
      {
        "stage": "形成卵囊",
        "host": "人",
        "site": "肠上皮",
        "infective": "卵囊"
      }
    ]
  }
};
  window.PARASITE_BATCHES.push({batch:'p3', items:items});
  window.mergeParasiteBatch('p3', items);
})();

;
/* 寄生虫库 p4：疟原虫+节肢动物 10 种 */
(function(){
  if(!window.PARASITE_BATCHES) window.PARASITE_BATCHES=[];
  if(!window.mergeParasiteBatch){
    window.mergeParasiteBatch=function(batch, items){
      if(typeof DATA==='undefined'||!DATA.parasites){ console.warn('[parasites] DATA.parasites 未就绪，批次 '+batch+' 未合并'); return {added:0,skipped:0}; }
      var added=0, skipped=0;
      Object.keys(items).forEach(function(id){
        if(DATA.parasites[id]){ console.warn('[parasites] 冲突，保留先加载者：'+id); skipped++; return; }
        DATA.parasites[id]=items[id]; added++;
      });
      console.info('[parasites] 批次 '+batch+'：新增 '+added+'，跳过 '+skipped);
      return {added:added,skipped:skipped};
    };
  }
  var items={
  "plasmodium-vivax": {
    "id": "plasmodium-vivax",
    "name": "间日疟原虫",
    "commonName": "间日疟原虫",
    "en": "Plasmodium vivax",
    "aliases": [
      "间日疟"
    ],
    "category": "原虫",
    "subcategory": "疟原虫",
    "hostType": "生物源性（蚊传播）",
    "morphology": "红内期可见环状体、滋养体；感染红细胞较正常大，可见薛氏点；配子体圆形或卵圆形。",
    "eggMorphology": "无虫卵；血涂片可见环状体、滋养体、裂殖体和配子体。",
    "lifeCycle": "人是中间宿主，雌性按蚊是终宿主；子孢子经蚊叮咬进入人体，先在肝细胞进行红外期，再侵入红细胞进行红内期；部分形成配子体，被蚊吸入后在蚊体内完成有性繁殖，形成子孢子。间日疟有休眠子，可复发。",
    "infectiveStage": "子孢子",
    "infectionRoute": "经雌性按蚊叮咬",
    "site": "肝细胞、红细胞；蚊体内",
    "definitiveHost": "雌性按蚊",
    "intermediateHost": [
      "人"
    ],
    "reservoirHost": "患者及带虫者",
    "paratenicHost": "无",
    "pathogenesis": "红内期裂体增殖破坏红细胞；间日疟有休眠子，可复发。",
    "clinicalFeatures": [
      "隔日发作：寒战、高热、大汗",
      "贫血、脾大",
      "复发",
      "重症少见"
    ],
    "ectopic": [
      "脾破裂（少见）"
    ],
    "diagnosis": [
      "厚薄血片查疟原虫（首选）",
      "RDT/PCR 辅助",
      "采血时机：发作前后"
    ],
    "labFindings": "血片见间日疟原虫；红细胞变大、薛氏点；贫血。",
    "drugs": [
      "氯喹+伯氨喹（根治休眠子）",
      "ACT（耐药区）"
    ],
    "prevention": [
      "防蚊叮咬",
      "清除积水",
      "病例治疗"
    ],
    "epidemiology": "热带、亚热带；间日疟常见；有复发。",
    "resistance": "疟原虫对氯喹耐药地区需用 ACT；按蚊防制。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch3-s01-01",
      "kp-parasitology-ch3-s01-02",
      "kp-parasitology-ch3-s01-03",
      "kp-parasitology-ch3-s01-04",
      "kp-parasitology-ch3-s01-05",
      "kp-parasitology-ch3-s01-06",
      "kp-parasitology-ch3-s01-07",
      "kp-parasitology-ch3-s01-08",
      "kp-parasitology-ch3-s01-09",
      "kp-parasitology-ch3-s01-10",
      "kp-parasitology-ch3-s01-11",
      "kp-parasitology-ch3-s01-12",
      "kp-parasitology-ch3-s01-13",
      "kp-parasitology-ch3-s01-14",
      "kp-parasitology-ch8-s01-04",
      "kp-parasitology-ch8-s03-03",
      "kp-parasitology-ch8-s03-04",
      "kp-parasitology-ch8-s04-01"
    ],
    "tags": [
      "间日疟",
      "休眠子",
      "薛氏点",
      "复发"
    ],
    "mnemonic": "间日疟，48小时；红细胞变大薛氏点；休眠子致复发。",
    "source": "人体寄生虫学（第10版）· 医学原虫",
    "lifeCycleRows": [
      {
        "stage": "子孢子注入",
        "host": "雌性按蚊→人",
        "site": "皮肤/血液",
        "infective": "子孢子（感染期）"
      },
      {
        "stage": "红外期",
        "host": "人（中间宿主）",
        "site": "肝细胞",
        "infective": "裂殖体"
      },
      {
        "stage": "红内期",
        "host": "人（中间宿主）",
        "site": "红细胞",
        "infective": "环状体/滋养体/裂殖体"
      },
      {
        "stage": "配子体形成",
        "host": "人→蚊",
        "site": "红细胞/蚊胃",
        "infective": "配子体"
      },
      {
        "stage": "蚊体内有性繁殖",
        "host": "雌性按蚊（终宿主）",
        "site": "蚊胃/唾液腺",
        "infective": "子孢子"
      }
    ]
  },
  "plasmodium-falciparum": {
    "id": "plasmodium-falciparum",
    "name": "恶性疟原虫",
    "commonName": "恶性疟原虫",
    "en": "Plasmodium falciparum",
    "aliases": [
      "恶性疟"
    ],
    "category": "原虫",
    "subcategory": "疟原虫",
    "hostType": "生物源性（蚊传播）",
    "morphology": "环状体细小，一个红细胞可多重感染；滋养体和裂殖体少见于外周血；配子体香蕉形；感染红细胞可见茂氏裂隙。",
    "eggMorphology": "无虫卵；血涂片可见环状体、配子体。",
    "lifeCycle": "人是中间宿主，雌性按蚊是终宿主；子孢子经蚊叮咬进入人体，肝细胞红外期后进入红细胞；红内期周期约48小时，发热不规则；配子体被蚊吸入后完成有性繁殖。无休眠子，不复发。",
    "infectiveStage": "子孢子",
    "infectionRoute": "经雌性按蚊叮咬",
    "site": "肝细胞、红细胞；蚊体内",
    "definitiveHost": "雌性按蚊",
    "intermediateHost": [
      "人"
    ],
    "reservoirHost": "患者及带虫者",
    "paratenicHost": "无",
    "pathogenesis": "红内期裂体增殖破坏红细胞；感染红细胞黏附微血管，可引起脑型疟和多器官损害。",
    "clinicalFeatures": [
      "发热不规则",
      "脑型疟：昏迷、抽搐",
      "贫血、黄疸",
      "黑尿热、肾损害"
    ],
    "ectopic": [
      "脑",
      "肾",
      "肺",
      "肝"
    ],
    "diagnosis": [
      "厚薄血片查疟原虫（首选）",
      "RDT/PCR",
      "重症监测"
    ],
    "labFindings": "血片见环状体、香蕉形配子体；血小板减少；乳酸升高。",
    "drugs": [
      "ACT（首选）",
      "青蒿琥酯静脉（重症）",
      "联合治疗"
    ],
    "prevention": [
      "防蚊叮咬",
      "清除积水",
      "耐药监测"
    ],
    "epidemiology": "热带地区，恶性疟最凶险；我国主要为输入性病例。",
    "resistance": "青蒿素耐药需监测；联合用药。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch3-s01-01",
      "kp-parasitology-ch3-s01-02",
      "kp-parasitology-ch3-s01-03",
      "kp-parasitology-ch3-s01-04",
      "kp-parasitology-ch3-s01-05",
      "kp-parasitology-ch3-s01-06",
      "kp-parasitology-ch3-s01-07",
      "kp-parasitology-ch3-s01-08",
      "kp-parasitology-ch3-s01-09",
      "kp-parasitology-ch3-s01-10",
      "kp-parasitology-ch3-s01-11",
      "kp-parasitology-ch3-s01-12",
      "kp-parasitology-ch3-s01-13",
      "kp-parasitology-ch3-s01-14",
      "kp-parasitology-ch8-s01-04",
      "kp-parasitology-ch8-s03-03",
      "kp-parasitology-ch8-s03-04",
      "kp-parasitology-ch8-s04-01"
    ],
    "tags": [
      "恶性疟",
      "脑型疟",
      "香蕉形配子体",
      "ACT"
    ],
    "mnemonic": "恶性疟，环状体细小多重感染；香蕉配子体；脑型凶险。",
    "source": "人体寄生虫学（第10版）· 医学原虫",
    "lifeCycleRows": [
      {
        "stage": "子孢子注入",
        "host": "雌性按蚊→人",
        "site": "皮肤/血液",
        "infective": "子孢子（感染期）"
      },
      {
        "stage": "红外期",
        "host": "人（中间宿主）",
        "site": "肝细胞",
        "infective": "裂殖体"
      },
      {
        "stage": "红内期",
        "host": "人（中间宿主）",
        "site": "红细胞",
        "infective": "环状体/滋养体"
      },
      {
        "stage": "配子体形成",
        "host": "人→蚊",
        "site": "红细胞/蚊胃",
        "infective": "配子体"
      },
      {
        "stage": "蚊体内有性繁殖",
        "host": "雌性按蚊（终宿主）",
        "site": "蚊胃/唾液腺",
        "infective": "子孢子"
      }
    ]
  },
  "plasmodium-malariae": {
    "id": "plasmodium-malariae",
    "name": "三日疟原虫",
    "commonName": "三日疟原虫",
    "en": "Plasmodium malariae",
    "aliases": [
      "三日疟"
    ],
    "category": "原虫",
    "subcategory": "疟原虫",
    "hostType": "生物源性（蚊传播）",
    "morphology": "红内期可见环状体、滋养体；感染红细胞大小正常，无点彩；配子体圆形；红内期周期72小时。",
    "eggMorphology": "无虫卵；血涂片可见环状体、滋养体和配子体。",
    "lifeCycle": "人是中间宿主，雌性按蚊是终宿主；子孢子经蚊叮咬进入人体，肝细胞红外期后进入红细胞；红内期周期约72小时；配子体被蚊吸入后完成有性繁殖。无休眠子，不复发。",
    "infectiveStage": "子孢子",
    "infectionRoute": "经雌性按蚊叮咬",
    "site": "肝细胞、红细胞；蚊体内",
    "definitiveHost": "雌性按蚊",
    "intermediateHost": [
      "人"
    ],
    "reservoirHost": "患者及带虫者",
    "paratenicHost": "无",
    "pathogenesis": "红内期裂体增殖破坏红细胞；可形成疟疾肾病。",
    "clinicalFeatures": [
      "每72小时发作一次",
      "寒战、高热、大汗",
      "贫血、脾大",
      "肾病综合征（慢性）"
    ],
    "ectopic": [
      "肾（疟疾肾病）"
    ],
    "diagnosis": [
      "厚薄血片查疟原虫（首选）",
      "RDT/PCR 辅助"
    ],
    "labFindings": "血片见三日疟原虫；红细胞大小正常；蛋白尿（肾病）。",
    "drugs": [
      "氯喹（首选）",
      "ACT（耐药区）"
    ],
    "prevention": [
      "防蚊叮咬",
      "清除积水",
      "病例治疗"
    ],
    "epidemiology": "非洲等热带地区；我国少见。",
    "resistance": "氯喹耐药地区需 ACT。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch3-s01-01",
      "kp-parasitology-ch3-s01-02",
      "kp-parasitology-ch3-s01-03",
      "kp-parasitology-ch3-s01-04",
      "kp-parasitology-ch3-s01-05",
      "kp-parasitology-ch3-s01-06",
      "kp-parasitology-ch3-s01-07",
      "kp-parasitology-ch3-s01-08",
      "kp-parasitology-ch3-s01-09",
      "kp-parasitology-ch3-s01-10",
      "kp-parasitology-ch3-s01-11",
      "kp-parasitology-ch3-s01-12",
      "kp-parasitology-ch3-s01-13",
      "kp-parasitology-ch3-s01-14",
      "kp-parasitology-ch8-s01-04",
      "kp-parasitology-ch8-s03-03",
      "kp-parasitology-ch8-s03-04",
      "kp-parasitology-ch8-s04-01"
    ],
    "tags": [
      "三日疟",
      "72小时",
      "疟疾肾病",
      "无休眠子"
    ],
    "mnemonic": "三日疟，72小时；红细胞正常；肾病综合征。",
    "source": "人体寄生虫学（第10版）· 医学原虫",
    "lifeCycleRows": [
      {
        "stage": "子孢子注入",
        "host": "雌性按蚊→人",
        "site": "皮肤/血液",
        "infective": "子孢子（感染期）"
      },
      {
        "stage": "红外期",
        "host": "人（中间宿主）",
        "site": "肝细胞",
        "infective": "裂殖体"
      },
      {
        "stage": "红内期",
        "host": "人（中间宿主）",
        "site": "红细胞",
        "infective": "环状体/滋养体"
      },
      {
        "stage": "配子体形成",
        "host": "人→蚊",
        "site": "红细胞/蚊胃",
        "infective": "配子体"
      },
      {
        "stage": "蚊体内有性繁殖",
        "host": "雌性按蚊（终宿主）",
        "site": "蚊胃/唾液腺",
        "infective": "子孢子"
      }
    ]
  },
  "plasmodium-ovale": {
    "id": "plasmodium-ovale",
    "name": "卵形疟原虫",
    "commonName": "卵形疟原虫",
    "en": "Plasmodium ovale",
    "aliases": [
      "卵形疟"
    ],
    "category": "原虫",
    "subcategory": "疟原虫",
    "hostType": "生物源性（蚊传播）",
    "morphology": "感染红细胞呈椭圆形，边缘锯齿状，可见詹姆斯点；配子体圆形。",
    "eggMorphology": "无虫卵；血涂片可见环状体、滋养体和配子体。",
    "lifeCycle": "人是中间宿主，雌性按蚊是终宿主；子孢子经蚊叮咬进入人体，肝细胞红外期后进入红细胞；有休眠子，可复发；配子体被蚊吸入后完成有性繁殖。",
    "infectiveStage": "子孢子",
    "infectionRoute": "经雌性按蚊叮咬",
    "site": "肝细胞、红细胞；蚊体内",
    "definitiveHost": "雌性按蚊",
    "intermediateHost": [
      "人"
    ],
    "reservoirHost": "患者及带虫者",
    "paratenicHost": "无",
    "pathogenesis": "红内期裂体增殖破坏红细胞；有休眠子，可复发。",
    "clinicalFeatures": [
      "隔日发作",
      "寒战、高热、大汗",
      "贫血、脾大",
      "复发"
    ],
    "ectopic": [
      "脾破裂（少见）"
    ],
    "diagnosis": [
      "厚薄血片查疟原虫（首选）",
      "RDT/PCR 辅助"
    ],
    "labFindings": "血片见卵形疟原虫；红细胞椭圆、詹姆斯点；贫血。",
    "drugs": [
      "氯喹+伯氨喹（根治休眠子）",
      "ACT（耐药区）"
    ],
    "prevention": [
      "防蚊叮咬",
      "清除积水",
      "病例治疗"
    ],
    "epidemiology": "非洲等热带地区；我国少见。",
    "resistance": "氯喹耐药地区需 ACT。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch3-s01-01",
      "kp-parasitology-ch3-s01-02",
      "kp-parasitology-ch3-s01-03",
      "kp-parasitology-ch3-s01-04",
      "kp-parasitology-ch3-s01-05",
      "kp-parasitology-ch3-s01-06",
      "kp-parasitology-ch3-s01-07",
      "kp-parasitology-ch3-s01-08",
      "kp-parasitology-ch3-s01-09",
      "kp-parasitology-ch3-s01-10",
      "kp-parasitology-ch3-s01-11",
      "kp-parasitology-ch3-s01-12",
      "kp-parasitology-ch3-s01-13",
      "kp-parasitology-ch3-s01-14",
      "kp-parasitology-ch8-s01-04",
      "kp-parasitology-ch8-s03-03",
      "kp-parasitology-ch8-s03-04",
      "kp-parasitology-ch8-s04-01"
    ],
    "tags": [
      "卵形疟",
      "詹姆斯点",
      "休眠子",
      "复发"
    ],
    "mnemonic": "卵形疟，红细胞椭圆詹姆斯点；休眠子复发。",
    "source": "人体寄生虫学（第10版）· 医学原虫",
    "lifeCycleRows": [
      {
        "stage": "子孢子注入",
        "host": "雌性按蚊→人",
        "site": "皮肤/血液",
        "infective": "子孢子（感染期）"
      },
      {
        "stage": "红外期",
        "host": "人（中间宿主）",
        "site": "肝细胞",
        "infective": "裂殖体"
      },
      {
        "stage": "红内期",
        "host": "人（中间宿主）",
        "site": "红细胞",
        "infective": "环状体/滋养体"
      },
      {
        "stage": "配子体形成",
        "host": "人→蚊",
        "site": "红细胞/蚊胃",
        "infective": "配子体"
      },
      {
        "stage": "蚊体内有性繁殖",
        "host": "雌性按蚊（终宿主）",
        "site": "蚊胃/唾液腺",
        "infective": "子孢子"
      }
    ]
  },
  "ixodidae": {
    "id": "ixodidae",
    "name": "硬蜱",
    "commonName": "硬蜱（全沟硬蜱等）",
    "en": "Ixodidae",
    "aliases": [
      "硬蜱科"
    ],
    "category": "节肢动物",
    "subcategory": "蜱",
    "hostType": "媒介节肢动物",
    "morphology": "成虫体表有硬盾板，口器长；雌雄异体；幼虫3对足，若虫和成虫4对足。",
    "eggMorphology": "卵球形或椭圆形，成堆产下（待核）。",
    "lifeCycle": "卵→幼虫→若虫→成虫，各期吸血；生活史可为一宿主、二宿主或三宿主型。",
    "infectiveStage": "成虫/若虫/幼虫（叮咬）",
    "infectionRoute": "经蜱叮咬（媒介传播；叮咬本身可致蜱瘫痪或过敏）",
    "site": "体表吸血；病原体在蜱体内",
    "definitiveHost": "无（媒介节肢动物）",
    "intermediateHost": [],
    "reservoirHost": "野生动物/家畜（病原体宿主）",
    "paratenicHost": "无",
    "pathogenesis": "叮咬损伤、蜱瘫痪、过敏；传播莱姆病、森林脑炎、Q热等。",
    "clinicalFeatures": [
      "叮咬局部红肿、瘙痒",
      "蜱瘫痪（上行性麻痹）",
      "发热、皮疹（莱姆病）",
      "神经系统症状（森林脑炎）"
    ],
    "ectopic": [],
    "diagnosis": [
      "检蜱/叮咬史",
      "病原学/血清学（按疑似病原体）",
      "局部处理"
    ],
    "labFindings": "叮咬局部红肿；病原检测阳性（视病原体）。",
    "drugs": [
      "无针对蜱本身的特效药；病原体治疗按相应疾病（如多西环素）"
    ],
    "prevention": [
      "穿长袖、使用驱蜱剂",
      "离开草地后检查体表",
      "及时拔除，勿挤压",
      "环境灭蜱"
    ],
    "epidemiology": "林区、草地、牧区多见；蜱媒疾病有地区性。",
    "resistance": "蜱对干燥敏感；高温和杀虫剂可杀灭（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch7-s01-01",
      "kp-parasitology-ch7-s01-03",
      "kp-parasitology-ch7-s01-04",
      "kp-parasitology-ch7-s01-05"
    ],
    "tags": [
      "硬蜱",
      "媒介",
      "莱姆病",
      "森林脑炎"
    ],
    "mnemonic": "硬盾板、长口器；叮咬传播莱姆病、森林脑炎，也可致蜱瘫痪。",
    "source": "人体寄生虫学（第10版）· 医学节肢动物",
    "lifeCycleRows": [
      {
        "stage": "卵",
        "host": "环境",
        "site": "土壤/草丛",
        "infective": "卵"
      },
      {
        "stage": "幼虫吸血",
        "host": "宿主",
        "site": "体表",
        "infective": "幼虫"
      },
      {
        "stage": "若虫吸血",
        "host": "宿主",
        "site": "体表",
        "infective": "若虫"
      },
      {
        "stage": "成虫吸血",
        "host": "宿主",
        "site": "体表",
        "infective": "成虫（媒介/致病阶段）"
      },
      {
        "stage": "病原体传播",
        "host": "宿主",
        "site": "叮咬部位",
        "infective": "病原体"
      }
    ]
  },
  "argasidae": {
    "id": "argasidae",
    "name": "软蜱",
    "commonName": "软蜱",
    "en": "Argasidae",
    "aliases": [
      "软蜱科"
    ],
    "category": "节肢动物",
    "subcategory": "蜱",
    "hostType": "媒介节肢动物",
    "morphology": "成虫无盾板，口器短，体表有皱纹；可多次吸血，耐饥能力强。",
    "eggMorphology": "卵椭圆形，成堆产下（待核）。",
    "lifeCycle": "卵→幼虫→若虫→成虫，多次吸血；可长期耐饥，夜间活动。",
    "infectiveStage": "成虫/若虫/幼虫（叮咬）",
    "infectionRoute": "经蜱叮咬（媒介传播）",
    "site": "体表吸血；病原体在蜱体内",
    "definitiveHost": "无（媒介节肢动物）",
    "intermediateHost": [],
    "reservoirHost": "野生动物/家畜（病原体宿主）",
    "paratenicHost": "无",
    "pathogenesis": "叮咬损伤、蜱瘫痪；传播回归热等。",
    "clinicalFeatures": [
      "叮咬局部反应",
      "蜱瘫痪",
      "回归热：反复发热",
      "过敏反应"
    ],
    "ectopic": [],
    "diagnosis": [
      "检蜱/叮咬史",
      "病原学/血清学",
      "局部处理"
    ],
    "labFindings": "叮咬局部红肿；病原检测阳性（视病原体）。",
    "drugs": [
      "无针对蜱本身的特效药；病原体治疗按相应疾病"
    ],
    "prevention": [
      "防蜱叮咬",
      "检查体表",
      "及时拔除",
      "环境治理"
    ],
    "epidemiology": "隐蔽处、洞穴、畜舍多见；可长期耐饥。",
    "resistance": "软蜱耐饥力强；对干燥敏感（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch7-s01-02",
      "kp-parasitology-ch7-s01-03",
      "kp-parasitology-ch7-s01-04",
      "kp-parasitology-ch7-s01-05"
    ],
    "tags": [
      "软蜱",
      "媒介",
      "回归热",
      "耐饥"
    ],
    "mnemonic": "无盾板、短口器；多次吸血耐饥，传播回归热。",
    "source": "人体寄生虫学（第10版）· 医学节肢动物",
    "lifeCycleRows": [
      {
        "stage": "卵",
        "host": "环境",
        "site": "土壤/隐蔽处",
        "infective": "卵"
      },
      {
        "stage": "幼虫吸血",
        "host": "宿主",
        "site": "体表",
        "infective": "幼虫"
      },
      {
        "stage": "若虫吸血",
        "host": "宿主",
        "site": "体表",
        "infective": "若虫"
      },
      {
        "stage": "成虫多次吸血",
        "host": "宿主",
        "site": "体表",
        "infective": "成虫（媒介/致病阶段）"
      },
      {
        "stage": "病原体传播",
        "host": "宿主",
        "site": "叮咬部位",
        "infective": "病原体"
      }
    ]
  },
  "trombiculidae": {
    "id": "trombiculidae",
    "name": "恙螨",
    "commonName": "恙螨幼虫（恙虫）",
    "en": "Trombiculidae",
    "aliases": [
      "恙虫",
      "chigger"
    ],
    "category": "节肢动物",
    "subcategory": "螨",
    "hostType": "媒介节肢动物",
    "morphology": "幼虫体小，橙红色，6足；成虫和若虫自由生活。",
    "eggMorphology": "卵圆形，产在土壤（待核）。",
    "lifeCycle": "卵→前幼虫→幼虫→若虫→成虫；仅幼虫叮咬/寄生。",
    "infectiveStage": "幼虫（传播恙虫病东方体）",
    "infectionRoute": "幼虫叮咬",
    "site": "皮肤（叮咬）",
    "definitiveHost": "无（媒介节肢动物）",
    "intermediateHost": [],
    "reservoirHost": "鼠类等（恙虫病东方体储存宿主）",
    "paratenicHost": "无",
    "pathogenesis": "幼虫叮咬引起皮炎；传播恙虫病。",
    "clinicalFeatures": [
      "叮咬处焦痂",
      "发热、皮疹",
      "淋巴结肿大",
      "重症多器官损害"
    ],
    "ectopic": [],
    "diagnosis": [
      "焦痂/流行病学史",
      "血清学/PCR",
      "多西环素治疗"
    ],
    "labFindings": "焦痂；血清学阳性；PCR 阳性。",
    "drugs": [
      "多西环素（首选）",
      "阿奇霉素（替代）"
    ],
    "prevention": [
      "避免草地坐卧",
      "驱螨剂",
      "灭鼠"
    ],
    "epidemiology": "草地、灌木丛地区；夏秋季；鼠类储存宿主。",
    "resistance": "恙螨对干燥敏感；环境灭螨（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch7-s02-01",
      "kp-parasitology-ch7-s02-02",
      "kp-parasitology-ch7-s02-03"
    ],
    "tags": [
      "恙螨",
      "恙虫病",
      "焦痂",
      "幼虫"
    ],
    "mnemonic": "仅幼虫叮咬，传播恙虫病；焦痂+发热，多西环素。",
    "source": "人体寄生虫学（第10版）· 医学节肢动物",
    "lifeCycleRows": [
      {
        "stage": "卵",
        "host": "环境",
        "site": "土壤",
        "infective": "卵"
      },
      {
        "stage": "幼虫叮咬",
        "host": "宿主",
        "site": "皮肤",
        "infective": "幼虫（感染期/致病阶段）"
      },
      {
        "stage": "若虫自由生活",
        "host": "环境",
        "site": "土壤",
        "infective": "若虫"
      },
      {
        "stage": "成虫自由生活",
        "host": "环境",
        "site": "土壤",
        "infective": "成虫"
      },
      {
        "stage": "传播恙虫病",
        "host": "宿主",
        "site": "叮咬部位",
        "infective": "恙虫病东方体"
      }
    ]
  },
  "sarcoptes-scabiei": {
    "id": "sarcoptes-scabiei",
    "name": "疥螨",
    "commonName": "疥虫",
    "en": "Sarcoptes scabiei",
    "aliases": [
      "疥虫"
    ],
    "category": "节肢动物",
    "subcategory": "螨",
    "hostType": "直接致病（接触传播）",
    "morphology": "成虫微小，圆形，8足；雌螨在皮肤角质层挖掘隧道。",
    "eggMorphology": "卵椭圆形，产于隧道内。",
    "lifeCycle": "卵→幼虫→若虫→成虫，均在皮肤隧道或表皮完成；通过直接接触传播。",
    "infectiveStage": "成虫/幼虫",
    "infectionRoute": "直接皮肤接触；间接接触衣物/床具",
    "site": "皮肤角质层隧道（指缝、腕、腋、腹股沟）",
    "definitiveHost": "人（及动物）",
    "intermediateHost": [],
    "reservoirHost": "患者及带虫者",
    "paratenicHost": "无",
    "pathogenesis": "隧道机械刺激、虫体分泌物/排泄物过敏；夜间剧痒。",
    "clinicalFeatures": [
      "夜间剧痒",
      "指缝/腕/腋下隧道、丘疹",
      "结痂、抓痕",
      "挪威疥：大量鳞屑，传染性强"
    ],
    "ectopic": [],
    "diagnosis": [
      "皮肤刮片镜检找螨/卵（首选）",
      "皮肤镜",
      "接触史"
    ],
    "labFindings": "刮片可见疥螨或卵；嗜酸性粒细胞可升高。",
    "drugs": [
      "氯菊酯外用",
      "伊维菌素口服",
      "全家/密切接触者同治"
    ],
    "prevention": [
      "不共用衣物床具",
      "患者衣物高温消毒",
      "接触者筛查"
    ],
    "epidemiology": "全球分布，密切接触和拥挤环境易传播。",
    "resistance": "疥螨对热敏感；衣物高温清洗可灭活（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch7-s03-01",
      "kp-parasitology-ch7-s03-02",
      "kp-parasitology-ch7-s03-03",
      "kp-parasitology-ch8-s03-07"
    ],
    "tags": [
      "疥螨",
      "疥疮",
      "夜间剧痒",
      "直接致病"
    ],
    "mnemonic": "隧道内寄生，夜间剧痒；刮片找螨，氯菊酯+全家同治。",
    "source": "人体寄生虫学（第10版）· 医学节肢动物",
    "lifeCycleRows": [
      {
        "stage": "卵",
        "host": "人",
        "site": "皮肤隧道",
        "infective": "卵"
      },
      {
        "stage": "幼虫",
        "host": "人",
        "site": "皮肤隧道",
        "infective": "幼虫"
      },
      {
        "stage": "若虫",
        "host": "人",
        "site": "皮肤隧道",
        "infective": "若虫"
      },
      {
        "stage": "成虫",
        "host": "人",
        "site": "皮肤隧道",
        "infective": "成虫（致病阶段）"
      },
      {
        "stage": "接触传播",
        "host": "人",
        "site": "皮肤",
        "infective": "成虫/幼虫（感染期）"
      }
    ]
  },
  "culicidae": {
    "id": "culicidae",
    "name": "蚊",
    "commonName": "蚊（按蚊/库蚊/伊蚊）",
    "en": "Culicidae",
    "aliases": [
      "蚊子"
    ],
    "category": "节肢动物",
    "subcategory": "昆虫",
    "hostType": "媒介节肢动物",
    "morphology": "成虫细长，6足，有翅；雌蚊吸血；按蚊、库蚊、伊蚊形态和生态不同。",
    "eggMorphology": "卵小；按蚊卵有浮器，伊蚊卵耐干燥（待核）。",
    "lifeCycle": "卵→幼虫（孑孓）→蛹→成虫；幼虫水生；雌蚊吸血。",
    "infectiveStage": "雌蚊（传播疟原虫、丝虫、病毒等）",
    "infectionRoute": "雌蚊叮咬",
    "site": "体表吸血；病原体在蚊体内",
    "definitiveHost": "无（媒介节肢动物；对疟原虫为终宿主）",
    "intermediateHost": [],
    "reservoirHost": "患者/动物（病原体宿主）",
    "paratenicHost": "无",
    "pathogenesis": "叮咬过敏；传播疟疾、丝虫病、乙脑、登革热等。",
    "clinicalFeatures": [
      "局部红肿、瘙痒",
      "疟疾/丝虫病表现",
      "乙脑/登革热等病毒性疾病表现"
    ],
    "ectopic": [],
    "diagnosis": [
      "蚊种鉴定",
      "病原检测（血片/抗原/核酸）"
    ],
    "labFindings": "叮咬局部反应；病原检测阳性（视病原体）。",
    "drugs": [
      "无针对蚊；病原治疗按疾病"
    ],
    "prevention": [
      "清除积水",
      "防蚊叮咬",
      "灭蚊"
    ],
    "epidemiology": "全球分布；蚊种和疾病有地区性。",
    "resistance": "蚊对杀虫剂可产生耐药；清除孳生地是根本（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch7-s05-01",
      "kp-parasitology-ch7-s05-02",
      "kp-parasitology-ch3-s01-02",
      "kp-parasitology-ch6-s07-01",
      "kp-parasitology-ch8-s01-04"
    ],
    "tags": [
      "蚊",
      "媒介",
      "疟疾",
      "丝虫病"
    ],
    "mnemonic": "雌蚊吸血，幼虫水生；按蚊传疟，库蚊/伊蚊传病毒。",
    "source": "人体寄生虫学（第10版）· 医学节肢动物",
    "lifeCycleRows": [
      {
        "stage": "卵",
        "host": "水/容器",
        "site": "水面",
        "infective": "卵"
      },
      {
        "stage": "幼虫（孑孓）",
        "host": "水",
        "site": "水体",
        "infective": "幼虫"
      },
      {
        "stage": "蛹",
        "host": "水",
        "site": "水体",
        "infective": "蛹"
      },
      {
        "stage": "成虫",
        "host": "环境",
        "site": "飞行/吸血",
        "infective": "成虫（媒介阶段）"
      },
      {
        "stage": "病原体传播",
        "host": "宿主",
        "site": "叮咬部位",
        "infective": "病原体"
      }
    ]
  },
  "muscidae": {
    "id": "muscidae",
    "name": "蝇",
    "commonName": "蝇（家蝇/丽蝇等）",
    "en": "Muscidae/Calliphoridae",
    "aliases": [
      "苍蝇"
    ],
    "category": "节肢动物",
    "subcategory": "昆虫",
    "hostType": "媒介节肢动物",
    "morphology": "成虫复眼大，有翅和足；部分蝇幼虫寄生于组织。",
    "eggMorphology": "卵或幼虫（蛆）。",
    "lifeCycle": "卵→幼虫（蛆）→蛹→成虫；多数腐生，少数引起蝇蛆病。",
    "infectiveStage": "成虫（机械携带病原体）；幼虫（蝇蛆病）",
    "infectionRoute": "机械携带污染食物；幼虫经伤口/腔道寄生",
    "site": "体表/肠道（成虫）；组织（幼虫）",
    "definitiveHost": "无（媒介节肢动物；蝇蛆病时幼虫寄生于人/动物）",
    "intermediateHost": [],
    "reservoirHost": "垃圾、粪便、动物（病原体/幼虫来源）",
    "paratenicHost": "无",
    "pathogenesis": "机械传播肠道传染病；蝇蛆病引起组织损伤。",
    "clinicalFeatures": [
      "腹泻等（病原体感染）",
      "皮肤/眼/消化道蝇蛆病"
    ],
    "ectopic": [],
    "diagnosis": [
      "蝇种鉴定",
      "幼虫检出",
      "病原检测"
    ],
    "labFindings": "伤口/腔道可见幼虫；病原培养阳性。",
    "drugs": [
      "蝇蛆病取出幼虫",
      "病原治疗"
    ],
    "prevention": [
      "垃圾/粪便管理",
      "防蝇",
      "食品覆盖"
    ],
    "epidemiology": "全球分布，与卫生条件、垃圾和粪便管理相关。",
    "resistance": "蝇对杀虫剂可产生耐药；环境治理为主（待核）。",
    "bsl": 2,
    "diseases": [],
    "kpIds": [
      "kp-parasitology-ch7-s06-01",
      "kp-parasitology-ch7-s06-02"
    ],
    "tags": [
      "蝇",
      "媒介",
      "蝇蛆病",
      "机械传播"
    ],
    "mnemonic": "蝇腿携带病原，污染食物；幼虫可致蝇蛆病，垃圾粪便管理。",
    "source": "人体寄生虫学（第10版）· 医学节肢动物",
    "lifeCycleRows": [
      {
        "stage": "卵",
        "host": "垃圾/粪便",
        "site": "有机物",
        "infective": "卵"
      },
      {
        "stage": "幼虫（蛆）",
        "host": "垃圾/组织",
        "site": "有机物/伤口",
        "infective": "幼虫（致病阶段）"
      },
      {
        "stage": "蛹",
        "host": "土壤/垃圾",
        "site": "蛹壳",
        "infective": "蛹"
      },
      {
        "stage": "成虫",
        "host": "环境",
        "site": "飞行/取食",
        "infective": "成虫（媒介阶段）"
      },
      {
        "stage": "病原体传播",
        "host": "宿主",
        "site": "食物/伤口",
        "infective": "病原体"
      }
    ]
  }
};
  window.PARASITE_BATCHES.push({batch:'p4', items:items});
  window.mergeParasiteBatch('p4', items);
})();

;
/* 寄生虫病 12 条：疾病库新增 + 虫种 diseases 回填；不改已有 45 条疾病 */
(function(){
  if (typeof DATA === 'undefined' || !DATA) { console.warn('[parasitic-diseases] DATA 未就绪'); return; }
  if (!DATA.diseases) DATA.diseases = {};
  var D = {
 "ascariasis": {
  "id": "ascariasis",
  "course": "parasitology",
  "chapter": "第七章 线虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "儿童",
   "成人"
  ],
  "en": "Ascariasis",
  "aliases": [
   "蛔虫感染",
   "蛔虫症"
  ],
  "icd10": "B77.9",
  "name": "蛔虫病",
  "tags": [
   "肠道线虫",
   "感染性虫卵",
   "胆道蛔虫",
   "蛔虫性肠梗阻"
  ],
  "summary": "似蚓蛔线虫感染；感染性虫卵经口，幼虫经肺移行，成虫寄居小肠。多数无症状，重者可营养不良、胆道蛔虫症或蛔虫性肠梗阻；粪检虫卵首选，阿苯达唑驱虫。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>蛔虫病由似蚓蛔线虫成虫寄居小肠引起，是常见的肠道线虫病。传染源为粪便中排出虫卵的患者和带虫者，感染性虫卵经口进入人体。</p><p>儿童感染率较高，农村、卫生条件较差地区多见。多数为轻症或无症状，少数出现幼虫移行性肺炎、营养不良及外科并发症。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>感染性虫卵污染土壤、蔬菜、水果、手和玩具。</li><li>生食未洗净的蔬菜水果、儿童玩土后不洗手、饭前不洗手均可经口感染。</li><li>人群普遍易感，感染后不产生持久保护性免疫，可反复感染。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>虫卵在小肠孵化出幼虫，幼虫穿破肠壁进入门静脉，经肝、右心到肺，穿破肺泡进入气道，再沿气管上行至咽部被吞入，最终在小肠发育为成虫。</p><p>幼虫移行可造成肺毛细血管损伤和嗜酸性粒细胞浸润；成虫以肠内容物为食，机械刺激肠黏膜，并可钻孔、扭结成团，引起胆道蛔虫症、肠梗阻等。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>幼虫肺移行期：肺泡壁点状出血、嗜酸性粒细胞和中性粒细胞浸润，严重者形成蛔虫性肺炎。</li><li>成虫期：小肠黏膜充血、水肿、点状出血，长期感染可致营养不良。</li><li>异位寄生：胆管、阑尾、胰腺、腹腔等可见虫体及继发炎症。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>肠蛔虫病：最常见，成虫寄居小肠。</li><li>蛔虫性肠梗阻：虫体扭结成团阻塞肠腔。</li><li>胆道蛔虫症：虫体钻入胆总管、胆囊或肝内胆管。</li><li>蛔虫性阑尾炎、胰腺炎及异位蛔虫症。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>多数无症状，或仅有脐周隐痛、食欲减退、恶心、腹胀。</li><li>儿童可有异食癖、营养不良、生长发育迟缓。</li><li>幼虫移行期可有低热、咳嗽、喘息，血嗜酸性粒细胞增多。</li><li>胆道蛔虫症：右上腹钻顶样剧痛，向右肩背部放射，伴恶心呕吐；腹部体征相对轻。</li><li>蛔虫性肠梗阻：阵发性腹痛、呕吐、腹胀、停止排便排气，腹部可触及条索状虫团。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>蛔虫性肠梗阻、肠扭转。</li><li>胆道感染、急性胆管炎、胆源性胰腺炎。</li><li>蛔虫性阑尾炎、肠穿孔及腹膜炎。</li><li>幼虫移行性肺炎；异位蛔虫可累及肺、脑等。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选粪涂片或饱和盐水漂浮法查虫卵；虫卵呈宽椭圆形，表面有凹凸不平的蛋白质膜。</li><li>血嗜酸性粒细胞在幼虫移行期升高。</li><li>胆道蛔虫症首选腹部超声，可见胆管内条状虫体；必要时 MRCP 或 ERCP。</li><li>肠梗阻立位腹平片可见气液平、肠管扩张，有时可见蛔虫团块影。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>儿童或疫区人群，脐周痛、营养不良、异食癖，粪检虫卵阳性即可诊断。</li><li>胆道蛔虫症和蛔虫性肠梗阻主要依靠典型临床表现和影像学。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>蛔虫性肠梗阻 vs 粘连性肠梗阻</b>：粘连性肠梗阻多有腹部手术、腹膜炎或结核性腹膜炎病史，以腹胀、呕吐为主，X线/CT 见粘连索带或肠管成角；蛔虫性肠梗阻多见于儿童，可有蛔虫史、腹部条索状虫团，阵发性腹痛明显。</li><li><b>胆道蛔虫症 vs 胆石症/急性胆囊炎</b>：胆石症多见于成人，Murphy 征阳性，超声见胆囊结石和胆囊壁增厚；胆道蛔虫症以钻顶样痛、体征轻为特点，超声见胆管内条状虫体。</li><li><b>蛔虫性肺炎 vs 支气管哮喘/细菌性肺炎</b>：哮喘多有过敏史、呼气性呼吸困难；细菌性肺炎有高热、脓痰和肺部实变；蛔虫性肺炎有生食/玩土史、嗜酸性粒细胞升高，痰中偶见幼虫。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选阿苯达唑或甲苯达唑，按体重单次或分次口服；也可用双羟萘酸噻嘧啶。</li><li>儿童按体重计算剂量，孕妇及肝肾功能不全者需个体化。</li></ul><p class=\"sub\">并发症处理</p><ul><li>胆道蛔虫症：解痉止痛（阿托品、山莨菪碱）、禁食、补液、抗感染；内镜下取虫或 ERCP。</li><li>蛔虫性肠梗阻：禁食、胃肠减压、补液、解痉；完全性梗阻、绞窄或穿孔者手术。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>改水改厕，粪便无害化处理，避免用新鲜粪便施肥。</li><li>饭前便后洗手，生吃蔬菜水果要洗净，儿童不玩土。</li><li>高感染区可集体驱虫；及时治疗带虫者。</li><li>单纯肠蛔虫病预后良好；出现胆道、肠梗阻等并发症时需及时处理。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 驱虫治疗同时应评估营养不良和并发症，避免在肠梗阻未解除时盲目驱虫。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "abdominal-pain",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "nausea-vomiting",
    "weight": 0.7,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "anorexia",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "cough",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "pica",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "ascaris-lumbricoides"
  ],
  "kpIds": [
   "kp-parasitology-ch6-s01-01",
   "kp-parasitology-ch6-s01-02",
   "kp-parasitology-ch6-s01-03",
   "kp-parasitology-ch6-s01-04",
   "kp-parasitology-ch6-s01-05",
   "kp-parasitology-ch6-s01-06"
  ],
  "drugs": []
 },
 "trichuriasis": {
  "id": "trichuriasis",
  "course": "parasitology",
  "chapter": "第七章 线虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "儿童",
   "成人"
  ],
  "en": "Trichuriasis",
  "aliases": [
   "鞭虫感染",
   "毛首鞭形线虫感染"
  ],
  "icd10": "B79",
  "name": "鞭虫病",
  "tags": [
   "肠道线虫",
   "感染性虫卵",
   "腰鼓形虫卵",
   "贫血"
  ],
  "summary": "毛首鞭形线虫寄居盲肠和结肠；感染性虫卵经口。轻症无症状，重者腹泻、腹痛、贫血和直肠脱垂；粪检虫卵首选，阿苯达唑或甲苯达唑治疗。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>鞭虫病由毛首鞭形线虫成虫寄居盲肠、结肠引起。虫卵随粪便排出，在温暖潮湿土壤中发育为感染性虫卵，经口感染。</p><p>儿童感染率较高，重度感染可导致贫血、营养不良和直肠脱垂。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>感染性虫卵污染土壤、蔬菜、水果和手。</li><li>生食未洗净蔬果、饮用不洁水、饭前不洗手。</li><li>卫生条件差、粪便管理不当的地区多见。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>虫卵在小肠孵化，幼虫移行至盲肠和结肠，虫体前端钻入肠黏膜下层发育为成虫。虫体机械损伤黏膜、分泌毒素并引起局部炎症，长期感染可致慢性失血和贫血。</p><p>重度感染时虫体分布广泛，可累及直肠，导致直肠脱垂。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>盲肠、结肠黏膜充血、水肿、点状出血和嗜酸性粒细胞浸润。</li><li>虫体前端埋入黏膜，形成小溃疡。</li><li>长期感染可见肠壁增厚、贫血相关改变。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>轻度感染：多无症状。</li><li>中度感染：腹痛、腹泻、营养不良。</li><li>重度感染：鞭虫性痢疾综合征、贫血、直肠脱垂、儿童发育迟缓。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>轻症常无症状，或仅有脐周/右下腹隐痛、腹胀。</li><li>腹泻、黏液便或血便，里急后重。</li><li>食欲减退、消瘦、儿童生长发育迟缓。</li><li>重度感染可有缺铁性贫血、乏力、头晕、心悸。</li><li>儿童重度感染可发生直肠脱垂。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>缺铁性贫血、营养不良。</li><li>直肠脱垂。</li><li>肠套叠、肠梗阻（少见）。</li><li>儿童生长发育障碍。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选粪涂片或饱和盐水漂浮法查虫卵；虫卵呈腰鼓形，两端有透明栓。</li><li>血常规可见小细胞低色素性贫血，嗜酸性粒细胞可升高。</li><li>重度感染可做结肠镜，见虫体附着于黏膜。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>疫区、卫生条件差，慢性腹泻/腹痛伴贫血，粪检虫卵阳性。</li><li>直肠脱垂患儿应常规查鞭虫虫卵。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>细菌性痢疾</b>：急性起病，高热、脓血便，粪培养见致病菌，虫卵阴性。</li><li><b>溃疡性结肠炎</b>：慢性血便、里急后重，结肠镜见连续性黏膜炎症，虫卵阴性。</li><li><b>阿米巴痢疾</b>：果酱样便，粪检见溶组织内阿米巴滋养体/包囊。</li><li><b>缺铁性贫血</b>：有明确缺铁原因，无肠道寄生虫感染证据，粪检虫卵阴性。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选阿苯达唑或甲苯达唑，按体重口服。</li><li>重度感染或重复感染可间隔重复疗程。</li></ul><p class=\"sub\">对症治疗</p><ul><li>补铁治疗贫血，严重贫血可输血。</li><li>直肠脱垂予手法复位，保持局部清洁。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>粪便无害化处理，改水改厕。</li><li>饭前便后洗手，生食蔬果洗净。</li><li>高感染区普查普治，儿童定期驱虫。</li><li>轻症预后良好；重度贫血、直肠脱垂及时治疗多可恢复。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 鞭虫病治疗同时应纠正贫血和营养不良，重度感染需复查虫卵。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "diarrhea",
    "weight": 0.8,
    "freq": "特征性",
    "required": false
   },
   {
    "symptomId": "abdominal-pain",
    "weight": 0.7,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "fatigue",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "anorexia",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "trichuris-trichiura"
  ],
  "kpIds": [
   "kp-parasitology-ch6-s02-01",
   "kp-parasitology-ch6-s02-02",
   "kp-parasitology-ch6-s02-03",
   "kp-parasitology-ch6-s02-04"
  ],
  "drugs": []
 },
 "enterobiasis": {
  "id": "enterobiasis",
  "course": "parasitology",
  "chapter": "第七章 线虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "儿童",
   "成人"
  ],
  "en": "Enterobiasis",
  "aliases": [
   "蛲虫感染",
   "蛲虫病"
  ],
  "icd10": "B80",
  "name": "蛲虫病",
  "tags": [
   "肠道线虫",
   "感染性虫卵",
   "肛周瘙痒",
   "自身感染"
  ],
  "summary": "蠕形住肠线虫寄居盲肠和结肠；感染性虫卵经口，或吸入后吞入。肛周瘙痒夜间明显，易自身重复感染；透明胶带法首选，阿苯达唑全家同治。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>蛲虫病由蠕形住肠线虫成虫寄居盲肠、结肠引起，是儿童常见的肠道线虫病。雌虫夜间爬至肛周产卵，虫卵经手-口或吸入后吞入而传播。</p><p>家庭和托幼机构易聚集流行，反复自身感染常见。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>感染性虫卵污染手指、指甲、内衣、床单、玩具和地面。</li><li>肛周虫卵经手入口，或虫卵随尘埃吸入后吞入。</li><li>儿童吸吮手指、咬指甲、不勤洗手者易感染。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>虫卵在小肠孵化，幼虫移至盲肠和结肠发育为成虫。雌虫夜间爬出肛门，在肛周皮肤产卵，虫卵黏附于肛周，引起局部瘙痒和皮炎。</p><p>虫卵经手-口进入消化道，形成自身重复感染；少数虫体可异位寄生于阑尾、泌尿生殖道。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>肛周皮肤抓痕、充血、湿疹样改变。</li><li>盲肠、结肠黏膜轻度炎症。</li><li>异位寄生可引起阑尾炎、外阴炎等。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>无症状感染。</li><li>肛周瘙痒型：最常见。</li><li>异位寄生型：阑尾、泌尿生殖道等。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>肛周及会阴瘙痒，夜间加重，影响睡眠。</li><li>儿童夜间哭闹、夜惊、磨牙、注意力不集中。</li><li>女孩可有外阴炎、尿频、尿急。</li><li>可有轻度腹痛、食欲减退。</li><li>肛周可见白色细小成虫。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>肛周皮炎、继发细菌感染。</li><li>女孩外阴阴道炎、尿道炎。</li><li>阑尾炎、腹膜炎（少见）。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选透明胶带法（肛拭）：晨起排便前、清洗前，用胶带粘取肛周皮肤，镜检虫卵。</li><li>夜间肛周可直接看到成虫。</li><li>粪检虫卵阳性率低，不作为首选。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>儿童肛周瘙痒夜间加重，家庭/托幼机构有类似病例。</li><li>透明胶带法或肛周见成虫即可确诊。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>肛周湿疹/真菌感染</b>：皮损多呈湿疹样或环状，真菌镜检阳性，无虫卵。</li><li><b>蛔虫/鞭虫感染</b>：粪检虫卵可鉴别，蛲虫以肛周瘙痒为主。</li><li><b>蛲虫性阑尾炎</b>：需与普通阑尾炎鉴别，阑尾病理可找到虫体。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选阿苯达唑或甲苯达唑，单次口服，2 周后重复一次。</li><li>全家及密切接触者同时治疗，防止交叉感染。</li><li>也可用双羟萘酸噻嘧啶。</li></ul><p class=\"sub\">卫生措施</p><ul><li>勤洗手、剪指甲，不吸吮手指。</li><li>勤换内衣、床单，开水烫洗。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>培养良好卫生习惯，饭前便后洗手。</li><li>家庭、托幼机构同步治疗和环境清洁。</li><li>重复疗程可减少复发。</li><li>预后良好，异位并发症及时处理。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 蛲虫病强调全家同治和重复疗程，单次服药不能完全清除再感染。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "pruritus",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "difficulty-sleeping",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "abdominal-pain",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "anorexia",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "enterobius-vermicularis"
  ],
  "kpIds": [
   "kp-parasitology-ch6-s03-01",
   "kp-parasitology-ch6-s03-02",
   "kp-parasitology-ch6-s03-03",
   "kp-parasitology-ch6-s03-04"
  ],
  "drugs": []
 },
 "hookworm-disease": {
  "id": "hookworm-disease",
  "course": "parasitology",
  "chapter": "第七章 线虫",
  "system": "血液系统",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "成人",
   "儿童"
  ],
  "en": "Hookworm disease",
  "aliases": [
   "钩虫感染",
   "钩虫性贫血"
  ],
  "icd10": "B76.9",
  "name": "钩虫病",
  "tags": [
   "钩蚴性皮炎",
   "缺铁性贫血",
   "异食癖",
   "经皮肤感染"
  ],
  "summary": "十二指肠钩口线虫和美洲板口线虫感染；丝状蚴经皮肤钻入，成虫在小肠吸血导致缺铁性贫血。粪检虫卵首选，驱虫同时补铁。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>钩虫病由十二指肠钩口线虫和美洲板口线虫寄居小肠引起。感染期丝状蚴存在于疫土中，赤足下田或皮肤接触疫土时经皮肤感染。</p><p>主要临床问题是慢性失血所致的缺铁性贫血，儿童可影响生长发育。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>丝状蚴污染土壤，赤足劳动、接触疫土时经皮肤钻入。</li><li>也可经口食入被丝状蚴污染的食物。</li><li>农村、矿区、热带/亚热带地区多见，卫生条件差、粪便管理不当者高发。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>丝状蚴钻入皮肤后经淋巴管或血流到右心，再经肺、气管上行至咽部被吞入，最终在小肠发育为成虫。成虫咬附小肠黏膜，分泌抗凝物质并吸血，造成慢性失血和铁丢失。</p><p>长期慢性失血导致缺铁性贫血；钩蚴在皮肤移行可引起钩蚴性皮炎。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>钩蚴性皮炎：局部丘疹、水疱、隧道和嗜酸性粒细胞浸润。</li><li>小肠黏膜点状出血、溃疡，成虫附着处可见渗血。</li><li>骨髓红系代偿性增生，长期贫血可致心脏扩大。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>钩蚴性皮炎。</li><li>急性钩虫病：幼虫移行期咳嗽、喘息。</li><li>慢性钩虫病：慢性失血、缺铁性贫血。</li><li>重度贫血/贫血性心脏病。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>足趾、足背皮肤瘙痒、丘疹、水疱，数日后消退。</li><li>幼虫移行期可有咳嗽、喘息、低热。</li><li>上腹隐痛、食欲减退或反常增多。</li><li>乏力、头晕、心悸、气短、面色苍白。</li><li>异食癖（吃土、吃纸等）。</li><li>儿童生长发育迟缓、智力发育受影响。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>重度缺铁性贫血。</li><li>贫血性心脏病、心功能不全。</li><li>儿童生长发育障碍。</li><li>消化道出血，易误诊为消化性溃疡出血。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选粪涂片或饱和盐水漂浮法查虫卵；钩虫卵呈椭圆形，壳薄，内含卵细胞。</li><li>钩蚴培养可提高阳性率并鉴定虫种。</li><li>血常规示小细胞低色素性贫血，嗜酸性粒细胞升高。</li><li>血清铁蛋白降低，总铁结合力升高。</li><li>粪便隐血可阳性。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>疫区赤足劳动史，伴钩蚴性皮炎、慢性贫血，粪检虫卵阳性。</li><li>贫血患者来自流行区，应常规查钩虫虫卵。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>钩虫病贫血 vs 缺铁性贫血</b>：缺铁性贫血有明确缺铁原因（月经过多、消化道出血、摄入不足），无疫区赤足史和钩蚴性皮炎，粪检钩虫虫卵阴性；钩虫病贫血有疫土接触史、嗜酸性粒细胞升高、粪检虫卵阳性。</li><li><b>消化性溃疡出血</b>：有上腹痛、黑便，胃镜见溃疡；钩虫病可有隐血阳性但胃镜无溃疡，粪检虫卵阳性。</li><li><b>痔疮/月经过多所致贫血</b>：有相应出血史，粪检虫卵阴性。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选阿苯达唑或甲苯达唑，按体重口服；重度感染可重复疗程。</li><li>也可用双羟萘酸噻嘧啶。</li></ul><p class=\"sub\">补铁与支持</p><ul><li>口服铁剂，血红蛋白恢复正常后继续补足储存铁。</li><li>重度贫血、心功能不全者缓慢输血，纠正贫血。</li><li>钩蚴性皮炎局部止痒、防感染。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>穿鞋下田，避免赤足接触疫土；必要时戴手套。</li><li>粪便无害化处理，不用新鲜粪便施肥。</li><li>高感染区普查普治，定期驱虫。</li><li>及时补铁，贫血多可完全恢复；儿童发育受影响者需长期随访。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 钩虫病治疗必须驱虫与补铁同时进行，单次驱虫后仍需补足铁储备。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "fatigue",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "dizziness",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "palpitation",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "pica",
    "weight": 0.6,
    "freq": "特征性",
    "required": false
   },
   {
    "symptomId": "abdominal-pain",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "pruritus",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "cough",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "ancylostoma-duodenale",
   "necator-americanus"
  ],
  "kpIds": [
   "kp-parasitology-ch6-s04-01",
   "kp-parasitology-ch6-s04-02",
   "kp-parasitology-ch6-s04-03",
   "kp-parasitology-ch6-s04-04",
   "kp-parasitology-ch6-s04-05",
   "kp-parasitology-ch6-s04-06"
  ],
  "drugs": []
 },
 "strongyloidiasis": {
  "id": "strongyloidiasis",
  "course": "parasitology",
  "chapter": "第七章 线虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "成人",
   "老年"
  ],
  "en": "Strongyloidiasis",
  "aliases": [
   "粪类圆线虫感染",
   "粪类圆线虫病"
  ],
  "icd10": "B78.9",
  "name": "粪类圆线虫病",
  "tags": [
   "自身感染",
   "免疫低下",
   "播散性感染",
   "丝状蚴"
  ],
  "summary": "粪类圆线虫；丝状蚴经皮肤或自身感染，慢性腹泻、腹痛、嗜酸性粒细胞增多；免疫低下可播散致死。粪检幼虫首选，伊维菌素首选治疗。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>粪类圆线虫病由粪类圆线虫引起。丝状蚴经皮肤感染，也可发生自身感染。多数为慢性无症状或轻症，免疫低下者可播散至多器官，病情危重。</p><p>诊断易漏，粪检应查幼虫而非虫卵。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>丝状蚴污染土壤，赤足接触疫土经皮肤感染。</li><li>自身感染：肛周幼虫经皮肤或肠道再感染。</li><li>免疫抑制、糖皮质激素、器官移植、HTLV-1 感染者为高危人群。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>丝状蚴钻入皮肤，经血流至肺，穿破肺泡上行至咽部，被吞入后在小肠发育为雌虫。雌虫孤雌生殖产卵，卵在肠黏膜孵化出幼虫，幼虫可随粪便排出或引起自身感染。</p><p>免疫低下时幼虫可播散至肺、脑、肝、腹膜等，引起弥漫性感染和革兰阴性菌败血症。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>小肠黏膜充血、水肿、糜烂和溃疡。</li><li>肺移行期点状出血和嗜酸性粒细胞浸润。</li><li>播散性感染可见多器官幼虫、脓肿和脑膜炎。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>无症状/轻型。</li><li>慢性肠道型：腹泻、腹痛、消瘦。</li><li>皮肤幼虫移行型（larva currens）。</li><li>播散型：免疫低下者多器官受累。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>慢性腹泻、腹痛、腹胀、恶心。</li><li>体重下降、乏力。</li><li>肛周、躯干、臀部游走性荨麻疹样皮疹（larva currens），数小时至数天移动。</li><li>咳嗽、喘息。</li><li>免疫低下者高热、呼吸困难、意识障碍、休克。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>播散性粪类圆线虫病。</li><li>革兰阴性菌败血症、脑膜炎。</li><li>ARDS、多器官功能衰竭。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选粪检幼虫：直接涂片、贝氏分离法或琼脂平板法，需多次送检。</li><li>血嗜酸性粒细胞升高，但播散性感染时可降低。</li><li>血清学 ELISA 可辅助诊断。</li><li>痰、支气管灌洗液、脑脊液可查幼虫。</li><li>免疫低下者应做粪检、血培养和影像学评估。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>疫区接触史、慢性腹泻/腹痛、嗜酸粒细胞升高，粪检幼虫阳性。</li><li>免疫抑制者出现不明原因发热、呼吸困难，应警惕播散性感染。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>钩虫病</b>：粪检虫卵阳性，常有缺铁性贫血和钩蚴性皮炎；粪类圆线虫粪检为幼虫。</li><li><b>肠阿米巴病/细菌性肠炎</b>：粪检见阿米巴滋养体或致病菌，无幼虫。</li><li><b>嗜酸性粒细胞性肠炎</b>：外周血嗜酸粒细胞升高，但粪检无幼虫，激素治疗有效。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选伊维菌素，按体重口服，必要时重复疗程。</li><li>阿苯达唑为替代药物，疗程较长。</li><li>播散性感染需延长疗程，并治疗合并细菌感染。</li></ul><p class=\"sub\">支持治疗</p><ul><li>纠正水电解质紊乱、营养支持。</li><li>免疫抑制者治疗前筛查，避免漏诊。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>粪便无害化处理，穿鞋下田，避免皮肤接触疫土。</li><li>免疫抑制治疗前筛查粪类圆线虫。</li><li>慢性感染及时治疗，防止播散。</li><li>轻型预后良好；播散型病死率高，需早期识别。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 免疫抑制患者出现不明原因嗜酸性粒细胞增多或腹泻时，应反复粪检幼虫。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "diarrhea",
    "weight": 0.8,
    "freq": "特征性",
    "required": false
   },
   {
    "symptomId": "abdominal-pain",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "pruritus",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "cough",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "fever",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "strongyloides-stercoralis"
  ],
  "kpIds": [
   "kp-parasitology-ch6-s05-01",
   "kp-parasitology-ch6-s05-02",
   "kp-parasitology-ch6-s05-03",
   "kp-parasitology-ch6-s05-04"
  ],
  "drugs": []
 },
 "trichinellosis": {
  "id": "trichinellosis",
  "course": "parasitology",
  "chapter": "第七章 线虫",
  "system": "传染病",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "成人",
   "儿童"
  ],
  "en": "Trichinellosis",
  "aliases": [
   "旋毛虫感染",
   "旋毛虫病"
  ],
  "icd10": "B75",
  "name": "旋毛虫病",
  "tags": [
   "生食猪肉",
   "眼睑水肿",
   "肌痛",
   "囊包幼虫"
  ],
  "summary": "旋毛形线虫；囊包幼虫经口食入含幼虫的肉类，幼虫移行引起眼睑水肿、肌痛、发热；血清学联合肌肉活检，阿苯达唑治疗。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>旋毛虫病由旋毛形线虫引起。人因生食或半熟食含囊包幼虫的猪肉、野味而感染。幼虫移行可引起眼睑水肿、肌痛和发热，重症可累及心肌、脑。</p><p>同一宿主可同时作为终宿主和中间宿主。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>生食或半熟食含旋毛虫囊包幼虫的猪肉、野猪肉等。</li><li>刀具、砧板生熟不分可造成交叉污染。</li><li>集体聚餐、农村自宰自食是常见暴露场景。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>囊包幼虫在胃内被消化，幼虫释出后侵入小肠黏膜，发育为成虫。雌虫产出新生幼虫，幼虫经血流和淋巴移行至骨骼肌，在肌纤维内形成囊包。</p><p>幼虫移行和囊包形成引起全身性炎症和变态反应，导致眼睑水肿、肌痛、发热。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>小肠卡他性炎、黏膜水肿。</li><li>骨骼肌肌纤维变性、炎细胞浸润和囊包形成。</li><li>重症可见心肌炎、脑炎、肺炎。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>肠型：感染早期，恶心、腹泻、腹痛。</li><li>肌型：急性期，发热、眼睑水肿、肌痛。</li><li>重症型：心肌炎、脑炎、肺炎。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>感染后数日出现恶心、呕吐、腹泻、腹痛。</li><li>发热、眼睑水肿、结膜充血。</li><li>全身肌痛，腓肠肌、咬肌、腰背肌明显，伴乏力。</li><li>皮疹、瘙痒。</li><li>重症可有心悸、胸闷、意识障碍。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>心肌炎、心力衰竭。</li><li>脑炎、脑膜炎。</li><li>肺炎、胸腔积液。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选血清学 ELISA 检测旋毛虫抗体，结合生肉史和临床表现。</li><li>肌肉活检（腓肠肌）见囊包幼虫可确诊。</li><li>血嗜酸性粒细胞显著升高，肌酶可升高。</li><li>心电图、心肌酶评估心肌受累。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>生食/半熟肉史，发热、眼睑水肿、肌痛、嗜酸粒细胞升高。</li><li>血清学阳性或肌肉活检见囊包幼虫。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>流感/病毒性肌炎</b>：有呼吸道症状和病毒检测阳性，无生肉史，血清学阴性。</li><li><b>皮肌炎/多发性肌炎</b>：自身抗体阳性，肌电图/肌活检呈炎性肌病，无囊包幼虫。</li><li><b>钩虫病</b>：贫血、异食癖，粪检虫卵阳性。</li><li><b>弓形虫病</b>：淋巴结肿大，弓形虫血清学阳性。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选阿苯达唑或甲苯达唑，按体重口服。</li><li>重症或心肌炎、脑炎者联合糖皮质激素，减轻炎症反应。</li></ul><p class=\"sub\">支持治疗</p><ul><li>卧床休息、营养支持、镇痛。</li><li>监测心电图、心肌酶和神经系统症状。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>猪肉彻底加热，中心温度达到安全标准；不食生肉、野味。</li><li>生熟刀具、砧板分开。</li><li>加强肉类检疫和养殖管理。</li><li>轻症预后良好；重症心肌炎/脑炎病死率较高。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 旋毛虫病应尽早抗虫治疗，重症需联合糖皮质激素并监测心肌受累。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "fever",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "edema",
    "weight": 0.7,
    "freq": "特征性",
    "required": false
   },
   {
    "symptomId": "fatigue",
    "weight": 0.7,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "diarrhea",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "abdominal-pain",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "rash",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "trichinella-spiralis"
  ],
  "kpIds": [
   "kp-parasitology-ch6-s06-01",
   "kp-parasitology-ch6-s06-02",
   "kp-parasitology-ch6-s06-03",
   "kp-parasitology-ch6-s06-04"
  ],
  "drugs": []
 },
 "lymphatic-filariasis": {
  "id": "lymphatic-filariasis",
  "course": "parasitology",
  "chapter": "第七章 线虫",
  "system": "传染病",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "成人"
  ],
  "en": "Lymphatic filariasis",
  "aliases": [
   "丝虫病",
   "班氏丝虫病",
   "马来丝虫病"
  ],
  "icd10": "B74.9",
  "name": "淋巴丝虫病",
  "tags": [
   "微丝蚴",
   "象皮肿",
   "鞘膜积液",
   "蚊媒"
  ],
  "summary": "班氏吴策线虫和马来布鲁线虫；蚊叮咬传播，成虫寄居淋巴系统。急性淋巴管炎、慢性象皮肿/鞘膜积液/乳糜尿；夜间血片查微丝蚴，乙胺嗪治疗。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>淋巴丝虫病由班氏吴策线虫和马来布鲁线虫引起，蚊为传播媒介。成虫寄居淋巴管和淋巴结，微丝蚴出现在外周血中。</p><p>慢性期可发生象皮肿、鞘膜积液和乳糜尿，是流行区的重要致残性疾病。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>蚊（库蚊、按蚊等）叮咬传播感染期幼虫。</li><li>流行区反复蚊虫叮咬，人群普遍易感。</li><li>传染源为外周血中含微丝蚴的患者和带虫者。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>感染期幼虫经蚊叮咬进入人体，移行至淋巴系统发育为成虫。成虫和微丝蚴引起淋巴管炎、淋巴结炎和免疫反应，反复炎症导致淋巴管阻塞、淋巴回流障碍。</p><p>慢性期淋巴管扩张、纤维化，形成象皮肿、鞘膜积液和乳糜尿。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>淋巴管壁增厚、纤维化，淋巴管扩张。</li><li>淋巴结肉芽肿、嗜酸性粒细胞浸润。</li><li>象皮肿皮肤和皮下组织纤维化、增厚。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>无症状微丝蚴血症。</li><li>急性淋巴管炎/淋巴结炎。</li><li>慢性象皮肿。</li><li>鞘膜积液、乳糜尿。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>反复发热、淋巴管炎，下肢可见离心性红线。</li><li>淋巴结肿痛，常累及腹股沟、腋窝。</li><li>下肢或阴囊象皮肿，皮肤增厚、粗糙。</li><li>鞘膜积液，阴囊逐渐增大。</li><li>乳糜尿，尿液呈乳白色。</li><li>无症状者可仅有微丝蚴血症。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>象皮肿、象皮肿溃疡。</li><li>鞘膜积液。</li><li>乳糜尿。</li><li>继发细菌感染、淋巴管炎反复发作。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选夜间（晚 9 点至凌晨 2 点）外周血厚血片查微丝蚴。</li><li>丝虫抗原快速检测可辅助诊断。</li><li>超声可见淋巴管扩张、淋巴结内“丝虫舞动征”。</li><li>鞘膜积液、乳糜尿中可查微丝蚴。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>流行区居住史，反复淋巴管炎、象皮肿或鞘膜积液，夜间血片查微丝蚴阳性。</li><li>抗原检测或超声可辅助。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>细菌性淋巴管炎</b>：起病急，高热、局部红肿热痛，血培养可阳性，无微丝蚴。</li><li><b>深静脉血栓</b>：单侧下肢肿胀，超声见静脉血栓，无淋巴管炎反复发作。</li><li><b>肾病性/心源性水肿</b>：对称性水肿，尿蛋白/心功能异常，无象皮肿。</li><li><b>其他原因象皮肿</b>：反复链球菌感染、外伤等，血片无微丝蚴。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选乙胺嗪，按体重分次口服；也可伊维菌素联合阿苯达唑。</li><li>微丝蚴血症者治疗后可出现赫氏反应，需对症处理。</li></ul><p class=\"sub\">慢性期处理</p><ul><li>抬高患肢、清洁皮肤、防治继发感染。</li><li>鞘膜积液可手术；象皮肿可物理治疗/手术。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>灭蚊、防蚊，使用蚊帐和驱蚊剂。</li><li>流行区群体化疗，阻断传播。</li><li>慢性期护理可减少残疾。</li><li>早期治疗预后较好；象皮肿不可完全逆转。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 淋巴丝虫病诊断注意夜间采血时机，慢性期以护理和防感染为主。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "leg-swelling",
    "weight": 0.8,
    "freq": "特征性",
    "required": false
   },
   {
    "symptomId": "fever",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "local-swelling",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "fatigue",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "chills",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "wuchereria-bancrofti",
   "brugia-malayi"
  ],
  "kpIds": [
   "kp-parasitology-ch6-s07-01",
   "kp-parasitology-ch6-s07-02",
   "kp-parasitology-ch6-s07-03",
   "kp-parasitology-ch6-s07-04"
  ],
  "drugs": []
 },
 "thelaziasis": {
  "id": "thelaziasis",
  "course": "parasitology",
  "chapter": "第七章 线虫",
  "system": "感觉器官",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "儿童",
   "成人"
  ],
  "en": "Thelaziasis",
  "aliases": [
   "眼虫病",
   "结膜吸吮线虫感染"
  ],
  "icd10": "B83.8",
  "name": "结膜吸吮线虫病",
  "tags": [
   "眼线虫",
   "蝇媒",
   "结膜囊",
   "犬猫保虫"
  ],
  "summary": "结膜吸吮线虫；蝇舐吸眼部传播 L3，成虫寄居结膜囊。异物感、流泪、结膜充血；裂隙灯或翻转眼睑找虫体，取出虫体即可。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>结膜吸吮线虫病由结膜吸吮线虫成虫寄居结膜囊引起。蝇（冈田绕眼果蝇等）舐吸眼部时传播感染期幼虫，犬、猫为保虫宿主。</p><p>多为单眼发病，取出虫体后预后良好。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>蝇媒舐吸眼部，将 L3 送入结膜囊。</li><li>犬、猫等保虫宿主的存在增加传播风险。</li><li>卫生条件差、蝇类多、儿童户外活动多者易感。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>L3 经蝇口器进入结膜囊，发育为成虫。虫体在结膜囊内游动、吸吮分泌物，机械刺激和分泌物引起结膜炎症。</p><p>少数虫体可进入前房或角膜缘，造成角膜损伤。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>结膜充血、水肿，嗜酸性粒细胞浸润。</li><li>角膜上皮点状脱落，严重者角膜溃疡。</li><li>前房异位可见虫体及炎症。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>无症状/轻度感染。</li><li>结膜炎症型。</li><li>角膜损伤型。</li><li>前房异位型（罕见）。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>单眼或双眼异物感、瘙痒、流泪、畏光。</li><li>结膜充血、分泌物增多。</li><li>可见白色细长虫体在结膜囊内游动。</li><li>角膜受累时眼痛、视力下降。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>角膜溃疡、角膜炎。</li><li>前房炎、虹膜睫状体炎（罕见）。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选裂隙灯检查，翻转眼睑暴露结膜囊、穹窿部和内眦，寻找虫体。</li><li>取出虫体后镜检鉴定。</li><li>结膜刮片可见嗜酸性粒细胞。</li><li>询问犬猫接触和蝇类暴露史。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>眼部异物感、流泪，裂隙灯或翻转眼睑见虫体即可确诊。</li><li>取出虫体镜检可鉴定虫种。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>过敏性结膜炎</b>：双侧、过敏史，结膜嗜酸性粒细胞增多，无虫体。</li><li><b>结膜异物</b>：有异物进入史，异物取出后症状缓解，无虫体。</li><li><b>细菌性结膜炎</b>：脓性分泌物，细菌培养阳性，无虫体。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>表面麻醉后翻开眼睑，用镊子或棉签取出虫体，是首选和根治方法。</li><li>虫体多时可分次取出，避免损伤角膜。</li></ul><p class=\"sub\">对症治疗</p><ul><li>局部抗生素滴眼液预防感染。</li><li>角膜损伤者按眼科规范处理。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>防蝇、安装纱窗，避免蝇类舐吸眼部。</li><li>犬猫定期检查和驱虫，减少保虫宿主。</li><li>儿童户外活动后注意眼部清洁。</li><li>取出虫体后预后良好，角膜损伤及时处理。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 结膜吸吮线虫病以机械取出虫体为主，不推荐盲目全身驱虫。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "watery-eye",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "pruritus",
    "weight": 0.7,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "eye-pain",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "local-swelling",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "thelazia-callipaeda"
  ],
  "kpIds": [
   "kp-parasitology-ch6-s08-01",
   "kp-parasitology-ch6-s08-02",
   "kp-parasitology-ch6-s08-03",
   "kp-parasitology-ch6-s08-04",
   "kp-parasitology-ch6-s08-05"
  ],
  "drugs": []
 },
 "schistosomiasis-japonica": {
  "id": "schistosomiasis-japonica",
  "course": "parasitology",
  "chapter": "第五章 吸虫",
  "system": "传染病",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "成人",
   "儿童"
  ],
  "en": "Schistosomiasis japonica",
  "aliases": [
   "血吸虫病",
   "日本血吸虫感染"
  ],
  "icd10": "B65.2",
  "name": "日本血吸虫病",
  "tags": [
   "钉螺",
   "尾蚴",
   "虫卵肉芽肿",
   "门脉高压"
  ],
  "summary": "日本血吸虫；尾蚴经皮肤感染，唯一中间宿主钉螺。虫卵肉芽肿导致肝纤维化和门脉高压；粪检/毛蚴孵化首选，吡喹酮治疗。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>日本血吸虫病由日本血吸虫引起。尾蚴在水中经皮肤感染，钉螺是唯一中间宿主。虫卵沉积于肝和肠壁，形成肉芽肿和纤维化。</p><p>临床分急性、慢性和晚期，晚期以腹水、巨脾和食管静脉曲张出血为主。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>接触疫水（游泳、捕鱼、插秧、洗衣等），尾蚴钻入皮肤。</li><li>钉螺是唯一中间宿主，灭螺不彻底地区持续传播。</li><li>粪便污染水体，虫卵孵化毛蚴感染钉螺。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>尾蚴钻皮后成为童虫，经血流至肝和肺，最终在门静脉系统发育为成虫。成虫产卵，虫卵沉积于肝、肠壁，引起虫卵肉芽肿。</p><p>反复肉芽肿和纤维化导致肝纤维化、门脉高压、脾肿大和侧支循环开放。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>虫卵肉芽肿：嗜酸性粒细胞、上皮样细胞和成纤维细胞。</li><li>肝纤维化呈干线型，门静脉分支周围纤维化。</li><li>肠壁纤维化、增厚，可致肠腔狭窄。</li><li>脾肿大、食管静脉曲张。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>急性血吸虫病：发热、皮炎、嗜酸粒细胞增多。</li><li>慢性血吸虫病：腹痛腹泻、肝脾肿大。</li><li>晚期血吸虫病：腹水型、巨脾型、侏儒型。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>急性：尾蚴性皮炎、发热、荨麻疹、腹痛腹泻、咳嗽。</li><li>慢性：腹痛、腹泻、黏液血便、肝脾肿大、乏力。</li><li>晚期：腹水、巨脾、食管静脉曲张出血、消瘦、贫血。</li><li>儿童反复感染可影响生长发育。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>上消化道出血。</li><li>肝性脑病。</li><li>腹水感染（自发性腹膜炎）。</li><li>肠梗阻、肠癌风险增加（长期）。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选粪检虫卵或毛蚴孵化法；毛蚴孵化法阳性率较高。</li><li>直肠黏膜活检可查虫卵。</li><li>血清学抗体/抗原检测辅助诊断。</li><li>腹部超声评估肝纤维化、脾大、腹水和门脉高压。</li><li>血嗜酸性粒细胞在急性期升高。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>疫水接触史，发热/腹泻/肝脾肿大，粪检虫卵或毛蚴孵化阳性。</li><li>晚期结合超声、腹水、巨脾和食管静脉曲张。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>血吸虫病 vs 病毒性肝炎</b>：病毒性肝炎有肝炎接触史、ALT 显著升高、HBV/HCV 标志物阳性，无疫水史和虫卵；血吸虫病有疫水接触、嗜酸粒细胞升高、粪检/孵化阳性，肝纤维化呈干线型。</li><li><b>阿米巴肝脓肿</b>：发热、肝区痛、超声低密度灶，阿米巴血清学阳性，无疫水史。</li><li><b>结核性腹膜炎</b>：腹水为渗出液，ADA 升高，无虫卵。</li><li><b>其他原因肝硬化</b>：需结合病史、病毒标志物和虫卵检查。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选吡喹酮，按体重分次口服。</li><li>急性期可对症退热、补液；重症需住院。</li></ul><p class=\"sub\">晚期与并发症</p><ul><li>腹水限盐、利尿，必要时穿刺。</li><li>食管静脉曲张出血内镜/介入/手术。</li><li>巨脾、肠梗阻等必要时外科处理。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>灭螺、改水、粪便无害化。</li><li>避免接触疫水，必要时防护用具。</li><li>流行区普查普治，健康教育。</li><li>早期治疗预后好；晚期肝纤维化不可逆。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 日本血吸虫病诊断以病原学为主，晚期患者需同时管理门脉高压并发症。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "fever",
    "weight": 0.8,
    "freq": "特征性",
    "required": false
   },
   {
    "symptomId": "diarrhea",
    "weight": 0.7,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "abdominal-pain",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "fatigue",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "hematemesis-melena",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "edema",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "schistosoma-japonicum"
  ],
  "kpIds": [
   "kp-parasitology-ch4-s04-01",
   "kp-parasitology-ch4-s04-02",
   "kp-parasitology-ch4-s04-03",
   "kp-parasitology-ch4-s04-04",
   "kp-parasitology-ch4-s04-05",
   "kp-parasitology-ch4-s04-06",
   "kp-parasitology-ch4-s04-07",
   "kp-parasitology-ch4-s04-08",
   "kp-parasitology-ch8-s01-06",
   "kp-parasitology-ch8-s03-05"
  ],
  "drugs": []
 },
 "intestinal-amebiasis": {
  "id": "intestinal-amebiasis",
  "course": "parasitology",
  "chapter": "第二章 医学原虫概论与叶足虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "成人"
  ],
  "en": "Intestinal amebiasis",
  "aliases": [
   "阿米巴痢疾",
   "肠阿米巴病"
  ],
  "icd10": "A06.0",
  "name": "肠阿米巴病",
  "tags": [
   "果酱样便",
   "烧瓶样溃疡",
   "溶组织内阿米巴",
   "包囊经口"
  ],
  "summary": "溶组织内阿米巴；四核包囊经口感染，滋养体侵袭结肠形成烧瓶样溃疡。果酱样便、腹痛；粪检滋养体/包囊首选，甲硝唑联合二氯尼特。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>肠阿米巴病由溶组织内阿米巴侵袭结肠引起。四核包囊经口感染，在小肠脱囊为滋养体，移至结肠侵袭黏膜，形成烧瓶样溃疡。</p><p>临床从无症状包囊携带到暴发型痢疾不等，可并发肝脓肿。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>包囊污染饮水、食物、手，经口感染。</li><li>卫生条件差、粪便管理不当、苍蝇/蟑螂携带包囊。</li><li>无症状包囊携带者是重要传染源。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>包囊在小肠脱囊为四核滋养体，分裂后成为滋养体，移行至结肠。滋养体黏附肠黏膜、分泌穿孔素和半胱氨酸蛋白酶，侵袭组织并吞噬红细胞，形成烧瓶样溃疡。</p><p>滋养体可经门静脉进入肝，引起阿米巴肝脓肿。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>盲肠、升结肠、乙状结肠多见，黏膜坏死、出血和烧瓶样溃疡。</li><li>溃疡边缘可见滋养体，周围炎症较轻。</li><li>暴发型可累及全结肠，肠壁大片坏死。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>无症状包囊携带。</li><li>急性阿米巴痢疾。</li><li>暴发型阿米巴肠病。</li><li>慢性肠阿米巴病/阿米巴瘤。</li><li>肠外阿米巴病（肝脓肿等）。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>腹泻，粪便呈果酱样，带黏液和血。</li><li>腹痛，多在右下腹或脐周。</li><li>里急后重、发热。</li><li>暴发型：高热、频繁血便、脱水、休克。</li><li>慢性：腹泻与便秘交替、腹胀、消瘦。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>肠穿孔、腹膜炎。</li><li>肠出血。</li><li>阿米巴瘤、肠梗阻。</li><li>阿米巴肝脓肿、肺脓肿、脑脓肿。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选新鲜黏液血便生理盐水涂片查滋养体；碘液或铁苏木素染色查包囊。</li><li>粪抗原检测或 PCR 可提高阳性率。</li><li>结肠镜见烧瓶样溃疡，活检可查滋养体。</li><li>血清学辅助诊断，尤其肠外阿米巴病。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>果酱样便、腹痛，粪检见滋养体或包囊。</li><li>结肠镜和血清学可辅助。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>细菌性痢疾</b>：高热、脓血便，粪培养见志贺菌，滋养体阴性。</li><li><b>溃疡性结肠炎</b>：慢性血便，结肠镜见连续性黏膜炎症，无滋养体。</li><li><b>结肠癌</b>：便血、消瘦，结肠镜见占位，活检确诊。</li><li><b>阿米巴肝脓肿</b>：有肝区痛、发热，影像见肝低密度灶。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>组织型感染首选甲硝唑或替硝唑。</li><li>随后用二氯尼特或巴龙霉素清除肠腔包囊，防止复发和传播。</li><li>暴发型/穿孔需手术并抗感染。</li></ul><p class=\"sub\">支持治疗</p><ul><li>补液、纠正电解质紊乱。</li><li>严重贫血可输血。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>饮水消毒、食品卫生、饭前便后洗手。</li><li>粪便无害化处理，灭蝇。</li><li>治疗患者和包囊携带者。</li><li>及时治疗预后良好；暴发型/穿孔病死率高。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 肠阿米巴病治疗后必须清除肠腔包囊，避免成为传染源。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "diarrhea",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "abdominal-pain",
    "weight": 0.8,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "rlq-pain",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "fever",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "entamoeba-histolytica"
  ],
  "kpIds": [
   "kp-parasitology-ch1-s02-01",
   "kp-parasitology-ch1-s02-02",
   "kp-parasitology-ch1-s02-03",
   "kp-parasitology-ch1-s02-04",
   "kp-parasitology-ch1-s02-05",
   "kp-parasitology-ch1-s02-06",
   "kp-parasitology-ch1-s02-07",
   "kp-parasitology-ch1-s02-08",
   "kp-parasitology-ch8-s03-02"
  ],
  "drugs": [
   "drug-7"
  ]
 },
 "amebic-liver-abscess": {
  "id": "amebic-liver-abscess",
  "course": "parasitology",
  "chapter": "第二章 医学原虫概论与叶足虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "成人"
  ],
  "en": "Amebic liver abscess",
  "aliases": [
   "阿米巴性肝脓肿",
   "肝阿米巴病"
  ],
  "icd10": "A06.4",
  "name": "阿米巴肝脓肿",
  "tags": [
   "巧克力色脓液",
   "肝区痛",
   "溶组织内阿米巴",
   "肠外阿米巴病"
  ],
  "summary": "溶组织内阿米巴滋养体经门静脉入肝，形成肝脓肿。发热、右上腹/肝区痛；超声/CT 联合血清学，甲硝唑加穿刺引流。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>阿米巴肝脓肿是肠阿米巴病最常见的肠外并发症。滋养体经门静脉进入肝，引起液化性坏死和脓肿，多为单发右叶脓肿。</p><p>可破入胸腔、腹腔，引起严重并发症。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>肠阿米巴病未治疗或治疗不彻底。</li><li>无症状包囊携带者也可发生肝脓肿。</li><li>营养不良、酗酒、免疫低下者易感。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>溶组织内阿米巴滋养体侵袭结肠后经门静脉入肝，在肝实质内引起液化性坏死，形成脓肿。脓肿壁由纤维组织和炎症细胞构成，脓液呈巧克力色。</p><p>脓肿可破入胸腔、腹腔或心包，引起脓胸、腹膜炎等。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>肝内液化性坏死，脓液呈巧克力色（坏死肝组织和血液混合）。</li><li>脓肿壁纤维化、炎症细胞浸润。</li><li>多为单发右叶，也可多发或左叶。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>单发脓肿。</li><li>多发脓肿。</li><li>破溃型：胸腔、腹腔、心包。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>发热，多为弛张热，伴寒战、盗汗。</li><li>右上腹或肝区持续性疼痛，向右肩放射。</li><li>食欲减退、消瘦、乏力。</li><li>肝大、压痛，右下胸叩痛。</li><li>黄疸少见；破溃时出现相应症状。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>破入胸腔：脓胸、肺脓肿。</li><li>破入腹腔：腹膜炎。</li><li>破入心包：心包炎、心包填塞。</li><li>败血症。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选腹部超声或 CT，见肝内低密度/液性占位，明确部位和大小。</li><li>阿米巴血清学抗体检测辅助诊断。</li><li>穿刺脓液呈巧克力色，细菌培养阴性，滋养体检出率低。</li><li>血白细胞、CRP 升高；粪检阿米巴可阳性。</li><li>肝功能可轻度异常。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>发热、肝区痛、肝大，超声/CT 见肝脓肿，阿米巴血清学阳性。</li><li>穿刺巧克力色脓液、细菌培养阴性支持诊断。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>阿米巴肝脓肿 vs 细菌性肝脓肿</b>：细菌性肝脓肿起病更急，高热寒战明显，白细胞/CRP 更高，脓液呈黄白色或脓性，细菌培养阳性，常伴胆道感染、糖尿病或腹腔感染；阿米巴肝脓肿多有肠阿米巴病史，脓液巧克力色、细菌培养阴性，血清学阳性。</li><li><b>肝癌</b>：有肝病史、AFP 升高，影像见动脉期强化、门脉期洗脱，活检可确诊。</li><li><b>肝囊肿</b>：多为无回声、壁薄，无发热和炎症表现。</li><li><b>膈下脓肿</b>：多有腹腔感染/手术史，影像见膈下积液。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选甲硝唑或替硝唑，疗程足够。</li><li>随后用二氯尼特或巴龙霉素清除肠腔包囊。</li></ul><p class=\"sub\">引流与支持</p><ul><li>脓肿较大、药物治疗反应差或即将破溃者，超声引导下穿刺引流。</li><li>纠正低蛋白、补液、营养支持。</li><li>破溃/外科并发症需手术。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>及时治疗肠阿米巴病和包囊携带者。</li><li>饮水卫生、食品卫生、饭前便后洗手。</li><li>早期诊断、足疗程治疗。</li><li>及时治疗预后良好；破溃/多器官受累病死率高。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 阿米巴肝脓肿以药物治疗为主，穿刺引流应掌握指征，避免盲目穿刺。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "fever",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "abdominal-pain",
    "weight": 0.8,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "anorexia",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "night-sweats",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "chills",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "entamoeba-histolytica"
  ],
  "kpIds": [
   "kp-parasitology-ch1-s02-05",
   "kp-parasitology-ch1-s02-03",
   "kp-parasitology-ch1-s02-06",
   "kp-parasitology-ch8-s02-03",
   "kp-parasitology-ch8-s03-02"
  ],
  "drugs": [
   "drug-7"
  ]
 },
 "paragonimiasis": {
  "id": "paragonimiasis",
  "course": "parasitology",
  "chapter": "第五章 吸虫",
  "system": "呼吸系统",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "成人"
  ],
  "en": "Paragonimiasis",
  "aliases": [
   "肺吸虫病",
   "并殖吸虫感染"
  ],
  "icd10": "B66.4",
  "name": "并殖吸虫病（肺吸虫病）",
  "tags": [
   "生食蟹",
   "痰检虫卵",
   "肺内虫囊",
   "并殖吸虫"
  ],
  "summary": "卫氏并殖吸虫和斯氏狸殖吸虫；囊蚴经口食入未熟蟹或蝲蛄。童虫移行、肺内虫囊，咳嗽、咯血、胸痛；痰检虫卵首选，吡喹酮治疗。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>并殖吸虫病主要由卫氏并殖吸虫引起，斯氏狸殖吸虫可致幼虫移行症和皮下结节。人因生食或半熟食蟹、蝲蛄而感染。</p><p>童虫穿行组织，最后在肺内形成虫囊，引起咳嗽、咯血和胸痛。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>生食或半熟食含囊蚴的蟹、蝲蛄。</li><li>生饮溪水、食用未熟水生甲壳类。</li><li>流行区捕食野生动物、生熟刀具不分。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>囊蚴在小肠脱囊为童虫，穿破肠壁进入腹腔，再穿过膈肌进入胸腔和肺，在肺内发育为成虫并形成虫囊。童虫移行可损伤肝、皮下组织和脑。</p><p>斯氏狸殖吸虫在人体多为幼虫，不能成熟，主要表现为幼虫移行症和皮下结节。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>肺内虫囊：囊壁纤维化、炎症细胞浸润，囊内成虫和虫卵。</li><li>童虫移行隧道、嗜酸性粒细胞浸润。</li><li>胸膜粘连、胸腔积液。</li><li>皮下结节、肝损害、脑损害。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>肺型：咳嗽、咯血、胸痛。</li><li>胸膜型：胸腔积液、胸膜粘连。</li><li>腹型：腹痛、腹泻。</li><li>皮下结节型。</li><li>脑型：头痛、癫痫、意识障碍。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>咳嗽、咳痰，痰中可带血或呈铁锈色。</li><li>咯血、胸痛、胸闷。</li><li>低热、盗汗、乏力、食欲减退。</li><li>皮下游走性结节，多见于腹壁、胸壁。</li><li>脑型可有头痛、癫痫、偏瘫。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>胸腔积液、气胸。</li><li>肺脓肿、支气管胸膜瘘。</li><li>脑损害、癫痫。</li><li>皮下结节。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选痰检虫卵：晨痰或 24 小时痰，直接涂片或浓集法。</li><li>粪检虫卵可阳性。</li><li>血清学抗体检测辅助诊断。</li><li>胸部 CT 见虫囊、隧道、胸腔积液或胸膜增厚。</li><li>皮下结节活检可查虫体/虫卵。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>生食蟹/蝲蛄史，咳嗽、咯血、胸痛，痰检虫卵阳性。</li><li>血清学和胸部 CT 辅助；皮下结节活检可确诊。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>肺结核</b>：有结核接触史，PPD/IGRA 阳性，痰抗酸杆菌阳性，影像见空洞/播散灶；痰检虫卵阴性。</li><li><b>肺癌</b>：多为中老年吸烟者，影像见占位、毛刺/分叶，活检确诊；痰检虫卵阴性。</li><li><b>支气管扩张</b>：反复咯血，HRCT 见支气管扩张，无虫卵。</li><li><b>肺脓肿</b>：高热、脓痰，细菌培养阳性，影像见液平。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选吡喹酮，按体重分次口服；重症或脑型可重复疗程。</li><li>斯氏狸殖吸虫感染同样以吡喹酮治疗。</li></ul><p class=\"sub\">对症与手术</p><ul><li>胸腔积液引流、咯血对症。</li><li>脑型/皮下结节必要时手术。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>不生食蟹、蝲蛄，彻底加热。</li><li>不饮生水，生熟刀具分开。</li><li>流行区健康教育、粪便管理。</li><li>早期治疗预后良好；脑型/重症需长期随访。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝肾功能及当地指南调整。 并殖吸虫病以痰检虫卵为病原学依据，脑型患者需影像评估并延长治疗。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "cough",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "sputum",
    "weight": 0.7,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "hemoptysis",
    "weight": 0.8,
    "freq": "特征性",
    "required": false
   },
   {
    "symptomId": "chest-pain",
    "weight": 0.7,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "fever",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "paragonimus-westermani",
   "pagumogonimus-skrajbini"
  ],
  "kpIds": [
   "kp-parasitology-ch4-s02-01",
   "kp-parasitology-ch4-s02-02",
   "kp-parasitology-ch4-s02-03",
   "kp-parasitology-ch4-s02-04",
   "kp-parasitology-ch4-s02-05",
   "kp-parasitology-ch4-s03-01",
   "kp-parasitology-ch4-s03-02",
   "kp-parasitology-ch4-s03-03",
   "kp-parasitology-ch8-s03-05"
  ],
  "drugs": []
 }
};
  var added = 0, skipped = 0, missingKp = [], missingDrug = [], missingPar = [];
  Object.keys(D).forEach(function(id){
    var d = D[id];
    if (Object.prototype.hasOwnProperty.call(DATA.diseases, id)) { console.warn('[parasitic-diseases] 已存在，跳过：' + id); skipped++; return; }
    DATA.diseases[id] = d; added++;
    (d.kpIds || []).forEach(function(k){ if (!DATA.kp || !DATA.kp[k]) missingKp.push(id + ':' + k); });
    (d.drugs || []).forEach(function(k){ if (!DATA.drugs || !DATA.drugs.some(function(x){ return x.key === k; })) missingDrug.push(id + ':' + k); });
    (d.parasites || []).forEach(function(p){ if (!DATA.parasites || !DATA.parasites[p]) missingPar.push(id + ':' + p); });
  });
  var links = {
 "ascaris-lumbricoides": [
  "ascariasis"
 ],
 "trichuris-trichiura": [
  "trichuriasis"
 ],
 "enterobius-vermicularis": [
  "enterobiasis"
 ],
 "ancylostoma-duodenale": [
  "hookworm-disease"
 ],
 "necator-americanus": [
  "hookworm-disease"
 ],
 "strongyloides-stercoralis": [
  "strongyloidiasis"
 ],
 "trichinella-spiralis": [
  "trichinellosis"
 ],
 "wuchereria-bancrofti": [
  "lymphatic-filariasis"
 ],
 "brugia-malayi": [
  "lymphatic-filariasis"
 ],
 "thelazia-callipaeda": [
  "thelaziasis"
 ],
 "schistosoma-japonicum": [
  "schistosomiasis-japonica"
 ],
 "entamoeba-histolytica": [
  "intestinal-amebiasis",
  "amebic-liver-abscess"
 ],
 "paragonimus-westermani": [
  "paragonimiasis"
 ],
 "pagumogonimus-skrajbini": [
  "paragonimiasis"
 ]
};
  Object.keys(links).forEach(function(pid){
    if (!DATA.parasites || !DATA.parasites[pid]) { console.warn('[parasitic-diseases] 虫种不存在：' + pid); return; }
    DATA.parasites[pid].diseases = links[pid];
  });
  if (missingKp.length || missingDrug.length || missingPar.length) {
    console.warn('[parasitic-diseases] 关联缺失', {kp: missingKp, drug: missingDrug, parasite: missingPar});
  }
  console.info('[parasitic-diseases] 新增疾病 ' + added + '，跳过 ' + skipped + '，回填虫种 ' + Object.keys(links).length);
})();

;
/* 抗寄生虫药 9 条 + 疾病/虫种药物关联回填 */
(function(){
  if(typeof DATA==='undefined'||!DATA) return;
  var PATCH = {
 "batch": "antiparasitic-drugs-d1",
 "version": "2026-11-14",
 "drugs": [
  {
   "cat": "抗寄生虫药",
   "atc": "P02CA03",
   "mechGroup": "苯并咪唑类",
   "brand": "肠虫清",
   "cls": "苯并咪唑类驱虫药",
   "target": "β-微管蛋白（抑制微管聚合）",
   "t12": "约8~12h（活性代谢物阿苯达唑亚砜）",
   "tmax": "口服后约2~4h",
   "bioavail": "约5%~10%；随脂餐可升高",
   "firstPass": "无明显首过效应；主要在肝代谢",
   "metab": "肝（CYP）转化为阿苯达唑亚砜",
   "excrete": "胆汁/尿（代谢物）",
   "dose": "400mg/次",
   "route": "口服",
   "freq": "常规肠道驱虫单次；旋毛虫病/组织期病 q12h 7~14d；棘球蚴病按体重长期分次",
   "maxDose": "常规驱虫单次不超过400mg；棘球蚴病按体重15mg/kg/d（分2次）",
   "contraind": "妊娠早期禁用（致畸风险）；对本品过敏禁用；<2岁慎用；严重肝病慎用",
   "interact": "西咪替丁可升高阿苯达唑亚砜浓度；地塞米松可升高血药浓度；与吡喹酮合用可能增加肝酶异常。",
   "pregnancy": "妊娠早期禁用（致畸风险）；妊娠中晚期慎用（C类）",
   "renal": "一般无需调整；严重肾功能不全慎用",
   "hepatic": "肝功能不全慎用，治疗期间监测肝酶",
   "monitor": "肝酶、血象；长期治疗监测虫体转归；育龄女性用药前排除妊娠",
   "overdose": "恶心、呕吐、腹泻、肝酶升高；对症支持，必要时洗胃",
   "advSystem": [
    {
     "sys": "消化",
     "items": [
      "恶心、腹痛、腹泻",
      "口干"
     ]
    },
    {
     "sys": "肝",
     "items": [
      "肝酶升高（长疗程多见）"
     ]
    },
    {
     "sys": "血液",
     "items": [
      "粒细胞减少、血小板减少（长期大剂量）"
     ]
    },
    {
     "sys": "神经",
     "items": [
      "头痛、头晕；长期大剂量可致抽搐"
     ]
    }
   ],
   "guideline": "广谱驱虫药；组织穿透性优于甲苯达唑，可用于组织期幼虫和棘球蚴病。",
   "useTags": [
    "抗寄生虫",
    "驱线虫",
    "驱绦虫",
    "组织期幼虫"
   ],
   "tags": [
    "肝需减量"
   ],
   "diseases": [
    "ascariasis",
    "trichuriasis",
    "enterobiasis",
    "hookworm-disease",
    "strongyloidiasis",
    "trichinellosis",
    "lymphatic-filariasis"
   ],
   "chapters": [
    "chapter:pharmacology:第四十八章抗寄生虫药"
   ],
   "quizzes": [],
   "mnemonics": [],
   "course": "pharmacology",
   "key": "drug-149",
   "name": "阿苯达唑",
   "en": "Albendazole",
   "subcat": "苯并咪唑类",
   "forms": "片剂 200mg/400mg；咀嚼片",
   "mech": "抑制虫体β-微管蛋白聚合，阻断微管形成，影响葡萄糖吸收与虫体存活；对组织期幼虫和虫卵也有作用。",
   "use": "蛔虫、鞭虫、蛲虫、钩虫、粪类圆线虫、旋毛虫、绦虫；棘球蚴病（术前/术后/不能手术者）；华支睾吸虫、并殖吸虫的替代治疗。"
  },
  {
   "cat": "抗寄生虫药",
   "atc": "P02CA01",
   "mechGroup": "苯并咪唑类",
   "brand": "安乐士",
   "cls": "苯并咪唑类驱虫药",
   "target": "β-微管蛋白（抑制微管聚合）",
   "t12": "约2.5~5.5h（肠道吸收少）",
   "tmax": "口服后约2~4h",
   "bioavail": "低于20%",
   "firstPass": "首过效应明显",
   "metab": "肝代谢",
   "excrete": "尿/胆汁（代谢物）",
   "dose": "100mg/次",
   "route": "口服",
   "freq": "bid 3d；蛲虫单次，2周后重复1次；蛔虫/钩虫可用500mg单次",
   "maxDose": "500mg/次（单剂方案）",
   "contraind": "妊娠早期禁用；对本品过敏禁用；<2岁慎用；严重肝病慎用",
   "interact": "西咪替丁可升高本品血药浓度；卡马西平、苯妥英可降低本品浓度。",
   "pregnancy": "妊娠早期禁用；妊娠中晚期慎用（C类）",
   "renal": "一般无需调整",
   "hepatic": "严重肝病慎用",
   "monitor": "血象、肝酶；大量蛔虫感染驱虫后可出现腹痛",
   "overdose": "胃肠不适、头晕；对症支持",
   "advSystem": [
    {
     "sys": "消化",
     "items": [
      "腹痛、腹泻",
      "恶心"
     ]
    },
    {
     "sys": "血液",
     "items": [
      "粒细胞减少（长疗程）"
     ]
    },
    {
     "sys": "肝",
     "items": [
      "肝酶升高（少见）"
     ]
    }
   ],
   "guideline": "与阿苯达唑比较：肠道吸收少，肠道驱虫为主；妊娠早期禁用；组织期病不如阿苯达唑。",
   "useTags": [
    "抗寄生虫",
    "驱线虫",
    "肠道驱虫"
   ],
   "tags": [],
   "diseases": [
    "ascariasis",
    "trichuriasis",
    "enterobiasis",
    "hookworm-disease",
    "trichinellosis"
   ],
   "chapters": [
    "chapter:pharmacology:第四十八章抗寄生虫药"
   ],
   "quizzes": [],
   "mnemonics": [],
   "course": "pharmacology",
   "key": "drug-150",
   "name": "甲苯达唑",
   "en": "Mebendazole",
   "subcat": "苯并咪唑类",
   "forms": "片剂 100mg/500mg；咀嚼片",
   "mech": "抑制虫体β-微管蛋白聚合，阻断微管形成，抑制虫体摄取葡萄糖；肠道吸收少，主要用于肠道内虫体。",
   "use": "蛔虫、鞭虫、蛲虫、钩虫；旋毛虫病（替代）；肠道绦虫感染。"
  },
  {
   "cat": "抗寄生虫药",
   "atc": "P02BA01",
   "mechGroup": "吡喹酮类",
   "brand": "",
   "cls": "吡喹酮类抗吸虫/绦虫药",
   "target": "虫体钙通道/皮层",
   "t12": "约1~1.5h",
   "tmax": "口服后约1~2h",
   "bioavail": "约80%",
   "firstPass": "首过效应明显",
   "metab": "肝（CYP3A4）",
   "excrete": "尿（代谢物）",
   "dose": "20~25mg/kg/次",
   "route": "口服",
   "freq": "血吸虫病单次或分2次；并殖吸虫病 tid 2~3d；绦虫病单次",
   "maxDose": "按体重计算，单次不超过方案上限；肝功能不全减量",
   "contraind": "眼囊尾蚴病、脊髓囊尾蚴病禁用（可致不可逆损伤）；妊娠早期慎用；严重肝病慎用；癫痫慎用",
   "interact": "利福平、卡马西平、苯妥英降低本品浓度；西咪替丁升高；葡萄柚汁可能升高。",
   "pregnancy": "妊娠早期慎用（B类）；妊娠中晚期按获益评估",
   "renal": "严重肾功能不全慎用",
   "hepatic": "严重肝病减量并监测",
   "monitor": "头晕、嗜睡等中枢反应；肝功能；癫痫患者观察抽搐；眼囊尾蚴病禁忌",
   "overdose": "头晕、嗜睡、恶心、心律失常；对症支持",
   "advSystem": [
    {
     "sys": "神经",
     "items": [
      "头晕、嗜睡",
      "头痛"
     ]
    },
    {
     "sys": "消化",
     "items": [
      "恶心、腹痛",
      "腹泻"
     ]
    },
    {
     "sys": "皮肤",
     "items": [
      "皮疹、瘙痒"
     ]
    },
    {
     "sys": "其他",
     "items": [
      "心律失常（少见）"
     ]
    }
   ],
   "guideline": "吸虫与绦虫首选；日本血吸虫病首选；眼囊尾蚴病禁用。",
   "useTags": [
    "抗寄生虫",
    "抗吸虫",
    "抗绦虫",
    "血吸虫"
   ],
   "tags": [],
   "diseases": [
    "schistosomiasis-japonica",
    "paragonimiasis"
   ],
   "chapters": [
    "chapter:pharmacology:第四十八章抗寄生虫药"
   ],
   "quizzes": [],
   "mnemonics": [],
   "course": "pharmacology",
   "key": "drug-151",
   "name": "吡喹酮",
   "en": "Praziquantel",
   "subcat": "吡喹酮类",
   "forms": "片剂 600mg",
   "mech": "增加虫体钙离子通透性，引起虫体痉挛性收缩、皮层损伤和抗原暴露，最终被宿主免疫清除。",
   "use": "日本血吸虫病（首选）；并殖吸虫病、华支睾吸虫病、姜片虫病；绦虫病（链状/肥胖带绦虫）；囊尾蚴病需联合抗炎/降颅压。"
  },
  {
   "cat": "抗寄生虫药",
   "atc": "P02CF01",
   "mechGroup": "阿维菌素类",
   "brand": "",
   "cls": "阿维菌素类抗线虫/抗螨药",
   "target": "谷氨酸门控氯离子通道（GluCl）",
   "t12": "约16~18h",
   "tmax": "口服后约4h",
   "bioavail": "约50%（个体差异大）",
   "firstPass": "无明显首过效应",
   "metab": "肝（CYP3A4）",
   "excrete": "粪便为主",
   "dose": "150~200µg/kg/次",
   "route": "口服",
   "freq": "单次；粪类圆线虫病每日1次1~2d；疥疮1周后重复1次",
   "maxDose": "200µg/kg/次",
   "contraind": "妊娠期禁用/慎用；<5岁或体重<15kg不推荐；中枢神经系统疾病慎用；严重肝病慎用",
   "interact": "酮康唑、克拉霉素等CYP3A4抑制剂可升高本品浓度；与华法林合用可能增强抗凝；避免与中枢抑制药合用。",
   "pregnancy": "妊娠期禁用/慎用（C类）",
   "renal": "一般无需调整；透析不清除",
   "hepatic": "严重肝病慎用",
   "monitor": "嗜睡、共济失调等神经毒性；盘尾丝虫病患者眼部反应；肝功能",
   "overdose": "嗜睡、共济失调、瞳孔异常；对症支持",
   "advSystem": [
    {
     "sys": "神经",
     "items": [
      "嗜睡、头晕",
      "共济失调（少见）"
     ]
    },
    {
     "sys": "皮肤",
     "items": [
      "瘙痒、皮疹"
     ]
    },
    {
     "sys": "眼",
     "items": [
      "盘尾丝虫病治疗后可出现眼部反应"
     ]
    }
   ],
   "guideline": "粪类圆线虫首选；淋巴丝虫病联合用药；疥疮口服治疗。",
   "useTags": [
    "抗寄生虫",
    "抗线虫",
    "抗疥螨",
    "抗丝虫"
   ],
   "tags": [],
   "diseases": [
    "strongyloidiasis",
    "lymphatic-filariasis"
   ],
   "chapters": [
    "chapter:pharmacology:第四十八章抗寄生虫药"
   ],
   "quizzes": [],
   "mnemonics": [],
   "course": "pharmacology",
   "key": "drug-152",
   "name": "伊维菌素",
   "en": "Ivermectin",
   "subcat": "阿维菌素类",
   "forms": "片剂 3mg/6mg",
   "mech": "激活虫体谷氨酸门控氯离子通道，抑制神经肌肉传递，使虫体麻痹；对微丝蚴和疥螨有效。",
   "use": "粪类圆线虫病（首选）；淋巴丝虫病（联合方案）；盘尾丝虫病；疥疮（口服）；其他肠道线虫的替代。"
  },
  {
   "cat": "抗寄生虫药",
   "atc": "P02CB01",
   "mechGroup": "哌嗪衍生物",
   "brand": "海群生",
   "cls": "抗丝虫药（DEC）",
   "target": "微丝蚴膜（机制未完全明确，待核）",
   "t12": "约8~12h",
   "tmax": "口服后约1~2h",
   "bioavail": "约80%",
   "firstPass": "不明显",
   "metab": "肝代谢",
   "excrete": "尿",
   "dose": "6mg/kg/d",
   "route": "口服",
   "freq": "分3次，连用12d；或300mg/d按疗程",
   "maxDose": "按体重计算；肾功能不全减量",
   "contraind": "妊娠早期慎用；严重肝肾功能不全慎用；盘尾丝虫病眼部受累慎用（可加重眼损伤）",
   "interact": "尚无重要相互作用；与抗凝药合用注意监测；避免与酒精同服。",
   "pregnancy": "妊娠早期慎用（C类）",
   "renal": "严重肾功能不全减量",
   "hepatic": "严重肝病慎用",
   "monitor": "首剂赫氏反应（发热、寒战、皮疹、淋巴结肿大）；微丝蚴血症；眼部症状",
   "overdose": "恶心、头晕、淋巴系统反应；对症支持",
   "advSystem": [
    {
     "sys": "全身",
     "items": [
      "赫氏反应：发热、寒战、皮疹、淋巴结肿大"
     ]
    },
    {
     "sys": "消化",
     "items": [
      "恶心、呕吐"
     ]
    },
    {
     "sys": "皮肤",
     "items": [
      "瘙痒、皮疹"
     ]
    }
   ],
   "guideline": "班氏/马来丝虫首选；微丝蚴血症；治疗前评估眼部受累。",
   "useTags": [
    "抗寄生虫",
    "抗丝虫"
   ],
   "tags": [],
   "diseases": [
    "lymphatic-filariasis"
   ],
   "chapters": [
    "chapter:pharmacology:第四十八章抗寄生虫药"
   ],
   "quizzes": [],
   "mnemonics": [],
   "course": "pharmacology",
   "key": "drug-153",
   "name": "乙胺嗪",
   "en": "Diethylcarbamazine（DEC）",
   "subcat": "哌嗪衍生物",
   "forms": "片剂 50mg/100mg",
   "mech": "改变微丝蚴表面膜，使其易被宿主吞噬细胞清除；对成虫作用较弱，需联合其他药物。",
   "use": "班氏丝虫病、马来丝虫病（首选）；微丝蚴血症；淋巴丝虫病联合治疗。"
  },
  {
   "cat": "抗寄生虫药",
   "atc": "P02CC01",
   "mechGroup": "噻嘧啶类",
   "brand": "抗虫灵",
   "cls": "噻嘧啶类驱线虫药",
   "target": "烟碱型乙酰胆碱受体（nAChR）",
   "t12": "约1~3h",
   "tmax": "口服后约1~2h",
   "bioavail": "约10%~15%",
   "firstPass": "首过效应明显",
   "metab": "肝代谢",
   "excrete": "粪便/尿",
   "dose": "11mg/kg/次（最大1g）",
   "route": "口服",
   "freq": "单次；蛲虫2周后重复1次",
   "maxDose": "1g/次",
   "contraind": "妊娠早期慎用；<2岁慎用；严重肝病慎用；癫痫慎用",
   "interact": "与哌嗪类合用可产生拮抗，不宜同用；与左旋咪唑合用无明确优势。",
   "pregnancy": "妊娠早期慎用（C类）",
   "renal": "严重肾功能不全慎用",
   "hepatic": "严重肝病慎用",
   "monitor": "胃肠反应、头晕；肝功能；蛲虫需全家同治",
   "overdose": "恶心、呕吐、眩晕、肌无力；对症支持",
   "advSystem": [
    {
     "sys": "消化",
     "items": [
      "恶心、腹痛、腹泻"
     ]
    },
    {
     "sys": "神经",
     "items": [
      "头晕、嗜睡"
     ]
    }
   ],
   "guideline": "蛔虫/钩虫/蛲虫单剂驱虫；蛲虫需2周后重复并全家同治。",
   "useTags": [
    "抗寄生虫",
    "驱线虫"
   ],
   "tags": [],
   "diseases": [
    "ascariasis",
    "enterobiasis",
    "hookworm-disease"
   ],
   "chapters": [
    "chapter:pharmacology:第四十八章抗寄生虫药"
   ],
   "quizzes": [],
   "mnemonics": [],
   "course": "pharmacology",
   "key": "drug-154",
   "name": "双羟萘酸噻嘧啶",
   "en": "Pyrantel pamoate",
   "subcat": "噻嘧啶类",
   "forms": "片剂 250mg（含基质）；混悬液",
   "mech": "激活虫体烟碱型乙酰胆碱受体，产生去极化型神经肌肉阻滞，使虫体痉挛性麻痹并随粪便排出。",
   "use": "蛔虫、钩虫、蛲虫；蛔虫与钩虫混合感染。"
  },
  {
   "cat": "抗寄生虫药",
   "atc": "P02EA02",
   "mechGroup": "二氯乙酰胺类",
   "brand": "安特酰胺",
   "cls": "二氯乙酰胺类杀包囊药",
   "target": "阿米巴包囊（机制未完全明确，待核）",
   "t12": "约6h",
   "tmax": "口服后约1h",
   "bioavail": "口服后吸收良好（糠酸酯水解）",
   "firstPass": "口服后迅速水解",
   "metab": "肠道/肝水解",
   "excrete": "尿",
   "dose": "500mg/次",
   "route": "口服",
   "freq": "tid，连用10d",
   "maxDose": "1.5g/d",
   "contraind": "妊娠早期慎用；对本品过敏禁用；严重肝病慎用",
   "interact": "尚无重要相互作用；与甲硝唑联用无已知拮抗。",
   "pregnancy": "妊娠早期慎用（C类）",
   "renal": "严重肾功能不全慎用",
   "hepatic": "严重肝病慎用",
   "monitor": "胃肠反应、肝功能；无症状带虫者治疗后复查粪便",
   "overdose": "胃肠不适；对症支持",
   "advSystem": [
    {
     "sys": "消化",
     "items": [
      "腹胀、恶心、腹泻"
     ]
    },
    {
     "sys": "皮肤",
     "items": [
      "皮疹（少见）"
     ]
    }
   ],
   "guideline": "无症状阿米巴带虫者/杀包囊；不用于侵袭性阿米巴病的单药治疗。",
   "useTags": [
    "抗寄生虫",
    "抗阿米巴",
    "杀包囊"
   ],
   "tags": [],
   "diseases": [
    "intestinal-amebiasis",
    "amebic-liver-abscess"
   ],
   "chapters": [
    "chapter:pharmacology:第四十八章抗寄生虫药"
   ],
   "quizzes": [],
   "mnemonics": [],
   "course": "pharmacology",
   "key": "drug-155",
   "name": "二氯尼特",
   "en": "Diloxanide furoate",
   "subcat": "二氯乙酰胺类",
   "forms": "片剂 500mg（糠酸二氯尼特）",
   "mech": "主要杀灭肠道内溶组织内阿米巴包囊，减少传播和复发；对组织型侵袭性阿米巴病作用弱。",
   "use": "无症状阿米巴带虫者；肠阿米巴病抗组织期治疗后的杀包囊巩固；阿米巴肝脓肿引流后的肠道清除。"
  },
  {
   "cat": "抗寄生虫药",
   "atc": "A07AA06",
   "mechGroup": "氨基糖苷类",
   "brand": "",
   "cls": "氨基糖苷类抗阿米巴药",
   "target": "30S核糖体亚基（抑制蛋白合成）",
   "t12": "约3~5h（肠道吸收少）",
   "tmax": "口服后约1~3h",
   "bioavail": "低于1%",
   "firstPass": "肠道吸收少，首过效应不明显",
   "metab": "不被代谢",
   "excrete": "粪便",
   "dose": "500mg/次",
   "route": "口服",
   "freq": "tid，连用7~10d",
   "maxDose": "2g/d",
   "contraind": "肠梗阻禁用；妊娠期慎用；肾功能不全慎用（全身吸收时耳肾毒性）；对氨基糖苷类过敏禁用",
   "interact": "与氨基糖苷类、袢利尿剂合用增加耳肾毒性；可能减少地高辛吸收。",
   "pregnancy": "妊娠期慎用（D类，按获益评估）",
   "renal": "肾功能不全慎用/避免（耳肾毒性）",
   "hepatic": "严重肝病慎用",
   "monitor": "听力、肾功能（全身吸收时）；腹泻、电解质",
   "overdose": "耳毒性、肾毒性（全身吸收时）；停药并对症",
   "advSystem": [
    {
     "sys": "消化",
     "items": [
      "腹泻、腹痛",
      "恶心"
     ]
    },
    {
     "sys": "耳",
     "items": [
      "耳毒性（全身吸收时）"
     ]
    },
    {
     "sys": "肾",
     "items": [
      "肾毒性（全身吸收时）"
     ]
    }
   ],
   "guideline": "肠阿米巴病替代；孕妇/儿童用药需评估；肠道吸收少。",
   "useTags": [
    "抗寄生虫",
    "抗阿米巴",
    "肠道感染"
   ],
   "tags": [],
   "diseases": [
    "intestinal-amebiasis"
   ],
   "chapters": [
    "chapter:pharmacology:第四十八章抗寄生虫药"
   ],
   "quizzes": [],
   "mnemonics": [],
   "course": "pharmacology",
   "key": "drug-156",
   "name": "巴龙霉素",
   "en": "Paromomycin",
   "subcat": "氨基糖苷类",
   "forms": "胶囊 250mg；片剂 500mg",
   "mech": "氨基糖苷类，结合原虫30S核糖体亚基抑制蛋白质合成；口服吸收少，主要在肠道发挥作用。",
   "use": "肠阿米巴病（替代/轻症）；贾第虫病（替代）；隐孢子虫病（部分方案）；肝性脑病辅助（减少肠道产氨菌）。"
  },
  {
   "cat": "抗寄生虫药",
   "atc": "P01AB02",
   "mechGroup": "硝基咪唑类",
   "brand": "服净",
   "cls": "硝基咪唑类抗厌氧原虫药",
   "target": "厌氧原虫/细菌DNA",
   "t12": "约12~14h",
   "tmax": "口服后约2h",
   "bioavail": "约90%",
   "firstPass": "首过效应不明显",
   "metab": "肝代谢",
   "excrete": "尿（代谢物）",
   "dose": "2g/次",
   "route": "口服",
   "freq": "阿米巴病 qd 3d；滴虫病单次2g；贾第虫病单次2g",
   "maxDose": "2g/d",
   "contraind": "妊娠早期禁用；<12岁慎用；严重肝病减量；癫痫慎用；用药期间禁酒",
   "interact": "与华法林合用增强抗凝；与酒精双硫仑样反应；与苯妥英、锂盐可能升高浓度。",
   "pregnancy": "妊娠早期禁用；中晚期慎用（C类）",
   "renal": "严重肾功能不全减量",
   "hepatic": "严重肝病减量",
   "monitor": "神经症状、肝酶、酒精反应；血象",
   "overdose": "恶心、头痛、神经症状；对症支持",
   "advSystem": [
    {
     "sys": "消化",
     "items": [
      "恶心、金属味",
      "腹痛"
     ]
    },
    {
     "sys": "神经",
     "items": [
      "头痛、头晕",
      "长疗程周围神经病变"
     ]
    },
    {
     "sys": "其他",
     "items": [
      "双硫仑样反应（与酒精）"
     ]
    }
   ],
   "guideline": "与甲硝唑比较：半衰期更长、给药次数少；同类硝基咪唑类，阿米巴病/滴虫病可用。",
   "useTags": [
    "抗寄生虫",
    "抗阿米巴",
    "抗滴虫",
    "厌氧菌"
   ],
   "tags": [],
   "diseases": [
    "intestinal-amebiasis",
    "amebic-liver-abscess"
   ],
   "chapters": [
    "chapter:pharmacology:第四十八章抗寄生虫药"
   ],
   "quizzes": [],
   "mnemonics": [],
   "course": "pharmacology",
   "key": "drug-157",
   "name": "替硝唑",
   "en": "Tinidazole",
   "subcat": "硝基咪唑类",
   "forms": "片剂 500mg；注射液",
   "mech": "硝基咪唑类，在厌氧环境中还原产生自由基，损伤DNA，抗厌氧原虫和厌氧菌。",
   "use": "肠阿米巴病、阿米巴肝脓肿；阴道滴虫病；贾第虫病；厌氧菌感染。"
  }
 ],
 "diseaseDrugs": {
  "ascariasis": [
   "drug-149",
   "drug-150",
   "drug-154"
  ],
  "trichuriasis": [
   "drug-149",
   "drug-150"
  ],
  "enterobiasis": [
   "drug-149",
   "drug-150",
   "drug-154"
  ],
  "hookworm-disease": [
   "drug-149",
   "drug-150",
   "drug-154"
  ],
  "strongyloidiasis": [
   "drug-152",
   "drug-149"
  ],
  "trichinellosis": [
   "drug-149",
   "drug-150"
  ],
  "lymphatic-filariasis": [
   "drug-153",
   "drug-149",
   "drug-152"
  ],
  "thelaziasis": [],
  "schistosomiasis-japonica": [
   "drug-151"
  ],
  "intestinal-amebiasis": [
   "drug-7",
   "drug-157",
   "drug-155",
   "drug-156"
  ],
  "amebic-liver-abscess": [
   "drug-7",
   "drug-157",
   "drug-155"
  ],
  "paragonimiasis": [
   "drug-151"
  ]
 },
 "parasiteDrugs": {
  "ascaris-lumbricoides": [
   "阿苯达唑",
   "甲苯达唑",
   "双羟萘酸噻嘧啶",
   "哌嗪（待核）"
  ],
  "trichuris-trichiura": [
   "阿苯达唑",
   "甲苯达唑"
  ],
  "enterobius-vermicularis": [
   "阿苯达唑",
   "甲苯达唑",
   "双羟萘酸噻嘧啶",
   "全家同治，2周后重复1次"
  ],
  "ancylostoma-duodenale": [
   "阿苯达唑",
   "甲苯达唑",
   "双羟萘酸噻嘧啶",
   "补铁治疗"
  ],
  "necator-americanus": [
   "阿苯达唑",
   "甲苯达唑",
   "双羟萘酸噻嘧啶",
   "补铁治疗"
  ],
  "strongyloides-stercoralis": [
   "伊维菌素",
   "阿苯达唑"
  ],
  "schistosoma-japonicum": [
   "吡喹酮"
  ],
  "trichinella-spiralis": [
   "阿苯达唑",
   "甲苯达唑",
   "糖皮质激素（重症/心肌受累辅助）"
  ],
  "wuchereria-bancrofti": [
   "乙胺嗪",
   "阿苯达唑",
   "伊维菌素",
   "鞘膜积液/象皮肿对症手术"
  ],
  "brugia-malayi": [
   "乙胺嗪",
   "阿苯达唑",
   "伊维菌素"
  ],
  "clonorchis-sinensis": [
   "吡喹酮",
   "阿苯达唑"
  ],
  "paragonimus-westermani": [
   "吡喹酮",
   "三氯苯达唑（替代）"
  ],
  "pagumogonimus-skrajbini": [
   "吡喹酮",
   "手术取虫（皮下/眼）"
  ],
  "fasciolopsis-buski": [
   "吡喹酮",
   "阿苯达唑"
  ],
  "taenia-solium": [
   "吡喹酮",
   "阿苯达唑",
   "槟榔+南瓜子（传统驱绦虫）"
  ],
  "taenia-saginata": [
   "吡喹酮",
   "氯硝柳胺（替代）"
  ],
  "echinococcus-granulosus": [
   "阿苯达唑",
   "手术切除",
   "PAIR"
  ],
  "echinococcus-multilocularis": [
   "阿苯达唑",
   "手术切除",
   "肝移植（晚期）"
  ],
  "spirometra-mansoni": [
   "吡喹酮",
   "手术取虫（首选）"
  ],
  "giardia-lamblia": [
   "甲硝唑",
   "替硝唑",
   "巴龙霉素"
  ],
  "trichomonas-vaginalis": [
   "甲硝唑",
   "替硝唑",
   "性伴侣同治"
  ],
  "sarcoptes-scabiei": [
   "氯菊酯外用",
   "伊维菌素",
   "全家/密切接触者同治"
  ],
  "entamoeba-histolytica": [
   "甲硝唑",
   "替硝唑",
   "二氯尼特",
   "肝脓肿必要时穿刺引流（辅助）"
  ]
 }
};

  if(!Array.isArray(DATA.drugs)) DATA.drugs=[];
  PATCH.drugs.forEach(function(d){
    if(DATA.drugs.some(function(x){return x && x.key===d.key;})){
      console.warn('[antiparasitic-drugs] 跳过重复药物 key: '+d.key);
      return;
    }
    DATA.drugs.push(d);
  });
  Object.keys(PATCH.diseaseDrugs||{}).forEach(function(id){
    var d=DATA.diseases && DATA.diseases[id];
    if(!d){ console.warn('[antiparasitic-drugs] 未找到疾病: '+id); return; }
    var ids=(PATCH.diseaseDrugs[id]||[]).filter(function(k){
      return DATA.drugs.some(function(x){return x && x.key===k;});
    });
    if(ids.length !== (PATCH.diseaseDrugs[id]||[]).length){
      console.warn('[antiparasitic-drugs] 疾病 '+id+' 存在未入库 drug id');
    }
    d.drugs=ids;
  });
  Object.keys(PATCH.parasiteDrugs||{}).forEach(function(id){
    var p=DATA.parasites && DATA.parasites[id];
    if(!p){ console.warn('[antiparasitic-drugs] 未找到虫种: '+id); return; }
    p.drugs=PATCH.parasiteDrugs[id].slice();
  });
})();

;
/* 寄生虫病 14 条：疾病库新增 + 18 个 A 类虫种回填 + 5 个 B 类媒介 tags + 1 个 C 类结肠内阿米巴 */
(function(){
  if (typeof DATA === 'undefined' || !DATA) { console.warn('[parasitic-diseases-d2] DATA 未就绪'); return; }
  if (!DATA.diseases) DATA.diseases = {};
  var D = {
 "clonorchiasis": {
  "id": "clonorchiasis",
  "course": "parasitology",
  "chapter": "第五章 吸虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "流行区居民",
   "生食淡水鱼虾者",
   "渔民"
  ],
  "en": "Clonorchiasis",
  "aliases": [
   "肝吸虫病",
   "华支睾吸虫感染"
  ],
  "icd10": "B66.1",
  "name": "华支睾吸虫病",
  "tags": [
   "吸虫",
   "肝吸虫",
   "囊蚴经口",
   "胆管炎",
   "胆管癌"
  ],
  "summary": "华支睾吸虫成虫寄生肝内胆管；囊蚴经口食入未熟淡水鱼虾；轻症无症状，重者胆管炎、胆管结石甚至胆管癌；粪检虫卵首选，吡喹酮治疗。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>华支睾吸虫病由华支睾吸虫成虫寄生肝内胆管引起，又称肝吸虫病。成虫寿命长，可在胆管内产卵，虫卵随胆汁进入肠道后排出体外。</p><p>流行与生食淡水鱼虾的习惯密切相关，我国华南、东北等地区多见。感染度轻时可无明显症状，长期重度感染可导致胆管纤维化、结石和胆管癌。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>食入含华支睾吸虫囊蚴的生的或未煮熟的淡水鱼、虾。</li><li>淡水螺是第一中间宿主，淡水鱼虾是第二中间宿主；粪便污染水体是传播基础。</li><li>切生鱼片的刀、砧板、容器被囊蚴污染，也可造成间接感染。</li><li>人群普遍易感，感染后不产生持久保护性免疫，可重复感染。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>囊蚴在十二指肠脱囊，童虫经胆总管进入肝内胆管，逐渐发育为成虫。成虫的机械刺激和代谢产物引起胆管上皮增生、胆管壁增厚和纤维化。</p><p>胆汁引流不畅可继发细菌感染和胆色素结石；长期慢性炎症和腺瘤样增生可进展为胆管癌。虫体数量多、感染时间长时，病变更重。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>肝内胆管扩张、管壁增厚，上皮细胞增生，可呈腺瘤样增生。</li><li>胆管周围纤维化，严重者形成胆汁性肝硬化。</li><li>胆管内可见虫体、胆色素结石和泥沙样结石。</li><li>长期感染可并发胆管细胞癌，癌变多位于肝内胆管。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>轻型：多无症状，或仅有上腹隐痛、腹胀、腹泻、食欲减退、乏力。</li><li>中型：反复右上腹痛、肝区不适、轻度黄疸，可伴胆管炎表现。</li><li>重型：持续黄疸、胆绞痛、发热、寒战，合并急性胆管炎、胆管结石或胰腺炎。</li><li>晚期：胆汁性肝硬化、门脉高压、腹水；部分患者以胆管癌就诊。</li><li>儿童长期重度感染可影响生长发育。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>胆管结石、急性胆管炎、胆源性胰腺炎。</li><li>胆汁性肝硬化、门脉高压。</li><li>胆管细胞癌。</li><li>虫体阻塞胆道引起的梗阻性黄疸。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选粪涂片、Kato-Katz 法或沉淀集卵法查虫卵；虫卵形似芝麻，一端有卵盖，另一端有小突起。</li><li>血嗜酸性粒细胞可升高，重度感染更明显。</li><li>腹部超声可见胆管扩张、管壁增厚、结石，有时可见胆管内虫体回声。</li><li>CT/MRCP 评估胆管狭窄、结石和胆管癌；ERCP 可取石、引流并取活检。</li><li>血清学抗体检测用于辅助诊断和流行病学调查，不能单独确诊。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>有生食淡水鱼虾史，居住或到过流行区。</li><li>粪检发现华支睾吸虫虫卵是确诊依据；影像和内镜发现胆管内虫体可辅助诊断。</li><li>胆管炎、胆管结石患者应常规询问生食史并查虫卵。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>华支睾吸虫病 vs 胆管结石</b>：胆管结石多有反复胆绞痛、黄疸，超声/CT 见结石，粪检虫卵阴性；华支睾吸虫病有生食鱼虾史，虫卵阳性，结石常为胆色素结石且可合并虫体。</li><li><b>华支睾吸虫病 vs 胆管癌</b>：胆管癌以进行性黄疸、消瘦、影像见胆管狭窄/占位为主，CA19-9 可升高；华支睾吸虫病可有虫卵阳性，长期感染本身也是胆管癌危险因素，二者可并存，需病理确诊。</li><li><b>华支睾吸虫病 vs 病毒性肝炎</b>：病毒性肝炎有肝炎接触史、ALT 明显升高、HBV/HCV 标志物阳性；华支睾吸虫病以胆管改变和虫卵为主，嗜酸性粒细胞常升高。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选吡喹酮，按体重分次口服，疗程按感染度决定。</li><li>阿苯达唑可作为替代方案，按体重分次口服。</li><li>治疗后复查粪检虫卵，评估疗效。</li></ul><p class=\"sub\">并发症处理</p><ul><li>急性胆管炎：禁食、补液、抗感染，必要时 ERCP 引流。</li><li>胆管结石/梗阻：ERCP 取石或外科手术。</li><li>胆管癌：多学科评估，争取手术切除，必要时化疗/免疫治疗。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>不生食淡水鱼虾，鱼肉彻底加热；生熟刀板分开。</li><li>粪便无害化处理，不用新鲜粪便施肥；灭螺。</li><li>流行区开展普查普治和健康教育。</li><li>早期轻症治疗后预后良好；晚期肝硬化、胆管癌预后差。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝功能及当地指南调整。华支睾吸虫病诊断以粪检虫卵为核心，胆道梗阻患者应同时处理并发症，不能仅靠驱虫。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "abdominal-pain",
    "weight": 0.8,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "jaundice",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "diarrhea",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "fatigue",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "fever",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "clonorchis-sinensis"
  ],
  "kpIds": [
   "kp-parasitology-ch4-s01-01",
   "kp-parasitology-ch4-s01-02",
   "kp-parasitology-ch4-s01-03",
   "kp-parasitology-ch4-s01-04",
   "kp-parasitology-ch4-s01-05",
   "kp-parasitology-ch4-s01-06",
   "kp-parasitology-ch8-s03-05"
  ],
  "drugs": [
   "drug-151",
   "drug-149"
  ]
 },
 "fasciolopsiasis": {
  "id": "fasciolopsiasis",
  "course": "parasitology",
  "chapter": "第五章 吸虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "儿童",
   "生食水生植物者",
   "农村居民"
  ],
  "en": "Fasciolopsiasis",
  "aliases": [
   "姜片虫病",
   "布氏姜片虫感染"
  ],
  "icd10": "B66.5",
  "name": "姜片虫病",
  "tags": [
   "吸虫",
   "布氏姜片虫",
   "囊蚴经口",
   "水生植物",
   "肠梗阻"
  ],
  "summary": "布氏姜片虫成虫寄生小肠；囊蚴附着在荸荠、菱角等水生植物上，生食后经口感染；轻症腹泻腹痛，重者营养不良、腹水或肠梗阻；粪检虫卵首选，吡喹酮治疗。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>姜片虫病由布氏姜片虫成虫寄生小肠引起。布氏姜片虫是人体最大的吸虫，成虫扁平、肉红色，形似姜片。</p><p>感染与生食水生植物密切相关，儿童感染率较高。多数为轻症，重度感染可出现营养不良、腹水和肠梗阻。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>生食荸荠、菱角、藕、茭白等水生植物，囊蚴附着于植物表面，经口进入人体。</li><li>扁卷螺是唯一中间宿主，粪便污染水体后毛蚴感染螺体。</li><li>饮用被囊蚴污染的生水也可能感染。</li><li>人群普遍易感，可重复感染。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>囊蚴在小肠上段脱囊，尾蚴样童虫附着于十二指肠和空肠黏膜，发育为成虫。成虫吸盘吸附肠壁，造成机械损伤和局部炎症。</p><p>虫体代谢产物可引起毒性反应和过敏反应；大量感染时虫体覆盖肠壁，影响吸收，少数可扭结成团引起肠梗阻。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>小肠黏膜充血、水肿、点状出血和浅表溃疡。</li><li>肠壁嗜酸性粒细胞和淋巴细胞浸润。</li><li>重度感染可见肠腔扩张、虫体团块，甚至肠梗阻。</li><li>长期感染导致蛋白质吸收不良、低蛋白血症和腹水。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>轻型：无症状或仅有上腹隐痛、腹胀、腹泻、食欲减退。</li><li>中型：反复腹痛、腹泻、恶心呕吐、乏力、消瘦。</li><li>重型：重度营养不良、低蛋白血症、水肿、腹水，儿童生长发育迟缓。</li><li>并发肠梗阻时出现阵发性腹痛、呕吐、腹胀、停止排便排气。</li><li>部分患者可有异食癖或嗜酸性粒细胞增多相关表现。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>肠梗阻、肠扭转。</li><li>重度营养不良、低蛋白血症、腹水。</li><li>儿童生长发育迟缓。</li><li>继发肠道感染。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选粪涂片或沉淀集卵法查虫卵；姜片虫卵大，椭圆形，一端有卵盖。</li><li>血嗜酸性粒细胞升高。</li><li>重度感染者可见贫血、低蛋白血症、电解质紊乱。</li><li>腹部影像用于评估肠梗阻；成虫可随粪便排出，帮助确认虫种。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>有生食水生植物史，流行区居住史。</li><li>粪检发现姜片虫虫卵是确诊依据；排出成虫可确诊。</li><li>儿童营养不良、腹水患者应询问生食荸荠、菱角史。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>姜片虫病 vs 其他肠道吸虫感染</b>：其他吸虫虫卵形态、生活史和中间宿主不同，需靠虫卵形态和生食史鉴别。</li><li><b>姜片虫病 vs 肠炎/吸收不良综合征</b>：肠炎多有感染或饮食诱因，粪检虫卵阴性；姜片虫病有生食水生植物史，虫卵阳性，嗜酸性粒细胞升高。</li><li><b>姜片虫性肠梗阻 vs 粘连性肠梗阻</b>：粘连性肠梗阻多有腹部手术史，影像见粘连索带；姜片虫性肠梗阻有生食史、粪检虫卵阳性，腹部可触及虫团。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选吡喹酮，按体重单次或分次口服。</li><li>治疗后复查粪检虫卵；重症或营养不良者同时纠正贫血、低蛋白血症和电解质紊乱。</li></ul><p class=\"sub\">并发症处理</p><ul><li>肠梗阻：禁食、胃肠减压、补液，完全性梗阻或绞窄者手术。</li><li>腹水、低蛋白血症：限盐、利尿、补充白蛋白和营养支持。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>不生食荸荠、菱角、藕、茭白等水生植物；必须生食时彻底洗净、去皮，或煮熟后食用。</li><li>粪便无害化处理，不用新鲜粪便施肥；灭扁卷螺。</li><li>流行区开展健康教育、普查普治。</li><li>轻症治疗后预后良好；重度营养不良和肠梗阻需及时处理。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重和营养状态调整。姜片虫病以粪检虫卵确诊，治疗同时应评估营养不良和肠梗阻。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "abdominal-pain",
    "weight": 0.8,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "diarrhea",
    "weight": 0.7,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "nausea-vomiting",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "edema",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "anorexia",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "fasciolopsis-buski"
  ],
  "kpIds": [
   "kp-parasitology-ch4-s05-01",
   "kp-parasitology-ch4-s05-02",
   "kp-parasitology-ch4-s05-03",
   "kp-parasitology-ch4-s05-04",
   "kp-parasitology-ch8-s03-05"
  ],
  "drugs": [
   "drug-151"
  ]
 },
 "taeniasis": {
  "id": "taeniasis",
  "course": "parasitology",
  "chapter": "第六章 绦虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "生食猪肉/牛肉者",
   "牧区居民",
   "餐饮从业人员"
  ],
  "en": "Taeniasis",
  "aliases": [
   "猪带绦虫病",
   "牛带绦虫病",
   "绦虫感染"
  ],
  "icd10": "B68.9",
  "name": "带绦虫病",
  "tags": [
   "绦虫",
   "链状带绦虫",
   "肥胖带绦虫",
   "囊尾蚴经口",
   "孕节"
  ],
  "summary": "链状带绦虫或肥胖带绦虫成虫寄生小肠；囊尾蚴经口食入含幼虫的猪肉/牛肉；多数症状轻，可见粪便或内裤上的孕节；粪检虫卵/孕节，吡喹酮治疗。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>带绦虫病由链状带绦虫（猪带绦虫）或肥胖带绦虫（牛带绦虫）成虫寄生小肠引起。人是两种绦虫的终宿主；猪和牛分别是中间宿主。</p><p>链状带绦虫的虫卵也可感染人，使人成为中间宿主并发生囊尾蚴病；肥胖带绦虫虫卵一般不感染人。因此两种带绦虫的临床意义不同。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>食入含囊尾蚴的生的或未煮熟的猪肉（链状带绦虫）或牛肉（肥胖带绦虫）。</li><li>链状带绦虫患者可通过粪-口途径误食自身虫卵，发生囊尾蚴病。</li><li>切生肉刀具、砧板污染可造成间接感染。</li><li>牧区、屠宰和餐饮环节卫生条件差时传播风险高。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>囊尾蚴在小肠受胆汁刺激后头节伸出，吸附于小肠黏膜，逐渐长出节片并发育为成虫。成虫以肠内容物为食，机械刺激和代谢产物引起肠道症状。</p><p>链状带绦虫虫卵被吞入后，在小肠孵化出六钩蚴，穿破肠壁进入血流，在皮下、肌肉、眼、脑等组织发育为囊尾蚴，引起囊尾蚴病。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>成虫附着处小肠黏膜轻度充血、水肿和嗜酸性粒细胞浸润。</li><li>虫体较长，可充满肠腔，但一般不引起严重梗阻。</li><li>链状带绦虫虫卵引起的囊尾蚴可见于皮下、肌肉、脑和眼。</li><li>囊尾蚴周围有纤维包膜和炎症反应，脑内可引起占位和脑室梗阻。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>链状带绦虫病（猪带绦虫）：成虫感染，可并发囊尾蚴病。</li><li>肥胖带绦虫病（牛带绦虫）：成虫感染，一般不引起囊尾蚴病。</li><li>无症状带虫者：仅有孕节排出，无自觉症状。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>多数无症状，或仅有脐周隐痛、腹胀、腹泻、食欲异常。</li><li>部分患者体重下降、乏力、恶心。</li><li>粪便或内裤上可见白色、扁平、活动的孕节，是常见就诊原因。</li><li>链状带绦虫患者并发囊尾蚴病时，可出现皮下结节、癫痫、头痛或视力下降。</li><li>少数可并发阑尾炎、肠梗阻。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>囊尾蚴病（仅链状带绦虫虫卵感染）。</li><li>肠梗阻、阑尾炎。</li><li>长期感染导致营养不良、贫血。</li><li>虫体游走引起的胆道/胰管刺激。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选粪检虫卵和孕节；虫卵不能区分两种带绦虫，需靠孕节子宫分支或头节形态定种。</li><li>肛拭或透明胶带法可提高虫卵检出率。</li><li>血嗜酸性粒细胞可轻度升高。</li><li>链状带绦虫患者应查皮下结节、眼底和头颅影像，排除囊尾蚴病。</li><li>血清学用于囊尾蚴病辅助诊断。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>有生食猪肉/牛肉史，粪便或内裤发现孕节。</li><li>粪检虫卵或孕节阳性；孕节子宫分支可定种。</li><li>链状带绦虫患者需评估是否合并囊尾蚴病。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>链状带绦虫 vs 肥胖带绦虫</b>：链状带绦虫头节有小钩、孕节子宫分支每侧 7～13 支，虫卵可感染人；肥胖带绦虫头节无小钩、孕节子宫分支每侧 15～30 支，虫卵一般不感染人。</li><li><b>带绦虫病 vs 其他肠道寄生虫</b>：蛔虫、鞭虫、钩虫虫卵形态不同，且无孕节排出；带绦虫病以孕节和绦虫卵为特征。</li><li><b>带绦虫病 vs 囊尾蚴病</b>：两者可同时存在但概念不同；带绦虫病是成虫感染，囊尾蚴病是虫卵感染后的组织幼虫病。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>首选吡喹酮，按体重单次口服；也可用阿苯达唑替代。</li><li>传统槟榔加南瓜子疗法可用于部分患者，需在医生指导下进行。</li><li>链状带绦虫驱虫时应防止呕吐和反流，避免虫卵逆流入胃引起自身感染；驱虫后复查孕节/虫卵。</li></ul><p class=\"sub\">并发症处理</p><ul><li>并发囊尾蚴病按囊尾蚴病方案治疗，必要时手术。</li><li>肠梗阻、阑尾炎按外科原则处理。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>猪肉、牛肉彻底煮熟，生熟刀板分开；不食生肉。</li><li>加强肉类检疫和屠宰管理。</li><li>粪便无害化处理，治疗带虫者，防止虫卵污染环境。</li><li>链状带绦虫患者及时治疗，避免自身感染和家庭传播。</li><li>单纯成虫感染治疗后预后良好；并发囊尾蚴病者预后取决于部位和程度。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重和肝功能调整。带绦虫病治疗前应尽量明确虫种，链状带绦虫患者必须评估囊尾蚴病。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "abdominal-pain",
    "weight": 0.7,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "diarrhea",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "anorexia",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "nausea-vomiting",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "taenia-solium",
   "taenia-saginata"
  ],
  "kpIds": [
   "kp-parasitology-ch5-s01-01",
   "kp-parasitology-ch5-s01-02",
   "kp-parasitology-ch5-s01-03",
   "kp-parasitology-ch5-s01-04",
   "kp-parasitology-ch5-s01-05",
   "kp-parasitology-ch5-s01-06",
   "kp-parasitology-ch5-s02-01",
   "kp-parasitology-ch5-s02-02",
   "kp-parasitology-ch5-s02-03",
   "kp-parasitology-ch5-s02-04",
   "kp-parasitology-ch8-s03-05"
  ],
  "drugs": [
   "drug-151",
   "drug-149"
  ]
 },
 "cysticercosis": {
  "id": "cysticercosis",
  "course": "parasitology",
  "chapter": "第六章 绦虫",
  "system": "神经系统",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "青壮年",
   "链状带绦虫流行区居民",
   "癫痫患者"
  ],
  "en": "Cysticercosis",
  "aliases": [
   "囊虫病",
   "脑囊尾蚴病",
   "猪囊尾蚴病"
  ],
  "icd10": "B69.9",
  "name": "囊尾蚴病",
  "tags": [
   "绦虫幼虫",
   "链状带绦虫",
   "虫卵经口",
   "癫痫",
   "颅内压增高"
  ],
  "summary": "链状带绦虫虫卵经口感染，六钩蚴入血后在脑、皮下、眼等组织形成囊尾蚴；脑囊尾蚴最常见，可致癫痫和颅内压增高；头颅 MRI/CT 加血清学，阿苯达唑/吡喹酮，眼/脑室型手术。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>囊尾蚴病是链状带绦虫的幼虫（囊尾蚴）寄生于人体组织引起的疾病。人误食链状带绦虫虫卵后成为中间宿主，虫卵在小肠孵化，六钩蚴进入血流并沉积于脑、皮下、肌肉、眼等组织。</p><p>脑囊尾蚴病是最常见和最危险的类型，也是我国继发性癫痫的重要病因之一。肥胖带绦虫不会引起囊尾蚴病。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>误食链状带绦虫虫卵，虫卵污染手、食物、水或蔬菜。</li><li>链状带绦虫患者可通过粪-口途径自身感染，虫卵逆流入胃或经手入口。</li><li>与带绦虫患者密切接触、家庭内传播。</li><li>不食猪肉也可能因虫卵污染而感染，因此不能仅用“吃猪肉”解释。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>虫卵在肠道孵化出六钩蚴，六钩蚴穿破肠壁进入门脉系统，随血流播散至全身。在脑、皮下、肌肉、眼等组织内发育为囊尾蚴。</p><p>囊尾蚴周围形成炎症和纤维包膜；脑内囊尾蚴可引起占位效应、脑室梗阻、蛛网膜炎和癫痫。虫体死亡后释放抗原，炎症反应反而加重。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>囊尾蚴呈圆形/椭圆形囊状，囊内充满囊液，囊壁上有头节。</li><li>周围组织有淋巴细胞、嗜酸性粒细胞和巨噬细胞浸润，后期纤维化。</li><li>脑实质型：囊尾蚴位于脑实质，周围水肿。</li><li>脑室型：囊尾蚴阻塞脑室，引起脑积水。</li><li>蛛网膜下腔型：可引起脑膜炎、蛛网膜炎。</li><li>眼型：囊尾蚴位于玻璃体或视网膜下，可致视力下降。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>脑实质型：最常见，以癫痫、头痛为主。</li><li>脑室型：脑室梗阻、脑积水、颅内压增高。</li><li>蛛网膜下腔型：脑膜炎、颅神经损害。</li><li>眼型：视力下降、葡萄膜炎。</li><li>皮下/肌肉型：皮下结节，常无症状。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>脑实质型：癫痫（最常见）、头痛、恶心呕吐、局灶性神经体征、认知或精神障碍。</li><li>脑室型：阵发性头痛、呕吐、视乳头水肿，体位改变可诱发，严重者脑疝。</li><li>蛛网膜下腔型：头痛、颈强直、脑膜刺激征。</li><li>眼型：视力下降、眼前黑影、葡萄膜炎，眼底可见囊尾蚴。</li><li>皮下/肌肉型：皮下可触及圆形结节，质韧、活动度好。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>癫痫持续状态。</li><li>颅内压增高、脑积水、脑疝。</li><li>视力丧失。</li><li>脑膜炎、蛛网膜炎。</li><li>虫体死亡后的炎症反应加重。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>头颅 MRI 是脑囊尾蚴病的首选影像检查，可见囊内头节、周围水肿和强化；CT 也可显示钙化灶和囊性病变。</li><li>血清学 EITB/ELISA 辅助诊断，脑脊液抗体可协助判断蛛网膜下腔受累。</li><li>皮下结节活检可确诊。</li><li>眼底检查和眼科裂隙灯检查排查眼囊尾蚴。</li><li>脑电图评估癫痫灶；颅内压增高者需监测眼底和意识。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>流行区居住史、癫痫或颅内压增高表现，皮下结节。</li><li>头颅 MRI/CT 见囊性病变、囊内头节或钙化；血清学阳性支持诊断。</li><li>皮下结节活检或眼内查到囊尾蚴可确诊。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>囊尾蚴病 vs 脑肿瘤</b>：脑肿瘤多为进行性占位，增强扫描呈明显强化，周围水肿与占位效应进行性加重，无囊内头节；囊尾蚴病囊内可见点状头节，常多发、散在，血清学阳性。</li><li><b>囊尾蚴病 vs 原发性癫痫</b>：原发性癫痫无明确脑内占位和感染史，MRI 正常；囊尾蚴病有流行区/带绦虫史，MRI 见囊性病灶，血清学阳性。</li><li><b>囊尾蚴病 vs 脑结核瘤/脑脓肿</b>：结核瘤多有结核史、增强呈环形强化；脑脓肿有感染灶和发热；囊尾蚴病以多发小囊、囊内头节为特征。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>阿苯达唑是脑囊尾蚴病首选药物，按体重分次口服，疗程按病情决定。</li><li>吡喹酮可作为替代方案，但颅内压高、脑室型或眼型需谨慎。</li><li>治疗过程中虫体死亡可引起炎症反应，必要时联合糖皮质激素和抗癫痫药。</li></ul><p class=\"sub\">手术与对症</p><ul><li>脑室型、巨大囊尾蚴、颅内压危象或脑积水者需手术/分流。</li><li>眼囊尾蚴应手术取出，避免药物治疗后炎症损伤视力。</li><li>抗癫痫治疗按癫痫类型选择；颅内压增高者脱水、降颅压。</li><li>治疗前必须评估眼底和颅内压，脑室型/眼型优先手术。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>治疗链状带绦虫患者，减少虫卵来源。</li><li>饭前便后洗手，蔬菜水果洗净，不喝生水。</li><li>不生食猪肉，生熟刀板分开；加强肉类检疫。</li><li>流行区开展健康教育、粪便无害化处理。</li><li>早期诊断和治疗预后较好；脑室型、眼型和颅内压危象者预后差。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体用药剂量、疗程按年龄、体重、肝功能、颅内压和病灶部位调整。脑囊尾蚴病治疗必须个体化，眼型/脑室型以手术为主，药物治疗需防炎症反应和脑疝。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "seizure",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "headache",
    "weight": 0.7,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "nausea-vomiting",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "consciousness-disorder",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "blurred-vision",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "local-swelling",
    "weight": 0.3,
    "freq": "常见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "taenia-solium"
  ],
  "kpIds": [
   "kp-parasitology-ch5-s01-03",
   "kp-parasitology-ch5-s01-04",
   "kp-parasitology-ch5-s01-05",
   "kp-parasitology-ch5-s01-06",
   "kp-parasitology-ch8-s01-03",
   "kp-parasitology-ch8-s02-03"
  ],
  "drugs": [
   "drug-149",
   "drug-151"
  ]
 },
 "echinococcosis": {
  "id": "echinococcosis",
  "course": "parasitology",
  "chapter": "第六章 绦虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "牧区居民",
   "犬接触者",
   "屠宰/皮毛加工者"
  ],
  "en": "Echinococcosis",
  "aliases": [
   "棘球蚴病",
   "囊型棘球蚴病",
   "泡型棘球蚴病",
   "包虫病"
  ],
  "icd10": "B67.9",
  "name": "棘球蚴病（囊型 + 泡型）",
  "tags": [
   "绦虫幼虫",
   "细粒棘球绦虫",
   "多房棘球绦虫",
   "虫卵经口",
   "禁穿刺"
  ],
  "summary": "细粒棘球绦虫或多房棘球绦虫幼虫在肝、肺等形成囊肿；虫卵经口感染，犬/狐为终宿主，人是偶然中间宿主；超声/CT 加血清学，禁穿刺；阿苯达唑联合手术/PAIR。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>棘球蚴病由细粒棘球绦虫或多房棘球绦虫的幼虫寄生于人体组织引起，又称包虫病。囊型棘球蚴病由细粒棘球绦虫引起，泡型棘球蚴病由多房棘球绦虫引起。</p><p>犬、狐等是终宿主，羊、牛、鼠等是中间宿主，人是偶然中间宿主。牧区、犬接触者和皮毛加工者风险较高。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>误食细粒棘球绦虫或多房棘球绦虫虫卵，虫卵来自犬/狐粪便污染的食物、水、手或皮毛。</li><li>牧区犬只散养、犬粪污染草场和饮水是重要传播因素。</li><li>屠宰、皮毛加工、剪毛等接触犬或污染物后不洗手可感染。</li><li>人不是正常中间宿主，不参与虫体自然生活史。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>虫卵在小肠孵化出六钩蚴，六钩蚴穿破肠壁进入门脉系统，多数停留在肝脏，部分进入肺、脑、骨等组织，逐渐发育为棘球蚴。</p><p>囊型棘球蚴呈膨胀性生长，形成囊壁和囊液，压迫周围组织；泡型棘球蚴呈浸润性、海绵状生长，破坏肝组织，类似肝癌。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>囊型棘球蚴：囊壁由角质层和生发层组成，囊液清亮，可含子囊和头节。</li><li>囊周围有纤维包膜和炎症反应，可钙化。</li><li>泡型棘球蚴：由无数微囊组成，浸润肝组织，伴纤维化和坏死。</li><li>囊肿可位于肝、肺、脑、骨、肾等，肝最常见。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>囊型棘球蚴病（细粒棘球绦虫）：肝、肺多见，囊性占位。</li><li>泡型棘球蚴病（多房棘球绦虫）：几乎均累及肝，浸润性生长。</li><li>按部位分：肝、肺、脑、骨、肾等。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>早期多无症状，囊肿增大后出现局部压迫症状。</li><li>肝棘球蚴：右上腹包块、肝区隐痛、腹胀，压迫胆道可黄疸。</li><li>肺棘球蚴：咳嗽、胸痛、咯血，囊肿破裂可咳出囊液/囊膜。</li><li>脑棘球蚴：头痛、癫痫、局灶体征、颅内压增高。</li><li>泡型棘球蚴：肝区痛、消瘦、黄疸、门脉高压，临床表现类似肝癌。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>囊肿破裂：过敏性休克、囊液播散、继发感染。</li><li>胆道梗阻、胆管炎。</li><li>门脉高压、食管静脉曲张出血（泡型）。</li><li>肺囊肿破裂、咯血、胸腔感染。</li><li>脑囊肿引起癫痫、脑疝。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>腹部超声是肝棘球蚴病的首选筛查和分型方法，可见囊性病灶、子囊、钙化。</li><li>CT/MRI 评估囊肿范围、毗邻关系和脑/骨受累。</li><li>胸部 X 线/CT 用于肺棘球蚴。</li><li>血清学（ELISA/免疫印迹）辅助诊断和随访。</li><li><b>禁穿刺</b>：穿刺可导致囊液外溢、过敏性休克和播散，囊型棘球蚴病严禁以诊断为目的穿刺。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>牧区居住、犬接触史，肝/肺囊性占位。</li><li>超声/CT 见典型囊性病灶、子囊或钙化；血清学阳性支持诊断。</li><li>泡型棘球蚴需结合影像、血清学和病理。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>棘球蚴病 vs 肝囊肿</b>：单纯肝囊肿壁薄、无子囊、无钙化，血清学阴性；棘球蚴病可有子囊、囊壁钙化、“囊中囊”，血清学阳性。</li><li><b>棘球蚴病 vs 肝血管瘤</b>：肝血管瘤增强扫描呈周边结节状强化、逐渐填充，无囊液和子囊；棘球蚴病为囊性、无强化囊内容物。</li><li><b>棘球蚴病 vs 肝癌</b>：肝癌多有肝炎/肝硬化背景，AFP 升高，增强扫描快进快出；泡型棘球蚴病可似肝癌，需血清学和病理鉴别。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>阿苯达唑是棘球蚴病的基础药物，用于术前术后、不能手术或复发者，需较长疗程。</li><li>治疗期间监测肝功能、血常规和影像变化。</li></ul><p class=\"sub\">手术与介入</p><ul><li>囊型肝棘球蚴：手术切除或 PAIR（穿刺-抽液-注入-再抽吸），PAIR 需严格选择病例并预防过敏/播散。</li><li>肺棘球蚴：手术切除。</li><li>泡型棘球蚴：争取根治性肝切除，晚期考虑肝移植；不能手术者长期阿苯达唑。</li><li>破裂/感染/胆道梗阻者需急诊处理。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>犬定期驱虫，犬粪无害化处理；不让犬接触屠宰废弃物。</li><li>牧区饮水卫生，饭前洗手，不玩犬粪污染土壤。</li><li>屠宰、皮毛加工人员做好防护和卫生。</li><li>囊型早期治疗预后较好；泡型发现晚、浸润广，预后较差。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国棘球蚴病防治规范；具体用药剂量、疗程按体重、肝功能、囊肿部位和手术方案调整。囊型棘球蚴病诊断禁用穿刺，治疗决策需多学科评估。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "abdominal-pain",
    "weight": 0.7,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "local-swelling",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "jaundice",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "cough",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "hemoptysis",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "echinococcus-granulosus",
   "echinococcus-multilocularis"
  ],
  "kpIds": [
   "kp-parasitology-ch5-s03-01",
   "kp-parasitology-ch5-s03-02",
   "kp-parasitology-ch5-s03-03",
   "kp-parasitology-ch5-s03-04",
   "kp-parasitology-ch5-s03-05",
   "kp-parasitology-ch5-s04-01",
   "kp-parasitology-ch5-s04-02",
   "kp-parasitology-ch5-s04-03",
   "kp-parasitology-ch8-s02-03",
   "kp-parasitology-ch8-s03-06"
  ],
  "drugs": [
   "drug-149"
  ]
 },
 "sparganosis": {
  "id": "sparganosis",
  "course": "parasitology",
  "chapter": "第六章 绦虫",
  "system": "传染病",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "生食蛙/蛇者",
   "饮用生水者",
   "眼/皮下结节患者"
  ],
  "en": "Sparganosis",
  "aliases": [
   "裂头蚴病",
   "曼氏迭宫绦虫蚴病"
  ],
  "icd10": "B70.0",
  "name": "裂头蚴病",
  "tags": [
   "绦虫幼虫",
   "曼氏迭宫绦虫",
   "裂头蚴",
   "蛙蛇",
   "游走性结节"
  ],
  "summary": "曼氏迭宫绦虫裂头蚴寄生于皮下、眼、脑等组织；经口食生蛙蛇、敷生蛙肉或饮含剑水蚤生水感染；表现为游走性皮下结节、眼炎或脑损害；活检/手术取虫确诊，手术取出为首选。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>裂头蚴病由曼氏迭宫绦虫的幼虫（裂头蚴）寄生于人体组织引起。成虫寄生于犬、猫等终宿主小肠，蛙、蛇等为转续宿主，人因误食或接触而成为偶然宿主。</p><p>裂头蚴可在皮下、眼、脑等组织游走，形成结节和炎症，临床表现取决于寄生部位。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>生食或半生食蛙、蛇等含裂头蚴的肉类。</li><li>用生蛙肉敷贴伤口、眼或皮肤溃疡，裂头蚴经伤口侵入。</li><li>饮用含剑水蚤的生水，剑水蚤携带原尾蚴。</li><li>切生蛙肉的工具污染、手接触后不洗手也可造成感染。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>裂头蚴经口或皮肤进入人体后，穿透组织并游走，形成隧道和嗜酸性肉芽肿。虫体在皮下、眼、脑等部位停留，引起局部炎症和压迫。</p><p>眼内裂头蚴可导致葡萄膜炎、视网膜损害；脑内裂头蚴可引起癫痫、偏瘫和颅内压增高。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>皮下结节：嗜酸性粒细胞、淋巴细胞和巨噬细胞浸润，形成肉芽肿和纤维囊。</li><li>虫体周围可见隧道和出血。</li><li>眼内：葡萄膜炎、视网膜水肿、玻璃体混浊。</li><li>脑内：局灶性炎症、肉芽肿、脑水肿。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>皮下裂头蚴：游走性皮下结节，大小不等，局部瘙痒或疼痛，结节可移动。</li><li>眼裂头蚴：眼睑红肿、眼球突出、结膜充血、视力下降，严重者失明。</li><li>脑裂头蚴：头痛、癫痫、偏瘫、意识障碍、颅内压增高。</li><li>口腔/颊部：局部肿块、疼痛。</li><li>多数患者有生食蛙蛇或敷生蛙肉史。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>视力下降或失明。</li><li>癫痫、偏瘫、颅内压增高。</li><li>继发细菌感染。</li><li>结节破溃、局部瘢痕。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>活检或手术取出虫体是确诊依据，虫体白色、带状，可见头节。</li><li>超声/CT/MRI 显示皮下、眼或脑内结节/隧道，辅助定位。</li><li>血清学抗体检测辅助诊断，但特异性有限。</li><li>眼科裂隙灯、眼底检查评估眼内受累。</li><li>脑部 MRI 评估脑裂头蚴。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>生食蛙蛇、敷生蛙肉或饮生水史。</li><li>游走性皮下结节、眼炎或脑部局灶症状。</li><li>活检/手术取虫确诊；影像和血清学辅助。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>裂头蚴病 vs 皮下脂肪瘤</b>：脂肪瘤质地柔软、边界清楚、不游走，超声为脂肪回声；裂头蚴病结节可游走、伴瘙痒/疼痛，有生食蛙蛇或敷蛙肉史，活检见虫体。</li><li><b>裂头蚴病 vs 眼肿瘤/葡萄膜炎</b>：眼肿瘤多有占位和影像特征；裂头蚴病有接触史，眼内可见虫体，抗炎治疗无效。</li><li><b>裂头蚴病 vs 脑肿瘤/脑囊尾蚴病</b>：脑肿瘤进行性占位；脑囊尾蚴有囊内头节和血清学；裂头蚴病有生食蛙蛇史，MRI 见隧道/结节，确诊靠取虫。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原与手术</p><ul><li>手术取出裂头蚴是首选治疗，皮下、眼、脑病灶均应尽量完整取出。</li><li>吡喹酮对部分病例有辅助作用，但疗效不确定，不能替代手术。</li><li>眼内裂头蚴需眼科手术；脑内病灶需神经外科评估。</li></ul><p class=\"sub\">对症</p><ul><li>抗炎、降颅压、抗癫痫。</li><li>继发感染者抗感染治疗。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>不生食蛙、蛇肉，肉类彻底煮熟。</li><li>不用生蛙肉敷贴伤口、眼或皮肤。</li><li>不饮生水，避免吞入剑水蚤。</li><li>犬、猫管理，减少终宿主传播。</li><li>早期手术取出预后良好；眼/脑受累者可能遗留视力或神经损害。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国寄生虫病防治规范；具体治疗方案按部位、病灶大小和神经/眼科评估决定。裂头蚴病以手术取虫为核心，药物治疗仅为辅助。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "local-swelling",
    "weight": 0.8,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "pruritus",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "headache",
    "weight": 0.5,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "seizure",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "blurred-vision",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "spirometra-mansoni"
  ],
  "kpIds": [
   "kp-parasitology-ch5-s06-01",
   "kp-parasitology-ch5-s06-02",
   "kp-parasitology-ch5-s06-03",
   "kp-parasitology-ch8-s03-05"
  ],
  "drugs": [
   "drug-151"
  ]
 },
 "primary-amebic-meningoencephalitis": {
  "id": "primary-amebic-meningoencephalitis",
  "course": "parasitology",
  "chapter": "第二章 医学原虫概论与叶足虫",
  "system": "神经系统",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "儿童和青少年",
   "淡水游泳/潜水者",
   "洗鼻者"
  ],
  "en": "Primary amebic meningoencephalitis",
  "aliases": [
   "原发性阿米巴脑膜脑炎",
   "PAM",
   "耐格里阿米巴脑炎"
  ],
  "icd10": "B60.2",
  "name": "原发性阿米巴脑膜脑炎（PAM）",
  "tags": [
   "自由生活阿米巴",
   "福氏耐格里阿米巴",
   "淡水入鼻",
   "急性脑膜脑炎",
   "高致死率"
  ],
  "summary": "福氏耐格里阿米巴经鼻腔吸入，沿嗅神经侵入脑，引起急性出血坏死性脑膜脑炎；有淡水游泳/洗鼻史，脑脊液涂片/分子检测；两性霉素 B 为核心，预后极差。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>原发性阿米巴脑膜脑炎（PAM）由福氏耐格里阿米巴引起，是一种急性、暴发性中枢神经系统感染。阿米巴生活在温暖淡水、温泉和潮湿土壤中。</p><p>病原体经鼻腔进入，沿嗅神经上行至脑，引起脑膜和脑实质的出血坏死性炎症。病程进展快，病死率极高。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>在温暖淡水湖泊、河流、温泉中游泳、潜水或跳水，水进入鼻腔。</li><li>用受污染的淡水洗鼻、冲洗鼻腔。</li><li>儿童青少年在浅水区玩耍、搅动水底沉积物时风险较高。</li><li>人不会通过人与人接触传播。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>阿米巴滋养体随水进入鼻腔，附着于鼻黏膜，沿嗅神经上皮和嗅神经束进入颅内。虫体在脑内增殖，释放蛋白酶和炎症介质，引起脑膜、脑实质出血、坏死和水肿。</p><p>炎症和颅内压迅速升高，导致意识障碍、癫痫和脑疝。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>脑膜充血、出血、坏死，脑实质大片出血和水肿。</li><li>嗅神经和嗅球周围炎症明显。</li><li>脑脊液呈血性，中性粒细胞和单核细胞增多。</li><li>可见阿米巴滋养体，包囊一般不形成。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>潜伏期短，通常 1～7 天。</li><li>早期：发热、头痛、恶心呕吐、嗅觉异常、鼻塞。</li><li>进展期：颈强直、意识障碍、癫痫、偏瘫、颅内压增高。</li><li>快速进展至昏迷、脑疝，常在数日内死亡。</li><li>有淡水游泳/洗鼻史是重要线索。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>脑疝。</li><li>癫痫持续状态。</li><li>多器官衰竭。</li><li>死亡。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>脑脊液检查：压力升高、血性/脓性，蛋白升高、糖正常或降低；涂片可找阿米巴滋养体。</li><li>脑脊液培养、PCR/分子检测可确诊。</li><li>头颅 CT/MRI 显示脑水肿、出血、坏死，但无特异性。</li><li>血常规白细胞升高，嗜酸性粒细胞一般不升高。</li><li>需与细菌性/病毒性脑膜炎鉴别，脑脊液病原学是关键。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>近期淡水游泳、潜水或洗鼻史。</li><li>急性发热、头痛、呕吐、颈强直、意识障碍。</li><li>脑脊液涂片/培养/PCR 找到福氏耐格里阿米巴。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>PAM vs 细菌性脑膜炎</b>：细菌性脑膜炎有高热、脑膜刺激征，脑脊液中性粒细胞升高、革兰染色/培养阳性；PAM 有淡水接触史，脑脊液可血性，涂片见阿米巴。</li><li><b>PAM vs 病毒性脑炎</b>：病毒性脑炎多有季节性和前驱症状，CSF 以淋巴细胞为主，PCR 阳性；PAM 进展更快，有淡水入鼻史。</li><li><b>PAM vs 脑脓肿/脑出血</b>：影像和病史不同，PAM 以脑膜脑炎和 CSF 病原体为特征。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>两性霉素 B（首选脂质体制剂）是核心药物，需尽早、足量使用。</li><li>可联合米替福新、氟康唑、阿奇霉素等，但证据有限。</li><li>治疗需在重症监护下进行，监测肾功能和电解质。</li></ul><p class=\"sub\">支持治疗</p><ul><li>降颅压、抗癫痫、维持气道和循环。</li><li>纠正电解质紊乱，必要时机械通气。</li><li>预后极差，早期识别和快速用药是关键。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>避免在温暖淡水、温泉中游泳/潜水，尤其在高温季节。</li><li>游泳时使用鼻夹，避免水进入鼻腔。</li><li>洗鼻使用无菌水或煮沸冷却的水，不用生水。</li><li>不要搅动浅水区沉积物。</li><li>PAM 病死率极高，幸存者常遗留神经损害。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及国际 PAM 诊疗经验；具体用药方案按当地可及性和重症监护条件决定。PAM 早期表现类似普通脑膜炎，淡水接触史是重要提示，脑脊液病原学检查应尽快进行。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "fever",
    "weight": 0.8,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "headache",
    "weight": 0.8,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "nausea-vomiting",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "seizure",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "consciousness-disorder",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "naegleria-fowleri"
  ],
  "kpIds": [
   "kp-parasitology-ch1-s04-01",
   "kp-parasitology-ch1-s04-02",
   "kp-parasitology-ch1-s04-03",
   "kp-parasitology-ch1-s04-04",
   "kp-parasitology-ch8-s01-05"
  ],
  "drugs": []
 },
 "giardiasis": {
  "id": "giardiasis",
  "course": "parasitology",
  "chapter": "第三章 鞭毛虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "旅行者",
   "儿童",
   "免疫低下者",
   "水源暴露者"
  ],
  "en": "Giardiasis",
  "aliases": [
   "贾第虫病",
   "蓝氏贾第鞭毛虫感染",
   "旅行者腹泻"
  ],
  "icd10": "A07.1",
  "name": "贾第虫病",
  "tags": [
   "鞭毛虫",
   "蓝氏贾第鞭毛虫",
   "包囊经口",
   "脂肪泻",
   "水源性"
  ],
  "summary": "蓝氏贾第鞭毛虫包囊经口感染，滋养体吸附十二指肠和空肠；急性水样腹泻、脂肪泻、腹胀，慢性可吸收不良；粪检包囊/抗原首选，甲硝唑、替硝唑或巴龙霉素。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>贾第虫病由蓝氏贾第鞭毛虫寄生于小肠（主要在十二指肠和空肠）引起。包囊对外界抵抗力强，经污染的水和食物传播。</p><p>临床表现从无症状带虫到急性水样腹泻、脂肪泻和慢性吸收不良不等，是旅行者腹泻的重要病因之一。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>食入被包囊污染的水或食物，包囊经口感染。</li><li>饮用未处理的溪水、井水，或游泳池/供水系统污染。</li><li>人与人接触、粪-口传播，儿童集体机构易暴发。</li><li>免疫功能低下者感染后更易慢性化。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>包囊在十二指肠脱囊，释放滋养体。滋养体以吸盘吸附于小肠上皮微绒毛，覆盖肠壁，造成机械性屏障和微绒毛损伤。</p><p>虫体影响脂肪和脂溶性维生素吸收，导致脂肪泻、体重下降；炎症和肠蠕动改变引起腹胀、腹泻。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>小肠黏膜充血、水肿，微绒毛萎缩和杯状细胞增生。</li><li>固有层淋巴细胞和浆细胞浸润。</li><li>肠腔内有滋养体附着，少数可侵入胆道。</li><li>慢性感染导致吸收不良和体重下降。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>急性：水样腹泻、腹胀、恶心、腹痛、低热，持续数天至数周。</li><li>典型脂肪泻：大便恶臭、油腻、漂浮，伴体重下降。</li><li>慢性：间歇性腹泻、腹胀、食欲减退、疲劳、儿童生长迟缓。</li><li>部分患者无症状，仅粪检发现包囊。</li><li>免疫低下者病程迁延，可反复感染。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>吸收不良、脂溶性维生素缺乏。</li><li>体重下降、儿童生长发育迟缓。</li><li>慢性疲劳。</li><li>罕见胆道感染、胰腺炎。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选粪检包囊或抗原检测；包囊呈椭圆形，四核；滋养体梨形、双核、有鞭毛。</li><li>多次粪检可提高阳性率；抗原检测（ELISA/免疫层析）敏感性和特异性较高。</li><li>十二指肠引流/小肠活检可用于疑难病例。</li><li>PCR/分子检测用于暴发调查。</li><li>血常规和营养指标评估吸收不良。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>旅行、饮水史或集体机构暴发。</li><li>水样腹泻、脂肪泻、腹胀，粪检包囊/抗原阳性。</li><li>多次粪检阴性但高度怀疑时，可做抗原/PCR 或十二指肠引流。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>贾第虫病 vs 肠阿米巴病</b>：肠阿米巴病多有黏液血便、果酱样便，粪检见溶组织内阿米巴滋养体/包囊；贾第虫病以水样腹泻、脂肪泻、腹胀为主，包囊四核。</li><li><b>贾第虫病 vs 细菌性/病毒性肠炎</b>：细菌性肠炎多有发热、脓血便、培养阳性；病毒性肠炎自限；贾第虫病病程较长，脂肪泻和腹胀突出。</li><li><b>贾第虫病 vs 乳糖不耐受/吸收不良</b>：乳糖不耐受与进食乳制品相关，停乳后改善；贾第虫病粪检抗原/包囊阳性。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>甲硝唑是常用首选，按体重分次口服。</li><li>替硝唑疗程较短，可作为替代。</li><li>巴龙霉素可用于孕妇或甲硝唑不耐受者。</li><li>治疗后复查粪检/抗原，确认清除。</li></ul><p class=\"sub\">支持治疗</p><ul><li>补液、纠正电解质紊乱。</li><li>吸收不良者补充营养和脂溶性维生素。</li><li>免疫功能低下者需治疗基础病。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>饮用安全水，野外水需过滤/煮沸。</li><li>饭前便后洗手，食品卫生。</li><li>集体机构加强水源和粪便管理。</li><li>及时治疗患者和带虫者。</li><li>多数患者治疗后预后良好；免疫低下者易复发。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国感染性腹泻诊治规范；具体用药剂量、疗程按年龄、体重、妊娠状态和肝肾功能调整。贾第虫病诊断以粪检包囊/抗原为核心，治疗同时应评估吸收不良。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "diarrhea",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "abdominal-pain",
    "weight": 0.6,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "bloating",
    "weight": 0.6,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "nausea-vomiting",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "fatigue",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "giardia-lamblia"
  ],
  "kpIds": [
   "kp-parasitology-ch2-s01-01",
   "kp-parasitology-ch2-s01-02",
   "kp-parasitology-ch2-s01-03",
   "kp-parasitology-ch2-s01-04",
   "kp-parasitology-ch2-s01-05",
   "kp-parasitology-ch2-s01-06",
   "kp-parasitology-ch8-s03-02"
  ],
  "drugs": [
   "drug-7",
   "drug-157",
   "drug-156"
  ]
 },
 "trichomoniasis": {
  "id": "trichomoniasis",
  "course": "parasitology",
  "chapter": "第三章 鞭毛虫",
  "system": "生殖系统",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "性活跃人群",
   "女性",
   "多性伴者"
  ],
  "en": "Trichomoniasis",
  "aliases": [
   "滴虫病",
   "阴道毛滴虫病",
   "毛滴虫感染"
  ],
  "icd10": "A59.0",
  "name": "滴虫病",
  "tags": [
   "鞭毛虫",
   "阴道毛滴虫",
   "性传播",
   "泡沫状白带",
   "伴侣同治"
  ],
  "summary": "阴道毛滴虫主要经性接触传播；女性表现为阴道炎、黄绿色泡沫状白带和外阴瘙痒，男性多无症状或尿道炎；阴道分泌物湿片/NAAT，甲硝唑或替硝唑，性伴侣同治。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>滴虫病由阴道毛滴虫寄生于泌尿生殖道引起，是常见的性传播感染之一。女性主要累及阴道、尿道和宫颈，男性主要累及尿道、前列腺。</p><p>感染后部分患者无症状，但可长期携带并传播，因此性伴侣同治是治疗成功的关键。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>性接触传播是主要途径，包括阴道性交、肛交和口交。</li><li>间接接触被污染的浴巾、内衣、泳池、坐便器也可传播，但较少见。</li><li>多性伴、无保护性行为增加风险。</li><li>男性感染者常无症状，是重要传染源。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>阴道毛滴虫黏附于阴道和尿道黏膜上皮，释放蛋白酶和炎症介质，引起黏膜充血、水肿和点状出血。虫体消耗糖原、改变阴道 pH，破坏乳酸杆菌主导的酸性环境。</p><p>炎症使阴道分泌物增多，典型呈黄绿色、泡沫状、有臭味；合并细菌感染时症状加重。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>阴道黏膜充血、水肿，点状出血，可见“草莓样”宫颈。</li><li>阴道分泌物增多，pH 升高。</li><li>尿道、膀胱黏膜炎症。</li><li>男性尿道炎、前列腺炎，少数附睾炎。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>女性：黄绿色泡沫状白带、外阴瘙痒、灼痛、性交痛、尿频尿痛。</li><li>妇科检查可见阴道黏膜充血、点状出血，宫颈充血。</li><li>男性：多数无症状，或尿道刺痛、尿道分泌物、尿频。</li><li>部分患者无症状，仅在筛查时发现。</li><li>症状常在月经后加重。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>合并其他性传播感染的风险增加。</li><li>盆腔炎、输卵管炎（较少见）。</li><li>妊娠期感染与早产、低出生体重相关。</li><li>男性附睾炎、前列腺炎。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>阴道分泌物湿片镜检找滋养体是传统首选，可见梨形、有鞭毛、运动活泼的虫体。</li><li>核酸扩增检测（NAAT）敏感性和特异性最高，适用于无症状/男性/疑难病例。</li><li>阴道分泌物 pH 常升高，胺试验可阴性。</li><li>男性取尿道拭子/尿液/精液检测。</li><li>同时筛查其他性传播感染。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>性活跃人群，黄绿色泡沫状白带、外阴瘙痒、尿痛。</li><li>阴道分泌物湿片/NAAT 找到阴道毛滴虫。</li><li>性伴侣应同时检查，避免再感染。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>滴虫病 vs 细菌性阴道病</b>：细菌性阴道病白带灰白、稀薄、鱼腥味，胺试验阳性，湿片见线索细胞；滴虫病白带黄绿、泡沫状，湿片见运动滋养体。</li><li><b>滴虫病 vs 外阴阴道念珠菌病</b>：念珠菌病白带豆腐渣样、瘙痒剧烈，真菌镜检/培养阳性；滴虫病白带泡沫状、pH 升高，见滴虫。</li><li><b>滴虫病 vs 淋菌性尿道炎</b>：淋菌感染有脓性分泌物，淋球菌培养/NAAT 阳性；滴虫病以泡沫状白带和湿片虫体为特征，二者可合并。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>甲硝唑是首选，按方案单次或分次口服；替硝唑可作为替代。</li><li>性伴侣必须同时治疗，治疗期间避免无保护性行为。</li><li>孕妇首选甲硝唑，需在医生指导下使用。</li><li>治疗失败时排除再感染、耐药和药物依从性问题，可换用替硝唑或延长疗程。</li></ul><p class=\"sub\">对症</p><ul><li>避免阴道冲洗，保持外阴清洁。</li><li>合并其他性传播感染时同时治疗。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>安全性行为，正确使用安全套。</li><li>性伴侣同治，治疗期间避免性接触。</li><li>不共用浴巾、内衣，注意公共卫生。</li><li>高危人群定期筛查。</li><li>规范治疗后预后良好；再感染常见，需复查。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国性传播感染诊疗规范；具体用药剂量、疗程按性别、妊娠状态和肝肾功能调整。滴虫病治疗必须强调性伴侣同治和复查。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "pruritus",
    "weight": 0.8,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "urinary-frequency",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "difficulty-urinating",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "vaginal-bleeding",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "rash",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "trichomonas-vaginalis"
  ],
  "kpIds": [
   "kp-parasitology-ch2-s02-01",
   "kp-parasitology-ch2-s02-02",
   "kp-parasitology-ch2-s02-03",
   "kp-parasitology-ch2-s02-04",
   "kp-parasitology-ch2-s02-05",
   "kp-parasitology-ch8-s03-02"
  ],
  "drugs": [
   "drug-7",
   "drug-157"
  ]
 },
 "visceral-leishmaniasis": {
  "id": "visceral-leishmaniasis",
  "course": "parasitology",
  "chapter": "第三章 鞭毛虫",
  "system": "传染病",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "疫区儿童",
   "免疫低下者",
   "白蛉暴露者"
  ],
  "en": "Visceral leishmaniasis",
  "aliases": [
   "黑热病",
   "内脏利什曼病",
   "Kala-azar"
  ],
  "icd10": "B55.0",
  "name": "黑热病（内脏利什曼病）",
  "tags": [
   "鞭毛虫",
   "杜氏利什曼原虫",
   "白蛉",
   "巨噬细胞内",
   "全血细胞减少"
  ],
  "summary": "杜氏利什曼原虫经白蛉叮咬传播，在巨噬细胞内繁殖；长期发热、脾大、全血细胞减少、消瘦和皮肤黑变；骨髓穿刺找无鞭毛体首选，脂质体两性霉素 B 为核心治疗。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>黑热病由杜氏利什曼原虫引起，是内脏利什曼病的典型形式。原虫经白蛉叮咬进入人体，在巨噬细胞内繁殖，累及脾、肝、骨髓和淋巴结。</p><p>临床以长期不规则发热、脾脏进行性肿大、全血细胞减少、消瘦和皮肤色素沉着为特征。我国部分地区曾有流行，目前主要为输入性病例。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>白蛉叮咬传播：雌性白蛉吸血时注入前鞭毛体。</li><li>输血、母婴传播和针具共用少见但可能。</li><li>疫区居住、野外露宿、白蛉暴露增加风险。</li><li>免疫功能低下者更易发病。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>前鞭毛体随白蛉叮咬进入皮肤，被巨噬细胞吞噬后转为无鞭毛体，在巨噬细胞内繁殖并播散至脾、肝、骨髓、淋巴结。</p><p>巨噬细胞功能受损，网状内皮系统增生，脾脏明显肿大；骨髓造血受抑制，出现贫血、白细胞减少和血小板减少；免疫复合物和球蛋白升高导致高球蛋白血症。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>脾脏显著肿大，脾窦扩张，巨噬细胞增生并充满无鞭毛体。</li><li>肝脏轻度至中度肿大，库普弗细胞增生。</li><li>骨髓增生活跃或受抑制，可见无鞭毛体。</li><li>淋巴结肿大，皮肤可有色素沉着。</li><li>晚期可出现肝硬化、腹水和出血。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>长期不规则发热，可呈双峰热，伴盗汗、乏力。</li><li>脾脏进行性肿大，可达脐下甚至盆腔；肝脏轻中度肿大。</li><li>贫血、面色苍白、心悸、乏力；白细胞减少易感染；血小板减少可出血。</li><li>消瘦、食欲减退、皮肤色素沉着（黑热病名称来源）。</li><li>儿童可生长发育迟缓；晚期出现腹水、黄疸、出血。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>继发细菌感染（肺炎、败血症、结核）。</li><li>出血（鼻出血、牙龈出血、消化道出血）。</li><li>严重贫血、心力衰竭。</li><li>肝硬化、腹水。</li><li>免疫缺陷相关并发症。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选骨髓穿刺涂片找无鞭毛体；也可取脾、淋巴结穿刺，但风险较高。</li><li>rk39 快速诊断试验可用于筛查和辅助诊断。</li><li>血常规示全血细胞减少，贫血、白细胞减少、血小板减少。</li><li>血清球蛋白升高，白/球比例倒置。</li><li>肝功能、肾功能、凝血功能评估；PCR 用于疑难病例。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>疫区居住/旅行史，长期发热、脾大、全血细胞减少。</li><li>骨髓穿刺找到无鞭毛体是确诊依据；rk39 阳性支持诊断。</li><li>排除其他引起脾大和全血细胞减少的疾病。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>黑热病 vs 白血病</b>：白血病可有发热、贫血、出血，骨髓涂片见白血病细胞，无无鞭毛体；黑热病骨髓见无鞭毛体，rk39 阳性，脾大更突出。</li><li><b>黑热病 vs 再生障碍性贫血</b>：再障表现为全血细胞减少、骨髓造血细胞减少，无脾大和发热；黑热病有脾大、发热、高球蛋白血症，骨髓找到原虫。</li><li><b>黑热病 vs 疟疾/伤寒</b>：疟疾有周期性寒战高热、血膜查疟原虫；伤寒有相对缓脉、血培养阳性；黑热病以长期发热、巨脾、全血细胞减少为特征。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>脂质体两性霉素 B 是首选，疗效好、毒性较低。</li><li>米替福新可作为替代/联合用药。</li><li>五价锑剂在部分资源有限地区仍使用，但毒性较大。</li><li>治疗期间监测肾功能、电解质和血常规。</li></ul><p class=\"sub\">支持治疗</p><ul><li>纠正贫血、输注红细胞/血小板。</li><li>治疗继发感染，营养支持。</li><li>脾极大或脾功能亢进者评估脾切除。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>防蛉叮咬，使用蚊帐、驱虫剂，改善居住环境。</li><li>疫区筛查和治疗患者，控制传染源。</li><li>输血筛查，避免共用针具。</li><li>免疫低下者加强防护。</li><li>早期规范治疗预后较好；晚期或合并感染预后差。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及 WHO 利什曼病诊疗指南；具体用药方案按当地药物可及性、患者年龄和肾功能决定。黑热病诊断以骨髓穿刺病原学为核心，rk39 可用于辅助。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "fever",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.7,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "fatigue",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "abdominal-pain",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "jaundice",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "hematemesis-melena",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "leishmania-donovani"
  ],
  "kpIds": [
   "kp-parasitology-ch2-s03-01",
   "kp-parasitology-ch2-s03-02",
   "kp-parasitology-ch2-s03-03",
   "kp-parasitology-ch2-s03-04",
   "kp-parasitology-ch2-s03-05",
   "kp-parasitology-ch2-s03-06",
   "kp-parasitology-ch8-s01-05"
  ],
  "drugs": []
 },
 "toxoplasmosis": {
  "id": "toxoplasmosis",
  "course": "parasitology",
  "chapter": "第四章 孢子虫",
  "system": "传染病",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "孕妇",
   "免疫低下者",
   "养猫者",
   "生食肉类者"
  ],
  "en": "Toxoplasmosis",
  "aliases": [
   "弓形虫病",
   "刚地弓形虫感染",
   "弓形体病"
  ],
  "icd10": "B58.9",
  "name": "弓形虫病",
  "tags": [
   "孢子虫",
   "刚地弓形虫",
   "猫终宿主",
   "包囊/卵囊经口",
   "先天性感染"
  ],
  "summary": "刚地弓形虫以猫科为终宿主，人经口食入包囊/卵囊或经胎盘感染；多数隐性，孕妇和免疫低下者可致胎儿畸形、脑炎或视网膜炎；血清学 IgG/IgM/亲和力，乙胺嘧啶+磺胺嘧啶+亚叶酸。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>弓形虫病由刚地弓形虫引起，是一种广泛分布的人兽共患寄生虫病。猫科动物是终宿主，人和其他温血动物是中间宿主。</p><p>免疫功能正常者多为隐性感染或轻度淋巴结病；孕妇原发感染可经胎盘导致先天性弓形虫病，免疫低下者可发生脑炎、肺炎和播散性感染。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>食入含包囊的生肉/半熟肉，尤其是猪肉、羊肉、牛肉。</li><li>食入被猫粪中卵囊污染的水、蔬菜、水果或土壤。</li><li>孕妇原发感染经胎盘传播给胎儿。</li><li>输血、器官移植少见传播。</li><li>养猫、接触猫砂、园艺劳动增加暴露风险。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>包囊或卵囊经口进入消化道，虫体侵入肠上皮细胞并繁殖，随后经血流/淋巴播散至淋巴结、脑、眼、心、肺等组织，形成组织包囊。</p><p>免疫正常者以细胞免疫控制感染，虫体长期潜伏；免疫低下时包囊破裂，滋养体释放，引起坏死性炎症。孕妇原发感染时虫体可经胎盘感染胎儿。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>淋巴结：滤泡增生，窦组织细胞增生，可见虫体。</li><li>脑：坏死性脑炎、脑膜脑炎，免疫低下者多见。</li><li>眼：视网膜脉络膜炎，先天性感染常见。</li><li>胎盘：绒毛膜羊膜炎，可致流产、死胎。</li><li>肺、心、肝等可有坏死灶和包囊。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>免疫功能正常者：多数无症状；少数出现颈部/腋窝淋巴结肿大、低热、乏力、肌痛。</li><li>先天性弓形虫病：流产、死胎、脑积水、小头畸形、颅内钙化、视网膜脉络膜炎、癫痫。</li><li>免疫低下者：脑炎（头痛、癫痫、局灶体征）、肺炎、心肌炎、播散性感染。</li><li>眼部：视力下降、眼前黑影、视网膜脉络膜炎。</li><li>孕妇原发感染可无明显症状，但可传给胎儿。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>胎儿畸形、流产、死胎。</li><li>脑炎、癫痫、神经功能损害。</li><li>视网膜脉络膜炎、视力丧失。</li><li>免疫低下者播散性感染、多器官衰竭。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>血清学是首选：IgG、IgM、IgA 和 IgG 亲和力试验；IgM 阳性提示近期感染，亲和力高提示感染超过 3～4 个月。</li><li>孕妇应做血清学筛查，必要时羊水 PCR。</li><li>免疫低下者脑脊液/血液 PCR、脑 MRI。</li><li>眼部裂隙灯/眼底检查。</li><li>淋巴结活检可见虫体，但非常规。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>养猫、生肉/猫粪暴露史，淋巴结病或先天性畸形。</li><li>血清学 IgG/IgM/亲和力阳性；PCR 辅助。</li><li>免疫低下者脑炎需结合影像和 PCR。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>弓形虫病 vs 传染性单核细胞增多症</b>：传单由 EBV 引起，有咽痛、发热、淋巴结肿大、异型淋巴细胞增多，EBV 抗体阳性；弓形虫病淋巴结病多无咽痛，弓形虫 IgM/IgG 阳性。</li><li><b>弓形虫病 vs 淋巴瘤</b>：淋巴瘤淋巴结进行性肿大、质硬、无压痛，活检见肿瘤细胞；弓形虫病淋巴结多压痛、自限，血清学阳性。</li><li><b>弓形虫脑炎 vs 其他脑炎/脑肿瘤</b>：免疫低下者脑炎需与结核、隐球菌、淋巴瘤鉴别，MRI 见环形强化，PCR/血清学帮助。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>乙胺嘧啶联合磺胺嘧啶是经典方案，合用亚叶酸钙减少骨髓抑制。</li><li>孕妇原发感染首选螺旋霉素，避免乙胺嘧啶致畸风险；方案需专科评估。</li><li>免疫低下者需长期维持治疗，直至免疫重建。</li><li>眼部弓形虫病需联合眼科治疗，必要时糖皮质激素。</li></ul><p class=\"sub\">支持与预防</p><ul><li>补液、营养支持；脑炎者降颅压、抗癫痫。</li><li>孕妇筛查和产前诊断，必要时终止妊娠咨询。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>肉类彻底煮熟，生熟刀板分开。</li><li>孕妇避免接触猫砂、猫粪，园艺戴手套。</li><li>蔬菜水果洗净，不喝生水。</li><li>免疫低下者避免生肉和猫粪暴露。</li><li>免疫正常者预后良好；先天性感染和免疫低下者脑炎预后较差。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国弓形虫病诊治共识；具体用药方案按妊娠状态、免疫状态和器官受累决定。孕妇原发感染的诊断需结合 IgG 亲和力，治疗应多学科评估。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "fever",
    "weight": 0.6,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "local-swelling",
    "weight": 0.7,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "headache",
    "weight": 0.5,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "seizure",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "blurred-vision",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "fatigue",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "toxoplasma-gondii"
  ],
  "kpIds": [
   "kp-parasitology-ch3-s02-01",
   "kp-parasitology-ch3-s02-02",
   "kp-parasitology-ch3-s02-03",
   "kp-parasitology-ch3-s02-04",
   "kp-parasitology-ch3-s02-05",
   "kp-parasitology-ch3-s02-06",
   "kp-parasitology-ch8-s02-01"
  ],
  "drugs": []
 },
 "cryptosporidiosis": {
  "id": "cryptosporidiosis",
  "course": "parasitology",
  "chapter": "第四章 孢子虫",
  "system": "消化系统",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "免疫低下者",
   "儿童",
   "水源暴露者",
   "畜牧业接触者"
  ],
  "en": "Cryptosporidiosis",
  "aliases": [
   "隐孢子虫病",
   "隐孢子虫感染"
  ],
  "icd10": "A07.2",
  "name": "隐孢子虫病",
  "tags": [
   "孢子虫",
   "隐孢子虫",
   "卵囊经口",
   "水样腹泻",
   "免疫低下"
  ],
  "summary": "隐孢子虫卵囊经口感染，寄生于小肠上皮细胞；免疫正常者自限性水样腹泻，免疫低下者迁延难愈；粪检改良抗酸染色找卵囊首选，硝唑尼特加免疫重建。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>隐孢子虫病由隐孢子虫寄生于小肠上皮细胞刷状缘引起，是常见的水源性和人兽共患腹泻病原。卵囊对外界抵抗力强，含氯消毒剂难以完全灭活。</p><p>免疫功能正常者多为自限性腹泻；HIV/AIDS、器官移植等免疫低下者可出现严重、迁延性腹泻和营养不良。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>食入被卵囊污染的水或食物，卵囊经口感染。</li><li>饮用未煮沸的井水、溪水，游泳池/供水系统污染。</li><li>接触感染动物（牛、羊、犬、猫）或粪便。</li><li>人与人接触、粪-口传播，托幼机构/医院内可暴发。</li><li>免疫低下者感染风险更高、病程更长。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>卵囊在小肠脱囊，子孢子侵入肠上皮细胞，在细胞刷状缘形成纳虫空泡并繁殖。感染导致微绒毛损伤、肠上皮细胞脱落和吸收功能下降。</p><p>炎症和分泌增加引起水样腹泻；免疫低下者虫体持续繁殖，肠黏膜广泛受损，导致慢性腹泻、体重下降和营养不良。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>小肠黏膜绒毛萎缩、隐窝增生，上皮细胞空泡化。</li><li>固有层炎症细胞浸润。</li><li>免疫低下者可见广泛肠黏膜损伤，偶累及胆道、呼吸道。</li><li>胆道感染可引起硬化性胆管炎。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>免疫正常者：水样腹泻、腹痛、恶心、呕吐、低热，病程 1～2 周，自限。</li><li>儿童：腹泻、脱水、食欲减退。</li><li>免疫低下者：持续数周至数月的水样腹泻、体重显著下降、营养不良、电解质紊乱。</li><li>胆道受累可黄疸、右上腹痛；呼吸道受累可咳嗽。</li><li>部分患者无症状。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>脱水、电解质紊乱。</li><li>营养不良、体重下降。</li><li>免疫低下者慢性腹泻、消耗综合征。</li><li>胆道炎、胰腺炎、呼吸道感染。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选粪检改良抗酸染色找卵囊；卵囊圆形，呈红色/品红色。</li><li>粪便抗原检测（ELISA/免疫层析）敏感性和特异性较高。</li><li>PCR/分子检测用于分型和暴发调查。</li><li>多次粪检可提高阳性率；免疫低下者需反复检查。</li><li>肠镜/活检用于疑难病例；胆道受累查 MRCP。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>水源/动物暴露史，水样腹泻，免疫低下者迁延。</li><li>粪检改良抗酸染色找到卵囊，或抗原/PCR 阳性。</li><li>免疫低下者应排查其他机会性感染。</li></ul><p class=\"sub\">鉴别诊断</p><ul><li><b>隐孢子虫病 vs 贾第虫病</b>：贾第虫病多有脂肪泻、腹胀，粪检见四核包囊/梨形滋养体；隐孢子虫病水样腹泻突出，改良抗酸染色见卵囊。</li><li><b>隐孢子虫病 vs 肠阿米巴病</b>：阿米巴病多有黏液血便/果酱样便，粪检见阿米巴滋养体/包囊；隐孢子虫病以水样腹泻为主。</li><li><b>隐孢子虫病 vs 细菌性/病毒性肠炎</b>：细菌性肠炎多有脓血便、培养阳性；病毒性肠炎自限；隐孢子虫病在免疫低下者迁延，粪检卵囊可确诊。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>硝唑尼特可用于免疫功能正常者，缩短腹泻病程。</li><li>免疫低下者的核心是免疫重建（如 HIV 抗逆转录病毒治疗、调整免疫抑制剂）。</li><li>严重腹泻需补液、纠正电解质紊乱和营养支持。</li><li>胆道/呼吸道受累需相应专科治疗。</li></ul><p class=\"sub\">支持</p><ul><li>口服补液盐，必要时静脉补液。</li><li>营养支持，补充微量元素。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>饮用安全水，野外水煮沸/过滤。</li><li>饭前便后洗手，接触动物后洗手。</li><li>免疫低下者避免接触动物粪便和生水。</li><li>托幼机构、医院加强水源和粪便管理。</li><li>免疫正常者多自限；免疫低下者预后取决于免疫重建。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国感染性腹泻诊治规范；具体用药按免疫状态和药物可及性决定。隐孢子虫病诊断以粪检卵囊为核心，免疫低下者必须同时处理基础免疫缺陷。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "diarrhea",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "abdominal-pain",
    "weight": 0.6,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "nausea-vomiting",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "weight-loss",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "fever",
    "weight": 0.4,
    "freq": "常见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "cryptosporidium-spp"
  ],
  "kpIds": [
   "kp-parasitology-ch3-s03-01",
   "kp-parasitology-ch3-s03-02",
   "kp-parasitology-ch3-s03-03",
   "kp-parasitology-ch3-s03-04",
   "kp-parasitology-ch8-s01-01"
  ],
  "drugs": []
 },
 "malaria": {
  "id": "malaria",
  "course": "parasitology",
  "chapter": "第四章 孢子虫",
  "system": "传染病",
  "etiologyType": "感染",
  "onset": "急性",
  "population": [
   "疫区旅行者",
   "儿童",
   "孕妇",
   "输血者"
  ],
  "en": "Malaria",
  "aliases": [
   "疟疾",
   "打摆子",
   "疟原虫感染"
  ],
  "icd10": "B54",
  "name": "疟疾",
  "tags": [
   "孢子虫",
   "疟原虫",
   "按蚊",
   "周期性发热",
   "厚薄血膜"
  ],
  "summary": "疟疾由四种人疟原虫经按蚊叮咬传播；典型表现为寒战、高热、大汗的周期性发作；厚薄血膜 Giemsa 染色是首选诊断；恶性疟可致脑型疟，间日/卵形疟需根治休眠子。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>疟疾由间日疟原虫、恶性疟原虫、三日疟原虫和卵形疟原虫经雌性按蚊叮咬传播。人是中间宿主，蚊是终宿主。</p><p>疟疾仍是全球重要传染病之一。典型发作为寒战、高热、大汗三期，但四种人疟的周期、复发倾向和重症风险不同，恶性疟可快速进展为重症疟疾。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>受感染的雌性按蚊叮咬，子孢子进入人体。</li><li>输血、器官移植、共用针具可传播；母婴传播少见。</li><li>疫区居住/旅行、夜间户外活动、防蚊措施不足增加风险。</li><li>人群普遍易感，反复感染后可产生部分免疫，但不持久。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>子孢子进入血流后先侵入肝细胞，进行红细胞外期裂体增殖；间日疟和卵形疟形成休眠子，是复发的根源。裂殖子释放后侵入红细胞，进行红内期裂体增殖，导致红细胞破坏。</p><p>裂殖体破裂释放虫体抗原和色素，刺激巨噬细胞释放细胞因子，引起寒战、高热和大汗。恶性疟原虫感染红细胞后黏附于微血管内皮，导致微循环障碍、脑水肿和多器官损害。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>贫血：红细胞破坏、脾功能亢进和骨髓抑制。</li><li>脾肿大：脾窦充血、巨噬细胞增生，反复感染后纤维化。</li><li>脑型疟：脑毛细血管内疟原虫滋养体和红细胞聚集，脑水肿、灶性坏死。</li><li>黑尿热：急性血管内溶血，血红蛋白尿、急性肾损伤。</li><li>疟疾肾病：三日疟长期感染可致肾病综合征。</li></ul>"
   },
   {
    "h": "分型",
    "body": "<ul><li>间日疟：48 小时周期，可有复发；薛氏点。</li><li>恶性疟：36～48 小时或不规则，重症风险最高；香蕉形配子体。</li><li>三日疟：72 小时周期，可致疟疾肾病；无休眠子。</li><li>卵形疟：48 小时周期，可有复发；詹姆斯点。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<p class=\"sub\">典型发作</p><ul><li>寒战期：畏寒、发抖、面色苍白，持续数十分钟。</li><li>高热期：体温迅速升高，头痛、乏力、恶心呕吐。</li><li>大汗期：大汗淋漓，体温下降，疲乏。</li><li>发作周期因虫种而异；间日疟/卵形疟 48 小时，三日疟 72 小时，恶性疟不规则。</li></ul><p class=\"sub\">四种人疟的临床差异</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>虫种</th><th>发作周期</th><th>复发</th><th>重症/特殊表现</th></tr></thead><tbody><tr><td>间日疟原虫</td><td>48 小时</td><td>有休眠子，可复发</td><td>贫血、脾大；薛氏点</td></tr><tr><td>恶性疟原虫</td><td>36～48 小时或不规则</td><td>无休眠子，不复发</td><td>脑型疟、重症贫血、酸中毒、肾衰；香蕉形配子体</td></tr><tr><td>三日疟原虫</td><td>72 小时</td><td>无休眠子，不复发</td><td>疟疾肾病、肾病综合征</td></tr><tr><td>卵形疟原虫</td><td>48 小时</td><td>有休眠子，可复发</td><td>症状较轻；詹姆斯点</td></tr></tbody></table></div><ul><li>儿童可表现为高热、呕吐、惊厥；孕妇感染可致贫血、流产、低出生体重。</li><li>重症疟疾可有意识障碍、抽搐、低血糖、严重贫血、休克。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>脑型疟：意识障碍、癫痫、昏迷、脑水肿。</li><li>严重贫血、心力衰竭。</li><li>低血糖、代谢性酸中毒。</li><li>急性肾损伤、黑尿热。</li><li>肺水肿、休克、弥散性血管内凝血。</li><li>脾破裂、疟疾肾病。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>首选厚、薄血膜 Giemsa 染色镜检；厚血膜提高检出率，薄血膜用于虫种鉴定。</li><li>快速诊断试验（RDT）检测疟原虫抗原，适用于基层；但可因抗原清除/变异出现假阴性。</li><li>PCR/分子检测用于低密度感染、虫种鉴定和耐药监测。</li><li>血常规、网织红细胞、肝功能、肾功能、血糖、乳酸、凝血功能评估重症。</li><li>反复发作或治疗后复查血膜，评估疗效。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>疫区居住/旅行史、输血史，周期性寒战高热大汗。</li><li>厚薄血膜 Giemsa 染色找到疟原虫是确诊依据。</li><li>重症疟疾需评估意识、血糖、乳酸、肾功能和贫血。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>疟疾 vs 败血症</b>：败血症有感染灶、持续高热、白细胞升高、血培养阳性，无周期性寒战大汗；疟疾血膜查见疟原虫，RDT 可阳性。</li><li><b>疟疾 vs 伤寒</b>：伤寒有相对缓脉、玫瑰疹、血培养阳性、肥达反应阳性；疟疾有周期性发作和血膜虫体。</li><li><b>疟疾 vs 流感/登革热</b>：流感有呼吸道症状、流感抗原阳性；登革热有皮疹、血小板减少、NS1 阳性；疟疾以寒战高热大汗和血膜虫体为特征。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">病原治疗</p><ul><li>恶性疟首选青蒿素联合疗法（ACT），重症用静脉青蒿琥酯。</li><li>间日疟/卵形疟：氯喹（敏感区）加伯氨喹根治休眠子；用伯氨喹前查 G6PD。</li><li>三日疟：氯喹，必要时联合其他药物。</li><li>耐药地区按当地指南选择 ACT 或其他联合方案。</li><li>重症疟疾需重症监护、补液、纠正低血糖和酸中毒、处理脑水肿。</li></ul><p class=\"sub\">支持治疗</p><ul><li>降温、补液、纠正电解质紊乱。</li><li>严重贫血输血，肾衰透析。</li><li>孕妇和儿童按体重/妊娠期调整方案。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>防蚊叮咬：蚊帐、驱蚊剂、长袖衣物、室内喷洒。</li><li>疫区旅行者按指南进行化学预防。</li><li>清除蚊虫孳生地，加强监测。</li><li>输血筛查，避免共用针具。</li><li>早期治疗预后良好；重症疟疾、脑型疟预后差。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及 WHO 疟疾诊疗指南；具体用药按虫种、耐药地区、妊娠状态和重症程度决定。疟疾诊断以厚薄血膜为核心，重症疟疾必须尽早静脉使用青蒿琥酯。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "fever",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "chills",
    "weight": 0.8,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "sweating",
    "weight": 0.7,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "headache",
    "weight": 0.6,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "nausea-vomiting",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "fatigue",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "jaundice",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "consciousness-disorder",
    "weight": 0.4,
    "freq": "少见",
    "required": false
   },
   {
    "symptomId": "seizure",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "plasmodium-vivax",
   "plasmodium-falciparum",
   "plasmodium-malariae",
   "plasmodium-ovale"
  ],
  "kpIds": [
   "kp-parasitology-ch3-s01-01",
   "kp-parasitology-ch3-s01-02",
   "kp-parasitology-ch3-s01-03",
   "kp-parasitology-ch3-s01-04",
   "kp-parasitology-ch3-s01-05",
   "kp-parasitology-ch3-s01-06",
   "kp-parasitology-ch3-s01-07",
   "kp-parasitology-ch3-s01-08",
   "kp-parasitology-ch3-s01-09",
   "kp-parasitology-ch3-s01-10",
   "kp-parasitology-ch3-s01-11",
   "kp-parasitology-ch3-s01-12",
   "kp-parasitology-ch3-s01-13",
   "kp-parasitology-ch3-s01-14",
   "kp-parasitology-ch8-s01-04",
   "kp-parasitology-ch8-s03-03",
   "kp-parasitology-ch8-s03-04"
  ],
  "drugs": []
 },
 "scabies": {
  "id": "scabies",
  "course": "parasitology",
  "chapter": "第八章 医学节肢动物",
  "system": "其他",
  "etiologyType": "感染",
  "onset": "慢性",
  "population": [
   "集体生活者",
   "密切接触者",
   "免疫低下者"
  ],
  "en": "Scabies",
  "aliases": [
   "疥疮",
   "疥螨感染",
   "挪威疥"
  ],
  "icd10": "B86",
  "name": "疥疮",
  "tags": [
   "节肢动物",
   "疥螨",
   "直接接触",
   "夜间剧痒",
   "隧道",
   "皮肤病"
  ],
  "summary": "疥螨在皮肤角质层内挖掘隧道，经密切接触传播；夜间剧痒、指缝/腕部丘疹和隧道是特征；皮肤镜/镜检找螨或虫卵，氯菊酯外用或伊维菌素口服，全家/接触者同治。",
  "sections": [
   {
    "h": "概述",
    "body": "<p>疥疮由疥螨寄生于皮肤角质层内引起，是常见的接触性皮肤病。疥螨在皮肤隧道内产卵，虫体、虫卵和排泄物引起过敏反应。</p><p>密切接触、集体生活、性接触可传播；免疫低下者可发生挪威疥（大量虫体、结痂、传染性强）。</p>"
   },
   {
    "h": "病因",
    "body": "<ul><li>与疥疮患者直接皮肤接触，尤其是握手、同床、性接触。</li><li>共用衣物、床单、毛巾等间接传播。</li><li>集体宿舍、养老院、监狱等人员密集场所易暴发。</li><li>免疫低下者更易发生重度/挪威疥。</li></ul>"
   },
   {
    "h": "发病机制",
    "body": "<p>疥螨雌虫在皮肤角质层内挖掘隧道，每日产卵，虫卵孵化成幼虫、若虫和成虫。虫体、虫卵和粪便作为抗原引起迟发型超敏反应。</p><p>瘙痒与免疫反应相关，夜间加重；搔抓可导致继发细菌感染和湿疹样改变。</p>"
   },
   {
    "h": "病理",
    "body": "<ul><li>皮肤隧道位于角质层，隧道内有虫体、虫卵和粪便。</li><li>真皮浅层淋巴细胞、嗜酸性粒细胞浸润。</li><li>搔抓引起表皮抓痕、海绵水肿和继发感染。</li><li>结节性疥疮可见真皮内肉芽肿性炎症。</li></ul>"
   },
   {
    "h": "临床表现",
    "body": "<ul><li>夜间剧痒是特征，常影响睡眠。</li><li>好发部位：指缝、腕屈侧、腋窝、乳房下、脐周、腹股沟、外生殖器。</li><li>皮损：丘疹、丘疱疹、隧道（灰白色/黑色线状）、抓痕、结痂。</li><li>婴幼儿可累及头面、手掌、足底。</li><li>结节性疥疮：阴囊/阴茎/腹股沟红色结节，瘙痒明显。</li><li>挪威疥：广泛结痂、鳞屑，虫体多，传染性强。</li></ul>"
   },
   {
    "h": "并发症",
    "body": "<ul><li>继发细菌感染（脓疱疮、蜂窝织炎）。</li><li>湿疹样改变、结节性疥疮。</li><li>睡眠障碍、生活质量下降。</li><li>挪威疥在免疫低下者可播散。</li></ul>"
   },
   {
    "h": "辅助检查",
    "body": "<ul><li>皮肤镜/ dermatoscopy 可见隧道和虫体。</li><li>矿物油刮片镜检找疥螨、虫卵或粪便，是确诊方法。</li><li>隧道墨汁染色可显示隧道走行。</li><li>皮损活检可见隧道和虫体，但非常规。</li><li>继发感染时做细菌培养。</li></ul>"
   },
   {
    "h": "诊断与鉴别诊断",
    "body": "<p class=\"sub\">诊断要点</p><ul><li>夜间剧痒、典型部位丘疹/隧道，家庭或集体单位有类似患者。</li><li>皮肤镜/镜检找到疥螨、虫卵或粪便即可确诊。</li><li>治疗后接触者应同时处理。</li></ul><p class=\"sub\">鉴别诊断（必须掌握）</p><ul><li><b>疥疮 vs 湿疹</b>：湿疹多对称分布、边界不清，无隧道和夜间剧痒的接触史；疥疮有指缝隧道、家庭聚集，镜检找螨。</li><li><b>疥疮 vs 痒疹</b>：痒疹以丘疹/结节为主，分布不典型，无隧道；疥疮有隧道和接触史，镜检阳性。</li><li><b>疥疮 vs 荨麻疹</b>：荨麻疹为风团、时起时消，抗组胺有效；疥疮为持续性丘疹/隧道，夜间加重。</li></ul>"
   },
   {
    "h": "治疗",
    "body": "<p class=\"sub\">外用治疗</p><ul><li>氯菊酯乳膏是首选外用杀螨剂，从颈部以下全身涂抹，保留规定时间后洗净；婴幼儿/孕妇按说明使用。</li><li>硫黄软膏可用于婴幼儿/孕妇等特定人群。</li><li>结节性疥疮可联合外用糖皮质激素或局部注射。</li></ul><p class=\"sub\">系统治疗</p><ul><li>伊维菌素口服可用于广泛/顽固/挪威疥，按体重给药，必要时重复。</li><li>全家及密切接触者同时治疗，衣物、床单高温清洗/密封处理。</li><li>继发感染时加用抗生素；瘙痒明显者抗组胺。</li></ul>"
   },
   {
    "h": "预防与预后",
    "body": "<ul><li>避免与疥疮患者密切接触，不共用衣物床品。</li><li>集体单位发现病例及时隔离和治疗，接触者追踪。</li><li>衣物、床单、毛巾高温清洗或密封放置。</li><li>规范治疗后预后良好；再感染常见，需家庭同治。</li></ul>"
   },
   {
    "h": "指南要点",
    "body": "<p>参考人卫《人体寄生虫学》（第10版）及我国疥疮诊疗规范；具体用药按年龄、妊娠状态和皮损范围决定。疥疮治疗必须同时处理密切接触者，否则易反复感染。</p>"
   }
  ],
  "symptomProfile": [
   {
    "symptomId": "pruritus",
    "weight": 0.9,
    "freq": "特征性",
    "required": true
   },
   {
    "symptomId": "rash",
    "weight": 0.7,
    "freq": "常见",
    "required": true
   },
   {
    "symptomId": "difficulty-sleeping",
    "weight": 0.5,
    "freq": "常见",
    "required": false
   },
   {
    "symptomId": "local-swelling",
    "weight": 0.3,
    "freq": "少见",
    "required": false
   }
  ],
  "optionalSections": [],
  "parasites": [
   "sarcoptes-scabiei"
  ],
  "kpIds": [
   "kp-parasitology-ch7-s03-01",
   "kp-parasitology-ch7-s03-02",
   "kp-parasitology-ch7-s03-03"
  ],
  "drugs": [
   "drug-152"
  ]
 }
};
  var added = 0, skipped = 0, missingKp = [], missingDrug = [], missingPar = [], missingSym = [];
  Object.keys(D).forEach(function(id){
    var d = D[id];
    if (Object.prototype.hasOwnProperty.call(DATA.diseases, id)) { console.warn('[parasitic-diseases-d2] 已存在，跳过：' + id); skipped++; return; }
    DATA.diseases[id] = d; added++;
    (d.kpIds || []).forEach(function(k){ if (!DATA.kp || !DATA.kp[k]) missingKp.push(id + ':' + k); });
    (d.drugs || []).forEach(function(k){ if (!DATA.drugs || !DATA.drugs.some(function(x){ return x.key === k; })) missingDrug.push(id + ':' + k); });
    (d.parasites || []).forEach(function(p){ if (!DATA.parasites || !DATA.parasites[p]) missingPar.push(id + ':' + p); });
    (d.symptomProfile || []).forEach(function(s){ if (!DATA.symptoms || !DATA.symptoms[s.symptomId]) missingSym.push(id + ':' + s.symptomId); });
  });

  var links = {
 "clonorchis-sinensis": [
  "clonorchiasis"
 ],
 "fasciolopsis-buski": [
  "fasciolopsiasis"
 ],
 "taenia-solium": [
  "taeniasis",
  "cysticercosis"
 ],
 "taenia-saginata": [
  "taeniasis"
 ],
 "echinococcus-granulosus": [
  "echinococcosis"
 ],
 "echinococcus-multilocularis": [
  "echinococcosis"
 ],
 "spirometra-mansoni": [
  "sparganosis"
 ],
 "naegleria-fowleri": [
  "primary-amebic-meningoencephalitis"
 ],
 "giardia-lamblia": [
  "giardiasis"
 ],
 "trichomonas-vaginalis": [
  "trichomoniasis"
 ],
 "leishmania-donovani": [
  "visceral-leishmaniasis"
 ],
 "toxoplasma-gondii": [
  "toxoplasmosis"
 ],
 "cryptosporidium-spp": [
  "cryptosporidiosis"
 ],
 "plasmodium-vivax": [
  "malaria"
 ],
 "plasmodium-falciparum": [
  "malaria"
 ],
 "plasmodium-malariae": [
  "malaria"
 ],
 "plasmodium-ovale": [
  "malaria"
 ],
 "sarcoptes-scabiei": [
  "scabies"
 ]
};
  Object.keys(links).forEach(function(pid){
    if (!DATA.parasites || !DATA.parasites[pid]) { console.warn('[parasitic-diseases-d2] 虫种不存在：' + pid); return; }
    var p = DATA.parasites[pid];
    var old = Array.isArray(p.diseases) ? p.diseases.slice() : [];
    links[pid].forEach(function(did){ if (old.indexOf(did) < 0) old.push(did); });
    p.diseases = old;
  });

  var tagAdd = {
 "ixodidae": [
  "传播莱姆病",
  "传播森林脑炎",
  "传播蜱传回归热"
 ],
 "argasidae": [
  "传播蜱传回归热"
 ],
 "trombiculidae": [
  "传播恙虫病"
 ],
 "culicidae": [
  "传播疟疾",
  "传播丝虫病",
  "传播登革热",
  "传播乙脑"
 ],
 "muscidae": [
  "机械传播肠道传染病",
  "蝇蛆病由幼虫直接致病"
 ]
};
  Object.keys(tagAdd).forEach(function(pid){
    if (!DATA.parasites || !DATA.parasites[pid]) { console.warn('[parasitic-diseases-d2] 媒介不存在：' + pid); return; }
    var p = DATA.parasites[pid];
    var tags = Array.isArray(p.tags) ? p.tags.slice() : [];
    tagAdd[pid].forEach(function(t){ if (tags.indexOf(t) < 0) tags.push(t); });
    p.tags = tags;
  });

  if (DATA.parasites && DATA.parasites['entamoeba-coli']) {
    var ec = DATA.parasites['entamoeba-coli'];
    var ecOld = Array.isArray(ec.diseases) ? ec.diseases.slice() : [];
    if (ecOld.indexOf('intestinal-amebiasis') < 0) ecOld.push('intestinal-amebiasis');
    ec.diseases = ecOld;
    if (!Array.isArray(ec.diagnosis)) ec.diagnosis = [];
    var diffText = '与溶组织内阿米巴形态鉴别：结肠内阿米巴成熟包囊有8个核，核周染色质粒粗、核仁偏位；溶组织内阿米巴成熟包囊为4个核。结肠内阿米巴滋养体一般不吞噬红细胞，溶组织内阿米巴滋养体可吞噬红细胞；结肠内阿米巴包囊内拟染色体多呈碎片状，溶组织内阿米巴可见雪茄状拟染色体。';
    if (ec.diagnosis.join(' ').indexOf('成熟包囊有8个核') < 0) ec.diagnosis.push(diffText);
    if (!Array.isArray(ec.tags)) ec.tags = [];
    ['仅形态鉴别', '非致病共栖'].forEach(function(t){ if (ec.tags.indexOf(t) < 0) ec.tags.push(t); });
  }

  if (missingKp.length || missingDrug.length || missingPar.length || missingSym.length) {
    console.warn('[parasitic-diseases-d2] 关联缺失', {kp: missingKp, drug: missingDrug, parasite: missingPar, symptom: missingSym});
  }
  console.info('[parasitic-diseases-d2] 新增疾病 ' + added + '，跳过 ' + skipped + '，回填虫种 ' + Object.keys(links).length + '，媒介 tags ' + Object.keys(tagAdd).length + '，C 类 1');
})();

;
/* 抗疟/抗利什曼/抗弓形虫/抗隐孢子虫药 7 条（drug-158..164）
   及疟疾、黑热病、弓形虫病、隐孢子虫病、PAM、结膜吸吮线虫病的药物关联修正 */
(function(){
  if(typeof DATA==='undefined'||!DATA) return;
  if(!Array.isArray(DATA.drugs)) DATA.drugs=[];
  var DRUGS = [
  {
    "cat": "抗寄生虫药",
    "subcat": "4-氨基喹啉类",
    "atc": "P01BA01",
    "mechGroup": "4-氨基喹啉类",
    "name": "氯喹",
    "en": "Chloroquine",
    "brand": "磷酸氯喹",
    "forms": "片剂 0.25g/0.5g（磷酸氯喹）；注射液",
    "cls": "4-氨基喹啉类抗疟药",
    "target": "疟原虫红内期血红素聚合过程",
    "mech": "进入疟原虫酸性食物泡后与血红素结合，抑制血红素聚合为疟色素，游离血红素破坏虫体膜；主要杀灭红细胞内期裂殖体。",
    "use": "间日疟、卵形疟、三日疟的控制发作（敏感地区）；恶性疟在敏感地区仍可用于轻症，但多耐药地区不单用。对肝内期、休眠子和配子体无根治作用。",
    "t12": "终末半衰期长，约30~60天",
    "tmax": "口服后约1~3h",
    "bioavail": "口服吸收迅速，生物利用度较高",
    "firstPass": "部分首过代谢",
    "metab": "肝代谢，主要代谢物仍有活性",
    "excrete": "肾（部分）与胆汁",
    "dose": "口服；成人常用磷酸氯喹首剂负荷后维持，具体按基质和体重换算",
    "route": "口服；必要时肌注/静注（仅特殊场景）",
    "freq": "间日疟/卵形疟/三日疟常用3日疗程（首日加量）；恶性疟按当地耐药指南，不单用",
    "maxDose": "按体重/基质计算，避免超过当地指南上限",
    "contraind": "视网膜或黄斑病变禁用；对4-氨基喹啉类过敏禁用；G6PD缺乏者慎用（可致溶血）；银屑病、卟啉病、癫痫慎用；妊娠期权衡利弊",
    "interact": "与QT延长药合用增加心律失常风险；抗酸药/蒙脱石可减少吸收，应间隔；与伯氨喹合用需评估溶血风险。",
    "pregnancy": "妊娠期慎用；必须使用时按专科评估",
    "renal": "肾功能不全一般无需大幅调整；严重肾功能不全慎用",
    "hepatic": "严重肝功能不全慎用，监测肝酶",
    "monitor": "眼底检查（长期用药）、血象、心电图（QT）、G6PD",
    "overdose": "低血压、心律失常、抽搐、呼吸抑制；立即停药、洗胃、支持治疗，必要时地西泮控制抽搐",
    "advSystem": [
      {"sys":"眼","items":["视网膜病变、黄斑病变（长期大剂量）","视物模糊、畏光"]},
      {"sys":"消化","items":["恶心、呕吐、上腹不适","食欲减退"]},
      {"sys":"神经","items":["头痛、头晕","抽搐（过量或易感者）"]},
      {"sys":"皮肤","items":["皮疹、瘙痒","银屑病加重"]},
      {"sys":"血液","items":["G6PD缺乏者可溶血","粒细胞减少（少见）"]}
    ],
    "guideline": "与青蒿素类区别：氯喹主要杀红内期、起效相对慢、恶性疟多耐药；青蒿素类起效快、重症首选。用于间日疟/卵形疟控制发作时，必须联合伯氨喹根治休眠子。",
    "useTags": ["抗疟","红内期","控制发作"],
    "tags": ["视网膜病变","QT延长","G6PD慎用"],
    "diseases": ["malaria"],
    "chapters": ["chapter:pharmacology:第四十八章抗寄生虫药"],
    "quizzes": [],
    "mnemonics": [],
    "course": "pharmacology",
    "key": "drug-158"
  },
  {
    "cat": "抗寄生虫药",
    "subcat": "8-氨基喹啉类",
    "atc": "P01BA03",
    "mechGroup": "8-氨基喹啉类",
    "name": "伯氨喹",
    "en": "Primaquine",
    "brand": "磷酸伯氨喹",
    "forms": "片剂 13.2mg/26.4mg（磷酸伯氨喹）",
    "cls": "8-氨基喹啉类抗疟药",
    "target": "肝内休眠子",
    "mech": "8-氨基喹啉类，代谢产物产生氧化应激，杀灭肝内休眠子；对红细胞内期作用弱，不单独用于控制急性发作。",
    "use": "间日疟、卵形疟根治休眠子、防止复发；也可用于杀灭配子体、阻断传播（按指南）。对恶性疟、三日疟无休眠子者不用于根治。",
    "t12": "约4~8h",
    "tmax": "口服后约1~3h",
    "bioavail": "口服吸收良好",
    "firstPass": "有明显首过代谢",
    "metab": "肝代谢，生成活性代谢物",
    "excrete": "尿（代谢物）",
    "dose": "口服；根治间日疟/卵形疟常用14日疗程，按体重和基质计算",
    "route": "口服",
    "freq": "每日1次，连用14日；具体按当地指南和耐受性调整",
    "maxDose": "按体重计算，不超过当地指南上限",
    "contraind": "用前必须查 G6PD；G6PD 缺乏者禁用（可致严重溶血）。妊娠期禁用；哺乳期慎用；对8-氨基喹啉类过敏禁用；活动性风湿/类风湿关节炎慎用。",
    "interact": "与其他氧化性/溶血性药物合用增加溶血风险；与氯喹合用需评估G6PD和溶血；用药前避免献血。",
    "pregnancy": "妊娠期禁用（胎儿G6PD状态未知，溶血风险）",
    "renal": "肾功能不全慎用，必要时调整疗程",
    "hepatic": "严重肝功能不全慎用",
    "monitor": "用药前G6PD筛查；血常规、网织红细胞、尿色（溶血）；溶血症状立即停药",
    "overdose": "溶血、高铁血红蛋白血症、白细胞减少；停药、补液、必要时输血/亚甲蓝（高铁血红蛋白血症）",
    "advSystem": [
      {"sys":"血液","items":["G6PD缺乏者急性溶血","高铁血红蛋白血症","白细胞减少"]},
      {"sys":"消化","items":["恶心、腹痛、食欲减退"]},
      {"sys":"神经","items":["头痛、头晕"]},
      {"sys":"皮肤","items":["皮疹、瘙痒"]}
    ],
    "guideline": "与氯喹区别：伯氨喹不控制急性发作，专杀肝内休眠子、根治间日疟/卵形疟；用前查G6PD是不可省略的安全步骤。与青蒿琥酯区别：青蒿琥酯杀红内期，不根治休眠子。",
    "useTags": ["抗疟","根治休眠子","防复发","G6PD"],
    "tags": ["G6PD禁用","溶血","妊娠禁用"],
    "diseases": ["malaria"],
    "chapters": ["chapter:pharmacology:第四十八章抗寄生虫药"],
    "quizzes": [],
    "mnemonics": [],
    "course": "pharmacology",
    "key": "drug-159"
  },
  {
    "cat": "抗寄生虫药",
    "subcat": "青蒿素类",
    "atc": "P01BE03",
    "mechGroup": "青蒿素类",
    "name": "青蒿琥酯",
    "en": "Artesunate",
    "brand": "青蒿琥酯",
    "forms": "片剂；注射用青蒿琥酯",
    "cls": "青蒿素类抗疟药",
    "target": "疟原虫红内期（含早期环状体）",
    "mech": "青蒿素衍生物，在虫体内产生自由基并烷基化虫体蛋白，快速杀灭红细胞内期原虫，对配子体也有一定作用；起效快，是重症疟疾的关键药。",
    "use": "恶性疟及重症疟疾首选；静脉/肌注用于凶险发作；无并发症恶性疟采用以青蒿琥酯为基础的联合疗法（ACT）。对肝内休眠子无根治作用。",
    "t12": "约0.5~1h（活性代谢物双氢青蒿素）",
    "tmax": "静注后迅速达峰",
    "bioavail": "静注/肌注可靠；口服吸收较快",
    "firstPass": "口服有明显首过代谢",
    "metab": "肝/血中转化为双氢青蒿素",
    "excrete": "尿与胆汁",
    "dose": "静注：成人按2.4mg/kg首剂，12/24h后1.2mg/kg，之后每日1.2mg/kg，至可口服；口服ACT按当地方案",
    "route": "静注/肌注（重症）；口服（ACT）",
    "freq": "重症首剂后按12/24h节点给药，之后每日1次；轻症按ACT固定疗程",
    "maxDose": "按体重计算，不超指南上限",
    "contraind": "对青蒿素类过敏禁用；妊娠早期慎用（按指南权衡）；严重肝功能不全慎用；避免单药治疗无并发症疟疾。",
    "interact": "与QT延长药合用应监测心电图；与CYP3A4强诱导/抑制剂合用需评估；与其它抗疟药联合应按ACT方案，不随意叠加。",
    "pregnancy": "妊娠早期慎用/按当地指南；中晚期可用，重症优先保母体",
    "renal": "一般无需调整；重症肾衰按综合治疗",
    "hepatic": "严重肝功能不全慎用，监测肝酶",
    "monitor": "血常规、网织红细胞（迟发溶血）、肝酶、心电图；治疗后1~3周复查溶血指标",
    "overdose": "恶心、头晕、网织红细胞下降、迟发溶血；停药、支持治疗，必要时输血",
    "advSystem": [
      {"sys":"血液","items":["治疗后1~3周迟发性溶血","网织红细胞下降"]},
      {"sys":"消化","items":["恶心、呕吐、腹痛"]},
      {"sys":"神经","items":["头晕、头痛"]},
      {"sys":"肝","items":["肝酶升高"]},
      {"sys":"心脏","items":["心动过缓/QT改变（少见）"]}
    ],
    "guideline": "与氯喹区别：青蒿琥酯起效快、重症疟疾首选，需ACT联合；氯喹起效慢、恶性疟多耐药。与伯氨喹区别：青蒿琥酯不杀肝内休眠子，不能单独根治间日疟/卵形疟。",
    "useTags": ["抗疟","重症疟疾","ACT","静注"],
    "tags": ["重症首选","迟发溶血","ACT"],
    "diseases": ["malaria"],
    "chapters": ["chapter:pharmacology:第四十八章抗寄生虫药"],
    "quizzes": [],
    "mnemonics": [],
    "course": "pharmacology",
    "key": "drug-160"
  },
  {
    "cat": "抗寄生虫药",
    "subcat": "二氢叶酸还原酶抑制剂",
    "atc": "P01BD01",
    "mechGroup": "二氢叶酸还原酶抑制剂",
    "name": "乙胺嘧啶",
    "en": "Pyrimethamine",
    "brand": "乙胺嘧啶",
    "forms": "片剂 25mg",
    "cls": "叶酸拮抗剂类抗寄生虫药",
    "target": "二氢叶酸还原酶（DHFR）",
    "mech": "抑制原虫二氢叶酸还原酶，阻断二氢叶酸转化为四氢叶酸，使核酸合成受阻；对弓形虫速殖子和疟原虫红内期有作用。",
    "use": "弓形虫病（联合磺胺嘧啶并加亚叶酸钙）；也可用于疟疾联合方案（如乙胺嘧啶-磺胺多辛，按当地指南）。单用易耐药，弓形虫治疗必须联合。",
    "t12": "约3~5天",
    "tmax": "口服后约2~6h",
    "bioavail": "口服吸收良好",
    "firstPass": "部分首过代谢",
    "metab": "肝代谢",
    "excrete": "肾（代谢物）",
    "dose": "弓形虫：成人首日负荷后按体重/指南维持，联合磺胺嘧啶与亚叶酸钙",
    "route": "口服",
    "freq": "弓形虫常用每日1次或分次，疗程4~6周；免疫抑制者维持治疗按专科方案",
    "maxDose": "按体重/指南；骨髓抑制时减量或停药",
    "contraind": "妊娠早期禁用（致畸）；叶酸缺乏/巨幼细胞贫血禁用或先纠正；严重肝肾功能不全慎用；G6PD缺乏者慎用；癫痫患者慎用。",
    "interact": "与磺胺嘧啶联合为双重阻断；与甲氧苄啶/其他叶酸拮抗剂合用增加骨髓抑制；与苯妥英、口服抗凝药等相互作用需监测；必须配亚叶酸钙。",
    "pregnancy": "妊娠早期禁用；妊娠中晚期按专科评估",
    "renal": "肾功能不全减量，监测血象",
    "hepatic": "肝功能不全慎用",
    "monitor": "血常规（白细胞、血小板、网织红细胞）、叶酸状态、肝肾功能；合用亚叶酸钙",
    "overdose": "骨髓抑制、巨幼细胞贫血、抽搐；停药、亚叶酸钙解救、输血/对症",
    "advSystem": [
      {"sys":"血液","items":["巨幼细胞贫血","白细胞减少、血小板减少"]},
      {"sys":"消化","items":["恶心、呕吐、食欲减退"]},
      {"sys":"皮肤","items":["皮疹"]},
      {"sys":"神经","items":["抽搐（过量/易感者）"]}
    ],
    "guideline": "与磺胺嘧啶区别：乙胺嘧啶抑制DHFR，磺胺嘧啶抑制二氢叶酸合成酶，二者联用双重阻断叶酸合成，是弓形虫经典方案；单用乙胺嘧啶不能替代联合。",
    "useTags": ["抗弓形虫","抗疟","叶酸拮抗"],
    "tags": ["致畸","骨髓抑制","联合用药"],
    "diseases": ["toxoplasmosis"],
    "chapters": ["chapter:pharmacology:第四十八章抗寄生虫药"],
    "quizzes": [],
    "mnemonics": [],
    "course": "pharmacology",
    "key": "drug-161"
  },
  {
    "cat": "抗寄生虫药",
    "subcat": "磺胺类",
    "atc": "J01EC02",
    "mechGroup": "磺胺类",
    "name": "磺胺嘧啶",
    "en": "Sulfadiazine",
    "brand": "磺胺嘧啶",
    "forms": "片剂 0.5g；注射液",
    "cls": "磺胺类抗菌药（抗弓形虫联合用药）",
    "target": "二氢叶酸合成酶（DHPS）",
    "mech": "与对氨基苯甲酸竞争，抑制二氢叶酸合成酶，阻断原虫叶酸合成；与乙胺嘧啶联用形成双重阻断。",
    "use": "弓形虫病联合乙胺嘧啶（经典方案）；也可用于敏感菌感染，但本模块主要用于抗弓形虫联合治疗。",
    "t12": "约8~12h",
    "tmax": "口服后约2~6h",
    "bioavail": "口服吸收良好",
    "firstPass": "部分肝代谢",
    "metab": "肝乙酰化",
    "excrete": "肾（原型和代谢物）",
    "dose": "弓形虫：成人常用1g q6h或按体重，联合乙胺嘧啶；具体按指南",
    "route": "口服；必要时静滴",
    "freq": "弓形虫疗程4~6周，按q6h或指南分次；免疫抑制者维持治疗按专科方案",
    "maxDose": "按体重/指南；肾功能不全减量",
    "contraind": "磺胺类过敏禁用；G6PD缺乏者禁用/慎用（溶血）；妊娠晚期、新生儿禁用（核黄疸风险）；严重肝肾功能不全慎用。",
    "interact": "与乙胺嘧啶联用；与口服抗凝药、磺脲类降糖药、苯妥英等竞争蛋白结合；与甲氧苄啶合用增加骨髓抑制；需多饮水、碱化尿液防结晶。",
    "pregnancy": "妊娠晚期禁用；妊娠早期/中期按专科评估",
    "renal": "肾功能不全减量，监测结晶尿",
    "hepatic": "肝功能不全慎用",
    "monitor": "血常规、尿常规（结晶）、肾功能、皮疹；G6PD",
    "overdose": "结晶尿、血尿、骨髓抑制、溶血；停药、补液、碱化尿液、对症",
    "advSystem": [
      {"sys":"泌尿","items":["结晶尿、血尿","少尿"]},
      {"sys":"皮肤","items":["皮疹","Stevens-Johnson 综合征（少见）"]},
      {"sys":"血液","items":["溶血（G6PD缺乏）","白细胞减少、血小板减少"]},
      {"sys":"消化","items":["恶心、呕吐"]}
    ],
    "guideline": "与乙胺嘧啶区别：磺胺嘧啶作用于DHPS，乙胺嘧啶作用于DHFR，联合可双重阻断叶酸合成；弓形虫治疗必须成对使用，并加亚叶酸钙减少骨髓抑制。",
    "useTags": ["抗弓形虫","磺胺类","联合用药"],
    "tags": ["G6PD禁用","结晶尿","核黄疸"],
    "diseases": ["toxoplasmosis"],
    "chapters": ["chapter:pharmacology:第四十八章抗寄生虫药"],
    "quizzes": [],
    "mnemonics": [],
    "course": "pharmacology",
    "key": "drug-162"
  },
  {
    "cat": "抗寄生虫药",
    "subcat": "五价锑剂",
    "atc": "P01CB02",
    "mechGroup": "五价锑剂",
    "name": "葡萄糖酸锑钠",
    "en": "Sodium stibogluconate",
    "brand": "葡萄糖酸锑钠",
    "forms": "注射液（按五价锑计）",
    "cls": "五价锑剂类抗利什曼药",
    "target": "利什曼原虫无鞭毛体",
    "mech": "五价锑在巨噬细胞内还原为三价锑，抑制原虫糖酵解和脂肪酸氧化，杀灭无鞭毛体；需经网状内皮系统摄取。",
    "use": "黑热病（内脏利什曼病）的传统首选；皮肤利什曼病按当地指南使用。对弓形虫、疟原虫无效。",
    "t12": "约2h（组织分布广）",
    "tmax": "静注后迅速达峰",
    "bioavail": "注射给药",
    "firstPass": "不适用",
    "metab": "组织中逐步转化为三价锑",
    "excrete": "肾（缓慢）",
    "dose": "按五价锑体重剂量计算，静注/肌注；具体疗程按当地指南",
    "route": "静注或肌注",
    "freq": "每日1次，疗程6~28日（按指南和耐受性）；不得超疗程",
    "maxDose": "按锑体重剂量；心脏毒性出现时停药",
    "contraind": "严重心、肝、肾功能不全禁用；QT延长/心律失常禁用；妊娠期避免（除非无替代）；G6PD缺乏者慎用；胰腺炎病史慎用。",
    "interact": "与QT延长药、其他心脏毒性药合用增加心律失常；与肾毒性药合用增加肾损害；与两性霉素B序贯/联合需监测心肾。",
    "pregnancy": "妊娠期避免；必须使用时专科评估",
    "renal": "肾功能不全禁用或减量",
    "hepatic": "肝功能不全禁用或减量",
    "monitor": "心电图（QT）、胰酶、肝肾功能、血常规；注射部位反应",
    "overdose": "QT延长、室性心律失常、胰腺炎、肝肾功能损害；立即停药、心电监护、对症支持",
    "advSystem": [
      {"sys":"心脏","items":["QT延长","室性心律失常、猝死"]},
      {"sys":"消化","items":["胰腺炎（腹痛、淀粉酶升高）","恶心、呕吐"]},
      {"sys":"肝","items":["肝酶升高"]},
      {"sys":"肾","items":["肾功能损害"]},
      {"sys":"其他","items":["注射部位疼痛","发热、皮疹"]}
    ],
    "guideline": "与两性霉素B区别：葡萄糖酸锑钠价格低、需长疗程、心脏毒性突出；脂质体两性霉素B疗效好、毒性较低，部分地区作为首选/替代。黑热病治疗应按当地药物可及性和指南选择。",
    "useTags": ["抗利什曼","黑热病","五价锑"],
    "tags": ["心脏毒性","QT延长","长疗程"],
    "diseases": ["visceral-leishmaniasis"],
    "chapters": ["chapter:pharmacology:第四十八章抗寄生虫药"],
    "quizzes": [],
    "mnemonics": [],
    "course": "pharmacology",
    "key": "drug-163"
  },
  {
    "cat": "抗寄生虫药",
    "subcat": "硝基噻唑类",
    "atc": "P01AX11",
    "mechGroup": "硝基噻唑类",
    "name": "硝唑尼特",
    "en": "Nitazoxanide",
    "brand": "硝唑尼特",
    "forms": "片剂 500mg；口服混悬剂",
    "cls": "硝基噻唑类抗寄生虫药",
    "target": "丙酮酸铁氧还蛋白氧化还原酶（PFOR）",
    "mech": "在厌氧代谢中抑制丙酮酸铁氧还蛋白氧化还原酶，阻断电子传递和能量代谢；对隐孢子虫、贾第虫、阿米巴等有作用。",
    "use": "隐孢子虫病（免疫功能正常者）；贾第虫病替代治疗；阿米巴病辅助治疗。免疫低下者（如AIDS）以免疫重建为核心，药物不能替代抗逆转录病毒治疗。",
    "t12": "约1~2h（活性代谢物替硝唑尼特）",
    "tmax": "口服后约1~3h",
    "bioavail": "口服吸收良好",
    "firstPass": "有明显首过代谢",
    "metab": "肝/肠代谢为替硝唑尼特",
    "excrete": "尿与胆汁",
    "dose": "成人常用500mg bid，连用3日；儿童按年龄/体重；具体按指南",
    "route": "口服",
    "freq": "bid，3日；免疫低下者疗程/维持按专科方案",
    "maxDose": "按指南；肝功能不全减量",
    "contraind": "对硝基噻唑类过敏禁用；妊娠/哺乳期慎用；严重肝功能不全慎用；G6PD缺乏者慎用。",
    "interact": "与华法林等蛋白结合率高的药物合用需监测；与抗酸药间隔；与甲硝唑/替硝唑不常规叠加。",
    "pregnancy": "妊娠期慎用；哺乳期用药需评估",
    "renal": "一般无需调整；严重肾功能不全慎用",
    "hepatic": "肝功能不全慎用，必要时减量",
    "monitor": "肝功能、血常规、腹泻程度和补液；免疫低下者评估免疫重建",
    "overdose": "恶心、腹泻、头晕；停药、补液、对症",
    "advSystem": [
      {"sys":"消化","items":["恶心、腹痛、腹泻"]},
      {"sys":"神经","items":["头痛、头晕"]},
      {"sys":"皮肤","items":["皮疹"]},
      {"sys":"血液","items":["G6PD缺乏者溶血（少见）"]}
    ],
    "guideline": "与甲硝唑/替硝唑区别：硝唑尼特对隐孢子虫有独特地位，甲硝唑对隐孢子虫无效；贾第虫病可作为甲硝唑/替硝唑的替代。免疫低下隐孢子虫病不能只靠药物，必须免疫重建。",
    "useTags": ["抗隐孢子虫","抗贾第虫","替代治疗"],
    "tags": ["免疫重建","G6PD慎用","3日疗程"],
    "diseases": ["cryptosporidiosis","giardiasis"],
    "chapters": ["chapter:pharmacology:第四十八章抗寄生虫药"],
    "quizzes": [],
    "mnemonics": [],
    "course": "pharmacology",
    "key": "drug-164"
  }
  ];

  DRUGS.forEach(function(d){
    if(DATA.drugs.some(function(x){return x && x.key===d.key;})){
      console.warn('[antimalarials] 跳过重复药物 key: '+d.key);
      return;
    }
    DATA.drugs.push(d);
  });

  var DISEASE_DRUGS = {
    "malaria": ["drug-158","drug-159","drug-160"],
    "visceral-leishmaniasis": ["drug-163"],
    "toxoplasmosis": ["drug-161","drug-162"],
    "cryptosporidiosis": ["drug-164"]
  };
  Object.keys(DISEASE_DRUGS).forEach(function(id){
    var d=DATA.diseases && DATA.diseases[id];
    if(!d){ console.warn('[antimalarials] 未找到疾病: '+id); return; }
    var ids=DISEASE_DRUGS[id].filter(function(k){
      return DATA.drugs.some(function(x){return x && x.key===k;});
    });
    if(ids.length !== DISEASE_DRUGS[id].length){
      console.warn('[antimalarials] 疾病 '+id+' 存在未入库 drug id');
    }
    d.drugs=ids;
  });

  var PARASITE_DRUGS = {
    "leishmania-donovani": ["drug-163"],
    "toxoplasma-gondii": ["drug-161","drug-162"],
    "cryptosporidium-spp": ["drug-164"],
    "plasmodium-vivax": ["drug-158","drug-159"],
    "plasmodium-falciparum": ["drug-160"],
    "plasmodium-malariae": ["drug-158"],
    "plasmodium-ovale": ["drug-158","drug-159"],
    "argasidae": [],
    "culicidae": [],
    "muscidae": []
  };
  Object.keys(PARASITE_DRUGS).forEach(function(id){
    var p=DATA.parasites && DATA.parasites[id];
    if(!p){ console.warn('[antimalarials] 未找到虫种: '+id); return; }
    p.drugs=PARASITE_DRUGS[id].slice();
  });

  function treatmentSection(id){
    var d=DATA.diseases && DATA.diseases[id];
    if(!d || !Array.isArray(d.sections)) return null;
    for(var i=0;i<d.sections.length;i++){
      if(d.sections[i] && d.sections[i].h==='治疗') return d.sections[i];
    }
    return null;
  }
  function appendTreatment(id, html){
    var s=treatmentSection(id);
    if(!s || typeof s.body!=='string') return;
    if(s.body.indexOf(html)===-1) s.body += html;
  }

  appendTreatment('malaria', '<p class="sub">三种抗疟药的分工（与药物库联动）</p><ul><li><b>氯喹</b>：杀红细胞内期，控制间日疟、卵形疟、三日疟的急性发作（敏感地区）。</li><li><b>伯氨喹</b>：杀肝内休眠子，根治间日疟/卵形疟、防止复发；用前必须查 G6PD，缺乏者禁用。</li><li><b>青蒿琥酯</b>：恶性疟及重症疟疾首选；静注用于凶险发作，无并发症恶性疟采用 ACT 联合疗法。</li></ul>');

  var kala=treatmentSection('visceral-leishmaniasis');
  if(kala && typeof kala.body==='string'){
    kala.body=kala.body.replace('脂质体两性霉素 B 是首选，疗效好、毒性较低。','葡萄糖酸锑钠（五价锑剂）为我国传统首选；脂质体两性霉素 B 为重要替代/部分地区首选，疗效好、毒性较低。');
  }
  var toxo=treatmentSection('toxoplasmosis');
  if(toxo && typeof toxo.body==='string'){
    toxo.body=toxo.body.replace('乙胺嘧啶联合磺胺嘧啶是经典方案，合用亚叶酸钙减少骨髓抑制。','乙胺嘧啶联合磺胺嘧啶是经典方案：乙胺嘧啶抑制二氢叶酸还原酶，磺胺嘧啶抑制二氢叶酸合成酶，双重阻断叶酸合成；合用亚叶酸钙减少骨髓抑制。');
  }
  var thel=treatmentSection('thelaziasis');
  if(thel && typeof thel.body==='string'){
    if(thel.body.indexOf('治疗以手术取出虫体为主，药物无特效')===-1){
      thel.body='<p class="sub">治疗原则</p><ul><li><b>治疗以手术取出虫体为主，药物无特效。</b></li></ul>'+thel.body;
    }
  }
})();

;
// figs-biochem-ch7.js — 生化第七章糖代谢配图挂载
(function(){
  var FIGS = {
    'kp-biochem-ch7-s1-01': [{
      fig: 'fig-01',
      src: '教材/图/biochem/ch07/fig-01.jpg',
      caption: '图7-1 糖的无氧氧化（糖酵解全途径）',
      w: 1305, h: 1400
    }],
    'kp-biochem-ch7-s2-01': [{
      fig: 'fig-01',
      src: '教材/图/biochem/ch07/fig-01.jpg',
      caption: '图7-1 糖的无氧氧化（糖酵解全途径）',
      w: 1305, h: 1400
    }],
    'kp-biochem-ch7-s3-01': [{
      fig: 'fig-06',
      src: '教材/图/biochem/ch07/fig-06.jpg',
      caption: '图7-6 丙酮酸脱氢酶复合体作用机制',
      w: 1354, h: 927
    }],
    'kp-biochem-ch7-s3-02': [
      {
        fig: 'fig-06',
        src: '教材/图/biochem/ch07/fig-06.jpg',
        caption: '图7-6 丙酮酸脱氢酶复合体作用机制',
        w: 1354, h: 927
      },
      {
        fig: 'fig-08',
        src: '教材/图/biochem/ch07/fig-08.jpg',
        caption: '图7-8 丙酮酸脱氢酶复合体的调节',
        w: 1250, h: 942
      }
    ],
    'kp-biochem-ch7-s3-03': [{
      fig: 'fig-07',
      src: '教材/图/biochem/ch07/fig-07.jpg',
      caption: '图7-7 三羧酸循环',
      w: 1400, h: 1138
    }],
    'kp-biochem-ch7-s3-04': [
      {
        fig: 'fig-07',
        src: '教材/图/biochem/ch07/fig-07.jpg',
        caption: '图7-7 三羧酸循环',
        w: 1400, h: 1138
      },
      {
        fig: 'fig-09',
        src: '教材/图/biochem/ch07/fig-09.jpg',
        caption: '图7-9 三羧酸循环的调控',
        w: 1049, h: 1061
      }
    ],
    'kp-biochem-ch7-s3-05': [{
      fig: 'fig-05',
      src: '教材/图/biochem/ch07/fig-05.jpg',
      caption: '图7-5 葡萄糖有氧氧化概况',
      w: 1400, h: 437
    }],
    'kp-biochem-ch7-s6-01': [{
      fig: 'fig-13',
      src: '教材/图/biochem/ch07/fig-13.jpg',
      caption: '图7-15 糖异生',
      w: 1002, h: 1400
    }],
    'kp-biochem-ch7-s6-02': [{
      fig: 'fig-14',
      src: '教材/图/biochem/ch07/fig-14.jpg',
      caption: '图7-16 乳酸循环（Cori循环）',
      w: 777, h: 656
    }],
    'kp-biochem-ch7-s4-01': [{
      fig: 'fig-10',
      src: '教材/图/biochem/ch07/fig-10.jpg',
      caption: '图7-10 戊糖磷酸途径',
      w: 992, h: 926
    }],
    'kp-biochem-ch7-s4-02': [{
      fig: 'fig-10',
      src: '教材/图/biochem/ch07/fig-10.jpg',
      caption: '图7-10 戊糖磷酸途径',
      w: 992, h: 926
    }],
    'kp-biochem-ch7-s5-01': [{
      fig: 'fig-11',
      src: '教材/图/biochem/ch07/fig-11.jpg',
      caption: '图7-13 糖原的合成与分解',
      w: 700, h: 756
    }],
    'kp-biochem-ch7-s5-02': [{
      fig: 'fig-11',
      src: '教材/图/biochem/ch07/fig-11.jpg',
      caption: '图7-13 糖原的合成与分解',
      w: 700, h: 756
    }],
    'kp-biochem-ch7-s7-01': [{
      fig: 'fig-12',
      src: '教材/图/biochem/ch07/fig-12.jpg',
      caption: '图7-14 糖原合成与分解关键酶的化学修饰调节',
      w: 1400, h: 961
    }],
    'kp-biochem-ch7-s8-01': [{
      fig: 'fig-03',
      src: '教材/图/biochem/ch07/fig-03.jpg',
      caption: '图7-3 果糖和甘露糖进入糖酵解',
      w: 1400, h: 795
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-biochem-ch8.js — 生化第八章脂质代谢配图挂载
(function(){
  var FIGS = {
    'kp-biochem-ch8-s2-01': [{
      fig: 'fig-01',
      src: '教材/图/biochem/ch08/fig-01.jpg',
      caption: '图8-1 脂肪动员',
      w: 1400, h: 952
    }],
    'kp-biochem-ch8-s2-02': [{
      fig: 'fig-02',
      src: '教材/图/biochem/ch08/fig-02.jpg',
      caption: '图8-2 脂肪酰CoA进入线粒体的机制（肉碱穿梭）',
      w: 1400, h: 676
    }],
    'kp-biochem-ch8-s2-03': [{
      fig: 'fig-02',
      src: '教材/图/biochem/ch08/fig-02.jpg',
      caption: '图8-2 脂肪酰CoA进入线粒体的机制（肉碱穿梭）',
      w: 1400, h: 676
    }],
    'kp-biochem-ch8-s2-04': [{
      fig: 'fig-03',
      src: '教材/图/biochem/ch08/fig-03.jpg',
      caption: '图8-3 脂肪酸的β-氧化',
      w: 864, h: 1400
    }],
    'kp-biochem-ch8-s2-07': [{
      fig: 'fig-04',
      src: '教材/图/biochem/ch08/fig-04.jpg',
      caption: '图8-4 酮体的生成',
      w: 774, h: 1301
    }],
    'kp-biochem-ch8-s2-08': [{
      fig: 'fig-04',
      src: '教材/图/biochem/ch08/fig-04.jpg',
      caption: '图8-4 酮体的生成',
      w: 774, h: 1301
    }],
    'kp-biochem-ch8-s3-01': [{
      fig: 'fig-05',
      src: '教材/图/biochem/ch08/fig-05.jpg',
      caption: '图8-5 柠檬酸-丙酮酸循环',
      w: 1234, h: 918
    }],
    'kp-biochem-ch8-s3-02': [{
      fig: 'fig-06',
      src: '教材/图/biochem/ch08/fig-06.jpg',
      caption: '图8-6 软脂酸的生物合成',
      w: 893, h: 1400
    }],
    'kp-biochem-ch8-s3-03': [{
      fig: 'fig-07',
      src: '教材/图/biochem/ch08/fig-07.jpg',
      caption: '图8-7 磷脂酶的甘油磷脂水解作用',
      w: 659, h: 500
    }],
    'kp-biochem-ch8-s4-01': [{
      fig: 'fig-08',
      src: '教材/图/biochem/ch08/fig-08.jpg',
      caption: '图8-8 胆固醇的生物合成',
      w: 1400, h: 1196
    }],
    'kp-biochem-ch8-s5-01': [
      {
        fig: 'fig-09',
        src: '教材/图/biochem/ch08/fig-09.jpg',
        caption: '图8-9 血浆脂蛋白琼脂糖凝胶电泳谱',
        w: 1302, h: 391
      },
      {
        fig: 'fig-12',
        src: '教材/图/biochem/ch08/fig-12.jpg',
        caption: '图8-12 低密度脂蛋白受体代谢途径',
        w: 1400, h: 830
      }
    ]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
// figs-biochem-ch10.js — 生化第十章生物氧化配图挂载
(function(){
  var FIGS = {
    'kp-biochem-ch10-s2-01': [{
      fig: 'fig-01',
      src: '教材/图/biochem/ch10/fig-01.jpg',
      caption: '图10-9 电子传递链的组成示意图',
      w: 1400, h: 625
    }],
    'kp-biochem-ch10-s2-02': [{
      fig: 'fig-01',
      src: '教材/图/biochem/ch10/fig-01.jpg',
      caption: '图10-9 电子传递链的组成示意图',
      w: 1400, h: 625
    }],
    'kp-biochem-ch10-s2-03': [{
      fig: 'fig-02',
      src: '教材/图/biochem/ch10/fig-02.jpg',
      caption: '图10-10 复合体Ⅲ的结构及Q循环',
      w: 1230, h: 870
    }],
    'kp-biochem-ch10-s2-04': [{
      fig: 'fig-01',
      src: '教材/图/biochem/ch10/fig-01.jpg',
      caption: '图10-9 电子传递链的组成示意图',
      w: 1400, h: 625
    }],
    'kp-biochem-ch10-s2-05': [{
      fig: 'fig-01',
      src: '教材/图/biochem/ch10/fig-01.jpg',
      caption: '图10-9 电子传递链的组成示意图',
      w: 1400, h: 625
    }],
    'kp-biochem-ch10-s2-06': [{
      fig: 'fig-01',
      src: '教材/图/biochem/ch10/fig-01.jpg',
      caption: '图10-9 电子传递链的组成示意图',
      w: 1400, h: 625
    }],
    'kp-biochem-ch10-s3-01': [{
      fig: 'fig-06',
      src: '教材/图/biochem/ch10/fig-06.jpg',
      caption: '图10-16 ATP合酶结构和质子的跨内膜流动机制模式图',
      w: 1400, h: 864
    }],
    'kp-biochem-ch10-s3-02': [{
      fig: 'fig-05',
      src: '教材/图/biochem/ch10/fig-05.jpg',
      caption: '图10-15 化学渗透假说示意图及各种抑制剂对电子传递链的影响',
      w: 1400, h: 844
    }],
    'kp-biochem-ch10-s3-03': [{
      fig: 'fig-03',
      src: '教材/图/biochem/ch10/fig-03.jpg',
      caption: '图10-13 甘油-3-磷酸穿梭',
      w: 1400, h: 783
    }],
    'kp-biochem-ch10-s3-04': [{
      fig: 'fig-04',
      src: '教材/图/biochem/ch10/fig-04.jpg',
      caption: '图10-14 苹果酸-天冬氨酸穿梭',
      w: 1400, h: 752
    }],
    'kp-biochem-ch10-s4-01': [{
      fig: 'fig-05',
      src: '教材/图/biochem/ch10/fig-05.jpg',
      caption: '图10-15 化学渗透假说示意图及各种抑制剂对电子传递链的影响',
      w: 1400, h: 844
    }],
    'kp-biochem-ch10-s4-02': [{
      fig: 'fig-05',
      src: '教材/图/biochem/ch10/fig-05.jpg',
      caption: '图10-15 化学渗透假说示意图及各种抑制剂对电子传递链的影响',
      w: 1400, h: 844
    }],
    'kp-biochem-ch10-s4-03': [{
      fig: 'fig-06',
      src: '教材/图/biochem/ch10/fig-06.jpg',
      caption: '图10-16 ATP合酶结构和质子的跨内膜流动机制模式图',
      w: 1400, h: 864
    }],
    'kp-biochem-ch10-s4-04': [{
      fig: 'fig-05',
      src: '教材/图/biochem/ch10/fig-05.jpg',
      caption: '图10-15 化学渗透假说示意图及各种抑制剂对电子传递链的影响',
      w: 1400, h: 844
    }]
  };
  for (var id in FIGS) {
    if (DATA.kp[id]) DATA.kp[id].figs = FIGS[id];
  }
})();

;
/* ===== v682 内科学 ple-22 情境补足（延迟重试） ===== */
(function () {
  var add = [
    '胸膜增厚伴限制性通气障碍者可评估胸膜剥脱术',
    '陈旧性结核胸膜增厚需与活动性胸膜炎的积液鉴别'
  ];
  function run() {
    if (typeof DATA === 'undefined' || !DATA || !DATA.kp) return false;
    var k = DATA.kp['kp-internal-ple-22'];
    if (!k) return false;
    var cli = (k.clinical || []).slice();
    add.forEach(function (x) { if (cli.indexOf(x) < 0) cli.push(x); });
    k.clinical = cli;
    k.rewrittenAt = '2026-12-11';
    window.__ple22fix = (k.clinical || []).length;
    return true;
  }
  if (!run()) {
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (run() || tries >= 40) clearInterval(timer);
    }, 500);
  }
})();

;
/* ===== 药物速查扩充 1：抗菌药物补录 20 种（人卫药理学第10版 第39~47章） ===== */
(function () {
  if (typeof DATA === 'undefined' || !DATA.drugs) return;
  if (window.__drugadd1) return;
  var ADD = [
    {
      cat: '抗菌药物', subcat: '青霉素类', atc: 'J01CA', mechGroup: 'β-内酰胺类',
      name: '氨苄西林', en: 'Ampicillin', brand: '安比西林', forms: '胶囊 0.25g；注射粉针 0.5g/1g',
      cls: '广谱氨基青霉素', target: '青霉素结合蛋白（PBP）',
      mech: '抑制细菌细胞壁肽聚糖合成，对部分革兰阴性菌有效',
      use: '呼吸道感染、尿路感染、细菌性脑膜炎、肠球菌感染、幽门螺杆菌联合方案',
      t12: '约1h', tmax: '口服约2h', bioavail: '口服约30%~55%', firstPass: '部分首过效应',
      metab: '少量肝代谢', excrete: '主要经肾排泄',
      dose: '口服 0.5~1g/次；静脉 1~2g/次', route: '口服 / 肌注 / 静脉滴注', freq: 'q6h~q8h',
      maxDose: '每日一般不超过 14g', course: '一般 7~14 天',
      contraind: '青霉素类过敏者禁用', interact: '丙磺舒升高血药浓度；不宜与氨基糖苷类同瓶混合',
      pregnancy: '可用（B类）', renal: '肾功能不全需延长给药间隔', hepatic: '肝功能不全一般无需调整',
      monitor: '用前必须皮试；警惕皮疹与过敏性休克；监测肾功能',
      overdose: '大剂量可致中枢兴奋与抽搐',
      advSystem: [{ sys: '过敏', items: ['皮疹、药物热', '过敏性休克（需皮试）'] }, { sys: '消化', items: ['恶心、腹泻'] }, { sys: '神经', items: ['大剂量致抽搐'] }],
      guideline: '肠球菌感染需与氨基糖苷类联合', useTags: ['抗感染', '呼吸道感染', '泌尿道感染', '脑膜炎'], tags: ['需皮试', '妊娠可用'],
      diseases: [], chapters: ['chapter:pharmacology:第四十章β-内酰胺类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '青霉素类', atc: 'J01CA', mechGroup: 'β-内酰胺类',
      name: '哌拉西林', en: 'Piperacillin', brand: '氧哌嗪青霉素', forms: '注射粉针 1g/2g/4g',
      cls: '抗铜绿假单胞菌青霉素', target: '青霉素结合蛋白（PBP）',
      mech: '抑制细胞壁合成，对铜绿假单胞菌与多数革兰阴性杆菌有效',
      use: '铜绿假单胞菌感染、院内获得性肺炎、腹腔感染、中性粒细胞减少伴发热',
      t12: '约1h', tmax: '静滴结束即刻', bioavail: '口服不吸收', firstPass: '不适用',
      metab: '少量肝代谢', excrete: '主要经肾排泄',
      dose: '静脉 3~4g/次（常与酶抑制剂联用）', route: '静脉滴注', freq: 'q4h~q6h',
      maxDose: '每日一般不超过 16g', course: '7~14 天，视感染而定',
      contraind: '青霉素类过敏者禁用', interact: '与氨基糖苷类联用需分开给药；与肝素合用增加出血风险',
      pregnancy: '可用（B类）', renal: '肾功能不全需减量', hepatic: '肝功能不全慎用',
      monitor: '皮试；监测肾功能与电解质；注意出血倾向',
      overdose: '大剂量致抽搐与出血',
      advSystem: [{ sys: '过敏', items: ['皮疹', '过敏性休克'] }, { sys: '血液', items: ['血小板减少', '出血倾向'] }, { sys: '神经', items: ['抽搐（肾功能不全时）'] }],
      guideline: '常与他唑巴坦组成复方用于重症感染', useTags: ['抗感染', '铜绿假单胞菌', '院内感染', '重症感染'], tags: ['需皮试', '肾需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十章β-内酰胺类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '青霉素类', atc: 'J01CF', mechGroup: 'β-内酰胺类',
      name: '苯唑西林', en: 'Oxacillin', brand: '新青霉素Ⅱ', forms: '注射粉针 0.5g/1g；胶囊 0.25g',
      cls: '耐酶青霉素', target: '青霉素结合蛋白（PBP）',
      mech: '耐β-内酰胺酶，抑制产酶金黄色葡萄球菌细胞壁合成',
      use: '产酶金黄色葡萄球菌感染、皮肤软组织感染、骨髓炎、心内膜炎',
      t12: '约0.5h', tmax: '口服约1h', bioavail: '口服约30%', firstPass: '部分首过',
      metab: '部分肝代谢', excrete: '主要经肾排泄',
      dose: '口服 0.5~1g/次；静脉 1~2g/次', route: '口服 / 肌注 / 静脉滴注', freq: 'q4h~q6h',
      maxDose: '每日一般不超过 12g', course: '7~14 天，骨髓炎需更长',
      contraind: '青霉素类过敏者禁用', interact: '丙磺舒升高浓度；与氨基糖苷类不宜同瓶',
      pregnancy: '可用（B类）', renal: '肾功能不全需延长间隔', hepatic: '肝功能不全慎用',
      monitor: '皮试；监测肝功能与血常规', overdose: '大剂量致中枢兴奋与抽搐',
      advSystem: [{ sys: '过敏', items: ['皮疹', '过敏性休克'] }, { sys: '肝', items: ['肝酶升高'] }, { sys: '消化', items: ['恶心、腹泻'] }],
      guideline: '甲氧西林敏感金黄色葡萄球菌（MSSA）首选类', useTags: ['抗感染', '皮肤软组织感染', '骨髓炎', 'MSSA'], tags: ['需皮试'],
      diseases: [], chapters: ['chapter:pharmacology:第四十章β-内酰胺类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '头孢菌素类', atc: 'J01DD', mechGroup: 'β-内酰胺类',
      name: '头孢哌酮/舒巴坦', en: 'Cefoperazone/Sulbactam', brand: '舒普深', forms: '注射粉针 1g/1g、2g/1g',
      cls: '三代头孢＋β-内酰胺酶抑制剂', target: '青霉素结合蛋白（PBP）',
      mech: '头孢哌酮抑制细胞壁合成，舒巴坦抑制β-内酰胺酶保护头孢哌酮',
      use: '院内获得性肺炎、腹腔感染、铜绿假单胞菌感染、多重耐药阴性菌感染',
      t12: '头孢哌酮约2h、舒巴坦约1h', tmax: '静滴结束即刻', bioavail: '口服不吸收', firstPass: '不适用',
      metab: '头孢哌酮主要经胆道排泄', excrete: '舒巴坦经肾排泄',
      dose: '静脉 1.5~3g/次（按 1:1 或 2:1 配比）', route: '静脉滴注', freq: 'q8h~q12h',
      maxDose: '每日一般不超过 12g', course: '7~14 天',
      contraind: '头孢菌素过敏者禁用', interact: '含硫甲基四氮唑基团，饮酒可致双硫仑样反应；与抗凝药合用增加出血',
      pregnancy: '慎用（B类）', renal: '舒巴坦需按肾功能调整', hepatic: '胆道梗阻者慎用',
      monitor: '监测凝血功能与出血倾向；监测肝功能', overdose: '出血倾向、抽搐',
      advSystem: [{ sys: '血液', items: ['凝血功能异常', '出血倾向'] }, { sys: '消化', items: ['腹泻', '伪膜性肠炎'] }, { sys: '过敏', items: ['皮疹'] }],
      guideline: '产β-内酰胺酶阴性菌感染的重要选择', useTags: ['抗感染', '院内感染', '多重耐药菌', '腹腔感染'], tags: ['高危药', '肝需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十章β-内酰胺类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '碳青霉烯类', atc: 'J01DH', mechGroup: 'β-内酰胺类',
      name: '亚胺培南/西司他丁', en: 'Imipenem/Cilastatin', brand: '泰能', forms: '注射粉针 0.5g/0.5g',
      cls: '碳青霉烯类复方', target: '青霉素结合蛋白（PBP）',
      mech: '亚胺培南抗菌谱最广，西司他丁抑制肾脱氢肽酶保护亚胺培南',
      use: '多重耐药菌重症感染、院内获得性肺炎、复杂性腹腔感染、中性粒细胞减少伴发热',
      t12: '约1h', tmax: '静滴结束即刻', bioavail: '口服不吸收', firstPass: '不适用',
      metab: '西司他丁抑制肾代谢', excrete: '主要经肾排泄',
      dose: '静脉 0.5g/次（按亚胺培南计）', route: '静脉滴注', freq: 'q6h~q8h',
      maxDose: '每日一般不超过 4g', course: '7~14 天',
      contraind: '对碳青霉烯类过敏者禁用', interact: '与丙戊酸合用显著降低其浓度，可诱发癫痫',
      pregnancy: '慎用（C类）', renal: '肾功能不全需减量', hepatic: '肝功能不全慎用',
      monitor: '监测肾功能；警惕癫痫；作为保留用药',
      overdose: '癫痫、抽搐',
      advSystem: [{ sys: '神经', items: ['癫痫、抽搐', '意识改变'] }, { sys: '消化', items: ['恶心、腹泻'] }, { sys: '过敏', items: ['皮疹'] }],
      guideline: '多重耐药菌感染的保留用药，不宜作为一线', useTags: ['抗感染', '重症感染', '多重耐药菌', '院内感染'], tags: ['高危药', '肾需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十章β-内酰胺类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '单环β-内酰胺类', atc: 'J01DB', mechGroup: 'β-内酰胺类',
      name: '氨曲南', en: 'Aztreonam', brand: '君刻单', forms: '注射粉针 0.5g/1g/2g',
      cls: '单环β-内酰胺类', target: '青霉素结合蛋白（PBP3）',
      mech: '仅对革兰阴性菌有效，与青霉素交叉过敏少',
      use: '革兰阴性杆菌感染、青霉素严重过敏者的替代、铜绿假单胞菌感染',
      t12: '约1.7h', tmax: '静滴结束即刻', bioavail: '口服不吸收', firstPass: '不适用',
      metab: '少量肝代谢', excrete: '主要经肾排泄',
      dose: '静脉 1~2g/次', route: '肌注 / 静脉滴注', freq: 'q8h',
      maxDose: '每日一般不超过 8g', course: '7~14 天',
      contraind: '对氨曲南过敏者禁用', interact: '与头孢拉定等有交叉过敏可能',
      pregnancy: '可用（B类）', renal: '肾功能不全需减量', hepatic: '肝功能不全无需调整',
      monitor: '监测肾功能与肝功能', overdose: '腹泻、皮疹',
      advSystem: [{ sys: '消化', items: ['腹泻', '恶心'] }, { sys: '过敏', items: ['皮疹'] }, { sys: '肝', items: ['肝酶升高'] }],
      guideline: '可用于青霉素严重过敏患者的阴性菌感染', useTags: ['抗感染', '革兰阴性菌', '铜绿假单胞菌'], tags: ['肾需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十章β-内酰胺类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '大环内酯类', atc: 'J01FA', mechGroup: '大环内酯类',
      name: '红霉素', en: 'Erythromycin', brand: '威霉素', forms: '肠溶片 0.125g/0.25g；注射粉针 0.25g/0.5g',
      cls: '十四元环大环内酯', target: '50S 核糖体亚基',
      mech: '抑制细菌蛋白质合成，属快速抑菌药',
      use: '支原体肺炎、衣原体感染、百日咳、军团菌病、青霉素过敏者的替代',
      t12: '约1.5~2h', tmax: '口服约2h', bioavail: '约30%~50%', firstPass: '明显首过',
      metab: '主要经肝 CYP3A4 代谢', excrete: '主要经胆汁排泄',
      dose: '口服 0.25~0.5g/次；静脉 0.5~1g/次', route: '口服 / 静脉滴注', freq: 'q6h~q8h',
      maxDose: '每日一般不超过 4g', course: '7~14 天',
      contraind: '对大环内酯类过敏者禁用', interact: '抑制 CYP3A4，升高他汀、华法林与部分抗心律失常药浓度；与延长 QT 药物叠加',
      pregnancy: '可用（B类）', renal: '一般无需调整', hepatic: '肝功能不全慎用',
      monitor: '监测肝功能与心电图 QT', overdose: '恶心、腹泻、肝功能异常',
      advSystem: [{ sys: '消化', items: ['恶心、腹痛', '腹泻'] }, { sys: '肝', items: ['肝酶升高', '胆汁淤积'] }, { sys: '心', items: ['QT 延长'] }],
      guideline: '非典型病原体感染的基础用药', useTags: ['抗感染', '支原体感染', '非典型病原体', '百日咳'], tags: ['肝需减量', 'QT延长'],
      diseases: [], chapters: ['chapter:pharmacology:第四十一章大环内酯类、林可霉素类及多肽类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '林可霉素类', atc: 'J01FF', mechGroup: '林可霉素类',
      name: '克林霉素', en: 'Clindamycin', brand: '氯洁霉素', forms: '胶囊 0.15g/0.3g；注射液 0.6g/1g',
      cls: '林可霉素类', target: '50S 核糖体亚基',
      mech: '抑制细菌蛋白质合成，对革兰阳性菌与厌氧菌有效，骨组织浓度高',
      use: '骨与关节感染、厌氧菌感染、皮肤软组织感染、青霉素过敏者的替代',
      t12: '约2.5h', tmax: '口服约1h', bioavail: '约90%', firstPass: '少量首过',
      metab: '主要经肝代谢', excrete: '经尿与胆汁排泄',
      dose: '口服 0.15~0.3g/次；静脉 0.6~1.2g/次', route: '口服 / 静脉滴注', freq: 'q6h~q8h',
      maxDose: '每日一般不超过 4.8g', course: '7~14 天',
      contraind: '林可霉素类过敏者禁用', interact: '与神经肌肉阻滞药合用可加重阻滞；不宜与止泻药洛哌丁胺同用',
      pregnancy: '慎用（B类）', renal: '一般无需调整', hepatic: '肝功能不全需减量',
      monitor: '警惕水样腹泻与伪膜性肠炎', overdose: '腹泻、电解质紊乱',
      advSystem: [{ sys: '消化', items: ['腹泻', '伪膜性肠炎（艰难梭菌）'] }, { sys: '过敏', items: ['皮疹'] }, { sys: '血液', items: ['中性粒细胞减少（少见）'] }],
      guideline: '骨组织浓度高，适合骨与关节感染', useTags: ['抗感染', '厌氧菌', '骨髓炎', '皮肤软组织感染'], tags: ['肝需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十一章大环内酯类、林可霉素类及多肽类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '氨基糖苷类', atc: 'J01GB', mechGroup: '氨基糖苷类',
      name: '妥布霉素', en: 'Tobramycin', brand: '托霉素', forms: '注射液 80mg/2ml；滴眼液 0.3%',
      cls: '氨基糖苷类', target: '30S 核糖体亚基',
      mech: '抑制蛋白质合成并破坏膜通透性，对铜绿假单胞菌作用强',
      use: '铜绿假单胞菌感染、革兰阴性杆菌感染、眼部感染（滴眼）',
      t12: '约2h', tmax: '肌注约0.5h', bioavail: '口服不吸收', firstPass: '不适用',
      metab: '极少代谢', excrete: '主要经肾排泄',
      dose: '静脉或肌注 1~1.7mg/kg/次；滴眼 1~2 滴/次', route: '肌注 / 静脉滴注 / 滴眼', freq: 'q8h（滴眼 q4h）',
      maxDose: '每日一般不超过 5mg/kg', course: '7~10 天',
      contraind: '氨基糖苷类过敏者禁用', interact: '与袢利尿药、万古霉素合用增加耳毒与肾毒',
      pregnancy: '慎用（D类，胎儿耳毒）', renal: '肾功能不全需减量并延长间隔', hepatic: '无需调整',
      monitor: '监测听力、肾功能与血药浓度', overdose: '耳聋、急性肾损伤',
      advSystem: [{ sys: '耳', items: ['高频听力下降', '眩晕'] }, { sys: '肾', items: ['肌酐升高', '蛋白尿'] }, { sys: '神经肌肉', items: ['呼吸抑制（与肌松药合用）'] }],
      guideline: '常与β-内酰胺类联用协同抗铜绿假单胞菌', useTags: ['抗感染', '铜绿假单胞菌', '革兰阴性菌'], tags: ['高危药', '肾需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十二章氨基糖苷类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '氨基糖苷类', atc: 'J01GA', mechGroup: '氨基糖苷类',
      name: '链霉素', en: 'Streptomycin', brand: '硫酸链霉素', forms: '注射粉针 0.75g/1g',
      cls: '氨基糖苷类', target: '30S 核糖体亚基',
      mech: '抑制蛋白质合成，抗结核与鼠疫作用突出',
      use: '结核病（二线）、鼠疫、兔热病、布鲁菌病联合方案',
      t12: '约2.5h', tmax: '肌注约0.5~1h', bioavail: '口服不吸收', firstPass: '不适用',
      metab: '极少代谢', excrete: '主要经肾排泄',
      dose: '肌注 0.75~1g/次', route: '肌注', freq: '每日 1 次或每周 2~3 次',
      maxDose: '每日一般不超过 1g', course: '结核治疗需按方案长疗程',
      contraind: '氨基糖苷类过敏者禁用', interact: '与其他耳毒药物合用风险叠加',
      pregnancy: '禁用（胎儿耳毒）', renal: '肾功能不全需减量', hepatic: '无需调整',
      monitor: '监测听力与肾功能；结核治疗需联合用药',
      overdose: '耳聋、呼吸抑制',
      advSystem: [{ sys: '耳', items: ['耳蜗损害不可逆', '前庭功能障碍'] }, { sys: '肾', items: ['肾小管损伤'] }, { sys: '神经', items: ['口周麻木', '神经肌肉阻滞'] }],
      guideline: '现多用于耐药结核与特定感染', useTags: ['抗感染', '肺结核', '鼠疫'], tags: ['高危药', '肾需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十二章氨基糖苷类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '四环素类', atc: 'J01AA', mechGroup: '四环素类',
      name: '米诺环素', en: 'Minocycline', brand: '美满霉素', forms: '胶囊 50mg/100mg',
      cls: '四环素类', target: '30S 核糖体亚基',
      mech: '抑制蛋白质合成，脂溶性高、组织穿透好',
      use: '痤疮、非典型病原体感染、莱姆病、耐药菌感染替代',
      t12: '约15~20h', tmax: '口服约2~3h', bioavail: '约95%', firstPass: '少量首过',
      metab: '主要经肝代谢', excrete: '经胆汁与尿排泄',
      dose: '口服 100mg/次', route: '口服', freq: 'q12h',
      maxDose: '每日一般不超过 200mg', course: '痤疮需数周至数月',
      contraind: '四环素类过敏者禁用', interact: '与钙铁镁铝制剂螯合降低吸收；与异维A酸合用增加颅内压',
      pregnancy: '禁用（胎儿牙齿与骨骼）', renal: '肾功能不全慎用', hepatic: '肝功能不全慎用',
      monitor: '警惕前庭反应与光敏；监测肝功能',
      overdose: '头晕、共济失调、肝功能异常',
      advSystem: [{ sys: '神经', items: ['头晕', '共济失调（前庭反应）'] }, { sys: '皮肤', items: ['光敏性皮炎', '色素沉着'] }, { sys: '消化', items: ['恶心、食管刺激'] }],
      guideline: '痤疮治疗的常用口服选择', useTags: ['抗感染', '痤疮', '非典型病原体'], tags: ['致畸'],
      diseases: [], chapters: ['chapter:pharmacology:第四十三章四环素类及氯霉素类'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '四环素类', atc: 'J01AA', mechGroup: '甘氨酰环素类',
      name: '替加环素', en: 'Tigecycline', brand: '泰阁', forms: '注射粉针 50mg',
      cls: '甘氨酰环素类', target: '30S 核糖体亚基',
      mech: '规避四环素外排泵与核糖体保护机制，抗菌谱广但属抑菌药',
      use: '复杂性腹腔感染、复杂性皮肤软组织感染、多重耐药菌替代治疗',
      t12: '约36h', tmax: '静滴结束即刻', bioavail: '口服不吸收', firstPass: '不适用',
      metab: '少量肝代谢', excrete: '主要经胆汁排泄',
      dose: '负荷 100mg，维持 50mg/次', route: '静脉滴注', freq: 'q12h',
      maxDose: '每日一般不超过 100mg', course: '5~14 天',
      contraind: '四环素类过敏者禁用', interact: '可延长凝血酶原时间，与华法林合用需监测',
      pregnancy: '禁用', renal: '一般无需调整', hepatic: '重度肝功能不全需减量',
      monitor: '监测肝功能与凝血功能；不用于菌血症与铜绿假单胞菌',
      overdose: '恶心呕吐、肝功能异常',
      advSystem: [{ sys: '消化', items: ['恶心、呕吐明显'] }, { sys: '肝', items: ['肝酶升高'] }, { sys: '血液', items: ['凝血酶原时间延长'] }],
      guideline: '对铜绿假单胞菌无效，不推荐用于血流感染', useTags: ['抗感染', '多重耐药菌', '腹腔感染'], tags: ['肝需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十三章四环素类及氯霉素类'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '氯霉素类', atc: 'J01BA', mechGroup: '氯霉素类',
      name: '氯霉素', en: 'Chloramphenicol', brand: '左霉素', forms: '胶囊 0.25g；注射液 0.25g/2ml；滴眼液 0.25%',
      cls: '氯霉素类', target: '50S 核糖体亚基',
      mech: '抑制细菌蛋白质合成，脂溶性高、易透过血脑屏障',
      use: '细菌性脑膜炎的替代、立克次体病、眼部感染（局部）',
      t12: '约2~3h', tmax: '口服约2h', bioavail: '约80%', firstPass: '部分首过',
      metab: '主要经肝葡萄糖醛酸结合', excrete: '经尿排泄',
      dose: '口服 0.25~0.5g/次；静脉 0.5~1g/次', route: '口服 / 静脉滴注 / 滴眼', freq: 'q6h',
      maxDose: '每日一般不超过 2g', course: '7~14 天',
      contraind: '骨髓抑制病史者禁用', interact: '抑制肝药酶，升高华法林、苯妥英钠浓度',
      pregnancy: '禁用（灰婴综合征风险）', renal: '肾功能不全慎用', hepatic: '肝功能不全需减量',
      monitor: '定期查血常规；新生儿禁用',
      overdose: '骨髓抑制、循环衰竭',
      advSystem: [{ sys: '血液', items: ['可逆性骨髓抑制', '再生障碍性贫血（罕见、不可逆）'] }, { sys: '新生儿', items: ['灰婴综合征'] }, { sys: '消化', items: ['恶心、腹泻'] }],
      guideline: '因血液毒性现已限制使用', useTags: ['抗感染', '脑膜炎', '立克次体病'], tags: ['高危药', '妊娠禁用'],
      diseases: [], chapters: ['chapter:pharmacology:第四十三章四环素类及氯霉素类'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '氟喹诺酮类', atc: 'J01MA', mechGroup: '氟喹诺酮类',
      name: '环丙沙星', en: 'Ciprofloxacin', brand: '悉复欢', forms: '片 0.25g/0.5g；注射液 0.2g/100ml',
      cls: '第二代氟喹诺酮', target: 'DNA 旋转酶与拓扑异构酶Ⅳ',
      mech: '抑制细菌 DNA 复制而杀菌，对铜绿假单胞菌作用强',
      use: '泌尿道感染、肠道感染、铜绿假单胞菌感染、骨与关节感染',
      t12: '约4h', tmax: '口服约1~1.5h', bioavail: '约70%', firstPass: '少量首过',
      metab: '部分肝代谢', excrete: '主要经肾排泄',
      dose: '口服 0.25~0.5g/次；静脉 0.2~0.4g/次', route: '口服 / 静脉滴注', freq: 'q12h',
      maxDose: '每日一般不超过 1.5g', course: '7~14 天',
      contraind: '喹诺酮类过敏者禁用；儿童与孕妇禁用', interact: '含铝镁钙抗酸药降低吸收；与茶碱合用升高茶碱浓度',
      pregnancy: '禁用（软骨损害）', renal: '肾功能不全需减量', hepatic: '肝功能不全慎用',
      monitor: '警惕肌腱炎与跟腱断裂、QT 延长、中枢兴奋',
      overdose: '抽搐、肾损伤',
      advSystem: [{ sys: '肌肉骨骼', items: ['肌腱炎', '跟腱断裂'] }, { sys: '神经', items: ['头晕', '抽搐（少见）'] }, { sys: '消化', items: ['恶心、腹泻'] }],
      guideline: '铜绿假单胞菌感染的常用联合用药', useTags: ['抗感染', '泌尿道感染', '铜绿假单胞菌', '肠道感染'], tags: ['高危药', '肾需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十四章人工合成抗菌药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '氟喹诺酮类', atc: 'J01MA', mechGroup: '氟喹诺酮类',
      name: '莫西沙星', en: 'Moxifloxacin', brand: '拜复乐', forms: '片 0.4g；注射液 0.4g/250ml',
      cls: '第四代氟喹诺酮', target: 'DNA 旋转酶与拓扑异构酶Ⅳ',
      mech: '抑制 DNA 复制，兼覆盖革兰阳性菌、非典型病原与厌氧菌',
      use: '社区获得性肺炎、急性细菌性鼻窦炎、复杂腹腔感染、皮肤软组织感染',
      t12: '约12h', tmax: '口服约1~2h', bioavail: '约91%', firstPass: '少量首过',
      metab: '经肝葡萄糖醛酸结合与硫酸结合', excrete: '经尿与粪便双通道',
      dose: '口服或静脉 0.4g/次', route: '口服 / 静脉滴注', freq: '每日 1 次',
      maxDose: '每日 0.4g', course: '7~14 天',
      contraind: '喹诺酮类过敏者禁用；QT 延长者禁用', interact: '与胺碘酮等延长 QT 药物叠加；与含铝镁抗酸药降低吸收',
      pregnancy: '禁用', renal: '一般无需调整', hepatic: '肝功能不全慎用',
      monitor: '监测心电图 QT；尿中浓度低，不用于尿路感染',
      overdose: 'QT 延长、抽搐',
      advSystem: [{ sys: '心', items: ['QT 间期延长', '尖端扭转'] }, { sys: '肝', items: ['肝酶升高', '肝衰竭（罕见）'] }, { sys: '神经', items: ['头晕、失眠'] }],
      guideline: '社区获得性肺炎的常用选择，尿路感染不首选', useTags: ['抗感染', '呼吸道感染', '非典型病原体'], tags: ['QT延长', '肝需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十四章人工合成抗菌药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '硝基呋喃类', atc: 'J01XE', mechGroup: '硝基呋喃类',
      name: '呋喃妥因', en: 'Nitrofurantoin', brand: '呋喃坦啶', forms: '肠溶片 50mg/100mg',
      cls: '硝基呋喃类', target: '细菌氧化还原酶系统',
      mech: '在细菌内还原产生自由基，破坏 DNA 与蛋白合成',
      use: '单纯性下尿路感染、复发性尿路感染预防',
      t12: '约0.3~1h', tmax: '口服约1h', bioavail: '约40%', firstPass: '部分首过',
      metab: '组织内迅速代谢', excrete: '尿中浓度高，主要经肾排泄',
      dose: '预防 50~100mg/次；治疗 100mg/次', route: '口服', freq: 'q6h（预防每晚 1 次）',
      maxDose: '每日一般不超过 400mg', course: '治疗 5~7 天',
      contraind: '肾功能明显减退者禁用；足月孕妇禁用', interact: '与丙磺舒合用降低尿中浓度',
      pregnancy: '妊娠晚期禁用', renal: '肾功能不全无效且风险增加', hepatic: '肝功能不全慎用',
      monitor: '长期使用警惕肺纤维化与周围神经病变',
      overdose: '恶心、呕吐',
      advSystem: [{ sys: '肺', items: ['急性肺炎型反应', '肺纤维化（长期）'] }, { sys: '神经', items: ['周围神经病变'] }, { sys: '消化', items: ['恶心、腹泻'] }],
      guideline: '仅适用于下尿路感染，不用于肾盂肾炎', useTags: ['抗感染', '尿路感染', '泌尿道感染'], tags: ['肾需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十四章人工合成抗菌药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '其他抗生素', atc: 'J01XX', mechGroup: '磷霉素类',
      name: '磷霉素', en: 'Fosfomycin', brand: '福赐美仙', forms: '注射粉针 1g/2g；散剂 3g',
      cls: '磷霉素类', target: 'MurA 酶（UDP-NAG 烯醇丙酮酸转移酶）',
      mech: '阻断细菌细胞壁合成早期步骤，与其他抗生素无交叉耐药',
      use: '单纯性尿路感染（单次口服）、多重耐药菌联合治疗',
      t12: '约5.7h（静脉）', tmax: '口服约2h', bioavail: '口服约40%', firstPass: '不显著',
      metab: '几乎不代谢', excrete: '主要经肾排泄',
      dose: '口服散剂 3g 单次；静脉 4~8g/次', route: '口服 / 静脉滴注', freq: '单次或 q8h~q12h',
      maxDose: '每日一般不超过 16g', course: '尿路感染单次；重症 7~14 天',
      contraind: '磷霉素过敏者禁用', interact: '与甲氧氯普胺合用降低血药浓度',
      pregnancy: '慎用（B类）', renal: '肾功能不全需减量', hepatic: '无需调整',
      monitor: '监测电解质与肾功能', overdose: '腹泻、低钾',
      advSystem: [{ sys: '消化', items: ['腹泻', '恶心'] }, { sys: '电解', items: ['低钾血症'] }, { sys: '局部', items: ['静脉炎'] }],
      guideline: '多重耐药菌联合方案的组成之一', useTags: ['抗感染', '尿路感染', '多重耐药菌'], tags: ['肾需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第三十九章抗菌药物概论'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '抗真菌药', atc: 'J02AA', mechGroup: '多烯类',
      name: '两性霉素B', en: 'Amphotericin B', brand: '庐山霉素', forms: '注射粉针 25mg/50mg；脂质体 50mg',
      cls: '多烯类抗真菌药', target: '真菌细胞膜麦角固醇',
      mech: '结合麦角固醇形成孔道，破坏真菌细胞膜通透性',
      use: '隐球菌脑膜炎、侵袭性曲霉病、系统性念珠菌感染、黑热病',
      t12: '约15天（终末相）', tmax: '静滴结束即刻', bioavail: '口服不吸收', firstPass: '不适用',
      metab: '少量代谢', excrete: '缓慢经肾排泄',
      dose: '静脉起始 0.02~0.1mg/kg，逐日递增至 0.5~0.7mg/kg', route: '静脉滴注（需避光）', freq: '每日 1 次或隔日',
      maxDose: '每日一般不超过 1mg/kg', course: '数周至数月',
      contraind: '对多烯类过敏者禁用', interact: '与氨基糖苷类、环孢素、顺铂合用增加肾毒；与洋地黄合用致低钾相关毒性',
      pregnancy: '慎用（B类）', renal: '肾功能不全需减量', hepatic: '肝功能不全慎用',
      monitor: '监测血钾、血镁、肌酐；缓慢滴注防输液反应',
      overdose: '急性肾损伤、低钾、心律失常',
      advSystem: [{ sys: '肾', items: ['肾小管损伤', '低钾低镁'] }, { sys: '输液反应', items: ['寒战、高热', '头痛、恶心'] }, { sys: '血液', items: ['贫血', '血小板减少'] }],
      guideline: '隐球菌脑膜炎诱导期常联合氟胞嘧啶', useTags: ['抗感染', '隐球菌病', '念珠菌病', '重症感染'], tags: ['高危药', '肾毒性', '需预处理'],
      diseases: [], chapters: ['chapter:pharmacology:第四十六章抗真菌药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '抗真菌药', atc: 'J02AC', mechGroup: '三唑类',
      name: '伏立康唑', en: 'Voriconazole', brand: '威凡', forms: '片 50mg/200mg；注射粉针 200mg',
      cls: '三唑类抗真菌药', target: '14α-去甲基化酶（CYP51）',
      mech: '抑制麦角固醇合成，是侵袭性曲霉病的首选',
      use: '侵袭性曲霉病、念珠菌血症、侵袭性念珠菌病、严重真菌感染',
      t12: '约6h', tmax: '口服约1~2h', bioavail: '约90%', firstPass: '部分首过',
      metab: '主要经肝 CYP2C19 代谢', excrete: '经尿排泄代谢物',
      dose: '负荷 6mg/kg q12h×2 次，维持 4mg/kg q12h', route: '口服 / 静脉滴注', freq: 'q12h',
      maxDose: '按体重与浓度调整', course: '数周至数月',
      contraind: '对三唑类过敏者禁用', interact: '抑制 CYP3A4/2C19，升高他克莫司、华法林、他汀浓度；利福平显著降低其浓度',
      pregnancy: '慎用（D类）', renal: '静脉制剂需注意赋形剂蓄积', hepatic: '肝功能不全需减量',
      monitor: '监测血药浓度、肝功能与视力',
      overdose: '视觉异常、肝损害、QT 延长',
      advSystem: [{ sys: '眼', items: ['短暂视觉异常', '畏光'] }, { sys: '肝', items: ['肝酶升高'] }, { sys: '皮肤', items: ['光敏反应', '皮疹'] }],
      guideline: '侵袭性曲霉病一线用药', useTags: ['抗感染', '曲霉病', '念珠菌病', '重症感染'], tags: ['需TDM', '肝需减量', '高危药'],
      diseases: [], chapters: ['chapter:pharmacology:第四十六章抗真菌药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '抗真菌药', atc: 'J02AX', mechGroup: '棘白菌素类',
      name: '卡泊芬净', en: 'Caspofungin', brand: '科赛斯', forms: '注射粉针 50mg/70mg',
      cls: '棘白菌素类', target: 'β-1,3-葡聚糖合成酶',
      mech: '抑制真菌细胞壁合成，对念珠菌与曲霉有效，对隐球菌无效',
      use: '念珠菌血症、侵袭性念珠菌病、侵袭性曲霉病替代、经验性抗真菌治疗',
      t12: '约9~11h', tmax: '静滴结束即刻', bioavail: '口服不吸收', firstPass: '不适用',
      metab: '经肝代谢', excrete: '经尿与粪便排泄代谢物',
      dose: '负荷 70mg，维持 50mg/次', route: '静脉滴注（不少于 1 小时）', freq: '每日 1 次',
      maxDose: '每日一般不超过 70mg', course: '2~4 周或更长',
      contraind: '对棘白菌素类过敏者禁用', interact: '与环孢素合用升高环孢素浓度；利福平降低其浓度',
      pregnancy: '慎用（C类）', renal: '一般无需调整', hepatic: '肝功能不全需减量',
      monitor: '监测肝功能；注意输注反应',
      overdose: '肝酶升高、皮疹',
      advSystem: [{ sys: '肝', items: ['肝酶升高'] }, { sys: '消化', items: ['恶心、腹泻'] }, { sys: '输液反应', items: ['静脉炎', '面部潮红'] }],
      guideline: '念珠菌血症的一线选择', useTags: ['抗感染', '念珠菌病', '重症感染'], tags: ['肝需减量', '高危药'],
      diseases: [], chapters: ['chapter:pharmacology:第四十六章抗真菌药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '抗真菌药', atc: 'J02AA', mechGroup: '丙烯胺类',
      name: '特比萘芬', en: 'Terbinafine', brand: '兰美抒', forms: '片 125mg/250mg；乳膏 1%',
      cls: '丙烯胺类抗真菌药', target: '角鲨烯环氧化酶',
      mech: '抑制麦角固醇合成早期步骤，对皮肤癣菌杀菌作用强',
      use: '皮肤癣菌感染、甲真菌病、体股癣与足癣',
      t12: '约12~17h', tmax: '口服约2h', bioavail: '约40%（首过明显）', firstPass: '明显首过',
      metab: '主要经肝代谢', excrete: '经尿排泄代谢物',
      dose: '口服 250mg/次（甲真菌病）；外用每日 1~2 次', route: '口服 / 外用', freq: '每日 1 次',
      maxDose: '每日 250mg', course: '甲真菌病 6~12 周，皮肤癣 2~4 周',
      contraind: '对丙烯胺类过敏者禁用', interact: '抑制 CYP2D6，影响三环类抗抑郁药与部分β阻断药代谢',
      pregnancy: '慎用（B类）', renal: '肾功能不全需减量', hepatic: '肝功能不全禁用或慎用',
      monitor: '监测肝功能；出现肝损害症状停药',
      overdose: '恶心、腹痛、肝酶升高',
      advSystem: [{ sys: '肝', items: ['肝酶升高', '肝衰竭（罕见）'] }, { sys: '皮肤', items: ['皮疹', '味觉障碍'] }, { sys: '消化', items: ['恶心、腹胀'] }],
      guideline: '甲真菌病口服治疗常用药', useTags: ['抗感染', '皮肤癣菌', '甲真菌病'], tags: ['肝需减量'],
      diseases: [], chapters: ['chapter:pharmacology:第四十六章抗真菌药'], quizzes: [], mnemonics: []
    }
  ];
  if (ADD.length !== 21) return;
  ADD.forEach(function (d) {
    if (!DATA.drugs.some(function (x) { return x.name === d.name; })) DATA.drugs.push(d);
  });
  var PYEXT = {
    '氨苄西林': 'abxl', '哌拉西林': 'plxl', '苯唑西林': 'bzxl', '头孢哌酮/舒巴坦': 'tbpk', '亚胺培南/西司他丁': 'yapn',
    '氨曲南': 'aqn', '红霉素': 'hms', '克林霉素': 'klms', '妥布霉素': 'tbms', '链霉素': 'lms',
    '米诺环素': 'mnhs', '替加环素': 'tjhs', '氯霉素': 'lms2', '环丙沙星': 'hbsx', '莫西沙星': 'mxsx',
    '呋喃妥因': 'fmty', '磷霉素': 'lms3', '两性霉素B': 'lxmsb', '伏立康唑': 'flkz', '卡泊芬净': 'kbfj', '特比萘芬': 'tbnf'
  };
  try {
    if (typeof PY !== 'undefined' && typeof pyIdx !== 'undefined') {
      Object.keys(PYEXT).forEach(function (k) {
        var v = PYEXT[k];
        PY[k] = v;
        pyIdx[v] = (pyIdx[v] || []).concat([k]);
      });
    }
  } catch (e) {}
  try {
    if (typeof KNOWN_DRUGS !== 'undefined') {
      Object.keys(KNOWN_DRUGS).forEach(function (k) {
        KNOWN_DRUGS[k] = (KNOWN_DRUGS[k] || []).filter(function (n) {
          return !DATA.drugs.some(function (d) { return d.name === n; });
        });
      });
    }
  } catch (e) {}
  window.__drugadd1 = 1;
})();

;
/* ===== 药物速查扩充 1b：为新增 21 种抗菌药补“同类比较 / 医保与用药” ===== */
(function () {
  if (typeof DATA === 'undefined' || !DATA.drugs) return;
  if (window.__drugadd1b) return;
  var EXT = {
    '氨苄西林': ['较青霉素G抗菌谱广，对革兰阴性菌有效；较阿莫西林口服吸收差，重症多用静脉', '医保甲类（注射剂）'],
    '哌拉西林': ['对铜绿假单胞菌强于氨苄西林，需与酶抑制剂联用；不亚于替卡西林', '医保乙类（注射剂）'],
    '苯唑西林': ['耐青霉素酶，专攻产酶金黄色葡萄球菌；对MRSA无效', '医保甲类（注射剂）'],
    '头孢哌酮/舒巴坦': ['覆盖铜绿假单胞菌强于头孢曲松，但凝血影响明显；较哌拉西林/他唑巴坦出血风险高', '医保乙类（注射剂）'],
    '亚胺培南/西司他丁': ['抗菌谱最广，对ESBL与产酶菌优于三代头孢；癫痫风险高于美罗培南', '医保乙类（注射剂，限重症感染）'],
    '氨曲南': ['仅覆盖革兰阴性菌，不覆盖阳性菌与厌氧菌；青霉素过敏者可选用', '医保乙类（注射剂）'],
    '红霉素': ['抗菌谱与阿奇霉素相近，但半衰期短、胃肠道反应更重；为CYP3A4强抑制剂', '医保甲类'],
    '克林霉素': ['对厌氧菌与革兰阳性菌优于红霉素，骨组织浓度高；不覆盖支原体', '医保甲类'],
    '妥布霉素': ['抗铜绿假单胞菌强于庆大霉素，耳毒性略低；肾毒性与氨基糖苷类相同', '医保乙类（注射剂、滴眼液甲类）'],
    '链霉素': ['抗结核作用弱于异烟肼，耳毒性不可逆；现为二线用药', '医保甲类（注射剂）'],
    '米诺环素': ['脂溶性高于多西环素，前庭反应更明显；两者均禁用于孕妇与儿童', '医保乙类'],
    '替加环素': ['覆盖MRSA与产ESBL菌，但对铜绿假单胞菌无效；属抑菌药，不宜用于菌血症', '医保乙类（限复杂性感染）'],
    '氯霉素': ['易透过血脑屏障，但骨髓毒性限制使用；儿科与新生儿禁用', '医保甲类（滴眼液）'],
    '环丙沙星': ['抗铜绿假单胞菌在喹诺酮中最强，但覆盖阳性菌与厌氧菌不如莫西沙星', '医保甲类'],
    '莫西沙星': ['覆盖阳性菌、厌氧菌与非典型病原，尿中浓度低不用于尿路感染；QT延长风险高于环丙沙星', '医保乙类'],
    '呋喃妥因': ['尿中浓度高，仅适用于下尿路感染；不用于肾盂肾炎与肾功能不全者', '医保甲类'],
    '磷霉素': ['抗菌谱广、无交叉耐药，单次口服可治单纯性尿路感染；抗菌力较弱需联合', '医保乙类'],
    '两性霉素B': ['抗真菌谱最广、疗效最确切，但肾毒性与输液反应明显；脂质体制剂毒性低、价格高', '医保乙类（限真菌感染）'],
    '伏立康唑': ['抗曲霉优于氟康唑，可口服序贯；视觉异常与肝毒性需监测浓度', '医保乙类（限侵袭性真菌病）'],
    '卡泊芬净': ['对念珠菌杀菌、对隐球菌无效；肝毒性低于唑类，价格较高', '医保乙类（限重症真菌感染）'],
    '特比萘芬': ['对皮肤癣菌杀菌力强于唑类外用，甲真菌病疗程短；对念珠菌作用弱', '医保乙类']
  };
  Object.keys(EXT).forEach(function (nm) {
    var d = DATA.drugs.filter(function (x) { return x.name === nm; })[0];
    if (!d) return;
    if (!d.compare) d.compare = EXT[nm][0];
    if (!d.insurance) d.insurance = EXT[nm][1];
  });
  window.__drugadd1b = 1;
})();

;
/* ===== 药物速查扩充 2：抗病毒 6 种 + 心血管 8 种 + 血液 3 种 + 内分泌 3 种 ===== */
(function () {
  if (typeof DATA === 'undefined' || !DATA.drugs) return;
  if (window.__drugadd2) return;
  var ADD = [
    {
      cat: '抗病毒药', subcat: '核苷（酸）类抗病毒药', atc: 'J05AB', mechGroup: '核苷类抗疱疹病毒药',
      name: '阿昔洛韦', en: 'Aciclovir', brand: '无环鸟苷', forms: '片 0.2g；注射粉针 0.25g/0.5g；软膏 3%',
      cls: '核苷类抗疱疹病毒药', target: '病毒 DNA 聚合酶',
      mech: '在病毒胸苷激酶作用下磷酸化，抑制病毒 DNA 聚合酶并终止链延长',
      use: '单纯疱疹病毒感染、生殖器疱疹、带状疱疹、水痘、疱疹性脑炎',
      t12: '约2.5~3h', tmax: '口服约1.5~2h', bioavail: '约15%~20%', firstPass: '明显首过',
      metab: '少量肝代谢', excrete: '主要经肾排泄',
      dose: '口服 0.2~0.4g/次；静脉 5~10mg/kg/次', route: '口服 / 静脉滴注 / 外用', freq: '每日 5 次或 q8h',
      maxDose: '按体重与肾功能调整', course: '7~10 天，疱疹性脑炎 14~21 天',
      contraind: '对阿昔洛韦过敏者禁用', interact: '与丙磺舒合用升高血药浓度；与肾毒性药物合用加重肾损',
      pregnancy: '慎用（B类）', renal: '肾功能不全需减量并延长间隔', hepatic: '一般无需调整',
      monitor: '静脉给药需充分水化，警惕结晶性肾病',
      overdose: '急性肾损伤、神经毒性',
      advSystem: [{ sys: '肾', items: ['结晶性肾病（静脉给药）'] }, { sys: '神经', items: ['震颤、意识模糊（肾功能不全时）'] }, { sys: '消化', items: ['恶心、腹泻'] }],
      guideline: '疱疹性脑炎与新生儿疱疹首选静脉给药', useTags: ['抗病毒', '单纯疱疹', '带状疱疹', '水痘'], tags: ['肾需减量', '需水化'],
      compare: '较更昔洛韦抗疱疹病毒更强、骨髓抑制更轻；对巨细胞病毒作用弱',
      insurance: '医保甲类（口服、注射剂）',
      diseases: [], chapters: ['chapter:pharmacology:第四十五章抗病毒药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗病毒药', subcat: '核苷（酸）类抗病毒药', atc: 'J05AB', mechGroup: '核苷类抗巨细胞病毒药',
      name: '更昔洛韦', en: 'Ganciclovir', brand: '丙氧鸟苷', forms: '注射粉针 0.25g/0.5g；胶囊 0.25g',
      cls: '核苷类抗巨细胞病毒药', target: '病毒 DNA 聚合酶',
      mech: '竞争性抑制病毒 DNA 聚合酶并终止链延长，抗巨细胞病毒强于阿昔洛韦',
      use: '巨细胞病毒视网膜炎、器官移植后巨细胞病毒预防、严重巨细胞病毒感染',
      t12: '约2.5~4h', tmax: '口服约2h', bioavail: '约6%~9%', firstPass: '明显首过',
      metab: '少量代谢', excrete: '主要经肾排泄',
      dose: '诱导 5mg/kg q12h；维持 5mg/kg 每日 1 次', route: '静脉滴注', freq: 'q12h 或每日 1 次',
      maxDose: '按肾功能调整', course: '诱导 2~3 周，维持数周至数月',
      contraind: '对更昔洛韦过敏者禁用', interact: '与齐多夫定、去羟肌苷合用增加骨髓抑制；与丙磺舒升高浓度',
      pregnancy: '禁用（致畸）', renal: '肾功能不全需减量', hepatic: '一般无需调整',
      monitor: '定期查血常规与肾功能；妊娠期禁用',
      overdose: '骨髓抑制、肾损伤、抽搐',
      advSystem: [{ sys: '血液', items: ['中性粒细胞减少', '血小板减少'] }, { sys: '肾', items: ['肌酐升高'] }, { sys: '生殖', items: ['男性精子生成抑制'] }],
      guideline: '器官移植后巨细胞病毒预防的一线用药', useTags: ['抗病毒', '巨细胞病毒', '免疫抑制'], tags: ['高危药', '骨髓抑制', '肾需减量'],
      compare: '抗巨细胞病毒强于阿昔洛韦，但骨髓抑制明显；口服生物利用度极低需静脉给药',
      insurance: '医保乙类（限巨细胞病毒感染）',
      diseases: [], chapters: ['chapter:pharmacology:第四十五章抗病毒药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗病毒药', subcat: '神经氨酸酶抑制剂', atc: 'J05AH', mechGroup: '神经氨酸酶抑制剂',
      name: '奥司他韦', en: 'Oseltamivir', brand: '达菲', forms: '胶囊 75mg；颗粒剂 15mg/25mg',
      cls: '流感病毒神经氨酸酶抑制剂', target: '流感病毒神经氨酸酶',
      mech: '抑制神经氨酸酶，阻止病毒颗粒释放与扩散',
      use: '甲型与乙型流行性感冒的治疗与预防',
      t12: '约6~10h（活性代谢物）', tmax: '口服约3~4h', bioavail: '约80%', firstPass: '少量首过',
      metab: '经肝酯酶转化为活性代谢物', excrete: '主要经肾排泄',
      dose: '治疗 75mg/次；预防 75mg 每日 1 次', route: '口服', freq: 'q12h，疗程 5 天',
      maxDose: '每日不超过 150mg', course: '治疗 5 天，预防 7~10 天',
      contraind: '对奥司他韦过敏者禁用', interact: '与丙磺舒合用升高代谢物浓度',
      pregnancy: '可用（C类，流感重症获益大于风险）', renal: '肾功能不全需减量', hepatic: '轻中度无需调整',
      monitor: '发病 48 小时内使用效果最好；警惕神经精神症状',
      overdose: '恶心呕吐、头晕',
      advSystem: [{ sys: '消化', items: ['恶心、呕吐'] }, { sys: '神经精神', items: ['幻觉、谵妄（少见）'] }, { sys: '皮肤', items: ['皮疹'] }],
      guideline: '高危人群与重症流感应尽早使用，不必等病毒检测结果', useTags: ['抗病毒', '流感', '甲型流感'], tags: ['肾需减量', '妊娠可用'],
      compare: '较金刚烷胺抗流感谱更广、耐药率低；需在发病 48 小时内使用',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第四十五章抗病毒药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗病毒药', subcat: '核苷（酸）类抗病毒药', atc: 'J05AB', mechGroup: '广谱核苷类抗病毒药',
      name: '利巴韦林', en: 'Ribavirin', brand: '病毒唑', forms: '片 0.1g/0.2g；注射剂 0.1g/1ml；颗粒剂',
      cls: '广谱核苷类抗病毒药', target: 'IMP 脱氢酶与病毒 RNA 聚合酶',
      mech: '抑制次黄嘌呤核苷酸脱氢酶耗竭 GTP，并干扰病毒 RNA 合成与帽结构',
      use: '呼吸道合胞病毒肺炎（雾化）、丙型肝炎联合方案、病毒性出血热',
      t12: '约20~36h', tmax: '口服约1.5h', bioavail: '约45%~65%', firstPass: '部分首过',
      metab: '主要经肝代谢', excrete: '经尿与粪便排泄',
      dose: '口服 0.2g/次；雾化 20mg/ml 每次 2ml', route: '口服 / 静脉滴注 / 雾化', freq: 'q8h 或每日雾化 2~3 次',
      maxDose: '每日不超过 1g（成人常规）', course: '呼吸道合胞病毒 3~7 天',
      contraind: '孕妇禁用；严重贫血者禁用', interact: '与硫唑嘌呤合用增加肝毒；与齐多夫定合用加重贫血',
      pregnancy: '禁用（致畸）', renal: '肾功能不全需减量', hepatic: '肝功能不全慎用',
      monitor: '监测血红蛋白与胆红素；育龄期需避孕',
      overdose: '溶血性贫血、心律失常',
      advSystem: [{ sys: '血液', items: ['溶血性贫血', '白细胞减少'] }, { sys: '呼吸', items: ['雾化致支气管痉挛'] }, { sys: '皮肤', items: ['皮疹'] }],
      guideline: '丙肝已由直接抗病毒药替代，利巴韦林退为辅助', useTags: ['抗病毒', '呼吸道合胞病毒', '丙肝'], tags: ['致畸', '妊娠禁用'],
      compare: '广谱但疗效有限，现主要用于呼吸道合胞病毒与出血热；溶血为主要限制',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第四十五章抗病毒药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗病毒药', subcat: '抗 HIV 药（核苷酸类逆转录酶抑制剂）', atc: 'J05AF', mechGroup: '核苷酸类逆转录酶抑制剂',
      name: '替诺福韦', en: 'Tenofovir', brand: '韦瑞德', forms: '片 300mg（富马酸替诺福韦二吡呋酯）',
      cls: '核苷酸类逆转录酶抑制剂（NtRTI）', target: 'HIV 逆转录酶与 HBV 聚合酶',
      mech: '活性代谢物竞争性抑制逆转录酶并终止 DNA 链延长',
      use: 'HIV 感染联合抗逆转录病毒治疗、慢性乙型肝炎',
      t12: '约12~17h（细胞内更长）', tmax: '口服约1~2h', bioavail: '约25%（空腹）', firstPass: '少量首过',
      metab: '经肾排泄为主，少量代谢', excrete: '主要经肾小球滤过与主动分泌',
      dose: '300mg/次', route: '口服', freq: '每日 1 次',
      maxDose: '每日 300mg', course: '长期用药',
      contraind: '对替诺福韦过敏者禁用', interact: '与去羟肌苷合用毒性增加；与肾毒性药物合用风险叠加',
      pregnancy: '可用（B类）', renal: '肾功能不全需减量或延长间隔', hepatic: '一般无需调整',
      monitor: '监测肾功能、尿蛋白与骨密度',
      overdose: '肾小管损伤、低磷血症',
      advSystem: [{ sys: '肾', items: ['近端肾小管损伤', '肌酐升高'] }, { sys: '骨骼', items: ['骨密度下降'] }, { sys: '消化', items: ['恶心、腹泻'] }],
      guideline: 'HIV 一线联合方案与乙肝抗病毒的核心药物', useTags: ['抗病毒', '乙肝', 'HIV'], tags: ['肾需减量', '妊娠可用'],
      compare: '抗 HBV 强于拉米夫定、耐药率低；肾与骨毒性高于恩替卡韦',
      insurance: '医保乙类（限 HIV 与乙肝）',
      diseases: [], chapters: ['chapter:pharmacology:第四十五章抗病毒药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗病毒药', subcat: '抗丙肝药（DAA）', atc: 'J05AP', mechGroup: 'NS5B 聚合酶抑制剂',
      name: '索磷布韦', en: 'Sofosbuvir', brand: '索华迪', forms: '片 400mg',
      cls: '丙肝直接抗病毒药（核苷类 NS5B 抑制剂）', target: 'HCV NS5B RNA 聚合酶',
      mech: '活性代谢物嵌入病毒 RNA 链并终止延长，属泛基因型药物',
      use: '慢性丙型肝炎（各基因型），常与 NS5A 抑制剂或利巴韦林联用',
      t12: '约0.5~1h（母药）、约27h（代谢物）', tmax: '口服约0.5~1h', bioavail: '约80%', firstPass: '少量首过',
      metab: '主要经肝代谢为活性核苷', excrete: '主要经肾排泄代谢物',
      dose: '400mg/次', route: '口服', freq: '每日 1 次',
      maxDose: '每日 400mg', course: '12 周（按方案）',
      contraind: '对索磷布韦过敏者禁用；与胺碘酮合用禁用', interact: '与胺碘酮合用可致严重心动过缓；利福平降低其浓度；避免与圣约翰草同用',
      pregnancy: '慎用（数据有限）', renal: '重度肾功能不全慎用', hepatic: '肝硬化失代偿期需评估',
      monitor: '治疗前查 HCV RNA 与基因型；监测肝功能与心律',
      overdose: '心动过缓、肝功能异常',
      advSystem: [{ sys: '心', items: ['与胺碘酮合用致心动过缓'] }, { sys: '消化', items: ['恶心、头痛'] }, { sys: '肝', items: ['肝酶升高'] }],
      guideline: '泛基因型方案的骨架药物，治愈率高于 95%', useTags: ['抗病毒', '丙肝'], tags: ['需基因检测', '高危药'],
      compare: '较早期干扰素方案疗程短、治愈率高；需与 NS5A 抑制剂联合',
      insurance: '医保乙类（限丙肝）',
      diseases: [], chapters: ['chapter:pharmacology:第四十五章抗病毒药'], quizzes: [], mnemonics: []
    },
    {
      cat: '心血管系统', subcat: '硝酸酯类', atc: 'C01DA', mechGroup: '有机硝酸酯类',
      name: '单硝酸异山梨酯', en: 'Isosorbide Mononitrate', brand: '鲁南欣康', forms: '片 20mg/40mg；缓释片 40mg/60mg',
      cls: '长效硝酸酯类', target: '血管平滑肌可溶性鸟苷酸环化酶',
      mech: '释放 NO 激活鸟苷酸环化酶，升高 cGMP 扩张静脉与冠状动脉',
      use: '冠心病心绞痛的长期预防、心肌梗死后抗心绞痛治疗、慢性心力衰竭辅助',
      t12: '约4~5h', tmax: '口服约1~2h', bioavail: '约90%（无首过）', firstPass: '无明显首过',
      metab: '肝内脱硝基代谢（无活性）', excrete: '主要经肾排泄',
      dose: '普通片 20mg/次；缓释片 40~60mg 每日 1 次', route: '口服', freq: '每日 2 次或每日 1 次（缓释）',
      maxDose: '每日不超过 120mg', course: '长期预防用药',
      contraind: '与磷酸二酯酶5抑制剂合用禁用；严重低血压、肥厚型梗阻性心肌病禁用', interact: '与西地那非等合用致严重低血压；与降压药合用加重低血压',
      pregnancy: '慎用', renal: '重度肾功能不全慎用', hepatic: '肝功能不全慎用',
      monitor: '保留 8~12 小时无硝酸酯间期以防耐受',
      overdose: '低血压、头痛、心动过速',
      advSystem: [{ sys: '血管', items: ['搏动性头痛', '面部潮红'] }, { sys: '循环', items: ['体位性低血压', '反射性心动过速'] }, { sys: '耐受', items: ['连续用药疗效减退'] }],
      guideline: '需每日留出无药间期，避免耐药', useTags: ['心绞痛', '冠心病', '心衰'], tags: ['高危药'],
      compare: '较硝酸甘油作用持久、适合长期预防；不用于急性发作急救',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第二十七章抗心绞痛药'], quizzes: [], mnemonics: []
    },
    {
      cat: '心血管系统', subcat: '抗血小板药', atc: 'B01AC', mechGroup: 'P2Y₁₂受体拮抗剂',
      name: '替格瑞洛', en: 'Ticagrelor', brand: '倍利珠', forms: '片 90mg/60mg',
      cls: '环戊基三唑嘧啶类 P2Y₁₂抑制剂', target: '血小板 P2Y₁₂受体',
      mech: '可逆性结合 P2Y₁₂受体，无需肝酶活化即可抑制血小板聚集',
      use: '急性冠脉综合征、PCI 术后双联抗血小板治疗、既往心梗患者的长期治疗',
      t12: '约7~9h', tmax: '口服约1.5h', bioavail: '约36%', firstPass: '部分首过',
      metab: '主要经肝 CYP3A4 代谢', excrete: '主要经胆汁排泄',
      dose: '负荷 180mg，维持 90mg/次', route: '口服', freq: 'q12h',
      maxDose: '每日 180mg（维持）', course: 'ACS 至少 12 个月',
      contraind: '活动性出血、既往颅内出血者禁用；与强 CYP3A4 抑制剂合用禁用', interact: '强 CYP3A4 抑制剂升高浓度、诱导剂降低疗效；与阿司匹林大剂量合用增加出血',
      pregnancy: '慎用', renal: '一般无需调整', hepatic: '重度肝功能不全禁用',
      monitor: '警惕出血与呼吸困难；避免与 >100mg 阿司匹林长期联用',
      overdose: '出血、QT 延长',
      advSystem: [{ sys: '出血', items: ['鼻出血、皮下瘀斑', '消化道出血'] }, { sys: '呼吸', items: ['呼吸困难（约 10%~20%）'] }, { sys: '心', items: ['心动过缓', 'QT 延长'] }],
      guideline: 'ACS 首选 P2Y₁₂抑制剂之一，优于氯吡格雷起效快', useTags: ['抗血小板', '急性冠脉综合征', '支架术后', '心梗'], tags: ['高危药'],
      compare: '较氯吡格雷起效快、作用可逆、个体差异小；出血与呼吸困难更多，价格更高',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第二十九章作用于血液及造血系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '心血管系统', subcat: '血管紧张素受体脑啡肽酶抑制剂（ARNI）', atc: 'C09DX', mechGroup: 'ARNI',
      name: '沙库巴曲缬沙坦', en: 'Sacubitril/Valsartan', brand: '诺欣妥', forms: '片 50mg/100mg/200mg',
      cls: '血管紧张素受体脑啡肽酶抑制剂', target: '脑啡肽酶 + AT₁受体',
      mech: '沙库巴曲活性代谢物抑制脑啡肽酶升高利钠肽，缬沙坦阻断 AT₁受体，双重扩血管利钠',
      use: '射血分数降低的慢性心力衰竭（HFrEF）、部分原发性高血压',
      t12: '约11h（缬沙坦）、约11~12h（活性代谢物）', tmax: '口服约2h', bioavail: '约60%以上', firstPass: '部分首过',
      metab: '沙库巴曲经酯酶水解为活性代谢物', excrete: '经尿与胆汁排泄',
      dose: '起始 50~100mg/次，逐步加量至 200mg/次', route: '口服', freq: 'q12h',
      maxDose: '每日 400mg', course: '长期用药',
      contraind: '与 ACEI 需间隔 36 小时；有血管性水肿史、妊娠禁用', interact: '与 ACEI 联用增加血管性水肿；与保钾利尿药合用致高钾',
      pregnancy: '禁用（致畸）', renal: '肾功能不全需监测并减量', hepatic: '中度肝功能不全需减量',
      monitor: '监测血压、血钾与肌酐；警惕血管性水肿',
      overdose: '低血压、高钾、肾功能恶化',
      advSystem: [{ sys: '循环', items: ['低血压', '头晕'] }, { sys: '电解', items: ['高钾血症'] }, { sys: '肾', items: ['肌酐升高'] }],
      guideline: 'HFrEF 首选替代 ACEI/ARB 的方案，可降低死亡率', useTags: ['心衰', '高血压', '急性心衰'], tags: ['致畸', '妊娠禁用', '高危药'],
      compare: '较依那普利进一步降低心衰住院与死亡；低血压与高钾风险更高',
      insurance: '医保乙类（限心衰）',
      diseases: [], chapters: ['chapter:pharmacology:第二十六章治疗心力衰竭的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '心血管系统', subcat: '直接血管扩张药（高血压急症）', atc: 'C02CA', mechGroup: 'α₁受体阻滞兼中枢降压药',
      name: '乌拉地尔', en: 'Urapidil', brand: '压宁定', forms: '注射液 25mg/5ml；缓释胶囊 30mg',
      cls: 'α₁受体阻滞剂兼中枢 5-HT₁A 激动', target: '外周 α₁受体 + 中枢 5-HT₁A 受体',
      mech: '阻断外周 α₁受体扩血管，同时激动中枢 5-HT₁A 降低交感张力，不引起反射性心动过速',
      use: '高血压急症、围手术期高血压、主动脉夹层降压、急性左心衰伴高血压',
      t12: '约2.7h', tmax: '静注即刻', bioavail: '口服约72%', firstPass: '明显首过',
      metab: '主要经肝代谢', excrete: '经尿与胆汁排泄',
      dose: '静脉 12.5~25mg 缓慢推注，继以 100~400μg/min 泵入', route: '静脉推注 / 静脉泵入', freq: '持续泵入，按血压滴定',
      maxDose: '每日不超过 100mg（推注总量）', course: '血压达标后改口服序贯',
      contraind: '主动脉峡部狭窄、动静脉分流患者禁用', interact: '与西咪替丁合用升高浓度；与其他降压药叠加',
      pregnancy: '慎用', renal: '肾功能不全慎用', hepatic: '肝功能不全需减量',
      monitor: '持续监测血压与心率，避免降压过快',
      overdose: '严重低血压、头晕',
      advSystem: [{ sys: '循环', items: ['低血压', '头晕'] }, { sys: '消化', items: ['恶心'] }, { sys: '皮肤', items: ['皮疹'] }],
      guideline: '高血压急症可控性好的静脉降压药', useTags: ['高血压急症', '降压', '主动脉夹层'], tags: ['高危药', '需滴定'],
      compare: '较硝普钠无氰化物蓄积、无反射性心动过速；降压强度弱于硝普钠',
      insurance: '医保乙类（注射剂）',
      diseases: [], chapters: ['chapter:pharmacology:第二十五章抗高血压药'], quizzes: [], mnemonics: []
    },
    {
      cat: '心血管系统', subcat: 'α₂受体激动剂（中枢降压药）', atc: 'C02AC', mechGroup: '中枢性降压药',
      name: '可乐定', en: 'Clonidine', brand: '可乐宁', forms: '片 75μg/100μg；贴片 0.1mg/日',
      cls: '中枢 α₂受体激动剂', target: '延髓孤束核 α₂受体',
      mech: '激动中枢 α₂受体降低交感张力与心输出量，并减少肾素释放',
      use: '难治性高血压、高血压合并肾功能不全、阿片戒断症状辅助',
      t12: '约6~12h', tmax: '口服约1.5h', bioavail: '约75%~95%', firstPass: '部分首过',
      metab: '约半数肝代谢', excrete: '经肾排泄',
      dose: '口服 75~150μg/次', route: '口服 / 透皮贴剂', freq: '每日 2~3 次',
      maxDose: '每日不超过 0.8mg', course: '长期用药，停药需逐渐减量',
      contraind: '对可乐定过敏者禁用', interact: '与β受体阻滞剂合用停药可致严重反跳性高血压；三环类抗抑郁药削弱其作用',
      pregnancy: '慎用', renal: '肾功能不全需减量', hepatic: '肝功能不全慎用',
      monitor: '不可骤停，避免反跳性高血压',
      overdose: '低血压、心动过缓、呼吸抑制',
      advSystem: [{ sys: '神经', items: ['嗜睡、口干'] }, { sys: '循环', items: ['心动过缓', '停药反跳性高血压'] }, { sys: '皮肤', items: ['贴片致接触性皮炎'] }],
      guideline: '因副作用与反跳现象，已退为二线或三联用药', useTags: ['降压', '高血压', '难治性高血压'], tags: ['高危药', '需滴定'],
      compare: '较甲基多巴降压可靠、无狼疮样反应；口干与嗜睡更明显，骤停反跳突出',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第二十五章抗高血压药'], quizzes: [], mnemonics: []
    },
    {
      cat: '心血管系统', subcat: 'α₁受体阻滞剂（降压药）', atc: 'C02CA', mechGroup: 'α₁受体阻滞剂',
      name: '哌唑嗪', en: 'Prazosin', brand: '脉宁平', forms: '片 1mg/2mg',
      cls: '选择性 α₁受体阻滞剂', target: '血管平滑肌 α₁受体',
      mech: '选择性阻断 α₁受体扩张动脉与静脉，不引起反射性心动过速',
      use: '高血压（尤其合并前列腺增生）、慢性心衰辅助、雷诺现象',
      t12: '约2~3h', tmax: '口服约2h', bioavail: '约50%~70%', firstPass: '明显首过',
      metab: '主要经肝代谢', excrete: '经胆汁与尿排泄',
      dose: '首剂 0.5mg 睡前，渐增至 1~2mg/次', route: '口服', freq: '每日 2~3 次',
      maxDose: '每日不超过 20mg', course: '长期用药',
      contraind: '对喹唑啉类过敏者禁用', interact: '与磷酸二酯酶5抑制剂合用致低血压；与其他降压药叠加',
      pregnancy: '慎用', renal: '肾功能不全慎用', hepatic: '肝功能不全需减量',
      monitor: '首剂睡前小剂量，防“首剂现象”',
      overdose: '严重低血压、晕厥',
      advSystem: [{ sys: '循环', items: ['首剂现象（体位性低血压、晕厥）'] }, { sys: '神经', items: ['头晕、乏力'] }, { sys: '其他', items: ['鼻塞'] }],
      guideline: '首剂减半睡前服用可减少首剂现象', useTags: ['降压', '高血压', '良性前列腺增生', '心衰'], tags: ['高危药', '需滴定'],
      compare: '较特拉唑嗪半衰期短、需多次给药；首剂现象更明显。BPH 多用坦索罗辛',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第二十五章抗高血压药'], quizzes: [], mnemonics: []
    },
    {
      cat: '心血管系统', subcat: 'β受体阻滞剂', atc: 'C07AG', mechGroup: 'α、β受体阻滞剂',
      name: '卡维地洛', en: 'Carvedilol', brand: '达利全', forms: '片 6.25mg/12.5mg/25mg',
      cls: '非选择性β受体阻滞剂兼 α₁阻滞', target: 'β₁、β₂ 与 α₁受体',
      mech: '阻断β受体降低心率与心肌耗氧，同时阻断α₁受体扩张外周血管',
      use: '慢性心力衰竭（HFrEF）、原发性高血压、心绞痛、心梗后',
      t12: '约7~10h', tmax: '口服约1~2h', bioavail: '约25%~35%', firstPass: '明显首过',
      metab: '主要经肝 CYP2D6 与 2C9 代谢', excrete: '经胆汁排泄',
      dose: '心衰起始 3.125mg/次，逐步加量至 25mg/次', route: '口服', freq: 'q12h',
      maxDose: '每日 50mg（体重较大者）', course: '长期用药',
      contraind: '支气管哮喘、失代偿性心衰、严重心动过缓禁用', interact: '与维拉帕米、地尔硫䓬合用抑制传导；与胰岛素合用掩盖低血糖症状',
      pregnancy: '慎用（C类）', renal: '肾功能不全慎用', hepatic: '肝功能不全禁用',
      monitor: '从小剂量起始缓慢滴定；监测血压、心率与体重',
      overdose: '心动过缓、低血压、支气管痉挛',
      advSystem: [{ sys: '循环', items: ['心动过缓', '低血压'] }, { sys: '呼吸', items: ['支气管痉挛（哮喘者）'] }, { sys: '代谢', items: ['掩盖低血糖症状'] }],
      guideline: 'HFrEF 循证β受体阻滞剂之一，需缓慢滴定', useTags: ['心衰', '高血压', '心绞痛', '心梗'], tags: ['高危药', '需滴定'],
      compare: '兼 α₁阻滞，降压与改善胰岛素敏感性优于美托洛尔；支气管痉挛风险相同',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第十一章肾上腺素受体阻断药'], quizzes: [], mnemonics: []
    },
    {
      cat: '心血管系统', subcat: '调血脂药', atc: 'C10AA', mechGroup: '他汀类（HMG-CoA 还原酶抑制剂）',
      name: '瑞舒伐他汀', en: 'Rosuvastatin', brand: '可定', forms: '片 5mg/10mg/20mg',
      cls: '强效他汀类', target: 'HMG-CoA 还原酶',
      mech: '抑制胆固醇合成限速酶，上调肝 LDL 受体降低 LDL-C',
      use: '高胆固醇血症、混合型血脂异常、动脉粥样硬化性心血管病一级与二级预防',
      t12: '约19h', tmax: '口服约3~5h', bioavail: '约20%', firstPass: '明显首过',
      metab: '少量经肝 CYP2C9 代谢', excrete: '主要经胆汁与粪便排泄',
      dose: '5~20mg/次', route: '口服', freq: '每日 1 次（可任何时间）',
      maxDose: '每日 40mg（亚洲人群慎用）', course: '长期用药',
      contraind: '活动性肝病、妊娠与哺乳期禁用', interact: '与环孢素、吉非贝齐合用增加肌病风险；与抗酸药需间隔 2 小时',
      pregnancy: '禁用', renal: '重度肾功能不全禁用大剂量', hepatic: '活动性肝病禁用',
      monitor: '监测肝功能与肌酸激酶；出现肌痛查 CK',
      overdose: '肌病、横纹肌溶解、肝酶升高',
      advSystem: [{ sys: '肌肉', items: ['肌痛、肌炎', '横纹肌溶解（罕见）'] }, { sys: '肝', items: ['转氨酶升高'] }, { sys: '代谢', items: ['血糖轻度升高'] }],
      guideline: 'LDL-C 降幅约 50%，强于辛伐他汀与阿托伐他汀常规剂量', useTags: ['降脂', '高胆固醇血症', '动脉粥样硬化'], tags: ['肝需减量', '妊娠禁用'],
      compare: '降 LDL-C 强于辛伐他汀，肝代谢依赖少、相互作用少；水溶性不透过血脑屏障',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第二十八章抗动脉粥样硬化药'], quizzes: [], mnemonics: []
    },
    {
      cat: '血液系统', subcat: '溶栓药（纤溶酶原激活剂）', atc: 'B01AD', mechGroup: '重组组织型纤溶酶原激活剂',
      name: '阿替普酶', en: 'Alteplase', brand: '爱通立', forms: '注射粉针 20mg/50mg',
      cls: '重组 t-PA（第二代溶栓药）', target: '纤维蛋白结合的纤溶酶原',
      mech: '选择性激活血栓表面纤溶酶原，溶解纤维蛋白而不显著消耗全身纤维蛋白原',
      use: '急性缺血性脑卒中（4.5 小时内）、急性 ST 段抬高型心梗、肺栓塞',
      t12: '约5分钟（血浆）', tmax: '静注即刻', bioavail: '静脉给药', firstPass: '不适用',
      metab: '主要经肝代谢清除', excrete: '不适用',
      dose: '卒中 0.9mg/kg（最大 90mg），先 10% 推注；心梗按体重加速给药', route: '静脉推注 + 静脉滴注', freq: '单次方案',
      maxDose: '卒中总量不超过 90mg', course: '单次给药',
      contraind: '近期颅内出血、活动性内出血、血压高于 185/110mmHg 未控制者禁用', interact: '与抗凝药、抗血小板药合用增加出血',
      pregnancy: '慎用', renal: '一般无需调整', hepatic: '严重肝功能不全慎用',
      monitor: '用药前后监测神经功能与血压；24 小时内避免抗凝',
      overdose: '颅内出血、消化道出血',
      advSystem: [{ sys: '出血', items: ['颅内出血（最危险）', '穿刺部位出血'] }, { sys: '过敏', items: ['血管性水肿', '过敏反应'] }, { sys: '心', items: ['再灌注心律失常'] }],
      guideline: '卒中溶栓时间窗 4.5 小时，越早越好', useTags: ['溶栓', '脑梗', '心梗', '肺栓塞'], tags: ['高危药'],
      compare: '较尿激酶溶栓选择性高、出血风险低；价格高，需严格把握时间窗',
      insurance: '医保乙类（限溶栓适应证）',
      diseases: [], chapters: ['chapter:pharmacology:第二十九章作用于血液及造血系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '血液系统', subcat: '抗凝药拮抗剂', atc: 'V03AB', mechGroup: '肝素拮抗剂',
      name: '鱼精蛋白', en: 'Protamine Sulfate', brand: '硫酸鱼精蛋白', forms: '注射液 50mg/5ml、100mg/10ml',
      cls: '肝素拮抗剂', target: '肝素（形成无活性复合物）',
      mech: '强碱性蛋白与酸性肝素结合形成沉淀，中和肝素抗凝作用',
      use: '肝素过量导致的出血、体外循环后中和肝素',
      t12: '约5~10分钟', tmax: '静注即刻', bioavail: '静脉给药', firstPass: '不适用',
      metab: '经蛋白酶降解', excrete: '经尿排泄',
      dose: '按 1mg 中和 100 单位肝素计算，缓慢静注（每分钟不超过 50mg）', route: '静脉缓慢推注', freq: '单次或按 ACT 追加',
      maxDose: '单次不超过 50mg（成人）', course: '单次给药',
      contraind: '对鱼精蛋白过敏者禁用', interact: '与胰岛素、部分头孢菌素配伍禁忌',
      pregnancy: '可用（紧急情况）', renal: '无需调整', hepatic: '无需调整',
      monitor: '监测 ACT 与血压；注射过快可致低血压',
      overdose: '反常抗凝、出血加重（大剂量时）',
      advSystem: [{ sys: '过敏', items: ['皮疹、支气管痉挛', '过敏性休克（鱼类过敏者）'] }, { sys: '循环', items: ['快速注射致低血压、心动过缓'] }, { sys: '肺', items: ['肺动脉高压（少见）'] }],
      guideline: '缓慢注射，单次剂量不超过 50mg，必要时重复', useTags: ['肝素逆转', '手术出血', 'DIC'], tags: ['高危药', '需注射'],
      compare: '仅中和肝素，对低分子肝素中和不完全；对华法林无效（需维生素K）',
      insurance: '医保甲类（注射剂）',
      diseases: [], chapters: ['chapter:pharmacology:第二十九章作用于血液及造血系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '血液系统', subcat: '抗贫血药（叶酸类）', atc: 'B03BB', mechGroup: '叶酸类',
      name: '叶酸', en: 'Folic Acid', brand: '维生素B₉', forms: '片 0.4mg/5mg；注射液 15mg/1ml',
      cls: '水溶性B族维生素', target: '二氢叶酸还原酶下游、一碳单位代谢',
      mech: '转化为四氢叶酸参与一碳单位转移，为 DNA 合成所必需',
      use: '巨幼细胞性贫血、妊娠期与备孕预防神经管畸形、甲氨蝶呤过量解救',
      t12: '约0.7h', tmax: '口服约1h', bioavail: '约70%（食物中约50%）', firstPass: '部分首过',
      metab: '在肝与肠壁转化为活性四氢叶酸', excrete: '经尿排泄',
      dose: '治疗 5~10mg/次；备孕 0.4mg 每日 1 次', route: '口服 / 肌注', freq: '每日 1~3 次',
      maxDose: '每日一般不超过 15mg', course: '贫血至血象恢复；备孕至孕早期 3 个月',
      contraind: '对叶酸过敏者禁用', interact: '与甲氨蝶呤大剂量治疗时需按方案补叶酸；抗癫痫药降低叶酸水平',
      pregnancy: '可用且推荐（A类）', renal: '一般无需调整', hepatic: '一般无需调整',
      monitor: '维生素B₁₂缺乏者单用叶酸可掩盖神经损害，须先查B₁₂',
      overdose: '一般无明显毒性',
      advSystem: [{ sys: '消化', items: ['食欲减退、恶心'] }, { sys: '皮肤', items: ['皮疹（少见）'] }, { sys: '神经', items: ['掩盖B₁₂缺乏的神经症状'] }],
      guideline: '巨幼贫需与维生素B₁₂同用以防神经损害加重', useTags: ['缺铁性贫血', '巨幼细胞性贫血', '备孕'], tags: ['妊娠可用'],
      compare: '与维生素B₁₂共同参与 DNA 合成；单用叶酸不能纠正B₁₂缺乏的神经损害',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第二十九章作用于血液及造血系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '内分泌代谢', subcat: '糖皮质激素', atc: 'H02AB', mechGroup: '中效糖皮质激素',
      name: '甲泼尼龙', en: 'Methylprednisolone', brand: '甲强龙', forms: '片 4mg；注射粉针 40mg/500mg',
      cls: '中效合成糖皮质激素', target: '胞质糖皮质激素受体',
      mech: '与GR结合后抑制炎症介质转录、抑制免疫反应，抗炎作用强于氢化可的松',
      use: '严重过敏反应、哮喘急性发作、系统性红斑狼疮活动、多发性硬化急性期、器官移植排斥',
      t12: '约2~3h（生物效应 12~36h）', tmax: '口服约1~2h', bioavail: '约80%', firstPass: '明显首过',
      metab: '主要经肝 CYP3A4 代谢', excrete: '经尿排泄',
      dose: '口服 4~48mg/日；冲击 500~1000mg/日×3 天', route: '口服 / 静脉滴注', freq: '每日 1~4 次；冲击每日 1 次',
      maxDose: '冲击每日不超过 1g', course: '按病情，长期用药需逐渐减量',
      contraind: '活动性感染未控制、活动性消化性溃疡禁用（冲击除外需权衡）', interact: 'CYP3A4 诱导剂降低疗效；与NSAIDs合用增加消化道出血',
      pregnancy: '慎用（C类，短期可用）', renal: '一般无需调整', hepatic: '肝功能不全需减量',
      monitor: '监测血糖、血压、电解质与感染征象；长期需防骨质疏松',
      overdose: '高血糖、低钾、感染扩散',
      advSystem: [{ sys: '代谢', items: ['高血糖', '水钠潴留、低钾'] }, { sys: '免疫', items: ['感染风险增加', '结核复燃'] }, { sys: '骨骼', items: ['骨质疏松', '股骨头坏死'] }],
      guideline: '冲击治疗仅限危重情况，注意感染筛查', useTags: ['激素', '抗炎', '免疫抑制', '哮喘', '休克'], tags: ['高危药', '需TDM'],
      compare: '抗炎强度与地塞米松相近，水钠潴留轻于氢化可的松；半衰期短于地塞米松',
      insurance: '医保甲类（片）、乙类（注射剂）',
      diseases: [], chapters: ['chapter:pharmacology:第三十五章肾上腺皮质激素类药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '内分泌代谢', subcat: '双膦酸盐类（抗骨质疏松）', atc: 'M05BA', mechGroup: '含氮双膦酸盐',
      name: '阿仑膦酸钠', en: 'Alendronate', brand: '福善美', forms: '片 70mg/10mg',
      cls: '第三代含氮双膦酸盐', target: '破骨细胞法尼基焦磷酸合成酶',
      mech: '结合骨羟磷灰石被破骨细胞摄取，抑制骨吸收并促其凋亡',
      use: '绝经后骨质疏松、男性骨质疏松、糖皮质激素性骨质疏松、Paget 病',
      t12: '约10年（骨内滞留）', tmax: '口服约1h（空腹）', bioavail: '约0.6%', firstPass: '不适用',
      metab: '不被代谢', excrete: '经肾排泄（吸收部分）',
      dose: '70mg 每周 1 次或 10mg 每日 1 次', route: '口服（空腹，200ml 水送服，服后 30 分钟不平卧）', freq: '每周 1 次或每日 1 次',
      maxDose: '每周 70mg', course: '3~5 年，之后评估是否药物假期',
      contraind: '食管狭窄或排空障碍、不能站立 30 分钟、低钙血症者禁用', interact: '与钙剂、铁剂、抗酸药同服降低吸收，需间隔 30 分钟以上',
      pregnancy: '慎用（不推荐）', renal: '肌酐清除率低于 35ml/min 禁用', hepatic: '无需调整',
      monitor: '监测骨密度与血钙；服药姿势不当致食管炎',
      overdose: '低钙血症、食管溃疡',
      advSystem: [{ sys: '消化', items: ['食管炎、食管溃疡', '上腹不适'] }, { sys: '骨骼', items: ['下颌骨坏死（少见）', '非典型股骨骨折（长期）'] }, { sys: '代谢', items: ['低钙血症'] }],
      guideline: '需空腹整片吞服，服药后直立 30 分钟', useTags: ['骨质疏松', 'Paget病'], tags: ['需空腹', '肾需减量'],
      compare: '抗骨吸收强于依替膦酸，周制剂依从性好；消化道刺激强于唑来膦酸静脉剂型',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第三十八章抗骨质疏松药'], quizzes: [], mnemonics: []
    },
    {
      cat: '内分泌代谢', subcat: '维生素D类', atc: 'A11CC', mechGroup: '活性维生素D₃',
      name: '骨化三醇', en: 'Calcitriol', brand: '罗盖全', forms: '胶囊 0.25μg/0.5μg',
      cls: '活性维生素D₃', target: '维生素D受体（VDR）',
      mech: '无需肝肾羟化即发挥作用，促进肠钙吸收、骨矿化并抑制甲状旁腺素',
      use: '骨质疏松、慢性肾病继发性甲旁亢、甲状旁腺功能减退、佝偻病与骨软化症',
      t12: '约5~8h（生物效应数日）', tmax: '口服约3~6h', bioavail: '约60%', firstPass: '不适用',
      metab: '转化为无活性代谢物', excrete: '主要经胆汁排泄',
      dose: '0.25μg 每日 1 次起，按血钙调整', route: '口服', freq: '每日 1 次',
      maxDose: '每日 1μg（肾性骨病可更高，需监测）', course: '长期用药',
      contraind: '高钙血症、维生素D中毒者禁用', interact: '与噻嗪类利尿剂合用增加高钙；与含镁制剂合用致高镁',
      pregnancy: '慎用（A类大剂量禁用）', renal: '肾功能不全需监测血钙磷', hepatic: '一般无需调整',
      monitor: '定期监测血钙、磷与 PTH，防高钙血症',
      overdose: '高钙血症、肾结石、心律失常',
      advSystem: [{ sys: '代谢', items: ['高钙血症', '高磷血症'] }, { sys: '肾', items: ['肾结石', '肾功能减退'] }, { sys: '消化', items: ['恶心、便秘'] }],
      guideline: '肾功能不全患者无需羟化即可起效，优于普通维生素D', useTags: ['骨质疏松', '低钙', '慢性肾病'], tags: ['需监测血药浓度'],
      compare: '起效快于普通维生素D₃，但高钙风险高，需监测血钙',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第三十八章抗骨质疏松药'], quizzes: [], mnemonics: []
    }
  ];
  if (ADD.length !== 20) return;
  ADD.forEach(function (d) {
    if (!DATA.drugs.some(function (x) { return x.name === d.name; })) DATA.drugs.push(d);
  });
  var PYEXT = {
    '阿昔洛韦': 'axlw', '更昔洛韦': 'gxlw', '奥司他韦': 'astw', '利巴韦林': 'lbwl', '替诺福韦': 'tnfw', '索磷布韦': 'slpw',
    '单硝酸异山梨酯': 'dxsyy', '替格瑞洛': 'tgfl', '沙库巴曲缬沙坦': 'skbqxs', '乌拉地尔': 'wlde', '可乐定': 'kld',
    '哌唑嗪': 'pzq', '卡维地洛': 'kwdl', '瑞舒伐他汀': 'rsftt', '阿替普酶': 'atpm', '鱼精蛋白': 'yjdb',
    '叶酸': 'ys', '甲泼尼龙': 'jpnnl', '阿仑膦酸钠': 'alnsn', '骨化三醇': 'ghsc'
  };
  try {
    if (typeof PY !== 'undefined' && typeof pyIdx !== 'undefined') {
      Object.keys(PYEXT).forEach(function (k) { var v = PYEXT[k]; PY[k] = v; pyIdx[v] = (pyIdx[v] || []).concat([k]); });
    }
  } catch (e) {}
  try {
    if (typeof KNOWN_DRUGS !== 'undefined') {
      Object.keys(KNOWN_DRUGS).forEach(function (k) {
        KNOWN_DRUGS[k] = (KNOWN_DRUGS[k] || []).filter(function (n) { return !DATA.drugs.some(function (d) { return d.name === n; }); });
      });
    }
  } catch (e) {}
  window.__drugadd2 = 1;
})();

;
/* ===== 药物速查扩充 3：内分泌 4 + 中枢 6 + 呼吸 2 + 消化 2 + 抗肿瘤 4 + 免疫 2 ===== */
(function () {
  if (typeof DATA === 'undefined' || !DATA.drugs) return;
  if (window.__drugadd3) return;
  var ADD = [
    {
      cat: '内分泌代谢', subcat: '抗甲状腺药（碘剂）', atc: 'H03CA', mechGroup: '无机碘剂',
      name: '复方碘溶液', en: 'Compound Iodine Solution', brand: '卢戈液', forms: '溶液（碘 5%＋碘化钾 10%）',
      cls: '碘与碘化物', target: '甲状腺摄碘与激素释放',
      mech: '小剂量供碘合成甲状腺激素，大剂量抑制甲状腺激素释放与合成（Wolff-Chaikoff 效应）',
      use: '甲状腺危象辅助治疗、甲亢术前准备（术前 2 周）',
      t12: '约12h（碘化物）', tmax: '口服约1~2h', bioavail: '高', firstPass: '不适用',
      metab: '不代谢', excrete: '主要经肾排泄',
      dose: '危象 首次 30~60 滴，之后 30 滴 q6h；术前 5~10 滴/次', route: '口服（饭后，用水稀释）', freq: '每日 3 次',
      maxDose: '危象期按方案，一般不超过每日 120 滴', course: '术前 2 周；危象 3~7 天',
      contraind: '对碘过敏、活动性肺结核禁用', interact: '与锂盐合用可致甲状腺功能减退；与抗甲状腺药需按序使用',
      pregnancy: '禁用（胎儿甲状腺肿）', renal: '肾功能不全慎用', hepatic: '无需调整',
      monitor: '监测甲状腺功能与尿碘；注意碘过敏反应',
      overdose: '甲状腺功能紊乱、碘中毒',
      advSystem: [{ sys: '甲状腺', items: ['甲状腺肿大', '甲减或甲亢加重'] }, { sys: '过敏', items: ['皮疹', '碘过敏反应'] }, { sys: '消化', items: ['口腔金属味', '恶心'] }],
      guideline: '甲亢术前须先服硫脲类再用碘剂，不可单用碘剂长期治疗', useTags: ['甲亢', '甲状腺危象', '术前准备'], tags: ['妊娠禁用'],
      compare: '仅用于术前与危象的短期准备，不能替代硫脲类长期治疗',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第三十六章甲状腺激素及抗甲状腺药'], quizzes: [], mnemonics: []
    },
    {
      cat: '内分泌代谢', subcat: '抗甲状腺药（硫脲类）', atc: 'H03BB', mechGroup: '硫脲类',
      name: '卡比马唑', en: 'Carbimazole', brand: '甲亢平', forms: '片 5mg',
      cls: '硫脲类抗甲状腺药（甲巯咪唑前药）', target: '甲状腺过氧化物酶（TPO）',
      mech: '体内转化为甲巯咪唑，抑制 TPO 介导的碘化与偶联，减少甲状腺激素合成',
      use: '甲状腺功能亢进的内科治疗、甲亢术前准备、¹³¹I 治疗前控制',
      t12: '约6~8h（活性物甲巯咪唑）', tmax: '口服约1~2h', bioavail: '约80%', firstPass: '部分首过',
      metab: '经肝转化为甲巯咪唑', excrete: '主要经肾排泄',
      dose: '起始 10mg/次，维持 2.5~10mg/日', route: '口服', freq: '每日 2~3 次',
      maxDose: '每日不超过 60mg', course: '1.5~2 年，定期复查甲功',
      contraind: '严重粒细胞缺乏史、对硫脲类过敏者禁用', interact: '与华法林合用降低抗凝效果（甲亢状态变化）；与碘剂需序贯',
      pregnancy: '孕早期慎用（优先丙硫氧嘧啶）', renal: '肾功能不全需减量', hepatic: '肝功能不全慎用',
      monitor: '用药前及用药后定期查血常规与肝功能；发热咽痛立即查血象',
      overdose: '粒细胞缺乏、肝损害',
      advSystem: [{ sys: '血液', items: ['粒细胞缺乏（最危险）', '血小板减少'] }, { sys: '肝', items: ['肝酶升高', '胆汁淤积'] }, { sys: '皮肤', items: ['皮疹、瘙痒'] }],
      guideline: '出现发热、咽痛须立即停药查血常规', useTags: ['甲亢', '甲状腺功能亢进'], tags: ['高危药', '妊娠禁用'],
      compare: '为甲巯咪唑前药，作用与甲巯咪唑等效；半衰期短于甲巯咪唑，需多次给药',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第三十六章甲状腺激素及抗甲状腺药'], quizzes: [], mnemonics: []
    },
    {
      cat: '内分泌代谢', subcat: '选择性雌激素受体调节剂（SERM）', atc: 'G03XC', mechGroup: 'SERM',
      name: '雷洛昔芬', en: 'Raloxifene', brand: '易维特', forms: '片 60mg',
      cls: '第二代 SERM', target: '雌激素受体（组织选择性）',
      mech: '在骨与血管内皮激动雌激素受体抑制骨吸收，在乳腺与子宫内膜呈拮抗作用',
      use: '绝经后女性骨质疏松的预防与治疗、乳腺癌高危人群的风险降低',
      t12: '约27~32h', tmax: '口服约6h', bioavail: '约2%（首过明显）', firstPass: '明显首过',
      metab: '经肝葡萄糖醛酸结合', excrete: '主要经胆汁与粪便排泄',
      dose: '60mg/次', route: '口服', freq: '每日 1 次',
      maxDose: '每日 60mg', course: '长期用药，至少 1~2 年评估',
      contraind: '静脉血栓病史、妊娠与哺乳期禁用', interact: '与华法林合用降低 INR；与考来烯胺合用降低吸收',
      pregnancy: '禁用', renal: '重度肾功能不全慎用', hepatic: '肝功能不全慎用',
      monitor: '警惕静脉血栓与潮热；监测骨密度',
      overdose: '血栓风险、潮热加重',
      advSystem: [{ sys: '血管', items: ['静脉血栓栓塞风险升高'] }, { sys: '血管运动', items: ['潮热、出汗'] }, { sys: '肌肉', items: ['下肢痉挛'] }],
      guideline: '不降低乳腺癌风险以外的非椎体骨折，需评估血栓风险', useTags: ['骨质疏松', '乳腺癌'], tags: ['妊娠禁用', '高危药'],
      compare: '不刺激子宫内膜、不增加乳腺癌风险，优于雌激素替代；但血栓风险高于双膦酸盐',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第三十八章抗骨质疏松药'], quizzes: [], mnemonics: []
    },
    {
      cat: '内分泌代谢', subcat: 'RANKL 抑制剂', atc: 'M05BX', mechGroup: '人源单克隆抗体',
      name: '地舒单抗', en: 'Denosumab', brand: '普罗力', forms: '注射液 60mg/1ml（皮下）',
      cls: '抗 RANKL 单克隆抗体', target: 'RANKL',
      mech: '结合 RANKL 阻断其与 RANK 结合，抑制破骨细胞分化与功能',
      use: '绝经后骨质疏松、男性骨质疏松、糖皮质激素性骨质疏松、实体瘤骨转移',
      t12: '约25~28天', tmax: '皮下注射约10天', bioavail: '皮下约60%以上', firstPass: '不适用',
      metab: '经网状内皮系统清除', excrete: '不适用',
      dose: '60mg 皮下注射', route: '皮下注射（腹壁、大腿或上臂）', freq: '每 6 个月 1 次',
      maxDose: '每次 60mg', course: '长期，需持续给药不可随意停',
      contraind: '低钙血症、妊娠期禁用', interact: '与其他免疫抑制剂合用时感染风险增加',
      pregnancy: '禁用', renal: '重度肾功能不全易致低钙，需监测', hepatic: '无需调整',
      monitor: '监测血钙；用药前纠正低钙；注意下颌骨坏死与感染',
      overdose: '低钙血症、感染',
      advSystem: [{ sys: '代谢', items: ['低钙血症（重度肾病患者明显）'] }, { sys: '骨骼', items: ['下颌骨坏死', '非典型股骨骨折（长期）'] }, { sys: '免疫', items: ['感染风险增加'] }],
      guideline: '停药后骨密度快速下降，需序贯其他抗骨吸收药', useTags: ['骨质疏松', '骨转移'], tags: ['高危药', '妊娠禁用'],
      compare: '半年一次依从性好、不引起食管刺激；停药反跳明显，价格高于双膦酸盐',
      insurance: '医保乙类（限骨质疏松与骨转移）',
      diseases: [], chapters: ['chapter:pharmacology:第三十八章抗骨质疏松药'], quizzes: [], mnemonics: []
    },
    {
      cat: '中枢与疼痛', subcat: '阿片受体拮抗剂', atc: 'V03AB', mechGroup: '阿片受体拮抗剂',
      name: '纳洛酮', en: 'Naloxone', brand: '盐酸纳洛酮', forms: '注射液 0.4mg/1ml；鼻喷剂 4mg',
      cls: '阿片受体竞争性拮抗剂', target: 'μ、κ、δ 阿片受体',
      mech: '竞争性拮抗阿片受体，迅速逆转阿片类的呼吸抑制与中枢抑制',
      use: '阿片类药物过量中毒、阿片类所致呼吸抑制、新生儿阿片抑制',
      t12: '约1~1.5h', tmax: '静注 1~2 分钟', bioavail: '静脉给药迅速', firstPass: '口服无效（首过灭活）',
      metab: '主要经肝葡萄糖醛酸结合', excrete: '经尿排泄',
      dose: '静脉 0.4~2mg，必要时每 2~3 分钟重复；鼻喷 4mg', route: '静脉推注 / 肌注 / 鼻喷', freq: '按反应重复',
      maxDose: '按临床反应滴定，无固定上限', course: '单次抢救，必要时泵入',
      contraind: '对纳洛酮过敏者禁用', interact: '可诱发阿片戒断；与布托啡诺等激动-拮抗药作用复杂',
      pregnancy: '可用（抢救）', renal: '一般无需调整', hepatic: '一般无需调整',
      monitor: '作用时间短于多数阿片类，需持续观察防再次抑制',
      overdose: '阿片戒断综合征（躁动、呕吐、血压升高）',
      advSystem: [{ sys: '戒断', items: ['躁动、激越', '恶心呕吐、出汗'] }, { sys: '循环', items: ['血压升高、心动过速'] }, { sys: '肺', items: ['肺水肿（少见）'] }],
      guideline: '半衰期短，阿片过量抢救后需持续监护 4~6 小时', useTags: ['阿片中毒', '抢救', '镇痛'], tags: ['高危药'],
      compare: '起效快于纳曲酮、可静脉使用；作用时间短需重复给药，纳曲酮用于口服维持',
      insurance: '医保甲类（注射剂）',
      diseases: [], chapters: ['chapter:pharmacology:第十九章中枢镇痛药'], quizzes: [], mnemonics: []
    },
    {
      cat: '中枢与疼痛', subcat: '阿片类镇痛药', atc: 'N01AH', mechGroup: '合成阿片类',
      name: '芬太尼', en: 'Fentanyl', brand: '多瑞吉', forms: '注射液 0.1mg/2ml；透皮贴 4.2mg/8.4mg',
      cls: '强效合成阿片类镇痛药', target: 'μ 阿片受体',
      mech: '高选择性激动 μ 受体，镇痛强度约为吗啡的 100 倍',
      use: '麻醉诱导与维持、术中与术后镇痛、癌性疼痛（透皮贴）、ICU 镇痛镇静',
      t12: '约3~4h（贴剂吸收受皮肤影响）', tmax: '静注 1~3 分钟；贴剂 12~24 小时', bioavail: '透皮贴吸收缓慢', firstPass: '口服首过明显',
      metab: '主要经肝 CYP3A4 代谢', excrete: '经尿排泄',
      dose: '麻醉 1~2μg/kg；术后镇痛 0.5~1μg/kg；贴剂 25μg/h 起', route: '静脉 / 透皮贴 / 鼻腔喷雾', freq: '按镇痛需求；贴剂每 72 小时更换',
      maxDose: '按耐受性滴定，贴剂一般不超过 300μg/h', course: '手术单次；癌痛长期',
      contraind: '未使用阿片类者禁用贴剂；呼吸抑制、麻痹性肠梗阻禁用', interact: 'CYP3A4 抑制剂升高浓度致呼吸抑制；与苯二氮䓬类合用增加致死风险',
      pregnancy: '慎用（分娩期可致新生儿抑制）', renal: '一般无需调整', hepatic: '肝功能不全需减量',
      monitor: '监测呼吸与血氧；备纳洛酮；警惕胸壁强直',
      overdose: '呼吸抑制、胸壁强直、昏迷',
      advSystem: [{ sys: '呼吸', items: ['呼吸抑制', '胸壁肌肉强直（快速推注）'] }, { sys: '循环', items: ['心动过缓', '低血压'] }, { sys: '消化', items: ['便秘', '恶心'] }],
      guideline: '贴剂仅限阿片耐受的慢性癌痛患者，禁用于急性疼痛', useTags: ['镇痛', '麻醉', '癌痛', '术后镇痛'], tags: ['高危药', '需TDM'],
      compare: '镇痛强度约为吗啡 100 倍、起效更快；贴剂适合稳定癌痛，不适合急性疼痛滴定',
      insurance: '医保甲类（注射剂）、乙类（贴剂）',
      diseases: [], chapters: ['chapter:pharmacology:第十九章中枢镇痛药'], quizzes: [], mnemonics: []
    },
    {
      cat: '中枢与疼痛', subcat: '心境稳定剂（锂盐）', atc: 'N05AN', mechGroup: '锂盐',
      name: '碳酸锂', en: 'Lithium Carbonate', brand: '碳酸锂片', forms: '片 0.25g/0.5g；缓释片 0.3g',
      cls: '心境稳定剂', target: '细胞内信号转导（GSK-3β、肌醇代谢）',
      mech: '抑制肌醇单磷酸酶与 GSK-3β，稳定神经元兴奋性，具心境稳定与抗自杀作用',
      use: '双相障碍躁狂发作与维持治疗、锂盐敏感的双相抑郁、降低自杀风险',
      t12: '约18~36h', tmax: '口服约1~3h（缓释更慢）', bioavail: '约95%', firstPass: '无首过',
      metab: '不被代谢', excrete: '全部经肾排泄',
      dose: '起始 0.25~0.5g/日，按浓度滴定；维持血锂 0.6~1.2mmol/L', route: '口服', freq: '每日 2~3 次（缓释可 1~2 次）',
      maxDose: '每日一般不超过 2g', course: '长期维持，不可骤停',
      contraind: '严重肾功能不全、严重心血管病、妊娠早期禁用', interact: '与噻嗪类利尿剂、NSAIDs、ACEI 合用升高血锂致中毒；与氟哌啶醇合用增加神经毒性',
      pregnancy: '禁用（心脏畸形风险）', renal: '肾功能不全禁用或极慎用', hepatic: '无需调整',
      monitor: '定期监测血锂浓度、甲状腺与肾功能；维持足够水钠摄入',
      overdose: '锂中毒：震颤、共济失调、意识障碍、抽搐',
      advSystem: [{ sys: '神经', items: ['手抖、共济失调', '锂中毒性脑病'] }, { sys: '甲状腺', items: ['甲减、甲状腺肿'] }, { sys: '肾', items: ['多尿、肾性尿崩'] }],
      guideline: '血锂高于 1.5mmol/L 视为中毒，需停药并透析评估', useTags: ['双相躁狂', '心境稳定', '自杀预防'], tags: ['需TDM', '高危药', '妊娠禁用'],
      compare: '唯一具明确抗自杀证据的心境稳定剂；起效慢于抗精神病药，毒性窗窄需监测浓度',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第十八章抗精神失常药'], quizzes: [], mnemonics: []
    },
    {
      cat: '中枢与疼痛', subcat: '抗抑郁药（SSRI）', atc: 'N06AB', mechGroup: 'SSRI',
      name: '舍曲林', en: 'Sertraline', brand: '左洛复', forms: '片 50mg/100mg',
      cls: '选择性 5-HT 再摄取抑制剂', target: '神经元 5-HT 转运体（SERT）',
      mech: '选择性抑制 5-HT 再摄取，升高突触间隙 5-HT 浓度',
      use: '抑郁症、强迫症、惊恐障碍、创伤后应激障碍、儿童与青少年抑郁',
      t12: '约24~26h', tmax: '口服约6~8h', bioavail: '约44%', firstPass: '明显首过',
      metab: '主要经肝 CYP2B6 代谢', excrete: '经尿与粪便排泄',
      dose: '起始 50mg/日，可增至 200mg/日', route: '口服', freq: '每日 1 次',
      maxDose: '每日 200mg', course: '足量 4~6 周起效，维持至少 6 个月',
      contraind: '与 MAOIs 合用禁用（5-HT 综合征）；禁与匹莫齐特合用', interact: '与NSAIDs、抗凝药合用增加出血；与曲马多等 5-HT 能药合用致 5-HT 综合征',
      pregnancy: '慎用（C类，中重度抑郁可权衡使用）', renal: '一般无需调整', hepatic: '肝功能不全需减量',
      monitor: '关注治疗初期自杀风险与躁狂转换；缓慢停药',
      overdose: '5-HT 综合征、QT 延长',
      advSystem: [{ sys: '消化', items: ['恶心、腹泻'] }, { sys: '神经', items: ['头晕、失眠', '5-HT 综合征（合用時）'] }, { sys: '性功能', items: ['性欲减退、射精延迟'] }],
      guideline: '起效需 2~4 周，治疗初期需监护自杀风险', useTags: ['抑郁症', '强迫症', '焦虑'], tags: ['妊娠可用', '抑郁风险'],
      compare: '药物相互作用少于氟西汀（半衰期短、CYP2D6 抑制弱）；儿童适用证据较多',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第十八章抗精神失常药'], quizzes: [], mnemonics: []
    },
    {
      cat: '中枢与疼痛', subcat: '抗帕金森病药（多巴胺前体）', atc: 'N04BA', mechGroup: '左旋多巴类',
      name: '左旋多巴', en: 'Levodopa', brand: '美多芭（复方）', forms: '片 0.25g；复方片（左旋多巴＋苄丝肼）',
      cls: '多巴胺前体', target: '中枢多巴胺 D₁/D₂ 受体（经转化）',
      mech: '透过血脑屏障后经脱羧酶转化为多巴胺，补充黑质纹状体多巴胺不足',
      use: '帕金森病（尤其运动迟缓与强直）、帕金森综合征、肝性脑病（灌肠）',
      t12: '约1~2h', tmax: '口服约0.5~2h', bioavail: '约30%（复方更高）', firstPass: '明显首过，需联用外周脱羧酶抑制剂',
      metab: '主要经外周脱羧酶与 COMT 代谢', excrete: '经尿排泄代谢物',
      dose: '起始 125mg/次（复方），渐增至有效剂量', route: '口服', freq: '每日 3~4 次（餐前 30 分钟）',
      maxDose: '每日一般不超过 1g（左旋多巴计）', course: '长期用药，需逐渐调整',
      contraind: '闭角型青光眼、精神病、与非选择性 MAOI 合用禁用', interact: '与维生素B₆、抗精神病药合用降低疗效；与降压药合用致体位性低血压',
      pregnancy: '慎用', renal: '肾功能不全慎用', hepatic: '肝功能不全慎用',
      monitor: '观察“开关现象”与剂末效应；监测血压与精神症状',
      overdose: '不自主运动、心律失常、精神症状',
      advSystem: [{ sys: '运动', items: ['异动症', '剂末现象与开关现象'] }, { sys: '消化', items: ['恶心、食欲减退'] }, { sys: '循环', items: ['体位性低血压', '心律失常'] }],
      guideline: '必须与外周脱羧酶抑制剂（卡比多巴/苄丝肼）合用减少外周代谢', useTags: ['帕金森病', '神经退行性疾病'], tags: ['需滴定'],
      compare: '疗效最强，为帕金森病金标准；长期易致异动症，起效快于多巴胺激动剂',
      insurance: '医保甲类（复方制剂乙类）',
      diseases: [], chapters: ['chapter:pharmacology:第十七章治疗中枢神经系统退行性疾病药'], quizzes: [], mnemonics: []
    },
    {
      cat: '中枢与疼痛', subcat: '胆碱酯酶抑制剂（AD 治疗）', atc: 'N06DA', mechGroup: '中枢胆碱酯酶抑制剂',
      name: '多奈哌齐', en: 'Donepezil', brand: '安理申', forms: '片 5mg/10mg',
      cls: '可逆性中枢胆碱酯酶抑制剂', target: '乙酰胆碱酯酶（AChE）',
      mech: '抑制中枢 AChE 提高脑内乙酰胆碱浓度，改善认知功能',
      use: '轻中度阿尔茨海默病、重度阿尔茨海默病（10mg 剂量）',
      t12: '约70h', tmax: '口服约3~4h', bioavail: '约100%', firstPass: '少量首过',
      metab: '主要经肝 CYP2D6 与 3A4 代谢', excrete: '经尿排泄',
      dose: '起始 5mg 睡前，4~6 周后增至 10mg', route: '口服', freq: '每日 1 次（睡前）',
      maxDose: '每日 10mg', course: '长期用药，疗效需定期评估',
      contraind: '对哌啶类衍生物过敏者禁用', interact: '与β受体阻滞剂合用致心动过缓；与抗胆碱药作用拮抗',
      pregnancy: '慎用（不适用人群）', renal: '一般无需调整', hepatic: '肝功能不全需减量',
      monitor: '监测心率与体重；注意消化道溃疡与癫痫风险',
      overdose: '胆碱能危象：心动过缓、流涎、抽搐',
      advSystem: [{ sys: '消化', items: ['恶心、腹泻', '食欲减退、体重下降'] }, { sys: '心', items: ['心动过缓、晕厥'] }, { sys: '神经', items: ['失眠、肌肉痉挛'] }],
      guideline: '仅改善症状，不延缓病程；需与照护支持联合', useTags: ['阿尔茨海默病', '痴呆', '认知障碍'], tags: ['高危药'],
      compare: '半衰期长可每日 1 次，肝毒性低于他克林；对血管性痴呆证据有限',
      insurance: '医保乙类（限阿尔茨海默病）',
      diseases: [], chapters: ['chapter:pharmacology:第十七章治疗中枢神经系统退行性疾病药'], quizzes: [], mnemonics: []
    },
    {
      cat: '呼吸系统', subcat: '祛痰药（黏液溶解剂）', atc: 'R05CB', mechGroup: '黏液溶解剂',
      name: '氨溴索', en: 'Ambroxol', brand: '沐舒坦', forms: '片 30mg；口服液 15mg/5ml；注射液 15mg/2ml',
      cls: '黏液溶解祛痰药', target: '支气管黏液腺与肺泡Ⅱ型上皮',
      mech: '促进表面活性物质合成、降低痰液黏度并增强纤毛运动',
      use: '慢性支气管炎、COPD 急性加重、支气管扩张、术后排痰困难、新生儿呼吸窘迫',
      t12: '约7~12h', tmax: '口服约1~2h', bioavail: '约70%~80%', firstPass: '明显首过',
      metab: '主要经肝代谢', excrete: '主要经肾排泄',
      dose: '口服 30mg/次；静脉 15~30mg/次', route: '口服 / 静脉注射 / 雾化', freq: '每日 3 次',
      maxDose: '每日一般不超过 120mg', course: '5~14 天',
      contraind: '对氨溴索过敏者禁用', interact: '与镇咳药合用致痰液滞留；与抗生素合用增加肺组织浓度',
      pregnancy: '孕早期慎用', renal: '重度肾功能不全需减量', hepatic: '肝功能不全慎用',
      monitor: '观察痰量与性状；警惕罕见严重皮肤反应',
      overdose: '恶心、腹泻',
      advSystem: [{ sys: '消化', items: ['恶心、胃部不适'] }, { sys: '皮肤', items: ['皮疹', '严重皮肤反应（罕见）'] }, { sys: '其他', items: ['口干'] }],
      guideline: '祛痰需配合排痰与饮水，不与强效镇咳药同用', useTags: ['祛痰', 'COPD', '支气管炎'], tags: [],
      compare: '促表面活性物质生成，优于单纯黏液溶解的乙酰半胱氨酸；气味与刺激更小',
      insurance: '医保甲类（片）、乙类（注射剂）',
      diseases: [], chapters: ['chapter:pharmacology:第三十一章作用于呼吸系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '呼吸系统', subcat: 'β₂受体激动剂', atc: 'R03AC', mechGroup: '短效β₂受体激动剂（SABA）',
      name: '特布他林', en: 'Terbutaline', brand: '博利康尼', forms: '片 2.5mg；雾化液 5mg/2ml；注射剂 0.25mg',
      cls: '选择性β₂受体激动剂', target: '气道平滑肌 β₂受体',
      mech: '选择性激动β₂受体扩张支气管，对β₁影响小于沙丁胺醇',
      use: '哮喘急性发作、COPD 可逆性气道阻塞、早产抑制宫缩（超说明书）',
      t12: '约3~4h', tmax: '口服约2~4h；吸入约15分钟', bioavail: '口服约40%', firstPass: '部分首过',
      metab: '主要经肝硫酸化', excrete: '经尿排泄',
      dose: '雾化 5mg/次；口服 2.5mg/次', route: '雾化吸入 / 口服 / 皮下注射', freq: 'q6h~q8h，按需',
      maxDose: '每日雾化不超过 15mg', course: '急性期按需，长期控制需联合ICS',
      contraind: '对特布他林过敏者禁用', interact: '与非选择性β阻滞剂合用拮抗；与茶碱、利尿药合用增加低钾',
      pregnancy: '慎用（可用于保胎，需监护）', renal: '一般无需调整', hepatic: '肝功能不全慎用',
      monitor: '监测心率、血钾与血糖；过量致震颤与心动过速',
      overdose: '心动过速、震颤、低钾',
      advSystem: [{ sys: '循环', items: ['心悸、心动过速'] }, { sys: '肌肉', items: ['手抖、肌肉震颤'] }, { sys: '代谢', items: ['低钾血症、血糖升高'] }],
      guideline: 'SABA 仅用于缓解症状，哮喘控制必须联合吸入糖皮质激素', useTags: ['哮喘', 'COPD', '支气管痉挛'], tags: ['妊娠可用'],
      compare: '与沙丁胺醇同为 SABA，β₂选择性略高、心悸较轻；雾化剂量与用法相近',
      insurance: '医保甲类（片、雾化液）',
      diseases: [], chapters: ['chapter:pharmacology:第三十一章作用于呼吸系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '消化系统', subcat: '黏膜保护剂', atc: 'A02BX', mechGroup: '铝盐黏膜保护剂',
      name: '硫糖铝', en: 'Sucralfate', brand: '胃溃宁', forms: '片 0.25g/0.5g；混悬液 1g/5ml',
      cls: '胃黏膜保护剂', target: '溃疡面蛋白（形成保护膜）',
      mech: '在酸性环境聚合成黏稠糊剂覆盖溃疡面，隔离胃酸与胃蛋白酶',
      use: '消化性溃疡、应激性溃疡预防、慢性胃炎、反流性食管炎',
      t12: '不吸收（局部作用）', tmax: '不适用', bioavail: '不足 5%', firstPass: '不适用',
      metab: '不代谢', excrete: '经粪便排出',
      dose: '1g/次，餐前 1 小时及睡前', route: '口服（嚼碎或混悬）', freq: '每日 4 次',
      maxDose: '每日 4g', course: '4~8 周',
      contraind: '对硫糖铝过敏者禁用；严重肾功能不全慎用', interact: '与抑酸药、抗酸药同服降低疗效（需间隔 2 小时）；影响多种药物吸收',
      pregnancy: '可用（B类）', renal: '肾功能不全慎用（铝蓄积）', hepatic: '无需调整',
      monitor: '便秘常见；肾功能不全者警惕铝中毒',
      overdose: '便秘、铝蓄积',
      advSystem: [{ sys: '消化', items: ['便秘', '口干'] }, { sys: '代谢', items: ['低磷血症（长期大剂量）'] }, { sys: '神经', items: ['铝性脑病（肾衰者）'] }],
      guideline: '需空腹服用，与其他药物间隔 2 小时', useTags: ['消化性溃疡', '胃黏膜保护', 'GERD'], tags: ['妊娠可用'],
      compare: '局部覆盖起效，不抑酸；疗效弱于PPI，但无全身副作用，适合维持与应激预防',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第三十二章作用于消化系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '消化系统', subcat: '利胆药（胆汁酸类）', atc: 'A05AA', mechGroup: '亲水性胆汁酸',
      name: '熊去氧胆酸', en: 'Ursodeoxycholic Acid', brand: '优思弗', forms: '胶囊 250mg',
      cls: '亲水性胆汁酸', target: '肝细胞胆汁酸转运与胆汁成分',
      mech: '替换疏水性胆汁酸、稳定肝细胞膜并促进胆汁分泌，溶解胆固醇结石',
      use: '原发性胆汁性胆管炎、胆固醇性胆结石（X 线阴性）、胆汁淤积性肝病',
      t12: '约3~4天（生物半衰期）', tmax: '口服约1~3h', bioavail: '约60%~80%', firstPass: '明显首过',
      metab: '在肝与肠内结合为甘氨酸/牛磺酸结合物', excrete: '主要经粪便排出',
      dose: '10~15mg/kg/日，分 2~3 次；结石 8~10mg/kg/日', route: '口服（随餐）', freq: '每日 2~3 次',
      maxDose: '每日不超过 15mg/kg', course: '胆结石 6~24 个月；PBC 长期',
      contraind: '胆道完全梗阻、急性胆囊炎、钙化结石禁用', interact: '与考来烯胺等胆汁酸结合剂合用降低吸收，需间隔 4 小时',
      pregnancy: '慎用（B类）', renal: '一般无需调整', hepatic: '失代偿期肝硬化慎用',
      monitor: '每 6 个月复查超声与肝功能',
      overdose: '腹泻、肝功能异常',
      advSystem: [{ sys: '消化', items: ['腹泻', '腹胀'] }, { sys: '肝', items: ['肝酶轻度升高'] }, { sys: '其他', items: ['皮疹（少见）'] }],
      guideline: 'PBC 的一线治疗药物，需长期服用并监测 ALP 与胆红素', useTags: ['胆汁淤积', '胆结石', '原发性胆汁性胆管炎'], tags: ['妊娠可用'],
      compare: '较鹅去氧胆酸溶石率高、腹泻副作用少；对钙化结石无效',
      insurance: '医保乙类（限 PBC 与胆结石）',
      diseases: [], chapters: ['chapter:pharmacology:第三十二章作用于消化系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗肿瘤药', subcat: '烷化剂', atc: 'L01AA', mechGroup: '氮芥类烷化剂',
      name: '环磷酰胺', en: 'Cyclophosphamide', brand: '安道生', forms: '注射粉针 0.2g/1g；片 50mg',
      cls: '氮芥类烷化剂（前药）', target: 'DNA 双链交联',
      mech: '经肝 CYP 活化生成磷酰胺氮芥，与 DNA 交联并抑制复制，属细胞周期非特异性药',
      use: '淋巴瘤、多发性骨髓瘤、乳腺癌、卵巢癌、儿童实体瘤、狼疮肾炎与血管炎（免疫抑制）',
      t12: '约4~6h（活性代谢物）', tmax: '静滴结束即刻', bioavail: '口服约75%', firstPass: '部分首过',
      metab: '经肝 CYP2B6 活化', excrete: '主要经肾排泄',
      dose: '静脉 500~1000mg/m²，每 3~4 周；口服 2~3mg/kg/日', route: '静脉滴注 / 口服', freq: '每 3~4 周 1 次或每日',
      maxDose: '按方案累积剂量控制', course: '按方案周期',
      contraind: '严重骨髓抑制、活动性感染、妊娠禁用', interact: '与别嘌醇合用增加骨髓抑制；与蒽环类合用增加心脏毒性',
      pregnancy: '禁用（致畸）', renal: '肾功能不全需减量', hepatic: '肝功能不全需减量',
      monitor: '监测血常规、肝肾功能；充分水化防出血性膀胱炎',
      overdose: '骨髓抑制、出血性膀胱炎、心毒性',
      advSystem: [{ sys: '泌尿', items: ['出血性膀胱炎', '膀胱癌（长期）'] }, { sys: '血液', items: ['骨髓抑制', '中性粒细胞减少'] }, { sys: '其他', items: ['脱发', '性腺抑制'] }],
      guideline: '需配合美司钠与充分水化预防出血性膀胱炎', useTags: ['抗肿瘤', '淋巴瘤', '乳腺癌', '免疫抑制'], tags: ['致畸', '需水化', '高危药'],
      compare: '需肝活化，属前药；膀胱毒性突出，需美司钠保护，异环磷酰胺膀胱毒性更重',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第四十九章抗恶性肿瘤药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗肿瘤药', subcat: '抗代谢药（叶酸拮抗剂）', atc: 'L01BA', mechGroup: '叶酸拮抗剂',
      name: '甲氨蝶呤', en: 'Methotrexate', brand: '氨甲蝶呤', forms: '片 2.5mg；注射粉针 5mg/0.5g/1g',
      cls: '二氢叶酸还原酶抑制剂', target: '二氢叶酸还原酶（DHFR）',
      mech: '抑制 DHFR 阻断四氢叶酸生成，干扰 DNA 与 RNA 合成，S 期特异性',
      use: '急性白血病、绒毛膜癌、骨肉瘤、淋巴瘤、类风湿关节炎与银屑病（小剂量）',
      t12: '约3~10h（大剂量更长）', tmax: '口服约1~2h', bioavail: '小剂量约60%', firstPass: '部分首过',
      metab: '部分经肝代谢，胞内形成多聚谷氨酸化', excrete: '主要经肾排泄',
      dose: '肿瘤按方案；类风湿 7.5~15mg 每周 1 次', route: '口服 / 肌注 / 静脉 / 鞘内', freq: '每周 1 次或按方案',
      maxDose: '按体表面积与方案，严禁每日给药（除方案规定）', course: '按方案周期',
      contraind: '妊娠、严重肝肾功能不全、活动性感染禁用', interact: '与NSAIDs、青霉素合用降低排泄致毒性；与质子泵抑制剂合用增加浓度',
      pregnancy: '禁用（致畸）', renal: '肾功能不全禁用或大幅减量', hepatic: '肝功能不全慎用',
      monitor: '监测血常规、肝肾功能；大剂量需亚叶酸钙解救',
      overdose: '骨髓抑制、口腔溃疡、肝纤维化、肾小管坏死',
      advSystem: [{ sys: '消化', items: ['口腔溃疡', '肝功能损害'] }, { sys: '血液', items: ['骨髓抑制'] }, { sys: '肺', items: ['间质性肺炎（长期小剂量）'] }],
      guideline: '小剂量每周给药，误每日给药可致死', useTags: ['抗肿瘤', '白血病', '类风湿关节炎', '银屑病'], tags: ['致畸', '高危药', '需TDM'],
      compare: 'S 期特异性，需亚叶酸钙解救；与氟尿嘧啶不同作用环节，可联合',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第四十九章抗恶性肿瘤药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗肿瘤药', subcat: '抗代谢药（嘧啶类）', atc: 'L01BC', mechGroup: '嘧啶类抗代谢药',
      name: '氟尿嘧啶', en: 'Fluorouracil', brand: '5-FU', forms: '注射液 0.25g/10ml；乳膏 5%',
      cls: '胸苷酸合成酶抑制剂', target: '胸苷酸合成酶（TS）',
      mech: '活性代谢物抑制 TS 阻断 dTMP 生成，并掺入 RNA 干扰翻译，S 期特异性',
      use: '结直肠癌、胃癌、乳腺癌、头颈肿瘤、肝癌（局部）、皮肤癌（外用）',
      t12: '约10~20分钟', tmax: '静滴结束即刻', bioavail: '口服吸收不稳定', firstPass: '明显首过',
      metab: '主要经肝二氢嘧啶脱氢酶（DPD）代谢', excrete: '经尿与呼气排泄',
      dose: '按方案（常持续泵入 5-FU 联合亚叶酸钙）', route: '静脉滴注 / 动脉灌注 / 外用', freq: '按方案（常持续 46 小时泵入）',
      maxDose: '按体表面积与方案', course: '按方案周期',
      contraind: 'DPD 缺陷者、妊娠、严重骨髓抑制禁用', interact: '与亚叶酸钙合用增强疗效；与华法林合用升高 INR',
      pregnancy: '禁用（致畸）', renal: '肾功能不全慎用', hepatic: '肝功能不全需减量',
      monitor: '监测血常规与腹泻程度；口腔黏膜炎与手足综合征',
      overdose: '骨髓抑制、严重腹泻、黏膜炎',
      advSystem: [{ sys: '消化', items: ['口腔黏膜炎', '腹泻'] }, { sys: '血液', items: ['骨髓抑制'] }, { sys: '皮肤', items: ['手足综合征', '色素沉着'] }],
      guideline: 'DPD 缺陷者可致严重甚至致死性毒性，需警惕', useTags: ['抗肿瘤', '结直肠癌', '胃癌', '乳腺癌'], tags: ['致畸', '高危药'],
      compare: '与卡培他滨同源（后者为口服前药）；持续泵入疗效优于推注且毒性更低',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第四十九章抗恶性肿瘤药'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗肿瘤药', subcat: '蒽环类抗生素', atc: 'L01DB', mechGroup: '蒽环类',
      name: '多柔比星', en: 'Doxorubicin', brand: '阿霉素', forms: '注射粉针 10mg/50mg；脂质体 20mg',
      cls: '蒽环类抗肿瘤抗生素', target: '拓扑异构酶Ⅱ与 DNA',
      mech: '嵌入 DNA 并抑制拓扑异构酶Ⅱ，同时产生氧自由基致 DNA 断裂',
      use: '乳腺癌、淋巴瘤、白血病、骨肉瘤、软组织肉瘤、卵巢癌',
      t12: '约20~48h（终末相）', tmax: '静滴结束即刻', bioavail: '口服不吸收', firstPass: '不适用',
      metab: '主要经肝代谢', excrete: '主要经胆汁排泄',
      dose: '按方案 50~75mg/m²，每 3 周；累积限量 450~550mg/m²', route: '静脉滴注（中心静脉，防外渗）', freq: '每 3 周 1 次',
      maxDose: '累积剂量不超过 550mg/m²', course: '按方案，需监测累积剂量',
      contraind: '严重心功能不全、既往蒽环类累积超限、妊娠禁用', interact: '与曲妥珠单抗合用增加心毒；与 CYP3A4 抑制剂合用升高浓度',
      pregnancy: '禁用（致畸）', renal: '肾功能不全需减量', hepatic: '肝功能不全需减量',
      monitor: '每周期评估心功能（LVEF）与血常规；防药物外渗',
      overdose: '急性心衰、严重骨髓抑制、组织坏死',
      advSystem: [{ sys: '心', items: ['剂量依赖性心肌病', '急性心衰'] }, { sys: '血液', items: ['骨髓抑制'] }, { sys: '局部', items: ['外渗致组织坏死', '脱发（几乎全部）'] }],
      guideline: '累积剂量需严格记录，联合右雷佐生可减轻心脏毒性', useTags: ['抗肿瘤', '乳腺癌', '淋巴瘤', '白血病'], tags: ['心脏毒性强', '致畸', '高危药'],
      compare: '抗瘤谱广但心脏毒性突出；脂质体剂型心脏毒性较低、皮肤毒性更高',
      insurance: '医保甲类（普通剂型）',
      diseases: [], chapters: ['chapter:pharmacology:第四十九章抗恶性肿瘤药'], quizzes: [], mnemonics: []
    },
    {
      cat: '免疫抑制剂', subcat: '抗增殖类免疫抑制剂', atc: 'L04AX', mechGroup: '嘌呤类似物',
      name: '硫唑嘌呤', en: 'Azathioprine', brand: '依木兰', forms: '片 50mg/100mg',
      cls: '嘌呤类抗代谢免疫抑制剂（前药）', target: 'DNA 合成（次黄嘌呤核苷酸途径）',
      mech: '转化为 6-巯基嘌呤，抑制嘌呤合成与 DNA 复制，抑制淋巴细胞增殖',
      use: '器官移植抗排斥维持、类风湿关节炎、炎症性肠病、自身免疫性疾病',
      t12: '约2h（母药），代谢物更长', tmax: '口服约1~2h', bioavail: '约88%', firstPass: '部分首过',
      metab: '经肝与红细胞代谢，TPMT 酶决定毒性', excrete: '经尿排泄代谢物',
      dose: '1~2.5mg/kg/日', route: '口服', freq: '每日 1~2 次',
      maxDose: '每日不超过 3mg/kg', course: '长期维持',
      contraind: 'TPMT 严重缺陷者、妊娠、活动性感染禁用', interact: '与别嘌醇合用需大幅减量（防骨髓抑制）；与ACEI合用增加白细胞减少',
      pregnancy: '慎用（D类，移植患者需权衡）', renal: '肾功能不全需减量', hepatic: '肝功能不全需减量',
      monitor: '监测血常规、肝功能与 TPMT 活性；警惕感染与肿瘤风险',
      overdose: '严重骨髓抑制、肝损害',
      advSystem: [{ sys: '血液', items: ['白细胞减少', '血小板减少'] }, { sys: '肝', items: ['肝酶升高', '肝静脉闭塞（少见）'] }, { sys: '免疫', items: ['感染与淋巴瘤风险增加'] }],
      guideline: '用药前建议检测 TPMT 活性，避免与别嘌醇常规联用', useTags: ['免疫抑制', '器官移植', '自身免疫病', '炎症性肠病'], tags: ['需基因检测', '高危药', '妊娠禁用'],
      compare: '与霉酚酸酯同为抗增殖类，硫唑嘌呤价格低但骨髓抑制与肝毒更明显',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第五十章影响免疫功能的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '免疫抑制剂', subcat: 'TNF-α 抑制剂', atc: 'L04AB', mechGroup: '抗 TNF-α 单克隆抗体',
      name: '英夫利西单抗', en: 'Infliximab', brand: '类克', forms: '注射粉针 100mg',
      cls: '嵌合型抗 TNF-α 单克隆抗体', target: '可溶性与膜型 TNF-α',
      mech: '结合 TNF-α 阻断其与受体结合，并诱导表达 TNF 的细胞凋亡',
      use: '中重度克罗恩病与溃疡性结肠炎、类风湿关节炎、强直性脊柱炎、银屑病',
      t12: '约9~10天', tmax: '静滴结束即刻', bioavail: '静脉给药', firstPass: '不适用',
      metab: '经网状内皮系统降解', excrete: '不适用',
      dose: '5mg/kg，第 0、2、6 周给药后每 8 周维持', route: '静脉滴注（不少于 2 小时）', freq: '每 8 周',
      maxDose: '按体重 5~10mg/kg', course: '长期维持',
      contraind: '活动性结核、严重感染、中重度心衰、恶性肿瘤禁用', interact: '与阿那白滞素、阿巴西普合用增加严重感染；与其他生物制剂不联用',
      pregnancy: '慎用（B类，需评估）', renal: '一般无需调整', hepatic: '肝功能不全慎用',
      monitor: '用药前筛查结核与乙肝；监测感染、输液反应与狼疮样综合征',
      overdose: '严重感染、输液反应',
      advSystem: [{ sys: '免疫', items: ['结核复燃', '机会性感染'] }, { sys: '过敏', items: ['输液反应', '迟发血清病样反应'] }, { sys: '自身免疫', items: ['狼疮样综合征', '抗核抗体阳性'] }],
      guideline: '用药前必须筛查结核与乙肝，并停用活疫苗', useTags: ['免疫抑制', '克罗恩病', '溃疡性结肠炎', '类风湿关节炎'], tags: ['需皮试', '高危药', '联合用药'],
      compare: '需静脉给药，起效较快；阿达木单抗可皮下自行注射、依从性更好',
      insurance: '医保乙类（限克罗恩病与强直性脊柱炎等）',
      diseases: [], chapters: ['chapter:pharmacology:第五十章影响免疫功能的药物'], quizzes: [], mnemonics: []
    }
  ];
  if (ADD.length !== 20) return;
  ADD.forEach(function (d) {
    if (!DATA.drugs.some(function (x) { return x.name === d.name; })) DATA.drugs.push(d);
  });
  var PYEXT = {
    '复方碘溶液': 'ffdrys', '卡比马唑': 'kbmgz', '雷洛昔芬': 'llxf', '地舒单抗': 'dsdk', '纳洛酮': 'nlt',
    '芬太尼': 'ftn', '碳酸锂': 'tssl', '舍曲林': 'sql', '左旋多巴': 'zxdb', '多奈哌齐': 'dnpq',
    '氨溴索': 'axs', '特布他林': 'tbtl', '硫糖铝': 'ltl', '熊去氧胆酸': 'xqyds', '环磷酰胺': 'hlxa',
    '甲氨蝶呤': 'jaxl', '氟尿嘧啶': 'fnyd', '多柔比星': 'drbx', '硫唑嘌呤': 'lzpl', '英夫利西单抗': 'yflxdk'
  };
  try {
    if (typeof PY !== 'undefined' && typeof pyIdx !== 'undefined') {
      Object.keys(PYEXT).forEach(function (k) { var v = PYEXT[k]; PY[k] = v; pyIdx[v] = (pyIdx[v] || []).concat([k]); });
    }
  } catch (e) {}
  try {
    if (typeof KNOWN_DRUGS !== 'undefined') {
      Object.keys(KNOWN_DRUGS).forEach(function (k) {
        KNOWN_DRUGS[k] = (KNOWN_DRUGS[k] || []).filter(function (n) { return !DATA.drugs.some(function (d) { return d.name === n; }); });
      });
    }
  } catch (e) {}
  window.__drugadd3 = 1;
})();


;
/* ===== 药物速查扩充 4：临床超高频但库中缺失 15 种 ===== */
(function () {
  if (typeof DATA === 'undefined' || !DATA.drugs) return;
  if (window.__drugadd4) return;
  var ADD = [
    {
      cat: '抗菌药物', subcat: '青霉素类', atc: 'J01CR', mechGroup: 'β-内酰胺类＋酶抑制剂',
      name: '阿莫西林/克拉维酸', en: 'Amoxicillin/Clavulanate', brand: '奥格门汀', forms: '片 0.375g/0.625g；注射粉针 1.2g',
      cls: '广谱青霉素＋β-内酰胺酶抑制剂', target: '青霉素结合蛋白（PBP）',
      mech: '阿莫西林抑制细胞壁合成，克拉维酸抑制β-内酰胺酶保护其活性',
      use: '社区获得性肺炎、急性细菌性鼻窦炎、中耳炎、泌尿道感染、皮肤软组织感染、咬伤',
      t12: '约1~1.5h', tmax: '口服约1~2h', bioavail: '阿莫西林约70%', firstPass: '部分首过',
      metab: '少量肝代谢', excrete: '主要经肾排泄',
      dose: '口服 0.625g/次；静脉 1.2g/次', route: '口服 / 静脉滴注', freq: 'q8h',
      maxDose: '每日不超过 4.8g（按复方计）', course: '7~10 天',
      contraind: '青霉素类过敏者禁用；既往本品相关黄疸或肝功能障碍者禁用', interact: '丙磺舒升高浓度；与别嘌醇合用皮疹增多',
      pregnancy: '可用（B类）', renal: '肾功能不全需减量并延长间隔', hepatic: '肝功能不全慎用（胆汁淤积风险）',
      monitor: '用前皮试；监测肝功能与腹泻',
      overdose: '腹泻、肝酶升高、抽搐',
      advSystem: [{ sys: '消化', items: ['腹泻（克拉维酸最常见）', '伪膜性肠炎'] }, { sys: '肝', items: ['胆汁淤积性肝炎'] }, { sys: '过敏', items: ['皮疹', '过敏性休克'] }],
      guideline: '社区感染经验治疗的常用口服方案', useTags: ['抗感染', '呼吸道感染', '泌尿道感染', '皮肤软组织感染'], tags: ['需皮试', '妊娠可用'],
      compare: '较单用阿莫西林覆盖产酶菌；腹泻发生率高于单用阿莫西林',
      insurance: '医保甲类（口服）、乙类（注射剂）',
      diseases: [], chapters: ['chapter:pharmacology:第四十章β-内酰胺类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '头孢菌素类', atc: 'J01DB', mechGroup: '第一代头孢菌素',
      name: '头孢氨苄', en: 'Cefalexin', brand: '先锋Ⅳ', forms: '胶囊 0.125g/0.25g；片 0.25g',
      cls: '第一代口服头孢菌素', target: '青霉素结合蛋白（PBP）',
      mech: '抑制细胞壁合成，对革兰阳性球菌作用强',
      use: '皮肤软组织感染、急性扁桃体炎、中耳炎、泌尿道感染',
      t12: '约0.6~1h', tmax: '口服约1h', bioavail: '约90%', firstPass: '少量首过',
      metab: '不代谢', excrete: '主要经肾排泄',
      dose: '0.25~0.5g/次', route: '口服', freq: 'q6h',
      maxDose: '每日不超过 4g', course: '7~10 天',
      contraind: '头孢菌素过敏者禁用', interact: '与丙磺舒合用升高浓度；与强利尿药合用增加肾毒',
      pregnancy: '可用（B类）', renal: '肾功能不全需减量', hepatic: '一般无需调整',
      monitor: '青霉素严重过敏者慎用；监测肾功能',
      overdose: '恶心、腹泻',
      advSystem: [{ sys: '消化', items: ['腹泻、恶心'] }, { sys: '过敏', items: ['皮疹'] }, { sys: '血液', items: ['中性粒细胞减少（少见）'] }],
      guideline: '口服一代头孢，适合皮肤与上呼吸道轻症感染', useTags: ['抗感染', '皮肤软组织感染', '上呼吸道感染', '泌尿道感染'], tags: ['妊娠可用', '肾需减量'],
      compare: '口服吸收好，价格低；抗菌谱窄于头孢克洛，对革兰阴性菌作用弱',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第四十章β-内酰胺类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '头孢菌素类', atc: 'J01DC', mechGroup: '第二代头孢菌素',
      name: '头孢克洛', en: 'Cefaclor', brand: '希刻劳', forms: '胶囊 0.25g；干混悬剂 0.125g',
      cls: '第二代口服头孢菌素', target: '青霉素结合蛋白（PBP）',
      mech: '抑制细胞壁合成，对革兰阴性菌优于第一代',
      use: '中耳炎、鼻窦炎、咽炎、支气管炎、泌尿道感染、皮肤软组织感染',
      t12: '约0.6~0.9h', tmax: '口服约0.5~1h', bioavail: '约50%~60%', firstPass: '少量首过',
      metab: '不代谢', excrete: '主要经肾排泄',
      dose: '0.25~0.5g/次', route: '口服', freq: 'q8h',
      maxDose: '每日不超过 4g', course: '7~10 天',
      contraind: '头孢菌素过敏者禁用', interact: '与抗酸药合用降低吸收；与华法林合用升高 INR',
      pregnancy: '可用（B类）', renal: '肾功能不全需减量', hepatic: '一般无需调整',
      monitor: '监测皮疹与腹泻；青霉素过敏者慎用',
      overdose: '恶心、腹泻',
      advSystem: [{ sys: '消化', items: ['腹泻'] }, { sys: '过敏', items: ['皮疹', '血清病样反应（儿童）'] }, { sys: '血液', items: ['血小板减少（少见）'] }],
      guideline: '儿童中耳炎与鼻窦炎的常用口服药', useTags: ['抗感染', '中耳炎', '呼吸道感染', '泌尿道感染'], tags: ['妊娠可用', '肾需减量'],
      compare: '对革兰阴性菌优于头孢氨苄，口感好适合儿童；价格高于头孢氨苄',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第四十章β-内酰胺类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '头孢菌素类', atc: 'J01DB', mechGroup: '第一代头孢菌素',
      name: '头孢拉定', en: 'Cefradine', brand: '先锋Ⅵ', forms: '胶囊 0.25g/0.5g；注射粉针 0.5g/1g',
      cls: '第一代头孢菌素', target: '青霉素结合蛋白（PBP）',
      mech: '抑制细胞壁合成，口服与注射均可，对革兰阳性球菌作用强',
      use: '呼吸道感染、泌尿道感染、皮肤软组织感染、围手术期预防',
      t12: '约1h', tmax: '口服约1h', bioavail: '约90%', firstPass: '少量首过',
      metab: '不代谢', excrete: '主要经肾排泄',
      dose: '口服 0.25~0.5g/次；静脉 1~2g/次', route: '口服 / 静脉滴注', freq: 'q6h',
      maxDose: '每日不超过 4g', course: '7~10 天',
      contraind: '头孢菌素过敏者禁用', interact: '与丙磺舒合用升高浓度；与强利尿药合用增加肾毒',
      pregnancy: '可用（B类）', renal: '肾功能不全需减量', hepatic: '一般无需调整',
      monitor: '监测肾功能与皮疹；青霉素过敏者慎用',
      overdose: '恶心、腹泻、血尿',
      advSystem: [{ sys: '消化', items: ['恶心、腹泻'] }, { sys: '肾', items: ['血尿（大剂量）'] }, { sys: '过敏', items: ['皮疹'] }],
      guideline: '手术预防常用一代头孢之一', useTags: ['抗感染', '手术预防', '呼吸道感染', '泌尿道感染'], tags: ['妊娠可用', '肾需减量'],
      compare: '与头孢氨苄同代同级，可静脉给药；对阴性菌作用弱于头孢克洛',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第四十章β-内酰胺类抗生素'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '抗真菌药', atc: 'J02AC', mechGroup: '三唑类',
      name: '伊曲康唑', en: 'Itraconazole', brand: '斯皮仁诺', forms: '胶囊 100mg；口服液 10mg/ml',
      cls: '三唑类抗真菌药', target: '14α-去甲基化酶（CYP51）',
      mech: '抑制麦角固醇合成，抗菌谱覆盖皮肤癣菌、念珠菌与曲霉',
      use: '甲真菌病、体股癣与足癣、阴道念珠菌病、系统性真菌感染（口服液）',
      t12: '约24~36h', tmax: '胶囊约4~5h', bioavail: '胶囊约55%（需胃酸）', firstPass: '明显首过',
      metab: '主要经肝 CYP3A4 代谢', excrete: '经胆汁与尿排泄代谢物',
      dose: '甲真菌病 200mg/次 冲击疗法；阴道念珠菌 200mg q12h×1 日', route: '口服（餐后立即服）', freq: '每日 1~2 次',
      maxDose: '每日不超过 400mg', course: '指甲 2 个冲击疗程，趾甲 3 个（每疗程 1 周，间隔 3 周）',
      contraind: '心衰、妊娠、与可延长 QT 或 CYP3A4 底物（如特非那定）合用禁用', interact: '强 CYP3A4 抑制剂，升高他汀、地高辛、华法林浓度；抗酸药降低吸收',
      pregnancy: '禁用', renal: '肾功能不全慎用', hepatic: '肝功能不全需减量',
      monitor: '监测肝功能与心功能；胶囊需随餐足量胃酸',
      overdose: '肝损害、心衰加重、QT 延长',
      advSystem: [{ sys: '肝', items: ['肝酶升高', '肝衰竭（罕见）'] }, { sys: '心', items: ['心衰加重', 'QT 延长'] }, { sys: '消化', items: ['恶心、腹痛'] }],
      guideline: '甲真菌病冲击疗法依从性好，但肝毒与相互作用需评估', useTags: ['抗感染', '甲真菌病', '念珠菌病', '皮肤癣菌'], tags: ['肝需减量', '妊娠禁用', '高危药'],
      compare: '对皮肤癣菌优于氟康唑，但吸收受胃酸影响、药物相互作用多；特比萘芬肝毒亦需监测',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第四十六章抗真菌药'], quizzes: [], mnemonics: []
    },
    {
      cat: '消化系统', subcat: '促胃肠动力药', atc: 'A03FA', mechGroup: '多巴胺 D₂受体拮抗剂',
      name: '甲氧氯普胺', en: 'Metoclopramide', brand: '胃复安', forms: '片 5mg/10mg；注射液 10mg/1ml',
      cls: '中枢与外周多巴胺 D₂受体拮抗剂', target: 'D₂受体（中枢 CTZ 与外周胃肠道）',
      mech: '阻断 D₂受体促进胃与 upper 肠道动力，并抑制延髓催吐化学感受区',
      use: '恶心呕吐、胃食管反流、功能性消化不良、糖尿病胃轻瘫、偏头痛辅助',
      t12: '约4~6h', tmax: '口服约1~2h', bioavail: '约80%', firstPass: '部分首过',
      metab: '主要经肝代谢', excrete: '主要经肾排泄',
      dose: '口服 5~10mg/次；静脉或肌注 10mg/次', route: '口服 / 肌注 / 静脉', freq: '每日 3 次（餐前 30 分钟）',
      maxDose: '每日不超过 0.5mg/kg', course: '一般不超过 12 周（防锥体外系）',
      contraind: '胃肠道梗阻、穿孔、嗜铬细胞瘤、癫痫禁用', interact: '与抗胆碱药作用拮抗；与抗精神病药合用增加锥体外系反应',
      pregnancy: '可用（B类，短期）', renal: '肾功能不全需减量', hepatic: '肝功能不全慎用',
      monitor: '警惕锥体外系反应与迟发性运动障碍，尤其儿童与老年',
      overdose: '肌张力障碍、嗜睡',
      advSystem: [{ sys: '神经', items: ['锥体外系反应（急性肌张力障碍）', '迟发性运动障碍（长期）'] }, { sys: '内分泌', items: ['高泌乳素血症'] }, { sys: '消化', items: ['腹泻'] }],
      guideline: '小剂量短疗程使用，避免长期大剂量致运动障碍', useTags: ['恶心呕吐', '胃食管反流', '胃轻瘫', '化疗止吐'], tags: ['高危药', '妊娠可用'],
      compare: '兼有中枢止吐与外周促动力，价格低；锥体外系风险高于多潘立酮与莫沙必利',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第三十二章作用于消化系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '心血管系统', subcat: '调血脂药', atc: 'C10AA', mechGroup: '他汀类（HMG-CoA 还原酶抑制剂）',
      name: '辛伐他汀', en: 'Simvastatin', brand: '舒降之', forms: '片 10mg/20mg/40mg',
      cls: '他汀类调血脂药', target: 'HMG-CoA 还原酶',
      mech: '抑制胆固醇合成限速酶，上调肝 LDL 受体降低 LDL-C 与甘油三酯',
      use: '高胆固醇血症、混合型血脂异常、冠心病与卒中二级预防',
      t12: '约2~3h', tmax: '口服约1.3~2.4h', bioavail: '约5%', firstPass: '明显首过',
      metab: '主要经肝 CYP3A4 代谢', excrete: '主要经胆汁与粪便排泄',
      dose: '起始 10~20mg，晚间服用', route: '口服', freq: '每日 1 次（晚间）',
      maxDose: '每日 40mg（80mg 肌病风险高不推荐）', course: '长期用药',
      contraind: '活动性肝病、妊娠与哺乳期禁用；与强 CYP3A4 抑制剂合用禁用', interact: '与胺碘酮、维拉帕米、吉非贝齐、葡萄柚汁合用增加肌病风险',
      pregnancy: '禁用', renal: '重度肾功能不全慎用大剂量', hepatic: '活动性肝病禁用',
      monitor: '监测肝功能与肌酸激酶；出现肌痛乏力查 CK',
      overdose: '肌病、横纹肌溶解',
      advSystem: [{ sys: '肌肉', items: ['肌痛、肌炎', '横纹肌溶解'] }, { sys: '肝', items: ['转氨酶升高'] }, { sys: '消化', items: ['便秘、腹胀'] }],
      guideline: '晚间服药效果最佳，避免与葡萄柚汁同服', useTags: ['降脂', '高胆固醇血症', '冠心病', '脑梗'], tags: ['肝需减量', '妊娠禁用'],
      compare: '与阿托伐他汀同属脂溶性他汀，相互作用更多；降 LDL 弱于瑞舒伐他汀',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第二十八章抗动脉粥样硬化药'], quizzes: [], mnemonics: []
    },
    {
      cat: '心血管系统', subcat: '调血脂药', atc: 'C10AD', mechGroup: '烟酸类',
      name: '烟酸', en: 'Nicotinic Acid', brand: '尼克酸', forms: '片 50mg/100mg；缓释片 0.5g',
      cls: 'B 族维生素类调血脂药', target: '脂肪细胞 GPR109A 受体',
      mech: '抑制脂肪组织脂解降低游离脂肪酸，减少肝 VLDL 合成，升高 HDL 最显著',
      use: '严重高甘油三酯血症、混合型血脂异常（尤其低 HDL）、烟酸缺乏症（糙皮病）',
      t12: '约20~45分钟', tmax: '口服约0.5h', bioavail: '约60%~76%', firstPass: '明显首过',
      metab: '经肝代谢（大剂量）', excrete: '经尿排泄',
      dose: '调脂 0.5~1g/次，渐增量；糙皮病 50~100mg/次', route: '口服（随餐）', freq: '每日 3 次或缓释每日 1 次',
      maxDose: '每日不超过 2g（缓释）', course: '长期用药',
      contraind: '活动性消化性溃疡、严重肝病、显著高尿酸血症禁用', interact: '与他汀合用增加肌病风险；与降压药合用加重低血压',
      pregnancy: '慎用（大剂量不推荐）', renal: '肾功能不全慎用', hepatic: '肝功能不全禁用大剂量',
      monitor: '监测血糖、尿酸与肝功能；缓释剂肝毒高于普通剂',
      overdose: '肝毒性、高尿酸、血糖升高',
      advSystem: [{ sys: '皮肤', items: ['面部潮红、瘙痒（前列腺素介导）'] }, { sys: '代谢', items: ['血糖升高、尿酸升高'] }, { sys: '肝', items: ['肝酶升高（缓释剂）'] }],
      guideline: '因潮红与代谢副作用，现已非一线降脂药', useTags: ['降脂', '高甘油三酯血症', '烟酸缺乏'], tags: ['肝需减量', '高血糖风险'],
      compare: '升高 HDL 作用最强，但潮红与血糖尿酸影响限制使用；现多被他汀与贝特替代',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第二十八章抗动脉粥样硬化药'], quizzes: [], mnemonics: []
    },
    {
      cat: '中枢与疼痛', subcat: '抗组胺药（H1受体拮抗剂）', atc: 'R06AX', mechGroup: '第二代 H₁受体拮抗剂',
      name: '氯雷他定', en: 'Loratadine', brand: '开瑞坦', forms: '片 10mg；糖浆 1mg/ml',
      cls: '第二代非镇静 H₁受体拮抗剂', target: '外周 H₁受体',
      mech: '选择性阻断外周 H₁受体，抑制组胺介导的过敏反应，中枢镇静作用弱',
      use: '过敏性鼻炎、慢性荨麻疹、过敏性结膜炎、皮肤瘙痒',
      t12: '约8~12h（活性代谢物更长）', tmax: '口服约1~1.5h', bioavail: '约40%', firstPass: '明显首过',
      metab: '主要经肝 CYP3A4 与 2D6 代谢', excrete: '经尿与粪便排泄',
      dose: '10mg/次', route: '口服', freq: '每日 1 次',
      maxDose: '每日 10mg', course: '季节性鼻炎按疗程，荨麻疹可长期',
      contraind: '对氯雷他定过敏者禁用', interact: '与 CYP3A4 抑制剂合用升高浓度；与中枢抑制药合用加重嗜睡',
      pregnancy: '可用（B类）', renal: '肾功能不全需延长间隔', hepatic: '肝功能不全需减量',
      monitor: '肝功能不全者减量；儿童按体重给药',
      overdose: '嗜睡、心动过速',
      advSystem: [{ sys: '神经', items: ['轻度嗜睡、头痛'] }, { sys: '消化', items: ['口干、食欲增加'] }, { sys: '其他', items: ['乏力'] }],
      guideline: '第二代抗组胺药为过敏性鼻炎一线用药', useTags: ['过敏', '过敏性鼻炎', '荨麻疹', '抗组胺'], tags: ['妊娠可用'],
      compare: '镇静作用小于氯苯那敏，无心脏毒性；起效略慢于西替利嗪',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第三十章影响自体活性物质的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '中枢与疼痛', subcat: '抗组胺药（H1受体拮抗剂）', atc: 'R06AE', mechGroup: '第二代 H₁受体拮抗剂',
      name: '西替利嗪', en: 'Cetirizine', brand: '仙特明', forms: '片 10mg；滴剂 10mg/ml',
      cls: '第二代 H₁受体拮抗剂（羟嗪活性代谢物）', target: '外周 H₁受体',
      mech: '选择性阻断 H₁受体，抑制过敏反应的速发相，起效快于氯雷他定',
      use: '过敏性鼻炎、慢性荨麻疹、过敏性结膜炎、皮肤瘙痒',
      t12: '约8~10h', tmax: '口服约1h', bioavail: '约70%', firstPass: '少量首过',
      metab: '少量肝代谢', excrete: '主要经肾排泄',
      dose: '10mg/次', route: '口服', freq: '每日 1 次',
      maxDose: '每日 10mg', course: '按病情，可长期',
      contraind: '对西替利嗪或羟嗪过敏者禁用；终末期肾病禁用', interact: '与中枢抑制药合用加重嗜睡；与茶碱合用降低清除',
      pregnancy: '可用（B类）', renal: '肾功能不全需减量', hepatic: '肝功能不全需减量',
      monitor: '肾功能不全者调整剂量；注意嗜睡影响驾驶',
      overdose: '嗜睡、心动过速',
      advSystem: [{ sys: '神经', items: ['嗜睡（较氯雷他定明显）', '头晕'] }, { sys: '消化', items: ['口干'] }, { sys: '其他', items: ['乏力'] }],
      guideline: '起效快，适合急性荨麻疹与季节性鼻炎', useTags: ['过敏', '过敏性鼻炎', '荨麻疹', '抗组胺'], tags: ['妊娠可用', '肾需减量'],
      compare: '起效快于氯雷他定，但嗜睡略多；肾功能不全需减量（氯雷他定主要经肝）',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第三十章影响自体活性物质的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '血液系统', subcat: '抗贫血药（维生素B₁₂类）', atc: 'B03BA', mechGroup: '钴胺素类',
      name: '甲钴胺', en: 'Mecobalamin', brand: '弥可保', forms: '片 0.5mg；注射液 0.5mg/1ml',
      cls: '活性维生素B₁₂（甲基钴胺）', target: '甲硫氨酸合成酶与甲基丙二酰辅酶A变位酶',
      mech: '参与甲基转移与髓鞘合成，促进神经轴突再生与红细胞成熟',
      use: '周围神经病变（糖尿病、化疗相关）、巨幼细胞性贫血、维生素B₁₂缺乏',
      t12: '约20~30h（组织内滞留长）', tmax: '口服约3h', bioavail: '口服约50%（需内因子）', firstPass: '少量首过',
      metab: '转化为辅酶形式储存于肝', excrete: '经尿排泄',
      dose: '口服 0.5mg/次；肌注 0.5mg 隔日', route: '口服 / 肌注', freq: '每日 3 次或隔日 1 次',
      maxDose: '每日 1.5mg', course: '神经病变 1~3 个月，贫血至血象恢复',
      contraind: '对甲钴胺过敏者禁用', interact: '与氯霉素合用减弱造血反应；大剂量维生素C可能破坏钴胺',
      pregnancy: '可用（B类）', renal: '一般无需调整', hepatic: '一般无需调整',
      monitor: '监测血常规与神经症状；长期用药评估必要性',
      overdose: '皮疹、注射部位反应',
      advSystem: [{ sys: '皮肤', items: ['皮疹、瘙痒'] }, { sys: '消化', items: ['食欲不振、腹泻'] }, { sys: '注射部位', items: ['硬结、疼痛'] }],
      guideline: '周围神经病变常用，较氰钴胺更易被神经组织利用', useTags: ['贫血', '周围神经病变', '糖尿病神经病变'], tags: ['妊娠可用'],
      compare: '为活性形式，无需转化即参与髓鞘合成；氰钴胺需在体内转化为活性钴胺',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第二十九章作用于血液及造血系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '血液系统', subcat: '抗贫血药（维生素B₁₂类）', atc: 'B03BA', mechGroup: '钴胺素类',
      name: '维生素B12', en: 'Vitamin B12 / Cyanocobalamin', brand: '氰钴胺', forms: '片 25μg；注射液 0.1mg/1ml、0.5mg/1ml',
      cls: '水溶性B族维生素', target: '甲硫氨酸合成酶与甲基丙二酰辅酶A变位酶',
      mech: '作为辅酶参与一碳单位转移与髓鞘脂蛋白合成，缺乏致巨幼贫与神经损害',
      use: '巨幼细胞性贫血、维生素B₁₂缺乏性神经病变、胃切除后补充、一氧化氮中毒辅助',
      t12: '约6天（肝内储存），肌注后血中半衰期约1天', tmax: '肌注约1h', bioavail: '需内因子，口服吸收有限', firstPass: '不适用',
      metab: '储存于肝，转化为辅酶形式', excrete: '经尿与胆汁排泄',
      dose: '肌注 100μg 每日或隔日；口服 25μg/次', route: '肌注 / 口服', freq: '每日 1 次至每周 1 次维持',
      maxDose: '按缺乏程度，无严格上限', course: '贫血 2~4 周后改维持，神经损害需长期',
      contraind: '对钴胺素过敏者禁用', interact: '与氯霉素、氨基水杨酸合用降低吸收；大剂量维生素C同服可破坏',
      pregnancy: '可用（A类）', renal: '一般无需调整', hepatic: '一般无需调整',
      monitor: '监测血象与血清 B₁₂；神经症状改善需数月',
      overdose: '一般无明显毒性',
      advSystem: [{ sys: '皮肤', items: ['皮疹、瘙痒'] }, { sys: '消化', items: ['腹泻'] }, { sys: '其他', items: ['低钾血症（治疗初期）'] }],
      guideline: '巨幼贫治疗初期注意低钾；神经损害者不可单用叶酸', useTags: ['贫血', '巨幼细胞性贫血', '周围神经病变'], tags: ['妊娠可用'],
      compare: '价格低、需转化为活性形式；甲钴胺对神经病变针对性更强',
      insurance: '医保甲类',
      diseases: [], chapters: ['chapter:pharmacology:第二十九章作用于血液及造血系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '消化系统', subcat: '微生态制剂', atc: 'A07FA', mechGroup: '益生菌制剂',
      name: '双歧杆菌三联活菌', en: 'Bifid Triple Viable', brand: '培菲康', forms: '胶囊 210mg；散剂 1g',
      cls: '肠道微生态调节剂', target: '肠道菌群平衡',
      mech: '补充双歧杆菌、嗜酸乳杆菌与肠球菌，抑制致病菌定植并调节肠道免疫',
      use: '抗生素相关性腹泻、轻中度急性腹泻、功能性便秘、肠道菌群失调',
      t12: '不适用（肠道局部作用）', tmax: '不适用', bioavail: '不吸收', firstPass: '不适用',
      metab: '肠道内发酵产乳酸与短链脂肪酸', excrete: '随粪便排出',
      dose: '胶囊 2~3 粒/次；散剂 1~2g/次', route: '口服（温水或温牛奶送服）', freq: '每日 2~3 次',
      maxDose: '按说明书剂量', course: '1~2 周，慢性者可延长',
      contraind: '对本品过敏者禁用；严重免疫功能低下者慎用', interact: '与抗菌药物同服降低活菌数，需间隔 2 小时；与铋剂、药用炭同服失效',
      pregnancy: '可用', renal: '无需调整', hepatic: '无需调整',
      monitor: '避免高温（不超过 40℃）；冷藏保存',
      overdose: '腹胀、轻度腹泻',
      advSystem: [{ sys: '消化', items: ['腹胀', '排气增多'] }, { sys: '其他', items: ['皮疹（少见）'] }],
      guideline: '与抗生素间隔 2 小时以上服用', useTags: ['腹泻', '菌群失调', '便秘'], tags: ['妊娠可用'],
      compare: '多菌株复合制剂，较单菌株定植能力强；需冷藏，依从性稍差',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第三十二章作用于消化系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '消化系统', subcat: '缓泻药（渗透性）', atc: 'A06AD', mechGroup: '聚乙二醇类',
      name: '聚乙二醇4000', en: 'Macrogol 4000', brand: '福松', forms: '散剂 10g/袋',
      cls: '渗透性缓泻药', target: '肠腔渗透压',
      mech: '通过氢键结合水分子提高肠腔渗透压，软化粪便并增加容积',
      use: '成人慢性功能性便秘、肠镜前肠道准备（大剂量复方）',
      t12: '不吸收', tmax: '24~48 小时起效', bioavail: '不吸收', firstPass: '不适用',
      metab: '不代谢', excrete: '随粪便排出',
      dose: '10~20g/日，溶于一杯水', route: '口服', freq: '每日 1~2 次',
      maxDose: '每日不超过 40g', course: '短期或长期按需',
      contraind: '肠梗阻、肠穿孔、炎症性肠病急性期禁用', interact: '大剂量可影响其他药物吸收，需间隔 2 小时',
      pregnancy: '可用', renal: '一般无需调整', hepatic: '一般无需调整',
      monitor: '观察排便频率与电解质；长期使用监测电解质',
      overdose: '腹泻、脱水、电解质紊乱',
      advSystem: [{ sys: '消化', items: ['腹胀、腹泻'] }, { sys: '电解', items: ['电解质紊乱（过量）'] }, { sys: '其他', items: ['恶心'] }],
      guideline: '慢性便秘首选渗透性泻药之一，安全性优于刺激性泻药', useTags: ['慢性便秘', '便秘', '肠道准备'], tags: ['妊娠可用'],
      compare: '不产气、不刺激肠壁，优于乳果糖（腹胀少）；起效较乳果糖相近',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第三十二章作用于消化系统的药物'], quizzes: [], mnemonics: []
    },
    {
      cat: '抗菌药物', subcat: '硝基咪唑类', atc: 'J01XD', mechGroup: '硝基咪唑类',
      name: '奥硝唑', en: 'Ornidazole', brand: '圣诺安', forms: '片 0.25g；注射液 0.5g/100ml',
      cls: '第三代硝基咪唑类', target: '厌氧菌与滴虫的 DNA',
      mech: '硝基在厌氧环境还原生成自由基，破坏 DNA 结构抑制合成',
      use: '厌氧菌感染、阿米巴病、滴虫病、贾第虫病、妇科与腹腔厌氧菌感染',
      t12: '约12~14h', tmax: '口服约2h', bioavail: '约90%', firstPass: '少量首过',
      metab: '主要经肝代谢', excrete: '经尿与粪便排泄',
      dose: '口服 0.5g/次；静脉 0.5~1g/次', route: '口服 / 静脉滴注', freq: 'q12h',
      maxDose: '每日不超过 1.5g', course: '5~10 天',
      contraind: '对硝基咪唑类过敏者禁用；妊娠早期禁用', interact: '与酒精合用致双硫仑样反应；与华法林合用升高 INR',
      pregnancy: '孕早期禁用，中晚期慎用', renal: '一般无需调整', hepatic: '肝功能不全需减量',
      monitor: '监测神经系统症状；用药期间禁酒',
      overdose: '头晕、共济失调、抽搐',
      advSystem: [{ sys: '神经', items: ['头晕、头痛', '周围神经病变（长期）'] }, { sys: '消化', items: ['恶心、口腔异味'] }, { sys: '其他', items: ['双硫仑样反应'] }],
      guideline: '半衰期长于甲硝唑，可 q12h 给药；肝毒与神经毒性略低', useTags: ['抗感染', '厌氧菌', '抗滴虫', '抗阿米巴'], tags: ['肝需减量'],
      compare: '半衰期长于甲硝唑（12~14h vs 8h）、给药次数少；价格高于甲硝唑',
      insurance: '医保乙类',
      diseases: [], chapters: ['chapter:pharmacology:第四十四章人工合成抗菌药'], quizzes: [], mnemonics: []
    }
  ];
  if (ADD.length !== 15) return;
  ADD.forEach(function (d) {
    if (!DATA.drugs.some(function (x) { return x.name === d.name; })) DATA.drugs.push(d);
  });
  var PYEXT = {
    '阿莫西林/克拉维酸': 'amxlklws', '头孢氨苄': 'tbanx', '头孢克洛': 'tbkl', '头孢拉定': 'tbld',
    '伊曲康唑': 'yqkz', '甲氧氯普胺': 'jylpa', '辛伐他汀': 'xvtt', '烟酸': 'ysuan',
    '氯雷他定': 'lltd', '西替利嗪': 'xtlq', '甲钴胺': 'jga', '维生素B12': 'wsusb12',
    '双歧杆菌三联活菌': 'sqgslhj', '聚乙二醇4000': 'jyerj4000', '奥硝唑': 'axz'
  };
  try {
    if (typeof PY !== 'undefined' && typeof pyIdx !== 'undefined') {
      Object.keys(PYEXT).forEach(function (k) { var v = PYEXT[k]; PY[k] = v; pyIdx[v] = (pyIdx[v] || []).concat([k]); });
    }
  } catch (e) {}
  try {
    if (typeof KNOWN_DRUGS !== 'undefined') {
      Object.keys(KNOWN_DRUGS).forEach(function (k) {
        KNOWN_DRUGS[k] = (KNOWN_DRUGS[k] || []).filter(function (n) { return !DATA.drugs.some(function (d) { return d.name === n; }); });
      });
    }
  } catch (e) {}
  window.__drugadd4 = 1;
})();

;
/* ===== 药物参考价格 1/2：为原库 169 种药补“参考价”（写入 医保与用药 栏） ===== */
(function () {
  if (typeof DATA === 'undefined' || !DATA.drugs) return;
  if (window.__drugprice1) return;
  var P = {
    '青霉素G': '约 1~2 元/支（80万U）',
    '阿莫西林': '约 8~15 元/盒（0.25g×24）',
    '头孢曲松': '约 5~12 元/支（1g）',
    '左氧氟沙星': '约 10~20 元/盒（0.5g×6）',
    '阿奇霉素': '约 12~25 元/盒（0.25g×6）',
    '万古霉素': '约 40~70 元/支（0.5g）',
    '甲硝唑': '约 4~8 元/瓶（0.2g×100）',
    '头孢唑林': '约 3~6 元/支（0.5g）',
    '头孢呋辛': '约 8~15 元/支（0.75g）',
    '头孢他啶': '约 8~15 元/支（1g）',
    '头孢克肟': '约 15~25 元/盒（0.1g×6）',
    '头孢吡肟': '约 20~35 元/支（1g）',
    '哌拉西林/他唑巴坦': '约 25~45 元/支（2.25g）',
    '美罗培南': '约 35~60 元/支（0.5g）',
    '庆大霉素': '约 1~2 元/支（8万U）',
    '阿米卡星': '约 1~3 元/支（0.2g）',
    '克拉霉素': '约 15~25 元/盒（0.25g×6）',
    '多西环素': '约 10~20 元/盒（0.1g×12）',
    '复方磺胺甲噁唑': '约 5~10 元/瓶（×100片）',
    '利奈唑胺': '约 30~200 元/盒（集采后偏低）',
    '氟康唑': '约 10~20 元/盒（0.15g×3）',
    '制霉菌素': '约 8~15 元/瓶（50万U×100）',
    '异烟肼': '约 5~10 元/瓶（0.1g×100）',
    '利福平': '约 20~35 元/瓶（0.15g×100）',
    '吡嗪酰胺': '约 15~25 元/瓶（0.25g×100）',
    '乙胺丁醇': '约 15~30 元/瓶（0.25g×100）',
    '奥美拉唑': '约 5~15 元/盒（20mg×14）',
    '西咪替丁': '约 5~8 元/瓶（0.2g×100）',
    '枸橼酸铋钾': '约 10~20 元/盒（颗粒）',
    '兰索拉唑': '约 15~30 元/盒（15mg×14）',
    '泮托拉唑': '约 10~20 元/支（40mg）',
    '雷贝拉唑': '约 20~35 元/盒（10mg×7）',
    '埃索美拉唑': '约 30~50 元/盒（20mg×7）',
    '法莫替丁': '约 8~15 元/盒（20mg×24）',
    '雷尼替丁': '约 5~10 元/盒（150mg×30）',
    '铝碳酸镁': '约 15~25 元/盒（咀嚼片）',
    '多潘立酮': '约 10~20 元/盒（10mg×30）',
    '莫沙必利': '约 15~25 元/盒（5mg×24）',
    '昂丹司琼': '约 20~40 元/盒（4mg×10）',
    '洛哌丁胺': '约 8~15 元/盒（2mg×6）',
    '蒙脱石散': '约 10~20 元/盒（3g×10）',
    '乳果糖': '约 20~40 元/瓶（口服液）',
    '美沙拉嗪': '约 60~120 元/盒',
    '奥曲肽': '约 30~60 元/支（0.1mg）',
    '碳酸氢钠': '约 3~6 元/瓶（0.5g×100）',
    '硝苯地平': '约 5~10 元/瓶（10mg×100）；缓释片 15~30 元/盒',
    '美托洛尔': '约 8~15 元/盒（25mg×20）',
    '卡托普利': '约 5~10 元/瓶（25mg×100）',
    '氯沙坦': '约 20~35 元/盒（50mg×7）',
    '氢氯噻嗪': '约 3~6 元/瓶（25mg×100）',
    '呋塞米': '约 4~8 元/瓶（20mg×100）',
    '硝酸甘油': '约 10~20 元/瓶（0.5mg×100）',
    '阿司匹林': '约 5~10 元/盒（肠溶 100mg×30）',
    '阿托伐他汀': '约 10~30 元/盒（20mg×7；集采约 2~5 元）',
    '地高辛': '约 10~20 元/瓶（0.25mg×100）',
    '胺碘酮': '约 20~35 元/盒（0.2g×24）',
    '氨氯地平': '约 5~20 元/盒（5mg×7）',
    '维拉帕米': '约 10~20 元/盒（40mg×30）',
    '普萘洛尔': '约 5~10 元/瓶（10mg×100）',
    '比索洛尔': '约 10~20 元/盒（5mg×10）',
    '依那普利': '约 10~20 元/盒（10mg×16）',
    '缬沙坦': '约 15~30 元/盒（80mg×7）',
    '硝普钠': '约 10~20 元/支（50mg）',
    '螺内酯': '约 10~20 元/瓶（20mg×100）',
    '利多卡因': '约 2~5 元/支（注射液）',
    '普罗帕酮': '约 15~25 元/瓶（50mg×50）',
    '奎尼丁': '约 30~60 元/瓶',
    '多巴酚丁胺': '约 10~20 元/支（20mg）',
    '米力农': '约 30~60 元/支（5mg）',
    '非诺贝特': '约 20~35 元/盒',
    '依折麦布': '约 40~70 元/盒（10mg×10）',
    '尼群地平': '约 5~10 元/瓶（10mg×100）',
    '非洛地平': '约 20~35 元/盒（缓释 5mg×10）',
    '地尔硫䓬': '约 15~25 元/瓶（30mg×50）',
    '拉西地平': '约 20~35 元/盒（4mg×7）',
    '贝尼地平': '约 35~60 元/盒（4mg×7）',
    '沙丁胺醇': '约 15~30 元/支（气雾剂）',
    '布地奈德': '约 10~20 元/支（雾化混悬液）',
    '氨茶碱': '约 5~10 元/瓶（0.1g×100）',
    '沙美特罗': '约 150~250 元/盒（吸入剂，多为复方）',
    '福莫特罗': '约 100~200 元/盒（吸入剂）',
    '噻托溴铵': '约 150~250 元/盒（吸入粉雾剂）',
    '异丙托溴铵': '约 30~60 元/支（气雾剂）',
    '孟鲁司特': '约 40~70 元/盒（5mg×5）',
    '丙酸氟替卡松': '约 60~100 元/支（鼻喷）',
    '地西泮': '约 5~10 元/瓶（2.5mg×100）',
    '布洛芬': '约 10~20 元/盒（缓释胶囊）',
    '吗啡': '约 50~100 元/盒（缓释片，麻醉药品限购）',
    '苯巴比妥': '约 5~10 元/瓶（30mg×100）',
    '艾司唑仑': '约 5~10 元/盒（1mg×20）',
    '唑吡坦': '约 10~20 元/盒（10mg×7）',
    '苯妥英钠': '约 10~20 元/瓶（50mg×100）',
    '卡马西平': '约 10~20 元/瓶（0.1g×100）',
    '丙戊酸钠': '约 30~60 元/盒（缓释片）',
    '乙琥胺': '约 30~60 元/瓶',
    '氯丙嗪': '约 5~10 元/瓶（25mg×100）',
    '氟西汀': '约 30~60 元/盒（20mg×20）',
    '文拉法辛': '约 60~100 元/盒（缓释 75mg×14）',
    '对乙酰氨基酚': '约 5~10 元/盒（0.5g×20）',
    '曲马多': '约 30~60 元/盒（缓释片）',
    '双氯芬酸': '约 10~20 元/盒（缓释片）',
    '氯苯那敏': '约 3~6 元/瓶（4mg×100）',
    '二甲双胍': '约 8~20 元/盒（0.5g×48）',
    '胰岛素': '约 60~150 元/支（笔芯 300U，按类型差异）',
    '泼尼松': '约 5~10 元/瓶（5mg×100）',
    '格列本脲': '约 5~10 元/瓶（2.5mg×100）',
    '格列齐特': '约 25~45 元/盒（缓释 30mg×30）',
    '瑞格列奈': '约 25~45 元/盒（1mg×30）',
    '阿卡波糖': '约 30~60 元/盒（50mg×30）',
    '吡格列酮': '约 25~50 元/盒（15mg×14）',
    '西格列汀': '约 20~140 元/盒（100mg×14，集采后偏低）',
    '达格列净': '约 60~110 元/盒（10mg×14）',
    '左甲状腺素': '约 20~35 元/瓶（50μg×100）',
    '丙硫氧嘧啶': '约 15~30 元/瓶（50mg×100）',
    '甲巯咪唑': '约 15~30 元/瓶（10mg×50）',
    '地塞米松': '约 5~10 元/瓶（0.75mg×100）',
    '氢化可的松': '约 10~20 元/瓶（20mg×100）',
    '别嘌醇': '约 10~20 元/瓶（0.1g×100）',
    '葡萄糖酸钙': '约 10~20 元/盒（片剂）',
    '阿托品': '约 2~5 元/支（0.5mg）',
    '山莨菪碱': '约 5~10 元/瓶（5mg×100）',
    '毛果芸香碱': '约 10~20 元/支（滴眼液）',
    '新斯的明': '约 3~8 元/支（注射液）',
    '肾上腺素': '约 3~8 元/支（1mg）',
    '去甲肾上腺素': '约 5~15 元/支（1mg）',
    '异丙肾上腺素': '约 5~10 元/支（1mg）',
    '多巴胺': '约 3~8 元/支（20mg）',
    '华法林': '约 20~40 元/盒（2.5mg×60）',
    '肝素': '约 10~20 元/支（1万U）',
    '依诺肝素': '约 30~60 元/支（4000U）',
    '利伐沙班': '约 20~200 元/盒（10mg×10，集采后偏低）',
    '达比加群酯': '约 100~200 元/盒（110mg×10）',
    '氯吡格雷': '约 20~40 元/盒（75mg×7）',
    '维生素K1': '约 3~8 元/支（10mg）',
    '氨甲环酸': '约 5~15 元/支（0.5g）',
    '硫酸亚铁': '约 5~10 元/瓶（0.3g×100）',
    '甘露醇': '约 8~20 元/瓶（250ml）',
    '乙酰唑胺': '约 20~40 元/瓶',
    '坦索罗辛': '约 40~80 元/盒（缓释 0.2mg×10）',
    '非那雄胺': '约 30~60 元/盒（5mg×10）',
    '托拉塞米': '约 15~30 元/盒（10mg×10）',
    '枸橼酸钾': '约 30~60 元/盒（颗粒）',
    '恩替卡韦': '约 5~40 元/盒（0.5mg×7，集采后偏低）',
    '干扰素': '约 30~80 元/支（普通剂型）',
    '顺铂': '约 15~30 元/支（20mg）',
    '紫杉醇': '约 100~200 元/支（30mg）',
    '吉非替尼': '约 300~600 元/盒（250mg×10，集采后偏低）',
    '帕博利珠单抗': '约 1~2 万元/支（100mg，按援助方案差异大）',
    '加巴喷丁': '约 30~60 元/盒（胶囊）',
    '布比卡因': '约 5~15 元/支（5ml）',
    '环孢素': '约 150~300 元/盒（胶囊）',
    '他克莫司': '约 150~300 元/盒（胶囊）',
    '霉酚酸酯': '约 150~300 元/盒（胶囊）',
    '阿苯达唑': '约 5~10 元/盒',
    '甲苯达唑': '约 10~20 元/盒',
    '吡喹酮': '约 30~60 元/盒',
    '伊维菌素': '约 20~40 元/盒',
    '乙胺嗪': '约 10~20 元/瓶',
    '双羟萘酸噻嘧啶': '约 10~20 元/盒',
    '二氯尼特': '约 30~60 元/盒',
    '巴龙霉素': '约 60~120 元/盒',
    '替硝唑': '约 8~15 元/盒',
    '氯喹': '约 10~20 元/瓶',
    '伯氨喹': '约 15~30 元/瓶',
    '青蒿琥酯': '约 30~60 元/盒',
    '乙胺嘧啶': '约 10~20 元/瓶',
    '磺胺嘧啶': '约 10~20 元/瓶',
    '葡萄糖酸锑钠': '约 50~100 元/支',
    '硝唑尼特': '约 50~100 元/盒'
  };
  var n = 0;
  DATA.drugs.forEach(function (d) {
    var p = P[d.name];
    if (!p) return;
    var base = (d.insurance || '').replace(/｜?(参考价[^｜]*)$/, '').trim();
    if (!base) base = '医保类别以当地目录为准';
    d.insurance = base + '｜参考价 ' + p + '（随地区、厂家与集采状态浮动）';
    n++;
  });
  window.__drugprice1 = 1;
  window.__drugprice1n = n;
})();

;
/* ===== 药物参考价格 2/2：为本轮新增 76 种药补“参考价”（写入 医保与用药 栏） ===== */
(function () {
  if (typeof DATA === 'undefined' || !DATA.drugs) return;
  if (window.__drugprice2) return;
  var P = {
    '氨苄西林': '约 5~12 元/支（1g）',
    '哌拉西林': '约 10~20 元/支（2g）',
    '苯唑西林': '约 5~10 元/支（1g）',
    '头孢哌酮/舒巴坦': '约 30~60 元/支（1g/1g）',
    '亚胺培南/西司他丁': '约 60~120 元/支（0.5g/0.5g）',
    '氨曲南': '约 15~30 元/支（1g）',
    '红霉素': '约 8~20 元/盒（0.25g×12）',
    '克林霉素': '约 10~25 元/盒（0.15g×12）',
    '妥布霉素': '约 5~12 元/支（80mg）；滴眼液 10~20 元/支',
    '链霉素': '约 5~10 元/支（0.75g）',
    '米诺环素': '约 25~50 元/盒（50mg×20）',
    '替加环素': '约 150~300 元/支（50mg）',
    '氯霉素': '约 10~20 元/瓶；滴眼液 3~8 元/支',
    '环丙沙星': '约 8~20 元/盒（0.25g×12）',
    '莫西沙星': '约 50~100 元/盒（0.4g×5）',
    '呋喃妥因': '约 10~20 元/瓶（50mg×100）',
    '磷霉素': '约 10~30 元/盒（3g 散剂）',
    '两性霉素B': '约 80~200 元/支（25mg）；脂质体 500~1500 元/支',
    '伏立康唑': '约 200~400 元/盒（200mg×10，集采后偏低）',
    '卡泊芬净': '约 300~600 元/支（50mg）',
    '特比萘芬': '约 20~40 元/盒（250mg×14）',
    '阿昔洛韦': '约 8~15 元/盒（0.2g×24）',
    '更昔洛韦': '约 15~30 元/支（0.25g）',
    '奥司他韦': '约 40~80 元/盒（75mg×10）',
    '利巴韦林': '约 5~10 元/瓶（0.1g×100）',
    '替诺福韦': '约 20~200 元/盒（300mg×30，集采后偏低）',
    '索磷布韦': '约 2000~4000 元/盒（400mg×28，按方案差异大）',
    '单硝酸异山梨酯': '约 10~25 元/盒（20mg×24）',
    '替格瑞洛': '约 80~160 元/盒（90mg×14，集采后偏低）',
    '沙库巴曲缬沙坦': '约 150~300 元/盒（100mg×14）',
    '乌拉地尔': '约 30~60 元/支（25mg）',
    '可乐定': '约 10~20 元/盒',
    '哌唑嗪': '约 10~20 元/瓶（1mg×100）',
    '卡维地洛': '约 20~40 元/盒（6.25mg×28）',
    '瑞舒伐他汀': '约 10~40 元/盒（10mg×7）',
    '阿替普酶': '约 1000~2000 元/支（50mg）',
    '鱼精蛋白': '约 5~15 元/支（50mg）',
    '叶酸': '约 3~8 元/瓶（5mg×100）',
    '甲泼尼龙': '约 20~60 元/支（40mg）；片 15~30 元/盒',
    '阿仑膦酸钠': '约 40~80 元/盒（70mg×4）',
    '骨化三醇': '约 30~60 元/盒（0.25μg×10）',
    '复方碘溶液': '约 10~20 元/瓶',
    '卡比马唑': '约 10~20 元/瓶（5mg×100）',
    '雷洛昔芬': '约 80~150 元/盒（60mg×14）',
    '地舒单抗': '约 1000~2000 元/支（60mg）',
    '纳洛酮': '约 5~15 元/支（0.4mg）',
    '芬太尼': '约 5~20 元/支（0.1mg）；贴剂 50~100 元/贴',
    '碳酸锂': '约 10~20 元/瓶（0.25g×100）',
    '舍曲林': '约 30~60 元/盒（50mg×14）',
    '左旋多巴': '约 30~70 元/盒（复方 0.25g×100）',
    '多奈哌齐': '约 30~80 元/盒（5mg×7）',
    '氨溴索': '约 10~25 元/盒（30mg×24）',
    '特布他林': '约 15~30 元/盒（2.5mg×20）',
    '硫糖铝': '约 10~20 元/盒',
    '熊去氧胆酸': '约 40~80 元/盒（250mg×24）',
    '环磷酰胺': '约 5~15 元/支（0.2g）',
    '甲氨蝶呤': '约 20~40 元/瓶（2.5mg×100）',
    '氟尿嘧啶': '约 5~15 元/支（0.25g）',
    '多柔比星': '约 30~60 元/支（10mg）',
    '硫唑嘌呤': '约 30~60 元/瓶（50mg×100）',
    '英夫利西单抗': '约 2000~4000 元/支（100mg）',
    '阿莫西林/克拉维酸': '约 15~30 元/盒（0.625g×12）',
    '头孢氨苄': '约 8~15 元/盒（0.25g×24）',
    '头孢克洛': '约 15~30 元/盒（0.25g×12）',
    '头孢拉定': '约 6~15 元/盒（0.25g×24）',
    '伊曲康唑': '约 60~120 元/盒（100mg×14）',
    '甲氧氯普胺': '约 5~10 元/瓶（5mg×100）',
    '辛伐他汀': '约 8~25 元/盒（20mg×7）',
    '烟酸': '约 10~30 元/瓶（100mg×100）',
    '氯雷他定': '约 10~20 元/盒（10mg×6）',
    '西替利嗪': '约 8~20 元/盒（10mg×12）',
    '甲钴胺': '约 20~40 元/盒（0.5mg×20）',
    '维生素B12': '约 5~15 元/支（0.5mg）',
    '双歧杆菌三联活菌': '约 25~50 元/盒（胶囊 36 粒）',
    '聚乙二醇4000': '约 25~50 元/盒（10g×10）',
    '奥硝唑': '约 10~25 元/盒（0.25g×12）'
  };
  var n = 0;
  DATA.drugs.forEach(function (d) {
    var p = P[d.name];
    if (!p) return;
    var base = (d.insurance || '').replace(/｜?(参考价[^｜]*)$/, '').trim();
    if (!base) base = '医保类别以当地目录为准';
    d.insurance = base + '｜参考价 ' + p + '（随地区、厂家与集采状态浮动）';
    n++;
  });
  window.__drugprice2 = 1;
  window.__drugprice2n = n;
})();

;
/* ===== 疾病库扩充 批次1：呼吸系统 13 病（含诊断标准 + 鉴别诊断表） ===== */
(function () {
  if (typeof DATA === 'undefined' || !DATA.diseases) return;
  if (window.__disB1) return;
  var B = [
    {
      id: 'uri', course: 'internal', chapter: '呼吸系统', textbookChapter: '第二章急性上呼吸道感染和急性气管支气管炎', system: '呼吸系统',
      etiologyType: '感染', onset: '急性', population: ['成人', '儿童'], en: 'Acute upper respiratory infection', aliases: ['普通感冒', '上感'], icd10: 'J06.9',
      name: '急性上呼吸道感染',
      tags: ['病毒感染', '自限性', '卡他症状', '对症治疗'],
      summary: '鼻腔至喉部的急性感染，70%~80% 由病毒引起，以鼻塞、流涕、喷嚏、咽痛为主，属自限性疾病；治疗以对症为主，无细菌感染证据不用抗菌药，需警惕流感与急性传染病早期。',
      sections: [
        { h: '概述', body: '<p>指<b>鼻腔、咽或喉部</b>的急性炎症，是最常见的呼吸道感染，多呈自限性。病原以病毒为主，少数为细菌或病毒细菌混合感染。</p>' },
        { h: '病因', body: '<p>病毒占 <b>70%~80%</b>：鼻病毒、冠状病毒、流感与副流感病毒、腺病毒、呼吸道合胞病毒、肠道病毒。细菌多为继发，常见<b>溶血性链球菌、肺炎链球菌、流感嗜血杆菌</b>。</p><p>诱因：受凉、淋雨、过度疲劳；糖尿病、长期使用激素、营养不良等免疫功能低下状态；季节交替与人群聚集。</p>' },
        { h: '发病机制', body: '<p>病毒侵入鼻咽部黏膜上皮细胞并局部复制，引起<b>黏膜充血水肿与分泌物增多</b>，纤毛运动受损、清除功能下降，为继发细菌感染创造条件。病毒一般不入血，故全身症状较轻。</p>' },
        { h: '临床表现', body: '<p><b>普通感冒型</b>：喷嚏、鼻塞、清水样涕，2~3 天后变稠，伴咽痛、轻咳、低热、头痛与周身不适，5~7 天自愈。</p><p><b>急性咽炎与扁桃体炎型</b>：咽痛明显、吞咽痛、发热，咽部充血、扁桃体肿大可有脓性分泌物，多为链球菌。</p><p><b>急性喉炎型</b>：声嘶、犬吠样咳、吸气性喉鸣，儿童需警惕喉梗阻。</p><p>查体：鼻黏膜与咽部充血、扁桃体肿大，<b>双肺无湿啰音与实变体征</b>，无呼吸困难与发绀。</p>' },
        { h: '辅助检查', body: '<p>血常规：病毒性者白细胞正常或偏低、淋巴细胞比例升高；细菌性者白细胞与中性粒细胞升高、可有核左移。C 反应蛋白与降钙素原一般轻度升高或不升高。</p><p>疑流感、新冠或支原体感染时做相应病原核酸或抗原检测；咽拭子培养仅用于反复发作或疑链球菌感染者。胸部影像不作常规，仅在疑肺炎时行胸片或 CT。</p>' },
        { h: '诊断要点', body: '<p>依据急性起病的鼻部与咽部症状、局部体征、流行季节与接触史，结合血象排除细菌感染。重点排除流感、急性传染病早期（麻疹、流脑、伤寒）与肺炎。</p>' },
        { h: '诊断标准', body: '<p>满足以下条件可临床诊断：急性起病且病程在 1 周内；具备<b>鼻塞、流涕、喷嚏、咽痛、咳嗽</b>中的 1 项以上；体温正常或低热（一般低于 38.5℃）、无呼吸困难；鼻黏膜或咽部充血，<b>双肺无湿啰音、无实变体征</b>；血常规符合病毒感染或病原检测阳性。</p><p>若出现持续高热、脓痰、肺部湿啰音或白细胞明显升高，应按肺炎或细菌感染处理。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>流行性感冒</td><td>起病急、高热寒战、全身肌肉痛明显，局部卡他症状轻；流感抗原或核酸阳性</td></tr><tr><td>过敏性鼻炎</td><td>接触过敏原后连续喷嚏、大量清水涕、鼻痒眼痒，无发热与咽痛，抗组胺药有效</td></tr><tr><td>急性传染病早期</td><td>麻疹、流脑、伤寒等前驱期可有上感样表现，需查皮疹、脑膜刺激征与流行病学史并动态观察</td></tr><tr><td>肺炎</td><td>高热持续、脓痰、胸痛，肺部湿啰音或实变体征，影像见片状浸润影</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>对症治疗</b>：休息、多饮水；发热头痛用对乙酰氨基酚或布洛芬；鼻塞用减充血剂（麻黄碱滴鼻液，连续不超过 7 天）；喷嚏流涕用氯苯那敏等抗组胺药；咽痛含漱与含片。</p><p><b>抗病原治疗</b>：病毒性感染不用抗菌药物；流感确诊或高度疑似者尽早用奥司他韦；有细菌感染证据（脓涕、脓痰、高热、血象升高）或高危人群可用阿莫西林、阿莫西林/克拉维酸或一代头孢。</p>' },
        { h: '预后与并发症', body: '<p>多数 5~7 天自愈，预后良好。常见并发症为急性中耳炎、鼻窦炎、扁桃体周围脓肿与下呼吸道感染；<b>链球菌感染后</b>可并发风湿热与急性肾小球肾炎，需足程抗感染。老年人、婴幼儿与慢性心肺疾病者易进展为重症。</p>' }
      ],
      symptomProfile: [{ symptomId: 'fever', weight: 0.5, freq: '常见', required: false }, { symptomId: 'cough', weight: 0.6, freq: '常见', required: false }, { symptomId: 'sputum', weight: 0.4, freq: '常见', required: false }],
      kpIds: [], kw: ['上呼吸道', '感冒', '咽炎', '气管支气管炎']
    },
    {
      id: 'acute-bronchitis', course: 'internal', chapter: '呼吸系统', textbookChapter: '第二章急性上呼吸道感染和急性气管支气管炎', system: '呼吸系统',
      etiologyType: '感染', onset: '急性', population: ['成人', '儿童'], en: 'Acute tracheobronchitis', aliases: ['急性气管-支气管炎'], icd10: 'J20.9',
      name: '急性气管支气管炎',
      tags: ['病毒感染', '咳嗽咳痰', '自限性', '理化刺激'],
      summary: '气管支气管黏膜的急性炎症，多继发于上感或由理化刺激引起，以咳嗽咳痰为核心表现，病程 2~3 周；治疗以对症为主，有细菌感染证据才用抗菌药。',
      sections: [
        { h: '概述', body: '<p>指<b>气管、支气管黏膜</b>的急性炎症，常由上呼吸道感染向下蔓延而来，也可独立发生，病程多为自限性，2~3 周缓解。</p>' },
        { h: '病因', body: '<p><b>病毒</b>：腺病毒、流感病毒、呼吸道合胞病毒、鼻病毒，最常见。<b>细菌</b>：肺炎链球菌、流感嗜血杆菌、百日咳鲍特菌，多为继发。<b>理化刺激</b>：冷空气、粉尘、刺激性气体与吸烟。另有花粉、尘螨等过敏原与寄生虫。</p>' },
        { h: '发病机制', body: '<p>病原或刺激物损伤支气管黏膜上皮，引起<b>充血、水肿、黏液分泌增多与纤毛清除障碍</b>；炎症多限于黏膜与黏膜下层，不形成结构性破坏，故多可完全恢复。</p>' },
        { h: '临床表现', body: '<p><b>咳嗽</b>为突出表现，初为干咳，1~2 天后出现黏液性或黏液脓性痰，可持续 2~3 周；伴胸骨后烧灼感、低热（多低于 38.5℃）与乏力。</p><p>查体：双肺呼吸音粗糙，可有<b>散在干啰音或粗湿啰音</b>，咳嗽后减少或消失，无实变体征。婴幼儿可表现为喘息性支气管炎。</p>' },
        { h: '辅助检查', body: '<p>血常规：病毒性白细胞正常或偏低，细菌性升高；C 反应蛋白与降钙素原在细菌感染时升高。胸片多为<b>正常或仅肺纹理增粗</b>，主要用于排除肺炎。</p><p>咳嗽持续超过 3 周需查肺功能、支原体与百日咳抗体、HRCT，以排除咳嗽变异性哮喘、支气管扩张与肺癌。</p>' },
        { h: '诊断要点', body: '<p>急性起病的咳嗽伴或不伴咳痰，肺部无实变体征，影像无片状浸润影，排除肺炎、哮喘、支扩与肺结核后诊断。</p>' },
        { h: '诊断标准', body: '<p>急性起病且病程一般不超过 3 周；以<b>咳嗽</b>为主要表现，可伴咳痰与胸骨后不适；可有低热，但无持续高热、无大量脓痰、无呼吸困难；肺部无密集湿啰音与实变体征，胸片无浸润影；排除肺炎、支气管哮喘、支气管扩张、肺结核与肺癌。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>肺炎</td><td>高热、脓痰、胸痛，肺部湿啰音或实变体征，胸片或 CT 见片状浸润与实变影</td></tr><tr><td>咳嗽变异性哮喘</td><td>以夜间与清晨干咳为主，无感染表现，支气管激发试验阳性，支气管舒张剂有效</td></tr><tr><td>支气管扩张</td><td>长期反复咳嗽、大量脓痰、间断咯血，HRCT 见印戒征与轨道征</td></tr><tr><td>肺癌</td><td>中老年吸烟者，刺激性干咳或痰中带血、消瘦，CT 见占位，痰细胞学或活检确诊</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>一般治疗</b>：休息、保暖、多饮水、戒烟、避免刺激气体。</p><p><b>对症</b>：干咳用右美沙芬或喷托维林；痰多黏稠用氨溴索、乙酰半胱氨酸或雾化；喘息者加沙丁胺醇或异丙托溴铵雾化；发热用对乙酰氨基酚。</p><p><b>抗感染</b>：病毒性不用抗菌药；有脓痰、高热、血象升高或高龄与慢阻肺等基础病者，可用阿莫西林、阿莫西林/克拉维酸、二代头孢或呼吸喹诺酮，疗程 5~7 天；百日咳用大环内酯类。</p>' },
        { h: '预后与并发症', body: '<p>多数 2~3 周痊愈。反复发作可演变为慢性支气管炎（每年发作 3 个月、连续 2 年以上），是慢阻肺的前驱状态；婴幼儿可并发支气管肺炎。</p>' }
      ],
      symptomProfile: [{ symptomId: 'cough', weight: 0.9, freq: '特征性', required: true }, { symptomId: 'sputum', weight: 0.7, freq: '特征性', required: false }, { symptomId: 'fever', weight: 0.3, freq: '少见', required: false }],
      kpIds: [], kw: ['气管支气管炎', '急性支气管炎']
    },
    {
      id: 'bronchiectasis', course: 'internal', chapter: '呼吸系统', textbookChapter: '第五章支气管扩张症', system: '呼吸系统',
      etiologyType: '结构性', onset: '慢性', population: ['成人'], en: 'Bronchiectasis', aliases: ['支扩'], icd10: 'J47',
      name: '支气管扩张症',
      tags: ['反复感染', '大量脓痰', '咯血', 'HRCT 印戒征'],
      summary: '支气管壁破坏导致不可逆的异常扩张，典型三联为慢性咳嗽、大量脓痰与反复咯血；HRCT 是确诊关键，治疗核心是气道分泌物清除、控制急性加重与处理大咯血。',
      sections: [
        { h: '概述', body: '<p>指支气管及其周围肺组织慢性炎症与纤维化，使<b>支气管壁结构破坏、形成不可逆扩张</b>。好发于下叶基底段与左肺上叶。</p>' },
        { h: '病因', body: '<p><b>感染后</b>（我国最常见）：儿童期麻疹、百日咳、支气管肺炎、肺结核，结核所致者多位于上叶。<b>气道阻塞</b>：异物、肿瘤、淋巴结压迫与黏液栓。<b>先天与遗传</b>：囊性纤维化、α₁-抗胰蛋白酶缺乏、原发性纤毛运动障碍、Kartagener 综合征。<b>免疫缺陷</b>：低丙种球蛋白血症、IgA 缺乏。另有结缔组织病相关（干燥综合征、类风湿关节炎）。</p>' },
        { h: '发病机制', body: '<p>感染与阻塞互为因果：炎症细胞与蛋白酶破坏支气管壁弹性组织与软骨致管腔扩张；扩张的支气管<b>分泌物潴留</b>又为细菌提供温床，形成感染、破坏、扩张、潴留的恶性循环，最终通气/血流比例失调与肺动脉高压。</p>' },
        { h: '临床表现', body: '<p><b>慢性咳嗽伴大量脓痰</b>：晨起与体位改变时明显，痰分三层（上层泡沫、中层黏液、下层脓渣），每日可达数百毫升。<b>反复咯血</b>：从痰中带血到大咯血，部分干性支扩仅咯血而无痰。<b>反复肺部感染</b>：同一部位反复肺炎，伴发热、乏力与消瘦。</p><p>查体：<b>固定性局限性湿啰音</b>（下肺与左心旁多见），可有杵状指与发绀；并发肺心病时肺动脉瓣区第二心音亢进、下肢水肿。</p>' },
        { h: '辅助检查', body: '<p><b>HRCT（金标准）</b>：柱状者见轨道征与<b>印戒征</b>（支气管内径大于伴行血管），囊状者见葡萄串样囊腔、可有液平。胸片见肺纹理粗乱、卷发样阴影与双轨征，敏感度低。</p><p>痰培养（含分枝杆菌、真菌）指导抗菌；血常规、免疫球蛋白、α₁-抗胰蛋白酶、汗氯试验用于筛查病因。肺功能多为阻塞性通气障碍伴弥散功能下降。</p>' },
        { h: '诊断要点', body: '<p>慢性咳嗽、大量脓痰与反复咯血的临床线索，加 <b>HRCT 证实支气管不可逆扩张</b> 即可确诊，同时需查找病因（感染史、免疫状态、遗传病）。</p>' },
        { h: '诊断标准', body: '<p>慢性咳嗽、咳痰（多为脓痰）和（或）反复咯血，病程常数年；肺部有<b>固定部位湿啰音</b>，可有杵状指；<b>HRCT 见支气管内径异常增宽、管壁增厚</b>，伴印戒征、轨道征或囊状扩张；并排除结核性空洞、肺脓肿、肺癌与变应性支气管肺曲霉病等继发改变。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>肺结核</td><td>好发上叶尖后段，痰抗酸染色或结核培养阳性，影像为多形性病灶而非单纯扩张</td></tr><tr><td>肺脓肿</td><td>急性起病、高热、咳大量脓臭痰，影像为单发厚壁空洞伴液平</td></tr><tr><td>变应性支气管肺曲霉病</td><td>哮喘史、血嗜酸粒细胞与 IgE 升高、曲霉特异性 IgE 阳性，呈中心型支扩</td></tr><tr><td>肺癌</td><td>局限性阻塞引起远端扩张，CT 见占位，痰细胞学或支气管镜确诊</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>气道清除</b>：体位引流、拍背、振荡排痰器，每日 2~3 次；祛痰药氨溴索、乙酰半胱氨酸；雾化高渗盐水。</p><p><b>抗感染</b>：急性加重期按痰培养选药，常见铜绿假单胞菌、流感嗜血杆菌与肺炎链球菌，疗程 7~14 天；长期小剂量大环内酯可减少急性加重，需监测 QT 与听力。</p><p><b>咯血</b>：少量用垂体后叶素；大咯血需支气管镜定位、支气管动脉栓塞，必要时手术。<b>其他</b>：流感与肺炎球菌疫苗接种；病灶局限且反复大咯血者可手术切除；合并呼吸衰竭者长期氧疗。</p>' },
        { h: '预后与并发症', body: '<p>病程迁延，反复感染可致<b>呼吸衰竭、肺动脉高压与肺心病、大咯血窒息</b>。规范气道清除与疫苗接种可显著减少急性加重，改善生活质量。</p>' }
      ],
      symptomProfile: [{ symptomId: 'cough', weight: 0.9, freq: '特征性', required: true }, { symptomId: 'sputum', weight: 0.9, freq: '特征性', required: true }, { symptomId: 'hemoptysis', weight: 0.7, freq: '常见', required: false }, { symptomId: 'dyspnea', weight: 0.5, freq: '常见', required: false }, { symptomId: 'fever', weight: 0.3, freq: '常见', required: false }],
      kpIds: [], kw: ['扩张', '支扩']
    },
    {
      id: 'lung-abscess', course: 'internal', chapter: '呼吸系统', textbookChapter: '第七章肺脓肿', system: '呼吸系统',
      etiologyType: '感染', onset: '急性', population: ['成人'], en: 'Lung abscess', aliases: ['吸入性肺脓肿'], icd10: 'J85.2',
      name: '肺脓肿',
      tags: ['厌氧菌', '脓臭痰', '空洞液平', '吸入性'],
      summary: '肺组织化脓性炎症伴坏死形成空洞，多为口咽部厌氧菌吸入所致，典型表现为高热、咳大量脓臭痰与影像上的空洞液平；治疗以长疗程抗厌氧菌感染加体位引流为主。',
      sections: [
        { h: '概述', body: '<p>由多种病原引起的肺组织<b>化脓性炎症、坏死与空洞形成</b>。按病程分急性（6 周内）与慢性，按来源分吸入性（最常见）、血源性与继发性。</p>' },
        { h: '病因', body: '<p><b>吸入性（原发性）</b>：口腔厌氧菌为主（梭形杆菌、消化链球菌、普雷沃菌、脆弱拟杆菌），常见于醉酒、麻醉、脑血管病、癫痫与吞咽困难者。<b>血源性</b>：金黄色葡萄球菌、革兰阴性杆菌。<b>继发性</b>：支气管阻塞（肿瘤、异物、支扩）、邻近感染蔓延（肝脓肿、食管穿孔）。另有糖尿病、长期激素等免疫低下状态。</p>' },
        { h: '发病机制', body: '<p>吸入物堵塞段支气管，远端肺组织缺血并形成厌氧环境，厌氧菌大量繁殖引起坏死性炎症与空洞。右侧、上叶后段与下叶背段为好发部位，与吸入时体位有关。</p>' },
        { h: '临床表现', body: '<p><b>急性吸入性</b>：高热 39~40℃、畏寒、乏力与胸痛，初期干咳，7~10 天后<b>咳大量脓臭痰</b>（每日数百毫升），痰静置分层，可咯血。</p><p><b>慢性</b>：反复咳嗽脓痰、低热、消瘦、贫血与杵状指。查体见患侧叩诊浊音、语音震颤增强、呼吸音减弱与湿啰音，空洞大者可有空瓮音。</p>' },
        { h: '辅助检查', body: '<p>血常规：白细胞与中性粒细胞明显升高，慢性者可有贫血；C 反应蛋白与血沉升高。</p><p>胸片与 CT：早期大片浓密阴影，随后见<b>厚壁空洞伴液平</b>，内壁不规则；CT 更易显示空洞、液平与引流支气管。痰培养需含厌氧培养，并做血培养；支气管镜用于排除肿瘤与异物并取材病原。疑血源性者查心脏超声。</p>' },
        { h: '诊断要点', body: '<p>高热、咳大量脓臭痰，影像见<b>厚壁空洞伴液平</b>，结合醉酒、吞咽障碍与口腔卫生差等诱因即可诊断；需排除结核空洞、肺癌空洞与感染性肺囊肿。</p>' },
        { h: '诊断标准', body: '<p>急性起病伴高热、畏寒；咳<b>大量脓臭痰</b>；患侧肺局部实变体征并闻及湿啰音；血白细胞明显升高伴核左移；胸片或 CT 见<b>肺内厚壁空洞伴气液平</b>；痰或血培养出致病菌，并经支气管镜排除阻塞性病因。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>肺结核空洞</td><td>好发上叶尖后段，病程慢、低热盗汗，痰抗酸阳性，空洞壁薄并有卫星灶，无大量脓臭痰</td></tr><tr><td>肺癌空洞</td><td>中老年吸烟者，刺激性干咳与痰血，空洞壁厚薄不均、内壁结节状，痰细胞学与活检确诊</td></tr><tr><td>支气管扩张伴感染</td><td>长期反复咳嗽脓痰，HRCT 见多支囊状扩张而非单一空洞</td></tr><tr><td>肺囊肿继发感染</td><td>既往影像即有薄壁囊腔，感染时出现液平，抗感染后囊壁恢复薄而光滑</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>抗感染</b>：首选覆盖厌氧菌的青霉素 G 大剂量或克林霉素，可联合甲硝唑；血源性者按金黄色葡萄球菌用药（苯唑西林或万古霉素）。疗程 <b>8~12 周</b>，直至空洞消失或仅留小囊腔。</p><p><b>引流</b>：体位引流（上叶后段取俯卧、下叶背段取头低足高）、祛痰雾化；脓腔大且引流不畅者经皮穿刺置管或经支气管镜冲洗。<b>支持与手术</b>：营养支持、纠正贫血；内科治疗 3 个月以上无效、大咯血、疑肿瘤或支气管胸膜瘘者行手术切除。</p>' },
        { h: '预后与并发症', body: '<p>及时治疗者 80% 以上可治愈。延误可转为慢性肺脓肿、支气管胸膜瘘、脓胸与大咯血窒息；败血症与多器官受累者预后差。</p>' }
      ],
      symptomProfile: [{ symptomId: 'fever', weight: 0.9, freq: '特征性', required: true }, { symptomId: 'sputum', weight: 0.9, freq: '特征性', required: true }, { symptomId: 'cough', weight: 0.7, freq: '常见', required: true }, { symptomId: 'chest-pain', weight: 0.4, freq: '常见', required: false }, { symptomId: 'hemoptysis', weight: 0.3, freq: '少见', required: false }],
      kpIds: [], kw: ['肺脓肿', '脓肿', '厌氧']
    },
    {
      id: 'ipf', course: 'internal', chapter: '呼吸系统', textbookChapter: '第十章间质性肺疾病', system: '呼吸系统',
      etiologyType: '免疫/纤维化', onset: '慢性', population: ['中老年'], en: 'Idiopathic pulmonary fibrosis', aliases: ['IPF', 'UIP'], icd10: 'J84.1',
      name: '特发性肺纤维化',
      tags: ['进行性呼吸困难', 'Velcro 啰音', '杵状指', '蜂窝影'],
      summary: '病因不明的慢性进行性纤维化性间质性肺病，病理为寻常型间质性肺炎（UIP），以渐进性劳力性气促、双下肺 Velcro 啰音与杵状指为特点，HRCT 蜂窝影可临床诊断，抗纤维化药延缓肺功能下降。',
      sections: [
        { h: '概述', body: '<p>属特发性间质性肺炎中最常见的类型，病理类型为<b>寻常型间质性肺炎（UIP）</b>，呈不可逆的肺结构重塑与纤维化，多见于 60 岁以上男性，吸烟是重要危险因素。</p>' },
        { h: '病因', body: '<p>病因未明。危险因素包括<b>吸烟</b>、粉尘与金属粉尘暴露、胃食管反流、病毒感染、遗传易感（TERT、TERC、MUC5B 变异）与端粒缩短。</p>' },
        { h: '发病机制', body: '<p>反复的肺泡上皮微损伤引起异常修复，肌成纤维细胞活化并<b>大量沉积细胞外基质</b>，形成纤维化、牵拉、再损伤的自我放大。病变呈<b>胸膜下与基底段分布</b>，伴牵拉性支气管扩张与蜂窝改变，导致限制性通气障碍与弥散功能下降。</p>' },
        { h: '临床表现', body: '<p><b>进行性劳力性呼吸困难</b>：起病隐匿，数月至数年逐渐加重，是最突出症状。<b>干咳</b>：多为刺激性干咳，镇咳药效果差。</p><p>查体：<b>双下肺 Velcro 啰音</b>（吸气末细碎爆裂音）、<b>杵状指</b>（约 50%）、发绀；晚期出现肺动脉高压与右心衰体征。</p>' },
        { h: '辅助检查', body: '<p><b>HRCT</b>：双下肺与胸膜下为主的网格影、<b>蜂窝影</b>与牵拉性支气管扩张，磨玻璃影少。<b>肺功能</b>：限制性通气障碍（TLC 与 FVC 下降）、<b>弥散功能降低</b>，运动后血氧下降。</p><p>血清学查 ANA、RF、抗 CCP 与肌炎抗体以排除结缔组织病相关 ILD；诊断存疑时行支气管镜肺泡灌洗或外科肺活检。</p>' },
        { h: '诊断要点', body: '<p>中老年、原因不明的进行性气促，伴 Velcro 啰音与杵状指，HRCT 呈典型 UIP 型并排除其他已知病因即可<b>临床诊断</b>，不必强求病理。</p>' },
        { h: '诊断标准', body: '<p>排除已知病因（药物、职业、结缔组织病、过敏性肺炎等）；肺功能示<b>限制性通气障碍与弥散功能降低</b>；HRCT 呈 <b>UIP 型</b>（胸膜下与基底段为主的网格影伴蜂窝、牵拉性支扩）；有双下肺 Velcro 啰音与杵状指；病情呈<b>进行性加重</b>（FVC 年下降不低于 10% 或症状恶化）。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>非特异性间质性肺炎</td><td>磨玻璃影为主、蜂窝少，常与结缔组织病相关，激素与免疫抑制剂有效</td></tr><tr><td>过敏性肺炎</td><td>有抗原接触史，BALF 淋巴细胞明显升高，影像以上中肺为主、可有小叶中心结节</td></tr><tr><td>结缔组织病相关 ILD</td><td>有关节痛、皮疹、雷诺现象，ANA、抗 CCP 或肌炎抗体阳性</td></tr><tr><td>尘肺</td><td>明确粉尘接触史，影像见小结节与肺门淋巴结增大，进展与暴露相关</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>抗纤维化</b>：吡非尼酮或尼达尼布，可延缓 FVC 下降，需监测肝功能与胃肠道反应。<b>对症</b>：长期氧疗（静息低氧者）、肺康复、止咳与疫苗接种；胃食管反流者抑酸。</p><p><b>不推荐</b>单用大剂量糖皮质激素与免疫抑制剂（无获益且增加感染）。<b>终末期</b>评估肺移植；急性加重按 ARDS 处理，可试用激素但死亡率高。</p>' },
        { h: '预后与并发症', body: '<p>中位生存期约 3~5 年，个体差异大。并发症包括<b>急性加重、肺动脉高压与右心衰、肺癌风险升高、气胸与胃食管反流</b>。规范抗纤维化治疗与肺康复可改善生活质量。</p>' }
      ],
      symptomProfile: [{ symptomId: 'dyspnea', weight: 0.9, freq: '特征性', required: true }, { symptomId: 'cough', weight: 0.7, freq: '特征性', required: true }, { symptomId: 'fatigue', weight: 0.4, freq: '常见', required: false }, { symptomId: 'weight-loss', weight: 0.3, freq: '少见', required: false }],
      kpIds: [], kw: ['间质', '纤维化', 'UIP']
    },
    {
      id: 'pulmonary-hypertension', course: 'internal', chapter: '呼吸系统', textbookChapter: '第十二章肺动脉高压与慢性肺源性心脏病', system: '呼吸系统',
      etiologyType: '血流动力学', onset: '慢性', population: ['成人'], en: 'Pulmonary hypertension', aliases: ['PH', '肺高血压'], icd10: 'I27.0',
      name: '肺动脉高压',
      tags: ['右心负荷', '活动后气促', 'P₂亢进', '右心导管'],
      summary: '多种病因导致肺血管阻力与肺动脉压力升高的临床综合征，诊断界值为静息平均肺动脉压不低于 20mmHg；以活动后气促、P₂亢进与右心衰为表现，右心导管是确诊与分类依据。',
      sections: [
        { h: '概述', body: '<p>指多种原因引起<b>肺血管结构或功能改变、肺血管阻力与肺动脉压力升高</b>的临床综合征。2022 年 ESC/ERS 指南将诊断界值定为静息<b>平均肺动脉压不低于 20mmHg</b>。临床分五类：动脉性、左心疾病相关、肺病或低氧相关、慢性血栓栓塞性、不明机制或多因素。</p>' },
        { h: '病因', body: '<p><b>第一类（动脉性 PAH）</b>：特发性、遗传性（BMPR2）、药物毒物相关、结缔组织病相关（SLE、硬皮病）、先心病相关、门脉高压与 HIV 相关。<b>第二类</b>：左心衰、瓣膜病与左室充盈受限。<b>第三类</b>：慢阻肺、间质性肺病、睡眠呼吸暂停、高原与肺泡低通气。<b>第四类</b>：慢性血栓栓塞性肺动脉高压。<b>第五类</b>：血液病、系统性疾病与代谢病。</p>' },
        { h: '发病机制', body: '<p>肺血管内皮功能障碍使一氧化氮与前列环素减少、内皮素升高，引起<b>肺血管收缩与重构</b>（内膜增生、中膜肥厚、原位血栓），肺血管阻力升高，右心室后负荷增加并逐渐扩大、衰竭。</p>' },
        { h: '临床表现', body: '<p><b>活动后气促</b>最早且最常见，进行性加重，伴乏力、胸痛与晕厥（提示心排血量下降）；可有咯血。查体见<b>肺动脉瓣区第二心音亢进</b>、肺动脉瓣区收缩期杂音；右心衰时颈静脉怒张、肝大与肝颈静脉回流征阳性、下肢水肿与腹水。</p>' },
        { h: '辅助检查', body: '<p><b>超声心动图（初筛）</b>：估测肺动脉收缩压，评估右室大小与功能、左心与瓣膜。<b>右心导管（确诊金标准）</b>：测平均肺动脉压、肺毛细血管楔压与肺血管阻力，并做<b>急性血管反应试验</b>。</p><p>其他：CTPA 排除慢性血栓栓塞性、肺功能与血气、自身抗体、BNP 或 NT-proBNP、6 分钟步行距离与 WHO 功能分级。</p>' },
        { h: '诊断要点', body: '<p>活动后气促伴 P₂ 亢进、超声提示右心扩大与肺动脉压升高，经右心导管证实 <b>平均肺动脉压不低于 20mmHg 且肺毛细血管楔压不高于 15mmHg</b>，并逐类查明病因。</p>' },
        { h: '诊断标准', body: '<p>右心导管测得静息<b>平均肺动脉压不低于 20mmHg</b>；肺血管阻力大于 2 Wood 单位、肺毛细血管楔压不高于 15mmHg（以区分左心疾病）；超声见右室扩大、室间隔左移、三尖瓣反流速度升高；BNP 或 NT-proBNP 升高、6 分钟步行距离下降；急性血管反应试验用于筛选可用钙拮抗剂的特发性 PAH 患者。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>左心疾病相关肺动脉高压</td><td>有高血压、冠心病或瓣膜病，射血分数降低，肺毛细血管楔压高于 15mmHg，利尿后肺压下降</td></tr><tr><td>肺病或低氧相关</td><td>慢阻肺、间质病或睡眠呼吸暂停病史，肺功能与血气异常，氧疗可部分缓解</td></tr><tr><td>慢性血栓栓塞性肺动脉高压</td><td>有深静脉血栓或肺栓塞史，CTPA 或灌注扫描见缺损，抗凝 3 个月后仍高压</td></tr><tr><td>先心病相关</td><td>超声见分流（房缺、室缺、动脉导管未闭），可有发绀与杵状指</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>一般措施</b>：氧疗（保持 SpO₂ 高于 90%）、利尿、抗凝（PAH 与慢性血栓栓塞性，注意咯血风险）、避免妊娠与剧烈运动、预防感染。</p><p><b>靶向药物（第一类）</b>：内皮素受体拮抗剂（波生坦、安立生坦、马西替坦）、PDE5 抑制剂（西地那非、他达拉非）、可溶性鸟苷酸环化酶刺激剂（利奥西呱）、前列环素类（依前列醇、伊洛前列素、曲前列尼尔）。<b>钙拮抗剂仅用于急性血管反应试验阳性者</b>。</p><p><b>慢性血栓栓塞性</b>：肺动脉内膜剥脱术为根治手段，不能手术者用利奥西呱。终末期可行房间隔造口术或肺移植。</p>' },
        { h: '预后与并发症', body: '<p>未治疗的特发性 PAH 中位生存约 2.8 年，靶向治疗后可明显改善。主要死因为<b>右心衰竭与猝死</b>，并发症包括咯血、右心衰、心律失常与肺部感染。WHO 功能分级、6 分钟步行距离与右房压是重要预后指标。</p>' }
      ],
      symptomProfile: [{ symptomId: 'dyspnea', weight: 0.9, freq: '特征性', required: true }, { symptomId: 'fatigue', weight: 0.5, freq: '常见', required: false }, { symptomId: 'hemoptysis', weight: 0.3, freq: '少见', required: false }, { symptomId: 'edema', weight: 0.5, freq: '常见', required: false }, { symptomId: 'chest-pain', weight: 0.3, freq: '常见', required: false }],
      kpIds: [], kw: ['肺动脉高压', '肺血管']
    },
    {
      id: 'cor-pulmonale', course: 'internal', chapter: '呼吸系统', textbookChapter: '第十二章肺动脉高压与慢性肺源性心脏病', system: '呼吸系统',
      etiologyType: '结构性', onset: '慢性', population: ['中老年'], en: 'Chronic cor pulmonale', aliases: ['肺心病'], icd10: 'I27.9',
      name: '慢性肺源性心脏病',
      tags: ['慢阻肺', '右心衰', 'P₂亢进', '低氧'],
      summary: '由肺组织、肺血管或胸廓慢性病变引起肺循环阻力增高、右心室肥厚扩大甚至右心衰的心脏病，我国以慢阻肺最常见；失代偿期以呼吸衰竭与右心衰为核心，治疗以控制感染、氧疗与纠正心衰为主。',
      sections: [
        { h: '概述', body: '<p>指支气管肺组织、胸廓或肺血管的慢性病变导致<b>肺血管阻力增加、肺动脉高压、右心室肥厚扩大</b>，最终发生右心衰的心脏病，分代偿期与失代偿期。我国 <b>80%~90% 由慢阻肺</b>引起。</p>' },
        { h: '病因', body: '<p><b>支气管肺疾病</b>：慢阻肺（最常见）、哮喘、支扩、肺结核、间质纤维化与尘肺。<b>胸廓运动障碍</b>：脊柱后侧凸、胸膜粘连、神经肌肉疾病与睡眠呼吸暂停。<b>肺血管疾病</b>：动脉性肺动脉高压、慢性血栓栓塞性、肺血管炎。</p><p>急性加重诱因：呼吸道感染（最常见）、过度利尿、氧疗不当、使用镇静剂、气胸与肺栓塞。</p>' },
        { h: '发病机制', body: '<p>核心环节是<b>肺动脉高压</b>：缺氧与二氧化碳潴留致肺血管收缩（功能性因素最重要）、肺血管床减少与重构、血液黏稠与容量负荷增加。右心室长期后负荷增加而肥厚、扩大乃至衰竭；缺氧与酸中毒还直接抑制心肌收缩力。</p>' },
        { h: '临床表现', body: '<p><b>代偿期</b>：慢性咳嗽咳痰、活动后气促，P₂ 亢进、三尖瓣区收缩期杂音与剑突下心脏搏动。</p><p><b>失代偿期</b>：出现<b>呼吸衰竭</b>（发绀、球结膜水肿、嗜睡、肺性脑病）与<b>右心衰</b>（颈静脉怒张、肝大压痛、肝颈回流征阳性、下肢水肿、腹水与少尿）。查体见桶状胸、呼吸音减弱与干湿啰音，三尖瓣区杂音随吸气增强。</p>' },
        { h: '辅助检查', body: '<p>血常规见红细胞与血红蛋白升高；血气示 PaO₂ 降低、PaCO₂ 升高。<b>X 线</b>：右下肺动脉干增宽不低于 15mm、肺动脉段突出与右室增大。<b>心电图</b>：电轴右偏、顺钟向转位、右室肥厚与肺型 P 波。<b>超声</b>：右室扩大、肺动脉压升高、室间隔左移。另查痰培养、BNP 与 D-二聚体。</p>' },
        { h: '诊断要点', body: '<p>慢性支气管肺或胸廓疾病史，加肺动脉高压与右心室增大证据（影像、心电图、超声），并排除冠心病、风湿性瓣膜病与先心病即可诊断。</p>' },
        { h: '诊断标准', body: '<p>有慢阻肺、支扩、肺结核或胸廓畸形等基础病；P₂ 亢进、剑突下搏动、颈静脉怒张与下肢水肿；X 线见右下肺动脉增宽、肺动脉段突出与右室增大；心电图见电轴右偏、肺型 P 波与右室肥厚；超声见右室扩大、肺动脉收缩压升高与室间隔左移；血气示低氧和（或）二氧化碳潴留。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>冠心病</td><td>有胸痛与心梗史，以左室增大为主，心电图见 ST-T 改变与病理性 Q 波，冠脉造影确诊</td></tr><tr><td>风湿性瓣膜病</td><td>心尖区舒张期或双期杂音，超声见瓣膜增厚与开放受限</td></tr><tr><td>扩张型心肌病</td><td>全心扩大以左室为主，无慢性肺病与明显低氧，BNP 明显升高</td></tr><tr><td>缩窄性心包炎</td><td>心包增厚钙化，心影不随呼吸变化，超声见心包增厚与充盈受限</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>急性加重期</b>：控制感染（按痰培养，覆盖流感嗜血杆菌、肺炎链球菌与铜绿假单胞菌）；<b>持续低流量氧疗</b>（1~2L/min，浓度 25%~29%）；通畅气道（支气管扩张剂、祛痰，必要时无创通气）；小剂量缓慢利尿（氢氯噻嗪加螺内酯，或呋塞米），警惕低钾低氯性碱中毒；利尿无效的右心衰可用小剂量地高辛；喘息明显者短期激素。</p><p><b>禁忌</b>：禁用或慎用镇静催眠药，避免高浓度吸氧。<b>缓解期</b>：戒烟、疫苗、长期家庭氧疗（每日大于 15 小时）、肺康复与规范吸入治疗。</p>' },
        { h: '预后与并发症', body: '<p>预后取决于基础肺病与是否规范氧疗。并发症包括<b>肺性脑病、酸碱与电解质紊乱、心律失常、上消化道出血、DIC 与休克</b>。长期家庭氧疗可延缓肺动脉高压进展、改善生存。</p>' }
      ],
      symptomProfile: [{ symptomId: 'dyspnea', weight: 0.9, freq: '特征性', required: true }, { symptomId: 'edema', weight: 0.7, freq: '特征性', required: false }, { symptomId: 'cough', weight: 0.6, freq: '常见', required: false }, { symptomId: 'sputum', weight: 0.5, freq: '常见', required: false }, { symptomId: 'fatigue', weight: 0.4, freq: '常见', required: false }],
      kpIds: [], kw: ['肺心病', '肺源性心脏病', '右心']
    },
    {
      id: 'tuberculous-pleuritis', course: 'internal', chapter: '呼吸系统', textbookChapter: '第十三章胸膜疾病', system: '呼吸系统',
      etiologyType: '感染', onset: '亚急性', population: ['青年', '成人'], en: 'Tuberculous pleurisy', aliases: ['结核性胸膜炎'], icd10: 'A15.6',
      name: '结核性胸膜炎',
      tags: ['结核', '胸腔积液', 'ADA 升高', '渗出液'],
      summary: '结核分枝杆菌直接蔓延或变态反应引起的胸膜炎症，青年多见，以低热盗汗、胸痛与胸腔积液为表现；胸水为淋巴细胞为主的渗出液、ADA 明显升高，治疗为规范抗结核加抽液。',
      sections: [
        { h: '概述', body: '<p>我国<b>渗出性胸腔积液最常见的原因</b>。分干性（无积液）、渗出性（最常见）与结核性脓胸三型，属肺外结核，青年与农村地区多见。</p>' },
        { h: '病因', body: '<p>病原为结核分枝杆菌（人型为主）。发病机制有两种：<b>直接蔓延</b>，邻近胸膜的结核病灶直接侵犯或经淋巴逆流；<b>变态反应</b>，结核蛋白引起胸膜迟发型超敏反应，胸水多呈过敏性质。</p>' },
        { h: '发病机制', body: '<p>胸膜毛细血管通透性增加，富含蛋白的渗出液积聚；同时胸膜淋巴回流受阻、吸收减少。大量积液压迫肺组织，引起通气受限与压迫性肺不张。</p>' },
        { h: '临床表现', body: '<p><b>结核中毒症状</b>：低热（午后为著）、盗汗、乏力、消瘦与食欲减退。<b>胸痛</b>：干性期明显，为针刺样、随呼吸与咳嗽加重；出现积液后胸痛减轻，转为胸闷与气促，积液量大时呼吸困难明显。</p><p>查体：患侧胸廓饱满、呼吸动度减弱、<b>叩诊浊音、语音震颤减弱与呼吸音减低</b>；积液上方可闻及支气管呼吸音（压迫性肺不张）。</p>' },
        { h: '辅助检查', body: '<p><b>胸水检查（关键）</b>：草黄色、比重高于 1.018、蛋白高于 30g/L、Rivalta 试验阳性；白细胞以<b>淋巴细胞为主</b>，<b>ADA 明显升高（高于 45U/L）</b>、LDH 升高、葡萄糖降低。</p><p>胸水涂片抗酸染色阳性率低，结核培养与核酸检测（Xpert MTB/RIF）可提高阳性率；胸膜活检见干酪样肉芽肿可确诊。影像见外高内低弧形影与肋膈角消失，超声用于定位定量，CT 可见胸膜增厚与肺内结核灶；血沉增快、PPD 或 IGRA 阳性支持诊断。</p>' },
        { h: '诊断要点', body: '<p>青年、低热盗汗伴单侧渗出性胸水与<b>ADA 明显升高、淋巴细胞为主</b>，结合 PPD 或 IGRA 与肺内结核灶可临床诊断，确诊依赖胸水培养、核酸或胸膜活检。</p>' },
        { h: '诊断标准', body: '<p>结核中毒症状（低热、盗汗、乏力与消瘦）；单侧胸腔积液体征并经超声或 X 线证实；胸水为<b>渗出液</b>、淋巴细胞为主且 <b>ADA 高于 45U/L</b>；胸水结核核酸或培养阳性、胸膜活检见干酪样肉芽肿为确诊依据；排除恶性、类肺炎性与其他渗出性胸水病因。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>恶性胸腔积液</td><td>中老年、消瘦明显，胸水多为血性、量大且增长快，CEA 升高，细胞学见癌细胞</td></tr><tr><td>类肺炎性胸腔积液</td><td>有肺炎表现，胸水白细胞以中性粒细胞为主、葡萄糖与 pH 明显降低，抗感染后迅速吸收</td></tr><tr><td>SLE 胸水</td><td>多为双侧且量少，伴关节痛与皮疹，ANA、抗 dsDNA 阳性，胸水 ANA 升高</td></tr><tr><td>心力衰竭性胸水</td><td>双侧、漏出液（蛋白低于 30g/L），BNP 升高，利尿后减少</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>抗结核</b>：异烟肼、利福平、吡嗪酰胺与乙胺丁醇 2 个月强化，随后异烟肼加利福平 4~7 个月巩固，总疗程 <b>6~9 个月</b>；结核性脓胸延长至 9~12 个月。</p><p><b>抽液</b>：中等以上积液尽早胸腔穿刺，每周 2~3 次、每次不超过 1000ml，可减轻中毒症状并防止胸膜增厚粘连。<b>糖皮质激素</b>：毒性症状重、积液量大且吸收慢者短期使用泼尼松 30mg/日、2~4 周减停，须在有效抗结核前提下。<b>其他</b>：营养支持、护肝；包裹性积液可胸腔内注药或行胸膜剥脱。</p>' },
        { h: '预后与并发症', body: '<p>规范治疗预后良好。并发症包括<b>胸膜增厚粘连与胸廓畸形、结核性脓胸、支气管胸膜瘘与肺不张</b>，治疗不及时可遗留限制性通气障碍。需监测抗结核药肝毒性与乙胺丁醇相关视力损害。</p>' }
      ],
      symptomProfile: [{ symptomId: 'fever', weight: 0.8, freq: '特征性', required: true }, { symptomId: 'chest-pain', weight: 0.7, freq: '常见', required: false }, { symptomId: 'dyspnea', weight: 0.6, freq: '常见', required: false }, { symptomId: 'cough', weight: 0.4, freq: '常见', required: false }, { symptomId: 'weight-loss', weight: 0.4, freq: '常见', required: false }, { symptomId: 'fatigue', weight: 0.4, freq: '常见', required: false }],
      kpIds: [], kw: ['胸膜', '胸腔积液', '结核性']
    },
    {
      id: 'spontaneous-pneumothorax', course: 'internal', chapter: '呼吸系统', textbookChapter: '第十三章胸膜疾病', system: '呼吸系统',
      etiologyType: '结构性', onset: '急性', population: ['青年', '成人'], en: 'Spontaneous pneumothorax', aliases: ['气胸'], icd10: 'J93.1',
      name: '自发性气胸',
      tags: ['突发胸痛', '呼吸困难', '肺压缩', '张力性气胸'],
      summary: '肺组织与胸膜破裂使气体进入胸膜腔形成的积气状态，青年瘦高男性多见（原发性），慢阻肺者多为继发；典型为突发胸痛伴呼吸困难，少量观察、中大量抽气或闭式引流，张力性气胸须立即减压。',
      sections: [
        { h: '概述', body: '<p>气体进入胸膜腔造成积气，使肺受压萎陷。按原因分<b>原发性</b>（无基础肺病，多为胸膜下肺大疱破裂，青年瘦高男性）与<b>继发性</b>（慢阻肺、肺结核、间质纤维化、肺癌等）；按病理生理分闭合性、开放性与<b>张力性</b>。</p>' },
        { h: '病因', body: '<p><b>原发性</b>：胸膜下肺大疱（多见上肺尖），与吸烟、身高及遗传性结缔组织病（Marfan 综合征）相关。<b>继发性</b>：慢阻肺（最常见）、肺结核、支扩、间质性肺病、肺脓肿、肺癌与月经性气胸（子宫内膜异位）。<b>诱因</b>：剧烈咳嗽、用力屏气、航空与潜水、正压通气。</p>' },
        { h: '发病机制', body: '<p>肺大疱破裂后气体进入胸膜腔，胸膜腔负压消失、肺萎陷，引起通气/血流比例失调与肺内分流，导致低氧血症。张力性者因活瓣机制气体只进不出，胸膜腔压持续升高，压迫纵隔与腔静脉，使回心血量骤降并可致休克。</p>' },
        { h: '临床表现', body: '<p><b>突发一侧胸痛</b>：刀割样或针刺样，随呼吸加重；继之出现<b>呼吸困难</b>，程度与肺压缩量及基础肺功能有关。</p><p>查体：患侧胸廓饱满、呼吸动度减弱、<b>叩诊鼓音、语音震颤减弱与呼吸音明显减低或消失</b>；张力性者见颈静脉怒张、血压下降与气管向健侧移位。</p>' },
        { h: '辅助检查', body: '<p><b>X 线（首选）</b>：外带无肺纹理透亮区与<b>肺压缩边缘（气胸线）</b>，肺向肺门萎陷，呼气相更易发现少量气胸。<b>CT</b>：精确评估压缩量、发现肺大疱与基础病变，指导病因判断与手术方案。血气示低氧血症与肺泡-动脉氧分压差增大；心电图可有电轴偏移与 ST-T 改变，易误诊为心梗。</p>' },
        { h: '诊断要点', body: '<p>突发胸痛伴呼吸困难、患侧鼓音与呼吸音消失，影像见气胸线与肺压缩即可确诊；需判断类型（尤其张力性）与病因（原发性或继发性）。</p>' },
        { h: '诊断标准', body: '<p>突发一侧胸痛与呼吸困难，可有剧烈咳嗽或屏气等诱因；患侧<b>叩诊鼓音、呼吸音减弱或消失</b>，气管可偏移；X 线见<b>外带无肺纹理区与肺压缩线</b>，CT 更明确；张力性者伴血流动力学不稳（低血压、颈静脉怒张），须立即处理而不必等待影像。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>急性心肌梗死</td><td>胸痛为压榨性、位于胸骨后并向左肩放射，心电图有 ST-T 演变、肌钙蛋白升高，无鼓音与呼吸音消失</td></tr><tr><td>肺血栓栓塞</td><td>突发呼吸困难与胸痛，可有深静脉血栓史，D-二聚体升高，CTPA 见肺动脉充盈缺损</td></tr><tr><td>支气管哮喘急性发作</td><td>既往哮喘史，双肺广泛哮鸣音，无单侧鼓音与呼吸音消失</td></tr><tr><td>巨大肺大疱</td><td>影像见薄壁囊腔、腔内无气胸线，CT 可区分，压迫周围肺但无胸膜腔积气</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>一般</b>：卧床、吸氧（高流量可加速气体吸收）、镇痛与止咳。<b>按压缩量处理</b>：肺压缩低于 20% 且症状轻者观察；中大量（大于 20%）或症状明显者行<b>胸腔穿刺抽气</b>，反复发作或持续漏气者行<b>胸腔闭式引流</b>。<b>张力性气胸</b>须在患侧锁骨中线第 2 肋间<b>立即穿刺排气减压</b>，随后闭式引流。<b>预防复发</b>：胸膜固定术、胸腔镜肺大疱切除，戒烟并避免剧烈运动与高空飞行。</p>' },
        { h: '预后与并发症', body: '<p>原发性气胸预后好，复发率 20%~30%（吸烟者更高）；继发性者复发率与死亡率明显升高。并发症包括<b>张力性气胸与休克、血气胸、复张性肺水肿、持续漏气与支气管胸膜瘘</b>。</p>' }
      ],
      symptomProfile: [{ symptomId: 'chest-pain', weight: 0.9, freq: '特征性', required: true }, { symptomId: 'dyspnea', weight: 0.9, freq: '特征性', required: true }, { symptomId: 'cough', weight: 0.3, freq: '少见', required: false }],
      kpIds: [], kw: ['气胸', '胸膜腔']
    },
    {
      id: 'osas', course: 'internal', chapter: '呼吸系统', textbookChapter: '第十四章睡眠呼吸障碍', system: '呼吸系统',
      etiologyType: '功能性', onset: '慢性', population: ['中老年', '肥胖'], en: 'Obstructive sleep apnea syndrome', aliases: ['OSAS', '阻塞性睡眠呼吸暂停'], icd10: 'G47.33',
      name: '阻塞性睡眠呼吸暂停低通气综合征',
      tags: ['打鼾', '日间嗜睡', 'AHI', 'CPAP'],
      summary: '睡眠时上气道反复塌陷致呼吸暂停与低通气，以打鼾、夜间憋醒与日间嗜睡为特征，是高血压与心脑血管事件的独立危险因素；多导睡眠监测（AHI 不低于 5 伴症状）确诊，一线治疗为减重与 CPAP。',
      sections: [
        { h: '概述', body: '<p>指睡眠时上气道反复塌陷引起<b>呼吸暂停与低通气</b>，伴间歇性低氧、微觉醒与睡眠片段化。按事件类型分阻塞性、中枢性与混合性，临床以阻塞性最常见。</p>' },
        { h: '病因', body: '<p><b>肥胖</b>是最重要的可干预因素（颈围增大、咽部脂肪沉积）；上气道解剖狭窄如鼻中隔偏曲、鼻息肉、扁桃体与腺样体肥大、舌体肥大与小颌畸形；年龄与性别（男性、绝经后女性）、家族史；饮酒、镇静催眠药、吸烟、甲状腺功能减退与肢端肥大症。</p>' },
        { h: '发病机制', body: '<p>睡眠时咽部肌肉张力下降、上气道负压增大，软组织塌陷致呼吸暂停，引起低氧与高碳酸血症，激活交感神经并产生微觉醒使气道重新开放；如此反复形成氧化应激、内皮损伤与血压昼夜节律消失。</p>' },
        { h: '临床表现', body: '<p><b>夜间</b>：响亮而不均匀的<b>打鼾</b>、呼吸暂停（多由家属发现）、憋醒、夜尿增多、多汗与睡眠不安。<b>日间</b>：<b>嗜睡</b>（驾驶与工作时易入睡，可用 ESS 评分评估）、晨起头痛、记忆力与注意力下降及情绪障碍。查体见肥胖、颈围增大、鼻咽部狭窄、扁桃体肥大与下颌后缩，常合并高血压（尤其晨峰与非杓型）。</p>' },
        { h: '辅助检查', body: '<p><b>多导睡眠监测（金标准）</b>：记录脑电、眼电、肌电、口鼻气流、胸腹运动、血氧与体位，计算<b>AHI（呼吸暂停低通气指数）</b>与最低 SpO₂，便携式设备可用于筛查。</p><p>其他：血常规（红细胞增多）、甲状腺功能、血气（日间低氧与二氧化碳潴留）、心电图与动态血压；鼻咽部 CT 或电子喉镜评估解剖狭窄。</p>' },
        { h: '诊断要点', body: '<p>有打鼾、呼吸暂停与日间嗜睡，多导睡眠监测示 <b>AHI 不低于 5 次/小时</b>即可诊断；AHI 高于 15 者即使无症状也需治疗。按 AHI 分轻（5~15）、中（15~30）、重（大于 30）。</p>' },
        { h: '诊断标准', body: '<p>睡眠中<b>响亮打鼾、呼吸暂停或憋醒</b>，家属可证实；日间嗜睡、晨起头痛与注意力下降；多导睡眠监测示 <b>AHI 不低于 5 次/小时</b>并伴症状，或 AHI 不低于 15 无论有无症状；可伴夜间低氧（SpO₂ 低于 90% 的时间占比升高）；并排除中枢性睡眠呼吸暂停、肥胖低通气与发作性睡病。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>单纯鼾症</td><td>有打鼾但监测示 AHI 低于 5，无低氧与日间嗜睡</td></tr><tr><td>中枢性睡眠呼吸暂停</td><td>监测示呼吸事件时无胸腹运动，多见于心衰与卒中，可伴 Cheyne-Stokes 呼吸</td></tr><tr><td>肥胖低通气综合征</td><td>BMI 大于 30，日间 PaCO₂ 高于 45mmHg，常与阻塞性呼吸暂停并存</td></tr><tr><td>发作性睡病</td><td>日间不可抑制的嗜睡伴猝倒、睡瘫与入睡幻觉，多次睡眠潜伏期试验潜伏期缩短</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>一般</b>：<b>减重</b>（BMI 下降 10% 可显著降低 AHI）、侧卧睡眠、戒烟酒、避免镇静催眠药，治疗甲减与鼻部疾病。</p><p><b>一线为 CPAP</b>（持续气道正压通气），适用于中重度或症状明显者，需压力滴定与依从性管理。<b>其他</b>：口腔矫治器（下颌前移，适合轻中度与不耐受 CPAP 者）；手术如悬雍垂腭咽成形术、扁桃体切除与颌骨前移，须严格选择病例。<b>合并症</b>：控制血压、改善代谢，麻醉与术前评估气道风险。</p>' },
        { h: '预后与并发症', body: '<p>是<b>高血压、冠心病、房颤、卒中、2 型糖尿病与猝死</b>的独立危险因素，还可致交通事故与认知损害。规范 CPAP 治疗可降低血压与心血管风险，改善嗜睡与生活质量。</p>' }
      ],
      symptomProfile: [{ symptomId: 'fatigue', weight: 0.8, freq: '特征性', required: true }, { symptomId: 'dyspnea', weight: 0.3, freq: '少见', required: false }, { symptomId: 'chest-pain', weight: 0.2, freq: '少见', required: false }],
      kpIds: [], kw: ['睡眠呼吸', '呼吸暂停', '打鼾']
    },
    {
      id: 'ards', course: 'internal', chapter: '呼吸系统', textbookChapter: '第十五章急性呼吸窘迫综合征', system: '呼吸系统',
      etiologyType: '炎症', onset: '急性', population: ['成人'], en: 'Acute respiratory distress syndrome', aliases: ['ARDS'], icd10: 'J80',
      name: '急性呼吸窘迫综合征',
      tags: ['柏林标准', '顽固性低氧', '双肺浸润', '小潮气量通气'],
      summary: '各种肺内外因素引起弥漫性肺泡损伤与非心源性肺水肿，表现为急性起病的顽固性低氧血症和双肺浸润影；按柏林标准诊断，治疗核心是小潮气量机械通气、适当 PEEP 与俯卧位。',
      sections: [
        { h: '概述', body: '<p>由肺内或肺外严重疾病（肺炎、脓毒症、创伤、误吸、胰腺炎）引起弥漫性肺泡损伤，导致<b>非心源性肺水肿、肺顺应性下降与顽固性低氧</b>。病死率约 35%~45%。</p>' },
        { h: '病因', body: '<p><b>肺内（直接）</b>：重症肺炎、误吸、肺挫伤、溺水、吸入有毒气体与肺栓塞。<b>肺外（间接）</b>：脓毒症（最常见）、严重创伤与休克、急性胰腺炎、大量输血、体外循环与药物中毒。</p>' },
        { h: '发病机制', body: '<p>肺泡上皮与毛细血管内皮损伤使通透性增加，<b>富含蛋白的渗出液充满肺泡</b>形成漏出性肺水肿，肺泡塌陷并出现通气/血流比例失调与肺内分流，导致顽固性低氧；肺顺应性显著下降（婴儿肺），呼吸功增加，可致呼吸机相关肺损伤与多器官衰竭。</p>' },
        { h: '临床表现', body: '<p>起病急，多在原发病后 24~72 小时出现<b>进行性呼吸窘迫</b>、气促与发绀，常规氧疗难以纠正；早期可无啰音，后期双肺湿啰音；常伴原发病表现如发热、低血压与少尿。</p>' },
        { h: '辅助检查', body: '<p><b>血气</b>：PaO₂ 明显降低、<b>氧合指数（PaO₂/FiO₂）不高于 300</b>，早期 PaCO₂ 降低（过度通气），晚期升高。<b>影像</b>：双肺弥漫浸润、磨玻璃与实变，<b>不能完全用心衰或液体负荷解释</b>。<b>超声心动</b>：排除左心衰（射血分数正常、无明显左房扩大），BNP 一般不高。另查 PCT、CRP、病原学（肺泡灌洗）、乳酸与 SOFA 评分。</p>' },
        { h: '诊断要点', body: '<p>按<b>柏林定义</b>：起病在已知诱因后 1 周内；双肺浸润影不能完全由心衰或液体过负荷解释；氧合指数不高于 300 且 PEEP 不低于 5cmH₂O；排除心源性肺水肿。按氧合指数分轻（201~300）、中（101~200）、重（不高于 100）。</p>' },
        { h: '诊断标准', body: '<p>起病时间：1 周内出现新发或加重的呼吸症状；影像见<b>双肺斑片状浸润或实变</b>，不能用积液、肺不张或结节完全解释；肺水肿不能完全由心衰或液体负荷解释，需客观评估；氧合 <b>PaO₂/FiO₂ 不高于 300 且 PEEP 不低于 5cmH₂O</b>；分级为轻度 201~300、中度 101~200、重度不高于 100。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>心源性肺水肿</td><td>有心衰或心梗史，端坐呼吸、粉红色泡沫痰，超声见射血分数降低与左房扩大，BNP 明显升高，利尿有效</td></tr><tr><td>重症肺炎</td><td>有明确感染灶与病原，影像可为叶段实变，抗感染后改善，可与 ARDS 并存</td></tr><tr><td>弥漫性肺泡出血</td><td>咯血、贫血，灌洗液血性且见含铁血黄素巨噬细胞，常伴自身免疫病或血管炎</td></tr><tr><td>急性间质性肺炎</td><td>无明确诱因，HRCT 见弥漫磨玻璃与牵拉支扩，激素反应差，属特发性</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>病因治疗</b>：控制感染、实施脓毒症集束化治疗、充分引流、停用诱发药物。</p><p><b>机械通气（核心）</b>：<b>小潮气量 6ml/kg 理想体重</b>、平台压低于 30cmH₂O、适当 PEEP（8~15cmH₂O）与允许性高碳酸血症；中重度者<b>俯卧位通气</b>每日不少于 12 小时；采用保守液体策略。镇静镇痛，早期中重度可短期用肌松药，肺复张慎用；ECMO 用于常规通气失败的严重低氧或高碳酸。</p><p><b>药物</b>：不推荐常规大剂量激素，重症（尤其新冠相关）可短期用糖皮质激素；不常规使用一氧化氮与表面活性剂。</p>' },
        { h: '预后与并发症', body: '<p>病死率 35%~45%，重度更高。并发症包括<b>呼吸机相关肺损伤与气胸、呼吸机相关肺炎、深静脉血栓、ICU 获得性肌无力与多器官功能障碍</b>；存活者部分遗留肺功能下降与认知、心理障碍。</p>' }
      ],
      symptomProfile: [{ symptomId: 'dyspnea', weight: 0.95, freq: '特征性', required: true }, { symptomId: 'cough', weight: 0.4, freq: '常见', required: false }, { symptomId: 'fever', weight: 0.4, freq: '常见', required: false }, { symptomId: 'fatigue', weight: 0.4, freq: '常见', required: false }],
      kpIds: [], kw: ['ARDS', '呼吸窘迫', '肺泡']
    },
    {
      id: 'respiratory-failure', course: 'internal', chapter: '呼吸系统', textbookChapter: '第十六章呼吸衰竭与呼吸支持技术', system: '呼吸系统',
      etiologyType: '通气/换气障碍', onset: '急性或慢性', population: ['成人'], en: 'Respiratory failure', aliases: ['呼衰'], icd10: 'J96.9',
      name: '呼吸衰竭',
      tags: ['低氧血症', '二氧化碳潴留', '氧疗', '机械通气'],
      summary: '海平面静息呼吸空气时 PaO₂ 低于 60mmHg（伴或不伴 PaCO₂ 高于 50mmHg）的病理生理状态，分 I 型（换气障碍）与 II 型（通气障碍）；治疗关键是分层氧疗、无创或有创通气与病因处理。',
      sections: [
        { h: '概述', body: '<p>指各种原因引起肺通气和（或）换气功能严重障碍，静息呼吸空气时 <b>PaO₂ 低于 60mmHg</b>，伴或不伴 <b>PaCO₂ 高于 50mmHg</b>。按血气分 I 型（低氧、PaCO₂ 正常或降低）与 II 型（低氧伴高碳酸）；按病程分急性与慢性，慢性呼衰急性加重最常见。</p>' },
        { h: '病因', body: '<p><b>气道阻塞</b>：慢阻肺、哮喘、异物与喉头水肿。<b>肺实质</b>：肺炎、ARDS、间质纤维化与肺水肿。<b>肺血管</b>：肺栓塞与肺血管炎。<b>胸廓与胸膜</b>：气胸、胸腔积液、连枷胸与脊柱畸形。<b>神经肌肉</b>：脑卒中、格林-巴利综合征、重症肌无力与镇静药过量。</p>' },
        { h: '发病机制', body: '<p>核心为<b>肺泡通气不足、通气/血流比例失调、肺内分流与弥散障碍</b>：I 型以比例失调与分流为主（低氧不伴高碳酸），II 型以肺泡通气不足为主（低氧伴高碳酸）。低氧与高碳酸引起肺动脉高压、脑水肿与心肌抑制，导致多器官损害。</p>' },
        { h: '临床表现', body: '<p><b>低氧</b>：呼吸困难、发绀、心率增快与注意力下降，严重者意识障碍。<b>高碳酸</b>：<b>球结膜水肿、皮肤温暖多汗、瞳孔缩小、嗜睡甚至肺性脑病</b>（二氧化碳麻醉），可伴头痛与扑翼样震颤。查体见辅助呼吸肌参与、三凹征与呼吸节律异常；并发右心衰时颈静脉怒张与下肢水肿。</p>' },
        { h: '辅助检查', body: '<p><b>动脉血气（诊断依据）</b>：PaO₂ 低于 60mmHg，PaCO₂ 高于 50mmHg（II 型），pH 用于判断急慢性与代偿，慢性者可见代偿性 HCO₃⁻ 升高。另查血常规、电解质（低钾低氯）、肝肾功能、BNP 与 D-二聚体；胸片或 CT、缓解期肺功能与心电图。</p>' },
        { h: '诊断要点', body: '<p>有基础病因与呼吸困难表现，<b>血气</b>示 PaO₂ 低于 60mmHg 即可诊断；结合 PaCO₂ 分型，结合 pH 与 HCO₃⁻ 判断急性或慢性。</p>' },
        { h: '诊断标准', body: '<p>海平面、静息、呼吸空气条件下 <b>PaO₂ 低于 60mmHg</b>；可伴 <b>PaCO₂ 高于 50mmHg</b>（II 型）；I 型者 PaCO₂ 正常或降低，以换气障碍为主；II 型者 PaCO₂ 高于 50mmHg，以通气障碍为主；慢性呼衰急性加重者基础慢性呼衰加 pH 低于 7.35 提示失代偿。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>心源性肺水肿</td><td>端坐呼吸、粉红色泡沫痰、双肺底湿啰音，BNP 升高，利尿与扩血管有效</td></tr><tr><td>重度贫血性缺氧</td><td>PaO₂ 正常但携氧能力下降，血红蛋白明显降低，给氧效果有限</td></tr><tr><td>肺血栓栓塞</td><td>突发呼吸困难伴胸痛，低氧但影像无明显浸润，D-二聚体升高，CTPA 确诊</td></tr><tr><td>代谢性酸中毒致呼吸增快</td><td>PaCO₂ 降低而非升高，pH 降低伴 HCO₃⁻ 下降，属代偿性过度通气</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>氧疗</b>：I 型可较高浓度吸氧（目标 SpO₂ 92%~96%）；<b>II 型须持续低流量</b>（1~2L/min、浓度低于 35%），目标 SpO₂ 88%~92%，避免抑制呼吸中枢。</p><p><b>通气支持</b>：意识清且能配合者用<b>无创正压通气</b>（BiPAP，慢阻肺急性加重首选）；意识障碍、气道保护差或无创失败者行<b>气管插管有创通气</b>，极重度可考虑 ECMO。<b>病因与并发症</b>：抗感染、解痉祛痰、利尿、纠正电解质与酸碱失衡、营养支持、防治消化道出血与深静脉血栓。禁用或慎用镇静催眠药，避免高浓度吸氧与过度通气致碱中毒。</p>' },
        { h: '预后与并发症', body: '<p>预后取决于基础病与是否及时通气支持。并发症包括<b>肺性脑病、消化道出血、DIC、心律失常、肾功能不全与呼吸机相关肺炎</b>。慢性 II 型呼衰长期家庭氧疗（每日大于 15 小时）可改善生存。</p>' }
      ],
      symptomProfile: [{ symptomId: 'dyspnea', weight: 0.9, freq: '特征性', required: true }, { symptomId: 'fatigue', weight: 0.4, freq: '常见', required: false }, { symptomId: 'edema', weight: 0.3, freq: '少见', required: false }],
      kpIds: [], kw: ['呼吸衰竭', '血气', '氧疗', '通气']
    },
    {
      id: 'mediastinal-tumor', course: 'internal', chapter: '呼吸系统', textbookChapter: '第十八章纵隔肿瘤', system: '呼吸系统',
      etiologyType: '肿瘤', onset: '慢性', population: ['成人'], en: 'Mediastinal tumor', aliases: ['纵隔占位'], icd10: 'D38.3',
      name: '纵隔肿瘤',
      tags: ['纵隔分区', '胸腺瘤', '压迫症状', '影像定位'],
      summary: '纵隔内多种组织来源的肿瘤与囊肿总称，按前、中、后纵隔分区推断病理类型：前纵隔多见胸腺瘤、畸胎瘤与淋巴瘤，后纵隔多为神经源性肿瘤；治疗以手术为主，淋巴瘤以化疗为主。',
      sections: [
        { h: '概述', body: '<p>指起源于纵隔内各种组织（胸腺、淋巴、神经、脂肪、血管、胚胎残余）的肿瘤与囊肿。按<b>解剖分区</b>推断类型是诊断第一步：<b>前纵隔</b>多见胸腺瘤、畸胎瘤与生殖细胞肿瘤、淋巴瘤与胸骨后甲状腺；<b>中纵隔</b>多见淋巴瘤、淋巴结结核、心包囊肿与支气管囊肿；<b>后纵隔</b>多为神经鞘瘤、神经纤维瘤与神经节细胞瘤。</p>' },
        { h: '病因', body: '<p>多为先天性胚胎残余或组织异常增生；部分与遗传综合征相关，如胸腺瘤合并重症肌无力、畸胎瘤源于生殖细胞、神经纤维瘤病与 NF1 基因相关。淋巴瘤与免疫缺陷及 EBV 感染相关。</p>' },
        { h: '发病机制', body: '<p>肿瘤生长产生<b>占位与压迫</b>：压迫气管致咳嗽与呼吸困难，压迫食管致吞咽困难，压迫上腔静脉致<b>上腔静脉综合征</b>，压迫喉返神经致声嘶，侵犯胸膜致胸痛与积液。胸腺瘤可伴自身免疫异常，如重症肌无力、纯红再障与低丙种球蛋白血症。</p>' },
        { h: '临床表现', body: '<p>约 1/3 患者无症状，体检胸片发现。<b>胸痛、胸闷与咳嗽</b>常见；压迫症状见呼吸困难、吞咽困难、声嘶与上腔静脉综合征（面颈上肢肿胀、颈静脉怒张）；可伴重症肌无力表现（眼睑下垂、构音障碍与肢体近端无力）。畸胎瘤破裂或感染可致发热与胸痛，神经源性肿瘤可致 Horner 综合征或肋间神经痛。</p>' },
        { h: '辅助检查', body: '<p><b>胸部增强 CT（首选）</b>：明确部位、大小、密度（脂肪、钙化、囊性）与大血管关系，判断分区。MRI 用于评估神经源性肿瘤与椎管内侵犯；PET-CT 用于淋巴瘤分期与良恶性判断。</p><p>肿瘤标志物查 AFP、β-hCG、CEA 与 NSE，疑淋巴瘤查 LDH 与骨髓；活检可经 CT 或超声引导穿刺、纵隔镜或 EBUS-TBNA，<b>疑胸腺瘤者术前避免穿刺</b>（防种植与诱发肌无力）。合并肌无力者查肌电图与抗 AChR 抗体。</p>' },
        { h: '诊断要点', body: '<p>影像发现纵隔占位，结合分区与密度特征推断类型，配合肿瘤标志物与活检明确病理，并评估压迫并发症与合并的自身免疫病。</p>' },
        { h: '诊断标准', body: '<p>胸部影像见纵隔内占位，CT 明确分区与密度；有压迫症状或合并重症肌无力等旁肿瘤综合征；肿瘤标志物异常支持生殖细胞肿瘤或神经内分泌肿瘤；病理（穿刺、纵隔镜或手术）确诊类型；需与肺癌纵隔淋巴结转移、纵隔淋巴结结核鉴别。</p>' },
        { h: '鉴别诊断', body: '<table class="tbl"><thead><tr><th>疾病</th><th>关键鉴别点</th></tr></thead><tbody><tr><td>肺癌纵隔淋巴结转移</td><td>有肺内原发灶，淋巴结多位于隆突下与气管旁，PET-CT 高代谢，穿刺见癌细胞</td></tr><tr><td>纵隔淋巴结结核</td><td>青年、低热盗汗，CT 见环形强化与钙化，PPD 或 IGRA 阳性，抗结核有效</td></tr><tr><td>淋巴瘤</td><td>多发淋巴结融合并包绕血管，PET-CT 高代谢，LDH 升高，活检确诊</td></tr><tr><td>胸骨后甲状腺肿</td><td>与颈部甲状腺相连，碘摄取增高，可随吞咽上下移动，CT 见连续性</td></tr></tbody></table>' },
        { h: '治疗', body: '<p><b>手术</b>：胸腺瘤、畸胎瘤、神经源性肿瘤、支气管囊肿与心包囊肿首选完整切除；胸腺瘤合并重症肌无力者术后需继续免疫治疗。<b>淋巴瘤</b>以化疗为主（ABVD、R-CHOP 等），必要时放疗，手术仅用于活检。<b>生殖细胞肿瘤</b>按病理类型化疗（BEP 方案），残留灶手术。<b>压迫急症</b>：上腔静脉综合征需抬高床头、利尿与激素，恶性者放疗或支架置入。</p>' },
        { h: '预后与并发症', body: '<p>良性肿瘤与囊肿完整切除后预后良好；胸腺瘤按 Masaoka 分期，晚期易局部复发与胸膜播散；恶性肿瘤预后取决于病理类型与分期。并发症包括<b>上腔静脉综合征、气道压迫窒息、重症肌无力危象与术后呼吸功能不全</b>。</p>' }
      ],
      symptomProfile: [{ symptomId: 'chest-pain', weight: 0.6, freq: '常见', required: false }, { symptomId: 'cough', weight: 0.5, freq: '常见', required: false }, { symptomId: 'dyspnea', weight: 0.5, freq: '常见', required: false }, { symptomId: 'weight-loss', weight: 0.3, freq: '少见', required: false }],
      kpIds: [], kw: ['纵隔', '胸腺', '畸胎']
    }
  ];
  if (B.length !== 13) return;
  var added = 0, skipped = 0;
  B.forEach(function (d) {
    if (DATA.diseases[d.id]) { skipped++; return; }
    var body = {};
    Object.keys(d).forEach(function (k) { if (k !== 'kw' && k !== 'textbookChapter') body[k] = d[k]; });
    body.textbookChapter = d.textbookChapter;
    var kps = Object.values(DATA.kp || {}).filter(function (k) { return k.course === 'internal' && k.chapter === d.textbookChapter; });
    var kw = d.kw || [];
    var hit = kps.filter(function (k) { var t = (k.title || '') + ' ' + (k.section || ''); return kw.some(function (w) { return t.indexOf(w) >= 0; }); });
    body.kpIds = (hit.length ? hit : kps).slice(0, 12).map(function (k) { return k.id; });
    DATA.diseases[d.id] = body;
    added++;
  });
  window.__disB1 = { added: added, skipped: skipped, total: Object.keys(DATA.diseases).length };
})();

;
/* 冷启动深链修正：patch 注入的 kp 在主文件路由首次渲染时尚未加载，
   直接打开 #/kp/<patch-kp-id> 会显示“知识点不存在”。
   本补丁在所有 patch 脚本之后执行，若当前是 #/kp 路由则触发一次重渲染。
   不修改任何数据，仅补一次路由刷新。 */
(function () {
  try {
    var h = location.hash || '';
    if (h.indexOf('#/kp/') !== 0 && h.indexOf('#/quiz') !== 0) return;
    setTimeout(function () {
      try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {}
    }, 80);
  } catch (e) {}
})();

;
/* 传染病 7 条：疾病库新增 + 7 条微生物 diseases 回填 + ch18 病理 kp 关联；不改已有疾病、不改 kp 正文 */
(function(){
  if (typeof DATA === 'undefined' || !DATA) { console.warn('[infectious-diseases] DATA 未就绪'); return; }
  if (!DATA.diseases) DATA.diseases = {};
  if (!Array.isArray(DATA.drugs)) DATA.drugs = [];

  /* 基础药物库的 key 由前端按数组序号生成（drug-1…）；先固化，保证疾病 drugs 引用可解析 */
  DATA.drugs.forEach(function(d, i){
    if (d && !d.key) d.key = 'drug-' + (i + 1);
  });

  var D = {
    "typhoid-fever": {
      "id": "typhoid-fever",
      "course": "internal",
      "chapter": "感染性疾病",
      "system": "传染病",
      "etiologyType": "感染",
      "onset": "急性",
      "population": ["成人", "儿童"],
      "en": "Typhoid fever",
      "aliases": ["伤寒", "伤寒沙门菌感染", "肠热症"],
      "icd10": "A01.0",
      "name": "伤寒",
      "tags": ["持续高热", "相对缓脉", "玫瑰疹", "血培养", "肠穿孔"],
      "summary": "伤寒沙门菌经消化道传播；持续高热、相对缓脉、玫瑰疹、脾大、白细胞减少；血培养或骨髓培养首选；头孢曲松等抗感染，警惕肠出血与肠穿孔。",
      "sections": [
        {"h": "概述", "body": "<p>伤寒是由伤寒沙门菌引起的急性消化道传染病，典型表现为持续高热、相对缓脉、玫瑰疹、脾大和白细胞减少。夏秋季多见，卫生条件差、水源或食物被污染的地区风险更高。</p><p>本病以菌血症为临床核心，回肠末端淋巴组织是主要靶器官；肠出血、肠穿孔是危及生命的并发症。</p>"},
        {"h": "病因", "body": "<ul><li><b>病原体</b>：伤寒沙门菌，革兰阴性杆菌，属沙门菌属 D 群，具脂多糖内毒素和 Vi 抗原。</li><li><b>传染源</b>：患者和带菌者，尤其是胆囊带菌者；带菌者可在粪便中长期排菌。</li><li><b>传播途径</b>：粪-口传播，经污染的水、食物、手或苍蝇传播；水源污染可引起暴发。</li><li><b>易感人群</b>：普遍易感，病后可获得一定免疫力，但不同菌株间无完全交叉保护。</li></ul>"},
        {"h": "发病机制", "body": "<p>伤寒沙门菌经口进入消化道，未被胃酸杀灭的细菌侵入回肠末端淋巴组织，被巨噬细胞吞噬后在细胞内繁殖。细菌经淋巴管进入血流，形成第一次菌血症；随后在肝、脾、骨髓、胆囊等网状内皮系统继续繁殖，再次入血形成第二次菌血症并出现典型临床症状。</p><p>细菌释放内毒素引起发热、毒血症和白细胞减少；胆囊带菌可成为持续传染源。回肠末端 Peyer 集结的坏死、溃疡与修复过程，决定了肠出血和肠穿孔的时间窗。</p>"},
        {"h": "病理", "body": "<ul><li><b>回肠末端</b>：Peyer 集结肿胀、坏死，形成沿肠长轴排列的椭圆形溃疡；底部可深达肌层甚至浆膜。</li><li><b>镜下</b>：巨噬细胞吞噬红细胞、淋巴细胞和细菌，形成伤寒细胞；伤寒细胞聚集成伤寒小结。</li><li><b>脾与肝</b>：脾轻度至中度肿大，肝细胞脂肪变性、灶性坏死；骨髓可见伤寒小结。</li><li><b>并发症病理</b>：溃疡侵蚀血管致肠出血，穿透肠壁致肠穿孔；胆囊可长期带菌。</li></ul>"},
        {"h": "临床表现", "body": "<ul><li><b>潜伏期</b>：通常 7～14 天，可短至 3 天、长至 30 天。</li><li><b>典型表现</b>：持续高热，体温逐日升高并呈稽留热；相对缓脉；表情淡漠、反应迟钝；玫瑰疹多见于胸腹部；脾大；食欲减退、腹胀、便秘或腹泻。</li><li><b>实验室特点</b>：白细胞减少，中性粒细胞减少，嗜酸性粒细胞减少或消失。</li><li><b>并发症</b>：肠出血、肠穿孔多发生在病程第 2～3 周；还可有中毒性心肌炎、中毒性脑病、胆囊炎、肺炎等。</li></ul>"},
        {"h": "辅助检查", "body": "<ul><li><b>血培养</b>：首选，病程第 1 周阳性率最高；已用抗菌药物者阳性率下降。</li><li><b>骨髓培养</b>：阳性率高于血培养，且受抗菌药物影响较小，是疑难病例的重要确诊手段。</li><li><b>粪便培养</b>：病程第 3～4 周阳性率较高；带菌者粪便培养有助于发现传染源。</li><li><b>尿培养</b>：病程后期可阳性。</li><li><b>血清学</b>：Widal 试验特异性与敏感性有限，仅作辅助，不能替代培养。</li><li><b>血常规</b>：白细胞减少、嗜酸性粒细胞减少；肠穿孔时白细胞可升高。</li></ul>"},
        {"h": "诊断与鉴别诊断", "body": "<p><b>诊断要点：</b>流行季节、不洁饮食史，持续高热、相对缓脉、玫瑰疹、脾大、白细胞减少；血培养或骨髓培养分离出伤寒沙门菌即可确诊。</p><p><b>鉴别诊断：</b></p><ul><li><b>疟疾</b>：寒战、高热、大汗呈周期性发作，厚薄血膜可查见疟原虫；伤寒为持续高热、相对缓脉，血培养阳性。</li><li><b>败血症</b>：多有明确感染灶、寒战高热，白细胞常升高，血培养可分离出其他致病菌；伤寒白细胞常减少。</li><li><b>布鲁菌病</b>：有牛羊接触史，波状热、关节痛、出汗，血培养或血清学确诊。</li></ul>"},
        {"h": "治疗", "body": "<ul><li><b>抗感染</b>：首选头孢曲松；敏感菌株可用左氧氟沙星；复方磺胺甲噁唑可用于敏感菌或特定地区。疗程通常 14 天，重症或并发症者延长。</li><li><b>耐药处理</b>：根据血培养/骨髓培养药敏结果调整；氟喹诺酮耐药株避免单用。</li><li><b>对症支持</b>：补液、退热、营养支持；慎用强效退热药，避免大量出汗和血压下降。</li><li><b>并发症</b>：肠出血时禁食、补液、输血；肠穿孔时禁食、胃肠减压、抗感染并尽早外科手术。</li><li><b>隔离与消毒</b>：消化道隔离至症状消失、粪便培养连续阴性；处理排泄物，保护水源和食物。</li></ul>"},
        {"h": "预防与预后", "body": "<ul><li>管理传染源：及时报告、隔离治疗患者，发现并处理带菌者。</li><li>切断传播途径：安全饮水、食物卫生、饭前便后洗手、灭蝇；不喝生水、不吃不洁食物。</li><li>保护易感人群：流行区可接种伤寒疫苗；高危人群加强卫生宣教。</li><li>及时有效抗感染后多数预后良好；出现肠穿孔、中毒性心肌炎或脑病者预后差。</li></ul>"}
      ],
      "symptomProfile": [
        {"symptomId": "fever", "weight": 0.9, "freq": "特征性", "required": true},
        {"symptomId": "headache", "weight": 0.6, "freq": "常见", "required": false},
        {"symptomId": "abdominal-pain", "weight": 0.6, "freq": "常见", "required": false},
        {"symptomId": "diarrhea", "weight": 0.5, "freq": "常见", "required": false},
        {"symptomId": "rash", "weight": 0.7, "freq": "特征性", "required": false},
        {"symptomId": "fatigue", "weight": 0.5, "freq": "常见", "required": false}
      ],
      "kpIds": ["kp-patho-ch18-06"],
      "drugs": ["drug-3", "drug-4", "drug-57"]
    },
    "bacillary-dysentery": {
      "id": "bacillary-dysentery",
      "course": "internal",
      "chapter": "感染性疾病",
      "system": "传染病",
      "etiologyType": "感染",
      "onset": "急性",
      "population": ["成人", "儿童"],
      "en": "Bacillary dysentery",
      "aliases": ["细菌性痢疾", "菌痢", "志贺菌病"],
      "icd10": "A03.9",
      "name": "细菌性痢疾",
      "tags": ["黏液脓血便", "里急后重", "志贺菌", "粪便培养"],
      "summary": "志贺菌经粪-口传播，侵袭结肠黏膜；发热、腹痛、里急后重、黏液脓血便；粪便镜检与粪便培养首选；左氧氟沙星或头孢曲松抗感染，警惕中毒型菌痢。",
      "sections": [
        {"h": "概述", "body": "<p>细菌性痢疾简称菌痢，由志贺菌属引起，是常见的急性肠道传染病。病变主要在结肠，以乙状结肠和直肠最明显。夏秋季高发，儿童和青壮年多见。</p><p>典型表现为发热、腹痛、里急后重和黏液脓血便；中毒型菌痢可迅速出现休克或脑型表现，病死率高。</p>"},
        {"h": "病因", "body": "<ul><li><b>病原体</b>：志贺菌属，革兰阴性杆菌，分为 A 群（痢疾志贺菌）、B 群（福氏志贺菌）、C 群（鲍氏志贺菌）、D 群（宋内志贺菌）。我国以福氏和宋内志贺菌常见。</li><li><b>传染源</b>：患者和带菌者；粪便排菌，带菌者尤其慢性带菌者是重要传染源。</li><li><b>传播途径</b>：粪-口传播，经污染的水、食物、手和苍蝇传播；污染水源可引起暴发。</li><li><b>感染剂量</b>：志贺菌感染剂量低，少量细菌即可致病。</li></ul>"},
        {"h": "发病机制", "body": "<p>志贺菌经口进入结肠，借助侵袭性质粒侵入结肠黏膜上皮细胞和固有层，在细胞内繁殖并扩散至邻近细胞。细菌释放内毒素，引起局部炎症、上皮坏死和浅表溃疡；内毒素吸收入血可致发热、毒血症，严重时引起微循环障碍和休克。</p><p>病变局限于结肠黏膜层，一般不侵入血流，故血培养阳性率低。中毒型菌痢的休克和脑病主要与内毒素介导的全身炎症反应有关。</p>"},
        {"h": "病理", "body": "<ul><li><b>结肠黏膜</b>：急性纤维素性坏死性炎，表面形成灰白色假膜；假膜脱落形成地图状浅表溃疡。</li><li><b>镜下</b>：黏膜固有层大量中性粒细胞浸润，上皮细胞坏死、脱落，隐窝脓肿；溃疡一般不超过黏膜下层。</li><li><b>部位</b>：乙状结肠和直肠最明显，可累及全结肠。</li><li><b>与阿米巴痢疾区别</b>：菌痢为浅表、地图状溃疡；阿米巴痢疾为烧瓶样溃疡，底部宽、开口小，周围炎症轻。</li></ul>"},
        {"h": "临床表现", "body": "<ul><li><b>普通型</b>：起病急，发热、腹痛、里急后重，排便次数增多，粪便初为稀水样，后转为黏液脓血便；左下腹压痛。</li><li><b>轻型</b>：低热或无热，腹泻次数少，粪便呈稀糊状，易被误诊为肠炎。</li><li><b>中毒型</b>：多见于儿童，起病急骤，高热、惊厥、意识障碍，迅速出现休克或呼吸衰竭；肠道症状可很轻。</li><li><b>慢性菌痢</b>：病程超过 2 个月，反复腹痛、腹泻或黏液便，常有诱因。</li></ul>"},
        {"h": "辅助检查", "body": "<ul><li><b>粪便常规</b>：白细胞和红细胞增多，可见吞噬细胞；这是最快捷的初筛。</li><li><b>粪便培养</b>：首选确诊方法，尽量在使用抗菌药物前采集新鲜黏液脓血便，接种选择培养基并做药敏。</li><li><b>血常规</b>：白细胞和中性粒细胞升高；中毒型可有白细胞异常升高或降低。</li><li><b>血培养</b>：普通型阳性率低；中毒型或疑似败血症时应做。</li><li><b>结肠镜</b>：慢性菌痢或需与溃疡性结肠炎鉴别时可见黏膜充血、水肿、浅表溃疡。</li></ul>"},
        {"h": "诊断与鉴别诊断", "body": "<p><b>诊断要点：</b>流行季节、不洁饮食史，发热、腹痛、里急后重、黏液脓血便，左下腹压痛；粪便镜检白细胞/红细胞增多，粪便培养志贺菌阳性即可确诊。</p><p><b>鉴别诊断：</b></p><ul><li><b>阿米巴痢疾</b>：起病较缓，腹痛多位于右下腹，粪便呈暗红色果酱样，粪检可查见溶组织内阿米巴滋养体/包囊；菌痢为黏液脓血便、里急后重明显。</li><li><b>溃疡性结肠炎</b>：慢性反复发作，黏液血便、里急后重，结肠镜见连续性黏膜炎症、糜烂和溃疡，粪便培养阴性；菌痢多有急性感染史和病原学证据。</li><li><b>细菌性食物中毒</b>：同食者集体发病，呕吐明显，病程短，粪便培养可分离相应致病菌。</li></ul>"},
        {"h": "治疗", "body": "<ul><li><b>抗感染</b>：首选左氧氟沙星或头孢曲松；复方磺胺甲噁唑可用于敏感菌。根据当地耐药情况和药敏结果调整。</li><li><b>补液</b>：口服补液盐为主，脱水明显或不能口服者静脉补液，纠正电解质紊乱。</li><li><b>对症</b>：高热者物理降温或退热；腹痛明显者可短时解痉，但避免过度使用止泻药。</li><li><b>中毒型菌痢</b>：静脉抗感染，抗休克（补液、血管活性药物），降颅压、止惊，必要时呼吸支持。</li><li><b>隔离</b>：消化道隔离至症状消失、粪便培养连续阴性。</li></ul>"},
        {"h": "预防与预后", "body": "<ul><li>管理传染源：早期发现、隔离治疗患者和带菌者，慢性带菌者应调离食品、托幼等工作。</li><li>切断传播途径：安全饮水、食品卫生、饭前便后洗手、灭蝇；不食不洁食物。</li><li>保护易感人群：加强卫生宣教；疫苗保护有限，不能替代基础卫生措施。</li><li>普通型及时治疗多可痊愈；中毒型菌痢病情凶险，需早期识别和积极抢救。</li></ul>"}
      ],
      "symptomProfile": [
        {"symptomId": "fever", "weight": 0.8, "freq": "常见", "required": true},
        {"symptomId": "abdominal-pain", "weight": 0.9, "freq": "特征性", "required": true},
        {"symptomId": "diarrhea", "weight": 0.9, "freq": "特征性", "required": true},
        {"symptomId": "nausea-vomiting", "weight": 0.5, "freq": "常见", "required": false},
        {"symptomId": "fatigue", "weight": 0.4, "freq": "常见", "required": false}
      ],
      "kpIds": ["kp-patho-ch18-07"],
      "drugs": ["drug-4", "drug-3", "drug-57"]
    },
    "epidemic-cerebrospinal-meningitis": {
      "id": "epidemic-cerebrospinal-meningitis",
      "course": "internal",
      "chapter": "感染性疾病",
      "system": "传染病",
      "etiologyType": "感染",
      "onset": "急性",
      "population": ["儿童", "成人"],
      "en": "Epidemic cerebrospinal meningitis",
      "aliases": ["流行性脑脊髓膜炎", "流脑", "脑膜炎球菌性脑膜炎"],
      "icd10": "A39.0",
      "name": "流行性脑脊髓膜炎",
      "tags": ["高热", "脑膜刺激征", "瘀点瘀斑", "脑脊液", "脑膜炎奈瑟菌"],
      "summary": "脑膜炎奈瑟菌经飞沫传播；高热、头痛、呕吐、脑膜刺激征、皮肤瘀点瘀斑；脑脊液涂片与培养首选；青霉素G或头孢曲松抗感染，暴发型需抗休克。",
      "sections": [
        {"h": "概述", "body": "<p>流行性脑脊髓膜炎简称流脑，由脑膜炎奈瑟菌引起，是冬春季常见的急性呼吸道传染病。病原菌自鼻咽部侵入，经血流播散至软脑膜，形成化脓性脑膜炎。</p><p>普通型以高热、头痛、呕吐、脑膜刺激征和皮肤瘀点瘀斑为特征；暴发型可迅速出现休克、DIC 或脑疝，病死率高。</p>"},
        {"h": "病因", "body": "<ul><li><b>病原体</b>：脑膜炎奈瑟菌，革兰阴性双球菌，呈肾形或咖啡豆形，有荚膜和菌毛。</li><li><b>传染源</b>：患者和带菌者；带菌者是主要传染源，鼻咽部带菌率较高。</li><li><b>传播途径</b>：飞沫传播，密切接触或拥挤环境易传播；冬春季高发。</li><li><b>易感人群</b>：儿童和青少年多见；人群对菌群免疫不持久，可反复带菌。</li></ul>"},
        {"h": "发病机制", "body": "<p>脑膜炎奈瑟菌黏附于鼻咽部上皮，侵入黏膜下层进入血流形成菌血症。细菌荚膜抵抗吞噬，内毒素引起全身毒血症、血管内皮损伤和微循环障碍，形成皮肤瘀点瘀斑；细菌通过血脑屏障累及软脑膜，引起化脓性炎症和脑水肿。</p><p>暴发型流脑以严重内毒素血症、休克和 DIC 为核心；脑膜炎症和脑水肿可致颅内压升高甚至脑疝。</p>"},
        {"h": "病理", "body": "<ul><li><b>软脑膜</b>：化脓性炎症，蛛网膜下腔充满脓性渗出物，以中性粒细胞为主。</li><li><b>血管</b>：内毒素损伤血管内皮，可见血管炎、血栓形成和灶性出血，临床表现为瘀点瘀斑。</li><li><b>脑实质</b>：可因脑水肿、颅内压升高而受压；暴发型可见脑疝。</li><li><b>其他</b>：暴发型可并发肾上腺出血、DIC 和多器官功能障碍。</li></ul>"},
        {"h": "临床表现", "body": "<ul><li><b>普通型</b>：高热、头痛、呕吐、颈项强直、Kernig 征和 Brudzinski 征阳性；皮肤瘀点瘀斑，多见于躯干和四肢。</li><li><b>暴发型休克型</b>：起病急，瘀点迅速增多融合，血压下降、四肢厥冷、脉搏细速，可伴 DIC。</li><li><b>暴发型脑型</b>：剧烈头痛、频繁呕吐、意识障碍、抽搐，可发生脑疝和呼吸衰竭。</li><li><b>婴幼儿</b>：表现不典型，可仅有发热、拒食、呕吐、烦躁或前囟饱满。</li></ul>"},
        {"h": "辅助检查", "body": "<ul><li><b>脑脊液检查</b>：首选，压力升高，外观混浊或脓性；白细胞显著增多，以中性粒细胞为主；蛋白升高，糖明显降低，氯化物降低。</li><li><b>脑脊液涂片</b>：革兰染色见革兰阴性双球菌，快速、特异，是首选快速诊断方法。</li><li><b>脑脊液培养</b>：确诊依据，尽量在使用抗菌药物前采集；可做药敏。</li><li><b>血培养</b>：菌血症期阳性率较高；暴发型应同时送检。</li><li><b>分子检测</b>：PCR 可提高已用抗菌药物者的检出率。</li><li><b>皮肤瘀点涂片</b>：可见革兰阴性双球菌，有助快速诊断。</li></ul>"},
        {"h": "诊断与鉴别诊断", "body": "<p><b>诊断要点：</b>冬春季、儿童或青少年，高热、头痛、呕吐、脑膜刺激征、皮肤瘀点瘀斑；脑脊液呈化脓性改变，涂片或培养发现脑膜炎奈瑟菌即可确诊。</p><p><b>鉴别诊断：</b></p><ul><li><b>流行性乙型脑炎</b>：以脑实质损害为主，脑脊液白细胞轻中度升高、以淋巴细胞为主、糖正常；血清/脑脊液特异性 IgM 阳性；皮肤瘀点少见。</li><li><b>结核性脑膜炎</b>：起病较缓，低热、盗汗，脑脊液外观清亮或毛玻璃样，白细胞以淋巴细胞为主，糖降低、蛋白明显升高，抗酸染色或结核分子检测可阳性。</li><li><b>其他细菌性脑膜炎</b>：肺炎链球菌、金黄色葡萄球菌等也可引起，需靠脑脊液涂片、培养和药敏鉴别。</li></ul>"},
        {"h": "治疗", "body": "<ul><li><b>抗感染</b>：首选青霉素G；重症、病原未明或耐药风险高者用头孢曲松。疗程一般 7～14 天，重症适当延长。</li><li><b>暴发型休克型</b>：迅速静脉补液、纠正酸中毒，使用血管活性药物抗休克；抗感染、抗 DIC、保护重要器官。</li><li><b>颅内压升高</b>：限制液体入量，甘露醇脱水降颅压，必要时用糖皮质激素辅助；警惕脑疝。</li><li><b>对症</b>：退热、止惊、维持呼吸循环；密切监测生命体征和尿量。</li><li><b>隔离</b>：呼吸道隔离至症状消失后 3 天，密切接触者可行药物预防。</li></ul>"},
        {"h": "预防与预后", "body": "<ul><li>管理传染源：早期隔离治疗患者，对密切接触者医学观察。</li><li>切断传播途径：流行季节避免拥挤场所，保持通风，戴口罩。</li><li>保护易感人群：接种脑膜炎球菌疫苗；密切接触者可短期用敏感抗菌药物预防。</li><li>普通型及时治疗多可痊愈；暴发型病死率高，早期识别和积极抢救是关键。</li></ul>"}
      ],
      "symptomProfile": [
        {"symptomId": "fever", "weight": 0.9, "freq": "特征性", "required": true},
        {"symptomId": "headache", "weight": 0.9, "freq": "特征性", "required": true},
        {"symptomId": "nausea-vomiting", "weight": 0.8, "freq": "特征性", "required": false},
        {"symptomId": "consciousness-disorder", "weight": 0.5, "freq": "常见", "required": false},
        {"symptomId": "rash", "weight": 0.9, "freq": "特征性", "required": false},
        {"symptomId": "hypotension", "weight": 0.4, "freq": "少见", "required": false}
      ],
      "kpIds": ["kp-patho-ch18-08", "kp-patho-ch16-06"],
      "drugs": ["drug-1", "drug-3"]
    },
    "japanese-encephalitis": {
      "id": "japanese-encephalitis",
      "course": "internal",
      "chapter": "感染性疾病",
      "system": "传染病",
      "etiologyType": "感染",
      "onset": "急性",
      "population": ["儿童", "成人"],
      "en": "Japanese encephalitis",
      "aliases": ["流行性乙型脑炎", "乙脑", "日本脑炎"],
      "icd10": "A83.0",
      "name": "流行性乙型脑炎",
      "tags": ["高热", "意识障碍", "抽搐", "特异性IgM", "蚊媒"],
      "summary": "乙脑病毒经蚊媒传播，主要累及脑实质；高热、意识障碍、抽搐、病理反射；脑脊液加血清/脑脊液特异性 IgM 首选；无特效抗病毒，以对症支持和降颅压为主。",
      "sections": [
        {"h": "概述", "body": "<p>流行性乙型脑炎简称乙脑，由乙型脑炎病毒引起，经蚊虫叮咬传播，是夏秋季常见的中枢神经系统传染病。猪是主要扩增宿主，人群普遍易感，儿童多见。</p><p>病变以脑实质炎症和神经元坏死为主，临床以高热、意识障碍、抽搐和呼吸衰竭为特征。</p>"},
        {"h": "病因", "body": "<ul><li><b>病原体</b>：乙型脑炎病毒，属黄病毒科，单股正链 RNA 病毒。</li><li><b>传染源</b>：猪是主要传染源和扩增宿主；患者和隐性感染者也可作为传染源。</li><li><b>传播途径</b>：蚊虫叮咬传播，三带喙库蚊为主要媒介；夏秋季高发。</li><li><b>易感人群</b>：普遍易感，儿童和老年人更易发病；病后可获持久免疫。</li></ul>"},
        {"h": "发病机制", "body": "<p>病毒经蚊叮咬进入人体，先在局部淋巴组织和血管内皮细胞繁殖，形成短暂病毒血症。病毒突破血脑屏障进入中枢神经系统，累及大脑皮质、基底节、丘脑和脑干，引起神经元变性、坏死和炎症细胞浸润。</p><p>脑水肿和颅内压升高是急性期死亡的重要原因；呼吸衰竭可由脑干受损或中枢性呼吸抑制引起。</p>"},
        {"h": "病理", "body": "<ul><li><b>脑实质</b>：病毒性脑炎，神经元变性、坏死，尼氏体消失；可见噬神经细胞现象。</li><li><b>炎症</b>：血管周围淋巴细胞浸润，形成血管套；小胶质细胞增生，形成胶质结节。</li><li><b>部位</b>：大脑皮质、基底节、丘脑和脑干最常受累；可累及脊髓。</li><li><b>脑水肿</b>：脑回变宽、脑沟变窄，严重时脑疝。</li></ul>"},
        {"h": "临床表现", "body": "<ul><li><b>初期</b>：发热、头痛、恶心、呕吐，可有嗜睡。</li><li><b>极期</b>：高热、意识障碍、抽搐、病理反射阳性、脑膜刺激征；重者呼吸衰竭、循环衰竭。</li><li><b>恢复期</b>：体温下降，意识逐渐恢复，可有失语、吞咽困难、肢体瘫痪等。</li><li><b>后遗症</b>：部分重症遗留智力障碍、癫痫、肢体瘫痪等。</li></ul>"},
        {"h": "辅助检查", "body": "<ul><li><b>脑脊液</b>：首选，压力升高，外观清亮或微浊；白细胞轻中度升高，以淋巴细胞为主；蛋白轻度升高，糖和氯化物正常。</li><li><b>血清/脑脊液特异性 IgM</b>：首选确诊依据，急性期阳性率高；IgG 用于流行病学或恢复期判断。</li><li><b>病毒核酸检测</b>：RT-PCR 可早期检测病毒 RNA。</li><li><b>病毒分离</b>：从血液、脑脊液分离病毒，阳性率低，主要用于研究。</li><li><b>血常规</b>：白细胞总数及中性粒细胞可升高。</li></ul>"},
        {"h": "诊断与鉴别诊断", "body": "<p><b>诊断要点：</b>夏秋季、蚊虫叮咬史，高热、意识障碍、抽搐、病理反射；脑脊液呈病毒性脑炎改变，血清或脑脊液特异性 IgM 阳性即可确诊。</p><p><b>鉴别诊断：</b></p><ul><li><b>流行性脑脊髓膜炎</b>：脑脊液呈化脓性改变，中性粒细胞为主，糖明显降低；皮肤瘀点瘀斑；脑脊液涂片或培养见脑膜炎奈瑟菌。</li><li><b>中毒型菌痢</b>：多见于儿童，起病急，高热、惊厥、休克；粪便镜检白细胞/红细胞，粪便培养志贺菌阳性；脑脊液多无明显异常。</li><li><b>其他病毒性脑炎</b>：单纯疱疹病毒、肠道病毒等，需靠病原学或特异性 IgM 鉴别。</li></ul>"},
        {"h": "治疗", "body": "<ul><li><b>抗病毒</b>：目前无特效抗病毒药物，不常规使用；以对症支持为主。</li><li><b>降颅压</b>：甘露醇静脉滴注，必要时联合糖皮质激素；控制液体入量，防止脑疝。</li><li><b>止惊</b>：地西泮、苯巴比妥等，注意呼吸抑制；保持气道通畅。</li><li><b>呼吸支持</b>：吸氧、必要时气管插管和机械通气；防治肺部感染。</li><li><b>支持</b>：降温、营养、维持水电解质平衡；恢复期康复训练。</li></ul>"},
        {"h": "预防与预后", "body": "<ul><li>控制传染源：管理猪等宿主，做好动物圈舍防蚊。</li><li>切断传播途径：防蚊灭蚊，使用蚊帐、驱蚊剂，清除积水。</li><li>保护易感人群：接种乙脑疫苗，儿童按免疫程序接种。</li><li>轻症预后良好；高热、深昏迷、呼吸衰竭者病死率高，存活者可能遗留后遗症。</li></ul>"}
      ],
      "symptomProfile": [
        {"symptomId": "fever", "weight": 0.9, "freq": "特征性", "required": true},
        {"symptomId": "headache", "weight": 0.7, "freq": "常见", "required": false},
        {"symptomId": "consciousness-disorder", "weight": 0.9, "freq": "特征性", "required": true},
        {"symptomId": "nausea-vomiting", "weight": 0.5, "freq": "常见", "required": false},
        {"symptomId": "fatigue", "weight": 0.4, "freq": "常见", "required": false}
      ],
      "kpIds": ["kp-patho-ch18-09", "kp-patho-ch16-07"],
      "drugs": ["drug-127"]
    },
    "syphilis": {
      "id": "syphilis",
      "course": "internal",
      "chapter": "感染性疾病",
      "system": "传染病",
      "etiologyType": "感染",
      "onset": "慢性",
      "population": ["成人"],
      "en": "Syphilis",
      "aliases": ["梅毒螺旋体感染", "获得性梅毒", "苍白螺旋体感染"],
      "icd10": "A53.9",
      "name": "梅毒",
      "tags": ["硬下疳", "梅毒疹", "暗视野", "TPHA/RPR", "青霉素"],
      "summary": "梅毒螺旋体经性接触或母婴传播；一期硬下疳、二期梅毒疹、三期树胶肿；早期首选暗视野检查，血清学 RPR/TPHA 用于筛查和确认；青霉素为首选。",
      "sections": [
        {"h": "概述", "body": "<p>梅毒是由苍白螺旋体引起的慢性系统性性传播疾病，几乎可累及全身所有器官。临床分为一期、二期、三期（晚期）和潜伏梅毒；孕妇感染可致先天梅毒。</p><p>早期以皮肤黏膜损害和传染性为主，晚期以心血管、神经系统和树胶肿损害为主。</p>"},
        {"h": "病因", "body": "<ul><li><b>病原体</b>：苍白螺旋体（梅毒螺旋体），纤细螺旋状，运动活跃，人工培养困难。</li><li><b>传染源</b>：梅毒患者，尤其是一期和二期患者皮肤黏膜损害处含大量螺旋体。</li><li><b>传播途径</b>：性接触传播为主；母婴垂直传播；少数经血液、破损皮肤或黏膜传播。</li><li><b>易感人群</b>：普遍易感；多个性伴侣、不安全性行为、合并其他性传播感染者风险高。</li></ul>"},
        {"h": "发病机制", "body": "<p>螺旋体经皮肤黏膜微小破损进入人体，局部繁殖形成硬下疳；随后经淋巴管和血流播散至全身，引起二期梅毒疹和全身淋巴结肿大。机体产生细胞免疫和体液免疫，部分患者可自行缓解，但螺旋体可潜伏于组织内，导致复发和晚期损害。</p><p>晚期梅毒以闭塞性动脉内膜炎、树胶肿和神经损害为特征；免疫反应在组织损伤中起重要作用。</p>"},
        {"h": "病理", "body": "<ul><li><b>一期</b>：硬下疳，溃疡底部和边缘可见大量浆细胞、淋巴细胞浸润，闭塞性动脉内膜炎，螺旋体密集。</li><li><b>二期</b>：梅毒疹、扁平湿疣，真皮内浆细胞浸润，血管内皮增生。</li><li><b>三期</b>：树胶肿，中央凝固性坏死，周围淋巴细胞、浆细胞和成纤维细胞；闭塞性动脉内膜炎可致缺血、坏死。</li><li><b>神经梅毒</b>：脑膜血管梅毒、脊髓痨、麻痹性痴呆等。</li></ul>"},
        {"h": "临床表现", "body": "<ul><li><b>一期梅毒</b>：感染后 2～4 周出现硬下疳，多为单发、无痛、边界清楚、基底清洁的溃疡，触之如软骨；腹股沟淋巴结无痛性肿大。</li><li><b>二期梅毒</b>：感染后 6～12 周出现梅毒疹，可呈斑疹、丘疹、脓疱；掌跖梅毒疹有特征性；外阴肛周可见扁平湿疣；可有发热、乏力、全身淋巴结肿大。</li><li><b>三期梅毒</b>：感染后数年出现树胶肿、心血管梅毒（主动脉炎、主动脉瘤）、神经梅毒。</li><li><b>潜伏梅毒</b>：无临床症状，血清学阳性；早期潜伏传染性强。</li></ul>"},
        {"h": "辅助检查", "body": "<ul><li><b>暗视野显微镜检查</b>：早期梅毒首选，取硬下疳或扁平湿疣分泌物直接观察螺旋体，阳性可确诊。</li><li><b>非螺旋体血清学</b>：RPR 或 TRUST，用于筛查和疗效监测；可因其他感染、妊娠、自身免疫病出现假阳性。</li><li><b>螺旋体血清学</b>：TPHA、TPPA 或 FTA-ABS，用于确认；感染后通常终身阳性。</li><li><b>脑脊液检查</b>：怀疑神经梅毒时做，包括细胞计数、蛋白、VDRL 和螺旋体 DNA。</li><li><b>分子检测</b>：PCR 可用于皮损分泌物或组织检测。</li></ul>"},
        {"h": "诊断与鉴别诊断", "body": "<p><b>诊断要点：</b>不安全性行为史，典型硬下疳、梅毒疹或树胶肿；暗视野见螺旋体，或 RPR/TRUST 筛查阳性并经 TPHA/TPPA 确认。</p><p><b>鉴别诊断：</b></p><ul><li><b>生殖器疱疹</b>：初发为群集水疱，破溃后形成疼痛性浅表溃疡，可反复发作；PCR 或病毒培养阳性；暗视野查不到螺旋体。</li><li><b>软下疳</b>：溃疡疼痛、边缘柔软、基底有脓性渗出，腹股沟淋巴结化脓；杜克雷嗜血杆菌培养或 PCR 阳性。</li><li><b>固定药疹</b>：有用药史，边界清楚的紫红色斑，停药后消退；血清学阴性。</li></ul>"},
        {"h": "治疗", "body": "<ul><li><b>首选</b>：青霉素G；早期梅毒可用苄星青霉素长效制剂，神经梅毒用水剂青霉素G静脉给药。具体剂量、疗程按分期和指南执行。</li><li><b>青霉素过敏</b>：多西环素，或头孢曲松（需评估过敏风险）；妊娠梅毒应尽量用青霉素脱敏后治疗。</li><li><b>吉海反应</b>：首次治疗后 24 小时内可出现发热、皮疹加重，应提前告知并对症处理。</li><li><b>随访</b>：治疗后定期复查 RPR/TRUST 滴度，评估疗效；性伴侣同时检查和治疗。</li></ul>"},
        {"h": "预防与预后", "body": "<ul><li>洁身自爱，安全性行为，正确使用安全套；早期发现并规范治疗患者。</li><li>性伴侣同治，治疗期间避免性生活。</li><li>孕妇常规筛查梅毒，阳性者尽早规范治疗，预防先天梅毒。</li><li>早期梅毒规范治疗预后良好；晚期心血管、神经梅毒损害常不可逆。</li></ul>"}
      ],
      "symptomProfile": [
        {"symptomId": "rash", "weight": 0.9, "freq": "特征性", "required": false},
        {"symptomId": "fever", "weight": 0.4, "freq": "常见", "required": false},
        {"symptomId": "fatigue", "weight": 0.4, "freq": "常见", "required": false},
        {"symptomId": "weight-loss", "weight": 0.3, "freq": "少见", "required": false}
      ],
      "kpIds": ["kp-patho-ch18-10"],
      "drugs": ["drug-1", "drug-56"]
    },
    "gonorrhea": {
      "id": "gonorrhea",
      "course": "internal",
      "chapter": "感染性疾病",
      "system": "传染病",
      "etiologyType": "感染",
      "onset": "急性",
      "population": ["成人"],
      "en": "Gonorrhea",
      "aliases": ["淋病奈瑟菌感染", "淋球菌感染"],
      "icd10": "A54.9",
      "name": "淋病",
      "tags": ["脓性分泌物", "尿痛", "淋球菌", "头孢曲松"],
      "summary": "淋病奈瑟菌经性接触传播；男性尿道口脓性分泌物、尿痛，女性宫颈炎；分泌物涂片与淋球菌培养首选；头孢曲松联合阿奇霉素，衣原体共感染加多西环素。",
      "sections": [
        {"h": "概述", "body": "<p>淋病是由淋病奈瑟菌引起的急性泌尿生殖系统化脓性感染，属常见性传播疾病。青壮年多见，男性以尿道炎为主，女性以宫颈炎为主。</p><p>淋球菌可累及咽部、直肠、眼结膜，少数发生播散性淋球菌感染。</p>"},
        {"h": "病因", "body": "<ul><li><b>病原体</b>：淋病奈瑟菌，革兰阴性双球菌，呈肾形，有菌毛和外膜蛋白。</li><li><b>传染源</b>：淋病患者和隐性感染者，泌尿生殖道分泌物含菌。</li><li><b>传播途径</b>：性接触传播为主；母婴产道传播可致新生儿淋菌性眼炎；少数经污染物间接传播。</li><li><b>易感人群</b>：性活跃青壮年；多个性伴侣、无保护性行为者风险高。</li></ul>"},
        {"h": "发病机制", "body": "<p>淋球菌借助菌毛黏附于尿道或宫颈柱状上皮，侵入黏膜下层繁殖。外膜蛋白和脂寡糖引起中性粒细胞浸润、上皮细胞坏死和脓性渗出。炎症可沿尿道或生殖道向上蔓延，引起附睾炎、盆腔炎等。</p><p>反复感染或治疗不彻底可致尿道狭窄、输卵管粘连和不孕。</p>"},
        {"h": "病理", "body": "<ul><li><b>尿道黏膜</b>：急性化脓性炎，黏膜充血、水肿，中性粒细胞浸润，上皮坏死脱落，脓性分泌物。</li><li><b>宫颈</b>：宫颈柱状上皮炎症，脓性分泌物，可上行累及子宫内膜、输卵管。</li><li><b>慢性/并发症</b>：尿道纤维化、狭窄；输卵管粘连、闭塞；附睾炎。</li><li><b>播散性</b>：菌血症可致淋菌性关节炎、皮炎、心内膜炎。</li></ul>"},
        {"h": "临床表现", "body": "<ul><li><b>男性</b>：感染后 2～7 天出现尿道口灼痒、尿痛、尿频，随后出现黄色脓性分泌物；尿道口红肿。</li><li><b>女性</b>：症状较轻或无症状，可有宫颈脓性分泌物、性交后出血、下腹痛；可并发盆腔炎。</li><li><b>咽部/直肠感染</b>：咽痛、肛周不适或分泌物。</li><li><b>播散性感染</b>：发热、关节痛、皮肤脓疱或瘀点，少见但需警惕。</li></ul>"},
        {"h": "辅助检查", "body": "<ul><li><b>分泌物涂片</b>：革兰染色见中性粒细胞内革兰阴性双球菌，男性尿道分泌物阳性率高，是快速初筛；女性宫颈涂片敏感性较低。</li><li><b>淋球菌培养</b>：首选确诊方法，选择培养基，做药敏；女性、咽部、直肠感染及疑似耐药者尤为重要。</li><li><b>核酸扩增试验（NAAT）</b>：敏感性和特异性高，可用于尿道、宫颈、咽部、直肠标本；不能做药敏。</li><li><b>血培养</b>：播散性感染时做。</li><li><b>合并感染筛查</b>：同时检测衣原体、梅毒、HIV。</li></ul>"},
        {"h": "诊断与鉴别诊断", "body": "<p><b>诊断要点：</b>不安全性行为史，尿道口脓性分泌物、尿痛或宫颈脓性分泌物；分泌物涂片见革兰阴性双球菌，淋球菌培养或 NAAT 阳性即可确诊。</p><p><b>鉴别诊断：</b></p><ul><li><b>非淋菌性尿道炎（衣原体感染）</b>：潜伏期较长，尿道分泌物较少、多为清亮或黏液性，尿痛较轻；淋球菌检查阴性，衣原体 NAAT 或培养阳性。</li><li><b>念珠菌性尿道炎</b>：可有瘙痒、白色分泌物，真菌镜检阳性；淋球菌检查阴性。</li><li><b>滴虫性尿道炎</b>：分泌物稀薄、泡沫状，镜检见滴虫；淋球菌检查阴性。</li></ul>"},
        {"h": "治疗", "body": "<ul><li><b>首选</b>：头孢曲松肌注或静脉给药，联合阿奇霉素口服；具体剂量按指南和当地耐药情况。</li><li><b>衣原体共感染</b>：加用多西环素，或按指南选用阿奇霉素。</li><li><b>耐药</b>：根据培养药敏调整；治疗失败者应重新评估并做药敏。</li><li><b>性伴侣</b>：同时检查和治疗，治疗期间避免性生活。</li><li><b>播散性感染</b>：静脉头孢曲松，必要时延长疗程。</li></ul>"},
        {"h": "预防与预后", "body": "<ul><li>安全性行为，正确使用安全套；减少性伴侣数量。</li><li>早期发现、规范治疗患者及其性伴侣；治疗期间避免性生活。</li><li>孕妇产前筛查，新生儿眼部预防。</li><li>及时规范治疗预后良好；延误治疗可致尿道狭窄、盆腔炎、不孕和播散性感染。</li></ul>"}
      ],
      "symptomProfile": [
        {"symptomId": "urinary-frequency", "weight": 0.9, "freq": "特征性", "required": true},
        {"symptomId": "fever", "weight": 0.4, "freq": "常见", "required": false},
        {"symptomId": "abdominal-pain", "weight": 0.3, "freq": "少见", "required": false},
        {"symptomId": "fatigue", "weight": 0.3, "freq": "少见", "required": false}
      ],
      "kpIds": ["kp-patho-ch18-11"],
      "drugs": ["drug-3", "drug-5", "drug-56"]
    },
    "hiv-aids": {
      "id": "hiv-aids",
      "course": "internal",
      "chapter": "感染性疾病",
      "system": "传染病",
      "etiologyType": "感染",
      "onset": "慢性",
      "population": ["成人"],
      "en": "HIV/AIDS",
      "aliases": ["艾滋病", "获得性免疫缺陷综合征", "HIV感染", "AIDS"],
      "icd10": "B24",
      "name": "艾滋病",
      "tags": ["HIV", "CD4", "机会性感染", "ART", "PCP"],
      "summary": "HIV 经性接触、血液和母婴传播，破坏 CD4+T 细胞；急性期、无症状期、艾滋病期；HIV 抗体筛查加确证、CD4 和病毒载量评估；以 ART 为基础，机会性感染按病原治疗。",
      "sections": [
        {"h": "概述", "body": "<p>艾滋病（获得性免疫缺陷综合征，AIDS）由人类免疫缺陷病毒（HIV）引起，是以 CD4+T 淋巴细胞进行性减少为特征的慢性传染病。HIV 破坏细胞免疫，最终导致机会性感染和肿瘤。</p><p>临床过程分为急性期、无症状期和艾滋病期；抗逆转录病毒治疗（ART）可有效抑制病毒复制，重建免疫功能。</p>"},
        {"h": "病因", "body": "<ul><li><b>病原体</b>：人类免疫缺陷病毒，属逆转录病毒科，分 HIV-1 和 HIV-2，全球流行以 HIV-1 为主。</li><li><b>传染源</b>：HIV 感染者，包括无症状期和艾滋病期患者；血液、精液、阴道分泌物、乳汁含病毒。</li><li><b>传播途径</b>：性接触传播为主；血液传播（共用注射器、输血/血制品）；母婴垂直传播。</li><li><b>高危人群</b>：多个性伴侣、无保护性行为、静脉药瘾、性传播感染、母婴传播暴露者。</li></ul>"},
        {"h": "发病机制", "body": "<p>HIV 通过 gp120 与 CD4 分子结合，辅以 CCR5 或 CXCR4 共受体进入细胞；在细胞内经逆转录酶合成 DNA，整合入宿主基因组。病毒主要感染 CD4+T 淋巴细胞、巨噬细胞和树突状细胞，导致 CD4+T 细胞进行性减少和免疫功能缺陷。</p><p>免疫激活、细胞凋亡和慢性炎症加速免疫耗竭；当 CD4+T 细胞低于 200/μL 时，机会性感染和肿瘤风险显著升高。</p>"},
        {"h": "病理", "body": "<ul><li><b>淋巴组织</b>：淋巴结滤泡增生、生发中心破坏，晚期淋巴组织萎缩；脾脏、胸腺也可受累。</li><li><b>免疫缺陷</b>：CD4+T 细胞减少，CD4/CD8 比值倒置；细胞免疫和体液免疫功能受损。</li><li><b>机会性感染</b>：肺孢子菌肺炎、念珠菌病、结核、巨细胞病毒、弓形虫脑病、隐球菌脑膜炎等。</li><li><b>肿瘤</b>：卡波西肉瘤、非霍奇金淋巴瘤等。</li></ul>"},
        {"h": "临床表现", "body": "<ul><li><b>急性期</b>：感染后 2～4 周出现流感样症状，发热、咽痛、淋巴结肿大、皮疹、肌痛；持续数周后缓解。</li><li><b>无症状期</b>：可持续数年至十余年，无明显症状，但病毒持续复制、CD4 逐渐下降。</li><li><b>艾滋病期</b>：持续发热、盗汗、体重下降、慢性腹泻；机会性感染和肿瘤；CD4 常低于 200/μL。</li><li><b>常见机会性感染</b>：肺孢子菌肺炎（干咳、气促、低氧）、口腔念珠菌病、结核、巨细胞病毒视网膜炎、弓形虫脑病、隐球菌脑膜炎。</li></ul>"},
        {"h": "辅助检查", "body": "<ul><li><b>HIV 抗体筛查</b>：首选初筛，ELISA 或快速检测；阳性需用免疫印迹（Western blot）或免疫荧光等方法确证。</li><li><b>HIV 核酸检测</b>：可用于窗口期、婴儿早期诊断和病毒载量监测。</li><li><b>CD4+T 淋巴细胞计数</b>：评估免疫状态，指导机会性感染预防和 ART 时机。</li><li><b>HIV RNA 载量</b>：监测病毒复制和 ART 疗效。</li><li><b>耐药检测</b>：治疗失败或初始治疗前按指南进行。</li><li><b>机会性感染筛查</b>：结核、肝炎、梅毒、弓形虫、隐球菌等。</li></ul>"},
        {"h": "诊断与鉴别诊断", "body": "<p><b>诊断要点：</b>有 HIV 暴露史或高危行为，HIV 抗体筛查阳性并经确证试验确认；或 HIV 核酸检测阳性。结合 CD4 计数、机会性感染和肿瘤表现判断临床分期。</p><p><b>鉴别诊断：</b></p><ul><li><b>原发性免疫缺陷病</b>：多在婴幼儿期起病，反复感染，家族史明显，HIV 检测阴性；艾滋病多见于成人有暴露史。</li><li><b>其他继发性免疫缺陷</b>：长期使用糖皮质激素/免疫抑制剂、恶性肿瘤、糖尿病、营养不良等可引起免疫功能下降，但 HIV 检测阴性，去除病因后免疫可部分恢复。</li><li><b>其他原因引起的淋巴结肿大/发热</b>：淋巴瘤、结核、自身免疫病等，需靠病理、病原学和 HIV 检测鉴别。</li></ul>"},
        {"h": "治疗", "body": "<ul><li><b>ART（核心）</b>：所有 HIV 感染者均应尽早启动联合抗逆转录病毒治疗，通常为两种核苷类逆转录酶抑制剂加一种整合酶抑制剂或非核苷类逆转录酶抑制剂；具体方案按国家免费抗病毒治疗指南和耐药结果。</li><li><b>机会性感染</b>：肺孢子菌肺炎用复方磺胺甲噁唑；念珠菌病用氟康唑；结核、巨细胞病毒、弓形虫、隐球菌等按相应指南治疗。</li><li><b>预防</b>：CD4 低于 200/μL 时预防肺孢子菌肺炎；根据 CD4 和病原暴露预防其他机会性感染。</li><li><b>监测</b>：HIV RNA、CD4、肝肾功能、药物不良反应和依从性。</li></ul>"},
        {"h": "预防与预后", "body": "<ul><li>安全性行为，正确使用安全套；不共用注射器；严格血液制品管理。</li><li>孕妇常规 HIV 筛查，阳性者规范 ART 和母婴阻断。</li><li>暴露后尽早启动阻断治疗；高危人群可使用暴露前预防。</li><li>ART 可显著延长生存期、降低传播风险；晚发现、机会性感染严重者预后差。</li></ul>"}
      ],
      "symptomProfile": [
        {"symptomId": "fever", "weight": 0.7, "freq": "常见", "required": false},
        {"symptomId": "weight-loss", "weight": 0.8, "freq": "特征性", "required": false},
        {"symptomId": "diarrhea", "weight": 0.6, "freq": "常见", "required": false},
        {"symptomId": "fatigue", "weight": 0.6, "freq": "常见", "required": false},
        {"symptomId": "rash", "weight": 0.3, "freq": "少见", "required": false},
        {"symptomId": "dyspnea", "weight": 0.5, "freq": "常见", "required": false},
        {"symptomId": "consciousness-disorder", "weight": 0.3, "freq": "少见", "required": false}
      ],
      "kpIds": ["kp-patho-ch18-12"],
      "drugs": ["drug-57", "drug-59"]
    }
  };

  var EXTRA = {
    "typhoid-fever": [
      {"h": "分型", "body": "<ul><li><b>普通型</b>：具有典型持续高热、相对缓脉、玫瑰疹、脾大和白细胞减少。</li><li><b>轻型</b>：体温较低，症状轻，病程短，易被漏诊。</li><li><b>迁延型</b>：病程超过 5 周，热型起伏，多见于免疫功能较弱者。</li><li><b>逍遥型</b>：症状轻微，患者可照常活动，直至发生肠出血或肠穿孔才被发现。</li><li><b>暴发型</b>：起病急，毒血症严重，可有休克、DIC、中毒性脑病。</li></ul>"},
      {"h": "并发症", "body": "<ul><li><b>肠出血</b>：多见于病程第 2～3 周，可表现为黑便或大量便血，严重时休克。</li><li><b>肠穿孔</b>：多发生于回肠末端，表现为突发右下腹剧痛、腹膜炎体征，需外科处理。</li><li><b>中毒性心肌炎</b>：心悸、胸闷、心律不齐，重者可心力衰竭。</li><li><b>中毒性脑病</b>：意识障碍、抽搐、脑膜刺激征。</li><li><b>胆囊炎、肺炎、肾盂肾炎</b>等局灶感染。</li></ul>"},
      {"h": "指南要点", "body": "<p>参考人卫《传染病学》（第10版）及我国伤寒诊疗规范：确诊依赖血培养或骨髓培养，抗菌药物按药敏选择，疗程通常 14 天；肠穿孔、肠出血按外科急症处理；带菌者需追踪和管理。</p>"}
    ],
    "bacillary-dysentery": [
      {"h": "分型", "body": "<ul><li><b>普通型</b>：发热、腹痛、里急后重、黏液脓血便，临床最常见。</li><li><b>轻型</b>：低热或无热，腹泻次数少，粪便呈稀糊状。</li><li><b>中毒型</b>：多见于儿童，高热、惊厥、意识障碍，迅速出现休克或呼吸衰竭，肠道症状可轻。</li><li><b>慢性型</b>：病程超过 2 个月，反复腹泻或黏液便，常由急性期治疗不彻底演变而来。</li></ul>"},
      {"h": "并发症", "body": "<ul><li><b>中毒型菌痢</b>：感染性休克、DIC、脑水肿、呼吸衰竭。</li><li><b>溶血尿毒综合征</b>：多见于志贺菌感染儿童，贫血、血小板减少、急性肾损伤。</li><li><b>慢性菌痢</b>：反复发作、营养不良、肠功能紊乱。</li><li><b>肠穿孔、肠套叠</b>：少见，但重症或儿童需警惕。</li></ul>"},
      {"h": "指南要点", "body": "<p>参考人卫《传染病学》（第10版）及我国细菌性痢疾诊疗规范：粪便培养是确诊依据，抗菌药物按当地耐药谱和药敏选择；中毒型菌痢按感染性休克和脑水肿综合抢救；慢性菌痢需足疗程和综合管理。</p>"}
    ],
    "epidemic-cerebrospinal-meningitis": [
      {"h": "分型", "body": "<ul><li><b>普通型</b>：高热、头痛、呕吐、脑膜刺激征、皮肤瘀点瘀斑，最常见。</li><li><b>暴发型休克型</b>：瘀点迅速融合，血压下降、四肢厥冷、DIC。</li><li><b>暴发型脑型</b>：剧烈头痛、频繁呕吐、意识障碍、抽搐、脑疝。</li><li><b>轻型</b>：低热、轻微头痛，脑脊液改变轻。</li><li><b>慢性败血症型</b>：反复发热、瘀点、关节痛，少见。</li></ul>"},
      {"h": "并发症", "body": "<ul><li><b>硬膜下积液</b>：婴幼儿多见，治疗后体温不退、前囟饱满。</li><li><b>脑积水、脑室膜炎</b>：炎症粘连致脑脊液循环障碍。</li><li><b>耳聋、失明、癫痫、智力障碍</b>等神经系统后遗症。</li><li><b>DIC、肾上腺出血、多器官功能障碍</b>：暴发型常见。</li></ul>"},
      {"h": "指南要点", "body": "<p>参考人卫《传染病学》（第10版）及我国流脑诊疗规范：脑脊液涂片和培养是确诊关键，尽早经验性抗感染；暴发型按抗休克、抗 DIC、降颅压综合处理；密切接触者药物预防，适龄儿童接种疫苗。</p>"}
    ],
    "japanese-encephalitis": [
      {"h": "分型", "body": "<ul><li><b>轻型</b>：低热、轻度头痛，意识清楚，无抽搐。</li><li><b>普通型</b>：高热、意识障碍、脑膜刺激征，可有抽搐。</li><li><b>重型</b>：深昏迷、反复抽搐、呼吸衰竭。</li><li><b>极重型/暴发型</b>：起病急骤，高热、深昏迷、脑疝、呼吸衰竭，病死率高。</li></ul>"},
      {"h": "并发症", "body": "<ul><li><b>呼吸衰竭</b>：脑干受损或中枢性呼吸抑制，是主要死因。</li><li><b>脑疝</b>：脑水肿致颅内压升高，可致呼吸心跳骤停。</li><li><b>肺部感染、压疮、深静脉血栓</b>：长期卧床者。</li><li><b>后遗症</b>：智力障碍、癫痫、肢体瘫痪、失语、吞咽困难。</li></ul>"},
      {"h": "指南要点", "body": "<p>参考人卫《传染病学》（第10版）及我国乙脑诊疗规范：无特效抗病毒药，重点是对症支持、降颅压、止惊和呼吸支持；血清/脑脊液特异性 IgM 有助确诊；防蚊和疫苗接种是预防核心。</p>"}
    ],
    "syphilis": [
      {"h": "分型", "body": "<ul><li><b>一期梅毒</b>：硬下疳和局部淋巴结肿大。</li><li><b>二期梅毒</b>：梅毒疹、扁平湿疣、全身淋巴结肿大。</li><li><b>三期梅毒</b>：树胶肿、心血管梅毒、神经梅毒。</li><li><b>潜伏梅毒</b>：无临床症状，血清学阳性；分早期和晚期潜伏。</li><li><b>先天梅毒</b>：母婴垂直传播，分早期和晚期。</li></ul>"},
      {"h": "并发症", "body": "<ul><li><b>心血管梅毒</b>：主动脉炎、主动脉瓣关闭不全、主动脉瘤。</li><li><b>神经梅毒</b>：脑膜血管梅毒、脊髓痨、麻痹性痴呆。</li><li><b>树胶肿</b>：可累及皮肤、骨、肝、脑等，破坏性较强。</li><li><b>先天梅毒</b>：流产、死胎、早产、新生儿多器官损害。</li></ul>"},
      {"h": "指南要点", "body": "<p>参考人卫《传染病学》（第10版）及我国梅毒诊疗指南：早期梅毒首选青霉素，神经梅毒用水剂青霉素G静脉治疗；青霉素过敏者用多西环素等替代；治疗后定期复查 RPR/TRUST 滴度，性伴侣同治。</p>"}
    ],
    "gonorrhea": [
      {"h": "分型", "body": "<ul><li><b>无并发症淋病</b>：男性尿道炎、女性宫颈炎。</li><li><b>有并发症淋病</b>：附睾炎、盆腔炎、输卵管炎、尿道狭窄。</li><li><b>播散性淋球菌感染</b>：菌血症、关节炎、皮炎、心内膜炎。</li><li><b>按部位</b>：咽部、直肠、眼结膜淋球菌感染。</li></ul>"},
      {"h": "并发症", "body": "<ul><li><b>男性</b>：附睾炎、前列腺炎、尿道狭窄。</li><li><b>女性</b>：盆腔炎、输卵管粘连、不孕、异位妊娠。</li><li><b>播散性</b>：淋菌性关节炎、皮炎、心内膜炎、脑膜炎。</li><li><b>新生儿</b>：淋菌性眼炎，可致失明。</li></ul>"},
      {"h": "指南要点", "body": "<p>参考人卫《传染病学》（第10版）及我国淋病诊疗指南：头孢曲松联合阿奇霉素是常用方案，衣原体共感染加多西环素；治疗失败需做培养和药敏；性伴侣同时检查和治疗。</p>"}
    ],
    "hiv-aids": [
      {"h": "分型", "body": "<ul><li><b>急性期</b>：感染后 2～4 周出现流感样症状，病毒载量高。</li><li><b>无症状期</b>：无明显症状，CD4 逐渐下降，可持续数年至十余年。</li><li><b>艾滋病期</b>：CD4 常低于 200/μL，出现机会性感染或肿瘤。</li><li><b>按 CD4 分层</b>：用于评估免疫状态和预防机会性感染。</li></ul>"},
      {"h": "并发症", "body": "<ul><li><b>肺孢子菌肺炎</b>：干咳、气促、低氧，CD4 低于 200/μL 时多见。</li><li><b>结核病</b>：HIV 合并结核常见，需同时治疗。</li><li><b>念珠菌病、隐球菌脑膜炎、弓形虫脑病、巨细胞病毒视网膜炎</b>。</li><li><b>肿瘤</b>：卡波西肉瘤、非霍奇金淋巴瘤。</li><li><b>HIV 相关肾病、心肌病、神经认知障碍</b>。</li></ul>"},
      {"h": "指南要点", "body": "<p>参考人卫《传染病学》（第10版）及我国艾滋病诊疗指南：所有 HIV 感染者尽早启动 ART，按国家免费方案和耐药结果选药；CD4 低于 200/μL 预防肺孢子菌肺炎；机会性感染按相应指南治疗；定期监测病毒载量和 CD4。</p>"}
    ]
  };
  Object.keys(EXTRA).forEach(function(id){
    if (D[id] && Array.isArray(D[id].sections)) D[id].sections = D[id].sections.concat(EXTRA[id]);
  });

  var added = 0, skipped = 0, missingKp = [], missingDrug = [];
  Object.keys(D).forEach(function(id){
    var d = D[id];
    if (Object.prototype.hasOwnProperty.call(DATA.diseases, id)) {
      console.warn('[infectious-diseases] 已存在，跳过：' + id);
      skipped++;
      return;
    }
    DATA.diseases[id] = d;
    added++;
    (d.kpIds || []).forEach(function(k){ if (!DATA.kp || !DATA.kp[k]) missingKp.push(id + ':' + k); });
    (d.drugs || []).forEach(function(k){ if (!DATA.drugs.some(function(x){ return x && x.key === k; })) missingDrug.push(id + ':' + k); });
  });

  var LINKS = {
    "salmonella-typhi": ["typhoid-fever"],
    "shigella": ["bacillary-dysentery"],
    "neisseria-meningitidis": ["epidemic-cerebrospinal-meningitis"],
    "jev": ["japanese-encephalitis"],
    "treponema-pallidum": ["syphilis"],
    "neisseria-gonorrhoeae": ["gonorrhea"],
    "hiv": ["hiv-aids"]
  };
  var linked = 0;
  Object.keys(LINKS).forEach(function(mid){
    var m = DATA.microbes && DATA.microbes[mid];
    if (!m) { console.warn('[infectious-diseases] 微生物不存在：' + mid); return; }
    if (!Array.isArray(m.diseases)) m.diseases = [];
    LINKS[mid].forEach(function(did){
      if (m.diseases.indexOf(did) < 0) { m.diseases.push(did); linked++; }
    });
  });

  if (missingKp.length || missingDrug.length) {
    console.warn('[infectious-diseases] 关联缺失', {kp: missingKp, drug: missingDrug});
  }
  console.info('[infectious-diseases] 新增疾病 ' + added + '，跳过 ' + skipped + '，微生物疾病链接 ' + linked);
})();

;
/* 病理生理学 p2-links：疾病挂接 + 病理学 KP 交叉引用 + 双向 relatedKps；不改原字段内容，仅追加 */
(function(){
function apply(){
  if(typeof DATA==='undefined'||!DATA.kp)return;
  var P={
    "kp-pathophysio-ch6-08":{"d":["peptic-ulcer"],"p":["kp-patho-ch11-02"]},
    "kp-pathophysio-ch7-06":{"p":["kp-patho-ch3-16","kp-patho-ch3-18"]},
    "kp-pathophysio-ch7-07":{"d":["heart-failure"],"p":["kp-patho-ch3-18"]},
    "kp-pathophysio-ch7-08":{"d":["nephrotic-syndrome"],"p":["kp-patho-ch3-18"]},
    "kp-pathophysio-ch7-09":{"d":["cirrhosis"],"p":["kp-patho-ch3-18"]},
    "kp-pathophysio-ch7-10":{"d":["heart-failure"],"p":["kp-patho-ch3-17"]},
    "kp-pathophysio-ch8-07":{"d":["t2dm"]},
    "kp-pathophysio-ch8-09":{"d":["copd"]},
    "kp-pathophysio-ch9-02":{"d":["t2dm"]},
    "kp-pathophysio-ch9-05":{"d":["t2dm"]},
    "kp-pathophysio-ch9-06":{"d":["t2dm"]},
    "kp-pathophysio-ch9-10":{"d":["hyperlipidemia","cad"],"p":["kp-patho-ch9-01","kp-patho-ch9-02"]},
    "kp-pathophysio-ch10-02":{"d":["copd","asthma"],"p":["kp-patho-ch7-08"]},
    "kp-pathophysio-ch11-01":{"d":["cap","tuberculosis"]},
    "kp-pathophysio-ch11-02":{"d":["cap"]},
    "kp-pathophysio-ch12-10":{"d":["acute-mi"],"p":["kp-patho-ch9-04"]},
    "kp-pathophysio-ch12-11":{"d":["cerebral-infarction"],"p":["kp-patho-ch3-14"]},
    "kp-pathophysio-ch13-03":{"d":["hemorrhagic-shock"],"p":["kp-patho-ch3-14"]},
    "kp-pathophysio-ch13-04":{"d":["hemorrhagic-shock"]},
    "kp-pathophysio-ch13-05":{"d":["hemorrhagic-shock"]},
    "kp-pathophysio-ch13-13":{"d":["hemorrhagic-shock"]},
    "kp-pathophysio-ch13-14":{"d":["mrsa-infection"],"p":["kp-patho-ch4-15"]},
    "kp-pathophysio-ch13-15":{"d":["acute-mi","heart-failure"]},
    "kp-pathophysio-ch13-16":{"d":["anaphylactic-shock"]},
    "kp-pathophysio-ch14-04":{"p":["kp-patho-ch3-04"]},
    "kp-pathophysio-ch14-06":{"p":["kp-patho-ch3-04"]},
    "kp-pathophysio-ch15-01":{"d":["heart-failure"],"p":["kp-patho-ch9-16"]},
    "kp-pathophysio-ch15-09":{"d":["heart-failure","acute-mi"]},
    "kp-pathophysio-ch15-10":{"d":["hypertension","heart-failure"]},
    "kp-pathophysio-ch15-12":{"d":["heart-failure","acute-mi"]},
    "kp-pathophysio-ch15-13":{"d":["copd"]},
    "kp-pathophysio-ch16-01":{"d":["copd","cap"],"p":["kp-patho-ch10-16"]},
    "kp-pathophysio-ch16-08":{"d":["cap","pneumococcal-pneumonia"]},
    "kp-pathophysio-ch16-17":{"d":["copd"]},
    "kp-pathophysio-ch17-02":{"d":["cirrhosis"],"p":["kp-patho-ch11-06"]},
    "kp-pathophysio-ch17-12":{"d":["cirrhosis"],"p":["kp-patho-ch11-06"]},
    "kp-pathophysio-ch17-13":{"d":["cirrhosis","hepatocellular-carcinoma"]},
    "kp-pathophysio-ch18-03":{"d":["hemorrhagic-shock"]},
    "kp-pathophysio-ch18-05":{"d":["kidney-stone","ureter-stone"]},
    "kp-pathophysio-ch18-13":{"p":["kp-patho-ch13-09"]},
    "kp-pathophysio-ch19-02":{"d":["cerebral-infarction"]},
    "kp-pathophysio-ch19-04":{"d":["cerebral-hemorrhage"]},
    "kp-pathophysio-ch19-05":{"d":["cerebral-hemorrhage"]},
    "kp-pathophysio-ch19-06":{"d":["cerebral-infarction","cerebral-hemorrhage"],"p":["kp-patho-ch3-17"]},
    "kp-pathophysio-ch20-03":{"d":["intestinal-obstruction"],"p":["kp-patho-ch4-15"]},
    "kp-pathophysio-ch20-09":{"d":["cap"]},
    "kp-pathophysio-ch20-11":{"d":["cirrhosis"]}
  };
  var NAMES={
    "kp-patho-ch11-02":"消化性溃疡",
    "kp-patho-ch3-16":"水肿：渗出液与漏出液",
    "kp-patho-ch3-18":"心性、肾性与肝性水肿",
    "kp-patho-ch3-17":"肺水肿与脑水肿",
    "kp-patho-ch9-01":"动脉粥样硬化：病因与发病机制",
    "kp-patho-ch9-02":"动脉粥样硬化：病理变化",
    "kp-patho-ch7-08":"缺氧与高原病",
    "kp-patho-ch9-04":"心肌梗死：病理改变",
    "kp-patho-ch3-14":"贫血性梗死",
    "kp-patho-ch4-15":"炎症的全身反应",
    "kp-patho-ch3-04":"血栓形成的三要素",
    "kp-patho-ch9-16":"心力衰竭的病理",
    "kp-patho-ch10-16":"呼吸衰竭的病理",
    "kp-patho-ch11-06":"肝硬化：病理改变",
    "kp-patho-ch13-09":"慢性硬化性肾小球肾炎"
  };
  var rev={};
  for(var id in P){
    if(!P.hasOwnProperty(id))continue;
    var p=P[id].p||[];
    for(var i=0;i<p.length;i++){ if(!rev[p[i]])rev[p[i]]=[]; rev[p[i]].push(id); }
  }
  function addArr(o,key,val){
    var a=o[key];
    if(!a)a=[];
    if(typeof a==='string')a=[a];
    for(var i=0;i<val.length;i++){ if(a.indexOf(val[i])<0)a.push(val[i]); }
    o[key]=a;
  }
  for(var id in P){
    if(!P.hasOwnProperty(id))continue;
    var k=DATA.kp[id];if(!k)continue;
    var x=P[id];
    if(x.d&&x.d.length)addArr(k,'diseases',x.d);
    if(x.p&&x.p.length){
      addArr(k,'relatedKps',x.p);
      var ps=k.pitfalls;
      if(!ps)ps=[];
      if(typeof ps==='string')ps=[ps];
      var joined=ps.join('|');
      if(joined.indexOf('对应病理改变：')<0){
        var refs=[];
        for(var j=0;j<x.p.length;j++){refs.push(NAMES[x.p[j]]+'（'+x.p[j]+'）');}
        ps.push('对应病理改变：'+refs.join('；')+'。');
      }
      k.pitfalls=ps;
    }
  }
  for(var pid in rev){
    if(!rev.hasOwnProperty(pid))continue;
    var pk=DATA.kp[pid];if(!pk)continue;
    addArr(pk,'relatedKps',rev[pid]);
  }
  DATA._patho2Links={
    linked:Object.keys(P).length,
    pathoKps:Object.keys(rev).length,
    groups:rev
  };
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',apply);}else{apply();}
})();

;
