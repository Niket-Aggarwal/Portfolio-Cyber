export default function TerminalBackground({ children }) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background font-mono text-foreground selection:bg-primary/30 selection:text-primary">
      {/* Subtle cyber grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--primary)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--primary)_6%,transparent)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      {/* Ambient terminal glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]"
      />

      {/* Scanline overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.15)_2px,rgba(0,0,0,0.15)_4px)]"
      />

      {/* App content */}
      <div className="relative z-10 min-h-screen">{children}</div>
    </div>
  );
}
