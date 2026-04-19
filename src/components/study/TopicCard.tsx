import { Lightbulb, ChevronDown } from "lucide-react";
import { ReactNode, useState } from "react";

interface TopicCardProps {
  id: string;
  index: string;
  title: string;
  definition: string;
  example: ReactNode;
  trick: string;
  image: string;
  imageAlt: string;
}

export const TopicCard = ({ id, index, title, definition, example, trick, image, imageAlt }: TopicCardProps) => {
  const [open, setOpen] = useState(false);

  return (
    <article
      id={id}
      className="group rounded-3xl border border-border bg-card shadow-card transition-all hover:shadow-glow overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center gap-4 p-6 text-left md:p-8"
      >
        <span className="font-serif text-2xl text-accent">{index}</span>
        <div className="flex-1">
          <h3 className="font-serif text-2xl leading-tight tracking-tight md:text-3xl">{title}</h3>
          {!open && (
            <p className="mt-1 text-sm text-muted-foreground line-clamp-1">{definition}</p>
          )}
        </div>
        <ChevronDown
          className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-500 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 md:px-8 md:pb-8">
            <div className="mb-6 overflow-hidden rounded-2xl border border-border shadow-soft">
              <img
                src={image}
                alt={imageAlt}
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
            </div>

            <p className="mb-6 text-base leading-relaxed text-muted-foreground">{definition}</p>

            <div className="mb-5 rounded-2xl bg-secondary/60 p-5">
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Example
              </div>
              <div className="space-y-2 text-sm leading-relaxed text-foreground">{example}</div>
            </div>

            <div className="rounded-2xl border border-trick-border bg-trick-bg p-5">
              <div className="mb-2 flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-trick" />
                <span className="text-xs font-semibold uppercase tracking-wider text-trick">Trick</span>
              </div>
              <p className="text-sm font-medium leading-relaxed text-foreground">{trick}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const Highlight = ({ children }: { children: ReactNode }) => (
  <span className="rounded-md bg-highlight px-1.5 py-0.5 font-semibold text-highlight-foreground">
    {children}
  </span>
);

export const Mono = ({ children }: { children: ReactNode }) => (
  <code className="rounded-md bg-background px-2 py-0.5 font-mono text-[0.85em] text-foreground border border-border">
    {children}
  </code>
);

export const Answer = ({ children }: { children: ReactNode }) => (
  <div className="mt-3 flex items-center gap-2 rounded-xl border-2 border-accent/40 bg-accent/10 px-4 py-3">
    <span className="text-xs font-bold uppercase tracking-wider text-accent">Answer</span>
    <span className="text-base font-bold text-foreground">{children}</span>
  </div>
);
