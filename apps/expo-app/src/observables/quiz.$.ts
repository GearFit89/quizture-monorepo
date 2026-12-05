import { QuizT as T } from "@bq/shared/types";
import type { SnapshotFrom } from "xstate";
import type { QuizActorRef } from "@bq/shared/types";
import { observable } from "@legendapp/state";
import question$ from "./question.$";

export interface QuizStore {
  /** Call this by `quiz$.state.get()` to track the quiz state. */
  readonly state: SnapshotFrom<QuizActorRef> | null;
  send: (event: T.QuizEvent) => void;
};


/** Must be called with `useQuestionSubscription()`, in order for data to be populated. */
export const quiz$ = observable<QuizStore>({
  get state() {
    return question$.quizState.get();
  },
  send: (event: T.QuizEvent) => question$.sendToQuiz(event),
});

export default quiz$;