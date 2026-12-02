// Kariera - Job and Internship Offers

const offers = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "Tech Solutions",
    domain: "IT & Development",
    city: "Casablanca",
    contractType: "PFE Internship",
    description: "Develop responsive websites using HTML, CSS and JavaScript.",
    date: "2026-11-20",
  },

  {
    id: 2,
    title: "Digital Marketing Assistant",
    company: "Creative Agency",
    domain: "Marketing & Communication",
    city: "Rabat",
    contractType: "Initiation Internship",
    description:
      "Help manage social media accounts and create marketing campaigns.",
    date: "2026-11-19",
  },

  {
    id: 3,
    title: "Junior Accountant",
    company: "Atlas Finance",
    domain: "Finance & Accounting",
    city: "Casablanca",
    contractType: "CDI",
    description:
      "Assist with financial reports, invoices and accounting operations.",
    date: "2026-11-18",
  },

  {
    id: 4,
    title: "Graphic Designer Intern",
    company: "Pixel Studio",
    domain: "Design & Creative",
    city: "Marrakech",
    contractType: "PFA Internship",
    description:
      "Create visual content, posters and designs for digital platforms.",
    date: "2026-11-17",
  },

  {
    id: 5,
    title: "Industrial Engineer",
    company: "Morocco Industries",
    domain: "Engineering & Industry",
    city: "Tangier",
    contractType: "CDD",
    description:
      "Participate in production planning and industrial process improvement.",
    date: "2026-11-16",
  },

  {
    id: 6,
    title: "Medical Assistant",
    company: "Care Center",
    domain: "Healthcare",
    city: "Agadir",
    contractType: "CDI",
    description:
      "Assist healthcare professionals with daily administrative tasks.",
    date: "2026-11-15",
  },

  {
    id: 7,
    title: "Sales Representative",
    company: "Business Plus",
    domain: "Sales & Commerce",
    city: "Casablanca",
    contractType: "CDD",
    description: "Develop customer relationships and promote company products.",
    date: "2026-11-14",
  },

  {
    id: 8,
    title: "HR Assistant Intern",
    company: "People First",
    domain: "Human Resources",
    city: "Rabat",
    contractType: "PFE Internship",
    description:
      "Assist with recruitment, interviews and employee administration.",
    date: "2026-11-13",
  },

  {
    id: 9,
    title: "JavaScript Developer",
    company: "WebCraft",
    domain: "IT & Development",
    city: "Marrakech",
    contractType: "Freelance",
    description: "Build interactive web applications using JavaScript.",
    date: "2026-11-12",
  },

  {
    id: 10,
    title: "Communication Intern",
    company: "Media Connect",
    domain: "Marketing & Communication",
    city: "Tangier",
    contractType: "PFA Internship",
    description:
      "Prepare communication materials and support public relations activities.",
    date: "2026-11-11",
  },

  {
    id: 11,
    title: "Financial Analyst Intern",
    company: "Capital Group",
    domain: "Finance & Accounting",
    city: "Agadir",
    contractType: "PFE Internship",
    description:
      "Analyze financial data and prepare reports for the finance team.",
    date: "2026-11-10",
  },

  {
    id: 12,
    title: "UI Designer",
    company: "Digital Vision",
    domain: "Design & Creative",
    city: "Casablanca",
    contractType: "CDI",
    description:
      "Design user interfaces and improve the user experience of websites.",
    date: "2026-11-09",
  },

  {
    id: 13,
    title: "Mechanical Engineering Intern",
    company: "AutoTech",
    domain: "Engineering & Industry",
    city: "Tangier",
    contractType: "Initiation Internship",
    description:
      "Support engineering teams with technical studies and project tasks.",
    date: "2026-11-08",
  },

  {
    id: 14,
    title: "Healthcare Administration Intern",
    company: "HealthCare Morocco",
    domain: "Healthcare",
    city: "Rabat",
    contractType: "PFA Internship",
    description: "Help organize patient records and administrative documents.",
    date: "2026-11-07",
  },

  {
    id: 15,
    title: "E-commerce Sales Specialist",
    company: "Shop Online",
    domain: "Sales & Commerce",
    city: "Marrakech",
    contractType: "Freelance",
    description:
      "Manage online sales activities and assist customers with their orders.",
    date: "2026-11-06",
  },

  {
    id: 16,
    title: "Full Stack Developer Intern",
    company: "Code Masters",
    domain: "IT & Development",
    city: "Rabat",
    contractType: "PFE Internship",
    description:
      "Assist in developing web applications using frontend and backend technologies.",
    date: "2026-11-05",
  },
  {
    id: 17,
    title: "Python Developer",
    company: "Smart Tech",
    domain: "IT & Development",
    city: "Casablanca",
    contractType: "CDI",
    description:
      "Develop and maintain Python applications and automate business processes.",
    date: "2026-11-04",
  },
  {
    id: 18,
    title: "Social Media Manager",
    company: "Digital Wave",
    domain: "Marketing & Communication",
    city: "Marrakech",
    contractType: "CDD",
    description:
      "Manage social media platforms and develop engaging online content.",
    date: "2026-11-03",
  },
  {
    id: 19,
    title: "Marketing Intern",
    company: "Next Generation",
    domain: "Marketing & Communication",
    city: "Agadir",
    contractType: "Initiation Internship",
    description:
      "Support marketing campaigns and participate in market research.",
    date: "2026-11-02",
  },
  {
    id: 20,
    title: "Accounting Assistant",
    company: "Global Finance",
    domain: "Finance & Accounting",
    city: "Rabat",
    contractType: "CDD",
    description:
      "Prepare invoices, organize financial documents and assist with accounting tasks.",
    date: "2026-11-01",
  },
  {
    id: 21,
    title: "Financial Controller",
    company: "Medi Finance",
    domain: "Finance & Accounting",
    city: "Casablanca",
    contractType: "CDI",
    description:
      "Monitor financial performance and prepare monthly financial reports.",
    date: "2026-10-31",
  },
  {
    id: 22,
    title: "UX/UI Designer Intern",
    company: "Creative Minds",
    domain: "Design & Creative",
    city: "Rabat",
    contractType: "PFE Internship",
    description:
      "Create wireframes and prototypes to improve digital user experiences.",
    date: "2026-10-30",
  },
  {
    id: 23,
    title: "Video Editor",
    company: "Vision Media",
    domain: "Design & Creative",
    city: "Tangier",
    contractType: "Freelance",
    description:
      "Edit promotional videos and create visual content for digital platforms.",
    date: "2026-10-29",
  },
  {
    id: 24,
    title: "Civil Engineer Intern",
    company: "Build Morocco",
    domain: "Engineering & Industry",
    city: "Casablanca",
    contractType: "PFA Internship",
    description:
      "Assist engineers with construction plans and technical project documentation.",
    date: "2026-10-28",
  },
  {
    id: 25,
    title: "Production Technician",
    company: "Industrial Pro",
    domain: "Engineering & Industry",
    city: "Agadir",
    contractType: "CDI",
    description:
      "Monitor production operations and ensure quality standards are respected.",
    date: "2026-10-27",
  },
  {
    id: 26,
    title: "Nursing Assistant Intern",
    company: "Medicare Center",
    domain: "Healthcare",
    city: "Marrakech",
    contractType: "Initiation Internship",
    description:
      "Support medical staff with patient care and daily healthcare activities.",
    date: "2026-10-26",
  },
  {
    id: 27,
    title: "Medical Receptionist",
    company: "Health Plus",
    domain: "Healthcare",
    city: "Casablanca",
    contractType: "CDD",
    description:
      "Welcome patients, manage appointments and organize medical records.",
    date: "2026-10-25",
  },
  {
    id: 28,
    title: "Business Development Intern",
    company: "Growth Partners",
    domain: "Sales & Commerce",
    city: "Rabat",
    contractType: "PFE Internship",
    description:
      "Identify potential clients and support business development activities.",
    date: "2026-10-24",
  },
  {
    id: 29,
    title: "Customer Service Representative",
    company: "Client First",
    domain: "Sales & Commerce",
    city: "Tangier",
    contractType: "CDI",
    description:
      "Respond to customer inquiries and provide solutions to their problems.",
    date: "2026-10-23",
  },
  {
    id: 30,
    title: "Recruitment Assistant",
    company: "Talent Bridge",
    domain: "Human Resources",
    city: "Casablanca",
    contractType: "CDD",
    description:
      "Help organize interviews, review applications and support recruitment activities.",
    date: "2026-10-22",
  },
  {
    id: 31,
    title: "HR Intern",
    company: "People Connect",
    domain: "Human Resources",
    city: "Agadir",
    contractType: "Initiation Internship",
    description:
      "Assist with employee records, recruitment and human resources administration.",
    date: "2026-10-21",
  },
  {
    id: 32,
    title: "Web Developer",
    company: "Digital Factory",
    domain: "IT & Development",
    city: "Tangier",
    contractType: "Freelance",
    description:
      "Create responsive websites and implement interactive web features.",
    date: "2026-10-20",
  },
  {
    id: 33,
    title: "SEO Specialist",
    company: "Online Boost",
    domain: "Marketing & Communication",
    city: "Casablanca",
    contractType: "CDI",
    description:
      "Improve website visibility through keyword research and SEO strategies.",
    date: "2026-10-19",
  },
  {
    id: 34,
    title: "Financial Assistant Intern",
    company: "North Finance",
    domain: "Finance & Accounting",
    city: "Tangier",
    contractType: "PFA Internship",
    description:
      "Support the finance department with budgeting and financial data entry.",
    date: "2026-10-18",
  },
  {
    id: 35,
    title: "Brand Designer",
    company: "Art Studio",
    domain: "Design & Creative",
    city: "Agadir",
    contractType: "CDD",
    description:
      "Develop brand identities, logos and marketing design materials.",
    date: "2026-10-17",
  },
  {
    id: 36,
    title: "Electrical Engineer",
    company: "Power Systems",
    domain: "Engineering & Industry",
    city: "Rabat",
    contractType: "CDI",
    description:
      "Design and maintain electrical systems for industrial projects.",
    date: "2026-10-16",
  },
  {
    id: 37,
    title: "Pharmacy Assistant",
    company: "Pharma Care",
    domain: "Healthcare",
    city: "Tangier",
    contractType: "CDD",
    description:
      "Organize pharmaceutical products and assist with daily pharmacy operations.",
    date: "2026-10-15",
  },
  {
    id: 38,
    title: "Sales Intern",
    company: "Market Leaders",
    domain: "Sales & Commerce",
    city: "Agadir",
    contractType: "PFA Internship",
    description:
      "Assist the sales team with customer follow-ups and product promotion.",
    date: "2026-10-14",
  },
  {
    id: 39,
    title: "HR Manager Assistant",
    company: "Business Group",
    domain: "Human Resources",
    city: "Marrakech",
    contractType: "CDI",
    description:
      "Support employee management, recruitment and internal communication.",
    date: "2026-10-13",
  },
  {
    id: 40,
    title: "Java Developer Intern",
    company: "Software House",
    domain: "IT & Development",
    city: "Agadir",
    contractType: "PFA Internship",
    description:
      "Assist in building Java applications and testing software features.",
    date: "2026-10-12",
  },
  {
    id: 41,
    title: "Content Creator",
    company: "Media House",
    domain: "Marketing & Communication",
    city: "Tangier",
    contractType: "Freelance",
    description:
      "Create engaging written and visual content for online audiences.",
    date: "2026-10-11",
  },
  {
    id: 42,
    title: "Graphic Design Assistant",
    company: "Pixel Creators",
    domain: "Design & Creative",
    city: "Casablanca",
    contractType: "Initiation Internship",
    description:
      "Assist designers in creating social media graphics and promotional materials.",
    date: "2026-10-10",
  },
  {
    id: 43,
    title: "Quality Control Engineer",
    company: "Morocco Manufacturing",
    domain: "Engineering & Industry",
    city: "Marrakech",
    contractType: "CDD",
    description:
      "Inspect production processes and ensure products meet quality requirements.",
    date: "2026-10-09",
  },
  {
    id: 44,
    title: "Healthcare Data Assistant",
    company: "Medical Solutions",
    domain: "Healthcare",
    city: "Rabat",
    contractType: "Freelance",
    description:
      "Organize healthcare information and maintain accurate digital records.",
    date: "2026-10-08",
  },
  {
    id: 45,
    title: "Talent Acquisition Intern",
    company: "Future Careers",
    domain: "Human Resources",
    city: "Tangier",
    contractType: "PFE Internship",
    description:
      "Support recruitment campaigns and help identify suitable candidates.",
    date: "2026-10-07",
  },
];
