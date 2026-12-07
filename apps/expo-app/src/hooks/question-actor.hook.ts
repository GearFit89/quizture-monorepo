import { useSelector } from '@xstate/react';
import type { QuestionActorRef } from '@bq/shared/types/machine';
import { useQuizActor } from './quiz-actor.hook';

export function useQuestionActor(): QuestionActorRef {
  const quizActor = useQuizActor();

  const questionActor = useSelector(
    quizActor,
    (snapshot) => snapshot.context.questionActorRef,
  );

  if (!questionActor) {
    throw new Error('Access to QuestionActor is not allowed.');
  }

  return questionActor;
}
