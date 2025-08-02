import { useEffect, useRef } from "react";

export function AboutSection() {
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

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-animate">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800"
                alt="Professional headshot"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
              />
            </div>
            <div>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Motivated and tech-savvy fresher with a strong interest in IT infrastructure and cybersecurity. 
                Skilled in AWS, automation, and security awareness. Eager to grow in the dynamic cloud ecosystem.
              </p>

              <div className="space-y-4">
                <div className="flex items-center">
                  <i className="fas fa-map-marker-alt text-blue-600 dark:text-blue-400 mr-4 w-5"></i>
                  <span>Dombivli, Maharashtra</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-envelope text-blue-600 dark:text-blue-400 mr-4 w-5"></i>
                  <a
                    href="mailto:gaurav9162212287@gmail.com"
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    gaurav9162212287@gmail.com
                  </a>
                </div>
                <div className="flex items-center">
                  <i className="fab fa-linkedin text-blue-600 dark:text-blue-400 mr-4 w-5"></i>
                  <a
                    href="https://www.linkedin.com/in/gauravkumar-aws"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    www.linkedin.com/in/gauravkumar-aws
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
