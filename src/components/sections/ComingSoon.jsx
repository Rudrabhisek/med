import { Construction } from "lucide-react";

export default function ComingSoon({ title, description }) {
  return (
    <div className="flex flex-col items-center justify-center h-72 animate-fade-in">
      <div className="w-14 h-14 rounded-2xl bg-[#111f35] border border-[#1e3152] flex items-center justify-center mb-4">
        <Construction size={24} className="text-slate-600" />
      </div>
      <p className="font-display font-bold text-white text-base mb-1">{title}</p>
      <p className="text-slate-500 text-sm text-center max-w-xs">
        {description || "This section is being built. It will be available in the next phase."}
      </p>
      <div className="mt-4 flex items-center gap-2 px-4 py-2 bg-[#111f35] border border-[#1e3152] rounded-full">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse2" />
        <span className="text-xs text-amber-400 font-medium">Phase 2 — In Development</span>
      </div>
    </div>
  );
}
