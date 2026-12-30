import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Blackkpanda from "../../assests/Certificate/Blackpanda.png";

const ACHIEVEMENTS = [
  {
    tag: "RANKING",
    title: "Top 2% - TryHackMe",
    issuer: "TryHackMe",
    detail:
      "Achieved a position within the top 2% of TryHackMe users through hands-on cybersecurity challenges, practical labs and continuous learning",
    year: "2026",
    hasCertificate: false,
    certificate: null,
    link: "https://tryhackme.com/p/NiketAggarwal",
    linkLabel: "Profile ↗",
  },
  {
    tag: "CTF COMPETITION",
    title: "Top 60 - BlackPanda CTF",
    issuer: "BlackPanda",
    detail:
      "Secured a Top 60 position in a Capture The Flag competition, demonstrating practical cybersecurity knowledge, technical problem-solving and hands-on security skills",
    year: "2026",
    hasCertificate: true,
    certificate: Blackkpanda,
    link: null,
    linkLabel: null,
  },
  {
    tag: "CERTIFICATION",
    title: "Pre Security",
    issuer: "TryHackMe",
    detail:
      "Completed the Pre Security learning path, covering cybersecurity fundamentals, networking, web technologies and foundational security concepts",
    year: "2025",
    hasCertificate: false,
    certificate: null,
    link: "https://tryhackme.com/certificate/THM-75PY5Q0SG5",
    linkLabel: "Verify ↗",
  },
  {
    tag: "CERTIFICATION",
    title: "Cyber Security 101",
    issuer: "TryHackMe",
    detail:
      "Completed the Cyber Security 101 learning path, developing foundational knowledge of security principles, threat analysis, defensive security and offensive security",
    year: "2025",
    hasCertificate: null,
    certificate: null,
    link: "https://tryhackme.com/certificate/THM-75PY5Q0SG5",
    linkLabel: "Verify ↗",
  },
];

function CertificateModal({ item, onClose }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!item) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8">
      <div onClick={onClose} className="fixed inset-0 bg-black/85 backdrop-blur-md" aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-label={`Certificate: ${item.title}`}
        className="relative z-10 flex w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-emerald-500/40 bg-[#090b0f] shadow-[0_0_40px_rgba(16,185,129,0.12)]"
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-black/60 px-4 py-3 font-mono text-xs">
          <div className="flex items-center gap-2 text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="tracking-widest">CERTIFICATE_VIEWER // VERIFIED</span>
          </div>
          <button type="button" onClick={onClose} aria-label="Close certificate"
            className="cursor-pointer rounded border border-white/15 bg-white/5 px-2.5 py-1 text-gray-300 transition hover:border-emerald-500/50 hover:text-white"
          >
            [ESC]
          </button>
        </div>
        <div className="flex max-h-[78vh] items-center justify-center overflow-auto p-5 sm:p-8">
          {item.certificate ? (
            <img src={item.certificate} alt={`${item.title} Certificate`}
              className="max-h-[70vh] w-auto max-w-full rounded border border-white/10 object-contain"
            />
          ) : (
            <div className="w-full rounded border border-emerald-500/30 bg-black/60 p-6 text-center font-mono sm:p-10">
              <p className="text-[11px] tracking-[0.25em] text-emerald-400">
                [{item.tag}] · {item.year}
              </p>
              <h3 className="mt-3 text-lg font-bold text-white sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-2 text-xs text-gray-400">
                Issued by: <span className="text-gray-200">{item.issuer}</span>
              </p>
              <p className="mt-5 text-[11px] text-gray-500">
                [Placeholder: import your certificate image and set{" "}
                <span className="text-emerald-400">certificate: yourImg</span> in
                Achievements.jsx]
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function Achievements() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="achievements" className="scroll-mt-20 py-10 sm:py-11">
      <div className="mb-5 border-b border-white/10 pb-3 sm:mb-6">
        <p className="font-mono text-xs text-emerald-400">
          root@niket:~$ <span className="text-white">cat achievements</span>
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Achievements &amp; Certs
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3 md:gap-4">
        {ACHIEVEMENTS.map((item) => (
          <div key={item.title}
            className="flex flex-col justify-between border-l-2 border-emerald-500/35 pl-4 md:rounded md:border md:border-white/10 md:bg-[#090b0f]/90 md:p-5 md:transition md:hover:border-emerald-500/40"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-emerald-400">[{item.tag}]</span>
                <span className="text-gray-500">{item.year}</span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
                {item.detail}
              </p>
            </div>
            {(item.hasCertificate || item.link) && (
              <div className="mt-4 flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
                {item.hasCertificate && (
                  <button type="button" onClick={() => setSelectedCert(item)}
                    className="cursor-pointer rounded border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-emerald-300 transition hover:bg-emerald-500/20"
                  >
                    &gt; View Certificate
                  </button>
                )}
                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer"
                    className="rounded border border-white/15 bg-white/5 px-3 py-1.5 text-gray-300 transition hover:border-emerald-500/40 hover:text-white"
                  >
                    {item.linkLabel || "Link ↗"}
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      {selectedCert && (
        <CertificateModal item={selectedCert} onClose={() => setSelectedCert(null)} />
      )}
    </section>
  );
}