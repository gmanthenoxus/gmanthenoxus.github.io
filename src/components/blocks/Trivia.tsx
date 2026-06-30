import { useState } from "react";
import { Check, X, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/*
  Trivia: interactive question with reveal. Shared across passion pages and the
  feeder for the Play layer. Self-contained React island (real state), so it goes
  in with client:visible. Built on the general A/C card surface (clean, no
  gradient top), accent-driven via the --accent CSS var, theme-aware via `tone`.
*/

interface Option {
  text: string;
  correct?: boolean;
}
interface Question {
  question: string;
  options: Option[];
  explanation?: string;
}
interface Props {
  items: Question[];
  accent?: string;
  tone?: "light" | "dark";
}

export default function Trivia({ items, accent = "#008753", tone = "light" }: Props) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const dark = tone === "dark";
  const surface = dark ? "border-white/10 bg-white/[0.04]" : "border-line bg-white";
  const eyebrow = dark ? "text-white/45" : "text-muted";
  const heading = dark ? "text-white" : "text-ink";
  const bodyMuted = dark ? "text-white/60" : "text-muted";
  const optionIdle = dark
    ? "border-white/10 hover:bg-white/[0.06] text-white"
    : "border-line hover:bg-surface text-ink";
  const optionDim = dark ? "border-white/10 opacity-50 text-white" : "border-line opacity-60 text-ink";
  const explainBg = dark ? "bg-white/[0.04] text-white/75" : "bg-surface text-ink/75";
  const replayBtn = dark
    ? "border-white/15 text-white hover:bg-white/5"
    : "border-line text-ink hover:bg-surface";

  const q = items[index];
  const answered = picked !== null;
  const isLast = index === items.length - 1;

  function choose(i: number) {
    if (answered) return;
    setPicked(i);
    if (q.options[i]?.correct) setScore((s) => s + 1);
  }

  function next() {
    if (isLast) {
      setDone(true);
      return;
    }
    setIndex((n) => n + 1);
    setPicked(null);
  }

  function restart() {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  }

  if (done) {
    return (
      <div
        className={cn("rounded-2xl border p-8 text-center", surface)}
        style={{ ["--accent" as string]: accent }}
      >
        <p className={cn("font-heading text-xs font-bold uppercase tracking-[0.18em]", eyebrow)}>
          Your score
        </p>
        <p
          className="mt-2 font-heading text-5xl font-extrabold tabular-nums"
          style={{ color: "var(--accent)" }}
        >
          {score}/{items.length}
        </p>
        <p className={cn("mx-auto mt-3 max-w-sm text-sm", bodyMuted)}>
          {score === items.length
            ? "Clean sweep. You know your stuff."
            : score === 0
              ? "Rough round. The explanations had the answers."
              : "Not bad. Run it back and beat your score."}
        </p>
        <button
          onClick={restart}
          className={cn(
            "mt-6 inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 font-heading text-sm font-bold transition-colors",
            replayBtn,
          )}
        >
          <RotateCcw className="h-4 w-4" />
          Play again
        </button>
      </div>
    );
  }

  return (
    <div
      className={cn("rounded-2xl border p-6 sm:p-8", surface)}
      style={{ ["--accent" as string]: accent }}
    >
      <div className="flex items-center justify-between">
        <span className={cn("font-heading text-xs font-bold uppercase tracking-[0.18em]", eyebrow)}>
          Question {index + 1} of {items.length}
        </span>
        <span className={cn("font-heading text-xs font-bold tabular-nums", eyebrow)}>
          Score {score}
        </span>
      </div>

      <h3 className={cn("mt-3 font-heading text-xl font-bold", heading)}>{q.question}</h3>

      <div className="mt-5 space-y-2.5">
        {q.options.map((opt, i) => {
          const isPicked = picked === i;
          const reveal = answered && opt.correct;
          const wrongPick = answered && isPicked && !opt.correct;
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={answered}
              aria-pressed={isPicked}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left font-medium transition-colors",
                !answered && optionIdle,
                reveal && "border-transparent",
                wrongPick && "border-transparent",
                answered && !reveal && !wrongPick && optionDim,
              )}
              style={
                reveal
                  ? { background: "color-mix(in srgb, var(--accent) 12%, transparent)", color: "var(--accent)" }
                  : wrongPick
                    ? { background: "rgba(220,38,38,0.10)", color: "#dc2626" }
                    : undefined
              }
            >
              <span>{opt.text}</span>
              {reveal && <Check className="h-5 w-5 shrink-0" />}
              {wrongPick && <X className="h-5 w-5 shrink-0" />}
            </button>
          );
        })}
      </div>

      {answered && q.explanation && (
        <p className={cn("mt-5 rounded-xl p-4 text-sm leading-relaxed", explainBg)}>
          {q.explanation}
        </p>
      )}

      {answered && (
        <button
          onClick={next}
          className="mt-5 rounded-xl bg-noxus-green px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-noxus-green/90"
        >
          {isLast ? "See result" : "Next question"}
        </button>
      )}
    </div>
  );
}
