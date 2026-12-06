import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

import { useSelector } from '@xstate/react';
import Icon from '@/components/icon';
import { useQuestionActor, useQuizContent, useStyleTarget } from '@/hooks';

export function SubmitButton({ input }: { input: string }) {
  const content = useQuizContent();
  const { styles } = useStyleTarget('quiz');

  const questionActor = useQuestionActor()!;
  const isVisible = useSelector(questionActor, (state) =>
    state.matches('WaitingForInput'),
  );

  if (!isVisible) return null;

  const handleSubmit = () => {
    questionActor.send({
      type: 'USER_INPUT',
      payload: input,
    });
  };
  return (
    <Button
      style={styles.submitButton}
      onPress={handleSubmit}
      disabled={!isVisible}
    >
      <Text>{content.submit}</Text>
    </Button>
  );
}
