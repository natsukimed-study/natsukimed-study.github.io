/* ===== points-figs-data-physiology.js
   难点突破 · 生理学专题配图数据（2026-12-25）
   - 32 个条目 / 59 张图（全部人卫《生理学》第10版 PDF 原图裁切；真实教材原图，无 AI、无重绘）；另有 2 条无足够匹配原图，按“宁缺毋滥”留空
   - 加载顺序：points-figs-data-v6.js → points-figs-data-anatomy.js → 本文件 → points-figs-v6.js；用 Object.assign 式合并，不改动原 38 个 key（旧 22 + 解剖 16）/ 51 张图
   - 图来源、图号、裁切坐标、候选比较记录见 _points_fig_work/manifest_physiology_v10.json
*/
(function () {
  if (window.__ptPhysioFigsV10Loaded) return;
  window.__ptPhysioFigsV10Loaded = true;
  if (!window.PT_FIGS) window.PT_FIGS = {};
  var A = {
 "phy-homeostasis-feedback": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-homeostasis-feedback.jpg",
    "step": 1,
    "placement": "end",
    "alt": "反馈控制系统示意图，显示参考信息进入比较器，偏差信息传向控制部分，再经控制信息作用于受控部分；受控部分的输出变量由监测装置形成反馈信息返回比较器，干扰信号作用于受控部分。",
    "caption": "原书图1-4 反馈控制系统示意图：画面沿参考信息、比较器、偏差信息、控制部分、控制信息、受控部分、输出变量和监测装置形成闭环，干扰信号从上方进入受控部分；阅读时先确认输出变量被监测装置送回比较器，再看偏差信息如何改变控制部分的指令，可直接支撑负反馈“比较实际值与目标值后反向纠正”的机制推导。",
    "source": "人卫《生理学》第10版 第一章 图1-4（PDF 第33页）",
    "tag": "教材原图",
    "width": 1600,
    "height": 616
   }
  ]
 },
 "phy-membrane-transport": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-membrane-transport.jpg",
    "step": 1,
    "placement": "end",
    "alt": "钠泵主动转运示意图，左右并列E1与E2两种构象，显示细胞外液、细胞内液、α和β亚单位、ATP、磷酸化位点，以及K+和Na+跨膜移动的方向。",
    "caption": "原书图2-6 钠泵主动转运示意图：左侧E1构象显示细胞内Na+与ATP参与结合，右侧E2构象显示磷酸化后Na+释放到细胞外、K+结合并向细胞内转运；沿蓝色箭头追踪离子方向，可把“ATP水解—磷酸化与去磷酸化—构象交替—Na+和K+逆浓度梯度转运”的循环串起来。",
    "source": "人卫《生理学》第10版 第二章 图2-6（PDF 第42页）",
    "tag": "教材原图",
    "width": 988,
    "height": 588
   }
  ]
 },
 "phy-action-potential": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-action-potential.jpg",
    "step": 1,
    "placement": "end",
    "alt": "神经纤维动作电位模式图，纵轴为细胞内电位，横轴为时间，显示静息电位、阈电位、超射、锋电位、回射以及a至e各阶段。",
    "caption": "原书图2-15 神经纤维动作电位模式图：曲线从约-70mV的静息水平上升，在b点越过约-55mV阈电位后快速去极，c点形成约+30mV的峰值，随后快速复极并出现低于静息水平的后超极化；按a至e的顺序阅读，可把阈电位、正反馈升支、钠通道失活和钾外流复极对应到动作电位的时间进程。",
    "source": "人卫《生理学》第10版 第二章 图2-15（PDF 第55页）",
    "tag": "教材原图",
    "width": 990,
    "height": 1195
   },
   {
    "file": "assets/ptfigs/phy-action-potential-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "电压门控钠通道和钾通道功能状态示意图，A为钳制电压，B显示钠电导变化及静息、激活、失活状态，C显示钾电导变化及延迟激活状态。",
    "caption": "原书图2-20 电压门控钠通道和电压门控钾通道功能状态示意图：A给出从-70mV到+20mV的钳制电压，B依次画出钠通道静息、激活和失活时m门、h门与Na+通量，C画出钾通道静息和延迟激活时的n门与K+外流；该图可支撑“持续去极化使钠通道进入失活态、复极化后才能复活”的结构机制。",
    "source": "人卫《生理学》第10版 第二章 图2-20（PDF 第59页）",
    "tag": "教材原图",
    "width": 1110,
    "height": 1910
   }
  ]
 },
 "phy-muscle-contraction": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-muscle-contraction.jpg",
    "step": 1,
    "placement": "end",
    "alt": "横桥周期示意图，显示细肌丝、粗肌丝、Z线、横桥，以及胞质Ca2+升高启动、降低停止时A-M·ADP·Pi、A-M、A+M·ATP等状态的循环。",
    "caption": "原书图2-29 横桥周期示意图：画面按①至④展示横桥与肌动蛋白结合、扭动、ADP和无机磷酸解离、ATP结合后解离及ATP水解复位，胞质Ca2+升高的启动箭头和Ca2+降低后的停止箭头位于循环上方；阅读时可把ATP同时用于横桥解离和重新上膛的过程与肌丝滑行连接起来。",
    "source": "人卫《生理学》第10版 第二章 图2-29（PDF 第69页）",
    "tag": "教材原图",
    "width": 1740,
    "height": 1252
   },
   {
    "file": "assets/ptfigs/phy-muscle-contraction-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "刺激频率对骨骼肌收缩形式和胞质钙浓度影响的示意图，A显示单收缩、不完全强直收缩和完全强直收缩的相对张力，B同步显示动作电位、胞质钙浓度和收缩张力。",
    "caption": "原书图2-33 刺激频率对骨骼肌收缩形式和胞质钙浓度的影响示意图：A部分以时间为横轴展示单收缩、不完全强直收缩和完全强直收缩的张力叠加，B部分把动作电位、胞质钙浓度和收缩张力的时间进程并列；该图能说明高频刺激下钙信号尚未回落、机械收缩继续叠加，从而形成强直收缩。",
    "source": "人卫《生理学》第10版 第二章 图2-33（PDF 第73页）",
    "tag": "教材原图",
    "width": 1708,
    "height": 1336
   }
  ]
 },
 "phy-hemostasis-coagulation": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-hemostasis-coagulation.jpg",
    "step": 1,
    "placement": "end",
    "alt": "生理性止血过程示意图，显示血管损伤、内皮下组织暴露、血管收缩、血小板激活、血小板止血栓形成、凝血系统激活、纤维蛋白形成和血凝块形成之间的关系。",
    "caption": "原书图3-6 生理性止血过程示意图：血管损伤后内皮下组织暴露，画面分别画出血管收缩、血小板黏附聚集释放、血小板止血栓形成、凝血系统激活、纤维蛋白形成和血凝块形成，并用5-HT、TXA2及双向箭头表示血小板与凝血系统相互促进；该图可支撑血管收缩、一期止血和二期止血重叠推进的机制。",
    "source": "人卫《生理学》第10版 第三章 图3-6（PDF 第90页）",
    "tag": "教材原图",
    "width": 1180,
    "height": 892
   },
   {
    "file": "assets/ptfigs/phy-hemostasis-coagulation-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "凝血过程示意图，分别显示外源性途径和内源性途径，包含组织因子、FⅫ、FⅪ、FⅨ、FⅧ、FⅩ、FⅤ、凝血酶原、凝血酶、FⅩⅢ及纤维蛋白原转变为纤维蛋白多聚体的过程。",
    "caption": "原书图3-10 凝血过程示意图：左侧为组织因子启动的外源性途径，右侧为胶原、异物和FⅫ启动的内源性途径，两条路径汇合到FⅩa-FⅤa-Ca2+-磷脂复合物，再生成凝血酶并使纤维蛋白原转变为纤维蛋白单体，最后由FⅩⅢa和Ca2+形成交联的纤维蛋白多聚体；该图可支撑第3步对因子名称、激活顺序和共同通路的整理。",
    "source": "人卫《生理学》第10版 第三章 图3-10（PDF 第94页）",
    "tag": "教材原图",
    "width": 984,
    "height": 1376
   }
  ]
 },
 "phy-cardiac-pump-output": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-cardiac-pump-output.jpg",
    "step": 2,
    "placement": "end",
    "alt": "一幅含心电图、心内压、血流速度、心室容积和心音五条曲线的心动周期总图，顶部标注心房收缩、等容收缩、快速与减慢射血、等容舒张、快速与减慢充盈各期，并标出房室瓣、半月瓣开闭及S1至S4心音。",
    "caption": "原书图4-1 心动周期各时相中左心室压力、容积和瓣膜等变化示意图：纵轴依次为心电图、心内压、血流速度、心室容积与心音，横轴为时间；沿时间轴可逐段核对心房收缩、等容收缩、快速与减慢射血、等容舒张、快速与减慢充盈及心房收缩各期，看清瓣膜开闭时刻、室内压峰值、心室容积变化和心音位置，支撑第3步把时相、瓣膜状态、压力关系与持续时间整理成对照表。",
    "source": "人卫《生理学》第10版 第四章 图4-1（PDF 第103页，书页第80页）",
    "tag": "教材原图",
    "width": 1200,
    "height": 2580
   },
   {
    "file": "assets/ptfigs/phy-cardiac-pump-output-2.jpg",
    "step": 3,
    "placement": "end",
    "alt": "左心室压力-容积环四联图，A为收缩能力增强、B为前负荷增加、C为后负荷增加、D为顺应性减小，各子图含ESPVR、搏出量双向箭头和a至f、a′至f′特征点。",
    "caption": "原书图4-7 左心室压力-容积环：A为收缩能力增强、B为前负荷增加、C为后负荷增加、D为顺应性减小，环上标出a至f及相应撇号点、搏出量箭头和收缩期末压力-容积关系曲线；对照环与改变环在位置、宽度和高度上的差异，可解释前负荷、后负荷、心肌收缩能力和心室顺应性怎样改变搏出量，支撑第4步关于血压骤升、剩余血量、Frank-Starling代偿和长期高血压后负荷的追问。",
    "source": "人卫《生理学》第10版 第四章 图4-7（PDF 第112页，书页第89页）",
    "tag": "教材原图",
    "width": 1244,
    "height": 1772
   }
  ]
 },
 "phy-arterial-pressure-starling": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-arterial-pressure-starling.jpg",
    "step": 1,
    "placement": "end",
    "alt": "组织液生成与回流示意图，左侧为毛细血管及四种力量箭头，右侧列出动脉端和静脉端的毛细血管血压、血浆与组织液胶体渗透压、组织液静水压及有效滤过压数值，并画出组织细胞和毛细淋巴管。",
    "caption": "原书图4-28 组织液生成与回流示意图：左侧显示组织液静水压、毛细血管血压、血浆胶体渗透压和组织液胶体渗透压的作用方向，右侧给出动脉端与静脉端各项数值，动脉端有效滤过压为+13 mmHg、静脉端为-5 mmHg，并显示组织液进入毛细淋巴管；由此可区分促进滤出与促进重吸收的力量，联系约90%液体在静脉端重吸收、约10%经淋巴回流，支撑第2步血压之外的组织液生成与水肿机制推导。",
    "source": "人卫《生理学》第10版 第四章 图4-28（PDF 第140页，书页第117页）",
    "tag": "教材原图",
    "width": 1512,
    "height": 780
   }
  ]
 },
 "phy-cardiovascular-regulation": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-cardiovascular-regulation.jpg",
    "step": 1,
    "placement": "end",
    "alt": "动脉血压对窦神经放电影响的实验记录，A为不同平均动脉压下单根纤维的血压波和放电脉冲，B为60、90、150 mmHg时窦神经放电与动脉血压的同步记录。",
    "caption": "原书图4-30 动脉血压对窦神经放电的影响：A图在平均动脉压约50、75、100、125、200 mmHg时记录单根窦神经纤维的血压波和脉冲，血压越高放电越密；B图比较约60、90、150 mmHg时的窦神经放电与动脉血压曲线。该图直接支持压力感受器感受的是管壁牵张、传入冲动随血压升高而增多，支撑第2步压力感受性反射的传入环节和血压降低时的反向变化。",
    "source": "人卫《生理学》第10版 第四章 图4-30（PDF 第145页，书页第122页）",
    "tag": "教材原图",
    "width": 1772,
    "height": 980
   },
   {
    "file": "assets/ptfigs/phy-cardiovascular-regulation-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "肾素-血管紧张素系统成员及转换过程流程图，从血管紧张素原经肾素、ACE、ACE2、NEP、PCP等生成血管紧张素Ⅰ、Ⅱ、Ⅲ、Ⅳ和1-9、1-7等片段，附各肽链氨基酸序列和酶类缩写说明。",
    "caption": "原书图4-32 肾素-血管紧张素系统成员及其转换过程示意图：从血管紧张素原经肾素生成血管紧张素Ⅰ，再经ACE、ACE2、NEP、PCP、氨基肽酶等生成血管紧张素Ⅱ、Ⅲ、Ⅳ以及血管紧张素1-9、1-7等片段，图下注明ACE、ACE2、NEP、PCP和PEP的全称。沿转换路径可看清肾素释放后AngⅡ生成及其后续代谢，支撑第3步肾素—血管紧张素—醛固酮系统和容量调节通路的结构与酶学基础。",
    "source": "人卫《生理学》第10版 第四章 图4-32（PDF 第148页，书页第125页）",
    "tag": "教材原图",
    "width": 1532,
    "height": 1200
   }
  ]
 },
 "phy-pulmonary-ventilation": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-pulmonary-ventilation.jpg",
    "step": 1,
    "placement": "end",
    "alt": "胸膜腔内压直接测量示意，以及吸气、呼气过程中肺内压、胸膜腔内压和呼吸气容积的同步变化曲线。",
    "caption": "原书图5-3 吸气和呼气时胸膜腔内压直接测量及肺内压、胸膜腔内压、呼吸气容积变化过程：A部分显示胸膜腔测量装置、气流方向和肺与胸廓的关系，B部分以时间轴同步呈现吸气、呼气阶段的肺内压、胸膜腔内压和呼吸气容积。先看A部分的测量位置与箭头，再对照B部分中胸膜腔内压始终为负且吸气末更负的变化，可支撑呼吸肌运动经胸膜腔牵拉肺扩张、压力差驱动气流的机制。",
    "source": "人卫《生理学》第10版 第五章 图5-3（PDF 第161页）",
    "tag": "教材原图",
    "width": 1416,
    "height": 1288
   },
   {
    "file": "assets/ptfigs/phy-pulmonary-ventilation-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "用力肺活量和用力呼气量曲线，对比阻塞性疾病、正常人和限制性疾病患者的FVC、FEV1及余气量。",
    "caption": "原书图5-8 用力肺活量和用力呼气量示意：三条曲线分别对应阻塞性肺疾病患者、正常人和限制性肺疾病患者，横轴为呼气时间，纵轴为肺容积，并标出第1秒用力呼气量、余气量及曲线下降斜率。比较三条曲线的顶点、第1秒呼气量和时间轴，可支撑第3步中FEV1/FVC下降、阻塞性与限制性通气异常的鉴别要点。",
    "source": "人卫《生理学》第10版 第五章 图5-8（PDF 第168页）",
    "tag": "教材原图",
    "width": 1248,
    "height": 952
   }
  ]
 },
 "phy-gas-exchange-oxygen": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-gas-exchange-oxygen.jpg",
    "step": 1,
    "placement": "end",
    "alt": "直立位从肺底到肺尖的通气量、血流量和通气/血流比值变化曲线，肺尖比值升高。",
    "caption": "原书图5-13 正常人直立时肺通气和血流量的分布：横轴从肺底经肋骨位置延伸到肺尖，左侧纵轴表示通气量和血流量，右侧纵轴表示通气/血流比值；两条下降直线显示血流量和通气量由肺底向肺尖减少，比值曲线在肺尖明显升高。该画面支撑第2步关于重力造成局部通气与血流分配不均、肺尖相对血流不足的内容。",
    "source": "人卫《生理学》第10版 第五章 图5-13（PDF 第173页）",
    "tag": "教材原图",
    "width": 1008,
    "height": 872
   },
   {
    "file": "assets/ptfigs/phy-gas-exchange-oxygen-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "影响氧解离曲线的主要因素，展示PCO2、pH、2,3-DPG和温度变化使曲线左右移动及P50改变。",
    "caption": "原书图5-15 影响氧解离曲线的主要因素：纵轴为HbO2百分比，横轴为PO2，三条S形曲线共同标出P50；左侧显示PCO2、2,3-DPG和温度降低、pH升高时曲线左移，右侧显示上述因素升高或pH降低时曲线右移。该画面支撑第2步和第3步中波尔效应、组织局部释氧、P50增大与减小的关系。",
    "source": "人卫《生理学》第10版 第五章 图5-15（PDF 第176页）",
    "tag": "教材原图",
    "width": 960,
    "height": 1008
   }
  ]
 },
 "phy-gi-hormones-nerve": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-gi-hormones-nerve.jpg",
    "step": 1,
    "placement": "end",
    "alt": "消化道肌间神经丛、黏膜下神经丛、感觉神经元、上皮细胞与交感、副交感神经纤维的联系。",
    "caption": "原书图6-2 消化道内在神经丛与外来自主神经的关系：画面上方标出交感神经节后纤维、副交感神经节前纤维，中部和下部分别为肌间神经丛、黏膜下神经丛、感觉神经元及上皮细胞，并以箭头显示传入、局部反射和对上皮细胞的支配。它支撑第1步中肌间丛主要调控平滑肌运动、黏膜下丛调控分泌和局部血流，以及外来神经调节内在神经网络的内容。",
    "source": "人卫《生理学》第10版 第六章 图6-2（PDF 第190页）",
    "tag": "教材原图",
    "width": 1416,
    "height": 996
   },
   {
    "file": "assets/ptfigs/phy-gi-hormones-nerve-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "ACh、组胺、胃泌素、生长抑素等通过旁分泌、内分泌和神经纤维调节壁细胞、G细胞、δ细胞及ECL细胞的网络。",
    "caption": "原书图6-8 刺激和抑制胃酸分泌的内源性物质相互作用：壁细胞侧标出ACh、组胺、生长抑素和促胃液素相关受体，ECL细胞、G细胞、δ细胞及血液循环之间以旁分泌、内分泌和神经通路相连；蛋白质分解产物、氨基酸、H+、GRP等兴奋或抑制信号也分别标出。它支撑第2步中胃泌素、组胺、ACh、生长抑素和酸反馈共同决定胃酸分泌的体液—神经整合。",
    "source": "人卫《生理学》第10版 第六章 图6-8（PDF 第199页）",
    "tag": "教材原图",
    "width": 1456,
    "height": 1484
   }
  ]
 },
 "phy-gastric-pancreatic-absorption": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-gastric-pancreatic-absorption.jpg",
    "step": 1,
    "placement": "end",
    "alt": "胃壁细胞中CO2生成碳酸、H+经质子泵分泌、Cl-和HCO3-交换及Na+-K+泵转运的过程。",
    "caption": "原书图6-5 胃黏膜壁细胞分泌盐酸的基本过程：组织间液、壁细胞和胃腔依次排列，CO2与水在碳酸酐酶作用下生成H2CO3，H+经H+,K+-ATP酶主动转运至分泌小管腔，Cl-经基底侧膜交换和顶端膜通道进入胃腔；K+循环及Na+-K+泵也有标出。它支撑第1步胃酸生成、质子泵和氯转运链条，并能联系抑酸药作用靶点。",
    "source": "人卫《生理学》第10版 第六章 图6-5（PDF 第195页）",
    "tag": "教材原图",
    "width": 1260,
    "height": 1172
   },
   {
    "file": "assets/ptfigs/phy-gastric-pancreatic-absorption-2.jpg",
    "step": 3,
    "placement": "end",
    "alt": "维生素B12从R蛋白释放、与内因子结合、经回肠上皮受体吸收并进入门静脉的完整过程。",
    "caption": "原书图6-18 小肠黏膜对维生素B12的吸收：画面从唾液R蛋白、被食物束缚的维生素B12、胃蛋白酶和HCl作用开始，展示壁细胞分泌内因子、胰蛋白酶降解R蛋白复合物、内因子-B12复合物到达回肠末端，再经回肠上皮细胞和钴胺传递蛋白Ⅱ进入门静脉。它支撑第3步中胃酸、胃蛋白酶、胰酶、内因子和回肠受体共同参与B12吸收，以及全胃切除后巨幼细胞性贫血的机制。",
    "source": "人卫《生理学》第10版 第六章 图6-18（PDF 第215页）",
    "tag": "教材原图",
    "width": 1476,
    "height": 1300
   }
  ]
 },
 "phy-energy-thermoregulation": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-energy-thermoregulation-2.jpg",
    "step": 1,
    "placement": "end",
    "alt": "下丘脑温度对肌紧张、战栗产热和蒸发散热影响的曲线图，横轴脑温、纵轴热量；低温时战栗产热高并随脑温升高下降至基础产热，蒸发散热在约37℃后迅速上升，低温时仅不感蒸发。",
    "caption": "原书图7-6 下丘脑温度对肌紧张、战栗产热和蒸发散热的影响：横轴为脑温，纵轴为热量，虚线表示肌紧张和战栗产热，实线表示蒸发散热；脑温低于约37℃时产热曲线处于高位并随温度升高而下降，脑温超过阈值后蒸发散热快速增加，低温段仅有不感蒸发，另标出基础产热水平。该曲线把中枢温度偏差与产热、散热输出联系起来，支撑第2步PO/AH整合信息、体温高于或低于调定点时分别促进散热或产热的负反馈推导。",
    "source": "人卫《生理学》第10版 第七章 图7-6（PDF 第232页，书页第209页）",
    "tag": "教材原图",
    "width": 1180,
    "height": 952
   },
   {
    "file": "assets/ptfigs/phy-energy-thermoregulation.jpg",
    "step": 2,
    "placement": "end",
    "alt": "代谢率测定用肺量计模式图，左侧为带氧气、CO2吸收剂、呼吸口瓣、重锤、记纹鼓和连接管路的装置，右侧为随呼吸下降的呼吸量曲线，AB线表示耗氧速度。",
    "caption": "原书图7-1 肺量计模式图：左侧为代谢率测定用肺量计，标有氧气、CO2吸收剂、呼吸口瓣、重锤、记纹鼓及吸呼气方向，右侧为记录的呼吸量曲线，图注说明AB线表示耗氧速度；呼气中的CO2被吸收后，描笔基线随耗氧逐渐下降，单位时间下降斜率可换算为耗氧量，再结合氧热价推算产热量，支撑第3步间接测热、呼吸商和氧热价相关数值与公式。",
    "source": "人卫《生理学》第10版 第七章 图7-1（PDF 第223页，书页第200页）",
    "tag": "教材原图",
    "width": 1552,
    "height": 812
   }
  ]
 },
 "phy-gfr": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-gfr.jpg",
    "step": 1,
    "placement": "end",
    "alt": "肾小球毛细血管血压、血浆胶体渗透压和囊内压沿毛细血管长度变化的坐标图，斜线区域表示有效滤过压，10 mmHg虚线为囊内压。",
    "caption": "原书图8-7以毛细血管长度为横轴、血压为纵轴，画出肾小球毛细血管血压基本恒定、血浆胶体渗透压随水被滤出而升高、囊内压以10 mmHg虚线表示，斜线区域即有效滤过压；越靠近出球端，阻力越大，有效滤过压降至零时达到滤过平衡。该图可支撑机制推导步对入球端净滤过力约10 mmHg、沿程胶体渗透压升高与滤过平衡点的理解。",
    "source": "人卫《生理学》第10版 第八章 图8-7（PDF 第242页）",
    "tag": "教材原图",
    "width": 1100,
    "height": 1155
   },
   {
    "file": "assets/ptfigs/phy-gfr-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "滤过膜三层结构的显微结构示意图，蓝色引线分别标注肾小囊脏层、基膜和毛细血管内皮。",
    "caption": "原书图8-3为滤过膜的显微结构示意，右侧引线依次标出肾小囊脏层、基膜和毛细血管内皮，呈现血浆从毛细血管腔经内皮、基膜到肾小囊脏层的三层屏障排列。该图配合结构与数值步中内皮窗孔、基膜网孔、足细胞裂隙膜孔的孔径范围，以及机械屏障和负电荷屏障共同决定滤过物质大小与电荷的内容，可帮助理解蛋白尿和滤过系数下降的结构基础。",
    "source": "人卫《生理学》第10版 第八章 图8-3（PDF 第238页）",
    "tag": "教材原图",
    "width": 1235,
    "height": 890
   }
  ]
 },
 "phy-tubular-reabsorption": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-tubular-reabsorption.jpg",
    "step": 1,
    "placement": "end",
    "alt": "近端小管前、后半段物质转运示意图，标出小管液、上皮细胞、血液，以及X、Na+、H+、K+、ATP、H2O、AQP1等。",
    "caption": "原书图8-8分为近端小管前半段和后半段两个区域：顶端膜可见Na+与X的同向转运、Na+-H+交换，基底侧膜有钠泵、X的易化扩散载体和AQP1，水随溶质移动。X代表葡萄糖、氨基酸和磷酸盐等。该图可支撑机制推导步中钠泵先建立细胞内低钠、葡萄糖借Na+梯度继发主动转运、再经基底侧膜载体离开，以及近端小管等渗重吸收的完整过程。",
    "source": "人卫《生理学》第10版 第八章 图8-8（PDF 第244页）",
    "tag": "教材原图",
    "width": 1125,
    "height": 1380
   },
   {
    "file": "assets/ptfigs/phy-tubular-reabsorption-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "远曲小管和集合管转运的A至D分图，含Na+、Cl-、K+、H+、HCO3-、ENaC、ROMK、AQP2、AQP3/4、CA和尿素通道。",
    "caption": "原书图8-10以A至D四个分图分别展示远曲小管NaCl重吸收、集合管A型闰细胞的H+与HCO3-转运、皮质和外髓集合管主细胞转运，以及内髓集合管主细胞转运；标出ENaC、ROMK、AQP2、AQP3/AQP4、碳酸酐酶CA和尿素通道。该图可配合结构数值步的节段重吸收比例、K+分泌、酸碱调节，以及呋塞米、噻嗪类和阿米洛利对应NKCC2、NCC、ENaC作用部位的文字。",
    "source": "人卫《生理学》第10版 第八章 图8-10（PDF 第246页）",
    "tag": "教材原图",
    "width": 1660,
    "height": 1640
   }
  ]
 },
 "phy-urine-concentration-regulation": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-urine-concentration-regulation.jpg",
    "step": 1,
    "placement": "end",
    "alt": "尿液浓缩机制示意图，左侧为直小血管、右侧为肾小管和集合管，标有NaCl、尿素、H2O、Xs及300至1200等渗透浓度。",
    "caption": "原书图8-14左侧展示直小血管的逆流交换，右侧展示髓袢、集合管的逆流倍增与尿素再循环；各数字表示相应位置的渗透浓度，粗箭头表示升支粗段主动重吸收Na+和Cl-，Xs表示未被重吸收的溶质。该图可支撑机制推导步中降支透水、升支细段NaCl扩散、升支粗段抽盐、尿素参与内髓高渗以及直小血管只带走多余水和溶质的完整过程。",
    "source": "人卫《生理学》第10版 第八章 图8-14（PDF 第251页）",
    "tag": "教材原图",
    "width": 1476,
    "height": 1668
   },
   {
    "file": "assets/ptfigs/phy-urine-concentration-regulation-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "抗利尿激素作用机制示意图，标出血管、V2受体、Gs蛋白、腺苷酸环化酶、cAMP、蛋白激酶A、AQP2、AQP3和AQP4。",
    "caption": "原书图8-15展示抗利尿激素从血管侧作用于集合管主细胞基底侧膜V2受体，经Gs蛋白、腺苷酸环化酶、cAMP和蛋白激酶A，促使含AQP2的囊泡与顶端膜融合；水进入细胞后再经基底侧膜AQP3、AQP4进入细胞间液和血管。该图配合结构数值步中ADH来源、V2受体、AQP2转位、血浆晶体渗透压调节及尿崩症等要点，可直接解释ADH减少时集合管水通透性下降的原因。",
    "source": "人卫《生理学》第10版 第八章 图8-15（PDF 第254页）",
    "tag": "教材原图",
    "width": 980,
    "height": 924
   }
  ]
 },
 "phy-sense-vision-hearing": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-sense-vision-hearing.jpg",
    "step": 1,
    "placement": "end",
    "alt": "视杆细胞外段放大图，标出视紫红质、Gt蛋白、PDE、cGMP、GC、Na+和Ca2+通道及光照后的信号方向。",
    "caption": "原书图9-20 视杆细胞感受器电位的产生机制示意图：从光照激活视紫红质开始，依次展示Gt蛋白、PDE、cGMP分解、GC调节以及Na+、Ca2+经cGMP门控通道内流的变化，可顺着箭头理解光照后通道关闭、Na+内流减少和细胞超极化。",
    "source": "人卫《生理学》第10版 第九章 图9-20（PDF 第285页）",
    "tag": "教材原图",
    "width": 1788,
    "height": 1116
   },
   {
    "file": "assets/ptfigs/phy-sense-vision-hearing-2.jpg",
    "step": 4,
    "placement": "end",
    "alt": "耳蜗微音器电位与听神经动作电位记录曲线，A、B两栏显示声音位相倒转后CMP反向而AP的N1、N2、N3位相不变。",
    "caption": "原书图9-31 耳蜗微音器电位及听神经干动作电位：A、B两条记录比较声音位相倒转前后的电反应，CMP随声位相反转，而N1、N2、N3组成的听神经干动作电位位相基本不变，可用于区分感受器电位和神经冲动。",
    "source": "人卫《生理学》第10版 第九章 图9-31（PDF 第295页）",
    "tag": "教材原图",
    "width": 1050,
    "height": 1495
   }
  ]
 },
 "phy-synapse-transmission": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-synapse-transmission.jpg",
    "step": 1,
    "placement": "end",
    "alt": "伸肌肌梭传入和屈肌抑制性中间神经元联系图，B部分分别显示伸肌运动神经元EPSP与屈肌运动神经元IPSP。",
    "caption": "原书图10-8 兴奋性突触后电位和抑制性突触后电位的产生示意图：A显示股直肌Ia传入直接兴奋伸肌运动神经元，并经黑色抑制性中间神经元间接抑制半膜肌运动神经元；B在两类运动神经元旁分别标出EPSP和IPSP，可支撑兴奋性与抑制性突触后电位的形成差异。",
    "source": "人卫《生理学》第10版 第十章 图10-8（PDF 第313页）",
    "tag": "教材原图",
    "width": 1560,
    "height": 1216
   },
   {
    "file": "assets/ptfigs/phy-synapse-transmission-2.jpg",
    "step": 3,
    "placement": "end",
    "alt": "突触前抑制与易化机制图，A为轴突末梢A、神经元B和上行投射神经元C的联系，B比较动作电位、Ca2+流和突触后EPSP的虚线变化。",
    "caption": "原书图10-17 突触前抑制和突触前易化的神经元联系方式及机制示意图：A显示轴突末梢A、神经元B和上行感觉投射神经元C的联系，B用实线和虚线比较突触前动作电位、Ca2+内流及突触后EPSP，可支撑突触前抑制是通过减少兴奋性递质释放而使EPSP变小。",
    "source": "人卫《生理学》第10版 第十章 图10-17（PDF 第325页）",
    "tag": "教材原图",
    "width": 1308,
    "height": 1380
   }
  ]
 },
 "phy-sensory-pathway": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-sensory-pathway.jpg",
    "step": 1,
    "placement": "end",
    "alt": "躯体感觉传导通路及脊髓横断面图，A显示后索、脊髓丘脑束、丘脑和中央后回，B显示薄束、楔束及各束的骶腰骶胸颈排列。",
    "caption": "原书图10-18 躯体感觉传导通路和感觉通路的横断面示意图：A区分本体感觉、精细触压觉与痛温觉的换元、交叉和上行路径，B标示脊髓丘脑侧束、前束及后索的骶、腰、胸、颈排列，可支撑深感觉与痛温觉交叉时机不同。",
    "source": "人卫《生理学》第10版 第十章 图10-18（PDF 第327页）",
    "tag": "教材原图",
    "width": 1528,
    "height": 1276
   },
   {
    "file": "assets/ptfigs/phy-sensory-pathway-2.jpg",
    "step": 3,
    "placement": "end",
    "alt": "牵涉痛两种机制示意图，A为内脏与体表传入会聚到同一脊髓神经元，B为内脏传入易化邻近体表感觉神经元。",
    "caption": "原书图9-8 牵涉痛产生机制示意图：A为会聚学说，内脏和体表传入纤维在脊髓等处会聚到共同神经元；B为易化学说，内脏传入提高邻近体表感觉神经元的兴奋性，使通常不致痛的体表刺激被放大，可解释心肌缺血时的左肩左臂牵涉痛。",
    "source": "人卫《生理学》第10版 第九章 图9-8（PDF 第276页）",
    "tag": "教材原图",
    "width": 950,
    "height": 1240
   }
  ]
 },
 "phy-motor-control": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-motor-control.jpg",
    "step": 1,
    "placement": "end",
    "alt": "肌梭在四种状态下的放电示意图，A静息、B肌肉拉长、Cγ传出增多、D梭外肌缩短，显示Ia传入冲动频率变化。",
    "caption": "原书图10-21 肌梭在不同长度状态下传入神经纤维放电改变的示意图：A至D依次比较静息、肌肉牵拉、γ传出增加和梭外肌缩短时的肌梭形态及Ia传入放电，可支撑肌梭感受长度、牵张反射以及α-γ共同激活维持敏感性。",
    "source": "人卫《生理学》第10版 第十章 图10-21（PDF 第333页）",
    "tag": "教材原图",
    "width": 1456,
    "height": 1128
   },
   {
    "file": "assets/ptfigs/phy-motor-control-2.jpg",
    "step": 3,
    "placement": "end",
    "alt": "猫脑内肌紧张调节脑区及下行路径图，标出大脑皮层、尾核、小脑、延髓前庭核、网状结构易化区和抑制区及虚实箭头。",
    "caption": "原书图10-22 猫脑内与肌紧张调节有关的脑区及其下行路径示意图：深灰色区域为抑制区，浅灰色区域为易化区，虚线表示下行抑制路径，实线表示下行易化路径，并标示大脑皮层、尾核、小脑和前庭核等来源，可支撑中脑横断后抑制支持中断、易化作用占优的解释。",
    "source": "人卫《生理学》第10版 第十章 图10-22（PDF 第335页）",
    "tag": "教材原图",
    "width": 1068,
    "height": 836
   }
  ]
 },
 "phy-hormone-pituitary-thyroid": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-hormone-pituitary-thyroid.jpg",
    "step": 1,
    "placement": "end",
    "alt": "肾上腺素与G蛋白耦联受体结合后，依次激活G蛋白、AC、cAMP、PKA、磷酸化酶激酶和糖原磷酸化酶，右侧标注从1分子到10的8次方分子的逐级放大。",
    "caption": "原书图11-4 激素（肾上腺素）的生物放大效应：肾上腺素与G蛋白耦联受体结合后，经活化G蛋白、AC、cAMP和PKA逐级传递，最终使糖原分解为1-磷酸葡萄糖；右侧分子活化量从10的2次方逐级增加到10的8次方，可直观支撑膜受体第二信使通路的多级放大。",
    "source": "人卫《生理学》第10版 第十一章 内分泌 图11-4（PDF第367页）",
    "tag": "教材原图",
    "width": 1572,
    "height": 832
   },
   {
    "file": "assets/ptfigs/phy-hormone-pituitary-thyroid-2.jpg",
    "step": 3,
    "placement": "end",
    "alt": "甲状腺激素从血浆结合蛋白解离后进入细胞，可经线粒体产生非基因组效应，也可进入细胞核，与THR、RXR和TRE结合，生成mRNA前体、mRNA和蛋白质。",
    "caption": "原书图11-15 甲状腺激素的细胞作用机制：甲状腺激素从血浆结合蛋白解离后进入细胞，一条路径经线粒体等产生非基因组效应，另一条进入细胞核，由THR与RXR形成复合物并结合TRE，依次产生mRNA前体、mRNA和蛋白质；该机制可对应第4步关于膜受体第二信使与核受体转录效应差异的追问。",
    "source": "人卫《生理学》第10版 第十一章 内分泌 图11-15（PDF第382页）",
    "tag": "教材原图",
    "width": 1796,
    "height": 1200
   }
  ]
 },
 "phy-adrenal-islet": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-adrenal-islet.jpg",
    "step": 1,
    "placement": "end",
    "alt": "葡萄糖经GLUT2进入胰岛β细胞，由GK代谢并产生ATP，使ATP敏感钾通道关闭、细胞膜去极化，随后L型钙通道开放、钙内流并引起胰岛素分泌颗粒释放。",
    "caption": "原书图11-23 葡萄糖刺激胰岛β细胞分泌胰岛素的机制：葡萄糖经GLUT2进入细胞，在GK作用下生成葡萄糖-6-磷酸并继续代谢，线粒体产生的ATP使ATP敏感钾通道关闭，细胞膜去极化后开放L型钙通道；Ca2+内流推动胰岛素分泌颗粒与细胞膜融合并释放胰岛素。",
    "source": "人卫《生理学》第10版 第十一章 内分泌 图11-23（PDF第399页）",
    "tag": "教材原图",
    "width": 1152,
    "height": 1268
   },
   {
    "file": "assets/ptfigs/phy-adrenal-islet-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "醛固酮进入集合管主细胞并与胞质受体结合，随后进入细胞核调节基因表达，生成的蛋白促进顶端膜钠通道、钾通道以及基底侧钠泵活动，使钠重吸收和钾分泌增加。",
    "caption": "原书图8-17 醛固酮作用机制示意图：醛固酮从血管进入集合管主细胞，与胞质受体结合后进入细胞核，调控相关蛋白生成；顶端膜的钠通道和钾通道、基底侧膜的钠泵及线粒体ATP共同促进Na+重吸收和K+分泌。该图用于补充第3步中醛固酮作用部位、保钠排钾和核受体诱导蛋白的内容。",
    "source": "人卫《生理学》第10版 第八章 尿的生成和排出 图8-17（PDF第256页）",
    "tag": "教材原图",
    "width": 1372,
    "height": 1196
   }
  ]
 },
 "phy-reproductive-cycle": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-reproductive-cycle.jpg",
    "step": 0,
    "placement": "end",
    "alt": "以28天周期示意，从上到下排列GnRH脉冲、FSH和LH、卵泡发育与排卵黄体化、雌激素抑制素和孕酮、子宫内膜脱落修复及分泌变化、基础体温和月经分期。",
    "caption": "原书图12-8 月经周期中生殖激素、卵巢和子宫内膜变化：横轴以月经周期28天示意，依次排列GnRH分泌脉冲、FSH与LH峰、卵泡发育排卵和黄体形成、雌激素与孕酮变化、子宫内膜脱落修复和腺体分泌，以及排卵后基础体温升高；可把第1步要求对齐的卵巢周期、内膜周期、激素曲线和体温变化放在同一时间轴上。",
    "source": "人卫《生理学》第10版 第十二章 生殖 图12-8（PDF第414页）",
    "tag": "教材原图",
    "width": 1440,
    "height": 1744
   },
   {
    "file": "assets/ptfigs/phy-reproductive-cycle-2.jpg",
    "step": 1,
    "placement": "end",
    "alt": "妊娠期间人绒毛膜促性腺激素在妊娠早期形成高峰后下降，雌激素和孕酮随妊娠周数逐渐升高，图中还标出排卵和分娩时间。",
    "caption": "原书图12-12 妊娠期间雌激素分泌率、孕酮分泌率及人绒毛膜促性腺激素浓度变化：人绒毛膜促性腺激素在妊娠早期迅速升高并形成高峰，之后下降，而雌激素和孕酮在妊娠中晚期持续升高；该曲线可支撑受精后hCG维持妊娠黄体、随后胎盘逐渐接替卵巢分泌雌孕激素的因果链。",
    "source": "人卫《生理学》第10版 第十二章 生殖 图12-12（PDF第418页）",
    "tag": "教材原图",
    "width": 1392,
    "height": 912
   }
  ]
 },
 "phy-cell-signaling": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-cell-signaling.jpg",
    "step": 1,
    "placement": "end",
    "alt": "G蛋白耦联受体介导的跨膜信号转导流程图，显示配体、G蛋白耦联受体、G蛋白、G蛋白效应器、第二信使、蛋白激酶以及酶或通道的激活或抑制。",
    "caption": "原书图2-9 G蛋白耦联受体介导的跨膜信号转导通路：流程从配体结合G蛋白耦联受体开始，依次经过G蛋白激活、G蛋白效应器、第二信使浓度变化和蛋白激酶或离子通道反应，并列有AC、PLC、PDE、PKA、PKC、PKG以及cAMP、IP3、Ca2+、DG、cGMP等节点；该图可把受体构象变化、G蛋白换核苷酸和下游放大的因果顺序视觉化。",
    "source": "人卫《生理学》第10版 第二章 图2-9（PDF 第47页）",
    "tag": "教材原图",
    "width": 1096,
    "height": 832
   },
   {
    "file": "assets/ptfigs/phy-cell-signaling-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "几种主要信号转导通路模式图，显示离子通道型、G蛋白耦联型、酶联型、招募型和核受体途径，以及离子电流、Ca2+、Ras、Smad、JAK、STAT、mRNA和转录因子等节点。",
    "caption": "原书图2-8 几种主要信号转导通路的模式图：画面把离子通道型受体、G蛋白耦联受体、酶联型受体、招募型受体和胞质或核内受体安排在同一细胞膜与细胞核结构上，下方列出Ras、Smad、JAK、STAT、HRE、mRNA等缩写；阅读时先区分水溶性配体的膜受体路线与脂溶性激素的核内转录路线，再比较第二信使、激酶和基因表达变化。",
    "source": "人卫《生理学》第10版 第二章 图2-8（PDF 第45页）",
    "tag": "教材原图",
    "width": 1860,
    "height": 976
   }
  ]
 },
 "phy-autonomic-nervous": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-autonomic-nervous.jpg",
    "step": 0,
    "placement": "end",
    "alt": "交感与副交感神经结构模式图，显示节前纤维、神经节、节后纤维、ACh、NE以及肾上腺髓质释放入血的E和NE。",
    "caption": "原书图10-28 自主神经系统结构模式图：左侧副交感通路的神经节靠近靶器官，右侧交感通路显示椎旁或椎前节、肾上腺髓质及不同节后递质；节前末梢标有ACh，交感节后主要标NE，肾上腺髓质释放E、NE入血，可支撑节前节后纤维长短和递质差异。",
    "source": "人卫《生理学》第10版 第十章 图10-28（PDF 第342页）",
    "tag": "教材原图",
    "width": 1340,
    "height": 1520
   },
   {
    "file": "assets/ptfigs/phy-autonomic-nervous-2.jpg",
    "step": 1,
    "placement": "end",
    "alt": "唾液腺自主神经递质共存图，交感侧标NE和NE+NPY，副交感侧标ACh+VIP，并连接血管和腺泡。",
    "caption": "原书图10-12 支配唾液腺的自主神经中递质共存的模式图：交感纤维同时标示NE与NPY，副交感纤维同时标示ACh与VIP，神经末梢分别连接唾液腺腺泡和血管，可支撑同一自主神经元可释放多种递质、肽类调质并协同调节分泌和血供。",
    "source": "人卫《生理学》第10版 第十章 图10-12（PDF 第316页）",
    "tag": "教材原图",
    "width": 1060,
    "height": 748
   }
  ]
 },
 "phy-synaptic-plasticity": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-synaptic-plasticity.jpg",
    "step": 1,
    "placement": "end",
    "alt": "海马通路及Schaffer侧支LTP、LTD机制图，A显示CA1、CA3、齿状回和电极，B显示Glu、NMDA、AMPA、Ca2+、CaMKII、磷酸酶和受体数量变化。",
    "caption": "原书图10-10 海马的神经通路及Schaffer侧支长时程增强和长时程抑制产生机制示意图：A标出前穿质通路、苔藓纤维、Schaffer侧支及刺激和记录电极，B比较低频与高频刺激下Ca2+升高幅度、蛋白磷酸酶或CaMKII作用、AMPA受体去磷酸化或磷酸化及膜上受体数量变化，可支撑LTD与LTP的不同机制。",
    "source": "人卫《生理学》第10版 第十章 图10-10（PDF 第314页）",
    "tag": "教材原图",
    "width": 1696,
    "height": 1732
   }
  ]
 },
 "phy-cardiac-electrophysiology-ecg": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-cardiac-electrophysiology-ecg.jpg",
    "step": 1,
    "placement": "end",
    "alt": "心室肌细胞动作电位及多种离子流示意图，上方为0至4期动作电位曲线和200 ms标尺，下方依次为INa、ICa-L、INa-Ca、Ito、IKr、IKs、IK1电流，基线以下为内向电流、以上为外向电流。",
    "caption": "原书图4-9 心室肌细胞跨膜电位及其离子流示意图：上方是标注0至4期的动作电位，下方逐行画出INa、ICa-L、INa-Ca、Ito、IKr、IKs和IK1；图下说明基线以下为内向电流、基线以上为外向电流，IKr与IKs是IK的两种成分。各期电流可与钠内流、瞬时钾外流、L型钙内流和延迟整流钾外流形成的平台、复极及离子恢复一一对应，支撑第2步动作电位机制推导。",
    "source": "人卫《生理学》第10版 第四章 图4-9（PDF 第115页，书页第92页）",
    "tag": "教材原图",
    "width": 1053,
    "height": 1616
   },
   {
    "file": "assets/ptfigs/phy-cardiac-electrophysiology-ecg-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "各部位心肌细胞动作电位与体表心电图时期关系图，依次绘出窦房结、心房肌、房室结、浦肯野纤维、心室肌动作电位，底部心电图标出P、R、T波。",
    "caption": "原书图4-18 各部位心肌细胞动作电位与体表心电图的时期关系：自上而下显示窦房结、心房肌、房室结、浦肯野纤维和心室肌的动作电位，最下方心电图标出P、R、T等波段和200 ms标尺。心房肌去极化对应P波，心室肌去极化与QRS波群时间对应，心室复极形成T波，平台期则对应接近基线的ST段，支撑第3步把传导速度、电位时程和体表心电图波段整理成表。",
    "source": "人卫《生理学》第10版 第四章 图4-18（PDF 第127页，书页第104页）",
    "tag": "教材原图",
    "width": 1060,
    "height": 1795
   }
  ]
 },
 "phy-organ-circulation": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-organ-circulation.jpg",
    "step": 1,
    "placement": "end",
    "alt": "一个心动周期中左右冠状动脉血流变化图，三行分别为主动脉血压、左冠脉血流和右冠脉血流，竖虚线标出等容收缩期和等容舒张期，左冠脉血流在收缩期降至低谷、舒张早期升高。",
    "caption": "原书图4-33 一个心动周期中左、右冠状动脉血流变化情况：三行曲线依次为主动脉血压、左冠状动脉血流和右冠状动脉血流，横轴为时间，竖虚线划分舒张期、等容收缩期、收缩期、等容舒张期和舒张期。左冠脉血流在等容收缩期明显下降甚至接近零，进入舒张期后迅速升高并在舒张早期达峰，右冠脉收缩期血流下降幅度较小，可直接支持第2步关于心肌压迫冠脉、左室灌注主要集中在舒张期以及心率加快缩短灌注时间的推导。",
    "source": "人卫《生理学》第10版 第四章 图4-33（PDF 第153页，书页第130页）",
    "tag": "教材原图",
    "width": 1000,
    "height": 1236
   }
  ]
 },
 "phy-respiratory-regulation": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-respiratory-regulation.jpg",
    "step": 1,
    "placement": "end",
    "alt": "颈动脉体和主动脉体位置、颈动脉体组织结构，以及低氧、高CO2和H+刺激Ⅰ型细胞释放递质的过程。",
    "caption": "原书图5-20 外周化学感受器的位置、颈动脉体组织结构和Ⅰ型细胞对化学因素刺激作出的反应：A部分显示颈动脉体、主动脉体与延髓、舌咽神经和迷走神经的联系，B部分显示Ⅰ型细胞、Ⅱ型细胞和传入纤维，C部分显示PO2降低、H+和PCO2升高时钾通道、钙通道、ATP及乙酰胆碱释放过程。它直接支撑第1步中低氧、CO2和H+经外周感受器兴奋呼吸的反射通路。",
    "source": "人卫《生理学》第10版 第五章 图5-20（PDF 第182页）",
    "tag": "教材原图",
    "width": 1808,
    "height": 2196
   },
   {
    "file": "assets/ptfigs/phy-respiratory-regulation-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "延髓腹外侧中枢化学感受区位置，以及CO2经碳酸生成H+刺激化学敏感区和呼吸有关核团的机制。",
    "caption": "原书图5-21 中枢化学感受器示意：A部分在延髓腹外侧标出头区、中区、尾区及相关脑神经，B部分显示CO2与水生成H2CO3，再解离为H+和HCO3-，H+作用于化学敏感区并联系呼吸有关核团。它支撑第2步中CO2透过血脑屏障、由脑脊液H+刺激中枢感受器，而血液H+不易直接入脑的结构与化学机制。",
    "source": "人卫《生理学》第10版 第五章 图5-21（PDF 第183页）",
    "tag": "教材原图",
    "width": 1356,
    "height": 964
   }
  ]
 },
 "phy-urination-reflex": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-urination-reflex.jpg",
    "step": 1,
    "placement": "end",
    "alt": "排尿反射过程流程图，从膀胱充盈、膀胱壁感受器、盆神经传入、骶髓初级中枢到逼尿肌和括约肌，并有大脑皮层、脑干及正反馈回路。",
    "caption": "原书图8-20以流程框展示膀胱充盈至一定容量后膀胱壁感受器兴奋，冲动经盆神经传入骶髓初级排尿中枢，并上传脑干和大脑皮层；盆神经传出增多使逼尿肌收缩、尿道内括约肌舒张，阴部神经冲动减少使尿道外括约肌舒张，尿液进入后尿道后刺激尿道壁感受器，再沿传入通路加强反射，形成正反馈。该图支撑机制推导步的完整反射弧、高级中枢调控和越排越强的反馈过程。需注意该流程框把触发条件标注为尿量400～500 mL、内压增至15 cmH2O以上，而同章第262页正文写的是膀胱内压超过10 cmH2O，两处数值略有出入，理解阈值时以正文表述为准。",
    "source": "人卫《生理学》第10版 第八章 图8-20（PDF 第263页）",
    "tag": "教材原图",
    "width": 1632,
    "height": 1056
   },
   {
    "file": "assets/ptfigs/phy-urination-reflex-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "膀胱和尿道神经支配示意图，含人体轮廓、膀胱、尿道、脊髓节段L1至S4，以及交感、副交感和运动神经三种线型图例。",
    "caption": "原书图8-19以膀胱、尿道和脊髓节段为主体，用实线、虚线和点线区分交感神经、副交感神经和运动神经，标出膀胱逼尿肌、尿道内括约肌和尿道外括约肌，并显示神经从腰段、骶段脊髓发出及进入膀胱的走行。该图可配合结构数值步中盆神经、腹下神经和阴部神经的来源、纤维性质、受体作用与储尿、排尿分工，也便于对照脊髓休克、盆神经损伤和阴部神经意识控制等损伤定位。",
    "source": "人卫《生理学》第10版 第八章 图8-19（PDF 第262页）",
    "tag": "教材原图",
    "width": 1444,
    "height": 1144
   }
  ]
 },
 "phy-vestibular-balance": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-vestibular-balance.jpg",
    "step": 1,
    "placement": "end",
    "alt": "前庭毛细胞三态示意图，标出静纤毛、动纤毛、-80mV、-60mV、-120mV以及静息、频率增高和频率降低时的神经冲动。",
    "caption": "原书图9-32 前庭器官中毛细胞顶部纤毛受力情况与电位变化关系示意图：三栏依次呈现静息、静纤毛倒向动纤毛和反向偏转时的膜电位、放电频率变化，可直接理解纤毛方向如何决定兴奋或抑制。",
    "source": "人卫《生理学》第10版 第九章 图9-32（PDF 第296页）",
    "tag": "教材原图",
    "width": 1336,
    "height": 920
   },
   {
    "file": "assets/ptfigs/phy-vestibular-balance-2.jpg",
    "step": 4,
    "placement": "end",
    "alt": "眼震颤示意图，比较头前倾30度左旋开始和突然停止时内淋巴移动、壶腹嵴刺激及眼外肌慢相、快相方向。",
    "caption": "原书图9-34 眼震颤示意图：A为头前倾30度且旋转开始时的眼震方向，B为旋转突然停止时的眼震方向；上方显示内淋巴移动与壶腹嵴毛细胞受刺激部位，下方显示眼外肌收缩、慢相和快相移动，可用于区分前庭驱动的慢相与中枢矫正的快相。",
    "source": "人卫《生理学》第10版 第九章 图9-34（PDF 第299页）",
    "tag": "教材原图",
    "width": 1528,
    "height": 1232
   }
  ]
 },
 "phy-calcium-phosphate-parathyroid": {
  "figs": [
   {
    "file": "assets/ptfigs/phy-calcium-phosphate-parathyroid.jpg",
    "step": 1,
    "placement": "end",
    "alt": "血钙降低时甲状旁腺分泌PTH，经骨吸收、肾钙重吸收、1,25-二羟维生素D3和肠钙吸收使血钙升高；血钙升高时甲状腺C细胞分泌降钙素，经骨沉积和尿钙排泄使血钙降低。",
    "caption": "原书图11-19 血钙稳态的调节：血钙降低时，甲状旁腺PTH升高，通过骨钙释放、肾钙重吸收、1,25-(OH)2-D3生成和肠钙吸收使血钙回升；血钙升高时，甲状腺C细胞降钙素升高，促进骨钙沉积并增加尿钙排泄，使血钙下降；中央标出该书血钙稳态为9.0～10.3 mg/dL。",
    "source": "人卫《生理学》第10版 第十一章 内分泌 图11-19（PDF第390页）",
    "tag": "教材原图",
    "width": 936,
    "height": 1280
   },
   {
    "file": "assets/ptfigs/phy-calcium-phosphate-parathyroid-2.jpg",
    "step": 2,
    "placement": "end",
    "alt": "维生素D3由皮肤合成或食物摄入，经肝脏25-羟化酶和肾脏1α-羟化酶依次生成25-(OH)-D3和1,25-(OH)2-D3；活性产物促进小肠钙磷吸收、骨钙磷入血及肾钙磷重吸收。",
    "caption": "原书图11-18 维生素D3的结构、活化过程及主要作用：皮肤中的7-脱氢胆固醇经紫外线形成维生素D3，再依次在肝和肾经25-羟化酶、1α-羟化酶生成25-(OH)-D3和1,25-(OH)2-D3；右侧列出小肠钙磷吸收、骨吸收与骨形成、与PTH协同的肾小管重吸收等效应，可支撑第3步的活化路径和钙磷方向比较。",
    "source": "人卫《生理学》第10版 第十一章 内分泌 图11-18（PDF第389页）",
    "tag": "教材原图",
    "width": 1624,
    "height": 1660
   }
  ]
 }
};
  for (var k in A) if (Object.prototype.hasOwnProperty.call(A, k)) window.PT_FIGS[k] = A[k];
})();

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
