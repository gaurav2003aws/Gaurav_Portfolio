import { useEffect, useRef } from "react";

export function EducationSection() {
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

  const education = [
    {
      degree: "Bachelor of Science in Information Technology",
      school: "Pragati College",
      period: "2022 – 2025",
      grade: "CGPA: 9.45",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      school: "GR Patil College",
      period: "2022",
      grade: "67%",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      school: "Gyan Vikas School",
      period: "2020",
      grade: "78%",
    },
  ];

  return (
    <section id="education" ref={sectionRef} className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-animate">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Education
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">{edu.school}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-600 dark:text-slate-300">{edu.period}</p>
                    <p className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      {edu.grade}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
