import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface Question {
  q: string;
  a: string;
}

const questions: Record<"easy" | "medium" | "hard", Question[]> = {
  easy: [
    { q: "If CAT = DBU, then DOG = ?", a: "EPH (each letter shifted by +1)" },
    { q: "If A = 1, B = 2, then sum of CAB = ?", a: "6 (3 + 1 + 2)" },
    { q: "If RED = SFE, then BLUE = ?", a: "CMVF (shift each letter +1)" },
    { q: "If SUN = 54, find MOON.", a: "57 (M=13, O=15, O=15, N=14, sum = 57)" },
    { q: "If HAT = IBU, then BAG = ?", a: "CBH (shift +1)" },
  ],
  medium: [
    { q: "If MANGO = NBOHP, code APPLE.", a: "BQQMF (each letter +1)" },
    { q: "If 'ka mo di' = 'pen is red' and 'ka mo su' = 'pen is blue', what means red?", a: "di (the unique word)" },
    { q: "If FROG = 6+18+15+7 = 46, find FISH.", a: "42 (6 + 9 + 19 + 8)" },
    { q: "If TEAM = WHDP, then PLAY = ?", a: "SOCB (each letter shifted +3)" },
    { q: "If sky=sea, sea=river, where do fish live?", a: "River (substitution)" },
  ],
  hard: [
    { q: "If ROAD = URDG, code SWAN.", a: "VZDQ (each letter +3)" },
    { q: "If 246 means 'good sweet fruit' and 257 means 'good red fruit', what is code for sweet?", a: "4" },
    { q: "If A=26, B=25 (reverse), code CAT.", a: "24-26-7 (reverse alphabet positions)" },
    { q: "If EARTH = 52, find MOON.", a: "57 (sum of alphabet positions)" },
    { q: "If PAPER = SCSGT (P+3, A+2, P+3, E+2, R+2 — alternating +3,+2), code BOOK.", a: "EQRM (apply same alternating shift)" },
  ],
};

const QuestionItem = ({ item }: { item: Question }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <p className="text-sm font-medium leading-relaxed">{item.q}</p>
      <button
        onClick={() => setShow(!show)}
        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold transition-colors hover:bg-muted"
      >
        {show ? "Hide Answer" : "Show Answer"}
        <ChevronDown className={`h-3 w-3 transition-transform ${show ? "rotate-180" : ""}`} />
      </button>
      <div
        className={`grid transition-all duration-300 ${
          show ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="rounded-xl border border-trick-border bg-trick-bg px-4 py-3 text-sm leading-relaxed text-foreground">
            {item.a}
          </div>
        </div>
      </div>
    </div>
  );
};

const levels = [
  { id: "easy", label: "Easy", desc: "Warm-up basics" },
  { id: "medium", label: "Medium", desc: "Mixed patterns" },
  { id: "hard", label: "Hard", desc: "Exam level" },
] as const;

export const PracticeSection = () => {
  const [active, setActive] = useState<"easy" | "medium" | "hard">("easy");

  return (
    <section id="practice" className="mx-auto max-w-4xl px-4 pb-16 md:pb-24">
      <div className="mb-8 text-center">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">Test Yourself</div>
        <h2 className="font-serif text-4xl tracking-tight md:text-5xl">Practice Sets</h2>
        <p className="mt-3 text-muted-foreground">15 questions across three difficulty levels.</p>
      </div>

      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {levels.map((lvl) => (
          <button
            key={lvl.id}
            onClick={() => setActive(lvl.id)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
              active === lvl.id
                ? "bg-primary text-primary-foreground shadow-soft"
                : "border border-border bg-card text-foreground hover:bg-secondary"
            }`}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-border bg-card/60 p-6 shadow-card md:p-8">
        <div className="mb-5 text-sm text-muted-foreground">
          {levels.find((l) => l.id === active)?.desc} · 5 questions
        </div>
        <div className="space-y-3">
          {questions[active].map((q, i) => (
            <QuestionItem key={`${active}-${i}`} item={q} />
          ))}
        </div>
      </div>
    </section>
  );
};
