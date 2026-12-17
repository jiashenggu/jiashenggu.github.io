import type { RichTextSegment } from "./i18n";
import { education, workExperience } from "./resume";

export const educationZh = [
  {
    ...education[0],
    degree: "电子与计算机工程硕士（机器学习与数据科学方向）",
    institution: "南加州大学",
    period: "2021年8月—2023年5月",
  },
  {
    ...education[1],
    degree: "通信工程学士",
    institution: "西安电子科技大学",
    period: "2017年9月—2021年6月",
  },
] as const;

export const workExperienceZh = [
  {
    ...workExperience[0],
    role: "研究工程师",
    organization: "英伟达",
    location: "中国上海 · 现场办公",
    period: "2025年9月—至今",
    detail: "面向 NVIDIA GR00T 2 世界动作模型的后训练与真机落地：真机 GRPO、质量感知 DAgger 与多本体执行。",
    highlights: [
      {
        id: "grpo",
        title: "GRPO 真机后训练与自模仿",
        summary: "负责网线与充电器精密插接的真机 RL 训练。针对稀疏奖励下早期 SFT 偏置死顶、缺乏纠偏导致 RL 难冷启动的问题，主导补采偏置对齐与退回重试示范扩充 SFT 恢复能力；结合历史 EMA 基线（解决小分组全成／全败零梯度）与步长分摊完成完整回合 GRPO，并以成功 rollout 自模仿巩固。",
        impact: {
          label: "实测结果（GR00T 2 Fig. 5 / Agentic 5 连插）",
          segments: [
            "单次插接网线 ",
            { strong: "76% → 92% → 94%" },
            "、充电器 ",
            { strong: "40% → 94% → 96%" },
            "（SFT → GRPO → 自模仿，各 50 次）；替换 Agentic 5 连插中 SFT 后，全任务 ",
            { strong: "12/20 → 19/20" },
            "（网线）、",
            { strong: "2/20 → 20/20" },
            "（充电器）。",
          ] as readonly RichTextSegment[],
        },
        technicalNotes: [
          {
            title: "完整回合与共享策略更新",
            text: "将变长的完整机器人尝试及任务结果接入共享 GRPO 训练核心。集成工作协调采集配额与优化器更新边界，使真机数据采集和策略更新形成一致的训练闭环。",
          },
          {
            title: "优势计算与训练状态",
            text: "训练集成支持组内相对优势与指数移动平均（EMA）基线。优势统计、算法状态与采集进度一并保存，使训练能够保留完整状态继续运行。",
          },
        ],
      },
      {
        id: "dagger",
        title: "质量感知 DAgger 与数据闭环",
        summary: "针对人工接管仍含失败片段（来源 ≠ 质量）及速度阈值误删精细对准动作的问题，独立实现并维护多平台 LeRobot 标注与处理系统，与团队共定帧区间质量与子目标标准；仅裁首尾空闲以保留对准停顿与恢复历史，支持不删帧软掩码，并参与加权 BC 采样与 loss 权重设计。",
        impact: {
          label: "下游影响",
          segments: [
            "支撑团队 GR00T 2 质量加权 DAgger，将杂乱长程装配成功率由 SFT 升至 ",
            { strong: "69% → 84%" },
            "（玩具飞机）、",
            { strong: "51% → 71%" },
            "（拖拉机）、",
            { strong: "23% → 78%" },
            "（风火轮，各 100 次评测），并为合作论文 Grana 提供子任务与质量标注。",
          ] as readonly RichTextSegment[],
        },
        technicalNotes: [
          {
            title: "时序对齐与裁剪",
            text: "轨迹转换过程中保持相机帧与机器人状态对齐。裁剪首尾空闲片段，同时保留精确对准所需的停顿与微小动作。",
          },
          {
            title: "数据筛选与权重",
            text: "动作质量与动作来源分别判断，人工接管轨迹也不例外。质量标签用于筛选适合模仿的动作；在质量加权行为克隆中，数据采样频率与逐动作损失权重分别控制。",
          },
        ],
      },
      {
        id: "robots",
        title: "多本体适配与 RTC 异步执行",
        summary: "统一 Galaxea R1 Pro、Spirit AI Moz1、AgiBot G1 与 YAM 四类平台接口；在 AgiBot G1 集成训练时 RTC，对齐前缀条件、重规划间隔与前台动作交付节拍（统一延迟步数换算），消除同步停顿并抑制跳动。",
        technicalNotes: [
          {
            title: "平台接口",
            text: "通过观测映射、夹爪与动作转换、数据集适配和环境封装，将各平台的相机、状态与动作约定连接到学习策略。",
          },
          {
            title: "RTC 异步执行",
            text: "在 AgiBot G1 上，当前动作队列被消费的同时，待执行动作作为下一动作块的前缀条件。推理延迟换算为动作步数；续段入队时跳过生成期间已经消费的时间位置。",
          },
        ],
      },
    ],
  },
  {
    ...workExperience[1],
    role: "算法工程师",
    organization: "阿里巴巴",
    location: "中国杭州 · 现场办公",
    period: "2025年2月—2025年7月",
    detail: "针对大规模多模态训练中人工洗数成本高的问题，研发指标驱动的自动训练闭环，串联数据筛选、训练与评测，以评测反馈迭代更新数据选择模型。",
  },
  {
    ...workExperience[2],
    role: "算法工程师",
    organization: "零一万物（01.AI）",
    location: "中国杭州 · 现场办公",
    period: "2023年10月—2025年1月",
    detail: "开展多风格（二次元、美漫、电影）SDXL 训练，并参与 Yi-VL 数据筛选与模型训练。",
    additionalDetail:
      "参与指令驱动长视频剪辑的数据裁剪、质量筛选与 SFT → 离线 DPO 对齐，以成对人工偏好抑制按素材顺序机械分段，优化结构化（JSON）选段与编排。",
    technicalNotes: [
      {
        title: "结构化剪辑与偏好数据",
        text: "模型以用户指令和一个或多个视频为输入，输出 JSON 格式的剪辑方案。人工比较同一输入下的两个候选方案，为 DPO 训练提供成对的偏好数据。",
      },
    ],
  },
] as const;
