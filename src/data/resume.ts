import { gr00t } from "./publications";

export const yiVL = { label: "Yi-VL-34B", href: "https://huggingface.co/01-ai/Yi-VL-34B" } as const;

export const education = [
  {
    degree: "M.S. in Electrical and Computer Engineering (Machine Learning and Data Science)",
    institution: "University of Southern California",
    period: "Aug 2021 – May 2023",
  },
  {
    degree: "B.E. in Telecommunications Engineering",
    institution: "Xidian University",
    period: "Sep 2017 – Jun 2021",
  },
] as const;

export const workExperience = [
  {
    role: "Research Engineer",
    organization: "NVIDIA",
    href: "https://www.nvidia.com/",
    location: "Shanghai, China · On-site",
    period: "Sep 2025 – Present",
    detail: "I train GR00T 2 to insert cables and chargers, recover from misalignment and assemble toys using human corrections.",
    project: gr00t,
    highlights: [
      {
        id: "grpo",
        title: "Real-robot GRPO and self-imitation",
        summary: [
          "Raised insertion success from ",
          { strong: "40% to 94%" },
          " for chargers and ",
          { strong: "76% to 92%" },
          " for cables with ",
          { label: "online GRPO", href: `${gr00t.href}#rl` },
          " vs. SFT. Evaluated each policy in 50 trials per task and verified ",
          { label: "Ethernet connectivity", href: `${gr00t.paperHref}#page=91` },
          ".",
        ],
        contributions: [
          [
            "Replacing SFT with RL in the same agent raised success on ",
            { label: "five consecutive insertions", href: `${gr00t.href}#agentic-control` },
            " from ",
            { strong: "2/20 to 20/20" },
            " for chargers and from ",
            { strong: "12/20 to 19/20" },
            " for Ethernet cables.",
          ],
          [
            "Traced failures to millimeter-scale misalignment and led the collection of corrective demonstrations. Retrained the SFT policy to back off, realign and retry before sparse-reward RL.",
          ],
          [
            "Matched online RL with one round of ",
            { label: "self-imitation", href: `${gr00t.paperHref}#page=92` },
            " on successful GRPO rollouts. From the same SFT checkpoint, reached ",
            { strong: "96%" },
            " for chargers and ",
            { strong: "94%" },
            " for cables without new data or labels.",
          ],
          [
            "Balanced valid steps across distributed GRPO minibatches to correct sample-weight bias. Used ",
            { label: "per-scene reward memory", href: `${gr00t.paperHref}#page=86` },
            " in advantage estimation to retain a learning signal in all-failure groups.",
          ],
        ],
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
        title: "Quality-aware DAgger and data curation",
        summary: [
          "Built an annotation platform for ",
          { strong: "30,000+ robot trajectories" },
          ", including 10,000+ DAgger rollouts. Designed LeRobot exports to keep failed actions in context but out of the imitation loss.",
        ],
        contributions: [
          [
            "Trained toy plane assembly policies with weighted behavior cloning. Adding DAgger to SFT raised our team's success rate by ",
            { strong: "30 percentage points" },
            " across three tasks (143/300 to 233/300).",
          ],
        ],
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
        title: "Deployment across four robot platforms",
        summary: [
          "Unified camera, state and action interfaces across Galaxea R1 Pro, Spirit AI Moz1, AgiBot G1 and YAM. Deployed real-time chunking (RTC) on G1 to overlap inference with action execution.",
        ],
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
    period: "Feb 2025 – Jul 2025",
    bullets: [
      [
        "Retrieved multimodal training examples with CLIP using questions the model missed. Weighting queries by error frequency and filtering by perplexity outperformed BM25 in initial tests.",
      ],
    ],
  },
  {
    role: "Algorithm Engineer",
    organization: "01.AI",
    href: "https://www.01.ai/",
    location: "Hangzhou, Zhejiang, China · On-site",
    period: "Oct 2023 – Jan 2025",
    bullets: [
      [
        "Fine-tuned the ",
        yiVL,
        " vision-language model with DeepSpeed on ",
        { strong: "64 H800 GPUs" },
        ". Optimized data mixtures and selected checkpoints for full-parameter SFT and offline DPO.",
      ],
      ["Aligned clip order in a production video editor with user intent using human-ranked JSON plans."],
      ["Trained SDXL models to generate images in anime, comic book and cinematic styles."],
    ],
    technicalNotes: [
      {
        title: "Structured editing and preference data",
        text: "The model takes an instruction and one or more videos as input and produces a JSON editing plan. Human comparisons between two candidate plans for the same input provide paired preference data for DPO training.",
      },
    ],
  },
] as const;
