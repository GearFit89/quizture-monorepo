import { useEffect, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { useSelector } from '@xstate/react';
import Icon from '@/components/icon';
import { QuizTimer } from './quiz-timer';
import { Reactive, Switch } from '@legendapp/state/react';

import {
  useQuizActor,
  useQuestionActor,
  useQuizContent,
  useStyleTarget,
} from '@/hooks';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Blocks } from '@/components/mulit-blocks';
import { MutliPlayerQuestionMachine } from '@bq/shared/types';
import { question$, textInput$ } from '@/observables';
import { Input } from '../ui/input';

export function QuestionSection() {
  const actor = useQuestionActor()!;
  const quizActor = useQuizActor();
  const mode = useSelector(
    quizActor,
    (snapshot) => snapshot.context.difficulty,
  );
  const question = useSelector(actor, (snapshot) => snapshot.context.question);

  const content = useQuizContent();
  const { styles } = useStyleTarget('quiz');

  const result = actor.getSnapshot();
  if (result.matches('Correct')) alert('Correct');
  if (result.matches('Incorrect')) alert('Incorrect');
  if (result.matches({ WaitingForInput: 'TryAgain' })) {
    alert('Try Again');
  }

  return (
    <View style={styles.questionSection}>
      <View style={styles.questionCard}>
        <View style={styles.questionBadge}>
          <Text style={styles.questionBadgeText}>{question.head}</Text>
        </View>
        <Text style={styles.questionBody}>
          <Text style={styles.questionPrefix}>{content.questionStart}</Text>
          {question.body}
        </Text>
      </View>
      <View style={styles.answerCard}>
        {mode === 'easy' ? (
          <Blocks onChange={() => 'o'} />
        ) : (
          <TextInput
            style={styles.answerInput}
            value={''}
            onChangeText={() => 'he'}
            placeholder={content.answerPlaceholder}
            accessibilityLabel={content.answerLabel}
            multiline
            autoCorrect={false}
          />
        )}

        {<Text accessibilityLiveRegion="polite">{content.tryAgain}</Text>}

        {/* <Pressable disabled style={styles.microphoneButton} accessibilityRole="button" accessibilityState={{ disabled: true }} accessibilityLabel={content.microphoneLabel}>
        <Icon name="microphone" size={18} color="#8000ff" />
        <Text style={styles.microphoneText}>{content.microphoneLabel}</Text>
      </Pressable> */}
      </View>
    </View>
  );
}

function AnswerInput() {
  return (
    <Switch value={question$.state.context.question.variant.get()}>
      {{
        text: () => <QuizTextInput />,
      }}
    </Switch>
  );
}

export function QuizTextInput() {
  const handleChange = (next: string) => {
    textInput$.value.set((prev) => prev + next);
  };
  return (
    <View>
      <Input value={textInput$.value.get()} onChangeText={handleChange} />
    </View>
  );
}
