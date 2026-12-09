import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Home,
  User,
  Code,
  FolderGit2,
  Briefcase,
  Mail,
  FileText,
} from "lucide-react";

const links = [
  { name: "Home", icon: Home, href: "#home" },
  { name: "About", icon: User, href: "#about" },
  { name: "Skills", icon: Code, href: "#skills" },
  { name: "Projects", icon: FolderGit2, href: "#projects" },
  { name: "Experience", icon: Briefcase, href: "#experience" },
  { name: "Contact", icon: Mail, href: "#contact" },
  { name: "Resume", icon: FileText, href: "/GunjanC.pdf", external: true },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = links
      .filter((link) => link.href.startsWith("#"))
      .map((link) => link.href.slice(1));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-50 bg-brand-bg text-brand-dark border-3 border-brand-dark neo-shadow px-3 sm:px-4 py-3 flex items-center justify-between"
      style={{ maxWidth: "min(92vw, 72rem)" }}
    >
      {/* Brand Logo - Tilted Badge */}
      <a href="#home" className="inline-block" aria-label="Go to home">
        <div className="bg-brand-dark text-brand-bg px-2 py-1 font-display font-extrabold text-lg md:text-xl uppercase tracking-wide whitespace-nowrap rotate-[-1.5deg] border-2 border-brand-dark hover:rotate-[1.5deg] transition-transform duration-150">
          GKC
        </div>
      </a>

      {/* Desktop Links */}
      <div className="hidden lg:flex items-center space-x-1.5">
        {links.map(({ name, icon: Icon, href, external }) => {
          const isActive = !external && active === href.slice(1);
          return (
            <a
              key={name}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className={`flex items-center gap-2 px-3 xl:px-4 py-2 font-display font-extrabold text-sm border-2 transition-all duration-150 ${
                external
                  ? "bg-brand-red text-brand-bg border-brand-dark hover:bg-brand-dark hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_0px_rgba(24,33,37,1)]"
                  : isActive
                    ? "bg-brand-rose border-brand-dark translate-x-[-2px] translate-y-[-2px] shadow-[3px_3px_0px_0px_rgba(24,33,37,1)]"
                    : "border-transparent hover:bg-brand-rose hover:border-brand-dark hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_0px_rgba(24,33,37,1)]"
              } active:translate-x-[1px] active:translate-y-[1px] active:shadow-none`}
            >
              <Icon size={16} strokeWidth={2.5} />
              <span>{name}</span>
            </a>
          );
        })}
      </div>

      {/* Mobile Toggle Button */}
      <button
        className="lg:hidden flex items-center justify-center p-2 border-2 border-brand-dark bg-brand-rose neo-shadow-sm active:translate-x-[1px] active:translate-y-[1px] active:shadow-none cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X size={24} strokeWidth={2.5} />
        ) : (
          <Menu size={24} strokeWidth={2.5} />
        )}
      </button>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-3 bg-brand-bg border-3 border-brand-dark neo-shadow p-4 lg:hidden flex flex-col gap-2"
          >
            {links.map(({ name, icon: Icon, href, external }) => (
              <a
                key={name}
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 font-display font-extrabold text-base border-2 border-brand-dark transition-all duration-150 ${
                  external
                    ? "bg-brand-red text-brand-bg hover:bg-brand-dark"
                    : "bg-[#FBFAF7] hover:bg-brand-red hover:text-brand-bg hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_0px_rgba(24,33,37,1)]"
                }`}
              >
                <Icon size={18} strokeWidth={2.5} />
                <span>{name}</span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
