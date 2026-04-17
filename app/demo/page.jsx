"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import AttackerPanel from "@/components/AttackerPanel";
import FlowVisualizer from "@/components/FlowVisualizer";
import ModeToggle from "@/components/ModeToggle";
import PaymentForm from "@/components/PaymentForm";
import PayloadComparison from "@/components/PayloadComparison";
import ProtocolScene from "@/components/ProtocolScene";
import SecuritySignals from "@/components/SecuritySignals";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function createLog(text, tone = "neutral") {
  return {
    id: `${Date.now()}-${Math.random()}`,
    text,
    tone
  };
}

export default function DemoPage() {
  const [mode, setMode] = useState("http");
  const [currentStep, setCurrentStep] = useState(-1);
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [resultMessage, setResultMessage] = useState("");
  const [submittedRequest, setSubmittedRequest] = useState(null);
  const [interceptedRequest, setInterceptedRequest] = useState(null);
  const [processedRequest, setProcessedRequest] = useState(null);
  const [editableAmount, setEditableAmount] = useState("100");
  const [canTamper, setCanTamper] = useState(false);
  const [tamperSuccess, setTamperSuccess] = useState(false);
  const [logs, setLogs] = useState([
    createLog("Choose HTTP or HTTPS, then send a payment to start the simulation.")
  ]);
  const flowIdRef = useRef(0);

  const resetSimulation = (nextMode = mode) => {
    flowIdRef.current += 1;
    setCurrentStep(-1);
    setIsSending(false);
    setStatusMessage("");
    setResultMessage("");
    setSubmittedRequest(null);
    setInterceptedRequest(null);
    setProcessedRequest(null);
    setEditableAmount("100");
    setCanTamper(false);
    setTamperSuccess(false);
    setLogs([
      createLog(
        nextMode === "https"
          ? "HTTPS selected. Requests will be encrypted in transit."
          : "HTTP selected. Requests will travel as readable plain text.",
        nextMode === "https" ? "secure" : "danger"
      )
    ]);
  };

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    resetSimulation(nextMode);
  };

  const appendLog = (text, tone = "neutral") => {
    setLogs((previous) => [...previous, createLog(text, tone)]);
  };

  const handleSubmit = async (request) => {
    const flowId = flowIdRef.current + 1;
    flowIdRef.current = flowId;

    setCurrentStep(0);
    setIsSending(true);
    setResultMessage("");
    setSubmittedRequest(request);
    setInterceptedRequest(null);
    setProcessedRequest(null);
    setEditableAmount(mode === "https" ? String(request.amount) : String(request.amount * 10));
    setCanTamper(false);
    setTamperSuccess(false);
    setLogs([]);

    if (mode === "https") {
      setStatusMessage("🔒 Encrypted request sent");
      appendLog(`Preparing HTTPS request for ${request.name} with amount ₹${request.amount}.`, "secure");
    } else {
      setStatusMessage("Sending request to server...");
      appendLog(`Preparing HTTP request for ${request.name} with amount ₹${request.amount}.`, "danger");
    }

    await wait(1100);

    if (flowId !== flowIdRef.current) {
      return;
    }

    setIsSending(false);
    setCurrentStep(1);

    if (mode === "https") {
      setStatusMessage("🔒 Encrypted request sent");
      appendLog("Request intercepted on the network, but only ciphertext is visible.", "secure");
      await wait(900);

      if (flowId !== flowIdRef.current) {
        return;
      }

      setCurrentStep(2);
      setStatusMessage("Encrypted Data (cannot read or modify)");
      appendLog("Tampering blocked. HTTPS prevents reading or rewriting the payload.", "secure");
      await wait(1100);

      if (flowId !== flowIdRef.current) {
        return;
      }

      setCurrentStep(3);
      setProcessedRequest(request);
      setResultMessage(`Payment of ₹${request.amount} processed securely`);
      setStatusMessage("Original encrypted request reached the server intact.");
      appendLog(`Server processed the original payment of ₹${request.amount}.`, "secure");
      return;
    }

    setInterceptedRequest(request);
    setStatusMessage("Request intercepted on the network.");
    appendLog("Attacker intercepted the plain-text HTTP payload.", "danger");
    await wait(700);

    if (flowId !== flowIdRef.current) {
      return;
    }

    setCurrentStep(2);
    setCanTamper(true);
    setStatusMessage("Attacker can now modify the amount before forwarding it.");
    appendLog("Tampering window open. Update the amount in the attacker panel.", "danger");
  };

  const handleTamper = async () => {
    if (!submittedRequest || !canTamper) {
      return;
    }

    const updatedAmount = Number(editableAmount) > 0 ? Number(editableAmount) : submittedRequest.amount;
    const tamperedRequest = {
      ...submittedRequest,
      amount: updatedAmount
    };
    const flowId = flowIdRef.current;

    setCanTamper(false);
    setTamperSuccess(true);
    setInterceptedRequest(tamperedRequest);
    setStatusMessage("⚠️ Request Modified Successfully");
    appendLog(
      `Attacker changed the amount from ₹${submittedRequest.amount} to ₹${tamperedRequest.amount}.`,
      "danger"
    );

    await wait(1000);

    if (flowId !== flowIdRef.current) {
      return;
    }

    setCurrentStep(3);
    setProcessedRequest(tamperedRequest);
    setResultMessage(`Payment of ₹${tamperedRequest.amount} processed`);
    setStatusMessage("Server accepted the modified request without detecting tampering.");
    appendLog(`Server processed the tampered payment of ₹${tamperedRequest.amount}.`, "danger");
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden px-4 py-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 network-grid opacity-25" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:border-white/20 hover:text-white"
            >
              ← Back to Landing Page
            </Link>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold text-white sm:text-4xl">
              SecureFlow: HTTP vs HTTPS Attack Demo
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300">
              Watch the same payment request travel through an insecure HTTP path and a protected
              HTTPS path. The UI simulates interception, tampering, and final processing so the
              security difference is easy to see.
            </p>
          </div>
        </div>

        <ModeToggle mode={mode} onChange={handleModeChange} />
        <FlowVisualizer mode={mode} currentStep={currentStep} />

        <section className="grid gap-6 xl:grid-cols-[1.03fr_0.97fr]">
          <PaymentForm
            mode={mode}
            isSending={isSending}
            onSubmit={handleSubmit}
            statusMessage={statusMessage}
            resultMessage={resultMessage}
          />
          <AttackerPanel
            mode={mode}
            interceptedRequest={interceptedRequest}
            editableAmount={editableAmount}
            onAmountChange={setEditableAmount}
            onTamper={handleTamper}
            canTamper={canTamper}
            tamperSuccess={tamperSuccess}
            submittedRequest={submittedRequest}
          />
        </section>

        <ProtocolScene
          mode={mode}
          currentStep={currentStep}
          submittedRequest={submittedRequest}
          interceptedRequest={interceptedRequest}
          processedRequest={processedRequest}
          tamperSuccess={tamperSuccess}
        />

        <section className="grid gap-6">
          <SecuritySignals mode={mode} />
          <PayloadComparison
            mode={mode}
            submittedRequest={submittedRequest}
            interceptedRequest={interceptedRequest}
            processedRequest={processedRequest}
            tamperSuccess={tamperSuccess}
          />
        </section>

        <section className="glass-panel rounded-[1.75rem] p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Event Logs</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Simulation trace</h2>
            </div>
            <div
              className={`rounded-2xl border px-4 py-3 text-sm ${
                mode === "https"
                  ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-200"
                  : "border-rose-400/20 bg-rose-500/10 text-rose-200"
              }`}
            >
              {mode === "https"
                ? "Secure mode: the attacker can observe traffic but not decode or rewrite it."
                : "Insecure mode: the attacker can view and modify the HTTP payload before it reaches the server."}
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            {logs.map((entry) => (
              <div
                key={entry.id}
                className={`rounded-2xl border px-4 py-3 text-sm leading-7 ${
                  entry.tone === "secure"
                    ? "border-emerald-400/15 bg-emerald-500/10 text-emerald-100"
                    : entry.tone === "danger"
                      ? "border-rose-400/15 bg-rose-500/10 text-rose-100"
                      : "border-white/10 bg-slate-950/30 text-slate-200"
                }`}
              >
                {entry.text}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
