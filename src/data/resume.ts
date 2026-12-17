import type { RichTextSegment } from "./i18n";

export const education = [
  {
    degree: "M.S. in Electrical and Computer Engineering (Machine Learning and Data Science)",
    institution: "University of Southern California",
    period: "Aug. 2021 - May 2023",
  },
  {
    degree: "B.E. in Telecommunications Engineering",
    institution: "Xidian University",
    period: "Sep. 2017 - Jun. 2021",
  },
] as const;

export const workExperience = [
  {
    role: "Research Engineer",
    organization: "NVIDIA",
    href: "https://www.nvidia.com/",
    location: "Shanghai, China · On-site",
    period: "Sep. 2025 - Present",
    detail: "Post-training & real-robot deployment for NVIDIA GR00T 2: real-world GRPO, quality-aware DAgger and multi-robot RTC.",
    project: {
      name: "GR00T 2",
      href: "https://research.nvidia.com/labs/gear/gr00t-2/",
      paperHref: "https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf",
    },
    highlights: [
      {
        id: "grpo",
        title: "Real-world GRPO post-training & self-imitation",
        summary: "Trained real-world RL policies for precision Ethernet cable and charger insertion. Diagnosed that initial SFT stalled against misaligned openings under sparse terminal rewards, blocking RL exploration; drove offset-realignment and back-off retry demonstrations to expand SFT recovery support, integrated complete-attempt GRPO with historical EMA baselines (retaining signal on uniform-outcome groups) and length-normalized updates, and consolidated behaviors via self-imitation.",
        impact: {
          label: "Results (GR00T 2 Fig. 5 & Agentic 5×)",
          segments: [
            "Single-skill success rose ",
            { strong: "76% → 92% → 94%" },
            " (cable) and ",
            { strong: "40% → 94% → 96%" },
            " (charger) across SFT → GRPO → self-imitation (50 trials each); replacing SFT in Agentic 5× insertion lifted full-task success ",
            { strong: "12/20 → 19/20" },
            " (cables) and ",
            { strong: "2/20 → 20/20" },
            " (chargers).",
          ] as readonly RichTextSegment[],
        },
        technicalNotes: [
          {
            title: "Rollouts and shared policy updates",
            text: "Variable-length, complete robot attempts and task outcomes feed a shared GRPO training core. The integration coordinates collection quotas and optimizer-step boundaries so that robot data collection and policy updates form a consistent training loop.",
          },
          {
            title: "Advantages and training state",
            text: "The training integration supports group-relative advantages and EMA baselines. Advantage statistics and algorithm state are checkpointed alongside collection progress, allowing training to continue with its state intact.",
          },
        ],
      },
      {
        id: "dagger",
        title: "Quality-aware DAgger & data curation",
        summary: "Addressed two real-robot imitation bottlenecks — human takeovers still contain local failures (source ≠ quality), and speed-based trimming erases slow alignment pauses. Built and maintain the multi-platform LeRobot annotation/processing pipeline, co-defined frame-interval quality and subgoal labels, trimmed only boundary idle segments to keep alignment pauses and recovery history without splicing, and contributed to decoupling sampling ratios from per-action quality loss weights.",
        impact: {
          label: "Downstream impact",
          segments: [
            "Supported GR00T 2 quality-weighted DAgger on cluttered assembly (",
            { strong: "69% → 84%" },
            " Toy Plane, ",
            { strong: "51% → 71%" },
            " Toy Tractor, ",
            { strong: "23% → 78%" },
            " Hot Wheels; 100 trials each) and supplied subtask and quality annotations for Grana.",
          ] as readonly RichTextSegment[],
        },
        technicalNotes: [
          {
            title: "Temporal alignment and trimming",
            text: "Camera frames and robot states remain aligned during trajectory conversion. Idle segments at the beginning and end are trimmed while preserving pauses and small motions needed for precise alignment.",
          },
          {
            title: "Data selection and weighting",
            text: "Action quality and action source are assessed separately, including within human takeover trajectories. Quality labels guide the choice of imitation targets; dataset sampling frequency and per-action loss weights are separate controls in quality-weighted behavior cloning.",
          },
        ],
      },
      {
        id: "robots",
        title: "Multi-embodiment adaptation & asynchronous RTC",
        summary: "Unified observation, action, dataset and environment adapters across four platforms (Galaxea R1 Pro, Spirit AI Moz1, AgiBot G1, YAM). Integrated training-time RTC on AgiBot G1 by aligning prefix conditioning, replanning cadence and action-delivery pacing (unified latency-to-step rounding) to eliminate synchronous pauses without choppy transitions.",
        technicalNotes: [
          {
            title: "Platform interfaces",
            text: "Observation mappings, gripper and action conversion, dataset adapters and environment wrappers connect each platform's camera, state and action conventions to the learned policy.",
          },
          {
            title: "Asynchronous RTC execution",
            text: "On AgiBot G1, pending actions supply the prefix for the next action chunk while the current queue is consumed. Inference latency is converted to action steps, and positions already consumed during generation are skipped when the continuation is queued.",
          },
        ],
      },
    ],
  },
  {
    role: "Algorithm Engineer",
    organization: "Alibaba Group",
    href: "https://www.alibabagroup.com/",
    location: "Hangzhou, China · On-site",
    period: "Feb. 2025 - Jul. 2025",
    detail: "Built a metric-driven automated training loop to reduce manual data-filtering heuristics in multimodal training, connecting large-scale selection, training and evaluation so evaluation feedback iteratively updates the data-selection model.",
  },
  {
    role: "Algorithm Engineer",
    organization: "01.AI",
    href: "https://www.01.ai/",
    location: "Hangzhou, Zhejiang, China · On-site",
    period: "Oct. 2023 - Jan. 2025",
    detail: "Trained stylized SDXL models (anime, comic-book, cinematic) and contributed to data curation and training for Yi-VL.",
    additionalDetail:
      "Built long-video clipping and quality filtering for instruction-guided video editing; applied SFT + offline DPO on paired human preferences to curb sequential-slicing shortcuts and improve structured JSON clip selection.",
    technicalNotes: [
      {
        title: "Structured editing and preference data",
        text: "The model takes an instruction and one or more videos as input and produces a JSON editing plan. Human comparisons between two candidate plans for the same input provide paired preference data for DPO training.",
      },
    ],
  },
] as const;
