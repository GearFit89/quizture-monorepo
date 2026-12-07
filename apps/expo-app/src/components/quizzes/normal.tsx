import { useSelector } from '@xstate/react';
import { useQuizActor } from '@/hooks';
import { QuizSummary } from '../quiz';
import { View } from 'react-native';
import { NormalQuestion } from '../questions/normal';
import { QuizContainer, type QuizContainerProps } from '../quiz/quiz-container';

export function NormalQuiz() {
  const actor = useQuizActor();
  const isSummary = useSelector(actor, (snapshot) => snapshot.matches('Summary'));
  return (
    <QuizContainer >
      {isSummary ? <View/> : <NormalQuestion />}
    </QuizContainer>
  );
}
