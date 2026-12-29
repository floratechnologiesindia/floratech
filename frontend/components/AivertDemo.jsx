'use client';

import { useEffect, useRef, useState } from 'react';

const TYPING_MS = 1100;

/**
 * A scripted chat that visitors play from the customer's side.
 * `conversations` are the AiVert features whose example chat starts with a customer.
 */
export default function AivertDemo({ conversations }) {
  const [chosen, setChosen] = useState(null);
  const [shown, setShown] = useState(0);
  const logRef = useRef(null);

  const chat = chosen === null ? [] : conversations[chosen].chat;
  const next = chat[shown];
  const done = chosen !== null && !next;
  const typing = Boolean(next) && next.from !== 'customer';

  // Lines from the business and the system arrive by themselves; customer lines wait for a tap.
  useEffect(() => {
    if (!typing) return undefined;
    const timer = setTimeout(() => setShown((n) => n + 1), next.from === 'note' ? 600 : TYPING_MS);
    return () => clearTimeout(timer);
  }, [typing, next]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [shown, chosen, typing]);

  function ask(index) {
    setChosen(index);
    setShown(1);
  }

  const replies = [];
  if (chosen === null || done) {
    conversations.forEach((c, i) => {
      if (i !== chosen) replies.push({ text: c.chat[0].text, onClick: () => ask(i) });
    });
  } else if (!typing) {
    replies.push({ text: next.text, onClick: () => setShown((n) => n + 1) });
  }

  return (
    <div className="phone phone-chat">
      <p className="phone-bar">
        <span className="phone-avatar" aria-hidden="true">
          S
        </span>
        <span>
          Sample shop
          <small>Example conversation</small>
        </span>
      </p>
      {/* Focusable so that the chat can be scrolled from a keyboard. */}
      <div className="phone-log" ref={logRef} role="log" aria-label="Example conversation" tabIndex={0}>
        <p className="bubble bubble-them">Hello! Ask us something, the way your customers would.</p>
        {chat.slice(0, shown).map((line) => (
          <p
            key={`${chosen}-${line.text}`}
            className={`bubble bubble-${{ customer: 'me', team: 'them', note: 'note' }[line.from]}`}
          >
            {line.from === 'customer' && <span className="visually-hidden">You: </span>}
            {line.text}
          </p>
        ))}
        {typing && next.from === 'team' && (
          <p className="bubble bubble-them bubble-typing">
            <span className="visually-hidden">Typing</span>
            <i />
            <i />
            <i />
          </p>
        )}
        {done && (
          <p className="bubble bubble-summary">
            <b>{conversations[chosen].title}.</b> {conversations[chosen].text}
          </p>
        )}
      </div>
      <div className="phone-replies">
        <p>{(typing && 'The shop is replying') || (done ? 'Try another' : 'Tap to send')}</p>
        {replies.map((r) => (
          <button key={r.text} type="button" onClick={r.onClick}>
            {r.text}
          </button>
        ))}
      </div>
    </div>
  );
}
