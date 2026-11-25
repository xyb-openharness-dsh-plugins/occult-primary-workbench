/* 36 号 · 疾病概要数据（小寻宝 · 原发不明肿瘤 CUP） */
(function (global) {
  'use strict';

  global.DISEASE_PRIMER = {
    title: '原发不明肿瘤（Occult Primary / CUP）',
    subtitle: '第 ② 层患者向解释 · 不构成诊断或治疗选择 · 具体方案请以主诊医生评估为准',
    disclaimer: '本页仅用于帮助患者与家属理解公开医学资料与就诊沟通背景；「选哪个方案 / 是否适合某项治疗」固定出口：这一句需要问你的医生。',
    sections: [
      {
        id: 'definition',
        title: '定义',
        intro: '原发不明肿瘤（Cancer of Unknown Primary, CUP）是指经过规范的病史采集、体格检查、实验室检查、影像学（如增强 CT、FDG PET-CT）及病理形态学与免疫组化（IHC）检测后，仍未能明确最初原发部位的转移性恶性肿瘤。',
        points: [
          '约占所有恶性肿瘤的 2%–5%，并非单一疾病，而是一组异质性较强的转移性肿瘤统称。',
          '「原发不明」不等于没有查过或无法治疗，核心第一步是完成阶梯式病理与分子溯源，区分「有利亚型」与「不利亚型」。',
          '本工作台仅记录已确认的病理、检验与检查事实，不推断原发灶归属。'
        ],
        sources: [
          {
            org: 'NCCN',
            doc: 'Occult Primary (Cancer of Unknown Primary) Guidelines',
            version: 'v2.2025（官方入口页，需注册）',
            url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1451',
            entry: true,
            kind: 'hub',
            note: '官方指南入口页（需自行注册登录阅读全文；本台未取得 PDF 原件）'
          }
        ]
      },
      {
        id: 'evidence',
        title: '医学资料规范和指南情况',
        intro: '目前国际与国内主要肿瘤学会均已发布原发不明肿瘤专项诊疗指南或共识，核心强调「标准化溯源」与「分型施治」。',
        points: [
          'NCCN Occult Primary v2.2025：按临床表现与转移部位给出阶梯式免疫组化（CK7/CK20/组织特异性标志物）及影像学评估路径。',
          'ESMO 2023 CUP 指南：进一步细化定义，新增「肾细胞样 CUP」与「寡转移 CUP」有利亚型，并明确分子谱检测在临床研究框架下的应用。',
          '中国 CSCO / CACA 多原发和不明原发肿瘤（CMUP）专家共识：结合国内病理与基因检测可及性，规范溯源流程；涉及具体药物国内适应证时，需核对 NMPA 官方说明书并询问主诊医生。'
        ],
        sources: [
          {
            org: 'NCCN',
            doc: 'Occult Primary Guidelines Hub',
            version: 'v2.2025',
            url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1451',
            entry: true,
            kind: 'hub',
            note: '需在 NCCN 官网注册后查看；本台未取得全文 PDF'
          },
          {
            org: 'ESMO / PubMed',
            doc: 'ESMO Clinical Practice Guideline for Cancers of Unknown Primary Site (2023)',
            version: 'PMID 36549368（未取得期刊全文，据 PubMed 题录）',
            secondaryUrl: 'https://pubmed.ncbi.nlm.nih.gov/36549368/',
            original: false,
            note: 'Annals of Oncology 官网返回 403，本条链接为 PubMed 官方题录与摘要页'
          }
        ]
      },
      {
        id: 'landscape',
        title: '目前治疗全景概要',
        ordering: {
          mode: 'source-order',
          sourceUrl: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1451',
          rationale: '按 NCCN Occult Primary 指南分类框架依次呈现，不作方案优劣排序'
        },
        intro: '临床上通常先区分「有利亚型（约 15%–20%）」与「不利亚型（约 80%–85%）」，再结合分子靶点特征与患者体能状态制定策略。',
        points: [
          '有利亚型（如孤立腋窝淋巴结腺癌、女性腹膜浆液性乳头状癌、颈部鳞癌、神经内分泌型、寡转移等）：常参照对应疑似原发部位的规范开展局部手术/放疗或部位特异性系统治疗。',
          '不利亚型：传统以铂类为基础的双药经验性化疗为主；近年在条件允许时，部分患者可经多学科团队（MDT）评估基因表达谱溯源或 NGS 可靶向变异（如 MSI-H/dMMR、NTRK、BRAF V600E、RET 等）。',
          '临床试验：NCCN 与 ESMO 均鼓励符合条件的 CUP 患者了解跨瘤种靶点研究或 CUP 专项临床试验。以上全景仅列医学常见路径，不代表任何一项适合你，具体「选哪个方案 / 能否入组」，这一句需要问你的医生。'
        ],
        table: {
          head: ['临床分型思路', '常见公开路径（不替代个体评估）'],
          rows: [
            ['有利亚型（约 15%–20%）', '参照对应疑似原发部位规范行局部或部位特异性系统治疗'],
            ['不利亚型（约 80%–85%）', '铂类双药经验性化疗、MDT 分子溯源评估或临床试验']
          ]
        },
        sources: [
          {
            org: 'NCCN',
            doc: 'Occult Primary Treatment Principles',
            version: 'v2.2025',
            url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1451',
            entry: true,
            kind: 'hub',
            note: '官方入口页，需注册查阅'
          }
        ]
      },
      {
        id: 'trend',
        title: '发展趋势',
        intro: '以下仅列已发表或已公开登记的客观临床研究与指南结构事实，不作疗效推荐或预后推断。',
        points: [
          '2023 年：ESMO 更新 CUP 临床实践指南（PMID 36549368），在分类框架中正式纳入「肾细胞样 CUP」与「寡转移 CUP」亚型。',
          '2024 年 8 月：中国复旦大学附属肿瘤医院牵头的 Fudan CUP-001 随机对照 III 期研究发表于《The Lancet Oncology》（PMID 39096923），在 182 例患者中对比了 90 基因表达谱指导的部位特异性治疗与传统经验性化疗。',
          '2024 年 8 月：国际多中心 II 期伞式研究 CUPISCO 结果发表于《The Lancet》（PMID 39102833），报道了基于全面基因组测序的分子指导治疗与铂类化疗的对照数据。',
          '指南结构变化：近年 NCCN 与 ESMO 指南均逐步增加「肿瘤不可知论（tissue-agnostic）」生物标志物与临床试验转介条目。'
        ],
        sources: [
          {
            org: 'The Lancet Oncology / PubMed',
            doc: 'Fudan CUP-001 Phase 3 Trial (90-gene expression assay)',
            version: '2024-08 · PMID 39096923',
            url: 'https://pubmed.ncbi.nlm.nih.gov/39096923/',
            original: true,
            kind: 'fulltext',
            note: 'PubMed 官方题录与摘要页（未取得期刊 PDF 全文）'
          },
          {
            org: 'The Lancet / PubMed',
            doc: 'CUPISCO Phase 2 Trial (Molecularly guided therapy in CUP)',
            version: '2024-08 · PMID 39102833',
            url: 'https://pubmed.ncbi.nlm.nih.gov/39102833/',
            original: true,
            kind: 'fulltext',
            note: 'PubMed 官方题录与摘要页（未取得期刊 PDF 全文）'
          }
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
