const CURRENT_STATUS = {
  state: "Active",
  doing:
    "Continuously building hands-on cybersecurity skills through CTF, SOC labs, threat detection, incident investigation, vulnerability assessment and web application security testing",
  focus:
    "Open to Cybersecurity Oppourtunity, SOC Analyst L1, Junior Security Analyst & VAPT Opportunities",
};

const EXPERIENCE = [
  {
    role: "Independent Cybersecurity Practitioner",
    org: "Self-Directed Labs & Hands-on Projects",
    period: "2026 - Present",
    summary:
      "Building practical cybersecurity experience through self-directed virtual labs and security simulations. Hands-on experience with SOC monitoring using Splunk SIEM, SSH brute-force detection, incident investigation, phishing analysis, ransomware impact simulations, vulnerability assessment and web application security testing",
  }
];

const EDUCATION = {
  university: "Delhi University",
  course: "B.Sc. (Hons) in Computer Science",
  period: "2025 - present",
  details: "Coursework: Data Structures, Problem Solving, Web Development, Data Science"
};

export default function ExperienceStatus() {
  return (
    <section id="status" className="scroll-mt-20 py-10 sm:py-11">
      <div className="mb-5 border-b border-white/10 pb-3 sm:mb-6">
        <p className="font-mono text-xs text-emerald-400">
          root@niket:~$ <span className="text-white">systemctl status niket</span>
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Experience &amp; Status
        </h2>
      </div>
      <div className="mb-8 border-l-2 border-emerald-400 bg-emerald-500/[0.04] py-3 pr-2 pl-4 font-mono sm:rounded sm:border sm:border-emerald-500/40 sm:bg-[#090b0f]/95 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-2 rounded border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            {CURRENT_STATUS.state.toUpperCase()}
          </span>
          <span className="text-[11px] tracking-widest text-gray-500">
            CURRENTLY_RUNNING
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-gray-100">
          {CURRENT_STATUS.doing}
        </p>
        <p className="mt-2.5 text-xs text-emerald-400">
          &gt; {CURRENT_STATUS.focus}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 sm:space-y-4 lg:col-span-2">
          {EXPERIENCE.map((exp) => (
            <div key={exp.role}
              className="border-b border-white/10 pb-5 last:border-b-0 sm:rounded sm:border sm:border-white/10 sm:bg-[#090b0f]/90 sm:p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-white">{exp.role}</h3>
                <span className="font-mono text-xs text-emerald-400">
                  {exp.period}
                </span>
              </div>
              <p className="mt-0.5 font-mono text-xs text-gray-400">{exp.org}</p>
              <p className="mt-3 text-xs leading-relaxed text-gray-300 sm:text-sm">
                {exp.summary}
              </p>
            </div>
          ))}
        </div>
        <div className="border-l-2 border-white/15 pl-4 sm:rounded sm:border sm:border-white/10 sm:bg-[#090b0f]/90 sm:p-5">
          <p className="font-mono text-[11px] tracking-widest text-emerald-400">
            :: EDUCATION
          </p>
          <h3 className="mt-3 text-base font-semibold text-white">
            {EDUCATION.course}
          </h3>
          <p className="mt-1 font-mono text-xs text-gray-400">
            {EDUCATION.university}
          </p>
          <p className="mt-1 font-mono text-xs text-emerald-400/80">
            {EDUCATION.period}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-gray-400">
            {EDUCATION.details}
          </p>
        </div>
      </div>
    </section>
  );
}