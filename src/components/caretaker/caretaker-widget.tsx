"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Send, X } from "lucide-react";
import { getCaretakerReply, CARETAKER_ANNOUNCEMENT, type CaretakerProject } from "@/lib/caretaker-intelligence";

type CaretakerWidgetProps = {
  open: boolean;
  onToggle: () => void;
  projects: CaretakerProject[];
};

type Message = {
  id: number;
  sender: "caretaker" | "visitor";
  text: string;
  links?: { label: string; href: string }[];
};

const starterPrompts = [
  "What's special about The Caretaker?",
  "What does Shade do?",
  "Where can I hear the music?",
  "What is Shade Studios?",
  "What's coming soon?",
];

const INVITE_DELAY_MS = 17_000;
const INVITE_SESSION_KEY = "caretaker-invite-shown";

function CaretakerMark() {
  return (
    <svg className="caretaker-mark" viewBox="0 0 72 84" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="caretaker-mask" x1="20" y1="8" x2="52" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fffdf8" />
          <stop offset=".6" stopColor="#ece1cb" />
          <stop offset="1" stopColor="#c9b7e6" />
        </linearGradient>
        <linearGradient id="caretaker-cloak" x1="16" y1="40" x2="58" y2="82" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1c1630" />
          <stop offset=".6" stopColor="#120e20" />
          <stop offset="1" stopColor="#0a0813" />
        </linearGradient>
        <radialGradient id="caretaker-aura">
          <stop stopColor="#a57bff" stopOpacity=".46" />
          <stop offset="1" stopColor="#a57bff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className="caretaker-mark__aura" cx="36" cy="46" rx="34" ry="35" fill="url(#caretaker-aura)" />
      <path
        className="caretaker-mark__cloak"
        d="M22 36c-8 8-11 22-8 38l6-5 4 7 6-6 6 8 7-8 6 6 4-7 6 5c3-16 0-30-8-38Z"
        fill="url(#caretaker-cloak)"
        stroke="#9b7be0"
        strokeOpacity=".55"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path className="caretaker-mark__horn" d="M25 21c-7-6-12-13-13-19 8 4 15 10 19 17Z" fill="url(#caretaker-mask)" stroke="#c9b7e6" strokeWidth=".8" />
      <path className="caretaker-mark__horn" d="M47 21c7-6 12-13 13-19-8 4-15 10-19 17Z" fill="url(#caretaker-mask)" stroke="#c9b7e6" strokeWidth=".8" />
      <path
        className="caretaker-mark__mask"
        d="M36 9c-11.6 0-18 8.4-18 18.6C18 38.4 25.8 46 36 46s18-7.6 18-18.4C54 17.4 47.6 9 36 9Z"
        fill="url(#caretaker-mask)"
      />
      <g className="caretaker-mark__eyes">
        <ellipse cx="28.6" cy="29" rx="3.4" ry="6.6" fill="#0b0913" />
        <ellipse cx="43.4" cy="29" rx="3.4" ry="6.6" fill="#0b0913" />
        <ellipse cx="28.6" cy="29.6" rx="1.5" ry="3.1" fill="#d9c6ff" />
        <ellipse cx="43.4" cy="29.6" rx="1.5" ry="3.1" fill="#d9c6ff" />
      </g>
      <path d="M36 57c-2.6 5-2.6 8.4 0 9.8 2.6-1.4 2.6-4.8 0-9.8Z" fill="#b79bdc" opacity=".85" />
    </svg>
  );
}

export function CaretakerWidget({ open, onToggle, projects }: CaretakerWidgetProps) {
  const [draft, setDraft] = useState("");
  const [inviteVisible, setInviteVisible] = useState(false);
  const [inviteDismissed, setInviteDismissed] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      sender: "caretaker",
      text: CARETAKER_ANNOUNCEMENT.intro,
    },
  ]);
  const messageId = useRef(1);
  const messagesEnd = useRef<HTMLDivElement>(null);

  const dismissInvite = useCallback(() => {
    setInviteDismissed(true);
    setInviteVisible(false);
    try {
      window.sessionStorage.setItem(INVITE_SESSION_KEY, "1");
    } catch {
      // storage unavailable — still hide for this render
    }
  }, []);

  const handleToggle = useCallback(() => {
    if (!open) setInviteVisible(false);
    onToggle();
  }, [open, onToggle]);

  const acceptInvite = useCallback(() => {
    dismissInvite();
    handleToggle();
  }, [dismissInvite, handleToggle]);

  // Timed proactive invitation — shows once per browsing session, after ~15–20s.
  // Skipped while the panel is open, after dismissal, or when reduced motion is preferred.
  useEffect(() => {
    if (open || inviteDismissed) return;
    let alreadyShown = false;
    try {
      alreadyShown = window.sessionStorage.getItem(INVITE_SESSION_KEY) === "1";
    } catch {
      alreadyShown = false;
    }
    if (alreadyShown) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const timer = window.setTimeout(() => {
      setInviteVisible(true);
      try {
        window.sessionStorage.setItem(INVITE_SESSION_KEY, "1");
      } catch {
        // storage unavailable — still shown once for this render cycle
      }
    }, INVITE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [open, inviteDismissed]);

  function sendMessage(text: string) {
    const question = text.trim();
    if (!question) return;
    const reply = getCaretakerReply(question, projects);
    const id = messageId.current;
    messageId.current += 2;
    const visitorMessage: Message = { id, sender: "visitor", text: question };
    const caretakerMessage: Message = { id: id + 1, sender: "caretaker", text: reply.text, links: reply.links };
    setMessages((current) => [
      ...current,
      visitorMessage,
      caretakerMessage,
    ].slice(-13));
    setDraft("");
    window.requestAnimationFrame(() => messagesEnd.current?.scrollIntoView({ block: "end" }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(draft);
  }

  return (
    <aside className={`caretaker-widget${open ? " is-open" : ""}`} aria-label="The Caretaker">
      {open ? (
        <section className="caretaker-panel" id="caretaker-panel" aria-label="Conversation with The Caretaker">
          <header className="caretaker-panel__header">
            <div className="caretaker-panel__identity">
              <span className="caretaker-panel__avatar"><CaretakerMark /></span>
              <span><strong>The Caretaker</strong><small>YOUR GUIDE AROUND SHADE STUDIOS</small></span>
            </div>
            <button className="caretaker-panel__close" type="button" aria-label="Close The Caretaker" onClick={handleToggle}><X size={18} /></button>
          </header>
          <p className="caretaker-panel__announcement">{CARETAKER_ANNOUNCEMENT.heading}</p>
          <div className="caretaker-chat" aria-live="polite" aria-relevant="additions text">
            {messages.map((message) => (
              <article className={`caretaker-message caretaker-message--${message.sender}`} key={message.id}>
                <p>{message.text}</p>
                {message.links?.length ? (
                  <div className="caretaker-message__links">
                    {message.links.map((link) => (
                      <Link href={link.href} key={`${message.id}-${link.href}`} onClick={handleToggle}>
                        {link.label}<ArrowUpRight aria-hidden="true" size={13} />
                      </Link>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
            <div ref={messagesEnd} />
          </div>
          {messages.length === 1 ? (
            <div className="caretaker-prompts" aria-label="Suggested questions">
              {starterPrompts.map((prompt) => <button type="button" key={prompt} onClick={() => sendMessage(prompt)}>{prompt}</button>)}
            </div>
          ) : null}
          <form className="caretaker-input" onSubmit={handleSubmit}>
            <label className="visually-hidden" htmlFor="caretaker-question">Ask The Caretaker</label>
            <input
              id="caretaker-question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={300}
              placeholder="Ask me where to find…"
              autoComplete="off"
            />
            <button type="submit" aria-label="Send question" disabled={!draft.trim()}><Send size={16} /></button>
          </form>
          <p className="caretaker-panel__note">A local guide, not an AI chat service.</p>
        </section>
      ) : null}
      {!open && inviteVisible && !inviteDismissed ? (
        <button className="caretaker-invite" type="button" onClick={acceptInvite} aria-label="Open The Caretaker">
          <CaretakerMark />
          <span>Hey, check me out.</span>
          <span
            className="caretaker-invite__close"
            role="button"
            tabIndex={-1}
            aria-label="Dismiss invitation"
            onClick={(event) => {
              event.stopPropagation();
              dismissInvite();
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                event.stopPropagation();
                dismissInvite();
              }
            }}
          >
            <X size={13} aria-hidden="true" />
          </span>
        </button>
      ) : null}
      <button
        className="caretaker-trigger"
        type="button"
        aria-label={open ? "Close The Caretaker" : "Meet The Caretaker"}
        aria-expanded={open}
        aria-controls="caretaker-panel"
        onClick={handleToggle}
      >
        <CaretakerMark />
        <span className="caretaker-trigger__label">{open ? "CLOSE GUIDE" : "THE CARETAKER"}</span>
      </button>
    </aside>
  );
}
