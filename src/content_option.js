const logotext = "SHUBHAM";

const meta = {
  title: "Shubham Joshi",
  description: "Shubham Joshi is a full stack and data engineer building scalable applications, data platforms, and cloud-native systems.",
};

const introdata = {
  title: "I’m Shubham Joshi",
  animated: {
    first: "Full Stack Engineer",
    second: "Data Engineer",
    third: "Cloud Engineer",
  },
  description: "I build scalable applications and data platforms for financial services, with experience across cloud, big data, backend engineering, and delivery.",
  your_img_url: "https://shubham-joshi.com/images/about-image.jpg",
};

const dataabout = {
  title: "Full stack and data engineer focused on reliable cloud systems",
  aboutme: "I’m Shubham Joshi, an engineer with experience building scalable applications, data pipelines, APIs, and cloud-native platforms. My work spans banking and payments, customer engagement, credit analytics, machine learning, and DevOps. I enjoy turning complex systems into dependable products and helping other engineers choose practical career paths.",
  details: [
    { label: "Location", value: "Bangalore, India" },
    { label: "Languages", value: "English, Hindi" },
    { label: "Availability", value: "Available for freelance work" },
  ],
  cvUrl: "https://shubham-joshi.com/files/shubham_joshi_Data_Engineer.pdf",
};

const worktimeline = [
  { jobtitle: "Full Stack Engineer", where: "ANZ", date: "2021 — Present" },
  { jobtitle: "Data Engineer", where: "Capgemini Invent · SessionM", date: "2019 — 2021" },
  { jobtitle: "Data & Machine Learning Engineer", where: "Hudson Data", date: "2017 — 2019" },
  { jobtitle: "DevOps Engineer", where: "Overcart", date: "2016 — 2017" },
];

const skills = [
  { name: "Python", value: 90 },
  { name: "Java", value: 80 },
  { name: "PySpark", value: 70 },
  { name: "Java Spring Boot", value: 80 },
  { name: "React", value: 60 },
  { name: "SQL", value: 70 },
];

const journeyHighlights = [
  { label: "Years of Growth", value: "10+ years developing applications and data platforms" },
  { label: "Skill Domains", value: "Full stack, data engineering, cloud, DevOps" },
  { label: "Impact", value: "Delivered production systems for banking, payments, and analytics" },
];

const journeyTimeline = [
  {
    year: "2016",
    title: "Started as DevOps Engineer",
    description: "Built deployment automation and infrastructure tooling while supporting fast-moving product teams.",
  },
  {
    year: "2017",
    title: "Moved into Data Engineering",
    description: "Designed ETL pipelines, batch processing, and reporting systems for analytics workflows.",
  },
  {
    year: "2019",
    title: "Expanded into Machine Learning",
    description: "Delivered models and feature pipelines using Spark, Beam, H2O AI, and cloud ML platforms.",
  },
  {
    year: "2021",
    title: "Led full stack initiatives",
    description: "Owned end-to-end applications with React frontends, Spring Boot backends, APIs, and cloud deployments.",
  },
  {
    year: "Today",
    title: "Full stack engineer and mentor",
    description: "Build dependable systems, improve engineering quality, and share career-focused technical learning.",
  },
];

const journeySkills = [
  {
    category: "Engineering",
    skills: ["Java", "Spring Boot", "Python", "React", "REST APIs", "Microservices"],
  },
  {
    category: "Data & Cloud",
    skills: ["PySpark", "Airflow", "Apache Beam", "AWS", "GCP", "DynamoDB"],
  },
  {
    category: "DevOps & Delivery",
    skills: ["Kubernetes", "CI/CD", "Terraform", "Docker", "Monitoring", "Automation"],
  },
];

const services = [
  { title: "Full Stack Engineering", description: "Scalable frontend and backend applications using React, Java, Spring Boot, Python, APIs, SSO, and modern deployment practices." },
  { title: "Data Engineering", description: "Batch and streaming pipelines with PySpark, Apache Beam, Airflow, NiFi, Hadoop, Athena, DynamoDB, and cloud data services." },
  { title: "Cloud & DevOps", description: "CI/CD, Kubernetes, OpenShift, Helm, AWS Lambda, Google App Engine, infrastructure automation, monitoring, and cost optimisation." },
  { title: "Interview Preparation", description: "Practical one-to-one guidance for engineers navigating technical interviews, technologies, and career decisions." },
  { title: "Portfolio & CV Reviews", description: "Focused reviews that help engineers communicate their experience clearly and present stronger professional profiles." },
];

const dataportfolio = [
  {
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    title: "Banking Payment Platform",
    description: "Backend and Hadoop components for an internal payment application, with PySpark batch processing, Oozie orchestration, SAML/ADFS authentication, and Kubernetes deployment.",
  },
  {
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85",
    title: "Cloud Data Platform",
    description: "Large-scale ETL workflows with Apache NiFi and scalable AWS Lambda APIs backed by DynamoDB and Athena for a customer engagement platform.",
  },
  {
    img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=85",
    title: "Credit Analytics & ML",
    description: "Streaming and batch data pipelines plus credit-risk models using Apache Beam, Airflow, Spark, H2O AI, Python, and Google App Engine.",
  },
  {
    img: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=1200&q=85",
    title: "DevOps Automation",
    description: "Deployment automation, observability, autoscaling, serverless services, and reporting pipelines across Ansible, AWS, Kibana, Metabase, and Nginx.",
  },
];

const contactConfig = {
  YOUR_EMAIL: "joshi.shubham82@yahoo.com",
  YOUR_FONE: "+91 84470 82238",
  YOUR_ADDRESS: "CV Raman Nagar, Bangalore, India",
  description: "I’m open to discussing engineering opportunities, data platforms, application architecture, interview preparation, and portfolio reviews.",
  YOUR_SERVICE_ID: "service_id",
  YOUR_TEMPLATE_ID: "template_id",
  YOUR_USER_ID: "user_id",
};

const socialprofils = {
  github: "https://github.com/voltagelow",
  linkedin: "https://www.linkedin.com/in/shubham-joshi92/",
};

export { meta, dataabout, dataportfolio, worktimeline, skills, services, introdata, journeyHighlights, journeyTimeline, journeySkills, contactConfig, socialprofils, logotext };
