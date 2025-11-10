import { type College } from "@shared/schema";

export const COLLEGES_DATABASE: College[] = [
  // IITs
  {
    id: "iit-madras",
    name: "Indian Institute of Technology Madras",
    state: "Tamil Nadu",
    city: "Chennai",
    type: "IIT",
    website: "https://www.iitm.ac.in",
    specializations: ["Computer Science", "Data Science", "Artificial Intelligence", "Mechanical Engineering", "Electrical Engineering"],
    eligibility: {
      minGrade12: 75,
      minJee: 250,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 200000, max: 250000, currency: "INR" },
    admissionDeadline: "June 30, 2025",
    scholarships: [
      { name: "Merit Scholarship", description: "For top 10% students", amount: "Full tuition waiver" },
      { name: "SC/ST Scholarship", description: "Government scholarship", amount: "₹50,000/year" }
    ],
    highlights: [
      "Top ranked engineering institute in India",
      "Excellent placement record with average package of ₹15 LPA",
      "World-class research facilities and labs",
      "Strong industry connections"
    ],
    applicationRequirements: [
      "JEE Advanced score",
      "12th grade mark sheet",
      "Category certificate (if applicable)",
      "Medical fitness certificate"
    ]
  },
  {
    id: "iit-bombay",
    name: "Indian Institute of Technology Bombay",
    state: "Maharashtra",
    city: "Mumbai",
    type: "IIT",
    website: "https://www.iitb.ac.in",
    specializations: ["Computer Science", "Electrical Engineering", "Mechanical Engineering", "Aerospace Engineering", "Chemical Engineering"],
    eligibility: {
      minGrade12: 75,
      minJee: 245,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 200000, max: 250000, currency: "INR" },
    admissionDeadline: "June 30, 2025",
    scholarships: [
      { name: "Institute Scholarship", description: "Merit-based scholarship", amount: "₹75,000/year" }
    ],
    highlights: [
      "Premier engineering institution",
      "Strong alumni network",
      "Average package ₹16 LPA",
      "International exchange programs"
    ],
    applicationRequirements: [
      "JEE Advanced score",
      "Class 12 certificate",
      "Proof of identity"
    ]
  },
  {
    id: "iit-delhi",
    name: "Indian Institute of Technology Delhi",
    state: "Delhi",
    city: "New Delhi",
    type: "IIT",
    website: "https://www.iitd.ac.in",
    specializations: ["Computer Science", "Information Technology", "Electrical Engineering", "Civil Engineering", "Biotechnology"],
    eligibility: {
      minGrade12: 75,
      minJee: 240,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 200000, max: 250000, currency: "INR" },
    admissionDeadline: "June 30, 2025",
    scholarships: [
      { name: "Need-based Scholarship", description: "For economically weaker sections", amount: "Up to ₹1,00,000/year" }
    ],
    highlights: [
      "Located in national capital",
      "Top-tier faculty",
      "Excellent research opportunities",
      "98% placement rate"
    ],
    applicationRequirements: [
      "JEE Advanced rank",
      "Academic transcripts",
      "Income certificate for scholarship"
    ]
  },

  // NITs
  {
    id: "nit-trichy",
    name: "National Institute of Technology Tiruchirappalli",
    state: "Tamil Nadu",
    city: "Tiruchirappalli",
    type: "NIT",
    website: "https://www.nitt.edu",
    specializations: ["Computer Science", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering", "Chemical Engineering"],
    eligibility: {
      minGrade12: 70,
      minJee: 180,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 150000, max: 200000, currency: "INR" },
    admissionDeadline: "July 15, 2025",
    scholarships: [
      { name: "JEE Topper Scholarship", description: "For state toppers", amount: "₹60,000/year" }
    ],
    highlights: [
      "Top NIT in South India",
      "Strong placement support",
      "Average package ₹12 LPA",
      "Modern infrastructure"
    ],
    applicationRequirements: [
      "JEE Main score",
      "12th mark sheet",
      "Transfer certificate"
    ]
  },
  {
    id: "nit-warangal",
    name: "National Institute of Technology Warangal",
    state: "Telangana",
    city: "Warangal",
    type: "NIT",
    website: "https://www.nitw.ac.in",
    specializations: ["Computer Science", "Information Technology", "Electronics & Communication", "Electrical Engineering", "Mechanical Engineering"],
    eligibility: {
      minGrade12: 70,
      minJee: 175,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 150000, max: 200000, currency: "INR" },
    admissionDeadline: "July 15, 2025",
    scholarships: [
      { name: "Merit cum Means", description: "For deserving students", amount: "₹50,000/year" }
    ],
    highlights: [
      "Premier NIT in Telangana",
      "Excellent placement record",
      "State-of-the-art labs",
      "Strong industry partnerships"
    ],
    applicationRequirements: [
      "JEE Main rank",
      "Academic certificates",
      "Domicile certificate"
    ]
  },
  {
    id: "nit-karnataka",
    name: "National Institute of Technology Karnataka",
    state: "Karnataka",
    city: "Surathkal",
    type: "NIT",
    website: "https://www.nitk.ac.in",
    specializations: ["Computer Science", "Information Technology", "Electronics & Communication", "Mechanical Engineering", "Chemical Engineering"],
    eligibility: {
      minGrade12: 70,
      minJee: 170,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 150000, max: 200000, currency: "INR" },
    admissionDeadline: "July 15, 2025",
    scholarships: [
      { name: "State Quota Scholarship", description: "For Karnataka domicile", amount: "₹40,000/year" }
    ],
    highlights: [
      "Scenic campus by the beach",
      "Strong academic programs",
      "95% placement rate",
      "Active student clubs"
    ],
    applicationRequirements: [
      "JEE Main score",
      "Class 12 certificate",
      "Character certificate"
    ]
  },

  // IIITs
  {
    id: "iiit-hyderabad",
    name: "International Institute of Information Technology Hyderabad",
    state: "Telangana",
    city: "Hyderabad",
    type: "IIIT",
    website: "https://www.iiit.ac.in",
    specializations: ["Computer Science", "Data Science", "Artificial Intelligence", "Electronics & Communication"],
    eligibility: {
      minGrade12: 75,
      minJee: 200,
      acceptsEamcet: true,
      acceptsJee: true,
      minEamcet: 120,
    },
    fees: { min: 250000, max: 350000, currency: "INR" },
    admissionDeadline: "June 20, 2025",
    scholarships: [
      { name: "Research Scholarship", description: "For research-oriented students", amount: "₹80,000/year" }
    ],
    highlights: [
      "Premier IT institute",
      "Focus on research and innovation",
      "Average package ₹18 LPA",
      "Top companies recruit here"
    ],
    applicationRequirements: [
      "JEE Main or EAMCET score",
      "Academic transcripts",
      "Statement of purpose"
    ]
  },
  {
    id: "iiit-bangalore",
    name: "International Institute of Information Technology Bangalore",
    state: "Karnataka",
    city: "Bangalore",
    type: "IIIT",
    website: "https://www.iiitb.ac.in",
    specializations: ["Computer Science", "Information Technology", "Data Science", "Electronics & Communication"],
    eligibility: {
      minGrade12: 72,
      minJee: 185,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 300000, max: 400000, currency: "INR" },
    admissionDeadline: "June 25, 2025",
    scholarships: [
      { name: "Industry Scholarship", description: "Sponsored by tech companies", amount: "₹1,00,000/year" }
    ],
    highlights: [
      "IT hub of India",
      "Strong industry connections",
      "Excellent internship opportunities",
      "Modern campus facilities"
    ],
    applicationRequirements: [
      "JEE Main score",
      "12th grade certificate",
      "Entrance interview"
    ]
  },

  // State Engineering Colleges
  {
    id: "jntu-hyderabad",
    name: "Jawaharlal Nehru Technological University Hyderabad",
    state: "Telangana",
    city: "Hyderabad",
    type: "State",
    website: "https://www.jntuh.ac.in",
    specializations: ["Computer Science", "Information Technology", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering", "Electrical Engineering"],
    eligibility: {
      minGrade12: 60,
      minEamcet: 80,
      acceptsEamcet: true,
      acceptsJee: false,
    },
    fees: { min: 80000, max: 150000, currency: "INR" },
    admissionDeadline: "August 1, 2025",
    scholarships: [
      { name: "State Scholarship", description: "For Telangana students", amount: "₹30,000/year" },
      { name: "Girl Child Scholarship", description: "For female students", amount: "₹25,000/year" }
    ],
    highlights: [
      "Large alumni network",
      "Affordable education",
      "Good placement opportunities",
      "Multiple campus locations"
    ],
    applicationRequirements: [
      "EAMCET rank",
      "TS EAMCET counseling",
      "Transfer certificate",
      "Caste certificate (if applicable)"
    ]
  },
  {
    id: "osmania-university",
    name: "Osmania University College of Engineering",
    state: "Telangana",
    city: "Hyderabad",
    type: "State",
    website: "https://www.osmania.ac.in",
    specializations: ["Computer Science", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering", "Chemical Engineering"],
    eligibility: {
      minGrade12: 60,
      minEamcet: 75,
      acceptsEamcet: true,
      acceptsJee: false,
    },
    fees: { min: 50000, max: 100000, currency: "INR" },
    admissionDeadline: "August 1, 2025",
    scholarships: [
      { name: "Fee Reimbursement", description: "For economically weaker students", amount: "Full fee waiver" }
    ],
    highlights: [
      "Historic institution",
      "Very affordable fees",
      "Located in city center",
      "Strong undergraduate programs"
    ],
    applicationRequirements: [
      "TS EAMCET score",
      "Income certificate",
      "Residence proof"
    ]
  },
  {
    id: "andhra-university",
    name: "Andhra University College of Engineering",
    state: "Andhra Pradesh",
    city: "Visakhapatnam",
    type: "State",
    website: "https://www.andhrauniversity.edu.in",
    specializations: ["Computer Science", "Information Technology", "Electronics & Communication", "Mechanical Engineering", "Chemical Engineering"],
    eligibility: {
      minGrade12: 60,
      minEamcet: 70,
      acceptsEamcet: true,
      acceptsJee: false,
    },
    fees: { min: 50000, max: 120000, currency: "INR" },
    admissionDeadline: "July 25, 2025",
    scholarships: [
      { name: "AP State Scholarship", description: "For AP domicile students", amount: "₹35,000/year" }
    ],
    highlights: [
      "Coastal university town",
      "Good academic reputation",
      "Affordable education",
      "Beach campus"
    ],
    applicationRequirements: [
      "AP EAMCET rank",
      "Intermediate certificate",
      "Transfer certificate"
    ]
  },
  {
    id: "bangalore-university",
    name: "Bangalore University Faculty of Engineering",
    state: "Karnataka",
    city: "Bangalore",
    type: "State",
    website: "https://www.bangaloreuniversity.ac.in",
    specializations: ["Computer Science", "Information Technology", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering"],
    eligibility: {
      minGrade12: 60,
      minJee: 100,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 60000, max: 130000, currency: "INR" },
    admissionDeadline: "July 20, 2025",
    scholarships: [
      { name: "Minority Scholarship", description: "For minority community students", amount: "₹20,000/year" }
    ],
    highlights: [
      "Located in tech capital",
      "Good industry exposure",
      "Internship opportunities",
      "Affordable fees"
    ],
    applicationRequirements: [
      "CET/JEE Main score",
      "12th grade marks",
      "Domicile certificate"
    ]
  },
  {
    id: "anna-university",
    name: "Anna University College of Engineering Guindy",
    state: "Tamil Nadu",
    city: "Chennai",
    type: "State",
    website: "https://www.annauniv.edu",
    specializations: ["Computer Science", "Information Technology", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering", "Electrical Engineering"],
    eligibility: {
      minGrade12: 65,
      minJee: 120,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 70000, max: 140000, currency: "INR" },
    admissionDeadline: "July 10, 2025",
    scholarships: [
      { name: "First Graduate Scholarship", description: "For first-generation graduates", amount: "₹40,000/year" }
    ],
    highlights: [
      "Premier state university",
      "Strong placement cell",
      "Industry collaborations",
      "Research-oriented programs"
    ],
    applicationRequirements: [
      "TNEA counseling",
      "Class 12 marks",
      "Community certificate"
    ]
  },

  // Private/Deemed Universities
  {
    id: "bits-pilani",
    name: "Birla Institute of Technology and Science Pilani",
    state: "Rajasthan",
    city: "Pilani",
    type: "Deemed",
    website: "https://www.bits-pilani.ac.in",
    specializations: ["Computer Science", "Electronics & Communication", "Mechanical Engineering", "Chemical Engineering", "Biotechnology"],
    eligibility: {
      minGrade12: 75,
      acceptsEamcet: false,
      acceptsJee: false,
    },
    fees: { min: 400000, max: 500000, currency: "INR" },
    admissionDeadline: "June 15, 2025",
    scholarships: [
      { name: "Merit Scholarship", description: "For BITSAT toppers", amount: "₹2,00,000/year" },
      { name: "Need-based Aid", description: "For financially weak students", amount: "Partial fee waiver" }
    ],
    highlights: [
      "No entrance exam quota - purely merit-based",
      "Excellent placement record - average ₹20 LPA",
      "World-class infrastructure",
      "Strong alumni network globally"
    ],
    applicationRequirements: [
      "BITSAT score (conducted separately)",
      "12th grade certificate",
      "Online application form"
    ]
  },
  {
    id: "vit-vellore",
    name: "Vellore Institute of Technology",
    state: "Tamil Nadu",
    city: "Vellore",
    type: "Private",
    website: "https://www.vit.ac.in",
    specializations: ["Computer Science", "Information Technology", "Data Science", "Artificial Intelligence", "Electronics & Communication", "Mechanical Engineering"],
    eligibility: {
      minGrade12: 60,
      acceptsEamcet: false,
      acceptsJee: false,
    },
    fees: { min: 180000, max: 350000, currency: "INR" },
    admissionDeadline: "June 10, 2025",
    scholarships: [
      { name: "VITEEE Scholarship", description: "Based on entrance rank", amount: "Up to ₹1,50,000/year" }
    ],
    highlights: [
      "Modern campus with excellent facilities",
      "Strong international collaborations",
      "Average package ₹7.5 LPA",
      "Active student life"
    ],
    applicationRequirements: [
      "VITEEE entrance exam",
      "Academic transcripts",
      "Application fee payment"
    ]
  },
  {
    id: "manipal-institute",
    name: "Manipal Institute of Technology",
    state: "Karnataka",
    city: "Manipal",
    type: "Deemed",
    website: "https://www.manipal.edu",
    specializations: ["Computer Science", "Information Technology", "Electronics & Communication", "Mechanical Engineering", "Biotechnology"],
    eligibility: {
      minGrade12: 60,
      acceptsEamcet: false,
      acceptsJee: true,
      minJee: 90,
    },
    fees: { min: 250000, max: 380000, currency: "INR" },
    admissionDeadline: "June 5, 2025",
    scholarships: [
      { name: "MET Scholarship", description: "For entrance exam toppers", amount: "₹1,00,000/year" }
    ],
    highlights: [
      "University town atmosphere",
      "Well-established institution",
      "Good placement support",
      "Multiple specialization options"
    ],
    applicationRequirements: [
      "MET entrance exam or JEE Main",
      "12th certificate",
      "Medical fitness certificate"
    ]
  },
  {
    id: "srm-chennai",
    name: "SRM Institute of Science and Technology",
    state: "Tamil Nadu",
    city: "Chennai",
    type: "Deemed",
    website: "https://www.srmist.edu.in",
    specializations: ["Computer Science", "Information Technology", "Data Science", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering"],
    eligibility: {
      minGrade12: 60,
      acceptsEamcet: false,
      acceptsJee: true,
      minJee: 85,
    },
    fees: { min: 200000, max: 350000, currency: "INR" },
    admissionDeadline: "June 8, 2025",
    scholarships: [
      { name: "Merit-based Scholarship", description: "For top performers", amount: "25% to 100% fee waiver" }
    ],
    highlights: [
      "Large campus with modern amenities",
      "International exposure programs",
      "Decent placement record",
      "Active research culture"
    ],
    applicationRequirements: [
      "SRMJEEE or JEE Main score",
      "Academic records",
      "Online registration"
    ]
  },
  {
    id: "amrita-coimbatore",
    name: "Amrita Vishwa Vidyapeetham",
    state: "Tamil Nadu",
    city: "Coimbatore",
    type: "Deemed",
    website: "https://www.amrita.edu",
    specializations: ["Computer Science", "Artificial Intelligence", "Robotics", "Electronics & Communication", "Mechanical Engineering"],
    eligibility: {
      minGrade12: 65,
      minJee: 100,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 220000, max: 320000, currency: "INR" },
    admissionDeadline: "June 12, 2025",
    scholarships: [
      { name: "Amrita Scholarship", description: "Merit cum means", amount: "Up to ₹80,000/year" }
    ],
    highlights: [
      "Spiritual and academic balance",
      "Strong value-based education",
      "Good placement assistance",
      "Beautiful green campus"
    ],
    applicationRequirements: [
      "AEEE or JEE Main",
      "Class 12 marks",
      "Character certificate"
    ]
  },

  // Additional State Colleges
  {
    id: "jadavpur-university",
    name: "Jadavpur University Faculty of Engineering",
    state: "West Bengal",
    city: "Kolkata",
    type: "State",
    website: "https://www.jadavpuruniversity.in",
    specializations: ["Computer Science", "Information Technology", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering"],
    eligibility: {
      minGrade12: 65,
      minJee: 130,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 40000, max: 90000, currency: "INR" },
    admissionDeadline: "July 18, 2025",
    scholarships: [
      { name: "WB State Scholarship", description: "For West Bengal students", amount: "₹30,000/year" }
    ],
    highlights: [
      "Premier state university in East India",
      "Very affordable fees",
      "Strong academic tradition",
      "Urban campus in Kolkata"
    ],
    applicationRequirements: [
      "JEE Main or WBJEE",
      "Madhyamik & Higher Secondary certificates",
      "Domicile proof"
    ]
  },
  {
    id: "college-engineering-pune",
    name: "College of Engineering Pune",
    state: "Maharashtra",
    city: "Pune",
    type: "State",
    website: "https://www.coep.org.in",
    specializations: ["Computer Science", "Information Technology", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering", "Electrical Engineering"],
    eligibility: {
      minGrade12: 65,
      minJee: 125,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 60000, max: 130000, currency: "INR" },
    admissionDeadline: "July 22, 2025",
    scholarships: [
      { name: "Maharashtra Scholarship", description: "For Maharashtra domicile", amount: "₹35,000/year" }
    ],
    highlights: [
      "Oldest engineering college in India (established 1854)",
      "Strong alumni network",
      "Good placement record",
      "Rich heritage and tradition"
    ],
    applicationRequirements: [
      "MHT-CET or JEE Main",
      "HSC certificate",
      "Domicile certificate"
    ]
  },
  {
    id: "pec-chandigarh",
    name: "Punjab Engineering College Chandigarh",
    state: "Punjab",
    city: "Chandigarh",
    type: "Deemed",
    website: "https://www.pec.ac.in",
    specializations: ["Computer Science", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering", "Electrical Engineering"],
    eligibility: {
      minGrade12: 70,
      minJee: 150,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 80000, max: 150000, currency: "INR" },
    admissionDeadline: "July 12, 2025",
    scholarships: [
      { name: "Punjab State Scholarship", description: "For Punjab students", amount: "₹40,000/year" }
    ],
    highlights: [
      "Deemed-to-be university status",
      "Beautiful campus in Chandigarh",
      "Strong industry connections in North India",
      "Good placement opportunities"
    ],
    applicationRequirements: [
      "JEE Main score",
      "Punjab counseling process",
      "Academic certificates"
    ]
  },
  {
    id: "thapar-university",
    name: "Thapar Institute of Engineering and Technology",
    state: "Punjab",
    city: "Patiala",
    type: "Deemed",
    website: "https://www.thapar.edu",
    specializations: ["Computer Science", "Electronics & Communication", "Mechanical Engineering", "Chemical Engineering", "Biotechnology"],
    eligibility: {
      minGrade12: 60,
      minJee: 110,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 200000, max: 320000, currency: "INR" },
    admissionDeadline: "June 18, 2025",
    scholarships: [
      { name: "JEE Scholarship", description: "Based on JEE performance", amount: "Up to ₹1,50,000/year" }
    ],
    highlights: [
      "Autonomous status",
      "Good placement statistics",
      "Modern infrastructure",
      "Industry-oriented curriculum"
    ],
    applicationRequirements: [
      "JEE Main score",
      "12th marks",
      "Online application"
    ]
  },
  {
    id: "dtu-delhi",
    name: "Delhi Technological University",
    state: "Delhi",
    city: "New Delhi",
    type: "State",
    website: "https://www.dtu.ac.in",
    specializations: ["Computer Science", "Information Technology", "Electronics & Communication", "Mechanical Engineering", "Electrical Engineering", "Software Engineering"],
    eligibility: {
      minGrade12: 70,
      minJee: 140,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 100000, max: 180000, currency: "INR" },
    admissionDeadline: "July 8, 2025",
    scholarships: [
      { name: "Delhi State Scholarship", description: "For Delhi residents", amount: "₹45,000/year" }
    ],
    highlights: [
      "Located in national capital",
      "Former Delhi College of Engineering",
      "Excellent placement record - average ₹10 LPA",
      "Strong industry partnerships"
    ],
    applicationRequirements: [
      "JEE Main score",
      "JAC Delhi counseling",
      "Class 12 certificate"
    ]
  },
  {
    id: "nit-rourkela",
    name: "National Institute of Technology Rourkela",
    state: "Odisha",
    city: "Rourkela",
    type: "NIT",
    website: "https://www.nitrkl.ac.in",
    specializations: ["Computer Science", "Electronics & Communication", "Mechanical Engineering", "Electrical Engineering", "Civil Engineering"],
    eligibility: {
      minGrade12: 70,
      minJee: 165,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 150000, max: 200000, currency: "INR" },
    admissionDeadline: "July 15, 2025",
    scholarships: [
      { name: "Odisha State Scholarship", description: "For Odisha domicile", amount: "₹35,000/year" }
    ],
    highlights: [
      "Large campus spread across 648 acres",
      "Strong placement support",
      "Good research facilities",
      "Active student community"
    ],
    applicationRequirements: [
      "JEE Main score",
      "JoSAA counseling",
      "Academic transcripts"
    ]
  },
  {
    id: "lnmiit-jaipur",
    name: "LNM Institute of Information Technology",
    state: "Rajasthan",
    city: "Jaipur",
    type: "Deemed",
    website: "https://www.lnmiit.ac.in",
    specializations: ["Computer Science", "Electronics & Communication", "Data Science", "Communication Engineering"],
    eligibility: {
      minGrade12: 65,
      minJee: 130,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 180000, max: 280000, currency: "INR" },
    admissionDeadline: "June 22, 2025",
    scholarships: [
      { name: "Institute Merit Scholarship", description: "For top rankers", amount: "₹70,000/year" }
    ],
    highlights: [
      "Focused on IT and Electronics",
      "Good faculty-student ratio",
      "Decent placement record",
      "Located in Pink City"
    ],
    applicationRequirements: [
      "JEE Main score",
      "Class 12 marks",
      "Entrance interview"
    ]
  },
  {
    id: "pes-bangalore",
    name: "PES University",
    state: "Karnataka",
    city: "Bangalore",
    type: "Private",
    website: "https://www.pes.edu",
    specializations: ["Computer Science", "Information Science", "Electronics & Communication", "Mechanical Engineering", "Biotechnology"],
    eligibility: {
      minGrade12: 60,
      minJee: 95,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 220000, max: 350000, currency: "INR" },
    admissionDeadline: "June 15, 2025",
    scholarships: [
      { name: "PESSAT Scholarship", description: "Based on entrance performance", amount: "Up to ₹1,00,000/year" }
    ],
    highlights: [
      "Located in Bangalore IT hub",
      "Strong industry connections",
      "Good internship opportunities",
      "Modern campus"
    ],
    applicationRequirements: [
      "PESSAT or JEE Main",
      "Academic certificates",
      "Online application"
    ]
  },
  {
    id: "nit-calicut",
    name: "National Institute of Technology Calicut",
    state: "Kerala",
    city: "Kozhikode",
    type: "NIT",
    website: "https://www.nitc.ac.in",
    specializations: ["Computer Science", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering", "Electrical Engineering"],
    eligibility: {
      minGrade12: 70,
      minJee: 168,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 150000, max: 200000, currency: "INR" },
    admissionDeadline: "July 15, 2025",
    scholarships: [
      { name: "Kerala State Scholarship", description: "For Kerala students", amount: "₹40,000/year" }
    ],
    highlights: [
      "Scenic campus in God's Own Country",
      "Strong academic programs",
      "Good placement statistics",
      "Peaceful learning environment"
    ],
    applicationRequirements: [
      "JEE Main rank",
      "JoSAA counseling",
      "Higher secondary certificate"
    ]
  },
  {
    id: "daiict-gandhinagar",
    name: "Dhirubhai Ambani Institute of Information and Communication Technology",
    state: "Gujarat",
    city: "Gandhinagar",
    type: "Deemed",
    website: "https://www.daiict.ac.in",
    specializations: ["Computer Science", "Information Technology", "Electronics & Communication", "Data Science"],
    eligibility: {
      minGrade12: 70,
      minJee: 155,
      acceptsEamcet: false,
      acceptsJee: true,
    },
    fees: { min: 200000, max: 300000, currency: "INR" },
    admissionDeadline: "June 20, 2025",
    scholarships: [
      { name: "Need-cum-Merit Scholarship", description: "For deserving students", amount: "Up to full fee waiver" }
    ],
    highlights: [
      "Focus on ICT education",
      "Research-oriented approach",
      "Good placement in IT sector",
      "State-of-the-art infrastructure"
    ],
    applicationRequirements: [
      "JEE Main score",
      "Academic transcripts",
      "Entrance test and interview"
    ]
  }
];
