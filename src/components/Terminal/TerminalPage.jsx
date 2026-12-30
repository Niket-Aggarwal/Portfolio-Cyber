import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { sendContactForm } from "../../utility/Work";

const VIRTUAL_FS = {
  type: "dir",
  children: {
    tools: {
      type: "dir",
      children: {
        tools: {
          type: "file",
          content: [
            "[SECURITY_&_APPSEC]  Burp Suite, OWASP ZAP, Metasploit, Nessus, Wazuh SIEM",
            "[OSINT_&_RECON]      theHarvester, Shodan, Amass, Maltego, Sherlock",
            "[NETWORK_ANALYSIS]   Nmap, Wireshark, tcpdump, Netcat, Zeek",
            "[CODE_&_SYSTEMS]     Python, Bash, Linux, JavaScript / React, Docker",
          ].join("\n"),
        },
      },
    },
    projects: {
      type: "dir",
      children: {
        "project-01": {
          type: "file",
          content: [
            "Name   : SOC Alert Triage Lab",
            "Domain : SOC / Blue Team",
            "About  : Log ingestion and alert correlation lab detecting brute-force attempts and anomalous traffic.",
            "Tools  : Wazuh, ELK Stack, Sigma Rules, Python",
          ].join("\n"),
        },
        "project-02": {
          type: "file",
          content: [
            "Name   : ReconX OSINT & Network Mapper",
            "Domain : OSINT / Recon",
            "About  : Automated subdomain discovery, DNS enumeration, and port fingerprinting pipeline.",
            "Tools  : Nmap, Amass, theHarvester, Python",
          ].join("\n"),
        },
        "project-03": {
          type: "file",
          content: [
            "Name   : AppSec Audit & Header Scanner",
            "Domain : Application Security",
            "About  : OWASP Top 10 verification utility for checking security headers, CORS, and auth edge cases.",
            "Tools  : Burp Suite, OWASP ZAP, Node.js",
          ].join("\n"),
        },
      },
    },
    achievements: {
      type: "dir",
      children: {
        achievements: {
          type: "file",
          content: [
            "[CTF / LABS]     TryHackMe / HackTheBox Top Rank [Placeholder]",
            "[CERTIFICATION]  Google Cybersecurity / CompTIA Security+ [Placeholder]",
            "[PUBLICATION]    Technical Security Writeups on Medium [Placeholder]",
          ].join("\n"),
        },
      },
    },
    experience: {
      type: "dir",
      children: {
        experience: {
          type: "file",
          content: [
            "Cybersecurity Intern [Placeholder] — Example Security Corp (May 2025 - Aug 2025)",
            "Security & Web Developer [Placeholder] — Independent / Lab Projects (2024 - Present)",
          ].join("\n"),
        },
      },
    },
    education: {
      type: "dir",
      children: {
        education: {
          type: "file",
          content: [
            "University : Your University Name [Placeholder]",
            "Course     : B.Tech in Computer Science & Engineering (Cybersecurity)",
            "Duration   : 2022 - 2026",
          ].join("\n"),
        },
      },
    },
    contact: {
      type: "dir",
      children: {
        contact: {
          type: "file",
          content: [
            "Email    : niket@example.com",
            "GitHub   : https://github.com/your-username",
            "LinkedIn : https://linkedin.com/in/your-username",
            "Medium   : https://medium.com/@your-username",
            "",
            "Tip: Type 'send' to send a message directly from this terminal.",
          ].join("\n"),
        },
      },
    },
  },
};

const COMMANDS = ["ls", "cd", "cat", "whoami", "pwd", "clear", "help", "send"];

const HELP_TEXT = [
  "AVAILABLE COMMANDS:",
  "  ls             List directories and files",
  "  cd <dir>       Navigate to directory (e.g. cd projects, cd ..)",
  "  cat <name>     Show details (e.g. cat project-01, cat tools)",
  "  whoami         About Niket",
  "  pwd            Print current working directory",
  "  send           Send a contact message",
  "  clear          Clear terminal output",
  "  help           Show this help message",
].join("\n");

const CONTACT_STEPS = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "title", label: "Title" },
  { key: "description", label: "Description" },
];

function resolvePath(cwd, target = "") {
  if (!target || target === "~" || target === "/") return "/";
  const baseParts = target.startsWith("/") ? [] : cwd.split("/").filter(Boolean);
  const targetParts = target.replace(/^~\//, "").split("/").filter(Boolean);
  for (const part of targetParts) {
    if (part === ".") continue;
    if (part === "..") baseParts.pop();
    else baseParts.push(part);
  }
  return baseParts.length ? `/${baseParts.join("/")}` : "/";
}

function getNode(path) {
  if (path === "/") return VIRTUAL_FS;
  let current = VIRTUAL_FS;
  for (const part of path.split("/").filter(Boolean)) {
    if (!current.children?.[part]) return null;
    current = current.children[part];
  }
  return current;
}

function listDir(path) {
  const node = getNode(path);
  if (!node || node.type !== "dir") return null;
  return Object.entries(node.children).map(([name, child]) =>
    child.type === "dir" ? `${name}/` : name
  );
}

function formatPromptPath(cwd) {
  return cwd === "/" ? "~" : `~${cwd}`;
}

function runParsedCommand(rawInput, cwd) {
  const trimmed = rawInput.trim();
  const [cmd, ...args] = trimmed.split(/\s+/);
  const arg = args[0] ?? "";

  switch (cmd.toLowerCase()) {
    case "clear":
      return { output: "", nextCwd: cwd, clear: true };
    case "help":
      return { output: HELP_TEXT, nextCwd: cwd };
    case "pwd":
      return { output: cwd === "/" ? "/home/niket" : `/home/niket${cwd}`, nextCwd: cwd };
    case "whoami":
      return {
        output:
          "Niket Aggarwal — Cybersecurity Analyst & Security Engineer\nFocused on SOC operations, OSINT, network defense, and web AppSec.",
        nextCwd: cwd,
      };
    case "send":
      return {
        output: "Starting interactive contact message (type 'cancel' anytime to abort)...",
        nextCwd: cwd,
        startContactFlow: true,
      };
    case "ls": {
      const entries = listDir(arg ? resolvePath(cwd, arg) : cwd);
      if (!entries) {
        return { output: `ls: cannot access '${arg}': No such directory`, nextCwd: cwd, isError: true };
      }
      return { output: entries.join("\n"), nextCwd: cwd };
    }
    case "cd": {
      const nextPath = resolvePath(cwd, arg || "/");
      const node = getNode(nextPath);
      if (!node || node.type !== "dir") {
        return { output: `cd: ${arg}: No such directory`, nextCwd: cwd, isError: true };
      }
      return { output: "", nextCwd: nextPath };
    }
    case "cat": {
      if (!arg) {
        return { output: "cat: missing name operand (try: ls, then cat <name>)", nextCwd: cwd, isError: true };
      }
      const node = getNode(resolvePath(cwd, arg));
      if (!node) {
        return { output: `cat: ${arg}: No such file or directory`, nextCwd: cwd, isError: true };
      }
      if (node.type === "dir") {
        return { output: `cat: ${arg}: Is a directory`, nextCwd: cwd, isError: true };
      }
      return { output: node.content, nextCwd: cwd };
    }
    default:
      return {
        output: `command not found: ${cmd}. Type 'help' to see available commands.`,
        nextCwd: cwd,
        isError: true,
      };
  }
}

export default function TerminalPage() {
  const [cwd, setCwd] = useState("/");
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState(() => [
    { id: "init-help", promptPath: "~", command: "help", output: HELP_TEXT, isError: false },
  ]);
  const [history, setHistory] = useState(["help"]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [contactFlow, setContactFlow] = useState(null);

  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries, contactFlow]);

  const appendEntry = (entry) => {
    setEntries((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, ...entry }]);
  };

  const handleContactInput = async (rawValue) => {
    const value = rawValue.trim();
    const step = CONTACT_STEPS[contactFlow.stepIndex];

    if (value.toLowerCase() === "cancel") {
      appendEntry({ label: `${step.label}: `, command: value, output: "Cancelled.", isError: false });
      setContactFlow(null);
      setInput("");
      return;
    }
    if (!value) {
      appendEntry({ label: `${step.label}: `, command: "", output: `${step.label} cannot be empty.`, isError: true });
      setInput("");
      return;
    }

    const updatedData = { ...contactFlow.data, [step.key]: value };
    const nextIndex = contactFlow.stepIndex + 1;

    if (nextIndex < CONTACT_STEPS.length) {
      appendEntry({ label: `${step.label}: `, command: value, output: "", isError: false });
      setContactFlow({ stepIndex: nextIndex, data: updatedData, sending: false });
      setInput("");
      return;
    }

    appendEntry({ label: `${step.label}: `, command: value, output: "Transmitting message...", isError: false });
    setContactFlow({ stepIndex: nextIndex, data: updatedData, sending: true });
    setInput("");

    const res = await sendContactForm(updatedData);
    appendEntry({
      output: res.success ? res.message || "Message transmitted." : res.message || "Failed to send message.",
      isError: !res.success,
    });
    setContactFlow(null);
  };

  const handleKeyDown = (e) => {
    if (contactFlow) {
      if (e.key === "Enter" && !contactFlow.sending) {
        e.preventDefault();
        handleContactInput(input);
      }
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      const trimmed = input.trim();
      if (!trimmed) return;
      const result = runParsedCommand(trimmed, cwd);
      if (result.clear) {
        setEntries([]);
      } else {
        appendEntry({
          promptPath: formatPromptPath(cwd),
          command: trimmed,
          output: result.output,
          isError: Boolean(result.isError),
        });
      }
      setCwd(result.nextCwd);
      setHistory((prev) => [trimmed, ...prev]);
      setHistoryIndex(-1);
      setInput("");
      if (result.startContactFlow) {
        setContactFlow({ stepIndex: 0, data: {}, sending: false });
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const parts = input.split(/\s+/);
      if (parts.length <= 1) {
        const match = COMMANDS.find((c) => c.startsWith(input.toLowerCase()));
        if (match) setInput(match);
      } else {
        const [cmd, partial = ""] = parts;
        const match = (listDir(cwd) ?? []).find((entry) =>
          entry.toLowerCase().startsWith(partial.toLowerCase())
        );
        if (match) setInput(`${cmd} ${match.replace(/\/$/, "")}`);
      }
    }
  };

  const activeStep =
    contactFlow && contactFlow.stepIndex < CONTACT_STEPS.length
      ? CONTACT_STEPS[contactFlow.stepIndex]
      : null;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-4 py-8 sm:px-8">
      <div className="mb-4 flex items-center justify-between font-mono text-xs">
        <Link
          to="/"
          className="rounded border border-emerald-500/50 bg-emerald-500/15 px-3.5 py-2 text-emerald-300 transition hover:bg-emerald-500/25"
        >
          &larr; Return to Portfolio
        </Link>
        <span className="text-gray-500">/terminal</span>
      </div>

      {/* Mobile incompatibility notice */}
      <div className="flex flex-col items-start gap-4 rounded-lg border border-amber-500/35 bg-[#090b0f]/95 p-6 font-mono md:hidden">
        <div className="flex items-center gap-2 text-xs tracking-widest text-amber-400">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          DEVICE_CHECK // VIEWPORT_TOO_SMALL
        </div>
        <h1 className="text-lg font-bold text-white">
          Open on a Laptop or Tablet
        </h1>
        <p className="text-xs leading-relaxed text-gray-400">
          The interactive terminal is not compatible with mobile screens. Please
          open this page on a laptop, desktop, or tablet to use the CLI.
        </p>
      </div>

      {/* Tablet / Laptop / Desktop Terminal */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="hidden h-[78vh] min-h-[420px] w-full flex-col overflow-hidden rounded-lg border border-emerald-500/35 bg-[#090b0f]/95 shadow-[0_0_40px_rgba(16,185,129,0.08)] md:flex"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-black/50 px-5 py-3 font-mono text-xs">
          <div className="flex items-center gap-2.5 text-gray-300">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="tracking-widest">PORTFOLIO_TERMINAL</span>
          </div>
          <span className="text-[11px] tracking-widest text-emerald-400">● ONLINE</span>
        </div>

        <div
          ref={outputRef}
          className="flex-1 overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="mb-3">
              {entry.label && (
                <div>
                  <span className="text-emerald-400">{entry.label}</span>
                  <span className="text-white">{entry.command}</span>
                </div>
              )}
              {!entry.label && entry.command && (
                <div>
                  <span className="text-emerald-400">root@niket</span>
                  <span className="text-white">
                    :{entry.promptPath}$ {entry.command}
                  </span>
                </div>
              )}
              {entry.output && (
                <pre
                  className={`mt-1 whitespace-pre-wrap break-words font-mono ${entry.isError ? "text-red-400" : "text-gray-300"
                    }`}
                >
                  {entry.output}
                </pre>
              )}
            </div>
          ))}

          {!contactFlow?.sending && (
            <div className="flex items-center gap-2">
              <label htmlFor="terminal-input" className="shrink-0">
                {activeStep ? (
                  <span className="text-emerald-400">{activeStep.label}:</span>
                ) : (
                  <>
                    <span className="text-emerald-400">root@niket</span>
                    <span className="text-white">:{formatPromptPath(cwd)}$</span>
                  </>
                )}
              </label>
              <input
                id="terminal-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={activeStep ? `Enter ${activeStep.label.toLowerCase()}...` : "type a command..."}
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-white placeholder-gray-600 focus:outline-none"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
