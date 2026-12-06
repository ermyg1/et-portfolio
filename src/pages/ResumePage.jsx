import React from "react";
import {
  Briefcase,
  GraduationCap,
  Wrench as Tool,
} from "lucide-react";

const ResumePage = () => {
  const experience = [
    {
      title: "Independent Web Development Projects",
      company: "Unpaid work for friends and their businesses",
      period: "2019 - Present",
      description:
        "Designed, built, deployed and maintained websites on an unpaid basis to develop practical software engineering skills.",
    },
    {
      title: "Machine Learning & Web Projects",
      company: "Personal and coursework projects",
      period: "2019 - Present",
      description:
        "Built personal web projects and explored machine learning through coursework and prototypes.",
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
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div



          className="max-w-4xl mx-auto"
        >
          {/* HEADER */}
          <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
            <h1 className="text-4xl font-bold">Professional Resume</h1>

            <p className="text-muted-foreground">Online CV</p>
          </div>

          <div className="space-y-12">
            {/* EXPERIENCE */}
            <section>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Briefcase className="h-6 w-6 text-primary" />
                Professional Experience
              </h2>
              <div className="space-y-6">
                {experience.map((job, index) => (
                  <div
                    key={index}



                    className="resume-card p-6 rounded-lg"
                  >
                    <h3 className="text-xl font-semibold text-primary">
                      {job.title}
                    </h3>
                    <p className="text-muted-foreground">{job.company}</p>
                    <p className="text-sm text-muted-foreground mb-2">
                      {job.period}
                    </p>
                    <p>{job.description}</p>
                  </div>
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
