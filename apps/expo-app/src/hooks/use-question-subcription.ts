import { observable } from '@legendapp/state';
import { useQuizActor } from '@/hooks'; 
import { useEffect } from 'react';
import question$ from '@/observables/question.$';


/**  Observable wrapper around a question machine. 
Includes the  ability to send and read context, 
to both the quiz and the question machine. 
Must be called with `useQuestionSubscription()`, in order for data to be populated.
*/
export const question$ = observable({
  _questionSubscription: null as Subscription | null,
  _quizActorRef: null as QuizActorRef | null,
  _questionActorRef: null as QuestionActorRef | null,
/** The xstate machine snapshot of the invoked Quiz Actor.**/
  quizSnapshot: null as SnapshotFrom<QuizActorRef> | null,
  /** The xstate machine snapshot of the spawned Question Actor.**/
  snapshot: null as SnapshotFrom<QuestionActorRef> | null,

  initialize: (quizActorRef: QuizActorRef) => {
    question$._quizActorRef.set(quizActorRef);
  },

  send: (event: QuestionEvents) =>
    question$._questionActorRef.peek()?.send(event),
  sendToQuiz: (event: QuizEvent) => question$._quizActorRef.peek()?.send(event),

  onQuizEvent: () => {
    const nextQuestionActorRef =
      question$.quizSnapshot.peek()?.context?.questionActorRef;
    const currentQuestionActorRef = question$._questionActorRef.peek();

    if (currentQuestionActorRef !== nextQuestionActorRef) {
      question$._questionSubscription.peek()?.unsubscribe();

      const subscription = nextQuestionActorRef?.subscribe((snapshot) => {
        question$.snapshot.set(snapshot);
      });

      question$._questionSubscription.set(subscription);
      question$._questionActorRef.set(nextQuestionActorRef);
    }
  },
});
export const blocksInput = observable({});



export function useQuestionSubscription() {
  const quizActorRef = useQuizActor();

  useEffect(() => {
    question$.initialize(quizActorRef);

    const subscription = quizActorRef.subscribe((state) => {
      question$.quizState.set(state);
      question$.onQuizEvent();
    });

    return () => {
      subscription.unsubscribe();
      question$.reset();
    };
  }, [quizActorRef]);
}
