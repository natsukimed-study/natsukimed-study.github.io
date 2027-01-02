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
/* 诊断学·知识点绑定修复 v1
   背景：第五章原只有 17 个知识点，缺少心音、额外心音、心脏杂音、血管/血压、胸壁乳房及
   常见疾病综合鉴别等独立知识点，题库按标题二字词重叠自动绑定导致第一心音减弱等题被
   错绑到「胸部体表标志与分区」等无关知识点。
   本补丁：①新增 chest-18~23 六个胸部知识点，并把第五章 217 题全部按主题重新绑定；
   ②新增 lab-fluid-16「阴道分泌物与前列腺液检查」，收拢 5 道阴道分泌物/前列腺液题；
   ③同时修正其他章节经逐题核对确认的明显错绑（共 105 题）。只改 kpIds 与新增知识点，不改题目内容/答案/解析。 */
(function(){
  if (typeof DATA === "undefined" || !DATA.kp || !DATA.quiz) return;
  if (window.__diagChestBindFixV1) return;
  window.__diagChestBindFixV1 = 1;
  var KPS = [
  {
    "createdAt": "2026-12-31",
    "id": "kp-diagnostics-chest-18",
    "course": "diagnostics",
    "chapter": "第五章 胸部检查",
    "section": "第五章 胸部检查",
    "title": "心音听诊：S1、S2、心率与心音改变",
    "order": 18,
    "examLevel": "core",
    "oneLine": "第一心音标志心室收缩开始、第二心音标志心室舒张开始；S1 心尖最响，S2 心底部最响，增强与减弱各有明确病因。",
    "content": "<p class=\"sub\">S1 与 S2：形成、标志与最响部位</p><ul>\n<li><b>第一心音（S1）</b>：房室瓣（二尖瓣、三尖瓣）关闭，心室肌收缩、血流冲击室壁产生。标志<b>心室收缩开始</b>。音调较低、强度较响、历时较长（约 0.10~0.12 s），在<b>心尖部</b>最清楚。</li>\n<li><b>第二心音（S2）</b>：半月瓣（主动脉瓣、肺动脉瓣）关闭产生。标志<b>心室舒张开始</b>。音调较高、强度较弱、历时较短（约 0.08~0.10 s），在<b>心底部</b>最清楚；其中 A2 在主动脉瓣区、P2 在肺动脉瓣区最清楚。</li>\n<li>心尖部听诊以 <b>S1</b> 计数心率；正常成人安静时心率 <b>60~100 次/分</b>，女性稍快、老年人较慢、儿童较快，婴幼儿 &gt;150 次/分称心动过速。</li>\n</ul><p class=\"sub\">第一心音增强与减弱</p><ul>\n<li><b>S1 增强</b>：二尖瓣狭窄（瓣叶弹性尚好时，左室充盈减少、瓣叶关闭幅度大而迅速）、甲状腺功能亢进、高热、贫血等高动力循环状态；完全性房室传导阻滞时可闻及<b>大炮音</b>（心房收缩恰落在心室收缩前）。</li>\n<li><b>S1 减弱</b>：心肌炎、心肌病、心肌梗死、二尖瓣关闭不全、主动脉瓣关闭不全、PR 间期延长、左心衰竭等。二尖瓣狭窄一般不出现 S1 减弱（瓣膜钙化僵硬时除外）。</li>\n<li><b>S1 强弱不等</b>：心房颤动；完全性房室传导阻滞房室分离时可见大炮音。</li>\n</ul><p class=\"sub\">第二心音增强与减弱</p><ul>\n<li><b>主动脉瓣区 S2 增强</b>：高血压、主动脉硬化、主动脉瘤等体循环阻力增高或主动脉压力增高。</li>\n<li><b>肺动脉瓣区 S2 增强</b>：肺动脉高压，常见于二尖瓣狭窄、左心衰竭、房间隔缺损、室间隔缺损、肺源性心脏病等。</li>\n<li><b>肺动脉瓣区 S2 减弱</b>：肺动脉瓣狭窄等。</li>\n</ul><p class=\"sub\">心肌受损的节律信号</p><ul>\n<li><b>钟摆律</b>：S1 减弱、S2 减弱，二者音响接近，心率快时似钟摆摆动；<b>胎心律</b>：心率 &gt;120 次/分并伴钟摆律；<b>单音律</b>：S1、S2 难以区分，听诊似一个心音。均提示心肌严重受损，属心肌急救信号。</li>\n<li>单纯“S1 存在”是正常心音，不属于异常急救信号。</li>\n</ul><p class=\"key\">S1 在房室瓣关闭时出现、心尖最响，标志收缩开始；S2 在半月瓣关闭时出现、心底部最响，标志舒张开始。记住这组对照，心音增强减弱的题目就能落到具体病变上。</p>",
    "tables": "<table class=\"tbl\"><thead><tr><th>心音</th><th>形成机制</th><th>标志</th><th>听诊特点</th><th>最响部位</th></tr></thead><tbody>\n<tr><td>第一心音 S1</td><td>二尖瓣、三尖瓣关闭，心室收缩</td><td>心室收缩开始</td><td>音调低、强度响、历时长（0.10~0.12 s）</td><td>心尖部</td></tr>\n<tr><td>第二心音 S2</td><td>主动脉瓣、肺动脉瓣关闭</td><td>心室舒张开始</td><td>音调高、强度弱、历时短（0.08~0.10 s）</td><td>心底部</td></tr>\n</tbody></table>\n<table class=\"tbl\"><thead><tr><th>S1 改变</th><th>常见原因</th></tr></thead><tbody>\n<tr><td>S1 增强</td><td>二尖瓣狭窄、甲亢、高热、贫血、完全性房室传导阻滞（大炮音）</td></tr>\n<tr><td>S1 减弱</td><td>心肌炎、心肌病、心肌梗死、二尖瓣关闭不全、主动脉瓣关闭不全、PR 间期延长、左心衰</td></tr>\n</tbody></table>",
    "pitfalls": [
      "⚠️ 把 S1、S2 的标志时相记反：S1 标志收缩开始，S2 标志舒张开始",
      "⚠️ 误以为二尖瓣狭窄 S1 减弱：瓣叶弹性尚好时 S1 增强，瓣膜钙化僵硬才减弱",
      "⚠️ 把所有心率快都当作心动过速：婴幼儿 &gt;150 次/分才称心动过速",
      "⚠️ 把“S1 存在”当作异常心肌信号：钟摆律、胎心律、单音律才是心肌受损信号"
    ],
    "clinical": [
      "正常成人静息心率 60~100 次/分；心率 &lt;60 为心动过缓，&gt;100 为心动过速。",
      "心尖部听到 S1 增强伴舒张期隆隆样杂音，优先考虑二尖瓣狭窄。",
      "老年人新发心率增快伴乏力，应查血常规与甲状腺功能，勿只归于“心脏问题”。"
    ],
    "mnemonic": "心尖 S1、心底 S2；二狭甲亢大炮音，心炎心梗二闭主闭 S1 弱",
    "source": "诊断学（第10版）第三篇 体格检查 第五章 胸部检查",
    "rawAnchor": "",
    "figs": [],
    "rewrittenAt": "2026-12-31"
  },
  {
    "createdAt": "2026-12-31",
    "id": "kp-diagnostics-chest-19",
    "course": "diagnostics",
    "chapter": "第五章 胸部检查",
    "section": "第五章 胸部检查",
    "title": "额外心音与心音分裂",
    "order": 19,
    "examLevel": "core",
    "oneLine": "S2 分裂看固定/反常，S3 奔马律提示容量负荷过重，S4 提示心室顺应性下降；开瓣音与喀喇音各有指向。",
    "content": "<p class=\"sub\">S2 分裂的四种类型</p><ul>\n<li><b>生理性分裂</b>：健康青少年深吸气时，右心回心血量增加、肺动脉瓣关闭延迟，出现 A2 与 P2 分裂，呼气时消失。</li>\n<li><b>通常分裂</b>：右心室排血时间延长、肺动脉瓣关闭延迟，见于房间隔缺损、肺动脉瓣狭窄、右心衰竭、二尖瓣狭窄等。</li>\n<li><b>固定分裂</b>：不受呼吸影响，吸呼气均分裂，典型见于<b>房间隔缺损</b>。</li>\n<li><b>反常分裂（逆分裂）</b>：主动脉瓣关闭延迟，P2 在 A2 之前，吸气时分裂变窄或消失，见于完全性左束支传导阻滞、主动脉瓣狭窄、肥厚型心肌病等。</li>\n</ul><p class=\"sub\">舒张期额外心音：S3、S4 与奔马律</p><ul>\n<li><b>第三心音（S3）</b>：舒张早期心室快速充盈血流冲击室壁产生。儿童、青少年多为<b>生理性</b>；病理性见于心室扩大、心力衰竭、二尖瓣关闭不全、室间隔缺损、动脉导管未闭等高流量状态。</li>\n<li><b>舒张早期奔马律</b>：S3 与心动过速、S1、S2 共同构成，又称<b>室性奔马律</b>，反映心室舒张期<b>容量负荷过重</b>，左室奔马律在心尖部或其内侧最清楚，常见于心力衰竭、急性心肌梗死、重症心肌炎。</li>\n<li><b>第四心音（S4）</b>：舒张晚期心房收缩冲击顺应性下降的心室壁产生。见于高血压性心脏病、肥厚型心肌病、主动脉瓣狭窄、冠心病心力衰竭等；<b>心房颤动时无有效心房收缩，不出现 S4</b>。</li>\n<li><b>房性奔马律</b>＝S4 与心动过速、S1、S2 构成，与舒张早期奔马律（室性奔马律）相区别。</li>\n</ul><p class=\"sub\">收缩期额外心音与医源性额外心音</p><ul>\n<li><b>开瓣音</b>：二尖瓣狭窄、瓣叶弹性尚好时出现，在舒张早期、胸骨左缘第 3~4 肋间或心尖内侧最清楚，音调高而清脆，提示瓣膜活动度较好。</li>\n<li><b>收缩中晚期喀喇音</b>：二尖瓣脱垂的典型体征，在心尖部最清楚；急性心肌梗死后出现应警惕乳头肌功能不全并发二尖瓣脱垂。</li>\n<li><b>医源性额外心音</b>：人工瓣膜置换术后的开瓣音/关闭音、人工起搏器安置后的起搏音、膈肌音等。二尖瓣开瓣音属于病理性额外心音，<b>不属于医源性</b>。</li>\n<li><b>大炮音</b>：完全性房室传导阻滞时 S1 显著增强的一种表现，属于 S1 强度改变。</li>\n</ul><p class=\"sub\">心肌受损相关节律</p><ul>\n<li>奔马律、钟摆律、胎心律、单音律均提示心肌严重受损或心功能不全；喀喇音主要提示二尖瓣脱垂，不属于心肌受损的节律信号。</li>\n</ul><p class=\"key\">额外心音先按“舒张早期还是舒张晚期”定位：舒张早期=S3/奔马律（容量负荷），舒张晚期=S4（顺应性下降）；再看收缩期喀喇音（二尖瓣脱垂）与开瓣音（二尖瓣狭窄、瓣叶弹性好）。</p>",
    "tables": "<table class=\"tbl\"><thead><tr><th>额外心音/分裂</th><th>时相</th><th>机制</th><th>典型临床意义</th></tr></thead><tbody>\n<tr><td>生理性 S2 分裂</td><td>收缩末期/舒张开始</td><td>吸气时 P2 延迟</td><td>健康青少年</td></tr>\n<tr><td>固定分裂</td><td>收缩末期/舒张开始</td><td>右心容量负荷固定增加</td><td>房间隔缺损</td></tr>\n<tr><td>反常（逆）分裂</td><td>收缩末期/舒张开始</td><td>A2 延迟</td><td>完全性左束支传导阻滞、主动脉瓣狭窄、肥厚型心肌病</td></tr>\n<tr><td>S3 / 舒张早期奔马律</td><td>舒张早期</td><td>心室快速充盈冲击室壁</td><td>青少年生理性；心衰、心梗、重症心肌炎</td></tr>\n<tr><td>S4 / 房性奔马律</td><td>舒张晚期</td><td>心房收缩冲击顺应性下降的心室</td><td>高血压性心脏病、肥厚型心肌病、主动脉瓣狭窄；房颤时消失</td></tr>\n<tr><td>开瓣音</td><td>舒张早期</td><td>二尖瓣瓣叶开放突然受阻</td><td>二尖瓣狭窄、瓣叶弹性尚好</td></tr>\n<tr><td>收缩中晚期喀喇音</td><td>收缩中晚期</td><td>二尖瓣瓣叶脱入左房</td><td>二尖瓣脱垂</td></tr>\n</tbody></table>",
    "pitfalls": [
      "⚠️ 把舒张早期奔马律说成房性奔马律：舒张早期奔马律是室性奔马律，房性奔马律对应 S4",
      "⚠️ 认为心房颤动可以听到 S4：房颤无有效心房收缩，S4 消失",
      "⚠️ 把二尖瓣开瓣音归为医源性额外心音：人工瓣膜音、起搏器音、膈肌音才是医源性",
      "⚠️ 把 V1 导联 QRS 增宽都当作 S2 逆分裂原因：逆分裂典型见于左束支传导阻滞、主动脉瓣狭窄、肥厚型心肌病"
    ],
    "clinical": [
      "青少年听到第三心音多属生理性，无心脏扩大及心衰证据时不必过度检查。",
      "心尖部收缩中晚期喀喇音伴收缩晚期杂音，考虑二尖瓣脱垂。",
      "急性心梗后新出现奔马律或心尖部喀喇音，提示心功能不全/乳头肌功能不全，需紧急评估。"
    ],
    "mnemonic": "早期 S3 容量重，晚期 S4 顺应差；固定房缺逆分裂，开瓣二狭喀脱垂",
    "source": "诊断学（第10版）第三篇 体格检查 第五章 胸部检查",
    "rawAnchor": "",
    "figs": [],
    "rewrittenAt": "2026-12-31"
  },
  {
    "createdAt": "2026-12-31",
    "id": "kp-diagnostics-chest-20",
    "course": "diagnostics",
    "chapter": "第五章 胸部检查",
    "section": "第五章 胸部检查",
    "title": "心脏杂音：机制、听诊要素与瓣膜病杂音",
    "order": 20,
    "examLevel": "core",
    "oneLine": "杂音由湍流产生，按最响部位、时期、性质、传导、强度及体位呼吸影响听诊；二狭“隆隆样”、二闭“吹风样”、主狭“喷射性”、主闭“叹气样”、PDA“机器样”。",
    "content": "<p class=\"sub\">杂音是怎样产生的</p><ul>\n<li>正常血流为层流，无声；当血流加速或流道异常形成<b>湍流</b>，冲击心室壁、瓣膜或血管壁产生振动，即形成杂音。</li>\n<li>常见机制：<b>血流加速</b>（甲亢、贫血、高热、剧烈运动）、<b>瓣膜口狭窄</b>（二尖瓣狭窄、主动脉瓣狭窄、肺动脉瓣狭窄）、<b>瓣膜关闭不全</b>（反流）、<b>异常通道</b>（室间隔缺损、动脉导管未闭、动静脉瘘）、<b>心腔内漂浮物</b>（赘生物、断裂腱索）、<b>血管腔扩大或狭窄、血管瘤</b>。</li>\n<li>杂音有生理性与病理性两类；<b>杂音的响度与病变严重程度不成正比</b>（如极重度狭窄或心功能衰竭时杂音反而减弱）。</li>\n<li>震颤机制与杂音相同：<b>触及震颤提示器质性心血管病</b>；有震颤多可听到杂音，但听到杂音不一定有震颤，所以“有杂音必有震颤/反之亦然”均错误。</li>\n</ul><p class=\"sub\">杂音听诊六要素</p><ul>\n<li><b>最响部位</b>、<b>时期</b>（收缩期、舒张期、连续性）、<b>性质</b>（吹风样、隆隆样、叹气样、机器样、喷射性、乐音样）、<b>传导方向</b>、<b>强度</b>（Levine 1~6 级）及<b>强度变化规律</b>（递增型、递减型、一贯型等）。</li>\n<li>听诊还要记录<b>体位与呼吸、动作对杂音的影响</b>：左侧卧位使二尖瓣狭窄杂音更清楚；坐位前倾、深呼气末使主动脉瓣关闭不全杂音更清楚；深吸气使右心（三尖瓣、肺动脉瓣）杂音增强，深呼气使左心（二尖瓣、主动脉瓣）杂音增强；Valsalva 动作使肥厚型梗阻性心肌病杂音增强，使多数左心杂音减弱。</li>\n</ul><p class=\"sub\">各瓣膜病及常见先心病杂音</p><ul>\n<li><b>二尖瓣狭窄</b>：心尖部舒张中晚期低调<b>隆隆样</b>杂音，局限不传导，左侧卧位更清楚；常伴 S1 亢进、开瓣音、舒张期震颤，心界呈梨形（左心房及肺动脉段扩大）。肺淤血可引起咯血，早期大咯血多因支气管静脉破裂；可并发房颤。</li>\n<li><b>二尖瓣关闭不全</b>：心尖部全收缩期<b>吹风样</b>杂音，向左腋下及左肩胛下传导；可伴 S1 减弱、S3、心尖搏动向左下移位。</li>\n<li><b>主动脉瓣狭窄</b>：胸骨右缘第 2 肋间（或左缘第 3 肋间）收缩期<b>喷射性、粗糙</b>杂音，向颈部传导；常伴收缩期震颤、P2 减弱、迟脉、抬举性心尖搏动、S2 反常分裂。</li>\n<li><b>主动脉瓣关闭不全</b>：主动脉瓣第二听诊区（胸骨左缘第 3 肋间 Erb 区）及胸骨右缘第 2 肋间舒张期<b>叹气样、递减型</b>杂音，坐位前倾、深呼气末更清楚，向心尖传导；可闻及 <b>Austin-Flint 杂音</b>（反流血液使二尖瓣前叶抬起，形成相对性二尖瓣狭窄的舒张期隆隆样杂音，不是器质性二狭）。舒张压降低、脉压增大 → 水冲脉、毛细血管搏动征、枪击音、Duroziez 双重杂音、点头运动，心界呈靴形，心尖搏动向左下移位、抬举样。</li>\n<li><b>肺动脉瓣狭窄</b>：胸骨左缘第 2 肋间收缩期喷射性杂音，P2 减弱，深吸气增强；<b>Graham Steell 杂音</b>：肺动脉高压致相对性肺动脉瓣关闭不全，在胸骨左缘第 2 肋间闻及舒张期吹风样或叹气样杂音，吸气及平卧位增强、柔和局限。</li>\n<li><b>三尖瓣狭窄/关闭不全</b>：胸骨左下缘杂音，深吸气增强（Carvallo 征）。</li>\n<li><b>室间隔缺损</b>：胸骨左缘第 3~4 肋间全收缩期粗糙吹风样杂音，伴震颤；下蹲、握拳使杂音增强。</li>\n<li><b>动脉导管未闭</b>：胸骨左缘第 2 肋间及附近<b>连续性机器样</b>杂音，伴震颤。</li>\n<li><b>肥厚型梗阻性心肌病</b>：胸骨左缘第 3~4 肋间收缩期粗糙喷射性杂音，肋下缘可伴震颤；<b>Valsalva 动作、立位、含服硝酸甘油使杂音增强，下蹲、握拳使杂音减弱</b>。</li>\n</ul><p class=\"sub\">震颤的常见疾病</p><ul>\n<li>收缩期震颤：主动脉瓣狭窄、室间隔缺损、肺动脉瓣狭窄、二尖瓣/三尖瓣重度关闭不全；舒张期震颤：二尖瓣狭窄、三尖瓣狭窄；连续性震颤：动脉导管未闭。轻度瓣膜关闭不全通常无震颤。</li>\n</ul><p class=\"key\">记杂音先定“时机＋部位＋性质”：心尖舒张期隆隆样=二狭，心尖收缩期吹风样=二闭，胸骨右缘第 2 肋间收缩期喷射性=主狭，Erb 区舒张期叹气样=主闭，胸骨左缘第 2 肋间连续性机器样=PDA。</p>",
    "tables": "<table class=\"tbl\"><thead><tr><th>疾病</th><th>最响部位</th><th>时期/性质</th><th>传导/震颤</th><th>伴随体征</th></tr></thead><tbody>\n<tr><td>二尖瓣狭窄</td><td>心尖部</td><td>舒张中晚期隆隆样</td><td>局限；可伴舒张期震颤</td><td>S1 亢进、开瓣音、梨形心、房颤</td></tr>\n<tr><td>二尖瓣关闭不全</td><td>心尖部</td><td>全收缩期吹风样</td><td>向左腋下/左肩胛下传导</td><td>S1 减弱、S3、心尖左下移</td></tr>\n<tr><td>主动脉瓣狭窄</td><td>胸骨右缘第 2 肋间</td><td>收缩期喷射性、粗糙</td><td>向颈部传导；收缩期震颤</td><td>P2 减弱、迟脉、抬举性心尖搏动</td></tr>\n<tr><td>主动脉瓣关闭不全</td><td>Erb 区（左缘第 3 肋间）</td><td>舒张期叹气样、递减型</td><td>向心尖传导；无震颤</td><td>水冲脉、脉压大、Austin-Flint、靴形心</td></tr>\n<tr><td>肺动脉瓣狭窄</td><td>胸骨左缘第 2 肋间</td><td>收缩期喷射性</td><td>可伴震颤</td><td>P2 减弱、深吸气增强</td></tr>\n<tr><td>室间隔缺损</td><td>胸骨左缘第 3~4 肋间</td><td>全收缩期粗糙吹风样</td><td>伴震颤；下蹲/握拳增强</td><td>可致肺动脉高压</td></tr>\n<tr><td>动脉导管未闭</td><td>胸骨左缘第 2 肋间</td><td>连续性机器样</td><td>伴震颤</td><td>脉压增大、周围血管征</td></tr>\n<tr><td>肥厚型梗阻性心肌病</td><td>胸骨左缘第 3~4 肋间</td><td>收缩期粗糙喷射性</td><td>Valsalva 增强、下蹲减弱</td><td>S4、可伴晕厥</td></tr>\n</tbody></table>",
    "pitfalls": [
      "⚠️ 认为杂音越响病变越重：重度狭窄或心衰时杂音反而可减弱",
      "⚠️ 把 Austin-Flint 杂音当作器质性二尖瓣狭窄：它是主动脉瓣关闭不全引起的相对性二狭杂音",
      "⚠️ 混淆 Graham Steell 杂音位置：在胸骨左缘第 2 肋间，不在胸骨右缘",
      "⚠️ 把肥厚型梗阻性心肌病的动作影响记反：Valsalva 增强，下蹲减弱",
      "⚠️ 只记杂音性质不记传导与体位：二闭向左腋下、主狭向颈部、主闭坐位前倾更清楚"
    ],
    "clinical": [
      "二尖瓣狭窄心尖部隆隆样杂音伴 S1 亢进，提示瓣叶弹性尚好；若 S1 减弱需警惕瓣膜钙化。",
      "主动脉瓣关闭不全患者出现水冲脉、点头运动与 Austin-Flint 杂音，提示脉压明显增大。",
      "胸骨左缘第 3~4 肋间收缩期杂音，Valsalva 动作增强、下蹲减弱，优先考虑肥厚型梗阻性心肌病。"
    ],
    "mnemonic": "二狭隆隆心尖响，二闭吹风腋下传；主狭喷射向右二，主闭叹气 Erb 区；PDA 机器连续响，Valsalva 增 HOCM",
    "source": "诊断学（第10版）第三篇 体格检查 第五章 胸部检查",
    "rawAnchor": "",
    "figs": [],
    "rewrittenAt": "2026-12-31"
  },
  {
    "createdAt": "2026-12-31",
    "id": "kp-diagnostics-chest-21",
    "course": "diagnostics",
    "chapter": "第五章 胸部检查",
    "section": "第五章 胸部检查",
    "title": "血管检查：脉搏、血压与周围血管征",
    "order": 21,
    "examLevel": "core",
    "oneLine": "脉搏看速率、节律、强弱与波形；血压测右上肢与心脏同高，下肢高于上肢 20~40 mmHg；水冲脉、奇脉、交替脉、迟脉各有代表病。",
    "content": "<p class=\"sub\">脉搏的检查与正常范围</p><ul>\n<li>触诊桡动脉，观察脉搏的<b>速率、节律、强弱、波形</b>，必要时双侧对比。</li>\n<li>正常成人安静时脉率 <b>60~100 次/分</b>；女性稍快、老年人较慢、儿童较快；情绪激动、餐后、运动后增快。</li>\n<li><b>脉短绌</b>：房颤时部分心室收缩过弱不能将血流射入外周，导致脉率少于心率；脉率与心率不一致还可见于频发期前收缩。</li>\n</ul><p class=\"sub\">异常脉搏及临床意义</p><ul>\n<li><b>水冲脉</b>：脉搏骤起骤落、急促有力，因脉压增大，见于主动脉瓣关闭不全、动脉导管未闭、动静脉瘘、甲状腺功能亢进、严重贫血。</li>\n<li><b>奇脉</b>：平静吸气时脉搏明显减弱甚至消失，见于心包积液、缩窄性心包炎、严重哮喘/肺气肿等。</li>\n<li><b>交替脉</b>：节律正常而强弱交替，提示左心室收缩力交替减弱，见于左心衰竭、急性心肌梗死、高血压性心脏病。</li>\n<li><b>重搏脉</b>：脉搏下降后又出现一次较弱搏动，见于伤寒、长期发热等外周阻力降低状态。</li>\n<li><b>迟脉</b>：脉搏升支缓慢、峰值延迟，见于主动脉瓣狭窄；<b>细弱脉</b>见于休克、心力衰竭；<b>脉搏消失</b>可见于多发性大动脉炎、动脉栓塞。</li>\n</ul><p class=\"sub\">血压测量方法与血压分级</p><ul>\n<li>测量前安静休息 5 分钟以上；被测上肢裸露、外展，与<b>心脏同一水平</b>；袖带下缘距肘窝横纹 <b>2~3 cm</b>，松紧以能插入一指为宜；听诊器胸件置于肘窝肱动脉搏动处，<b>不能塞在袖带下方</b>；充气前汞柱应位于 0 点。</li>\n<li>正常成人血压 &lt;120/80 mmHg；正常高值 120~139/80~89 mmHg；<b>1 级高血压</b> 140~159/90~99 mmHg；<b>2 级</b> 160~179/100~109 mmHg；<b>3 级</b> ≥180/110 mmHg。收缩压与舒张压分属不同级别时，以较高级别为准。</li>\n<li>正常下肢血压比上肢高 <b>20~40 mmHg</b>；下肢血压低于上肢见于主动脉缩窄、胸腹主动脉型大动脉炎等。</li>\n</ul><p class=\"sub\">周围血管征</p><ul>\n<li>包括：<b>水冲脉</b>、<b>毛细血管搏动征</b>（轻压指甲末端观察甲床红白交替搏动）、<b>枪击音</b>（听诊器置于股动脉处闻及“嗒—嗒”音）、<b>Duroziez 双重杂音</b>（股动脉处听到收缩期与舒张期双重吹风样杂音）、<b>点头运动</b>（De Musset 征，与颈动脉搏动一致的节律性点头）。</li>\n<li>常见于脉压增大的疾病：主动脉瓣关闭不全、动脉导管未闭、动静脉瘘、甲状腺功能亢进、严重贫血。奇脉不属于周围血管征。</li>\n</ul><p class=\"key\">脉搏异常先问“是什么病”：水冲脉=主闭/PDA/甲亢，奇脉=心包积液，交替脉=左心衰/心梗，迟脉=主狭；血压读数按收缩压或舒张压中较高级别分级。</p>",
    "tables": "<table class=\"tbl\"><thead><tr><th>脉搏类型</th><th>特点</th><th>常见疾病</th></tr></thead><tbody>\n<tr><td>水冲脉</td><td>骤起骤落、急促有力，脉压增大</td><td>主动脉瓣关闭不全、PDA、动静脉瘘、甲亢、严重贫血</td></tr>\n<tr><td>奇脉</td><td>吸气时脉搏明显减弱或消失</td><td>心包积液、缩窄性心包炎、严重哮喘</td></tr>\n<tr><td>交替脉</td><td>节律正常、强弱交替</td><td>左心衰、急性心肌梗死、高血压性心脏病</td></tr>\n<tr><td>重搏脉</td><td>脉搏下降后再现一次较弱搏动</td><td>伤寒、长期发热</td></tr>\n<tr><td>迟脉</td><td>升支缓慢、峰值延迟</td><td>主动脉瓣狭窄</td></tr>\n<tr><td>脉搏消失</td><td>一侧或双侧脉搏触不到</td><td>多发性大动脉炎、动脉栓塞</td></tr>\n</tbody></table>\n<table class=\"tbl\"><thead><tr><th>血压分级</th><th>收缩压（mmHg）</th><th>舒张压（mmHg）</th></tr></thead><tbody>\n<tr><td>正常</td><td>&lt;120</td><td>和 &lt;80</td></tr>\n<tr><td>正常高值</td><td>120~139</td><td>和/或 80~89</td></tr>\n<tr><td>1 级高血压</td><td>140~159</td><td>和/或 90~99</td></tr>\n<tr><td>2 级高血压</td><td>160~179</td><td>和/或 100~109</td></tr>\n<tr><td>3 级高血压</td><td>≥180</td><td>和/或 ≥110</td></tr>\n</tbody></table>",
    "pitfalls": [
      "⚠️ 把奇脉归入周围血管征：周围血管征不包含奇脉，奇脉见于心包积液等",
      "⚠️ 测血压时将听诊器胸件塞入袖带下：应放在肘窝肱动脉搏动处",
      "⚠️ 忘记正常下肢血压高于上肢 20~40 mmHg",
      "⚠️ 将 145/89 mmHg 判为正常或 2 级高血压：收缩压达 1 级水平即判 1 级",
      "⚠️ 认为脉率一定等于心率：房颤时脉率可少于心率（脉短绌）"
    ],
    "clinical": [
      "主动脉瓣关闭不全患者出现水冲脉、枪击音、毛细血管搏动征，提示脉压增大。",
      "心包积液患者吸气时脉搏减弱（奇脉），同时伴颈静脉怒张、心音遥远，需警惕心脏压塞。",
      "一侧脉搏消失伴肢体缺血，应想到多发性大动脉炎或动脉栓塞。"
    ],
    "mnemonic": "水冲主闭甲亢贫，奇脉心包缩窄喘，交替左衰心梗见，迟脉主狭重搏寒",
    "source": "诊断学（第10版）第三篇 体格检查 第五章 胸部检查",
    "rawAnchor": "",
    "figs": [],
    "rewrittenAt": "2026-12-31"
  },
  {
    "createdAt": "2026-12-31",
    "id": "kp-diagnostics-chest-22",
    "course": "diagnostics",
    "chapter": "第五章 胸部检查",
    "section": "第五章 胸部检查",
    "title": "胸壁、乳房检查",
    "order": 22,
    "examLevel": "core",
    "oneLine": "胸壁看静脉、皮下气肿、压痛与肋间隙；乳房触诊从外上象限开始，橘皮样变与酒窝征警惕乳腺癌。",
    "content": "<p class=\"sub\">胸壁检查的四项重点</p><ul>\n<li><b>胸壁静脉</b>：观察有无曲张及血流方向。上腔静脉阻塞时，侧胸壁与腹壁静脉扩张，血流方向<b>自上而下</b>；下腔静脉阻塞时血流方向<b>自下而上</b>；门静脉高压时脐周静脉曲张呈“海蛇头”，血流由脐向四周放射。</li>\n<li><b>皮下气肿</b>：胸壁皮下组织有气体存留时，触诊有<b>捻发感或握雪感</b>，见于气胸、胸部外伤、气管切开或食管破裂等。</li>\n<li><b>胸壁压痛</b>：白血病可有胸骨压痛；肋软骨炎、肋骨骨折、肋间神经痛局部压痛明确。</li>\n<li><b>肋间隙</b>：肋间隙饱满或增宽见于气胸、大量胸腔积液、肺气肿；肋间隙凹陷或变窄见于肺不张、广泛胸膜增厚粘连。</li>\n<li>胸壁检查应着重：胸壁静脉、皮下气肿、胸壁压痛、肋间隙；<b>胸廓外形</b>属于胸廓检查，不列为胸壁检查重点。</li>\n</ul><p class=\"sub\">胸廓与胸壁的异常形态</p><ul>\n<li>单侧胸廓平坦或下陷：肺不张、肺纤维化、广泛胸膜增厚和粘连；单侧胸廓饱满：大量胸腔积液、气胸、胸壁或胸膜肿瘤。</li>\n<li>佝偻病胸常见：鸡胸、漏斗胸、肋骨串珠、肋膈沟（Harrison 沟）；扁平胸见于慢性消耗性疾病与瘦长体型；桶状胸见于肺气肿。</li>\n</ul><p class=\"sub\">乳房检查</p><ul>\n<li><b>视诊</b>：观察两侧大小、对称性，皮肤有无红肿、橘皮样变、酒窝征，乳头有无内陷、溢液或皲裂。</li>\n<li><b>触诊</b>：患者取坐位或仰卧位，手指并拢平放，由<b>外上象限开始</b>，按顺时针方向依次检查外下、内下、内上象限，最后检查乳头、乳晕及腋窝淋巴结；外上象限是乳腺癌的好发部位。</li>\n<li>乳房常见病变：急性乳腺炎（红肿热痛、发热）、乳腺癌（无痛性硬块、橘皮样变、酒窝征、乳头内陷、腋窝淋巴结肿大）、乳腺纤维腺瘤（青年女性、边界清楚、活动度好）、乳腺增生（与月经周期相关的胀痛结节）。先天性乳房发育异常不列为常见后天病变。</li>\n<li><b>乳腺皮肤橘皮样改变</b>：癌细胞阻塞皮下淋巴管致皮肤水肿，毛囊处凹陷形成橘皮样外观，提示<b>乳腺癌</b>。</li>\n</ul><p class=\"key\">胸壁静脉看血流方向定阻塞部位：上腔阻塞血流向下，下腔阻塞血流向上；乳房触诊从外上象限开始，橘皮样变首想乳腺癌。</p>",
    "tables": "<table class=\"tbl\"><thead><tr><th>检查项目</th><th>正常/异常</th><th>临床意义</th></tr></thead><tbody>\n<tr><td>胸壁静脉</td><td>扩张、血流自上而下</td><td>上腔静脉阻塞</td></tr>\n<tr><td>胸壁静脉</td><td>扩张、血流自下而上</td><td>下腔静脉阻塞</td></tr>\n<tr><td>胸壁静脉</td><td>脐周静脉曲张、血流向四周</td><td>门静脉高压</td></tr>\n<tr><td>皮下气肿</td><td>握雪感/捻发感</td><td>气胸、胸外伤、气管切开</td></tr>\n<tr><td>胸骨压痛</td><td>胸骨局部压痛</td><td>白血病、肋软骨炎、肋骨骨折</td></tr>\n<tr><td>乳房</td><td>橘皮样变、酒窝征、乳头内陷</td><td>乳腺癌</td></tr>\n<tr><td>乳房触诊</td><td>从外上象限开始</td><td>乳腺癌好发部位</td></tr>\n</tbody></table>",
    "pitfalls": [
      "⚠️ 把胸廓外形当作胸壁检查重点：胸壁重点为静脉、皮下气肿、压痛、肋间隙",
      "⚠️ 混淆上下腔静脉阻塞的血流方向：上腔阻塞向下，下腔阻塞向上",
      "⚠️ 乳房触诊从乳头或内上象限开始：应从外上象限开始",
      "⚠️ 把橘皮样变归为乳腺炎：橘皮样变提示乳腺癌皮下淋巴管阻塞"
    ],
    "clinical": [
      "上腔静脉阻塞患者可见侧胸壁及腹壁静脉扩张，血流自上而下，伴头面部水肿。",
      "突发胸痛气急伴胸壁握雪感，提示气胸合并皮下气肿。",
      "发现乳房无痛性硬结伴橘皮样变，应尽快行乳腺超声/钼靶及病理检查。"
    ],
    "mnemonic": "胸壁上腔向下流，下腔感染向上走；皮下气肿握雪感，乳房外上先触手",
    "source": "诊断学（第10版）第三篇 体格检查 第五章 胸部检查",
    "rawAnchor": "",
    "figs": [],
    "rewrittenAt": "2026-12-31"
  },
  {
    "createdAt": "2026-12-31",
    "id": "kp-diagnostics-chest-23",
    "course": "diagnostics",
    "chapter": "第五章 胸部检查",
    "section": "第五章 胸部检查",
    "title": "呼吸系统常见疾病与心源性哮喘的体征鉴别",
    "order": 23,
    "examLevel": "core",
    "oneLine": "大叶性肺炎=实变综合征，肺气肿=桶状胸+过清音，胸腔积液=叩浊+呼吸音减弱，气胸=鼓音+纵隔健侧，哮喘=弥漫哮鸣音；心源性哮喘有心脏病史与湿啰音。",
    "content": "<p class=\"sub\">肺实变：大叶性肺炎的“四联征”</p><ul>\n<li><b>视诊</b>：患侧呼吸运动减弱；<b>触诊</b>：语颤增强；<b>叩诊</b>：浊音或实音；<b>听诊</b>：异常支气管呼吸音、语音共振增强、湿啰音。气管多居中。</li>\n<li>典型临床：受凉后寒战、高热、咳嗽、咳<b>铁锈色痰</b>，多见于肺炎链球菌肺炎。肺梗死、肺脓肿、空洞型肺结核也可有实变/空洞相关体征，需结合伴随症状鉴别。</li>\n</ul><p class=\"sub\">慢性阻塞性肺气肿</p><ul>\n<li><b>视诊</b>：桶状胸，肋间隙增宽，呼吸运动减弱，呼气延长；<b>触诊</b>：语颤减弱；<b>叩诊</b>：过清音，肺下界下移、移动度减弱；<b>听诊</b>：肺泡呼吸音减弱、呼气延长，语音共振减弱；心尖搏动减弱。</li>\n</ul><p class=\"sub\">支气管哮喘与心源性哮喘</p><ul>\n<li><b>支气管哮喘</b>：发作性呼气性呼吸困难，双肺弥漫性哮鸣音（干啰音），呼气延长；严重时哮鸣音可消失（“寂静肺”），提示病情危重。</li>\n<li><b>心源性哮喘（急性左心衰竭）</b>：多有高血压、冠心病、瓣膜病等心脏病史；夜间阵发性呼吸困难、端坐呼吸、咳粉红色泡沫痰；双肺底湿啰音可伴哮鸣音，S1 低钝、可闻奔马律、P2 亢进；需与支气管哮喘鉴别（后者多青少年起病、过敏史、以呼气性哮鸣音为主、无湿啰音及奔马律）。</li>\n</ul><p class=\"sub\">胸腔积液</p><ul>\n<li><b>视诊</b>：患侧胸廓饱满、呼吸运动减弱；<b>触诊</b>：语颤减弱或消失；<b>叩诊</b>：浊音或实音，中等量积液不伴胸膜增厚粘连时可叩出 <b>Damoiseau 曲线</b>；<b>听诊</b>：呼吸音减弱或消失、语音共振减弱；积液上方肺组织受压膨胀不全时可闻及支气管呼吸音或异常支气管肺泡呼吸音。</li>\n<li>大量积液推移纵隔、心脏和气管向<b>健侧</b>；肺下界移动度减弱。</li>\n</ul><p class=\"sub\">气胸</p><ul>\n<li>突发胸痛、呼吸困难；<b>视诊</b>：患侧胸廓饱满、肋间隙增宽、呼吸运动减弱；<b>触诊</b>：语颤减弱或消失；<b>叩诊</b>：<b>鼓音</b>；<b>听诊</b>：呼吸音及语音共振减弱或消失；气管、心脏移向<b>健侧</b>。</li>\n<li>张力性气胸可合并皮下气肿，触诊有握雪感；外伤性气胸需与单纯胸壁损伤鉴别。</li>\n</ul><p class=\"sub\">肺不张、胸膜增厚与肺癌线索</p><ul>\n<li><b>肺不张</b>：患侧胸廓塌陷、肋间隙变窄，气管和纵隔移向<b>患侧</b>，语颤减弱，叩诊浊音，呼吸音减弱或消失。</li>\n<li><b>广泛胸膜增厚粘连</b>：患侧胸廓平坦或下陷、肋间隙变窄，语颤减弱，呼吸音减弱。</li>\n<li><b>支气管肺癌</b>：长期吸烟、刺激性干咳、痰中带血、局限性固定哮鸣音或一侧呼吸音消失；肺上沟癌可压迫颈交感神经及臂丛，出现肩臂疼痛、同侧Horner征、锁骨上淋巴结肿大；气道阻塞可致局限性肋间隙回缩。</li>\n</ul><p class=\"sub\">实变体征的伴随症状鉴别</p><ul>\n<li>肺实变伴寒战高热、铁锈色痰 → <b>大叶性肺炎</b>；伴咳大量脓臭痰 → <b>肺脓肿</b>；伴低热、盗汗、消瘦 → <b>肺结核</b>；伴突发胸痛、咯血、呼吸困难 → <b>肺梗死</b>；伴发热、关节肌肉痛需考虑风湿免疫病。</li>\n</ul><p class=\"key\">综合题先抓“叩诊音＋语颤/呼吸音＋纵隔位置”：实变浊音＋语颤增强，积液浊实音＋语颤减弱＋纵隔健侧，气胸鼓音＋语颤消失＋纵隔健侧，肺不张浊音＋语颤减弱＋纵隔患侧，肺气肿过清音＋桶状胸。</p>",
    "tables": "<table class=\"tbl\"><thead><tr><th>疾病</th><th>视诊</th><th>触诊语颤</th><th>叩诊</th><th>听诊</th><th>纵隔/气管</th></tr></thead><tbody>\n<tr><td>大叶性肺炎（实变）</td><td>呼吸运动减弱</td><td>增强</td><td>浊音/实音</td><td>支气管呼吸音、语音共振增强、湿啰音</td><td>居中</td></tr>\n<tr><td>肺气肿</td><td>桶状胸、肋间隙增宽</td><td>减弱</td><td>过清音、肺界下移</td><td>呼吸音减弱、呼气延长</td><td>居中</td></tr>\n<tr><td>胸腔积液</td><td>患侧饱满</td><td>减弱/消失</td><td>浊音/实音，可有 Damoiseau 曲线</td><td>呼吸音减弱/消失</td><td>大量时向健侧</td></tr>\n<tr><td>气胸</td><td>患侧饱满、肋间隙增宽</td><td>减弱/消失</td><td>鼓音</td><td>呼吸音及语音共振消失</td><td>向健侧</td></tr>\n<tr><td>肺不张</td><td>患侧塌陷、肋间隙变窄</td><td>减弱</td><td>浊音</td><td>呼吸音减弱/消失</td><td>向患侧</td></tr>\n<tr><td>支气管哮喘</td><td>呼气性呼吸困难</td><td>多无改变</td><td>清音</td><td>双肺弥漫哮鸣音</td><td>居中</td></tr>\n<tr><td>心源性哮喘</td><td>端坐呼吸</td><td>多无改变</td><td>清音</td><td>双肺底湿啰音、可伴哮鸣音、奔马律</td><td>居中</td></tr>\n</tbody></table>",
    "pitfalls": [
      "⚠️ 把气胸叩诊音写成清音：气胸叩诊为鼓音，浊音/实音才是积液或实变",
      "⚠️ 认为胸腔积液时呼吸音增强：积液时呼吸音减弱或消失，积液上方受压肺才可能闻及支气管呼吸音",
      "⚠️ 混淆纵隔移位方向：积液与气胸向健侧，肺不张向患侧",
      "⚠️ 把急性左心衰的湿啰音加哮鸣音误诊为支气管哮喘：心源性哮喘有心脏病史、奔马律及湿啰音",
      "⚠️ 把桶状胸当作大叶性肺炎体征：桶状胸属于肺气肿"
    ],
    "clinical": [
      "大叶性肺炎的典型体征：患侧语颤增强、叩诊浊音、支气管呼吸音及语音共振增强。",
      "突发胸痛、呼吸困难，患侧鼓音、呼吸音消失、气管向健侧移位，首先考虑气胸。",
      "中老年患者夜间突发呼吸困难、双肺湿啰音及哮鸣音，有高血压史，应首先按急性左心衰处理。",
      "一侧胸廓塌陷、肋间隙变窄、气管向患侧移位，提示肺不张或广泛胸膜增厚粘连。"
    ],
    "mnemonic": "实变语颤强，积液体征光；气胸鼓音纵健侧，肺不张凹向患旁；哮喘弥漫啸鸣响，心源哮喘啰音扬",
    "source": "诊断学（第10版）第三篇 体格检查 第五章 胸部检查",
    "rawAnchor": "",
    "figs": [],
    "rewrittenAt": "2026-12-31"
  },
  {
    "createdAt": "2026-12-31",
    "id": "kp-diagnostics-lab-fluid-16",
    "course": "diagnostics",
    "chapter": "第四章 排泄物、分泌物及体液检测",
    "section": "第四章 排泄物、分泌物及体液检测",
    "title": "阴道分泌物与前列腺液检查",
    "order": 16,
    "examLevel": "core",
    "oneLine": "细菌性阴道病看线索细胞、胺试验与 pH；滴虫呈泡沫样、假丝酵母呈豆腐渣样；前列腺炎时磷脂酰胆碱小体减少、白细胞增多。",
    "content": "<p class=\"sub\">阴道分泌物检查</p><ul>\n<li><b>清洁度</b>：根据阴道杆菌、球菌、白细胞（脓细胞）、上皮细胞和杂菌的数量分为 I~IV 度；<b>I~II 度为正常</b>，III~IV 度提示阴道炎症。</li>\n<li><b>细菌性阴道病（BV）</b>：阴道内乳酸杆菌减少，加德纳菌及厌氧菌等增多。分泌物呈<b>均质、稀薄、灰白色</b>（时呈奶油样）。<b>Amsel 四项诊断标准</b>：① 均质稀薄灰白色分泌物；② 阴道 pH &gt;4.5；③ 胺臭味试验阳性（10% KOH 产生鱼腥臭）；④ 线索细胞 &gt;20%。具备 3 项即可诊断。<b>假丝酵母菌阳性不属于 BV 诊断标准</b>，镜检发现线索细胞是重要依据。</li>\n<li><b>滴虫阴道炎</b>：分泌物常为<b>稀薄脓性、黄绿色、泡沫状</b>；阴道 pH &gt;4.5，胺试验可阳性；生理盐水悬滴法镜检见<b>活动的毛滴虫</b>可确诊。</li>\n<li><b>外阴阴道假丝酵母菌病</b>：分泌物典型为<b>白色稠厚、豆腐渣样或凝乳块状</b>；阴道 pH 通常 &lt;4.5；10% KOH 悬滴法镜检见假丝酵母菌的芽生孢子及假菌丝。</li>\n</ul><p class=\"sub\">前列腺液检查</p><ul>\n<li><b>采集</b>：经直肠指检行前列腺按摩，收集前列腺液于载玻片或洁净容器送检。</li>\n<li><b>正常所见</b>：<b>磷脂酰胆碱小体（卵磷脂小体）满布视野</b>，白细胞散在、一般 &lt;10 个/HP，红细胞偶见。</li>\n<li><b>前列腺炎</b>：<b>磷脂酰胆碱小体明显减少</b>、白细胞 &gt;10 个/HP（或成堆），必要时行细菌培养及药敏；结合临床症状综合判断。</li>\n</ul>",
    "tables": "<table class=\"tbl\"><thead><tr><th>疾病</th><th>分泌物特点</th><th>镜检要点</th></tr></thead><tbody><tr><td>细菌性阴道病</td><td>均质稀薄灰白、奶油样</td><td>线索细胞 &gt;20%，胺试验阳性，pH &gt;4.5</td></tr><tr><td>滴虫阴道炎</td><td>稀薄脓性、黄绿色、泡沫状</td><td>活动毛滴虫</td></tr><tr><td>假丝酵母菌病</td><td>白色稠厚、豆腐渣样</td><td>芽生孢子、假菌丝，pH &lt;4.5</td></tr><tr><td>前列腺炎</td><td>前列腺液浑浊</td><td>磷脂酰胆碱小体减少，白细胞增多</td></tr></tbody></table>",
    "pitfalls": [
      "⚠️ 把外阴阴道假丝酵母菌病当作细菌性阴道病：前者豆腐渣样、pH 正常，后者灰白均质、pH &gt;4.5 且线索细胞阳性",
      "⚠️ 仅凭一份分泌物常规就确诊阴道炎，应结合湿片镜检、pH、胺试验及病原学结果",
      "⚠️ 把前列腺炎的前列腺液白细胞阈值记错：白细胞 &gt;10 个/HP 并伴磷脂酰胆碱小体减少有提示意义"
    ],
    "clinical": [
      "细菌性阴道病治疗以抗厌氧菌为主（甲硝唑、克林霉素）；滴虫阴道炎需治疗性伴侣；假丝酵母菌病用抗真菌药。",
      "前列腺炎患者前列腺液磷脂酰胆碱小体减少，白细胞 &gt;10/HP；急性期禁忌前列腺按摩。"
    ],
    "mnemonic": "BV 灰白鱼腥线索多；滴虫黄绿泡沫游；念珠豆腐渣、pH 偏酸；前列腺炎卵磷脂少、白细胞多",
    "source": "诊断学（第10版）第四篇 实验诊断 第四章 排泄物、分泌物及体液检测",
    "rawAnchor": "",
    "figs": [],
    "rewrittenAt": "2026-12-31"
  }
];
  KPS.forEach(function(k){ DATA.kp[k.id] = k; });
  var MAP = {
  "q-diag-chest-01": "kp-diagnostics-chest-01",
  "q-diag-chest-02": "kp-diagnostics-chest-08",
  "q-diag-chest-03": "kp-diagnostics-chest-23",
  "q-diag-chest-04": "kp-diagnostics-chest-02",
  "q-diag-chest-05": "kp-diagnostics-chest-03",
  "q-diag-chest-06": "kp-diagnostics-chest-03",
  "q-diag-chest-07": "kp-diagnostics-chest-23",
  "q-diag-chest-08": "kp-diagnostics-chest-14",
  "q-diag-chest-09": "kp-diagnostics-chest-06",
  "q-exam-card-01": "kp-diagnostics-chest-06",
  "q-exam-card-02": "kp-diagnostics-chest-15",
  "q-exam-card-03": "kp-diagnostics-chest-15",
  "q-exam-card-04": "kp-diagnostics-chest-15",
  "q-exam-chestline-01": "kp-diagnostics-chest-16",
  "q-exam-chestline-02": "kp-diagnostics-chest-16",
  "q-exam-chestline-03": "kp-diagnostics-chest-16",
  "q-exam-chestline-04": "kp-diagnostics-chest-16",
  "q-exam-chestmark-01": "kp-diagnostics-chest-16",
  "q-exam-chestmark-02": "kp-diagnostics-chest-16",
  "q-exam-chestmark-03": "kp-diagnostics-chest-16",
  "q-exam-chestmark-04": "kp-diagnostics-chest-16",
  "q-exam-heart-01": "kp-diagnostics-chest-15",
  "q-exam-heart-02": "kp-diagnostics-chest-15",
  "q-exam-heart-03": "kp-diagnostics-chest-20",
  "q-exam-heart-full-01": "kp-diagnostics-chest-06",
  "q-exam-heart-full-02": "kp-diagnostics-chest-06",
  "q-exam-heart-full-03": "kp-diagnostics-chest-15",
  "q-exam-heart-full-04": "kp-diagnostics-chest-17",
  "q-exam-heart-perc-01": "kp-diagnostics-chest-06",
  "q-exam-heart-perc-02": "kp-diagnostics-chest-06",
  "q-exam-heart-perc-03": "kp-diagnostics-chest-06",
  "q-exam-lung-01": "kp-diagnostics-chest-09",
  "q-exam-lung-02": "kp-diagnostics-chest-02",
  "q-exam-lung-03": "kp-diagnostics-chest-09",
  "q-orph-cht-01": "kp-diagnostics-chest-08",
  "q-orph-cht-02": "kp-diagnostics-chest-09",
  "q-orph-cht-03": "kp-diagnostics-chest-10",
  "q-orph-cht-04": "kp-diagnostics-chest-11",
  "q-orph-cht-05": "kp-diagnostics-chest-12",
  "q-orph-cht-06": "kp-diagnostics-chest-13",
  "q-orph-cht-07": "kp-diagnostics-chest-14",
  "q-rwfix4-068": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-001": "kp-diagnostics-chest-16",
  "q-diagnostics-jj-ch43-002": "kp-diagnostics-chest-16",
  "q-diagnostics-jj-ch43-003": "kp-diagnostics-chest-16",
  "q-diagnostics-jj-ch43-004": "kp-diagnostics-chest-07",
  "q-diagnostics-jj-ch43-005": "kp-diagnostics-chest-07",
  "q-diagnostics-jj-ch43-006": "kp-diagnostics-chest-07",
  "q-diagnostics-jj-ch43-007": "kp-diagnostics-chest-22",
  "q-diagnostics-jj-ch43-008": "kp-diagnostics-chest-22",
  "q-diagnostics-jj-ch43-009": "kp-diagnostics-chest-01",
  "q-diagnostics-jj-ch43-010": "kp-diagnostics-chest-08",
  "q-diagnostics-jj-ch43-011": "kp-diagnostics-chest-01",
  "q-diagnostics-jj-ch43-012": "kp-diagnostics-chest-01",
  "q-diagnostics-jj-ch43-013": "kp-diagnostics-chest-02",
  "q-diagnostics-jj-ch43-014": "kp-diagnostics-chest-02",
  "q-diagnostics-jj-ch43-015": "kp-diagnostics-chest-17",
  "q-diagnostics-jj-ch43-016": "kp-diagnostics-chest-14",
  "q-diagnostics-jj-ch43-017": "kp-diagnostics-chest-09",
  "q-diagnostics-jj-ch43-018": "kp-diagnostics-chest-09",
  "q-diagnostics-jj-ch43-019": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-020": "kp-diagnostics-chest-11",
  "q-diagnostics-jj-ch43-021": "kp-diagnostics-chest-13",
  "q-diagnostics-jj-ch43-022": "kp-diagnostics-chest-10",
  "q-diagnostics-jj-ch43-023": "kp-diagnostics-chest-13",
  "q-diagnostics-jj-ch43-024": "kp-diagnostics-chest-13",
  "q-diagnostics-jj-ch43-025": "kp-diagnostics-chest-14",
  "q-diagnostics-jj-ch43-026": "kp-diagnostics-chest-14",
  "q-diagnostics-jj-ch43-027": "kp-diagnostics-chest-13",
  "q-diagnostics-jj-ch43-028": "kp-diagnostics-chest-13",
  "q-diagnostics-jj-ch43-029": "kp-diagnostics-chest-02",
  "q-diagnostics-jj-ch43-030": "kp-diagnostics-chest-08",
  "q-diagnostics-jj-ch43-031": "kp-diagnostics-chest-12",
  "q-diagnostics-jj-ch43-032": "kp-diagnostics-chest-10",
  "q-diagnostics-jj-ch43-033": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-034": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-035": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-036": "kp-diagnostics-chest-16",
  "q-diagnostics-jj-ch43-037": "kp-diagnostics-chest-07",
  "q-diagnostics-jj-ch43-038": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-039": "kp-diagnostics-chest-22",
  "q-diagnostics-jj-ch43-040": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-041": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-042": "kp-diagnostics-chest-07",
  "q-diagnostics-jj-ch43-043": "kp-diagnostics-chest-13",
  "q-diagnostics-jj-ch43-044": "kp-diagnostics-chest-08",
  "q-diagnostics-jj-ch43-045": "kp-diagnostics-chest-09",
  "q-diagnostics-jj-ch43-046": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-047": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-048": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-049": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-050": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-051": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-052": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-053": "kp-diagnostics-chest-14",
  "q-diagnostics-jj-ch43-054": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-055": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-056": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-057": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-058": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-059": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-060": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-061": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-062": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-063": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-064": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-065": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-066": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-067": "kp-diagnostics-chest-15",
  "q-diagnostics-jj-ch43-068": "kp-diagnostics-chest-18",
  "q-diagnostics-jj-ch43-069": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-070": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-071": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-072": "kp-diagnostics-chest-18",
  "q-diagnostics-jj-ch43-073": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-074": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-075": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-076": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-077": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-078": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-079": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-080": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-081": "kp-diagnostics-chest-21",
  "q-diagnostics-jj-ch43-082": "kp-diagnostics-chest-21",
  "q-diagnostics-jj-ch43-083": "kp-diagnostics-chest-21",
  "q-diagnostics-jj-ch43-084": "kp-diagnostics-chest-21",
  "q-diagnostics-jj-ch43-085": "kp-diagnostics-chest-21",
  "q-diagnostics-jj-ch43-086": "kp-diagnostics-chest-21",
  "q-diagnostics-jj-ch43-087": "kp-diagnostics-chest-21",
  "q-diagnostics-jj-ch43-088": "kp-diagnostics-chest-21",
  "q-diagnostics-jj-ch43-089": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-090": "kp-diagnostics-chest-18",
  "q-diagnostics-jj-ch43-091": "kp-diagnostics-chest-18",
  "q-diagnostics-jj-ch43-092": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-093": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-094": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-095": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-096": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-097": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-098": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-099": "kp-diagnostics-chest-18",
  "q-diagnostics-jj-ch43-100": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-101": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-102": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-103": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-104": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-105": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-106": "kp-diagnostics-chest-17",
  "q-diagnostics-jj-ch43-107": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-108": "kp-diagnostics-chest-21",
  "q-diagnostics-jj-ch43-109": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-110": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-111": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-112": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-113": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-114": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-115": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-116": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-117": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-118": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-119": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-120": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-121": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-122": "kp-diagnostics-chest-01",
  "q-diagnostics-jj-ch43-123": "kp-diagnostics-chest-01",
  "q-diagnostics-jj-ch43-124": "kp-diagnostics-chest-01",
  "q-diagnostics-jj-ch43-125": "kp-diagnostics-chest-08",
  "q-diagnostics-jj-ch43-126": "kp-diagnostics-chest-01",
  "q-diagnostics-jj-ch43-127": "kp-diagnostics-chest-02",
  "q-diagnostics-jj-ch43-128": "kp-diagnostics-chest-02",
  "q-diagnostics-jj-ch43-129": "kp-diagnostics-chest-09",
  "q-diagnostics-jj-ch43-130": "kp-diagnostics-chest-21",
  "q-diagnostics-jj-ch43-131": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-132": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-133": "kp-diagnostics-chest-17",
  "q-diagnostics-jj-ch43-134": "kp-diagnostics-chest-13",
  "q-diagnostics-jj-ch43-135": "kp-diagnostics-chest-13",
  "q-diagnostics-jj-ch43-136": "kp-diagnostics-chest-13",
  "q-diagnostics-jj-ch43-137": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-138": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-139": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-140": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-141": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-142": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-143": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-144": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-145": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-146": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-147": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-148": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-149": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-150": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-151": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-152": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-153": "kp-diagnostics-chest-21",
  "q-diagnostics-jj-ch43-154": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch43-155": "kp-diagnostics-chest-07",
  "q-diagnostics-jj-ch43-156": "kp-diagnostics-chest-16",
  "q-diagnostics-jj-ch43-157": "kp-diagnostics-chest-22",
  "q-diagnostics-jj-ch43-158": "kp-diagnostics-chest-22",
  "q-diagnostics-jj-ch43-159": "kp-diagnostics-chest-07",
  "q-diagnostics-jj-ch43-160": "kp-diagnostics-chest-01",
  "q-diagnostics-jj-ch43-161": "kp-diagnostics-chest-08",
  "q-diagnostics-jj-ch43-162": "kp-diagnostics-chest-02",
  "q-diagnostics-jj-ch43-163": "kp-diagnostics-chest-11",
  "q-diagnostics-jj-ch43-164": "kp-diagnostics-chest-02",
  "q-diagnostics-jj-ch43-165": "kp-diagnostics-chest-09",
  "q-diagnostics-jj-ch43-166": "kp-diagnostics-chest-11",
  "q-diagnostics-jj-ch43-167": "kp-diagnostics-chest-23",
  "q-diagnostics-jj-ch43-168": "kp-diagnostics-chest-14",
  "q-diagnostics-jj-ch43-169": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-170": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-171": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-172": "kp-diagnostics-chest-06",
  "q-diagnostics-jj-ch43-173": "kp-diagnostics-chest-19",
  "q-diagnostics-jj-ch43-174": "kp-diagnostics-chest-18",
  "q-diagnostics-jj-ch43-175": "kp-diagnostics-chest-20",
  "q-diagnostics-jj-ch58-021": "kp-diagnostics-ecg-04",
  "q-diagnostics-jj-ch58-038": "kp-diagnostics-ecg-14",
  "q-diagnostics-jj-ch58-087": "kp-diagnostics-ecg-04",
  "q-diagnostics-lab-intro-01": "kp-diagnostics-lab-intro-02",
  "q-diagnostics-jj-ch49-011": "kp-diagnostics-lab-intro-01",
  "q-diagnostics-jj-ch62-003": "kp-diagnostics-history-basic-01",
  "q-diagnostics-jj-ch01-014": "kp-diagnostics-fever-04",
  "q-diagnostics-jj-ch55-002": "kp-diagnostics-lab-bio-01",
  "q-diagnostics-jj-ch55-005": "kp-diagnostics-lab-bio-02",
  "q-diagnostics-jj-ch55-013": "kp-diagnostics-lab-bio-11",
  "q-diagnostics-jj-ch55-024": "kp-diagnostics-lab-bio-02",
  "q-diagnostics-jj-ch55-042": "kp-diagnostics-lab-bio-11",
  "q-diagnostics-jj-ch45-013": "kp-diagnostics-genital-06",
  "q-diagnostics-jj-ch45-016": "kp-diagnostics-genital-01",
  "q-diagnostics-dyspnea-03": "kp-diagnostics-dyspnea-13",
  "q-diagnostics-jj-ch07-011": "kp-diagnostics-dyspnea-01",
  "q-diagnostics-jj-ch07-012": "kp-diagnostics-dyspnea-06",
  "q-diagnostics-jj-ch07-013": "kp-diagnostics-dyspnea-06",
  "q-diagnostics-jj-ch07-014": "kp-diagnostics-dyspnea-02",
  "q-diagnostics-jj-ch41-001": "kp-diagnostics-head-16",
  "q-diagnostics-jj-ch41-009": "kp-diagnostics-head-12",
  "q-diagnostics-jj-ch41-019": "kp-diagnostics-head-12",
  "q-diagnostics-jj-ch41-026": "kp-diagnostics-head-13",
  "q-diagnostics-jj-ch41-027": "kp-diagnostics-head-13",
  "q-diagnostics-jj-ch41-028": "kp-diagnostics-head-13",
  "q-diagnostics-jj-ch41-029": "kp-diagnostics-head-13",
  "q-diagnostics-jj-ch51-008": "kp-diagnostics-lab-coag-06",
  "q-diagnostics-jj-ch51-011": "kp-diagnostics-lab-coag-06",
  "q-diagnostics-jj-ch51-027": "kp-diagnostics-lab-coag-06",
  "q-diagnostics-edema-01": "kp-diagnostics-edema-06",
  "q-diagnostics-jj-ch03-006": "kp-diagnostics-edema-10",
  "q-diagnostics-jj-ch03-008": "kp-diagnostics-edema-10",
  "q-diagnostics-jj-ch03-010": "kp-diagnostics-edema-01",
  "q-diagnostics-jj-ch57-021": "kp-diagnostics-lab-path-03",
  "q-diagnostics-jj-ch47-027": "kp-diagnostics-neuro-04",
  "q-diagnostics-jj-ch40-022": "kp-diagnostics-general-13",
  "q-diagnostics-jj-ch40-023": "kp-diagnostics-general-13",
  "q-exam-pv-01": "kp-diagnostics-general-08",
  "q-exam-vasc-01": "kp-diagnostics-general-08",
  "q-diagnostics-jj-ch50-001": "kp-diagnostics-lab-blood-07",
  "q-diagnostics-jj-ch50-003": "kp-diagnostics-lab-blood-07",
  "q-diagnostics-jj-ch50-004": "kp-diagnostics-lab-blood-02",
  "q-diagnostics-jj-ch63-005": "kp-diagnostics-history-format-13",
  "q-diagnostics-jj-ch63-016": "kp-diagnostics-history-format-13",
  "q-diagnostics-jj-ch02-003": "kp-diagnostics-purpura-01",
  "q-diagnostics-jj-ch53-010": "kp-diagnostics-lab-renal-01",
  "q-diagnostics-jj-ch53-013": "kp-diagnostics-lab-renal-01",
  "q-diagnostics-jj-ch53-014": "kp-diagnostics-lab-renal-06",
  "q-diagnostics-jj-ch53-020": "kp-diagnostics-lab-renal-10",
  "q-diagnostics-jj-ch53-021": "kp-diagnostics-lab-renal-06",
  "q-diagnostics-lab-renal-03": "kp-diagnostics-lab-renal-08",
  "q-diagnostics-jj-ch05-003": "kp-diagnostics-hemoptysis-10",
  "q-diagnostics-jj-ch05-008": "kp-diagnostics-hemoptysis-01",
  "q-diagnostics-jj-ch56-004": "kp-diagnostics-lab-imm-01",
  "q-diagnostics-jj-ch56-029": "kp-diagnostics-lab-imm-12",
  "q-diagnostics-jj-ch56-030": "kp-diagnostics-lab-imm-12",
  "q-diagnostics-jj-ch46-009": "kp-diagnostics-spine-limb-11",
  "q-diagnostics-jj-ch54-017": "kp-diagnostics-lab-hepatic-02",
  "q-diagnostics-jj-ch54-019": "kp-diagnostics-lab-hepatic-07",
  "q-diagnostics-jj-ch54-027": "kp-diagnostics-lab-hepatic-04",
  "q-diagnostics-jj-ch44-008": "kp-diagnostics-abdomen-11",
  "q-diagnostics-jj-ch44-063": "kp-diagnostics-abdomen-05",
  "q-diagnostics-jj-ch17-001": "kp-diagnostics-constipation-01",
  "q-diagnostics-jj-ch13-004": "kp-diagnostics-hematemesis-02",
  "q-orph-lbp-05": "kp-diagnostics-backpain-09",
  "q-diagnostics-jj-ch10-008": "kp-diagnostics-nausea-07",
  "q-diagnostics-jj-ch10-009": "kp-diagnostics-nausea-10",
  "q-diagnostics-endoscopy-01": "kp-diagnostics-endoscopy-05",
  "q-diagnostics-jj-ch61-025": "kp-diagnostics-endoscopy-02",
  "q-diagnostics-jj-ch52-014": "kp-diagnostics-lab-fluid-03",
  "q-diagnostics-jj-ch52-017": "kp-diagnostics-lab-fluid-13",
  "q-diagnostics-jj-ch52-028": "kp-diagnostics-lab-fluid-13",
  "q-diagnostics-jj-ch52-029": "kp-diagnostics-lab-fluid-13",
  "q-diagnostics-jj-ch52-030": "kp-diagnostics-lab-fluid-13",
  "q-diagnostics-jj-ch52-031": "kp-diagnostics-lab-fluid-03",
  "q-diagnostics-jj-ch52-032": "kp-diagnostics-lab-fluid-03",
  "q-diagnostics-jj-ch42-007": "kp-diagnostics-head-25",
  "q-diagnostics-cough-01": "kp-diagnostics-cough-06",
  "q-diagnostics-jj-ch04-005": "kp-diagnostics-cough-05",
  "q-diagnostics-jj-ch04-006": "kp-diagnostics-cough-05",
  "q-diagnostics-jj-ch04-007": "kp-diagnostics-cough-05",
  "q-diagnostics-jj-ch04-008": "kp-diagnostics-cough-05",
  "q-diagnostics-jj-ch04-009": "kp-diagnostics-cough-06",
  "q-diagnostics-jj-ch55-017": "kp-diagnostics-lab-bio-04",
  "q-diagnostics-vertigo-13": "kp-diagnostics-vertigo-10",
  "q-diagnostics-jj-ch57-024": "kp-diagnostics-lab-path-04",
  "q-diagnostics-jj-ch57-025": "kp-diagnostics-lab-path-04",
  "q-diagnostics-jj-ch57-026": "kp-diagnostics-lab-imm-13",
  "q-diagnostics-jj-ch59-007": "kp-diagnostics-other-ecg-14",
  "q-diagnostics-jj-ch59-008": "kp-diagnostics-other-ecg-14",
  "q-diagnostics-jj-ch59-009": "kp-diagnostics-other-ecg-14",
  "q-diagnostics-jj-ch56-005": "kp-diagnostics-lab-imm-04",
  "q-diagnostics-abdominalpain-22": "kp-diagnostics-abdominalpain-05",
  "q-diagnostics-hemoptysis-10": "kp-diagnostics-hemoptysis-01",
  "q-diagnostics-jj-ch12-005": "kp-diagnostics-dysphagia-04",
  "q-diagnostics-jj-ch58-069": "kp-diagnostics-ecg-11",
  "q-diagnostics-jj-ch06-006": "kp-diagnostics-cyanosis-07",
  "q-diagnostics-jj-ch06-007": "kp-diagnostics-cyanosis-01",
  "q-diagnostics-jj-ch58-045": "kp-diagnostics-lab-bio-10",
  "q-diagnostics-jj-ch52-021": "kp-diagnostics-lab-fluid-16",
  "q-diagnostics-jj-ch52-022": "kp-diagnostics-lab-fluid-16",
  "q-diagnostics-jj-ch52-025": "kp-diagnostics-lab-fluid-16",
  "q-diagnostics-jj-ch52-026": "kp-diagnostics-lab-fluid-16",
  "q-diagnostics-jj-ch52-027": "kp-diagnostics-lab-fluid-16",
  "q-diagnostics-jj-ch03-009": "kp-diagnostics-edema-12"
};
  var hit = 0, miss = [];
  DATA.quiz.forEach(function(q){
    if (Object.prototype.hasOwnProperty.call(MAP, q.id)) {
      q.kpIds = [MAP[q.id]]; hit++;
    }
  });
  Object.keys(MAP).forEach(function(id){ if (!DATA.quiz.some(function(q){return q.id===id;})) miss.push(id); });
  window.__diagChestBindFixStat = { added: KPS.length, hit: hit, miss: miss, total: Object.keys(MAP).length };
})();
;
/* 自测练习 · 刷题模式（外观层）：一次一题全屏答题，底部固定上一题/下一题/答题卡。
   原则：
   1. 不改原列表、筛选、判分逻辑；只从原筛选 DOM 反推当前筛选条件，按题库/课程章节顺序组卷。
   2. 答题结果写入平台原有 STATE.quiz / 错题本 / 复习调度（与列表页完全同一份数据）。
   3. 退出刷题时调用 nav() 重渲染自测练习页，列表统计与错题本状态自动同步。
   4. 不自动跳下一题（用户已确认手动切题）。 */
(function(){
  if (typeof DATA === "undefined" || !DATA.quiz) return;
  if (window.__qzDrillLoaded) return;
  window.__qzDrillLoaded = true;

  var SESS_KEY = "medstudy.quizDrill.v1";
  var SHEET_PAGE_SIZE = 100;
  var ui = null;
  var savedListScroll = 0;
  var drillOpen = false;

  function qa(s, root){ return (root || document).querySelector(s); }
  function qall(s, root){ return Array.prototype.slice.call((root || document).querySelectorAll(s)); }
  function esc(s){
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function letterOf(i){ return String.fromCharCode(65 + i); }

  /* ---------- 路由/筛选读取（只读原 DOM，不复制业务状态） ---------- */
  function currentView(){
    var h = (location.hash || "").replace(/^#\/?/, "");
    var qi = h.indexOf("?");
    if (qi >= 0) h = h.slice(0, qi);
    return h.split("/")[0] || "home";
  }
  function hashQuery(){
    var h = location.hash || "";
    var qi = h.indexOf("?");
    var out = {};
    if (qi < 0) return out;
    h.slice(qi + 1).split("&").forEach(function(p){
      if (!p) return;
      var e = p.indexOf("=");
      var k = e > 0 ? p.slice(0, e) : p;
      var v = e > 0 ? p.slice(e + 1) : "";
      try { k = decodeURIComponent(k); v = decodeURIComponent(v); } catch (_) {}
      out[k] = v;
    });
    return out;
  }
  function isQuizPage(){
    return currentView() === "quiz" && !!qa(".qz-filters") && !!document.getElementById("quizList");
  }
  function activeCourse(){
    var a = qall(".course-tab a").filter(function(x){ return x.classList.contains("active"); })[0];
    return a && a.dataset && a.dataset.f ? a.dataset.f : "all";
  }
  function activeChapter(){
    var a = qall("#qzChTabs a").filter(function(x){ return x.classList.contains("active"); })[0];
    return a && a.dataset && a.dataset.ch ? a.dataset.ch : "all";
  }
  function activeStatus(){
    var a = qall(".qz-state-row [data-st]").filter(function(x){ return x.style.fontWeight === "600"; })[0];
    return a && a.dataset ? a.dataset.st : "all";
  }
  function activeFilter(k){
    var a = qa('.qz-filters a[data-k="' + k + '"].active');
    return a && a.dataset ? a.dataset.v : "all";
  }
  function applyStatus(list, st){
    if (st === "todo") return list.filter(function(q){ return !STATE.quiz[q.id]; });
    if (st === "err") return list.filter(function(q){ var r = STATE.quiz[q.id]; return r && !r.correct; });
    if (st === "master") return list.filter(function(q){ return markStateOf(q.id) === "mastered"; });
    return list;
  }

  /* ---------- 组卷：按当前筛选的课程/章节顺序（保持题库原始顺序，不随机、不把已作答提到前面） ---------- */
  function buildScope(){
    var query = hashQuery();
    var st = activeStatus();
    var list, label, sig;

    if (query.skill){
      var sk = (DATA.examSkills || {})[query.skill] || null;
      list = applyStatus(DATA.quiz.filter(function(q){ return q.status !== "deprecated" && q.skillId === query.skill; }), st);
      label = (sk && sk.title ? sk.title : "技能") + " · 专项练习";
      sig = "skill|" + query.skill + "|" + st;
      return { list: list, label: label, sig: sig };
    }
    if (query.story){
      var story = (typeof storyById === "function") ? storyById(query.story) : null;
      list = applyStatus(DATA.quiz.filter(function(q){ return q.status !== "deprecated" && q.storyId === query.story; }), st);
      label = "《" + (story && story.title ? story.title : "故事") + "》读后测试";
      sig = "story|" + query.story + "|" + st;
      return { list: list, label: label, sig: sig };
    }
    if (query.project){
      var proj = (DATA.examProjects || {})[query.project] || null;
      list = applyStatus(DATA.quiz.filter(function(q){ return q.status !== "deprecated" && q.projectId === query.project; }), st);
      label = (proj && proj.title ? proj.title : "项目") + " · 项目练习";
      sig = "project|" + query.project + "|" + st;
      return { list: list, label: label, sig: sig };
    }

    var cid = activeCourse();
    var chap = activeChapter();
    var type = activeFilter("type");
    var diff = activeFilter("diff");
    var lv = activeFilter("lv");
    list = DATA.quiz.filter(function(q){
      if (q.status === "deprecated") return false;
      if (!(cid === "all" || q.course === cid)) return false;
      if (!(chap === "all" || (qChapterOf(q) || "未关联") === chap)) return false;
      if (!(type === "all" || q.type === type)) return false;
      if (!(diff === "all" || String(q.difficulty) === diff)) return false;
      if (!(lv === "all" || q.examLevel === lv)) return false;
      return true;
    });
    list = applyStatus(list, st);

    var co = (typeof courseOf === "function") ? courseOf(cid) : null;
    var courseLabel = cid === "all" ? "全部课程" : ((co && co.name) || "当前课程");
    if (cid === "all"){
      label = courseLabel + (chap !== "all" ? " · " + chap : "");
    } else {
      label = courseLabel + " · " + (chap === "all" ? "全部章节" : chap);
    }
    var bits = [];
    if (type !== "all") bits.push("题型 " + type);
    if (diff !== "all") bits.push("难度 " + diff);
    if (lv !== "all") bits.push("等级 " + ({ core: "核心", frequent: "常考", aware: "了解" }[lv] || lv));
    if (st === "todo") bits.push("状态 未做");
    else if (st === "err") bits.push("状态 做错");
    else if (st === "master") bits.push("状态 已掌握");
    if (bits.length) label += " · " + bits.join(" · ");

    sig = [cid, chap, st, type, diff, lv].join("|");
    return { list: list, label: label, sig: sig };
  }

  /* ---------- 会话进度（断点续刷） ---------- */
  function readSess(){
    try { return JSON.parse(localStorage.getItem(SESS_KEY) || "null"); } catch (e) { return null; }
  }
  function writeSess(obj){
    try { localStorage.setItem(SESS_KEY, JSON.stringify(obj)); } catch (e) {}
  }
  function saveProgress(){
    if (!ui) return;
    var q = ui.list[ui.idx];
    writeSess({
      sig: ui.sig,
      qid: q ? q.id : "",
      idx: ui.idx,
      total: ui.list.length,
      startedAt: ui.startedAt,
      finished: !!ui.finished,
      at: Date.now()
    });
  }
  function indexOfId(list, id){
    for (var i = 0; i < list.length; i++){ if (list[i].id === id) return i; }
    return -1;
  }

  /* ---------- 写入平台原有答题记录（与 renderQuiz 内 grade 完全同口径） ---------- */
  function gradeDrill(q, store, correct, chosen){
    var old = STATE.quiz[q.id];
    var streak = (correct && old && old.correct) ? ((old.streak || 0) + 1) : (correct ? 1 : 0);
    STATE.quiz[q.id] = Object.assign({}, store, {
      correct: correct, at: todayStr(), tries: (old ? old.tries : 0) + 1,
      mastered: (streak >= 2 || (old && old.mastered && correct)), streak: streak
    });
    if (correct){
      schedule("q:" + q.id, true); schedKps(q, true);
      var mi = STATE.mistakes.findIndex(function(x){ return x.id === "q:" + q.id; });
      if (mi >= 0){ STATE.mistakes[mi].redone = true; STATE.mistakes[mi].at = todayStr(); }
    } else {
      var mi2 = STATE.mistakes.findIndex(function(x){ return x.id === "q:" + q.id; });
      if (mi2 < 0){
        STATE.mistakes.unshift({
          id: "q:" + q.id, label: q.q, at: todayStr(), kpIds: q.kpIds || [],
          skillId: q.skillId || "", storyId: q.storyId || "", chapterId: q.chapterId || "",
          errType: null, redone: false
        });
        if (STATE.mistakes.length > 60) STATE.mistakes.length = 60;
      } else {
        STATE.mistakes[mi2].redone = false; STATE.mistakes[mi2].at = todayStr();
        STATE.mistakes[mi2].skillId = q.skillId || STATE.mistakes[mi2].skillId;
        STATE.mistakes[mi2].storyId = q.storyId || STATE.mistakes[mi2].storyId || "";
        STATE.mistakes[mi2].chapterId = q.chapterId || STATE.mistakes[mi2].chapterId || "";
      }
      schedule("q:" + q.id, false); schedKps(q, false);
      if (q.skillId) schedule("skill:" + q.skillId, false);
    }
    save();
    try { if (window.petNotify) window.petNotify(correct ? "correct" : "wrong"); } catch (e) {}
    updateBadges();
  }

  /* ---------- 样式 ---------- */
  function injectCss(){
    if (document.getElementById("qd-style")) return;
    var st = document.createElement("style");
    st.id = "qd-style";
    st.textContent = [
      'html.qd-lock,body.qd-lock{overflow:hidden!important}',
      'body.qd-lock #toast{z-index:4000}',
      '.qd-overlay{position:fixed;inset:0;z-index:3000;background:var(--bg);color:var(--text);display:flex;flex-direction:column;height:100vh;height:100dvh;overscroll-behavior:contain}',
      '.qd-shell{width:100%;max-width:920px;margin:0 auto;display:flex;flex-direction:column;height:100%;min-height:0;background:var(--bg)}',
      '.qd-top{flex:0 0 auto;padding:10px 16px 8px;border-bottom:1px solid var(--line);background:var(--panel);display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;position:relative}',
      '.qd-icon-btn{flex:0 0 auto;height:32px;padding:0 10px;border:1px solid var(--line2);border-radius:9px;background:transparent;color:var(--text2);font-size:calc(13.5px * var(--fs-k));cursor:pointer;font-family:inherit;white-space:nowrap}',
      '.qd-icon-btn:hover{border-color:var(--primary);color:var(--primary2)}',
      '.qd-headmid{flex:1 1 140px;min-width:0;display:flex;flex-direction:column;line-height:1.3}',
      '.qd-title{font-size:calc(15px * var(--fs-k));font-weight:700;color:var(--text)}',
      '.qd-scope{font-size:calc(12.5px * var(--fs-k));color:var(--text3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}',
      '.qd-stat{flex:0 0 auto;display:flex;flex-direction:column;align-items:flex-end;font-size:calc(13px * var(--fs-k));color:var(--text2);line-height:1.35;font-variant-numeric:tabular-nums}',
      '.qd-stat b{color:var(--text)}',
      '.qd-acc{font-size:calc(12px * var(--fs-k));color:var(--text3)}',
      '.qd-prog{flex:1 0 100%;height:4px;border-radius:2px;background:var(--bg2);overflow:hidden;margin-top:2px}',
      '.qd-prog>i{display:block;height:100%;background:var(--primary);border-radius:2px;transition:width .25s}',
      '.qd-body{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:16px 16px 24px}',
      '.qd-qwrap{max-width:760px;margin:0 auto}',
      '.qd-card{max-width:760px;margin:0 auto!important;padding:18px 20px 20px!important;box-sizing:border-box}',
      '.qd-card .q{padding-right:0!important;margin-bottom:12px;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}',
      '.qd-qmeta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}',
      '.qd-qno{font-size:calc(13px * var(--fs-k));font-weight:700;color:var(--primary2);font-variant-numeric:tabular-nums}',
      '.qd-qtype{font-size:calc(12px * var(--fs-k));color:var(--text3);border:1px solid var(--line2);border-radius:10px;padding:1px 8px}',
      '.qd-opts{display:grid;gap:8px}',
      '.qd-opts .opt{min-height:44px;box-sizing:border-box}',
      '.qd-xhint{margin-top:8px!important;font-size:calc(13px * var(--fs-k));color:var(--text3);line-height:1.6}',
      '.qd-submit{margin-top:10px;min-width:130px}',
      '.qd-result{margin-top:14px;font-weight:700;font-size:calc(15px * var(--fs-k));display:flex;align-items:center;gap:6px}',
      '.qd-result.ok{color:var(--green)}',
      '.qd-result.err{color:var(--red)}',
      '.qd-ans{display:block!important;margin-top:8px!important;line-height:1.75;overflow-wrap:anywhere;word-break:break-word}',
      '.qd-kp{margin-top:8px;padding-top:6px;border-top:1px dashed var(--line2);color:var(--primary2);font-size:calc(13.5px * var(--fs-k));line-height:1.65}',
      '.qd-ops{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}',
      '.qd-bottom{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line);background:var(--panel);box-shadow:0 -4px 16px rgba(0,0,0,.05)}',
      '.qd-nav{flex:1 1 0;min-width:0;height:44px;font-size:calc(15px * var(--fs-k))}',
      '.qd-sheet-btn{flex:0 0 auto;padding:0 14px}',
      '.qd-nav[disabled]{opacity:.4;pointer-events:none}',
      '.qd-center-card{max-width:560px;margin:5vh auto 0;background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:28px 24px;text-align:center;box-sizing:border-box}',
      '.qd-center-card h2{margin:8px 0 8px;font-size:calc(21px * var(--fs-k));color:var(--text)}',
      '.qd-center-card p{margin:6px 0;font-size:calc(15px * var(--fs-k));color:var(--text2);line-height:1.7}',
      '.qd-big-ico{font-size:38px;line-height:1.2}',
      '.qd-muted{color:var(--text3)!important;font-size:calc(13.5px * var(--fs-k))!important}',
      '.qd-start-actions{display:flex;flex-direction:column;gap:10px;margin:18px auto 12px;max-width:340px}',
      '.qd-start-actions .btn{height:44px;width:100%}',
      '.qd-linkbtn{border:0;background:transparent;color:var(--text3);font-size:calc(14px * var(--fs-k));cursor:pointer;font-family:inherit;padding:6px 10px;margin-top:4px}',
      '.qd-linkbtn:hover{color:var(--primary2)}',
      '.qd-res-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0 6px}',
      '.qd-res-cell{background:var(--bg2);border:1px solid var(--line);border-radius:12px;padding:12px 6px}',
      '.qd-res-cell b{display:block;font-size:calc(22px * var(--fs-k));line-height:1.25;color:var(--text);font-variant-numeric:tabular-nums}',
      '.qd-res-cell span{display:block;margin-top:4px;font-size:calc(12.5px * var(--fs-k));color:var(--text3)}',
      '.qd-res-cell.ok b{color:var(--green)}',
      '.qd-res-cell.err b{color:var(--red)}',
      '.qd-res-note{font-size:calc(13.5px * var(--fs-k));color:var(--text3);margin:10px 0 0;line-height:1.7}',
      '.qd-sheet-mask{position:fixed;inset:0;z-index:3100;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}',
      '.qd-sheet-mask[hidden]{display:none}',
      '.qd-sheet{width:100%;max-width:720px;max-height:78vh;background:var(--panel);border:1px solid var(--line);border-radius:16px 16px 0 0;display:flex;flex-direction:column;padding:12px 14px calc(12px + env(safe-area-inset-bottom,0px));box-sizing:border-box}',
      '.qd-sheet-hd{display:flex;align-items:center;gap:10px;margin-bottom:6px;flex:0 0 auto}',
      '.qd-sheet-hd b{font-size:calc(16px * var(--fs-k))}',
      '.qd-sheet-info{flex:1;font-size:calc(13px * var(--fs-k));color:var(--text3);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.qd-sheet-legend{display:flex;gap:12px;font-size:calc(12.5px * var(--fs-k));color:var(--text3);margin-bottom:6px;flex:0 0 auto;flex-wrap:wrap}',
      '.qd-dot{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px;border:1px solid var(--line2)}',
      '.qd-dot.ok{background:var(--green);border-color:var(--green)}',
      '.qd-dot.err{background:var(--red);border-color:var(--red)}',
      '.qd-dot.todo{background:var(--bg2)}',
      '.qd-sheet-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(42px,1fr));gap:8px;overflow-y:auto;padding:4px 2px 10px;min-height:60px;flex:1 1 auto}',
      '.qd-sq{height:38px;border-radius:8px;border:1px solid var(--line2);background:var(--bg2);color:var(--text2);font-size:calc(13.5px * var(--fs-k));cursor:pointer;font-variant-numeric:tabular-nums;font-family:inherit}',
      '.qd-sq.ok{background:var(--greenBg);border-color:var(--green);color:var(--green);font-weight:700}',
      '.qd-sq.err{background:var(--redBg);border-color:var(--red);color:var(--red);font-weight:700}',
      '.qd-sq.cur{box-shadow:0 0 0 2px var(--primary);border-color:var(--primary)}',
      '.qd-sheet-ft{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:calc(13px * var(--fs-k));color:var(--text3);flex:0 0 auto;padding-top:4px}',
      '@media(max-width:640px){',
      '  .qd-top{padding:8px 12px 7px;gap:2px 8px}',
      '  .qd-icon-btn{height:30px;padding:0 8px;font-size:calc(13px * var(--fs-k))}',
      '  .qd-body{padding:10px 10px 18px}',
      '  .qd-card{padding:14px 13px 16px!important;border-radius:12px}',
      '  .qd-card .q{font-size:calc(16.5px * var(--fs-k))!important}',
      '  .qd-opts .opt{padding:10px 11px;font-size:calc(15px * var(--fs-k))}',
      '  .qd-bottom{padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));gap:6px}',
      '  .qd-nav{height:42px;font-size:calc(14px * var(--fs-k))}',
      '  .qd-sheet-btn{padding:0 10px;font-size:calc(13px * var(--fs-k))}',
      '  .qd-center-card{margin-top:3vh;padding:22px 16px}',
      '  .qd-res-grid{grid-template-columns:repeat(2,1fr)}',
      '  .qd-sheet-grid{grid-template-columns:repeat(auto-fill,minmax(38px,1fr));gap:6px}',
      '  .qd-sq{height:36px}',
      '}'
    ].join("\n");
    document.head.appendChild(st);
  }

  /* ---------- 入口按钮 ---------- */
  function injectButton(){
    if (!isQuizPage()) return;
    if (document.getElementById("btnDrill")) return;
    var actions = qa("#viewRoot .page-head .actions") || qa(".page-head .actions");
    if (!actions) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btnDrill";
    btn.className = "btn primary";
    btn.innerHTML = "▶ 开始刷题";
    btn.title = "按当前筛选条件进入刷题模式（一次一题）";
    btn.onclick = function(e){ e.preventDefault(); openDrill(); };
    var sh = document.getElementById("btnShuffle");
    if (sh){
      actions.insertBefore(btn, sh);
      sh.classList.remove("primary"); sh.classList.add("ghost");
    } else {
      actions.appendChild(btn);
    }
  }

  /* ---------- 弹层骨架 ---------- */
  function mountOverlay(){
    if (document.getElementById("qdOverlay")) return;
    savedListScroll = window.scrollY || document.documentElement.scrollTop || 0;
    var el = document.createElement("div");
    el.id = "qdOverlay";
    el.className = "qd-overlay";
    el.innerHTML =
      '<div class="qd-shell">' +
        '<header class="qd-top">' +
          '<button type="button" class="qd-icon-btn" id="qdExit" title="退出刷题">← 退出</button>' +
          '<div class="qd-headmid"><div class="qd-title">刷题模式</div><div class="qd-scope" id="qdScope"></div></div>' +
          '<div class="qd-stat"><span>第 <b id="qdIdx">1</b>/<span id="qdTotal">0</span> 题</span><span class="qd-acc">正确率 <b id="qdAcc">—</b></span></div>' +
          '<div class="qd-prog"><i id="qdBar" style="width:0%"></i></div>' +
        '</header>' +
        '<main class="qd-body" id="qdBody"></main>' +
        '<footer class="qd-bottom" id="qdBottom">' +
          '<button type="button" class="btn ghost qd-nav" id="qdPrev">← 上一题</button>' +
          '<button type="button" class="btn ghost qd-nav qd-sheet-btn" id="qdSheet">答题卡</button>' +
          '<button type="button" class="btn primary qd-nav" id="qdNext">下一题 →</button>' +
        '</footer>' +
      '</div>' +
      '<div class="qd-sheet-mask" id="qdSheetMask" hidden>' +
        '<div class="qd-sheet">' +
          '<div class="qd-sheet-hd"><b>答题卡</b><span class="qd-sheet-info" id="qdSheetInfo"></span><button type="button" class="qd-icon-btn" id="qdSheetClose">关闭 ✕</button></div>' +
          '<div class="qd-sheet-legend"><span><i class="qd-dot ok"></i>答对</span><span><i class="qd-dot err"></i>答错</span><span><i class="qd-dot todo"></i>本轮未做</span><span>点题号直接跳转</span></div>' +
          '<div class="qd-sheet-grid" id="qdSheetGrid"></div>' +
          '<div class="qd-sheet-ft"><button type="button" class="btn ghost sm" id="qdSheetPrev">上一页</button><span id="qdSheetPage"></span><button type="button" class="btn ghost sm" id="qdSheetNext">下一页</button></div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(el);
    document.documentElement.classList.add("qd-lock");
    document.body.classList.add("qd-lock");

    document.getElementById("qdExit").onclick = requestExit;
    document.getElementById("qdPrev").onclick = goPrev;
    document.getElementById("qdNext").onclick = goNext;
    document.getElementById("qdSheet").onclick = openSheet;
    document.getElementById("qdSheetClose").onclick = closeSheet;
    document.getElementById("qdSheetMask").onclick = function(e){ if (e.target && e.target.id === "qdSheetMask") closeSheet(); };
    document.getElementById("qdSheetPrev").onclick = function(){ if (!ui) return; ui.sheetPage--; renderSheet(); };
    document.getElementById("qdSheetNext").onclick = function(){ if (!ui) return; ui.sheetPage++; renderSheet(); };
  }

  /* ---------- 头部进度 ---------- */
  function updateHeader(){
    if (!ui) return;
    var total = ui.list.length;
    var answered = Object.keys(ui.answers).length;
    var ok = 0;
    Object.keys(ui.answers).forEach(function(k){ if (ui.answers[k] && ui.answers[k].correct) ok++; });
    var cur = ui.mode === "start" ? (ui.savedIdx || 0) : (ui.finished ? total - 1 : ui.idx);
    cur = Math.max(0, Math.min(total - 1, cur));
    document.getElementById("qdScope").textContent = ui.scopeLabel;
    document.getElementById("qdTotal").textContent = total;
    document.getElementById("qdIdx").textContent = cur + 1;
    document.getElementById("qdAcc").textContent = answered ? Math.round(ok / answered * 100) + "%" : "—";
    var pct = ui.finished ? 100 : (total ? Math.round((cur + 1) / total * 100) : 0);
    document.getElementById("qdBar").style.width = pct + "%";
  }

  /* ---------- 开始/继续 ---------- */
  function openDrill(){
    if (!isQuizPage()) return;
    var sc = buildScope();
    if (!sc.list.length){ toast("当前筛选条件下没有题目，请调整筛选条件"); return; }
    injectCss();
    mountOverlay();

    var sess = readSess();
    var resumeIdx = -1;
    if (sess && !sess.finished && sess.sig === sc.sig && sess.total === sc.list.length &&
        typeof sess.idx === "number" && sess.idx > 0 && sess.idx < sc.list.length){
      var fi = indexOfId(sc.list, sess.qid);
      if (fi > 0 && fi < sc.list.length) resumeIdx = fi;
    }

    ui = {
      sig: sc.sig, scopeLabel: sc.label, list: sc.list, idx: 0,
      startedAt: Date.now(), answers: {}, xsel: new Set(),
      finished: false, mode: "question", sheetPage: 0,
      savedIdx: resumeIdx >= 0 ? resumeIdx : 0, resumeIdx: resumeIdx
    };
    drillOpen = true;
    updateHeader();

    if (resumeIdx > 0){
      ui.mode = "start";
      if (sess && sess.startedAt) ui.startedAt = sess.startedAt;
      renderStart(resumeIdx);
    } else {
      ui.idx = 0;
      ui.startedAt = Date.now();
      saveProgress();
      renderQuestion();
    }
  }

  function renderStart(resumeIdx){
    document.getElementById("qdBottom").style.display = "none";
    var body = document.getElementById("qdBody");
    body.innerHTML =
      '<div class="qd-center-card">' +
        '<div class="qd-big-ico">📖</div>' +
        '<h2>继续上次刷题？</h2>' +
        '<p class="qd-muted">' + esc(ui.scopeLabel) + ' · 共 ' + ui.list.length + ' 题</p>' +
        '<p>上次刷到 <b>第 ' + (resumeIdx + 1) + ' 题</b>，已完成 ' + resumeIdx + ' / ' + ui.list.length + ' 题。</p>' +
        '<div class="qd-start-actions">' +
          '<button type="button" class="btn primary" id="qdResume">继续上次（第 ' + (resumeIdx + 1) + ' 题）</button>' +
          '<button type="button" class="btn ghost" id="qdRestart">重新开始</button>' +
        '</div>' +
        '<button type="button" class="qd-linkbtn" id="qdBackList">返回自测练习</button>' +
      '</div>';
    body.scrollTop = 0;
    updateHeader();
    document.getElementById("qdResume").onclick = function(){
      ui.idx = resumeIdx;
      ui.startedAt = (readSess() && readSess().startedAt) || ui.startedAt || Date.now();
      ui.mode = "question";
      saveProgress();
      renderQuestion();
    };
    document.getElementById("qdRestart").onclick = function(){
      ui.idx = 0; ui.answers = {}; ui.finished = false; ui.startedAt = Date.now(); ui.mode = "question";
      saveProgress();
      renderQuestion();
    };
    document.getElementById("qdBackList").onclick = exitDrill;
  }

  /* ---------- 题目渲染 ---------- */
  function optClass(q, ans, oi){
    if (!ans) return "";
    var ai = window.quizAnsIdx(q);
    var chosen = Array.isArray(ans.chosen) ? ans.chosen : [ans.chosen];
    if (ai.indexOf(oi) >= 0) return "right";
    if (chosen.indexOf(oi) >= 0) return "wrong";
    return "dim";
  }

  function renderQuestion(keepScroll){
    if (!ui) return;
    var q = ui.list[ui.idx];
    if (!q){ showResult(); return; }
    ui.mode = "question";
    ui.xsel = new Set();
    var ans = ui.answers[q.id] || null;
    var body = document.getElementById("qdBody");
    var prevScroll = body.scrollTop;
    var isX = q.type === "X";
    var answered = !!ans;
    var optsHtml = (q.opts || []).map(function(o, oi){
      return '<div class="opt ' + optClass(q, ans, oi) + '" data-i="' + oi + '"><span class="k">' + letterOf(oi) + '</span><span>' + esc(window.expandQuizOpt ? window.expandQuizOpt(q, o) : o) + '</span></div>';
    }).join("");
    var qimg = "";
    if (q.type === "image" && q.image){
      qimg = '<div class="qz-img-wrap qd-img-wrap"><img class="qz-img" src="' + esc(q.image) + '" alt="体征图" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';"><div class="sign-img-fallback" style="display:none">图片待补</div></div>';
    }
    var typeTag = q.type ? '<span class="qz-type">' + esc(q.type === "image" ? "识图" : q.type) + '</span>' : "";
    var typeName = isX ? "多选题" : "单选题";
    var xHint = (isX && !answered) ? '<div class="qz-x-hint qd-xhint">多选题：可选多个选项，选完点“提交答案”</div>' : "";
    var xSubmit = (isX && !answered) ? '<button type="button" class="btn primary qd-submit" id="qdSubmit">提交答案</button>' : "";

    var ansHtml = "";
    if (answered){
      var ok = ans.correct;
      var lvName = { core: "核心", frequent: "常考", aware: "了解" };
      var kpNames = (q.kpIds || []).map(function(id){ return DATA.kp[id] ? DATA.kp[id].title : ""; }).filter(Boolean);
      var kpLine = "";
      if (kpNames.length || q.examLevel){
        kpLine = '<div class="qd-kp">本题考点：' + (q.examLevel ? (lvName[q.examLevel] || esc(q.examLevel)) : "—") + (kpNames.length ? " · " + kpNames.map(esc).join(" / ") : "") + '</div>';
      }
      var exp = q.explain ? esc(q.explain) : "（本题暂无解析）";
      ansHtml = '<div class="qd-result ' + (ok ? "ok" : "err") + '">' + (ok ? "✓ 回答正确" : "✗ 回答错误") + '</div>' +
        '<div class="ans show qd-ans"><b>答案：' + esc(window.quizAnsText ? window.quizAnsText(q) : "") + '</b>　' + exp + kpLine + '</div>';
    }

    var opsHtml = "";
    if (answered){
      var mark = markStateOf(q.id);
      var inMist = STATE.mistakes.some(function(x){ return x.id === "q:" + q.id; });
      opsHtml = '<div class="qd-ops">' +
        '<button type="button" class="btn sm succ" data-qd-fb="1"' + (mark ? ' style="display:none"' : "") + '>记住了</button>' +
        '<button type="button" class="btn sm danger" data-qd-fb="0"' + (mark ? ' style="display:none"' : "") + '>还不熟</button>' +
        '<button type="button" class="btn sm ghost" data-qd-redo="1">重做本题</button>' +
        (inMist ? '<button type="button" class="btn sm ghost qd-rm-mist" data-qd-rm="1">移出错题本</button>' : "") +
      '</div>';
    }

    body.innerHTML =
      '<div class="qd-qwrap"><div class="quiz-card qd-card">' +
        '<div class="qd-qmeta"><span class="qd-qno">第 ' + (ui.idx + 1) + ' 题</span>' + typeTag + '<span class="qd-qtype">' + typeName + '</span></div>' +
        '<div class="q qd-question">' + esc(q.q) + qimg + '</div>' +
        '<div class="opts qd-opts">' + optsHtml + '</div>' +
        xHint + xSubmit + ansHtml + opsHtml +
      '</div></div>';

    body.scrollTop = keepScroll ? prevScroll : 0;
    document.getElementById("qdBottom").style.display = "";
    var prev = document.getElementById("qdPrev");
    var next = document.getElementById("qdNext");
    prev.disabled = ui.idx <= 0;
    next.textContent = ui.idx >= ui.list.length - 1 ? "完成刷题" : "下一题 →";
    updateHeader();
    bindQuestion(q, ans);
    saveProgress();
  }

  function bindQuestion(q, ans){
    var card = qa("#qdBody .qd-card");
    if (!card) return;
    var opts = qall(".opt", card);

    if (!ans){
      if (q.type === "X"){
        opts.forEach(function(o){
          o.onclick = function(){
            var i = +o.dataset.i;
            if (ui.xsel.has(i)){
              ui.xsel.delete(i); o.classList.remove("sel");
              o.style.borderColor = ""; o.style.background = "";
            } else {
              ui.xsel.add(i); o.classList.add("sel");
              o.style.borderColor = "var(--primary)"; o.style.background = "var(--primaryBg)";
            }
          };
        });
        var sub = document.getElementById("qdSubmit");
        if (sub) sub.onclick = function(){
          var chosen = Array.from(ui.xsel).sort(function(a, b){ return a - b; });
          if (!chosen.length){ toast("请至少选择一个选项"); return; }
          finishAnswer(q, { chosen: chosen }, window.isRight(q, chosen), chosen);
        };
      } else {
        opts.forEach(function(o){
          o.onclick = function(){
            var i = +o.dataset.i;
            finishAnswer(q, { chosen: i }, window.isRight(q, i), i);
          };
        });
      }
      return;
    }

    /* 已作答：快捷评价 / 重做 / 移出错题本 */
    card.querySelectorAll("[data-qd-fb]").forEach(function(b){
      b.onclick = function(){
        var isM = b.dataset.qdFb === "1";
        schedule("q:" + q.id, isM); schedKps(q, isM);
        setQuizMark(q.id, isM ? "mastered" : "unfamiliar");
        save(); updateBadges();
        card.querySelectorAll("[data-qd-fb]").forEach(function(x){ x.style.display = "none"; });
        toast(isM ? "已标记为已掌握" : "已标记为还不熟");
      };
    });
    var redo = card.querySelector("[data-qd-redo]");
    if (redo) redo.onclick = function(){
      var m = markStateOf(q.id);
      if (m) setQuizMark(q.id, m);
      delete STATE.quiz[q.id];
      save(); updateBadges();
      delete ui.answers[q.id];
      renderQuestion(true);
    };
    var rm = card.querySelector("[data-qd-rm]");
    if (rm) rm.onclick = function(){
      STATE.mistakes = STATE.mistakes.filter(function(x){ return x.id !== "q:" + q.id; });
      save(); updateBadges();
      rm.remove();
      toast("已移出错题本");
    };
  }

  function finishAnswer(q, store, correct, chosen){
    gradeDrill(q, store, !!correct, chosen);
    ui.answers[q.id] = { correct: !!correct, chosen: chosen };
    renderQuestion(true);
  }

  /* ---------- 切题 ---------- */
  function goPrev(){
    if (!ui || ui.mode !== "question" || ui.idx <= 0) return;
    ui.idx--;
    ui.finished = false;
    renderQuestion();
  }
  function goNext(){
    if (!ui || ui.mode !== "question") return;
    if (ui.idx >= ui.list.length - 1){ showResult(); return; }
    ui.idx++;
    ui.finished = false;
    renderQuestion();
  }

  /* ---------- 结果页 ---------- */
  function showResult(){
    if (!ui) return;
    ui.finished = true;
    ui.mode = "result";
    var ids = Object.keys(ui.answers);
    var total = ui.list.length;
    var done = ids.length;
    var ok = 0;
    ids.forEach(function(id){ if (ui.answers[id] && ui.answers[id].correct) ok++; });
    var wrong = done - ok;
    var skipped = Math.max(0, total - done);
    var acc = done ? Math.round(ok / done * 100) + "%" : "—";
    var mins = Math.max(1, Math.round((Date.now() - ui.startedAt) / 60000));
    saveProgress();
    document.getElementById("qdBottom").style.display = "none";
    var body = document.getElementById("qdBody");
    body.innerHTML =
      '<div class="qd-center-card">' +
        '<div class="qd-big-ico">' + (wrong === 0 && done > 0 ? "🎉" : "📊") + '</div>' +
        '<h2>' + (wrong === 0 && done > 0 ? "本轮全部答对" : "本轮刷题完成") + '</h2>' +
        '<p class="qd-muted">' + esc(ui.scopeLabel) + '</p>' +
        '<div class="qd-res-grid">' +
          '<div class="qd-res-cell"><b>' + done + '</b><span>已做 / 共 ' + total + ' 题</span></div>' +
          '<div class="qd-res-cell ok"><b>' + ok + '</b><span>答对</span></div>' +
          '<div class="qd-res-cell err"><b>' + wrong + '</b><span>答错</span></div>' +
          '<div class="qd-res-cell"><b>' + acc + '</b><span>正确率</span></div>' +
        '</div>' +
        '<p class="qd-res-note">跳过 ' + skipped + ' 题 · 用时约 ' + mins + ' 分钟<br>答错的题已自动进入错题本并安排复习。</p>' +
        '<div class="qd-start-actions">' +
          (wrong > 0 ? '<button type="button" class="btn primary" id="qdResWrong">只重做本轮错题（' + wrong + ' 题）</button>' : "") +
          '<button type="button" class="btn ghost" id="qdResAgain">重新刷一遍</button>' +
          '<button type="button" class="btn ghost" id="qdResBack">返回自测练习</button>' +
        '</div>' +
      '</div>';
    body.scrollTop = 0;
    updateHeader();
    var bw = document.getElementById("qdResWrong");
    if (bw) bw.onclick = function(){
      var wrongList = ui.list.filter(function(q){ return ui.answers[q.id] && !ui.answers[q.id].correct; });
      if (!wrongList.length) return;
      ui.list = wrongList;
      ui.scopeLabel = "本轮错题 · 共 " + wrongList.length + " 题";
      ui.sig = "wrong|" + Date.now();
      ui.idx = 0; ui.answers = {}; ui.finished = false; ui.startedAt = Date.now(); ui.mode = "question";
      document.getElementById("qdScope").textContent = ui.scopeLabel;
      saveProgress();
      renderQuestion();
    };
    document.getElementById("qdResAgain").onclick = function(){
      ui.idx = 0; ui.answers = {}; ui.finished = false; ui.startedAt = Date.now(); ui.mode = "question";
      saveProgress();
      renderQuestion();
    };
    document.getElementById("qdResBack").onclick = exitDrill;
  }

  /* ---------- 答题卡 ---------- */
  function openSheet(){
    if (!ui || ui.mode !== "question") return;
    ui.sheetPage = Math.floor(ui.idx / SHEET_PAGE_SIZE);
    var mask = document.getElementById("qdSheetMask");
    if (!mask) return;
    mask.hidden = false;
    renderSheet();
  }
  function closeSheet(){
    var mask = document.getElementById("qdSheetMask");
    if (mask) mask.hidden = true;
  }
  function renderSheet(){
    if (!ui) return;
    var total = ui.list.length;
    var pages = Math.max(1, Math.ceil(total / SHEET_PAGE_SIZE));
    if (ui.sheetPage < 0) ui.sheetPage = 0;
    if (ui.sheetPage >= pages) ui.sheetPage = pages - 1;
    var start = ui.sheetPage * SHEET_PAGE_SIZE;
    var end = Math.min(total, start + SHEET_PAGE_SIZE);
    var html = "";
    for (var i = start; i < end; i++){
      var q = ui.list[i];
      var a = ui.answers[q.id];
      var cls = "qd-sq" + (a ? (a.correct ? " ok" : " err") : "") + (i === ui.idx ? " cur" : "");
      html += '<button type="button" class="' + cls + '" data-si="' + i + '">' + (i + 1) + '</button>';
    }
    var grid = document.getElementById("qdSheetGrid");
    grid.innerHTML = html;
    document.getElementById("qdSheetInfo").textContent = "本轮已做 " + Object.keys(ui.answers).length + " / " + total + " 题";
    document.getElementById("qdSheetPage").textContent = "第 " + (ui.sheetPage + 1) + " / " + pages + " 页";
    document.getElementById("qdSheetPrev").disabled = ui.sheetPage <= 0;
    document.getElementById("qdSheetNext").disabled = ui.sheetPage >= pages - 1;
    grid.querySelectorAll("[data-si]").forEach(function(b){
      b.onclick = function(){
        var i = +b.dataset.si;
        if (!ui || i < 0 || i >= ui.list.length) return;
        ui.idx = i;
        ui.finished = false;
        ui.mode = "question";
        closeSheet();
        renderQuestion();
      };
    });
  }

  /* ---------- 退出 ---------- */
  function requestExit(){
    if (!ui) { exitDrill(); return; }
    if ((ui.mode === "question" || ui.mode === "start") && !ui.finished){
      if (!window.confirm("退出刷题模式？刷题进度会自动保存，下次点「开始刷题」可继续。")) return;
    }
    exitDrill();
  }
  function closeOverlayOnly(){
    var ov = document.getElementById("qdOverlay");
    if (ov) ov.remove();
    document.documentElement.classList.remove("qd-lock");
    document.body.classList.remove("qd-lock");
    drillOpen = false;
  }
  function exitDrill(){
    if (!document.getElementById("qdOverlay")) { ui = null; drillOpen = false; return; }
    closeOverlayOnly();
    ui = null;
    var y = savedListScroll;
    try { if (typeof nav === "function") nav(); } catch (e) {}
    setTimeout(function(){ try { window.scrollTo(0, y); } catch (e) {} }, 180);
    setTimeout(function(){ try { window.scrollTo(0, y); } catch (e) {} }, 450);
  }

  /* ---------- 键盘快捷键 ---------- */
  function onKey(e){
    if (!drillOpen || !ui) return;
    var mask = document.getElementById("qdSheetMask");
    if (mask && !mask.hidden){
      if (e.key === "Escape"){ e.preventDefault(); closeSheet(); }
      return;
    }
    if (e.key === "Escape"){ e.preventDefault(); requestExit(); return; }
    if (ui.mode !== "question") return;
    var tag = e.target && e.target.tagName ? e.target.tagName : "";
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
    var q = ui.list[ui.idx];
    if (!q) return;
    var ans = ui.answers[q.id];
    if (e.key === "ArrowLeft"){
      e.preventDefault(); goPrev(); return;
    }
    if (e.key === "ArrowRight"){
      e.preventDefault();
      if (ui.answers[q.id]) goNext();
      else if (ui.idx < ui.list.length - 1){ ui.idx++; renderQuestion(); }
      return;
    }
    if (!ans){
      var n = -1;
      if (/^[1-9]$/.test(e.key)) n = +e.key - 1;
      else if (/^[a-eA-E]$/.test(e.key)) n = e.key.toUpperCase().charCodeAt(0) - 65;
      if (n >= 0 && n < (q.opts || []).length){
        e.preventDefault();
        var el = qa('#qdBody .opt[data-i="' + n + '"]');
        if (el) el.click();
      } else if (e.key === "Enter" && q.type === "X"){
        var sub = document.getElementById("qdSubmit");
        if (sub){ e.preventDefault(); sub.click(); }
      }
    } else if (e.key === "Enter"){
      e.preventDefault(); goNext();
    }
  }

  /* ---------- 观察页面切换，自动挂按钮 ---------- */
  var pending = false;
  function scheduleInject(){
    if (pending) return;
    pending = true;
    setTimeout(function(){
      pending = false;
      if (drillOpen || document.getElementById("qdOverlay")) return;
      injectCss();
      injectButton();
    }, 80);
  }
  window.addEventListener("hashchange", function(){
    if (document.getElementById("qdOverlay")) closeOverlayOnly();
    setTimeout(scheduleInject, 80);
    setTimeout(scheduleInject, 320);
  });
  document.addEventListener("keydown", onKey);
  var mo = new MutationObserver(scheduleInject);
  mo.observe(document.body, { childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scheduleInject);
  scheduleInject();
})();

;
// figs-diagnostics-ch1.js — 诊断学第一篇 常见症状 知识点配图挂载
// 仅挂与知识点完全重合的教材原图：
// 第一节 发热：六种典型热型曲线（图1-1～图1-6）
// 第十八节 黄疸：正常胆红素代谢过程图（图1-7）
// 图题已完整裁入图片（captionEmbedded:true），页面不再重复渲染一行图题；
// showFigs:true 只对已逐条核对通过的 kp 开启，旧配图数据保持隐藏。
(function(){
  if (typeof window === 'undefined' || typeof DATA === 'undefined' || !DATA.kp) return;

  var FIGS_FEVER = [
    {
      fig: 'fig-01',
      src: '教材/图/diagnostics/ch01/fig-01.jpg',
      caption: '图1-1 稽留热',
      w: 1226, h: 720,
      captionEmbedded: true
    },
    {
      fig: 'fig-02',
      src: '教材/图/diagnostics/ch01/fig-02.jpg',
      caption: '图1-2 弛张热',
      w: 1230, h: 783,
      captionEmbedded: true
    },
    {
      fig: 'fig-03',
      src: '教材/图/diagnostics/ch01/fig-03.jpg',
      caption: '图1-3 间歇热',
      w: 1226, h: 726,
      captionEmbedded: true
    },
    {
      fig: 'fig-04',
      src: '教材/图/diagnostics/ch01/fig-04.jpg',
      caption: '图1-4 波状热',
      w: 1255, h: 561,
      captionEmbedded: true
    },
    {
      fig: 'fig-05',
      src: '教材/图/diagnostics/ch01/fig-05.jpg',
      caption: '图1-5 回归热',
      w: 1218, h: 916,
      captionEmbedded: true
    },
    {
      fig: 'fig-06',
      src: '教材/图/diagnostics/ch01/fig-06.jpg',
      caption: '图1-6 不规则热',
      w: 1208, h: 699,
      captionEmbedded: true
    }
  ];

  var FIGS_BILIRUBIN = [
    {
      fig: 'fig-07',
      src: '教材/图/diagnostics/ch01/fig-07.jpg',
      caption: '图1-7 正常胆红素代谢过程图',
      w: 1206, h: 1055,
      captionEmbedded: true
    }
  ];

  var fever = DATA.kp['kp-diagnostics-fever-05'];
  if (fever) {
    fever.figs = FIGS_FEVER;
    fever.showFigs = true;
  }

  ['kp-diagnostics-jaundice-01', 'kp-diagnostics-jaundice-04'].forEach(function(id){
    var k = DATA.kp[id];
    if (k) {
      k.figs = FIGS_BILIRUBIN;
      k.showFigs = true;
    }
  });
})();

;
