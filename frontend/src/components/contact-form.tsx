"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Send } from "lucide-react";
import { useEffectiveMotion } from "@/components/motion";
import { useMaterialization } from "@/components/motion/materialization";
import { departments, routes } from "@/lib/routes";
import { PortraitScan } from "@/components/motion/portrait-scan";
import { SignalField, SignalInterlude } from "@/components/motion/signal-interlude";

type State = "ready" | "sending" | "accepted" | "error";

const cues = [.08, .41, 1.43, 1.7, 1.84, 1.98, 2.12, 2.26] as const;

export function ContactForm({ portrait, channels }: { portrait: ReactNode; channels: ReactNode }) {
  const [state, setState] = useState<State>("ready");
  const [message, setMessage] = useState("");
  const [opening, setOpening] = useState(false);
  const [armed, setArmed] = useState(false);
  const reduced = useEffectiveMotion();
  const { stage, skip, playing } = useMaterialization(cues, armed);
  const [confirmed, setConfirmed] = useState(false);
  const request = useRef<AbortController | null>(null);
  const terminal = useRef<HTMLHeadingElement>(null);
  const closeOpening = useCallback(() => { setOpening(false); setArmed(true); }, []);
  const skipOpening = useCallback(() => {
    skip();
    setOpening(false);
    requestAnimationFrame(() => terminal.current?.focus({ preventScroll: true }));
  }, [skip]);
  const closeSuccess = useCallback(() => {
    setConfirmed(false);
    requestAnimationFrame(() => terminal.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    if (!reduced && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !document.hidden) setOpening(true);
    else setOpening(false);
  }, [reduced]);
  useEffect(() => () => request.current?.abort(), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.current) return;
    const form = event.currentTarget;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort("timeout"), 16000);
    request.current = controller;
    setState("sending");
    setMessage("Transmitting…");
    try {
      const response = await fetch(routes.contactApi, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))), signal: controller.signal,
      });
      const result = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        setState("error");
        setMessage(result.error || "The message could not be accepted. Try again or use LinkedIn.");
        return;
      }
      form.reset();
      setState("accepted");
      setMessage("Message accepted for processing.");
      setConfirmed(true);
    } catch {
      if (!controller.signal.aborted || controller.signal.reason === "timeout") {
        setState("error");
        setMessage("The connection did not complete. Retry or reach out through LinkedIn.");
      }
    } finally {
      clearTimeout(timeout);
      request.current = null;
    }
  }

  return <>
    {playing && <button type="button" className="cin-reveal-skip" onClick={skipOpening}>Skip reveal</button>}
    <div className="cin-terminal" data-transmission={state} data-stage={opening ? 0 : stage}
      data-materializing={opening || playing} inert={opening || confirmed}>
      <SignalField />
      {stage >= 3 && stage < 7 && <span className="cin-cross-discharge" aria-hidden="true" />}
      <section className="cin-comms-identity" aria-labelledby="comms-operator">
        <figure className="cin-comms-portrait cin-brackets">
          {portrait}
          <PortraitScan enabled={!opening && stage >= 1} />
        </figure>
        {channels}
      </section>
      <form className="cin-contact-form" method="post" onSubmit={submit} aria-busy={state === "sending"} inert={stage < 8 && !opening}>
        <h2 data-cue={4} ref={terminal} tabIndex={-1}>Initiate Transmission</h2>
        <div className="cin-form-row" data-cue={5}>
          <label>Sender Name<input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Email Address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        </div>
        <label data-cue={6}>Subject<input name="subject" required maxLength={160} /></label>
        <label data-cue={7}>Message<textarea name="message" rows={4} required maxLength={5000} /></label>
        <label className="honeypot" aria-hidden="true">Leave this field empty<input name="companyWebsite" tabIndex={-1} autoComplete="off" /></label>
        <button data-cue={8} type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Transmitting…" : state === "error" ? "Retry transmission" : "Transmit message"}<Send size={16} aria-hidden="true" />
        </button>
        <p className="cin-transmission-status" role="status">{message}</p>
        <noscript><p>The contact form requires JavaScript. Use a communication channel on this page.</p></noscript>
      </form>
    </div>
    {opening && <SignalInterlude title="COMMS ACCESS" variant="radio" onDone={closeOpening} onSkip={skipOpening} next={departments[0]} />}
    {confirmed && <SignalInterlude title="TRANSMISSION SUCCEEDED" variant="success" onDone={closeSuccess} />}
  </>;
}
