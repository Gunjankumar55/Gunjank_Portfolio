import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Github, User } from "lucide-react";

function StatImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      loading="lazy"
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function GithubStatsPanel({ username }) {
  const [failed, setFailed] = useState(false);
  const profileUrl = `https://github.com/${username}`;
  const base = "https://github-profile-summary-cards.vercel.app/api/cards";
  const summary = `${base}/profile-details?username=${encodeURIComponent(username)}&theme=github_dark`;
  const stats = `${base}/stats?username=${encodeURIComponent(username)}&theme=github_dark`;
  const languages = `${base}/most-commit-language?username=${encodeURIComponent(username)}&theme=github_dark`;
  const streak = `https://github-readme-streak-stats.herokuapp.com?user=${encodeURIComponent(
    username,
  )}&theme=dark&background=182125&border=182125&stroke=E0A0A1&ring=EB4E63&fire=EB4E63&currStreakLabel=E0A0A1&sideLabels=FBFAF7&dates=908571&currStreakNum=FBFAF7&sideNums=FBFAF7`;

  return (
    <div className="border-2 border-brand-dark p-2 bg-[#0d1117] neo-shadow-sm overflow-hidden hover:scale-[1.01] transition-transform duration-150">
      {failed ? (
        <div className="flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
          <Github size={32} className="text-brand-rose" />
          <p className="text-sm font-bold text-brand-bg">
            GitHub stats are unavailable right now.
          </p>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-brand-rose text-brand-dark border-2 border-brand-dark px-3 py-1.5 text-xs font-display font-extrabold uppercase tracking-wider hover:bg-brand-bg transition-colors"
          >
            View my GitHub profile
          </a>
        </div>
      ) : (
        <img
          loading="lazy"
          className="w-full h-auto"
          alt={`GitHub profile summary for ${username}`}
          src={summary}
          onError={() => setFailed(true)}
        />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        <StatImage
          src={stats}
          alt={`GitHub repository stats for ${username}`}
          className="w-full h-auto"
        />
        <StatImage
          src={languages}
          alt={`Most used programming language for ${username}`}
          className="w-full h-auto"
        />
      </div>

      <StatImage
        src={streak}
        alt={`GitHub contribution streak for ${username}`}
        className="w-full h-auto mt-2"
      />
    </div>
  );
}

// Retro Window Component
function NeoWindow({ title, icon: Icon, children, headerBg = "bg-brand-dark", textCol = "text-brand-bg", onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
      onClick={onClick}
      className="border-3 border-brand-dark bg-brand-bg neo-shadow transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(24,33,37,1)] cursor-pointer"
    >
      {/* Title Bar */}
      <div className={`flex items-center justify-between px-4 py-2 border-b-3 border-brand-dark ${headerBg} ${textCol}`}>
        <div className="flex items-center gap-2">
          {Icon && <Icon size={16} strokeWidth={2.5} />}
          <span className="font-display font-extrabold text-sm uppercase tracking-wider">{title}</span>
        </div>
        {/* Mock Window Controls */}
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full border-2 border-brand-dark bg-brand-red"></span>
          <span className="w-3 h-3 rounded-full border-2 border-brand-dark bg-brand-rose"></span>
          <span className="w-3 h-3 rounded-full border-2 border-brand-dark bg-brand-muddy"></span>
        </div>
      </div>
      {/* Content */}
      <div className="p-6">
        {children}
      </div>
    </motion.div>
  );
}

export default function AboutMe({
  githubUsername = "Gunjankumar55",
  leetcodeUsername = "gunjankumar55",
  theme = "tokyonight",
}) {
  const leetCodeBase = `https://leetcard.jacoblin.cool`;

  return (
    <section
      id="about"
      className="relative w-full min-h-screen py-24 px-4 sm:px-6 bg-brand-bg text-brand-dark border-t-3 border-brand-dark bg-grid-pattern flex items-center justify-center"
    >
      <div className="max-w-6xl w-full z-10">

        {/* Section Heading Card */}
        <div className="flex justify-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -1.5 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-brand-red text-brand-bg px-4 py-2.5 sm:px-8 sm:py-3 border-3 border-brand-dark neo-shadow sm:neo-shadow-lg"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase tracking-tight">
              About Me
            </h2>
          </motion.div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Left Column: Bio & Info */}
          <div className="space-y-8">

            {/* Bio Card */}
<NeoWindow
  title="About Me"
  icon={User}
  headerBg="bg-brand-muddy"
  textCol="text-brand-bg"
>
  <p className="text-base md:text-lg leading-relaxed font-bold text-brand-dark">
    Hello, I'm{" "}
    <span className="px-1.5 py-0.5 bg-brand-rose border-2 border-brand-dark inline-block rotate-[-1deg] text-brand-dark">
      Gunjankumar N. Choudhari
    </span>{" "}
    — a{" "}
    <span className="underline decoration-brand-red decoration-3">
      Computer Engineer
    </span>{" "}
    who loves turning ideas into working software.
  </p>

  <div className="mt-4 flex flex-wrap gap-2">
    <span className="inline-block px-2.5 py-1 bg-brand-dark text-brand-bg text-xs font-display uppercase tracking-wider rotate-[-1deg] border-2 border-brand-dark">
      Incoming System Engineer @ TCS
    </span>
    <span className="inline-block px-2.5 py-1 bg-brand-rose text-brand-dark text-xs font-display uppercase tracking-wider rotate-[1deg] border-2 border-brand-dark">
      Azure AI-900 Certified
    </span>
  </div>

  <p className="mt-4 text-base md:text-lg leading-relaxed text-brand-dark/80">
    I enjoy building practical software, exploring machine learning, GenAI and
    cloud technologies and continuously picking up new tools along the way. My
    goal is simple {" "}
    <span className="font-bold text-brand-dark">
      build things that are useful, scalable and make a real difference.
    </span>
  </p>
</NeoWindow>
{/* Education Card */}
<NeoWindow title="Education" icon={GraduationCap} headerBg="bg-brand-rose" textCol="text-brand-dark">
  <div className="font-bold text-brand-dark">
    <span className="text-xl font-display font-black uppercase block leading-snug">
      B.Tech in Computer Engineering
    </span>
    <span className="inline-block mt-1 px-2 py-0.5 bg-brand-dark text-brand-bg text-xs font-display uppercase tracking-wider rotate-[-1deg]">
      Minor: Data Science
    </span>
    <span className="text-brand-red text-lg block mt-2">
      D. Y. Patil Ramrao Adik Institute of Technology
    </span>
    <div className="mt-3 p-3 bg-brand-bg border-2 border-brand-dark neo-shadow-sm flex flex-col gap-1 text-sm md:text-base">
      <span>CGPA: 9.61 / 10</span>
      <span>September 2022 – June 2026</span>
      <span>Nerul, Navi Mumbai, Maharashtra</span>
    </div>
  </div>
</NeoWindow>

            {/* Coursework Card */}
            <NeoWindow title="Relevant Coursework" icon={BookOpen} headerBg="bg-brand-dark" textCol="text-brand-bg">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Data Structures & Algorithms",
                  "Object-Oriented Programming (Java)",
                  "Operating Systems (OS)",
                  "Database Management Systems",
                  "Computer Networks (CN)",
                  "Software Engineering",
                  "Artificial Intelligence",
                  "Intro to Machine Learning",
                   "Cloud Computing Lab (AWS)",
  "Data Science Fundamentals"
                ].map((course, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 p-2 bg-[#FBFAF7] border-2 border-brand-dark text-xs md:text-sm font-bold shadow-[2px_2px_0px_0px_rgba(24,33,37,1)] hover:bg-brand-rose transition-colors duration-100"
                  >
                    <span className="w-2.5 h-2.5 bg-brand-red border border-brand-dark shrink-0"></span>
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </NeoWindow>
          </div>

          {/* Right Column: Code/API Stats Platforms */}
          <div className="space-y-8">

            {/* GitHub Stats Panel */}
            <NeoWindow
              title="GitHub Profile Stats"
              icon={Github}
              headerBg="bg-brand-dark"
              textCol="text-brand-bg"
              onClick={() => window.open(`https://github.com/${githubUsername}`, "_blank")}
            >
              <GithubStatsPanel username={githubUsername} />
              <div className="mt-3 text-right">
                <span className="text-xs font-bold uppercase tracking-wider text-black bg-brand-rose px-2.5 py-1 border border-brand-dark">
                  Click to visit github
                </span>
              </div>
            </NeoWindow>

            {/* LeetCode Stats Panel */}
            <NeoWindow
              title="LeetCode Performance"
              icon={() => (
                <img
                  src="https://leetcode.com/static/images/LeetCode_logo_rvs.png"
                  alt="LeetCode logo"
                  className="h-4 w-4 object-contain"
                />
              )}
              headerBg="bg-brand-muddy"
              textCol="text-brand-bg"
              onClick={() => window.open(`https://leetcode.com/u/${leetcodeUsername}`, "_blank")}
            >
              <div className="border-2 border-brand-dark p-2 bg-[#182125] neo-shadow-sm overflow-hidden hover:scale-[1.01] transition-transform duration-150">
                <img
                  loading="lazy"
                  className="w-full h-auto object-cover"
                  alt={`LeetCode stats card for ${leetcodeUsername}`}
                  src={`${leetCodeBase}/${leetcodeUsername}?ext=heatmap`}
                />
              </div>
              <div className="mt-3 text-right">
                <span className="text-xs font-bold uppercase tracking-wider text-black bg-brand-rose px-2.5 py-1 border border-brand-dark">
                  Click to visit leetcode
                </span>
              </div>
            </NeoWindow>

          </div>
        </div>
      </div>
    </section>
  );
}
