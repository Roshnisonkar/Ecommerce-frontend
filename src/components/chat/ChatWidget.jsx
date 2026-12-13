'use client';

import { useEffect, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import { cx } from '@/lib/format';
import { sendChatMessage } from '@/services/chat';
import { extractErrorMessage } from '@/services/api';
import RobotAvatar from './RobotAvatar';

const GREETING = "Hi, I'm the Meridian Assistant. Ask me about products, orders, shipping, or anything else.";

const QUICK_ACTIONS = [
  'Help me find a product',
  'Track my order',
  'What is your shipping & returns policy?',
  'I need to contact support',
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: GREETING }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowTeaser(true), 1600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading, isOpen]);

  const openWidget = () => {
    setIsOpen(true);
    setShowTeaser(false);
  };

  const submitMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const nextMessages = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const reply = await sendChatMessage(nextMessages);
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'assistant', content: extractErrorMessage(err) }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitMessage(input);
  };

  const hasStartedChat = messages.length > 1;

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col items-start gap-3">
      {isOpen && (
        <div className="flex h-[min(600px,75vh)] w-[380px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-lift animate-fade-up">
          <div className="flex items-center gap-3 bg-primary px-5 py-4 text-white">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
              <RobotAvatar className="h-8 w-8" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base leading-tight">Meridian Assistant</p>
              <div className="flex items-center gap-1.5 text-xs text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
                Online
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="ml-auto rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {!hasStartedChat && (
            <div className="flex flex-wrap gap-2 border-b border-border bg-bg/60 px-4 py-3">
              {QUICK_ACTIONS.map((action) => (
                <button
                  key={action}
                  type="button"
                  onClick={() => submitMessage(action)}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  {action}
                </button>
              ))}
            </div>
          )}

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-bg/40 px-4 py-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cx(
                  'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                  message.role === 'user'
                    ? 'ml-auto rounded-tr-sm bg-primary text-white'
                    : 'rounded-tl-sm border border-border bg-surface text-ink shadow-soft'
                )}
              >
                {message.content}
              </div>
            ))}
            {isLoading && (
              <div className="flex w-fit items-center gap-1 rounded-2xl rounded-tl-sm border border-border bg-surface px-4 py-3 shadow-soft">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted"
                    style={{ animationDelay: `${dot * 0.12}s` }}
                  />
                ))}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-border p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products, orders, shipping…"
              maxLength={500}
              className="flex-1 rounded-full border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {!isOpen && showTeaser && (
        <div className="flex items-center gap-2 rounded-full border border-border bg-surface py-2 pl-4 pr-2 text-sm text-ink shadow-lift animate-fade-up">
          <span>Ask me anything</span>
          <button
            type="button"
            onClick={() => setShowTeaser(false)}
            aria-label="Dismiss"
            className="rounded-full p-1 text-muted hover:bg-ink/5 hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => (isOpen ? setIsOpen(false) : openWidget())}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        className={cx(
          'relative flex items-center justify-center transition-transform hover:scale-105',
          isOpen
            ? 'h-14 w-14 rounded-full bg-primary text-white shadow-lift hover:bg-primary-dark'
            : 'h-16 w-16 drop-shadow-lg'
        )}
      >
        {isOpen ? <X className="h-6 w-6" /> : <RobotAvatar className="h-16 w-16" />}
        {!isOpen && (
          <span className="absolute right-1 top-1 h-3 w-3 rounded-full border-2 border-surface bg-accent" />
        )}
      </button>
    </div>
  );
}
