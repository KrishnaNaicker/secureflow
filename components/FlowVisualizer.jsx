const baseSteps = [
  "Request Sent",
  "Intercepted",
  "Modified / Blocked",
  "Processed"
];

export default function FlowVisualizer({ mode, currentStep }) {
  const isSecure = mode === "https";

  return (
    <section className="glass-panel rounded-[1.75rem] p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Flow Visualizer</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Attack story progression</h3>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ${
            isSecure ? "bg-emerald-500/15 text-emerald-200" : "bg-rose-500/15 text-rose-200"
          }`}
        >
          {isSecure ? "Protected path" : "Attack path"}
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {baseSteps.map((label, index) => {
          const title =
            index === 2 ? (isSecure ? "Blocked by Encryption" : "Modified by Attacker") : label;
          const state =
            currentStep > index ? "complete" : currentStep === index ? "active" : "idle";

          return (
            <article
              key={label}
              className={`rounded-3xl border p-4 transition ${
                state === "complete"
                  ? "border-white/15 bg-white/10"
                  : state === "active"
                    ? isSecure
                      ? "border-emerald-400/40 bg-emerald-500/10"
                      : "border-rose-400/40 bg-rose-500/10"
                    : "border-white/10 bg-slate-950/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-200">Step {index + 1}</span>
                <span
                  className={`h-3 w-3 rounded-full ${
                    state === "active"
                      ? isSecure
                        ? "bg-emerald-300 shadow-[0_0_18px_rgba(45,212,191,0.75)]"
                        : "bg-rose-300 shadow-[0_0_18px_rgba(251,113,133,0.75)]"
                      : state === "complete"
                        ? "bg-white"
                        : "bg-slate-700"
                  }`}
                />
              </div>
              <h4 className="mt-4 text-lg font-semibold text-white">{title}</h4>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {index === 0 && "The payment leaves the browser and enters the network path."}
                {index === 1 && "An attacker watches the network traffic traveling to the server."}
                {index === 2 &&
                  (isSecure
                    ? "TLS encryption turns the payload into unreadable ciphertext."
                    : "The attacker edits the amount before forwarding the request.")}
                {index === 3 && "The server processes whichever payload finally arrives."}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
