"use client";

/**
 * Messages page: conversation list (right) + the open conversation (left).
 * - Searching filters conversations by name or message text
 * - Choosing a conversation opens it and removes the unread mark
 * - Sending adds your message to the conversation (demo: until it's connected to a server, it disappears on reload)
 * On phones: the list shows first, and choosing a conversation opens it with a back button.
 */

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Paperclip, Search, Send } from "lucide-react";
import type { ChatMessage, Conversation } from "@/lib/client-dashboard";
import ui from "./ui.module.css";
import type { Locale } from "@/lib/i18n";
import { getDashText } from "@/lib/dashboard-i18n";
import styles from "./Messenger.module.css";

function nowTime(am: string, pm: string) {
  const d = new Date();
  const h = d.getHours();
  return `${((h + 11) % 12) + 1}:${String(d.getMinutes()).padStart(2, "0")} ${h < 12 ? am : pm}`;
}

type Props = {
  conversations: Conversation[];
  /** The text before the request or project name under the person's name (e.g. "على طلب" or "على مشروع") */
  contextLabel?: string;
  locale?: Locale;
};

export default function Messenger({ conversations, contextLabel, locale = "ar" }: Props) {
  const t = getDashText(locale).messages;
  const label = contextLabel ?? t.contextLabel;
  const BackIcon = locale === "en" ? ArrowLeft : ArrowRight; // "back" points against the reading direction
  const [list, setList] = useState(conversations);
  const [activeId, setActiveId] = useState(conversations[0]?.id);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const messagesBox = useRef<HTMLDivElement>(null);

  const active = list.find((c) => c.id === activeId);
  const q = query.trim();
  const has = (text: string) => text.toLowerCase().includes(q.toLowerCase()); // not case-sensitive (for English)
  const filtered = q ? list.filter((c) => has(c.name) || c.messages.some((m) => has(m.text))) : list;

  // Scroll to the latest message when you open a conversation or send a message.
  // We scroll the messages box only: scrollIntoView would also scroll the whole page
  useEffect(() => {
    const box = messagesBox.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [activeId, active?.messages.length, mobileOpen]);

  function open(id: string) {
    setActiveId(id);
    setMobileOpen(true);
    setList((l) => l.map((c) => (c.id === id ? { ...c, unread: false } : c)));
  }

  function send(e: FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !active) return;
    const msg: ChatMessage = { id: `m${Date.now()}`, from: "me", text, time: nowTime(t.am, t.pm) };
    setList((l) => l.map((c) => (c.id === active.id ? { ...c, messages: [...c.messages, msg], lastTime: msg.time } : c)));
    setDraft("");
  }

  const last = (c: Conversation) => c.messages[c.messages.length - 1]?.text ?? "";

  return (
    <div className={`${ui.card} ${styles.box} ${mobileOpen ? styles.showThread : ""}`}>
      {/* Conversation list */}
      <aside className={styles.sidebar} aria-label={t.list}>
        <label className={styles.search}>
          <Search size={18} aria-hidden />
          <input
            type="search"
            placeholder={t.search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t.search}
          />
        </label>

        <ul className={styles.convos}>
          {filtered.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className={`${styles.convo} ${c.id === activeId ? styles.convoActive : ""}`}
                onClick={() => open(c.id)}
                aria-current={c.id === activeId ? "true" : undefined}
              >
                <span className={`${ui.avatar} ${ui.avatarSm} ${c.tone === "orange" ? ui.avatarOrange : ""}`} aria-hidden>
                  {c.initial}
                </span>
                <span className={styles.convoText}>
                  <span className={styles.convoName}>{c.name}</span>
                  <span className={styles.convoLast}>{last(c)}</span>
                </span>
                <span className={styles.convoMeta}>
                  <span>{c.lastTime}</span>
                  {c.unread && <span className={styles.unread} aria-label={t.unread} />}
                </span>
              </button>
            </li>
          ))}
          {filtered.length === 0 && <li className={styles.noResults}>{t.noResults(q)}</li>}
        </ul>
      </aside>

      {/* Open conversation */}
      {active && (
        <section className={styles.thread} aria-label={t.chatWith(active.name)}>
          <header className={styles.threadHead}>
            <button type="button" className={styles.back} onClick={() => setMobileOpen(false)} aria-label={t.back}>
              <BackIcon size={20} aria-hidden />
            </button>
            <span className={`${ui.avatar} ${ui.avatarSm} ${active.tone === "orange" ? ui.avatarOrange : ""}`} aria-hidden>
              {active.initial}
            </span>
            <div>
              <p className={styles.threadName}>{active.name}</p>
              <p className={styles.threadReq}>
                {label}: {active.requestTitle}
              </p>
            </div>
          </header>

          <div ref={messagesBox} className={styles.messages} role="log" aria-live="polite" data-lenis-prevent>
            {active.messages.map((m) => (
              <div key={m.id} className={`${styles.msg} ${m.from === "me" ? styles.mine : styles.theirs}`}>
                <p className={styles.bubble}>{m.text}</p>
                <span className={styles.time}>{m.time}</span>
              </div>
            ))}
          </div>

          <form className={styles.composer} onSubmit={send}>
            <button type="button" className={styles.attach} aria-label={t.attach} title={t.attach}>
              <Paperclip size={20} aria-hidden />
            </button>
            <input
              className={styles.input}
              placeholder={t.placeholder}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label={t.inputLabel}
            />
            <button type="submit" className={styles.send} aria-label={t.send} disabled={!draft.trim()}>
              <Send size={20} aria-hidden />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
