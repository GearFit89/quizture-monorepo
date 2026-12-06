import { useQuizActor } from '@/hooks'; 
import { useEffect } from 'react';
import question$ from '@/observables/question.$';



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
