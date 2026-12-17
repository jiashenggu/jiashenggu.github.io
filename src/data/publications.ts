import { translateFor, type Language, type RichTextSegment } from "./i18n";

export function getPublications(language: Language) {
  const t = translateFor(language);
  const seg = (en: readonly RichTextSegment[], zh: readonly RichTextSegment[]) =>
    language === "zh" ? zh : en;
  return [
    {
      id: "gr00t2",
      shortTitle: "GR00T 2",
      title: "Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation",
      metadata: t("NVIDIA whitepaper · Nov 2026 · Contributor · NVIDIA GEAR", "NVIDIA 白皮书 · 2026 年 11 月 · 贡献者 · NVIDIA GEAR"),
      description: t(
        "GR00T 2 is a new generation of world action models that predict future video and robot actions together and run on parallel grippers, dexterous hands and humanoids. It was announced at CoRL 2026; my contributions are in GRPO reinforcement-learning post-training, DAgger data pipelines and real-robot adaptation.",
        "GR00T 2 是新一代世界动作模型，联合预测未来视频与机器人动作，可运行于平行夹爪、灵巧手和人形机器人，于 CoRL 2026 发布。我的贡献集中在 GRPO 强化学习后训练、DAgger 数据流程与真机适配。",
      ),
      resumeDescription: seg(
        [
          "Next-generation world action model jointly predicting video and actions across grippers, dexterous hands and humanoids (CoRL 2026); contributions in real-world GRPO & self-imitation, quality-aware DAgger and multi-robot adaptation.",
        ],
        [
          "联合预测未来视频与机器人动作的新一代世界动作模型（CoRL 2026）；个人贡献聚焦精密插接真机 GRPO 与自模仿、质量感知 DAgger 及多本体适配。",
        ],
      ),
      paper: { label: t("Whitepaper", "白皮书"), href: "https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf" },
      project: { label: t("Project", "项目主页"), href: "https://research.nvidia.com/labs/gear/gr00t-2/" },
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
          "Compositional VLM reward model predicting dense progress from sparse subtask/quality labels, cutting error ",
          { strong: "20.7%" },
          " on 50 unseen tasks and lifting GR00T 2 offline RL (",
          { strong: "50%→65%" },
          ", ",
          { strong: "42%→67%" },
          ") and weighted BC (",
          { strong: "50%→75%" },
          ", ",
          { strong: "42%→67%" },
          ").",
        ],
        [
          "组合式视觉语言奖励模型，基于稀疏子任务与质量标注预测稠密进度，在 50 个未见任务上降低进度误差 ",
          { strong: "20.7%" },
          "，支撑 GR00T 2 离线 RL（",
          { strong: "50%→65%" },
          "、",
          { strong: "42%→67%" },
          "）与进度加权 BC（",
          { strong: "50%→75%" },
          "、",
          { strong: "42%→67%" },
          "）。",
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
          "14B world action model on a video diffusion backbone — ",
          { strong: "7 Hz" },
          " closed-loop control, ",
          { strong: ">2×" },
          " generalization over VLA baselines.",
        ],
        [
          "基于预训练视频扩散骨干的 14B 世界动作模型，实现 ",
          { strong: "7 Hz" },
          " 闭环真机控制，相对 VLA 基线取得 ",
          { strong: ">2×" },
          " 泛化提升。",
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
          "Evaluated generalization failures of instruction-following models under paraphrased, perturbed and conciseness-varied task instructions, pinpointing surface shortcuts from fine-tuning.",
        ],
        [
          "系统评测指令改写、扰动与详略变化下指令遵循模型的泛化失效，定位微调引入的表面捷径与鲁棒性瓶颈。",
        ],
      ),
      paper: { label: t("ACL Anthology", "ACL 论文库"), href: "https://aclanthology.org/2023.findings-acl.875/" },
      pdf: { label: t("Paper PDF", "论文 PDF"), href: "https://aclanthology.org/2023.findings-acl.875.pdf" },
    },
  ] as const;
}
