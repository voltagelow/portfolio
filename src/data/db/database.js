import Mock from "../mock";

const database = {
  information: {
    name: "Shubham Joshi",
    aboutContent:
      "I build scalable applications and data platforms for financial services. My experience spans cloud infrastructure, backend engineering, big data, and delivery. I currently work at ANZ as a Full Stack Engineer.",
    phone: "",
    nationality: "Indian",
    language: "English, Hindi",
    email: "joshi.shubham82@yahoo.com",
    address: "Bangalore, India",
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
    {
      title: "Python",
      value: 90,
    },
    {
      title: "Java",
      value: 80,
    },
    {
      title: "PySpark",
      value: 70,
    },
    {
      title: "Java Spring Boot",
      value: 80,
    },
    {
      title: "React",
      value: 60,
    },
    {
      title: "SQL",
      value: 70,
    },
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
        year: "2021 - Present",
        position: "Full Stack Engineer",
        company: "ANZ Company",
        details:
          `• Collaborated with the product and business team to understand requirements and business specifications about application, analytics and risk
           • Built Backend/Hadoop component for internal payment application.
           • CI/CD pipelines using Bamboo.
           • Used Kubernetes for deploying frontend/backend to openshift and helm charts for
             packaging.
           • Used pyspark for writing complex batch processing jobs and oozie coordinators for
             orchestration.
           • SAMl and ADFS integration for SSO and authentication.`
      },
      {
        id: 2,
        year: "2019 - 2021",
        position: "Data Engineer at Capgemini Invent",
        company: "Client: SessionM - a customer engagement and loyalty platform",
        details:
          `• Developed ETL pipelines for massive data transformation using Apache NIFI
           • Developed highly scalable API on AWS lambda leveraging Dynamo DB, Athena
           • Built schedulers to pull incremental data from various clients into our platform
           • Python script to generate reports, analysis`
      },
      {
        id: 3,
        year: "2017 - 2019",
        position: "Data/Machine learning Engineer",
        company: "Hudson Data",
        details:
          `<strong>Data Engineering
          • Developed ETL pipeline for both streaming and batch processing using Apache BEAM, Airflow, Spark-Streaming, PySpark
          • Developed and hosted APIs for credit report parsing on Google's App Engine.
          • Created, scheduled, monitored data migration workflows using Apache Airflow
          <strong>Machine Learning
          • Feature Selection -> Used a variety of techniques such as forward selection, Genetic Algorithm, variable importance from a model on H2O AI
          • Building Models -> Build Decision trees,GBM, GLM, Random Forest, XG Boost, using python API for H2O and H2O Flow
          • Model Tuning -> Using Grid Search in GBM to tune
          • Model Monitoring -> Various techniques like PSI, KS, IV, AUC to check model &
          population stability
          • Visualization -> Used DOMO for creating various reports and model monitoring`,
      },
      {id: 4,
        year: "2016 - 2017",
        position: "DevOps Engineer ",
        company: "Overcart",
        details:
          `
          • Develop scripts to automate deployment, administration, and monitoring of this large scale Linux environment
          • Ansible playbook for code deployment and Tower for managing inventory/resources
          • Setup company-wide used reporting module on Metabase and Nginx/Application log visualization on Kibana
          • Setting up auto scaling groups , alarms and alerts, AWS Lambda and APIGateway for micro services
          • Significant Cost and Resource Optimization
          • Datapipelines for migrating data from various sources to datawarehouse for reporting
          • Developed various Reports/Dashboards on top it for different departments
          `


      }
    ],
    educationExperience: [
      {
        id: 1,
        year: "2011 - 2015",
        graduation: "Bachelors in technology, Computer Science",
        university: "IIIT JABALPUR",
        details:
          "CGPA : 7.8",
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
    address: "Bangalore, India",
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
