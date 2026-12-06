import { observable } from '@legendapp/state';
import type { SnapshotFrom, Subscription } from 'xstate';
import type { QuestionActorRef, QuizActorRef } from '@bq/shared/types';
import type { QuestionT, QuizT } from '@bq/shared/types';

export interface QuestionStore {
  _questionSubscription: Subscription | null;
  _quizActorRef: QuizActorRef | null;
  _questionActorRef: QuestionActorRef | null;
  quizState: SnapshotFrom<QuizActorRef> | null;
  state: SnapshotFrom<QuestionActorRef> | null;
  initialize: (quizActorRef: QuizActorRef) => void;
  send: (event: QuestionT.QuestionEvent) => void;
  sendToQuiz: (event: QuizT.QuizEvent) => void;
  onQuizEvent: () => void;
  reset: () => void;

  isSubmitEnabled: boolean;
  enableSubmit: () => void;
}
/** Must be called with `useQuestionSubscription()`, in order for data to be populated. */

export const question$ = observable<QuestionStore>({
  _questionSubscription: null as Subscription | null,
  _quizActorRef: null as QuizActorRef | null,
  _questionActorRef: null as QuestionActorRef | null,

  quizState: null as SnapshotFrom<QuizActorRef> | null,
  state: null as SnapshotFrom<QuestionActorRef> | null,

  isSubmitEnabled: false,
  enableSubmit: () => question$.isSubmitEnabled.set(true),

  initialize: (quizActorRef: QuizActorRef) => {
    question$._quizActorRef.set(quizActorRef);
    question$.quizState.set(quizActorRef.getSnapshot());
  },

  send: (event: QuestionT.QuestionEvent) =>
    question$._questionActorRef.send(event),
  sendToQuiz: (event: QuizT.QuizEvent) => question$._quizActorRef.send(event),

  onQuizEvent: () => {
    const nextQuestionActorRef =
      question$.quizState.peek()?.context?.questionActorRef;
    const currentQuestionActorRef = question$._questionActorRef.peek();

    if (currentQuestionActorRef !== nextQuestionActorRef) {
      question$._questionSubscription.unsubscribe();

      const subscription = nextQuestionActorRef?.subscribe((state: SnapshotFrom<QuestionActorRef>) => {
        question$.state.set(state);
      });

      question$._questionSubscription.set(subscription);
      question$._questionActorRef.set(nextQuestionActorRef);

      question$.isSubmitEnabled.set(false);
    }
  },
  reset: () => {
    question$._quizActorRef.set(null);
    question$._questionActorRef.set(null);
    question$._questionSubscription.unsubscribe();

    question$.quizState.set(null);
    question$.state.set(null);
  },
});

export default question$;
