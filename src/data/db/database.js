import Mock from "../mock";

const database = {
  information: {
    name: "Shubham Joshi",
    aboutContent:
      "Full Stack Engineer at ANZ with 10+ years of experience taking business problems from discovery through secure production delivery across applications, data, cloud, DevOps, and machine learning.",
    phone: "",
    nationality: "Indian",
    language: "English, Hindi",
    email: "joshi.shubham82@yahoo.com",
    address: "Bengaluru, India",
    freelanceStatus: "Available",
    socialLinks: {
      facebook: "",
      twitter: "",
      pinterest: "",
      behance: "",
      linkedin: "https://www.linkedin.com/in/shubham-joshi92/",
      dribbble: "",
      github: "https://github.com/voltagelow",
    },
    brandImage: "/images/brand-image.jpg",
    aboutImage: "/images/about-image.jpg",
    aboutImageLg: "/images/about-image-lg.jpg",
    cvfile: "/files/shubham_joshi_Data_Engineer.pdf",
  },
  services: [
    {
      title: "Full Stack Engineering",
      icon: "code",
      details: "Build and maintain applications, APIs, and backend services.",
    },
    {
      title: "Data Engineering",
      icon: "files",
      details: "Design batch and streaming pipelines for analytics and data products.",
    },
    {
      title: "Cloud & Delivery",
      icon: "website",
      details: "Ship and operate cloud applications with CI/CD and container platforms.",
    },
  ],
  reviews: [
    {
      id: 1,
      content:
        "Assisted in building a data pipeline on GCP using Dataflow. Great experience working with him, and I’d gladly do so again in the future",
      author: {
        name: "Sarath",
        designation: "Web Developer, Consultant",
      }
    },
      {
        id: 2,
        content:
          "Guided me in choosing the right career path when I was overwhelmed by the numerous technologies and stacks available.",
        author: {
          name: "Nitin Bhatt",
          designation: "college grad , IIIT BTech CSE",
        }
  
  }
  ],
  skills: [
    "Java", "Spring Boot", "Python", "FastAPI", "React", "TypeScript",
    "AWS", "GCP", "OpenShift", "Kubernetes", "Terraform", "CI/CD",
    "Microservices", "Cloud Migration", "System Integration", "Application Security",
    "Apache Spark", "PySpark", "Apache NiFi", "Airflow", "Apache Beam", "Ansible",
    "Machine Learning", "Stakeholder Management",
  ],
  portfolios: [
    {
      id: 1,
      category: "payments",
      title: "Banking Payment Platform",
      subtitle: "Backend and Hadoop components for an internal payment application, with PySpark batch processing, Oozie orchestration, SAML/ADFS authentication, and Kubernetes deployment.",
    },
    {
      id: 2,
      category: "data",
      title: "Cloud Data Platform",
      subtitle: "ETL workflows with Apache NiFi and AWS Lambda APIs backed by DynamoDB and Athena for a customer engagement platform.",
    },
    {
      id: 3,
      category: "analytics",
      title: "Credit Analytics & Machine Learning",
      subtitle: "Streaming and batch data pipelines, feature engineering, and credit-risk models using Apache Beam, Airflow, Spark, H2O AI, and Python.",
    },
    {
      id: 4,
      category: "delivery",
      title: "DevOps Automation",
      subtitle: "Deployment automation, monitoring, serverless services, and reporting pipelines across Ansible, AWS, Kibana, Metabase, and Nginx.",
    },
  ],
  experience: {
    workingExperience: [
      {
        id: 1,
        year: "Jun 2021 - Present",
        position: "Full Stack Engineer",
        company: "ANZ",
        details:
          `• Partner with business and operations teams to turn manual, legacy processes into secure digital products.
           • Own delivery end to end, from discovery and solution design through implementation and deployment.
           • Build full stack applications and REST APIs with Java, Spring Boot, Python, FastAPI, React, and TypeScript.
           • Integrate enterprise and legacy systems, including Hadoop and Spark data platforms, messaging, and identity providers.
           • Migrate on-premise workloads to AWS and deploy on GCP and Red Hat OpenShift using Docker, Kubernetes, and Helm.
           • Automate infrastructure and releases with Terraform, GitHub Actions, and Bamboo; apply SSO, OAuth 2.0, secrets management, and encryption.`
      },
      {
        id: 2,
        year: "Apr 2019 - May 2021",
        position: "Data Engineer",
        company: "Capgemini Invent",
        details:
          `• Designed and maintained fault-tolerant ETL pipelines in Apache NiFi across multiple platforms.
           • Built Python and Ruby transformations for JSON, CSV, and text data used in analytics and reporting.
           • Added automated tests to large-scale ingestion workflows to improve data quality and reliability.`
      },
      {
        id: 3,
        year: "Sep 2017 - Apr 2019",
        position: "Data Engineer",
        company: "Hudson Data",
        details:
          `• Built batch and streaming pipelines with Apache Beam, Airflow, Spark Streaming, and PySpark.
           • Developed Python APIs on Google App Engine for credit report parsing and automated data migrations.
           • Built and tuned GBM, XGBoost, Random Forest, and GLM models with H2O; monitored performance using PSI, KS, IV, and AUC.
           • Created DOMO dashboards to track model performance.`
      },
      {
        id: 4,
        year: "Jul 2016 - Sep 2017",
        position: "DevOps Engineer",
        company: "Overcart",
        details:
          `• Automated deployment and operations for large Linux environments running on AWS.
           • Managed deployments with Ansible and Ansible Tower; configured monitoring with Kibana and reporting with Metabase.
           • Operated Auto Scaling, alarms, AWS Lambda, and API Gateway; optimized cloud costs and resource use.
           • Built data pipelines into a central warehouse for reporting.`
      },
      {
        id: 5,
        year: "Jul 2015 - Jul 2016",
        position: "Database Administrator",
        company: "S&P Global Market Intelligence",
        details:
          `• Tuned SQL queries and ran load tests to maintain database performance under heavy traffic.
           • Managed replication, backups, audit logs, and disaster recovery across environments.
           • Built an incident management tool to replace manual spreadsheet tracking and established application performance baselines.`
      }
    ],
    educationExperience: [
      {
        id: 1,
        year: "2011 - 2015",
        graduation: "Bachelor of Technology, Computer Science",
        university: "Indian Institute of Information Technology, Design and Manufacturing, Jabalpur",
        details:
          "",
      }
    ],
    courses: [],
  },
  blogs: [],
  contactInfo: {
    phoneNumbers: ["+918447082238"],
    emailAddress: ["joshi.shubham82@yahoo.com"],
    socialLinks: {
      github: "https://github.com/voltagelow",
      linkedin: "https://www.linkedin.com/in/shubham-joshi92/",
    },
    address: "Bengaluru, India",
  },
};

Mock.onGet("/api/information").reply((config) => {
  const response = database.information;
  return [200, response];
});

Mock.onGet("/api/services").reply((config) => {
  const response = database.services;
  return [200, response];
});

Mock.onGet("/api/reviews").reply((config) => {
  const response = database.reviews;
  return [200, response];
});

Mock.onGet("/api/skills").reply((config) => {
  const response = database.skills;
  return [200, response];
});

Mock.onGet("/api/portfolios").reply((config) => {
  const response = database.portfolios;
  return [200, response];
});

Mock.onGet("/api/experience").reply((config) => {
  const response = database.experience;
  return [200, response];
});

Mock.onGet("/api/blog").reply((config) => {
  const response = database.blogs;
  return [200, response];
});

Mock.onGet("/api/contactinfo").reply((config) => {
  const response = database.contactInfo;
  return [200, response];
});
