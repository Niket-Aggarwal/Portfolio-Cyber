export default function Background({ children }) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#050608] text-white selection:bg-emerald-500/30 selection:text-emerald-300">
      <div aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.04)_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div aria-hidden="true"
        className="pointer-events-none fixed left-1/3 top-0 h-[420px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[130px]"
      />
      <div aria-hidden="true"
        className="pointer-events-none fixed bottom-0 right-1/4 h-[360px] w-[520px] translate-y-1/2 rounded-full bg-purple-500/10 blur-[130px]"
      />
      <div aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.18)_2px,rgba(0,0,0,0.18)_4px)]"
      />
      <div aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div style={{ animation: "terminalScan 8s ease-in-out infinite" }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent"
        />
      </div>
      <div className="relative z-10 min-h-screen">{children}</div>
    </div>
  );
}