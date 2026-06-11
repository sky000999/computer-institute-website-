/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Course {
  id: string;
  title: string;
  description: string;
  iconName: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  category: string;
  outcomes: string[];
  whoIsThisFor?: string[];
  modules: {
    title: string;
    items: string[];
  }[];
}

export const COURSES: Course[] = [
  {
    id: 'master-combo',
    title: 'Computer Master (A to Z)',
    description: 'The Ultimate All-in-One Package: Basic to Advance Master Course including Excel, Word, PPT & more.',
    iconName: 'Layout',
    level: 'Advanced',
    duration: '6 Months',
    category: 'Others',
    outcomes: ['Full Office Suite Mastery', 'Advanced Data Management', 'Professional Presentation Skills', 'Fundamental Coding Logic'],
    whoIsThisFor: [
      'Students: Looking for a complete tech foundation.',
      'Job Seekers: Wanting to stand out in any office role.',
      'Career Switchers: Moving into data or administration.',
      'Entrepreneurs: Who want to manage their own business tech.'
    ],
    modules: [
      {
        title: 'Fundamental Basics',
        items: ['Keyboarding Skills', 'File Management', 'Internet & Email Etiquette']
      },
      {
        title: 'Advanced Office Tools',
        items: ['MS Word (Expert)', 'MS Excel (Pro)', 'MS PowerPoint (Design)']
      },
      {
        title: 'Specialized Skills',
        items: ['Tally Prime Basics', 'Database Fundamentals', 'Soft Skills & Reporting']
      }
    ]
  },
  {
    id: 'advance-excel',
    title: 'Advance Excel',
    description: 'Specialized training in complex formulas, data modeling, and automated business reporting.',
    iconName: 'BarChart3',
    level: 'Advanced',
    duration: '2 Months',
    category: 'Office',
    outcomes: ['Advanced Formulas', 'Pivot Tables & Charts', 'Data Automation', 'Dashboard Creation'],
    whoIsThisFor: [
      'Financial Analysts: For modeling, valuation, and scenario planning.',
      'Data Analysts: For data cleaning and uncovering trends.',
      'Accountants & Auditors: For audits and automated tax reports.',
      'Business Analysts: For tracking KPIs and guiding strategy.',
      'Project Managers: For managing complex timelines and budgets.',
      'Supply Chain Managers: For demand forecasting and inventory.',
      'Market Research Analysts: For segmenting demographics.',
      'Human Resource Analysts: For payroll and performance metrics.',
      'Management Consultants: For building interactive dashboards.',
      'Operations Analysts: For workflow efficiency and bottlenecks.'
    ],
    modules: [
      {
        title: 'Mastering Formulas',
        items: ['VLOOKUP & HLOOKUP', 'INDEX & MATCH', 'Financial Functions (PMT, FV)', 'Logical Functions (Nested IF, AND, OR)']
      },
      {
        title: 'Data Management',
        items: ['Advanced Sorting & Filtering', 'Data Validation & Clean-up', 'Conditional Formatting with Formulas', 'What-If Analysis']
      },
      {
        title: 'Analysis & Visualization',
        items: ['Dynamic Pivot Tables', 'Calculated Fields in Pivot', 'Interactive Dashboards with Slicers', 'Advanced Charting Techniques']
      }
    ]
  },
  {
    id: 'ms-word',
    title: 'MS Word',
    description: 'Expert-led sessions on professional document formatting, mail merge, and official reporting.',
    iconName: 'FileText',
    level: 'Beginner',
    duration: '1 Month',
    category: 'Office',
    outcomes: ['Professional Formatting', 'Mail Merge', 'Document Branding', 'Table Management'],
    whoIsThisFor: [
      'Legal Professionals: For complex contracts and track changes.',
      'Technical Writers: For manuals and automated styling.',
      'Academic Researchers: For citations and bibliographies.',
      'Executive Assistants: For mass communication and templates.',
      'Project Managers: For standardized status reports.',
      'Grant Writers: For organizing strictly formatted proposals.',
      'Editors & Proofreaders: For review tools and version comparison.',
      'Marketing Managers: For professional business proposals.',
      'HR Managers: For handbooks and offer letter templates.',
      'Public Sector Workers: For accessible documents and policy papers.'
    ],
    modules: [
      {
        title: 'Document Essentials',
        items: ['Paragraph & Character Formatting', 'Working with Header/Footer', 'Creating Table of Contents', 'Styles & Themes']
      },
      {
        title: 'Advanced Features',
        items: ['Mail Merge for Mass Communication', 'Reviewing & Tracking Changes', 'Password Protection', 'Template Customization']
      }
    ]
  },
  {
    id: 'ms-excel',
    title: 'MS Excel (Basic)',
    description: 'Build a strong foundation in spreadsheet management, basic data entry, and essential formulas.',
    iconName: 'Table',
    level: 'Beginner',
    duration: '1 Month',
    category: 'Office',
    outcomes: ['Basic Formulas', 'Data Formatting', 'Sorting & Filtering', 'Intro to Charts'],
    modules: [
      {
        title: 'Spreadsheet Basics',
        items: ['Understanding Rows & Columns', 'Basic Math Functions (SUM, AVG, MIN, MAX)', 'Cell Referencing ($)', 'AutoFill Features']
      },
      {
        title: 'Reporting',
        items: ['Creating Basic Tables', 'Freeze Panes', 'Print Setup & Page Layout', 'Basic Pie & Bar Charts']
      }
    ]
  },
  {
    id: 'tally-prime',
    title: 'Tally Prime',
    description: 'Practical accounting workshops covering GST, payroll, inventory, and finalization of accounts.',
    iconName: 'Calculator',
    level: 'Intermediate',
    duration: '2 Months',
    category: 'Accounting',
    outcomes: ['Voucher Entry', 'Inventory Tracking', 'Balance Sheets', 'Banking & Audits'],
    whoIsThisFor: [
      'Chartered Accountants: For financial accuracy and audits.',
      'Tax Consultants: For managing GST, TDS, and TCS filings.',
      'Inventory Managers: For tracking stock across godowns.',
      'Payroll Specialists: To automate salary and tax calculations.',
      'Audit Officers: For tracking transaction transparency.',
      'Financial Controllers: For cash flow and aging analysis.',
      'Business Owners: For real-time Go To reports on mobile.',
      'Cost Accountants: For monitoring expense cost centres.',
      'Banking Professionals: For e-payments and reconciliation.',
      'Manufacturers: To manage Bill of Materials (BOM) and raw goods.'
    ],
    modules: [
      {
        title: 'Basics of Tally Prime',
        items: ['Introduction of Tally Prime', 'Types of Software', 'Uses of Tally', 'Golden Rules of Accounting', 'Ledger & Group Creation', 'Motor / Expense Entries']
      },
      {
        title: 'Accounting Vouchers',
        items: ['Purchase Voucher (F9)', 'Sales Voucher (F8)', 'Contra Voucher (F4)', 'Payment Voucher (F5)', 'Receipt Voucher (F6)', 'Journal Voucher (F7)']
      },
      {
        title: 'Inventory / Stock Management',
        items: ['Stock Item Creation', 'Sales Voucher (F8)', 'Purchase Voucher (F9)', 'Debit Note (Ctrl + F9)', 'Credit Note (Ctrl + F8)', 'Godown Management']
      }
    ]
  },
  {
    id: 'cpp',
    title: 'C++',
    description: 'Master object-oriented programming and robust software design principles focusing on efficiency and logic.',
    iconName: 'Terminal',
    level: 'Advanced',
    duration: '2 Months',
    category: 'Programming',
    outcomes: ['OOP Concepts', 'Memory Management', 'Data Structures', 'Application Logic'],
    whoIsThisFor: [
      'Game Developers: For high-performance AAA engines.',
      'Embedded Engineers: For automotive and IoT devices.',
      'Quantitative Analysts: For high-frequency trading algorithms.',
      'OS Developers: For Windows, macOS, and Linux cores.',
      'Graphics Programmers: For rendering pipelines and Vulkan.',
      'Robotics Engineers: For control systems and computer vision.',
      'Database Architects: For storage engines and query processors.',
      'Compilers Engineers: For translating code to machine instructions.',
      'Cybersecurity Researchers: For malware analysis and patches.',
      'Backend Engineers: For massive scalable systems at top tech.'
    ],
    modules: [
      {
        title: 'C++ Programming – Basic Notes',
        items: ['What is C++?', 'Features', 'Data Types', 'Variables', 'Constants', 'Input/Output', 'Operators', 'Control Statements', 'Functions', 'Arrays', 'Pointers']
      }
    ]
  },
  {
    id: 'ms-pp',
    title: 'MS PowerPoint',
    description: 'Transform ideas into high-impact visual narratives with advanced animations and design tools.',
    iconName: 'Presentation',
    level: 'Beginner',
    duration: '1 Month',
    category: 'Office',
    outcomes: ['Slide Designing', 'Animations & Transitions', 'Multimedia Integration', 'Presentation Skills'],
    whoIsThisFor: [
      'Management Consultants: For data-driven strategy decks.',
      'Sales Managers: For persuasive client pitch decks.',
      'Marketing Professionals: For brand-aligned campaign launches.',
      'Corporate Trainers: For interactive instructional materials.',
      'Data Analysts: For transforming findings into dashboards.',
      'Executive Assistants: For C-suite board meeting reports.',
      'Graphic Designers: For high-end template and animations.',
      'Project Managers: For visual timelines and status updates.',
      'Public Speakers: For high-impact visuals on global stages.',
      'Product Managers: For roadmaps and team alignment walkthroughs.'
    ],
    modules: [
      {
        title: 'Design Fundamentals',
        items: ['Slide Master & Layouts', 'WordArt & SmartArt', 'Custom Themes & Templates', 'Infographic Design']
      },
      {
        title: 'Interactivity',
        items: ['Custom Animations', 'Slide Transitions', 'Action Buttons & Hyperlinks', 'Audio & Video Integration']
      }
    ]
  },
  {
    id: 'gst',
    title: 'GST (Goods & Services Tax)',
    description: 'Practical training on tax structure, computation, e-filing, and compliance for Indian businesses.',
    iconName: 'Receipt',
    level: 'Intermediate',
    duration: '1 Month',
    category: 'Accounting',
    outcomes: ['GST Returns', 'E-Way Billing', 'Tax Computation', 'Compliance Management'],
    modules: [
      {
         title: 'PRACTICAL ASSIGNMENTS',
         items: [
           'ASSIGNMENT 1: (GOODS) Transaction Between 2 Different States (INTER-STATE = Purchase & Sale (IGST))',
           'ASSIGNMENT 2: (GOODS) Transaction Within State (INTRA-STATE = Purchase & Sale (CGST & SGST))',
           'ASSIGNMENT 3: (SERVICE) Transaction Between 2 States (INTRA-STATE = Purchase & Sale (CGST & SGST))',
           'ASSIGNMENT 4: (SERVICE) Transaction Within State (INTER-STATE = Purchase & Sale (IGST))'
         ]
      }
    ]
  },
  {
    id: 'c-prog',
    title: 'C Programming',
    description: 'Fundamental curriculum for logic building and core computer science concepts through C.',
    iconName: 'Code',
    level: 'Beginner',
    duration: '2 Months',
    category: 'Programming',
    outcomes: ['Programming Logic', 'Loops & Conditions', 'Arrays & Pointers', 'Core Algorithms'],
    whoIsThisFor: [
      'Embedded Systems Engineers: For microchips and sensors.',
      'Firmware Developers: For hard drives and routers.',
      'Kernel Developers: For OS heart and memory management.',
      'Hardware Engineers: For circuit board prototyping.',
      'Device Driver Developers: For printer and GPU bridges.',
      'Network Protocol Developers: For TCP/IP and internet core.',
      'Security Researchers: For memory-level vulnerability analysis.',
      'Compiler Engineers: For base machine-readable tools.',
      'Systems Programmers: For efficient utility software services.',
      'IoT Developers: For resource-constrained device programming.'
    ],
    modules: [
      {
        title: 'C Programming – Basic Notes',
        items: ['What is C?', 'Features', 'Data Types', 'Variables', 'Constants', 'Input/Output', 'Operators', 'Control Statements', 'Functions', 'Arrays', 'Pointers']
      }
    ]
  },
  {
    id: 'internet-email',
    title: 'Internet and Emailing',
    description: 'Master digital communication, professional emailing etiquette, and secure web research techniques.',
    iconName: 'Mail',
    level: 'Beginner',
    duration: '15 Days',
    category: 'Others',
    outcomes: ['Professional Emailing', 'Web Security', 'Search Techniques', 'Cloud Storage'],
    modules: [
      {
        title: 'Digital Communication',
        items: ['Professional Gmail Setup', 'CC/BCC & Attachments', 'Google Drive & File Sharing', 'Digital Calendar Sync']
      },
      {
        title: 'Web Expertise',
        items: ['Advanced Google Search', 'Internet Banking Safety', 'Online Application Filing', 'Social Media Management']
      }
    ]
  },
  {
    id: 'kannada-nudi',
    title: 'Kannada Nudi Typing',
    description: 'Learn professional Kannada keyboard layouts and document processing for state administration tasks.',
    iconName: 'Keyboard',
    level: 'Beginner',
    duration: '1 Month',
    category: 'Others',
    outcomes: ['Kannada Typing', 'Font Management', 'Regional Content Creation', 'Nudi Software Mastery'],
    modules: [
      {
        title: 'Typing Master',
        items: ['Keyboard Layout Mastery', 'Speed Building Techniques', 'Nudi & Baraha Awareness', 'Special Character Shortcuts']
      },
      {
        title: 'Office Kannada',
        items: ['Kannada Letter Writing', 'Official Reporting in Nudi', 'Multilingual Document Setup', 'Printing & Conversion']
      }
    ]
  }
];

export const LOCATION = {
  city: 'Vijayapur',
  areas: ['Sena Nagar', 'Hawaldar Colony'],
  address: 'Al-Ameen 1st Gate, Sena Nagar, Hawaldar Colony, Opp. Laxmi Temple, Pratham Laundry 3rd Floor, Vijayapur',
  phones: ['8431837778', '9632437986'],
  email: 'info@shriyamclasses.com',
};

export const ABOUT_US = {
  founder: "ROHAN KUVARAKAR",
  founderInsta: "https://www.instagram.com/rohan_rgk?igsh=c3R5MXBwdndjdDlr",
  goals: "Our goal is to bridge the digital divide by providing professional, 100% practical training that turns beginners into industry-ready experts. We focus on real-world skills that guarantee career growth.",
  location: "Vijayapur, Karnataka",
  instituteName: "Shriyam Computer Institute",
  tagline: "Your Skills, Your Future, Our Commitment",
  developer: "akashvp0549",
  developerInsta: "https://www.instagram.com/akashvp0549?igsh=MTJna2sxM21scXdlZQ==",
  copyright: "© 2026 Shriyam Computer Institute Classes. Designed & Developed by akashvp0549 All Rights Reserved."
};

