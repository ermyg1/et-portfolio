import React from "react";
import {
  Briefcase,
  GraduationCap,
  Wrench as Tool,
} from "lucide-react";
import "./resume-print.css";

const ResumePage = () => {
  const projects = [
    {
      title: "E.T. Agent",
      technologies: "React · TypeScript · Vite",
      description:
        "Built public interactive demos that show how a revised AI plan triggers fresh human approval and how the original decision remains visible. The demos use fictional data and do not execute live actions.",
    },
    {
      title: "FYI Media Namibia",
      technologies: "WordPress · PHP",
      description:
        "Developed a custom WordPress theme, integrated a promotional video and built a campaign enquiry form.",
    },
    {
      title: "Channón Tea",
      technologies: "React · TypeScript · Vite",
      description:
        "Designed a responsive tea-brand website and built product pages to introduce the collection.",
    },
    {
      title: "Empire Mines",
      technologies: "React · TypeScript · Vite",
      description:
        "Built a responsive business website to present the company and its services.",
    },
  ];

  const education = [
    {
      degree: "BSc (Hons) Applied Computing",
      institution: "Northumbria University",
      period: "Undergraduate degree",
      focus:
        "Specialized in web development, software engineering, and data analysis. Acquired foundational knowledge for machine learning applications.",
      achievements: [
        "Developed proficiency in HTML5, CSS3, JavaScript, and various backend technologies.",
        "Completed multiple full-stack web projects.",
        "Engaged in self-study of Machine Learning and AI concepts post-graduation.",
      ],
    },
  ];

  education.push({
    degree: "Postgraduate coursework in AI and machine learning",
    institution: "Northumbria University",
    period: "Coursework, not a completed qualification",
    focus: "Coursework in model training and evaluation.",
    achievements: [],
  });

  const selfTaughtSkills = [
    {
      area: "Machine Learning & AI (Self-Taught)",
      period: "2019 - Present",
      skills: [
        "TensorFlow & Keras for Neural Networks",
        "NumPy for Data Manipulation",
        "Deep learning model development and evaluation",
        "Natural Language Processing Basics",
      ],
    },
  ];

  return (
    <div className="resume-page pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div



          className="max-w-4xl mx-auto"
        >
          {/* HEADER */}
          <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
            <h1 className="text-4xl font-bold">Ermias Tadesse</h1>

            <div className="flex flex-wrap items-center gap-4">
              <p className="text-muted-foreground">Online CV</p>
              <button type="button" className="resume-print-button p-button p-button--secondary" onClick={() => window.print()}>Print CV</button>
            </div>
          </div>

          <div className="space-y-12">
            <section aria-labelledby="cv-summary">
              <h2 id="cv-summary" className="text-2xl font-semibold mb-3">Professional Summary</h2>
              <p>London-based independent software developer. I design, build, deploy and maintain websites and prototype AI workflows with human review and clear decision records. My background includes a BSc (Hons) in Applied Computing and postgraduate coursework in AI and machine learning.</p>
              <nav aria-label="Professional links" className="mt-4 flex flex-wrap gap-4">
                <a className="underline" href="https://ermiastadesse.dev/">Portfolio</a>
                <a className="underline" href="https://www.linkedin.com/in/ermiastadesse/">LinkedIn</a>
                <a className="underline" href="https://github.com/ermyg1">GitHub</a>
              </nav>
            </section>

            <section aria-labelledby="cv-projects">
              <h2 id="cv-projects" className="text-2xl font-semibold mb-2 flex items-center gap-2">
                <Briefcase className="h-6 w-6 text-primary" aria-hidden="true" />
                Independent Projects
              </h2>
              <p className="mb-6 text-muted-foreground">Selected work from my web development and applied AI projects.</p>
              <div className="space-y-6">
                {projects.map((project) => (
                  <article key={project.title} className="resume-card p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-primary">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{project.technologies}</p>
                    <p>{project.description}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* EDUCATION */}
            <section>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-primary" />
                Education
              </h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div
                    key={index}



                    className="resume-card p-6 rounded-lg"
                  >
                    <h3 className="text-xl font-semibold text-primary">
                      {edu.degree}
                    </h3>
                    <p className="text-muted-foreground">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-muted-foreground mb-2">
                      {edu.period}
                    </p>
                    <p className="mb-4">{edu.focus}</p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      {edu.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* SELF-TAUGHT */}
            <section>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Tool className="h-6 w-6 text-primary" />
                Self-Taught Expertise & Skills
              </h2>
              <div className="space-y-6">
                {selfTaughtSkills.map((item, index) => (
                  <div
                    key={index}



                    className="resume-card p-6 rounded-lg"
                  >
                    <h3 className="text-xl font-semibold text-primary">
                      {item.area}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {item.period}
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {item.skills.map((skill, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2 text-muted-foreground"
                        >
                          <span className="w-2 h-2 bg-primary rounded-full" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePage;
