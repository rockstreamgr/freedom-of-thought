import type { Dictionary } from "@/i18n/en";

type QuestionId = keyof Dictionary["quiz"]["items"];

export const OPTIONS = ["a", "b", "c", "d"] as const;
export type Option = (typeof OPTIONS)[number];

/** Order and right answers. The words live in the i18n dictionaries under the same ids. */
export const quizQuestions: readonly { id: QuestionId; answer: Option }[] = [
  { id: "year", answer: "b" },
  { id: "who", answer: "c" },
  { id: "amount", answer: "a" },
  { id: "first", answer: "d" },
  { id: "forty", answer: "b" },
  { id: "decides", answer: "a" },
  { id: "where", answer: "c" },
  { id: "malala", answer: "b" },
  { id: "movement", answer: "d" },
  { id: "laureate", answer: "c" },
];

/** One point per question answered correctly. `answers[i]` is the choice for question i. */
export function scoreQuiz(answers: readonly Option[]): number {
  return quizQuestions.filter((question, i) => answers[i] === question.answer).length;
}
