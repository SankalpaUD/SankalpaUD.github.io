export const personalInfo = {
  name: 'Udara Sankalpa Dias',
  firstName: 'Udara Sankalpa',
  lastName: 'Dias',
  shortName: 'Udara Dias',
  monogram: 'UD',
  title: 'Software Engineer & Full-Stack Developer',
  subtitle: 'BSc (Hons) in Computer Science',
  location: 'Seeduwa, Sri Lanka',
  phone: '+94 76 698 3007',
  phoneHref: 'tel:+94766983007',
  email: 'udarasankalpa61@gmail.com',
  emailHref: 'mailto:udarasankalpa61@gmail.com',
  cvPath: `${import.meta.env.BASE_URL}Udara-Sankalpa-Dias-CV.pdf`,
  availability: 'Open to Software Engineering & Full-Stack Opportunities',
  heroPitch:
    'I engineer reliable full-stack web platforms, microservices architectures, and applied AI systems — backed by enterprise IT experience at SriLankan Airlines.',
  summary:
    'Computer Science graduate specializing in full-stack development, enterprise systems, and database management, with hands-on experience using React, Node.js, Express.js, MongoDB, and SQL. Experienced in developing web applications, RESTful APIs, and microservices-based systems, alongside enterprise IT experience at SriLankan Airlines in Oracle E-Business Suite, SQL reporting, and UAT, as well as AI/LLM and RAG research.',
  socials: {
    linkedin: {
      label: 'LinkedIn',
      handle: 'udara-sankalpa',
      url: 'https://www.linkedin.com/in/udara-sankalpa-5499073b1',
    },
    github: {
      label: 'GitHub',
      handle: 'SankalpaUD',
      url: 'https://github.com/SankalpaUD',
    },
    bitbucket: {
      label: 'Bitbucket',
      handle: 'code_runners',
      url: 'https://bitbucket.org/code_runners/workspace/repositories/',
    },
    email: {
      label: 'Email',
      handle: 'udarasankalpa61@gmail.com',
      url: 'mailto:udarasankalpa61@gmail.com',
    },
  },
}

export const highlights = [
  {
    value: '3.62 GPA',
    label: 'BSc (Hons) CS · Second Class (Upper)',
    icon: 'graduation',
  },
  {
    value: '6+ Projects',
    label: 'Full-Stack, Microservices, AI & Enterprise',
    icon: 'layers',
  },
  {
    value: 'SriLankan Airlines',
    label: 'IT & Business Systems Internship',
    icon: 'briefcase',
  },
  {
    value: '4 Certifications',
    label: 'Azure AI, Linux Foundation & Kaggle',
    icon: 'award',
  },
]

export const experience = [
  {
    role: 'IT and Business Systems Intern',
    company: 'SriLankan Airlines',
    period: '03/2026 – 09/2026',
    location: 'Katunayake, Sri Lanka',
    bullets: [
      'Worked with Oracle E-Business Suite (Oracle EBS) to support enterprise business processes and resolve system-related issues.',
      'Developed SQL queries and Oracle BI Publisher / XML Publisher reports based on operational reporting requirements.',
      'Gathered business requirements and translated them into technical reporting solutions.',
      'Conducted User Acceptance Testing (UAT) and data validation to identify issues and verify business rules.',
      'Prepared technical documentation and collaborated with business stakeholders to improve reporting accuracy and system usability.',
    ],
    tags: [
      'Oracle EBS',
      'SQL',
      'Oracle BI Publisher',
      'XML Publisher',
      'UAT',
      'Business Requirements',
    ],
  },
]

export const projectCategories = ['All', 'Full-Stack', 'AI & Research', 'Enterprise']

export const projects = [
  {
    title: 'Lightweight LLM-Guided Goal Repair in Symbolic Domains via Subgoal Planning',
    period: '05/2025 – 01/2026',
    role: 'Research Project',
    category: 'AI & Research',
    featured: true,
    sourceUrl: 'https://github.com/SankalpaUD/Research_project',
    sourceLabel: 'GitHub',
    summary:
      'Neuro-symbolic learning framework integrating fine-tuned LLMs with recurrent visual RL agents for goal-directed decision-making in sparse-reward environments.',
    highlights: [
      'Fine-tuned Qwen2.5-1.5B-Instruct using LoRA and 4-bit quantization to generate context-aware subgoals from symbolic environment states and task history.',
      'Built a recurrent visual RL agent with CNN/LSTM components, PPO training, reward shaping, and curriculum learning in MiniGrid environments.',
      'Evaluated base vs. fine-tuned LLM subgoal generation integrated with RL for sequential task planning and goal completion.',
    ],
    tech: ['Python', 'PyTorch', 'Qwen2.5', 'LoRA', 'Unsloth', 'Hugging Face', 'PPO', 'MiniGrid'],
  },
  {
    title: 'Telecom Self-Care Microservices Platform',
    period: '12/2025 – 01/2026',
    role: 'Full-Stack & Microservices',
    category: 'Full-Stack',
    featured: true,
    sourceUrl: 'https://github.com/pamodl/sri-tel',
    sourceLabel: 'GitHub',
    summary:
      'Microservices-based telecom self-care platform for billing and service management with asynchronous messaging and containerized deployment.',
    highlights: [
      'Architected microservices using Spring Boot, RabbitMQ, and PostgreSQL for telecom billing and service workflows.',
      'Built a responsive React & Material UI frontend secured with JWT and Spring Security, fully containerized with Docker.',
    ],
    tech: [
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'RabbitMQ',
      'React.js',
      'Material UI',
      'Docker',
      'JWT',
      'Spring Security',
    ],
  },
  {
    title: 'University Handbook Q&A Assistant (RAG)',
    period: '10/2025 – 11/2025',
    role: 'AI Engineer',
    category: 'AI & Research',
    featured: true,
    sourceUrl: 'https://github.com/SankalpaUD/RAG_Project',
    sourceLabel: 'GitHub',
    summary:
      'Local Retrieval-Augmented Generation assistant that answers student queries grounded in the university handbook PDF with hallucination safeguards.',
    highlights: [
      'Built a PDF ingestion pipeline using PyMuPDF with overlapping text chunking and nomic-embed-text embeddings stored in ChromaDB.',
      'Integrated local Llama 3 via Ollama to answer queries using top-5 retrieved chunks and strict prompt safeguards in a Streamlit UI.',
    ],
    tech: [
      'Python',
      'LangChain',
      'ChromaDB',
      'Ollama (Llama 3)',
      'nomic-embed-text',
      'PyMuPDF',
      'Streamlit',
    ],
  },
  {
    title: 'iCargo Report Development & UAT',
    period: '05/2026 – 08/2026',
    role: 'Enterprise Systems @ SriLankan Airlines',
    category: 'Enterprise',
    featured: false,
    sourceUrl: null,
    sourceLabel: 'Enterprise Internal',
    summary:
      "Operational reporting and pre-release quality assurance for SriLankan Airlines' iCargo platform.",
    highlights: [
      'Designed complex SQL queries and Oracle BI Publisher templates to develop and deploy iCargo operational reports.',
      'Executed end-to-end User Acceptance Testing (UAT) and data validation to resolve business logic errors prior to production release.',
    ],
    tech: ['SQL', 'Oracle BI Publisher', 'Oracle EBS', 'UAT', 'Data Validation'],
  },
  {
    title: 'ResourceFlow — CS Department Resource Management System',
    period: '12/2024 – 04/2025',
    role: 'Full Stack Developer (Group Leader)',
    category: 'Full-Stack',
    featured: false,
    sourceUrl: 'https://github.com/SankalpaUD/DRMS',
    sourceLabel: 'GitHub',
    summary:
      'Full-stack platform for reserving, managing, and monitoring Department of Computer Science resources with smart workflows.',
    highlights: [
      'Led full-stack development with React, Redux, Node.js, Express.js, and MongoDB.',
      'Implemented dynamic querying, multi-step booking workflows, Cloudinary media handling, and Dialogflow-powered real-time recommendations.',
    ],
    tech: [
      'React',
      'React Redux',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Cloudinary',
      'Dialogflow',
      'Firebase',
    ],
  },
  {
    title: 'SmartBoarding — Student Boarding Management System',
    period: '10/2024 – 12/2024',
    role: 'Full Stack Developer (Group Leader)',
    category: 'Full-Stack',
    featured: false,
    sourceUrl: 'https://bitbucket.org/code_runners/smart_boarding/src/main/',
    sourceLabel: 'Bitbucket',
    summary:
      'Web platform streamlining student housing discovery, booking, online payments, and property management for landlords.',
    highlights: [
      'Integrated Stripe for secure payment processing and Google Maps API for location-based boarding discovery.',
      'Built advanced multi-criteria filtering by amenities, cost, and ratings using React, Node.js, Express.js, MongoDB, and Firebase.',
    ],
    tech: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Stripe',
      'Firebase',
      'Google Maps API',
      'Bitbucket',
    ],
  },
]

export const skillCategories = [
  {
    title: 'Programming Languages',
    icon: 'code',
    items: ['Python', 'Java', 'JavaScript', 'SQL', 'PHP', 'C', 'C++'],
  },
  {
    title: 'Web Technologies & Frameworks',
    icon: 'globe',
    items: [
      'React.js',
      'React Native',
      'Node.js',
      'Express.js',
      'Spring Boot',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'PHP',
    ],
  },
  {
    title: 'Database & Data Management',
    icon: 'database',
    items: [
      'Oracle EBS',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Firebase',
      'SQL Query Optimization',
      'Database Design',
      'Data Warehousing',
      'Data Mining',
    ],
  },
  {
    title: 'AI & Machine Learning',
    icon: 'brain',
    items: [
      'Large Language Models (LLMs)',
      'RAG',
      'Reinforcement Learning',
      'PyTorch',
      'LangChain',
      'LoRA / Unsloth',
      'Hugging Face',
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: 'wrench',
    items: [
      'Git',
      'Bitbucket',
      'Docker',
      'RabbitMQ',
      'Postman',
      'n8n',
      'Google Colab',
      'Oracle BI Publisher',
    ],
  },
  {
    title: 'Operating Systems',
    icon: 'terminal',
    items: ['Linux', 'Windows'],
  },
]

export const softSkills = [
  'Analytical Thinking',
  'Strategic Problem Solving',
  'Adaptability & Resilience',
  'Collaborative Teamwork',
  'Effective Communication & Presentation',
  'Requirement Gathering',
]

export const education = [
  {
    degree: 'Bachelor of Science Honours Degree in Computer Science',
    institution: 'University of Ruhuna',
    period: '04/2024 – 08/2026',
    badge: 'GPA 3.62',
    detail: 'Second Class (Upper Division) · Final GPA: 3.62',
  },
  {
    degree: 'Bachelor of Science Degree in Physical Science',
    institution: 'University of Ruhuna',
    period: '11/2021 – 04/2024',
    badge: 'CS GPA 3.75',
    detail:
      'Achieved a 3.36 overall GPA with a 3.75 GPA in Computer Science subjects in the first two academic years and was selected for the BSc (Hons) in Computer Science degree program.',
  },
  {
    degree: 'GCE Advanced Level Examination',
    institution: 'St. Joseph Vaz College, Wennappuwa',
    period: '08/2019',
    badge: 'Physical Science',
    detail: "Physical Science stream · 2 'C' passes and 1 'S' pass",
  },
]

export const certifications = [
  {
    name: 'Microsoft Azure AI Essentials Professional',
    issuer: 'Microsoft and LinkedIn',
    url: 'https://www.linkedin.com/learning/certificates/282f6305617818e50d58274af0d6a4a0e9c9c33820397c43394ba828995d2fd7?trk=share_certificate',
  },
  {
    name: 'Cybersecurity Essentials',
    issuer: 'Linux Foundation',
    url: 'https://ti-user-certificates.s3.amazonaws.com/e0df7fbf-a057-42af-8a1f-590912be5460/5f460990-cecd-4a6c-bfc2-76810df0b2dc-udara-sankalpa-8fd998d2-7412-4bd1-abc1-3eb3ea4624a9-certificate.pdf',
  },
  {
    name: 'Intro to Machine Learning',
    issuer: 'Kaggle',
    url: 'https://www.kaggle.com/learn/certification/sankalpa01/intro-to-machine-learning',
  },
  {
    name: 'Python',
    issuer: 'Kaggle',
    url: 'https://www.kaggle.com/learn/certification/sankalpa01/python',
  },
]

export const references = [
  {
    name: 'Mr. S.A.S. Lorensuhewa',
    title: 'Senior Lecturer (Grade I)',
    department: 'Department of Computer Science, University of Ruhuna',
    email: 'aruna@dcs.ruh.ac.lk',
    phone: '+94 71 820 5066',
  },
  {
    name: 'Mrs. M. A. L. Kalyani',
    title: 'Lecturer',
    department: 'Department of Computer Science, University of Ruhuna',
    email: 'kalyani@dcs.ruh.ac.lk',
    phone: '+94 71 821 3208',
  },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
