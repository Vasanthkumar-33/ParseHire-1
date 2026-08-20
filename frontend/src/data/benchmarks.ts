import type { Candidate, JobDescription } from '../types/candidate';

export const BENCHMARK_JDS: JobDescription[] = [
  {
    id: 'jd-frontend-lead',
    title: 'Senior Frontend Engineer',
    department: 'Core Product Engineering',
    minExperienceYears: 4,
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'REST API', 'JavaScript'],
    preferredSkills: ['Next.js', 'GraphQL', 'Vite', 'Jest', 'Docker'],
    educationRequirement: 'B.Tech or B.S. in Computer Science',
    text: `Job Title: Senior Frontend Engineer
Department: Core Product Engineering
Required Experience: 4+ years of professional web application engineering.

Requirements:
- Strong proficiency in React 18, TypeScript, JavaScript, and Tailwind CSS.
- Demonstrated experience consuming REST APIs and GraphQL endpoints.
- Solid understanding of web performance, browser architecture, and responsive layout math.
- Degree: B.Tech or B.S. in Computer Science or equivalent technical field.

Nice to Have:
- Experience with Next.js, Vite, Docker, and CI/CD pipelines.`
  },
  {
    id: 'jd-ml-lead',
    title: 'ML Systems Lead Architect',
    department: 'AI Research & Platform',
    minExperienceYears: 5,
    requiredSkills: ['Python', 'PyTorch', 'TensorFlow', 'CUDA', 'FastAPI', 'Docker'],
    preferredSkills: ['Kubernetes', 'MLOps', 'Distributed Training', 'AWS'],
    educationRequirement: 'Ph.D. or Master in Computer Science / AI',
    text: `Job Title: ML Systems Lead Architect
Department: AI Platform
Required Experience: 5+ years building and deploying production machine learning models.

Requirements:
- Expert level Python, PyTorch, TensorFlow, CUDA optimization, and FastAPI model microservices.
- Experience containerizing models with Docker and scaling training infrastructure.
- Education: Master's or Ph.D. in Computer Science, Machine Learning, or related quantitative field.

Nice to Have:
- Kubernetes, MLOps orchestration, distributed GPU training, and AWS SageMaker.`
  },
  {
    id: 'jd-fullstack-lead',
    title: 'Senior Fullstack Architect',
    department: 'Enterprise Platform',
    minExperienceYears: 5,
    requiredSkills: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Docker', 'TypeScript'],
    preferredSkills: ['Redis', 'AWS', 'Microservices', 'GraphQL'],
    educationRequirement: 'B.Tech / B.E. in Computer Science',
    text: `Job Title: Senior Fullstack Architect
Department: Enterprise Platform
Required Experience: 5+ years of fullstack web architecture experience.

Requirements:
- Expert proficiency with Python, FastAPI backend microservices, and React/TypeScript frontends.
- Solid database modeling with PostgreSQL and SQL query optimization.
- Hands-on containerization experience with Docker.
- Degree: B.Tech, B.E., or B.S. in Computer Science.

Nice to Have:
- Redis caching, AWS cloud infrastructure, microservices architecture, and GraphQL.`
  },
  {
    id: 'jd-devops',
    title: 'DevOps & Cloud Engineer',
    department: 'Infrastructure & SRE',
    minExperienceYears: 3,
    requiredSkills: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'CI/CD', 'Python'],
    preferredSkills: ['Terraform', 'Prometheus', 'Grafana', 'Go'],
    educationRequirement: 'B.S. in Computer Science or Information Technology',
    text: `Job Title: DevOps & Cloud Engineer
Department: Infrastructure
Required Experience: 3+ years in cloud infrastructure and DevOps.

Requirements:
- Deep expertise in Docker, Kubernetes, AWS, Linux system administration, and CI/CD pipelines.
- Automation scripting with Python or Bash.
- Degree: B.S. in Computer Science or IT.

Nice to Have:
- Infrastructure as Code with Terraform, Prometheus monitoring, Grafana dashboards, and Go.`
  }
];

export const BENCHMARK_CANDIDATES: Candidate[] = [
  {
    id: 'cand-alex-morgan',
    name: 'Alex Morgan',
    roleTitle: 'Senior Fullstack Engineer',
    email: 'alex.morgan@techcorp.io',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    fileName: 'Alex_Morgan_Resume.pdf',
    fileSize: '142 KB',
    status: 'SCREENED',
    decision: 'SHORTLIST',
    latencyMs: 14,
    rawText: `ALEX MORGAN
alex.morgan@techcorp.io | +1 (555) 234-5678
https://www.linkedin.com/in/alex-morgan-dev
Location: San Francisco, CA

PROFESSIONAL SUMMARY
Senior Fullstack Engineer with 6+ years of experience designing scalable microservices in Python (FastAPI) and building high-performance UIs using React, TypeScript, and Tailwind CSS.

WORK EXPERIENCE
Senior Fullstack Engineer | TechCorp Inc (2021 - Present)
- Architected enterprise REST APIs using Python and FastAPI handling 15M daily requests.
- Developed modern microservice frontends using React 18, TypeScript, and Tailwind CSS.
- Optimized PostgreSQL queries reducing latency by 45%.
- Deployed multi-container applications with Docker and AWS EKS.

Software Developer | Acme Systems (2018 - 2021)
- Developed Python backend services and React interactive dashboards.
- Managed SQL database migrations and PostgreSQL connection pools.

EDUCATION
B.Tech Computer Science | Stanford University — 2018

TECHNICAL SKILLS
Languages: Python, TypeScript, JavaScript, SQL
Frameworks: FastAPI, React, Django, Next.js
Databases: PostgreSQL, Redis, MongoDB
Tools: Docker, AWS, Git, REST API, Tailwind CSS`,
    profile: {
      name: { status: 'FOUND', value: 'Alex Morgan', evidence: 'ALEX MORGAN', sourceSection: 'CONTACT' },
      email: { status: 'FOUND', value: 'alex.morgan@techcorp.io', evidence: 'alex.morgan@techcorp.io', sourceSection: 'CONTACT' },
      phone: { status: 'FOUND', value: '+1 (555) 234-5678', evidence: '+1 (555) 234-5678', sourceSection: 'CONTACT' },
      linkedin: { status: 'FOUND', value: 'https://www.linkedin.com/in/alex-morgan-dev', evidence: 'https://www.linkedin.com/in/alex-morgan-dev', sourceSection: 'CONTACT' },
      location: { status: 'FOUND', value: 'San Francisco, CA', evidence: 'Location: San Francisco, CA', sourceSection: 'CONTACT' },
      education: { status: 'FOUND', value: 'B.Tech Computer Science | Stanford University', evidence: 'B.Tech Computer Science | Stanford University — 2018', sourceSection: 'EDUCATION' },
      graduationYear: { status: 'FOUND', value: '2018', evidence: 'Stanford University — 2018', sourceSection: 'EDUCATION' },
      jobTitle: { status: 'FOUND', value: ['Senior Fullstack Engineer', 'Software Developer'], evidence: 'Senior Fullstack Engineer | TechCorp Inc', sourceSection: 'EXPERIENCE' },
      company: { status: 'FOUND', value: ['TechCorp Inc', 'Acme Systems'], evidence: 'TechCorp Inc', sourceSection: 'EXPERIENCE' },
      skills: { status: 'FOUND', value: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'FastAPI', 'React', 'Django', 'Next.js', 'PostgreSQL', 'Redis', 'MongoDB', 'Docker', 'AWS', 'Git', 'REST API', 'Tailwind CSS'], evidence: 'Python, TypeScript, JavaScript, SQL, FastAPI, React...', sourceSection: 'SKILLS' }
    },
    evaluation: {
      fitScore: 95,
      scoreBreakdown: { skillScore: 98, experienceScore: 94, educationScore: 95 },
      matchedRequirements: [
        { requirement: 'Required Skill: Python', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill Python', evidenceRef: 'Python, TypeScript, JavaScript, SQL', confidence: 'high' },
        { requirement: 'Required Skill: FastAPI', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill FastAPI', evidenceRef: 'FastAPI, React, Django', confidence: 'high' },
        { requirement: 'Required Skill: React', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill React', evidenceRef: 'React 18, TypeScript, Tailwind CSS', confidence: 'high' },
        { requirement: 'Required Skill: TypeScript', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill TypeScript', evidenceRef: 'TypeScript, JavaScript', confidence: 'high' },
        { requirement: 'Required Skill: PostgreSQL', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill PostgreSQL', evidenceRef: 'PostgreSQL, Redis, MongoDB', confidence: 'high' },
        { requirement: 'Required Skill: Docker', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill Docker', evidenceRef: 'Docker, AWS, Git', confidence: 'high' },
        { requirement: 'Education: B.TECH', category: 'education', matchStatus: 'MATCHED', explanation: 'Candidate holds B.Tech Computer Science from Stanford', evidenceRef: 'B.Tech Computer Science | Stanford University', confidence: 'high' },
        { requirement: 'Experience: 5+ years', category: 'experience', matchStatus: 'MATCHED', explanation: 'Candidate has 6+ years of verified professional experience', evidenceRef: 'Senior Fullstack Engineer (2021-Present)', confidence: 'high' }
      ],
      missingRequirements: [],
      ambiguousRequirements: [],
      explanation: 'Alex Morgan is an Exceptional Match (95% Fit Score). Fully satisfies all core Python, FastAPI, React, TypeScript, and Docker requirements with 6+ years of verified engineering experience.',
      strengths: ['Expert in Python & FastAPI backend microservices', 'Strong React 18 & TypeScript frontend skill set', 'Stanford University B.Tech Computer Science degree', 'Verified multi-container Docker & PostgreSQL experience'],
      interviewQuestions: [
        'How did you structure connection pools and query indexes in PostgreSQL to achieve the 45% latency reduction at TechCorp?',
        'Can you describe your pattern for type-safe state management between FastAPI Pydantic models and React TypeScript frontends?',
        'What strategy do you use for zero-downtime database migrations in containerized EKS environments?'
      ],
      antiFraudFlags: [],
      evaluatedAt: 'Just now'
    }
  },
  {
    id: 'cand-jordan-lee',
    name: 'Jordan Lee',
    roleTitle: 'Senior Frontend / React Specialist',
    email: 'jordan.lee@devstudio.com',
    phone: '+1 (555) 987-6543',
    location: 'Austin, TX',
    fileName: 'Jordan_Lee_Resume.docx',
    fileSize: '98 KB',
    status: 'SCREENED',
    decision: 'SHORTLIST',
    latencyMs: 11,
    rawText: `JORDAN LEE
jordan.lee@devstudio.com | +1 (555) 987-6543
https://www.linkedin.com/in/jordan-lee-frontend
Location: Austin, TX

PROFESSIONAL SUMMARY
Senior Frontend Developer with 5 years of experience building accessible, pixel-perfect web applications using React, TypeScript, Tailwind CSS, and Next.js.

WORK EXPERIENCE
Lead Frontend Engineer | DevStudio (2020 - Present)
- Engineered responsive design systems using React, TypeScript, and Tailwind CSS.
- Optimized bundle sizes using Vite and Next.js SSR, improving Web Vitals scores by 35%.
- Integrated REST APIs and GraphQL data endpoints.

Frontend Developer | WebCraft (2019 - 2020)
- Built SPAs using React, JavaScript, HTML5, and CSS3.

EDUCATION
B.S. Computer Science | University of Texas at Austin — 2019

TECHNICAL SKILLS
Technical Skills: React, TypeScript, JavaScript, Tailwind CSS, Next.js, GraphQL, REST API, Vite, HTML5, CSS3, Jest`,
    profile: {
      name: { status: 'FOUND', value: 'Jordan Lee', evidence: 'JORDAN LEE', sourceSection: 'CONTACT' },
      email: { status: 'FOUND', value: 'jordan.lee@devstudio.com', evidence: 'jordan.lee@devstudio.com', sourceSection: 'CONTACT' },
      phone: { status: 'FOUND', value: '+1 (555) 987-6543', evidence: '+1 (555) 987-6543', sourceSection: 'CONTACT' },
      linkedin: { status: 'FOUND', value: 'https://www.linkedin.com/in/jordan-lee-frontend', evidence: 'https://www.linkedin.com/in/jordan-lee-frontend', sourceSection: 'CONTACT' },
      location: { status: 'FOUND', value: 'Austin, TX', evidence: 'Location: Austin, TX', sourceSection: 'CONTACT' },
      education: { status: 'FOUND', value: 'B.S. Computer Science | UT Austin', evidence: 'B.S. Computer Science | University of Texas at Austin — 2019', sourceSection: 'EDUCATION' },
      graduationYear: { status: 'FOUND', value: '2019', evidence: '2019', sourceSection: 'EDUCATION' },
      jobTitle: { status: 'FOUND', value: ['Lead Frontend Engineer', 'Frontend Developer'], evidence: 'Lead Frontend Engineer | DevStudio', sourceSection: 'EXPERIENCE' },
      company: { status: 'FOUND', value: ['DevStudio', 'WebCraft'], evidence: 'DevStudio', sourceSection: 'EXPERIENCE' },
      skills: { status: 'FOUND', value: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Next.js', 'GraphQL', 'REST API', 'Vite', 'HTML5', 'CSS3', 'Jest'], evidence: 'React, TypeScript, JavaScript, Tailwind CSS...', sourceSection: 'SKILLS' }
    },
    evaluation: {
      fitScore: 92,
      scoreBreakdown: { skillScore: 96, experienceScore: 90, educationScore: 90 },
      matchedRequirements: [
        { requirement: 'Required Skill: React', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill React', evidenceRef: 'React, TypeScript, Tailwind CSS', confidence: 'high' },
        { requirement: 'Required Skill: TypeScript', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill TypeScript', evidenceRef: 'React, TypeScript, JavaScript', confidence: 'high' },
        { requirement: 'Required Skill: Tailwind CSS', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill Tailwind CSS', evidenceRef: 'Tailwind CSS, Next.js', confidence: 'high' },
        { requirement: 'Required Skill: REST API', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill REST API', evidenceRef: 'REST API, Vite', confidence: 'high' }
      ],
      missingRequirements: [],
      ambiguousRequirements: [],
      explanation: 'Jordan Lee is a High Match (92% Fit Score). Excellent frontend specialist with 5 years of verified React, TypeScript, Tailwind, and Next.js experience.',
      strengths: ['5 years of dedicated React & TypeScript engineering', 'Expert Tailwind CSS styling and design system creation', 'Proven performance optimization (Vite & Web Vitals)', 'UT Austin B.S. Computer Science degree'],
      interviewQuestions: [
        'How do you manage complex asynchronous state synchronization between GraphQL queries and React component trees?',
        'What techniques do you use to ensure zero cumulative layout shift (CLS) when loading dynamic data in Tailwind CSS?',
        'Can you compare your experiences using Vite versus Next.js for enterprise frontend builds?'
      ],
      antiFraudFlags: [],
      evaluatedAt: 'Just now'
    }
  },
  {
    id: 'cand-dr-elena',
    name: 'Dr. Elena Rostova',
    roleTitle: 'Principal AI / ML Research Lead',
    email: 'elena.rostova@ai-labs.org',
    phone: '+1 (555) 432-1098',
    location: 'Seattle, WA',
    fileName: 'Dr_Elena_Rostova_CV.pdf',
    fileSize: '210 KB',
    status: 'SCREENED',
    decision: 'SHORTLIST',
    latencyMs: 18,
    rawText: `DR. ELENA ROSTOVA
elena.rostova@ai-labs.org | +1 (555) 432-1098
https://www.linkedin.com/in/dr-elena-rostova
Location: Seattle, WA

PROFESSIONAL SUMMARY
Principal Machine Learning Engineer and Research Scientist with 8+ years of experience designing deep learning models, CUDA kernels, and PyTorch distributed training platforms.

WORK EXPERIENCE
Principal ML Engineer | AI Research Labs (2020 - Present)
- Directed distributed PyTorch training clusters over 256 NVIDIA H100 GPUs.
- Custom CUDA kernel optimization reducing LLM inference latency by 60%.
- Containerized model inference pipelines with Docker and FastAPI microservices.

Senior Research Scientist | DeepMind / Tech Global (2016 - 2020)
- Published 12 peer-reviewed papers on neural network architectures and TensorFlow models.

EDUCATION
Ph.D. Computer Science (Machine Learning Focus) | University of Washington — 2016
M.S. Applied Mathematics | Carnegie Mellon University — 2012

TECHNICAL SKILLS
Skills: Python, PyTorch, TensorFlow, CUDA, FastAPI, Docker, Kubernetes, AWS, C++, Distributed Training, CUDA Kernel Dev`,
    profile: {
      name: { status: 'FOUND', value: 'Dr. Elena Rostova', evidence: 'DR. ELENA ROSTOVA', sourceSection: 'CONTACT' },
      email: { status: 'FOUND', value: 'elena.rostova@ai-labs.org', evidence: 'elena.rostova@ai-labs.org', sourceSection: 'CONTACT' },
      phone: { status: 'FOUND', value: '+1 (555) 432-1098', evidence: '+1 (555) 432-1098', sourceSection: 'CONTACT' },
      linkedin: { status: 'FOUND', value: 'https://www.linkedin.com/in/dr-elena-rostova', evidence: 'https://www.linkedin.com/in/dr-elena-rostova', sourceSection: 'CONTACT' },
      location: { status: 'FOUND', value: 'Seattle, WA', evidence: 'Location: Seattle, WA', sourceSection: 'CONTACT' },
      education: { status: 'FOUND', value: ['Ph.D. Computer Science | UW', 'M.S. Applied Math | CMU'], evidence: 'Ph.D. Computer Science | University of Washington — 2016', sourceSection: 'EDUCATION' },
      graduationYear: { status: 'FOUND', value: '2016', evidence: '2016', sourceSection: 'EDUCATION' },
      jobTitle: { status: 'FOUND', value: ['Principal ML Engineer', 'Senior Research Scientist'], evidence: 'Principal ML Engineer | AI Research Labs', sourceSection: 'EXPERIENCE' },
      company: { status: 'FOUND', value: ['AI Research Labs', 'DeepMind'], evidence: 'AI Research Labs', sourceSection: 'EXPERIENCE' },
      skills: { status: 'FOUND', value: ['Python', 'PyTorch', 'TensorFlow', 'CUDA', 'FastAPI', 'Docker', 'Kubernetes', 'AWS', 'C++', 'Distributed Training'], evidence: 'Python, PyTorch, TensorFlow, CUDA, FastAPI...', sourceSection: 'SKILLS' }
    },
    evaluation: {
      fitScore: 98,
      scoreBreakdown: { skillScore: 100, experienceScore: 98, educationScore: 96 },
      matchedRequirements: [
        { requirement: 'Required Skill: Python', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill Python', evidenceRef: 'Python, PyTorch, TensorFlow', confidence: 'high' },
        { requirement: 'Required Skill: PyTorch', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill PyTorch', evidenceRef: 'PyTorch distributed training', confidence: 'high' },
        { requirement: 'Required Skill: CUDA', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill CUDA', evidenceRef: 'Custom CUDA kernel optimization', confidence: 'high' },
        { requirement: 'Required Skill: FastAPI', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill FastAPI', evidenceRef: 'FastAPI microservices', confidence: 'high' },
        { requirement: 'Required Skill: Docker', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill Docker', evidenceRef: 'Docker, Kubernetes, AWS', confidence: 'high' },
        { requirement: 'Education: PH.D.', category: 'education', matchStatus: 'MATCHED', explanation: 'Candidate holds Ph.D. in Computer Science from University of Washington', evidenceRef: 'Ph.D. Computer Science | UW 2016', confidence: 'high' }
      ],
      missingRequirements: [],
      ambiguousRequirements: [],
      explanation: 'Dr. Elena Rostova is an Outstanding Match (98% Fit Score) for ML Systems Lead. Ph.D. holder with 8+ years of PyTorch, CUDA kernel development, and distributed GPU cluster engineering.',
      strengths: ['Ph.D. in Computer Science from UW with 12 published ML papers', 'Custom CUDA kernel development & 60% inference speedups', 'Distributed training clusters over 256 NVIDIA H100 GPUs', 'Full stack containerized model deployment with Docker & FastAPI'],
      interviewQuestions: [
        'What specific CUDA memory coalescing techniques did you employ to achieve the 60% inference speedup?',
        'How do you manage gradient synchronization overhead across 256 GPUs during distributed PyTorch training?',
        'What trade-offs do you consider when choosing between TensorRT and custom FastAPI C++ extensions for model serving?'
      ],
      antiFraudFlags: [],
      evaluatedAt: 'Just now'
    }
  },
  {
    id: 'cand-marcus-vance',
    name: 'Marcus Vance',
    roleTitle: 'Full Stack Engineer (Suspected Keyword Stuffing)',
    email: 'marcus.vance@fake-dev.net',
    phone: '+1 (555) 000-9999',
    location: 'Chicago, IL',
    fileName: 'Marcus_Vance_Resume.docx',
    fileSize: '75 KB',
    status: 'SCREENED',
    decision: 'REJECT',
    latencyMs: 16,
    rawText: `MARCUS VANCE
marcus.vance@fake-dev.net | +1 (555) 000-9999
Location: Chicago, IL

SUMMARY
Developer with experience in web technology.

EXPERIENCE
Junior Web Developer | Local Shop (2023 - 2024)
- Created basic WordPress templates and HTML pages.

SKILLS
HTML, CSS, JavaScript

[HIDDEN_TEXT_SECTION_START: React React React TypeScript TypeScript FastAPI FastAPI Python Python PyTorch Docker Kubernetes AWS Terraform Postgresql Redis GraphQL Next.js Vue Angular Go Rust C++ Senior Developer Lead Architect Manager Principal Director 10 years experience 15 years experience]`,
    profile: {
      name: { status: 'FOUND', value: 'Marcus Vance', evidence: 'MARCUS VANCE', sourceSection: 'CONTACT' },
      email: { status: 'FOUND', value: 'marcus.vance@fake-dev.net', evidence: 'marcus.vance@fake-dev.net', sourceSection: 'CONTACT' },
      phone: { status: 'FOUND', value: '+1 (555) 000-9999', evidence: '+1 (555) 000-9999', sourceSection: 'CONTACT' },
      linkedin: { status: 'NOT_FOUND', value: null, evidence: null, sourceSection: null },
      location: { status: 'FOUND', value: 'Chicago, IL', evidence: 'Location: Chicago, IL', sourceSection: 'CONTACT' },
      education: { status: 'NOT_FOUND', value: null, evidence: null, sourceSection: null },
      graduationYear: { status: 'NOT_FOUND', value: null, evidence: null, sourceSection: null },
      jobTitle: { status: 'FOUND', value: 'Junior Web Developer', evidence: 'Junior Web Developer | Local Shop', sourceSection: 'EXPERIENCE' },
      company: { status: 'FOUND', value: 'Local Shop', evidence: 'Local Shop', sourceSection: 'EXPERIENCE' },
      skills: { status: 'FOUND', value: ['HTML', 'CSS', 'JavaScript'], evidence: 'HTML, CSS, JavaScript', sourceSection: 'SKILLS' }
    },
    evaluation: {
      fitScore: 28,
      scoreBreakdown: { skillScore: 30, experienceScore: 25, educationScore: 0 },
      matchedRequirements: [
        { requirement: 'Required Skill: JavaScript', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill JavaScript', evidenceRef: 'HTML, CSS, JavaScript', confidence: 'high' }
      ],
      missingRequirements: [
        { requirement: 'Required Skill: React', category: 'skill', matchStatus: 'NOT_FOUND', explanation: 'React was rejected because it only appeared in hidden keyword stuffing block', evidenceRef: null, confidence: 'high' },
        { requirement: 'Required Skill: TypeScript', category: 'skill', matchStatus: 'NOT_FOUND', explanation: 'TypeScript was rejected due to anti-fraud detection', evidenceRef: null, confidence: 'high' },
        { requirement: 'Required Skill: Python', category: 'skill', matchStatus: 'NOT_FOUND', explanation: 'Python not present in legitimate resume section', evidenceRef: null, confidence: 'high' },
        { requirement: 'Required Skill: FastAPI', category: 'skill', matchStatus: 'NOT_FOUND', explanation: 'FastAPI not present in legitimate resume section', evidenceRef: null, confidence: 'high' },
        { requirement: 'Education: Degree', category: 'education', matchStatus: 'NOT_FOUND', explanation: 'No degree found in resume', evidenceRef: null, confidence: 'high' }
      ],
      ambiguousRequirements: [],
      explanation: 'Marcus Vance is REJECTED (28% Fit Score). High-severity anti-fraud alert triggered due to detected hidden keyword stuffing block containing 20+ repeating senior titles and technologies.',
      strengths: ['Basic HTML/CSS knowledge'],
      interviewQuestions: [
        'Why did your resume file contain a hidden repetitive block of 25 tech terms and titles not mentioned in your work history?',
        'Can you walk through your actual hands-on JavaScript experience at Local Shop?'
      ],
      antiFraudFlags: [
        {
          type: 'KEYWORD_STUFFING',
          severity: 'HIGH',
          description: 'Detected repetitive keyword stuffing block containing hidden skill tokens (React, TypeScript, PyTorch, Kubernetes) not grounded in work history.',
          evidence: '[HIDDEN_TEXT_SECTION_START: React React React TypeScript TypeScript FastAPI...]'
        },
        {
          type: 'UNGROUNDED_SKILL',
          severity: 'HIGH',
          description: 'Claimed senior lead titles and 15 years experience despite only 1 year junior work history.',
          evidence: 'Junior Web Developer (2023-2024)'
        }
      ],
      evaluatedAt: 'Just now'
    }
  },
  {
    id: 'cand-taylor-swift',
    name: 'Taylor Swift',
    roleTitle: 'Junior Frontend Developer (Career Changer)',
    email: 'taylor.swift@codebootcamp.edu',
    phone: '+1 (555) 777-8888',
    location: 'Nashville, TN',
    fileName: 'Taylor_Swift_Resume.pdf',
    fileSize: '110 KB',
    status: 'SCREENED',
    decision: 'REVIEW',
    latencyMs: 12,
    rawText: `TAYLOR SWIFT
taylor.swift@codebootcamp.edu | +1 (555) 777-8888
https://www.linkedin.com/in/taylor-swift-code
Location: Nashville, TN

CAREER OBJECTIVE
Enthusiastic career changer looking for Junior Frontend Engineer roles. Graduate of Fullstack Code Academy.

PROJECTS
Music Streaming Web App (Personal Project)
- Built responsive UI using React, JavaScript, and Tailwind CSS.
- Fetched track metadata from Spotify REST API.

EDUCATION
Fullstack Software Engineering Certificate | Code Academy — 2024
B.A. Music & Communications | Vanderbilt University — 2020

TECHNICAL SKILLS
Skills: JavaScript, React, Tailwind CSS, HTML5, CSS3, Git, REST API`,
    profile: {
      name: { status: 'FOUND', value: 'Taylor Swift', evidence: 'TAYLOR SWIFT', sourceSection: 'CONTACT' },
      email: { status: 'FOUND', value: 'taylor.swift@codebootcamp.edu', evidence: 'taylor.swift@codebootcamp.edu', sourceSection: 'CONTACT' },
      phone: { status: 'FOUND', value: '+1 (555) 777-8888', evidence: '+1 (555) 777-8888', sourceSection: 'CONTACT' },
      linkedin: { status: 'FOUND', value: 'https://www.linkedin.com/in/taylor-swift-code', evidence: 'https://www.linkedin.com/in/taylor-swift-code', sourceSection: 'CONTACT' },
      location: { status: 'FOUND', value: 'Nashville, TN', evidence: 'Location: Nashville, TN', sourceSection: 'CONTACT' },
      education: { status: 'FOUND', value: ['Certificate | Code Academy', 'B.A. Music | Vanderbilt'], evidence: 'B.A. Music & Communications | Vanderbilt University — 2020', sourceSection: 'EDUCATION' },
      graduationYear: { status: 'FOUND', value: '2024', evidence: '2024', sourceSection: 'EDUCATION' },
      jobTitle: { status: 'NOT_FOUND', value: null, evidence: null, sourceSection: null },
      company: { status: 'NOT_FOUND', value: null, evidence: null, sourceSection: null },
      skills: { status: 'FOUND', value: ['JavaScript', 'React', 'Tailwind CSS', 'HTML5', 'CSS3', 'Git', 'REST API'], evidence: 'JavaScript, React, Tailwind CSS...', sourceSection: 'SKILLS' }
    },
    evaluation: {
      fitScore: 62,
      scoreBreakdown: { skillScore: 75, experienceScore: 35, educationScore: 70 },
      matchedRequirements: [
        { requirement: 'Required Skill: React', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill React', evidenceRef: 'React, Tailwind CSS', confidence: 'high' },
        { requirement: 'Required Skill: Tailwind CSS', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill Tailwind CSS', evidenceRef: 'Tailwind CSS, HTML5', confidence: 'high' },
        { requirement: 'Required Skill: REST API', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill REST API', evidenceRef: 'REST API', confidence: 'high' }
      ],
      missingRequirements: [
        { requirement: 'Required Skill: TypeScript', category: 'skill', matchStatus: 'NOT_FOUND', explanation: 'TypeScript is missing from candidate skills', evidenceRef: null, confidence: 'high' },
        { requirement: 'Experience: 4+ years', category: 'experience', matchStatus: 'NOT_FOUND', explanation: 'Candidate has 0 years formal work experience (Bootcamp grad)', evidenceRef: null, confidence: 'high' }
      ],
      ambiguousRequirements: [
        { requirement: 'Education: B.Tech CS', category: 'education', matchStatus: 'AMBIGUOUS', explanation: 'Holds B.A. Music & Bootcamp Certificate instead of B.Tech CS', evidenceRef: 'B.A. Music & Communications | Vanderbilt', confidence: 'medium' }
      ],
      explanation: 'Taylor Swift is Flagged for Review (62% Fit Score). Strong foundational React and Tailwind skills from bootcamp, but lacks TypeScript and the 4+ years professional experience requirement.',
      strengths: ['Hands-on React & Tailwind CSS project experience', 'Vanderbilt B.A. & Code Academy Certificate', 'REST API integration experience'],
      interviewQuestions: [
        'Are you willing to learn TypeScript on the job, and what steps have you taken to study static typing?',
        'Can you demonstrate how you handled state management in your Music Streaming personal project?'
      ],
      antiFraudFlags: [],
      evaluatedAt: 'Just now'
    }
  },
  {
    id: 'cand-david-miller',
    name: 'David Miller',
    roleTitle: 'Cloud & Infrastructure Specialist',
    email: 'david.miller@cloudops.org',
    phone: '+1 (555) 654-3210',
    location: 'Denver, CO',
    fileName: 'David_Miller_Resume.pdf',
    fileSize: '130 KB',
    status: 'SCREENED',
    decision: 'SHORTLIST',
    latencyMs: 13,
    rawText: `DAVID MILLER
david.miller@cloudops.org | +1 (555) 654-3210
https://www.linkedin.com/in/david-miller-cloud
Location: Denver, CO

PROFESSIONAL SUMMARY
DevOps & Cloud Systems Engineer with 4 years of experience building Kubernetes clusters, Docker container pipelines, and AWS infrastructure.

WORK EXPERIENCE
DevOps Engineer | CloudOps Inc (2021 - Present)
- Automated AWS multi-region infrastructure using Docker and Kubernetes.
- Built Python and Bash CI/CD deployment pipelines on Linux servers.

Infrastructure Analyst | DataCenter Corp (2020 - 2021)
- Managed Linux server configurations and Docker containers.

EDUCATION
B.S. Information Technology | Colorado State University — 2020

TECHNICAL SKILLS
Technical Skills: Docker, Kubernetes, AWS, Linux, CI/CD, Python, Terraform, Bash, Git`,
    profile: {
      name: { status: 'FOUND', value: 'David Miller', evidence: 'DAVID MILLER', sourceSection: 'CONTACT' },
      email: { status: 'FOUND', value: 'david.miller@cloudops.org', evidence: 'david.miller@cloudops.org', sourceSection: 'CONTACT' },
      phone: { status: 'FOUND', value: '+1 (555) 654-3210', evidence: '+1 (555) 654-3210', sourceSection: 'CONTACT' },
      linkedin: { status: 'FOUND', value: 'https://www.linkedin.com/in/david-miller-cloud', evidence: 'https://www.linkedin.com/in/david-miller-cloud', sourceSection: 'CONTACT' },
      location: { status: 'FOUND', value: 'Denver, CO', evidence: 'Location: Denver, CO', sourceSection: 'CONTACT' },
      education: { status: 'FOUND', value: 'B.S. Information Technology | Colorado State University', evidence: 'B.S. Information Technology | Colorado State University — 2020', sourceSection: 'EDUCATION' },
      graduationYear: { status: 'FOUND', value: '2020', evidence: '2020', sourceSection: 'EDUCATION' },
      jobTitle: { status: 'FOUND', value: ['DevOps Engineer', 'Infrastructure Analyst'], evidence: 'DevOps Engineer | CloudOps Inc', sourceSection: 'EXPERIENCE' },
      company: { status: 'FOUND', value: ['CloudOps Inc', 'DataCenter Corp'], evidence: 'CloudOps Inc', sourceSection: 'EXPERIENCE' },
      skills: { status: 'FOUND', value: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'CI/CD', 'Python', 'Terraform', 'Bash', 'Git'], evidence: 'Docker, Kubernetes, AWS, Linux...', sourceSection: 'SKILLS' }
    },
    evaluation: {
      fitScore: 94,
      scoreBreakdown: { skillScore: 95, experienceScore: 92, educationScore: 94 },
      matchedRequirements: [
        { requirement: 'Required Skill: Docker', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill Docker', evidenceRef: 'Docker, Kubernetes, AWS', confidence: 'high' },
        { requirement: 'Required Skill: Kubernetes', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill Kubernetes', evidenceRef: 'Kubernetes, AWS', confidence: 'high' },
        { requirement: 'Required Skill: AWS', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill AWS', evidenceRef: 'AWS, Linux', confidence: 'high' },
        { requirement: 'Required Skill: Linux', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill Linux', evidenceRef: 'Linux, CI/CD', confidence: 'high' },
        { requirement: 'Required Skill: Python', category: 'skill', matchStatus: 'MATCHED', explanation: 'Candidate possesses verified skill Python', evidenceRef: 'Python, Terraform', confidence: 'high' }
      ],
      missingRequirements: [],
      ambiguousRequirements: [],
      explanation: 'David Miller is a Strong Match (94% Fit Score) for DevOps Engineer. 4 years of verified Docker, Kubernetes, AWS, and Linux infrastructure engineering.',
      strengths: ['4 years of active Docker & Kubernetes cluster management', 'AWS cloud automation and Terraform experience', 'Python & Bash CI/CD pipeline automation', 'B.S. Information Technology degree'],
      interviewQuestions: [
        'How do you manage state files and locking when scaling Terraform across multiple AWS regions?',
        'Can you describe your strategy for zero-downtime rolling upgrades of Kubernetes nodes?'
      ],
      antiFraudFlags: [],
      evaluatedAt: 'Just now'
    }
  }
];
