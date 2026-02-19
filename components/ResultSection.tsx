interface ResultSectionProps {
  title: string;
  icon: string;
  content: string | string[];
  accentColor?: string;
}

export default function ResultSection({
  title,
  icon,
  content,
  accentColor = "indigo",
}: ResultSectionProps) {
  const borderColor = {
    indigo: "border-indigo-500/40",
    amber: "border-amber-500/40",
    red: "border-red-500/40",
    green: "border-green-500/40",
    purple: "border-purple-500/40",
  }[accentColor] ?? "border-indigo-500/40";

  const iconBg = {
    indigo: "bg-indigo-500/10 text-indigo-400",
    amber: "bg-amber-500/10 text-amber-400",
    red: "bg-red-500/10 text-red-400",
    green: "bg-green-500/10 text-green-400",
    purple: "bg-purple-500/10 text-purple-400",
  }[accentColor] ?? "bg-indigo-500/10 text-indigo-400";

  return (
    <section
      className={`rounded-xl border ${borderColor} bg-slate-800/50 p-5 space-y-3`}
    >
      <div className="flex items-center gap-3">
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg text-lg ${iconBg}`}>
          {icon}
        </span>
        <h2 className="text-base font-semibold text-slate-100">{title}</h2>
      </div>

      {Array.isArray(content) ? (
        <ul className="space-y-2 pl-1">
          {content.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
              <span className="mt-1 flex-shrink-0 text-slate-500">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
          {content}
        </p>
      )}
    </section>
  );
}
