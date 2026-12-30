const TOOL_GROUPS = [
  {
    group: "SOC_&_THREAT_DETECTION",
    description: "Security monitoring, threat detection and incident investigation.",
    items: [
      "Splunk SIEM",
      "Security Monitoring",
      "Log Analysis",
      "Incident Detection",
      "Incident Response",
      "Threat Analysis",
      "MITRE ATT&CK"
    ]
  },
  {
    group: "VAPT_&_WEB_SECURITY",
    description: "Vulnerability discovery, penetration testing and web application security.",
    items: [
      "Nmap",
      "Nessus",
      "Burp Suite",
      "Metasploit Framework",
      "SQLmap",
      "DirBuster",
      "Hydra",
      "OWASP Top 10"
    ]
  },
  {
    group: "NETWORK_&_RECONNAISSANCE",
    description: "Network fundamentals, service discovery and traffic analysis.",
    items: [
      "TCP/IP",
      "DNS",
      "HTTP/HTTPS",
      "OSI Model",
      "Port Scanning",
      "Network Traffic Analysis"
    ]
  },
  {
    group: "PROGRAMMING_&_SCRIPTING",
    description: "Scripting for security tasks and automation.",
    items: [
      "Python", "bash"
    ]
  }
];

export default function Tools() {
  return (
    <section id="tools" className="scroll-mt-20 py-10 sm:py-11">
      <div className="mb-5 border-b border-white/10 pb-3 sm:mb-6">
        <p className="font-mono text-xs text-emerald-400">
          root@niket:~$ <span className="text-white">ls tools</span>
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          TECHNICAL ARSENAL
        </h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {TOOL_GROUPS.map((group) => (
          <div key={group.group}
            className="border-b border-white/10 pb-5 last:border-b-0 sm:rounded sm:border sm:border-white/10 sm:bg-[#090b0f]/90 sm:p-5 sm:transition sm:hover:border-emerald-500/40"
          >
            <h3 className="font-mono text-xs tracking-widest text-emerald-400">
              :: {group.group}
            </h3>
            <ul className="mt-4 space-y-2 font-mono text-xs text-gray-300">
              {group.items.map((tool) => (
                <li key={tool} className="flex items-center gap-2">
                  <span className="text-emerald-400/70">&gt;</span>
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}