import { Check, X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { OPTIONS, quizQuestions, scoreQuiz, type Option } from "@/content/quiz";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

export function Quiz() {
  const { t } = useI18n();
  const [answers, setAnswers] = useState<readonly Option[]>([]);
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);

  const total = quizQuestions.length;
  const question = quizQuestions[step];

  /** Moves keyboard and screen reader users to the new question or the score. */
  const goTo = (next: number) => {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  };

  const restart = () => {
    setAnswers([]);
    goTo(0);
  };

  return (
    <section id="quiz" className="shell py-16 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <h2 className="section-title text-navy">{t.quiz.title}</h2>
          <p className="mt-4 text-xl text-muted-foreground">{t.quiz.lede}</p>
        </div>

        <div className="border bg-card p-5 sm:p-10 lg:col-span-8">
          <div
            role="progressbar"
            aria-label={t.quiz.progress}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={answers.length}
            className="grid grid-cols-10 gap-1"
          >
            {quizQuestions.map(({ id }, i) => (
              <span
                key={id}
                className={cn("h-2 bg-muted", i < answers.length && "bg-gold-strong")}
              />
            ))}
          </div>

          {question ? (
            <Question
              key={question.id}
              headingRef={heading}
              step={step}
              chosen={answers[step]}
              onChoose={(option) => setAnswers([...answers, option])}
              onNext={() => goTo(step + 1)}
            />
          ) : (
            <Score headingRef={heading} answers={answers} onRestart={restart} />
          )}
        </div>
      </div>
    </section>
  );
}

type HeadingRef = React.RefObject<HTMLHeadingElement | null>;

interface QuestionProps {
  headingRef: HeadingRef;
  step: number;
  chosen: Option | undefined;
  onChoose: (option: Option) => void;
  onNext: () => void;
}

function Question({ headingRef, step, chosen, onChoose, onNext }: QuestionProps) {
  const { t } = useI18n();
  const question = quizQuestions[step];
  if (!question) return null;
  const text = t.quiz.items[question.id];

  return (
    <div className="mt-6">
      <p className="text-base text-muted-foreground tabular-nums">
        {t.quiz.question} {step + 1} {t.quiz.of} {quizQuestions.length}
      </p>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-1 text-2xl leading-snug font-semibold outline-hidden sm:text-3xl"
      >
        {text.q}
      </h3>

      <ul className="mt-6 space-y-3">
        {OPTIONS.map((option) => {
          const isRight = chosen !== undefined && option === question.answer;
          const isWrong = option === chosen && option !== question.answer;
          return (
            <li key={option}>
              <button
                type="button"
                // aria-disabled keeps the focus on the chosen answer while its feedback is read out.
                aria-disabled={chosen !== undefined}
                aria-pressed={option === chosen}
                onClick={() => chosen === undefined && onChoose(option)}
                className={cn(
                  "flex min-h-14 w-full items-center justify-between gap-4 rounded-sm border border-input px-4 py-3 text-left text-lg leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  chosen === undefined
                    ? "cursor-pointer hover:border-primary hover:bg-secondary"
                    : "cursor-default",
                  isRight && "border-success bg-success/10 font-semibold",
                  isWrong && "border-destructive bg-destructive/10",
                )}
              >
                {text[option]}
                {isRight && <Check aria-hidden className="size-5 shrink-0 text-success" />}
                {isWrong && <X aria-hidden className="size-5 shrink-0 text-destructive" />}
              </button>
            </li>
          );
        })}
      </ul>

      <div role="status" className="mt-6">
        {chosen && (
          <p className="text-lg">
            {chosen === question.answer ? (
              <strong className="text-success">{t.quiz.correct}</strong>
            ) : (
              <>
                <strong className="text-destructive">{t.quiz.incorrect}</strong>{" "}
                {t.quiz.rightAnswer} <strong>{text[question.answer]}</strong>
                {/[.!]$/.test(text[question.answer]) ? "" : "."}
              </>
            )}{" "}
            {text.why}
          </p>
        )}
      </div>
      {chosen && (
        <Button size="xl" className="mt-6 w-full sm:w-auto" onClick={onNext}>
          {step + 1 === quizQuestions.length ? t.quiz.finish : t.quiz.next}
        </Button>
      )}
    </div>
  );
}

interface ScoreProps {
  headingRef: HeadingRef;
  answers: readonly Option[];
  onRestart: () => void;
}

function Score({ headingRef, answers, onRestart }: ScoreProps) {
  const { t } = useI18n();
  const score = scoreQuiz(answers);
  const message = score >= 8 ? t.quiz.scoreHigh : score >= 5 ? t.quiz.scoreMid : t.quiz.scoreLow;

  return (
    <div className="mt-6">
      <h3 ref={headingRef} tabIndex={-1} className="outline-hidden">
        <span className="block text-xl font-semibold">{t.quiz.scoreTitle}</span>
        <span className="block text-6xl font-semibold text-primary tabular-nums sm:text-7xl">
          {score}/{quizQuestions.length}
        </span>
      </h3>
      <p className="mt-3 text-xl">{message}</p>
      <Button size="xl" className="mt-6 w-full sm:w-auto" onClick={onRestart}>
        {t.quiz.restart}
      </Button>

      <h4 className="mt-10 text-lg font-semibold">{t.quiz.review}</h4>
      <ol className="mt-2 border-t">
        {quizQuestions.map(({ id, answer }, i) => {
          const text = t.quiz.items[id];
          const chosen = answers[i];
          const right = chosen === answer;
          return (
            <li key={id} className="flex gap-3 border-b py-3">
              {right ? (
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-success" />
              ) : (
                <X aria-hidden className="mt-1 size-5 shrink-0 text-destructive" />
              )}
              <div className="min-w-0">
                <p className="font-semibold">{text.q}</p>
                {chosen && (
                  <p className="text-muted-foreground">
                    {t.quiz.yourAnswer} {text[chosen]}
                  </p>
                )}
                {!right && (
                  <p>
                    {t.quiz.rightAnswer} {text[answer]}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
