import { QUIZ_REGISTRY } from '@/lib/quiz-registry';
import { useLocalSearchParams } from 'expo-router';
import { Text, ScrollView } from 'react-native';
import { useStyleTarget, useSetupContent } from '@/hooks';

export default function SetupScreen() {
  const { styles } = useStyleTarget('quizSetup');
  const { filterSection } = useSetupContent();
  
  const { id } = useLocalSearchParams<{ id: string }>();
  const quiz = QUIZ_REGISTRY[id];

  if(!quiz){
    return <Text>404, no setup here</Text>
    //TODO thro error to error boundary
  }

  const { Setup } = quiz;

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.pageContent}>
      <Text style={styles.heading}>{filterSection.title}</Text>
      <Text style={styles.subtitle}>{filterSection.subtitle}</Text>
      
      <Setup />
    </ScrollView>
  );
}