/* 小寻宝（SeekPal）· 原发不明肿瘤患者工作台 · 唯一演示数据源（合成示例） */
(function (global) {
  'use strict';

  var APP_INFO = {
    slug: 'occult-primary',
    brandZh: '小寻宝',
    brandEn: 'SeekPal',
    title: '小寻宝 · 原发不明肿瘤患者工作台',
    version: '0.2.2',
    notice: '以下「合成示例」档案仅供界面演示，不代表真实病例；所有指标分级与试验对照均需主诊医生核对。'
  };

  var METRIC_GROUPS = [
    { key: 'tumor_markers', title: '肿瘤标志物', order: 1, desc: '仅作随访趋势观察，单项升高不反推原发灶' },
    { key: 'blood_routine', title: '血常规（含 CTCAE v5.0 绝对阈值）', order: 2, desc: '中性粒细胞、血小板、血红蛋白按绝对值对照 CTCAE v5.0' },
    { key: 'organ_function', title: '肝肾与营养功能', order: 3, desc: '涉及 ×ULN 项在未取得机构参考上限前不近似分级' },
    { key: 'symptom_scores', title: '身体感受与生活影响（离散节点）', order: 4, desc: '主观自评仅画离散节点，不作连线插值' }
  ];

  var METRIC_DEFS = [
    { code: 'cea', title: '癌胚抗原 CEA', unit: 'ng/mL', group: 'tumor_markers', kind: 'numeric', refRange: '0–5.0', ctcae: null },
    { code: 'ca199', title: '糖类抗原 CA19-9', unit: 'U/mL', group: 'tumor_markers', kind: 'numeric', refRange: '0–37.0', ctcae: null },
    { code: 'ca125', title: '糖类抗原 CA125', unit: 'U/mL', group: 'tumor_markers', kind: 'numeric', refRange: '0–35.0', ctcae: null },
    { code: 'ldh', title: '乳酸脱氢酶 LDH', unit: 'U/L', group: 'tumor_markers', kind: 'numeric', refRange: '120–250', ctcae: null },
    { code: 'wbc', title: '白细胞 WBC', unit: '10⁹/L', group: 'blood_routine', kind: 'numeric', refRange: '3.5–9.5', ctcae: null },
    { code: 'anc', title: '中性粒细胞 ANC', unit: '10⁹/L', group: 'blood_routine', kind: 'numeric', refRange: '1.8–6.3', ctcae: 'ANC_ABS' },
    { code: 'plt', title: '血小板 PLT', unit: '10⁹/L', group: 'blood_routine', kind: 'numeric', refRange: '125–350', ctcae: 'PLT_ABS' },
    { code: 'hb', title: '血红蛋白 Hb', unit: 'g/L', group: 'blood_routine', kind: 'numeric', refRange: '115–150', ctcae: 'HB_ABS' },
    { code: 'alb', title: '白蛋白 Alb', unit: 'g/L', group: 'organ_function', kind: 'numeric', refRange: '40–55', ctcae: null },
    { code: 'alt', title: '谷丙转氨酶 ALT', unit: 'U/L', group: 'organ_function', kind: 'numeric', refRange: '7–40', ctcae: null },
    { code: 'cr', title: '肌酐 Cr', unit: 'μmol/L', group: 'organ_function', kind: 'numeric', refRange: '41–81', ctcae: null },
    { code: 'fatigue_score', title: '乏力自评（0–10）', unit: '分', group: 'symptom_scores', kind: 'categorical', refRange: '0–10 主观', ctcae: null }
  ];

  var PROFILES = {
    'cup-a': {
      profileKey: 'cup-a',
      name: '林先生（合成示例 · 初诊待溯源）',
      tag: '合成示例 · 溯源检查期',
      is_demo: 1,
      createdOn: '2026-10-18',
      meta: {
        stageLabel: '溯源检查第 18 天（合成示例）',
        subtypeNote: '待确认（锁骨上淋巴结穿刺见低分化腺癌，IHC 与 90 基因检测等待中）',
        conditionNote: '原发不明转移性腺癌（待进一步溯源）',
        pathologyConfirmed: '已确认锁骨上淋巴结穿刺低分化腺癌（CK7+/TTF-1-）',
        genomicStatus: '90基因检测与NGS已送检（待出报告）',
        preferInterventional: true
      },
      actionPlan: [
        '核对第一轮免疫组化（CK7/CK20/TTF-1/CDX2）完整纸质报告',
        '跟进 FDG PET-CT 预约与 90 基因检测出报告时间',
        '下次就诊前整理「是否属于有利亚型」提问清单'
      ],
      workups: [
        { id: 'w-a1', date: '2026-10-08', category: '病理与IHC', title: '右锁骨上淋巴结粗针穿刺', result: '低分化腺癌；CK7(+)、CK20(-)、TTF-1(-)', status: '已确认', source: '示例甲院病理科' },
        { id: 'w-a2', date: '2026-10-14', category: '影像学', title: '胸腹盆增强 CT', result: '纵隔及腹膜后多发淋巴结肿大，未见明确原发占位', status: '已确认', source: '示例甲院影像科' },
        { id: 'w-a3', date: '2026-10-16', category: '分子溯源', title: '90基因组织起源检测 + NGS panel', result: '样本已送检，预计 10 个工作日', status: '待确认', source: '示例检测中心' }
      ],
      labs: [
        { id: 'la-1', code: 'cea', value: 18.4, unit: 'ng/mL', date: '2026-10-09', org: '示例甲院', method: '化学发光', refRange: '0–5.0', source: '初诊血检' },
        { id: 'la-2', code: 'ldh', value: 268, unit: 'U/L', date: '2026-10-09', org: '示例甲院', method: '酶法', refRange: '120–250', source: '初诊血检' },
        { id: 'la-3', code: 'anc', value: 3.8, unit: '10⁹/L', date: '2026-10-09', org: '示例甲院', method: '流式', refRange: '1.8–6.3', source: '初诊血检' },
        { id: 'la-4', code: 'hb', value: 124, unit: 'g/L', date: '2026-10-09', org: '示例甲院', method: '比色法', refRange: '115–150', source: '初诊血检' },
        { id: 'la-5', code: 'fatigue_score', value: 4, unit: '分', date: '2026-10-16', org: '居家自评', method: 'NRS 0-10', refRange: '0–10', source: '患者自记' }
      ],
      treatments: [
        { id: 'ta-1', kind: 'biopsy', date: '2026-10-08', endDate: '2026-10-08', title: '右锁骨上淋巴结活检穿刺', category: '检查/手术事件', detail: '获取组织用于病理形态、IHC 与基因检测', status: '已完成', org: '示例甲院' }
      ],
      questions: [
        { id: 'qa-1', date: '2026-10-17', text: '在等待 90 基因和 PET-CT 期间，是否需要补充胃肠镜排除消化道原发？', status: '待问医生', is_private: false }
      ],
      hospitals: [
        { id: 'ha-1', name: '示例甲院（肿瘤内科 / 病理科）', role: '首诊与穿刺医院', note: '已留存病理切片号，供会诊借片使用' }
      ],
      reports: [
        { id: 'ra-1', title: '淋巴结穿刺病理及第一轮 IHC 报告', date: '2026-10-08', type: '病理报告', status: '已整理', source: '手工录入（合成示例）' },
        { id: 'ra-2', title: '初诊肿瘤标志物与血常规化验单', date: '2026-10-09', type: '检验报告', status: '已整理', source: '手工录入（合成示例）' }
      ],
      mind: [
        { id: 'ma-1', kind: 'feel', role: '患者', date: '2026-10-17', text: '一直查不到原发部位在哪里，等基因报告这几天睡不太踏实。', impact: '睡眠受影响', is_private: false },
        { id: 'ma-2', kind: 'burden', role: '照护者（配偶）', date: '2026-10-18', text: '请假陪跑了两家医院挂号借病理切片，需要提前安排下周工作交接。', impact: '请假陪诊', is_private: false }
      ],
      savedTrials: []
    },
    'cup-b': {
      profileKey: 'cup-b',
      name: '周女士（合成示例 · 多周期随访）',
      tag: '合成示例 · 长期随访期',
      is_demo: 1,
      createdOn: '2026-05-12',
      meta: {
        stageLabel: '确诊随访第 168 天（合成示例）',
        subtypeNote: '已确认分子检测（MSI-H 阴性，TMB 6.2 mut/Mb；90 基因提示倾向消化道来源，MDT 讨论中）',
        conditionNote: '原发不明腺癌（腹膜后及肝多发转移，CUP）',
        pathologyConfirmed: '已确认腹膜后淋巴结腺癌（CK7-/CK20+/CDX2+）',
        genomicStatus: '已完成 90基因与NGS检测（BRAF野生型，HER2阴性）',
        preferInterventional: true
      },
      actionPlan: [
        '第 4 周期前复查血常规（重点看 ANC 与 PLT 恢复情况）',
        '携带 CEA/CA19-9 全期趋势图与主诊医生讨论是否调整周期间隔',
        '核对 1 项已收藏的 CUP 临床研究入排原文'
      ],
      workups: [
        { id: 'w-b1', date: '2026-05-15', category: '病理与IHC', title: '腹膜后肿物穿刺 + 扩充 IHC', result: '腺癌；CK7(-)、CK20(+)、CDX2(+)、SATB2(弱+)', status: '已确认', source: '示例乙院病理科' },
        { id: 'w-b2', date: '2026-05-24', category: '分子溯源', title: '90基因表达谱 + 520基因 NGS', result: '90基因提示结直肠/下消化道谱系倾向；MSS、TMB-L、RAS/BRAF野生型', status: '已确认', source: '示例基因实验室' },
        { id: 'w-b3', date: '2026-06-02', category: '内镜排查', title: '胃镜 + 肠镜检查', result: '未见明确原发黏膜占位病灶', status: '已确认', source: '示例乙院内镜中心' }
      ],
      labs: [
        { id: 'lb-1', code: 'cea', value: 64.2, unit: 'ng/mL', date: '2026-05-16', org: '示例乙院', method: '化学发光', refRange: '0–5.0', source: '基线' },
        { id: 'lb-2', code: 'cea', value: 48.5, unit: 'ng/mL', date: '2026-06-28', org: '示例乙院', method: '化学发光', refRange: '0–5.0', source: '2周期后' },
        { id: 'lb-3', code: 'cea', value: 31.8, unit: 'ng/mL', date: '2026-08-15', org: '示例乙院', method: '化学发光', refRange: '0–5.0', source: '4周期后' },
        { id: 'lb-4', code: 'cea', value: 26.4, unit: 'ng/mL', date: '2026-10-12', org: '示例乙院', method: '化学发光', refRange: '0–5.0', source: '近期复查' },
        { id: 'lb-5', code: 'ca199', value: 185.0, unit: 'U/mL', date: '2026-05-16', org: '示例乙院', method: '化学发光', refRange: '0–37.0', source: '基线' },
        { id: 'lb-6', code: 'ca199', value: 112.0, unit: 'U/mL', date: '2026-06-28', org: '示例乙院', method: '化学发光', refRange: '0–37.0', source: '2周期后' },
        { id: 'lb-7', code: 'ca199', value: 68.4, unit: 'U/mL', date: '2026-08-15', org: '示例乙院', method: '化学发光', refRange: '0–37.0', source: '4周期后' },
        { id: 'lb-8', code: 'ca199', value: 54.2, unit: 'U/mL', date: '2026-10-12', org: '示例乙院', method: '化学发光', refRange: '0–37.0', source: '近期复查' },
        { id: 'lb-9', code: 'ldh', value: 342, unit: 'U/L', date: '2026-05-16', org: '示例乙院', method: '酶法', refRange: '120–250', source: '基线' },
        { id: 'lb-10', code: 'ldh', value: 238, unit: 'U/L', date: '2026-08-15', org: '示例乙院', method: '酶法', refRange: '120–250', source: '4周期后' },
        { id: 'lb-11', code: 'ldh', value: 215, unit: 'U/L', date: '2026-10-12', org: '示例乙院', method: '酶法', refRange: '120–250', source: '近期复查' },
        { id: 'lb-12', code: 'anc', value: 3.4, unit: '10⁹/L', date: '2026-05-16', org: '示例乙院', method: '流式', refRange: '1.8–6.3', source: '基线' },
        { id: 'lb-13', code: 'anc', value: 1.25, unit: '10⁹/L', date: '2026-07-08', org: '示例乙院', method: '流式', refRange: '1.8–6.3', source: '化疗后骨髓抑制期' },
        { id: 'lb-14', code: 'anc', value: 2.6, unit: '10⁹/L', date: '2026-10-12', org: '示例乙院', method: '流式', refRange: '1.8–6.3', source: '近期复查' },
        { id: 'lb-15', code: 'plt', value: 198, unit: '10⁹/L', date: '2026-05-16', org: '示例乙院', method: '阻抗法', refRange: '125–350', source: '基线' },
        { id: 'lb-16', code: 'plt', value: 68, unit: '10⁹/L', date: '2026-07-08', org: '示例乙院', method: '阻抗法', refRange: '125–350', source: '化疗后复查' },
        { id: 'lb-17', code: 'plt', value: 146, unit: '10⁹/L', date: '2026-10-12', org: '示例乙院', method: '阻抗法', refRange: '125–350', source: '近期复查' },
        { id: 'lb-18', code: 'hb', value: 112, unit: 'g/L', date: '2026-05-16', org: '示例乙院', method: '比色法', refRange: '115–150', source: '基线' },
        { id: 'lb-19', code: 'hb', value: 94, unit: 'g/L', date: '2026-07-08', org: '示例乙院', method: '比色法', refRange: '115–150', source: '化疗期' },
        { id: 'lb-20', code: 'hb', value: 108, unit: 'g/L', date: '2026-10-12', org: '示例乙院', method: '比色法', refRange: '115–150', source: '近期复查' },
        { id: 'lb-21', code: 'alb', value: 38.4, unit: 'g/L', date: '2026-10-12', org: '示例乙院', method: '溴甲酚绿', refRange: '40–55', source: '单点复查' },
        { id: 'lb-22', code: 'fatigue_score', value: 6, unit: '分', date: '2026-07-08', org: '居家自评', method: 'NRS 0-10', refRange: '0–10', source: '化疗后第5天' },
        { id: 'lb-23', code: 'fatigue_score', value: 3, unit: '分', date: '2026-10-12', org: '居家自评', method: 'NRS 0-10', refRange: '0–10', source: '间歇期自评' }
      ],
      treatments: [
        { id: 'tb-1', kind: 'biopsy', date: '2026-05-15', endDate: '2026-05-15', title: '腹膜后穿刺活检', category: '检查/手术事件', detail: '获取组织确认腺癌并送检 90 基因与 NGS', status: '已完成', org: '示例乙院' },
        { id: 'tb-2', kind: 'systemic', date: '2026-06-08', endDate: '2026-08-20', title: '部位特异性系统方案（卡培他滨+奥沙利铂 4 周期）', category: '系统治疗阶段', detail: 'MDT 结合 90 基因与 IHC 倾向后制定，按周期监测血象', status: '已完成阶段', org: '示例乙院肿瘤科' },
        { id: 'tb-3', kind: 'systemic', date: '2026-09-05', endDate: '2026-10-20', title: '维持随访与局部评估阶段', category: '系统治疗阶段', detail: '每 6 周复查肿瘤标志物与影像评估', status: '进行中', org: '示例乙院肿瘤科' }
      ],
      questions: [
        { id: 'qb-1', date: '2026-10-14', text: '血小板 7 月曾降到 68，后续如果调整药物剂量或间隔该怎么把握？', status: '待问医生', is_private: false },
        { id: 'qb-2', date: '2026-10-15', text: '目前 4 周期后指标下降平稳，下一步维持治疗大概要持续多久？', status: '已沟通', is_private: false }
      ],
      hospitals: [
        { id: 'hb-1', name: '示例乙院（肿瘤综合科）', role: '主诊医院', note: 'MDT 团队会诊单位' },
        { id: 'hb-2', name: '示例社区卫生服务中心', role: '血常规就近复查点', note: '每周三查血常规传回主诊团队' }
      ],
      reports: [
        { id: 'rb-1', title: '90基因组织起源 + 520基因 NGS 报告', date: '2026-05-24', type: '分子报告', status: '已整理', source: '手工录入（合成示例）' },
        { id: 'rb-2', title: '2026-10 复查血常规与肿瘤标志物汇总', date: '2026-10-12', type: '检验报告', status: '已整理', source: '手工录入（合成示例）' }
      ],
      mind: [
        { id: 'mb-1', kind: 'feel', role: '患者', date: '2026-10-14', text: '看到 CEA 和 CA19-9 连续下降安心不少，但每次等 CT 复查前还是会紧张。', impact: '复查前焦虑', is_private: false },
        { id: 'mb-2', kind: 'burden', role: '照护者（子女）', date: '2026-10-15', text: '外地陪诊租房与误工压力较大，需要了解医保异地备案和慢病报销节点。', impact: '异地陪诊与经济统筹', is_private: false },
        { id: 'mb-3', kind: 'private', role: '患者', date: '2026-10-16', text: '【私密备忘】不想让家里老人看到我写下的后事安排与保险密码清单，仅自己留存。', impact: '个人隐私', is_private: true }
      ],
      savedTrials: [
        { trialKey: 'FICTIONAL-CUP-01', savedOn: '2026-10-10', state: '准备问' }
      ]
    }
  };

  var FICTIONAL_TRIALS = [
    {
      trialKey: 'FICTIONAL-CUP-01',
      fictional: true,
      title: '【虚构示例】基于基因表达谱溯源的原发不明腺癌部位特异性治疗观察研究',
      studyType: 'Interventional',
      phase: 'Phase 2',
      status: 'RECRUITING',
      country: 'China',
      sponsor: '示例学术中心（虚构）',
      registryNumbers: [],
      sourceUrl: '',
      note: '仅用于演示匹配卡片结构，不含真实临床登记号。'
    },
    {
      trialKey: 'FICTIONAL-CUP-02',
      fictional: true,
      title: '【虚构示例】晚期实体瘤与原发不明肿瘤患者随访生活质量队列研究',
      studyType: 'Observational',
      phase: 'N/A',
      status: 'RECRUITING',
      country: 'Global',
      sponsor: '示例肿瘤登记网络（虚构）',
      registryNumbers: [],
      sourceUrl: '',
      note: '仅用于演示观察性研究对照差异，不含真实临床登记号。'
    }
  ];

  var SNAPSHOT_META = {
    snapshotDate: '2026-11-25',
    recordCount: 110,
    relevant: 19,
    channels: [
      { sourceId: 'chinadrugtrials', state: 'DENIED' },
      { sourceId: 'xyb_chinadrugtrials_archive', state: 'NO_RESULTS' },
      { sourceId: 'chictr_online', state: 'NEEDS_SETUP' },
      { sourceId: 'chictr_pancreatic_archive', state: 'NEEDS_SETUP' },
      { sourceId: 'ctv', state: 'SUCCESS' },
      { sourceId: 'ictrp', state: 'SUCCESS' }
    ]
  };

  var REAL_SAMPLE_TRIALS = [
    {
      trialKey: 'ictrp:ChiCTR2300072030',
      fictional: false,
      title: 'Diagnostic value of linear array endoscopic ultrasound guided transrectal biopsy of peritoneal nodules in unknown primary peritoneal metastatic carcinoma',
      studyType: 'Unknown',
      status: '登记状态，未核实',
      country: 'ictrp',
      sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=ChiCTR2300072030'
    },
    {
      trialKey: 'ictrp:ChiCTR2600130276',
      fictional: false,
      title: 'Occult Primary Sarcomatoid Carcinoma Presenting as Multiple Cutaneous Nodules: A Case Report of Fulminant Fatal Metastasis',
      studyType: 'Unknown',
      status: '登记状态，未核实',
      country: 'ictrp',
      sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=ChiCTR2600130276'
    },
    {
      trialKey: 'ictrp:CTIS2023-505592-69-00',
      fictional: false,
      title: '[18F]F-FAPI PET-CT to Identify Carcinoma of Unknown Primary origin',
      studyType: 'Unknown',
      status: '登记状态，未核实',
      country: 'ictrp',
      sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=CTIS2023-505592-69-00'
    },
    {
      trialKey: 'ictrp:CTIS2025-523055-55-00',
      fictional: false,
      title: 'A phase II, open-label, randomized, multi-center study comparing the efficacy and safety of Sacituzumab govitecan versus investigator\'s choice in patients with cancer of unknown primary (CUP) who are relapsed after or refractory to platinum-based chemotherapy (SACICUP) - SACICUP',
      studyType: 'Unknown',
      status: '登记状态，未核实',
      country: 'ictrp',
      sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=CTIS2025-523055-55-00'
    }
  ];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  global.DEMO_DATA = {
    APP_INFO: APP_INFO,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    PROFILES: PROFILES,
    FICTIONAL_TRIALS: FICTIONAL_TRIALS,
    REAL_SAMPLE_TRIALS: REAL_SAMPLE_TRIALS,
    SNAPSHOT_META: SNAPSHOT_META,
    clone: clone
  };
})(typeof window !== 'undefined' ? window : globalThis);
