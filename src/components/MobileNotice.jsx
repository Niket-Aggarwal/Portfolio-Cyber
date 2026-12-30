import { useEffect, useState } from "react";

export default function MobileNotice() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setLeaving(true), 1000);
    const hideTimer = setTimeout(() => setVisible(false), 2000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div role="status" aria-live="polite"
      className={`fixed inset-x-4 top-20 z-30 flex items-center gap-3 rounded-lg border border-white/15 bg-[#0d1117]/95 px-4 py-3 shadow-2xl backdrop-blur-md transition-all duration-400 md:hidden ${leaving ? "-translate-y-2 opacity-0" : "translate-y-0 opacity-100"
        }`}
    >
      <p className="text-xs font-medium text-gray-100">
        For a better view, open on another device
      </p>
    </div>
  );
}