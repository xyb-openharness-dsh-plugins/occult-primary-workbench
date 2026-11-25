/* 35 号 · 临床试验展示层粗筛纯函数（小寻宝 · 原发不明肿瘤 CUP）
 * 规则：
 * 1. 可被 Node new Function 直接加载（无 ESM import/export 语法）；
 * 2. 函数签名不接收靶点参数，仅从患者已确认档案字段与试验快照真实字段（title/studyType）对照；
 * 3. 待确认字段按 0 计（不送分），可对照项 < 2 不给百分数（返回 pct: null）；
 * 4. 证据链三态（match / mismatch / unknown），mismatch(✕) 与 unknown(?) 排在前面。
 */
(function (global) {
  'use strict';

  var CUP_TITLE_RE = /(unknown primary|occult primary|cup\b|原发不明|不明原发|多原发和不明|tissue-agnostic|pan-tumor|basket|实体瘤)/i;
  var STRICT_CUP_RE = /(unknown primary|occult primary|cup\b|原发不明|不明原发)/i;
  var INTERVENTIONAL_RE = /interventional|干预/i;
  var OBSERVATIONAL_RE = /observational|观察/i;

  function normText(v) {
    return String(v == null ? '' : v).trim();
  }

  function statusRank(s) {
    if (s === 'mismatch') return 0;
    if (s === 'unknown') return 1;
    return 2;
  }

  function matchTrial(profileFacts, trial) {
    var facts = profileFacts && typeof profileFacts === 'object' ? profileFacts : {};
    var title = normText(trial && trial.title);
    var studyType = normText(trial && trial.studyType);
    var evidence = [];

    // 1. 疾病/瘤种关联对照（读 title）
    var conditionNote = normText(facts.conditionNote);
    if (!conditionNote) {
      evidence.push({
        label: '疾病范围对照',
        status: 'unknown',
        patientValue: '档案未填写已确认诊断描述（条目无法结构化）',
        requirement: title || '研究标题未标明',
        source: '档案基础字段 · 待确认'
      });
    } else if (STRICT_CUP_RE.test(title) || (CUP_TITLE_RE.test(title) && /原发不明|CUP|Occult/i.test(conditionNote))) {
      evidence.push({
        label: '疾病范围对照',
        status: 'match',
        patientValue: conditionNote,
        requirement: '标题命中原发不明肿瘤 / 跨瘤种研究范围',
        source: '已确认病理/诊断记录'
      });
    } else {
      evidence.push({
        label: '疾病范围对照',
        status: 'mismatch',
        patientValue: conditionNote,
        requirement: title ? ('标题「' + title.slice(0, 48) + '」未见 CUP 关键词') : '研究标题缺失',
        source: '已确认病理/诊断记录'
      });
    }

    // 2. 研究类型对照（读 studyType）
    var preferInterventional = facts.preferInterventional;
    if (preferInterventional === undefined || preferInterventional === null || !studyType) {
      evidence.push({
        label: '研究类型对照',
        status: 'unknown',
        patientValue: preferInterventional == null ? '未设定是否优先干预性研究' : String(preferInterventional),
        requirement: studyType || '研究类型字段缺失（条目无法结构化）',
        source: '患者偏好 / 快照 studyType'
      });
    } else if ((preferInterventional && INTERVENTIONAL_RE.test(studyType)) || (!preferInterventional && OBSERVATIONAL_RE.test(studyType))) {
      evidence.push({
        label: '研究类型对照',
        status: 'match',
        patientValue: preferInterventional ? '关注干预性治疗研究' : '关注观察性/随访研究',
        requirement: studyType,
        source: '快照 studyType'
      });
    } else {
      evidence.push({
        label: '研究类型对照',
        status: 'mismatch',
        patientValue: preferInterventional ? '关注干预性治疗研究' : '关注观察性/随访研究',
        requirement: studyType,
        source: '快照 studyType'
      });
    }

    // 3. 病理/分型已确认状态对照
    var pathologyConfirmed = normText(facts.pathologyConfirmed);
    if (!pathologyConfirmed) {
      evidence.push({
        label: '病理与分型记录',
        status: 'unknown',
        patientValue: '待确认（尚未登记已确认病理/IHC结果）',
        requirement: '临床研究通常要求明确的病理组织学证据',
        source: '溯源与检查记录 · 待确认'
      });
    } else if (/已确认|腺癌|鳞癌|神经内分泌|低分化/.test(pathologyConfirmed)) {
      evidence.push({
        label: '病理与分型记录',
        status: 'match',
        patientValue: pathologyConfirmed,
        requirement: '需具备已确认病理报告（具体亚型以研究方案为准）',
        source: '溯源与检查记录'
      });
    } else {
      evidence.push({
        label: '病理与分型记录',
        status: 'mismatch',
        patientValue: pathologyConfirmed,
        requirement: '需明确恶性肿瘤病理依据',
        source: '溯源与检查记录'
      });
    }

    // 4. 分子/基因检测信息对照（仅基于已确认字段）
    var genomicStatus = normText(facts.genomicStatus);
    if (!genomicStatus) {
      evidence.push({
        label: '分子/基因检测',
        status: 'unknown',
        patientValue: '待确认（未登记 90 基因或 NGS 结果）',
        requirement: '部分 CUP 精准试验要求 NGS 靶点或基因谱分层',
        source: '分子检测记录 · 待确认'
      });
    } else if (/已完成|MSI-H|TMB-H|NTRK|BRAF|RET|HER2|90基因/i.test(genomicStatus)) {
      evidence.push({
        label: '分子/基因检测',
        status: 'match',
        patientValue: genomicStatus,
        requirement: '具备分子检测记录供入组初筛核对',
        source: '分子检测记录'
      });
    } else {
      evidence.push({
        label: '分子/基因检测',
        status: 'unknown',
        patientValue: genomicStatus,
        requirement: '无法自动匹配具体靶点条件（需人工核对方案原文）',
        source: '分子检测记录'
      });
    }

    var matched = 0;
    var comparable = 0;
    var unknownCount = 0;
    for (var i = 0; i < evidence.length; i++) {
      if (evidence[i].status === 'match') {
        matched++;
        comparable++;
      } else if (evidence[i].status === 'mismatch') {
        comparable++;
      } else {
        unknownCount++;
      }
    }

    evidence.sort(function (a, b) {
      return statusRank(a.status) - statusRank(b.status);
    });

    var pct = comparable < 2 ? null : Math.round((matched / comparable) * 100);
    var tier = 'insufficient';
    var tierLabel = '待补充';
    if (pct !== null) {
      if (pct >= 75) { tier = 'high'; tierLabel = '字段都对得上'; }
      else if (pct >= 50) { tier = 'medium'; tierLabel = '部分对得上'; }
      else { tier = 'low'; tierLabel = '仅少量对得上'; }
    }

    return {
      pct: pct,
      matched: matched,
      comparable: comparable,
      unknownCount: unknownCount,
      tier: tier,
      tierLabel: tierLabel,
      denomText: matched + ' / ' + comparable + ' 项对得上 · ' + unknownCount + ' 项待确认',
      evidence: evidence,
      disclaimer: '不是入组资格：仅按已登记字段粗筛，未核对完整入排标准，需问你的医生并核对官方登记原文。'
    };
  }

  global.TrialMatch = {
    matchTrial: matchTrial
  };
})(typeof window !== 'undefined' ? window : globalThis);
