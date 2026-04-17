export default function ModeToggle({ mode, onChange }) {
  const isSecure = mode === "https";

  return (
    <div className="glass-panel flex flex-col gap-4 rounded-[1.75rem] p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Connection Mode</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">
          {isSecure ? "🔒 Secure Mode (HTTPS)" : "🔓 Insecure Mode (HTTP)"}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
          Toggle between a readable HTTP request and an encrypted HTTPS request to see how the
          attack path changes in real time.
        </p>
      </div>

      <div className="flex rounded-full border border-white/10 bg-slate-950/40 p-1">
        <button
          type="button"
          onClick={() => onChange("http")}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            !isSecure
              ? "bg-rose-500 text-white shadow-lg shadow-rose-500/20"
              : "text-slate-300 hover:text-white"
          }`}
        >
          🔓 Insecure Mode (HTTP)
        </button>
        <button
          type="button"
          onClick={() => onChange("https")}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            isSecure
              ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20"
              : "text-slate-300 hover:text-white"
          }`}
        >
          🔒 Secure Mode (HTTPS)
        </button>
      </div>
    </div>
  );
}
