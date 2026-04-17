function formatPayload(payload) {
  return JSON.stringify(payload, null, 2);
}

export default function AttackerPanel({
  mode,
  interceptedRequest,
  editableAmount,
  onAmountChange,
  onTamper,
  canTamper,
  tamperSuccess,
  submittedRequest
}) {
  const isSecure = mode === "https";

  return (
    <section className="terminal-panel story-card rounded-[2rem] border border-cyber/10 p-6 text-cyber">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-cyber/70">Attacker Panel</p>
          <h2 className="mt-2 text-2xl font-semibold text-cyber">Network Interception Console</h2>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
            isSecure ? "bg-emerald-500/10 text-emerald-200" : "bg-rose-500/15 text-rose-200"
          }`}
        >
          {isSecure ? "Access denied" : "Live tampering"}
        </span>
      </div>

      <div className="mt-6 rounded-3xl border border-cyber/15 bg-black/30 p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-cyber/60">Captured Traffic</p>
        <pre className="mt-4 min-h-[180px] overflow-x-auto rounded-2xl border border-cyber/10 bg-black/35 p-4 text-sm leading-7 text-cyber/90">
          {isSecure
            ? "Encrypted Data (cannot read or modify)"
            : interceptedRequest
              ? formatPayload(interceptedRequest)
              : `{\n  "name": "Krishna",\n  "amount": 100\n}`}
        </pre>
      </div>

      <div className="mt-5 rounded-3xl border border-cyber/15 bg-black/30 p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-cyber/60">Tampering Controls</p>
        <div className="mt-4 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm text-cyber/80">Modify amount</span>
            <input
              type="number"
              min="1"
              value={editableAmount}
              onChange={(event) => onAmountChange(event.target.value)}
              disabled={isSecure || !canTamper}
              className="w-full rounded-2xl border border-cyber/15 bg-black/40 px-4 py-3 text-cyber outline-none transition disabled:cursor-not-allowed disabled:opacity-50"
            />
          </label>

          <button
            type="button"
            onClick={onTamper}
            disabled={isSecure || !canTamper}
            className={`inline-flex w-full items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition ${
              isSecure
                ? "cursor-not-allowed bg-white/5 text-cyber/40"
                : canTamper
                  ? "bg-cyber text-slate-950 hover:-translate-y-0.5 hover:bg-emerald-300"
                  : "cursor-not-allowed bg-cyber/25 text-cyber/55"
            }`}
          >
            Tamper Request
          </button>

          <p
            className={`rounded-2xl border px-4 py-3 text-sm leading-7 ${
              isSecure
                ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-200"
                : tamperSuccess
                  ? "border-rose-400/20 bg-rose-500/10 text-rose-200"
                  : "border-cyber/15 bg-black/40 text-cyber/80"
            }`}
          >
            {isSecure
              ? "HTTPS hides the payload, so the attacker cannot inspect or alter the request."
              : tamperSuccess
                ? "⚠️ Request Modified Successfully"
                : canTamper
                  ? "Plain-text HTTP traffic is exposed. Change the amount and forward the request."
                  : submittedRequest
                    ? "Request detected. The panel is waiting for the tampering window to open."
                    : "Submit a payment from the user panel to begin the attack simulation."}
          </p>
        </div>
      </div>
    </section>
  );
}
