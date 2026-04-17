function toJson(value) {
  if (!value) {
    return "No payload yet";
  }

  return JSON.stringify(value, null, 2);
}

export default function PayloadComparison({
  mode,
  submittedRequest,
  interceptedRequest,
  processedRequest,
  tamperSuccess
}) {
  const isSecure = mode === "https";

  return (
    <section className="glass-panel rounded-[1.75rem] p-5">
      <div className="flex flex-col gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Payload Comparison</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Same request, three viewpoints</h3>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
            Compare what the user intended to send, what the network exposes, and what the server
            finally processes.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <article className="rounded-3xl border border-white/10 bg-slate-950/25 p-5">
          <h4 className="text-lg font-semibold text-white">Original Request</h4>
          <p className="mt-1 text-sm text-slate-400">What the user meant to send</p>
          <pre className="mt-4 min-h-[180px] whitespace-pre-wrap break-words rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-[13px] leading-6 text-slate-200">
            {toJson(submittedRequest)}
          </pre>
        </article>

        <article
          className={`rounded-3xl border p-5 ${
            isSecure ? "border-emerald-400/20 bg-emerald-500/10" : "border-rose-400/20 bg-rose-500/10"
          }`}
        >
          <h4 className="text-lg font-semibold text-white">{isSecure ? "Network View" : "Attacker View"}</h4>
          <p className="mt-1 text-sm text-slate-400">
            {isSecure ? "What is visible on the wire" : "What can be read in transit"}
          </p>
          <pre className="mt-4 min-h-[180px] whitespace-pre-wrap break-words rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-[13px] leading-6 text-slate-100">
            {isSecure
              ? "Encrypted Data (cannot read or modify)"
              : toJson(interceptedRequest || submittedRequest)}
          </pre>
        </article>

        <article className="rounded-3xl border border-white/10 bg-slate-950/25 p-5">
          <h4 className="text-lg font-semibold text-white">Server Received</h4>
          <p className="mt-1 text-sm text-slate-400">
            {tamperSuccess && !isSecure ? "Payload after tampering" : "Final accepted payload"}
          </p>
          <pre className="mt-4 min-h-[180px] whitespace-pre-wrap break-words rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-[13px] leading-6 text-slate-200">
            {toJson(processedRequest)}
          </pre>
        </article>
      </div>
    </section>
  );
}
