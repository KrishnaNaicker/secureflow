import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 network-grid opacity-30" />
      <section className="relative">
        <div className="mx-auto flex min-h-screen max-w-7xl items-center px-6 py-16 sm:px-10 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                <span className="text-rose-300">🔓 HTTP exposed</span>
                <span className="text-slate-500">/</span>
                <span className="text-emerald-300">🔒 HTTPS protected</span>
              </div>

              <div className="space-y-5">
                <p className="max-w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm uppercase tracking-[0.22em] text-slate-300">
                  SecureFlow: Visualizing Web Security
                </p>
                <h1 className="max-w-3xl font-display text-5xl font-semibold leading-tight text-white sm:text-6xl">
                  See how attackers exploit HTTP and how HTTPS protects you.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">
                  A clean, animated demo that walks through request interception, tampering,
                  encryption, and final payment processing without any real hacking.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/demo"
                  className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 text-base font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-emerald-100"
                >
                  Start Demo
                </Link>
                <a
                  href="#story"
                  className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/25"
                >
                  Explore the Story
                </a>
              </div>
            </div>

            <div className="glass-panel story-card relative overflow-hidden rounded-[2rem] p-6">
              <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <div className="grid gap-4">
                <div className="rounded-3xl border border-rose-400/20 bg-rose-500/10 p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">Insecure HTTP</h2>
                    <span className="rounded-full bg-rose-500/15 px-3 py-1 text-sm text-rose-200">
                      Plain text
                    </span>
                  </div>
                  <p className="text-sm leading-7 text-slate-300">
                    Attackers can inspect data in transit, edit values, and trick the server
                    into accepting a manipulated payment request.
                  </p>
                </div>

                <div className="rounded-3xl border border-emerald-400/20 bg-emerald-500/10 p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">Secure HTTPS</h2>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm text-emerald-200">
                      Encrypted
                    </span>
                  </div>
                  <p className="text-sm leading-7 text-slate-300">
                    Encryption hides the payload from the network, so the attacker cannot read
                    or tamper with the amount before the request reaches the server.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="relative mx-auto max-w-7xl px-6 pb-16 sm:px-10 lg:px-12 lg:pb-24">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Explore The Story</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">The attack path in three steps</h2>
        </div>

        <section className="glass-panel story-card grid gap-6 rounded-[2rem] p-6 md:grid-cols-3">
          {[
            {
              title: "1. Send",
              text: "A customer submits a payment request from the browser."
            },
            {
              title: "2. Intercept",
              text: "On HTTP, a malicious actor can read the request while it travels."
            },
            {
              title: "3. Compare",
              text: "Run the same request over HTTPS to see how encryption blocks the attack."
            }
          ].map((item) => (
            <article key={item.title} className="rounded-3xl border border-white/10 bg-slate-950/30 p-5">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
