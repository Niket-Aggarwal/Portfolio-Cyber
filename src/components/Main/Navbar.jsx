import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "home", target: "home" },
  { label: "tools", target: "tools" },
  { label: "projects", target: "projects" },
  { label: "achievements", target: "achievements" },
  { label: "experience", target: "experience" },
  { label: "contact", target: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      if (currentScrollPos < 10) {
        setVisible(true);
      } else {
        setVisible(prevScrollPos > currentScrollPos);
      }
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMenu = () => setOpen(false);

  const handleNavigate = (target) => {
    closeMenu();
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050608]/95 shadow-lg shadow-black/40 backdrop-blur-2xl transition-transform duration-300 ease-in-out ${visible || open ? "translate-y-0" : "-translate-y-full"}`}>
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 font-mono sm:px-8">
          <button type="button" onClick={() => handleNavigate("home")}
            className="group flex cursor-pointer items-center gap-2.5 text-sm sm:text-base focus:outline-none"
          >
            <span className="font-semibold tracking-widest text-white transition-colors duration-300 group-hover:text-emerald-400">
              Niket
            </span>
            <span className="text-gray-600">/</span>
            <span className="text-emerald-400/90">Aggarwal</span>
          </button>
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <button key={link.target} type="button" onClick={() => handleNavigate(link.target)}
                className="relative cursor-pointer py-2 text-sm font-medium whitespace-nowrap text-gray-300 transition-all duration-300 ease-out after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-emerald-400 after:transition-all after:duration-300 hover:text-white hover:after:w-2/3"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <button type="button" onClick={() => setOpen((prev) => !prev)} aria-expanded={open}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-200 transition-all duration-300 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-400 active:scale-95 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
        <div
          className={`fixed inset-x-0 top-16 border-b border-white/10 bg-[#050608]/95 backdrop-blur-2xl transition-all duration-300 ease-in-out lg:hidden ${open
            ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"}`}
        >
          <nav className="flex max-h-[calc(100vh-4rem)] flex-col space-y-1.5 overflow-y-auto px-5 py-5 font-mono">
            {NAV_LINKS.map((link) => (
              <button key={link.target} type="button" onClick={() => handleNavigate(link.target)}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-left text-base font-medium text-gray-300 transition-all duration-300 hover:bg-emerald-500/10 hover:text-emerald-400 active:scale-[0.99]"
              >
                <span>{link.label}</span>
                <span className="text-xs text-emerald-400/60">&gt;</span>
              </button>
            ))}
          </nav>
        </div>
      </header>
      {open && (
        <div onClick={closeMenu} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden" aria-hidden="true" />
      )}
    </>
  );
}