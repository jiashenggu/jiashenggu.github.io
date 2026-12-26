import { translateFor, type Language, type RichTextSegment } from "./i18n";

export const gr00t = {
  name: "GR00T 2",
  href: "https://research.nvidia.com/labs/gear/gr00t-2/",
  paperHref: "https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf",
} as const;

const coleadUrl = "https://aclanthology.org/2023.pandl-1.7";
export const colead = {
  title: "Co-evolving data-driven and NLU-driven Synthesizers for Generating Code in Domain Growth and Data Scarcity",
  paper: { href: `${coleadUrl}/` },
  table: { label: "Table 5", href: `${coleadUrl}.pdf#page=8` },
  resumeDescription: [
    { strong: "First author, Pan-DL Workshop at EMNLP." },
    " Developed ", { label: "Colead", href: `${coleadUrl}.pdf#page=3` },
    "'s ", { strong: "three-round" }, " self-improvement loop. Reused CodeT5's encoder to guide automated data generation. Traced an ATIS regression to broader API retrieval.",
  ],
} as const;

export function getPublications(language: Language) {
  const t = translateFor(language);
  const seg = (en: readonly RichTextSegment[], zh: readonly RichTextSegment[]) =>
    language === "zh" ? zh : en;
  return [
    {
      id: "gr00t2",
      shortTitle: gr00t.name,
      title: "Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation",
      metadata: t("NVIDIA whitepaper · Nov 2026 · Contributor · NVIDIA GEAR", "NVIDIA 白皮书 · 2026 年 11 月 · 贡献者 · NVIDIA GEAR"),
      description: t(
        "GR00T 2 is a new generation of world action models that predict future video and robot actions together and run on parallel grippers, dexterous hands and humanoids. It was announced at CoRL 2026; my contributions are in GRPO reinforcement-learning post-training, DAgger data pipelines and real-robot adaptation.",
        "GR00T 2 是新一代世界动作模型，联合预测未来视频与机器人动作，可运行于平行夹爪、灵巧手和人形机器人，于 CoRL 2026 发布。我的贡献集中在 GRPO 强化学习后训练、DAgger 数据流程与真机适配。",
      ),
      resumeDescription: seg(
        [
          { strong: "Contributor, NVIDIA whitepaper." },
          " RL and ", { label: "self-imitation", href: `${gr00t.paperHref}#page=87` }, " (",
          { label: "Fig. 5", href: `${gr00t.paperHref}#page=10` },
          "). Compared SFT and RL within the same agent (",
          { label: "Fig. 7", href: `${gr00t.paperHref}#page=11` },
          ").",
        ],
        [
          { strong: "NVIDIA 白皮书 2026 · 贡献者" },
          "　真机强化学习与自模仿（",
          { label: "图 5", href: `${gr00t.paperHref}#page=10` },
          "）、长程装配与连续插接（",
          { label: "图 7", href: `${gr00t.paperHref}#page=11` },
          "）。",
        ],
      ),
      paper: { label: t("Whitepaper", "白皮书"), href: gr00t.paperHref },
      project: { label: t("Project", "项目主页"), href: gr00t.href },
    },
    {
      id: "grana",
      shortTitle: "Grana",
      title: "Compositional Reward Modeling for Long-Horizon Robot Manipulation",
      metadata: t("arXiv · Nov 2026 · Co-author · NVIDIA GEAR", "arXiv · 2026 年 11 月 · 共同作者 · NVIDIA GEAR"),
      description: t(
        "Grana is a compositional vision–language reward model that identifies unfinished subtasks and predicts dense whole-task progress from sparse subtask-boundary and action-quality annotations, supporting zero-shot offline RL and progress-weighted behavior cloning on GR00T 2.",
        "Grana 是一个组合式视觉语言奖励模型，基于稀疏的子任务边界与动作质量标注识别未完成子任务并预测稠密全局进度，支撑 GR00T 2 的零样本离线强化学习与进度加权行为克隆。",
      ),
      resumeDescription: seg(
        [
          { strong: "Co-author, arXiv." },
          " Built Grana's annotation tools. Progress RMSE was ",
          { strong: "20.7%" },
          " below RoboMeter's on 50 unseen tasks.",
        ],
        [
          { strong: "arXiv 2026 · 共同作者" },
          "　开发子任务标注工具。50 个未见任务的进度预测 RMSE 较 RoboMeter 低 ",
          { strong: "20.7%" },
          "。",
        ],
      ),
      paper: { label: t("Paper", "论文"), href: "https://arxiv.org/abs/2611.24926" },
      project: { label: t("Project", "项目主页"), href: "https://research.nvidia.com/labs/gear/grana/" },
      code: { label: t("Code", "代码"), href: "https://github.com/NVlabs/Grana" },
    },
    {
      id: "dreamzero",
      shortTitle: "DreamZero",
      title: "World Action Models are Zero-shot Policies",
      metadata: t("CoRL 2026 · Co-author · NVIDIA GEAR", "CoRL 2026 · 共同作者 · NVIDIA GEAR"),
      description: t(
        "DreamZero is a 14B world action model built on a pretrained video diffusion backbone.",
        "DreamZero 是一个基于预训练视频扩散骨干构建的世界动作模型，拥有 140 亿参数。",
      ),
      resumeDescription: seg(
        [
          { strong: "Co-author, CoRL." },
          " Implemented Savitzky-Golay filtering to reduce action jitter in the 14B policy (",
          { label: "App. D.3", href: "https://arxiv.org/html/2602.15922v1#A4.SS3.p4.1" },
          ").",
        ],
        [
          { strong: "CoRL 2026 · 共同作者" },
          "　为 14B 世界动作模型实现 ",
          { label: "Savitzky-Golay 滤波", href: "https://arxiv.org/html/2602.15922v1#A4.SS3.p4.1" },
          "，减少真机执行时的动作抖动。",
        ],
      ),
      paper: { label: t("Paper", "论文"), href: "https://arxiv.org/abs/2602.15922" },
      project: { label: t("Project", "项目主页"), href: "https://dreamzero0.github.io/" },
      code: { label: t("Code", "代码"), href: "https://github.com/dreamzero0/dreamzero" },
    },
    {
      id: "language-research",
      title: "Robustness of Learning from Task Instructions",
      metadata: t(
        "Findings of ACL 2023 · First author",
        "Findings of ACL 2023 · 第一作者",
      ),
      description: t(
        "In earlier language-model research, I studied how instruction-following models generalize when task instructions are paraphrased, manipulated or made more or less concise.",
        "在早期的语言模型研究中，我研究了当任务指令被改写、修改或调整详略程度时，指令遵循模型的泛化表现。",
      ),
      resumeDescription: seg(
        [
          { strong: "First author, Findings of ACL." },
          " T5-3B ablations on ", { strong: "154 held-out tasks" },
          " showed examples can mask instruction errors.",
        ],
        [
          { strong: "Findings of ACL 2023 · 第一作者" },
          "　在 154 个未见任务上开展 T5-3B 消融实验，发现示例可能掩盖指令错误。",
        ],
      ),
      paper: { label: t("ACL Anthology", "ACL 论文库"), href: "https://aclanthology.org/2023.findings-acl.875/" },
      pdf: { label: t("Paper PDF", "论文 PDF"), href: "https://aclanthology.org/2023.findings-acl.875.pdf" },
      code: { label: t("Code & data", "代码与数据"), href: "https://github.com/jiashenggu/Tk-Instruct" },
    },
  ] as const;
}
