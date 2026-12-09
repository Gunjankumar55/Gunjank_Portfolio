import { Github, Linkedin, Mail, FileText } from "lucide-react";

const socials = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/Gunjankumar55",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/gunjanch5/",
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:gunjankumarchoudhari@gmail.com",
  },
  {
    name: "Resume",
    icon: FileText,
    href: "/GunjanC.pdf",
    external: true,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-brand-dark text-brand-bg border-t-3 border-brand-dark py-8 overflow-hidden select-none">
      {/* Marquee Banner */}
      <div className="flex border-b-2 border-brand-bg/20 pb-6 mb-6">
        <div className="animate-marquee whitespace-nowrap flex gap-8 font-display font-black text-lg md:text-xl uppercase tracking-widest text-[#FBFAF7]">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="flex items-center gap-8">
              <span>Gunjankumar Choudhari</span>
              <span className="text-brand-red">✦</span>
              <span>Computer Engineer</span>
              <span className="text-brand-rose">✦</span>
              <span>AI &amp; Cloud Enthusiast</span>
              <span className="text-brand-muddy">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Links & Copyright */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-5">
        <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left">
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-bg/80">
            &copy; {year} Gunjankumar Choudhari. All rights reserved.
          </p>
          <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest text-brand-bg/45">
            Built with React, Vite &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-2">
          {socials.map(({ name, icon: Icon, href, external }) => (
            <a
              key={name}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              aria-label={name}
              title={name}
              className="flex items-center justify-center w-9 h-9 border-2 border-brand-bg/30 text-brand-bg hover:bg-brand-red hover:border-brand-red hover:text-brand-bg transition-colors duration-150"
            >
              <Icon size={16} strokeWidth={2.5} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
