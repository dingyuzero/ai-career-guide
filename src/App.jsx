import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Download,
  GraduationCap,
  Map,
  RefreshCw,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Target,
  UserRoundSearch,
} from "lucide-react";

const skillLabels = {
  coding: "技术实现",
  analysis: "数据逻辑",
  product: "业务产品",
  communication: "表达协作",
  portfolio: "作品证明",
};

const skillAdvice = {
  coding: "补一门主技能并做可演示项目，简历里写清技术栈、难点和结果。",
  analysis: "练习指标拆解、SQL/Excel/BI，把分析结论落到业务动作。",
  product: "多拆解真实产品和业务流程，输出 PRD、竞品分析或运营实验方案。",
  communication: "训练结构化表达、复盘汇报和跨团队协作，准备 STAR 案例。",
  portfolio: "把课程、比赛、实习、个人项目沉淀成作品集或一页项目简报。",
};

const goalOptions = ["暑期实习", "日常实习", "校招全职", "转方向探索"];
const gradeOptions = ["大一", "大二", "大三", "大四", "研一", "研二", "研三"];
const degreeOptions = ["本科", "硕士", "专科"];

const interestOptions = [
  "编程",
  "数据",
  "产品",
  "运营",
  "设计",
  "算法",
  "金融",
  "制造",
  "销售",
  "内容",
  "咨询",
  "教育",
];

const traitOptions = [
  "逻辑分析",
  "表达沟通",
  "执行力",
  "同理心",
  "审美敏感",
  "抗压",
  "细节控",
  "好奇心",
  "自驱",
  "组织协调",
];

const roleProfiles = [
  {
    id: "ai-product-ops",
    title: "AI 产品运营实习生",
    family: "AI 应用 / 互联网平台",
    tags: ["产品", "运营", "内容", "数据", "教育"],
    traits: ["好奇心", "表达沟通", "执行力", "同理心"],
    stages: ["大二", "大三", "研一", "研二"],
    majorKeywords: ["计算机", "软件", "新闻", "传播", "心理", "教育", "管理", "电商"],
    requirements: {
      coding: 35,
      analysis: 68,
      product: 78,
      communication: 82,
      portfolio: 68,
    },
    companies: [
      "AI 应用创业公司",
      "内容/教育/效率工具团队",
      "互联网平台 AI 业务线",
    ],
    persona: [
      "能把用户问题拆成场景、流程和指标",
      "会写 Prompt SOP、需求文档和实验复盘",
      "对 AIGC 产品体验敏感，能快速试错",
    ],
    projects: [
      "做一个垂直场景 AI 助手原型，记录 20 个真实用户反馈",
      "拆解 3 个 AI 产品的增长链路和付费转化路径",
    ],
    learning: [
      "30 天：补产品文档、数据指标、Prompt 工程基础",
      "60 天：独立做一次用户访谈和需求优先级排序",
      "90 天：形成一个 AI 场景作品集和完整复盘",
    ],
  },
  {
    id: "data-analyst",
    title: "商业数据分析实习生",
    family: "电商 / 金融科技 / 本地生活",
    tags: ["数据", "金融", "运营", "咨询"],
    traits: ["逻辑分析", "细节控", "执行力", "抗压"],
    stages: ["大二", "大三", "大四", "研一", "研二"],
    majorKeywords: ["统计", "数学", "经济", "金融", "管理", "信息", "计算机"],
    requirements: {
      coding: 58,
      analysis: 84,
      product: 62,
      communication: 66,
      portfolio: 62,
    },
    companies: [
      "电商和本地生活平台",
      "银行科技子公司",
      "SaaS 数据产品团队",
    ],
    persona: [
      "能用 SQL/Excel/Python 做数据清洗和指标拆解",
      "知道业务目标、用户分层、漏斗和留存的含义",
      "结论能落到经营动作，不停留在图表展示",
    ],
    projects: [
      "用公开数据做一份用户增长或交易转化分析报告",
      "复刻一个经营看板，说明每个指标背后的业务问题",
    ],
    learning: [
      "30 天：SQL 查询、Excel 透视表、指标体系",
      "60 天：完成一份可复用的数据分析报告模板",
      "90 天：用 Python/BI 做一个可交互分析项目",
    ],
  },
  {
    id: "frontend",
    title: "前端开发实习生",
    family: "互联网产品 / 企业服务 / AI 工具",
    tags: ["编程", "产品", "设计"],
    traits: ["细节控", "自驱", "好奇心", "执行力"],
    stages: ["大二", "大三", "大四", "研一", "研二"],
    majorKeywords: ["计算机", "软件", "信息", "数字媒体", "自动化"],
    requirements: {
      coding: 82,
      analysis: 58,
      product: 60,
      communication: 58,
      portfolio: 74,
    },
    companies: [
      "中大型互联网产品团队",
      "B2B SaaS 公司",
      "AI 工具和开发者平台",
    ],
    persona: [
      "React/Vue 基础扎实，能独立交付可访问的页面",
      "理解组件化、状态管理、接口联调和性能体验",
      "有线上项目、代码仓库和清晰的提交记录",
    ],
    projects: [
      "做一个移动端仪表盘或工具型 Web App 并部署上线",
      "给一个开源组件补交互状态、空状态和响应式适配",
    ],
    learning: [
      "30 天：HTML/CSS/JS、React Hooks、工程化基础",
      "60 天：完成 2 个可上线项目并写技术复盘",
      "90 天：补测试、性能优化、接口联调和设计还原",
    ],
  },
  {
    id: "backend",
    title: "后端开发实习生",
    family: "平台工程 / 金融科技 / 企业服务",
    tags: ["编程", "数据", "金融", "制造"],
    traits: ["逻辑分析", "抗压", "细节控", "自驱"],
    stages: ["大二", "大三", "大四", "研一", "研二"],
    majorKeywords: ["计算机", "软件", "网络", "信息", "自动化"],
    requirements: {
      coding: 86,
      analysis: 70,
      product: 45,
      communication: 55,
      portfolio: 72,
    },
    companies: [
      "金融科技和支付团队",
      "企业服务平台",
      "制造业数字化部门",
    ],
    persona: [
      "掌握 Java/Go/Python 之一，理解数据库、缓存和接口设计",
      "能说明项目里的并发、稳定性、权限或数据一致性问题",
      "简历项目不是只有 CRUD，而有明确技术取舍",
    ],
    projects: [
      "做一个带鉴权、分页、缓存和日志的 API 服务",
      "写一篇项目复盘，解释一次性能或稳定性优化",
    ],
    learning: [
      "30 天：语言基础、数据库、HTTP/API、Git",
      "60 天：完成一个完整后端服务并接入前端页面",
      "90 天：补缓存、消息队列、部署和压测",
    ],
  },
  {
    id: "algorithm",
    title: "机器学习 / 算法实习生",
    family: "AI 研发 / 智能制造 / 推荐搜索",
    tags: ["算法", "编程", "数据", "制造"],
    traits: ["逻辑分析", "自驱", "好奇心", "抗压"],
    stages: ["大三", "大四", "研一", "研二", "研三"],
    majorKeywords: ["计算机", "人工智能", "数学", "统计", "自动化", "电子"],
    requirements: {
      coding: 86,
      analysis: 86,
      product: 42,
      communication: 55,
      portfolio: 82,
    },
    companies: [
      "AI 研发团队",
      "智能制造和机器人公司",
      "推荐、搜索、风控团队",
    ],
    persona: [
      "机器学习基础清楚，能复现实验并解释指标变化",
      "熟悉 Python、PyTorch/Scikit-learn、数据处理流程",
      "有论文复现、竞赛、科研或工程落地经历",
    ],
    projects: [
      "复现一个经典模型并写实验报告，包含失败实验",
      "做一个端到端预测任务，展示数据、训练、评估和部署",
    ],
    learning: [
      "30 天：线代概率、机器学习基础、Python 数据栈",
      "60 天：完成 1 个模型复现和 1 个业务预测项目",
      "90 天：补深度学习、实验管理、模型部署与面试题",
    ],
  },
  {
    id: "ux",
    title: "用户体验 / 产品设计实习生",
    family: "消费产品 / SaaS / 智能硬件",
    tags: ["设计", "产品", "内容", "教育"],
    traits: ["审美敏感", "同理心", "表达沟通", "细节控"],
    stages: ["大二", "大三", "大四", "研一", "研二"],
    majorKeywords: ["设计", "工业", "心理", "数字媒体", "艺术", "交互"],
    requirements: {
      coding: 25,
      analysis: 58,
      product: 74,
      communication: 76,
      portfolio: 84,
    },
    companies: [
      "SaaS 和效率工具团队",
      "智能硬件公司",
      "消费互联网产品团队",
    ],
    persona: [
      "能从用户问题推导信息架构、流程和界面取舍",
      "作品集讲得清约束、调研、方案演进和验证结果",
      "懂基础设计系统，能和产品、研发高效沟通",
    ],
    projects: [
      "重设计一个校园服务流程，输出调研、原型和可用性测试",
      "做一套小型组件规范，覆盖表单、列表和移动端状态",
    ],
    learning: [
      "30 天：Figma、信息架构、可用性原则",
      "60 天：完成 1 个完整 UX case study",
      "90 天：补设计系统、动效交互和跨端适配",
    ],
  },
  {
    id: "supply-chain",
    title: "供应链 / 制造运营管培生",
    family: "新能源 / 智能制造 / 消费品",
    tags: ["制造", "数据", "运营", "咨询"],
    traits: ["组织协调", "执行力", "抗压", "细节控"],
    stages: ["大三", "大四", "研一", "研二", "研三"],
    majorKeywords: ["工业", "物流", "供应链", "机械", "自动化", "管理"],
    requirements: {
      coding: 38,
      analysis: 72,
      product: 58,
      communication: 78,
      portfolio: 55,
    },
    companies: [
      "新能源和先进制造企业",
      "消费品供应链部门",
      "工业软件和数字化咨询团队",
    ],
    persona: [
      "理解采购、计划、库存、产能和交付的基本链路",
      "能用数据定位效率、成本、质量或协同问题",
      "愿意下现场，抗压且能推动跨部门事项",
    ],
    projects: [
      "用案例拆解一个企业的供应链成本和交付风险",
      "做一个库存/排产小模型，说明假设和优化目标",
    ],
    learning: [
      "30 天：供应链基础、Excel 建模、制造流程",
      "60 天：完成一个成本/库存分析案例",
      "90 天：补项目管理、质量管理和数字化工具",
    ],
  },
  {
    id: "customer-success",
    title: "客户成功 / 解决方案实习生",
    family: "SaaS / 企业服务 / 教育科技",
    tags: ["销售", "产品", "咨询", "教育", "数据"],
    traits: ["表达沟通", "同理心", "组织协调", "抗压"],
    stages: ["大二", "大三", "大四", "研一", "研二"],
    majorKeywords: ["管理", "市场", "教育", "信息", "计算机", "经济"],
    requirements: {
      coding: 30,
      analysis: 62,
      product: 70,
      communication: 86,
      portfolio: 58,
    },
    companies: [
      "B2B SaaS 公司",
      "教育科技和培训服务团队",
      "企业数字化解决方案部门",
    ],
    persona: [
      "能听懂客户业务痛点，并转译成产品方案或交付计划",
      "表达清楚，能写会议纪要、方案和复盘",
      "有服务意识，同时能用数据判断客户健康度",
    ],
    projects: [
      "选一个 SaaS 产品写行业客户方案和演示脚本",
      "模拟一次客户访谈，输出需求、异议和推进计划",
    ],
    learning: [
      "30 天：B2B 销售流程、行业研究、产品演示",
      "60 天：完成一份客户方案和竞品对比",
      "90 天：补项目推进、数据复盘和异议处理",
    ],
  },
];

const defaultProfile = {
  name: "",
  grade: "大三",
  degree: "本科",
  goal: "暑期实习",
  major: "计算机科学与技术",
  city: "不限",
  workStyle: "成长优先",
  interests: ["编程", "数据", "产品"],
  traits: ["逻辑分析", "执行力", "好奇心"],
  skills: {
    coding: 58,
    analysis: 64,
    product: 52,
    communication: 60,
    portfolio: 42,
  },
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function loadProfile() {
  try {
    const saved = window.localStorage.getItem("ai-career-profile");
    return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile;
  } catch {
    return defaultProfile;
  }
}

function toggleValue(values, nextValue) {
  return values.includes(nextValue)
    ? values.filter((value) => value !== nextValue)
    : [...values, nextValue];
}

function matchesMajor(major, keywords) {
  const normalized = major.trim().toLowerCase();
  if (!normalized) return false;
  return keywords.some((keyword) => normalized.includes(keyword.toLowerCase()));
}

function scoreRole(role, profile) {
  const tagScore =
    role.tags.filter((tag) => profile.interests.includes(tag)).length * 7;
  const traitScore =
    role.traits.filter((trait) => profile.traits.includes(trait)).length * 5;
  const stageScore = role.stages.includes(profile.grade) ? 8 : 3;
  const majorScore = matchesMajor(profile.major, role.majorKeywords) ? 7 : 0;
  const skillScore = Object.entries(role.requirements).reduce(
    (sum, [key, target]) => sum + Math.min(profile.skills[key] / target, 1) * 7,
    0,
  );
  const explorationBoost = profile.goal === "转方向探索" ? 4 : 0;

  return clamp(
    Math.round(25 + tagScore + traitScore + stageScore + majorScore + skillScore + explorationBoost),
    36,
    96,
  );
}

function getGaps(role, profile) {
  return Object.entries(role.requirements)
    .map(([key, target]) => ({
      key,
      label: skillLabels[key],
      current: profile.skills[key],
      target,
      delta: Math.max(0, target - profile.skills[key]),
      advice: skillAdvice[key],
    }))
    .filter((gap) => gap.delta > 6)
    .sort((a, b) => b.delta - a.delta);
}

function readiness(score) {
  if (score >= 82) return "冲刺投递";
  if (score >= 68) return "重点补强";
  return "先做验证";
}

function buildMatches(profile) {
  return roleProfiles
    .map((role) => ({
      ...role,
      score: scoreRole(role, profile),
      gaps: getGaps(role, profile),
    }))
    .sort((a, b) => b.score - a.score);
}

function buildBrief(profile, matches) {
  const [top, second, third] = matches;
  const gaps = top.gaps.length
    ? top.gaps.map((gap) => `${gap.label}: 当前 ${gap.current} / 目标 ${gap.target}`).join("\n")
    : "核心能力已接近岗位基础线，建议强化项目证明。";

  return [
    `AI职业人画像简报`,
    `学生: ${profile.name || "未填写"}`,
    `阶段: ${profile.degree} ${profile.grade} / ${profile.goal}`,
    `专业: ${profile.major || "未填写"}`,
    `偏好: ${profile.city || "不限"} / ${profile.workStyle}`,
    ``,
    `推荐岗位:`,
    `1. ${top.title}（${top.score}分，${readiness(top.score)}）`,
    `2. ${second.title}（${second.score}分）`,
    `3. ${third.title}（${third.score}分）`,
    ``,
    `优先企业类型: ${top.companies.join("、")}`,
    ``,
    `主要差距:`,
    gaps,
    ``,
    `学习建议:`,
    top.learning.join("\n"),
  ].join("\n");
}

function Chip({ active, children, onClick }) {
  return (
    <button
      className={`chip ${active ? "is-active" : ""}`}
      type="button"
      onClick={onClick}
      aria-pressed={active}
    >
      {active && <CheckCircle2 aria-hidden="true" size={14} />}
      <span>{children}</span>
    </button>
  );
}

function Segmented({ value, options, onChange, label }) {
  return (
    <div className="field-block">
      <span className="field-label">{label}</span>
      <div className="segmented" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            className={value === option ? "is-selected" : ""}
            key={option}
            type="button"
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [profile, setProfile] = useState(loadProfile);
  const matches = useMemo(() => buildMatches(profile), [profile]);
  const [selectedId, setSelectedId] = useState(matches[0].id);
  const selected = matches.find((match) => match.id === selectedId) || matches[0];
  const topThree = matches.slice(0, 3);

  useEffect(() => {
    setSelectedId((current) =>
      matches.some((match) => match.id === current) ? current : matches[0].id,
    );
  }, [matches]);

  useEffect(() => {
    window.localStorage.setItem("ai-career-profile", JSON.stringify(profile));
  }, [profile]);

  const updateProfile = (patch) => {
    setProfile((current) => ({ ...current, ...patch }));
  };

  const updateSkill = (key, value) => {
    setProfile((current) => ({
      ...current,
      skills: { ...current.skills, [key]: Number(value) },
    }));
  };

  const downloadBrief = () => {
    const brief = buildBrief(profile, matches);
    const blob = new Blob([brief], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${profile.name || "AI职业人"}-画像简报.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const copyBrief = async () => {
    await navigator.clipboard?.writeText(buildBrief(profile, matches));
  };

  const resetProfile = () => setProfile(defaultProfile);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark">
            <GraduationCap aria-hidden="true" size={24} />
          </span>
          <div>
            <p>AI职业人</p>
            <h1>职途透镜</h1>
          </div>
        </div>
        <div className="header-actions">
          <button className="icon-button" type="button" onClick={copyBrief} aria-label="复制简报">
            <Share2 size={18} aria-hidden="true" />
          </button>
          <button className="primary-action" type="button" onClick={downloadBrief}>
            <Download size={18} aria-hidden="true" />
            <span>导出简报</span>
          </button>
        </div>
      </header>

      <section className="overview-band">
        <div className="overview-copy">
          <div className="status-pill">
            <Sparkles size={16} aria-hidden="true" />
            <span>学生端 × 企业端画像匹配</span>
          </div>
          <h2>把岗位要求翻译成下一步行动</h2>
          <p>
            根据专业、阶段、兴趣、性格和能力基础，匹配岗位方向、企业类型、用人画像与补强路线。
          </p>
        </div>
        <img src="./career-map.png" alt="学生查看职业路径地图" />
      </section>

      <main className="workspace">
        <section className="input-panel" aria-labelledby="profile-title">
          <div className="section-heading">
            <SlidersHorizontal size={20} aria-hidden="true" />
            <div>
              <p>学生画像</p>
              <h2 id="profile-title">基础信息</h2>
            </div>
          </div>

          <div className="form-grid">
            <label className="text-field">
              <span>姓名</span>
              <input
                value={profile.name}
                onChange={(event) => updateProfile({ name: event.target.value })}
                placeholder="可不填"
              />
            </label>
            <label className="text-field">
              <span>专业</span>
              <input
                value={profile.major}
                onChange={(event) => updateProfile({ major: event.target.value })}
                placeholder="例如：统计学 / 机械 / 新闻传播"
              />
            </label>
            <label className="text-field">
              <span>城市偏好</span>
              <input
                value={profile.city}
                onChange={(event) => updateProfile({ city: event.target.value })}
                placeholder="例如：上海 / 深圳 / 不限"
              />
            </label>
            <label className="select-field">
              <span>学历</span>
              <select
                value={profile.degree}
                onChange={(event) => updateProfile({ degree: event.target.value })}
              >
                {degreeOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>

          <Segmented
            label="当前阶段"
            value={profile.grade}
            options={gradeOptions}
            onChange={(grade) => updateProfile({ grade })}
          />

          <Segmented
            label="求职目标"
            value={profile.goal}
            options={goalOptions}
            onChange={(goal) => updateProfile({ goal })}
          />

          <div className="field-block">
            <span className="field-label">方向兴趣</span>
            <div className="chip-grid">
              {interestOptions.map((option) => (
                <Chip
                  active={profile.interests.includes(option)}
                  key={option}
                  onClick={() =>
                    updateProfile({
                      interests: toggleValue(profile.interests, option),
                    })
                  }
                >
                  {option}
                </Chip>
              ))}
            </div>
          </div>

          <div className="field-block">
            <span className="field-label">个人特点</span>
            <div className="chip-grid">
              {traitOptions.map((option) => (
                <Chip
                  active={profile.traits.includes(option)}
                  key={option}
                  onClick={() =>
                    updateProfile({
                      traits: toggleValue(profile.traits, option),
                    })
                  }
                >
                  {option}
                </Chip>
              ))}
            </div>
          </div>

          <div className="field-block">
            <span className="field-label">能力基础</span>
            <div className="slider-stack">
              {Object.entries(skillLabels).map(([key, label]) => (
                <label className="slider-row" key={key}>
                  <span>{label}</span>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={profile.skills[key]}
                    onChange={(event) => updateSkill(key, event.target.value)}
                  />
                  <strong>{profile.skills[key]}</strong>
                </label>
              ))}
            </div>
          </div>

          <div className="bottom-actions">
            <label className="select-field workstyle">
              <span>取向</span>
              <select
                value={profile.workStyle}
                onChange={(event) => updateProfile({ workStyle: event.target.value })}
              >
                <option>成长优先</option>
                <option>稳定优先</option>
                <option>技术深耕</option>
                <option>业务增长</option>
              </select>
            </label>
            <button className="secondary-action mobile-download" type="button" onClick={downloadBrief}>
              <Download size={17} aria-hidden="true" />
              <span>导出简报</span>
            </button>
            <button className="secondary-action" type="button" onClick={resetProfile}>
              <RefreshCw size={17} aria-hidden="true" />
              <span>重置画像</span>
            </button>
          </div>
        </section>

        <section className="result-panel" aria-labelledby="result-title">
          <div className="section-heading">
            <Target size={20} aria-hidden="true" />
            <div>
              <p>推荐结果</p>
              <h2 id="result-title">岗位与企业方向</h2>
            </div>
          </div>

          <div className="lead-result">
            <div>
              <span className="result-kicker">主推方向</span>
              <h3>{matches[0].title}</h3>
              <p>{matches[0].family}</p>
            </div>
            <div
              className="score-ring"
              style={{ "--score": `${matches[0].score}%` }}
              aria-label={`匹配度 ${matches[0].score} 分`}
            >
              <strong>{matches[0].score}</strong>
              <span>匹配度</span>
            </div>
          </div>

          <div className="role-list">
            {topThree.map((role) => (
              <button
                className={`role-card ${selected.id === role.id ? "is-open" : ""}`}
                type="button"
                key={role.id}
                onClick={() => setSelectedId(role.id)}
              >
                <span className="role-score">{role.score}</span>
                <span>
                  <strong>{role.title}</strong>
                  <em>{role.family}</em>
                </span>
                <small>{readiness(role.score)}</small>
              </button>
            ))}
          </div>

          <div className="detail-layout">
            <section className="detail-section">
              <div className="detail-title">
                <Building2 size={18} aria-hidden="true" />
                <h3>企业类型</h3>
              </div>
              <div className="company-list">
                {selected.companies.map((company) => (
                  <span key={company}>{company}</span>
                ))}
              </div>
            </section>

            <section className="detail-section">
              <div className="detail-title">
                <UserRoundSearch size={18} aria-hidden="true" />
                <h3>用人画像</h3>
              </div>
              <ul className="clean-list">
                {selected.persona.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="detail-section">
              <div className="detail-title">
                <AlertTriangle size={18} aria-hidden="true" />
                <h3>优先补强</h3>
              </div>
              {selected.gaps.length ? (
                <div className="gap-stack">
                  {selected.gaps.slice(0, 3).map((gap) => (
                    <div className="gap-item" key={gap.key}>
                      <div>
                        <strong>{gap.label}</strong>
                        <span>
                          当前 {gap.current} / 目标 {gap.target}
                        </span>
                      </div>
                      <progress value={gap.current} max={gap.target} />
                      <p>{gap.advice}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="empty-note">基础能力接近岗位线，重点把项目成果讲清楚。</p>
              )}
            </section>

            <section className="detail-section">
              <div className="detail-title">
                <BookOpen size={18} aria-hidden="true" />
                <h3>学习建议</h3>
              </div>
              <ol className="timeline-list">
                {selected.learning.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </section>

            <section className="detail-section">
              <div className="detail-title">
                <ClipboardCheck size={18} aria-hidden="true" />
                <h3>作品抓手</h3>
              </div>
              <ul className="clean-list">
                {selected.projects.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className="data-note">
            <Map size={16} aria-hidden="true" />
            <span>当前为择业画像模型，企业类型不等同于实时招聘岗位。</span>
          </div>
        </section>
      </main>

      <footer>
        <BriefcaseBusiness size={16} aria-hidden="true" />
        <span>AI职业人 · 保留所有权利</span>
      </footer>
    </div>
  );
}

export default App;
