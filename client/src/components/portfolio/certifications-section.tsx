import { useEffect, useRef } from "react";

export function CertificationsSection() {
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

  const certifications = [
    {
      icon: "fab fa-aws",
      title: "AWS Cloud Practitioner",
      issuer: "Issued Jul 2025",
      color: "border-blue-600",
      iconColor: "text-orange-500",
    },
    {
      icon: "fas fa-cogs",
      title: "Implementing DevOps with AWS",
      issuer: "Infosys Springboard",
      color: "border-emerald-600",
      iconColor: "text-emerald-600",
    },
    {
      icon: "fas fa-robot",
      title: "Career Essentials in Generative AI",
      issuer: "Microsoft + LinkedIn",
      color: "border-purple-600",
      iconColor: "text-purple-600",
    },
    {
      icon: "fas fa-server",
      title: "Career Essentials in System Administration",
      issuer: "Microsoft + LinkedIn",
      color: "border-indigo-600",
      iconColor: "text-indigo-600",
    },
  ];

  return (
    <section id="certifications" ref={sectionRef} className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-animate">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Certifications
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className={`flex items-center p-6 bg-slate-50 dark:bg-slate-800 rounded-lg border-l-4 ${cert.color}`}
              >
                <div className="flex-shrink-0 mr-4">
                  <i className={`${cert.icon} text-3xl ${cert.iconColor}`}></i>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
