import { useSelector } from '@xstate/react';
import { useQuizActor } from '@/hooks';
import { QuizSummary } from '../quiz';
import { NormalQuestion } from '../questions/normal';
import { QuizContainer, type QuizContainerProps } from '../quiz/quiz-container';

export function NormalQuiz() {
  const actor = useQuizActor();
  const isSummary = useSelector(actor, (snapshot) => snapshot.matches('Summary'));
  return (
    <QuizContainer >
      {isSummary ? <QuizSummary /> : <NormalQuestion />}
    </QuizContainer>
  );
}
