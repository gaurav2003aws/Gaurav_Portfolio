import { useEffect, useRef } from "react";

export function ExperienceSection() {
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

  const experiences = [
    {
      title: "AWS Cloud Practitioner Intern",
      company: "Magic Bus India Foundation",
      period: "May 2025 – Present",
      description: "Hands-on with AWS services and automation tools.",
    },
    {
      title: "Cyber Warrior Secretary",
      company: "Quick Heal Foundation",
      period: "Jul 2024 – Oct 2024",
      description: "Led security awareness events in schools/colleges.",
    },
    {
      title: "Cyber Warrior Intern",
      company: "Quick Heal Foundation",
      period: "Oct 2023 – Dec 2023",
      description: "Delivered internet safety workshops.",
    },
  ];

  return (
    <section id="experience" ref={sectionRef} className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-animate">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Experience
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-blue-600 dark:border-blue-400">
                <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-600 rounded-full border-4 border-white dark:border-slate-900"></div>
                <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <span className="text-blue-600 dark:text-blue-400 font-medium">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-2">{exp.company}</p>
                  <p className="text-slate-700 dark:text-slate-300">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
