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
  modules: {
    title: string;
    items: string[];
  }[];
}

export const COURSES: Course[] = [
  {
    id: 'advance-excel',
    title: 'Advance Excel',
    description: 'Master complex formulas, pivot tables, and data visualization techniques for industrial-level reporting.',
    iconName: 'FileSpreadsheet',
    level: 'Advanced',
    duration: '2 Months',
    category: 'Office',
    outcomes: ['Advanced Formulas', 'Pivot Tables & Charts', 'Data Automation', 'Dashboard Creation'],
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
    description: 'Professional document creation, formatting, and office reporting for business and academic needs.',
    iconName: 'FileText',
    level: 'Beginner',
    duration: '1 Month',
    category: 'Office',
    outcomes: ['Professional Formatting', 'Mail Merge', 'Document Branding', 'Table Management'],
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
    description: 'Foundation of spreadsheets, basic formulas, and data entry essential for every office role.',
    iconName: 'FileSpreadsheet',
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
    description: 'Hands-on accounting, inventory, payroll and GST-ready bookkeeping with Tally Prime.',
    iconName: 'BookOpen',
    level: 'Intermediate',
    duration: '2 Months',
    category: 'Accounting',
    outcomes: ['Voucher Entry', 'Inventory Tracking', 'Balance Sheets', 'Banking & Audits'],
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
    description: 'Object-oriented programming concepts and application building for modern software career.',
    iconName: 'Terminal',
    level: 'Advanced',
    duration: '2 Months',
    category: 'Programming',
    outcomes: ['OOP Concepts', 'Memory Management', 'Data Structures', 'Application Logic'],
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
    description: 'Create professional slides with impactful transitions and designs.',
    iconName: 'Presentation',
    level: 'Beginner',
    duration: '1 Month',
    category: 'Office',
    outcomes: ['Slide Designing', 'Animations & Transitions', 'Multimedia Integration', 'Presentation Skills'],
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
    title: 'GST',
    description: 'Expertise in Goods and Services Tax computation and filing for modern businesses.',
    iconName: 'Receipt',
    level: 'Intermediate',
    duration: '1 Month',
    category: 'Accounting',
    outcomes: ['GST Returns', 'E-Way Billing', 'Tax Computation', 'Compliance Management'],
    modules: [
      {
        title: 'GST Concepts',
        items: ['CGST, SGST & IGST', 'Input Tax Credit (ITC)', 'Reverse Charge Mechanism', 'Composition Scheme']
      },
      {
        title: 'E-Filing & Compliance',
        items: ['GSTR-1 & GSTR-3B Filing', 'E-Way Bill Generation', 'GST Portal Navigation', 'Tally-GST Integration']
      }
    ]
  },
  {
    id: 'c-prog',
    title: 'C Programming',
    description: 'Foundations of programming — variables, loops, functions, pointers and structures in C.',
    iconName: 'Code',
    level: 'Beginner',
    duration: '2 Months',
    category: 'Programming',
    outcomes: ['Programming Logic', 'Loops & Conditions', 'Arrays & Pointers', 'Core Algorithms'],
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
    description: 'Essential digital skills for communication, online research, and safety.',
    iconName: 'Globe',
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
    description: 'Professional Kannada typing and content creation for government and private jobs.',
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
  phones: ['9632437986', '8431837778'],
  email: 'info@shriyamclasses.com',
};

