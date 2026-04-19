import { StudyNav } from "@/components/study/StudyNav";
import { TopicCard, Highlight, Mono, Answer } from "@/components/study/TopicCard";
import { PracticeSection } from "@/components/study/PracticeSection";
import { ArrowDown, BookOpen, Target, Zap } from "lucide-react";
import diagramLetter from "@/assets/diagram-letter.jpg";
import diagramNumber from "@/assets/diagram-number.jpg";
import diagramMixed from "@/assets/diagram-mixed.jpg";
import diagramSubstitution from "@/assets/diagram-substitution.jpg";
import diagramMatrix from "@/assets/diagram-matrix.jpg";
import diagramPattern from "@/assets/diagram-pattern.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <StudyNav />

      {/* Hero */}
      <section id="intro" className="relative overflow-hidden bg-hero-gradient">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:py-32">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            ICET Reasoning · Quick Notes
          </div>
          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
            Coding–Decoding
            <br />
            <span className="text-muted-foreground">Notes</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            A quick revision guide for beginners. Read in 5–10 minutes, master the patterns, and walk into the exam confident.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#what"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.02]"
            >
              Start Learning <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#practice"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
            >
              Try Practice Sets
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-4 text-left sm:gap-6">
            {[
              { icon: BookOpen, label: "6 Topics", sub: "Core types" },
              { icon: Target, label: "15 Qs", sub: "3 difficulty levels" },
              { icon: Zap, label: "Tricks", sub: "Memorize fast" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
                <s.icon className="mb-2 h-5 w-5 text-accent" />
                <div className="text-sm font-semibold">{s.label}</div>
                <div className="text-xs text-muted-foreground">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is Coding-Decoding */}
      <section id="what" className="mx-auto max-w-4xl px-4 py-16 md:py-24">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-card md:p-12">
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">Foundation</div>
          <h2 className="font-serif text-4xl tracking-tight md:text-5xl">What is Coding–Decoding?</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Coding–Decoding tests your ability to understand a <Highlight>secret rule</Highlight> used to
            convert words, numbers, or symbols into another form. Your job is to find the rule and apply it
            in reverse to decode the answer.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Most questions follow a fixed pattern: a clue is given (e.g., <Mono>CAT = DBU</Mono>), and you
            must decode a new word using the same logic. Speed comes from recognizing the pattern type
            quickly.
          </p>
        </div>
      </section>

      {/* Topic Cards */}
      <section className="mx-auto max-w-4xl px-4 pb-16 md:pb-24">
        <div className="mb-10 text-center">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">Six Core Types</div>
          <h2 className="font-serif text-4xl tracking-tight md:text-5xl">Master Every Pattern</h2>
          <p className="mt-3 text-sm text-muted-foreground">Tap any card to expand</p>
        </div>

        <div className="space-y-4">
          <TopicCard
            id="letter"
            index="01"
            title="Letter-to-Letter Coding"
            definition="Each letter of a word is replaced by another letter, usually shifted forward or backward in the alphabet."
            image={diagramLetter}
            imageAlt="Diagram showing alphabet shift cipher with letters mapped to next letter"
            trick="Write the alphabet positions A=1 to Z=26. Find the shift value once — it stays the same for all letters."
            example={
              <>
                <p>If <Mono>CAT</Mono> is coded as <Mono>DBU</Mono>, find the code for <Mono>DOG</Mono>.</p>
                <p><Highlight>Step 1:</Highlight> C → D, A → B, T → U. Each letter shifts <strong>+1</strong>.</p>
                <p><Highlight>Step 2:</Highlight> Apply +1 to DOG → D+1=E, O+1=P, G+1=H.</p>
                <Answer>EPH</Answer>
              </>
            }
          />

          <TopicCard
            id="number"
            index="02"
            title="Number Coding"
            definition="Letters are replaced by numbers, often based on alphabet position (A=1, B=2…) or a custom rule."
            image={diagramNumber}
            imageAlt="Chart showing letters paired with their alphabet position numbers"
            trick="If the number looks unusual, check sum of positions, square of position, or position × 2."
            example={
              <>
                <p>If <Mono>BAD = 7</Mono>, find the code for <Mono>CAB</Mono>.</p>
                <p><Highlight>Step 1:</Highlight> B(2) + A(1) + D(4) = 7. Rule = sum of positions.</p>
                <p><Highlight>Step 2:</Highlight> C(3) + A(1) + B(2) = 6.</p>
                <Answer>6</Answer>
              </>
            }
          />

          <TopicCard
            id="mixed"
            index="03"
            title="Mixed Coding"
            definition="Multiple sentences share common words coded differently. Compare them to find which code matches which word."
            image={diagramMixed}
            imageAlt="Diagram showing two sentences mapped to coded words with common words highlighted"
            trick="Pick two sentences with one common word. The common code = the common word. Repeat to crack the rest."
            example={
              <>
                <p><Mono>'pen is red' = mo ka di</Mono>, <Mono>'pen is blue' = mo ka su</Mono>.</p>
                <p><Highlight>Step 1:</Highlight> Common words: <em>pen, is</em>. Common codes: <em>mo, ka</em>.</p>
                <p><Highlight>Step 2:</Highlight> The different word <em>red</em> → <em>di</em>, and <em>blue</em> → <em>su</em>.</p>
                <Answer>red = di, blue = su</Answer>
              </>
            }
          />

          <TopicCard
            id="substitution"
            index="04"
            title="Substitution Coding"
            definition="Real words are replaced by other real words. Answer the question using the substituted meaning, not the literal word."
            image={diagramSubstitution}
            imageAlt="Diagram showing word substitution chain from one word to another"
            trick="Mentally swap the words before reading the question. Always answer in the coded language."
            example={
              <>
                <p>If <em>sky</em> is called <em>sea</em>, <em>sea</em> is called <em>river</em>, where do fish live?</p>
                <p><Highlight>Step 1:</Highlight> Fish actually live in <em>sea</em>.</p>
                <p><Highlight>Step 2:</Highlight> But <em>sea</em> is called <em>river</em>.</p>
                <Answer>River</Answer>
              </>
            }
          />

          <TopicCard
            id="matrix"
            index="05"
            title="Matrix Coding"
            definition="Letters are placed inside two grids (matrices). Each letter is identified by its row and column numbers from one of the matrices."
            image={diagramMatrix}
            imageAlt="Two matrix grids side by side with row and column numbers"
            trick="Always write coordinates as (row, column). One letter has multiple valid codes — pick any one set per matrix."
            example={
              <>
                <p>A letter <Mono>A</Mono> at row 2, column 3 in Matrix-I may be coded as <Mono>23</Mono>.</p>
                <p><Highlight>Step 1:</Highlight> Locate each letter of the word in either matrix.</p>
                <p><Highlight>Step 2:</Highlight> Combine the row–column codes in order.</p>
                <Answer>Row–Column pairs (e.g., 23, 41, 02)</Answer>
              </>
            }
          />

          <TopicCard
            id="pattern"
            index="06"
            title="Pattern / Symbol Coding"
            definition="Words or numbers are coded using symbols (@, #, $, *) following a fixed rule shown in a key table."
            image={diagramPattern}
            imageAlt="Diagram showing letters mapped to symbol equivalents"
            trick="Read the key carefully. Apply conditions in the exact order given — the order changes the result."
            example={
              <>
                <p>If <Mono>A = @</Mono>, <Mono>B = #</Mono>, <Mono>C = $</Mono>, code <Mono>CAB</Mono>.</p>
                <p><Highlight>Step 1:</Highlight> Replace each letter with its symbol.</p>
                <Answer>$@#</Answer>
              </>
            }
          />
        </div>
      </section>

      {/* Strategy */}
      <section id="strategy" className="mx-auto max-w-4xl px-4 pb-16 md:pb-24">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-card md:p-12">
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">Game Plan</div>
          <h2 className="font-serif text-4xl tracking-tight md:text-5xl">Final Revision Strategy</h2>
          <p className="mt-4 text-muted-foreground">Follow these steps in order the night before the exam.</p>

          <ol className="mt-8 space-y-4">
            {[
              { t: "Memorize alphabet positions", d: "A=1 to Z=26 — both forward and reverse (Z=1 reverse)." },
              { t: "Practice each of the 6 types", d: "Solve 3–5 questions per type. Speed matters more than volume." },
              { t: "Identify the type in 5 seconds", d: "Look at the question once and label it: letter, number, mixed, etc." },
              { t: "Solve with pencil, not in head", d: "Write the alphabet line for letter shifts. Avoid silly mistakes." },
              { t: "Review wrong answers", d: "Most mistakes repeat. Note your common error and avoid it on exam day." },
            ].map((s, i) => (
              <li key={i} className="flex gap-4 rounded-2xl border border-border bg-secondary/40 p-5">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary font-serif text-sm text-primary-foreground">
                  {i + 1}
                </span>
                <div>
                  <div className="font-semibold">{s.t}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Exam Tips */}
      <section id="tips" className="mx-auto max-w-4xl px-4 pb-24">
        <div className="rounded-3xl border border-trick-border bg-trick-bg p-8 shadow-card md:p-12">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-trick">
            <Zap className="h-4 w-4" /> Exam Day
          </div>
          <h2 className="font-serif text-4xl tracking-tight md:text-5xl">Exam Tips</h2>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "Solve coding questions first — they are the fastest scoring section.",
              "Never skip writing alphabet positions. Mental math kills accuracy.",
              "If a code looks complex, check for reverse alphabet (A=26, Z=1).",
              "In matrix coding, both grid codes are correct — pick the easier one.",
              "Substitution: always answer in the coded language, not real life.",
              "Spend max 30 seconds per question. Skip if stuck and return later.",
            ].map((tip, i) => (
              <li key={i} className="flex gap-3 rounded-xl bg-card/80 p-4 text-sm leading-relaxed">
                <span className="font-serif text-trick">{String(i + 1).padStart(2, "0")}</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Practice Sets */}
      <PracticeSection />

      {/* Footer */}
      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">
        <p>Coding–Decoding Notes · ICET Quick Revision</p>
      </footer>
    </div>
  );
};

export default Index;
