function toJson(payload) {
  if (!payload) {
    return JSON.stringify({ name: "Krishna", amount: 100 }, null, 2);
  }

  return JSON.stringify(payload, null, 2);
}

const steps = ["Request Sent", "Intercepted", "Protected / Modified", "Processed"];

export default function ProtocolScene({
  mode,
  currentStep,
  submittedRequest,
  interceptedRequest,
  processedRequest,
  tamperSuccess
}) {
  const isSecure = mode === "https";

  const networkView = isSecure
    ? "Encrypted Data (cannot read or modify)"
    : toJson(interceptedRequest || submittedRequest);

  const statusCopy =
    currentStep === -1
      ? "The scene is waiting for a new payment request."
      : currentStep === 0
        ? "The browser has created the request and started sending it."
        : currentStep === 1
          ? "The request is traveling across the network where an attacker can observe it."
          : currentStep === 2
            ? isSecure
              ? "HTTPS blocks tampering because the payload is encrypted in transit."
              : "HTTP exposes the payload, so the attacker can read and modify it."
            : isSecure
              ? "The server received the original request securely."
              : tamperSuccess
                ? "The server processed the modified request after tampering."
                : "The server processed the request that arrived from the network.";

  return (
    <section className="glass-panel rounded-[1.75rem] p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Protocol Scene</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">How the request travels</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300">
            A simple view of what the browser sends, what the network exposes, and what the server
            finally accepts.
          </p>
        </div>
        <span
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            isSecure ? "bg-emerald-500/15 text-emerald-200" : "bg-rose-500/15 text-rose-200"
          }`}
        >
          {isSecure ? "HTTPS tunnel active" : "HTTP traffic exposed"}
        </span>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {steps.map((label, index) => {
          const state =
            currentStep > index ? "complete" : currentStep === index ? "active" : "idle";

          return (
            <article
              key={label}
              className={`rounded-3xl border p-4 transition ${
                state === "active"
                  ? isSecure
                    ? "border-emerald-400/35 bg-emerald-500/10"
                    : "border-rose-400/35 bg-rose-500/10"
                  : state === "complete"
                    ? "border-white/15 bg-white/10"
                    : "border-white/10 bg-slate-950/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Step {index + 1}
                </span>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    state === "active"
                      ? isSecure
                        ? "bg-emerald-300"
                        : "bg-rose-300"
                      : state === "complete"
                        ? "bg-white"
                        : "bg-slate-700"
                  }`}
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-white">{label}</p>
            </article>
          );
        })}
      </div>

      <div
        className={`mt-5 rounded-3xl border px-4 py-3 text-sm leading-7 ${
          isSecure ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-100" : "border-rose-400/20 bg-rose-500/10 text-rose-100"
        }`}
      >
        {statusCopy}
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-3">
        <article className="rounded-3xl border border-white/10 bg-slate-950/25 p-5">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
              Browser
            </span>
            <span className="text-sm text-slate-400">Original request</span>
          </div>
          <pre className="mt-4 min-h-[150px] whitespace-pre-wrap break-words rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-[13px] leading-6 text-slate-200">
            {toJson(submittedRequest)}
          </pre>
        </article>

        <article
          className={`rounded-3xl border p-5 ${
            isSecure ? "border-emerald-400/20 bg-emerald-500/10" : "border-rose-400/20 bg-rose-500/10"
          }`}
        >
          <div className="flex items-center justify-between">
            <span
              className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                isSecure ? "bg-emerald-500/15 text-emerald-100" : "bg-rose-500/15 text-rose-100"
              }`}
            >
              {isSecure ? "Network view" : "Attacker view"}
            </span>
            <span className="text-sm text-slate-300">
              {isSecure ? "Encrypted in transit" : tamperSuccess ? "Modified in transit" : "Readable in transit"}
            </span>
          </div>
          <pre className="mt-4 min-h-[150px] whitespace-pre-wrap break-words rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-[13px] leading-6 text-slate-100">
            {networkView}
          </pre>
        </article>

        <article className="rounded-3xl border border-white/10 bg-slate-950/25 p-5">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
              Server
            </span>
            <span className="text-sm text-slate-400">Final accepted payload</span>
          </div>
          <pre className="mt-4 min-h-[150px] whitespace-pre-wrap break-words rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-[13px] leading-6 text-slate-200">
            {processedRequest ? toJson(processedRequest) : "Awaiting request"}
          </pre>
        </article>
      </div>
    </section>
  );
}
