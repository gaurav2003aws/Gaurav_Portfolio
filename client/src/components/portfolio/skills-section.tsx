import { useEffect, useRef } from "react";

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (sectionRef.current) {
      const animateElements = sectionRef.current.querySelectorAll(".section-animate");
      animateElements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    {
      icon: "fas fa-cloud",
      title: "Cloud",
      description: "AWS (EC2, S3, Lambda, Route 53, IAM)",
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      icon: "fas fa-code",
      title: "Programming",
      description: "Python, Flask, HTML, CSS, Bootstrap",
      color: "text-emerald-600 dark:text-emerald-400",
    },
    {
      icon: "fas fa-database",
      title: "Databases",
      description: "MySQL, DynamoDB",
      color: "text-purple-600 dark:text-purple-400",
    },
    {
      icon: "fas fa-tools",
      title: "Tools",
      description: "GitHub, Ubuntu, Windows, Active Directory",
      color: "text-amber-600 dark:text-amber-400",
    },
    {
      icon: "fas fa-shield-alt",
      title: "Security",
      description: "User awareness, secure app development",
      color: "text-red-600 dark:text-red-400",
    },
    {
      icon: "fas fa-users",
      title: "Soft Skills",
      description: "Leadership, Communication, Event Management",
      color: "text-indigo-600 dark:text-indigo-400",
    },
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-animate">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Skills & Technologies
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center mb-4">
                  <i className={`${skill.icon} ${skill.color} text-2xl mr-3`}></i>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {skill.title}
                  </h3>
                </div>
                <p className="text-slate-600 dark:text-slate-300">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
