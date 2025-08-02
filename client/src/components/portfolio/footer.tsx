import { useTheme } from "@/components/theme-provider";

export function Footer() {
  const { toggleTheme, theme } = useTheme();

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-slate-300">&copy; 2025 Gaurav Kumar. All rights reserved.</p>
          </div>

          <div className="flex items-center space-x-6">
            <a
              href="https://www.linkedin.com/in/gauravkumar-aws"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-blue-400 transition-colors duration-300"
            >
              <i className="fab fa-linkedin text-xl"></i>
            </a>
            <a
              href="https://github.com/gaurav2003aws"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-slate-100 transition-colors duration-300"
            >
              <i className="fab fa-github text-xl"></i>
            </a>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors duration-300"
            >
              {theme === "light" ? "🌙" : "🌞"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
