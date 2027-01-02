const PROJECTS = [
  {
    id: "01",
    name: "Home SOC Lab - Splunk SIEM",
    domain: "SOC / Security Monitoring",
    about:
      "Built a centralized home SOC lab using Splunk Enterprise and Universal Forwarder across two Ubuntu machines. Configured log forwarding, indexing and monitoring of system and authentication logs",
    tools: ["Splunk Enterprise", "Splunk Universal Forwarder", "Ubuntu", "VirtualBox"],
    links: {
      github: null,
      medium: "https://medium.com/@21.xiia.niketaggarwal/setting-up-home-soc-lab-splunk-5a1afeec9829?sharedUserId=21.xiia.niketaggarwal"
    }
  },
  {
    id: "02",
    name: "SSH Brute-Force Detection & Incident Response",
    domain: "SOC / Threat Detection",
    about:
      "Simulated SSH brute-force activity in an isolated lab and investigated failed authentication events using Splunk SIEM. Identified unauthorized SSH key persistence, blocked the attack source, removed the unauthorized key and configured an alert for repeated failed logins",
    tools: ["Splunk SIEM", "Hydra", "Nmap", "SSH", "Linux", "UFW Firewall"],
    links: {
      github: null,
      medium: "https://medium.com/@21.xiia.niketaggarwal/from-ssh-brute-force-to-backdoor-removal-detecting-and-responding-to-an-attack-using-splunk-siem-5d94314cdaaa?sharedUserId=21.xiia.niketaggarwal"
    }
  },
  {
    id: "03",
    name: "Phishing & Malicious Macro Investigation",
    domain: "SOC / Incident Investigation",
    about:
      "Simulated a phishing scenario using a malicious office-document macro in an isolated virtual lab. Investigated document modification and deletion, identified indicators of compromise, analysed Windows logs and network traffic and documented the incident from a SOC analyst perspective",
    tools: ["Splunk Enterprise", "Wireshark", "Kali Linux", "Windows", "LibreOffice Basic"],
    links: {
      github: null,
      medium: "https://medium.com/@21.xiia.niketaggarwal/performing-phishing-attack-and-search-for-ioc-2063b2dd051c?sharedUserId=21.xiia.niketaggarwal",
    }
  },
  {
    id: "04",
    name: "Digital Forensics - Deleted File Recovery Using FTK Imager & Autopsy",
    domain: "Digital Forensics",
    about:
      "Performed a hands on digital forensic investigation in a controlled lab environment to recover deleted confidential files from a USB pendrive. Used FTK Imager to create a forensic disk image in E01 format and Autopsy to analyse the acquired evidence, identify deleted files, examine file system information and extract recoverable data",
    tools: ["FTK Imager", "Autopsy", "E01 Forensic Image"],
    links: {
      github: null,
      medium: "https://medium.com/@21.xiia.niketaggarwal/recovering-deleted-files-1551d274753c?sharedUserId=21.xiia.niketaggarwal"
    }
  },
  {
    id: "05",
    name: "Ransomware Impact Simulation",
    domain: "VAPT / Security Assessment",
    about:
      "Conducted a controlled ransomware impact simulation against an outdated Windows 7 virtual machine. Explored vulnerability assessment and exploitation concepts, observed file-encryption impact and evaluated the importance of security patching and reliable offline backups",
    tools: ["Kali Linux", "Nmap", "Metasploit Framework", "Windows 7"],
    links: {
      github: null,
      medium: "https://medium.com/@21.xiia.niketaggarwal/ransomware-attack-simulation-74e588cf3a7f?sharedUserId=21.xiia.niketaggarwal",
    }
  },
  {
    id: "06",
    name: "DVWA Web Application Security Testing",
    domain: "VAPT / Web Application Security",
    about:
      "Performed hands-on security testing against the intentionally vulnerable DVWA application. Explored Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF) and insecure file upload vulnerabilities using Burp Suite in a controlled lab",
    tools: ["Burp Suite", "DVWA", "Kali Linux", "Metasploitable 2", "OWASP Top 10"],
    links: {
      github: null,
      medium: "https://medium.com/@21.xiia.niketaggarwal/working-with-metasploitable2-e15f32d72c81?sharedUserId=21.xiia.niketaggarwal",
    }
  }
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-10 sm:py-11">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3 sm:mb-6">
        <div>
          <p className="font-mono text-xs text-emerald-400">
            root@niket:~$ <span className="text-white">ls -l projects</span>
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Projects
          </h2>
        </div>
        <span className="font-mono text-xs text-gray-500">
          {PROJECTS.length} MODULES
        </span>
      </div>
      <div className="grid gap-7 md:grid-cols-3 md:gap-5">
        {PROJECTS.map((project) => (
          <article key={project.id}
            className="flex flex-col justify-between border-b border-white/10 pb-6 last:border-b-0 md:rounded md:border md:border-white/10 md:bg-[#090b0f]/90 md:p-5 md:transition md:hover:border-emerald-500/45"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-gray-500">PRJ_{project.id}</span>
                <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
                  {project.domain}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {project.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
                {project.about}
              </p>
            </div>
            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span key={tool}
                    className="rounded border border-white/10 bg-black/50 px-2 py-0.5 font-mono text-[10px] text-gray-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 border-t border-white/10 pt-3 font-mono text-xs">
                {project.links.github && (
                  <a href={project.links.github} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
                    GitHub ↗
                  </a>
                )}
                {project.links.medium && (
                  <a href={project.links.medium} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-white">
                    Medium ↗
                  </a>
                )}
                {project.links.live && (
                  <a href={project.links.live} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-white">
                    Live ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}