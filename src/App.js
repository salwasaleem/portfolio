import React, { useState } from 'react';


import { Github, Linkedin, Mail, ExternalLink, Calendar } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');

  const projects = [
    {
      title: "Personal Finance Analytics Dashboard",
      period: "Aug 2025 - Sep 2025",
      description: "Designed and developed a personal finance analytics solution using real-world style bank transaction data with Python, SQL, and Power BI.",
      skills: ["Python", "Pandas", "SQL", "Power BI", "Data Analysis"],
      highlights: [
        "Data cleaning and normalization with Python (Pandas)",
        "Exploratory analysis using Matplotlib and Seaborn",
        "Interactive Power BI dashboard with KPIs and visualizations",
        "Feature engineering for behavioral insights"
      ]
    },
    {
      title: "Real-Time Malware Detection System",
      period: "Jan 2025 - Mar 2025",
      description: "Built a real-time malware detection system using memory forensics and machine learning with Isolation Forest algorithm.",
      skills: ["Python", "Volatility 3", "Machine Learning", "Cybersecurity"],
      highlights: [
        "Memory forensics analysis with Volatility 3",
        "Automated anomaly detection pipeline",
        "Tkinter-based alert system and dashboard",
        "Threat scoring and classification system"
      ]
    },
    {
      title: "Contract Risk Analyzer",
      period: "Jun 2025 - Jul 2025",
      description: "Created an NLP-powered tool that scans contracts and T&Cs to flag risky clauses using advanced language processing.",
      skills: ["Python", "spaCy", "Streamlit", "NLP", "Regex"],
      highlights: [
        "NLP-based clause detection and analysis",
        "Interactive Streamlit web interface",
        "Pattern recognition for legal terminology",
        "Risk assessment scoring system"
      ]
    },
    {
      title: "FarmHub - Farm Management System",
      period: "Apr 2024",
      description: "Developed a responsive web application for farmers with crop tracking, smart irrigation, and e-commerce platform.",
      skills: ["HTML", "CSS", "JavaScript", "PHP", "SQL", "IoT"],
      highlights: [
        "Real-time moisture sensor integration",
        "Automated irrigation system",
        "Secure PHP-SQL backend",
        "Responsive farmer and customer dashboards"
      ]
    }
  ];

  const experience = [
    {
      role: "Python Intern",
      company: "High Court of Kerala",
      period: "Aug 2025 - Sep 2025",
      description: "Explored and fine-tuned Large Language Models (LLMs) with Hugging Face and Ollama for automation use cases.",
      skills: ["Hugging Face", "LLaMA", "Ollama", "FastAPI", "Git"],
      achievements: [
        "Fine-tuned LLMs for legal automation use cases",
        "Designed API workflows using FastAPI and Postman",
        "Implemented version control workflows with Git"
      ]
    },
    {
      role: "Software Intern",
      company: "Codefolks Technologies, Infopark Kochi",
      period: "May 2023 - Jul 2023",
      description: "Prototyped reservation and gate management modules while enhancing UI/UX and contributing to Agile team workflows.",
      skills: ["SQL", "Wireframing", "PHP", "UI/UX", "Agile", "Git"],
      achievements: [
        "Prototyped train reservation and SQL-based gate management modules for client simulation projects",
        "Worked on UI/UX improvements to enhance usability",
        "Collaborated in Agile sprint planning and demo sessions with the development team"
      ]
    }

  ];

  const skills = {
    "Programming": ["Python", "JavaScript", "PHP", "SQL"],
    "Data & Analytics": ["Pandas", "Matplotlib", "Seaborn", "Power BI", "SQLite"],
    "AI & ML": ["Hugging Face", "spaCy", "Isolation Forest", "LLaMA", "Ollama"],
    "Web Development": ["HTML", "CSS", "React", "Tailwind CSS", "FastAPI"],
    "Tools & Technologies": ["Git", "GitHub", "Streamlit", "Postman", "Volatility 3"],
    "Cybersecurity": ["Memory Forensics", "Malware Detection", "Threat Analysis"]
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-cyan-400">SS</div>
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Projects', 'Experience', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`hover:text-cyan-400 transition-colors ${
                    activeSection === item.toLowerCase() ? 'text-cyan-400' : 'text-gray-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-slate-800/50 rounded-full text-cyan-400 text-sm mb-6">
              <span className="mr-2">{">"}</span>
              Software Engineer • Python Developer • Data Analytics & AI Enthusiast
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Salwa Saleem
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl leading-relaxed">
            I build intelligent solutions that bridge data analytics, cybersecurity, and automation. 
            Passionate about transforming complex problems into elegant, data-driven applications.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="https://github.com/salwasaleem" className="flex items-center px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/salwa-saleem-3bb988258/" className="flex items-center px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
              <Linkedin className="w-5 h-5 mr-2" />
              LinkedIn
            </a>
            <a href="https://bit.ly/SalwaSaleemResume2025" className="flex items-center px-6 py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg transition-colors">
              <Mail className="w-5 h-5 mr-2" />
              Resume
            </a>
            <a href="+916238841123" className="flex items-center px-6 py-3 bg-transparent border border-slate-600 hover:border-cyan-400 rounded-lg transition-colors">
              <Mail className="w-5 h-5 mr-2" />
              Contact
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">About Me</h2>
          <div className="text-lg text-gray-300 leading-relaxed space-y-6">
            <p>
              I’m a B.Tech graduate with a strong interest in data analytics, artificial intelligence, and cybersecurity.
              Through projects and internships, I’ve worked on real-time malware detection systems, personal finance dashboards,
              and NLP-based tools that highlight my ability to apply theory in practice.

            </p>
            <p>
              I specialize in Python, SQL, and data visualization, and enjoy exploring how data and intelligent systems can address real-world challenges. 
              I’m continuously expanding my skills and aiming to build practical, data-driven applications with real impact.

            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800/50 rounded-xl p-8 hover:bg-slate-800/70 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-semibold">{project.title}</h3>
                  <ExternalLink className="w-5 h-5 text-gray-400 hover:text-cyan-400 cursor-pointer" />
                </div>
                
                <div className="flex items-center text-gray-400 text-sm mb-4">
                  <Calendar className="w-4 h-4 mr-2" />
                  {project.period}
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-cyan-400 mb-2">Key Highlights:</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      {project.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-cyan-400 mr-2">•</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-700/50 rounded-full text-xs text-cyan-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Experience</h2>
          {experience.map((exp, index) => (
            <div key={index} className="bg-slate-800/50 rounded-xl p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold">{exp.role}</h3>
                  <p className="text-cyan-400 text-lg">{exp.company}</p>
                </div>
                <div className="flex items-center text-gray-400 text-sm mt-2 md:mt-0">
                  <Calendar className="w-4 h-4 mr-2" />
                  {exp.period}
                </div>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">{exp.description}</p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-cyan-400 mb-2">Key Achievements:</h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-cyan-400 mr-2">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-700/50 rounded-full text-xs text-cyan-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Technical Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="bg-slate-800/50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-cyan-400 mb-4">{category}</h3>
                <div className="space-y-2">
                  {skillList.map((skill, index) => (
                    <div key={index} className="text-gray-300">{skill}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            I'm always interested in new opportunities and collaborations. 
            Whether you have a project in mind or just want to connect, feel free to reach out!
          </p>
          
          <div className="flex justify-center space-x-6">
            <a href="mailto:salwasaleem033@gmail.com" className="flex items-center px-8 py-4 bg-cyan-600 hover:bg-cyan-500 rounded-lg transition-colors text-lg">
              <Mail className="w-6 h-6 mr-3" />
              Send Email
            </a>
            <a href="https://www.linkedin.com/in/salwa-saleem-3bb988258/" className="flex items-center px-8 py-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-lg">
              <Linkedin className="w-6 h-6 mr-3" />
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 Salwa Saleem. Built with React & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}