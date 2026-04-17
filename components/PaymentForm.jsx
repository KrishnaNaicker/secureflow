"use client";

import { useState } from "react";

export default function PaymentForm({
  mode,
  isSending,
  onSubmit,
  statusMessage,
  resultMessage
}) {
  const [name, setName] = useState("Krishna");
  const [amount, setAmount] = useState("100");
  const isSecure = mode === "https";

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !amount.trim()) {
      return;
    }

    onSubmit({
      name: name.trim(),
      amount: Number(amount)
    });
  };

  return (
    <section className="glass-panel story-card rounded-[2rem] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-slate-400">User Website</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Payment Form</h2>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
            isSecure ? "bg-emerald-500/15 text-emerald-200" : "bg-rose-500/15 text-rose-200"
          }`}
        >
          {isSecure ? "HTTPS Enabled" : "HTTP Only"}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Name</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-white/25"
            placeholder="Enter your name"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Amount</span>
          <input
            type="number"
            min="1"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-white/25"
            placeholder="Enter payment amount"
          />
        </label>

        <button
          type="submit"
          disabled={isSending}
          className={`inline-flex w-full items-center justify-center gap-3 rounded-2xl px-5 py-3 text-base font-semibold transition ${
            isSecure
              ? "bg-emerald-400 text-slate-950 hover:-translate-y-0.5 hover:bg-emerald-300"
              : "bg-rose-500 text-white hover:-translate-y-0.5 hover:bg-rose-400"
          } ${isSending ? "cursor-not-allowed opacity-70" : ""}`}
        >
          {isSending ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Sending request to server...
            </>
          ) : (
            "Send Payment"
          )}
        </button>
      </form>

      <div className="mt-6 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-950/30 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Browser Status</p>
          <p className="mt-3 text-sm leading-7 text-slate-200">
            {statusMessage ||
              "Submit the form to send a payment through the simulated network flow."}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-950/30 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Server Result</p>
          <p className="mt-3 text-sm leading-7 text-slate-200">
            {resultMessage || "No payment processed yet."}
          </p>
        </div>
      </div>
    </section>
  );
}
