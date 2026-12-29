import { useEffect, useState } from "react";
import { Terminal } from "@/components/ui/terminal";

const BOOT_LINES = [
    { type: "system", text: "BOOT SEQUENCE INITIATED" },
    { type: "input", text: "init --env=portfolio" },
    { type: "output", text: "Loading kernel & profile... [OK]" },
    { type: "output", text: "Establishing connection... [OK]" },
    { type: "output", text: "Interface ready." },
];

const BootIntro = () => {
    const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem("intro"));

    useEffect(() => {
        if (!showIntro) return;
        sessionStorage.setItem("intro", "true");
        const timer = setTimeout(() => {
            setShowIntro(false);
        }, 6300);
        return () => clearTimeout(timer);
    }, [showIntro]);

    if (!showIntro) return null;

    return (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-[#08090b] text-white font-mono animate-[fadeOut_.5s_ease_5.8s_forwards]">
            <div className="w-[88%] max-w-2xl">
                <div className="mb-8 flex items-center justify-between text-xs tracking-[3px] text-gray-500">
                    <span>PORTFOLIO SYSTEM // 001</span>
                    <span className="text-emerald-400 animate-pulse">
                        ● BOOTING
                    </span>
                </div>
                <h1 className="mb-6 text-2xl font-bold tracking-wide sm:text-3xl">
                    INITIALIZING SYSTEM
                    <span className="animate-pulse text-emerald-400">_</span>
                </h1>
                <Terminal
                    title="SYSTEM_BOOT // TTY0"
                    lines={BOOT_LINES}
                    className="w-full"
                />
                <div className="mt-8 h-[3px] w-full overflow-hidden bg-gray-800">
                    <div className="h-full w-0 animate-[progress_4.8s_ease_forwards] bg-emerald-400 shadow-[0_0_15px_#34d399]" />
                </div>
                <div className="mt-8 text-center opacity-0 animate-[reveal_.5s_ease_4.8s_forwards]">
                    <h2 className="text-3xl font-black tracking-[5px] text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.4)] sm:text-4xl">
                        ACCESS GRANTED
                    </h2>
                    <p className="mt-3 text-[10px] tracking-[4px] text-gray-500">
                        ALL SYSTEMS OPERATIONAL
                    </p>
                </div>
            </div>
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, white 3px)" }}
            />
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/5 blur-[100px]" />
            <style>{`@keyframes lineAppear {to { opacity: 1; }}
        @keyframes progress {
          to { width: 100%; }
        }

        @keyframes reveal {
          to { opacity: 1; }
        }

        @keyframes fadeOut {
          to {
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
          }
        }
      `}</style>
        </div>
    );
}

export default BootIntro;