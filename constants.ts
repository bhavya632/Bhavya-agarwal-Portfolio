import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "Bhavya Agarwal",
  title: "AI/ML Engineer & Computer Science Student",
  contact: {
    email: "bhavyaagarwa@umass.edu",
    phone: "+1 (413)-315-0000",
    linkedin: "https://www.linkedin.com/in/bhavyagarwal/",
    github: "https://github.com/bhavya632",
    resume: `${import.meta.env.BASE_URL}Bhavya_Agarwal_Resume.pdf`,
    location: "Amherst, MA"
  },
  about: [
    "My name is Bhavya, and I study Computer Science and Mathematics at the University of Massachusetts, Amherst, graduating in May 2027.",
    "Most of my work puts machine learning in front of real people: an HR assistant built on AWS, a road safety model for Michelin Mobility Intelligence, and a recipe search that starts from what's in your pantry. Right now I'm researching how to make river routing models learnable end to end.",
    "The rest of my week goes to people directly. I fix account, hardware and Wi-Fi problems at the campus IT service desk, and I look after a community of 100+ residents as a Resident Assistant.",
    "I'm currently looking for new opportunities in AI/ML Engineering and Data Science."
  ],
  education: {
    school: "University of Massachusetts, Amherst",
    degree: "B.S. in Computer Science and Mathematics",
    graduation: "May 2027",
    coursework: [
      "Data Science",
      "Object-Oriented Programming",
      "ML Foundations",
      "Artificial Intelligence",
      "Applications of NLP",
      "Data Visualization"
    ]
  },
  skills: [
    {
      category: "Languages",
      items: ["Python", "Java", "C", "JavaScript (React.js)", "SQL", "TypeScript", "C++"]
    },
    {
      category: "Data Science & ML",
      items: ["Python (NumPy, Pandas, Scikit-Learn, Matplotlib, PyTorch, TensorFlow)", "R"]
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS (Lambda, S3, Bedrock, Kendra, OpenSearch, Cognito, API Gateway, IAM, CloudWatch)", "Azure (AI Search, Logic Apps)", "Serverless Architecture", "CloudFormation"]
    },
    {
      category: "Tools & Frameworks",
      items: ["Git", "Docker", "ServiceNow", "Claude/Claude Code", "Google Colab", "Streamlit", "Microservices Architecture"]
    }
  ],
  experience: [
    {
      role: "AI/ML Engineering Intern",
      company: "Center for Data Science, University of Massachusetts Amherst & EOTSS",
      location: "Amherst, MA",
      period: "Mar 2025 – Aug 2025",
      points: [
        "Designed and deployed a scalable serverless AWS architecture (Lambda, S3, Bedrock, API Gateway) supporting 10K+ monthly HR queries and enabling 20+ HR professionals to access scattered policy information.",
        "Architected a centralized knowledge retrieval system using Amazon OpenSearch and Bedrock, implementing secure IAM role-based access and encrypted S3 storage for large-scale (20K+ files) indexed content storage, applying prompt engineering to optimize generative AI query accuracy.",
        "Built Python ingestion pipelines consolidating 6+ sources including SharePoint exports, public websites, and internal files into a single structured cloud knowledge base."
      ]
    },
    {
      role: "ML/AI Fellow",
      company: "Break Through Tech AI @ Massachusetts Institute of Technology (MIT)",
      location: "Boston, MA",
      period: "May 2024 – Apr 2025",
      points: [
        "Applied LLMs, model selection, data preprocessing, evaluation, visualization, and cloud deployment in hands-on projects and workshops led by MIT professors.",
        "Presented ML model findings and cloud deployment strategies to MIT professors and Michelin Mobility industry mentors, communicating technical solutions to technical and business audiences."
      ]
    },
    {
      role: "Project Manager & Technical Mentor, AI for Commonwealth (AI4CW)",
      company: "Center for Data Science, University of Massachusetts Amherst",
      location: "Amherst, MA",
      period: "May 2026 – Aug 2026",
      points: [
        "Led cross-functional student teams delivering two sponsor chatbot projects (BRPC and UMass HR) through the full SDLC, establishing sprint cadences, code reviews, and stakeholder demos.",
        "Mentored students on system design, AWS architecture (Bedrock, Lambda, API Gateway), frontend development, and feature scoping while translating sponsor requirements into implementation plans.",
        "Designed AWS-deployed chatbot architectures with custom frontends by bridging business requirements and technical implementation with organizational clients."
      ]
    },
    {
      role: "Undergraduate Research Assistant",
      company: "Fluvial@UMass, Department of Civil & Environmental Engineering",
      location: "Amherst, MA",
      period: "Sept 2026 – Present",
      points: [
        "Conducting a 4-credit independent study with Prof. Colin Gleason reproducing Hascoet et al. (2026), which reformulates linear time-invariant river routing schemes as block-sparse convolutions so that runoff and routing components can be learned end-to-end instead of propagating deep learning outputs through an external routing scheme.",
        "Implementing the differentiable routing operator in PyTorch for GPU-accelerated automatic differentiation over river networks, and benchmarking predicted discharge against the routing methods currently used in the lab."
      ]
    },
    {
      role: "IT Service Desk Consultant",
      company: "University of Massachusetts Amherst",
      location: "Amherst, MA",
      period: "Oct 2025 – Present",
      points: [
        "Support 30+ users weekly by diagnosing campus account, hardware, and Wi-Fi issues through ServiceNow and remote-desktop tools, achieving a 95% first-contact resolution rate."
      ]
    }
  ],
  projects: [
    {
      title: "Road Safety Intelligence Model",
      association: "Break Through Tech — Michelin Mobility Intelligence",
      period: "Sept 2024 – Dec 2024",
      link: { label: "See the code on GitHub", url: "https://github.com/bhavya632/Road-safety-LLM.git" },
      points: [
        "Built a cloud-deployed ML solution to detect and classify road risk zones, using LLM-powered geospatial automation to improve accident detection accuracy by 25%.",
        "Created a natural-language interface in Google Colab with Pandas and NumPy to automate data processing."
      ],
      technologies: ["Python", "Pandas", "NumPy", "Kepler.gl", "Matplotlib"]
    },
    {
      title: "ChefReserve",
      association: "Personal Project",
      period: "Jan 2026 – Apr 2026",
      link: { label: "Open the live app", url: "https://chef-reserve.vercel.app" },
      points: [
        "Built a full-stack recipe search app (React + Flask + Firestore) that matches pantry ingredients to recipes, showing computed match percentages.",
        "Implemented an AI reranking pipeline using Groq (Llama 3.1 8B) and a BeautifulSoup crawler that scraped and LLM-enriched 500+ recipes, filtering results by cuisine, meal type, and cook time."
      ],
      technologies: ["React", "Flask", "Firestore", "Groq", "BeautifulSoup"]
    },
    {
      title: "Airbnb Superhost and Price Prediction Models",
      association: "Personal Project",
      period: "May 2025 – Aug 2025",
      link: { label: "See the code on GitHub", url: "https://github.com/bhavya632/AirBnb-Superhost-and-Price-Prediction-model.git" },
      points: [
        "Built an end-to-end ML pipeline in Python using feature engineering and gradient boosting for Airbnb price prediction and Superhost classification.",
        "Ran exploratory analysis on 50K+ listings and engineered 15+ features including location clusters, amenity scores, and seasonal trends."
      ],
      technologies: ["Python", "Scikit-learn", "Pandas", "Seaborn", "Gradient Boosting"]
    }
  ],
  leadership: {
    role: "Resident Assistant",
    company: "University of Massachusetts, Amherst",
    location: "Amherst, MA",
    period: "Aug 2024 – Present",
    points: [
      "Lead community development initiatives for 100+ diverse residents, designing and executing monthly events that increased resident participation by 30% and improved overall satisfaction rates.",
      "Develop and implement conflict resolution strategies that reduced incident reports by 25%, strengthening community cohesion and enhancing the student learning environment."
    ]
  },
  sideProjects: [
    {
      title: "CharacterGPT",
      period: "July 2025 – Sept 2025",
      summary: "Explores whether large language models can mimic characters from the TV show Friends, and how much of what they say is memorized rather than generalized.",
      link: { label: "See the code on GitHub", url: "https://github.com/bhavya632/CharacterGPT.git" }
    },
    {
      title: "Word Count Chrome Extension",
      period: "Jan 2026 – Feb 2026",
      summary: "Counts the words in any highlighted text straight from the right-click menu. No copy-pasting required!",
      link: { label: "See the code on GitHub", url: "https://github.com/bhavya632/WordCount-ChromeExtension.git" }
    }
  ]
};
