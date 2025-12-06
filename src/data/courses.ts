export interface Course {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  recognition: string;
  salaryIncrease: string;
  description: string;
  overview: string;
  eligibility: string[];
  examFormat: string;
  benefits: string[];
  curriculum: { title: string; topics: string[] }[];
  careerOpportunities: string[];
}

export const courses: Course[] = [
  {
    id: "cfa",
    title: "CFA",
    subtitle: "Chartered Financial Analyst",
    duration: "3 Levels • 18-24 Months",
    recognition: "Global Gold Standard in Finance",
    salaryIncrease: "Starting packages of 6-10 lac",
    description:
      "The Chartered Financial Analyst qualification is the gold standard in finance. Recognized globally, CFA charterholders are among the most sought-after investment professionals.",
    overview:
      "The CFA Program is a graduate-level curriculum that covers investment analysis, portfolio management, and ethical and professional standards. It's designed for professionals working in the investment and finance industry.",
    eligibility: [
      "Bachelor's degree or equivalent",
      "4 years of professional work experience",
      "A combination of work and college experience (totaling 4 years)",
    ],
    examFormat:
      "Three levels of exams covering Ethical and Professional Standards, Quantitative Methods, Economics, Financial Statement Analysis, Corporate Finance, Equity Investments, Fixed Income, Derivatives, Alternative Investments, and Portfolio Management.",
    benefits: [
      "Globally recognized certification",
      "Comprehensive investment knowledge",
      "Career advancement opportunities",
      "Higher earning potential",
      "Worldwide network of professionals",
      "Complete Level 1 before graduation",
    ],
    curriculum: [
      {
        title: "Level 1 Topics",
        topics: [
          "Ethical and Professional Standards (15-20%)",
          "Quantitative Methods (8-12%)",
          "Economics (8-12%)",
          "Financial Statement Analysis (13-17%)",
          "Corporate Issuers (8-12%)",
          "Equity Investments (11-15%)",
          "Fixed Income (11-15%)",
          "Derivatives (5-8%)",
          "Alternative Investments (7-11%)",
          "Portfolio Management and Wealth Planning (5-8%)",
        ],
      },
      {
        title: "Level 2 Topics",
        topics: [
          "Ethical and Professional Standards (10-15%)",
          "Quantitative Methods (5-10%)",
          "Economics (5-10%)",
          "Financial Statement Analysis (10-15%)",
          "Corporate Issuers (5-10%)",
          "Equity Investments (10-15%)",
          "Fixed Income (10-15%)",
          "Derivatives (5-10%)",
          "Alternative Investments (7-11%)",
          "Portfolio Management and Wealth Planning (10-15%)",
        ],
      },
      {
        title: "Level 3 Topics",
        topics: [
          "Ethical and Professional Standards (10-15%)",
          "Economics (5-10%)",
          "Equity Investments (10-15%)",
          "Fixed Income (15-20%)",
          "Derivatives (5-10%)",
          "Alternative Investments (5-10%)",
          "Portfolio Management and Wealth Planning (35-40%)",
        ],
      },
    ],
    careerOpportunities: [
      "Investment Banker",
      "Portfolio Manager",
      "Equity Research Associate",
      "Financial Advisor",
      "Risk Manager",
      "Wealth Manager",
      "Corporate Finance Analyst",
      "Credit Analyst",
    ],
  },
  {
    id: "cfp",
    title: "CFP®",
    subtitle: "Certified Financial Planner",
    duration: "4 Modules • 6-12 Months",
    recognition: "Recognized in 27+ Countries",
    salaryIncrease: "70% Higher Salary",
    description:
      "The CERTIFIED FINANCIAL PLANNER® certification is the gold standard for excellence and trust in personal financial planning, recognized globally across 27+ countries.",
    overview:
      "CFP® certification demonstrates competency in all aspects of financial planning including investment planning, retirement planning, tax planning, risk management, and estate planning. It's the most desired certification in personal finance.",
    eligibility: [
      "Bachelor's degree or equivalent",
      "3 years of relevant work experience",
      "Completion of education requirements",
      "Pass CFP® Certification Examination",
    ],
    examFormat:
      "Four specialist certifications followed by integrated financial planning exam covering comprehensive financial planning, portfolio management, risk management, and investment management.",
    benefits: [
      "Global recognition in 27+ countries",
      "70% higher salary potential",
      "Comprehensive financial planning expertise",
      "High passing rate - up to 70%",
      "Career advancement in wealth management",
      "Entrepreneurship opportunities in financial advisory",
    ],
    curriculum: [
      {
        title: "Module 1: Investment Planning Specialist",
        topics: [
          "Personal Financial Management",
          "Investment Planning & Asset Management",
          "Regulatory Environment, Law & Compliance",
        ],
      },
      {
        title: "Module 2: Retirement & Tax Planning Specialist",
        topics: ["Retirement Planning", "Tax Planning & Optimization"],
      },
      {
        title: "Module 3: Risk Management & Estate Planning",
        topics: ["Risk Management", "Estate Planning"],
      },
      {
        title: "Module 4: Integrated Financial Planning",
        topics: [
          "Integrated Financial Planning",
          "Financial Plan Construction",
          "Comprehensive Case Studies",
        ],
      },
    ],
    careerOpportunities: [
      "Financial Planner",
      "Wealth Manager",
      "Financial Advisor",
      "Investment Consultant",
      "Portfolio Manager",
      "Tax Planner",
      "Estate Planner",
      "Retirement Specialist",
    ],
  },
  {
    id: "cma",
    title: "CMA",
    subtitle: "Certified Management Accountant",
    duration: "2 Parts • 8-10 Months",
    recognition: "#1 Management Accounting Qualification",
    salaryIncrease: "65% Higher Salary",
    description:
      "The CMA is the most recognized management accounting certification worldwide, focusing on advanced skills in accounting, financial management, and strategic decision support.",
    overview:
      "The Certified Management Accountant certification is granted by the Institute of Management Accountants (IMA). CMAs work at the center of organizations, collaborating with management teams on key strategic decisions through expertise in accounting, finance, and business domains.",
    eligibility: [
      "Cleared 12th grade (associate degree outside India)",
      "Bachelor's degree for CMA certification",
      "2 years of professional experience in management accounting or financial management",
    ],
    examFormat:
      "Two parts: Part 1 - Financial Planning, Performance & Analytics; Part 2 - Strategic Financial Management. Each part consists of 100 multiple-choice questions (400 marks) and two 30-minute essay scenarios (100 marks).",
    benefits: [
      "#1 management accounting qualification globally",
      "65% higher salary than regular graduates",
      "Short-term duration (8-10 months average)",
      "Global and India career growth opportunities",
      "Advanced strategic thinking skills",
      "Expertise in financial planning and analysis",
    ],
    curriculum: [
      {
        title: "Part 1: Financial Planning, Performance & Analytics",
        topics: [
          "External Financial Reporting Decisions",
          "Planning, Budgeting, and Forecasting",
          "Performance Management",
          "Cost Management",
          "Internal Controls",
          "Technology and Analytics",
        ],
      },
      {
        title: "Part 2: Strategic Financial Management",
        topics: [
          "Financial Statement Analysis",
          "Corporate Finance",
          "Decision Analysis",
          "Risk Management",
          "Investment Decisions",
          "Professional Ethics",
        ],
      },
    ],
    careerOpportunities: [
      "Management Accountant",
      "Financial Analyst",
      "Cost Accountant",
      "Budget Analyst",
      "Financial Controller",
      "CFO Track Positions",
      "Strategic Planning Analyst",
      "Performance Management Specialist",
    ],
  },
  {
    id: "acca",
    title: "ACCA",
    subtitle: "Association of Chartered Certified Accountants",
    duration: "13 Papers • 2-3 Years",
    recognition: "Accepted in 180+ Countries",
    salaryIncrease: "Competitive Global Salaries",
    description:
      "ACCA is one of the world's most forward-thinking professional accountancy bodies, with over 241,000 fully qualified members working in every sector imaginable across 180+ countries.",
    overview:
      "Founded in 1904, ACCA is a truly global CA qualification. With offices in 50+ countries and students in over 180 countries, ACCA is the most sought-after qualification in the UK, Europe, Middle East, Southeast Asia, and Australia, and has become hugely in-demand in India.",
    eligibility: [
      "10th cleared students (via FIA route)",
      "12th cleared with English & Mathematics/Accounts (65% each, 50% aggregate)",
      "Students pursuing graduation, graduates, and professionals",
    ],
    examFormat:
      "13 papers divided into three levels: Knowledge Level (3 papers), Skill Level (6 papers), and Professional Level (4 papers - 2 essential + 2 optional). Highly flexible - one paper at a time with up to 50% pass rate.",
    benefits: [
      "Globally accepted in 180+ countries",
      "High passing rate - up to 50%",
      "Highly flexible - one paper at a time",
      "Complete in less than 3 years",
      "Exemption-based waivers available",
      "100% placement assistance",
      "ACCA World Rankholders as alumni",
    ],
    curriculum: [
      {
        title: "Knowledge Level",
        topics: [
          "Business and Technology (BT)",
          "Management Accounting (MA)",
          "Financial Accounting (FA)",
        ],
      },
      {
        title: "Skill Level",
        topics: [
          "Corporate & Business Law (LW)",
          "Performance Management (PM)",
          "Taxation (TX)",
          "Financial Reporting (FR)",
          "Audit & Assurance (AA)",
          "Financial Management (FM)",
        ],
      },
      {
        title: "Professional Level",
        topics: [
          "Strategic Business Reporting (SBR - Essential)",
          "Strategic Business Leader (SBL - Essential)",
          "Advanced Financial Management (Optional)",
          "Advanced Performance Management (Optional)",
          "Advanced Taxation (Optional)",
          "Advanced Audit & Assurance (Optional)",
        ],
      },
    ],
    careerOpportunities: [
      "Chartered Accountant",
      "Financial Accountant",
      "Management Accountant",
      "Auditor",
      "Tax Consultant",
      "Financial Controller",
      "Finance Director",
      "CFO",
    ],
  },
];
