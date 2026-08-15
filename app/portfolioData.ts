export type DeskItem = {
  id: string;
  label: string;
  object: string;
  title: string;
  intro: string;
  notes: string[];
  details: string[];
  experienceEntries?: {
    role: string;
    organization: string;
    location?: string;
    period: string;
    summary: string;
    focus: string[];
    tags?: string[];
  }[];
  sections?: {
    heading: string;
    body: string;
  }[];
  aboutProfile?: {
    image: string;
    story: string[];
    currentFocus: string[];
    interests: string[];
    bring: {
      area: string;
      value: string;
    }[];
  };
  resumeProfile?: {
    versions: {
      id: string;
      label: string;
      context: string;
      href: string;
      highlights: string[];
    }[];
    facts: {
      label: string;
      value: string;
    }[];
    qa: {
      label: string;
      keywords: string[];
      answer: string;
    }[];
  };
  awardsProfile?: {
    groups: {
      category: string;
      title: string;
      issuer: string;
      period: string;
      summary: string;
      status?: string;
      evidenceHref?: string;
      evidenceType?: "image" | "file";
      items?: {
        name: string;
        date: string;
        issuer?: string;
      }[];
    }[];
  };
  cta?: {
    label: string;
    href: string;
  };
};

export type ProjectDetail = {
  id: string;
  title: string;
  context: string;
  summary: string;
  image: string;
  imageLayout?: "contain" | "cover";
  imagePosition?: string;
  imageAspect?: "wide" | "standard" | "soft" | "photo";
  tags: string[];
  overview: string;
  problem: string;
  approach: string;
  outcome: string;
  impact?: string;
  abstract?: {
    title: string;
    body: string;
    keywords?: string;
  };
  visuals?: {
    section: "approach" | "result";
    image: string;
    alt: string;
    caption: string;
  }[];
  files: {
    label: string;
    href: string;
  }[];
  artifacts?: {
    label: string;
    value: string;
    href?: string;
  }[];
  promptExamples?: {
    label: string;
    prompt: string;
  }[];
};

export const projectDetails: ProjectDetail[] = [
  {
    id: "eeg",
    title: "EEG Preprocessing and CHTC Pipeline",
    context: "ECHO Lab · Research Computing · CHTC",
    summary:
      "A Dockerized MATLAB, EEGLAB, and Python pipeline that scaled EEG preprocessing from raw CSV files to CHTC feature outputs.",
    image: "/objects/eeg-pipeline-overview.svg",
    tags: ["Docker", "MATLAB", "EEGLAB", "Python", "HTCondor"],
    overview:
      "Developed a reproducible EEG preprocessing pipeline using Docker, MATLAB, EEGLAB, and Python to process 400 raw EEG CSV files into final feature outputs. The work connected research analysis code with high-throughput computing infrastructure on UW-Madison CHTC.",
    problem:
      "EEG preprocessing workflows often depend on local software versions, MATLAB/EEGLAB configuration, file paths, manual setup steps, and licensing constraints. Scaling the workflow beyond a local machine introduced additional systems problems, including held jobs, disk quota limits, and output transfer errors.",
    approach:
      "I containerized the preprocessing workflow, used Python around the MATLAB/EEGLAB process, and adapted the pipeline for HTCondor execution on CHTC. While scaling the run, I troubleshot held jobs, MATLAB licensing constraints, disk quota issues, and output transfer failures.",
    outcome:
      "The pipeline processed 400 raw EEG CSV files into final feature outputs and scaled to approximately 10,894 HTCondor jobs on UW-Madison CHTC.",
    files: [
      {
        label: "Detailed workflow diagram",
        href: "/objects/eeg-workflow-diagram-clean.png",
      },
      {
        label: "Demo video",
        href: "https://drive.google.com/file/d/13WWV2jxj1q-XaPpGjYI5_uOPo70tJGsW/view?usp=sharing",
      },
    ],
    artifacts: [
      {
        label: "Scale",
        value: "400 raw EEG CSV files -> ~10,894 HTCondor jobs",
      },
      {
        label: "Docker image",
        value: "harveyjii/eeg-pipeline:chtc-matlab-r2025b-chunks-20260621",
      },
    ],
  },
  {
    id: "surgery",
    title: "Robotic-Assisted Surgery Training Study",
    context: "ECHO Lab · Human-Centered Healthcare Systems",
    summary:
      "A simulator-based study examining how training conditions shape RAS skill development, workload, and trainee engagement.",
    image: "/objects/ras-presentation-balanced.png",
    imageLayout: "contain",
    imageAspect: "photo",
    imagePosition: "center center",
    tags: ["RAS", "Human Factors", "Workload", "Simulator Study"],
    overview:
      "This project was conducted as part of ECHO Lab's research on Robotic-Assisted Surgery training. As the Robotic-Assisted Surgery market continues to grow, surgical training systems need to become more effective, scalable, and responsive to individual trainee differences. This project examined how different training conditions influence RAS skill development and cognitive workload across simulator-based sessions.",
    problem:
      "Robotic-Assisted Surgery requires highly structured training, but trainees may respond differently to the same training schedule. With increasing demand for RAS and ongoing concerns around surgical workforce capacity, improving training efficiency is an important healthcare systems challenge. The key question was how different training conditions affect both performance improvement and cognitive workload during skill development.",
    approach:
      "We compared multiple training conditions, including control, scheduling-based training, and adaptive training. The analysis focused on performance outcomes and cognitive workload patterns across sessions. Rather than looking only at whether trainees improved, we examined how each training condition shaped workload, variability, and the learning experience over time.",
    outcome:
      "Scheduling-based training showed large variability across participants, suggesting that human-factor differences played a significant role in how trainees responded to the condition. In contrast, adaptive training showed more moderate changes in workload across sessions, suggesting that adaptive training may help maintain an appropriate level of challenge during training.",
    impact:
      "This project provides data-driven insight into how RAS training systems can be designed to better support skill development, workload balance, and trainee engagement. From a systems perspective, it connects healthcare workforce challenges with human-centered training optimization. Future work will expand the sample size and develop deeper insight into how adaptive training can improve the effectiveness and scalability of robotic-assisted surgery training.",
    abstract: {
      title:
        "Training Smarter, Not Longer: Comparing Adaptive Approaches in Robotic-Assisted Surgery Education",
      body:
        "Training for robotic-assisted surgery (RAS) requires substantial time and individualized instruction. With static curricular, skill acquisition and retention vary among trainees, particularly under high or low cognitive workload. This highlights the need for adaptive approaches that maintain optimal challenge levels. This study compares three training strategies: a fixed training curriculum, personalized task assignment, and a condensed schedule. We examine how each approach influences cognitive workload, performance, and learning progression. Participants completed four sessions of simulated RAS tasks while brains and eye activity were recorded to measure workload. We hypothesize that participants will demonstrate progressive performance improvement and reduced cognitive workload across sessions. Findings may inform adaptive training designs that better support individualized skill development in surgical education.",
      keywords:
        "Adaptive Training, Cognitive Workload, Optimal Challenge Point",
    },
    visuals: [
      {
        section: "approach",
        image: "/objects/ras-study-design.png",
        alt: "Study design diagram comparing control, scheduling, and adaptive training conditions.",
        caption:
          "Study design: 15 participants completed four simulator-based sessions across control, scheduling, and adaptive training conditions.",
      },
      {
        section: "result",
        image: "/objects/ras-result.png",
        alt: "Result charts showing average task score and average workload by session.",
        caption:
          "Result view: performance and workload patterns varied across sessions and intervention conditions.",
      },
    ],
    files: [
      { label: "Research poster", href: "/files/ras-training-research-poster.pdf" },
    ],
    artifacts: [
      {
        label: "Systems lens",
        value: "Healthcare workforce capacity -> training efficiency -> workload-balanced skill development",
      },
    ],
  },
  {
    id: "decision",
    title: "Hybrid LLM-AHP Framework for Anti-Displacement Planning",
    context: "Idea Proposal · LLM + AHP · Urban Systems",
    summary:
      "A prototype decision-support framework for combining AI-assisted stakeholder reasoning with structured criteria weighting.",
    image: "/objects/anti-displacement-overview.svg",
    tags: ["LLM", "AHP", "Urban Planning", "Decision Support"],
    overview:
      "This project was developed as a research poster prototype for an idea proposal competition. We proposed a hybrid decision-support framework that combines Large Language Models and the Analytic Hierarchy Process to help predict and analyze displacement risk in urban planning. Using the Atlanta BeltLine as a case study, the project explored how AI-assisted reasoning, historical data, and community-centered metrics could support more equitable planning decisions.",
    problem:
      "Urban redevelopment can bring economic growth, but it can also create displacement pressure for vulnerable communities. Traditional planning analysis often relies on measurable indicators such as property values, business activity, and infrastructure investment, while harder-to-quantify factors like cultural retention, social networks, and community voice are difficult to include systematically.",
    approach:
      "We designed a prototype model that combines LLM-based persona simulation with AHP-based criteria weighting. The LLM component represented stakeholder perspectives and generated community-centered insights, while AHP provided a structured method for assigning weights to social, cultural, economic, and infrastructure-related factors.",
    outcome:
      "The poster presented simulated prediction results and community-centered metrics to show how the model could identify displacement risk patterns and explain which factors contributed to those risks. The prototype reported an example prediction breakdown of 83% true positive rate, 12% false positive rate, and 5% false negative rate.",
    impact:
      "From a tech consulting perspective, this project demonstrates how to translate an ambiguous social problem into a system design with clear data inputs, stakeholder criteria, analytical layers, and decision outputs. Future work would validate the framework with real community feedback, improve data quality, and test the model across multiple redevelopment contexts.",
    visuals: [
      {
        section: "approach",
        image: "/objects/anti-displacement-framework.png",
        alt: "Hybrid model, AHP weighting, predictive modeling, and system design diagram.",
        caption:
          "Prototype architecture: data collection, persona development, AHP weighting, predictive modeling, and decision-output layers.",
      },
      {
        section: "result",
        image: "/objects/anti-displacement-metrics.png",
        alt: "Prototype prediction accuracy and community-centered metrics charts.",
        caption:
          "Prototype metrics: simulated prediction accuracy and community-centered indicators used to explain displacement risk factors.",
      },
    ],
    files: [
      {
        label: "Research poster",
        href: "/files/anti-displacement-research-poster.pdf",
      },
    ],
    artifacts: [
      {
        label: "AHP risk score",
        value: "Risk_i = Σ(w_j × x_ij)",
      },
      {
        label: "Community score",
        value: "Score = Cultural×0.35 + Social×0.30 + Services×0.20 + Voice×0.15",
      },
      {
        label: "Economic stability",
        value: "Stability = (Business + Housing + Job) / 3",
      },
    ],
    promptExamples: [
      {
        label: "Persona simulation",
        prompt:
          "Act as a long-term small business owner near the Atlanta BeltLine. Given rent change, foot traffic, customer retention, and community events, summarize displacement concerns and assign a 1-5 risk signal.",
      },
      {
        label: "Criteria extraction",
        prompt:
          "Extract social, cultural, economic, and infrastructure factors from the stakeholder response. Return concise criteria, evidence phrases, and a suggested AHP comparison note.",
      },
    ],
  },
];

export const deskItems: DeskItem[] = [
  {
    id: "projects",
    label: "Projects",
    object: "Navy folder",
    title: "Selected systems work",
    intro:
      "Research and software projects that turn messy real-world workflows into repeatable systems.",
    notes: ["Docker", "MATLAB", "LLM + AHP", "Analytics"],
    details: [
      "Reproducible EEG Workflow Automation: Docker-based preprocessing workflow using MATLAB and EEGLAB.",
      "Robotic-Assisted Surgery Training Analytics: simulator performance and workload analysis for training evaluation.",
      "AI Decision-Support Framework for Anti-Displacement Planning: LLM + AHP approach for transparent planning trade-offs.",
    ],
    sections: [
      {
        heading: "EEG workflow automation",
        body:
          "Built around a research-computing problem: EEG preprocessing often breaks when environments, dependencies, or folder structures change. The project uses Docker, MATLAB, and EEGLAB to make preprocessing easier to reproduce, validate, and hand off across lab contexts.",
      },
      {
        heading: "Surgery training analytics",
        body:
          "Analyzes robotic-assisted surgery simulator data through the lens of performance, workload, and training condition comparison. The point is not only to compute metrics, but to help instructors and researchers interpret what those metrics imply.",
      },
      {
        heading: "Decision-support systems",
        body:
          "Explores how LLM outputs and AHP-style structured weighting can support anti-displacement planning. This fits the broader portfolio theme: converting qualitative signals and quantitative indicators into decisions people can audit.",
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    object: "Badge + tool",
    title: "Experience across real-world systems",
    intro:
      "Technical problem-solving across manufacturing operations, avionics maintenance, research computing, and student-led technology communities.",
    notes: ["Battery systems", "Research computing", "Human factors", "Operations"],
    details: [
      "A systems-facing path connecting software, data, manufacturing, aviation maintenance, and research.",
    ],
    experienceEntries: [
      {
        role: "Research Assistant",
        organization: "ECHO Lab, UW-Madison",
        period: "Jan 2026 - Present",
        summary:
          "Contributing to research projects at the intersection of human factors, healthcare systems, data analysis, and research computing.",
        focus: [
          "Analyze performance and cognitive workload data for robotic-assisted surgery training research.",
          "Support EEG preprocessing workflow development using MATLAB, EEGLAB, Docker, and scalable computing tools.",
          "Collaborate with interdisciplinary researchers to turn experimental data into interpretable insights.",
        ],
        tags: ["Research computing", "Human factors", "MATLAB", "Docker"],
      },
      {
        role: "Software Development Intern",
        organization: "Samsung SDI Global Internship",
        location: "South Korea",
        period: "Apr 2026 - Jul 2026",
        summary:
          "Built battery-state diagnostic logic in an industrial software context, connecting signal processing with manufacturing reliability.",
        focus: [
          "Built an adaptive multi-channel signal processing framework for battery state assessment, enabling sub-100ms anomaly detection across 21 battery configurations.",
          "Integrated EIS temperature and impedance data through 4 parallel diagnostic channels with OR-fusion logic to detect single-cell anomalies and module-wide degradation.",
          "Implemented noise-resilient diagnostic logic to improve detection reliability across varying battery conditions and reduce dependence on per-line calibration.",
        ],
        tags: ["Battery diagnostics", "Signal processing", "EIS", "Sub-100ms"],
      },
      {
        role: "Project Participant",
        organization: "Korean Undergraduate Computer Science Union",
        location: "UW-Madison Club",
        period: "Sep 2025 - Dec 2025",
        summary:
          "Participated in a semester-long computer science team project and presentation-based activities through a student-led CS community.",
        focus: [
          "Collaborated with peers on a technical team project.",
          "Practiced presenting technical ideas clearly to an audience.",
          "Engaged with a student community focused on computer science and career development.",
        ],
        tags: ["Team project", "Presentation", "CS community"],
      },
      {
        role: "Club Co-Founder",
        organization: "THEME Workshop Club, SUNY Korea",
        period: "Mar 2024 - Dec 2024",
        summary:
          "Co-founded a student-led workshop club that invited professors and organized weekly internal workshops for academic and professional development.",
        focus: [
          "Organized and facilitated weekly workshops with club members on academic and career development topics.",
          "Led sessions on portfolio building and strategies for reaching out to professors.",
          "Supported a collaborative learning environment through peer discussion, workshop planning, and external engagement activities.",
        ],
        tags: ["Co-founder", "Workshops", "Professor outreach"],
      },
      {
        role: "Avionics Equipment Maintenance Specialist",
        organization: "Republic of Korea Air Force",
        period: "Mar 2020 - Dec 2021",
        summary:
          "Managed maintenance-related materials and safety checks for fighter jet weapon-system components in a mission-critical environment.",
        focus: [
          "Supported maintenance of aviation electronic equipment in a mission-critical environment.",
          "Developed discipline in troubleshooting, documentation, and technical responsibility.",
          "Gained experience working within structured, high-reliability operational systems.",
        ],
        tags: ["Avionics", "Safety-critical", "Documentation"],
      },
      {
        role: "Process Assistant",
        organization: "Samsung SDI",
        period: "Feb 2019 - Feb 2020",
        summary:
          "Gained hands-on exposure to battery manufacturing operations through coating-process monitoring, production issue analysis, and quality-related communication.",
        focus: [
          "Supported manufacturing process operations in a high-volume production environment.",
          "Developed practical understanding of quality, efficiency, safety, and workflow coordination.",
          "Built early interest in how technical systems affect real industrial operations.",
        ],
        tags: ["Manufacturing", "Process monitoring", "Quality"],
      },
    ],
  },
  {
    id: "awards",
    label: "Awards",
    object: "Certificate",
    title: "Recognition & credentials",
    intro:
      "Verified academic, professional, and technical signals grouped by what they represent.",
    notes: ["Scholarship", "Internship", "Certificates"],
    details: [
      "Grouped recognition and credential records for scholarship, internship completion, and technical certifications.",
    ],
    awardsProfile: {
      groups: [
        {
          category: "Scholarship",
          title: "College of Letters & Science General Scholarship",
          issuer: "University of Wisconsin-Madison",
          period: "Spring 2026",
          summary:
            "Academic scholarship recognition from UW-Madison's College of Letters & Science.",
          status: "Academic recognition",
        },
        {
          category: "Internship Certificate",
          title: "Samsung SDI Global Internship Certificate",
          issuer: "Samsung SDI",
          period: "2026",
          summary:
            "Certificate of completion for the Samsung SDI Global Internship, connected to software work in an industrial battery systems context.",
          status: "Evidence ready",
          evidenceHref: "/objects/samsung-sdi-global-internship-certificate.jpg",
          evidenceType: "image",
        },
        {
          category: "Technical Certifications",
          title: "National Technical Certifications",
          issuer: "Human Resources Development Service of Korea",
          period: "2017 - 2018",
          summary:
            "Early technical credentials across information processing, electricity, and computer fundamentals.",
          status: "Technical foundation",
          items: [
            {
              name: "Craftsman Information Processing",
              date: "May 2018",
            },
            {
              name: "Craftsman Electricity",
              date: "Sep 2017",
            },
            {
              name: "Craftsman Computer",
              date: "Jun 2017",
            },
          ],
        },
      ],
    },
    sections: [
      {
        heading: "Why this matters",
        body:
          "These signals support the broader portfolio story: academic consistency, industrial exposure, and technical foundations that connect software work with real-world systems.",
      },
      {
        heading: "Evidence to attach",
        body:
          "The Samsung SDI Global Internship certificate can be attached here as an image or PDF when the file is ready.",
      },
    ],
  },
  {
    id: "about",
    label: "About",
    object: "HJ card",
    title: "Harvey Ji",
    intro:
      "Computer Science student at UW-Madison focused on data, automation, and technology-driven problem solving for industrial and human-centered systems.",
    notes: ["CS", "Systems", "Consulting", "Software"],
    details: [
      "University of Wisconsin-Madison student studying Computer Science with an Economic Analysis Certificate direction.",
      "Long-term goal: CS-based systems engineering and field consulting work.",
      "Current positioning: software roles, research computing roles, and systems-facing internships.",
      "Core theme: translating physical or organizational constraints into usable technical systems.",
    ],
    aboutProfile: {
      image: "/objects/harvey-about.jpg",
      story: [
        "My background spans manufacturing operations, avionics maintenance, and industrial engineering research, which shaped my interest in solving real operational problems with technical tools.",
        "I am building toward a career in tech consulting, where I can connect software, analytics, and business context to improve how organizations make decisions and operate.",
      ],
      currentFocus: [
        "Computer Science B.S. at UW-Madison",
        "Consulting Certificate",
        "Research Assistant at ECHO Lab",
        "Software learning related to Computer Science and System Engineering",
        "Interested in Systems Engineering and Analytics",
      ],
      interests: [
        "Software Development",
        "Data Analytics",
        "Tech Consulting",
        "Optimization",
        "Human-Centered Systems",
      ],
      bring: [
        {
          area: "Workflow Automation",
          value:
            "Building reproducible research and data pipelines using Docker, MATLAB, and structured workflows.",
        },
        {
          area: "Data Analytics",
          value:
            "Analyzing performance, workload, and high-dimensional data to support decision-making.",
        },
        {
          area: "AI and Decision Support",
          value:
            "Exploring ML, LLM, and structured frameworks for complex planning and classification problems.",
        },
        {
          area: "Industry Context",
          value:
            "Bringing manufacturing, avionics maintenance, and industrial systems experience into technical work.",
        },
      ],
    },
    sections: [
      {
        heading: "Positioning",
        body:
          "I am interested in software that has to survive contact with real operations: labs, factories, maintenance floors, and planning rooms. That makes the portfolio useful for both software engineering roles and systems/consulting-oriented teams.",
      },
      {
        heading: "What I bring",
        body:
          "The through-line is not only code. It is the ability to understand workflows, constraints, stakeholders, and data, then turn that into a technical system that can be tested, explained, and improved.",
      },
      {
        heading: "Where I am heading",
        body:
          "The long-term target is CS-based systems engineering or field consulting: work where software, operations, and decision-making meet in the same room.",
      },
    ],
  },
  {
    id: "resume",
    label: "Resume",
    object: "Resume sheet",
    title: "Resume desk",
    intro:
      "View, compare, and download role-specific resumes for software and consulting-oriented applications.",
    notes: ["Software", "Consulting", "PDF", "Q&A"],
    details: [
      "Choose the resume version that best matches the role, preview it directly, or download the PDF.",
    ],
    resumeProfile: {
      versions: [
        {
          id: "software",
          label: "Software Resume",
          context: "Software roles, research computing, data pipelines",
          href: "/files/harvey-ji-software-resume.pdf",
          highlights: [
            "Python, C++, Java, MATLAB, R, Docker, Git, Linux, EEGLAB",
            "EEG preprocessing pipeline using MATLAB, EEGLAB, Python, Docker, and CHTC",
            "LLM-AHP displacement risk analyzer using Python, FastAPI, and React",
            "Samsung SDI signal processing framework for battery state assessment",
          ],
        },
        {
          id: "consulting",
          label: "Consulting Resume",
          context: "Tech consulting, systems analysis, industrial problem solving",
          href: "/files/harvey-ji-consulting-resume.pdf",
          highlights: [
            "CS B.S. at UW-Madison with Certificate in Consulting",
            "Manufacturing, avionics maintenance, research computing, and decision-support systems",
            "Reduced estimated sequential EEG processing runtime from about 567 days to a few days through CHTC scaling",
            "Hybrid LLM-AHP framework for transparent urban planning decision support",
          ],
        },
      ],
      facts: [
        {
          label: "Education",
          value:
            "University of Wisconsin-Madison, B.S. in Computer Science, Certificate in Consulting, GPA 3.89/4.00.",
        },
        {
          label: "Technical stack",
          value:
            "Python, C++, Java, MATLAB, R, Docker, Git, Linux, EEGLAB, Excel, data preprocessing, feature extraction, statistical analysis, and workflow automation.",
        },
        {
          label: "Systems background",
          value:
            "Experience across Samsung SDI manufacturing, Republic of Korea Air Force avionics maintenance, ECHO Lab research computing, and student technology leadership.",
        },
      ],
      qa: [
        {
          label: "What kind of person is Harvey?",
          keywords: ["person", "who", "harvey", "about", "fit", "summary"],
          answer:
            "Harvey is a CS student who connects software with real operational systems. His resume shows hands-on context in manufacturing, avionics maintenance, research computing, and data-driven decision support, which makes him strongest in roles that need both technical execution and systems thinking.",
        },
        {
          label: "Why software roles?",
          keywords: ["software", "sw", "developer", "programming", "coding"],
          answer:
            "For software roles, the strongest signals are Python/C++/Java/MATLAB/R, Docker, Git, Linux, EEG preprocessing automation, the FastAPI/React LLM-AHP tool, and Samsung SDI's battery diagnostic signal-processing work.",
        },
        {
          label: "Why consulting roles?",
          keywords: ["consulting", "consultant", "business", "client", "strategy"],
          answer:
            "For consulting-oriented roles, the resume points to a rare mix: CS, consulting certificate, manufacturing operations, avionics maintenance, research analytics, and decision-support frameworks. He can translate ambiguous operational problems into structured technical solutions.",
        },
        {
          label: "What are the strongest projects?",
          keywords: ["project", "research", "eeg", "ras", "llm", "ahp"],
          answer:
            "The strongest projects are the EEG preprocessing and CHTC pipeline, robotic-assisted surgery training analysis, and the Hybrid LLM-AHP urban planning decision framework. Together they show reproducible computing, human-centered analytics, and structured decision support.",
        },
        {
          label: "What stands out technically?",
          keywords: ["technical", "skills", "stack", "tools", "language"],
          answer:
            "Technically, the resume highlights Python, C++, Java, MATLAB, R, Docker, Git, Linux, EEGLAB, data preprocessing, feature extraction, statistical analysis, workflow automation, and scalable research computing on CHTC.",
        },
      ],
    },
  },
];
