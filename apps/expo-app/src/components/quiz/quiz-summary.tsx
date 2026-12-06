import { useSelector } from '@xstate/react';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/button';
import { View } from 'react-native';
import type { QuizMachineContext } from '@bq/shared/machines/quizzes/normal.machine';
import { useQuizActor, useQuizContent, useStyleTarget } from '@/hooks';
import { Text } from '@/components/ui/text';


export function QuizSummary({ userId }: { userId?: string }) {
  const actor = useQuizActor();
  const context = useSelector(actor, (snapshot) => snapshot.context as QuizMachineContext);
  const router = useRouter();
  const complete = () => {
    actor.send({ type: 'COMPLETE' });
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };
  const content = useQuizContent();
  const { styles } = useStyleTarget('quiz');
  const summary = `getQuizDisplayState(context, userId);`

}
