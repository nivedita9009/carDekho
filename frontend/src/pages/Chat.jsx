import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useChat } from "../hooks/useCars.js";

const SUGGESTIONS = [
  "I drive 40 km daily and occasionally go on long trips with family.",
  "Best 7 seater under 15 lakhs with good safety",
  "I need a fuel efficient city car under 8 lakhs",
];

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! Tell me about your driving habits, budget, or priorities and I'll recommend real cars from our dataset.",
      cars: [],
    },
  ]);
  const [input, setInput] = useState("");
  const { mutate, isPending } = useChat();
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = (text) => {
    const content = text ?? input;
    if (!content.trim()) return;

    const history = messages.map((m) => ({ role: m.role, content: m.content }));
    setMessages((prev) => [...prev, { role: "user", content }]);
    setInput("");

    mutate(
      { message: content, history },
      {
        onSuccess: (res) => {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: res.data.reply, cars: res.data.recommendedCars || [] },
          ]);
        },
        onError: (err) => {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: `Sorry, something went wrong: ${err.message}`, cars: [] },
          ]);
        },
      }
    );
  };

  return (
    <div className="mx-auto flex h-[75vh] max-w-3xl flex-col animate-fadeIn">
      <h1 className="mb-4 text-2xl font-bold">AI Car Assistant</h1>

      <div className="glass-card flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${m.role === "user" ? "bg-brand-500 text-white" : "bg-slate-200 dark:bg-slate-700"}`}>
              {m.role === "user" ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line ${
              m.role === "user"
                ? "bg-brand-500 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            }`}>
              {m.content}
              {m.cars?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.cars.map((c) => (
                    <Link
                      key={c._id}
                      to={`/cars/${c._id}`}
                      className="rounded-lg bg-white/80 dark:bg-slate-900/80 px-2.5 py-1.5 text-xs font-semibold text-brand-600 dark:text-brand-300 shadow"
                    >
                      {c.make} {c.model} · ₹{c.price.min}L
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isPending && (
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Loader2 size={14} className="animate-spin" /> Thinking...
          </div>
        )}
        <div ref={endRef} />
      </div>

      {messages.length <= 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => send(s)} className="chip chip-inactive text-xs">
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="mt-4 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your driving needs..."
          className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        <button type="submit" className="btn-primary" disabled={isPending}>
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
