const items = [
  {
    title: "Confidentiality",
    insecureState: "Broken",
    secureState: "Protected",
    insecureText: "Anyone on the path can read the payment request in plain text.",
    secureText: "The payment data is encrypted before it crosses the network."
  },
  {
    title: "Integrity",
    insecureState: "At Risk",
    secureState: "Verified",
    insecureText: "The attacker can rewrite the amount before the server receives it.",
    secureText: "Tampering in transit is blocked by cryptographic protection."
  },
  {
    title: "Authenticity",
    insecureState: "Weak",
    secureState: "Trusted",
    insecureText: "The user has no strong proof that the connection is genuinely protected.",
    secureText: "HTTPS gives the browser a trusted secure-connection context."
  }
];

export default function SecuritySignals({ mode }) {
  const isSecure = mode === "https";

  return (
    <section className="glass-panel rounded-[1.75rem] p-5">
      <div className="flex flex-col gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Security Signals</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">What changes with HTTPS</h3>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
            A quick summary of the protections HTTPS adds compared with plain HTTP.
          </p>
        </div>
        <span
          className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
            isSecure ? "bg-emerald-500/15 text-emerald-200" : "bg-rose-500/15 text-rose-200"
          }`}
        >
          {isSecure ? "Secure guarantees on" : "Guarantees missing"}
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.title}
            className={`rounded-3xl border p-5 ${
              isSecure ? "border-emerald-400/20 bg-emerald-500/10" : "border-rose-400/20 bg-rose-500/10"
            }`}
          >
            <div className="flex flex-col gap-3">
              <h4 className="text-lg font-semibold text-white">{item.title}</h4>
              <span
                className={`w-fit rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                  isSecure ? "bg-emerald-500/15 text-emerald-100" : "bg-rose-500/15 text-rose-100"
                }`}
              >
                {isSecure ? item.secureState : item.insecureState}
              </span>
            </div>
            <p className="mt-4 text-sm leading-8 text-slate-200">
              {isSecure ? item.secureText : item.insecureText}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
