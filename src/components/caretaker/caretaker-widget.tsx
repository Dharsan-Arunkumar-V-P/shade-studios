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
        <linearGradient id="caretaker-cloak" x1="12" y1="8" x2="58" y2="77" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fffdf7" />
          <stop offset=".68" stopColor="#ead8b0" />
          <stop offset="1" stopColor="#b79bdc" />
        </linearGradient>
        <radialGradient id="caretaker-aura">
          <stop stopColor="#a57bff" stopOpacity=".68" />
          <stop offset="1" stopColor="#a57bff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="36" cy="45" rx="34" ry="35" fill="url(#caretaker-aura)" />
      <path
        className="caretaker-mark__cloak"
        d="M36 5c-14.4 0-24 11.4-24 27v18c-4.6 6.3-7.1 12.8-6.7 19.3 4.1 2.5 8.2 1.1 12.1-2.1 4.4 5.2 9.2 6.4 14.6 2.7 4.8 4.1 10.1 3.5 15.3-1.7 5 3.3 9.8 3.4 14.2.2.4-6.1-2-12.4-6.5-18.7V32C60 16.2 50.4 5 36 5Z"
        fill="url(#caretaker-cloak)"
      />
      <path d="M17 36c0-12.3 7.6-21.2 19-21.2S55 23.7 55 36v7.2c-5.1 6.5-12.1 9.8-19 9.8s-13.9-3.3-19-9.8V36Z" fill="#15111d" />
      <g className="caretaker-mark__eyes" fill="#f7dda0">
        <ellipse cx="28.5" cy="38.5" rx="2.2" ry="4" />
        <ellipse cx="43.5" cy="38.5" rx="2.2" ry="4" />
      </g>
      <path d="M36 55c-2.8 5.3-2.8 8.7 0 10.1 2.8-1.4 2.8-4.8 0-10.1Z" fill="#a987e6" opacity=".9" />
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
