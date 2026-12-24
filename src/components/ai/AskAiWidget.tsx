"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  Loader2,
  Mic,
  MicOff,
  Send,
  Sparkles,
  X,
} from "lucide-react";

function renderInlineMarkdown(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={key++} className="font-semibold text-[#16181D]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(
        <em key={key++} className="italic text-[#44403C]">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={key++}
          className="rounded bg-[#F2EFE9] px-1 py-0.5 font-mono text-[11px] text-[#166534]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function FormattedAiMessage({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (/^#{1,3}\s+/.test(line)) {
          return (
            <p key={idx} className="pt-1 font-bold text-[#166534]">
              {renderInlineMarkdown(line.replace(/^#{1,3}\s+/, ""))}
            </p>
          );
        }

        if (/^[-*•]\s+/.test(line)) {
          return (
            <div key={idx} className="flex items-start gap-1.5 pl-1">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B6B44]" />
              <span className="flex-1">
                {renderInlineMarkdown(line.replace(/^[-*•]\s+/, ""))}
              </span>
            </div>
          );
        }

        return <p key={idx}>{renderInlineMarkdown(line)}</p>;
      })}
    </div>
  );
}

const CORE_API_URL =
  process.env.NEXT_PUBLIC_CORE_API_URL || "https://api.shikhaibd.com/api/v1";

const LEAD_STORAGE_KEY = "shikhai_ask_ai_lead_v1";

interface VisitorLead {
  name: string;
  email: string;
  phone: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export default function AskAiWidget() {
  const [open, setOpen] = useState(false);
  const [lead, setLead] = useState<VisitorLead | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [leadError, setLeadError] = useState("");

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "আসসালামু আলাইকুম! ShikhaiBD সম্পর্কে যেকোনো প্রশ্ন লিখুন অথবা মাইক বাটনে চাপ দিয়ে বাংলা বা ইংরেজিতে বলুন।",
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [voiceLang, setVoiceLang] = useState<"bn-BD" | "en-US">("bn-BD");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(LEAD_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as VisitorLead;
        if (parsed?.name && parsed?.email && parsed?.phone) {
          setLead(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const handleStartChat = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setLeadError("দয়া করে আপনার নাম লিখুন।");
      return;
    }
    if (!email.includes("@")) {
      setLeadError("সঠিক ইমেইল অ্যাড্রেস দিন।");
      return;
    }
    if (phone.trim().length < 8) {
      setLeadError("সঠিক মোবাইল নম্বর দিন।");
      return;
    }
    const nextLead: VisitorLead = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
    };
    setLead(nextLead);
    setLeadError("");
    try {
      window.sessionStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(nextLead));
    } catch {
      // ignore
    }
  };

  const toggleVoiceInput = () => {
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setMessages((prev) => [
        ...prev,
        {
          id: `v-err-${Date.now()}`,
          role: "assistant",
          content:
            "আপনার ব্রাউজারে ভয়েস ইনপুট সাপোর্ট করছে না। দয়া করে Chrome/Edge ব্যবহার করুন অথবা লিখে প্রশ্ন করুন।",
        },
      ]);
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = voiceLang;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognition.onerror = () => {
      setListening(false);
    };
    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || !lead || sending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const history = messages
      .filter((m) => m.id !== "welcome")
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch(`${CORE_API_URL}/ai/public/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          question: trimmed,
          history,
        }),
      });

      const json = (await res.json().catch(() => null)) as {
        data?: { reply?: string };
        message?: string;
      } | null;

      if (!res.ok) {
        throw new Error(
          json?.message ||
            "দুঃখিত, এই মুহূর্তে উত্তর দেওয়া সম্ভব হচ্ছে না। দয়া করে একটু পরে চেষ্টা করুন।"
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content:
            json?.data?.reply ||
            "আপনার প্রশ্নটি রিসিভ করা হয়েছে। আমাদের সাপোর্ট টিম দ্রুত যোগাযোগ করবে।",
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content:
            err instanceof Error
              ? err.message
              : "দুঃখিত, সংযোগে সমস্যা হয়েছে। আবার চেষ্টা করুন।",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-solid fixed right-5 bottom-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1B6B44] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-[#1B6B44]/30 transition-all duration-200 hover:scale-105 hover:bg-[#14532D]"
        >
          <Sparkles className="h-4 w-4 text-[#86EFAC]" />
          <span>Ask AI</span>
        </button>
      )}

      {open && (
        <div className="fixed right-4 bottom-4 z-50 flex h-[520px] max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-[370px] flex-col overflow-hidden rounded-2xl border border-[#E8E4DC] bg-white text-[#16181D] shadow-2xl shadow-black/25">
          {/* Header */}
          <div className="dark-banner flex items-center justify-between bg-[#122019] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1B6B44] text-[#86EFAC]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-white">ShikhaiBD Ask AI</p>
                <p className="text-[11px] text-[#86EFAC]">
                  Text &amp; Voice Assistant (BN / EN)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Ask AI"
              className="cursor-pointer rounded-lg p-1.5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {!lead ? (
            <form
              onSubmit={handleStartChat}
              className="flex flex-1 flex-col justify-between bg-[#F7F5F0] p-5"
            >
              <div className="space-y-3.5">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#16181D]">
                    ShikhaiBD AI-কে প্রশ্ন করুন
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                    শুরু করতে আপনার নাম, ইমেইল ও মোবাইল নম্বর দিন—যাতে প্রয়োজনে
                    আমাদের টিম আপনাকে সাহায্য করতে পারে।
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                    আপনার নাম *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Md. Jahangir Kabir"
                    className="h-9 w-full rounded-xl border border-[#DDD8CE] bg-white px-3 text-xs text-[#16181D] outline-none focus:border-[#1B6B44]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                    ইমেইল অ্যাড্রেস *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@academy.com"
                    className="h-9 w-full rounded-xl border border-[#DDD8CE] bg-white px-3 text-xs text-[#16181D] outline-none focus:border-[#1B6B44]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                    মোবাইল / WhatsApp নম্বর *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="h-9 w-full rounded-xl border border-[#DDD8CE] bg-white px-3 text-xs text-[#16181D] outline-none focus:border-[#1B6B44]"
                  />
                </div>

                {leadError && (
                  <p className="text-xs font-medium text-rose-600">{leadError}</p>
                )}
              </div>

              <button
                type="submit"
                className="btn-solid mt-4 w-full cursor-pointer rounded-xl bg-[#1B6B44] py-2.5 text-xs font-semibold text-white transition hover:bg-[#14532D]"
              >
                Start AI Chat →
              </button>
            </form>
          ) : (
            <>
              {/* Voice Language Toggle Strip */}
              <div className="flex items-center justify-between border-b border-[#EFECE6] bg-[#FAF8F5] px-3.5 py-2 text-[11px] text-[#57534E]">
                <span className="truncate font-medium">
                  Chatting as <strong className="text-[#16181D]">{lead.name}</strong>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setVoiceLang((prev) => (prev === "bn-BD" ? "en-US" : "bn-BD"))
                  }
                  className="cursor-pointer rounded-full border border-[#DDD8CE] bg-white px-2.5 py-0.5 font-semibold text-[#166534] transition hover:border-[#1B6B44]"
                >
                  Voice: {voiceLang === "bn-BD" ? "বাংলা" : "English"}
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-3 overflow-y-auto bg-[#F7F5F0] p-3.5">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        msg.role === "user"
                          ? "btn-solid bg-[#1B6B44] text-white"
                          : "border border-[#E8E4DC] bg-white text-[#16181D] shadow-xs"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <FormattedAiMessage content={msg.content} />
                      ) : (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      )}
                    </div>
                  </div>
                ))}
                {sending && (
                  <div className="flex justify-start">
                    <div className="inline-flex items-center gap-2 rounded-2xl border border-[#E8E4DC] bg-white px-3.5 py-2 text-xs text-[#57534E]">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1B6B44]" />
                      Thinking...
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Text + Voice Input Bar */}
              <form
                onSubmit={handleSend}
                className="flex items-center gap-2 border-t border-[#E8E4DC] bg-white p-3"
              >
                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  disabled={sending}
                  title={
                    listening
                      ? "Stop listening"
                      : `Speak in ${voiceLang === "bn-BD" ? "Bangla" : "English"}`
                  }
                  className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition ${
                    listening
                      ? "animate-pulse border-rose-500 bg-rose-50 text-rose-600"
                      : "border-[#DDD8CE] bg-[#FAF8F5] text-[#57534E] hover:border-[#1B6B44] hover:text-[#1B6B44]"
                  }`}
                >
                  {listening ? (
                    <MicOff className="h-4 w-4" />
                  ) : (
                    <Mic className="h-4 w-4" />
                  )}
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    listening ? "Listening... বলুন..." : "প্রশ্ন লিখুন বা ভয়েস দিন..."
                  }
                  disabled={sending}
                  className="h-9 flex-1 rounded-xl border border-[#DDD8CE] bg-[#FAF8F5] px-3 text-xs text-[#16181D] outline-none focus:border-[#1B6B44] focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={sending || !input.trim()}
                  className="btn-solid flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#1B6B44] text-white transition hover:bg-[#14532D] disabled:opacity-50"
                  aria-label="Send message"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
