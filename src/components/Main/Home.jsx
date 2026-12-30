import { Link } from "react-router-dom";

const FOCUS_AREAS = [
  { label: "SOC", value: "Security Monitoring & Threat Detection" },
  { label: "VAPT", value: "Vulnerability Assessment & Penetration Testing" },
  { label: "ANALYSIS", value: "Threat Investigation & Risk Analysis" },
  { label: "SECURITY", value: "Security Assessment & Defense" }
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Home() {
  return (
    <section id="home" className="flex min-h-[calc(100vh-4rem)] flex-col justify-center py-8 sm:py-12">
      <p className="font-mono text-xs text-gray-400 sm:text-sm">
        <span className="text-emerald-400">root@niket</span>
        <span className="text-white">:~$ whoami</span>
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
        Niket Aggarwal
      </h1>
      <p className="mt-2 font-mono text-sm text-emerald-400 sm:text-lg">
        Cybersecurity Analyst · Security Engineer
      </p>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
        I work to identify security risks, investigate potential threats and strengthen digital environments.
        Passionate about cybersecurity, problem-solving and building practical solutions that improve security,
        reduce risk and protect systems against evolving threats
      </p>
      <div className="mt-8 flex flex-wrap gap-4 font-mono text-xs uppercase tracking-wider">
        <button type="button" onClick={() => scrollToSection("projects")}
          className="cursor-pointer rounded border border-emerald-500/60 bg-emerald-500/15 px-5 py-2.5 text-emerald-300 transition hover:bg-emerald-500/25"
        >
          &gt; ls projects
        </button>
        <Link to="/terminal"
          className="cursor-pointer rounded border border-white/15 bg-white/5 px-5 py-2.5 text-gray-300 transition hover:border-emerald-500/40 hover:text-white"
        >
          launch terminal
        </Link>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
        {FOCUS_AREAS.map((item) => (
          <div key={item.label}
            className="border-l-2 border-emerald-500/35 pl-3 font-mono sm:rounded sm:border sm:border-white/10 sm:bg-[#090b0f]/80 sm:px-4 sm:py-3"
          >
            <div className="text-[10px] tracking-widest text-emerald-400/80">
              [{item.label}]
            </div>
            <div className="mt-1 text-xs text-gray-200">{item.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}